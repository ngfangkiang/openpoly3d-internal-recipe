// Asset: market_stall | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi medieval market stall with striped cloth awning, produce crates, brass balance scale, hanging lantern, and optional guild sign, oak barrel & rear spice rack.

export const meta = {
    id: 'market_stall',
    name: 'Medieval Market Stall',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['market', 'stall', 'shop', 'medieval', 'bazaar', 'merchant', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_cream', options: ['crimson_cream', 'royal_gold', 'forest_linen'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stallWidth: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.6, step: 0.3 },
        hasSignAndBarrel: { type: 'boolean', group: 'structure', default: true },
        hasBackShelf: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Market Stall',
            values: { colorway: 'crimson_cream', accentColor: '', stallWidth: 3.0, hasSignAndBarrel: true, hasBackShelf: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Village Booth',
            values: { colorway: 'forest_linen', accentColor: '', stallWidth: 2.4, hasSignAndBarrel: false, hasBackShelf: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Guild Emporium',
            values: { colorway: 'royal_gold', accentColor: '', stallWidth: 3.6, hasSignAndBarrel: true, hasBackShelf: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Night Market',
            values: { colorway: 'crimson_cream', accentColor: '#FF9E2C', stallWidth: 3.0, hasSignAndBarrel: true, hasBackShelf: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Spice Apothecary',
            values: { colorway: 'royal_gold', accentColor: '#FFBE42', stallWidth: 3.3, hasSignAndBarrel: false, hasBackShelf: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['medieval_produce_cart', 'medieval_wooden_barrel', 'medieval_tavern_signpost', 'stylized_merchant_npc'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_cream', 'royal_gold', 'forest_linen'], 'crimson_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stallWidth = clamp(options.stallWidth, 2.4, 3.6, 3.0);
    const hasSignAndBarrel = options.hasSignAndBarrel !== undefined ? Boolean(options.hasSignAndBarrel) : true;
    const hasBackShelf = options.hasBackShelf !== undefined ? Boolean(options.hasBackShelf) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, stallWidth, hasSignAndBarrel, hasBackShelf, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_cream: { awningA: '#C23B48', awningB: '#F5EAD6', woodMain: '#9C6B3F', woodDark: '#684324', jar: '#4D7896', glow: '#FF9E2C' },
        royal_gold: { awningA: '#2D5DA8', awningB: '#F2DC9B', woodMain: '#96653A', woodDark: '#5E3C20', jar: '#8B4A6B', glow: '#FFBE42' },
        forest_linen: { awningA: '#357A50', awningB: '#EFE7D4', woodMain: '#A37246', woodDark: '#614125', jar: '#B5623B', glow: '#FFB03B' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const frontPostZ = 0.72 * S;
    const rearPostZ = -0.82 * S;
    const frontPostH = 2.12 * S;
    const rearPostH = 2.48 * S;
    const postSpanZ = frontPostZ - rearPostZ;
    const roofPitch = Math.atan2(rearPostH - frontPostH, postSpanZ);

    const L = strictLayout({
        S,
        plinthW: (stallWidth + 1.15) * S,
        plinthH: 0.18 * S,
        plinthD: 2.75 * S,
        deckW: (stallWidth + 0.34) * S,
        deckH: 0.05 * S,
        deckD: 2.12 * S,
        frameW: stallWidth * S,
        postW: 0.15 * S,
        postX: (stallWidth * 0.5 - 0.14) * S,
        frontPostZ,
        rearPostZ,
        frontPostH,
        rearPostH,
        counterW: (stallWidth - 0.48) * S,
        counterH: 0.86 * S,
        counterD: 0.68 * S,
        counterZ: 0.50 * S,
        topThick: 0.08 * S,
        roofW: (stallWidth + 0.44) * S,
        roofSlopeD: 2.28 * S,
        roofThick: 0.09 * S,
        roofPitch,
        roofMidZ: (frontPostZ + rearPostZ) * 0.5
    });

    const matStone = makeMat('mat_stall_stone', 'stone_mineral', { color: '#7A828E', roughness: 0.88, metalness: 0.02 });
    const matWoodMain = makeMat('mat_stall_wood_main', 'wood_natural', { color: pal.woodMain, roughness: 0.74, metalness: 0.02 });
    const matWoodDark = makeMat('mat_stall_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.76, metalness: 0.02 });
    const matAwningA = makeMat('mat_stall_awning_a', 'cloth_accent', { color: pal.awningA, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matAwningB = makeMat('mat_stall_awning_b', 'cloth_accent', { color: pal.awningB, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matBurlap = makeMat('mat_stall_burlap', 'cloth_accent', { color: '#D4BA8B', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matIron = makeMat('mat_stall_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_stall_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matApple = makeMat('mat_stall_apple', 'primary_surface', { color: '#C93B4B', roughness: 0.40, metalness: 0.04 });
    const matGoldGoods = makeMat('mat_stall_gold_goods', 'secondary_trim', { color: '#E8A838', roughness: 0.46, metalness: 0.04 });
    const matMelon = makeMat('mat_stall_melon', 'primary_surface', { color: '#4E9A44', roughness: 0.48, metalness: 0.04 });
    const matCeramic = makeMat('mat_stall_ceramic', 'secondary_trim', { color: pal.jar, roughness: 0.32, metalness: 0.06 });
    const matLanternGlow = makeMat('mat_stall_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matGlass = makeMat('mat_stall_lantern_glass', 'glass_clear', {
        color: '#FFF3D6', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.36, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stall_awning_a) matByName.mat_stall_awning_a.color.set(p.awningA);
        if (matByName.mat_stall_awning_b) matByName.mat_stall_awning_b.color.set(p.awningB);
        if (matByName.mat_stall_wood_main) matByName.mat_stall_wood_main.color.set(p.woodMain);
        if (matByName.mat_stall_wood_dark) matByName.mat_stall_wood_dark.color.set(p.woodDark);
        if (matByName.mat_stall_ceramic) matByName.mat_stall_ceramic.color.set(p.jar);
        if (matByName.mat_stall_lantern_glow) {
            matByName.mat_stall_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_stall_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_stall_lantern_glow, g, 1.55);
        }
    });

    // 1. Stone diorama plinth & inset timber deck
    const plinth = markNamedPart(makeMesh('stall_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const deck = markNamedPart(makeMesh('stall_floor_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.02 * S, 2, 2.5), matWoodDark));
    deck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.01 * S, -0.02 * S);
    animGroup.add(deck);

    const baseY = L.plinthH + L.deckH - 0.02 * S;

    // 2. Main merchant counter & recessed front wainscot panels
    const counterBody = markNamedPart(makeMesh('stall_counter_body', makeRoundedBox(L.counterW, L.counterH, L.counterD, 0.04 * S, 2, 2.45, 0.96), matWoodMain));
    counterBody.position.set(0, baseY + L.counterH * 0.5, L.counterZ);
    animGroup.add(counterBody);

    const counterTopY = baseY + L.counterH;
    const counterTop = markNamedPart(makeMesh('stall_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.16 * S, L.topThick, L.counterD + 0.18 * S, 0.03 * S, 2, 2.5)), matWoodDark));
    counterTop.position.set(0, counterTopY + L.topThick * 0.5 - 0.01 * S, L.counterZ);
    animGroup.add(counterTop);

    const panelW = (L.counterW - 0.28 * S) * 0.46;
    const panelGeo = makeRecessedPanel(panelW, L.counterH * 0.68, 0.09 * S, 0.055 * S, 0.045 * S, 0.012 * S);
    for (const sgn of [-1, 1]) {
        const panel = makeMesh(`counter_panel_${sgn > 0 ? 'l' : 'r'}`, panelGeo, matWoodDark);
        panel.position.set(sgn * (panelW * 0.54 + 0.02 * S), baseY + L.counterH * 0.48, L.counterZ + L.counterD * 0.5 + 0.018 * S);
        animGroup.add(panel);
    }
    panelGeo.dispose();

    const rearUnderShelf = makeMesh('counter_rear_shelf', makeRoundedBox(L.counterW - 0.16 * S, 0.05 * S, 0.34 * S, 0.015 * S, 1, 2.5), matWoodDark);
    rearUnderShelf.position.set(0, baseY + L.counterH * 0.44, L.counterZ - L.counterD * 0.5 - 0.14 * S);
    animGroup.add(rearUnderShelf);

    // 3. Structural timber posts, iron shoes, tie beams & knee braces
    const frontPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.frontPostH, L.postW, 0.025 * S, 2, 2.55));
    const rearPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.rearPostH, L.postW, 0.025 * S, 2, 2.55));
    const shoeGeo = makeRoundedBox(L.postW + 0.06 * S, 0.14 * S, L.postW + 0.06 * S, 0.02 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
        const px = sx * L.postX;
        const pF = markNamedPart(makeMesh(`stall_post_f_${sx > 0 ? 'l' : 'r'}`, frontPostGeo, matWoodDark));
        pF.position.set(px, baseY + L.frontPostH * 0.5, L.frontPostZ);
        const pB = markNamedPart(makeMesh(`stall_post_b_${sx > 0 ? 'l' : 'r'}`, rearPostGeo, matWoodDark));
        pB.position.set(px, baseY + L.rearPostH * 0.5, L.rearPostZ);
        const shoeF = makeMesh(`post_shoe_f_${sx > 0 ? 'l' : 'r'}`, shoeGeo, matIron);
        shoeF.position.set(px, baseY + 0.06 * S, L.frontPostZ);
        const shoeB = makeMesh(`post_shoe_b_${sx > 0 ? 'l' : 'r'}`, shoeGeo, matIron);
        shoeB.position.set(px, baseY + 0.06 * S, L.rearPostZ);
        animGroup.add(pF, pB, shoeF, shoeB);

        const sideRailLen = L.frontPostZ - L.rearPostZ - L.postW - 0.02 * S;
        const sideRail = makeMesh(`side_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.08 * S, 0.11 * S, sideRailLen, 0.015 * S, 1, 2.5), matWoodMain);
        sideRail.position.set(px, baseY + L.counterH * 0.85, L.roofMidZ);
        animGroup.add(sideRail);

        makeStrutBetween(
            `side_rafter_${sx > 0 ? 'l' : 'r'}`,
            [px, baseY + L.rearPostH - 0.04 * S, L.rearPostZ],
            [px, baseY + L.frontPostH - 0.04 * S, L.frontPostZ],
            0.062 * S, matWoodDark, { parent: animGroup, embed: 0.03 * S }
        );
        makeStrutBetween(
            `knee_brace_f_${sx > 0 ? 'l' : 'r'}`,
            [px, baseY + L.frontPostH - 0.44 * S, L.frontPostZ],
            [px - sx * 0.42 * S, baseY + L.frontPostH - 0.06 * S, L.frontPostZ],
            0.038 * S, matWoodMain, { parent: animGroup, embed: 0.025 * S }
        );
    }
    frontPostGeo.dispose();
    rearPostGeo.dispose();
    shoeGeo.dispose();

    const frontBeam = markNamedPart(makeMesh('stall_beam_front', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.12 * S, 0.14 * S, 0.14 * S, 0.025 * S, 2, 2.5)), matWoodDark));
    frontBeam.position.set(0, baseY + L.frontPostH - 0.04 * S, L.frontPostZ);
    const rearBeam = markNamedPart(makeMesh('stall_beam_rear', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.12 * S, 0.14 * S, 0.14 * S, 0.025 * S, 2, 2.5)), matWoodDark));
    rearBeam.position.set(0, baseY + L.rearPostH - 0.04 * S, L.rearPostZ);
    animGroup.add(frontBeam, rearBeam);

    // 4. Chunky striped cloth awning canopy & scalloped valance
    const roofMidY = baseY + (L.frontPostH + L.rearPostH) * 0.5 + 0.07 * S;
    const stripeCount = 7;
    const stripeW = L.roofW / stripeCount;
    const stripeGeo = makeRoundedBox(stripeW - 0.008 * S, L.roofThick, L.roofSlopeD, 0.028 * S, 2, 2.35);
    const valanceGeo = makeRoundedBox(stripeW - 0.012 * S, 0.24 * S, 0.048 * S, 0.02 * S, 2, 2.3);

    const frontEavesZ = L.roofMidZ + Math.cos(L.roofPitch) * (L.roofSlopeD * 0.5) - 0.02 * S;
    const frontEavesY = roofMidY - Math.sin(L.roofPitch) * (L.roofSlopeD * 0.5);
    const rearEavesZ = L.roofMidZ - Math.cos(L.roofPitch) * (L.roofSlopeD * 0.5) + 0.03 * S;
    const rearEavesY = roofMidY + Math.sin(L.roofPitch) * (L.roofSlopeD * 0.5);

    for (let i = 0; i < stripeCount; i++) {
        const sx = -L.roofW * 0.5 + (i + 0.5) * stripeW;
        const matStripe = i % 2 === 0 ? matAwningA : matAwningB;
        const stripe = makeMesh(`awning_stripe_${i}`, stripeGeo, matStripe);
        stripe.position.set(sx, roofMidY, L.roofMidZ);
        stripe.rotation.x = L.roofPitch;
        animGroup.add(stripe);

        const flap = makeMesh(`awning_valance_${i}`, valanceGeo, matStripe);
        flap.position.set(sx, frontEavesY - 0.10 * S, frontEavesZ);
        flap.rotation.x = -0.10;
        animGroup.add(flap);
    }
    stripeGeo.dispose();
    valanceGeo.dispose();

    const ridgeCap = markNamedPart(makeMesh('awning_ridge_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.12 * S, 0.14 * S, 0.03 * S, 2, 2.5)), matWoodDark));
    ridgeCap.position.set(0, rearEavesY + 0.03 * S, rearEavesZ);
    animGroup.add(ridgeCap);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.062 * S, 0.04 * S], [0.038 * S, 0.09 * S],
        [0.058 * S, 0.15 * S], [0.025 * S, 0.21 * S], [0, 0.24 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.roofW * 0.5 + 0.01 * S), rearEavesY + 0.07 * S, rearEavesZ);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // 5. Front header plaque with 512px medieval heraldry motif
    const frontPlaque = markNamedPart(makeMesh('stall_header_plaque', makeRoundedBox(0.56 * S, 0.38 * S, 0.07 * S, 0.02 * S, 2, 2.45), matWoodMain));
    frontPlaque.position.set(0, baseY + L.frontPostH - 0.22 * S, L.frontPostZ + 0.08 * S);
    animGroup.add(frontPlaque);

    const crestDecalMat = makeCanvasDecal('mat_stall_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.awningA, primaryColor: '#E6B84C', accentColor: pal.awningB
        });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('stall_header_crest', frontPlaque, crestDecalMat, [0.34 * S, 0.34 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 6. Countertop produce crates, colorful vinyl fruits & merchant brass balance scale
    const surfaceY = counterTopY + L.topThick - 0.01 * S;
    const crateCount = 3;
    const crateSpanW = L.counterW * 0.72;
    const crateW = (crateSpanW / crateCount) - 0.06 * S;
    const crateH = 0.14 * S;
    const crateD = 0.38 * S;
    const crateGeo = makeRecessedPanel(crateW, crateH, crateD, 0.032 * S, 0.085 * S, 0.01 * S, { upAxis: '+y' });
    const cleatGeo = makeRoundedBox(crateW * 0.88, 0.06 * S, 0.14 * S, 0.012 * S, 1, 2.5);
    const fruitGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05 });
    const melonGeo = makeSmoothBlob(0.086 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.15, scaleY: 0.90, scaleZ: 1.0 });
    const fruitMats = [matApple, matGoldGoods, matMelon];

    for (let c = 0; c < crateCount; c++) {
        const cx = -L.counterW * 0.10 + (c - 1) * (crateW + 0.06 * S);
        const cz = L.counterZ + 0.03 * S;
        const cleat = makeMesh(`crate_cleat_${c + 1}`, cleatGeo, matWoodDark);
        cleat.position.set(cx, surfaceY + 0.025 * S, cz - 0.08 * S);
        animGroup.add(cleat);

        const crate = markNamedPart(makeMesh(`produce_crate_${c + 1}`, crateGeo, matWoodMain));
        crate.position.set(cx, surfaceY + crateH * 0.5 + 0.018 * S, cz);
        crate.rotation.x = 0.16;
        animGroup.add(crate);

        const fMat = fruitMats[c];
        const offsets = c === 2
            ? [[-0.08 * S, 0.06 * S], [0.08 * S, 0.05 * S], [0, -0.07 * S]]
            : [[-0.09 * S, 0.07 * S], [0.09 * S, 0.07 * S], [0, 0.01 * S], [-0.08 * S, -0.07 * S], [0.08 * S, -0.07 * S]];
        for (const [fi, [fx, fz]] of offsets.entries()) {
            const item = makeMesh(`crate_${c + 1}_goods_${fi + 1}`, c === 2 ? melonGeo : fruitGeo, fMat);
            item.position.set(cx + fx, surfaceY + crateH * 0.72 + 0.02 * S - fz * 0.16, cz + fz);
            item.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
            animGroup.add(item);
        }
    }
    crateGeo.dispose();
    cleatGeo.dispose();
    fruitGeo.dispose();
    melonGeo.dispose();

    // Merchant's brass balance scale on right side of countertop
    const scaleX = L.counterW * 0.38;
    const scaleZ = L.counterZ - 0.02 * S;
    const scalePedGeo = makeLatheProfile([
        [0, 0], [0.10 * S, 0], [0.09 * S, 0.03 * S], [0.025 * S, 0.06 * S],
        [0.02 * S, 0.30 * S], [0.036 * S, 0.33 * S], [0, 0.36 * S]
    ], 12);
    const scalePed = markNamedPart(makeMesh('merchant_scale_stand', scalePedGeo, matBrass));
    scalePed.position.set(scaleX, surfaceY - 0.005 * S, scaleZ);
    animGroup.add(scalePed);
    scalePedGeo.dispose();

    const scaleBeam = makeMesh('merchant_scale_beam', makeRoundedBox(0.32 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.5), matBrass);
    scaleBeam.position.set(scaleX, surfaceY + 0.31 * S, scaleZ);
    scaleBeam.rotation.z = 0.07;
    animGroup.add(scaleBeam);

    const panGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0.006 * S], [0.072 * S, 0.026 * S], [0.066 * S, 0.030 * S], [0, 0.012 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const px = scaleX + sgn * 0.14 * S;
        const pyTop = surfaceY + 0.31 * S + sgn * 0.01 * S;
        const pyPan = surfaceY + 0.13 * S + sgn * 0.01 * S;
        makeStrutBetween(`scale_chain_${sgn > 0 ? 'l' : 'r'}`, [px, pyTop, scaleZ], [px, pyPan + 0.02 * S, scaleZ], 0.006 * S, matIron, { parent: animGroup, embed: 0.008 * S });
        const pan = makeMesh(`scale_pan_${sgn > 0 ? 'l' : 'r'}`, panGeo, matBrass);
        pan.position.set(px, pyPan, scaleZ);
        animGroup.add(pan);
    }
    panGeo.dispose();

    // 7. Hero Asymmetry #1: Wrought-iron hanging lantern on front-left (+X) post
    const lanternX = L.postX + 0.28 * S;
    const lanternArmY = baseY + L.frontPostH - 0.32 * S;
    makeStrutBetween('lantern_bracket_arm', [L.postX, lanternArmY, L.frontPostZ], [lanternX + 0.05 * S, lanternArmY, L.frontPostZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('lantern_bracket_brace', [L.postX, lanternArmY - 0.26 * S, L.frontPostZ], [lanternX - 0.05 * S, lanternArmY, L.frontPostZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('lantern_chain', [lanternX, lanternArmY, L.frontPostZ], [lanternX, lanternArmY - 0.18 * S, L.frontPostZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.095 * S, 0.05 * S], [0.04 * S, 0.10 * S], [0, 0.12 * S]
    ], 10);
    const lanternCap = markNamedPart(makeMesh('stall_lantern_cap', lanternCapGeo, matIron));
    lanternCap.position.set(lanternX, lanternArmY - 0.28 * S, L.frontPostZ);
    const lanternBase = makeMesh('stall_lantern_base', makeRoundedBox(0.17 * S, 0.05 * S, 0.17 * S, 0.015 * S, 1, 2.4), matIron);
    lanternBase.position.set(lanternX, lanternArmY - 0.50 * S, L.frontPostZ);
    const lanternCore = markNamedPart(makeMesh('stall_lantern_core', makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.85, scaleY: 1.35, scaleZ: 0.85 }), matLanternGlow, false));
    lanternCore.position.set(lanternX, lanternArmY - 0.39 * S, L.frontPostZ);
    const lanternGlass = makeMesh('stall_lantern_glass', makeRoundedBox(0.15 * S, 0.20 * S, 0.15 * S, 0.02 * S, 1, 2.3), matGlass, false);
    lanternGlass.position.set(lanternX, lanternArmY - 0.39 * S, L.frontPostZ);
    animGroup.add(lanternCap, lanternBase, lanternCore, lanternGlass);
    lanternCapGeo.dispose();

    // 8. Structure Knob 1: Hanging Guild Signboard, Side Oak Barrel & Burlap Grain Sack
    if (hasSignAndBarrel) {
        const signArmY = baseY + L.frontPostH - 0.24 * S;
        const signCenterX = -L.postX - 0.30 * S;
        makeStrutBetween('sign_bracket_arm', [-L.postX, signArmY, L.frontPostZ], [signCenterX - 0.24 * S, signArmY, L.frontPostZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('sign_bracket_brace', [-L.postX, signArmY - 0.28 * S, L.frontPostZ], [signCenterX + 0.04 * S, signArmY, L.frontPostZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const signBoard = markNamedPart(makeMesh('stall_sign_board', makeRoundedBox(0.42 * S, 0.36 * S, 0.065 * S, 0.02 * S, 2, 2.45), matWoodMain));
        signBoard.position.set(signCenterX, signArmY - 0.32 * S, L.frontPostZ);
        animGroup.add(signBoard);

        for (const dx of [-0.12 * S, 0.12 * S]) {
            makeStrutBetween(`sign_chain_${dx > 0 ? 'l' : 'r'}`, [signCenterX + dx, signArmY, L.frontPostZ], [signCenterX + dx, signArmY - 0.15 * S, L.frontPostZ], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const signDecalMat = makeCanvasDecal('mat_stall_sign_art', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#4B2E19';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(20, 20, w - 40, h - 40);
            ctx2d.fillStyle = '#FFF3D6';
            ctx2d.font = 'bold 74px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('FRESH', w * 0.5, h * 0.38, w * 0.78);
            ctx2d.fillStyle = '#E6B84C';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.fillText('GOODS', w * 0.5, h * 0.68, w * 0.78);
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.08 });
        mountSurfaceDecal('stall_sign_face_f', signBoard, signDecalMat, [0.34 * S, 0.28 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });

        // Grounded oak barrel & grain sack clamped strictly inside plinth bounds
        const rBarrel = 0.23 * S;
        const barrelX = -(stallWidth * 0.5 + 0.21) * S;
        const barrelZ = 0.32 * S;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.84, 0], [rBarrel * 0.96, 0.16 * S], [rBarrel, 0.34 * S],
            [rBarrel * 0.96, 0.52 * S], [rBarrel * 0.84, 0.66 * S], [0, 0.66 * S]
        ], 14);
        const barrel = markNamedPart(makeMesh('side_oak_barrel', barrelGeo, matWoodDark));
        barrel.position.set(barrelX, L.plinthH - 0.01 * S, barrelZ);
        animGroup.add(barrel);
        barrelGeo.dispose();

        const hoopGeo = makeLatheProfile([
            [0, 0], [rBarrel * 1.01, 0], [rBarrel * 1.01, 0.055 * S], [0, 0.055 * S]
        ], 14);
        for (const [hi, hy] of [0.14 * S, 0.48 * S].entries()) {
            const hoop = makeMesh(`barrel_hoop_${hi + 1}`, hoopGeo, matIron);
            hoop.position.set(barrelX, L.plinthH + hy, barrelZ);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const sackX = -(stallWidth * 0.5 + 0.22) * S;
        const sackZ = -0.22 * S;
        const sackBody = markNamedPart(makeMesh('side_grain_sack', makeSmoothBlob(0.19 * S, { wSeg: 12, hSeg: 10, amp: 0.09, scaleX: 1.0, scaleY: 1.28, scaleZ: 0.95 }), matBurlap));
        sackBody.position.set(sackX, L.plinthH + 0.21 * S, sackZ);
        sackBody.rotation.z = 0.08;
        const sackTie = makeMesh('side_grain_sack_tie', makeRoundedBox(0.14 * S, 0.06 * S, 0.14 * S, 0.02 * S, 1, 2.3), matWoodMain);
        sackTie.position.set(sackX - 0.02 * S, L.plinthH + 0.43 * S, sackZ);
        animGroup.add(sackBody, sackTie);
    }

    // 9. Structure Knob 2: Rear timber spice rack, glazed ceramic jars & front chalk menu board
    if (hasBackShelf) {
        const shelfW = L.counterW * 0.78;
        const shelfZ = L.rearPostZ + 0.16 * S;
        const shelfH = 1.48 * S;
        const uprightGeo = makeRoundedBox(0.08 * S, shelfH, 0.08 * S, 0.015 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const up = makeMesh(`back_rack_upright_${sgn > 0 ? 'l' : 'r'}`, uprightGeo, matWoodDark);
            up.position.set(sgn * (shelfW * 0.46), baseY + shelfH * 0.5, shelfZ);
            animGroup.add(up);
        }
        uprightGeo.dispose();

        const plankGeo = makeRoundedBox(shelfW, 0.06 * S, 0.28 * S, 0.015 * S, 1, 2.5);
        for (const [si, sy] of [0.64 * S, 1.18 * S].entries()) {
            const plank = markNamedPart(makeMesh(`back_rack_shelf_${si + 1}`, plankGeo, matWoodMain));
            plank.position.set(0, baseY + sy, shelfZ);
            animGroup.add(plank);
        }
        plankGeo.dispose();

        const rJar = 0.095 * S;
        const jarGeo = makeLatheProfile([
            [0, 0], [rJar * 0.72, 0], [rJar, 0.11 * S], [rJar * 0.92, 0.20 * S],
            [rJar * 0.56, 0.25 * S], [rJar * 0.64, 0.28 * S], [0, 0.28 * S]
        ], 12);
        const corkGeo = makeLatheProfile([
            [0, 0], [rJar * 0.44, 0], [rJar * 0.48, 0.05 * S], [0, 0.05 * S]
        ], 10);
        for (let j = 0; j < 3; j++) {
            const jx = (j - 1) * (shelfW * 0.28);
            const jar = makeMesh(`spice_jar_${j + 1}`, jarGeo, matCeramic);
            jar.position.set(jx, baseY + 1.20 * S, shelfZ);
            const cork = makeMesh(`spice_jar_cork_${j + 1}`, corkGeo, matBurlap);
            cork.position.set(jx, baseY + 1.47 * S, shelfZ);
            animGroup.add(jar, cork);
        }
        jarGeo.dispose();
        corkGeo.dispose();

        const chalkBoard = markNamedPart(makeMesh('stall_chalk_board', makeRecessedPanel(0.46 * S, 0.54 * S, 0.06 * S, 0.04 * S, 0.025 * S, 0.01 * S), matWoodDark));
        chalkBoard.position.set(L.postX + 0.18 * S, L.plinthH + 0.27 * S, L.frontPostZ + 0.14 * S);
        chalkBoard.rotation.set(-0.18, 0.36, 0);
        animGroup.add(chalkBoard);

        const chalkDecalMat = makeCanvasDecal('mat_stall_chalk_menu', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#2B3038';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 56px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('MARKET', w * 0.5, h * 0.24, w * 0.80);
            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.18, h * 0.34);
            ctx2d.lineTo(w * 0.82, h * 0.34);
            ctx2d.stroke();
            ctx2d.font = '44px sans-serif';
            ctx2d.fillText('APPLES .. 2G', w * 0.5, h * 0.52, w * 0.80);
            ctx2d.fillText('SPICES .. 5G', w * 0.5, h * 0.70, w * 0.80);
            ctx2d.fillText('MELON .. 3G', w * 0.5, h * 0.86, w * 0.80);
        }, { width: 512, height: 512, roughness: 0.78, metalness: 0.02 });
        mountSurfaceDecal('stall_chalk_face', chalkBoard, chalkDecalMat, [0.36 * S, 0.44 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: chalkBoard
        });
    }

    // 10. Standard sockets & analytical colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.15 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, rearEavesY + 0.12 * S, rearEavesZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, surfaceY + 0.02 * S, L.counterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, counterBody, counterTop], { name: 'col_stall_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({
        name: 'col_stall_canopy', type: 'box', parentNode: animGroup,
        center: [0, roofMidY, L.roofMidZ], rot: [L.roofPitch, 0, 0],
        halfExtents: [L.roofW * 0.5, L.roofThick * 0.8, L.roofSlopeD * 0.5],
        layer: 'architecture'
    });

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