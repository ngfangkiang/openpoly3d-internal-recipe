// Asset: tropical_beach_bar | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'tropical_beach_bar',
    name: 'Tropical Beach Bar',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lights', 'equippable_sockets'],
    sceneTags: ['building', 'beach_bar', 'tiki', 'tropical', 'cabana', 'island', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunset_tiki', options: ['sunset_tiki', 'lagoon_cabana', 'coral_surf'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        barWidth: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        stoolCount: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasSurfboardAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sunset Tiki Bar', values: { colorway: 'sunset_tiki', accentColor: '', barWidth: 4.2, stoolCount: 3, hasSurfboardAndSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Beach Hut', values: { colorway: 'lagoon_cabana', accentColor: '', barWidth: 3.6, stoolCount: 2, hasSurfboardAndSign: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Surf Cantina', values: { colorway: 'coral_surf', accentColor: '', barWidth: 4.8, stoolCount: 4, hasSurfboardAndSign: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Cabana', values: { colorway: 'sunset_tiki', accentColor: '#FF9E2C', barWidth: 4.2, stoolCount: 4, hasSurfboardAndSign: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Lagoon Deck', values: { colorway: 'lagoon_cabana', accentColor: '#00E5FF', barWidth: 4.5, stoolCount: 2, hasSurfboardAndSign: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tropical_palm_cluster', 'tiki_torch_stand', 'beach_lounge_chair', 'coconut_drink_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_tiki', 'lagoon_cabana', 'coral_surf'], 'sunset_tiki');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const barWidth = clamp(options.barWidth, 3.6, 4.8, 4.2);
    const stoolCount = clampInt(options.stoolCount, 2, 4, 3);
    const hasSurfboardAndSign = options.hasSurfboardAndSign !== undefined ? Boolean(options.hasSurfboardAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, barWidth, stoolCount, hasSurfboardAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sunset_tiki: { paint: '#E05A4F', trim: '#2BA8A0', thatch: '#D4AE5E', wood: '#9C6B3F', darkWood: '#6E4726', bamboo: '#C99E52', glow: '#FF9E2C' },
        lagoon_cabana: { paint: '#2BA8A0', trim: '#F2B84B', thatch: '#DEC078', wood: '#A87948', darkWood: '#614024', bamboo: '#D1AA62', glow: '#FFB84D' },
        coral_surf: { paint: '#F27D52', trim: '#2F6FD6', thatch: '#CCA454', wood: '#946238', darkWood: '#5A381E', bamboo: '#C49548', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.sunset_tiki;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        barWidth,
        stoolCount,
        hasSurfboardAndSign,
        plinthW: (barWidth + 1.25) * S,
        plinthH: 0.22 * S,
        plinthD: 4.45 * S,
        deckW: (barWidth + 0.55) * S,
        deckH: 0.10 * S,
        deckD: 3.65 * S,
        postHalfX: barWidth * 0.43 * S,
        postFrontZ: 0.52 * S,
        postBackZ: -1.12 * S,
        postH: 2.38 * S,
        rPost: 0.11 * S,
        backWallW: barWidth * 0.88 * S,
        backWallH: 2.28 * S,
        backWallD: 0.24 * S,
        counterW: barWidth * 0.78 * S,
        counterH: 1.02 * S,
        counterD: 0.62 * S,
        counterCenterX: -0.22 * S,
        counterCenterZ: 0.48 * S,
        roofW: (barWidth + 1.05) * S,
        roofD: 3.15 * S,
        pitchH: 1.48 * S,
        roofThick: 0.18 * S,
        roofSag: Math.max(0.11, roleProfile.roofSag || 0.11) * S,
        roofCenterZ: -0.24 * S
    });

    const matSand = makeMat('mat_bar_sand', 'stone_mineral', { color: '#E2C285', roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matDeck = makeMat('mat_bar_deck', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matDarkWood = makeMat('mat_bar_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.58, metalness: 0.04, microKind: 'wood' });
    const matBamboo = makeMat('mat_bar_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.66, metalness: 0.03, microKind: 'wood' });
    const matThatch = makeMat('mat_bar_thatch', 'primary_surface', { color: pal.thatch, roughness: 0.88, metalness: 0.02, microKind: 'woven_basket', weathering: 'subtle' });
    const matPaint = makeMat('mat_bar_paint', 'cloth_accent', { color: pal.paint, roughness: 0.46, metalness: 0.04, surfaceFinish: 'satin' });
    const matTrim = makeMat('mat_bar_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.05 });
    const matBrass = makeMat('mat_bar_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_bar_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.72, depthWrite: false });
    const matFoliage = makeMat('mat_bar_foliage', 'primary_surface', { color: '#4CA648', roughness: 0.74, metalness: 0.02 });
    const matTerracotta = makeMat('mat_bar_terracotta', 'stone_mineral', { color: '#C46844', roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_bar_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_tiki;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bar_paint) matByName.mat_bar_paint.color.set(p.paint);
        if (matByName.mat_bar_trim) matByName.mat_bar_trim.color.set(p.trim);
        if (matByName.mat_bar_thatch) matByName.mat_bar_thatch.color.set(p.thatch);
        if (matByName.mat_bar_deck) matByName.mat_bar_deck.color.set(p.wood);
        if (matByName.mat_bar_dark_wood) matByName.mat_bar_dark_wood.color.set(p.darkWood);
        if (matByName.mat_bar_bamboo) matByName.mat_bar_bamboo.color.set(p.bamboo);
        if (matByName.mat_bar_lantern_glow) {
            matByName.mat_bar_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_bar_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_bar_lantern_glow, g, 1.65);
        }
    });

    // 1. Sand Plinth & Raised Timber Boardwalk Deck
    const plinth = markNamedPart(makeMesh('beach_sand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.35, 0.95), matSand));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deckBaseY = L.plinthH - 0.02 * S;
    const deckTopY = deckBaseY + L.deckH;
    const deck = markNamedPart(makeMesh('bar_boardwalk_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.03 * S, 2, 2.5)), matDeck));
    deck.position.set(0, deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(deck);

    const stepFrontZ = L.deckD * 0.5 + 0.14 * S;
    const frontStep = makeMesh('bar_entry_step', makeRoundedBox(1.42 * S, 0.08 * S, 0.30 * S, 0.02 * S, 1, 2.5), matDarkWood);
    frontStep.position.set(0, L.plinthH + 0.02 * S, stepFrontZ);
    animGroup.add(frontStep);

    // 2. Four Bamboo Corner Posts with Node Rings
    const postProfile = [
        [0, 0],
        [L.rPost * 1.18, 0],
        [L.rPost * 1.06, L.postH * 0.24],
        [L.rPost * 1.14, L.postH * 0.26],
        [L.rPost * 1.02, L.postH * 0.28],
        [L.rPost * 0.98, L.postH * 0.54],
        [L.rPost * 1.08, L.postH * 0.56],
        [L.rPost * 0.96, L.postH * 0.58],
        [L.rPost * 0.94, L.postH * 0.84],
        [L.rPost * 1.04, L.postH * 0.86],
        [L.rPost * 0.92, L.postH],
        [0, L.postH]
    ];
    const postGeo = makeLatheProfile(postProfile, 12);
    const postCoords = [
        ['fl', L.postHalfX, L.postFrontZ],
        ['fr', -L.postHalfX, L.postFrontZ],
        ['bl', L.postHalfX, L.postBackZ],
        ['br', -L.postHalfX, L.postBackZ]
    ];
    for (const [tag, px, pz] of postCoords) {
        const post = makeMesh(`bamboo_post_${tag}`, postGeo, matBamboo);
        post.position.set(px, deckTopY - 0.03 * S, pz);
        animGroup.add(post);
    }
    postGeo.dispose();

    const eaveY = deckTopY + L.postH - 0.08 * S;
    const beamF = makeMesh('bamboo_beam_front', makeRoundedBox(L.postHalfX * 2 + 0.36 * S, 0.14 * S, 0.14 * S, 0.03 * S, 1, 2.5), matDarkWood);
    beamF.position.set(0, eaveY, L.postFrontZ);
    const beamB = makeMesh('bamboo_beam_back', makeRoundedBox(L.postHalfX * 2 + 0.36 * S, 0.14 * S, 0.14 * S, 0.03 * S, 1, 2.5), matDarkWood);
    beamB.position.set(0, eaveY, L.postBackZ);
    animGroup.add(beamF, beamB);

    for (const sx of [-1, 1]) {
        const bx = sx * L.postHalfX;
        makeStrutBetween(`side_beam_${sx > 0 ? 'l' : 'r'}`, [bx, eaveY, L.postBackZ], [bx, eaveY, L.postFrontZ], 0.065 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`knee_brace_f_${sx > 0 ? 'l' : 'r'}`, [bx, eaveY - 0.56 * S, L.postFrontZ], [bx - sx * 0.46 * S, eaveY, L.postFrontZ], 0.038 * S, matBamboo, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`knee_brace_b_${sx > 0 ? 'l' : 'r'}`, [bx, eaveY - 0.56 * S, L.postBackZ], [bx - sx * 0.46 * S, eaveY, L.postBackZ], 0.038 * S, matBamboo, { parent: animGroup, embed: 0.03 * S });
    }

    // 3. Back Wall, Recessed Bottle Alcove & Rear Back-3/4 Details
    const backWall = markNamedPart(makeMesh('bar_back_wall', makeRoundedBox(L.backWallW, L.backWallH, L.backWallD, 0.04 * S, 2, 2.5, 0.96), matPaint));
    backWall.position.set(0, deckTopY + L.backWallH * 0.5 - 0.02 * S, L.postBackZ);
    animGroup.add(backWall);

    const backDado = makeMesh('bar_back_dado', makeRoundedBox(L.backWallW + 0.06 * S, 0.72 * S, L.backWallD + 0.06 * S, 0.03 * S, 1, 2.5), matDarkWood);
    backDado.position.set(0, deckTopY + 0.34 * S, L.postBackZ);
    animGroup.add(backDado);

    const alcoveW = L.backWallW * 0.62;
    const alcoveH = 1.06 * S;
    const alcoveD = 0.24 * S;
    const bottleAlcove = markNamedPart(makeMesh('bar_bottle_alcove', makeRecessedPanel(alcoveW, alcoveH, alcoveD, 0.07 * S, 0.16 * S, 0.015 * S), matDarkWood));
    bottleAlcove.position.set(0, deckTopY + 1.38 * S, L.postBackZ + L.backWallD * 0.5 + 0.09 * S);
    animGroup.add(bottleAlcove);

    const shelfMid = makeMesh('bar_bottle_shelf_mid', makeRoundedBox(alcoveW - 0.16 * S, 0.045 * S, 0.16 * S, 0.01 * S, 1, 2.6), matBamboo);
    shelfMid.position.set(0, deckTopY + 1.38 * S, L.postBackZ + L.backWallD * 0.5 + 0.10 * S);
    animGroup.add(shelfMid);

    const bottleGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.044 * S, 0.15 * S], [0.020 * S, 0.21 * S],
        [0.018 * S, 0.29 * S], [0.023 * S, 0.30 * S], [0.023 * S, 0.32 * S], [0, 0.32 * S]
    ], 10);
    const bottleMats = [matTrim, matPaint, matGlass, matBrass, matFoliage];
    for (let bi = 0; bi < 5; bi++) {
        const bx = (-0.34 + bi * 0.17) * alcoveW;
        const bBot = makeMesh(`bar_bottle_top_${bi + 1}`, bottleGeo, bottleMats[bi % bottleMats.length]);
        bBot.position.set(bx, deckTopY + 1.40 * S, L.postBackZ + L.backWallD * 0.5 + 0.10 * S);
        animGroup.add(bBot);
    }
    bottleGeo.dispose();

    // Rear shuttered window & storage barrel + crate (Back-3/4 visual richness)
    const rearWin = makeMesh('bar_rear_window', makeRecessedPanel(0.96 * S, 0.78 * S, 0.16 * S, 0.08 * S, 0.09 * S, 0.015 * S, { face: '-z' }), matTrim);
    rearWin.position.set(-0.45 * S, deckTopY + 1.42 * S, L.postBackZ - L.backWallD * 0.5 - 0.04 * S);
    animGroup.add(rearWin);

    const rearBarrel = makeMesh('bar_rear_barrel', makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.27 * S, 0.26 * S], [0.27 * S, 0.42 * S], [0.22 * S, 0.66 * S], [0, 0.66 * S]
    ], 12), matDarkWood);
    rearBarrel.position.set(L.backWallW * 0.26, deckTopY - 0.01 * S, L.postBackZ - 0.42 * S);
    const rearCrate = makeMesh('bar_rear_ice_crate', makeRoundedBox(0.56 * S, 0.42 * S, 0.42 * S, 0.03 * S, 1, 2.5), matTrim);
    rearCrate.position.set(L.backWallW * 0.26 - 0.58 * S, deckTopY + 0.20 * S, L.postBackZ - 0.44 * S);
    rearCrate.rotation.y = 0.14;
    animGroup.add(rearBarrel, rearCrate);

    // 4. Chunky L-Shaped Tiki Bar Counter, Bamboo Slats, Brass Footrail & Counter Props
    const counterBody = markNamedPart(makeMesh('bar_counter_body', makeRoundedBox(L.counterW, L.counterH - 0.08 * S, L.counterD, 0.04 * S, 2, 2.45, 0.96), matDarkWood));
    counterBody.position.set(L.counterCenterX, deckTopY + (L.counterH - 0.08 * S) * 0.5 - 0.01 * S, L.counterCenterZ);
    animGroup.add(counterBody);

    const sideReturnD = 1.05 * S;
    const sideReturnW = 0.54 * S;
    const sideReturnX = L.counterCenterX - L.counterW * 0.5 + sideReturnW * 0.5;
    const sideReturnZ = L.counterCenterZ - L.counterD * 0.5 - sideReturnD * 0.5 + 0.08 * S;
    const counterSide = makeMesh('bar_counter_side_return', makeRoundedBox(sideReturnW, L.counterH - 0.08 * S, sideReturnD, 0.04 * S, 2, 2.45), matDarkWood);
    counterSide.position.set(sideReturnX, deckTopY + (L.counterH - 0.08 * S) * 0.5 - 0.01 * S, sideReturnZ);
    animGroup.add(counterSide);

    const counterTopY = deckTopY + L.counterH - 0.02 * S;
    const counterTop = markNamedPart(makeMesh('bar_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.22 * S, 0.11 * S, L.counterD + 0.24 * S, 0.035 * S, 2, 2.45)), matDeck));
    counterTop.position.set(L.counterCenterX, counterTopY, L.counterCenterZ + 0.04 * S);
    const sideTop = makeMesh('bar_counter_side_top', makeRoundedBox(sideReturnW + 0.14 * S, 0.10 * S, sideReturnD + 0.08 * S, 0.03 * S, 2, 2.45), matDeck);
    sideTop.position.set(sideReturnX, counterTopY - 0.008 * S, sideReturnZ);
    animGroup.add(counterTop, sideTop);

    const slatCount = 7;
    const slatGeo = makeRoundedBox(0.11 * S, L.counterH - 0.20 * S, 0.07 * S, 0.025 * S, 1, 2.5);
    for (let si = 0; si < slatCount; si++) {
        const u = slatCount === 1 ? 0 : -1 + (2 * si) / (slatCount - 1);
        const slat = makeMesh(`counter_bamboo_slat_${si + 1}`, slatGeo, matBamboo);
        slat.position.set(L.counterCenterX + u * (L.counterW * 0.44), deckTopY + (L.counterH - 0.14 * S) * 0.5, L.counterCenterZ + L.counterD * 0.5 + 0.025 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const railY = deckTopY + 0.20 * S;
    const railZ = L.counterCenterZ + L.counterD * 0.5 + 0.14 * S;
    makeStrutBetween('bar_brass_footrail', [L.counterCenterX - L.counterW * 0.44, railY, railZ], [L.counterCenterX + L.counterW * 0.44, railY, railZ], 0.022 * S, matBrass, { parent: animGroup, embed: 0.01 * S });
    for (const rxFrac of [-0.38, 0, 0.38]) {
        const bx = L.counterCenterX + rxFrac * L.counterW;
        makeStrutBetween(`footrail_bracket_${rxFrac < 0 ? 'r' : rxFrac > 0 ? 'l' : 'c'}`, [bx, railY, L.counterCenterZ + L.counterD * 0.5 - 0.02 * S], [bx, railY, railZ], 0.016 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
    }

    // Countertop Coconut Drinks & Fruit Bowl
    const cocoGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.088 * S, 0.06 * S], [0.082 * S, 0.13 * S], [0.062 * S, 0.16 * S], [0, 0.16 * S]
    ], 10);
    for (const [ci, dx, dz] of [[1, -0.78 * S, 0.08 * S], [2, 0.62 * S, 0.06 * S]]) {
        const cupX = L.counterCenterX + dx;
        const cupZ = L.counterCenterZ + dz;
        const cup = makeMesh(`coconut_drink_${ci}`, cocoGeo, matDarkWood);
        cup.position.set(cupX, counterTopY + 0.045 * S, cupZ);
        animGroup.add(cup);
        makeStrutBetween(`coconut_straw_${ci}`, [cupX, counterTopY + 0.14 * S, cupZ], [cupX + 0.05 * S, counterTopY + 0.29 * S, cupZ + 0.02 * S], 0.008 * S, matPaint, { parent: animGroup, embed: 0.01 * S });
    }
    cocoGeo.dispose();

    const bowlX = L.counterCenterX - 0.12 * S;
    const bowlZ = L.counterCenterZ - 0.06 * S;
    const fruitBowl = makeMesh('bar_fruit_bowl', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.18 * S, 0.08 * S], [0.20 * S, 0.13 * S], [0, 0.13 * S]
    ], 12), matTerracotta);
    fruitBowl.position.set(bowlX, counterTopY + 0.045 * S, bowlZ);
    const pineapple = makeMesh('bar_pineapple', makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85 }), matTrim);
    pineapple.position.set(bowlX, counterTopY + 0.21 * S, bowlZ);
    animGroup.add(fruitBowl, pineapple);

    // 5. Flared Thatched Roof (ridgeAxis: 'x'), Gable Infills & Ridge Finials
    const roofBaseY = eaveY - 0.02 * S;
    const roofMesh = markNamedPart(makeMesh('bar_thatch_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matThatch));
    roofMesh.position.set(0, roofBaseY, L.roofCenterZ);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('bar_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.22 * S, 0.18 * S, 0.20 * S, 0.04 * S, 2, 2.5)), matBamboo);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.05 * S, L.roofCenterZ);
    animGroup.add(ridgeBeam);

    for (const sx of [-1, 1]) {
        const fx = sx * (L.roofW * 0.48);
        makeStrutBetween(`ridge_finial_a_${sx > 0 ? 'l' : 'r'}`, [fx, roofBaseY + L.pitchH - 0.06 * S, L.roofCenterZ - 0.22 * S], [fx, roofBaseY + L.pitchH + 0.42 * S, L.roofCenterZ + 0.24 * S], 0.036 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`ridge_finial_b_${sx > 0 ? 'l' : 'r'}`, [fx, roofBaseY + L.pitchH - 0.06 * S, L.roofCenterZ + 0.22 * S], [fx, roofBaseY + L.pitchH + 0.42 * S, L.roofCenterZ - 0.24 * S], 0.036 * S, matBamboo, { parent: animGroup, embed: 0.02 * S });
    }

    const gHalfD = (L.postFrontZ - L.postBackZ) * 0.5;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.postHalfX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sx of [-1, 1]) {
        const gable = makeMesh(`bar_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matBamboo);
        gable.position.set(sx * (L.postHalfX - 0.04 * S), roofBaseY, L.roofCenterZ);
        animGroup.add(gable);
    }
    gableGeo.dispose();

    const frontEaveTrim = makeMesh('bar_front_eave_trim', makeRoundedBox(L.roofW - 0.12 * S, 0.14 * S, 0.10 * S, 0.03 * S, 1, 2.4), matPaint);
    frontEaveTrim.position.set(0, roofBaseY - 0.06 * S, L.roofCenterZ + L.roofD * 0.5 - 0.12 * S);
    animGroup.add(frontEaveTrim);

    // 6. Front Bamboo Bar Stools (Dynamic Structure Knob: stoolCount 2..4)
    const stoolSeatY = deckTopY + 0.72 * S;
    const stoolZ = Math.min(L.counterCenterZ + L.counterD * 0.5 + 0.56 * S, L.deckD * 0.5 - 0.30 * S);
    const stoolSpan = L.counterW * 0.78;
    const seatGeo = makeLatheProfile([
        [0, 0], [0.17 * S, 0], [0.20 * S, 0.03 * S], [0.20 * S, 0.07 * S], [0.16 * S, 0.085 * S], [0, 0.085 * S]
    ], 12);
    for (let i = 0; i < L.stoolCount; i++) {
        const frac = L.stoolCount === 1 ? 0 : -0.5 + i / (L.stoolCount - 1);
        const sx = L.counterCenterX + frac * stoolSpan;
        const seat = makeMesh(`bar_stool_seat_${i + 1}`, seatGeo, i % 2 === 0 ? matPaint : matTrim);
        seat.position.set(sx, stoolSeatY, stoolZ);
        animGroup.add(seat);
        const legAngles = [0.78, 2.36, 3.93, 5.50];
        for (let li = 0; li < 4; li++) {
            const ang = legAngles[li];
            const topP = [sx + Math.cos(ang) * 0.12 * S, stoolSeatY + 0.02 * S, stoolZ + Math.sin(ang) * 0.12 * S];
            const botP = [sx + Math.cos(ang) * 0.19 * S, deckTopY - 0.01 * S, stoolZ + Math.sin(ang) * 0.19 * S];
            makeStrutBetween(`bar_stool_${i + 1}_leg_${li + 1}`, botP, topP, 0.022 * S, matBamboo, { parent: animGroup, embed: 0.015 * S });
        }
        makeStrutBetween(`bar_stool_${i + 1}_rung_a`, [sx - 0.15 * S, deckTopY + 0.24 * S, stoolZ], [sx + 0.15 * S, deckTopY + 0.24 * S, stoolZ], 0.014 * S, matDarkWood, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween(`bar_stool_${i + 1}_rung_b`, [sx, deckTopY + 0.24 * S, stoolZ - 0.15 * S], [sx, deckTopY + 0.24 * S, stoolZ + 0.15 * S], 0.014 * S, matDarkWood, { parent: animGroup, embed: 0.01 * S });
    }
    seatGeo.dispose();

    // 7. Localized Warm String Lights & Hanging Corner Lanterns
    const bulbPts = [];
    for (let k = 0; k <= 8; k++) {
        const u = -1 + (2 * k) / 8;
        const sagY = -0.18 * S * (1 - u * u);
        bulbPts.push([u * L.postHalfX, eaveY - 0.06 * S + sagY, L.postFrontZ + 0.16 * S]);
    }
    const stringRope = makeMesh('bar_light_string_rope', makeTaperedTube(bulbPts, 0.012 * S, 16, 6), matDarkWood);
    animGroup.add(stringRope);

    const bulbGeo = makeLatheProfile([
        [0, -0.055 * S], [0.036 * S, -0.04 * S], [0.044 * S, 0], [0.022 * S, 0.048 * S], [0, 0.055 * S]
    ], 10);
    for (const bi of [1, 2, 4, 6, 7]) {
        const [bx, by, bz] = bulbPts[bi];
        const bulb = makeMesh(`bar_string_bulb_${bi}`, bulbGeo, matGlow, false);
        bulb.position.set(bx, by - 0.05 * S, bz);
        animGroup.add(bulb);
    }
    bulbGeo.dispose();

    const lanternGeo = makeLatheProfile([
        [0, 0], [0.07 * S, 0.02 * S], [0.11 * S, 0.12 * S], [0.07 * S, 0.22 * S], [0, 0.24 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        const lx = sx * (L.postHalfX + 0.16 * S);
        const lz = L.postFrontZ + 0.18 * S;
        makeStrutBetween(`lantern_chain_${sx > 0 ? 'l' : 'r'}`, [lx, eaveY - 0.02 * S, lz], [lx, eaveY - 0.34 * S, lz], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        const lantern = makeMesh(`bar_corner_lantern_${sx > 0 ? 'l' : 'r'}`, lanternGeo, matGlow, false);
        lantern.position.set(lx, eaveY - 0.56 * S, lz);
        animGroup.add(lantern);
    }
    lanternGeo.dispose();

    // 8. Potted Tropical Palm Shrub (Asymmetric Front-Left Corner, Clamped Inside Plinth)
    const potX = Math.min(L.postHalfX + 0.30 * S, L.plinthW * 0.5 - 0.36 * S);
    const potZ = L.postFrontZ + 0.58 * S;
    const planter = makeMesh('bar_palm_planter', makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.25 * S, 0.34 * S], [0.28 * S, 0.38 * S], [0.24 * S, 0.42 * S], [0, 0.42 * S]
    ], 12), matTerracotta);
    planter.position.set(potX, L.plinthH - 0.01 * S, potZ);
    animGroup.add(planter);

    const frondGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.1 });
    for (const [fi, dx, dy, dz] of [[1, 0, 0.52 * S, 0], [2, 0.14 * S, 0.44 * S, 0.10 * S], [3, -0.12 * S, 0.46 * S, -0.08 * S]]) {
        const frond = makeMesh(`bar_palm_bush_${fi}`, frondGeo, matFoliage);
        frond.position.set(potX + dx, L.plinthH + dy, potZ + dz);
        animGroup.add(frond);
    }
    frondGeo.dispose();

    // 9. Hero Asymmetric Surfboard & Hanging Tiki Signboard (Structure Knob)
    if (L.hasSurfboardAndSign) {
        const surfPts = [
            [0, 0], [0.17 * S, 0.12 * S], [0.25 * S, 0.58 * S], [0.24 * S, 1.18 * S],
            [0.14 * S, 1.62 * S], [0, 1.82 * S], [-0.14 * S, 1.62 * S], [-0.24 * S, 1.18 * S],
            [-0.25 * S, 0.58 * S], [-0.17 * S, 0.12 * S]
        ];
        const surfBoard = markNamedPart(makeMesh('bar_surfboard', makeBeveledExtrude(surfPts, 0.075 * S, 0.025 * S, { axis: 'z', cornerRadius: 0.04 * S }), matTrim));
        const surfX = Math.min(L.postHalfX + 0.24 * S, L.plinthW * 0.5 - 0.34 * S);
        surfBoard.position.set(surfX, L.plinthH - 0.02 * S, L.postFrontZ - 0.18 * S);
        surfBoard.rotation.set(-0.14, 0.42, 0.16);
        animGroup.add(surfBoard);

        const surfDecalMat = makeCanvasDecal('mat_surfboard_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: pal.trim, primaryColor: '#FFF6E5', accentColor: pal.paint });
        }, { width: 512, height: 512, roughness: 0.32, metalness: 0.06, clipCircle: true });
        mountSurfaceDecal('bar_surfboard_emblem', surfBoard, surfDecalMat, [0.34 * S, 0.34 * S], { face: '+z', shape: 'circle', offsetUV: [0, 0.06 * S], surfaceOffset: 0.008 * S, parent: surfBoard });

        const signX = -L.postHalfX - 0.36 * S;
        const signY = eaveY - 0.42 * S;
        const signZ = L.postFrontZ + 0.06 * S;
        makeStrutBetween('sign_bracket_arm', [-L.postHalfX, eaveY - 0.08 * S, signZ], [signX - 0.34 * S, eaveY - 0.08 * S, signZ], 0.032 * S, matBamboo, { parent: animGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('bar_hanging_sign', makeRoundedBox(0.76 * S, 0.40 * S, 0.09 * S, 0.025 * S, 2, 2.5), matDarkWood));
        signBoard.position.set(signX, signY, signZ);
        animGroup.add(signBoard);
        for (const dx of [-0.22 * S, 0.22 * S]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'l' : 'r'}`, [signX + dx, eaveY - 0.08 * S, signZ], [signX + dx, signY + 0.18 * S, signZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }

        const signDecalMat = makeCanvasDecal('mat_tiki_sign_text', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5A361C';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 96px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TIKI BAR', w * 0.5, h * 0.46, w - 72);
            ctx2d.fillStyle = '#FF9E2C';
            ctx2d.font = 'bold 40px sans-serif';
            ctx2d.fillText('COLD DRINKS', w * 0.5, h * 0.74, w - 90);
        }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: false });
        mountSurfaceDecal('bar_sign_face', signBoard, signDecalMat, [0.68 * S, 0.34 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });
    }

    // 10. Standard Building Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, deckTopY, L.deckD * 0.5 + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.16 * S, L.roofCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [L.counterCenterX, counterTopY + 0.055 * S, L.counterCenterZ + 0.04 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('wall_mount', animGroup, [0, deckTopY + 1.92 * S, L.postBackZ + L.backWallD * 0.5 + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_beach_bar_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(counterBody, { name: 'col_beach_bar_counter', type: 'box', parentNode: animGroup, layer: 'architecture' });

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