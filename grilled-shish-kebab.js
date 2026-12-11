// Asset: grilled_shish_kebab | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'grilled_shish_kebab',
    name: 'Grilled Shish Kebab',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'tabletop_prop'],
    sceneTags: ['kebab', 'skewer', 'food', 'grill', 'street_food', 'platter', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        marinadeStyle: { type: 'select', group: 'style', default: 'spiced_lamb', options: ['spiced_lamb', 'honey_chicken', 'charred_veggie'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        skewerCount: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasGarnish: { type: 'boolean', group: 'structure', default: true },
        boardWidth: { type: 'number', group: 'proportion', default: 0.44, min: 0.36, max: 0.54, step: 0.03 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spiced Lamb Platter', values: { marinadeStyle: 'spiced_lamb', accentColor: '', skewerCount: 2, hasGarnish: true, boardWidth: 0.44, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Street Skewer', values: { marinadeStyle: 'honey_chicken', accentColor: '', skewerCount: 1, hasGarnish: false, boardWidth: 0.36, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Feast Platter', values: { marinadeStyle: 'spiced_lamb', accentColor: '', skewerCount: 3, hasGarnish: true, boardWidth: 0.54, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Market Sizzle', values: { marinadeStyle: 'spiced_lamb', accentColor: '#FF7A29', skewerCount: 2, hasGarnish: true, boardWidth: 0.47, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Charred Veggie Trio', values: { marinadeStyle: 'charred_veggie', accentColor: '#E5533D', skewerCount: 3, hasGarnish: false, boardWidth: 0.41, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['street_charcoal_grill', 'spiced_flatbread_basket', 'mint_yogurt_pitcher', 'market_spice_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeBeveledExtrude, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const marinadeStyle = pick(options.marinadeStyle, ['spiced_lamb', 'honey_chicken', 'charred_veggie'], 'spiced_lamb');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const skewerCount = clampInt(options.skewerCount, 1, 3, 2);
    const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
    const boardWidth = clamp(options.boardWidth, 0.36, 0.54, 0.44);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ marinadeStyle, accentColor, skewerCount, hasGarnish, boardWidth, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        spiced_lamb: { meat: '#7C351E', glaze: '#B84522', sauce: '#FFF5E1', swirl: '#D93B26', ember: '#FF6B1A' },
        honey_chicken: { meat: '#C46C2B', glaze: '#E09238', sauce: '#F5E7C8', swirl: '#D48A24', ember: '#FF8A2B' },
        charred_veggie: { meat: '#694A38', glaze: '#8F5B3C', sauce: '#DCE8C5', swirl: '#C8442C', ember: '#FF5E1F' }
    };
    const pal = PALETTES[marinadeStyle] || PALETTES.spiced_lamb;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        skewerCount,
        hasGarnish,
        footH: 0.008 * S,
        boardW: boardWidth * S,
        boardH: 0.036 * S,
        boardD: 0.29 * S,
        borderW: 0.024 * S,
        recessD: 0.012 * S,
        boardBotY: 0.006 * S,
        cavityY: 0.006 * S + 0.036 * S - 0.012 * S,
        pitaW: (boardWidth * 0.66) * S,
        pitaD: 0.20 * S,
        pitaH: 0.016 * S,
        rRod: 0.0042 * S,
        skewerLen: (boardWidth * 0.86) * S,
        skewerY: 0.006 * S + 0.036 * S - 0.012 * S + 0.016 * S + 0.026 * S,
        rRamekin: 0.042 * S,
        ramH: 0.038 * S,
        rTomato: 0.019 * S,
        rEmber: 0.011 * S
    });

    const matBoard = makeMat('mat_kebab_board', 'wood_natural', { color: '#8C5A32', roughness: 0.78, metalness: 0.02, microKind: 'wood' });
    const matFlatbread = makeMat('mat_kebab_pita', 'organic_skin', { color: '#E8C288', roughness: 0.84, metalness: 0.0, aoMode: 'warm' });
    const matMeat = makeMat('mat_kebab_meat', 'organic_skin', {
        color: pal.meat, roughness: 0.22, metalness: 0.04,
        clearcoat: 0.35, clearcoatRoughness: 0.20, aoMode: 'warm'
    });
    const matChar = makeMat('mat_kebab_iron', 'stone_mineral', { color: '#302D2C', roughness: 0.86, metalness: 0.06, microKind: 'stone' });
    const matPepperRed = makeMat('mat_kebab_pepper_red', 'organic_skin', { color: '#D93829', roughness: 0.18, metalness: 0.02, aoMode: 'warm' });
    const matPepperGreen = makeMat('mat_kebab_pepper_green', 'organic_skin', { color: '#4E9A3E', roughness: 0.24, metalness: 0.02, aoMode: 'warm' });
    const matOnion = makeMat('mat_kebab_onion', 'organic_skin', { color: '#9E4B76', roughness: 0.30, metalness: 0.02, aoMode: 'warm' });
    const matHerb = makeMat('mat_kebab_herb', 'cloth_accent', { color: '#3E8E41', roughness: 0.68, metalness: 0.0, aoMode: 'warm' });
    const matSteel = makeMat('mat_kebab_steel', 'metal_hardware', { color: '#C2CCD6', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_kebab_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matCeramic = makeMat('mat_kebab_ceramic', 'primary_surface', { color: '#F3E9D8', roughness: 0.22, metalness: 0.02 });
    const matSauce = makeMat('mat_kebab_sauce', 'organic_skin', { color: pal.sauce, roughness: 0.14, metalness: 0.02, aoMode: 'warm' });
    const matSwirl = makeMat('mat_kebab_swirl', 'organic_skin', { color: pal.swirl, roughness: 0.12, metalness: 0.02, aoMode: 'warm' });
    const matLemon = makeMat('mat_kebab_lemon', 'organic_skin', { color: '#F4CC3B', roughness: 0.36, metalness: 0.0, aoMode: 'warm' });
    const matLemonPulp = makeMat('mat_kebab_lemon_pulp', 'organic_skin', { color: '#FFF0A6', roughness: 0.20, metalness: 0.0, aoMode: 'warm' });
    const matEmber = makeMat('mat_kebab_ember', 'emissive_core', {
        color: emberHex, roughness: 0.52, metalness: 0.04,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.22,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matDecalPita = makeCanvasDecal('decal_pita_grill', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(-0.42);
        ctx.fillStyle = 'rgba(92, 46, 18, 0.58)';
        for (let i = -3; i <= 3; i++) {
            const y = i * (h * 0.115);
            ctx.beginPath();
            ctx.roundRect(-w * 0.42, y - h * 0.022, w * 0.84, h * 0.044, 12);
            ctx.fill();
        }
        ctx.restore();
        ctx.fillStyle = 'rgba(255, 244, 214, 0.85)';
        for (let i = 0; i < 28; i++) {
            const a = (i * 2.39996);
            const r = Math.sqrt((i + 1) / 30) * w * 0.38;
            ctx.beginPath();
            ctx.ellipse(w * 0.5 + Math.cos(a) * r, h * 0.5 + Math.sin(a) * r, 4.5, 2.5, a, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.82 });

    const matDecalPlaque = makeCanvasDecal('decal_board_plaque', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#52321A';
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.roundRect(10, 10, w - 20, h - 20, 16);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#F5DFAA';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SHISH GRILL', w * 0.5, h * 0.53, w * 0.78);
    }, { width: 320, height: 96, roughness: 0.36, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.marinadeStyle] || PALETTES.spiced_lamb;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_kebab_meat) matByName.mat_kebab_meat.color.set(p.meat);
        if (matByName.mat_kebab_sauce) matByName.mat_kebab_sauce.color.set(p.sauce);
        if (matByName.mat_kebab_swirl) matByName.mat_kebab_swirl.color.set(p.swirl);
        if (matByName.mat_kebab_ember) {
            matByName.mat_kebab_ember.color.set(eHex);
            setDayEmissive(matByName.mat_kebab_ember, eHex, 0.22);
            setNightEmissive(matByName.mat_kebab_ember, eHex, 1.35);
        }
    });

    // 1. Serving Board, Corner Feet & Brass Carry Handles
    const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.borderW, L.recessD, 0.007 * S, { upAxis: '+y' });
    const boardMesh = markNamedPart(makeMesh('kebab_serving_board', boardGeo, matBoard));
    boardMesh.position.set(0, L.boardBotY + L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const footGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.019 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
    ], 10);
    for (const [fi, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
        const foot = makeMesh(`board_foot_${fi}`, footGeo, matBrass);
        foot.position.set(sx * (L.boardW * 0.5 - 0.036 * S), 0, sz * (L.boardD * 0.5 - 0.036 * S));
        animGroup.add(foot);
    }
    footGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.020 * S, 0.088 * S, 0.003 * S, 1, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    for (const [sideTag, sgn] of [['l', -1], ['r', 1]]) {
        const plate = makeMesh(`board_handle_plate_${sideTag}`, plateGeo, matBrass);
        plate.position.set(sgn * (L.boardW * 0.5 + 0.001 * S), L.boardBotY + L.boardH * 0.5, 0);
        animGroup.add(plate);

        const hPts = [
            [sgn * (L.boardW * 0.5 - 0.010 * S), L.boardBotY + L.boardH * 0.5, -0.032 * S],
            [sgn * (L.boardW * 0.5 + 0.024 * S), L.boardBotY + L.boardH * 0.5, -0.028 * S],
            [sgn * (L.boardW * 0.5 + 0.028 * S), L.boardBotY + L.boardH * 0.5, 0],
            [sgn * (L.boardW * 0.5 + 0.024 * S), L.boardBotY + L.boardH * 0.5, 0.028 * S],
            [sgn * (L.boardW * 0.5 - 0.010 * S), L.boardBotY + L.boardH * 0.5, 0.032 * S]
        ];
        const hGeo = makeTaperedTube(hPts, 0.0055 * S, 14, 8, { profile: 'round' });
        animGroup.add(makeMesh(`board_handle_${sideTag}`, hGeo, matSteel));
        hGeo.dispose();

        for (const [ri, rz] of [[1, -0.034 * S], [2, 0.034 * S]]) {
            const riv = makeMesh(`board_handle_rivet_${sideTag}_${ri}`, rivetGeo, matBrass);
            riv.position.set(sgn * (L.boardW * 0.5 + 0.004 * S), L.boardBotY + L.boardH * 0.5, rz);
            animGroup.add(riv);
        }
    }
    plateGeo.dispose();
    rivetGeo.dispose();

    mountSurfaceDecal('board_brand_plaque', boardMesh, matDecalPlaque, [0.11 * S, 0.022 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 2. Warm Toasted Pita Flatbread & Sizzle Ember Grate
    const pitaOffsetX = L.hasGarnish ? -0.042 * S : 0;
    const pitaGeo = makeSmoothBlob(0.5, { wSeg: 16, hSeg: 10, amp: 0.035, freq: 3.2, scaleX: L.pitaW, scaleY: L.pitaH * 1.4, scaleZ: L.pitaD, seed: 19 });
    const pitaMesh = markNamedPart(makeMesh('kebab_pita_flatbread', pitaGeo, matFlatbread));
    pitaMesh.position.set(pitaOffsetX, L.cavityY + L.pitaH * 0.42, 0.004 * S);
    animGroup.add(pitaMesh);
    pitaGeo.dispose();

    mountSurfaceDecal('pita_grill_marks', pitaMesh, matDecalPita, [L.pitaW * 0.80, L.pitaD * 0.80], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const grateBarGeo = makeRoundedBox(L.pitaW * 0.72, 0.009 * S, 0.011 * S, 0.003 * S, 1, 2.3);
    for (const [gi, gz] of [[1, -0.056 * S], [2, 0.056 * S]]) {
        const bar = makeMesh(`sizzle_grate_rail_${gi}`, grateBarGeo, matChar);
        bar.position.set(pitaOffsetX, L.cavityY + L.pitaH * 0.92, gz);
        animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const emberGeo = makeSmoothBlob(L.rEmber, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.8, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.0, seed: 41 });
    for (let ei = 0; ei < 3; ei++) {
        const ember = makeMesh(`sizzle_ember_${ei + 1}`, emberGeo, matEmber, false);
        ember.position.set(pitaOffsetX + (ei - 1) * 0.068 * S, L.cavityY + L.pitaH * 0.78, -0.058 * S + (ei % 2) * 0.012 * S);
        ember.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(ember);
    }
    emberGeo.dispose();

    // 3. Grilled Shish Kebab Skewers (1 to 3)
    const meatGeo = makeRoundedBox(0.038 * S, 0.036 * S, 0.036 * S, 0.011 * S, 2, 2.35);
    const pepperGeo = makeCurvedPatch(0.034 * S, 0.032 * S, 0.008 * S, 0.35, 0.25, { segX: 6, segY: 6, oval: 0.25 });
    const onionGeo = makeLatheProfile([
        [0, -0.006 * S], [0.018 * S, -0.005 * S], [0.022 * S, 0.0], [0.018 * S, 0.005 * S], [0, 0.006 * S]
    ], 12);
    const tomatoGeo = makeSmoothBlob(L.rTomato, { wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.6, scaleX: 0.92, scaleY: 1.02, scaleZ: 1.02, seed: 73 });
    const tipGeo = makeLatheProfile([
        [0, 0], [L.rRod * 1.15, 0], [L.rRod * 1.35, 0.010 * S], [0, 0.036 * S]
    ], 8);
    const rodGeo = makeRoundedBox(L.skewerLen, L.rRod * 1.4, L.rRod * 1.9, L.rRod * 0.45, 1, 2.2);
    const speckGeo = new THREE.SphereGeometry(0.0032 * S, 6, 5);

    const zSpans = L.skewerCount === 1 ? [0] : (L.skewerCount === 2 ? [-0.044 * S, 0.044 * S] : [-0.068 * S, 0, 0.068 * S]);
    const itemSlots = [-0.36, -0.25, -0.14, -0.03, 0.08, 0.19, 0.29, 0.38];

    for (let si = 0; si < L.skewerCount; si++) {
        const sGroup = markNamedPart(K.makeGroup(`kebab_skewer_${si + 1}`));
        const zBase = zSpans[si] - (L.hasGarnish && si === L.skewerCount - 1 ? 0.006 * S : 0);
        const yLift = si === 1 && L.skewerCount === 3 ? 0.014 * S : 0;
        const xShift = L.hasGarnish ? -0.034 * S : 0;
        sGroup.position.set(xShift, L.skewerY + yLift, zBase);
        sGroup.rotation.set(0, (rand() - 0.5) * 0.11 + (si - (L.skewerCount - 1) * 0.5) * 0.035, 0);
        animGroup.add(sGroup);

        const rod = makeMesh(`skewer_rod_${si + 1}`, rodGeo, matSteel);
        sGroup.add(rod);

        const tip = makeMesh(`skewer_tip_${si + 1}`, tipGeo, matSteel);
        tip.position.set(L.skewerLen * 0.5 - 0.004 * S, 0, 0);
        tip.rotation.z = -Math.PI * 0.5;
        sGroup.add(tip);

        const loopPts = [];
        for (let k = 0; k <= 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            loopPts.push([-L.skewerLen * 0.5 - 0.014 * S + Math.cos(a) * 0.016 * S, Math.sin(a) * 0.004 * S, Math.sin(a) * 0.015 * S]);
        }
        const loopGeo = makeTaperedTube(loopPts, L.rRod * 0.95, 14, 6, { closed: true });
        sGroup.add(makeMesh(`skewer_ring_${si + 1}`, loopGeo, matSteel));
        loopGeo.dispose();

        for (let mi = 0; mi < itemSlots.length; mi++) {
            const xPos = itemSlots[mi] * L.skewerLen * 0.92;
            const rotX = (rand() - 0.5) * 0.75 + mi * 0.45;
            const tiltZ = (rand() - 0.5) * 0.10;
            const kind = mi % 4;
            if (kind === 0 || kind === 2) {
                const chunk = makeMesh(`skewer_${si + 1}_meat_${mi + 1}`, meatGeo, matMeat);
                chunk.position.set(xPos, 0, 0);
                chunk.rotation.set(rotX, (rand() - 0.5) * 0.18, tiltZ);
                chunk.scale.set(0.92 + rand() * 0.18, 0.90 + rand() * 0.18, 0.90 + rand() * 0.18);
                sGroup.add(chunk);

                const speck = makeMesh(`skewer_${si + 1}_herb_${mi + 1}`, speckGeo, matHerb, false);
                speck.position.set(xPos + (rand() - 0.5) * 0.012 * S, 0.017 * S, (rand() - 0.5) * 0.012 * S);
                sGroup.add(speck);
            } else if (kind === 1) {
                const pepMat = (si + mi) % 2 === 0 ? matPepperRed : matPepperGreen;
                const pep = makeMesh(`skewer_${si + 1}_pepper_${mi + 1}`, pepperGeo, pepMat);
                pep.position.set(xPos, 0, 0);
                pep.rotation.set(rotX * 0.4, Math.PI * 0.5 + (rand() - 0.5) * 0.22, tiltZ);
                sGroup.add(pep);
            } else if (mi === 7) {
                const tom = makeMesh(`skewer_${si + 1}_tomato`, tomatoGeo, matPepperRed);
                tom.position.set(xPos, 0, 0);
                tom.rotation.set(rotX, 0, tiltZ);
                sGroup.add(tom);
            } else {
                const oni = makeMesh(`skewer_${si + 1}_onion_${mi + 1}`, onionGeo, matOnion);
                oni.position.set(xPos, 0, 0);
                oni.rotation.set(0, 0, Math.PI * 0.5 + tiltZ);
                sGroup.add(oni);
            }
        }
    }

    meatGeo.dispose();
    pepperGeo.dispose();
    onionGeo.dispose();
    tomatoGeo.dispose();
    tipGeo.dispose();
    rodGeo.dispose();
    speckGeo.dispose();

    // 4. Optional Dipping Sauce Ramekin, Lemon Wedges & Fresh Herbs
    if (L.hasGarnish) {
        const ramX = L.boardW * 0.5 - L.borderW - L.rRamekin - 0.014 * S;
        const ramZ = -L.boardD * 0.5 + L.borderW + L.rRamekin + 0.016 * S;

        const ramGeo = makeLatheProfile([
            [0, 0], [L.rRamekin * 0.72, 0], [L.rRamekin, L.ramH * 0.56],
            [L.rRamekin * 1.06, L.ramH], [L.rRamekin * 0.86, L.ramH],
            [L.rRamekin * 0.76, L.ramH * 0.26], [0, L.ramH * 0.26]
        ], 16);
        const ramMesh = markNamedPart(makeMesh('kebab_sauce_ramekin', ramGeo, matCeramic));
        ramMesh.position.set(ramX, L.cavityY - 0.002 * S, ramZ);
        animGroup.add(ramMesh);
        ramGeo.dispose();

        const sauceGeo = makeLatheProfile([
            [0, L.ramH * 0.24], [L.rRamekin * 0.74, L.ramH * 0.24],
            [L.rRamekin * 0.84, L.ramH * 0.84], [L.rRamekin * 0.48, L.ramH * 0.94], [0, L.ramH * 0.96]
        ], 14);
        const sauceMesh = makeMesh('kebab_yogurt_sauce', sauceGeo, matSauce);
        sauceMesh.position.set(ramX, L.cavityY - 0.002 * S, ramZ);
        animGroup.add(sauceMesh);
        sauceGeo.dispose();

        const swirlPts = [];
        for (let k = 0; k <= 12; k++) {
            const t = k / 12;
            const a = t * Math.PI * 2.6;
            const r = (0.14 + t * 0.52) * L.rRamekin;
            swirlPts.push([ramX + Math.cos(a) * r, L.cavityY + L.ramH * 0.92, ramZ + Math.sin(a) * r]);
        }
        const swirlGeo = makeTaperedTube(swirlPts, 0.0036 * S, 16, 6, { profile: 'round' });
        animGroup.add(makeMesh('kebab_sauce_swirl', swirlGeo, matSwirl));
        swirlGeo.dispose();

        const wedgePts = [];
        for (let k = 0; k <= 8; k++) {
            const a = Math.PI + (k / 8) * Math.PI;
            wedgePts.push([Math.cos(a) * 0.028 * S, Math.sin(a) * 0.026 * S]);
        }
        const wedgeGeo = makeBeveledExtrude(wedgePts, 0.020 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        const pulpGeo = makeRoundedBox(0.044 * S, 0.006 * S, 0.016 * S, 0.002 * S, 1, 2.2);

        for (const [wi, wx, wz, wyRot] of [
            [1, ramX - 0.004 * S, ramZ + L.rRamekin + 0.036 * S, 0.45],
            [2, ramX - 0.030 * S, ramZ + L.rRamekin + 0.068 * S, -0.35]
        ]) {
            const lGroup = K.makeGroup(`kebab_lemon_wedge_${wi}`);
            lGroup.position.set(wx, L.cavityY + 0.022 * S, wz);
            lGroup.rotation.set(0.22, wyRot, 0.18);
            lGroup.add(makeMesh(`lemon_rind_${wi}`, wedgeGeo, matLemon));
            const pulp = makeMesh(`lemon_pulp_${wi}`, pulpGeo, matLemonPulp);
            pulp.position.set(0, 0.002 * S, 0);
            lGroup.add(pulp);
            animGroup.add(lGroup);
        }
        wedgeGeo.dispose();
        pulpGeo.dispose();

        const leafGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.4, scaleX: 1.4, scaleY: 0.35, scaleZ: 1.1, seed: 88 });
        for (const [li, lx, lz, lr] of [
            [1, ramX - 0.048 * S, ramZ + 0.006 * S, 0.3],
            [2, ramX - 0.056 * S, ramZ - 0.014 * S, -0.6],
            [3, ramX + 0.018 * S, ramZ + L.rRamekin + 0.014 * S, 1.1]
        ]) {
            const leaf = makeMesh(`kebab_herb_leaf_${li}`, leafGeo, matHerb);
            leaf.position.set(lx, L.cavityY + 0.008 * S, lz);
            leaf.rotation.set(0.15, lr, -0.1);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.skewerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_kebab_platter', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}