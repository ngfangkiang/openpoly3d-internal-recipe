// Asset: skewer | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'skewer',
    name: 'Grilled Street Skewer',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['skewer', 'yakitori', 'satay', 'kebab', 'food', 'street_food', 'grilled', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavorStyle: { type: 'select', group: 'style', default: 'teriyaki_yakitori', options: ['teriyaki_yakitori', 'satay_peanut', 'bbq_kebab'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chunkCount: { type: 'number', group: 'proportion', default: 5, min: 3, max: 6, step: 1 },
        hasPlatterAndDip: { type: 'boolean', group: 'structure', default: true },
        hasGarnishAndSteam: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Yakitori Platter', values: { flavorStyle: 'teriyaki_yakitori', accentColor: '', chunkCount: 5, hasPlatterAndDip: true, hasGarnishAndSteam: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Street Satay Stick', values: { flavorStyle: 'satay_peanut', accentColor: '', chunkCount: 3, hasPlatterAndDip: false, hasGarnishAndSteam: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Feast Kebab', values: { flavorStyle: 'bbq_kebab', accentColor: '', chunkCount: 6, hasPlatterAndDip: true, hasGarnishAndSteam: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Market Glow', values: { flavorStyle: 'teriyaki_yakitori', accentColor: '#FF9E2C', chunkCount: 5, hasPlatterAndDip: true, hasGarnishAndSteam: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Handheld Spicy Skewer', values: { flavorStyle: 'satay_peanut', accentColor: '#E85D3F', chunkCount: 4, hasPlatterAndDip: false, hasGarnishAndSteam: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ramen_bowl', 'charcoal_grill_stall', 'bento_lunch_box', 'street_food_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferPropVfxRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeRecessedPanel, makeSubdividedSheet, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavorStyle = pick(options.flavorStyle, ['teriyaki_yakitori', 'satay_peanut', 'bbq_kebab'], 'teriyaki_yakitori');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chunkCount = clampInt(options.chunkCount, 3, 6, 5);
    const hasPlatterAndDip = options.hasPlatterAndDip !== undefined ? Boolean(options.hasPlatterAndDip) : true;
    const hasGarnishAndSteam = options.hasGarnishAndSteam !== undefined ? Boolean(options.hasGarnishAndSteam) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavorStyle, accentColor, chunkCount, hasPlatterAndDip, hasGarnishAndSteam, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        teriyaki_yakitori: {
            meat: '#B86434', glaze: '#6E2610', vegA: '#4E9A42', vegB: '#8C623E',
            sauce: '#4A180B', sleeve: '#C93B4B', bowl: '#2E3A47', label: 'YAKITORI',
            ember: '#FF9E2C', seed: '#F5E4B8'
        },
        satay_peanut: {
            meat: '#C97B2E', glaze: '#A8551E', vegA: '#64A844', vegB: '#E2C285',
            sauce: '#9E5A22', sleeve: '#2F6F4E', bowl: '#F2E7D5', label: 'SATAY',
            ember: '#FFB347', seed: '#E8D29B'
        },
        bbq_kebab: {
            meat: '#9E472A', glaze: '#7D1E14', vegA: '#D94336', vegB: '#E8B838',
            sauce: '#8C1D18', sleeve: '#3A4A5E', bowl: '#473B35', label: 'BBQ GRILL',
            ember: '#FF6B35', seed: '#F0DFB0'
        }
    };
    const pal = PALETTES[flavorStyle] || PALETTES.teriyaki_yakitori;
    const glazeHex = resolveHex(accentColor, pal.glaze);
    const emberHex = resolveHex(accentColor, pal.ember);

    const chunkPitch = 0.052 * S;
    const stackSpan = (chunkCount - 1) * chunkPitch;
    const boardW = Math.max(0.38 * S, stackSpan + 0.22 * S);
    const boardD = 0.27 * S;
    const boardH = 0.028 * S;
    const boardBorder = 0.018 * S;
    const recessDepth = 0.008 * S;
    const footH = 0.016 * S;
    const boardCenterY = footH - 0.004 * S + boardH * 0.5;
    const deckY = boardCenterY + boardH * 0.5 - recessDepth;
    const rMeat = 0.036 * S;
    const skewerY = hasPlatterAndDip ? deckY + rMeat * 0.90 : rMeat;
    const skewerZ = hasPlatterAndDip ? 0.042 * S : 0;

    const L = strictLayout({
        S, chunkCount, chunkPitch, stackSpan,
        boardW, boardD, boardH, boardBorder, recessDepth, footH, boardCenterY, deckY,
        innerW: boardW - boardBorder * 2,
        innerD: boardD - boardBorder * 2,
        rShaft: 0.0065 * S,
        rMeat,
        rVeg: 0.032 * S,
        rTomato: 0.024 * S,
        rBowl: 0.044 * S,
        bowlH: 0.044 * S,
        rLime: 0.030 * S,
        skewerY,
        skewerZ,
        shaftStartX: -(stackSpan * 0.5 + 0.115 * S),
        shaftTipX: stackSpan * 0.5 + 0.078 * S,
        handleX: -(stackSpan * 0.5 + 0.090 * S),
        stackStartX: -stackSpan * 0.5 + 0.014 * S
    });

    const matWoodBoard = makeMat('mat_cedar_board', 'wood_natural', { color: '#9C6B3F', roughness: 0.80, metalness: 0.02, microKind: 'wood', aoMode: 'warm' });
    const matWoodDark = makeMat('mat_cedar_feet', 'wood_natural', { color: '#6E4726', roughness: 0.84, metalness: 0.02, microKind: 'wood', aoMode: 'warm' });
    const matBamboo = makeMat('mat_bamboo_shaft', 'wood_natural', { color: '#D9B87A', roughness: 0.72, metalness: 0.02, microKind: 'wood', aoMode: 'warm' });
    const matMeat = makeMat('mat_skewer_meat', 'organic_skin', { color: pal.meat, roughness: 0.46, metalness: 0.03, aoMode: 'warm', microKind: 'hide_wrinkle', normalScale: 0.35 });
    const matGlaze = makeMat('mat_skewer_glaze', 'primary_surface', { color: glazeHex, roughness: 0.14, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.12 });
    const matSear = makeMat('mat_char_sear', 'stone_mineral', { color: '#2D201A', roughness: 0.88, metalness: 0.02 });
    const matVegA = makeMat('mat_veggie_a', 'organic_skin', { color: pal.vegA, roughness: 0.34, metalness: 0.02, aoMode: 'warm' });
    const matVegB = makeMat('mat_veggie_b', 'organic_skin', { color: pal.vegB, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matTomato = makeMat('mat_cherry_tomato', 'organic_skin', { color: '#D9342B', roughness: 0.18, metalness: 0.04, clearcoat: 0.5, aoMode: 'warm' });
    const matLeaf = makeMat('mat_bamboo_leaf', 'cloth_accent', { color: '#3B7A46', roughness: 0.56, metalness: 0.02, aoMode: 'warm' });
    const matSleeve = makeMat('mat_handle_sleeve', 'cloth_accent', { color: pal.sleeve, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold' });
    const matCream = makeMat('mat_sleeve_trim', 'secondary_trim', { color: '#FFF6E5', roughness: 0.76, metalness: 0.0 });
    const matBowl = makeMat('mat_ceramic_bowl', 'secondary_trim', { color: pal.bowl, roughness: 0.22, metalness: 0.05, clearcoat: 0.45 });
    const matSauce = makeMat('mat_dip_sauce', 'primary_surface', { color: pal.sauce, roughness: 0.12, metalness: 0.06, clearcoat: 0.72, clearcoatRoughness: 0.10 });
    const matLimeRind = makeMat('mat_lime_rind', 'organic_skin', { color: '#4E9E3E', roughness: 0.52, metalness: 0.02, aoMode: 'warm' });
    const matLimePulp = makeMat('mat_lime_pulp', 'organic_skin', { color: '#C6E36B', roughness: 0.24, metalness: 0.02, aoMode: 'warm' });
    const matSeed = makeMat('mat_sesame_seed', 'secondary_trim', { color: pal.seed, roughness: 0.58, metalness: 0.02 });
    const matBrass = makeMat('mat_platter_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matEmber = makeMat('mat_ember_fleck', 'emissive_core', {
        color: emberHex, roughness: 0.24, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.08,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const sleeveDecalMat = makeCanvasDecal('decal_skewer_sleeve', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72, w * 0.10);
        ctx.fill();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.stroke();
        ctx.fillStyle = '#2D201A';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.label, w * 0.5, h * 0.52, w * 0.72);
    }, { width: 256, height: 128, roughness: 0.78 });

    const brandDecalMat = makeCanvasDecal('decal_board_brand', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#4A2C16';
        ctx.lineWidth = Math.max(4, h * 0.06);
        ctx.strokeRect(w * 0.06, h * 0.14, w * 0.88, h * 0.72);
        ctx.fillStyle = '#3E2210';
        ctx.font = `bold ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STREET GRILL', w * 0.5, h * 0.52, w * 0.78);
    }, { width: 256, height: 64, roughness: 0.84 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavorStyle] || PALETTES.teriyaki_yakitori;
        const gHex = rHex(applied.accentColor, p.glaze);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_skewer_meat) matByName.mat_skewer_meat.color.set(p.meat);
        if (matByName.mat_skewer_glaze) matByName.mat_skewer_glaze.color.set(gHex);
        if (matByName.mat_veggie_a) matByName.mat_veggie_a.color.set(p.vegA);
        if (matByName.mat_veggie_b) matByName.mat_veggie_b.color.set(p.vegB);
        if (matByName.mat_dip_sauce) matByName.mat_dip_sauce.color.set(p.sauce);
        if (matByName.mat_handle_sleeve) matByName.mat_handle_sleeve.color.set(p.sleeve);
        if (matByName.mat_ceramic_bowl) matByName.mat_ceramic_bowl.color.set(p.bowl);
        if (matByName.mat_sesame_seed) matByName.mat_sesame_seed.color.set(p.seed);
        if (matByName.mat_ember_fleck) {
            matByName.mat_ember_fleck.color.set(eHex);
            setDayEmissive(matByName.mat_ember_fleck, eHex, 0.08);
            setNightEmissive(matByName.mat_ember_fleck, eHex, 1.25);
        }
    });

    if (hasPlatterAndDip) {
        const boardGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.boardW, L.boardH, L.boardD, L.boardBorder, L.recessDepth, 0.004 * S, { upAxis: '+y' }
        ));
        const boardMesh = markNamedPart(makeMesh('platter_cedar_board', boardGeo, matWoodBoard));
        boardMesh.position.set(0, L.boardCenterY, 0);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        const footGeo = makeRoundedBox(0.032 * S, L.footH, L.boardD * 0.84, 0.005 * S, 2, 2.2);
        for (const [tag, sgn] of [['l', -1], ['r', 1]]) {
            const foot = makeMesh(`platter_foot_${tag}`, footGeo, matWoodDark);
            foot.position.set(sgn * L.boardW * 0.36, L.footH * 0.5, 0);
            animGroup.add(foot);
        }
        footGeo.dispose();

        const studGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.004 * S, 8);
        for (const [idx, sx, sz] of [
            [1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]
        ]) {
            const stud = makeMesh(`platter_corner_stud_${idx}`, studGeo, matBrass);
            stud.position.set(
                sx * (L.boardW * 0.5 - L.boardBorder * 0.5),
                L.boardCenterY + L.boardH * 0.5 + 0.001 * S,
                sz * (L.boardD * 0.5 - L.boardBorder * 0.5)
            );
            animGroup.add(stud);
        }
        studGeo.dispose();

        mountSurfaceDecal('platter_brand_decal', boardMesh, brandDecalMat, [0.11 * S, 0.018 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
        });

        const leafGeo = makeSubdividedSheet(L.innerW * 0.82, L.innerD * 0.44, 0.003 * S, {
            segX: 10, segY: 6, topWidthRatio: 0.72, bottomWidthRatio: 0.76,
            curveZ: 0.008 * S, pleatAmp: 0.002 * S, pleatCount: 3, centered: true
        });
        const leafMesh = markNamedPart(makeMesh('platter_bamboo_leaf', leafGeo, matLeaf));
        leafMesh.rotation.set(-Math.PI * 0.5, 0.04, 0);
        leafMesh.position.set(0.006 * S, L.deckY + 0.004 * S, L.skewerZ);
        animGroup.add(leafMesh);
        leafGeo.dispose();

        const restGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.056 * S, 0.004 * S, 2, 2.3);
        const restMesh = makeMesh('platter_skewer_rest', restGeo, matBamboo);
        restMesh.position.set(L.handleX + 0.030 * S, L.deckY + 0.008 * S, L.skewerZ);
        animGroup.add(restMesh);
        restGeo.dispose();

        const bowlX = L.innerW * 0.27;
        const bowlZ = -0.062 * S;
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBowl * 0.70, 0], [L.rBowl * 0.94, L.bowlH * 0.36],
            [L.rBowl, L.bowlH * 0.88], [L.rBowl * 0.96, L.bowlH], [L.rBowl * 0.84, L.bowlH],
            [L.rBowl * 0.80, L.bowlH * 0.24], [0, L.bowlH * 0.22]
        ], 18));
        const bowlMesh = markNamedPart(makeMesh('dip_ramekin_bowl', bowlGeo, matBowl));
        bowlMesh.position.set(bowlX, L.deckY - 0.003 * S, bowlZ);
        animGroup.add(bowlMesh);
        bowlGeo.dispose();

        const sauceGeo = makeLatheProfile([
            [0, L.bowlH * 0.24], [L.rBowl * 0.77, L.bowlH * 0.24],
            [L.rBowl * 0.81, L.bowlH * 0.76], [L.rBowl * 0.42, L.bowlH * 0.80], [0, L.bowlH * 0.78]
        ], 16);
        const sauceMesh = markNamedPart(makeMesh('dip_sauce_pool', sauceGeo, matSauce));
        sauceMesh.position.set(bowlX, L.deckY - 0.003 * S, bowlZ);
        animGroup.add(sauceMesh);
        sauceGeo.dispose();

        const limeGroup = makeGroup('garnish_lime_group');
        const limeX = -L.innerW * 0.24;
        const limeZ = -0.064 * S;
        const limeRindGeo = makeSmoothBlob(L.rLime, { wSeg: 12, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.22, scaleY: 0.62, scaleZ: 0.76, seed: 19 });
        const limeRind = markNamedPart(makeMesh('garnish_lime_rind', limeRindGeo, matLimeRind));
        limeRind.position.set(0, L.rLime * 0.46, 0);
        limeGroup.add(limeRind);
        limeRindGeo.dispose();

        const limePulpGeo = makeRoundedBox(L.rLime * 1.92, L.rLime * 0.34, L.rLime * 0.96, 0.006 * S, 2, 2.4);
        const limePulp = makeMesh('garnish_lime_pulp', limePulpGeo, matLimePulp);
        limePulp.position.set(0, L.rLime * 0.62, 0.004 * S);
        limePulp.rotation.set(0.28, 0, 0);
        limeGroup.add(limePulp);
        limePulpGeo.dispose();

        limeGroup.position.set(limeX, L.deckY - 0.003 * S, limeZ);
        limeGroup.rotation.set(0, 0.32, 0);
        animGroup.add(limeGroup);
    }

    const skewerGroup = makeGroup('skewer_assembly');
    skewerGroup.position.set(0, L.skewerY, L.skewerZ);
    skewerGroup.rotation.set(0, hasPlatterAndDip ? -0.06 : 0, 0);
    animGroup.add(skewerGroup);

    const shaftGeo = makeTaperedTube(
        [[L.shaftStartX, 0, 0], [0, 0, 0], [L.shaftTipX - 0.018 * S, 0, 0], [L.shaftTipX, 0, 0]],
        [L.rShaft, L.rShaft, L.rShaft * 0.85, L.rShaft * 0.18],
        14, 8, { capEnds: true }
    );
    skewerGroup.add(markNamedPart(makeMesh('skewer_bamboo_shaft', shaftGeo, matBamboo)));
    shaftGeo.dispose();

    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.012 * S, 0.024 * S, 0.004 * S, 2, 2.3));
    const paddleMesh = markNamedPart(makeMesh('skewer_paddle_handle', paddleGeo, matBamboo));
    paddleMesh.position.set(L.handleX - 0.018 * S, 0, 0);
    skewerGroup.add(paddleMesh);
    paddleGeo.dispose();

    const sleeveGeo = makeRoundedBox(0.044 * S, 0.020 * S, 0.030 * S, 0.005 * S, 2, 2.2);
    const sleeveMesh = markNamedPart(makeMesh('skewer_handle_sleeve', sleeveGeo, matSleeve));
    sleeveMesh.position.set(L.handleX - 0.010 * S, 0, 0);
    skewerGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const bandGeo = makeRoundedBox(0.008 * S, 0.024 * S, 0.034 * S, 0.002 * S, 1, 2.2);
    const bandMesh = makeMesh('skewer_sleeve_band', bandGeo, matCream);
    bandMesh.position.set(L.handleX + 0.008 * S, 0, 0);
    skewerGroup.add(bandMesh);
    bandGeo.dispose();

    mountSurfaceDecal('skewer_sleeve_decal', sleeveMesh, sleeveDecalMat, [0.034 * S, 0.020 * S], {
        face: '+y', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0]
    });

    const searGeo = makeRoundedBox(0.007 * S, 0.006 * S, L.rMeat * 1.38, 0.002 * S, 1, 2.2);
    const seedGeo = new THREE.SphereGeometry(0.0038 * S, 6, 5);
    const emberGeo = new THREE.SphereGeometry(0.0048 * S, 6, 5);

    for (let i = 0; i < L.chunkCount; i++) {
        const cx = L.stackStartX + i * L.chunkPitch;
        const isMeat = (i % 2 === 0);
        const tiltX = (rand() - 0.5) * 0.14;
        const tiltY = (rand() - 0.5) * 0.14;
        const tiltZ = (rand() - 0.5) * 0.12;

        if (isMeat) {
            const meatW = 0.044 * S;
            const meatH = L.rMeat * 1.88;
            const meatD = L.rMeat * 1.96;
            const meatGeo = makeRoundedBox(meatW, meatH, meatD, 0.014 * S, 3, 2.35);
            const meatMesh = markNamedPart(makeMesh(`skewer_meat_chunk_${i + 1}`, meatGeo, matMeat));
            meatMesh.position.set(cx, 0, 0);
            meatMesh.rotation.set(tiltX, tiltY, tiltZ);
            skewerGroup.add(meatMesh);
            meatGeo.dispose();

            const glazeGeo = makeSmoothBlob(L.rMeat * 0.92, {
                wSeg: 12, hSeg: 8, amp: 0.07, freq: 2.6,
                scaleX: 0.62, scaleY: 0.42, scaleZ: 0.92, seed: 30 + i * 7
            });
            const glazeMesh = makeMesh(`skewer_meat_glaze_${i + 1}`, glazeGeo, matGlaze);
            glazeMesh.position.set(cx, L.rMeat * 0.68, 0);
            glazeMesh.rotation.set(tiltX, tiltY, tiltZ);
            skewerGroup.add(glazeMesh);
            glazeGeo.dispose();

            for (const [sIdx, sOff] of [[1, -0.010 * S], [2, 0.010 * S]]) {
                const searTop = makeMesh(`skewer_meat_sear_${i + 1}_${sIdx}`, searGeo, matSear);
                searTop.position.set(cx + sOff, L.rMeat * 0.90, 0);
                searTop.rotation.set(tiltX, tiltY + 0.18, tiltZ);
                skewerGroup.add(searTop);
            }

            if (hasGarnishAndSteam) {
                for (let g = 0; g < 3; g++) {
                    const ang = (g / 3) * Math.PI * 2 + i * 0.9;
                    const sr = L.rMeat * 0.38;
                    const seed = makeMesh(`skewer_sesame_${i + 1}_${g + 1}`, seedGeo, matSeed);
                    seed.position.set(cx + Math.cos(ang) * sr * 0.65, L.rMeat * 0.96, Math.sin(ang) * sr);
                    seed.scale.set(1.4, 0.55, 0.85);
                    skewerGroup.add(seed);
                }
                const ember = makeMesh(`skewer_spice_ember_${i + 1}`, emberGeo, matEmber, false);
                ember.position.set(cx + 0.008 * S, L.rMeat * 0.86, L.rMeat * 0.44);
                ember.scale.set(1.2, 0.5, 1.0);
                skewerGroup.add(ember);
            }
        } else {
            const isVegA = (Math.floor(i / 2) % 2 === 0);
            if (isVegA) {
                const vegGeo = makeLatheProfile([
                    [0, -0.020 * S], [L.rVeg * 0.88, -0.020 * S], [L.rVeg * 0.96, 0],
                    [L.rVeg * 0.88, 0.020 * S], [0, 0.020 * S]
                ], 14, [1.0, 1.0, 0.92]);
                const vegMesh = markNamedPart(makeMesh(`skewer_veggie_stalk_${i + 1}`, vegGeo, matVegA));
                vegMesh.position.set(cx, 0, 0);
                vegMesh.rotation.set(tiltX, tiltY, -Math.PI * 0.5 + tiltZ);
                skewerGroup.add(vegMesh);
                vegGeo.dispose();

                const ringGeo = makeLatheProfile([
                    [L.rVeg * 0.86, -0.005 * S], [L.rVeg * 1.01, -0.003 * S],
                    [L.rVeg * 1.01, 0.003 * S], [L.rVeg * 0.86, 0.005 * S]
                ], 14);
                const ringMesh = makeMesh(`skewer_veggie_sear_${i + 1}`, ringGeo, matSear);
                ringMesh.position.set(cx, 0, 0);
                ringMesh.rotation.set(tiltX, tiltY, -Math.PI * 0.5 + tiltZ);
                skewerGroup.add(ringMesh);
                ringGeo.dispose();
            } else {
                const capGeo = makeSmoothBlob(L.rVeg, {
                    wSeg: 14, hSeg: 10, amp: 0.05, freq: 2.3,
                    scaleX: 0.68, scaleY: 1.08, scaleZ: 1.08, seed: 60 + i
                });
                const capMesh = markNamedPart(makeMesh(`skewer_veggie_cap_${i + 1}`, capGeo, matVegB));
                capMesh.position.set(cx, 0, 0);
                capMesh.rotation.set(tiltX, tiltY, tiltZ);
                skewerGroup.add(capMesh);
                capGeo.dispose();

                const rimGeo = makeRoundedBox(0.012 * S, L.rVeg * 1.42, L.rVeg * 1.42, 0.005 * S, 2, 2.3);
                const rimMesh = makeMesh(`skewer_veggie_core_${i + 1}`, rimGeo, matCream);
                rimMesh.position.set(cx - 0.010 * S, 0, 0);
                rimMesh.rotation.set(tiltX, tiltY, tiltZ);
                skewerGroup.add(rimMesh);
                rimGeo.dispose();
            }
        }
    }
    searGeo.dispose();
    seedGeo.dispose();
    emberGeo.dispose();

    const tipX = L.stackStartX + L.chunkCount * L.chunkPitch - 0.006 * S;
    const tomatoGeo = makeSmoothBlob(L.rTomato, {
        wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.1,
        scaleX: 0.88, scaleY: 1.04, scaleZ: 1.04, seed: 88
    });
    const tomatoMesh = markNamedPart(makeMesh('skewer_tip_tomato', tomatoGeo, matTomato));
    tomatoMesh.position.set(tipX, 0, 0);
    skewerGroup.add(tomatoMesh);
    tomatoGeo.dispose();

    const calyxGeo = makeRoundedBox(0.008 * S, 0.022 * S, 0.022 * S, 0.003 * S, 1, 2.2);
    const calyxMesh = makeMesh('skewer_tip_calyx', calyxGeo, matLeaf);
    calyxMesh.position.set(tipX + L.rTomato * 0.78, 0, 0);
    calyxMesh.rotation.set(0.42, 0, 0);
    skewerGroup.add(calyxMesh);
    calyxGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.skewerY, L.skewerZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_skewer_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}