// Asset: wooden_market_booth | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wooden_market_booth',
    name: 'Wooden Market Booth',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'market_stall', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['market', 'booth', 'stall', 'wood', 'medieval', 'shop', 'vendor', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_cream', options: ['crimson_cream', 'royal_cobalt', 'forest_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boothWidth: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        awningStyle: { type: 'select', group: 'structure', default: 'sloped', options: ['sloped', 'peaked'] },
        hasDisplayGoods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Market Stall', values: { colorway: 'crimson_cream', accentColor: '', boothWidth: 2.6, awningStyle: 'sloped', hasDisplayGoods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Stand', values: { colorway: 'forest_sage', accentColor: '', boothWidth: 2.2, awningStyle: 'sloped', hasDisplayGoods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Guild Pavilion', values: { colorway: 'royal_cobalt', accentColor: '', boothWidth: 3.0, awningStyle: 'peaked', hasDisplayGoods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Night Bazaar', values: { colorway: 'crimson_cream', accentColor: '#FF9E2C', boothWidth: 2.6, awningStyle: 'peaked', hasDisplayGoods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Peaked Canopy', values: { colorway: 'forest_sage', accentColor: '#FFBE42', boothWidth: 2.8, awningStyle: 'peaked', hasDisplayGoods: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_produce_cart', 'oak_storage_barrel', 'stylized_treasure_chest', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_cream', 'royal_cobalt', 'forest_sage'], 'crimson_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boothWidth = clamp(options.boothWidth, 2.2, 3.0, 2.6);
    const awningStyle = pick(options.awningStyle, ['sloped', 'peaked'], 'sloped');
    const hasDisplayGoods = options.hasDisplayGoods !== undefined ? Boolean(options.hasDisplayGoods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boothWidth, awningStyle, hasDisplayGoods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_cream: { awningA: '#C93B4B', awningB: '#FFF4E0', woodMain: '#9C6B3F', woodDark: '#6A4423', stone: '#7B838F', glow: '#FF9E2C' },
        royal_cobalt: { awningA: '#2F6FD6', awningB: '#F6EFE2', woodMain: '#A67547', woodDark: '#5E3D22', stone: '#727B88', glow: '#FFB84D' },
        forest_sage: { awningA: '#3B8C5A', awningB: '#FAF2E1', woodMain: '#96663B', woodDark: '#5A3A20', stone: '#767E78', glow: '#FFAE3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isPeaked = awningStyle === 'peaked';
    const L = strictLayout({
        S,
        boothW: boothWidth * S,
        boothD: 1.64 * S,
        plinthW: (boothWidth + 1.12) * S,
        plinthH: 0.18 * S,
        plinthD: 2.42 * S,
        deckW: (boothWidth + 0.16) * S,
        deckH: 0.08 * S,
        deckD: 1.84 * S,
        floorY: 0.25 * S,
        postW: 0.14 * S,
        postX: boothWidth * 0.45 * S,
        postFrontZ: 1.64 * 0.44 * S,
        postRearZ: -1.64 * 0.44 * S,
        frontPostH: (isPeaked ? 2.02 : 2.08) * S,
        rearPostH: (isPeaked ? 2.02 : 2.38) * S,
        counterW: (boothWidth * 0.90 - 0.12) * S,
        counterH: 0.86 * S,
        counterD: 0.66 * S,
        counterZ: (1.64 * 0.44 - 0.28) * S,
        counterTopW: (boothWidth + 0.14) * S,
        counterTopH: 0.09 * S,
        counterTopD: 0.82 * S,
        counterTopZ: (1.64 * 0.44 - 0.24) * S,
        counterTopY: (0.25 + 0.86 + 0.08) * S,
        canopyW: (boothWidth + 0.56) * S,
        canopyD: (1.64 + 0.74) * S,
        peakRise: 0.56 * S
    });

    const matStone = makeMat('mat_booth_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWoodMain = makeMat('mat_booth_wood_main', 'wood_natural', { color: pal.woodMain, roughness: 0.72, metalness: 0.03 });
    const matWoodDark = makeMat('mat_booth_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matAwningA = makeMat('mat_booth_awning_a', 'cloth_accent', { color: pal.awningA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningB = makeMat('mat_booth_awning_b', 'cloth_accent', { color: pal.awningB, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBasket = makeMat('mat_booth_basket', 'wood_natural', { color: '#C6955A', roughness: 0.80, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_booth_iron', 'metal_hardware', { color: '#39404A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_booth_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matFruitRed = makeMat('mat_booth_fruit_red', 'organic_skin', { color: '#D94343', roughness: 0.40, metalness: 0.04 });
    const matFruitGold = makeMat('mat_booth_fruit_gold', 'organic_skin', { color: '#E8A838', roughness: 0.44, metalness: 0.04 });
    const matFruitGreen = makeMat('mat_booth_fruit_green', 'organic_skin', { color: '#58A846', roughness: 0.42, metalness: 0.04 });
    const matLanternGlass = makeMat('mat_booth_lantern_glass', 'glass_clear', { color: '#DCEEF8', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.45, depthWrite: false });
    const matLanternCore = makeMat('mat_booth_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_booth_awning_a) matByName.mat_booth_awning_a.color.set(p.awningA);
        if (matByName.mat_booth_awning_b) matByName.mat_booth_awning_b.color.set(p.awningB);
        if (matByName.mat_booth_wood_main) matByName.mat_booth_wood_main.color.set(p.woodMain);
        if (matByName.mat_booth_wood_dark) matByName.mat_booth_wood_dark.color.set(p.woodDark);
        if (matByName.mat_booth_stone) matByName.mat_booth_stone.color.set(p.stone);
        if (matByName.mat_booth_lantern_core) {
            matByName.mat_booth_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_booth_lantern_core, g, 0.24);
            setNightEmissive(matByName.mat_booth_lantern_core, g, 1.65);
        }
    });

    // Primary base: cobblestone plinth + raised wooden deck
    const plinth = markNamedPart(makeMesh('booth_stone_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stepGeo = makeRoundedBox(0.36 * S, 0.04 * S, 0.24 * S, 0.015 * S, 1, 2.5);
    for (const [si, sx, sz] of [[1, -0.58 * S, L.plinthD * 0.42], [2, 0.02 * S, L.plinthD * 0.43], [3, 0.62 * S, L.plinthD * 0.41]]) {
        const st = makeMesh(`plinth_cobble_${si}`, stepGeo, matStone);
        st.position.set(sx, L.plinthH + 0.006 * S, sz);
        st.rotation.y = (rand() - 0.5) * 0.14;
        animGroup.add(st);
    }
    stepGeo.dispose();

    const deck = markNamedPart(makeMesh('booth_timber_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.025 * S, 2, 2.45)), matWoodMain));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.01 * S, 0);
    animGroup.add(deck);

    // 4 Corner Timber Posts + Iron Base Shoes
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.026 * S, 0.15 * S, L.postW + 0.026 * S, 0.016 * S, 1, 2.6));
    const frontPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.frontPostH + 0.02 * S, L.postW, 0.022 * S, 2, 2.5));
    const rearPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.rearPostH + 0.02 * S, L.postW, 0.022 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        const fp = markNamedPart(makeMesh(`booth_post_${tagX}_f`, frontPostGeo, matWoodDark));
        fp.position.set(sx * L.postX, L.floorY + L.frontPostH * 0.5 - 0.01 * S, L.postFrontZ);
        const fs = makeMesh(`booth_shoe_${tagX}_f`, shoeGeo, matIron);
        fs.position.set(sx * L.postX, L.floorY + 0.065 * S, L.postFrontZ);

        const rp = markNamedPart(makeMesh(`booth_post_${tagX}_b`, rearPostGeo, matWoodDark));
        rp.position.set(sx * L.postX, L.floorY + L.rearPostH * 0.5 - 0.01 * S, L.postRearZ);
        const rs = makeMesh(`booth_shoe_${tagX}_b`, shoeGeo, matIron);
        rs.position.set(sx * L.postX, L.floorY + 0.065 * S, L.postRearZ);
        animGroup.add(fp, fs, rp, rs);
    }
    shoeGeo.dispose(); frontPostGeo.dispose(); rearPostGeo.dispose();

    // Front Counter Body, Recessed Apron Panel & Thick Countertop
    const counterBody = markNamedPart(makeMesh('booth_counter_body', makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.03 * S, 2, 2.45), matWoodMain));
    counterBody.position.set(0, L.floorY + L.counterH * 0.5 - 0.01 * S, L.counterZ);
    animGroup.add(counterBody);

    const frontPanel = makeMesh('booth_counter_panel', makeRecessedPanel(L.counterW - 0.18 * S, L.counterH - 0.16 * S, 0.08 * S, 0.075 * S, 0.04 * S, 0.014 * S), matWoodDark);
    frontPanel.position.set(0, L.floorY + L.counterH * 0.5 - 0.01 * S, L.counterZ + L.counterD * 0.5 + 0.025 * S);
    animGroup.add(frontPanel);

    const counterTop = markNamedPart(makeMesh('booth_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.counterTopW, L.counterTopH, L.counterTopD, 0.028 * S, 2, 2.4)), matWoodMain));
    counterTop.position.set(0, L.counterTopY - L.counterTopH * 0.5, L.counterTopZ);
    animGroup.add(counterTop);

    // Side & Back Wainscot, Rear X-Bracing & Interior Display Shelves (Back-3/4 Polish)
    const backWallH = 0.94 * S;
    const backWall = markNamedPart(makeMesh('booth_rear_wainscot', makeRoundedBox(L.counterW, backWallH, 0.10 * S, 0.022 * S, 2, 2.5), matWoodMain));
    backWall.position.set(0, L.floorY + backWallH * 0.5 - 0.01 * S, L.postRearZ);
    animGroup.add(backWall);

    makeStrutBetween('booth_rear_xbrace_1', [-L.postX + 0.06 * S, L.floorY + 0.08 * S, L.postRearZ - 0.045 * S], [L.postX - 0.06 * S, L.floorY + backWallH - 0.08 * S, L.postRearZ - 0.045 * S], 0.028 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('booth_rear_xbrace_2', [L.postX - 0.06 * S, L.floorY + 0.08 * S, L.postRearZ - 0.045 * S], [-L.postX + 0.06 * S, L.floorY + backWallH - 0.08 * S, L.postRearZ - 0.045 * S], 0.028 * S, matWoodDark, { parent: animGroup, embed: 0.02 * S });

    const shelfGeo = makeRoundedBox(L.counterW - 0.04 * S, 0.055 * S, 0.30 * S, 0.016 * S, 1, 2.5);
    for (const [si, sy] of [[1, L.floorY + 1.24 * S], [2, L.floorY + 1.60 * S]]) {
        const sh = makeMesh(`booth_rear_shelf_${si}`, shelfGeo, matWoodMain);
        sh.position.set(0, sy, L.postRearZ + 0.16 * S);
        animGroup.add(sh);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`shelf_brace_${si}_${sx > 0 ? 'l' : 'r'}`, [sx * (L.postX - 0.08 * S), sy - 0.18 * S, L.postRearZ + 0.04 * S], [sx * (L.postX - 0.08 * S), sy - 0.02 * S, L.postRearZ + 0.27 * S], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        }
    }
    shelfGeo.dispose();

    // Vendor Wooden Stool behind counter
    const stoolX = -0.34 * S, stoolZ = -0.22 * S, stoolH = 0.44 * S;
    const stoolSeat = makeMesh('vendor_stool_seat', makeRoundedBox(0.36 * S, 0.055 * S, 0.36 * S, 0.02 * S, 2, 2.4), matWoodMain);
    stoolSeat.position.set(stoolX, L.floorY + stoolH, stoolZ);
    animGroup.add(stoolSeat);
    for (const lx of [-0.11 * S, 0.11 * S]) {
        for (const lz of [-0.11 * S, 0.11 * S]) {
            makeStrutBetween(`stool_leg_${lx > 0 ? 'l' : 'r'}_${lz > 0 ? 'f' : 'b'}`, [stoolX + lx * 1.15, L.floorY - 0.01 * S, stoolZ + lz * 1.15], [stoolX + lx, L.floorY + stoolH - 0.01 * S, stoolZ + lz], 0.022 * S, matWoodDark, { parent: animGroup, embed: 0.015 * S });
        }
    }

    // Upper Perimeter Timber Beams & Diagonal Knee Braces
    const frontTopY = L.floorY + L.frontPostH;
    const rearTopY = L.floorY + L.rearPostH;
    const beamFront = makeMesh('booth_beam_front', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.20 * S, 0.13 * S, 0.12 * S, 0.022 * S, 2, 2.5)), matWoodDark);
    beamFront.position.set(0, frontTopY - 0.04 * S, L.postFrontZ);
    const beamRear = makeMesh('booth_beam_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.20 * S, 0.13 * S, 0.12 * S, 0.022 * S, 2, 2.5)), matWoodDark);
    beamRear.position.set(0, rearTopY - 0.04 * S, L.postRearZ);
    animGroup.add(beamFront, beamRear);

    for (const sx of [-1, 1]) {
        const tagX = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`booth_side_beam_${tagX}`, [sx * L.postX, rearTopY - 0.04 * S, L.postRearZ], [sx * L.postX, frontTopY - 0.04 * S, L.postFrontZ], 0.062 * S, matWoodDark, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`booth_knee_f_${tagX}`, [sx * L.postX, frontTopY - 0.44 * S, L.postFrontZ], [sx * (L.postX - 0.36 * S), frontTopY - 0.04 * S, L.postFrontZ], 0.036 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween(`booth_knee_s_${tagX}`, [sx * L.postX, frontTopY - 0.42 * S, L.postFrontZ], [sx * L.postX, frontTopY - 0.02 * S, L.postFrontZ - 0.34 * S], 0.034 * S, matWoodDark, { parent: animGroup, embed: 0.025 * S });
    }

    // Striped Cloth Awning Canopy (Sloped vs Peaked Structure Knob)
    const stripeCount = 7;
    const stripeW = L.canopyW / stripeCount;
    let canopyPeakY = rearTopY + 0.16 * S;

    if (!isPeaked) {
        const slopeAng = Math.atan2(rearTopY - frontTopY, L.postFrontZ - L.postRearZ);
        const midY = (rearTopY + frontTopY) * 0.5 + 0.08 * S;
        const centerZ = 0.06 * S;
        const stripeGeo = makeRoundedBox(stripeW - 0.004 * S, 0.085 * S, L.canopyD, 0.024 * S, 2, 2.4);
        const valanceGeo = makeRoundedBox(stripeW - 0.008 * S, 0.22 * S, 0.045 * S, 0.02 * S, 2, 2.35);
        const frontEaveZ = centerZ + L.canopyD * 0.5 * Math.cos(slopeAng) - 0.03 * S;
        const frontEaveY = midY - L.canopyD * 0.5 * Math.sin(slopeAng) - 0.10 * S;

        for (let i = 0; i < stripeCount; i++) {
            const sx = -L.canopyW * 0.5 + (i + 0.5) * stripeW;
            const matS = i % 2 === 0 ? matAwningA : matAwningB;
            const st = makeMesh(`awning_stripe_${i + 1}`, stripeGeo, matS);
            st.position.set(sx, midY, centerZ);
            st.rotation.x = slopeAng;
            const vl = makeMesh(`awning_valance_${i + 1}`, valanceGeo, matS);
            vl.position.set(sx, frontEaveY, frontEaveZ);
            animGroup.add(st, vl);
        }
        stripeGeo.dispose(); valanceGeo.dispose();
        canopyPeakY = midY + L.canopyD * 0.5 * Math.sin(slopeAng) + 0.08 * S;
    } else {
        const ridgeY = frontTopY + L.peakRise;
        const slopeRun = L.canopyD * 0.5;
        const slopeLen = Math.hypot(slopeRun, L.peakRise) + 0.06 * S;
        const peakAng = Math.atan2(L.peakRise, slopeRun);

        const ridgeBeam = markNamedPart(makeMesh('booth_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.10 * S, 0.15 * S, 0.15 * S, 0.028 * S, 2, 2.5)), matWoodDark));
        ridgeBeam.position.set(0, ridgeY + 0.02 * S, 0);
        animGroup.add(ridgeBeam);

        for (const sx of [-1, 1]) {
            const tagX = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`gable_kingpost_${tagX}`, [sx * L.postX, frontTopY - 0.04 * S, 0], [sx * L.postX, ridgeY, 0], 0.052 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`gable_rafter_f_${tagX}`, [sx * L.postX, ridgeY, 0], [sx * L.postX, frontTopY - 0.02 * S, L.postFrontZ], 0.042 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`gable_rafter_b_${tagX}`, [sx * L.postX, ridgeY, 0], [sx * L.postX, frontTopY - 0.02 * S, L.postRearZ], 0.042 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S });
        }

        const slopeGeo = makeRoundedBox(stripeW - 0.004 * S, 0.08 * S, slopeLen, 0.022 * S, 2, 2.4);
        const valanceGeo = makeRoundedBox(stripeW - 0.008 * S, 0.20 * S, 0.045 * S, 0.018 * S, 2, 2.35);
        for (const sz of [-1, 1]) {
            const sideTag = sz > 0 ? 'f' : 'b';
            const midZ = sz * slopeRun * 0.5;
            const midY = (ridgeY + frontTopY) * 0.5 + 0.03 * S;
            const eaveZ = sz * (slopeRun - 0.02 * S);
            const eaveY = frontTopY - 0.08 * S;
            for (let i = 0; i < stripeCount; i++) {
                const sx = -L.canopyW * 0.5 + (i + 0.5) * stripeW;
                const matS = i % 2 === 0 ? matAwningA : matAwningB;
                const st = makeMesh(`awning_peak_${sideTag}_${i + 1}`, slopeGeo, matS);
                st.position.set(sx, midY, midZ);
                st.rotation.x = sz * peakAng;
                const vl = makeMesh(`awning_valance_${sideTag}_${i + 1}`, valanceGeo, matS);
                vl.position.set(sx, eaveY, eaveZ);
                animGroup.add(st, vl);
            }
        }
        slopeGeo.dispose(); valanceGeo.dispose();
        canopyPeakY = ridgeY + 0.10 * S;
    }

    // Front Fascia Banner Plaque + 512px Market Decal
    const fasciaBoard = markNamedPart(makeMesh('booth_fascia_plaque', makeRoundedBox(1.16 * S, 0.28 * S, 0.06 * S, 0.018 * S, 2, 2.5), matWoodDark));
    fasciaBoard.position.set(0, frontTopY - 0.08 * S, L.postFrontZ + 0.08 * S);
    animGroup.add(fasciaBoard);

    const fasciaDecalMat = makeCanvasDecal('mat_booth_fascia_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#4B2E18';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#FFF4E0';
        ctx2d.font = 'bold 56px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MARKET STALL', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 144, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('booth_fascia_text', fasciaBoard, fasciaDecalMat, [1.06 * S, 0.22 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

    // Hero Asymmetric Accent 1: Hanging Harbor Lantern on Left Front Post (+X)
    const lanX = L.postX + 0.26 * S;
    const lanTopY = frontTopY - 0.18 * S;
    const lanZ = L.postFrontZ + 0.06 * S;
    makeStrutBetween('lantern_bracket_arm', [L.postX, lanTopY, L.postFrontZ], [lanX + 0.04 * S, lanTopY, lanZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('lantern_bracket_brace', [L.postX, lanTopY - 0.22 * S, L.postFrontZ], [lanX - 0.04 * S, lanTopY, lanZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('lantern_chain', [lanX, lanTopY, lanZ], [lanX, lanTopY - 0.16 * S, lanZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const rLantern = 0.095 * S;
    const lanCap = makeMesh('lantern_brass_cap', makeLatheProfile([[0, 0], [rLantern * 1.15, 0], [rLantern * 0.85, 0.06 * S], [rLantern * 0.35, 0.10 * S], [0, 0.11 * S]], 10), matBrass);
    lanCap.position.set(lanX, lanTopY - 0.26 * S, lanZ);
    const lanGlass = markNamedPart(makeMesh('lantern_glass_globe', makeLatheProfile([[0, -0.09 * S], [rLantern * 0.72, -0.09 * S], [rLantern, 0], [rLantern * 0.78, 0.09 * S], [0, 0.09 * S]], 12), matLanternGlass, false));
    lanGlass.position.set(lanX, lanTopY - 0.35 * S, lanZ);
    const lanCore = makeMesh('lantern_glow_core', makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.35 }), matLanternCore, false);
    lanCore.position.set(lanX, lanTopY - 0.35 * S, lanZ);
    const lanBase = makeMesh('lantern_iron_base', makeLatheProfile([[0, -0.04 * S], [rLantern * 0.82, -0.02 * S], [rLantern * 0.92, 0.02 * S], [0, 0.02 * S]], 10), matIron);
    lanBase.position.set(lanX, lanTopY - 0.45 * S, lanZ);
    animGroup.add(lanCap, lanGlass, lanCore, lanBase);

    // Structure Knob: Display Goods, Hanging Signboard, Produce Crates & Brass Scale
    if (hasDisplayGoods) {
        // Hero Asymmetric Accent 2: Hanging Wooden Signboard on Right Front Post (-X)
        const signX = -(L.postX + 0.34 * S);
        const signTopY = frontTopY - 0.22 * S;
        const signZ = L.postFrontZ;
        makeStrutBetween('sign_bracket_arm', [-L.postX, signTopY, signZ], [signX - 0.20 * S, signTopY, signZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        for (const dx of [-0.14 * S, 0.14 * S]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'in' : 'out'}`, [signX + dx, signTopY, signZ], [signX + dx, signTopY - 0.16 * S, signZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }
        const signBoard = markNamedPart(makeMesh('booth_hanging_sign', makeRoundedBox(0.46 * S, 0.42 * S, 0.075 * S, 0.02 * S, 2, 2.45), matWoodMain));
        signBoard.position.set(signX, signTopY - 0.36 * S, signZ);
        animGroup.add(signBoard);

        const emblemMat = makeCanvasDecal('mat_booth_sign_emblem', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: pal.awningA });
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.16 });
        mountSurfaceDecal('sign_emblem_f', signBoard, emblemMat, [0.32 * S, 0.32 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });
        mountSurfaceDecal('sign_emblem_b', signBoard, emblemMat, [0.32 * S, 0.32 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup });

        // 2 Angled Countertop Produce Crates with Plump Vinyl Fruit
        const crateGeo = makeRecessedPanel(0.48 * S, 0.16 * S, 0.38 * S, 0.04 * S, 0.09 * S, 0.014 * S, { upAxis: '+y' });
        const rFruit = 0.068 * S;
        const fruitGeo = makeSmoothBlob(rFruit, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.94 });
        const crateConfigs = [
            { tag: 'l', x: 0.56 * S, mat: matFruitRed, ry: -0.06 },
            { tag: 'c', x: -0.02 * S, mat: matFruitGold, ry: 0.04 }
        ];
        for (const cfg of crateConfigs) {
            const cr = markNamedPart(makeMesh(`counter_crate_${cfg.tag}`, crateGeo, matWoodMain));
            cr.position.set(cfg.x, L.counterTopY + 0.07 * S, L.counterTopZ + 0.04 * S);
            cr.rotation.y = cfg.ry;
            animGroup.add(cr);
            for (const [fi, fx, fy, fz] of [
                [1, -0.11 * S, 0.12 * S, -0.06 * S], [2, 0.02 * S, 0.12 * S, -0.05 * S],
                [3, 0.13 * S, 0.12 * S, -0.04 * S], [4, -0.05 * S, 0.12 * S, 0.07 * S],
                [5, 0.08 * S, 0.12 * S, 0.07 * S], [6, 0.01 * S, 0.19 * S, 0.01 * S]
            ]) {
                const fr = makeMesh(`crate_${cfg.tag}_fruit_${fi}`, fruitGeo, cfg.mat);
                fr.position.set(cfg.x + fx, L.counterTopY + fy, L.counterTopZ + 0.04 * S + fz);
                animGroup.add(fr);
            }
        }
        crateGeo.dispose();

        // Woven Counter Basket with Green Melons
        const rBasket = 0.21 * S;
        const basket = markNamedPart(makeMesh('counter_woven_basket', makeLatheProfile([[0, 0], [rBasket * 0.72, 0], [rBasket * 0.96, 0.15 * S], [rBasket, 0.20 * S], [rBasket * 0.84, 0.20 * S], [rBasket * 0.68, 0.04 * S], [0, 0.04 * S]], 14), matBasket));
        basket.position.set(-0.62 * S, L.counterTopY - 0.008 * S, L.counterTopZ + 0.06 * S);
        animGroup.add(basket);
        for (const [mi, mx, my, mz] of [[1, -0.06 * S, 0.16 * S, -0.03 * S], [2, 0.06 * S, 0.16 * S, 0.04 * S], [3, 0.0, 0.22 * S, 0.0]]) {
            const mel = makeMesh(`basket_melon_${mi}`, fruitGeo, matFruitGreen);
            mel.scale.set(1.22, 1.05, 1.22);
            mel.position.set(-0.62 * S + mx, L.counterTopY + my, L.counterTopZ + 0.06 * S + mz);
            animGroup.add(mel);
        }
        fruitGeo.dispose();

        // Small Brass Merchant Balance Scale on Counter Right Edge
        const scX = -(L.boothW * 0.39), scZ = L.counterTopZ - 0.10 * S;
        const scBase = makeMesh('scale_brass_base', makeLatheProfile([[0, 0], [0.09 * S, 0], [0.075 * S, 0.03 * S], [0.025 * S, 0.05 * S], [0.018 * S, 0.30 * S], [0, 0.32 * S]], 12), matBrass);
        scBase.position.set(scX, L.counterTopY - 0.006 * S, scZ);
        const scBeam = makeMesh('scale_brass_beam', makeRoundedBox(0.30 * S, 0.022 * S, 0.022 * S, 0.008 * S, 1, 2.5), matBrass);
        scBeam.position.set(scX, L.counterTopY + 0.29 * S, scZ);
        scBeam.rotation.z = 0.08;
        animGroup.add(scBase, scBeam);
        const panGeo = makeLatheProfile([[0, 0], [0.068 * S, 0.015 * S], [0.072 * S, 0.026 * S], [0, 0.018 * S]], 10);
        for (const sgn of [-1, 1]) {
            const px = scX + sgn * 0.13 * S;
            const pyTop = L.counterTopY + 0.29 * S + sgn * 0.010 * S;
            makeStrutBetween(`scale_wire_${sgn > 0 ? 'l' : 'r'}`, [px, pyTop, scZ], [px, pyTop - 0.13 * S, scZ], 0.005 * S, matIron, { parent: animGroup, embed: 0.008 * S });
            const pan = makeMesh(`scale_pan_${sgn > 0 ? 'l' : 'r'}`, panGeo, matBrass);
            pan.position.set(px, pyTop - 0.145 * S, scZ);
            animGroup.add(pan);
        }
        panGeo.dispose();

        // Plinth-Clamped Side Supply Crate & Jar (strictly inside plinth bounds!)
        const sideCrateW = 0.42 * S, sideCrateH = 0.34 * S, sideCrateD = 0.42 * S;
        const maxSideX = L.plinthW * 0.5 - sideCrateW * 0.5 - 0.05 * S;
        const sideCrateX = -Math.min(L.boothW * 0.5 + 0.25 * S, maxSideX);
        const sideCrate = markNamedPart(makeMesh('plinth_supply_crate', makeRoundedBox(sideCrateW, sideCrateH, sideCrateD, 0.024 * S, 2, 2.45), matWoodMain));
        sideCrate.position.set(sideCrateX, L.plinthH + sideCrateH * 0.5 - 0.01 * S, 0.18 * S);
        sideCrate.rotation.y = 0.08;
        const sideBand = makeMesh('plinth_crate_strap', makeRoundedBox(sideCrateW + 0.016 * S, 0.05 * S, sideCrateD + 0.016 * S, 0.01 * S, 1, 2.6), matIron);
        sideBand.position.set(sideCrateX, L.plinthH + sideCrateH * 0.5 - 0.01 * S, 0.18 * S);
        sideBand.rotation.y = 0.08;
        animGroup.add(sideCrate, sideBand);

        // Rear Shelf Ceramic Jars (adds silhouette detail in front & back-3/4 views)
        const jarGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.095 * S, 0.09 * S], [0.082 * S, 0.18 * S], [0.052 * S, 0.22 * S], [0.062 * S, 0.25 * S], [0, 0.25 * S]], 12);
        for (const [ji, jx, jy, matJ] of [
            [1, -0.52 * S, L.floorY + 1.26 * S, matAwningA],
            [2, 0.36 * S, L.floorY + 1.26 * S, matBasket],
            [3, -0.18 * S, L.floorY + 1.62 * S, matBrass]
        ]) {
            const jar = makeMesh(`shelf_jar_${ji}`, jarGeo, matJ);
            jar.position.set(jx, jy, L.postRearZ + 0.16 * S);
            animGroup.add(jar);
        }
        jarGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.boothD * 0.5 + 0.35 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, canopyPeakY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, L.counterTopY, L.counterTopZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinth, deck, counterBody, counterTop, backWall], { name: 'col_booth_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(animGroup, { name: 'col_booth_bounds', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}