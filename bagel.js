// Asset: bagel | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan sliced vinyl-chibi bagel pickup with whipped cream cheese, deluxe lox/berry filling, seeds & deli board.

export const meta = {
    id: 'bagel',
    name: 'Artisan Cream Cheese Bagel',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['bagel', 'bakery', 'food', 'breakfast', 'cafe', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bagelFlavor: { type: 'select', group: 'style', default: 'everything', options: ['everything', 'sesame', 'poppy', 'blueberry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasServingBoard: { type: 'boolean', group: 'structure', default: true },
        hasDeluxeFilling: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Everything Lox Bagel', values: { bagelFlavor: 'everything', accentColor: '', plumpness: 1.0, hasServingBoard: true, hasDeluxeFilling: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Sesame Schmear', values: { bagelFlavor: 'sesame', accentColor: '', plumpness: 0.80, hasServingBoard: false, hasDeluxeFilling: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Deli Feast', values: { bagelFlavor: 'everything', accentColor: '', plumpness: 1.25, hasServingBoard: true, hasDeluxeFilling: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Late-Night Cafe Special', values: { bagelFlavor: 'poppy', accentColor: '#FF9E2C', plumpness: 1.05, hasServingBoard: true, hasDeluxeFilling: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blueberry Cream Bagel', values: { bagelFlavor: 'blueberry', accentColor: '#7C4DFF', plumpness: 1.10, hasServingBoard: false, hasDeluxeFilling: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['iced_matcha_latte', 'butter_croissant', 'espresso_cup_saucer', 'artisan_sourdough_loaf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bagelFlavor = pick(options.bagelFlavor, ['everything', 'sesame', 'poppy', 'blueberry'], 'everything');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.80, 1.25, 1.0);
    const hasServingBoard = options.hasServingBoard !== undefined ? Boolean(options.hasServingBoard) : true;
    const hasDeluxeFilling = options.hasDeluxeFilling !== undefined ? Boolean(options.hasDeluxeFilling) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ bagelFlavor, accentColor, plumpness, hasServingBoard, hasDeluxeFilling, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags
    });

    const FLAVORS = {
        everything: {
            crust: '#C97B3A', crumb: '#F4E3C1', cream: '#FFF7E8',
            filling: '#EE7352', accent: '#4FA65B', onion: '#9B3060',
            seedA: '#F5E4BC', seedB: '#2A2E37', flag: '#C93B4B', star: '#FF9E2C'
        },
        sesame: {
            crust: '#D48A42', crumb: '#F7E8CA', cream: '#FFF9EE',
            filling: '#F07D5A', accent: '#56A846', onion: '#A63A66',
            seedA: '#F6E7C1', seedB: '#DFB977', flag: '#2F6FD6', star: '#FFB347'
        },
        poppy: {
            crust: '#C47335', crumb: '#F3E1BE', cream: '#FFF6E5',
            filling: '#E8684A', accent: '#3B8C5A', onion: '#8E2B58',
            seedA: '#262A33', seedB: '#3A404D', flag: '#3B8C5A', star: '#FF9E2C'
        },
        blueberry: {
            crust: '#B87654', crumb: '#EDE0EC', cream: '#FFF5F8',
            filling: '#6A42B8', accent: '#3E4E9C', onion: '#C85A98',
            seedA: '#3D3B78', seedB: '#594894', flag: '#6A42B8', star: '#FF6EC7'
        }
    };
    const pal = FLAVORS[bagelFlavor] || FLAVORS.everything;
    const starHex = resolveHex(accentColor, pal.star);
    const fillHex = resolveHex(accentColor, pal.filling);

    const rBoard = 0.255 * S;
    const boardH = hasServingBoard ? 0.026 * S : 0;
    const baseY = hasServingBoard ? boardH - 0.002 * S : 0;
    const rRing = 0.106 * S;
    const rTube = 0.064 * S * plumpness;
    const rHole = Math.max(0.026 * S, rRing - rTube);
    const rOut = rRing + rTube;
    const hHalf = 0.052 * S * plumpness;
    const schmearH = 0.022 * S * plumpness;
    const fillH = hasDeluxeFilling ? 0.022 * S * plumpness : 0;
    const hTop = 0.062 * S * plumpness;
    const topBaseY = baseY + hHalf + schmearH + fillH - 0.005 * S;
    const totalH = topBaseY + hTop;

    const L = strictLayout({
        S, plumpness, hasServingBoard, hasDeluxeFilling,
        rBoard, boardH, baseY, rRing, rTube, rHole, rOut,
        hHalf, schmearH, fillH, hTop, topBaseY, totalH,
        centerY: totalH * 0.52,
        rSeed: 0.0075 * S
    });

    const matCrust = makeMat('mat_bagel_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.36, metalness: 0.02,
        clearcoat: 0.24, clearcoatRoughness: 0.32, aoMode: 'warm',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matCrumb = makeMat('mat_bagel_crumb', 'organic_skin', {
        color: pal.crumb, roughness: 0.88, metalness: 0.0,
        microKind: 'cork', normalScale: 0.65, aoMode: 'warm'
    });
    const matCream = makeMat('mat_cream_cheese', 'organic_skin', {
        color: pal.cream, roughness: 0.46, metalness: 0.0,
        clearcoat: 0.14, clearcoatRoughness: 0.42, aoMode: 'warm'
    });
    const matFilling = makeMat('mat_bagel_filling', 'organic_skin', {
        color: fillHex, roughness: 0.15, metalness: 0.04,
        clearcoat: 0.38, clearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matGarnish = makeMat('mat_bagel_garnish', 'organic_skin', {
        color: pal.accent, roughness: 0.26, metalness: 0.02, aoMode: 'warm'
    });
    const matOnion = makeMat('mat_bagel_onion', 'secondary_trim', {
        color: pal.onion, roughness: 0.22, metalness: 0.02, aoMode: 'warm'
    });
    const matSeedA = makeMat('mat_seed_primary', 'secondary_trim', {
        color: pal.seedA, roughness: 0.56, metalness: 0.0
    });
    const matSeedB = makeMat('mat_seed_secondary', 'secondary_trim', {
        color: pal.seedB, roughness: 0.42, metalness: 0.04
    });
    const matWood = makeMat('mat_serving_board', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matParchment = makeMat('mat_deli_parchment', 'cloth_accent', {
        color: '#F5ECDC', roughness: 0.86, metalness: 0.0, microKind: 'cloth'
    });
    const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPickWood = makeMat('mat_deli_pick', 'wood_natural', {
        color: '#D8B47C', roughness: 0.76, metalness: 0.0
    });
    const matFlag = makeMat('mat_deli_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.68, metalness: 0.0
    });
    const matStar = makeMat('mat_cafe_star', 'emissive_core', {
        color: starHex, roughness: 0.22, metalness: 0.35,
        emissive: starHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: starHex, dayEmissiveIntensity: 0.18,
        nightEmissive: starHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalFlag = makeCanvasDecal('decal_deli_flag', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(3, w * 0.025);
        ctx.fillRect(w * 0.06, h * 0.12, w * 0.88, h * 0.76);
        ctx.strokeRect(w * 0.06, h * 0.12, w * 0.88, h * 0.76);
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(h * 0.42)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.52, w * 0.74);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.0 });

    const decalStamp = makeCanvasDecal('decal_board_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.42;
        ctx.strokeStyle = '#4A2E18';
        ctx.lineWidth = Math.max(4, w * 0.04);
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#4A2E18';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DELI', cx, cy - h * 0.08, w * 0.56);
        ctx.font = `bold ${Math.round(h * 0.15)}px sans-serif`;
        ctx.fillText('1924', cx, cy + h * 0.14, w * 0.52);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.78, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = FLAVORS[applied.bagelFlavor] || FLAVORS.everything;
        const fCol = rHex(applied.accentColor, p.filling);
        const sCol = rHex(applied.accentColor, p.star);
        if (matByName.mat_bagel_crust) matByName.mat_bagel_crust.color.set(p.crust);
        if (matByName.mat_bagel_crumb) matByName.mat_bagel_crumb.color.set(p.crumb);
        if (matByName.mat_cream_cheese) matByName.mat_cream_cheese.color.set(p.cream);
        if (matByName.mat_bagel_filling) matByName.mat_bagel_filling.color.set(fCol);
        if (matByName.mat_bagel_garnish) matByName.mat_bagel_garnish.color.set(p.accent);
        if (matByName.mat_bagel_onion) matByName.mat_bagel_onion.color.set(p.onion);
        if (matByName.mat_seed_primary) matByName.mat_seed_primary.color.set(p.seedA);
        if (matByName.mat_seed_secondary) matByName.mat_seed_secondary.color.set(p.seedB);
        if (matByName.mat_deli_flag) matByName.mat_deli_flag.color.set(p.flag);
        if (matByName.mat_cafe_star) {
            matByName.mat_cafe_star.color.set(sCol);
            setDayEmissive(matByName.mat_cafe_star, sCol, 0.18);
            setNightEmissive(matByName.mat_cafe_star, sCol, 1.35);
        }
    });

    if (L.hasServingBoard) {
        const boardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBoard * 0.93, 0], [L.rBoard, L.boardH * 0.34],
            [L.rBoard, L.boardH * 0.84], [L.rBoard * 0.96, L.boardH],
            [L.rBoard * 0.86, L.boardH], [L.rBoard * 0.84, L.boardH - 0.005 * S],
            [0, L.boardH - 0.005 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('serving_board', boardGeo, matWood)));
        boardGeo.dispose();

        const handleW = 0.084 * S;
        const handleD = 0.145 * S;
        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleW, L.boardH * 0.78, handleD, 0.012 * S, 2, 2.3));
        const handleMesh = makeMesh('board_handle', handleGeo, matWood);
        handleMesh.position.set(0, L.boardH * 0.42, -(L.rBoard + handleD * 0.34));
        animGroup.add(handleMesh);
        handleGeo.dispose();

        mountSurfaceDecal('decal_board_stamp', handleMesh, decalStamp, [0.056 * S, 0.056 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.012 * S], conformToSurface: 'auto'
        });

        const gromGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.009 * S, 0], [0.016 * S, 0], [0.016 * S, L.boardH * 0.84],
            [0.009 * S, L.boardH * 0.84], [0.009 * S, 0]
        ], 12));
        const gromMesh = makeMesh('board_handle_grommet', gromGeo, matBrass);
        gromMesh.position.set(0, L.boardH * 0.02, -(L.rBoard + handleD * 0.68));
        animGroup.add(gromMesh);
        gromGeo.dispose();

        const parchGeo = makeRoundedBox(0.285 * S, 0.004 * S, 0.285 * S, 0.0018 * S, 1, 2.2);
        const parchMesh = makeMesh('deli_parchment', parchGeo, matParchment);
        parchMesh.position.set(0, L.boardH - 0.003 * S, 0);
        parchMesh.rotation.y = 0.38;
        animGroup.add(parchMesh);
        parchGeo.dispose();
    }

    const botCrustPts = [
        [L.rHole + 0.007 * S, L.baseY],
        [L.rRing, L.baseY],
        [L.rOut - 0.014 * S, L.baseY],
        [L.rOut - 0.003 * S, L.baseY + L.hHalf * 0.18],
        [L.rOut, L.baseY + L.hHalf * 0.48],
        [L.rOut - 0.002 * S, L.baseY + L.hHalf * 0.84],
        [L.rOut - 0.007 * S, L.baseY + L.hHalf],
        [L.rHole + 0.006 * S, L.baseY + L.hHalf],
        [L.rHole, L.baseY + L.hHalf * 0.64],
        [L.rHole + 0.002 * S, L.baseY + L.hHalf * 0.26],
        [L.rHole + 0.007 * S, L.baseY]
    ];
    const botCrustGeo = makeLatheProfile(botCrustPts, 24);
    animGroup.add(markNamedPart(makeMesh('bagel_bottom_crust', botCrustGeo, matCrust)));
    botCrustGeo.dispose();

    const botCrumbGeo = makeLatheProfile([
        [L.rHole + 0.009 * S, L.baseY + L.hHalf - 0.002 * S],
        [L.rOut - 0.009 * S, L.baseY + L.hHalf - 0.002 * S],
        [L.rOut - 0.010 * S, L.baseY + L.hHalf + 0.003 * S],
        [L.rHole + 0.010 * S, L.baseY + L.hHalf + 0.003 * S],
        [L.rHole + 0.009 * S, L.baseY + L.hHalf - 0.002 * S]
    ], 22);
    animGroup.add(makeMesh('bagel_bottom_crumb', botCrumbGeo, matCrumb));
    botCrumbGeo.dispose();

    const schY0 = L.baseY + L.hHalf - 0.001 * S;
    const schY1 = L.baseY + L.hHalf + L.schmearH;
    const schGeo = makeLatheProfile([
        [L.rHole + 0.004 * S, schY0],
        [L.rOut + 0.004 * S, schY0 + L.schmearH * 0.14],
        [L.rOut + 0.007 * S, schY0 + L.schmearH * 0.52],
        [L.rOut + 0.002 * S, schY1],
        [L.rHole + 0.003 * S, schY1],
        [L.rHole - 0.002 * S, schY0 + L.schmearH * 0.50],
        [L.rHole + 0.004 * S, schY0]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('cream_cheese_ring', schGeo, matCream)));
    schGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.18) * Math.PI + (rand() - 0.5) * 0.18;
        const dolGeo = makeSmoothBlob(0.026 * S * L.plumpness, {
            wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2, scaleX: 1.35, scaleY: 0.56, scaleZ: 1.05, seed: 11 + i * 7
        });
        const dol = makeMesh(`cream_cheese_dollop_${i + 1}`, dolGeo, matCream);
        dol.position.set(Math.cos(ang) * (L.rOut - 0.004 * S), schY0 + L.schmearH * 0.54, Math.sin(ang) * (L.rOut - 0.004 * S));
        dol.rotation.set((rand() - 0.5) * 0.08, -ang, (rand() - 0.5) * 0.08);
        animGroup.add(dol);
        dolGeo.dispose();
    }

    if (L.hasDeluxeFilling) {
        const fillMidY = schY1 + L.fillH * 0.42;
        for (let i = 0; i < 3; i++) {
            const baseAng = (i * (Math.PI * 2) / 3) + 0.25;
            const ribbonPts = [];
            for (let k = 0; k <= 6; k++) {
                const u = k / 6;
                const a = baseAng + (u - 0.5) * 1.45;
                const rWave = L.rOut - 0.012 * S + Math.sin(u * Math.PI * 2.0) * 0.018 * S;
                const yWave = fillMidY + Math.cos(u * Math.PI * 2.0) * 0.005 * S;
                ribbonPts.push([Math.cos(a) * rWave, yWave, Math.sin(a) * rWave]);
            }
            const sliceGeo = makeTaperedTube(ribbonPts, 0.024 * S * L.plumpness, 12, 6, {
                profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0]
            });
            animGroup.add(markNamedPart(makeMesh(`filling_slice_${i + 1}`, sliceGeo, matFilling)));
            sliceGeo.dispose();
        }

        const isBerry = bagelFlavor === 'blueberry';
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.42) * Math.PI + (rand() - 0.5) * 0.14;
            const rPos = L.rOut - 0.008 * S;
            const accGeo = isBerry
                ? makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.0, scaleY: 0.88, seed: 31 + i })
                : makeLatheProfile([
                    [0, -0.004 * S], [0.030 * S, -0.004 * S], [0.032 * S, 0],
                    [0.030 * S, 0.004 * S], [0, 0.004 * S]
                ], 14);
            const accMesh = makeMesh(`filling_accent_${i + 1}`, accGeo, matGarnish);
            accMesh.position.set(Math.cos(a) * rPos, fillMidY + 0.004 * S, Math.sin(a) * rPos);
            accMesh.rotation.set((rand() - 0.5) * 0.12, a, (rand() - 0.5) * 0.12);
            animGroup.add(accMesh);
            accGeo.dispose();
        }

        for (let i = 0; i < 2; i++) {
            const a = i * Math.PI + 0.85;
            const ringPts = [];
            const rO = 0.034 * S;
            for (let k = 0; k < 10; k++) {
                const th = (k / 10) * Math.PI * 2;
                ringPts.push([Math.cos(th) * rO, 0, Math.sin(th) * rO]);
            }
            const onionGeo = makeTaperedTube(ringPts, 0.0042 * S, 12, 6, { closed: true, profile: 'round' });
            const onionMesh = makeMesh(`onion_ring_${i + 1}`, onionGeo, matOnion);
            onionMesh.position.set(Math.cos(a) * (L.rOut - 0.014 * S), fillMidY + 0.008 * S, Math.sin(a) * (L.rOut - 0.014 * S));
            onionMesh.rotation.set(0.06 * (i === 0 ? 1 : -1), a, 0.05);
            animGroup.add(onionMesh);
            onionGeo.dispose();
        }

        const caperGeo = makeSmoothBlob(0.0072 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.4, seed: 53 });
        for (let i = 0; i < 5; i++) {
            const a = (i * 0.4 + 0.10) * Math.PI;
            const cap = makeMesh(`caper_garnish_${i + 1}`, caperGeo, matGarnish);
            cap.position.set(Math.cos(a) * (L.rOut + 0.001 * S), schY0 + L.schmearH * 0.72, Math.sin(a) * (L.rOut + 0.001 * S));
            animGroup.add(cap);
        }
        caperGeo.dispose();
    }

    const topBunOffset = makeGroup('top_bun_offset');
    topBunOffset.position.set(0, L.topBaseY, 0);
    topBunOffset.rotation.set(0.042, 0.16, -0.034);
    animGroup.add(topBunOffset);

    const evalTopArch = (phi) => [
        L.rRing + L.rTube * Math.cos(phi),
        L.hTop * Math.pow(Math.sin(phi), 0.78)
    ];

    const topCrustPts = [[L.rHole, 0], [L.rOut, 0]];
    for (let k = 1; k <= 8; k++) {
        topCrustPts.push(evalTopArch((k / 8) * Math.PI));
    }
    const topCrustGeo = makeLatheProfile(topCrustPts, 24);
    topBunOffset.add(markNamedPart(makeMesh('bagel_top_crust', topCrustGeo, matCrust)));
    topCrustGeo.dispose();

    const topCrumbGeo = makeLatheProfile([
        [L.rHole + 0.010 * S, -0.002 * S],
        [L.rOut - 0.010 * S, -0.002 * S],
        [L.rOut - 0.009 * S, 0.003 * S],
        [L.rHole + 0.009 * S, 0.003 * S],
        [L.rHole + 0.010 * S, -0.002 * S]
    ], 20);
    topBunOffset.add(makeMesh('bagel_top_crumb', topCrumbGeo, matCrumb));
    topCrumbGeo.dispose();

    const seedGeoA = makeSmoothBlob(L.rSeed, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.0, scaleX: 1.45, scaleY: 0.55, scaleZ: 0.92, seed: 71 });
    const seedGeoB = makeSmoothBlob(L.rSeed * 0.78, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.2, scaleX: 1.10, scaleY: 0.70, scaleZ: 1.10, seed: 89 });
    for (let i = 0; i < 14; i++) {
        const az = (i / 14) * Math.PI * 2 + (rand() - 0.5) * 0.18;
        const phi = (0.28 + (i % 3) * 0.20 + (rand() - 0.5) * 0.06) * Math.PI;
        const [rSurf, ySurf] = evalTopArch(phi);
        const useA = bagelFlavor === 'sesame' ? true : (bagelFlavor === 'poppy' ? false : i % 2 === 0);
        const seedMesh = makeMesh(`bagel_seed_${i + 1}`, useA ? seedGeoA : seedGeoB, useA ? matSeedA : matSeedB);
        seedMesh.position.set(Math.cos(az) * rSurf, ySurf - 0.0018 * S, Math.sin(az) * rSurf);
        const tilt = (0.5 * Math.PI - phi) * 0.65;
        seedMesh.rotation.set(Math.sin(az) * tilt, -az + (rand() - 0.5) * 0.8, -Math.cos(az) * tilt);
        topBunOffset.add(seedMesh);
    }
    seedGeoA.dispose();
    seedGeoB.dispose();

    const pickGroup = makeGroup('deli_pick_assembly');
    const [rPick, yPick] = evalTopArch(0.46 * Math.PI);
    const pickAz = 0.62 * Math.PI;
    pickGroup.position.set(Math.cos(pickAz) * rPick, yPick - 0.010 * S, Math.sin(pickAz) * rPick);
    pickGroup.rotation.set(0.08, -0.25, 0.12);
    topBunOffset.add(pickGroup);

    const pickShaftGeo = makeLatheProfile([
        [0, -0.042 * S], [0.0042 * S, -0.036 * S], [0.0045 * S, 0.082 * S], [0, 0.086 * S]
    ], 10);
    pickGroup.add(markNamedPart(makeMesh('deli_pick_shaft', pickShaftGeo, matPickWood)));
    pickShaftGeo.dispose();

    const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066 * S, 0.034 * S, 0.006 * S, 0.002 * S, 1, 2.2));
    const flagMesh = makeMesh('deli_pick_flag', flagGeo, matFlag);
    flagMesh.position.set(0.032 * S, 0.056 * S, 0);
    pickGroup.add(flagMesh);
    flagGeo.dispose();

    mountSurfaceDecal('decal_pick_flag', flagMesh, decalFlag, [0.056 * S, 0.026 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
    const starMesh = makeMesh('deli_pick_star', starGeo, matStar);
    starMesh.position.set(0, 0.094 * S, 0);
    starMesh.scale.set(1.0, 1.15, 0.72);
    pickGroup.add(markNamedPart(starMesh));
    starGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bagel_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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