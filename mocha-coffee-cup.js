// Asset: mocha_coffee_cup | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'mocha_coffee_cup',
    name: 'Mocha Coffee Cup',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_beverage'],
    sceneTags: ['coffee', 'mocha', 'cup', 'cafe', 'drink', 'food', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artisan_cream', options: ['artisan_cream', 'espresso_slate', 'matcha_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasSaucerAndSpoon: { type: 'boolean', group: 'structure', default: true },
        hasWhippedTopping: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisan Cafe Mocha', values: { colorway: 'artisan_cream', accentColor: '', cupHeight: 1.0, hasSaucerAndSpoon: true, hasWhippedTopping: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Espresso Cortado', values: { colorway: 'espresso_slate', accentColor: '', cupHeight: 0.80, hasSaucerAndSpoon: false, hasWhippedTopping: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Mocha Deluxe', values: { colorway: 'artisan_cream', accentColor: '#D4A24C', cupHeight: 1.22, hasSaucerAndSpoon: true, hasWhippedTopping: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Late Night Warm Mocha', values: { colorway: 'espresso_slate', accentColor: '#FF9E2C', cupHeight: 1.05, hasSaucerAndSpoon: true, hasWhippedTopping: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Latte Art Matcha Cup', values: { colorway: 'matcha_ceramic', accentColor: '', cupHeight: 0.92, hasSaucerAndSpoon: true, hasWhippedTopping: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['glazed_cinnamon_croissant', 'artisan_espresso_machine', 'chocolate_layer_cake', 'wooden_cafe_serving_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, inferPropVfxRoleProfile,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artisan_cream', 'espresso_slate', 'matcha_ceramic'], 'artisan_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupHeight = clamp(options.cupHeight, 0.80, 1.25, 1.0);
    const hasSaucerAndSpoon = options.hasSaucerAndSpoon !== undefined ? Boolean(options.hasSaucerAndSpoon) : true;
    const hasWhippedTopping = options.hasWhippedTopping !== undefined ? Boolean(options.hasWhippedTopping) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, cupHeight, hasSaucerAndSpoon, hasWhippedTopping, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        artisan_cream: { ceramic: '#F5EDE0', stoneware: '#C8A582', hardware: '#D4A24C', glow: '#FF9E2C' },
        espresso_slate: { ceramic: '#3E4652', stoneware: '#735845', hardware: '#DFB05A', glow: '#FFB347' },
        matcha_ceramic: { ceramic: '#7FA37B', stoneware: '#B79C7B', hardware: '#D8AB54', glow: '#FFE082' }
    };
    const pal = PALETTES[colorway] || PALETTES.artisan_cream;
    const hwHex = resolveHex(accentColor, pal.hardware);
    const glowHex = resolveHex(accentColor, pal.glow);

    const cupBaseY = hasSaucerAndSpoon ? 0.024 * S : 0;
    const cupH = 0.215 * S * cupHeight;
    const cupTopY = cupBaseY + cupH;
    const rCupRim = 0.118 * S;
    const cupWall = 0.014 * S;
    const rLiquid = rCupRim - cupWall - 0.002 * S;
    const liquidY = cupTopY - 0.020 * S;

    const L = strictLayout({
        S,
        cupHeight,
        hasSaucerAndSpoon,
        hasWhippedTopping,
        saucerH: hasSaucerAndSpoon ? 0.038 * S : 0,
        rSaucer: 0.195 * S,
        cupBaseY,
        cupH,
        cupTopY,
        rCupBot: 0.086 * S,
        rCupBelly: 0.126 * S,
        rCupRim,
        cupWall,
        rLiquid,
        liquidY,
        rCreamBase: rLiquid * 0.84,
        creamH: 0.072 * S
    });

    const matCeramic = makeMat('mat_cup_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.26, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.14, aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matStoneware = makeMat('mat_cup_stoneware', 'secondary_trim', {
        color: pal.stoneware, roughness: 0.84, metalness: 0.02, microKind: 'stone', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: hwHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMocha = makeMat('mat_mocha_liquid', 'organic_skin', {
        color: '#4A2513', roughness: 0.12, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.08, aoMode: 'warm'
    });
    const matCrema = makeMat('mat_mocha_crema', 'organic_skin', {
        color: '#A86E3E', roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matCream = makeMat('mat_whipped_cream', 'organic_skin', {
        color: '#FFF7EA', roughness: 0.52, metalness: 0.0, aoMode: 'warm'
    });
    const matChoco = makeMat('mat_choco_drizzle', 'secondary_trim', {
        color: '#2E160A', roughness: 0.14, metalness: 0.05, clearcoat: 0.65, clearcoatRoughness: 0.10
    });
    const matBiscuit = makeMat('mat_biscuit_cinnamon', 'wood_natural', {
        color: '#9C6234', roughness: 0.82, metalness: 0.02, microKind: 'bark', aoMode: 'warm'
    });
    const matBean = makeMat('mat_coffee_bean', 'organic_skin', {
        color: '#3B2112', roughness: 0.44, metalness: 0.04, aoMode: 'warm'
    });
    const matGlow = makeMat('mat_warm_accent', 'emissive_core', {
        color: glowHex, roughness: 0.28, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSteam = makeMat('mat_steam_wisp', 'emissive_core', {
        color: '#FFF6E8', roughness: 0.40, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.68 : 0.42, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: '#FFF2DC', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matLatteDecal = makeCanvasDecal('mat_latte_art_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        const grad = ctx.createRadialGradient(cx, cy, rad * 0.15, cx, cy, rad);
        grad.addColorStop(0, '#5C3018');
        grad.addColorStop(0.78, '#4A2513');
        grad.addColorStop(1, '#7A4726');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#F6E7D2';
        ctx.fillStyle = '#F9EFE0';
        ctx.lineCap = 'round';
        for (let i = 0; i < 4; i++) {
            const y = cy + rad * (0.28 - i * 0.18);
            const span = rad * (0.48 - i * 0.08);
            ctx.beginPath();
            ctx.moveTo(cx, y + rad * 0.04);
            ctx.quadraticCurveTo(cx - span, y - rad * 0.18, cx - span * 0.35, y - rad * 0.12);
            ctx.quadraticCurveTo(cx, y - rad * 0.05, cx, y + rad * 0.04);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(cx, y + rad * 0.04);
            ctx.quadraticCurveTo(cx + span, y - rad * 0.18, cx + span * 0.35, y - rad * 0.12);
            ctx.quadraticCurveTo(cx, y - rad * 0.05, cx, y + rad * 0.04);
            ctx.fill();
        }
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.56);
        ctx.bezierCurveTo(cx - rad * 0.26, cy - rad * 0.72, cx - rad * 0.30, cy - rad * 0.36, cx, cy - rad * 0.24);
        ctx.bezierCurveTo(cx + rad * 0.30, cy - rad * 0.36, cx + rad * 0.26, cy - rad * 0.72, cx, cy - rad * 0.56);
        ctx.fill();

        ctx.strokeStyle = '#3B1C0E';
        ctx.lineWidth = w * 0.016;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.42);
        ctx.lineTo(cx, cy + rad * 0.44);
        ctx.stroke();
    }, { size: 512, roughness: 0.22, metalness: 0.02, clipCircle: true });

    const matCrestDecal = makeCanvasDecal('mat_cup_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#3A2318';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.042;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F7EAD7';
        ctx.beginPath();
        ctx.ellipse(cx, cy - h * 0.07, w * 0.11, h * 0.15, -0.25, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#3A2318';
        ctx.lineWidth = w * 0.024;
        ctx.beginPath();
        ctx.moveTo(cx - w * 0.02, cy - h * 0.20);
        ctx.quadraticCurveTo(cx + w * 0.03, cy - h * 0.07, cx - w * 0.01, cy + h * 0.06);
        ctx.stroke();

        ctx.fillStyle = '#F7EAD7';
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MOCHA', cx, cy + h * 0.22, w * 0.62);
    }, { size: 256, roughness: 0.32, metalness: 0.08, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artisan_cream;
        const hw = rHex(applied.accentColor, p.hardware);
        const gl = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cup_ceramic) matByName.mat_cup_ceramic.color.set(p.ceramic);
        if (matByName.mat_cup_stoneware) matByName.mat_cup_stoneware.color.set(p.stoneware);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(hw);
        if (matByName.mat_warm_accent) {
            matByName.mat_warm_accent.color.set(gl);
            setDayEmissive(matByName.mat_warm_accent, gl, 0.10);
            setNightEmissive(matByName.mat_warm_accent, gl, 1.35);
        }
        if (matByName.mat_steam_wisp) {
            setDayEmissive(matByName.mat_steam_wisp, '#FFF2DC', 0.12);
            setNightEmissive(matByName.mat_steam_wisp, gl, 0.95);
            matByName.mat_steam_wisp.opacity = applied.nightMode ? 0.68 : 0.42;
        }
    });

    const evalCupOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.cupBaseY) / L.cupH));
        if (u < 0.15) return L.rCupBot + (L.rCupBelly * 0.92 - L.rCupBot) * (u / 0.15);
        if (u < 0.55) return L.rCupBelly * 0.92 + (L.rCupBelly - L.rCupBelly * 0.92) * Math.sin(((u - 0.15) / 0.40) * Math.PI * 0.5);
        return L.rCupBelly + (L.rCupRim - L.rCupBelly) * ((u - 0.55) / 0.45);
    };

    const cupBodyGeo = makeLatheProfile([
        [0, L.cupBaseY + 0.008 * S],
        [L.rCupBot * 0.88, L.cupBaseY + 0.008 * S],
        [L.rCupBot, L.cupBaseY + 0.022 * S],
        [L.rCupBelly * 0.95, L.cupBaseY + L.cupH * 0.22],
        [L.rCupBelly, L.cupBaseY + L.cupH * 0.52],
        [L.rCupRim * 1.02, L.cupBaseY + L.cupH * 0.88],
        [L.rCupRim * 1.05, L.cupTopY - 0.006 * S],
        [L.rCupRim, L.cupTopY],
        [L.rCupRim - L.cupWall, L.cupTopY],
        [L.rCupRim - L.cupWall - 0.004 * S, L.cupBaseY + L.cupH * 0.24],
        [L.rCupBot * 0.72, L.cupBaseY + 0.032 * S],
        [0, L.cupBaseY + 0.030 * S]
    ], 24);
    const cupBodyMesh = markNamedPart(makeMesh('cup_body_outer', cupBodyGeo, matCeramic));
    animGroup.add(cupBodyMesh);
    cupBodyGeo.dispose();

    const cupFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cupBaseY],
        [L.rCupBot * 0.92, L.cupBaseY],
        [L.rCupBot * 0.96, L.cupBaseY + 0.012 * S],
        [L.rCupBot * 0.84, L.cupBaseY + 0.016 * S],
        [0, L.cupBaseY + 0.014 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('cup_foot_ring', cupFootGeo, matStoneware)));
    cupFootGeo.dispose();

    const cupRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCupRim - 0.004 * S, L.cupTopY - 0.012 * S],
        [L.rCupRim * 1.068, L.cupTopY - 0.010 * S],
        [L.rCupRim * 1.072, L.cupTopY + 0.002 * S],
        [L.rCupRim - 0.004 * S, L.cupTopY + 0.002 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('cup_gold_rim', cupRimGeo, matBrass)));
    cupRimGeo.dispose();

    const bandY = L.cupBaseY + L.cupH * 0.24;
    const rBand = evalCupOuterR(bandY);
    const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rBand - 0.004 * S, bandY - 0.011 * S],
        [rBand + 0.006 * S, bandY - 0.007 * S],
        [rBand + 0.006 * S, bandY + 0.007 * S],
        [rBand - 0.004 * S, bandY + 0.011 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('cup_belly_band', bellyBandGeo, matStoneware)));
    bellyBandGeo.dispose();

    const handleTopY = L.cupBaseY + L.cupH * 0.78;
    const handleBotY = L.cupBaseY + L.cupH * 0.26;
    const rHandleTop = evalCupOuterR(handleTopY);
    const rHandleBot = evalCupOuterR(handleBotY);
    const handlePts = [
        [rHandleTop - 0.016 * S, handleTopY, 0],
        [rHandleTop + 0.036 * S, handleTopY + 0.010 * S, 0],
        [L.rCupBelly + 0.070 * S, L.cupBaseY + L.cupH * 0.62, 0],
        [L.rCupBelly + 0.062 * S, L.cupBaseY + L.cupH * 0.40, 0],
        [rHandleBot + 0.026 * S, handleBotY - 0.004 * S, 0],
        [rHandleBot - 0.016 * S, handleBotY + 0.004 * S, 0]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, [
        0.015 * S, 0.017 * S, 0.016 * S, 0.015 * S, 0.015 * S, 0.014 * S
    ], 18, 10, { profile: 'd_trim', aspect: 1.32, normalHint: [0, 0, 1] }));
    const handleMesh = markNamedPart(makeMesh('cup_handle_loop', handleGeo, matCeramic));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.032 * S, 0.005 * S, 2, 2.4));
    const thumbRest = makeMesh('cup_handle_thumb_rest', thumbRestGeo, matBrass);
    thumbRest.position.set(rHandleTop + 0.028 * S, handleTopY + 0.019 * S, 0);
    thumbRest.rotation.z = -0.22;
    animGroup.add(thumbRest);
    thumbRestGeo.dispose();

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.032 * S, 0.036 * S, 0.007 * S, 2, 2.3));
    const bolsterTop = makeMesh('cup_handle_bolster_top', bolsterGeo, matStoneware);
    bolsterTop.position.set(rHandleTop - 0.002 * S, handleTopY, 0);
    animGroup.add(bolsterTop);
    const bolsterBot = makeMesh('cup_handle_bolster_bot', bolsterGeo, matStoneware);
    bolsterBot.position.set(rHandleBot - 0.002 * S, handleBotY + 0.002 * S, 0);
    animGroup.add(bolsterBot);
    bolsterGeo.dispose();

    const backStampY = L.cupBaseY + L.cupH * 0.44;
    const rBackStamp = evalCupOuterR(backStampY);
    const backStampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.026 * S, 0.012 * S, 0.004 * S, 2, 2.4));
    const backStamp = markNamedPart(makeMesh('cup_back_kiln_stamp', backStampGeo, matStoneware));
    backStamp.position.set(0, backStampY, -(rBackStamp + 0.002 * S));
    animGroup.add(backStamp);
    backStampGeo.dispose();

    const mochaGeo = makeLatheProfile([
        [0, L.cupBaseY + 0.034 * S],
        [L.rCupBot * 0.68, L.cupBaseY + 0.034 * S],
        [L.rLiquid, L.liquidY - 0.004 * S],
        [L.rLiquid * 0.97, L.liquidY],
        [0, L.liquidY]
    ], 22);
    const mochaMesh = markNamedPart(makeMesh('mocha_liquid_core', mochaGeo, matMocha, false));
    animGroup.add(mochaMesh);
    mochaGeo.dispose();

    const cremaGeo = makeLatheProfile([
        [L.rLiquid * 0.84, L.liquidY - 0.001 * S],
        [L.rLiquid * 0.99, L.liquidY - 0.001 * S],
        [L.rLiquid * 0.98, L.liquidY + 0.004 * S],
        [L.rLiquid * 0.88, L.liquidY + 0.003 * S]
    ], 20);
    animGroup.add(makeMesh('mocha_crema_ring', cremaGeo, matCrema, false));
    cremaGeo.dispose();

    mountSurfaceDecal('mocha_latte_art_decal', mochaMesh, matLatteDecal, [L.rLiquid * 1.72, L.rLiquid * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    mountSurfaceDecal('cup_front_crest_decal', cupBodyMesh, matCrestDecal, [0.068 * S, 0.068 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, L.cupH * 0.07], surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const beanGeo = makeSmoothBlob(0.011 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.88, seed: 17 });
    const beanCoords = [
        [0.058, 0.044, 0.45],
        [-0.064, 0.038, -0.62],
        [-0.022, -0.066, 1.15]
    ];
    for (let i = 0; i < beanCoords.length; i++) {
        const [bx, bz, br] = beanCoords[i];
        const bean = makeMesh(`mocha_roasted_bean_${i + 1}`, beanGeo, matBean);
        bean.position.set(bx * S, L.liquidY + 0.002 * S, bz * S);
        bean.rotation.set((rand() - 0.5) * 0.14, br, (rand() - 0.5) * 0.14);
        animGroup.add(bean);
    }
    beanGeo.dispose();

    const steamBaseY = L.hasWhippedTopping ? L.liquidY + L.creamH + 0.034 * S : L.cupTopY + 0.024 * S;
    for (let i = 0; i < 2; i++) {
        const sgn = i === 0 ? -1 : 1;
        const ox = sgn * 0.026 * S;
        const oz = (i === 0 ? 0.014 : -0.018) * S;
        const steamPts = [
            [ox, steamBaseY, oz],
            [ox + sgn * 0.016 * S, steamBaseY + 0.028 * S, oz + 0.008 * S],
            [ox - sgn * 0.012 * S, steamBaseY + 0.058 * S, oz - 0.010 * S],
            [ox + sgn * 0.010 * S, steamBaseY + 0.086 * S, oz + 0.006 * S]
        ];
        const wispGeo = makeTaperedTube(steamPts, [0.003 * S, 0.008 * S, 0.006 * S, 0.002 * S], 12, 8);
        const wisp = makeMesh(`mocha_steam_wisp_${i + 1}`, wispGeo, matSteam, false);
        wisp.userData.allowFloat = true;
        animGroup.add(wisp);
        wispGeo.dispose();
    }

    if (L.hasWhippedTopping) {
        const creamGeo = makeLatheProfile([
            [0, L.liquidY - 0.006 * S],
            [L.rCreamBase, L.liquidY - 0.004 * S],
            [L.rCreamBase * 1.03, L.liquidY + L.creamH * 0.20],
            [L.rCreamBase * 0.84, L.liquidY + L.creamH * 0.34],
            [L.rCreamBase * 0.88, L.liquidY + L.creamH * 0.52],
            [L.rCreamBase * 0.62, L.liquidY + L.creamH * 0.68],
            [L.rCreamBase * 0.64, L.liquidY + L.creamH * 0.82],
            [L.rCreamBase * 0.32, L.liquidY + L.creamH * 0.96],
            [0, L.liquidY + L.creamH]
        ], 20);
        animGroup.add(markNamedPart(makeMesh('mocha_whipped_cream_dome', creamGeo, matCream)));
        creamGeo.dispose();

        const swirlPts = [];
        for (let k = 0; k <= 18; k++) {
            const t = k / 18;
            const ang = t * Math.PI * 5.2;
            const r = L.rCreamBase * (0.94 * (1 - t * 0.88));
            const y = L.liquidY + 0.004 * S + t * (L.creamH * 0.96);
            swirlPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
        }
        const swirlGeo = makeTaperedTube(swirlPts, [0.015 * S, 0.014 * S, 0.011 * S, 0.008 * S, 0.005 * S], 22, 8);
        animGroup.add(makeMesh('mocha_whipped_swirl_ridge', swirlGeo, matCream));
        swirlGeo.dispose();

        const peakPts = [
            [0, L.liquidY + L.creamH - 0.008 * S, 0],
            [0.008 * S, L.liquidY + L.creamH + 0.012 * S, 0.004 * S],
            [0.018 * S, L.liquidY + L.creamH + 0.022 * S, 0.010 * S]
        ];
        const peakGeo = makeTaperedTube(peakPts, [0.012 * S, 0.007 * S, 0.002 * S], 8, 7);
        animGroup.add(makeMesh('mocha_whipped_peak', peakGeo, matCream));
        peakGeo.dispose();

        const evalCreamR = (_y, t) => L.rCreamBase * (0.98 * (1 - t * 0.82));
        for (let d = 0; d < 2; d++) {
            const drizzleGeo = wrapRibbonOnSurface(evalCreamR, L.liquidY + 0.006 * S, L.liquidY + L.creamH * 0.86, {
                turns: 1.65, samples: 24, thickness: 0.0045 * S, width: 0.007 * S, embed: -0.002 * S,
                startDeg: d * 180 + 25, profile: 'round'
            });
            animGroup.add(makeMesh(`mocha_choco_drizzle_${d + 1}`, drizzleGeo, matChoco));
            drizzleGeo.dispose();
        }

        const cinGeo = makeTaperedTube([
            [-0.036 * S, L.liquidY + 0.004 * S, -0.020 * S],
            [-0.068 * S, L.liquidY + 0.056 * S, -0.042 * S],
            [-0.094 * S, L.liquidY + 0.098 * S, -0.058 * S]
        ], [0.010 * S, 0.0105 * S, 0.0095 * S], 10, 8);
        animGroup.add(markNamedPart(makeMesh('mocha_cinnamon_stick', cinGeo, matBiscuit)));
        cinGeo.dispose();

        const waferGeo = makeTaperedTube([
            [0.030 * S, L.liquidY + 0.008 * S, -0.024 * S],
            [0.058 * S, L.liquidY + 0.062 * S, -0.044 * S],
            [0.082 * S, L.liquidY + 0.112 * S, -0.060 * S]
        ], [0.0085 * S, 0.0085 * S, 0.0082 * S], 10, 8);
        animGroup.add(markNamedPart(makeMesh('mocha_choco_wafer_roll', waferGeo, matChoco)));
        waferGeo.dispose();

        const curlGeo = makeRoundedBox(0.016 * S, 0.005 * S, 0.011 * S, 0.002 * S, 1, 2.2);
        const curlPositions = [
            [0.028, 0.038, 0.042],
            [-0.034, 0.046, 0.032],
            [0.012, 0.058, -0.026]
        ];
        for (let i = 0; i < curlPositions.length; i++) {
            const [cx, cy, cz] = curlPositions[i];
            const curl = makeMesh(`mocha_choco_shaving_${i + 1}`, curlGeo, matChoco);
            curl.position.set(cx * S, L.liquidY + cy * S, cz * S);
            curl.rotation.set(0.35 + (rand() - 0.5) * 0.4, rand() * Math.PI, (rand() - 0.5) * 0.5);
            animGroup.add(curl);
        }
        curlGeo.dispose();
    }

    const colliderMeshes = [cupBodyMesh, handleMesh];
    let saucerMesh = null;

    if (L.hasSaucerAndSpoon) {
        const saucerGeo = makeLatheProfile([
            [0, 0.006 * S],
            [L.rSaucer * 0.58, 0.006 * S],
            [L.rSaucer * 0.72, 0.014 * S],
            [L.rSaucer * 0.96, 0.032 * S],
            [L.rSaucer, L.saucerH],
            [L.rSaucer - 0.008 * S, L.saucerH],
            [L.rSaucer * 0.62, 0.024 * S],
            [L.rCupBot * 1.08, 0.024 * S],
            [L.rCupBot * 1.02, L.cupBaseY],
            [0, L.cupBaseY]
        ], 26);
        saucerMesh = markNamedPart(makeMesh('saucer_plate', saucerGeo, matCeramic));
        animGroup.add(saucerMesh);
        saucerGeo.dispose();

        const saucerFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rSaucer * 0.54, 0],
            [L.rSaucer * 0.56, 0.009 * S],
            [0, 0.009 * S]
        ], 22));
        animGroup.add(makeMesh('saucer_foot_base', saucerFootGeo, matStoneware));
        saucerFootGeo.dispose();

        const saucerRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rSaucer - 0.010 * S, L.saucerH - 0.005 * S],
            [L.rSaucer + 0.003 * S, L.saucerH - 0.004 * S],
            [L.rSaucer + 0.003 * S, L.saucerH + 0.002 * S],
            [L.rSaucer - 0.010 * S, L.saucerH + 0.002 * S]
        ], 24));
        animGroup.add(makeMesh('saucer_gold_rim', saucerRimGeo, matBrass));
        saucerRimGeo.dispose();

        const warmerRingGeo = makeLatheProfile([
            [L.rSaucer * 0.555, 0.002 * S],
            [L.rSaucer * 0.595, 0.002 * S],
            [L.rSaucer * 0.595, 0.007 * S],
            [L.rSaucer * 0.555, 0.007 * S]
        ], 22);
        animGroup.add(markNamedPart(makeMesh('saucer_warmer_glow_ring', warmerRingGeo, matGlow, false)));
        warmerRingGeo.dispose();

        const spoonHandleGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [-0.125 * S, 0.032 * S, 0.072 * S],
            [-0.088 * S, 0.029 * S, 0.118 * S],
            [-0.038 * S, 0.033 * S, 0.146 * S],
            [0.016 * S, 0.041 * S, 0.154 * S]
        ], [0.0045 * S, 0.0042 * S, 0.0050 * S, 0.0065 * S], 12, 7, { profile: 'strap', aspect: 0.45 }));
        animGroup.add(markNamedPart(makeMesh('saucer_brass_spoon_handle', spoonHandleGeo, matBrass)));
        spoonHandleGeo.dispose();

        const spoonBowlGeo = makeSmoothBlob(0.022 * S, { wSeg: 12, hSeg: 8, amp: 0.04, scaleX: 1.25, scaleY: 0.28, scaleZ: 0.85, seed: 9 });
        const spoonBowl = makeMesh('saucer_brass_spoon_bowl', spoonBowlGeo, matBrass);
        spoonBowl.position.set(-0.138 * S, 0.034 * S, 0.056 * S);
        spoonBowl.rotation.set(0.08, -0.78, -0.14);
        animGroup.add(spoonBowl);
        spoonBowlGeo.dispose();

        const spoonFinialGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.3));
        const spoonFinial = makeMesh('saucer_brass_spoon_finial', spoonFinialGeo, matBrass);
        spoonFinial.position.set(0.024 * S, 0.042 * S, 0.155 * S);
        spoonFinial.rotation.set(0, -0.12, 0.16);
        animGroup.add(spoonFinial);
        spoonFinialGeo.dispose();

        const biscottiGeo = makeRoundedBox(0.082 * S, 0.018 * S, 0.034 * S, 0.007 * S, 2, 2.35);
        const biscotti = markNamedPart(makeMesh('saucer_almond_biscotti', biscottiGeo, matBiscuit));
        biscotti.position.set(-0.118 * S, 0.037 * S, -0.082 * S);
        biscotti.rotation.set(-0.12, 0.68, -0.18);
        animGroup.add(biscotti);
        biscottiGeo.dispose();

        const chipGeo = makeSmoothBlob(0.006 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.55, scaleZ: 0.9, seed: 31 });
        const chipOffsets = [
            [-0.104, 0.045, -0.072],
            [-0.132, 0.047, -0.092]
        ];
        for (let i = 0; i < chipOffsets.length; i++) {
            const [cx, cy, cz] = chipOffsets[i];
            const chip = makeMesh(`biscotti_choco_chip_${i + 1}`, chipGeo, matChoco);
            chip.position.set(cx * S, cy * S, cz * S);
            animGroup.add(chip);
        }
        chipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cupBaseY + L.cupH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(colliderMeshes, { name: 'col_mocha_cup', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    if (saucerMesh) {
        addAutoCollider(saucerMesh, { name: 'col_mocha_saucer', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}