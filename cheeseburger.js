// Asset: cheeseburger | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center
// Layered vinyl-chibi cheeseburger with melted cheddar drips, fresh garnishes, optional wooden platter & skewer flag.

export const meta = {
    id: 'cheeseburger',
    name: 'Classic Cheeseburger',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'burger', 'cheeseburger', 'fast_food', 'meal', 'consumable', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_cheddar', options: ['classic_cheddar', 'smoky_bbq', 'brioche_gourmet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pattyCount: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        hasServingSkewer: { type: 'boolean', group: 'structure', default: true },
        bunPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Diner Burger', values: { colorway: 'classic_cheddar', accentColor: '', pattyCount: 1, hasServingSkewer: true, bunPlumpness: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Slider', values: { colorway: 'classic_cheddar', accentColor: '', pattyCount: 1, hasServingSkewer: false, bunPlumpness: 0.85, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Triple Brioche Tower', values: { colorway: 'brioche_gourmet', accentColor: '', pattyCount: 3, hasServingSkewer: true, bunPlumpness: 1.15, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Late-Night BBQ Double', values: { colorway: 'smoky_bbq', accentColor: '#FF9E2C', pattyCount: 2, hasServingSkewer: true, bunPlumpness: 1.05, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Handheld Smoky Double', values: { colorway: 'smoky_bbq', accentColor: '#E53935', pattyCount: 2, hasServingSkewer: false, bunPlumpness: 0.95, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_fries_basket', 'fizzy_soda_cup', 'artisan_hotdog', 'strawberry_milkshake'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh,
        makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_cheddar', 'smoky_bbq', 'brioche_gourmet'], 'classic_cheddar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pattyCount = clampInt(options.pattyCount, 1, 3, 1);
    const hasServingSkewer = options.hasServingSkewer !== undefined ? Boolean(options.hasServingSkewer) : true;
    const bunPlumpness = clamp(options.bunPlumpness, 0.85, 1.2, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, pattyCount, hasServingSkewer, bunPlumpness, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_cheddar: { bunTop: '#D98A3C', bunBot: '#C97B32', patty: '#5A3422', cheese: '#FFB71B', sauce: '#D92B2B', wood: '#9C6B3F', flagBg: '#FFF6E5' },
        smoky_bbq: { bunTop: '#C46F2D', bunBot: '#A85C24', patty: '#462619', cheese: '#F59B1A', sauce: '#7A1C1C', wood: '#6E4726', flagBg: '#F4E4C8' },
        brioche_gourmet: { bunTop: '#E59D42', bunBot: '#D18734', patty: '#522E1E', cheese: '#FFD147', sauce: '#C93B4B', wood: '#B07D4F', flagBg: '#FFF9ED' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_cheddar;
    const sauceHex = resolveHex(accentColor, pal.sauce);
    const starGlowHex = resolveHex(accentColor, '#FF9E2C');

    const platterH = hasServingSkewer ? 0.022 * S : 0;
    const bunBotH = 0.052 * S;
    const lettuceH = 0.016 * S;
    const pattyH = 0.042 * S;
    const cheeseH = 0.012 * S;
    const layerStep = 0.044 * S;
    const garnishH = 0.024 * S;
    const bunTopH = 0.092 * S * bunPlumpness;
    const stackTopY = platterH + bunBotH + lettuceH + pattyCount * layerStep + garnishH;
    const crownTopY = stackTopY + bunTopH;

    const L = strictLayout({
        S,
        rPlatter: 0.212 * S,
        platterH,
        rBun: 0.162 * S,
        bunBotH,
        lettuceH,
        rPatty: 0.168 * S,
        pattyH,
        cheeseH,
        layerStep,
        garnishH,
        bunTopH,
        stackTopY,
        crownTopY,
        centerY: crownTopY * 0.5,
        skewerH: 0.125 * S
    });

    const matBunTop = makeMat('mat_bun_top', 'organic_skin', {
        color: pal.bunTop, roughness: 0.44, metalness: 0.02, aoMode: 'warm', aoBottom: 0.84, aoTop: 1.04
    });
    const matBunBot = makeMat('mat_bun_bottom', 'organic_skin', {
        color: pal.bunBot, roughness: 0.76, metalness: 0.0, aoMode: 'warm', aoBottom: 0.78, aoTop: 1.0, microKind: 'cork', normalScale: 0.35
    });
    const matSesame = makeMat('mat_sesame_seed', 'secondary_trim', {
        color: '#FFF2CC', roughness: 0.60, metalness: 0.0, aoMode: 'warm'
    });
    const matPatty = makeMat('mat_beef_patty', 'stone_mineral', {
        color: pal.patty, roughness: 0.72, metalness: 0.02, microKind: 'cork', normalScale: 0.65, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.0
    });
    const matCheese = makeMat('mat_melted_cheese', 'primary_surface', {
        color: pal.cheese, roughness: 0.16, metalness: 0.02, clearcoat: 0.42, clearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matSauce = makeMat('mat_burger_sauce', 'secondary_trim', {
        color: sauceHex, roughness: 0.12, metalness: 0.04, clearcoat: 0.60, clearcoatRoughness: 0.12
    });
    const matLettuce = makeMat('mat_crisp_lettuce', 'cloth_accent', {
        color: '#56A846', roughness: 0.34, metalness: 0.0, aoMode: 'warm', aoBottom: 0.80, aoTop: 1.05
    });
    const matTomato = makeMat('mat_tomato_slice', 'organic_skin', {
        color: '#E03C31', roughness: 0.18, metalness: 0.02, clearcoat: 0.45, clearcoatRoughness: 0.16
    });
    const matPickle = makeMat('mat_pickle_chip', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.28, metalness: 0.0
    });
    const matOnion = makeMat('mat_red_onion', 'secondary_trim', {
        color: '#C9A7D6', roughness: 0.22, metalness: 0.02
    });
    const matWood = makeMat('mat_serving_board', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', normalScale: 0.45, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBamboo = makeMat('mat_bamboo_skewer', 'wood_natural', {
        color: '#E2C285', roughness: 0.68, metalness: 0.0, microKind: 'wood', normalScale: 0.25
    });
    const matOlive = makeMat('mat_skewer_olive', 'organic_skin', {
        color: '#6B8E23', roughness: 0.20, metalness: 0.02, clearcoat: 0.35, clearcoatRoughness: 0.20
    });
    const matFlagBody = makeMat('mat_flag_paper', 'cloth_accent', {
        color: pal.flagBg, roughness: 0.82, metalness: 0.0
    });
    const matStarAccent = makeMat('mat_skewer_star', 'emissive_core', {
        color: starGlowHex, roughness: 0.22, metalness: 0.35,
        emissive: starGlowHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: starGlowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matFlagDecal = makeCanvasDecal('mat_flag_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.flagBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = sauceHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = sauceHex;
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DELUXE', w * 0.5, h * 0.44, w - 36);
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('DINER #1', w * 0.5, h * 0.78, w - 36);
    }, { width: 256, height: 128, roughness: 0.72, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_cheddar;
        const sc = rHex(applied.accentColor, p.sauce);
        const sg = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_bun_top) matByName.mat_bun_top.color.set(p.bunTop);
        if (matByName.mat_bun_bottom) matByName.mat_bun_bottom.color.set(p.bunBot);
        if (matByName.mat_beef_patty) matByName.mat_beef_patty.color.set(p.patty);
        if (matByName.mat_melted_cheese) matByName.mat_melted_cheese.color.set(p.cheese);
        if (matByName.mat_burger_sauce) matByName.mat_burger_sauce.color.set(sc);
        if (matByName.mat_serving_board) matByName.mat_serving_board.color.set(p.wood);
        if (matByName.mat_flag_paper) matByName.mat_flag_paper.color.set(p.flagBg);
        if (matByName.mat_skewer_star) {
            matByName.mat_skewer_star.color.set(sg);
            setDayEmissive(matByName.mat_skewer_star, '#000000', 0.0);
            setNightEmissive(matByName.mat_skewer_star, sg, 1.15);
        }
    });

    if (hasServingSkewer) {
        const boardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPlatter * 0.90, 0], [L.rPlatter, 0.008 * S], [L.rPlatter, L.platterH],
            [L.rPlatter * 0.92, L.platterH + 0.004 * S], [L.rPlatter * 0.84, L.platterH - 0.003 * S], [0, L.platterH - 0.003 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('serving_board_base', boardGeo, matWood)));
        boardGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.platterH * 0.82, 0.056 * S, 0.008 * S, 2, 2.4));
        const handleMesh = makeMesh('serving_board_handle', handleGeo, matWood);
        handleMesh.position.set(L.rPlatter * 0.92, L.platterH * 0.46, 0.052 * S);
        handleMesh.rotation.y = -0.26;
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const gromGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.007 * S, 0], [0.015 * S, 0], [0.015 * S, L.platterH * 0.94], [0.007 * S, L.platterH * 0.94]
        ], 12));
        const gromMesh = makeMesh('serving_board_grommet', gromGeo, matBrass);
        gromMesh.position.set(L.rPlatter * 1.08, 0.002 * S, 0.062 * S);
        animGroup.add(gromMesh);
        gromGeo.dispose();
    }

    const bunBotBaseY = hasServingSkewer ? L.platterH - 0.006 * S : 0;
    const bunBotGeo = makeLatheProfile([
        [0, bunBotBaseY],
        [L.rBun * 0.82, bunBotBaseY],
        [L.rBun * 0.98, bunBotBaseY + L.bunBotH * 0.28],
        [L.rBun * 1.00, bunBotBaseY + L.bunBotH * 0.72],
        [L.rBun * 0.94, bunBotBaseY + L.bunBotH],
        [0, bunBotBaseY + L.bunBotH]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('burger_bun_bottom', bunBotGeo, matBunBot)));
    bunBotGeo.dispose();

    const lettuceY = bunBotBaseY + L.bunBotH - 0.006 * S;
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.18;
        const leafGeo = makeSmoothBlob(0.066 * S, {
            wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.1, scaleX: 1.25, scaleY: 0.24, scaleZ: 0.95, seed: 101 + i * 7
        });
        const leaf = makeMesh(`burger_lettuce_frill_${i + 1}`, leafGeo, matLettuce);
        const rLeaf = L.rBun * 0.72;
        leaf.position.set(Math.cos(ang) * rLeaf, lettuceY + (i % 2) * 0.005 * S, Math.sin(ang) * rLeaf);
        leaf.rotation.set((rand() - 0.5) * 0.16, -ang + 0.4, (rand() - 0.5) * 0.16);
        animGroup.add(leaf);
        leafGeo.dispose();
    }

    let curY = lettuceY + L.lettuceH * 0.55;
    for (let p = 0; p < pattyCount; p++) {
        const pattyGeo = makeSmoothBlob(L.rPatty, {
            wSeg: 16, hSeg: 10, amp: 0.045, freq: 3.8, scaleX: 1.0, scaleY: L.pattyH / (L.rPatty * 2), scaleZ: 1.0, seed: 300 + p * 17
        });
        const pattyMesh = makeMesh(`burger_patty_${p + 1}`, pattyGeo, matPatty);
        pattyMesh.position.set((p % 2 === 0 ? 1 : -1) * 0.004 * S, curY + L.pattyH * 0.42, (p % 2 === 0 ? -1 : 1) * 0.003 * S);
        pattyMesh.rotation.y = p * 0.85;
        animGroup.add(markNamedPart(pattyMesh));
        pattyGeo.dispose();

        const cheeseY = curY + L.pattyH * 0.82;
        const cheeseW = L.rBun * 1.56;
        const cheeseYaw = Math.PI * 0.25 + p * 0.38;
        const cheeseGeo = makeRoundedBox(cheeseW, L.cheeseH, cheeseW, 0.005 * S, 2, 2.5);
        const cheeseMesh = makeMesh(`burger_cheese_slice_${p + 1}`, cheeseGeo, matCheese);
        cheeseMesh.position.set(0, cheeseY, 0);
        cheeseMesh.rotation.y = cheeseYaw;
        animGroup.add(markNamedPart(cheeseMesh));
        cheeseGeo.dispose();

        const cornerDist = cheeseW * 0.5 * 1.18;
        for (let c = 0; c < 4; c++) {
            const cAng = cheeseYaw + Math.PI * 0.25 + c * Math.PI * 0.5;
            const dripGeo = makeSmoothBlob(0.026 * S, {
                wSeg: 8, hSeg: 8, amp: 0.10, freq: 2.2, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.65, seed: 410 + p * 20 + c
            });
            const drip = makeMesh(`burger_cheese_drip_${p + 1}_${c + 1}`, dripGeo, matCheese);
            drip.position.set(Math.cos(cAng) * cornerDist, cheeseY - 0.015 * S, Math.sin(cAng) * cornerDist);
            drip.rotation.set(0.14 * Math.sin(cAng), -cAng, -0.14 * Math.cos(cAng));
            animGroup.add(drip);
            dripGeo.dispose();
        }

        const saucePts = [];
        const startAng = p * 1.7 + 0.3;
        for (let k = 0; k <= 8; k++) {
            const a = startAng + (k / 8) * Math.PI * 1.35;
            const rS = L.rBun * (0.94 + 0.08 * Math.sin(k * 1.9));
            saucePts.push([Math.cos(a) * rS, cheeseY + 0.005 * S + Math.sin(k * 2.1) * 0.004 * S, Math.sin(a) * rS]);
        }
        const sauceGeo = makeTaperedTube(saucePts, 0.0085 * S, 14, 6);
        animGroup.add(makeMesh(`burger_sauce_drizzle_${p + 1}`, sauceGeo, matSauce));
        sauceGeo.dispose();

        curY += L.layerStep;
    }

    const tomY = curY + 0.006 * S;
    const tomGeo = makeLatheProfile([
        [0, 0], [L.rBun * 0.56, 0], [L.rBun * 0.58, 0.009 * S], [L.rBun * 0.55, 0.018 * S], [0, 0.018 * S]
    ], 16);
    for (const [ti, tx, tz, tiltX, tiltZ] of [
        [1, 0.068 * S, 0.056 * S, 0.05, -0.04],
        [2, -0.064 * S, -0.052 * S, -0.04, 0.05]
    ]) {
        const tom = makeMesh(`burger_tomato_slice_${ti}`, tomGeo, matTomato);
        tom.position.set(tx, tomY + (ti - 1) * 0.003 * S, tz);
        tom.rotation.set(tiltX, ti * 0.7, tiltZ);
        animGroup.add(tom);
    }
    tomGeo.dispose();

    const pickleGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.047 * S, 0.005 * S], [0.044 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);
    for (const [pi, pAng] of [[1, 2.35], [2, -0.65], [3, 0.85]]) {
        const pic = makeMesh(`burger_pickle_chip_${pi}`, pickleGeo, matPickle);
        const rPic = L.rBun * 0.78;
        pic.position.set(Math.cos(pAng) * rPic, tomY + 0.012 * S, Math.sin(pAng) * rPic);
        pic.rotation.set((rand() - 0.5) * 0.12, pAng, (rand() - 0.5) * 0.12);
        animGroup.add(pic);
    }
    pickleGeo.dispose();

    for (const [oi, ox, oz] of [[1, -0.058 * S, 0.066 * S], [2, 0.052 * S, -0.064 * S]]) {
        const ringPts = [];
        const rRing = 0.046 * S;
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            ringPts.push([ox + Math.cos(a) * rRing, tomY + 0.018 * S, oz + Math.sin(a) * rRing]);
        }
        const onionGeo = makeTaperedTube(ringPts, 0.0065 * S, 14, 6, { closed: true });
        animGroup.add(makeMesh(`burger_onion_ring_${oi}`, onionGeo, matOnion));
        onionGeo.dispose();
    }

    const bunTopBaseY = tomY + 0.014 * S;
    const bunTopGeo = makeLatheProfile([
        [0, bunTopBaseY],
        [L.rBun * 0.94, bunTopBaseY],
        [L.rBun * 1.03, bunTopBaseY + L.bunTopH * 0.18],
        [L.rBun * 1.00, bunTopBaseY + L.bunTopH * 0.44],
        [L.rBun * 0.82, bunTopBaseY + L.bunTopH * 0.74],
        [L.rBun * 0.48, bunTopBaseY + L.bunTopH * 0.94],
        [0, bunTopBaseY + L.bunTopH]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('burger_bun_top', bunTopGeo, matBunTop)));
    bunTopGeo.dispose();

    const seedGeo = new THREE.SphereGeometry(0.0085 * S, 7, 5);
    const seedRings = [
        { count: 5, elev: 0.88, rad: 0.44, phase: 0.3 },
        { count: 9, elev: 0.68, rad: 0.78, phase: 0.8 }
    ];
    let seedIdx = 0;
    for (const ring of seedRings) {
        for (let i = 0; i < ring.count; i++) {
            seedIdx++;
            const a = (i / ring.count) * Math.PI * 2 + ring.phase + (rand() - 0.5) * 0.18;
            const sx = Math.cos(a) * L.rBun * ring.rad;
            const sz = Math.sin(a) * L.rBun * ring.rad;
            const sy = bunTopBaseY + L.bunTopH * ring.elev - 0.002 * S;
            const seed = makeMesh(`burger_sesame_seed_${seedIdx}`, seedGeo, matSesame);
            seed.position.set(sx, sy, sz);
            seed.scale.set(0.58, 0.34, 1.05);
            seed.rotation.set(Math.sin(a) * 0.42, -a + (rand() - 0.5) * 0.5, -Math.cos(a) * 0.42);
            animGroup.add(seed);
        }
    }
    seedGeo.dispose();

    if (hasServingSkewer) {
        const skBaseY = bunTopBaseY + L.bunTopH * 0.55;
        const skTopY = bunTopBaseY + L.bunTopH + L.skewerH;
        const skTiltX = 0.012 * S;
        const stickGeo = makeTaperedTube([
            [0, skBaseY, 0],
            [skTiltX * 0.5, (skBaseY + skTopY) * 0.5, 0],
            [skTiltX, skTopY, 0]
        ], [0.0045 * S, 0.0042 * S, 0.0038 * S], 8, 6);
        animGroup.add(markNamedPart(makeMesh('burger_skewer_stick', stickGeo, matBamboo)));
        stickGeo.dispose();

        const oliveY = bunTopBaseY + L.bunTopH + 0.022 * S;
        const oliveGeo = makeSmoothBlob(0.024 * S, {
            wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.92, seed: 55
        });
        const oliveMesh = makeMesh('skewer_olive', oliveGeo, matOlive);
        oliveMesh.position.set(skTiltX * 0.35, oliveY, 0);
        oliveMesh.rotation.z = -0.14;
        animGroup.add(oliveMesh);
        oliveGeo.dispose();

        const pimGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
        const pimMesh = makeMesh('skewer_olive_pimento', pimGeo, matTomato);
        pimMesh.position.set(skTiltX * 0.35 + 0.022 * S, oliveY - 0.002 * S, 0.004 * S);
        animGroup.add(pimMesh);
        pimGeo.dispose();

        const flagW = 0.088 * S;
        const flagH = 0.044 * S;
        const flagD = 0.007 * S;
        const flagY = skTopY - 0.032 * S;
        const flagGeo = makeRoundedBox(flagW, flagH, flagD, 0.002 * S, 1, 2.2);
        const flagMesh = makeMesh('skewer_flag_pennant', flagGeo, matFlagBody);
        flagMesh.position.set(skTiltX * 0.82 + flagW * 0.48, flagY, 0);
        flagMesh.rotation.z = -0.06;
        animGroup.add(markNamedPart(flagMesh));
        flagGeo.dispose();

        mountSurfaceDecal('skewer_flag_decal_front', flagMesh, matFlagDecal, [flagW * 0.90, flagH * 0.84], {
            face: '+z', surfaceOffset: 0.003, conformToSurface: 'auto'
        });
        mountSurfaceDecal('skewer_flag_decal_back', flagMesh, matFlagDecal, [flagW * 0.90, flagH * 0.84], {
            face: '-z', surfaceOffset: 0.003, conformToSurface: 'auto'
        });

        const starGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.4);
        const starMesh = makeMesh('skewer_top_finial', starGeo, matStarAccent);
        starMesh.position.set(skTiltX, skTopY + 0.004 * S, 0);
        starMesh.rotation.set(0.35, Math.PI * 0.25, 0.35);
        animGroup.add(starMesh);
        starGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cheeseburger_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}