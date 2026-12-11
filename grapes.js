// Asset: grapes | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi vineyard grape cluster with gnarled vine stem, lobed leaves, optional carved oak platter & moonlit dewdrops.

export const meta = {
    id: 'grapes',
    name: 'Vineyard Grape Bunch',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['grapes', 'fruit', 'food', 'vineyard', 'harvest', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        variety: { type: 'select', group: 'style', default: 'concord_purple', options: ['concord_purple', 'emerald_muscat', 'ruby_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasPlatter: { type: 'boolean', group: 'structure', default: true },
        hasDewdrops: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Concord Harvest', values: { variety: 'concord_purple', accentColor: '', clusterFullness: 1.0, hasPlatter: true, hasDewdrops: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Muscat Sprig', values: { variety: 'emerald_muscat', accentColor: '', clusterFullness: 0.75, hasPlatter: false, hasDewdrops: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Crimson Feast', values: { variety: 'ruby_crimson', accentColor: '', clusterFullness: 1.25, hasPlatter: true, hasDewdrops: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Moonlit Vineyard Dew', values: { variety: 'concord_purple', accentColor: '#00E5FF', clusterFullness: 1.05, hasPlatter: true, hasDewdrops: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Muscat Bunch', values: { variety: 'emerald_muscat', accentColor: '', clusterFullness: 1.15, hasPlatter: false, hasDewdrops: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['artisan_bread_loaf', 'honey_cheese_wheel', 'oak_wine_goblet', 'orchard_apple_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const variety = pick(options.variety, ['concord_purple', 'emerald_muscat', 'ruby_crimson'], 'concord_purple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterFullness = clamp(options.clusterFullness, 0.75, 1.25, 1.0);
    const hasPlatter = options.hasPlatter !== undefined ? Boolean(options.hasPlatter) : true;
    const hasDewdrops = options.hasDewdrops !== undefined ? Boolean(options.hasDewdrops) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ variety, accentColor, clusterFullness, hasPlatter, hasDewdrops, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        concord_purple: { grape: '#5B2C7A', bloom: '#7A4BA0', leaf: '#458B43', leafDark: '#2E6632', dew: '#BCEEFF', stem: '#6E4726', platter: '#9C6B3F', brass: '#D4A24C' },
        emerald_muscat: { grape: '#76B843', bloom: '#9AD45E', leaf: '#3B7E3E', leafDark: '#285B2D', dew: '#D8FFF0', stem: '#7A5230', platter: '#8C5B34', brass: '#D4A24C' },
        ruby_crimson: { grape: '#9E2448', bloom: '#C23D62', leaf: '#4B8A3F', leafDark: '#33642C', dew: '#FFD4E5', stem: '#6A4224', platter: '#9E6E42', brass: '#DFAD52' }
    };
    const pal = PALETTES[variety] || PALETTES.concord_purple;
    const dewHex = resolveHex(accentColor, pal.dew);

    const platterH = hasPlatter ? 0.044 * S : 0;
    const platterWellY = hasPlatter ? 0.022 * S : 0;
    const rBerry = (0.036 + (clusterFullness - 1.0) * 0.008) * S;
    const clusterH = (0.245 + (clusterFullness - 1.0) * 0.045) * S;
    const baseY = hasPlatter ? platterWellY + rBerry * 0.74 : rBerry * 0.92;
    const crownY = baseY + clusterH;

    const L = strictLayout({
        S,
        clusterFullness,
        platterH,
        platterWellY,
        rPlatter: 0.175 * S * (0.94 + clusterFullness * 0.08),
        rMedallion: 0.034 * S,
        rBerry,
        clusterH,
        baseY,
        crownY,
        rStem: 0.014 * S,
        rDew: 0.0095 * S,
        centerY: baseY + clusterH * 0.52
    });

    const matGrapeMain = makeMat('mat_grape_main', 'organic_skin', {
        color: pal.grape, roughness: 0.24, metalness: 0.02,
        clearcoat: 0.48, clearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matGrapeBloom = makeMat('mat_grape_bloom', 'primary_surface', {
        color: pal.bloom, roughness: 0.44, metalness: 0.02,
        clearcoat: 0.18, clearcoatRoughness: 0.34, aoMode: 'warm'
    });
    const matVineWood = makeMat('mat_vine_wood', 'wood_natural', {
        color: pal.stem, roughness: 0.86, metalness: 0.0, microKind: 'bark', aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_grape_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.62, metalness: 0.02, aoMode: 'warm'
    });
    const matLeafVein = makeMat('mat_leaf_vein', 'secondary_trim', {
        color: pal.leafDark, roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matPlatter = makeMat('mat_platter_wood', 'wood_natural', {
        color: pal.platter, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_vineyard_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDew = makeMat('mat_grape_dew', 'emissive_core', {
        color: dewHex, roughness: 0.08, metalness: 0.12,
        emissive: dewHex, emissiveIntensity: nightMode ? 1.35 : 0.0,
        dayEmissive: dewHex, dayEmissiveIntensity: 0.0,
        nightEmissive: dewHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matHarvestDecal = makeCanvasDecal('mat_harvest_seal', (ctx, w, h) => {
        ctx.fillStyle = '#F3E5C8';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#8C5E2A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#5B2C7A';
        const dots = [[0, -0.14], [-0.10, -0.02], [0.10, -0.02], [-0.05, 0.10], [0.05, 0.10], [0, 0.20]];
        for (const [dx, dy] of dots) {
            ctx.beginPath();
            ctx.arc(w * (0.5 + dx), h * (0.48 + dy), w * 0.068, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = '#3B6E34';
        ctx.fillRect(w * 0.48, h * 0.18, w * 0.04, h * 0.12);
        ctx.fillStyle = '#6E4726';
        ctx.font = `bold ${Math.round(w * 0.10)}px serif`;
        ctx.textAlign = 'center';
        ctx.fillText('VINO', w * 0.5, h * 0.83, w * 0.58);
    }, { width: 256, height: 256, roughness: 0.55, metalness: 0.04, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.variety] || PALETTES.concord_purple;
        const dHex = rHex(applied.accentColor, p.dew);
        if (matByName.mat_grape_main) matByName.mat_grape_main.color.set(p.grape);
        if (matByName.mat_grape_bloom) matByName.mat_grape_bloom.color.set(p.bloom);
        if (matByName.mat_grape_leaf) matByName.mat_grape_leaf.color.set(p.leaf);
        if (matByName.mat_leaf_vein) matByName.mat_leaf_vein.color.set(p.leafDark);
        if (matByName.mat_vine_wood) matByName.mat_vine_wood.color.set(p.stem);
        if (matByName.mat_platter_wood) matByName.mat_platter_wood.color.set(p.platter);
        if (matByName.mat_vineyard_brass) matByName.mat_vineyard_brass.color.set(p.brass);
        if (matByName.mat_grape_dew) {
            matByName.mat_grape_dew.color.set(dHex);
            setDayEmissive(matByName.mat_grape_dew, dHex, 0.0);
            setNightEmissive(matByName.mat_grape_dew, dHex, 1.35);
        }
    });

    // 1. Optional Carved Oak Tasting Platter + Brass Rim + Vineyard Medallion
    if (hasPlatter) {
        const dishGeo = makeLatheProfile([
            [0, 0],
            [L.rPlatter * 0.68, 0],
            [L.rPlatter * 0.88, L.platterH * 0.34],
            [L.rPlatter, L.platterH * 0.88],
            [L.rPlatter * 0.96, L.platterH],
            [L.rPlatter * 0.84, L.platterH * 0.92],
            [L.rPlatter * 0.62, L.platterWellY],
            [0, L.platterWellY]
        ], lodSeg(22, 14));
        animGroup.add(markNamedPart(makeMesh('grapes_oak_platter', dishGeo, matPlatter)));
        dishGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlatter * 0.93, L.platterH * 0.72],
            [L.rPlatter * 1.025, L.platterH * 0.78],
            [L.rPlatter * 1.025, L.platterH * 0.96],
            [L.rPlatter * 0.94, L.platterH * 1.02],
            [L.rPlatter * 0.92, L.platterH * 0.86]
        ], lodSeg(22, 14)));
        animGroup.add(markNamedPart(makeMesh('grapes_platter_brass_rim', rimGeo, matBrass)));
        rimGeo.dispose();

        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rMedallion, 0],
            [L.rMedallion * 1.04, 0.008 * S],
            [L.rMedallion * 0.92, 0.012 * S],
            [0, 0.012 * S]
        ], 14));
        const medMesh = markNamedPart(makeMesh('grapes_harvest_medallion', medGeo, matBrass));
        medMesh.position.set(L.rPlatter * 0.68, L.platterH * 0.84, L.rPlatter * 0.66);
        medMesh.rotation.set(0.14, 0.55, -0.10);
        animGroup.add(medMesh);
        medGeo.dispose();

        mountSurfaceDecal('grapes_harvest_decal', medMesh, matHarvestDecal, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 2. Central Internal Rachis & Gnarled Crown Vine Cane
    const rachisPts = [
        [0.010 * S, L.baseY + L.rBerry * 0.35, 0.008 * S],
        [0.004 * S, L.baseY + L.clusterH * 0.36, 0.005 * S],
        [-0.006 * S, L.baseY + L.clusterH * 0.72, -0.004 * S],
        [-0.014 * S, L.crownY + 0.018 * S, -0.012 * S],
        [-0.036 * S, L.crownY + 0.068 * S, -0.022 * S],
        [-0.088 * S, L.crownY + 0.092 * S, -0.008 * S]
    ];
    const rachisRadii = [L.rStem * 0.55, L.rStem * 0.72, L.rStem * 0.88, L.rStem * 1.08, L.rStem * 1.18, L.rStem * 0.86];
    const rachisGeo = makeTaperedTube(rachisPts, rachisRadii, lodSeg(16, 10), lodSeg(8, 6), { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('grapes_vine_cane', rachisGeo, matVineWood)));
    rachisGeo.dispose();

    const stubBranchPts = [
        [-0.022 * S, L.crownY + 0.044 * S, -0.016 * S],
        [0.018 * S, L.crownY + 0.072 * S, -0.028 * S],
        [0.056 * S, L.crownY + 0.084 * S, -0.018 * S]
    ];
    const stubGeo = makeTaperedTube(stubBranchPts, [L.rStem * 0.76, L.rStem * 0.58, L.rStem * 0.42], 10, 6, { capEnds: true });
    animGroup.add(makeMesh('grapes_vine_branch', stubGeo, matVineWood));
    stubGeo.dispose();

    // 3. Curling Helical Vine Tendrils (Asymmetric Left-Front & Rear Accent)
    const tendrilConfigs = [
        { name: 'grapes_tendril_front', start: [0.022 * S, L.crownY + 0.066 * S, -0.020 * S], dirX: 1, dirZ: 0.55, turns: 2.1, len: 0.085 * S },
        { name: 'grapes_tendril_back', start: [-0.045 * S, L.crownY + 0.078 * S, -0.018 * S], dirX: -0.65, dirZ: -1.0, turns: 1.8, len: 0.072 * S }
    ];
    for (const tc of tendrilConfigs) {
        const tPts = [];
        const steps = 16;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const ang = u * Math.PI * 2 * tc.turns;
            const rCoil = (0.010 + 0.008 * Math.sin(u * Math.PI)) * S;
            tPts.push([
                tc.start[0] + tc.dirX * u * tc.len + Math.cos(ang) * rCoil * 0.65,
                tc.start[1] + Math.sin(u * Math.PI) * 0.028 * S - u * 0.022 * S + Math.sin(ang) * rCoil * 0.55,
                tc.start[2] + tc.dirZ * u * tc.len + Math.sin(ang) * rCoil * 0.65
            ]);
        }
        const tGeo = makeTaperedTube(tPts, [0.0048 * S, 0.0038 * S, 0.0024 * S], lodSeg(18, 12), 6, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh(tc.name, tGeo, matVineWood)));
        tGeo.dispose();
    }

    // 4. Sculpted Conical Grape Berry Cluster (Organic G2 Vinyl Blobs, Zero-Float Anchored)
    const bWSeg = lodSeg(10, 8);
    const bHSeg = lodSeg(8, 6);
    const berryGeos = [
        makeSmoothBlob(L.rBerry, { wSeg: bWSeg, hSeg: bHSeg, amp: 0.032, freq: 2.1, scaleX: 0.94, scaleY: 1.08, scaleZ: 0.94, seed: 11 }),
        makeSmoothBlob(L.rBerry * 0.96, { wSeg: bWSeg, hSeg: bHSeg, amp: 0.036, freq: 2.3, scaleX: 0.96, scaleY: 1.06, scaleZ: 0.92, seed: 27 }),
        makeSmoothBlob(L.rBerry * 1.04, { wSeg: bWSeg, hSeg: bHSeg, amp: 0.028, freq: 2.0, scaleX: 0.95, scaleY: 1.10, scaleZ: 0.95, seed: 43 })
    ];

    const tiers = [
        { u: 0.02, count: 1, ringR: 0.0, scale: 0.92 },
        { u: 0.22, count: Math.round(4 + (clusterFullness - 0.75) * 2), ringR: L.rBerry * 1.18, scale: 0.96 },
        { u: 0.44, count: Math.round(6 + (clusterFullness - 0.75) * 4), ringR: L.rBerry * 1.72, scale: 1.02 },
        { u: 0.67, count: Math.round(7 + (clusterFullness - 0.75) * 5), ringR: L.rBerry * 2.08, scale: 1.04 },
        { u: 0.88, count: Math.round(6 + (clusterFullness - 0.75) * 4), ringR: L.rBerry * 1.75, scale: 0.98 }
    ];

    const dewAnchors = [];
    let berryIdx = 0;

    for (let ti = 0; ti < tiers.length; ti++) {
        const tier = tiers[ti];
        const yTier = L.baseY + tier.u * L.clusterH;
        const spineShiftX = (0.5 - tier.u) * 0.016 * S;
        const spineShiftZ = (0.5 - tier.u) * 0.014 * S;
        const phase = ti * 0.78;

        for (let i = 0; i < tier.count; i++) {
            berryIdx++;
            const ang = phase + (i / Math.max(1, tier.count)) * Math.PI * 2 + (rand() - 0.5) * 0.16;
            const rJitter = tier.ringR * (0.94 + rand() * 0.12);
            const bx = spineShiftX + Math.cos(ang) * rJitter;
            const bz = spineShiftZ + Math.sin(ang) * rJitter;
            const by = yTier + (rand() - 0.5) * L.rBerry * 0.26;
            const bScale = tier.scale * (0.94 + rand() * 0.12);

            const matUse = (berryIdx % 3 === 0) ? matGrapeBloom : matGrapeMain;
            const bMesh = makeMesh(`grape_berry_${berryIdx}`, berryGeos[berryIdx % berryGeos.length], matUse);
            bMesh.position.set(bx, by, bz);
            bMesh.scale.setScalar(bScale);
            bMesh.rotation.set((rand() - 0.5) * 0.28, ang, (rand() - 0.5) * 0.28);
            if (berryIdx <= 3) markNamedPart(bMesh);
            animGroup.add(bMesh);

            if (ti >= 2 && (i === 0 || i === Math.floor(tier.count * 0.45) || i === Math.floor(tier.count * 0.78))) {
                const radOut = L.rBerry * bScale * 0.88;
                dewAnchors.push([
                    bx + Math.cos(ang) * radOut,
                    by + L.rBerry * bScale * 0.34,
                    bz + Math.sin(ang) * radOut
                ]);
            }
        }
    }

    // Inner core berries so the upper crown looks dense from top-down and back-3/4 views
    for (let ci = 0; ci < 3; ci++) {
        berryIdx++;
        const ang = ci * (Math.PI * 2 / 3) + 0.4;
        const bx = Math.cos(ang) * L.rBerry * 0.76;
        const bz = Math.sin(ang) * L.rBerry * 0.76;
        const by = L.baseY + L.clusterH * (0.86 + ci * 0.03);
        const coreMesh = makeMesh(`grape_berry_crown_${ci + 1}`, berryGeos[ci % berryGeos.length], ci === 1 ? matGrapeBloom : matGrapeMain);
        coreMesh.position.set(bx, by, bz);
        coreMesh.scale.setScalar(0.95);
        animGroup.add(coreMesh);
    }

    for (const g of berryGeos) g.dispose();

    // 5. Sculpted 5-Lobed Palmate Grape Leaves & Midrib Veins
    const leafOutline = [
        [0.0, -0.008],
        [0.038, 0.006],
        [0.056, 0.032],
        [0.032, 0.044],
        [0.048, 0.078],
        [0.022, 0.082],
        [0.0, 0.118],
        [-0.022, 0.082],
        [-0.048, 0.078],
        [-0.032, 0.044],
        [-0.056, 0.032],
        [-0.038, 0.006]
    ].map(([x, y]) => [x * S, y * S]);

    const leafGeo = makeBeveledExtrude(leafOutline, 0.0065 * S, 0.0022 * S, {
        axis: 'y', cornerRadius: 0.006 * S, cornerSegments: 2, bevelSegments: 2
    });
    const veinGeo = makeTaperedTube([
        [0, 0.003 * S, 0.0],
        [0, 0.004 * S, 0.055 * S],
        [0, 0.0025 * S, 0.098 * S]
    ], [0.0034 * S, 0.0022 * S, 0.0012 * S], 8, 5, { capEnds: true });

    const leafPlacements = [
        { name: 'grapes_leaf_left', pos: [-0.018 * S, L.crownY + 0.024 * S, 0.008 * S], rot: [0.46, 0.92, -0.34], scale: 1.06 },
        { name: 'grapes_leaf_right', pos: [0.014 * S, L.crownY + 0.036 * S, -0.012 * S], rot: [0.38, -1.08, 0.30], scale: 0.94 },
        { name: 'grapes_leaf_back', pos: [-0.010 * S, L.crownY + 0.048 * S, -0.020 * S], rot: [0.54, 2.75, 0.16], scale: 0.88 }
    ];

    for (const lp of leafPlacements) {
        const lMesh = markNamedPart(makeMesh(lp.name, leafGeo, matLeaf));
        lMesh.position.set(lp.pos[0], lp.pos[1], lp.pos[2]);
        lMesh.rotation.set(lp.rot[0], lp.rot[1], lp.rot[2]);
        lMesh.scale.setScalar(lp.scale);
        const vMesh = makeMesh(`${lp.name}_vein`, veinGeo, matLeafVein);
        lMesh.add(vMesh);
        animGroup.add(lMesh);
    }
    leafGeo.dispose();
    veinGeo.dispose();

    // 6. Optional Sparkling Vineyard Dewdrops (Localized Night Glow Accent)
    if (hasDewdrops) {
        const dewGeo = makeSmoothBlob(L.rDew, { wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 0.92, scaleY: 1.12, scaleZ: 0.92, seed: 7 });
        const maxDew = Math.min(6, dewAnchors.length);
        for (let i = 0; i < maxDew; i++) {
            const pt = dewAnchors[i];
            const dMesh = makeMesh(`grape_dewdrop_${i + 1}`, dewGeo, matDew, false);
            dMesh.position.set(pt[0], pt[1], pt[2]);
            dMesh.scale.setScalar(0.82 + (i % 3) * 0.14);
            animGroup.add(dMesh);
        }
        dewGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_grapes_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}