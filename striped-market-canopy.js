// Asset: striped_market_canopy | Pack: arabian_bazaar | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi striped bazaar market canopy with sculpted fabric strips, scalloped valance, recessed counter, and asymmetric market goods.
// Rig: static_diorama (bottom-only), 5 unique presets, PBR roughness ladder >= 0.60, night lantern glow <= 10%.

export const meta = {
    id: 'striped_market_canopy',
    name: 'Striped Market Canopy',
    pack: 'arabian_bazaar',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['market_stall', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['market', 'canopy', 'stall', 'bazaar', 'awning', 'striped', 'arabian_bazaar', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_cream', options: ['crimson_cream', 'cobalt_gold', 'emerald_saffron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopyWidth: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.2, step: 0.3 },
        canopyStyle: { type: 'select', group: 'structure', default: 'pitched_gable', options: ['pitched_gable', 'sloped_awning'] },
        hasSideGoodsAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Bazaar Canopy', values: { colorway: 'crimson_cream', accentColor: '', canopyWidth: 3.6, canopyStyle: 'pitched_gable', hasSideGoodsAndLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Awning Stall', values: { colorway: 'crimson_cream', accentColor: '', canopyWidth: 3.0, canopyStyle: 'sloped_awning', hasSideGoodsAndLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Pavilion', values: { colorway: 'cobalt_gold', accentColor: '', canopyWidth: 4.2, canopyStyle: 'pitched_gable', hasSideGoodsAndLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Night Market', values: { colorway: 'emerald_saffron', accentColor: '#FF9E2C', canopyWidth: 3.9, canopyStyle: 'pitched_gable', hasSideGoodsAndLanterns: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Cobalt Sloped Awning', values: { colorway: 'cobalt_gold', accentColor: '#FF9E2C', canopyWidth: 3.6, canopyStyle: 'sloped_awning', hasSideGoodsAndLanterns: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['woven_spice_baskets', 'terracotta_amphora_cluster', 'bazaar_brass_lantern_post', 'desert_merchant_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_cream', 'cobalt_gold', 'emerald_saffron'], 'crimson_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopyWidth = clamp(options.canopyWidth, 3.0, 4.2, 3.6);
    const canopyStyle = pick(options.canopyStyle, ['pitched_gable', 'sloped_awning'], 'pitched_gable');
    const hasSideGoodsAndLanterns = options.hasSideGoodsAndLanterns !== undefined ? Boolean(options.hasSideGoodsAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, canopyWidth, canopyStyle, hasSideGoodsAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_cream: { stripeA: '#C93B4B', stripeB: '#FFF4E0', wood: '#8F5E36', woodDark: '#5E3B20', stone: '#D5C3A3', terracotta: '#B85D3B', spice: '#E89B2D', glow: '#FF9E2C' },
        cobalt_gold: { stripeA: '#285BB5', stripeB: '#F6E7C1', wood: '#825532', woodDark: '#52341D', stone: '#CFC1A8', terracotta: '#B56343', spice: '#D94B3D', glow: '#FFB838' },
        emerald_saffron: { stripeA: '#2B7A52', stripeB: '#FCE9BD', wood: '#8A5B34', woodDark: '#57361E', stone: '#D0C2A4', terracotta: '#BA6540', spice: '#E07A2F', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isGable = canopyStyle === 'pitched_gable';
    const L = strictLayout({
        S,
        isGable,
        hasSideGoodsAndLanterns,
        plinthW: (canopyWidth + 0.96) * S,
        plinthH: 0.22 * S,
        plinthD: 3.16 * S,
        postX: (canopyWidth * 0.5 - 0.16) * S,
        postZ: 1.02 * S,
        postW: 0.16 * S,
        frontEaveY: (isGable ? 2.46 : 2.30) * S,
        backEaveY: (isGable ? 2.46 : 2.94) * S,
        pitchH: 0.72 * S,
        roofW: (canopyWidth + 0.52) * S,
        halfRoofD: 1.38 * S,
        stripeCount: 9,
        counterW: (canopyWidth - 0.86) * S,
        counterH: 0.92 * S,
        counterD: 0.74 * S,
        counterZ: 0.56 * S
    });

    const matStone = makeMat('mat_canopy_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matWood = makeMat('mat_canopy_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
    const matWoodDark = makeMat('mat_canopy_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.70, metalness: 0.03 });
    const matStripeA = makeMat('mat_canopy_stripe_a', 'cloth_accent', { color: pal.stripeA, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matStripeB = makeMat('mat_canopy_stripe_b', 'cloth_accent', { color: pal.stripeB, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matBasket = makeMat('mat_canopy_basket', 'primary_surface', { color: '#C9A063', roughness: 0.86, metalness: 0.02, microKind: 'woven_basket' });
    const matTerracotta = makeMat('mat_canopy_terracotta', 'stone_mineral', { color: pal.terracotta, roughness: 0.78, metalness: 0.02 });
    const matSpice = makeMat('mat_canopy_spice', 'primary_surface', { color: pal.spice, roughness: 0.44, metalness: 0.02 });
    const matBrass = makeMat('mat_canopy_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_canopy_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_canopy_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_canopy_stripe_a) matByName.mat_canopy_stripe_a.color.set(p.stripeA);
        if (matByName.mat_canopy_stripe_b) matByName.mat_canopy_stripe_b.color.set(p.stripeB);
        if (matByName.mat_canopy_wood) matByName.mat_canopy_wood.color.set(p.wood);
        if (matByName.mat_canopy_wood_dark) matByName.mat_canopy_wood_dark.color.set(p.woodDark);
        if (matByName.mat_canopy_stone) matByName.mat_canopy_stone.color.set(p.stone);
        if (matByName.mat_canopy_spice) matByName.mat_canopy_spice.color.set(p.spice);
        if (matByName.mat_canopy_lantern_glow) {
            matByName.mat_canopy_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_canopy_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_canopy_lantern_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('canopy_base_group');
    const roofGroup = makeGroup('canopy_roof_group');
    animGroup.add(baseGroup, roofGroup);

    const plinth = markNamedPart(makeMesh('canopy_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    baseGroup.add(plinth);

    const plinthRim = makeMesh('canopy_plinth_rim', makeRoundedBox(L.plinthW + 0.12 * S, L.plinthH * 0.44, L.plinthD + 0.12 * S, 0.04 * S, 2, 2.4), matWoodDark);
    plinthRim.position.set(0, L.plinthH * 0.22, 0);
    baseGroup.add(plinthRim);

    const postBaseY = L.plinthH - 0.03 * S;
    const stonePedGeo = makeRoundedBox(L.postW + 0.10 * S, 0.24 * S, L.postW + 0.10 * S, 0.03 * S, 2, 2.45, 0.88);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.045 * S, 0.08 * S, L.postW + 0.045 * S, 0.018 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const topY = sz > 0 ? L.frontEaveY : L.backEaveY;
            const postH = topY - postBaseY + 0.04 * S;
            const px = sx * L.postX;
            const pz = sz * L.postZ;
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;

            const post = markNamedPart(makeMesh(`canopy_post_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.028 * S, 2, 2.5)), matWood));
            post.position.set(px, postBaseY + postH * 0.5, pz);
            baseGroup.add(post);

            const ped = makeMesh(`canopy_post_pedestal_${tag}`, stonePedGeo, matStone);
            ped.position.set(px, L.plinthH + 0.10 * S, pz);
            baseGroup.add(ped);

            const collar = makeMesh(`canopy_post_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(px, topY - 0.14 * S, pz);
            baseGroup.add(collar);

            const braceDrop = 0.42 * S;
            const braceReach = 0.42 * S;
            makeStrutBetween(`canopy_brace_x_${tag}`, [px, topY - braceDrop, pz], [px - sx * braceReach, topY - 0.04 * S, pz], 0.036 * S, matWoodDark, { parent: baseGroup, embed: 0.03 * S });
            const zSlopeRatio = (L.frontEaveY - L.backEaveY) / (L.postZ * 2);
            const zEndY = topY - 0.04 * S + (-sz * braceReach) * zSlopeRatio;
            makeStrutBetween(`canopy_brace_z_${tag}`, [px, topY - braceDrop, pz], [px, zEndY, pz - sz * braceReach], 0.036 * S, matWoodDark, { parent: baseGroup, embed: 0.03 * S });
        }
    }
    stonePedGeo.dispose();
    collarGeo.dispose();

    const beamFront = markNamedPart(makeMesh('canopy_beam_front', bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.24 * S, 0.13 * S, 0.14 * S, 0.024 * S, 2, 2.5)), matWoodDark));
    beamFront.position.set(0, L.frontEaveY - 0.02 * S, L.postZ);
    const beamBack = markNamedPart(makeMesh('canopy_beam_back', bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.24 * S, 0.13 * S, 0.14 * S, 0.024 * S, 2, 2.5)), matWoodDark));
    beamBack.position.set(0, L.backEaveY - 0.02 * S, -L.postZ);
    roofGroup.add(beamFront, beamBack);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`canopy_beam_side_${tag}`, [sx * L.postX, L.backEaveY - 0.02 * S, -L.postZ], [sx * L.postX, L.frontEaveY - 0.02 * S, L.postZ], 0.068 * S, matWoodDark, { parent: roofGroup, embed: 0.05 * S });
    }

    const stripFullW = L.roofW / L.stripeCount;
    const stripW = stripFullW - 0.012 * S;
    const valanceGeo = makeRoundedBox(stripW, 0.24 * S, 0.055 * S, 0.022 * S, 2, 2.2);

    if (L.isGable) {
        const slopeAng = Math.atan2(L.pitchH, L.halfRoofD);
        const slopeLen = Math.hypot(L.pitchH, L.halfRoofD) + 0.06 * S;
        const roofMidY = L.frontEaveY + L.pitchH * 0.5 + 0.07 * S;
        const linerGeo = makeRoundedBox(L.roofW - 0.06 * S, 0.045 * S, slopeLen - 0.06 * S, 0.015 * S, 1, 2.5);
        const stripGeo = makeRoundedBox(stripW, 0.065 * S, slopeLen, 0.024 * S, 2, 2.3);

        for (const sz of [1, -1]) {
            const sideTag = sz > 0 ? 'f' : 'b';
            const liner = makeMesh(`canopy_liner_${sideTag}`, linerGeo, matWoodDark);
            liner.position.set(0, roofMidY - Math.cos(slopeAng) * 0.048 * S, sz * (L.halfRoofD * 0.5 - Math.sin(slopeAng) * 0.048 * S));
            liner.rotation.x = sz * slopeAng;
            roofGroup.add(liner);

            for (let i = 0; i < L.stripeCount; i++) {
                const xPos = -L.roofW * 0.5 + (i + 0.5) * stripFullW;
                const matStripe = i % 2 === 0 ? matStripeA : matStripeB;
                const strip = makeMesh(`canopy_stripe_${sideTag}_${i}`, stripGeo, matStripe);
                strip.position.set(xPos, roofMidY, sz * L.halfRoofD * 0.5);
                strip.rotation.x = sz * slopeAng;
                roofGroup.add(strip);

                const val = makeMesh(`canopy_valance_${sideTag}_${i}`, valanceGeo, matStripe);
                val.position.set(xPos, L.frontEaveY - 0.08 * S, sz * (L.halfRoofD + 0.02 * S));
                roofGroup.add(val);
            }
        }
        linerGeo.dispose();
        stripGeo.dispose();

        const ridgeY = L.frontEaveY + L.pitchH + 0.11 * S;
        const ridgePole = markNamedPart(makeMesh('canopy_ridge_pole', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.4)), matWoodDark));
        ridgePole.position.set(0, ridgeY, 0);
        roofGroup.add(ridgePole);

        const finialPts = [
            [0, 0], [0.07 * S, 0], [0.08 * S, 0.06 * S], [0.045 * S, 0.12 * S],
            [0.09 * S, 0.20 * S], [0.04 * S, 0.28 * S], [0, 0.34 * S]
        ];
        const finialGeo = makeLatheProfile(finialPts, 14);
        for (const sx of [-1, 1]) {
            const finial = markNamedPart(makeMesh(`canopy_ridge_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass));
            finial.position.set(sx * (L.roofW * 0.5 + 0.08 * S), ridgeY, 0);
            finial.rotation.z = -sx * Math.PI * 0.5;
            roofGroup.add(finial);
        }
        finialGeo.dispose();
    } else {
        const dropH = L.backEaveY - L.frontEaveY;
        const totalRun = L.halfRoofD * 2;
        const slopeAng = Math.atan2(dropH, totalRun);
        const slopeLen = Math.hypot(dropH, totalRun) + 0.08 * S;
        const roofMidY = (L.frontEaveY + L.backEaveY) * 0.5 + 0.08 * S;

        const liner = makeMesh('canopy_liner_sloped', makeRoundedBox(L.roofW - 0.06 * S, 0.045 * S, slopeLen - 0.06 * S, 0.015 * S, 1, 2.5), matWoodDark);
        liner.position.set(0, roofMidY - Math.cos(slopeAng) * 0.048 * S, -Math.sin(slopeAng) * 0.048 * S);
        liner.rotation.x = slopeAng;
        roofGroup.add(liner);

        const stripGeo = makeRoundedBox(stripW, 0.065 * S, slopeLen, 0.024 * S, 2, 2.3);
        for (let i = 0; i < L.stripeCount; i++) {
            const xPos = -L.roofW * 0.5 + (i + 0.5) * stripFullW;
            const matStripe = i % 2 === 0 ? matStripeA : matStripeB;
            const strip = makeMesh(`canopy_stripe_sloped_${i}`, stripGeo, matStripe);
            strip.position.set(xPos, roofMidY, 0);
            strip.rotation.x = slopeAng;
            roofGroup.add(strip);

            const valF = makeMesh(`canopy_valance_f_${i}`, valanceGeo, matStripe);
            valF.position.set(xPos, L.frontEaveY - 0.08 * S, L.halfRoofD + 0.02 * S);
            roofGroup.add(valF);

            const valB = makeMesh(`canopy_valance_b_${i}`, valanceGeo, matStripe);
            valB.position.set(xPos, L.backEaveY - 0.06 * S, -(L.halfRoofD + 0.02 * S));
            roofGroup.add(valB);
        }
        stripGeo.dispose();
    }
    valanceGeo.dispose();

    const counterBaseY = L.plinthH - 0.02 * S;
    const counterBody = markNamedPart(makeMesh('market_counter_body', makeRecessedPanel(L.counterW, L.counterH, L.counterD, 0.11 * S, 0.10 * S, 0.024 * S), matWood));
    counterBody.position.set(0, counterBaseY + L.counterH * 0.5, L.counterZ);
    baseGroup.add(counterBody);

    const counterTopY = counterBaseY + L.counterH + 0.045 * S;
    const counterTop = markNamedPart(makeMesh('market_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(L.counterW + 0.16 * S, 0.10 * S, L.counterD + 0.14 * S, 0.026 * S, 2, 2.45)), matWoodDark));
    counterTop.position.set(0, counterTopY, L.counterZ);
    baseGroup.add(counterTop);

    const motifMat = makeCanvasDecal('mat_canopy_counter_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.woodDark, primaryColor: '#E6B84C', accentColor: pal.stripeA });
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.14 });
    mountSurfaceDecal('market_counter_emblem', counterBody, motifMat, [L.counterW * 0.54, L.counterH * 0.56], {
        face: '+z', insideRecess: true, recessDepth: 0.10 * S, surfaceOffset: 0.005 * S, parent: baseGroup
    });

    const backShelfW = L.counterW * 0.86;
    const backShelfH = 0.52 * S;
    const backShelf = markNamedPart(makeMesh('market_back_shelf', makeRoundedBox(backShelfW, backShelfH, 0.48 * S, 0.03 * S, 2, 2.45), matWood));
    backShelf.position.set(0, counterBaseY + backShelfH * 0.5, -L.postZ + 0.34 * S);
    baseGroup.add(backShelf);

    const crateGeo = makeRoundedBox(0.46 * S, 0.38 * S, 0.40 * S, 0.026 * S, 2, 2.4);
    for (const [ci, cx, cy, cz, ry] of [
        [1, -backShelfW * 0.28, counterBaseY + backShelfH + 0.18 * S, -L.postZ + 0.34 * S, 0.06],
        [2, backShelfW * 0.24, counterBaseY + backShelfH + 0.18 * S, -L.postZ + 0.34 * S, -0.08]
    ]) {
        const crate = makeMesh(`market_back_crate_${ci}`, crateGeo, matWoodDark);
        crate.position.set(cx, cy, cz);
        crate.rotation.y = ry;
        baseGroup.add(crate);
    }
    crateGeo.dispose();

    const basketPts = [
        [0, 0], [0.15 * S, 0], [0.22 * S, 0.12 * S], [0.24 * S, 0.22 * S],
        [0.20 * S, 0.23 * S], [0.16 * S, 0.12 * S], [0, 0.10 * S]
    ];
    const basketGeo = makeLatheProfile(basketPts, 14);
    const spiceGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.05, scaleY: 0.65, scaleZ: 1.05 });
    const basketSlots = L.hasSideGoodsAndLanterns ? [-0.32, 0.02, 0.34] : [-0.22, 0.24];
    for (const [bi, frac] of basketSlots.entries()) {
        const bx = frac * L.counterW;
        const bz = L.counterZ + (bi % 2 === 0 ? 0.03 : -0.04) * S;
        const basket = makeMesh(`market_spice_basket_${bi + 1}`, basketGeo, matBasket);
        basket.position.set(bx, counterTopY + 0.045 * S, bz);
        basket.rotation.y = (rand() - 0.5) * 0.5;
        const mound = makeMesh(`market_spice_mound_${bi + 1}`, spiceGeo, bi === 1 ? matStripeA : matSpice);
        mound.position.set(bx, counterTopY + 0.25 * S, bz);
        baseGroup.add(basket, mound);
    }
    basketGeo.dispose();
    spiceGeo.dispose();

    if (L.hasSideGoodsAndLanterns) {
        const amphoraPts = [
            [0, 0], [0.12 * S, 0], [0.20 * S, 0.16 * S], [0.22 * S, 0.34 * S],
            [0.14 * S, 0.48 * S], [0.09 * S, 0.56 * S], [0.13 * S, 0.62 * S], [0, 0.62 * S]
        ];
        const jarGeo = makeLatheProfile(amphoraPts, 16);
        const jarMaxX = L.plinthW * 0.5 - 0.30 * S;
        const jarX = Math.min(L.postX + 0.12 * S, jarMaxX);
        const jarMain = markNamedPart(makeMesh('market_amphora_tall', jarGeo, matTerracotta));
        jarMain.position.set(jarX, L.plinthH - 0.01 * S, L.counterZ + 0.18 * S);
        baseGroup.add(jarMain);

        const jarSmall = makeMesh('market_amphora_small', jarGeo, matTerracotta);
        jarSmall.scale.set(0.76, 0.72, 0.76);
        jarSmall.position.set(jarX - 0.24 * S, L.plinthH - 0.01 * S, L.counterZ + 0.48 * S);
        baseGroup.add(jarSmall);
        jarGeo.dispose();

        const signPostX = -L.postX;
        const signArmY = L.frontEaveY - 0.42 * S;
        const signMidZ = L.postZ + 0.26 * S;
        makeStrutBetween('market_sign_bracket', [signPostX, signArmY, L.postZ], [signPostX, signArmY, signMidZ + 0.28 * S], 0.024 * S, matIron, { parent: baseGroup, embed: 0.03 * S });
        const signBoard = markNamedPart(makeMesh('market_sign_board', makeRoundedBox(0.08 * S, 0.38 * S, 0.52 * S, 0.02 * S, 2, 2.4), matWoodDark));
        signBoard.position.set(signPostX, signArmY - 0.34 * S, signMidZ + 0.02 * S);
        baseGroup.add(signBoard);
        for (const dz of [-0.15 * S, 0.15 * S]) {
            makeStrutBetween(`market_sign_chain_${dz > 0 ? 'f' : 'b'}`, [signPostX, signArmY, signMidZ + 0.02 * S + dz], [signPostX, signArmY - 0.16 * S, signMidZ + 0.02 * S + dz], 0.01 * S, matIron, { parent: baseGroup, embed: 0.015 * S });
        }
        const signDecalMat = makeCanvasDecal('mat_market_sign_crest', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.stripeA, primaryColor: '#FCE9BD', accentColor: '#D4A24C' });
        }, { width: 256, height: 256, roughness: 0.40, metalness: 0.12 });
        mountSurfaceDecal('market_sign_decal_outer', signBoard, signDecalMat, [0.40 * S, 0.28 * S], { face: '-x', surfaceOffset: 0.005 * S, parent: baseGroup });

        const capPts = [[0, 0], [0.11 * S, 0], [0.09 * S, 0.05 * S], [0.04 * S, 0.10 * S], [0, 0.13 * S]];
        const corePts = [[0, 0], [0.075 * S, 0.02 * S], [0.09 * S, 0.11 * S], [0.075 * S, 0.20 * S], [0, 0.22 * S]];
        const footPts = [[0, 0], [0.05 * S, 0.03 * S], [0.10 * S, 0.07 * S], [0, 0.07 * S]];
        const capGeo = makeLatheProfile(capPts, 12);
        const coreGeo = makeLatheProfile(corePts, 12);
        const footGeo = makeLatheProfile(footPts, 12);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const lx = sx * (L.postX - 0.02 * S);
            const ly = L.frontEaveY - 0.08 * S;
            const lz = L.postZ + 0.26 * S;
            makeStrutBetween(`lantern_arm_${tag}`, [lx, ly, L.postZ], [lx, ly, lz + 0.04 * S], 0.02 * S, matIron, { parent: roofGroup, embed: 0.025 * S });
            makeStrutBetween(`lantern_chain_${tag}`, [lx, ly, lz], [lx, ly - 0.20 * S, lz], 0.011 * S, matIron, { parent: roofGroup, embed: 0.015 * S });

            const cap = makeMesh(`lantern_cap_${tag}`, capGeo, matBrass);
            cap.position.set(lx, ly - 0.30 * S, lz);
            const core = markNamedPart(makeMesh(`lantern_core_${tag}`, coreGeo, matGlow, false));
            core.position.set(lx, ly - 0.50 * S, lz);
            const foot = makeMesh(`lantern_foot_${tag}`, footGeo, matBrass);
            foot.position.set(lx, ly - 0.56 * S, lz);
            roofGroup.add(cap, core, foot);
        }
        capGeo.dispose();
        coreGeo.dispose();
        footGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tabletop_center', animGroup, [0, counterTopY + 0.05 * S, L.counterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tome'] });
    const topMountY = L.isGable ? L.frontEaveY + L.pitchH + 0.18 * S : L.backEaveY + 0.14 * S;
    addSocket('roof_mount', animGroup, [0, topMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_canopy_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofGroup, { name: 'col_canopy_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}