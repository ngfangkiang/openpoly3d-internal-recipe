// Asset: celebration_layer_cake | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'celebration_layer_cake',
    name: 'Celebration Layer Cake',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['cake', 'dessert', 'bakery', 'food', 'celebration', 'birthday', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'strawberry', options: ['strawberry', 'chocolate', 'matcha'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasCandles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Celebration', values: { flavor: 'strawberry', accentColor: '', tierCount: 2, hasCandles: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Matcha Bistro Cake', values: { flavor: 'matcha', accentColor: '', tierCount: 1, hasCandles: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Chocolate Tower', values: { flavor: 'chocolate', accentColor: '', tierCount: 3, hasCandles: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Candlelight Birthday', values: { flavor: 'strawberry', accentColor: '#FF9E2C', tierCount: 2, hasCandles: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Berry Banquet Tier', values: { flavor: 'chocolate', accentColor: '#FF3B6B', tierCount: 3, hasCandles: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['glazed_berry_cupcake', 'artisan_tea_pot', 'ceramic_dessert_plate', 'ribbon_gift_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeBeveledExtrude,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['strawberry', 'chocolate', 'matcha'], 'strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 1, 3, 2);
    const hasCandles = options.hasCandles !== undefined ? Boolean(options.hasCandles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, tierCount, hasCandles, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        strawberry: {
            sponge: '#F2CFA0', glaze: '#F48FB1', cream: '#FFF7EA', berry: '#D62839',
            leaf: '#3B8C5A', stand: '#F7F3EC', plaque: '#5A3222', candle: '#64B5F6', flame: '#FF9E2C'
        },
        chocolate: {
            sponge: '#6E4229', glaze: '#3B2218', cream: '#F5E6D3', berry: '#C93B4B',
            leaf: '#2E6F40', stand: '#EFE8DC', plaque: '#D4A24C', candle: '#FF8A80', flame: '#FF9E2C'
        },
        matcha: {
            sponge: '#8EB368', glaze: '#558B47', cream: '#FFF8EB', berry: '#E53935',
            leaf: '#2E6F40', stand: '#F4EFE6', plaque: '#4A3123', candle: '#FFD54F', flame: '#FF9E2C'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.strawberry;
    const flameHex = resolveHex(accentColor, pal.flame);
    const glazeHex = resolveHex(accentColor && !nightMode ? accentColor : '', pal.glaze);

    const L = strictLayout({
        S,
        tierCount,
        rPlate: 0.205 * S,
        rFoot: 0.118 * S,
        plateTopY: 0.068 * S,
        rTier1: 0.145 * S,
        hTier1: 0.094 * S,
        rTier2: 0.105 * S,
        hTier2: 0.080 * S,
        rTier3: 0.070 * S,
        hTier3: 0.066 * S,
        rBerry: 0.019 * S,
        rCandle: 0.0085 * S,
        candleH: 0.078 * S,
        rMacaron: 0.020 * S
    });

    const matSponge = makeMat('mat_cake_sponge', 'organic_skin', {
        color: pal.sponge, roughness: 0.84, metalness: 0.0, aoMode: 'warm', microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matGlaze = makeMat('mat_cake_glaze', 'primary_surface', {
        color: glazeHex, roughness: 0.16, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14, hdrClearcoat: 0.88, aoMode: 'warm'
    });
    const matCream = makeMat('mat_cake_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_cake_berry', 'cloth_accent', {
        color: pal.berry, roughness: 0.14, metalness: 0.04, clearcoat: 0.70, clearcoatRoughness: 0.12
    });
    const matLeaf = makeMat('mat_cake_leaf', 'organic_skin', {
        color: pal.leaf, roughness: 0.56, metalness: 0.02
    });
    const matStand = makeMat('mat_cake_stand', 'stone_mineral', {
        color: pal.stand, roughness: 0.34, metalness: 0.04
    });
    const matBrass = makeMat('mat_cake_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlaque = makeMat('mat_cake_plaque', 'wood_natural', {
        color: pal.plaque, roughness: 0.42, metalness: 0.06
    });
    const matWafer = makeMat('mat_cake_wafer', 'wood_natural', {
        color: '#C68B59', roughness: 0.76, metalness: 0.0, microKind: 'woven_basket'
    });
    const matCandle = makeMat('mat_cake_candle', 'secondary_trim', {
        color: pal.candle, roughness: 0.42, metalness: 0.02
    });
    const matWick = makeMat('mat_cake_wick', 'metal_hardware', {
        color: '#2B2624', roughness: 0.88, metalness: 0.0
    });
    const matFlame = makeMat('mat_cake_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.0,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cake_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F5D07A';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWEET DAY', w * 0.5, h * 0.52, w - 44);
        ctx.fillStyle = '#F5D07A';
        ctx.beginPath();
        ctx.arc(34, h * 0.5, 6, 0, Math.PI * 2);
        ctx.arc(w - 34, h * 0.5, 6, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 128, roughness: 0.30, metalness: 0.18, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.strawberry;
        const fHex = rHex(applied.accentColor, p.flame);
        const gHex = rHex(applied.accentColor && !applied.nightMode ? applied.accentColor : '', p.glaze);
        if (matByName.mat_cake_sponge) matByName.mat_cake_sponge.color.set(p.sponge);
        if (matByName.mat_cake_glaze) matByName.mat_cake_glaze.color.set(gHex);
        if (matByName.mat_cake_cream) matByName.mat_cake_cream.color.set(p.cream);
        if (matByName.mat_cake_berry) matByName.mat_cake_berry.color.set(p.berry);
        if (matByName.mat_cake_stand) matByName.mat_cake_stand.color.set(p.stand);
        if (matByName.mat_cake_plaque) matByName.mat_cake_plaque.color.set(p.plaque);
        if (matByName.mat_cake_candle) matByName.mat_cake_candle.color.set(p.candle);
        if (matByName.mat_cake_flame) {
            matByName.mat_cake_flame.color.set(fHex);
            setDayEmissive(matByName.mat_cake_flame, fHex, 0.45);
            setNightEmissive(matByName.mat_cake_flame, fHex, 1.55);
        }
    });

    const segLathe = lodSeg(20, 12);
    const standGeo = makeLatheProfile([
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 1.03, 0.012 * S],
        [L.rFoot * 0.72, 0.022 * S],
        [L.rFoot * 0.44, 0.036 * S],
        [L.rFoot * 0.50, 0.048 * S],
        [L.rPlate * 0.94, 0.054 * S],
        [L.rPlate, 0.064 * S],
        [L.rPlate * 0.98, L.plateTopY + 0.008 * S],
        [L.rPlate * 0.91, L.plateTopY + 0.004 * S],
        [L.rPlate * 0.88, L.plateTopY],
        [0, L.plateTopY]
    ], segLathe);
    const standMesh = markNamedPart(makeMesh('cake_pedestal_stand', standGeo, matStand));
    animGroup.add(standMesh);
    standGeo.dispose();

    const standRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.058 * S],
        [L.rPlate * 0.97, 0.058 * S],
        [L.rPlate * 1.025, 0.064 * S],
        [L.rPlate * 1.025, L.plateTopY + 0.005 * S],
        [L.rPlate * 0.99, L.plateTopY + 0.008 * S],
        [L.rPlate * 0.96, 0.062 * S],
        [0, 0.062 * S]
    ], segLathe));
    animGroup.add(markNamedPart(makeMesh('cake_stand_brass_rim', standRimGeo, matBrass)));
    standRimGeo.dispose();

    const footBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.004 * S],
        [L.rFoot * 1.045, 0.004 * S],
        [L.rFoot * 1.045, 0.013 * S],
        [L.rFoot * 0.98, 0.015 * S],
        [0, 0.015 * S]
    ], segLathe));
    animGroup.add(makeMesh('cake_stand_foot_band', footBandGeo, matBrass));
    footBandGeo.dispose();

    const tiersSpec = [
        { r: L.rTier1, h: L.hTier1, drips: 8, puffs: 10 },
        { r: L.rTier2, h: L.hTier2, drips: 7, puffs: 8 },
        { r: L.rTier3, h: L.hTier3, drips: 6, puffs: 6 }
    ].slice(0, L.tierCount);

    const puffGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.2, scaleX: 1.05, scaleY: 0.85, scaleZ: 1.05, seed: 11 });
    const dripGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: 0.82, scaleY: 1.95, scaleZ: 0.72, seed: 23 });

    let curY = L.plateTopY - 0.004 * S;
    let tier1BaseY = curY;
    let topTierR = L.rTier1;

    for (let ti = 0; ti < tiersSpec.length; ti++) {
        const ts = tiersSpec[ti];
        const y0 = curY;
        const y1 = y0 + ts.h;
        if (ti === 0) tier1BaseY = y0;
        topTierR = ts.r;

        const spongeGeo = makeLatheProfile([
            [0, y0],
            [ts.r * 0.96, y0],
            [ts.r, y0 + 0.008 * S],
            [ts.r, y1 - 0.010 * S],
            [ts.r * 0.95, y1],
            [0, y1]
        ], lodSeg(18, 12));
        animGroup.add(markNamedPart(makeMesh(`cake_tier_${ti + 1}_sponge`, spongeGeo, matSponge)));
        spongeGeo.dispose();

        const fillY = y0 + ts.h * 0.48;
        const fillGeo = makeLatheProfile([
            [0, fillY - 0.008 * S],
            [ts.r + 0.006 * S, fillY - 0.006 * S],
            [ts.r + 0.007 * S, fillY + 0.006 * S],
            [0, fillY + 0.008 * S]
        ], lodSeg(18, 12));
        animGroup.add(makeMesh(`cake_tier_${ti + 1}_filling`, fillGeo, matCream));
        fillGeo.dispose();

        const icingBotY = y1 - ts.h * 0.28;
        const icingTopY = y1 + 0.009 * S;
        const rIcing = ts.r + 0.008 * S;
        const icingGeo = makeLatheProfile([
            [0, icingBotY],
            [rIcing * 0.96, icingBotY],
            [rIcing, icingBotY + 0.009 * S],
            [rIcing, y1],
            [rIcing * 0.92, icingTopY],
            [0, icingTopY]
        ], lodSeg(18, 12));
        animGroup.add(markNamedPart(makeMesh(`cake_tier_${ti + 1}_glaze`, icingGeo, matGlaze)));
        icingGeo.dispose();

        for (let di = 0; di < ts.drips; di++) {
            const ang = (di / ts.drips) * Math.PI * 2 + ti * 0.35;
            if (ti === 0 && Math.abs(Math.sin(ang)) < 0.36 && Math.cos(ang) > 0.7) continue;
            const dripLen = 0.78 + (di % 3) * 0.24;
            const dMesh = makeMesh(`cake_t${ti + 1}_drip_${di + 1}`, dripGeo, matGlaze);
            dMesh.position.set(
                Math.sin(ang) * (ts.r + 0.005 * S),
                icingBotY - 0.006 * S * dripLen,
                Math.cos(ang) * (ts.r + 0.005 * S)
            );
            dMesh.rotation.set((rand() - 0.5) * 0.06, ang, (rand() - 0.5) * 0.06);
            dMesh.scale.set(1.0, dripLen, 1.0);
            animGroup.add(dMesh);
        }

        const puffScale = 1.0 - ti * 0.14;
        for (let pi = 0; pi < ts.puffs; pi++) {
            const ang = (pi / ts.puffs) * Math.PI * 2 + 0.18;
            if (ti === 0 && Math.abs(Math.sin(ang)) < 0.32 && Math.cos(ang) > 0.75) continue;
            const pMesh = makeMesh(`cake_t${ti + 1}_puff_${pi + 1}`, puffGeo, matCream);
            const rPuff = ts.r + 0.006 * S * puffScale;
            pMesh.position.set(Math.sin(ang) * rPuff, y0 + 0.011 * S * puffScale, Math.cos(ang) * rPuff);
            pMesh.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
            pMesh.scale.setScalar(puffScale);
            animGroup.add(pMesh);
        }

        curY = icingTopY - 0.007 * S;
    }
    puffGeo.dispose();
    dripGeo.dispose();

    const plaqueGeo = makeRoundedBox(0.084 * S, 0.042 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const plaqueMesh = markNamedPart(makeMesh('cake_front_plaque', plaqueGeo, matPlaque));
    plaqueMesh.position.set(0, tier1BaseY + L.hTier1 * 0.44, L.rTier1 + 0.007 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('cake_plaque_decal', plaqueMesh, matPlaqueDecal, [0.072 * S, 0.032 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const topSurfaceY = curY + 0.007 * S;
    const berryGeo = makeLatheProfile([
        [0, 0],
        [L.rBerry * 0.78, 0.005 * S],
        [L.rBerry, 0.015 * S],
        [L.rBerry * 0.80, 0.028 * S],
        [L.rBerry * 0.36, 0.038 * S],
        [0, 0.041 * S]
    ], 10);

    const starPts = [];
    for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        const rad = (k % 2 === 0 ? 1.05 : 0.45) * L.rBerry;
        starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const calyxGeo = makeBeveledExtrude(starPts, 0.004 * S, 0.001 * S, { axis: 'y' });

    const crownBerryCount = L.tierCount === 3 ? 4 : 5;
    const rCrown = Math.max(topTierR * 0.64, 0.040 * S);
    for (let bi = 0; bi < crownBerryCount; bi++) {
        const ang = (bi / crownBerryCount) * Math.PI * 2 + 0.28;
        const bx = Math.sin(ang) * rCrown;
        const bz = Math.cos(ang) * rCrown;

        const bMesh = makeMesh(`cake_crown_berry_${bi + 1}`, berryGeo, matBerry);
        bMesh.position.set(bx, topSurfaceY - 0.005 * S, bz);
        bMesh.rotation.set(Math.cos(ang) * 0.16 + (rand() - 0.5) * 0.08, ang, -Math.sin(ang) * 0.16 + (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);

        const cMesh = makeMesh(`cake_crown_calyx_${bi + 1}`, calyxGeo, matLeaf);
        cMesh.position.set(bx, topSurfaceY - 0.002 * S, bz);
        cMesh.rotation.set(bMesh.rotation.x, ang + 0.3, bMesh.rotation.z);
        animGroup.add(cMesh);
    }

    let highestY = topSurfaceY + 0.042 * S;

    if (hasCandles) {
        const candleGeo = makeLatheProfile([
            [0, 0],
            [L.rCandle, 0],
            [L.rCandle * 0.96, L.candleH * 0.92],
            [L.rCandle * 1.12, L.candleH * 0.96],
            [L.rCandle * 0.78, L.candleH],
            [0, L.candleH]
        ], 10);
        const holderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCandle * 1.48, 0], [L.rCandle * 1.38, 0.010 * S], [L.rCandle * 0.92, 0.014 * S], [0, 0.014 * S]
        ], 10));
        const wickGeo = makeLatheProfile([
            [0, 0], [0.0018 * S, 0], [0.0014 * S, 0.010 * S], [0, 0.011 * S]
        ], 6);
        const flameGeo = makeLatheProfile([
            [0, 0],
            [0.0075 * S, 0.007 * S],
            [0.0068 * S, 0.016 * S],
            [0.0028 * S, 0.026 * S],
            [0, 0.031 * S]
        ], 10);

        const candlePositions = [[0, 0, 1.18]];
        const ringCandles = L.tierCount === 3 ? 3 : 4;
        const rCandleRing = topTierR * 0.34;
        for (let ci = 0; ci < ringCandles; ci++) {
            const ang = (ci / ringCandles) * Math.PI * 2 + 0.65;
            candlePositions.push([Math.sin(ang) * rCandleRing, Math.cos(ang) * rCandleRing, 0.94]);
        }

        for (let ci = 0; ci < candlePositions.length; ci++) {
            const [cx, cz, hScale] = candlePositions[ci];
            const baseY = topSurfaceY - 0.004 * S;

            const hMesh = makeMesh(`cake_candle_holder_${ci + 1}`, holderGeo, matBrass);
            hMesh.position.set(cx, baseY, cz);
            animGroup.add(hMesh);

            const cdMesh = markNamedPart(makeMesh(`cake_candle_${ci + 1}`, candleGeo, matCandle));
            cdMesh.position.set(cx, baseY + 0.006 * S, cz);
            cdMesh.scale.set(1, hScale, 1);
            animGroup.add(cdMesh);

            const tipY = baseY + 0.006 * S + L.candleH * hScale;
            const wMesh = makeMesh(`cake_candle_wick_${ci + 1}`, wickGeo, matWick);
            wMesh.position.set(cx, tipY - 0.002 * S, cz);
            animGroup.add(wMesh);

            const flMesh = markNamedPart(makeMesh(`cake_candle_flame_${ci + 1}`, flameGeo, matFlame, false));
            flMesh.position.set(cx, tipY + 0.006 * S, cz);
            animGroup.add(flMesh);

            highestY = Math.max(highestY, tipY + 0.038 * S);
        }

        candleGeo.dispose();
        holderGeo.dispose();
        wickGeo.dispose();
        flameGeo.dispose();
    } else {
        const heroBerry = markNamedPart(makeMesh('cake_hero_center_berry', berryGeo, matBerry));
        heroBerry.position.set(0, topSurfaceY - 0.005 * S, 0);
        heroBerry.scale.setScalar(1.32);
        animGroup.add(heroBerry);

        const heroCalyx = makeMesh('cake_hero_center_calyx', calyxGeo, matLeaf);
        heroCalyx.position.set(0, topSurfaceY - 0.001 * S, 0);
        heroCalyx.scale.setScalar(1.32);
        animGroup.add(heroCalyx);

        highestY = topSurfaceY + 0.056 * S;
    }

    berryGeo.dispose();
    calyxGeo.dispose();

    const macAng = -0.68;
    const rMacPos = L.rTier1 + 0.033 * S;
    const macX = Math.sin(macAng) * rMacPos;
    const macZ = Math.cos(macAng) * rMacPos;
    const macShellGeo = makeLatheProfile([
        [0, 0], [L.rMacaron * 0.92, 0], [L.rMacaron, 0.005 * S], [L.rMacaron * 0.85, 0.009 * S], [0, 0.010 * S]
    ], 12);
    const macBot = makeMesh('cake_side_macaron_bot', macShellGeo, matGlaze);
    macBot.position.set(macX, L.plateTopY - 0.002 * S, macZ);
    animGroup.add(macBot);

    const macFillGeo = makeLatheProfile([
        [0, 0], [L.rMacaron * 0.95, 0], [L.rMacaron * 0.95, 0.007 * S], [0, 0.007 * S]
    ], 12);
    const macFill = makeMesh('cake_side_macaron_fill', macFillGeo, matCream);
    macFill.position.set(macX, L.plateTopY + 0.006 * S, macZ);
    animGroup.add(macFill);

    const macTop = makeMesh('cake_side_macaron_top', macShellGeo, matGlaze);
    macTop.position.set(macX, L.plateTopY + 0.012 * S, macZ);
    animGroup.add(macTop);
    macShellGeo.dispose();
    macFillGeo.dispose();

    const waferGeo = makeLatheProfile([
        [0, 0], [0.0065 * S, 0], [0.0065 * S, 0.058 * S], [0, 0.058 * S]
    ], 8);
    for (let wi = 0; wi < 2; wi++) {
        const wAng = 0.62 + wi * 0.16;
        const wMesh = makeMesh(`cake_side_wafer_${wi + 1}`, waferGeo, matWafer);
        wMesh.position.set(
            Math.sin(wAng) * (L.rTier1 + 0.028 * S),
            L.plateTopY + 0.003 * S,
            Math.cos(wAng) * (L.rTier1 + 0.028 * S)
        );
        wMesh.rotation.set(Math.PI * 0.48, wAng + 0.45, 0.12 * wi);
        animGroup.add(wMesh);
    }
    waferGeo.dispose();

    addSocket('pickup_center', animGroup, [0, highestY * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cake_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}