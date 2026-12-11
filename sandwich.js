// Asset: sandwich | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan toasted club sandwich with layered fillings, optional bamboo skewer garnish, and oak serving board.
export const meta = {
    id: 'sandwich',
    name: 'Artisan Club Sandwich',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['sandwich', 'food', 'lunch', 'deli', 'club', 'bakery', 'consumable', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        style: { type: 'select', group: 'style', default: 'classic_club', options: ['classic_club', 'veggie_garden', 'smoky_bbq'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        layerCount: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSkewerGarnish: { type: 'boolean', group: 'structure', default: true },
        hasServingBoard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Club Platter', values: { style: 'classic_club', accentColor: '', layerCount: 2, hasSkewerGarnish: true, hasServingBoard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quick Garden Bite', values: { style: 'veggie_garden', accentColor: '', layerCount: 1, hasSkewerGarnish: false, hasServingBoard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Triple BBQ Tower', values: { style: 'smoky_bbq', accentColor: '', layerCount: 3, hasSkewerGarnish: true, hasServingBoard: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Late-Night Cafe Club', values: { style: 'classic_club', accentColor: '#FF9E2C', layerCount: 2, hasSkewerGarnish: true, hasServingBoard: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Garden Single Platter', values: { style: 'veggie_garden', accentColor: '#2E8B57', layerCount: 1, hasSkewerGarnish: true, hasServingBoard: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iced_coffee_cup', 'artisan_croissant', 'gourmet_burger', 'bento_lunch_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const style = pick(options.style, ['classic_club', 'veggie_garden', 'smoky_bbq'], 'classic_club');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const layerCount = clampInt(options.layerCount, 1, 3, 2);
    const hasSkewerGarnish = options.hasSkewerGarnish !== undefined ? Boolean(options.hasSkewerGarnish) : true;
    const hasServingBoard = options.hasServingBoard !== undefined ? Boolean(options.hasServingBoard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ style, accentColor, layerCount, hasSkewerGarnish, hasServingBoard, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_club: {
            crust: '#C98A42', crumb: '#FFF1D2', meat: '#D46A6A', cheese: '#FFBA3B',
            lettuce: '#58B546', tomato: '#E03C31', sauce: '#F7D560', flag: '#C93B4B', label: 'DELI CLUB'
        },
        veggie_garden: {
            crust: '#B87D3B', crumb: '#F7E7C4', meat: '#78A84A', cheese: '#FFE48F',
            lettuce: '#439E46', tomato: '#E85D2A', sauce: '#D9E8A8', flag: '#2E8B57', label: 'GARDEN'
        },
        smoky_bbq: {
            crust: '#9E6128', crumb: '#FCE5BA', meat: '#7A3B28', cheese: '#FF9E2C',
            lettuce: '#62A842', tomato: '#D1302A', sauce: '#8F291A', flag: '#D4652A', label: 'SMOKY BBQ'
        }
    };
    const pal = PALETTES[style] || PALETTES.classic_club;
    const flagHex = resolveHex(accentColor, pal.flag);

    const boardH = hasServingBoard ? 0.026 * S : 0;
    const breadH = 0.036 * S;
    const midBreadH = 0.028 * S;
    const tierFillH = 0.052 * S;
    const baseY = hasServingBoard ? boardH - 0.004 * S : 0;
    const stackTotalH = breadH + layerCount * tierFillH + (layerCount - 1) * midBreadH + breadH * 1.12;

    const L = strictLayout({
        S,
        boardW: 0.48 * S,
        boardD: 0.36 * S,
        boardH,
        handleLen: 0.11 * S,
        handleW: 0.11 * S,
        breadW: 0.25 * S,
        breadD: 0.24 * S,
        breadH,
        midBreadH,
        tierFillH,
        baseY,
        sandX: hasServingBoard ? -0.055 * S : 0,
        sandZ: 0,
        stackTotalH,
        rTomato: 0.062 * S,
        rOnion: 0.056 * S,
        rRamekin: 0.048 * S,
        rSkewer: 0.0055 * S,
        rOlive: 0.024 * S,
        rCherry: 0.021 * S,
        rGrommet: 0.014 * S,
        flagW: 0.088 * S,
        flagH: 0.044 * S,
        flagD: 0.006 * S,
        centerY: baseY + stackTotalH * 0.5
    });

    const matCrust = makeMat('mat_bread_crust', 'organic_skin', { color: pal.crust, roughness: 0.78, metalness: 0.0, aoMode: 'warm', microKind: 'cork' });
    const matCrumb = makeMat('mat_bread_crumb', 'organic_skin', { color: pal.crumb, roughness: 0.86, metalness: 0.0, aoMode: 'warm' });
    const matMeat = makeMat('mat_filling_meat', 'organic_skin', { color: pal.meat, roughness: 0.36, metalness: 0.02, aoMode: 'warm' });
    const matCheese = makeMat('mat_melted_cheese', 'organic_skin', { color: pal.cheese, roughness: 0.18, metalness: 0.02, aoMode: 'warm' });
    const matLettuce = makeMat('mat_crisp_lettuce', 'organic_skin', { color: pal.lettuce, roughness: 0.42, metalness: 0.0, aoMode: 'warm' });
    const matTomato = makeMat('mat_fresh_tomato', 'organic_skin', { color: pal.tomato, roughness: 0.14, metalness: 0.04, aoMode: 'warm' });
    const matOnion = makeMat('mat_onion_slice', 'organic_skin', { color: '#F2E8F5', roughness: 0.22, metalness: 0.02, aoMode: 'warm' });
    const matSauce = makeMat('mat_dip_sauce', 'organic_skin', { color: pal.sauce, roughness: 0.12, metalness: 0.04, aoMode: 'warm' });
    const matSesame = makeMat('mat_sesame_seed', 'organic_skin', { color: '#F7E0AC', roughness: 0.62, metalness: 0.0, aoMode: 'warm' });
    const matWoodBoard = makeMat('mat_oak_board', 'wood_natural', { color: '#9C6B3F', roughness: 0.70, metalness: 0.02, microKind: 'wood' });
    const matBamboo = makeMat('mat_bamboo_skewer', 'wood_natural', { color: '#D6B178', roughness: 0.66, metalness: 0.0, microKind: 'wood' });
    const matOlive = makeMat('mat_garnish_olive', 'organic_skin', { color: '#6E8F38', roughness: 0.16, metalness: 0.02, aoMode: 'warm' });
    const matCeramic = makeMat('mat_ramekin_ceramic', 'secondary_trim', { color: '#FFF6E5', roughness: 0.24, metalness: 0.04 });
    const matBrass = makeMat('mat_board_grommet', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matFlagBody = makeMat('mat_flag_paper', 'cloth_accent', { color: flagHex, roughness: 0.80, metalness: 0.0 });
    const matLanternBead = makeMat('mat_skewer_bead', 'emissive_core', {
        color: flagHex, roughness: 0.22, metalness: 0.08,
        emissive: flagHex, emissiveIntensity: nightMode ? 1.35 : 0.05,
        dayEmissive: flagHex, dayEmissiveIntensity: 0.05,
        nightEmissive: flagHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matFlagDecal = makeCanvasDecal('mat_flag_decal', (ctx, w, h) => {
        ctx.fillStyle = flagHex;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = Math.max(6, Math.round(h * 0.07));
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.38)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.5, h * 0.52, w * 0.82);
    }, {
        width: 256, height: 128, roughness: 0.72, metalness: 0.0, transparent: false,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.style] || PALETTES.classic_club;
        const fHex = rHex(applied.accentColor, p.flag);
        if (matByName.mat_bread_crust) matByName.mat_bread_crust.color.set(p.crust);
        if (matByName.mat_bread_crumb) matByName.mat_bread_crumb.color.set(p.crumb);
        if (matByName.mat_filling_meat) matByName.mat_filling_meat.color.set(p.meat);
        if (matByName.mat_melted_cheese) matByName.mat_melted_cheese.color.set(p.cheese);
        if (matByName.mat_crisp_lettuce) matByName.mat_crisp_lettuce.color.set(p.lettuce);
        if (matByName.mat_fresh_tomato) matByName.mat_fresh_tomato.color.set(p.tomato);
        if (matByName.mat_dip_sauce) matByName.mat_dip_sauce.color.set(p.sauce);
        if (matByName.mat_flag_paper) matByName.mat_flag_paper.color.set(fHex);
        if (matByName.mat_skewer_bead) {
            matByName.mat_skewer_bead.color.set(fHex);
            setDayEmissive(matByName.mat_skewer_bead, fHex, 0.05);
            setNightEmissive(matByName.mat_skewer_bead, fHex, 1.35);
        }
        if (matByName.mat_flag_decal) {
            setDayEmissive(matByName.mat_flag_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_flag_decal, fHex, 0.55);
        }
    });

    const addBreadSlice = (tag, yCenter, hSlice, isTop) => {
        const crustGeo = makeRoundedBox(L.breadW, hSlice - 0.006 * S, L.breadD, 0.016 * S, 2, 2.35);
        const crustMesh = makeMesh(`sandwich_bread_${tag}_crust`, crustGeo, matCrust);
        crustMesh.position.set(L.sandX, yCenter, L.sandZ);
        animGroup.add(markNamedPart(crustMesh));
        crustGeo.dispose();

        const crumbGeo = makeRoundedBox(L.breadW - 0.016 * S, hSlice, L.breadD - 0.016 * S, 0.012 * S, 2, 2.35);
        const crumbMesh = makeMesh(`sandwich_bread_${tag}_crumb`, crumbGeo, matCrumb);
        crumbMesh.position.set(L.sandX, yCenter, L.sandZ);
        animGroup.add(crumbMesh);
        crumbGeo.dispose();

        if (isTop) {
            const domeGeo = makeRoundedBox(L.breadW - 0.008 * S, 0.016 * S, L.breadD - 0.008 * S, 0.014 * S, 2, 2.25);
            const domeMesh = makeMesh('sandwich_bread_top_crown', domeGeo, matCrust);
            domeMesh.position.set(L.sandX, yCenter + hSlice * 0.42, L.sandZ);
            animGroup.add(domeMesh);
            domeGeo.dispose();

            const seedGeo = makeSmoothBlob(0.0075 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.45, scaleY: 0.55, scaleZ: 0.85, seed: 19 });
            const seedCoords = [
                [-0.068, -0.052, 0.35], [-0.022, -0.068, -0.45], [0.036, -0.058, 0.82], [0.072, -0.014, -0.25],
                [-0.074, 0.018, 1.10], [-0.014, 0.012, -0.65], [0.052, 0.048, 0.42], [-0.038, 0.064, -0.95]
            ];
            for (const [idx, [sx, sz, sRot]] of seedCoords.entries()) {
                const seed = makeMesh(`sandwich_sesame_${idx + 1}`, seedGeo, matSesame);
                seed.position.set(L.sandX + sx * S, yCenter + hSlice * 0.42 + 0.0072 * S, L.sandZ + sz * S);
                seed.rotation.set((rand() - 0.5) * 0.08, sRot, (rand() - 0.5) * 0.08);
                animGroup.add(seed);
            }
            seedGeo.dispose();
        }
    };

    let curY = L.baseY;
    addBreadSlice('bottom', curY + L.breadH * 0.5, L.breadH, false);
    curY += L.breadH - 0.005 * S;

    const spreadGeo = makeRoundedBox(L.breadW * 0.86, 0.008 * S, L.breadD * 0.86, 0.004 * S, 1, 2.3);
    const botSpread = makeMesh('sandwich_sauce_spread_bot', spreadGeo, matSauce);
    botSpread.position.set(L.sandX, curY + 0.003 * S, L.sandZ);
    animGroup.add(botSpread);

    const lettucePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const wave = 1.0 + 0.14 * Math.sin(i * 3.0);
        lettucePts.push([Math.cos(a) * L.breadW * 0.54 * wave, Math.sin(a) * L.breadD * 0.54 * wave]);
    }
    const lettuceGeo = makeBeveledExtrude(lettucePts, 0.009 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.008 * S, cornerSegments: 2 });
    const meatGeo = makeRoundedBox(L.breadW * 0.82, 0.013 * S, L.breadD * 0.86, 0.008 * S, 2, 2.35);
    const cheeseGeo = makeRoundedBox(L.breadW * 0.86, 0.009 * S, L.breadD * 0.86, 0.005 * S, 2, 2.4);
    const tomatoGeo = makeLatheProfile([
        [0, 0], [L.rTomato * 0.92, 0], [L.rTomato, 0.004 * S],
        [L.rTomato, 0.011 * S], [L.rTomato * 0.92, 0.015 * S], [0, 0.015 * S]
    ], 14);
    const onionGeo = makeLatheProfile([
        [L.rOnion * 0.68, 0], [L.rOnion, 0.002 * S], [L.rOnion, 0.009 * S], [L.rOnion * 0.68, 0.011 * S], [L.rOnion * 0.68, 0]
    ], 14);

    for (let t = 0; t < layerCount; t++) {
        const tierNum = t + 1;
        const flip = t % 2 === 0 ? 1 : -1;

        const letA = makeMesh(`sandwich_lettuce_${tierNum}a`, lettuceGeo, matLettuce);
        letA.position.set(L.sandX + 0.008 * S * flip, curY + 0.006 * S, L.sandZ + 0.008 * S);
        letA.rotation.set((rand() - 0.5) * 0.06, 0.22 * flip, (rand() - 0.5) * 0.06);
        animGroup.add(letA);

        const letB = makeMesh(`sandwich_lettuce_${tierNum}b`, lettuceGeo, matLettuce);
        letB.position.set(L.sandX - 0.008 * S * flip, curY + 0.009 * S, L.sandZ - 0.008 * S);
        letB.rotation.set((rand() - 0.5) * 0.06, 0.85 * flip, (rand() - 0.5) * 0.06);
        animGroup.add(letB);

        const meatA = makeMesh(`sandwich_meat_${tierNum}a`, meatGeo, matMeat);
        meatA.position.set(L.sandX - 0.018 * S * flip, curY + 0.017 * S, L.sandZ + 0.014 * S);
        meatA.rotation.set((rand() - 0.5) * 0.05, 0.14 * flip, (rand() - 0.5) * 0.05);
        animGroup.add(markNamedPart(meatA));

        const meatB = makeMesh(`sandwich_meat_${tierNum}b`, meatGeo, matMeat);
        meatB.position.set(L.sandX + 0.020 * S * flip, curY + 0.023 * S, L.sandZ - 0.014 * S);
        meatB.rotation.set((rand() - 0.5) * 0.05, -0.18 * flip, (rand() - 0.5) * 0.05);
        animGroup.add(meatB);

        const cheese = makeMesh(`sandwich_cheese_${tierNum}`, cheeseGeo, matCheese);
        cheese.position.set(L.sandX, curY + 0.032 * S, L.sandZ);
        cheese.rotation.set((rand() - 0.5) * 0.04, Math.PI * 0.25 + 0.08 * flip, (rand() - 0.5) * 0.04);
        animGroup.add(markNamedPart(cheese));

        const tomA = makeMesh(`sandwich_tomato_${tierNum}a`, tomatoGeo, matTomato);
        tomA.position.set(L.sandX + 0.052 * S * flip, curY + 0.036 * S, L.sandZ + 0.046 * S);
        tomA.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.05);
        animGroup.add(tomA);

        const tomB = makeMesh(`sandwich_tomato_${tierNum}b`, tomatoGeo, matTomato);
        tomB.position.set(L.sandX - 0.052 * S * flip, curY + 0.037 * S, L.sandZ - 0.044 * S);
        tomB.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.05);
        animGroup.add(tomB);

        const onion = makeMesh(`sandwich_onion_ring_${tierNum}`, onionGeo, matOnion);
        onion.position.set(L.sandX - 0.044 * S * flip, curY + 0.040 * S, L.sandZ + 0.042 * S);
        animGroup.add(onion);

        curY += L.tierFillH;

        if (t < layerCount - 1) {
            addBreadSlice(`mid_${tierNum}`, curY + L.midBreadH * 0.5 - 0.004 * S, L.midBreadH, false);
            curY += L.midBreadH - 0.007 * S;
        }
    }

    const topSpread = makeMesh('sandwich_sauce_spread_top', spreadGeo, matSauce);
    topSpread.position.set(L.sandX, curY - 0.002 * S, L.sandZ);
    animGroup.add(topSpread);

    lettuceGeo.dispose();
    meatGeo.dispose();
    cheeseGeo.dispose();
    tomatoGeo.dispose();
    onionGeo.dispose();
    spreadGeo.dispose();

    const topBreadCenterY = curY + L.breadH * 0.52 - 0.004 * S;
    addBreadSlice('top', topBreadCenterY, L.breadH * 1.12, true);
    const topCrownY = topBreadCenterY + L.breadH * 0.52 + 0.008 * S;

    if (hasSkewerGarnish) {
        const skewX = L.sandX + 0.022 * S;
        const skewZ = L.sandZ - 0.012 * S;
        const skewBotY = L.baseY + 0.04 * S;
        const skewTopY = topCrownY + 0.118 * S;
        const skewGeo = makeLatheProfile([
            [0, skewBotY], [L.rSkewer * 0.7, skewBotY], [L.rSkewer, skewTopY - 0.01 * S], [0, skewTopY]
        ], 10);
        const skewer = makeMesh('sandwich_bamboo_skewer', skewGeo, matBamboo);
        skewer.position.set(skewX, 0, skewZ);
        animGroup.add(markNamedPart(skewer));
        skewGeo.dispose();

        const oliveGeo = makeSmoothBlob(L.rOlive, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.18, scaleY: 0.92, scaleZ: 0.95, seed: 31 });
        const olive = makeMesh('sandwich_garnish_olive', oliveGeo, matOlive);
        olive.position.set(skewX, topCrownY + L.rOlive * 0.85, skewZ);
        olive.rotation.set(0.12, 0.45, -0.15);
        animGroup.add(markNamedPart(olive));
        oliveGeo.dispose();

        const pimentoGeo = makeSmoothBlob(L.rOlive * 0.36, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.8, scaleY: 1.0, scaleZ: 1.0, seed: 37 });
        const pimento = makeMesh('sandwich_olive_pimento', pimentoGeo, matTomato);
        pimento.position.set(skewX + L.rOlive * 0.92, topCrownY + L.rOlive * 0.85, skewZ);
        animGroup.add(pimento);
        pimentoGeo.dispose();

        const cherryGeo = makeSmoothBlob(L.rCherry, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 41 });
        const cherry = makeMesh('sandwich_cherry_tomato', cherryGeo, matTomato);
        cherry.position.set(skewX, topCrownY + L.rOlive * 1.75 + L.rCherry * 0.72, skewZ);
        animGroup.add(cherry);
        cherryGeo.dispose();

        const beadGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
        const bead = makeMesh('sandwich_skewer_finial', beadGeo, matLanternBead);
        bead.position.set(skewX, skewTopY, skewZ);
        animGroup.add(bead);
        beadGeo.dispose();

        const flagGeo = makeRoundedBox(L.flagW, L.flagH, L.flagD, 0.002 * S, 1, 2.5);
        const flagMesh = makeMesh('sandwich_cafe_flag', flagGeo, matFlagBody);
        flagMesh.position.set(skewX + L.flagW * 0.5 - 0.004 * S, skewTopY - L.flagH * 0.62, skewZ);
        animGroup.add(markNamedPart(flagMesh));
        flagGeo.dispose();

        mountSurfaceDecal('sandwich_flag_label_front', flagMesh, matFlagDecal, [L.flagW * 0.92, L.flagH * 0.88], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0025, conformToSurface: false
        });
        mountSurfaceDecal('sandwich_flag_label_back', flagMesh, matFlagDecal, [L.flagW * 0.92, L.flagH * 0.88], {
            face: '-z', shape: 'rect', surfaceOffset: 0.0025, conformToSurface: false
        });
    }

    if (hasServingBoard) {
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.012 * S, 2, 2.35));
        const boardMesh = makeMesh('serving_board_body', boardGeo, matWoodBoard);
        boardMesh.position.set(0, L.boardH * 0.5, 0);
        animGroup.add(markNamedPart(boardMesh));
        boardGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleLen, L.boardH * 0.82, L.handleW, 0.010 * S, 2, 2.3));
        const handleMesh = makeMesh('serving_board_handle', handleGeo, matWoodBoard);
        handleMesh.position.set(L.boardW * 0.5 + L.handleLen * 0.36, L.boardH * 0.44, 0);
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGrommet * 0.55, 0], [L.rGrommet, 0], [L.rGrommet, L.boardH * 0.90],
            [L.rGrommet * 0.55, L.boardH * 0.90], [L.rGrommet * 0.55, 0]
        ], 12));
        const grommet = makeMesh('serving_board_grommet', grommetGeo, matBrass);
        grommet.position.set(L.boardW * 0.5 + L.handleLen * 0.56, L.boardH * 0.02, 0);
        animGroup.add(grommet);
        grommetGeo.dispose();

        const ramX = 0.155 * S;
        const ramZ = -0.075 * S;
        const ramH = 0.044 * S;
        const ramGeo = makeLatheProfile([
            [0, 0], [L.rRamekin * 0.78, 0], [L.rRamekin, ramH * 0.88], [L.rRamekin * 0.96, ramH],
            [L.rRamekin * 0.84, ramH], [L.rRamekin * 0.78, ramH * 0.25], [0, ramH * 0.22]
        ], 16);
        const ramekin = makeMesh('serving_dip_ramekin', ramGeo, matCeramic);
        ramekin.position.set(ramX, L.boardH - 0.003 * S, ramZ);
        animGroup.add(markNamedPart(ramekin));
        ramGeo.dispose();

        const sauceFillGeo = makeLatheProfile([
            [0, ramH * 0.24], [L.rRamekin * 0.82, ramH * 0.24], [L.rRamekin * 0.85, ramH * 0.78],
            [L.rRamekin * 0.48, ramH * 0.88], [0, ramH * 0.82]
        ], 14);
        const sauceFill = makeMesh('serving_dip_sauce', sauceFillGeo, matSauce);
        sauceFill.position.set(ramX, L.boardH - 0.003 * S, ramZ);
        animGroup.add(sauceFill);
        sauceFillGeo.dispose();

        const picklePts = [
            [-0.052 * S, 0, 0.006 * S], [-0.018 * S, 0.004 * S, -0.004 * S],
            [0.018 * S, 0.004 * S, -0.004 * S], [0.052 * S, 0, 0.006 * S]
        ];
        const pickleGeo = makeTaperedTube(picklePts, [0.012 * S, 0.019 * S, 0.019 * S, 0.011 * S], 10, 8, { profile: 'd_trim', dFlat: 0.35 });
        const pickle = makeMesh('serving_pickle_spear', pickleGeo, matOlive);
        pickle.position.set(0.155 * S, L.boardH + 0.011 * S, 0.072 * S);
        pickle.rotation.set(0, 0.28, 0);
        animGroup.add(markNamedPart(pickle));
        pickleGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [L.sandX, L.centerY, L.sandZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sandwich_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}