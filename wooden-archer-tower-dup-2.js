// Asset: wooden_archer_tower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (static_diorama) | Stylized Wooden Archer Watchtower
export const meta = {
    id: 'wooden_archer_tower',
    name: 'Wooden Archer Tower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'tower_fortification', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['tower', 'archer', 'wooden', 'medieval', 'watchtower', 'fortification', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_crimson', options: ['oak_crimson', 'cedar_royal', 'pine_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.8, min: 4.8, max: 7.0, step: 0.55 },
        hasRoofCanopy: { type: 'boolean', group: 'structure', default: true },
        hasBannerAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oak Crimson Watchtower', values: { colorway: 'oak_crimson', accentColor: '', towerHeight: 5.8, hasRoofCanopy: true, hasBannerAndBrazier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Lookout', values: { colorway: 'pine_ranger', accentColor: '', towerHeight: 4.8, hasRoofCanopy: false, hasBannerAndBrazier: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Keep Tower', values: { colorway: 'cedar_royal', accentColor: '', towerHeight: 7.0, hasRoofCanopy: true, hasBannerAndBrazier: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Beacon Watch', values: { colorway: 'oak_crimson', accentColor: '#FF9E2C', towerHeight: 6.35, hasRoofCanopy: true, hasBannerAndBrazier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Battlement Tower', values: { colorway: 'cedar_royal', accentColor: '#FF9E2C', towerHeight: 5.8, hasRoofCanopy: false, hasBannerAndBrazier: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_stone_gatehouse', 'wooden_palisade_wall', 'medieval_siege_ballista', 'knight_guard_barracks'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeBonePivot,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeSubdividedSheet,
        makeStrutBetween, bakeConvexEdgeHighlight, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_crimson', 'cedar_royal', 'pine_ranger'], 'oak_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.8, 7.0, 5.8);
    const hasRoofCanopy = options.hasRoofCanopy !== undefined ? Boolean(options.hasRoofCanopy) : true;
    const hasBannerAndBrazier = options.hasBannerAndBrazier !== undefined ? Boolean(options.hasBannerAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasRoofCanopy, hasBannerAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_crimson: { timber: '#8F5E34', plank: '#A87444', darkWood: '#5A381E', stone: '#78808C', roof: '#46586E', cloth: '#C43846', glow: '#FF9E2C' },
        cedar_royal: { timber: '#8A5432', plank: '#A46A42', darkWood: '#4E2F1B', stone: '#707886', roof: '#344A68', cloth: '#2F6FD6', glow: '#FFB842' },
        pine_ranger: { timber: '#9B6E3E', plank: '#B58550', darkWood: '#5E4022', stone: '#767E78', roof: '#3B5C47', cloth: '#3B8C5A', glow: '#FFAA3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.26 * S;
    const deckH = 0.24 * S;
    const parapetH = 1.06 * S;
    const canopyPostH = 1.48 * S;
    const pitchH = 1.56 * S;
    const shaftH = Math.max(2.4 * S, (towerHeight * S) - plinthH - deckH - parapetH - (hasRoofCanopy ? canopyPostH * 0.68 : 0));
    const deckY = plinthH + shaftH;
    const deckTopY = deckY + deckH * 0.5;
    const parapetTopY = deckTopY + parapetH;
    const roofBaseY = parapetTopY + canopyPostH - 0.08 * S;

    const L = strictLayout({
        S,
        plinthW: 3.9 * S, plinthH, plinthD: 3.9 * S,
        curbW: 2.86 * S, curbH: 0.34 * S, curbD: 2.86 * S,
        baseSpan: 1.18 * S, topSpan: 0.92 * S,
        shaftH, midY: plinthH + shaftH * 0.50,
        deckW: 2.96 * S, deckH, deckD: 2.96 * S,
        deckY, deckTopY, parapetH, parapetTopY,
        canopyPostH, roofBaseY,
        roofW: 3.56 * S, roofD: 3.56 * S, pitchH, roofThick: 0.16 * S,
        roofSag: (roleProfile.roofSag || 0.09) * S,
        rPost: 0.13 * S, rBrace: 0.055 * S, rPole: 0.048 * S,
        hasRoofCanopy, hasBannerAndBrazier
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, weathering: 'subtle' });
    const matPlank = makeMat('mat_tower_plank', 'wood_natural', { color: pal.plank, roughness: 0.78, metalness: 0.02 });
    const matDarkWood = makeMat('mat_tower_dark_wood', 'wood_natural', { color: pal.darkWood, roughness: 0.72, metalness: 0.03 });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', { color: pal.roof, roughness: 0.58, metalness: 0.06, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_tower_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGrass = makeMat('mat_tower_grass', 'primary_surface', { color: '#56A846', roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_tower_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matHeraldry = makeCanvasDecal('mat_tower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.cloth, primaryColor: '#E6B84C', accentColor: pal.darkWood
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_plank) matByName.mat_tower_plank.color.set(p.plank);
        if (matByName.mat_tower_dark_wood) matByName.mat_tower_dark_wood.color.set(p.darkWood);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_cloth) matByName.mat_tower_cloth.color.set(p.cloth);
        if (matByName.mat_tower_beacon_glow) {
            matByName.mat_tower_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_beacon_glow, g, 0.24);
            setNightEmissive(matByName.mat_tower_beacon_glow, g, 1.65);
        }
    });

    // 1. Stone Plinth, Stepped Foundation Curb & Ground Diorama Accents
    const plinth = markNamedPart(makeMesh('tower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const stoneCurb = markNamedPart(makeMesh('tower_stone_curb', makeRoundedBox(L.curbW, L.curbH, L.curbD, 0.06 * S, 2, 2.45, 0.92), matStone));
    stoneCurb.position.set(0, L.plinthH + L.curbH * 0.5 - 0.02 * S, 0);
    animGroup.add(stoneCurb);

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.44 * S, 0.56 * S, 0.05 * S, 2, 2.45, 0.88));
    const bandGeo = makeRoundedBox(0.32 * S, 0.14 * S, 0.32 * S, 0.025 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`tower_footing_${tag}`, footingGeo, matStone);
            foot.position.set(sx * L.baseSpan, L.plinthH + 0.20 * S, sz * L.baseSpan);
            animGroup.add(foot);

            // Battered main timber corner leg
            makeStrutBetween(
                `tower_leg_${tag}`,
                [sx * L.baseSpan, L.plinthH + 0.16 * S, sz * L.baseSpan],
                [sx * L.topSpan, L.deckY + 0.04 * S, sz * L.topSpan],
                [L.rPost * 1.12, L.rPost * 0.92],
                matTimber,
                { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            );

            // Iron reinforcement collar at mid-deck height
            const midSpan = (L.baseSpan + L.topSpan) * 0.5;
            const band = makeMesh(`leg_iron_band_${tag}`, bandGeo, matIron);
            band.position.set(sx * midSpan, L.midY, sz * midSpan);
            animGroup.add(band);
        }
    }
    footingGeo.dispose();
    bandGeo.dispose();

    // Ground bushes strictly clamped inside plinth footprint
    const bushGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.10 });
    for (const [bi, bx, bz] of [
        [1, L.plinthW * 0.34, L.plinthD * 0.32],
        [2, -L.plinthW * 0.35, -L.plinthD * 0.33],
        [3, L.plinthW * 0.33, -L.plinthD * 0.34]
    ]) {
        const bush = makeMesh(`plinth_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.14 * S, bz);
        bush.rotation.y = (rand() - 0.5) * 1.2;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 2. Mid-Level Landing Deck, Ledger Beams & X-Bracing
    const midSpan = (L.baseSpan + L.topSpan) * 0.5;
    const midDeckW = midSpan * 2.02;
    const midDeck = markNamedPart(makeMesh('tower_mid_deck', makeRoundedBox(midDeckW, 0.16 * S, midDeckW, 0.03 * S, 2, 2.5), matPlank));
    midDeck.position.set(0, L.midY, 0);
    animGroup.add(midDeck);

    // Cross X-bracing on left (-X), right (+X), back (-Z), and upper front (+Z)
    const botY = L.plinthH + 0.38 * S;
    const topBraceY = L.deckY - 0.16 * S;
    const braceTiers = [
        { y0: botY, y1: L.midY - 0.06 * S, s0: L.baseSpan * 0.96, s1: midSpan * 0.98, name: 'low', skipFront: true },
        { y0: L.midY + 0.06 * S, y1: topBraceY, s0: midSpan * 0.98, s1: L.topSpan * 0.98, name: 'hi', skipFront: false }
    ];
    for (const tier of braceTiers) {
        const sides = [
            { tag: 'l', axis: 'x', sgn: 1 },
            { tag: 'r', axis: 'x', sgn: -1 },
            { tag: 'b', axis: 'z', sgn: -1 }
        ];
        if (!tier.skipFront) sides.push({ tag: 'f', axis: 'z', sgn: 1 });
        for (const side of sides) {
            const offA = 0.024 * S;
            const offB = -0.024 * S;
            if (side.axis === 'z') {
                makeStrutBetween(
                    `brace_${tier.name}_${side.tag}_a`,
                    [-tier.s0, tier.y0, side.sgn * (tier.s0 + offA)],
                    [tier.s1, tier.y1, side.sgn * (tier.s1 + offA)],
                    L.rBrace, matDarkWood, { parent: animGroup, embed: 0.03 * S }
                );
                makeStrutBetween(
                    `brace_${tier.name}_${side.tag}_b`,
                    [tier.s0, tier.y0, side.sgn * (tier.s0 + offB)],
                    [-tier.s1, tier.y1, side.sgn * (tier.s1 + offB)],
                    L.rBrace, matDarkWood, { parent: animGroup, embed: 0.03 * S }
                );
            } else {
                makeStrutBetween(
                    `brace_${tier.name}_${side.tag}_a`,
                    [side.sgn * (tier.s0 + offA), tier.y0, -tier.s0],
                    [side.sgn * (tier.s1 + offA), tier.y1, tier.s1],
                    L.rBrace, matDarkWood, { parent: animGroup, embed: 0.03 * S }
                );
                makeStrutBetween(
                    `brace_${tier.name}_${side.tag}_b`,
                    [side.sgn * (tier.s0 + offB), tier.y0, tier.s0],
                    [side.sgn * (tier.s1 + offB), tier.y1, -tier.s1],
                    L.rBrace, matDarkWood, { parent: animGroup, embed: 0.03 * S }
                );
            }
        }
    }

    // 3. Front Access Ladder (Plinth -> Mid Deck -> Archer Platform)
    const ladHalfW = 0.28 * S;
    const ladBotZ = Math.min(L.plinthD * 0.5 - 0.24 * S, L.baseSpan + 0.42 * S);
    const ladMidZ = midSpan + 0.14 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `ladder_low_rail_${sx > 0 ? 'l' : 'r'}`,
            [sx * ladHalfW, L.plinthH - 0.01 * S, ladBotZ],
            [sx * ladHalfW, L.midY + 0.06 * S, ladMidZ],
            0.042 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S }
        );
    }
    const lowRungs = 6;
    for (let i = 1; i <= lowRungs; i++) {
        const t = i / (lowRungs + 1);
        const ry = L.plinthH + t * (L.midY - L.plinthH);
        const rz = ladBotZ + t * (ladMidZ - ladBotZ);
        makeStrutBetween(`ladder_low_rung_${i}`, [-ladHalfW, ry, rz], [ladHalfW, ry, rz], 0.026 * S, matPlank, { parent: animGroup, embed: 0.015 * S });
    }

    // Upper interior ladder flight (Mid Deck -> Archer Deck)
    const upLadX = 0.22 * S;
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `ladder_hi_rail_${sx > 0 ? 'l' : 'r'}`,
            [upLadX + sx * 0.22 * S, L.midY + 0.04 * S, 0.32 * S],
            [upLadX + sx * 0.22 * S, L.deckY - 0.02 * S, -0.18 * S],
            0.036 * S, matDarkWood, { parent: animGroup, embed: 0.02 * S }
        );
    }
    for (let i = 1; i <= 5; i++) {
        const t = i / 6;
        const ry = L.midY + 0.04 * S + t * (L.deckY - L.midY - 0.06 * S);
        const rz = 0.32 * S - t * 0.50 * S;
        makeStrutBetween(`ladder_hi_rung_${i}`, [upLadX - 0.22 * S, ry, rz], [upLadX + 0.22 * S, ry, rz], 0.022 * S, matPlank, { parent: animGroup, embed: 0.015 * S });
    }

    // 4. Cantilevered Corbels & Overhanging Archer Platform Deck
    const corbelOut = L.deckW * 0.45;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            makeStrutBetween(
                `corbel_x_${tag}`,
                [sx * L.topSpan, L.deckY - 0.68 * S, sz * L.topSpan],
                [sx * corbelOut, L.deckY - 0.04 * S, sz * L.topSpan],
                0.062 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S }
            );
            makeStrutBetween(
                `corbel_z_${tag}`,
                [sx * L.topSpan, L.deckY - 0.68 * S, sz * L.topSpan],
                [sx * L.topSpan, L.deckY - 0.04 * S, sz * corbelOut],
                0.062 * S, matDarkWood, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    const archerDeck = markNamedPart(makeMesh('tower_archer_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.045 * S, 2, 2.45), matPlank));
    archerDeck.position.set(0, L.deckY, 0);
    animGroup.add(archerDeck);

    const deckRim = makeMesh('tower_deck_rim', makeRoundedBox(L.deckW + 0.14 * S, 0.14 * S, L.deckD + 0.14 * S, 0.03 * S, 2, 2.5), matDarkWood);
    deckRim.position.set(0, L.deckY - 0.02 * S, 0);
    animGroup.add(deckRim);

    // 5. Battlement Parapet, Corner Posts, Merlons & Heraldic Shields
    const postHalf = L.deckW * 0.44;
    const parPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.parapetH + 0.08 * S, 0.24 * S, 0.035 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`parapet_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, parPostGeo, matTimber);
            p.position.set(sx * postHalf, L.deckTopY + L.parapetH * 0.5, sz * postHalf);
            animGroup.add(p);
        }
    }
    parPostGeo.dispose();

    const breastH = L.parapetH * 0.66;
    const breastSpan = L.deckW - 0.48 * S;
    const merlonH = L.parapetH * 0.42;
    const breastGeoX = makeRoundedBox(breastSpan, breastH, 0.16 * S, 0.025 * S, 2, 2.5);
    const breastGeoZ = makeRoundedBox(0.16 * S, breastH, breastSpan, 0.025 * S, 2, 2.5);
    const merlonGeoX = bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, merlonH, 0.19 * S, 0.03 * S, 2, 2.5));
    const merlonGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, merlonH, 0.54 * S, 0.03 * S, 2, 2.5));

    for (const sgn of [-1, 1]) {
        const bwZ = makeMesh(`parapet_wall_${sgn > 0 ? 'f' : 'b'}`, breastGeoX, matPlank);
        bwZ.position.set(0, L.deckTopY + breastH * 0.5 - 0.02 * S, sgn * postHalf);
        animGroup.add(bwZ);

        const bwX = makeMesh(`parapet_wall_${sgn > 0 ? 'l' : 'r'}`, breastGeoZ, matPlank);
        bwX.position.set(sgn * postHalf, L.deckTopY + breastH * 0.5 - 0.02 * S, 0);
        animGroup.add(bwX);

        for (const [mi, off] of [[-0.66 * S, 1], [0, 2], [0.66 * S, 3]].map(([v, idx]) => [idx, v])) {
            const mZ = makeMesh(`merlon_${sgn > 0 ? 'f' : 'b'}_${mi}`, merlonGeoX, matTimber);
            mZ.position.set(off, L.deckTopY + breastH + merlonH * 0.44, sgn * postHalf);
            animGroup.add(mZ);

            const mX = makeMesh(`merlon_${sgn > 0 ? 'l' : 'r'}_${mi}`, merlonGeoZ, matTimber);
            mX.position.set(sgn * postHalf, L.deckTopY + breastH + merlonH * 0.44, off);
            animGroup.add(mX);
        }
    }
    breastGeoX.dispose(); breastGeoZ.dispose(); merlonGeoX.dispose(); merlonGeoZ.dispose();

    // Heraldic Heater Shields mounted proud of front, left, right breastworks
    const shieldPts = [
        [-0.34 * S, 0.36 * S], [0.34 * S, 0.36 * S],
        [0.32 * S, -0.02 * S], [0.18 * S, -0.28 * S],
        [0, -0.42 * S], [-0.18 * S, -0.28 * S], [-0.32 * S, -0.02 * S]
    ];
    const shieldGeo = makeBeveledExtrude(shieldPts, 0.08 * S, 0.02 * S, { axis: 'z', cornerRadius: 0.03 * S });
    const bossGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.0, scaleZ: 0.55 });
    const shieldY = L.deckTopY + 0.44 * S;

    const frontShield = markNamedPart(makeMesh('tower_front_shield', shieldGeo, matCloth));
    frontShield.position.set(0, shieldY, postHalf + 0.13 * S);
    animGroup.add(frontShield);
    mountSurfaceDecal('tower_shield_crest', frontShield, matHeraldry, [0.46 * S, 0.52 * S], {
        face: '+z', offsetUV: [0, 0.02 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    for (const sgn of [-1, 1]) {
        const sMesh = makeMesh(`tower_side_shield_${sgn > 0 ? 'l' : 'r'}`, shieldGeo, matCloth);
        sMesh.position.set(sgn * (postHalf + 0.13 * S), shieldY, 0);
        sMesh.rotation.y = sgn * Math.PI * 0.5;
        const boss = makeMesh(`shield_boss_${sgn > 0 ? 'l' : 'r'}`, bossGeo, matBrass);
        boss.position.set(sgn * (postHalf + 0.18 * S), shieldY + 0.02 * S, 0);
        boss.rotation.y = sgn * Math.PI * 0.5;
        animGroup.add(sMesh, boss);
    }
    shieldGeo.dispose(); bossGeo.dispose();

    // 6. Platform Interior Details: Archer Quiver Barrel + Arrows + Supply Crate
    const rBarrel = 0.24 * S;
    const barrelH = 0.62 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0], [rBarrel * 0.86, 0], [rBarrel, barrelH * 0.45],
        [rBarrel * 0.90, barrelH], [rBarrel * 0.76, barrelH],
        [rBarrel * 0.76, barrelH * 0.84], [0, barrelH * 0.84]
    ], 12);
    const barrelX = -0.82 * S, barrelZ = -0.78 * S;
    const barrel = markNamedPart(makeMesh('archer_quiver_barrel', barrelGeo, matTimber));
    barrel.position.set(barrelX, L.deckTopY - 0.01 * S, barrelZ);
    animGroup.add(barrel);

    const hoopGeo = makeLatheProfile([
        [0, 0], [rBarrel * 1.03, 0], [rBarrel * 1.04, 0.055 * S], [0, 0.055 * S]
    ], 12);
    for (const [hi, hy] of [[1, 0.14 * S], [2, 0.46 * S]]) {
        const hoop = makeMesh(`barrel_hoop_${hi}`, hoopGeo, matIron);
        hoop.position.set(barrelX, L.deckTopY + hy, barrelZ);
        animGroup.add(hoop);
    }
    hoopGeo.dispose();

    // Fletched arrows sticking out of the quiver barrel
    const arrowOffsets = [[-0.06, -0.05, 0.08, -0.06], [0.06, -0.04, -0.07, 0.08], [0, 0.06, 0.05, 0.07], [-0.04, 0.05, -0.09, -0.05], [0.05, 0.03, 0.06, -0.09]];
    for (let ai = 0; ai < arrowOffsets.length; ai++) {
        const [ax, az, tx, tz] = arrowOffsets[ai];
        makeStrutBetween(
            `archer_arrow_${ai + 1}`,
            [barrelX + ax * S, L.deckTopY + barrelH * 0.72, barrelZ + az * S],
            [barrelX + (ax + tx) * S, L.deckTopY + barrelH + 0.46 * S, barrelZ + (az + tz) * S],
            0.014 * S, matPlank, { parent: animGroup, embed: 0.01 * S, radialSeg: 6 }
        );
    }

    const crate = makeMesh('archer_supply_crate', makeRoundedBox(0.56 * S, 0.46 * S, 0.56 * S, 0.03 * S, 2, 2.5), matDarkWood);
    crate.position.set(0.80 * S, L.deckTopY + 0.22 * S, -0.78 * S);
    crate.rotation.y = 0.18;
    animGroup.add(crate);

    // 7. Conditional Pitched Flared Canopy Roof vs Open Battlement Finials
    if (L.hasRoofCanopy) {
        const canPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.canopyPostH + 0.06 * S, 0.18 * S, 0.03 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cp = makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, canPostGeo, matTimber);
                cp.position.set(sx * postHalf, L.parapetTopY + L.canopyPostH * 0.5 - 0.02 * S, sz * postHalf);
                animGroup.add(cp);
            }
        }
        canPostGeo.dispose();

        // Roof tie-beams under eaves
        const tieY = L.roofBaseY - 0.04 * S;
        for (const sgn of [-1, 1]) {
            makeStrutBetween(`roof_tie_z_${sgn > 0 ? 'f' : 'b'}`, [-postHalf, tieY, sgn * postHalf], [postHalf, tieY, sgn * postHalf], 0.065 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S });
            makeStrutBetween(`roof_tie_x_${sgn > 0 ? 'l' : 'r'}`, [sgn * postHalf, tieY, -postHalf], [sgn * postHalf, tieY, postHalf], 0.065 * S, matDarkWood, { parent: animGroup, embed: 0.04 * S });
        }

        const roofMesh = markNamedPart(makeMesh('tower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, L.roofBaseY, 0);
        animGroup.add(roofMesh);

        // Matching left/right timber gables derived from evalFlaredRoofY(..., 'x')
        const gHalfD = postHalf + 0.06 * S;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(postHalf, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sgn of [-1, 1]) {
            const g = makeMesh(`tower_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlank);
            g.position.set(sgn * (postHalf - 0.02 * S), L.roofBaseY, 0);
            animGroup.add(g);
        }
        gableGeo.dispose();

        const ridgeBeam = makeMesh('tower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.20 * S, 0.22 * S, 0.035 * S, 2, 2.5)), matDarkWood);
        ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeBeam);

        const finGeo = makeLatheProfile([[0, 0], [0.09 * S, 0.02 * S], [0.05 * S, 0.18 * S], [0.10 * S, 0.28 * S], [0, 0.44 * S]], 10);
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`roof_finial_${sgn > 0 ? 'l' : 'r'}`, finGeo, matBrass);
            fin.position.set(sgn * (L.roofW * 0.48), L.roofBaseY + L.pitchH + 0.12 * S, 0);
            animGroup.add(fin);
        }
        finGeo.dispose();
    } else {
        const capGeo = makeLatheProfile([[0, 0], [0.13 * S, 0.02 * S], [0.10 * S, 0.16 * S], [0, 0.28 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cap = makeMesh(`open_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
                cap.position.set(sx * postHalf, L.parapetTopY + 0.03 * S, sz * postHalf);
                animGroup.add(cap);
            }
        }
        capGeo.dispose();
    }

    // 8. Hero Asymmetric Accents: War Banner (Skinned Flag), Hanging Lantern & Ground Brazier
    const brazierX = -L.plinthW * 0.34;
    const brazierZ = L.plinthD * 0.34;

    if (L.hasBannerAndBrazier) {
        // Asymmetric war banner pole on front-left (+X, +Z), offset clear of roof eaves
        const poleX = L.hasRoofCanopy ? (L.roofW * 0.5 + 0.16 * S) : (postHalf + 0.14 * S);
        const poleZ = postHalf;
        const poleBotY = L.deckTopY + 0.24 * S;
        const poleTopY = L.hasRoofCanopy ? (L.roofBaseY + L.pitchH + 0.72 * S) : (L.parapetTopY + 2.25 * S);

        makeStrutBetween('banner_pole', [poleX, poleBotY, poleZ], [poleX, poleTopY, poleZ], L.rPole, matDarkWood, { parent: animGroup, embed: 0.02 * S, radialSeg: 8 });
        makeStrutBetween('banner_bracket_low', [postHalf, poleBotY + 0.14 * S, poleZ], [poleX, poleBotY + 0.14 * S, poleZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('banner_bracket_hi', [postHalf, L.parapetTopY - 0.14 * S, poleZ], [poleX, L.parapetTopY - 0.14 * S, poleZ], 0.032 * S, matIron, { parent: animGroup, embed: 0.03 * S });

        const spearGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.04 * S], [0.04 * S, 0.16 * S], [0, 0.34 * S]], 8);
        const spear = makeMesh('banner_finial', spearGeo, matBrass);
        spear.position.set(poleX, poleTopY - 0.02 * S, poleZ);
        animGroup.add(spear);

        // Skinned fluttering pennant flag
        const flagPivot = makeBonePivot('flag_pivot', animGroup, [poleX + L.rPole, poleTopY - 0.34 * S, poleZ], {
            role: 'cloth_flag', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-28, 28], z: [-14, 14] }
        });
        const flagW = 1.18 * S, flagH = 0.58 * S;
        const flagGeo = makeSubdividedSheet(flagW, flagH, 0.022 * S, {
            segX: 10, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.55,
            curveZ: 0.10 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        flagGeo.rotateZ(-Math.PI * 0.5);
        flagGeo.translate(0, flagH * 0.5, 0);
        const flagRig = bindAutoSkinByAxis('banner_flag', flagGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot
        });
        if (flagRig && flagRig.mesh) {
            flagRig.mesh.receiveShadow = false;
            markNamedPart(flagRig.mesh);
        }

        // Hanging Iron Lantern under front-right (-X, +Z) gallery eaves
        const lanX = -postHalf - 0.18 * S;
        const lanZ = postHalf + 0.16 * S;
        const lanBracketY = L.deckY - 0.06 * S;
        makeStrutBetween('lantern_bracket', [-L.topSpan, lanBracketY - 0.18 * S, L.topSpan], [lanX, lanBracketY, lanZ], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_chain', [lanX, lanBracketY, lanZ], [lanX, lanBracketY - 0.34 * S, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        const lanCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.11 * S, 0.11 * S], [0, 0.16 * S]], 8), matIron);
        lanCap.position.set(lanX, lanBracketY - 0.42 * S, lanZ);
        const lanCore = markNamedPart(makeMesh('lantern_core', makeRoundedBox(0.20 * S, 0.28 * S, 0.20 * S, 0.035 * S, 1, 2.4), matGlow, false));
        lanCore.position.set(lanX, lanBracketY - 0.55 * S, lanZ);
        const lanBase = makeMesh('lantern_base', makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.02 * S, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanBracketY - 0.71 * S, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);

        // Ground Signal Brazier strictly clamped inside plinth
        const brazPed = makeMesh('brazier_pedestal', makeRoundedBox(0.50 * S, 0.34 * S, 0.50 * S, 0.04 * S, 2, 2.4, 0.86), matStone);
        brazPed.position.set(brazierX, L.plinthH + 0.16 * S, brazierZ);
        const brazBowl = markNamedPart(makeMesh('brazier_bowl', makeLatheProfile([
            [0, 0], [0.18 * S, 0], [0.22 * S, 0.12 * S], [0.34 * S, 0.32 * S],
            [0.28 * S, 0.34 * S], [0.22 * S, 0.18 * S], [0, 0.18 * S]
        ], 12), matIron));
        brazBowl.position.set(brazierX, L.plinthH + 0.31 * S, brazierZ);
        const brazEmbers = makeMesh('brazier_embers', makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.0 }), matGlow, false);
        brazEmbers.position.set(brazierX, L.plinthH + 0.56 * S, brazierZ);
        animGroup.add(brazPed, brazBowl, brazEmbers);
    }

    // 9. Standard Sockets & Analytical Colliders
    const roofTopY = L.hasRoofCanopy ? (L.roofBaseY + L.pitchH + 0.16 * S) : (L.parapetTopY + 0.10 * S);
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, L.deckTopY, postHalf - 0.36 * S], [0, 0, 0], { accepts: ['weapon_ranged', 'prop_small'] });
    if (L.hasBannerAndBrazier) {
        addSocket('vfx_emitter', animGroup, [brazierX, L.plinthH + 0.68 * S, brazierZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    }

    addCollider({
        name: 'col_tower_shaft', type: 'box', parentNode: animGroup,
        center: [0, (L.plinthH + L.deckY) * 0.5, 0],
        halfExtents: [L.plinthW * 0.48, (L.deckY - L.plinthH) * 0.5 + L.plinthH * 0.5, L.plinthD * 0.48],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tower_gallery', type: 'box', parentNode: animGroup,
        center: [0, L.deckY + (L.parapetH + L.deckH) * 0.5 - L.deckH * 0.25, 0],
        halfExtents: [L.deckW * 0.52, (L.parapetH + L.deckH) * 0.5, L.deckD * 0.52],
        layer: 'architecture'
    });
    if (L.hasRoofCanopy) {
        addCollider({
            name: 'col_tower_roof', type: 'box', parentNode: animGroup,
            center: [0, L.roofBaseY + L.pitchH * 0.5, 0],
            halfExtents: [L.roofW * 0.5, L.pitchH * 0.52, L.roofD * 0.5],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}