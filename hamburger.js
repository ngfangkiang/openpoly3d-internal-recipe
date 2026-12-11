// Asset: hamburger | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'hamburger',
    name: 'Stylized Gourmet Hamburger',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['hamburger', 'burger', 'food', 'meal', 'fast_food', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        burgerStyle: { type: 'select', group: 'style', default: 'classic_cheeseburger', options: ['classic_cheeseburger', 'spicy_bbq', 'crispy_deluxe'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pattyCount: { type: 'number', group: 'proportion', default: 1, min: 1, max: 3, step: 1 },
        hasSkewerAndPlatter: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Cheeseburger', values: { burgerStyle: 'classic_cheeseburger', accentColor: '', pattyCount: 1, hasSkewerAndPlatter: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slider Single', values: { burgerStyle: 'classic_cheeseburger', accentColor: '', pattyCount: 1, hasSkewerAndPlatter: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Triple Deluxe Tower', values: { burgerStyle: 'crispy_deluxe', accentColor: '', pattyCount: 3, hasSkewerAndPlatter: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Late-Night Diner Double', values: { burgerStyle: 'spicy_bbq', accentColor: '#FF9E2C', pattyCount: 2, hasSkewerAndPlatter: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Smoky Double Handheld', values: { burgerStyle: 'spicy_bbq', accentColor: '#C93B4B', pattyCount: 2, hasSkewerAndPlatter: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['crispy_french_fries', 'strawberry_milkshake', 'gourmet_hotdog', 'pepperoni_pizza_slice'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        makeSmoothBlob, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const burgerStyle = pick(options.burgerStyle, ['classic_cheeseburger', 'spicy_bbq', 'crispy_deluxe'], 'classic_cheeseburger');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pattyCount = clampInt(options.pattyCount, 1, 3, 1);
    const hasSkewerAndPlatter = options.hasSkewerAndPlatter !== undefined ? Boolean(options.hasSkewerAndPlatter) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ burgerStyle, accentColor, pattyCount, hasSkewerAndPlatter, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_cheeseburger: {
            bun: '#D9944A',
            bunCrumb: '#F2C98A',
            patty: '#5C3320',
            cheese: '#FFB82E',
            sauce: '#D93B2B',
            lettuce: '#58B348',
            flag: '#C93B4B',
            platter: '#9C6B3F'
        },
        spicy_bbq: {
            bun: '#C47B3B',
            bunCrumb: '#E6B778',
            patty: '#472518',
            cheese: '#FF8C1A',
            sauce: '#7A1F18',
            lettuce: '#4E9E42',
            flag: '#FF6B2C',
            platter: '#6E4726'
        },
        crispy_deluxe: {
            bun: '#E5A85C',
            bunCrumb: '#F7DAA6',
            patty: '#6B3D24',
            cheese: '#FFD24C',
            sauce: '#E8A838',
            lettuce: '#67C44F',
            flag: '#2F6FD6',
            platter: '#A8794B'
        }
    };
    const pal = PALETTES[burgerStyle] || PALETTES.classic_cheeseburger;
    const accentHex = resolveHex(accentColor, pal.flag);

    const platterH = hasSkewerAndPlatter ? 0.026 * S : 0;
    const botBunH = 0.044 * S;
    const lettuceH = 0.020 * S;
    const pattyH = 0.036 * S;
    const cheeseH = 0.008 * S;
    const stackStepH = pattyH + 0.006 * S;
    const tomatoY = platterH + botBunH + lettuceH + pattyCount * stackStepH - 0.004 * S;
    const topBunBaseY = tomatoY + 0.022 * S;
    const topBunH = 0.078 * S;
    const totalBurgerH = topBunBaseY + topBunH;

    const L = strictLayout({
        S,
        pattyCount,
        hasSkewerAndPlatter,
        rPlatter: 0.225 * S,
        platterH,
        rBun: 0.148 * S,
        botBunH,
        rPatty: 0.142 * S,
        pattyH,
        cheeseW: 0.236 * S,
        cheeseH,
        lettuceH,
        stackStepH,
        tomatoY,
        topBunBaseY,
        topBunH,
        totalBurgerH,
        rTomato: 0.068 * S,
        rOnion: 0.056 * S,
        rPickle: 0.044 * S,
        rSeed: 0.0075 * S,
        rSkewer: 0.0045 * S,
        rOlive: 0.021 * S,
        centerY: (platterH + totalBurgerH) * 0.5
    });

    const matBun = makeMat('mat_burger_bun', 'organic_skin', {
        color: pal.bun, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matPatty = makeMat('mat_burger_patty', 'organic_skin', {
        color: pal.patty, roughness: 0.76, metalness: 0.02, aoMode: 'warm', microKind: 'cork'
    });
    const matCheese = makeMat('mat_burger_cheese', 'organic_skin', {
        color: pal.cheese, roughness: 0.20, metalness: 0.04, aoMode: 'warm'
    });
    const matLettuce = makeMat('mat_burger_lettuce', 'organic_skin', {
        color: pal.lettuce, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matTomato = makeMat('mat_burger_tomato', 'organic_skin', {
        color: '#D9342B', roughness: 0.14, metalness: 0.04, aoMode: 'warm'
    });
    const matOnion = makeMat('mat_burger_onion', 'organic_skin', {
        color: '#A84A8C', roughness: 0.24, metalness: 0.02, aoMode: 'warm'
    });
    const matPickle = makeMat('mat_burger_pickle', 'organic_skin', {
        color: '#4F8A3B', roughness: 0.26, metalness: 0.02, aoMode: 'warm'
    });
    const matSauce = makeMat('mat_burger_sauce', 'organic_skin', {
        color: pal.sauce, roughness: 0.12, metalness: 0.05, aoMode: 'warm'
    });
    const matSesame = makeMat('mat_burger_sesame', 'secondary_trim', {
        color: '#FFF3D6', roughness: 0.58, metalness: 0.0
    });
    const matPlatter = makeMat('mat_platter_wood', 'wood_natural', {
        color: pal.platter, roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matSkewer = makeMat('mat_skewer_bamboo', 'wood_natural', {
        color: '#DFC08B', roughness: 0.72, metalness: 0.0, microKind: 'wood'
    });
    const matOlive = makeMat('mat_olive_gloss', 'organic_skin', {
        color: '#6E8F3D', roughness: 0.16, metalness: 0.04, aoMode: 'warm'
    });
    const matFlagBody = makeMat('mat_diner_flag', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.82, metalness: 0.0, microKind: 'cloth'
    });
    const matDinerBadge = makeMat('mat_diner_badge_glow', 'emissive_core', {
        color: accentHex, roughness: 0.24, metalness: 0.45, hdrMetalness: 0.80,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.25 : 0.10,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.10,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matParchmentDecal = makeCanvasDecal('mat_parchment_check', (ctx, w, h) => {
        ctx.fillStyle = '#FFF8EC';
        ctx.fillRect(0, 0, w, h);
        const cells = 10;
        const step = w / cells;
        ctx.fillStyle = accentHex;
        ctx.globalAlpha = 0.22;
        for (let r = 0; r < cells; r++) {
            for (let c = 0; c < cells; c++) {
                if ((r + c) % 2 === 0) ctx.fillRect(c * step, r * step, step, step);
            }
        }
        ctx.globalAlpha = 0.55;
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.84, metalness: 0.0 });

    const matFlagDecal = makeCanvasDecal('mat_diner_flag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, w, h * 0.18);
        ctx.fillRect(0, h * 0.82, w, h * 0.18);
        ctx.fillStyle = '#3A2318';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DELUXE', w * 0.5, h * 0.52, w * 0.84);
    }, {
        width: 256, height: 128, roughness: 0.72, metalness: 0.0,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.04,
        nightEmissive: accentHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.burgerStyle] || PALETTES.classic_cheeseburger;
        const aHex = rHex(applied.accentColor, p.flag);
        if (matByName.mat_burger_bun) matByName.mat_burger_bun.color.set(p.bun);
        if (matByName.mat_burger_patty) matByName.mat_burger_patty.color.set(p.patty);
        if (matByName.mat_burger_cheese) matByName.mat_burger_cheese.color.set(p.cheese);
        if (matByName.mat_burger_sauce) matByName.mat_burger_sauce.color.set(p.sauce);
        if (matByName.mat_burger_lettuce) matByName.mat_burger_lettuce.color.set(p.lettuce);
        if (matByName.mat_platter_wood) matByName.mat_platter_wood.color.set(p.platter);
        if (matByName.mat_diner_badge_glow) {
            matByName.mat_diner_badge_glow.color.set(aHex);
            setDayEmissive(matByName.mat_diner_badge_glow, aHex, 0.10);
            setNightEmissive(matByName.mat_diner_badge_glow, aHex, 1.25);
        }
        if (matByName.mat_diner_flag_decal) {
            setDayEmissive(matByName.mat_diner_flag_decal, aHex, 0.04);
            setNightEmissive(matByName.mat_diner_flag_decal, aHex, 0.65);
        }
    });

    const burgerGroup = makeGroup('burger_stack_group');
    animGroup.add(burgerGroup);

    let platterMesh = null;
    if (L.hasSkewerAndPlatter) {
        const platterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPlatter * 0.86, 0],
            [L.rPlatter * 0.96, L.platterH * 0.28],
            [L.rPlatter, L.platterH * 0.72],
            [L.rPlatter * 0.96, L.platterH * 1.15],
            [L.rPlatter * 0.88, L.platterH * 1.15],
            [L.rPlatter * 0.84, L.platterH],
            [0, L.platterH]
        ], 24));
        platterMesh = markNamedPart(makeMesh('serving_wood_platter', platterGeo, matPlatter));
        animGroup.add(platterMesh);
        platterGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.platterH * 0.78, 0.088 * S, 0.012 * S, 2, 2.4));
        const handleMesh = makeMesh('platter_side_handle', handleGeo, matPlatter);
        handleMesh.position.set(L.rPlatter + 0.020 * S, L.platterH * 0.52, 0);
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.011 * S, 0], [0.017 * S, 0], [0.017 * S, 0.008 * S], [0.011 * S, 0.008 * S]
        ], 12));
        const handleRing = makeMesh('platter_handle_grommet', ringGeo, matDinerBadge);
        handleRing.position.set(L.rPlatter + 0.036 * S, L.platterH * 0.88, 0);
        animGroup.add(handleRing);
        ringGeo.dispose();

        mountSurfaceDecal('platter_parchment_liner', platterMesh, matParchmentDecal, [L.rPlatter * 1.50, L.rPlatter * 1.50], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const spearGeo = makeSmoothBlob(0.022 * S, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 3.4, scaleX: 2.3, scaleY: 0.72, scaleZ: 0.92, seed: 41 });
        const pickleSpear = markNamedPart(makeMesh('side_pickle_spear', spearGeo, matPickle));
        pickleSpear.position.set(-L.rPlatter * 0.62, L.platterH + 0.013 * S, L.rPlatter * 0.42);
        pickleSpear.rotation.set(0.04, 0.58, 0.06);
        animGroup.add(pickleSpear);
        spearGeo.dispose();
    }

    const botBunY0 = Math.max(0, L.platterH - (L.hasSkewerAndPlatter ? 0.004 * S : 0));
    const botBunGeo = makeLatheProfile([
        [0, botBunY0],
        [L.rBun * 0.80, botBunY0],
        [L.rBun * 0.96, botBunY0 + L.botBunH * 0.25],
        [L.rBun * 1.00, botBunY0 + L.botBunH * 0.62],
        [L.rBun * 0.94, botBunY0 + L.botBunH],
        [0, botBunY0 + L.botBunH]
    ], 22);
    burgerGroup.add(markNamedPart(makeMesh('burger_bottom_bun', botBunGeo, matBun)));
    botBunGeo.dispose();

    const sauceRingGeo = makeLatheProfile([
        [0, botBunY0 + L.botBunH - 0.004 * S],
        [L.rBun * 0.95, botBunY0 + L.botBunH - 0.004 * S],
        [L.rBun * 0.99, botBunY0 + L.botBunH + 0.005 * S],
        [L.rBun * 0.88, botBunY0 + L.botBunH + 0.010 * S],
        [0, botBunY0 + L.botBunH + 0.009 * S]
    ], 18);
    burgerGroup.add(makeMesh('burger_bottom_sauce', sauceRingGeo, matSauce));
    sauceRingGeo.dispose();

    const lettuceBaseY = botBunY0 + L.botBunH + 0.006 * S;
    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.22;
        const leafGeo = makeSmoothBlob(L.rBun * 0.60, {
            wSeg: 12, hSeg: 8, amp: 0.16, freq: 3.6,
            scaleX: 1.15, scaleY: 0.16, scaleZ: 0.95, seed: 11 + i * 7
        });
        const leaf = makeMesh(`burger_lettuce_leaf_${i + 1}`, leafGeo, matLettuce);
        leaf.position.set(
            Math.cos(ang) * L.rBun * 0.56,
            lettuceBaseY + (i % 2) * 0.004 * S,
            Math.sin(ang) * L.rBun * 0.56
        );
        leaf.rotation.set((rand() - 0.5) * 0.14, -ang + 0.3, (rand() - 0.5) * 0.14);
        burgerGroup.add(leaf);
        leafGeo.dispose();
    }

    for (let p = 0; p < L.pattyCount; p++) {
        const pCenterY = lettuceBaseY + 0.014 * S + p * L.stackStepH;
        const pattyGeo = makeSmoothBlob(L.rPatty, {
            wSeg: 16, hSeg: 10, amp: 0.055, freq: 4.2,
            scaleX: 1.0, scaleY: (L.pattyH * 0.54) / L.rPatty, scaleZ: 1.0, seed: 70 + p * 13
        });
        const pattyMesh = markNamedPart(makeMesh(`burger_beef_patty_${p + 1}`, pattyGeo, matPatty));
        pattyMesh.position.set((rand() - 0.5) * 0.005 * S, pCenterY, (rand() - 0.5) * 0.005 * S);
        pattyMesh.rotation.set((rand() - 0.5) * 0.03, p * 0.9, (rand() - 0.5) * 0.03);
        burgerGroup.add(pattyMesh);
        pattyGeo.dispose();

        const cheeseGeo = makeCurvedPatch(L.cheeseW, L.cheeseW, L.cheeseH, 0.34, 0.34, { segX: 8, segY: 8, oval: 0.12 });
        const cheeseMesh = markNamedPart(makeMesh(`burger_melted_cheese_${p + 1}`, cheeseGeo, matCheese));
        cheeseMesh.position.set(0, pCenterY + L.pattyH * 0.44, 0);
        cheeseMesh.rotation.set(-Math.PI * 0.5, 0, Math.PI * 0.25 + p * 0.52);
        burgerGroup.add(cheeseMesh);
        cheeseGeo.dispose();
    }

    const tomatoGeo = makeLatheProfile([
        [0, 0], [L.rTomato * 0.94, 0], [L.rTomato, 0.008 * S],
        [L.rTomato * 0.94, 0.016 * S], [0, 0.015 * S]
    ], 16);
    for (const [ti, tx, tz, ry, tilt] of [
        [1, 0.058, 0.056, 0.25, 0.06],
        [2, -0.062, -0.044, -0.45, -0.05]
    ]) {
        const tom = markNamedPart(makeMesh(`burger_tomato_slice_${ti}`, tomatoGeo, matTomato));
        tom.position.set(tx * S, L.tomatoY - 0.004 * S, tz * S);
        tom.rotation.set(tilt, ry, -tilt * 0.8);
        burgerGroup.add(tom);
    }
    tomatoGeo.dispose();

    for (const [oi, ox, oz, rScale] of [
        [1, -0.052, 0.064, 1.0],
        [2, 0.056, -0.058, 0.92]
    ]) {
        const rRing = L.rOnion * rScale;
        const ringPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, 0, Math.sin(a) * rRing]);
        }
        const onionGeo = makeTaperedTube(ringPts, 0.0075 * S, 16, 6, { closed: true, profile: 'round' });
        const onion = makeMesh(`burger_onion_ring_${oi}`, onionGeo, matOnion);
        onion.position.set(ox * S, L.tomatoY + 0.012 * S, oz * S);
        onion.rotation.set((rand() - 0.5) * 0.08, oi * 0.6, (rand() - 0.5) * 0.08);
        burgerGroup.add(onion);
        onionGeo.dispose();
    }

    const pickleChipGeo = makeLatheProfile([
        [0, 0], [L.rPickle * 0.92, 0], [L.rPickle, 0.005 * S],
        [L.rPickle * 0.92, 0.010 * S], [0, 0.009 * S]
    ], 14);
    for (const [ki, kx, kz] of [
        [1, 0.082, -0.012],
        [2, -0.080, 0.014]
    ]) {
        const chip = makeMesh(`burger_pickle_chip_${ki}`, pickleChipGeo, matPickle);
        chip.position.set(kx * S, L.tomatoY + 0.014 * S, kz * S);
        chip.rotation.set((rand() - 0.5) * 0.08, ki * 0.9, (rand() - 0.5) * 0.08);
        burgerGroup.add(chip);
    }
    pickleChipGeo.dispose();

    const evalTopBunR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        return L.rBun * Math.pow(Math.max(0.0001, 1 - Math.pow(t, 1.85)), 0.54);
    };
    const topBunPairs = [[0, L.topBunBaseY]];
    const domeSteps = 10;
    for (let k = 0; k <= domeSteps; k++) {
        const u = k / domeSteps;
        const r = k === 0 ? L.rBun * 0.96 : (k === domeSteps ? 0 : evalTopBunR(u));
        topBunPairs.push([r, L.topBunBaseY + u * L.topBunH]);
    }
    const topBunGeo = makeLatheProfile(topBunPairs, 24);
    const topBunMesh = markNamedPart(makeMesh('burger_top_bun', topBunGeo, matBun));
    burgerGroup.add(topBunMesh);
    topBunGeo.dispose();

    const seedGeo = new THREE.SphereGeometry(L.rSeed, 6, 4);
    seedGeo.scale(0.65, 0.38, 1.25);
    const seedRings = [
        { u: 0.86, count: 4, offset: 0.35 },
        { u: 0.62, count: 8, offset: 0.12 }
    ];
    let seedIdx = 0;
    for (const ring of seedRings) {
        const rSurf = evalTopBunR(ring.u);
        const ySurf = L.topBunBaseY + ring.u * L.topBunH;
        const slopeTilt = (1 - ring.u) * 0.92;
        for (let k = 0; k < ring.count; k++) {
            seedIdx++;
            const ang = (k / ring.count) * Math.PI * 2 + ring.offset + (rand() - 0.5) * 0.14;
            const seed = makeMesh(`burger_sesame_seed_${seedIdx}`, seedGeo, matSesame, false);
            seed.position.set(
                Math.cos(ang) * (rSurf - 0.001 * S),
                ySurf - 0.0015 * S,
                Math.sin(ang) * (rSurf - 0.001 * S)
            );
            seed.rotation.set(0, -ang + Math.PI * 0.5, 0);
            seed.rotateX(slopeTilt);
            burgerGroup.add(seed);
        }
    }
    seedGeo.dispose();

    if (L.hasSkewerAndPlatter) {
        const skewerTopY = L.totalBurgerH + 0.105 * S;
        const skewerGeo = makeLatheProfile([
            [0, L.topBunBaseY + L.topBunH * 0.45],
            [L.rSkewer, L.topBunBaseY + L.topBunH * 0.50],
            [L.rSkewer * 0.92, skewerTopY],
            [0, skewerTopY + 0.006 * S]
        ], 10);
        const skewer = markNamedPart(makeMesh('burger_cocktail_skewer', skewerGeo, matSkewer));
        skewer.position.set(0.012 * S, 0, -0.008 * S);
        skewer.rotation.set(0.04, 0, -0.05);
        animGroup.add(skewer);
        skewerGeo.dispose();

        const oliveGeo = makeSmoothBlob(L.rOlive, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.4, scaleX: 1.0, scaleY: 1.24, scaleZ: 1.0, seed: 91 });
        const olive = markNamedPart(makeMesh('skewer_stuffed_olive', oliveGeo, matOlive));
        olive.position.set(0.016 * S, L.totalBurgerH + 0.028 * S, -0.006 * S);
        olive.rotation.set(0.08, 0.4, -0.06);
        animGroup.add(olive);
        oliveGeo.dispose();

        const pimentoGeo = new THREE.SphereGeometry(L.rOlive * 0.46, 8, 6);
        const pimento = makeMesh('olive_pimento_core', pimentoGeo, matTomato);
        pimento.position.set(0.016 * S, L.totalBurgerH + 0.048 * S, -0.004 * S);
        animGroup.add(pimento);
        pimentoGeo.dispose();

        const flagW = 0.078 * S;
        const flagH = 0.040 * S;
        const flagGeo = makeRoundedBox(flagW, flagH, 0.005 * S, 0.002 * S, 1, 2.4);
        const flagMesh = markNamedPart(makeMesh('skewer_diner_flag', flagGeo, matFlagBody));
        flagMesh.position.set(0.018 * S + flagW * 0.46, skewerTopY - flagH * 0.56, -0.004 * S);
        flagMesh.rotation.set(0, -0.18, -0.04);
        animGroup.add(flagMesh);
        flagGeo.dispose();

        mountSurfaceDecal('diner_flag_front_decal', flagMesh, matFlagDecal, [flagW * 0.90, flagH * 0.86], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
        mountSurfaceDecal('diner_flag_back_decal', flagMesh, matFlagDecal, [flagW * 0.90, flagH * 0.86], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const finialGeo = new THREE.SphereGeometry(L.rSkewer * 2.2, 8, 6);
        const finial = makeMesh('skewer_top_finial', finialGeo, matDinerBadge);
        finial.position.set(0.018 * S, skewerTopY + 0.006 * S, -0.004 * S);
        animGroup.add(finial);
        finialGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(burgerGroup, { name: 'col_hamburger_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    if (platterMesh) {
        addAutoCollider(platterMesh, { name: 'col_hamburger_platter', type: 'box', parentNode: animGroup, layer: 'pickup' });
    }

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