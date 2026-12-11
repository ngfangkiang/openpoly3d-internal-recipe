// Asset: club_sandwich | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'club_sandwich',
    name: 'Triple-Decker Club Sandwich',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'sandwich', 'club_sandwich', 'deli', 'cafe', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        breadStyle: { type: 'select', group: 'style', default: 'toasted_brioche', options: ['toasted_brioche', 'artisan_rye', 'sesame_sourdough'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        layerCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 3, step: 1 },
        hasPlatterAndSides: { type: 'boolean', group: 'structure', default: true },
        hasSkewers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Triple-Decker', values: { breadStyle: 'toasted_brioche', accentColor: '', layerCount: 3, hasPlatterAndSides: true, hasSkewers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quick Deli Stack', values: { breadStyle: 'artisan_rye', accentColor: '', layerCount: 2, hasPlatterAndSides: false, hasSkewers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Bistro Platter', values: { breadStyle: 'sesame_sourdough', accentColor: '', layerCount: 3, hasPlatterAndSides: true, hasSkewers: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Late-Night Diner Special', values: { breadStyle: 'toasted_brioche', accentColor: '#FF9E2C', layerCount: 3, hasPlatterAndSides: true, hasSkewers: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Skewered Rye Double', values: { breadStyle: 'artisan_rye', accentColor: '#C93B4B', layerCount: 2, hasPlatterAndSides: false, hasSkewers: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['glazed_berry_donut', 'artisan_ramen_bowl', 'golden_croissant_plate', 'iced_matcha_latte'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const breadStyle = pick(options.breadStyle, ['toasted_brioche', 'artisan_rye', 'sesame_sourdough'], 'toasted_brioche');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const layerCount = clampInt(options.layerCount, 2, 3, 3);
    const hasPlatterAndSides = options.hasPlatterAndSides !== undefined ? Boolean(options.hasPlatterAndSides) : true;
    const hasSkewers = options.hasSkewers !== undefined ? Boolean(options.hasSkewers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ breadStyle, accentColor, layerCount, hasPlatterAndSides, hasSkewers, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        toasted_brioche: { crumb: '#F2D091', crust: '#A86428', ceramic: '#FFF6E8', rimAccent: '#C93B4B', sauce: '#D93829' },
        artisan_rye: { crumb: '#C99B67', crust: '#6B3E1E', ceramic: '#F2EFE9', rimAccent: '#3B8C5A', sauce: '#E5A93C' },
        sesame_sourdough: { crumb: '#EAD6B3', crust: '#945B2A', ceramic: '#F7F3EC', rimAccent: '#2F6FD6', sauce: '#D93829' }
    };
    const pal = PALETTES[breadStyle] || PALETTES.toasted_brioche;
    const rimHex = resolveHex(accentColor, pal.rimAccent);
    const warmGlowHex = resolveHex(accentColor, '#FF9E2C');

    const sliceH = 0.018 * S;
    const deckH = 0.026 * S;
    const stackTotalH = layerCount * sliceH + (layerCount - 1) * deckH;
    const platterFloorY = hasPlatterAndSides ? 0.018 * S : 0;

    const L = strictLayout({
        S,
        layerCount,
        triLeg: 0.145 * S,
        sliceH,
        deckH,
        stackTotalH,
        baseY: platterFloorY,
        rPlatter: 0.215 * S,
        rPlatterInner: 0.176 * S,
        platterRimH: 0.032 * S,
        rOlive: 0.015 * S,
        rCherry: 0.013 * S,
        rPick: 0.0028 * S,
        rRamekin: 0.036 * S,
        ramekinH: 0.028 * S
    });

    const matCrumb = makeMat('mat_bread_crumb', 'organic_skin', {
        color: pal.crumb, roughness: 0.80, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.45
    });
    const matCrust = makeMat('mat_bread_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.76, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.55
    });
    const matLettuce = makeMat('mat_lettuce_leaf', 'organic_skin', {
        color: '#58AE44', roughness: 0.36, metalness: 0.0, aoMode: 'warm', microKind: 'cloth_fold', normalScale: 0.30
    });
    const matTurkey = makeMat('mat_roast_turkey', 'organic_skin', {
        color: '#E9C49E', roughness: 0.48, metalness: 0.0, aoMode: 'warm'
    });
    const matTomato = makeMat('mat_tomato_slice', 'organic_skin', {
        color: '#DC3428', roughness: 0.14, metalness: 0.04, aoMode: 'warm'
    });
    const matCheese = makeMat('mat_cheddar_cheese', 'organic_skin', {
        color: '#F5A623', roughness: 0.22, metalness: 0.02, aoMode: 'warm'
    });
    const matBacon = makeMat('mat_crispy_bacon', 'organic_skin', {
        color: '#8E3224', roughness: 0.26, metalness: 0.04, aoMode: 'warm'
    });
    const matMayo = makeMat('mat_mayo_glaze', 'organic_skin', {
        color: '#FFF8EB', roughness: 0.16, metalness: 0.02, aoMode: 'warm'
    });
    const matOlive = makeMat('mat_green_olive', 'organic_skin', {
        color: '#6E9428', roughness: 0.14, metalness: 0.04, aoMode: 'warm'
    });
    const matPickle = makeMat('mat_dill_pickle', 'organic_skin', {
        color: '#4B8B3B', roughness: 0.24, metalness: 0.02, aoMode: 'warm'
    });
    const matFries = makeMat('mat_golden_fries', 'organic_skin', {
        color: '#E7A83A', roughness: 0.68, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.35
    });
    const matBamboo = makeMat('mat_bamboo_skewer', 'wood_natural', {
        color: '#C79B5E', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matCeramic = makeMat('mat_ceramic_platter', 'primary_surface', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06, aoMode: 'warm'
    });
    const matCeramicRim = makeMat('mat_ceramic_rim', 'secondary_trim', {
        color: rimHex, roughness: 0.18, metalness: 0.08, aoMode: 'warm'
    });
    const matSauce = makeMat('mat_dip_sauce', 'organic_skin', {
        color: pal.sauce, roughness: 0.12, metalness: 0.04, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_deli_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWarmGlow = makeMat('mat_warm_accent', 'emissive_core', {
        color: warmGlowHex, roughness: 0.16, metalness: 0.12,
        emissive: warmGlowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: warmGlowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: warmGlowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDeliPaper = makeCanvasDecal('mat_deli_paper_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF9EE';
        ctx.fillRect(0, 0, w, h);
        const cells = 12;
        const step = w / cells;
        ctx.fillStyle = rimHex;
        ctx.globalAlpha = 0.28;
        for (let r = 0; r < cells; r++) {
            for (let c = 0; c < cells; c++) {
                if ((r + c) % 2 === 0) ctx.fillRect(c * step, r * step, step, step);
            }
        }
        ctx.globalAlpha = 0.75;
        ctx.strokeStyle = rimHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 0.90;
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 24px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DELI CLUB', w * 0.5, h * 0.90, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.84, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.breadStyle] || PALETTES.toasted_brioche;
        const rColor = rHex(applied.accentColor, p.rimAccent);
        const gColor = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_bread_crumb) matByName.mat_bread_crumb.color.set(p.crumb);
        if (matByName.mat_bread_crust) matByName.mat_bread_crust.color.set(p.crust);
        if (matByName.mat_ceramic_platter) matByName.mat_ceramic_platter.color.set(p.ceramic);
        if (matByName.mat_ceramic_rim) matByName.mat_ceramic_rim.color.set(rColor);
        if (matByName.mat_dip_sauce) matByName.mat_dip_sauce.color.set(p.sauce);
        if (matByName.mat_warm_accent) {
            matByName.mat_warm_accent.color.set(gColor);
            setDayEmissive(matByName.mat_warm_accent, gColor, 0.12);
            setNightEmissive(matByName.mat_warm_accent, gColor, 1.25);
        }
    });

    // Right-isosceles triangle centered on centroid; hypotenuse faces +Z (appetizing cut face)
    const triHalfHyp = L.triLeg * Math.SQRT1_2;
    const triDepth = L.triLeg * Math.SQRT1_2;
    const triPts = [
        [-triHalfHyp, triDepth * 0.34],
        [triHalfHyp, triDepth * 0.34],
        [0, -triDepth * 0.66]
    ];

    const sliceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(triPts, L.sliceH * 0.78, 0.0022 * S, {
        axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2
    }));
    const crustLegLGeo = makeTaperedTube([
        [-triHalfHyp * 0.94, 0, triDepth * 0.31],
        [-triHalfHyp * 0.46, 0, -triDepth * 0.17],
        [0, 0, -triDepth * 0.64]
    ], 0.0098 * S, 10, 7, { profile: 'd_trim', aspect: 1.05, normalHint: [0, 1, 0] });
    const crustLegRGeo = makeTaperedTube([
        [0, 0, -triDepth * 0.64],
        [triHalfHyp * 0.46, 0, -triDepth * 0.17],
        [triHalfHyp * 0.94, 0, triDepth * 0.31]
    ], 0.0098 * S, 10, 7, { profile: 'd_trim', aspect: 1.05, normalHint: [0, 1, 0] });

    const cheesePts = [
        [-triHalfHyp * 1.02, triDepth * 0.40],
        [triHalfHyp * 0.98, triDepth * 0.36],
        [0.006 * S, -triDepth * 0.60]
    ];
    const cheeseGeo = makeBeveledExtrude(cheesePts, 0.0048 * S, 0.0012 * S, {
        axis: 'y', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 1
    });

    const tomatoGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.036 * S, 0.003 * S], [0.035 * S, 0.007 * S], [0.030 * S, 0.0085 * S], [0, 0.0085 * S]
    ], 14);
    const turkeyGeo = makeRoundedBox(0.088 * S, 0.0075 * S, 0.068 * S, 0.0035 * S, 2, 2.4);
    const mayoGeo = makeTaperedTube([
        [-triHalfHyp * 0.72, 0, triDepth * 0.31],
        [-triHalfHyp * 0.22, 0.001 * S, triDepth * 0.33],
        [triHalfHyp * 0.24, -0.0005 * S, triDepth * 0.32],
        [triHalfHyp * 0.70, 0, triDepth * 0.30]
    ], 0.0042 * S, 10, 6, { profile: 'round' });
    const baconGeo = makeTaperedTube([
        [-0.058 * S, 0, 0.012 * S],
        [-0.020 * S, 0.0038 * S, 0.022 * S],
        [0.022 * S, -0.0025 * S, 0.018 * S],
        [0.062 * S, 0.0022 * S, 0.026 * S]
    ], 0.0055 * S, 12, 6, { profile: 'ribbon', aspect: 2.4, normalHint: [0, 1, 0] });

    const oliveGeo = makeSmoothBlob(L.rOlive, { wSeg: 12, hSeg: 10, amp: 0.05, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.92, seed: 11 });
    const pimentoGeo = new THREE.SphereGeometry(L.rOlive * 0.34, 8, 6);
    const cherryGeo = makeSmoothBlob(L.rCherry, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.05, scaleY: 0.94, scaleZ: 1.05, seed: 23 });
    const brassBeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.0068 * S, 0.002 * S], [0.0082 * S, 0.006 * S], [0.0052 * S, 0.010 * S], [0, 0.011 * S]
    ], 12));

    const buildSandwichHalf = (idx, posX, posZ, rotY) => {
        const halfGroup = makeGroup(`club_half_${idx}`);
        halfGroup.position.set(posX, L.baseY, posZ);
        halfGroup.rotation.y = rotY;
        animGroup.add(halfGroup);

        let curY = L.sliceH * 0.5;

        for (let s = 0; s < L.layerCount; s++) {
            const slice = makeMesh(`club_h${idx}_bread_${s + 1}`, sliceGeo, matCrumb);
            slice.position.set(0, curY, 0);
            slice.rotation.y = (rand() - 0.5) * 0.04;
            halfGroup.add(s === 0 && idx === 1 ? markNamedPart(slice) : slice);

            const crustL = makeMesh(`club_h${idx}_crust_l_${s + 1}`, crustLegLGeo, matCrust);
            crustL.position.set(0, curY, 0);
            crustL.rotation.y = slice.rotation.y;
            halfGroup.add(crustL);

            const crustR = makeMesh(`club_h${idx}_crust_r_${s + 1}`, crustLegRGeo, matCrust);
            crustR.position.set(0, curY, 0);
            crustR.rotation.y = slice.rotation.y;
            halfGroup.add(crustR);

            if (s < L.layerCount - 1) {
                const deckBaseY = curY + L.sliceH * 0.48;

                // Mayo ribbon along cut face
                const mayo = makeMesh(`club_h${idx}_mayo_${s + 1}`, mayoGeo, matMayo);
                mayo.position.set(0, deckBaseY + 0.002 * S, 0);
                halfGroup.add(mayo);

                // Ruffled lettuce leaf lobes peeking out
                const lettuceGeo = makeSmoothBlob(0.052 * S, {
                    wSeg: 12, hSeg: 8, amp: 0.22, freq: 3.4,
                    scaleX: 1.55, scaleY: 0.14, scaleZ: 1.12, seed: 30 + idx * 7 + s * 3
                });
                const lettuce = makeMesh(`club_h${idx}_lettuce_${s + 1}`, lettuceGeo, matLettuce);
                lettuce.position.set(0, deckBaseY + 0.005 * S, 0.006 * S);
                lettuce.rotation.y = (rand() - 0.5) * 0.12;
                halfGroup.add(lettuce);
                lettuceGeo.dispose();

                if (s === 0) {
                    // Lower deck: Roast turkey + ruby tomato slices
                    for (const [ti, tx, tz, tr] of [[1, -0.026, 0.006, 0.16], [2, 0.026, 0.002, -0.18]]) {
                        const turk = makeMesh(`club_h${idx}_turkey_${ti}`, turkeyGeo, matTurkey);
                        turk.position.set(tx * S, deckBaseY + 0.011 * S + (ti - 1) * 0.003 * S, tz * S);
                        turk.rotation.set((rand() - 0.5) * 0.04, tr, (rand() - 0.5) * 0.04);
                        halfGroup.add(turk);
                    }
                    for (const [ti, tx, tz] of [[1, -0.032, 0.022], [2, 0.030, 0.020]]) {
                        const tom = makeMesh(`club_h${idx}_tomato_${ti}`, tomatoGeo, matTomato);
                        tom.position.set(tx * S, deckBaseY + 0.017 * S, tz * S);
                        tom.rotation.z = (rand() - 0.5) * 0.06;
                        halfGroup.add(tom);
                    }
                } else {
                    // Upper deck: Melted cheddar + wavy crispy bacon strips
                    const cheese = makeMesh(`club_h${idx}_cheese`, cheeseGeo, matCheese);
                    cheese.position.set(0, deckBaseY + 0.010 * S, 0.004 * S);
                    cheese.rotation.y = (idx === 1 ? 0.09 : -0.09);
                    halfGroup.add(cheese);

                    for (const [bi, bz, bry] of [[1, 0.014, 0.08], [2, -0.014, -0.10]]) {
                        const bacon = makeMesh(`club_h${idx}_bacon_${bi}`, baconGeo, matBacon);
                        bacon.position.set(0, deckBaseY + 0.018 * S + (bi - 1) * 0.002 * S, bz * S);
                        bacon.rotation.y = bry;
                        halfGroup.add(bacon);
                    }
                }
            }
            curY += L.sliceH + L.deckH;
        }

        if (hasSkewers) {
            const tiltZ = idx === 1 ? 0.08 : -0.08;
            const skewerTopY = L.stackTotalH + 0.064 * S;
            const skewerGeo = makeTaperedTube([
                [0, L.sliceH * 0.4, -0.008 * S],
                [Math.sin(tiltZ) * skewerTopY, skewerTopY, -0.008 * S]
            ], [L.rPick * 0.7, L.rPick], 8, 6);
            halfGroup.add(markNamedPart(makeMesh(`club_h${idx}_skewer_stick`, skewerGeo, matBamboo)));
            skewerGeo.dispose();

            const tipX = Math.sin(tiltZ) * (L.stackTotalH + 0.030 * S);
            const cherry = makeMesh(`club_h${idx}_skewer_cherry`, cherryGeo, matTomato);
            cherry.position.set(tipX * 0.85, L.stackTotalH + 0.016 * S, -0.008 * S);
            halfGroup.add(cherry);

            const olive = makeMesh(`club_h${idx}_skewer_olive`, oliveGeo, matOlive);
            olive.position.set(tipX * 1.15, L.stackTotalH + 0.041 * S, -0.008 * S);
            olive.rotation.set(0.14, idx * 0.6, tiltZ);
            halfGroup.add(olive);

            const pim = makeMesh(`club_h${idx}_olive_pimento`, pimentoGeo, matTomato);
            pim.position.set(tipX * 1.15, L.stackTotalH + 0.041 * S + L.rOlive * 0.85, -0.008 * S + 0.002 * S);
            halfGroup.add(pim);

            const finial = makeMesh(`club_h${idx}_skewer_finial`, brassBeadGeo, matWarmGlow);
            finial.position.set(Math.sin(tiltZ) * (skewerTopY - 0.004 * S), skewerTopY - 0.004 * S, -0.008 * S);
            halfGroup.add(finial);
        }
    };

    buildSandwichHalf(1, -0.072 * S, 0.018 * S, 0.24);
    buildSandwichHalf(2, 0.072 * S, 0.010 * S, -0.26);

    if (hasPlatterAndSides) {
        const platterGeo = makeLatheProfile([
            [0, 0],
            [L.rPlatter * 0.68, 0],
            [L.rPlatter * 0.72, 0.008 * S],
            [L.rPlatter * 0.96, 0.016 * S],
            [L.rPlatter, L.platterRimH],
            [L.rPlatter * 0.94, L.platterRimH + 0.003 * S],
            [L.rPlatterInner, L.baseY],
            [0, L.baseY]
        ], 28);
        const platterMesh = markNamedPart(makeMesh('club_ceramic_platter', platterGeo, matCeramic));
        animGroup.add(platterMesh);
        platterGeo.dispose();

        const rimBandGeo = makeLatheProfile([
            [L.rPlatter * 0.935, L.platterRimH - 0.001 * S],
            [L.rPlatter * 1.004, L.platterRimH - 0.001 * S],
            [L.rPlatter * 1.004, L.platterRimH + 0.004 * S],
            [L.rPlatter * 0.935, L.platterRimH + 0.004 * S]
        ], 28);
        animGroup.add(makeMesh('club_platter_rim_stripe', rimBandGeo, matCeramicRim));
        rimBandGeo.dispose();

        // Recessed flat well pad to host the circular checkered deli paper decal flush on the platter floor
        const wellPadGeo = makeLatheProfile([
            [0, L.baseY - 0.006 * S],
            [L.rPlatterInner * 0.94, L.baseY - 0.006 * S],
            [L.rPlatterInner * 0.94, L.baseY + 0.0008 * S],
            [0, L.baseY + 0.0008 * S]
        ], 24);
        const wellPad = makeMesh('club_platter_well_pad', wellPadGeo, matCeramic);
        animGroup.add(wellPad);
        wellPadGeo.dispose();

        mountSurfaceDecal('club_deli_paper', wellPad, matDeliPaper, [L.rPlatterInner * 1.66, L.rPlatterInner * 1.66], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0042, parent: animGroup
        });

        // Crisp dill pickle spear at front-right
        const pickleGeo = makeTaperedTube([
            [-0.048 * S, 0, 0.004 * S],
            [0, 0.003 * S, -0.002 * S],
            [0.048 * S, 0, 0.003 * S]
        ], [0.008 * S, 0.014 * S, 0.009 * S], 10, 8, { profile: 'd_trim', aspect: 1.1, normalHint: [0, 1, 0] });
        const pickleMesh = markNamedPart(makeMesh('club_pickle_spear', pickleGeo, matPickle));
        pickleMesh.position.set(0.068 * S, L.baseY + 0.009 * S, 0.118 * S);
        pickleMesh.rotation.set(0, -0.45, 0.08);
        animGroup.add(pickleMesh);
        pickleGeo.dispose();

        // Ceramic dipping ramekin at back-left (for rich back_34 & top_down interest)
        const ramekinGeo = makeLatheProfile([
            [0, 0], [L.rRamekin * 0.80, 0], [L.rRamekin, L.ramekinH],
            [L.rRamekin * 0.84, L.ramekinH], [L.rRamekin * 0.74, 0.006 * S], [0, 0.006 * S]
        ], 18);
        const ramekin = markNamedPart(makeMesh('club_sauce_ramekin', ramekinGeo, matCeramic));
        ramekin.position.set(-0.088 * S, L.baseY - 0.002 * S, -0.098 * S);
        animGroup.add(ramekin);
        ramekinGeo.dispose();

        const sauceFillGeo = makeLatheProfile([
            [0, 0.008 * S], [L.rRamekin * 0.76, 0.008 * S],
            [L.rRamekin * 0.80, L.ramekinH * 0.82], [0, L.ramekinH * 0.88]
        ], 14);
        const sauceFill = makeMesh('club_ramekin_sauce', sauceFillGeo, matSauce);
        sauceFill.position.copy(ramekin.position);
        animGroup.add(sauceFill);
        sauceFillGeo.dispose();

        // Golden fries fanned at back-right
        const fryGeo = makeRoundedBox(0.011 * S, 0.010 * S, 0.072 * S, 0.0025 * S, 1, 2.4);
        const fryPlacements = [
            [0.048, 0.005, -0.105, 0.04, 0.35, 0.05],
            [0.068, 0.006, -0.098, 0.08, 0.12, -0.04],
            [0.086, 0.005, -0.092, -0.04, -0.18, 0.06],
            [0.060, 0.014, -0.102, 0.18, 0.52, 0.12],
            [0.078, 0.014, -0.096, -0.14, -0.38, -0.10]
        ];
        for (let fi = 0; fi < fryPlacements.length; fi++) {
            const [fx, fy, fz, rx, ry, rz] = fryPlacements[fi];
            const fry = makeMesh(`club_side_fry_${fi + 1}`, fryGeo, matFries);
            fry.position.set(fx * S, L.baseY + fy * S, fz * S);
            fry.rotation.set(rx, ry, rz);
            animGroup.add(fry);
        }
        fryGeo.dispose();

        // Brass bistro table-order tag clipped to front-left rim (subtle night glow accent)
        const tagFrame = makeMesh('club_bistro_tag_frame', makeRoundedBox(0.036 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.4), matBrass);
        tagFrame.position.set(-0.085 * S, L.baseY + 0.008 * S, 0.132 * S);
        tagFrame.rotation.set(-0.22, 0.42, 0);
        animGroup.add(tagFrame);

        const tagGem = makeMesh('club_bistro_tag_glow', new THREE.SphereGeometry(0.0045 * S, 8, 6), matWarmGlow);
        tagGem.position.set(-0.085 * S, L.baseY + 0.011 * S, 0.136 * S);
        animGroup.add(tagGem);
    }

    sliceGeo.dispose();
    crustLegLGeo.dispose();
    crustLegRGeo.dispose();
    cheeseGeo.dispose();
    tomatoGeo.dispose();
    turkeyGeo.dispose();
    mayoGeo.dispose();
    baconGeo.dispose();
    oliveGeo.dispose();
    pimentoGeo.dispose();
    cherryGeo.dispose();
    brassBeadGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.baseY + L.stackTotalH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_club_sandwich_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}