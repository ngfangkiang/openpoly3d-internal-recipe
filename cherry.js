// Asset: cherry | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi twin/single sweet cherries with dimpled glossy skins, curved joined stems, orchard twig, twine tie, cupped botanical leaves, and dewdrops.

export const meta = {
    id: 'cherry',
    name: 'Sweet Twin Cherries',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['cherry', 'fruit', 'food', 'pickup', 'berry', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        ripeness: { type: 'select', group: 'style', default: 'crimson', options: ['crimson', 'rainier', 'dark_bing', 'golden'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stemHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        berryCount: { type: 'select', group: 'structure', default: 'twin', options: ['single', 'twin'] },
        hasLeafAndDew: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Twin Cherries',
            values: { ripeness: 'crimson', accentColor: '', stemHeight: 1.0, berryCount: 'twin', hasLeafAndDew: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single Rainier Cherry',
            values: { ripeness: 'rainier', accentColor: '', stemHeight: 0.78, berryCount: 'single', hasLeafAndDew: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Dark Bing Pair',
            values: { ripeness: 'dark_bing', accentColor: '', stemHeight: 1.25, berryCount: 'twin', hasLeafAndDew: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Moonlit Golden Nectar',
            values: { ripeness: 'golden', accentColor: '#FF9E2C', stemHeight: 1.05, berryCount: 'twin', hasLeafAndDew: true, nightMode: true, scale: 1.02 }
        },
        alt_silhouette: {
            label: 'Tall Single Harvest',
            values: { ripeness: 'crimson', accentColor: '', stemHeight: 1.15, berryCount: 'single', hasLeafAndDew: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['glazed_strawberry_tart', 'golden_apple_pickup', 'berry_jam_jar', 'honey_waffle_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeLoftSurface,
        bakeConvexEdgeHighlight, registerStyleUpdater, mountPivotAtLocal, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const ripeness = pick(options.ripeness, ['crimson', 'rainier', 'dark_bing', 'golden'], 'crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stemHeight = clamp(options.stemHeight, 0.75, 1.30, 1.0);
    const berryCount = pick(options.berryCount, ['single', 'twin'], 'twin');
    const hasLeafAndDew = options.hasLeafAndDew !== undefined ? Boolean(options.hasLeafAndDew) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ ripeness, accentColor, stemHeight, berryCount, hasLeafAndDew, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson: { skin: '#C91F37', skinAlt: '#B4172E', stem: '#4F8A38', leaf: '#3F8E44', leafAlt: '#53A64E', dew: '#E6F9FF', nightGlow: '#FF5C7A' },
        rainier: { skin: '#E85A4F', skinAlt: '#F2A950', stem: '#5C963E', leaf: '#4B9949', leafAlt: '#63B058', dew: '#FFF7E8', nightGlow: '#FF9E2C' },
        dark_bing: { skin: '#7A1128', skinAlt: '#610C1F', stem: '#3E7330', leaf: '#2F6F3D', leafAlt: '#3F884B', dew: '#E8F4FF', nightGlow: '#FF3B6B' },
        golden: { skin: '#E6A82E', skinAlt: '#D98E24', stem: '#588E38', leaf: '#489646', leafAlt: '#64B254', dew: '#FFF4CC', nightGlow: '#FF9E2C' }
    };
    const pal = PALETTES[ripeness] || PALETTES.crimson;
    const skinHex = resolveHex(accentColor, pal.skin);
    const skinAltHex = resolveHex(accentColor, pal.skinAlt);
    const glowHex = resolveHex(accentColor, pal.nightGlow);

    const L = strictLayout({
        S,
        stemHeight,
        rCherry: 0.098 * S,
        cherryH: 0.184 * S,
        pairHalfX: 0.100 * S,
        pairZOffset: 0.014 * S,
        apexX: 0.010 * S,
        apexY: (0.184 + 0.235 * stemHeight) * S,
        apexZ: -0.008 * S,
        rStemBase: 0.011 * S,
        rStemMid: 0.0072 * S,
        rStemTop: 0.0125 * S,
        rKnot: 0.019 * S,
        rDew: 0.012 * S
    });

    const matSkinA = makeMat('mat_cherry_skin_a', 'organic_skin', {
        color: skinHex, roughness: 0.16, metalness: 0.04, clearcoat: 0.72, clearcoatRoughness: 0.12,
        aoMode: 'warm', aoBottom: 0.56, aoTop: 1.06
    });
    const matSkinB = makeMat('mat_cherry_skin_b', 'organic_skin', {
        color: skinAltHex, roughness: 0.18, metalness: 0.04, clearcoat: 0.68, clearcoatRoughness: 0.14,
        aoMode: 'warm', aoBottom: 0.56, aoTop: 1.06
    });
    const matStem = makeMat('mat_cherry_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.62, metalness: 0.0, microKind: 'wood', aoMode: 'warm'
    });
    const matBark = makeMat('mat_twig_bark', 'wood_natural', {
        color: '#6E4726', roughness: 0.86, metalness: 0.0, microKind: 'bark', aoMode: 'warm'
    });
    const matPith = makeMat('mat_twig_pith', 'wood_natural', {
        color: '#D8BA8E', roughness: 0.80, metalness: 0.0, microKind: 'wood'
    });
    const matTwine = makeMat('mat_twine_tie', 'secondary_trim', {
        color: '#C7A26B', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket', aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_cherry_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.50, metalness: 0.02, aoMode: 'warm', aoBottom: 0.68, aoTop: 1.06
    });
    const matLeafAlt = makeMat('mat_cherry_leaf_alt', 'cloth_accent', {
        color: pal.leafAlt, roughness: 0.48, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72, aoTop: 1.08
    });
    const matDew = makeMat('mat_cherry_dew', 'emissive_core', {
        color: pal.dew, roughness: 0.08, metalness: 0.08, clearcoat: 0.90, clearcoatRoughness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.08,
        dayEmissive: pal.dew, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.ripeness] || PALETTES.crimson;
        const cA = rHex(applied.accentColor, p.skin);
        const cB = rHex(applied.accentColor, p.skinAlt);
        const gHex = rHex(applied.accentColor, p.nightGlow);
        if (matByName.mat_cherry_skin_a) matByName.mat_cherry_skin_a.color.set(cA);
        if (matByName.mat_cherry_skin_b) matByName.mat_cherry_skin_b.color.set(cB);
        if (matByName.mat_cherry_stem) matByName.mat_cherry_stem.color.set(p.stem);
        if (matByName.mat_cherry_leaf) matByName.mat_cherry_leaf.color.set(p.leaf);
        if (matByName.mat_cherry_leaf_alt) matByName.mat_cherry_leaf_alt.color.set(p.leafAlt);
        if (matByName.mat_cherry_dew) {
            matByName.mat_cherry_dew.color.set(p.dew);
            setDayEmissive(matByName.mat_cherry_dew, p.dew, 0.08);
            setNightEmissive(matByName.mat_cherry_dew, gHex, 1.25);
        }
    });

    const buildCherryFruit = (tag, cx, cz, sizeFactor, tiltXYZ, matSkin, stemArchX, stemArchZ) => {
        const rC = L.rCherry * sizeFactor;
        const hC = L.cherryH * sizeFactor;
        const dimpleY = hC * 0.80;

        const bodyPairs = [
            [0, 0],
            [rC * 0.36, 0.002 * S],
            [rC * 0.68, hC * 0.11],
            [rC * 0.90, hC * 0.28],
            [rC * 1.00, hC * 0.48],
            [rC * 0.98, hC * 0.68],
            [rC * 0.84, hC * 0.86],
            [rC * 0.56, hC * 0.98],
            [rC * 0.32, hC * 0.96],
            [rC * 0.16, hC * 0.86],
            [0, dimpleY]
        ];
        const bodyGeo = makeLatheProfile(bodyPairs, lodSeg(28, 16), [1.04, 1.0, 0.96]);
        const bodyMesh = markNamedPart(makeMesh(`cherry_${tag}_body`, bodyGeo, matSkin));
        bodyMesh.position.set(cx, 0, cz);
        bodyMesh.rotation.set(tiltXYZ[0], tiltXYZ[1], tiltXYZ[2]);
        animGroup.add(bodyMesh);
        bodyGeo.dispose();

        const calyxGeo = makeLatheProfile([
            [0, dimpleY - 0.008 * S],
            [rC * 0.14, dimpleY - 0.006 * S],
            [rC * 0.22, dimpleY + 0.010 * S],
            [rC * 0.14, dimpleY + 0.016 * S],
            [0, dimpleY + 0.012 * S]
        ], lodSeg(16, 10));
        const calyxMesh = makeMesh(`cherry_${tag}_calyx_ring`, calyxGeo, matStem);
        calyxMesh.position.set(cx, 0, cz);
        animGroup.add(calyxMesh);
        calyxGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI + tiltXYZ[1];
            const ca = Math.cos(ang), sa = Math.sin(ang);
            const sepalPts = [
                [cx + ca * rC * 0.11, dimpleY + 0.005 * S, cz + sa * rC * 0.11],
                [cx + ca * rC * 0.22, dimpleY + 0.017 * S, cz + sa * rC * 0.22],
                [cx + ca * rC * 0.31, dimpleY + 0.022 * S, cz + sa * rC * 0.31]
            ];
            const sepalGeo = makeTaperedTube(sepalPts, [0.0055 * S, 0.0065 * S, 0.0022 * S], 6, 6, {
                profile: 'ribbon', aspect: 2.1, normalHint: [0, 1, 0]
            });
            animGroup.add(makeMesh(`cherry_${tag}_sepal_${i + 1}`, sepalGeo, matStem));
            sepalGeo.dispose();
        }

        const stemPts = [
            [cx, dimpleY - 0.006 * S, cz],
            [cx + stemArchX * 0.28, dimpleY + (L.apexY - dimpleY) * 0.28, cz + stemArchZ * 0.35],
            [cx + stemArchX * 0.78, dimpleY + (L.apexY - dimpleY) * 0.64, cz + stemArchZ * 0.68],
            [L.apexX + (cx - L.apexX) * 0.18, L.apexY - 0.026 * S, L.apexZ + (cz - L.apexZ) * 0.18],
            [L.apexX, L.apexY + 0.004 * S, L.apexZ]
        ];
        const stemGeo = makeTaperedTube(
            stemPts,
            [L.rStemBase, L.rStemMid * 1.05, L.rStemMid, L.rStemMid * 1.15, L.rStemTop],
            lodSeg(18, 12), lodSeg(10, 6)
        );
        animGroup.add(markNamedPart(makeMesh(`cherry_${tag}_stem`, stemGeo, matStem)));
        stemGeo.dispose();

        return { rC, hC, cx, cz };
    };

    const isTwin = berryCount === 'twin';
    const fruitA = buildCherryFruit(
        'a',
        isTwin ? -L.pairHalfX : 0,
        isTwin ? L.pairZOffset : 0,
        1.0,
        [0.03, 0.14, isTwin ? 0.05 : -0.03],
        matSkinA,
        isTwin ? -0.028 * S : -0.018 * S,
        isTwin ? 0.018 * S : 0.014 * S
    );

    let fruitB = null;
    if (isTwin) {
        fruitB = buildCherryFruit(
            'b',
            L.pairHalfX * 0.96,
            -L.pairZOffset,
            0.94,
            [-0.03, -0.22, -0.06],
            matSkinB,
            0.034 * S,
            -0.016 * S
        );
    }

    const knotGeo = makeSmoothBlob(L.rKnot, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.12, freq: 2.2, scaleX: 1.12, scaleY: 0.92, scaleZ: 1.02, seed: 11 });
    const knotMesh = markNamedPart(makeMesh('stem_junction_knot', knotGeo, matBark));
    knotMesh.position.set(L.apexX, L.apexY, L.apexZ);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const twigPts = [
        [L.apexX - 0.026 * S, L.apexY - 0.008 * S, L.apexZ + 0.006 * S],
        [L.apexX, L.apexY + 0.008 * S, L.apexZ],
        [L.apexX + 0.026 * S, L.apexY + 0.024 * S, L.apexZ - 0.006 * S],
        [L.apexX + 0.052 * S, L.apexY + 0.038 * S, L.apexZ - 0.012 * S]
    ];
    const twigGeo = makeTaperedTube(twigPts, [0.013 * S, 0.015 * S, 0.0135 * S, 0.0115 * S], lodSeg(12, 8), lodSeg(10, 6));
    animGroup.add(markNamedPart(makeMesh('stem_twig_branch', twigGeo, matBark)));
    twigGeo.dispose();

    const pithGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.0108 * S, 0], [0.0102 * S, 0.004 * S], [0, 0.0045 * S]
    ], lodSeg(12, 8)));
    const pithMesh = makeMesh('stem_twig_cut_cap', pithGeo, matPith);
    pithMesh.position.set(L.apexX + 0.051 * S, L.apexY + 0.037 * S, L.apexZ - 0.012 * S);
    pithMesh.rotation.set(-0.22, 0.20, -1.04);
    animGroup.add(pithMesh);
    pithGeo.dispose();

    const budGeo = makeLatheProfile([
        [0, 0], [0.0075 * S, 0.005 * S], [0.006 * S, 0.013 * S], [0, 0.020 * S]
    ], lodSeg(10, 6));
    for (const [bi, bx, by, bz, brx, brz] of [
        [1, L.apexX - 0.022 * S, L.apexY - 0.002 * S, L.apexZ + 0.008 * S, 0.25, 0.92],
        [2, L.apexX + 0.024 * S, L.apexY + 0.028 * S, L.apexZ - 0.002 * S, -0.18, -0.58]
    ]) {
        const bud = makeMesh(`stem_dormant_bud_${bi}`, budGeo, matBark);
        bud.position.set(bx, by, bz);
        bud.rotation.set(brx, 0, brz);
        animGroup.add(bud);
    }
    budGeo.dispose();

    for (let ti = 0; ti < 2; ti++) {
        const ty = L.apexY - (0.012 + ti * 0.010) * S;
        const rLoop = (0.0165 - ti * 0.0012) * S;
        const loopPts = [];
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            loopPts.push([L.apexX + Math.cos(a) * rLoop, ty + Math.sin(a * 2) * 0.0015 * S, L.apexZ + Math.sin(a) * rLoop]);
        }
        const loopGeo = makeTaperedTube(loopPts, 0.0042 * S, lodSeg(14, 10), 6, { closed: true });
        animGroup.add(makeMesh(`stem_twine_loop_${ti + 1}`, loopGeo, matTwine));
        loopGeo.dispose();
    }

    const twineKnotGeo = makeSmoothBlob(0.0085 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.4, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.90, seed: 23 });
    const twineKnot = makeMesh('stem_twine_knot', twineKnotGeo, matTwine);
    twineKnot.position.set(L.apexX, L.apexY - 0.016 * S, L.apexZ + 0.018 * S);
    animGroup.add(twineKnot);
    twineKnotGeo.dispose();

    if (hasLeafAndDew) {
        const leafPivot = mountPivotAtLocal('leaf_sway_pivot', animGroup, [L.apexX, L.apexY + 0.004 * S, L.apexZ], {
            role: 'foliage_sway',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-12, 12], z: [-15, 15] },
            idleMotion: { swayAmpDeg: 4.5, swayHz: 0.85 }
        });

        const leafProfile = [
            [-0.50, 0.10],
            [-0.26, 0.02],
            [0.00, -0.05],
            [0.26, 0.02],
            [0.50, 0.10],
            [0.26, -0.04],
            [0.00, -0.11],
            [-0.26, -0.04]
        ];

        const buildBotanicalLeaf = (nameTag, dirX, dirZ, leafLen, leafW, riseY, droopY, matLeafUse) => {
            const dLen = Math.hypot(dirX, dirZ) || 1;
            const nx = dirX / dLen, nz = dirZ / dLen;
            const p0 = [0, 0, 0];
            const p1 = [nx * leafLen * 0.16, riseY * 0.55, nz * leafLen * 0.16];
            const p2 = [nx * leafLen * 0.46, riseY, nz * leafLen * 0.46];
            const p3 = [nx * leafLen * 0.78, riseY * 0.72 - droopY * 0.45, nz * leafLen * 0.78];
            const p4 = [nx * leafLen, riseY * 0.25 - droopY, nz * leafLen];

            const stations = [
                { t: 0.00, profile: leafProfile, scaleX: leafW * 0.14, scaleY: 0.012 * S },
                { t: 0.18, profile: leafProfile, scaleX: leafW * 0.58, scaleY: 0.018 * S },
                { t: 0.48, profile: leafProfile, scaleX: leafW * 1.00, scaleY: 0.022 * S },
                { t: 0.78, profile: leafProfile, scaleX: leafW * 0.66, scaleY: 0.015 * S },
                { t: 1.00, profile: leafProfile, scaleX: leafW * 0.06, scaleY: 0.006 * S }
            ];
            const bladeGeo = makeLoftSurface([p0, p1, p2, p3, p4], stations, {
                tubularSeg: lodSeg(14, 10),
                normalHint: [-nz, 0, nx],
                binormalHint: [0, 1, 0],
                smoothCapNormals: true
            });
            leafPivot.add(markNamedPart(makeMesh(`cherry_leaf_${nameTag}_blade`, bladeGeo, matLeafUse)));
            bladeGeo.dispose();

            const ribGeo = makeTaperedTube([p0, p1, p2, p3, p4], [0.0062 * S, 0.0052 * S, 0.0040 * S, 0.0028 * S, 0.0014 * S], 10, 6);
            leafPivot.add(makeMesh(`cherry_leaf_${nameTag}_midrib`, ribGeo, matStem));
            ribGeo.dispose();

            return p2;
        };

        const mainLeafMid = buildBotanicalLeaf('main', 0.88, 0.46, 0.155 * S, 0.082 * S, 0.036 * S, 0.024 * S, matLeaf);
        buildBotanicalLeaf('secondary', -0.78, -0.62, 0.105 * S, 0.056 * S, 0.028 * S, 0.016 * S, matLeafAlt);

        const dewGeo = makeLatheProfile([
            [0, 0],
            [L.rDew * 0.86, 0.002 * S],
            [L.rDew * 1.00, L.rDew * 0.42],
            [L.rDew * 0.72, L.rDew * 0.82],
            [0, L.rDew * 0.96]
        ], lodSeg(12, 8));

        const leafDew = makeMesh('cherry_dew_leaf', dewGeo, matDew, false);
        leafDew.position.set(mainLeafMid[0], mainLeafMid[1] + 0.002 * S, mainLeafMid[2]);
        leafDew.scale.setScalar(0.85);
        leafPivot.add(leafDew);

        const dewSpecs = [
            ['a1', fruitA.cx - fruitA.rC * 0.42, fruitA.hC * 0.80, fruitA.cz + fruitA.rC * 0.62, 0.95, 0.68, -0.45, 0.35],
            ['a2', fruitA.cx + fruitA.rC * 0.24, fruitA.hC * 0.89, fruitA.cz + fruitA.rC * 0.48, 0.68, 0.42, 0.25, -0.22]
        ];
        if (fruitB) {
            dewSpecs.push(
                ['b1', fruitB.cx + fruitB.rC * 0.38, fruitB.hC * 0.82, fruitB.cz + fruitB.rC * 0.58, 0.88, 0.62, 0.42, -0.32],
                ['b2', fruitB.cx - fruitB.rC * 0.18, fruitB.hC * 0.88, fruitB.cz - fruitB.rC * 0.52, 0.64, -0.45, -0.20, 0.18]
            );
        }
        for (const [dTag, dx, dy, dz, ds, rx, ry, rz] of dewSpecs) {
            const drop = makeMesh(`cherry_dew_${dTag}`, dewGeo, matDew, false);
            drop.position.set(dx, dy, dz);
            drop.rotation.set(rx, ry, rz);
            drop.scale.setScalar(ds);
            animGroup.add(drop);
        }
        dewGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cherryH * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cherry_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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