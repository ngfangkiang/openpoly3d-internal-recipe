// Asset: frosted_fruit_popsicle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'frosted_fruit_popsicle',
    name: 'Frosted Fruit Popsicle',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['popsicle', 'ice_pop', 'food', 'dessert', 'summer', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'berry_cream', options: ['berry_cream', 'mango_lime', 'melon_soda', 'choco_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        layerCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 3, step: 1 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.34, step: 0.02 },
        hasToppingAndDrips: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Berry Cream Swirl', values: { flavor: 'berry_cream', accentColor: '', layerCount: 3, bodyHeight: 0.28, hasToppingAndDrips: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Mango Pop', values: { flavor: 'mango_lime', accentColor: '', layerCount: 2, bodyHeight: 0.22, hasToppingAndDrips: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Jumbo Choco Mint', values: { flavor: 'choco_mint', accentColor: '', layerCount: 3, bodyHeight: 0.34, hasToppingAndDrips: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Frosty Melon Glow', values: { flavor: 'melon_soda', accentColor: '#00E5FF', layerCount: 3, bodyHeight: 0.30, hasToppingAndDrips: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Twin Berry', values: { flavor: 'berry_cream', accentColor: '#FF3B6B', layerCount: 2, bodyHeight: 0.26, hasToppingAndDrips: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['strawberry_soft_serve', 'glazed_berry_donut', 'chilled_melon_soda', 'waffle_ice_cream_sandwich'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['berry_cream', 'mango_lime', 'melon_soda', 'choco_mint'], 'berry_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const layerCount = clampInt(options.layerCount, 2, 3, 3);
    const bodyHeight = clamp(options.bodyHeight, 0.22, 0.34, 0.28);
    const hasToppingAndDrips = options.hasToppingAndDrips !== undefined ? Boolean(options.hasToppingAndDrips) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, layerCount, bodyHeight, hasToppingAndDrips, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        berry_cream: { bot: '#E94F6F', mid: '#FFF4E2', top: '#FF7FA0', glaze: '#5A3222', chunk: '#C92A49', sprA: '#FFD166', sprB: '#70E4EF', collar: '#FFF6E5', glow: '#FF70A6' },
        mango_lime:  { bot: '#65C466', mid: '#FFF5CC', top: '#FFA726', glaze: '#FF7043', chunk: '#E65100', sprA: '#FFF176', sprB: '#81C784', collar: '#FDF7E7', glow: '#FFD54F' },
        melon_soda:  { bot: '#3BB273', mid: '#E8FFF2', top: '#63D496', glaze: '#2FA4D7', chunk: '#1F7A4D', sprA: '#FFE066', sprB: '#FF6B9D', collar: '#EDF9F5', glow: '#00E5FF' },
        choco_mint:  { bot: '#5ED4B0', mid: '#F4EFE6', top: '#80E5C6', glaze: '#4B2B1E', chunk: '#3A2116', sprA: '#FF9EBB', sprB: '#FFE082', collar: '#F5EDE0', glow: '#64FFDA' }
    };
    const pal = PALETTES[flavor] || PALETTES.berry_cream;
    const glowHex = resolveHex(accentColor, pal.glow);

    const stickVisibleH = 0.145 * S;
    const stickEmbed = 0.036 * S;
    const bodyH = bodyHeight * S;
    const bodyW = 0.168 * S;
    const bodyD = 0.072 * S;
    const archH = bodyH * 0.42;
    const flatH = bodyH - archH;
    const L = strictLayout({
        S,
        layerCount,
        hasToppingAndDrips,
        stickW: 0.044 * S,
        stickD: 0.015 * S,
        stickVisibleH,
        stickH: stickVisibleH + stickEmbed,
        bodyBotY: stickVisibleH,
        bodyW,
        bodyH,
        bodyD,
        archH,
        flatH,
        bodyTopY: stickVisibleH + bodyH,
        bodyCenterY: stickVisibleH + bodyH * 0.5,
        rEdge: 0.014 * S,
        bevelArch: 0.014 * S,
        starX: bodyW * 0.34,
        starY: stickVisibleH + bodyH * 0.80,
        starZ: bodyD * 0.5 + 0.012 * S
    });

    const matWood = makeMat('mat_stick_wood', 'wood_natural', { color: '#D4A874', roughness: 0.80, metalness: 0.0, microKind: 'wood' });
    const matPaper = makeMat('mat_paper_collar', 'cloth_accent', { color: pal.collar, roughness: 0.84, metalness: 0.0, microKind: 'cloth' });
    const matIceBot = makeMat('mat_ice_bot', 'organic_skin', { color: pal.bot, roughness: 0.44, metalness: 0.02, aoMode: 'warm' });
    const matIceMid = makeMat('mat_ice_mid', 'secondary_trim', { color: pal.mid, roughness: 0.48, metalness: 0.02, aoMode: 'warm' });
    const matIceTop = makeMat('mat_ice_top', 'organic_skin', { color: pal.top, roughness: 0.42, metalness: 0.02, aoMode: 'warm' });
    const matGlaze = makeMat('mat_glaze_dip', 'primary_surface', {
        color: pal.glaze, roughness: 0.14, metalness: 0.06,
        clearcoat: 0.85, clearcoatRoughness: 0.12
    });
    const matChunk = makeMat('mat_fruit_chunk', 'secondary_trim', { color: pal.chunk, roughness: 0.22, metalness: 0.04 });
    const matSprA = makeMat('mat_sprinkle_a', 'cloth_accent', { color: pal.sprA, roughness: 0.22, metalness: 0.04 });
    const matSprB = makeMat('mat_sprinkle_b', 'cloth_accent', { color: pal.sprB, roughness: 0.24, metalness: 0.04 });
    const matFrostStar = makeMat('mat_frost_star', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matStickDecal = makeCanvasDecal('mat_stick_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FROST', w * 0.5, h * 0.36, w - 48);
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('POP', w * 0.5, h * 0.68, w - 48);
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.berry_cream;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ice_bot) matByName.mat_ice_bot.color.set(p.bot);
        if (matByName.mat_ice_mid) matByName.mat_ice_mid.color.set(p.mid);
        if (matByName.mat_ice_top) matByName.mat_ice_top.color.set(p.top);
        if (matByName.mat_glaze_dip) matByName.mat_glaze_dip.color.set(p.glaze);
        if (matByName.mat_fruit_chunk) matByName.mat_fruit_chunk.color.set(p.chunk);
        if (matByName.mat_sprinkle_a) matByName.mat_sprinkle_a.color.set(p.sprA);
        if (matByName.mat_sprinkle_b) matByName.mat_sprinkle_b.color.set(p.sprB);
        if (matByName.mat_paper_collar) matByName.mat_paper_collar.color.set(p.collar);
        if (matByName.mat_frost_star) {
            matByName.mat_frost_star.color.set(g);
            setDayEmissive(matByName.mat_frost_star, g, 0.26);
            setNightEmissive(matByName.mat_frost_star, g, 1.35);
        }
    });

    const stickGeo = makeRoundedBox(L.stickW, L.stickH, L.stickD, 0.004 * S, { segments: 2, smoothness: 2.2, flatAxes: ['y'] });
    const stickMesh = markNamedPart(makeMesh('popsicle_stick', stickGeo, matWood));
    stickMesh.position.set(0, L.stickH * 0.5, 0);
    animGroup.add(stickMesh);
    stickGeo.dispose();

    mountSurfaceDecal('popsicle_stick_decal', stickMesh, matStickDecal, [L.stickW * 0.72, L.stickW * 0.72], {
        face: '+z', surfaceOffset: 0.0035, offsetUV: [0, -0.022 * S], conformToSurface: 'auto', parent: animGroup
    });

    const iceCollarGeo = makeLatheProfile([
        [0, L.bodyBotY - 0.008 * S],
        [L.stickW * 0.58, L.bodyBotY - 0.008 * S],
        [L.stickW * 0.72, L.bodyBotY + 0.006 * S],
        [0, L.bodyBotY + 0.008 * S]
    ], 14, [1.0, 1.0, 0.58]);
    animGroup.add(makeMesh('popsicle_ice_collar', iceCollarGeo, matIceBot));
    iceCollarGeo.dispose();

    const makeArchPoints = (halfW, baseH, crownH, segs = 12) => {
        const pts = [[-halfW, 0], [halfW, 0]];
        for (let i = 0; i <= segs; i++) {
            const ang = (i / segs) * Math.PI;
            pts.push([Math.cos(ang) * halfW, baseH + Math.sin(ang) * crownH]);
        }
        return pts;
    };

    const archStartY = L.bodyBotY + L.flatH;
    if (L.layerCount === 3) {
        const hBot = L.flatH * 0.56;
        const hMid = L.flatH - hBot;
        const botGeo = makeRoundedBox(L.bodyW, hBot, L.bodyD, L.rEdge, { segments: 2, smoothness: 2.35 });
        const botMesh = markNamedPart(makeMesh('popsicle_layer_bot', botGeo, matIceBot));
        botMesh.position.set(0, L.bodyBotY + hBot * 0.5, 0);
        animGroup.add(botMesh);
        botGeo.dispose();

        const midGeo = makeRoundedBox(L.bodyW + 0.008 * S, hMid + 0.004 * S, L.bodyD + 0.008 * S, L.rEdge * 0.85, { segments: 2, smoothness: 2.35 });
        const midMesh = markNamedPart(makeMesh('popsicle_layer_mid', midGeo, matIceMid));
        midMesh.position.set(0, L.bodyBotY + hBot + hMid * 0.5, 0);
        animGroup.add(midMesh);
        midGeo.dispose();
    } else {
        const botGeo = makeRoundedBox(L.bodyW, L.flatH + 0.004 * S, L.bodyD, L.rEdge, { segments: 2, smoothness: 2.35 });
        const botMesh = markNamedPart(makeMesh('popsicle_layer_bot', botGeo, matIceBot));
        botMesh.position.set(0, L.bodyBotY + L.flatH * 0.5, 0);
        animGroup.add(botMesh);
        botGeo.dispose();
    }

    const topPts = makeArchPoints(L.bodyW * 0.5 - L.bevelArch, L.archH * 0.14, L.archH * 0.86 - L.bevelArch, 14);
    const topGeo = makeBeveledExtrude(topPts, Math.max(0.012 * S, L.bodyD - L.bevelArch * 2), L.bevelArch, {
        axis: 'z', bevelSegments: 3, smoothBevel: true
    });
    const topMesh = markNamedPart(makeMesh('popsicle_layer_top', topGeo, matIceTop));
    topMesh.position.set(0, archStartY - 0.006 * S, 0);
    animGroup.add(topMesh);
    topGeo.dispose();

    const fluteH = L.bodyH * 0.54;
    const fluteGeo = makeRoundedBox(0.026 * S, fluteH, 0.018 * S, 0.008 * S, { segments: 2, smoothness: 2.4 });
    for (const [tag, sgnZ] of [['f', 1], ['b', -1]]) {
        for (const [side, sgnX] of [['l', -1], ['r', 1]]) {
            const flute = makeMesh(`popsicle_flute_${tag}_${side}`, fluteGeo, L.layerCount === 3 ? matIceMid : matIceTop);
            flute.position.set(sgnX * L.bodyW * 0.22, L.bodyBotY + L.bodyH * 0.44, sgnZ * (L.bodyD * 0.5 + 0.002 * S));
            animGroup.add(flute);
        }
    }
    fluteGeo.dispose();

    const chunkGeo = makeSmoothBlob(0.015 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.4, scaleX: 1.15, scaleY: 0.88, scaleZ: 0.55, seed: 11 });
    for (const [idx, cx, cy, cz, rz] of [
        [1, -0.048, 0.26,  1,  0.32],
        [2,  0.044, 0.42,  1, -0.28],
        [3,  0.046, 0.24, -1,  0.22],
        [4, -0.042, 0.46, -1, -0.35]
    ]) {
        const chunk = makeMesh(`popsicle_fruit_chunk_${idx}`, chunkGeo, matChunk);
        chunk.position.set(cx * S, L.bodyBotY + L.bodyH * cy, cz * (L.bodyD * 0.5 + 0.002 * S));
        chunk.rotation.set(0, 0, rz);
        animGroup.add(chunk);
    }
    chunkGeo.dispose();

    const sideDropGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.0, scaleX: 0.65, scaleY: 1.35, scaleZ: 0.85, seed: 23 });
    for (const [side, sgnX, yFrac] of [['l', -1, 0.34], ['r', 1, 0.50]]) {
        const drop = makeMesh(`popsicle_side_frost_${side}`, sideDropGeo, matIceTop);
        drop.position.set(sgnX * (L.bodyW * 0.5 + 0.002 * S), L.bodyBotY + L.bodyH * yFrac, 0);
        animGroup.add(drop);
    }
    sideDropGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.starX, L.starY, L.starZ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-180, 180] }, idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
        const rStar = (i % 2 === 0 ? 0.025 : 0.011) * S;
        starPts.push([Math.cos(a) * rStar, Math.sin(a) * rStar]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.009 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
    const starMesh = markNamedPart(makeMesh('popsicle_frost_star', starGeo, matFrostStar));
    starMesh.rotation.set(-0.12, 0.22, -0.18);
    corePivot.add(starMesh);
    starGeo.dispose();

    const gemGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const gemMesh = makeMesh('popsicle_star_gem', gemGeo, matFrostStar, false);
    gemMesh.position.set(0, 0, 0.006 * S);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const [bi, bx, by, bz] of [
        [1, L.bodyW * 0.20, L.bodyTopY - 0.026 * S,  L.bodyD * 0.5 + 0.009 * S],
        [2, -L.bodyW * 0.28, L.bodyTopY - 0.044 * S, -L.bodyD * 0.5 - 0.009 * S]
    ]) {
        const bead = makeMesh(`popsicle_frost_bead_${bi}`, beadGeo, matFrostStar, false);
        bead.position.set(bx, by, bz);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    if (L.hasToppingAndDrips) {
        const glazeBevel = 0.015 * S;
        const glazeHalfW = L.bodyW * 0.5 + 0.007 * S - glazeBevel;
        const glazeStartY = L.bodyBotY + L.bodyH * 0.60;
        const glazeCrownH = L.bodyTopY + 0.009 * S - glazeStartY - glazeBevel;
        const glazePts = makeArchPoints(glazeHalfW, glazeCrownH * 0.16, glazeCrownH * 0.84, 14);
        const glazeGeo = makeBeveledExtrude(glazePts, Math.max(0.014 * S, L.bodyD + 0.014 * S - glazeBevel * 2), glazeBevel, {
            axis: 'z', bevelSegments: 3, smoothBevel: true
        });
        const glazeMesh = markNamedPart(makeMesh('popsicle_glaze_cap', glazeGeo, matGlaze));
        glazeMesh.position.set(0, glazeStartY, 0);
        animGroup.add(glazeMesh);
        glazeGeo.dispose();

        const dripSpecs = [
            [1, -0.052, 0.068,  1],
            [2,  0.004, 0.088,  1],
            [3,  0.050, 0.054,  1],
            [4, -0.044, 0.074, -1],
            [5,  0.012, 0.058, -1],
            [6,  0.052, 0.082, -1]
        ];
        for (const [di, dx, dLen, sgnZ] of dripSpecs) {
            const zFace = sgnZ * (L.bodyD * 0.5 + 0.006 * S);
            const yTop = glazeStartY + 0.014 * S;
            const dPts = [
                [dx * S, yTop, zFace - sgnZ * 0.006 * S],
                [dx * S, yTop - dLen * 0.48 * S, zFace],
                [dx * S, yTop - dLen * 0.88 * S, zFace + sgnZ * 0.002 * S],
                [dx * S, yTop - dLen * S, zFace]
            ];
            const dGeo = makeTaperedTube(dPts, [0.011 * S, 0.008 * S, 0.012 * S, 0.005 * S], 8, 8);
            animGroup.add(makeMesh(`popsicle_drip_${di}`, dGeo, matGlaze));
            dGeo.dispose();
        }

        const sprGeo = makeRoundedBox(0.018 * S, 0.007 * S, 0.007 * S, 0.003 * S, { segments: 1, smoothness: 2.3 });
        const sprPositions = [
            [-0.044, 0.80,  1, 0],
            [-0.008, 0.86,  1, 1],
            [ 0.032, 0.72,  1, 0],
            [-0.026, 0.68,  1, 1],
            [ 0.042, 0.82, -1, 0],
            [ 0.002, 0.88, -1, 1],
            [-0.038, 0.74, -1, 0],
            [ 0.016, 0.69, -1, 1]
        ];
        for (let i = 0; i < sprPositions.length; i++) {
            const [sx, syFrac, sgnZ, matIdx] = sprPositions[i];
            const spr = makeMesh(`popsicle_sprinkle_${i + 1}`, sprGeo, matIdx === 0 ? matSprA : matSprB);
            spr.position.set(sx * S, L.bodyBotY + L.bodyH * syFrac, sgnZ * (L.bodyD * 0.5 + 0.010 * S));
            spr.rotation.set((rand() - 0.5) * 0.3, (rand() - 0.5) * 0.3, (rand() - 0.5) * 1.4);
            animGroup.add(spr);
        }
        sprGeo.dispose();

        const collarY = L.bodyBotY - 0.022 * S;
        const paperGeo = makeLatheProfile([
            [0, collarY - 0.008 * S],
            [L.stickW * 0.68, collarY - 0.008 * S],
            [L.bodyW * 0.44, collarY + 0.014 * S],
            [L.bodyW * 0.38, collarY + 0.016 * S],
            [L.stickW * 0.58, collarY],
            [0, collarY]
        ], 16, [1.0, 1.0, 0.72]);
        animGroup.add(markNamedPart(makeMesh('popsicle_drip_collar', paperGeo, matPaper)));
        paperGeo.dispose();

        const collarDropGeo = makeSmoothBlob(0.010 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 2.0, scaleX: 1.2, scaleY: 0.6, scaleZ: 1.1, seed: 31 });
        const collarDrop = makeMesh('popsicle_collar_drop', collarDropGeo, matGlaze);
        collarDrop.position.set(0.026 * S, collarY + 0.006 * S, 0.016 * S);
        animGroup.add(collarDrop);
        collarDropGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_popsicle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}