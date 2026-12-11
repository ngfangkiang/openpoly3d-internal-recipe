// Asset: village_market_awning | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Role: Vinyl-chibi village market awning with striped scalloped canopy, timber frame, lantern, and optional market counter.
// Rig: static_diorama | Pivot: bottom-center | Front: +Z

export const meta = {
    id: 'village_market_awning',
    name: 'Village Market Awning',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['market_shelter', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['market', 'awning', 'stall', 'village', 'medieval', 'canopy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_cream', options: ['crimson_cream', 'cobalt_linen', 'forest_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        awningWidth: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 3.8, step: 0.3 },
        hasCounterAndGoods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Market Stall', values: { colorway: 'crimson_cream', accentColor: '', awningWidth: 3.2, hasCounterAndGoods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Shade Canopy', values: { colorway: 'cobalt_linen', accentColor: '', awningWidth: 2.6, hasCounterAndGoods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Harvest Stall', values: { colorway: 'forest_gold', accentColor: '', awningWidth: 3.8, hasCounterAndGoods: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Bazaar', values: { colorway: 'crimson_cream', accentColor: '#FF9E2C', awningWidth: 2.9, hasCounterAndGoods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Open Pavilion', values: { colorway: 'cobalt_linen', accentColor: '#FFBE42', awningWidth: 3.5, hasCounterAndGoods: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medieval_market_cart', 'village_water_well', 'cobblestone_lamp_post', 'artisan_bread_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeSubdividedSheet, makeSmoothBlob, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket,
        addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_cream', 'cobalt_linen', 'forest_gold'], 'crimson_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const awningWidth = clamp(options.awningWidth, 2.6, 3.8, 3.2);
    const hasCounterAndGoods = options.hasCounterAndGoods !== undefined ? Boolean(options.hasCounterAndGoods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, awningWidth, hasCounterAndGoods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_cream: { stripeA: '#C93B4B', stripeB: '#FFF4E0', timber: '#8A5A32', timberDark: '#5E3A1E', stone: '#7C8490', glow: '#FF9E2C', fruitA: '#D94336', fruitB: '#E89B2D' },
        cobalt_linen: { stripeA: '#2F6FD6', stripeB: '#F5EFE2', timber: '#8F623B', timberDark: '#5B3C22', stone: '#76808C', glow: '#FFB84D', fruitA: '#5BA846', fruitB: '#E6A832' },
        forest_gold: { stripeA: '#327A4E', stripeB: '#F8E7BD', timber: '#7E512C', timberDark: '#52321A', stone: '#7A817E', glow: '#FFBE42', fruitA: '#C9443A', fruitB: '#6BB54A' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (awningWidth + 0.76) * S;
    const plinthH = 0.20 * S;
    const plinthD = 2.48 * S;
    const frameHalfW = awningWidth * 0.43 * S;
    const frameHalfD = 0.84 * S;
    const rearPostH = 2.48 * S;
    const frontPostH = 2.04 * S;
    const rearTopY = plinthH + rearPostH;
    const frontTopY = plinthH + frontPostH;
    const canopyW = (awningWidth + 0.34) * S;
    const overhangF = 0.44 * S;
    const overhangB = 0.22 * S;
    const runZ = frameHalfD * 2 + overhangF + overhangB;
    const slopeAngle = Math.atan2(rearPostH - frontPostH, frameHalfD * 2);
    const canopySlopeLen = runZ / Math.cos(slopeAngle);
    const canopyMidZ = (overhangF - overhangB) * 0.5;
    const canopyMidY = (rearTopY + frontTopY) * 0.5 + 0.08 * S - (canopyMidZ * Math.tan(slopeAngle));
    const frontEaveZ = frameHalfD + overhangF;
    const frontEaveY = frontTopY + 0.06 * S - overhangF * Math.tan(slopeAngle);
    const rearEaveZ = -frameHalfD - overhangB;
    const rearEaveY = rearTopY + 0.06 * S + overhangB * Math.tan(slopeAngle);
    const counterH = 0.90 * S;
    const counterZ = frameHalfD - 0.14 * S;
    const counterTopY = plinthH + counterH + 0.06 * S;

    const L = strictLayout({
        S, plinthW, plinthH, plinthD, frameHalfW, frameHalfD,
        rearPostH, frontPostH, rearTopY, frontTopY,
        canopyW, overhangF, overhangB, runZ, slopeAngle, canopySlopeLen,
        canopyMidZ, canopyMidY, frontEaveZ, frontEaveY, rearEaveZ, rearEaveY,
        counterH, counterZ, counterTopY,
        postSize: 0.16 * S,
        stripeCount: 7,
        hasCounterAndGoods: hasCounterAndGoods ? 1 : 0
    });

    const matStripeA = makeMat('mat_awning_stripe_a', 'primary_surface', {
        color: pal.stripeA, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matStripeB = makeMat('mat_awning_stripe_b', 'cloth_accent', {
        color: pal.stripeB, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_awning_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTimberDark = makeMat('mat_awning_timber_dark', 'secondary_trim', {
        color: pal.timberDark, roughness: 0.76, metalness: 0.02
    });
    const matStone = makeMat('mat_awning_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_awning_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_awning_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWicker = makeMat('mat_awning_wicker', 'wood_natural', {
        color: '#C69454', roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matFruitA = makeMat('mat_awning_fruit_a', 'organic_skin', {
        color: pal.fruitA, roughness: 0.40, metalness: 0.04
    });
    const matFruitB = makeMat('mat_awning_fruit_b', 'organic_skin', {
        color: pal.fruitB, roughness: 0.44, metalness: 0.04
    });
    const matBread = makeMat('mat_awning_bread', 'organic_skin', {
        color: '#D4944A', roughness: 0.68, metalness: 0.02
    });
    const matGlow = makeMat('mat_awning_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_awning_stripe_a) matByName.mat_awning_stripe_a.color.set(p.stripeA);
        if (matByName.mat_awning_stripe_b) matByName.mat_awning_stripe_b.color.set(p.stripeB);
        if (matByName.mat_awning_timber) matByName.mat_awning_timber.color.set(p.timber);
        if (matByName.mat_awning_timber_dark) matByName.mat_awning_timber_dark.color.set(p.timberDark);
        if (matByName.mat_awning_stone) matByName.mat_awning_stone.color.set(p.stone);
        if (matByName.mat_awning_fruit_a) matByName.mat_awning_fruit_a.color.set(p.fruitA);
        if (matByName.mat_awning_fruit_b) matByName.mat_awning_fruit_b.color.set(p.fruitB);
        if (matByName.mat_awning_lantern_glow) {
            matByName.mat_awning_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_awning_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_awning_lantern_glow, g, 1.55);
        }
    });

    const plinthSkirt = makeMesh('awning_plinth_skirt', makeRoundedBox(L.plinthW + 0.14 * S, 0.09 * S, L.plinthD + 0.14 * S, 0.03 * S, 2, 2.45), matStone);
    plinthSkirt.position.set(0, 0.045 * S, 0);
    animGroup.add(plinthSkirt);

    const plinth = markNamedPart(makeMesh('awning_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const cobbleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.045 * S, 0.24 * S, 0.016 * S, 1, 2.5));
    const cobbleSpots = [
        [-L.plinthW * 0.36, L.plinthD * 0.36],
        [L.plinthW * 0.34, L.plinthD * 0.38],
        [-L.plinthW * 0.38, -L.plinthD * 0.34],
        [L.plinthW * 0.36, -L.plinthD * 0.36],
        [0.05 * S, L.plinthD * 0.39]
    ];
    for (const [ci, [cx, cz]] of cobbleSpots.entries()) {
        const cob = makeMesh(`plinth_cobble_${ci + 1}`, cobbleGeo, matStone);
        cob.position.set(cx, L.plinthH + 0.008 * S, cz);
        cob.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.16, (rand() - 0.5) * 0.04);
        animGroup.add(cob);
    }
    cobbleGeo.dispose();

    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.28 * S, 0.03 * S, 2, 2.5, 0.86));
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postSize + 0.045 * S, 0.10 * S, L.postSize + 0.045 * S, 0.018 * S, 1, 2.5));
    const rivetGeo = makeSmoothBlob(0.016 * S, { wSeg: 6, hSeg: 5, amp: 0 });
    const postSpecs = [
        { tag: 'fl', sx: 1, sz: 1, h: L.frontPostH },
        { tag: 'fr', sx: -1, sz: 1, h: L.frontPostH },
        { tag: 'bl', sx: 1, sz: -1, h: L.rearPostH },
        { tag: 'br', sx: -1, sz: -1, h: L.rearPostH }
    ];
    for (const ps of postSpecs) {
        const px = ps.sx * L.frameHalfW;
        const pz = ps.sz * L.frameHalfD;
        const foot = makeMesh(`post_footing_${ps.tag}`, footingGeo, matStone);
        foot.position.set(px, L.plinthH + 0.095 * S, pz);
        animGroup.add(foot);

        const post = markNamedPart(makeMesh(`timber_post_${ps.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.postSize, ps.h, L.postSize, 0.026 * S, 2, 2.5)), matTimber));
        post.position.set(px, L.plinthH + ps.h * 0.5, pz);
        animGroup.add(post);

        const col = makeMesh(`post_collar_${ps.tag}`, collarGeo, matIron);
        col.position.set(px, L.plinthH + 0.24 * S, pz);
        animGroup.add(col);

        const riv = makeMesh(`post_rivet_${ps.tag}`, rivetGeo, matBrass, false);
        riv.position.set(px + ps.sx * (L.postSize * 0.5 + 0.022 * S), L.plinthH + 0.24 * S, pz);
        animGroup.add(riv);
    }
    footingGeo.dispose();
    collarGeo.dispose();
    rivetGeo.dispose();

    const rearHeader = markNamedPart(makeMesh('awning_rear_header', bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2 + 0.34 * S, 0.16 * S, 0.17 * S, 0.026 * S, 2, 2.5)), matTimberDark));
    rearHeader.position.set(0, L.rearTopY - 0.04 * S, -L.frameHalfD);
    animGroup.add(rearHeader);

    const frontHeader = markNamedPart(makeMesh('awning_front_header', bakeConvexEdgeHighlight(makeRoundedBox(L.frameHalfW * 2 + 0.34 * S, 0.14 * S, 0.15 * S, 0.024 * S, 2, 2.5)), matTimberDark));
    frontHeader.position.set(0, L.frontTopY - 0.04 * S, L.frameHalfD);
    animGroup.add(frontHeader);

    for (const [si, sx] of [-1, 1].entries()) {
        const rx = sx * L.frameHalfW;
        const sideTag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(
            `awning_rafter_${sideTag}`,
            [rx, L.rearEaveY - 0.06 * S, L.rearEaveZ + 0.04 * S],
            [rx, L.frontEaveY - 0.06 * S, L.frontEaveZ - 0.04 * S],
            0.068 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween(
            `brace_rear_${sideTag}`,
            [rx, L.rearTopY - 0.56 * S, -L.frameHalfD],
            [rx - sx * 0.44 * S, L.rearTopY - 0.05 * S, -L.frameHalfD],
            0.048 * S, matTimber, { parent: animGroup, embed: 0.025 * S }
        );
        makeStrutBetween(
            `brace_side_b_${sideTag}`,
            [rx, L.rearTopY - 0.54 * S, -L.frameHalfD],
            [rx, L.rearTopY - 0.16 * S, -L.frameHalfD + 0.44 * S],
            0.044 * S, matTimber, { parent: animGroup, embed: 0.025 * S }
        );
        makeStrutBetween(
            `brace_side_f_${sideTag}`,
            [rx, L.frontTopY - 0.48 * S, L.frameHalfD],
            [rx, L.frontTopY - 0.04 * S, L.frameHalfD - 0.40 * S],
            0.044 * S, matTimber, { parent: animGroup, embed: 0.025 * S }
        );
        if (si === 0) {
            const centerRafter = makeStrutBetween(
                'awning_rafter_center',
                [0, L.rearEaveY - 0.05 * S, L.rearEaveZ + 0.08 * S],
                [0, L.frontEaveY - 0.05 * S, L.frontEaveZ - 0.08 * S],
                0.056 * S, matTimber, { parent: animGroup, embed: 0.02 * S }
            );
            markNamedPart(centerRafter);
        }
    }

    const rearRailBot = makeMesh('rear_balustrade_bot', makeRoundedBox(L.frameHalfW * 2 - L.postSize * 0.6, 0.09 * S, 0.10 * S, 0.018 * S, 1, 2.5), matTimberDark);
    rearRailBot.position.set(0, L.plinthH + 0.28 * S, -L.frameHalfD);
    const rearRailTop = makeMesh('rear_balustrade_top', makeRoundedBox(L.frameHalfW * 2 - L.postSize * 0.6, 0.11 * S, 0.13 * S, 0.022 * S, 1, 2.5), matTimberDark);
    rearRailTop.position.set(0, L.plinthH + 0.88 * S, -L.frameHalfD);
    animGroup.add(rearRailBot, rearRailTop);

    const balusterCount = 5;
    const balusterGeo = makeRoundedBox(0.068 * S, 0.62 * S, 0.068 * S, 0.014 * S, 1, 2.5);
    const spanW = L.frameHalfW * 2 - 0.46 * S;
    for (let bi = 0; bi < balusterCount; bi++) {
        const bx = -spanW * 0.5 + (bi / (balusterCount - 1)) * spanW;
        const bal = makeMesh(`rear_baluster_${bi + 1}`, balusterGeo, matTimber);
        bal.position.set(bx, L.plinthH + 0.58 * S, -L.frameHalfD);
        animGroup.add(bal);
    }
    balusterGeo.dispose();

    const canopyGroup = markNamedPart(K.makeGroup('awning_canopy_group'));
    animGroup.add(canopyGroup);

    const stripeW = L.canopyW / L.stripeCount;
    const stripeGeo = makeSubdividedSheet(stripeW + 0.004 * S, L.canopySlopeLen, 0.055 * S, {
        segX: 4, segY: 8, curveZ: -0.05 * S, pleatAmp: 0.010 * S, pleatCount: 1, centered: true
    });

    const scallopHalfW = stripeW * 0.49;
    const scallopDrop = 0.28 * S;
    const scallopPts = [[-scallopHalfW, 0], [scallopHalfW, 0], [scallopHalfW, -scallopDrop * 0.45]];
    for (let k = 1; k <= 7; k++) {
        const ang = (k / 8) * Math.PI;
        scallopPts.push([Math.cos(ang) * scallopHalfW, -scallopDrop * 0.45 - Math.sin(ang) * (scallopDrop * 0.55)]);
    }
    scallopPts.push([-scallopHalfW, -scallopDrop * 0.45]);
    const scallopGeo = makeBeveledExtrude(scallopPts, 0.042 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S });
    const beadGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0, scaleY: 1.35 });

    for (let i = 0; i < L.stripeCount; i++) {
        const sx = -L.canopyW * 0.5 + (i + 0.5) * stripeW;
        const matS = (i % 2 === 0) ? matStripeA : matStripeB;
        const st = makeMesh(`canopy_stripe_${i + 1}`, stripeGeo, matS);
        st.position.set(sx, L.canopyMidY, L.canopyMidZ);
        st.rotation.x = -(Math.PI * 0.5 - L.slopeAngle);
        canopyGroup.add(st);

        const sc = makeMesh(`canopy_scallop_${i + 1}`, scallopGeo, matS);
        sc.position.set(sx, L.frontEaveY + 0.01 * S, L.frontEaveZ - 0.015 * S);
        sc.rotation.x = -0.05;
        canopyGroup.add(sc);

        if (i < L.stripeCount - 1) {
            const bead = makeMesh(`scallop_tassel_${i + 1}`, beadGeo, matBrass, false);
            bead.position.set(sx + stripeW * 0.5, L.frontEaveY - scallopDrop * 0.52, L.frontEaveZ + 0.012 * S);
            canopyGroup.add(bead);
        }
    }
    stripeGeo.dispose();
    scallopGeo.dispose();
    beadGeo.dispose();

    const rearValance = makeMesh('canopy_rear_valance', makeRoundedBox(L.canopyW, 0.14 * S, 0.048 * S, 0.014 * S, 1, 2.4), matStripeA);
    rearValance.position.set(0, L.rearEaveY - 0.05 * S, L.rearEaveZ + 0.01 * S);
    canopyGroup.add(rearValance);

    const ridgePole = markNamedPart(makeMesh('canopy_ridge_pole', bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW + 0.24 * S, 0.11 * S, 0.11 * S, 0.032 * S, 2, 2.5)), matTimberDark));
    ridgePole.position.set(0, L.rearEaveY + 0.05 * S, L.rearEaveZ + 0.06 * S);
    animGroup.add(ridgePole);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.068 * S, 0.03 * S], [0.040 * S, 0.06 * S],
        [0.072 * S, 0.11 * S], [0.050 * S, 0.16 * S], [0.018 * S, 0.20 * S], [0, 0.22 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(sgn * (L.canopyW * 0.5 + 0.10 * S), L.rearEaveY + 0.05 * S, L.rearEaveZ + 0.06 * S);
        fin.rotation.z = -sgn * Math.PI * 0.5;
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const lanternX = L.frameHalfW + 0.36 * S;
    const lanternArmY = L.frontTopY - 0.24 * S;
    const lanternZ = L.frameHalfD + 0.06 * S;
    makeStrutBetween('lantern_bracket_arm', [L.frameHalfW, lanternArmY, L.frameHalfD], [lanternX + 0.05 * S, lanternArmY, lanternZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
    makeStrutBetween('lantern_bracket_brace', [L.frameHalfW, lanternArmY - 0.24 * S, L.frameHalfD], [L.frameHalfW + 0.24 * S, lanternArmY, lanternZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('lantern_chain', [lanternX, lanternArmY, lanternZ], [lanternX, lanternArmY - 0.22 * S, lanternZ], 0.013 * S, matIron, { parent: animGroup, embed: 0.015 * S });

    const lanternTopY = lanternArmY - 0.22 * S;
    const lanternCapGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.11 * S, 0.06 * S], [0.05 * S, 0.11 * S], [0.03 * S, 0.14 * S], [0, 0.15 * S]
    ], 8);
    const lanternCap = markNamedPart(makeMesh('hanging_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(lanternX, lanternTopY - 0.12 * S, lanternZ);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternCore = markNamedPart(makeMesh('hanging_lantern_core', makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 2, 2.3), matGlow, false));
    lanternCore.position.set(lanternX, lanternTopY - 0.23 * S, lanternZ);
    animGroup.add(lanternCore);

    const lanternBase = makeMesh('hanging_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.06 * S, 0.20 * S, 0.02 * S, 1, 2.5)), matBrass);
    lanternBase.position.set(lanternX, lanternTopY - 0.36 * S, lanternZ);
    animGroup.add(lanternBase);

    for (const [cx, cz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
        makeStrutBetween(
            `lantern_cage_${cx > 0 ? 'p' : 'n'}_${cz > 0 ? 'p' : 'n'}`,
            [lanternX + cx * 0.09 * S, lanternTopY - 0.12 * S, lanternZ + cz * 0.09 * S],
            [lanternX + cx * 0.09 * S, lanternTopY - 0.35 * S, lanternZ + cz * 0.09 * S],
            0.010 * S, matIron, { parent: animGroup, embed: 0.01 * S }
        );
    }

    const curtainRoll = markNamedPart(makeMesh('side_curtain_roll', makeRoundedBox(0.15 * S, 1.32 * S, 0.15 * S, 0.055 * S, 2, 2.2), matStripeB));
    curtainRoll.position.set(-L.frameHalfW - 0.08 * S, L.plinthH + 1.18 * S, L.frameHalfD - 0.08 * S);
    curtainRoll.rotation.z = 0.05;
    animGroup.add(curtainRoll);

    const strapPts = [];
    for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        strapPts.push([Math.cos(a) * 0.088 * S, 0, Math.sin(a) * 0.088 * S]);
    }
    const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 14, 6, { closed: true, profile: 'strap' });
    for (const [ti, ty] of [L.plinthH + 0.84 * S, L.plinthH + 1.48 * S].entries()) {
        const stp = makeMesh(`curtain_strap_${ti + 1}`, strapGeo, matTimberDark);
        stp.position.set(-L.frameHalfW - 0.08 * S, ty, L.frameHalfD - 0.08 * S);
        animGroup.add(stp);
    }
    strapGeo.dispose();

    const bannerPoleTopY = L.rearTopY + 0.68 * S;
    makeStrutBetween('pennant_pole', [-L.frameHalfW, L.rearTopY - 0.12 * S, -L.frameHalfD], [-L.frameHalfW, bannerPoleTopY, -L.frameHalfD], 0.026 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S });
    const pennantPts = [[0, 0], [0.58 * S, -0.10 * S], [0.46 * S, -0.17 * S], [0.58 * S, -0.24 * S], [0, -0.34 * S]];
    const pennant = markNamedPart(makeMesh('market_pennant_flag', makeBeveledExtrude(pennantPts, 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S }), matStripeA));
    pennant.position.set(-L.frameHalfW + 0.02 * S, bannerPoleTopY - 0.04 * S, -L.frameHalfD);
    pennant.rotation.y = -0.28;
    animGroup.add(pennant);

    if (hasCounterAndGoods) {
        const counterW = L.frameHalfW * 2 - 0.30 * S;
        const counterD = 0.66 * S;
        const counterBody = markNamedPart(makeMesh('market_counter_body', makeRoundedBox(counterW, L.counterH, counterD, 0.04 * S, 2, 2.45, 0.94), matTimber));
        counterBody.position.set(0, L.plinthH + L.counterH * 0.5, L.counterZ);
        animGroup.add(counterBody);

        const counterRecess = makeMesh('market_counter_panel', makeRecessedPanel(counterW - 0.24 * S, L.counterH - 0.24 * S, 0.10 * S, 0.07 * S, 0.05 * S, 0.015 * S), matTimberDark);
        counterRecess.position.set(0, L.plinthH + L.counterH * 0.5, L.counterZ + counterD * 0.5 - 0.01 * S);
        animGroup.add(counterRecess);

        const counterTop = markNamedPart(makeMesh('market_counter_top', bakeConvexEdgeHighlight(makeRoundedBox(counterW + 0.14 * S, 0.09 * S, counterD + 0.16 * S, 0.025 * S, 2, 2.5)), matTimberDark));
        counterTop.position.set(0, L.plinthH + L.counterH + 0.03 * S, L.counterZ + 0.02 * S);
        animGroup.add(counterTop);

        const heraldryMat = makeCanvasDecal('mat_market_crest_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timberDark, primaryColor: '#E6B84C', accentColor: pal.stripeA });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16 });
        mountSurfaceDecal('market_counter_crest', counterRecess, heraldryMat, [0.42 * S, 0.42 * S], { face: '+z', insideRecess: true, surfaceOffset: 0.008 * S, parent: animGroup });

        const basketGeo = makeLatheProfile([
            [0, 0], [0.17 * S, 0], [0.23 * S, 0.14 * S], [0.25 * S, 0.21 * S],
            [0.21 * S, 0.22 * S], [0.19 * S, 0.15 * S], [0.14 * S, 0.05 * S], [0, 0.05 * S]
        ], 14);
        const fruitGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.92 });

        const basketPositions = [
            { tag: 'l', x: counterW * 0.27, z: L.counterZ, matF: matFruitA },
            { tag: 'c', x: -counterW * 0.02, z: L.counterZ - 0.02 * S, matF: matFruitB }
        ];
        for (const bp of basketPositions) {
            const bsk = markNamedPart(makeMesh(`produce_basket_${bp.tag}`, basketGeo, matWicker));
            bsk.position.set(bp.x, L.counterTopY + 0.005 * S, bp.z);
            animGroup.add(bsk);

            const fruitOffsets = [[-0.07, 0.18, 0.05], [0.07, 0.18, 0.04], [0, 0.18, -0.07], [-0.04, 0.24, -0.01], [0.05, 0.24, 0.01]];
            for (const [fi, [fx, fy, fz]] of fruitOffsets.entries()) {
                const fr = makeMesh(`basket_${bp.tag}_fruit_${fi + 1}`, fruitGeo, bp.matF);
                fr.position.set(bp.x + fx * S, L.counterTopY + fy * S, bp.z + fz * S);
                animGroup.add(fr);
            }
        }
        basketGeo.dispose();
        fruitGeo.dispose();

        const loaf = makeMesh('artisan_bread_loaf', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1.45, scaleY: 0.72, scaleZ: 0.95 }), matBread);
        loaf.position.set(-counterW * 0.30, L.counterTopY + 0.08 * S, L.counterZ + 0.02 * S);
        loaf.rotation.y = 0.22;
        animGroup.add(loaf);

        const priceSign = makeMesh('market_price_board', makeRoundedBox(0.30 * S, 0.24 * S, 0.04 * S, 0.012 * S, 1, 2.5), matTimberDark);
        priceSign.position.set(-counterW * 0.30, L.counterTopY + 0.11 * S, L.counterZ + 0.22 * S);
        priceSign.rotation.x = -0.22;
        animGroup.add(priceSign);

        const signX = -L.frameHalfW - 0.38 * S;
        const signArmY = L.frontTopY - 0.18 * S;
        makeStrutBetween('sign_bracket_arm', [-L.frameHalfW, signArmY, L.frameHalfD], [signX - 0.22 * S, signArmY, L.frameHalfD], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        const signBoard = markNamedPart(makeMesh('market_sign_board', makeRoundedBox(0.56 * S, 0.34 * S, 0.07 * S, 0.018 * S, 2, 2.5), matTimberDark));
        signBoard.position.set(signX, signArmY - 0.34 * S, L.frameHalfD);
        animGroup.add(signBoard);
        for (const [ci, dx] of [-0.16 * S, 0.16 * S].entries()) {
            makeStrutBetween(`sign_chain_${ci + 1}`, [signX + dx, signArmY, L.frameHalfD], [signX + dx, signArmY - 0.18 * S, L.frameHalfD], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });
        }

        const marketSignMat = makeCanvasDecal('mat_market_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#4A2E19';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#FFF4E0';
            ctx2d.font = 'bold 88px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MARKET', w * 0.5, h * 0.52, w - 76);
        }, { width: 512, height: 256, roughness: 0.46, metalness: 0.08 });
        mountSurfaceDecal('market_sign_face_f', signBoard, marketSignMat, [0.48 * S, 0.26 * S], { face: '+z', surfaceOffset: 0.006 * S, parent: animGroup });
        mountSurfaceDecal('market_sign_face_b', signBoard, marketSignMat, [0.48 * S, 0.26 * S], { face: '-z', surfaceOffset: 0.006 * S, parent: animGroup });
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.rearTopY + 0.16 * S, -L.frameHalfD], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tabletop_center', animGroup, [0, hasCounterAndGoods ? L.counterTopY : L.plinthH, hasCounterAndGoods ? L.counterZ : 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_awning_base', type: 'box', parentNode: animGroup,
        center: [0, (L.plinthH + L.frontPostH * 0.5) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.frontPostH * 0.5) * 0.5, L.plinthD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_awning_canopy', type: 'box', parentNode: animGroup,
        center: [0, L.canopyMidY, L.canopyMidZ],
        rot: [L.slopeAngle, 0, 0],
        halfExtents: [L.canopyW * 0.5, 0.12 * S, L.canopySlopeLen * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}