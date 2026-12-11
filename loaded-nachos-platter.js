// Asset: loaded_nachos_platter | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'loaded_nachos_platter',
    name: 'Loaded Nachos Platter',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['nachos', 'food', 'snack', 'mexican', 'cheese', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        styleFlavor: { type: 'select', group: 'style', default: 'classic_cheddar', options: ['classic_cheddar', 'blue_corn_fiesta', 'spicy_diablo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chipTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasDipAndGarnish: { type: 'boolean', group: 'structure', default: true },
        platterWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Cantina Nachos', values: { styleFlavor: 'classic_cheddar', accentColor: '', chipTiers: 3, hasDipAndGarnish: true, platterWidth: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snack Tray Nachos', values: { styleFlavor: 'classic_cheddar', accentColor: '', chipTiers: 2, hasDipAndGarnish: false, platterWidth: 0.85, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Fiesta Grande Mountain', values: { styleFlavor: 'spicy_diablo', accentColor: '', chipTiers: 4, hasDipAndGarnish: true, platterWidth: 1.20, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Sizzling Night Platter', values: { styleFlavor: 'spicy_diablo', accentColor: '#FF9E2C', chipTiers: 3, hasDipAndGarnish: true, platterWidth: 1.05, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blue Corn Bare Stack', values: { styleFlavor: 'blue_corn_fiesta', accentColor: '#00E5FF', chipTiers: 3, hasDipAndGarnish: false, platterWidth: 1.10, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['taco_street_plate', 'guacamole_molcajete', 'churro_cocoa_cup', 'cantina_chili_skillet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeSmoothBlob, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const styleFlavor = pick(options.styleFlavor, ['classic_cheddar', 'blue_corn_fiesta', 'spicy_diablo'], 'classic_cheddar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chipTiers = clampInt(options.chipTiers, 2, 4, 3);
    const hasDipAndGarnish = options.hasDipAndGarnish !== undefined ? Boolean(options.hasDipAndGarnish) : true;
    const platterWidth = clamp(options.platterWidth, 0.85, 1.20, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ styleFlavor, accentColor, chipTiers, hasDipAndGarnish, platterWidth, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_cheddar: {
            chip: '#E6AE4C', chipAlt: '#D8963A', cheese: '#FFB61E', platter: '#C45A3B',
            platterRim: '#EED9B7', salsa: '#C92A2A', guac: '#6CA644', ember: '#FF9E2C'
        },
        blue_corn_fiesta: {
            chip: '#4C567A', chipAlt: '#3E4666', cheese: '#FFD147', platter: '#2E6B8A',
            platterRim: '#F2E5C6', salsa: '#D9383A', guac: '#72B34B', ember: '#00E5FF'
        },
        spicy_diablo: {
            chip: '#D9643A', chipAlt: '#C24D2C', cheese: '#FF8C1A', platter: '#3A3E47',
            platterRim: '#D4A24C', salsa: '#B51D29', guac: '#5E993E', ember: '#FF4D2E'
        }
    };
    const pal = PALETTES[styleFlavor] || PALETTES.classic_cheddar;
    const emberHex = resolveHex(accentColor, pal.ember);

    const rPlatterBase = 0.215 * S * platterWidth;
    const dishHVal = 0.056 * S;
    const trivetHVal = 0.022 * S;
    const moundBaseYVal = trivetHVal + 0.020 * S;
    const moundHVal = (0.055 + chipTiers * 0.024) * S;

    const L = strictLayout({
        S,
        chipTiers,
        platterWidth,
        rPlatter: rPlatterBase,
        rDishInner: rPlatterBase * 0.78,
        ovalX: 1.08,
        ovalZ: 0.93,
        trivetH: trivetHVal,
        dishH: dishHVal,
        dishTopY: trivetHVal + dishHVal,
        moundBaseY: moundBaseYVal,
        moundH: moundHVal,
        moundTopY: moundBaseYVal + moundHVal,
        rMound: rPlatterBase * 0.62,
        rCup: 0.048 * S,
        cupH: 0.048 * S,
        rLime: 0.036 * S
    });

    const matPlatter = makeMat('mat_nacho_platter', 'stone_mineral', {
        color: pal.platter, roughness: 0.34, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.24
    });
    const matPlatterRim = makeMat('mat_nacho_platter_rim', 'secondary_trim', {
        color: pal.platterRim, roughness: 0.42, metalness: 0.04
    });
    const matBrass = makeMat('mat_warmer_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEmber = makeMat('mat_warmer_ember', 'emissive_core', {
        color: emberHex, roughness: 0.20, metalness: 0.05,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.40 : 0.08,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.08,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matChipA = makeMat('mat_tortilla_chip_a', 'organic_skin', {
        color: pal.chip, roughness: 0.78, metalness: 0.0, aoMode: 'warm', microKind: 'cork'
    });
    const matChipB = makeMat('mat_tortilla_chip_b', 'organic_skin', {
        color: pal.chipAlt, roughness: 0.80, metalness: 0.0, aoMode: 'warm', microKind: 'cork'
    });
    const matCheese = makeMat('mat_melted_cheese', 'secondary_trim', {
        color: pal.cheese, roughness: 0.14, metalness: 0.02, clearcoat: 0.45, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matBeans = makeMat('mat_seasoned_beans', 'wood_natural', {
        color: '#5B3924', roughness: 0.84, metalness: 0.0, aoMode: 'warm'
    });
    const matGuac = makeMat('mat_guacamole', 'organic_skin', {
        color: pal.guac, roughness: 0.56, metalness: 0.0, aoMode: 'warm'
    });
    const matCream = makeMat('mat_sour_cream', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.22, metalness: 0.0, clearcoat: 0.25, clearcoatRoughness: 0.20
    });
    const matSalsa = makeMat('mat_salsa_tomato', 'cloth_accent', {
        color: pal.salsa, roughness: 0.15, metalness: 0.02, clearcoat: 0.40, clearcoatRoughness: 0.15
    });
    const matJalapeno = makeMat('mat_jalapeno_green', 'organic_skin', {
        color: '#348C48', roughness: 0.28, metalness: 0.0, aoMode: 'warm'
    });
    const matOlive = makeMat('mat_black_olive', 'secondary_trim', {
        color: '#2A2730', roughness: 0.30, metalness: 0.04
    });
    const matWoodPick = makeMat('mat_wood_pick', 'wood_natural', {
        color: '#B88450', roughness: 0.74, metalness: 0.0, microKind: 'wood'
    });

    const matFlagDecal = makeCanvasDecal('mat_cantina_flag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(0, 0, w, h * 0.22);
        ctx.fillStyle = '#3B8C5A';
        ctx.fillRect(0, h * 0.78, w, h * 0.22);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, h * 0.22, w, h * 0.06);
        ctx.fillRect(0, h * 0.72, w, h * 0.06);
        ctx.fillStyle = '#3A2318';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NACHOS', w * 0.5, h * 0.51, w * 0.84);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.styleFlavor] || PALETTES.classic_cheddar;
        const g = rHex(applied.accentColor, p.ember);
        if (matByName.mat_tortilla_chip_a) matByName.mat_tortilla_chip_a.color.set(p.chip);
        if (matByName.mat_tortilla_chip_b) matByName.mat_tortilla_chip_b.color.set(p.chipAlt);
        if (matByName.mat_melted_cheese) matByName.mat_melted_cheese.color.set(p.cheese);
        if (matByName.mat_nacho_platter) matByName.mat_nacho_platter.color.set(p.platter);
        if (matByName.mat_nacho_platter_rim) matByName.mat_nacho_platter_rim.color.set(p.platterRim);
        if (matByName.mat_salsa_tomato) matByName.mat_salsa_tomato.color.set(p.salsa);
        if (matByName.mat_guacamole) matByName.mat_guacamole.color.set(p.guac);
        if (matByName.mat_warmer_ember) {
            matByName.mat_warmer_ember.color.set(g);
            setDayEmissive(matByName.mat_warmer_ember, g, 0.08);
            setNightEmissive(matByName.mat_warmer_ember, g, 1.40);
        }
    });

    // 1. Brass Hot-Plate Warmer Base & Localized Ember Vents
    const trivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlatter * 0.72, 0],
        [L.rPlatter * 0.76, L.trivetH * 0.45],
        [L.rPlatter * 0.73, L.trivetH + 0.008 * S],
        [0, L.trivetH + 0.008 * S]
    ], 18, [L.ovalX, 1.0, L.ovalZ]));
    animGroup.add(markNamedPart(makeMesh('nacho_warmer_base', trivetGeo, matBrass)));
    trivetGeo.dispose();

    const ventGeo = makeRoundedBox(0.036 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const vx = Math.cos(ang) * L.rPlatter * 0.74 * L.ovalX;
        const vz = Math.sin(ang) * L.rPlatter * 0.74 * L.ovalZ;
        const vent = makeMesh(`warmer_ember_vent_${i + 1}`, ventGeo, matEmber, false);
        vent.position.set(vx, L.trivetH * 0.52, vz);
        vent.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // 2. Glazed Stoneware Oval Platter + Contrasting Rim Trim + Ear Handles
    const platterGeo = makeLatheProfile([
        [0, L.trivetH - 0.004 * S],
        [L.rPlatter * 0.68, L.trivetH - 0.004 * S],
        [L.rPlatter * 0.90, L.trivetH + L.dishH * 0.42],
        [L.rPlatter * 1.02, L.dishTopY],
        [L.rPlatter * 0.94, L.dishTopY + 0.004 * S],
        [L.rDishInner, L.trivetH + 0.020 * S],
        [0, L.trivetH + 0.016 * S]
    ], 22, [L.ovalX, 1.0, L.ovalZ]);
    animGroup.add(markNamedPart(makeMesh('nacho_ceramic_platter', platterGeo, matPlatter)));
    platterGeo.dispose();

    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlatter * 0.93, L.dishTopY - 0.005 * S],
        [L.rPlatter * 1.035, L.dishTopY - 0.002 * S],
        [L.rPlatter * 1.035, L.dishTopY + 0.007 * S],
        [L.rPlatter * 0.93, L.dishTopY + 0.007 * S]
    ], 22, [L.ovalX, 1.0, L.ovalZ]));
    animGroup.add(makeMesh('nacho_platter_rim_band', rimBandGeo, matPlatterRim));
    rimBandGeo.dispose();

    for (const side of [-1, 1]) {
        const tag = side > 0 ? 'l' : 'r';
        const hx = side * L.rPlatter * 0.96 * L.ovalX;
        const hPts = [
            [hx - side * 0.015 * S, L.dishTopY - 0.004 * S, -0.048 * S],
            [hx + side * 0.026 * S, L.dishTopY + 0.006 * S, -0.032 * S],
            [hx + side * 0.032 * S, L.dishTopY + 0.010 * S, 0],
            [hx + side * 0.026 * S, L.dishTopY + 0.006 * S, 0.032 * S],
            [hx - side * 0.015 * S, L.dishTopY - 0.004 * S, 0.048 * S]
        ];
        const handleGeo = makeTaperedTube(hPts, 0.010 * S, 10, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh(`platter_handle_${tag}`, handleGeo, matPlatterRim)));
        handleGeo.dispose();
    }

    // 3. Warm Seasoned Bean & Melted Cheese Core Bed (Anchors All Chips Zero-Float)
    const coreMoundGeo = makeSmoothBlob(L.rMound, {
        wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.6,
        scaleX: 1.04, scaleY: (L.moundH / L.rMound) * 0.72, scaleZ: 0.90, seed: 11
    });
    const coreMound = markNamedPart(makeMesh('nacho_bean_core_bed', coreMoundGeo, matBeans));
    coreMound.position.set(hasDipAndGarnish ? -0.028 * S : 0, L.moundBaseY + L.moundH * 0.24, 0);
    animGroup.add(coreMound);
    coreMoundGeo.dispose();

    const cheesePoolGeo = makeSmoothBlob(L.rMound * 0.88, {
        wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.1,
        scaleX: 1.02, scaleY: (L.moundH / L.rMound) * 0.62, scaleZ: 0.88, seed: 23
    });
    const cheesePool = markNamedPart(makeMesh('nacho_melted_cheese_pool', cheesePoolGeo, matCheese));
    cheesePool.position.set(hasDipAndGarnish ? -0.028 * S : 0, L.moundBaseY + L.moundH * 0.42, 0.004 * S);
    animGroup.add(cheesePool);
    cheesePoolGeo.dispose();

    // 4. Layered Crisp Triangular Tortilla Chips (Tiered Radial Architecture)
    const moundCx = hasDipAndGarnish ? -0.028 * S : 0;
    const makeChipGeo = (size) => makeBeveledExtrude([
        [-size * 0.56, -size * 0.36],
        [size * 0.56, -size * 0.36],
        [0, size * 0.60]
    ], 0.0065 * S, 0.0022 * S, { cornerRadius: size * 0.14, cornerSegments: 2, bevelSegments: 1 });

    const chipGeoLg = makeChipGeo(0.088 * S);
    const chipGeoMd = makeChipGeo(0.078 * S);
    const chipGeoSm = makeChipGeo(0.068 * S);

    let chipIdx = 0;
    for (let t = 0; t < L.chipTiers; t++) {
        const u = t / Math.max(1, L.chipTiers - 1);
        const count = t === 0 ? 8 : (t === 1 ? 6 : (t === 2 ? 5 : 4));
        const ringR = L.rMound * (0.86 - u * 0.54);
        const tierY = L.moundBaseY + 0.018 * S + u * (L.moundH * 0.66);
        const geo = t === 0 ? chipGeoLg : (t < L.chipTiers - 1 ? chipGeoMd : chipGeoSm);

        for (let i = 0; i < count; i++) {
            chipIdx++;
            const ang = (i / count) * Math.PI * 2 + t * 0.52 + (rand() - 0.5) * 0.24;
            const cx = moundCx + Math.cos(ang) * ringR * 1.04;
            const cz = Math.sin(ang) * ringR * 0.90;
            const chip = makeMesh(`tortilla_chip_${chipIdx}`, geo, (chipIdx % 3 === 0) ? matChipB : matChipA);
            chip.position.set(cx, tierY + (rand() - 0.5) * 0.008 * S, cz);
            chip.rotation.set(
                0.42 + u * 0.36 + (rand() - 0.5) * 0.24,
                -ang + Math.PI * 0.5 + (rand() - 0.5) * 0.30,
                (rand() - 0.5) * 0.28
            );
            animGroup.add(chip);
        }
    }
    chipGeoLg.dispose();
    chipGeoMd.dispose();
    chipGeoSm.dispose();

    // 5. Glossy Nacho Cheese Drizzle Ribbons Draping Over the Chips
    for (let d = 0; d < 4; d++) {
        const a0 = d * (Math.PI * 0.5) + 0.35;
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const f = k / 5;
            const rr = L.rMound * (0.14 + f * 0.72);
            const ang = a0 + Math.sin(f * Math.PI * 1.6) * 0.42;
            const yy = L.moundBaseY + L.moundH * (0.82 - f * 0.58) + Math.sin(f * Math.PI) * 0.012 * S;
            pts.push([moundCx + Math.cos(ang) * rr, yy, Math.sin(ang) * rr * 0.88]);
        }
        const drizzleGeo = makeTaperedTube(pts, [0.009 * S, 0.012 * S, 0.010 * S, 0.007 * S], 10, 6, { profile: 'ribbon', aspect: 0.48 });
        animGroup.add(makeMesh(`cheese_drizzle_${d + 1}`, drizzleGeo, matCheese));
        drizzleGeo.dispose();
    }

    // 6. Crown Toppings: Guacamole Scoop, Jalapeno Slices, Diced Tomatoes & Olives
    const guacGeo = makeSmoothBlob(0.044 * S, { wSeg: 12, hSeg: 9, amp: 0.12, freq: 3.4, scaleX: 1.15, scaleY: 0.74, scaleZ: 1.05, seed: 47 });
    const guac = markNamedPart(makeMesh('topping_guacamole_scoop', guacGeo, matGuac));
    guac.position.set(moundCx - 0.012 * S, L.moundTopY - 0.008 * S, 0.010 * S);
    animGroup.add(guac);
    guacGeo.dispose();

    const jalGeo = makeLatheProfile([
        [0.007 * S, 0], [0.017 * S, 0], [0.018 * S, 0.0055 * S], [0.007 * S, 0.0055 * S], [0.007 * S, 0]
    ], 10);
    const jalSpots = [
        [0.055, 0.62, 0.045, 0.25, 0.15],
        [-0.068, 0.55, 0.032, -0.32, 0.20],
        [0.018, 0.72, -0.054, 0.18, -0.28],
        [-0.046, 0.68, -0.048, -0.22, -0.18],
        [0.072, 0.46, -0.022, 0.35, -0.14]
    ];
    for (let j = 0; j < jalSpots.length; j++) {
        const [jx, jyFrac, jz, rx, rz] = jalSpots[j];
        const jal = makeMesh(`topping_jalapeno_${j + 1}`, jalGeo, matJalapeno);
        jal.position.set(moundCx + jx * S, L.moundBaseY + L.moundH * jyFrac, jz * S);
        jal.rotation.set(rx, rand() * Math.PI, rz);
        animGroup.add(jal);
    }
    jalGeo.dispose();

    const tomGeo = makeRoundedBox(0.015 * S, 0.012 * S, 0.015 * S, 0.003 * S, 1, 2.2);
    const tomSpots = [
        [0.038, 0.76, 0.022], [-0.042, 0.70, 0.048], [0.064, 0.54, -0.034],
        [-0.014, 0.64, -0.066], [-0.074, 0.48, -0.012], [0.012, 0.58, 0.074]
    ];
    for (let k = 0; k < tomSpots.length; k++) {
        const [tx, tyFrac, tz] = tomSpots[k];
        const tom = makeMesh(`topping_tomato_cube_${k + 1}`, tomGeo, matSalsa);
        tom.position.set(moundCx + tx * S, L.moundBaseY + L.moundH * tyFrac, tz * S);
        tom.rotation.set(rand() * 0.8, rand() * 3.1, rand() * 0.8);
        animGroup.add(tom);
    }
    tomGeo.dispose();

    const oliveGeo = makeLatheProfile([
        [0.005 * S, 0], [0.012 * S, 0], [0.013 * S, 0.006 * S], [0.005 * S, 0.006 * S], [0.005 * S, 0]
    ], 10);
    for (const [oi, ox, oyFrac, oz] of [
        [1, -0.028, 0.78, -0.026],
        [2, 0.048, 0.64, 0.016],
        [3, -0.056, 0.52, 0.044],
        [4, 0.024, 0.50, -0.068]
    ]) {
        const ol = makeMesh(`topping_olive_ring_${oi}`, oliveGeo, matOlive);
        ol.position.set(moundCx + ox * S, L.moundBaseY + L.moundH * oyFrac, oz * S);
        ol.rotation.set((rand() - 0.5) * 0.6, rand() * 3.1, (rand() - 0.5) * 0.6);
        animGroup.add(ol);
    }
    oliveGeo.dispose();

    // 7. Optional Side Salsa Ramekin, Sour Cream Swirl, Lime Wedge & Cantina Flag
    if (hasDipAndGarnish) {
        const creamGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.026 * S, 0.014 * S], [0.016 * S, 0.028 * S],
            [0.007 * S, 0.040 * S], [0, 0.046 * S]
        ], 14);
        const cream = markNamedPart(makeMesh('topping_sour_cream_swirl', creamGeo, matCream));
        cream.position.set(moundCx + 0.016 * S, L.moundTopY + 0.004 * S, -0.006 * S);
        cream.rotation.set(0.08, 0, -0.10);
        animGroup.add(cream);
        creamGeo.dispose();

        const cupX = L.rPlatter * 0.50 * L.ovalX;
        const cupZ = L.rPlatter * 0.24 * L.ovalZ;
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCup * 0.76, 0], [L.rCup, L.cupH * 0.85], [L.rCup * 1.06, L.cupH],
            [L.rCup * 0.88, L.cupH], [L.rCup * 0.78, L.cupH * 0.24], [0, L.cupH * 0.22]
        ], 16));
        const cup = markNamedPart(makeMesh('side_salsa_ramekin', cupGeo, matPlatterRim));
        cup.position.set(cupX, L.moundBaseY - 0.004 * S, cupZ);
        animGroup.add(cup);
        cupGeo.dispose();

        const salsaGeo = makeLatheProfile([
            [0, L.cupH * 0.35], [L.rCup * 0.86, L.cupH * 0.35],
            [L.rCup * 0.88, L.cupH * 0.86], [L.rCup * 0.45, L.cupH * 0.92], [0, L.cupH * 0.90]
        ], 14);
        const salsa = markNamedPart(makeMesh('side_salsa_fill', salsaGeo, matSalsa));
        salsa.position.set(cupX, L.moundBaseY - 0.004 * S, cupZ);
        animGroup.add(salsa);
        salsaGeo.dispose();

        const limePts = [
            [-L.rLime, 0],
            [-L.rLime * 0.72, -L.rLime * 0.62],
            [0, -L.rLime * 0.84],
            [L.rLime * 0.72, -L.rLime * 0.62],
            [L.rLime, 0]
        ];
        const limeGeo = makeBeveledExtrude(limePts, 0.018 * S, 0.003 * S, { cornerRadius: 0.004 * S, cornerSegments: 2, bevelSegments: 1 });
        const lime = markNamedPart(makeMesh('garnish_lime_wedge', limeGeo, matJalapeno));
        lime.position.set(cupX - 0.030 * S, L.moundBaseY + 0.028 * S, -L.rPlatter * 0.42 * L.ovalZ);
        lime.rotation.set(0.32, -0.65, 0.18);
        animGroup.add(lime);
        limeGeo.dispose();

        const poleGeo = makeLatheProfile([
            [0, 0], [0.0038 * S, 0], [0.0034 * S, 0.115 * S], [0, 0.118 * S]
        ], 8);
        const pole = makeMesh('cantina_flag_pole', poleGeo, matWoodPick);
        pole.position.set(moundCx - 0.022 * S, L.moundTopY - 0.024 * S, -0.018 * S);
        pole.rotation.set(-0.08, 0.22, 0.14);
        animGroup.add(pole);
        poleGeo.dispose();

        const flagCardGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.004 * S, 0.0015 * S, 1, 2.2);
        const flagCard = markNamedPart(makeMesh('cantina_flag_card', flagCardGeo, matCream));
        flagCard.position.set(moundCx - 0.004 * S, L.moundTopY + 0.068 * S, -0.022 * S);
        flagCard.rotation.set(-0.08, 0.22, 0.14);
        animGroup.add(flagCard);
        flagCardGeo.dispose();

        mountSurfaceDecal('cantina_flag_graphic_f', flagCard, matFlagDecal, [0.062 * S, 0.030 * S], {
            face: '+z', surfaceOffset: 0.0025, conformToSurface: 'auto'
        });
        mountSurfaceDecal('cantina_flag_graphic_b', flagCard, matFlagDecal, [0.062 * S, 0.030 * S], {
            face: '-z', surfaceOffset: 0.0025, conformToSurface: 'auto'
        });
    }

    addSocket('pickup_center', animGroup, [0, L.moundTopY * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_nachos_platter', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}