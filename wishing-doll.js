// Asset: wishing_doll | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi shrine wishing doll collectible on turned lacquer plinth with articulated head, spinning star charm, and skinned silk tassel.
export const meta = {
    id: 'wishing_doll',
    name: 'Wishing Doll',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'lucky_charm'],
    sceneTags: ['doll', 'wishing_doll', 'charm', 'shrine', 'collectible', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_shrine', options: ['crimson_shrine', 'celestial_indigo', 'sakura_blossom', 'imperial_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.03 },
        hasWishTag: { type: 'boolean', group: 'structure', default: true },
        hasHaloCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Shrine Crimson Charm', values: { colorway: 'crimson_shrine', accentColor: '', bodyPlumpness: 1.0, hasWishTag: true, hasHaloCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Sakura Doll', values: { colorway: 'sakura_blossom', accentColor: '', bodyPlumpness: 0.88, hasWishTag: false, hasHaloCrown: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Imperial Doll', values: { colorway: 'imperial_gold', accentColor: '', bodyPlumpness: 1.15, hasWishTag: true, hasHaloCrown: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Starlight Night Wish', values: { colorway: 'celestial_indigo', accentColor: '#00E5FF', bodyPlumpness: 1.03, hasWishTag: true, hasHaloCrown: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Festival Tag Edition', values: { colorway: 'sakura_blossom', accentColor: '#FF9E2C', bodyPlumpness: 1.06, hasWishTag: true, hasHaloCrown: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['shrine_paper_lantern', 'wooden_ema_plaque', 'lucky_bell_amulet', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeBonePivot,
        makeLatheProfile, makeRoundedBox, makeTaperedTube, makeFaceted, makeSmoothBlob,
        makeVinylHead, evalVinylHeadPoint, buildStylizedEye, buildStylizedHairstyle, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_shrine', 'celestial_indigo', 'sakura_blossom', 'imperial_gold'], 'crimson_shrine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyPlumpness = clamp(options.bodyPlumpness, 0.85, 1.18, 1.0);
    const hasWishTag = options.hasWishTag !== undefined ? Boolean(options.hasWishTag) : true;
    const hasHaloCrown = options.hasHaloCrown !== undefined ? Boolean(options.hasHaloCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyPlumpness, hasWishTag, hasHaloCrown, nightMode, scale: S });

    inferPropVfxRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic' });

    const PALETTES = {
        crimson_shrine: { robe: '#C93B4B', obi: '#FFF6E5', hair: '#2D2533', wood: '#6E4726', brass: '#D4A24C', star: '#FF9E2C', eye: '#3A2338' },
        celestial_indigo: { robe: '#2F6FD6', obi: '#E8F1FF', hair: '#1E2538', wood: '#5A3A22', brass: '#D8B464', star: '#00E5FF', eye: '#1F3B6E' },
        sakura_blossom: { robe: '#E57A9E', obi: '#FFF6E5', hair: '#4A313D', wood: '#8B5A32', brass: '#E2B660', star: '#FF3B6B', eye: '#5C2A45' },
        imperial_gold: { robe: '#C48A2C', obi: '#8F2434', hair: '#261E24', wood: '#54341C', brass: '#E8C15A', star: '#FFE066', eye: '#3B2818' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_shrine;
    const starHex = resolveHex(accentColor, pal.star);

    const plinthH = 0.036 * S;
    const robeBotY = plinthH - 0.006 * S;
    const robeH = 0.215 * S;
    const robeTopY = robeBotY + robeH;
    const rBelly = 0.098 * S * bodyPlumpness;
    const rWaist = 0.076 * S * bodyPlumpness;
    const rNeck = 0.036 * S;
    const obiY = robeBotY + robeH * 0.56;
    const obiH = 0.044 * S;
    const neckTopY = robeTopY + 0.008 * S;
    const headH = 0.176 * S;
    const totalH = neckTopY + headH * 0.98;

    const L = strictLayout({
        S, bodyPlumpness, hasWishTag, hasHaloCrown,
        plinthH, rPlinth: 0.118 * S, robeBotY, robeH, robeTopY,
        rBelly, rWaist, rNeck, obiY, obiH, neckTopY, headH, totalH,
        rEye: headH * 0.125, rStar: 0.028 * S, starY: obiY + 0.036 * S, starZ: rBelly + 0.022 * S,
        tasselX: -(rBelly + 0.022 * S), tagW: 0.046 * S, tagH: 0.068 * S, rHalo: headH * 0.58
    });

    const matWood = makeMat('mat_doll_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matCushion = makeMat('mat_doll_cushion', 'cloth_accent', { color: '#7A2030', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matRobe = makeMat('mat_doll_robe', 'primary_surface', { color: pal.robe, roughness: 0.38, metalness: 0.05, aoMode: 'warm' });
    const matObi = makeMat('mat_doll_obi', 'cloth_accent', { color: pal.obi, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold' });
    const matSkin = makeMat('mat_doll_skin', 'organic_skin', { color: '#F4C6A8', roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matBlush = makeMat('mat_doll_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matHair = makeMat('mat_doll_hair', 'secondary_trim', { color: pal.hair, roughness: 0.42, metalness: 0.04 });
    const matBrass = makeMat('mat_doll_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCord = makeMat('mat_doll_cord', 'cloth_accent', { color: '#D93B4E', roughness: 0.80, metalness: 0.0, microKind: 'cloth' });
    const matTagWood = makeMat('mat_doll_tag_wood', 'wood_natural', { color: '#E2C285', roughness: 0.72, metalness: 0.02, microKind: 'wood' });
    const matStar = makeMat('mat_doll_star', 'emissive_core', {
        color: starHex, roughness: 0.14, metalness: 0.08,
        emissive: starHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: starHex, dayEmissiveIntensity: 0.35, nightEmissive: starHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matEmblem = makeCanvasDecal('mat_doll_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const r = i % 2 === 0 ? w * 0.28 : w * 0.12;
            const px = w * 0.5 + Math.cos(a) * r;
            const py = h * 0.5 + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.24 });

    const matTagDecal = makeCanvasDecal('mat_doll_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.strokeRect(16, 18, w - 32, h - 36);
        ctx.fillStyle = '#3A2328';
        ctx.font = 'bold 74px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('WISH', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.72, 22, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 384, roughness: 0.62, metalness: 0.04,
        dayEmissive: starHex, dayEmissiveIntensity: 0.10,
        nightEmissive: starHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_shrine;
        const g = rHex(applied.accentColor, p.star);
        if (matByName.mat_doll_robe) matByName.mat_doll_robe.color.set(p.robe);
        if (matByName.mat_doll_obi) matByName.mat_doll_obi.color.set(p.obi);
        if (matByName.mat_doll_hair) matByName.mat_doll_hair.color.set(p.hair);
        if (matByName.mat_doll_wood) matByName.mat_doll_wood.color.set(p.wood);
        if (matByName.mat_doll_brass) matByName.mat_doll_brass.color.set(p.brass);
        if (matByName.mat_doll_star) {
            matByName.mat_doll_star.color.set(g);
            setDayEmissive(matByName.mat_doll_star, g, 0.35);
            setNightEmissive(matByName.mat_doll_star, g, 1.45);
        }
        if (matByName.mat_doll_tag_decal) {
            setDayEmissive(matByName.mat_doll_tag_decal, g, 0.10);
            setNightEmissive(matByName.mat_doll_tag_decal, g, 0.90);
        }
    });

    // 1. Stepped Turned Lacquer Plinth & Velvet Cushion
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth, 0.008 * S],
        [L.rPlinth * 0.94, L.plinthH * 0.55], [L.rPlinth * 0.88, L.plinthH * 0.65],
        [L.rPlinth * 0.86, L.plinthH], [0, L.plinthH]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('doll_base_plinth', plinthGeo, matWood)));
    plinthGeo.dispose();

    const plinthRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlinth * 0.85, L.plinthH * 0.56], [L.rPlinth * 0.93, L.plinthH * 0.58],
        [L.rPlinth * 0.93, L.plinthH * 0.72], [L.rPlinth * 0.85, L.plinthH * 0.74]
    ], 22));
    animGroup.add(makeMesh('doll_base_brass_rim', plinthRimGeo, matBrass));
    plinthRimGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, L.plinthH - 0.004 * S], [L.rPlinth * 0.76, L.plinthH - 0.004 * S],
        [L.rPlinth * 0.78, L.plinthH + 0.008 * S], [L.rPlinth * 0.66, L.plinthH + 0.014 * S],
        [0, L.plinthH + 0.014 * S]
    ], 18);
    animGroup.add(makeMesh('doll_base_cushion', cushionGeo, matCushion));
    cushionGeo.dispose();

    const footGeo = makeRoundedBox(0.026 * S, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.2);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const foot = makeMesh(`doll_plinth_stud_${i + 1}`, footGeo, matBrass);
        foot.position.set(Math.cos(a) * L.rPlinth * 0.84, L.plinthH * 0.28, Math.sin(a) * L.rPlinth * 0.84);
        foot.rotation.y = -a;
        animGroup.add(foot);
    }
    footGeo.dispose();

    // 2. Plump Kokeshi / Daruma Robe Body + Collar + Neck Bridge
    const robeGeo = makeLatheProfile([
        [0, L.robeBotY], [L.rBelly * 0.76, L.robeBotY],
        [L.rBelly * 0.96, L.robeBotY + L.robeH * 0.20],
        [L.rBelly, L.robeBotY + L.robeH * 0.40],
        [L.rWaist, L.obiY],
        [L.rWaist * 0.92, L.robeBotY + L.robeH * 0.76],
        [L.rNeck * 1.48, L.robeTopY - 0.016 * S],
        [L.rNeck, L.robeTopY],
        [0, L.robeTopY]
    ], 24);
    const robeMesh = markNamedPart(makeMesh('doll_body_robe', robeGeo, matRobe));
    animGroup.add(robeMesh);
    robeGeo.dispose();

    mountSurfaceDecal('doll_front_emblem', robeMesh, matEmblem, [0.064 * S, 0.064 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, -0.042 * S], conformToSurface: 'auto', parent: animGroup
    });

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.92, L.robeTopY - 0.022 * S], [L.rNeck * 1.56, L.robeTopY - 0.018 * S],
        [L.rNeck * 1.48, L.robeTopY + 0.002 * S], [L.rNeck * 0.92, L.robeTopY + 0.004 * S]
    ], 18));
    animGroup.add(makeMesh('doll_collar_trim', collarGeo, matObi));
    collarGeo.dispose();

    const neckGeo = makeLatheProfile([
        [0, L.robeTopY - 0.010 * S], [L.rNeck * 0.84, L.robeTopY - 0.010 * S],
        [L.rNeck * 0.78, L.neckTopY + 0.018 * S], [0, L.neckTopY + 0.018 * S]
    ], 12);
    animGroup.add(makeMesh('doll_neck_bridge', neckGeo, matSkin));
    neckGeo.dispose();

    // Collar Wishing Bell (Suzu)
    const bellCordGeo = makeTaperedTube([
        [-0.028 * S, L.robeTopY - 0.006 * S, L.rNeck * 1.25],
        [0, L.robeTopY - 0.020 * S, L.rNeck * 1.52],
        [0.028 * S, L.robeTopY - 0.006 * S, L.rNeck * 1.25]
    ], 0.0045 * S, 10, 6);
    animGroup.add(makeMesh('doll_bell_cord', bellCordGeo, matCord));
    bellCordGeo.dispose();

    const rBell = 0.016 * S;
    const bellGeo = bakeConvexEdgeHighlight(makeSmoothBlob(rBell, { wSeg: 12, hSeg: 10, amp: 0.02 }));
    const bellMesh = makeMesh('doll_collar_bell', bellGeo, matBrass);
    bellMesh.position.set(0, L.robeTopY - 0.026 * S, L.rNeck * 1.56);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    // 3. Sculpted Obi Sash & Back Bow (back_34 hero detail)
    const obiGeo = makeLatheProfile([
        [L.rWaist * 0.96, L.obiY - L.obiH * 0.50], [L.rWaist + 0.012 * S, L.obiY - L.obiH * 0.44],
        [L.rWaist + 0.014 * S, L.obiY + L.obiH * 0.44], [L.rWaist * 0.96, L.obiY + L.obiH * 0.50]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('doll_obi_band', obiGeo, matObi)));
    obiGeo.dispose();

    const obiCordGeo = makeLatheProfile([
        [L.rWaist + 0.010 * S, L.obiY - 0.006 * S], [L.rWaist + 0.019 * S, L.obiY - 0.004 * S],
        [L.rWaist + 0.019 * S, L.obiY + 0.004 * S], [L.rWaist + 0.010 * S, L.obiY + 0.006 * S]
    ], 22);
    animGroup.add(makeMesh('doll_obi_cord', obiCordGeo, matCord));
    obiCordGeo.dispose();

    const obiKnotGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.024 * S, 0.008 * S, 2, 2.3);
    const obiKnot = makeMesh('doll_obi_back_knot', obiKnotGeo, matObi);
    obiKnot.position.set(0, L.obiY + 0.004 * S, -(L.rWaist + 0.016 * S));
    animGroup.add(obiKnot);
    obiKnotGeo.dispose();

    const bowLoopGeo = makeRoundedBox(0.048 * S, 0.034 * S, 0.020 * S, 0.010 * S, 2, 2.4, 0.85);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const loop = makeMesh(`doll_obi_bow_${tag}`, bowLoopGeo, matObi);
        loop.position.set(sgn * 0.034 * S, L.obiY + 0.010 * S, -(L.rWaist + 0.024 * S));
        loop.rotation.set(0.10, -sgn * 0.34, sgn * 0.22);
        animGroup.add(loop);

        const tailPts = [
            [sgn * 0.010 * S, L.obiY - 0.004 * S, -(L.rWaist + 0.018 * S)],
            [sgn * 0.024 * S, L.obiY - 0.042 * S, -(L.rBelly + 0.018 * S)],
            [sgn * 0.032 * S, L.obiY - 0.082 * S, -(L.rBelly + 0.012 * S)]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.012 * S, 0.015 * S, 0.018 * S], 10, 6, { profile: 'ribbon', aspect: 0.32, normalHint: [0, 0, -1] });
        animGroup.add(makeMesh(`doll_obi_tail_${tag}`, tailGeo, matObi));
        tailGeo.dispose();
    }
    bowLoopGeo.dispose();

    // 4. Puffed Kimono Sleeves, Cute Mitten Hands & Spinning Wishing Star Core
    const sleeveGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.054 * S, 0.016 * S, 2, 2.35, 0.82);
    const handGeo = makeSmoothBlob(0.019 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.10 });
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const sleeve = makeMesh(`doll_sleeve_${tag}`, sleeveGeo, matRobe);
        sleeve.position.set(sgn * (L.rWaist * 0.90), L.obiY + 0.042 * S, L.rWaist * 0.42);
        sleeve.rotation.set(0.32, -sgn * 0.42, sgn * 0.28);
        animGroup.add(sleeve);

        const cuffGeo = makeRoundedBox(0.038 * S, 0.014 * S, 0.042 * S, 0.005 * S, 1, 2.2);
        const cuff = makeMesh(`doll_sleeve_cuff_${tag}`, cuffGeo, matObi);
        cuff.position.set(sgn * (L.rWaist * 0.72), L.obiY + 0.038 * S, L.rWaist * 0.74);
        cuff.rotation.set(0.32, -sgn * 0.42, sgn * 0.28);
        animGroup.add(cuff);
        cuffGeo.dispose();

        const hand = makeMesh(`doll_hand_${tag}`, handGeo, matSkin);
        hand.position.set(sgn * 0.032 * S, L.starY - 0.006 * S, L.starZ - 0.008 * S);
        animGroup.add(hand);
    }
    sleeveGeo.dispose();
    handGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.starY, L.starZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.007 * S, bobHz: 0.9 }
    });
    const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rStar, 0), true));
    corePivot.add(markNamedPart(makeMesh('doll_wish_star', starGeo, matStar, false)));
    starGeo.dispose();

    const starRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rStar * 1.18, 0.004 * S, 8, 18));
    const starRing = makeMesh('doll_star_bezel', starRingGeo, matBrass);
    starRing.rotation.x = Math.PI * 0.35;
    corePivot.add(starRing);
    starRingGeo.dispose();

    // 5. Articulated Vinyl Chibi Head, Stylized Eyes, Blush, Hair & Asymmetric Hairpin
    const headPivot = mountPivotAtLocal('head_pivot', animGroup, [0, L.neckTopY, 0], {
        role: 'head_bob', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-14, 14], y: [-24, 24], z: [-10, 10] }
    });
    const headCenter = makeGroup('doll_head_center');
    headCenter.position.set(0, L.headH * 0.46, 0);
    headPivot.add(headCenter);

    const headGeo = makeVinylHead(L.headH, 20);
    headCenter.add(markNamedPart(makeMesh('doll_head', headGeo, matSkin)));
    headGeo.dispose();

    const blushGeo = makeSmoothBlob(L.headH * 0.072, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 });
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const eye = buildStylizedEye(`doll_eye_${tag}`, {
            radius: L.rEye, irisColor: pal.eye, scleraColor: '#FFFDF8',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: true
        });
        const ep = evalVinylHeadPoint(L.headH, sgn * 26, -2, 0.001 * S);
        eye.group.position.set(ep[0], ep[1], ep[2]);
        eye.group.rotation.y = sgn * 0.24;
        headCenter.add(eye.group);

        const bp = evalVinylHeadPoint(L.headH, sgn * 42, -18, 0.001 * S);
        const blush = makeMesh(`doll_blush_${tag}`, blushGeo, matBlush, false);
        blush.position.set(bp[0], bp[1], bp[2]);
        blush.rotation.y = sgn * 0.56;
        headCenter.add(blush);
    }
    blushGeo.dispose();

    const nosePt = evalVinylHeadPoint(L.headH, 0, -14, 0.002 * S);
    const noseGeo = makeSmoothBlob(L.headH * 0.028, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.1, scaleY: 0.85, scaleZ: 0.9 });
    const noseMesh = makeMesh('doll_nose', noseGeo, matSkin);
    noseMesh.position.set(nosePt[0], nosePt[1], nosePt[2]);
    headCenter.add(noseMesh);
    noseGeo.dispose();

    const smilePts = [
        evalVinylHeadPoint(L.headH, -11, -24, 0.002 * S),
        evalVinylHeadPoint(L.headH, 0, -28, 0.0025 * S),
        evalVinylHeadPoint(L.headH, 11, -24, 0.002 * S)
    ];
    const smileGeo = makeTaperedTube(smilePts, 0.0028 * S, 8, 6);
    headCenter.add(makeMesh('doll_smile', smileGeo, matHair, false));
    smileGeo.dispose();

    const hairRes = buildStylizedHairstyle(L.headH, 'bob_cut', matHair, { name: 'doll_hair', hasAhoge: true });
    headCenter.add(hairRes.group);

    // Asymmetric Hairpin Accent (upper-left temple)
    const pinPt = evalVinylHeadPoint(L.headH, 56, 46, 0.016 * S);
    const pinBaseGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.016 * S, 0.014 * S, 0.008 * S, 6), true));
    const pinBase = makeMesh('doll_hairpin_petal', pinBaseGeo, matBrass);
    pinBase.position.set(pinPt[0], pinPt[1], pinPt[2]);
    pinBase.rotation.set(0.45, 0.25, -0.68);
    headCenter.add(pinBase);
    pinBaseGeo.dispose();

    const pinGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0), true));
    const pinGem = makeMesh('doll_hairpin_gem', pinGemGeo, matStar, false);
    pinGem.position.set(pinPt[0] + 0.005 * S, pinPt[1] + 0.004 * S, pinPt[2] + 0.004 * S);
    headCenter.add(pinGem);
    pinGemGeo.dispose();

    // 6. Toggleable Structure A: Skinned Silk Tassel & Ema Wish Tag
    if (hasWishTag) {
        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [L.tasselX, L.obiY - 0.008 * S, 0.012 * S], {
            role: 'tassel_sway', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] }
        });
        const cordBridgeGeo = makeTaperedTube([
            [0.026 * S, 0.004 * S, -0.006 * S],
            [0.010 * S, 0.002 * S, -0.002 * S],
            [0, 0, 0]
        ], 0.0045 * S, 6, 6);
        const cordBridge = makeMesh('doll_tassel_anchor', cordBridgeGeo, matCord);
        cordBridge.position.set(L.tasselX, L.obiY - 0.008 * S, 0.012 * S);
        animGroup.add(cordBridge);
        cordBridgeGeo.dispose();

        const tasselRig = makeSkinnedTube('doll_tassel_cord', [
            [0, 0, 0],
            [-0.005 * S, -0.030 * S, 0.003 * S],
            [-0.008 * S, -0.060 * S, 0.004 * S],
            [-0.007 * S, -0.088 * S, 0.003 * S]
        ], [0.005 * S, 0.0045 * S, 0.0042 * S, 0.0038 * S], matCord, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 10, radialSeg: 6
        });

        const beadGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.01 }));
        const bead = makeMesh('doll_tassel_bead', beadGeo, matBrass);
        bead.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(bead);
        beadGeo.dispose();

        const fringeGeo = makeLatheProfile([
            [0, -0.026 * S], [0.012 * S, -0.024 * S], [0.007 * S, -0.004 * S], [0, -0.004 * S]
        ], 10);
        const fringe = makeMesh('doll_tassel_fringe', fringeGeo, matCord);
        fringe.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1], tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(fringe);
        fringeGeo.dispose();

        // Hanging Ema Wish Tag on opposite side (+X) clear of belly
        const tagGroup = makeGroup('doll_wish_tag_group');
        tagGroup.position.set(L.rBelly + 0.030 * S, L.obiY - 0.034 * S, 0.024 * S);
        tagGroup.rotation.set(-0.08, 0.28, 0.06);
        animGroup.add(tagGroup);

        const tagStrutGeo = makeTaperedTube([
            [-0.036 * S, 0.038 * S, -0.018 * S],
            [-0.014 * S, 0.038 * S, -0.006 * S],
            [0, L.tagH * 0.50, 0]
        ], 0.0038 * S, 6, 6);
        tagGroup.add(makeMesh('doll_wish_tag_cord', tagStrutGeo, matCord));
        tagStrutGeo.dispose();

        const tagBoardGeo = makeRoundedBox(L.tagW, L.tagH, 0.009 * S, 0.003 * S, 1, 2.3);
        const tagBoard = markNamedPart(makeMesh('doll_wish_tag_board', tagBoardGeo, matTagWood));
        tagGroup.add(tagBoard);
        tagBoardGeo.dispose();

        const tagRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.007 * S, 0.0022 * S, 6, 12));
        const tagRing = makeMesh('doll_wish_tag_ring', tagRingGeo, matBrass);
        tagRing.position.set(0, L.tagH * 0.52, 0);
        tagGroup.add(tagRing);
        tagRingGeo.dispose();

        mountSurfaceDecal('doll_wish_tag_ink', tagBoard, matTagDecal, [L.tagW * 0.84, L.tagH * 0.84], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tagGroup
        });
    }

    // 7. Toggleable Structure B: Gilded Wishing Halo Crown behind Head
    if (hasHaloCrown) {
        const ring1Pivot = mountPivotAtLocal('ring_1_pivot', headPivot, [0, L.headH * 0.50, -L.headH * 0.62], {
            role: 'halo_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 10, spinAxis: 'z' }
        });
        const haloStrutGeo = makeTaperedTube([
            [0, L.headH * 0.44, -L.headH * 0.36],
            [0, L.headH * 0.48, -L.headH * 0.62]
        ], 0.005 * S, 6, 6);
        headPivot.add(makeMesh('doll_halo_mount_strut', haloStrutGeo, matBrass));
        haloStrutGeo.dispose();

        const haloRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHalo, 0.0065 * S, 10, 28));
        ring1Pivot.add(markNamedPart(makeMesh('doll_halo_ring', haloRingGeo, matBrass)));
        haloRingGeo.dispose();

        const miniStarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0), true));
        for (let i = 0; i < 5; i++) {
            const a = (i * Math.PI * 2) / 5 + Math.PI * 0.5;
            const ms = makeMesh(`doll_halo_star_${i + 1}`, miniStarGeo, matStar, false);
            ms.position.set(Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo, 0);
            ring1Pivot.add(ms);
        }
        miniStarGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_wishing_doll_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}