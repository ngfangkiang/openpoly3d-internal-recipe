// Asset: japanese_maple_red | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi red Japanese maple (Acer palmatum) with flared branching bark trunk,
// layered crimson cloud-puff canopies, mossy stone diorama plinth, and asymmetric Tōrō lantern.

export const meta = {
    id: 'japanese_maple_red',
    name: 'Japanese Maple Red',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hero_foliage', 'garden_diorama', 'night_lantern'],
    sceneTags: ['tree', 'maple', 'japanese', 'momiji', 'red', 'autumn', 'nature', 'feudal_japan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_momiji', options: ['crimson_momiji', 'scarlet_ember', 'gold_vermilion'] },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.6, step: 0.2 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasLanternAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Crimson Momiji',
            values: { colorway: 'crimson_momiji', trunkHeight: 2.8, canopyTiers: 4, foliageSpread: 1.0, hasLanternAndRocks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bonsai Sapling',
            values: { colorway: 'crimson_momiji', trunkHeight: 2.2, canopyTiers: 3, foliageSpread: 0.85, hasLanternAndRocks: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Shrine Maple',
            values: { colorway: 'scarlet_ember', trunkHeight: 3.6, canopyTiers: 5, foliageSpread: 1.2, hasLanternAndRocks: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Autumn',
            values: { colorway: 'crimson_momiji', trunkHeight: 3.0, canopyTiers: 4, foliageSpread: 1.05, hasLanternAndRocks: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Golden Vermilion Grove',
            values: { colorway: 'gold_vermilion', trunkHeight: 2.6, canopyTiers: 5, foliageSpread: 1.15, hasLanternAndRocks: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stone_toro_lantern', 'zen_moss_garden_rock', 'feudal_japan_torii_gate', 'wooden_garden_footbridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_momiji', 'scarlet_ember', 'gold_vermilion'], 'crimson_momiji');
    const trunkHeight = clamp(options.trunkHeight, 2.2, 3.6, 2.8);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const foliageSpread = clamp(options.foliageSpread, 0.85, 1.2, 1.0);
    const hasLanternAndRocks = options.hasLanternAndRocks !== undefined ? Boolean(options.hasLanternAndRocks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, trunkHeight, canopyTiers, foliageSpread, hasLanternAndRocks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_momiji: {
            leafHero: '#C82333',
            leafDeep: '#8A1526',
            leafTip: '#E8483B',
            bark: '#563D34',
            moss: '#5C8A3D',
            stone: '#7B8288',
            stoneDark: '#585F66',
            glow: '#FF9E2C'
        },
        scarlet_ember: {
            leafHero: '#D62828',
            leafDeep: '#7D1120',
            leafTip: '#F25C3B',
            bark: '#4D362F',
            moss: '#527E38',
            stone: '#747B82',
            stoneDark: '#50575E',
            glow: '#FF8C24'
        },
        gold_vermilion: {
            leafHero: '#D93B2B',
            leafDeep: '#9A2226',
            leafTip: '#F28B30',
            bark: '#5E4438',
            moss: '#638C3F',
            stone: '#828588',
            stoneDark: '#5C6064',
            glow: '#FFB338'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_momiji;

    const L = strictLayout({
        S,
        rPlinth: 1.85 * S,
        plinthH: 0.24 * S,
        moundH: 0.22 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.24 * S,
        spread: foliageSpread * S,
        canopyTiers,
        hasLanternAndRocks: hasLanternAndRocks ? 1 : 0,
        rLanternBase: 0.24 * S,
        lanternH: 1.18 * S
    });

    const matBark = makeMat('mat_maple_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark',
        weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.56
    });
    const matLeafHero = makeMat('mat_maple_leaf_hero', 'primary_surface', {
        color: pal.leafHero, roughness: 0.50, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.62, aoTop: 1.06
    });
    const matLeafDeep = makeMat('mat_maple_leaf_deep', 'primary_surface', {
        color: pal.leafDeep, roughness: 0.56, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.54, aoTop: 1.0
    });
    const matLeafTip = makeMat('mat_maple_leaf_tip', 'cloth_accent', {
        color: pal.leafTip, roughness: 0.44, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.70, aoTop: 1.10
    });
    const matMoss = makeMat('mat_garden_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoBottom: 0.58
    });
    const matStone = makeMat('mat_garden_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone',
        weathering: 'subtle', aoBottom: 0.60
    });
    const matStoneDark = makeMat('mat_garden_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.82, metalness: 0.04, microKind: 'stone',
        aoBottom: 0.58
    });
    const matBrass = makeMat('mat_garden_brass', 'metal_hardware', {
        color: '#C89B46', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFern = makeMat('mat_garden_fern', 'primary_surface', {
        color: '#FFFFFF',
        map: makeFoliageAlphaTexture('fern_frond', { size: 256, seed: 19, baseColor: '#3E6E2E', tipColor: '#76A844' }),
        alphaTest: 0.35, side: THREE.DoubleSide, roughness: 0.72, metalness: 0.02, aoBottom: 0.48
    });
    const matLanternGlow = makeMat('mat_toro_lantern_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.16, metalness: 0.04,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.65 : 0.18,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_momiji;
        if (matByName.mat_maple_leaf_hero) matByName.mat_maple_leaf_hero.color.set(p.leafHero);
        if (matByName.mat_maple_leaf_deep) matByName.mat_maple_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_maple_leaf_tip) matByName.mat_maple_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_maple_bark) matByName.mat_maple_bark.color.set(p.bark);
        if (matByName.mat_garden_moss) matByName.mat_garden_moss.color.set(p.moss);
        if (matByName.mat_garden_stone) matByName.mat_garden_stone.color.set(p.stone);
        if (matByName.mat_garden_stone_dark) matByName.mat_garden_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_toro_lantern_glow) {
            matByName.mat_toro_lantern_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_toro_lantern_glow, p.glow, 0.18);
            setNightEmissive(matByName.mat_toro_lantern_glow, p.glow, 1.65);
        }
    });

    // 1. Stepped Miniature Diorama Plinth & Moss Mound
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.25],
        [L.rPlinth * 0.98, L.plinthH * 0.82],
        [L.rPlinth * 0.91, L.plinthH],
        [0, L.plinthH]
    ], 24, [1.0, 1.0, 0.94]);
    const plinthMesh = markNamedPart(makeMesh('maple_diorama_plinth', plinthGeo, matStoneDark));
    animGroup.add(plinthMesh);

    const curbGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.87, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.89, L.plinthH + 0.05 * S],
        [L.rPlinth * 0.83, L.plinthH + 0.07 * S],
        [0, L.plinthH + 0.07 * S]
    ], 24, [1.0, 1.0, 0.94]);
    const curbMesh = makeMesh('maple_plinth_curb', curbGeo, matStone);
    animGroup.add(curbMesh);

    const moundGeo = makeSmoothBlob(L.rPlinth * 0.78, {
        wSeg: 16, hSeg: 10, amp: 0.06, freq: 2.2,
        scaleX: 1.02, scaleY: 0.24, scaleZ: 0.96, seed: 11
    });
    const moundMesh = markNamedPart(makeMesh('maple_moss_mound', moundGeo, matMoss));
    moundMesh.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(moundMesh);

    const groundTopY = L.plinthH + L.moundH * 0.56;

    // Front Stone Plaque + 512px East Asian Wadang Crest Medallion
    const plaqueMesh = makeMesh(
        'maple_crest_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.14 * S, 0.03 * S, 2, 2.5)),
        matStone
    );
    plaqueMesh.position.set(0, L.plinthH * 0.56, L.rPlinth * 0.90);
    plaqueMesh.rotation.x = -0.14;
    animGroup.add(plaqueMesh);

    const crestMat = makeCanvasDecal('mat_maple_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: '#4A2B26', primaryColor: '#E5B85C', accentColor: pal.leafHero
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.22, clipCircle: true });
    mountSurfaceDecal('maple_crest_medallion', plaqueMesh, crestMat, [0.26 * S, 0.26 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Stepping Stone Wafers (Strictly clamped inside plinth radius)
    const stepCoords = [
        [0.05 * S, L.rPlinth * 0.56, 0.24 * S, 0.18 * S, 0.15],
        [-0.36 * S, L.rPlinth * 0.44, 0.21 * S, 0.16 * S, -0.35],
        [0.42 * S, L.rPlinth * 0.38, 0.19 * S, 0.15 * S, 0.45]
    ];
    for (let i = 0; i < stepCoords.length; i++) {
        const [sx, sz, sw, sd, srot] = stepCoords[i];
        const stepGeo = makeRoundedBox(sw * 2, 0.07 * S, sd * 2, 0.025 * S, 2, 2.4);
        const stepMesh = makeMesh(`garden_stepping_stone_${i + 1}`, stepGeo, matStone);
        stepMesh.position.set(sx, groundTopY + 0.015 * S, sz);
        stepMesh.rotation.y = srot;
        animGroup.add(stepMesh);
    }

    // 2. Hero Branching Bark Trunk + Flared Buttress Roots
    const treeOriginX = -0.08 * S;
    const treeOriginZ = -0.10 * S;
    const treeBaseY = groundTopY - 0.05 * S;
    const tree = makeBranchingTree('japanese_maple_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.68,
        branchCount: Math.max(4, canopyTiers + 1),
        subBranches: 2,
        lean: 0.14,
        seed: 42
    });
    tree.group.position.set(treeOriginX, treeBaseY, treeOriginZ);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // Sculpted Surface Buttress Roots gripping the moss mound
    const rootAngles = [0.35, 2.25, 4.35];
    for (let ri = 0; ri < rootAngles.length; ri++) {
        const ang = rootAngles[ri];
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rLen = (0.58 + (ri % 2) * 0.14) * S;
        const rootPts = [
            [treeOriginX + ca * L.rTrunkBase * 0.55, treeBaseY + 0.34 * S, treeOriginZ + sa * L.rTrunkBase * 0.55],
            [treeOriginX + ca * (L.rTrunkBase + rLen * 0.42), treeBaseY + 0.14 * S, treeOriginZ + sa * (L.rTrunkBase + rLen * 0.42)],
            [treeOriginX + ca * (L.rTrunkBase + rLen), treeBaseY - 0.02 * S, treeOriginZ + sa * (L.rTrunkBase + rLen)]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.11 * S, 0.075 * S, 0.032 * S], 8, 7, { capEnds: true });
        const rootMesh = makeMesh(`maple_buttress_root_${ri + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    // 3. Layered Vinyl Cloud-Puff Crimson Canopies (Tamamono Tiered Pads)
    const canopyGroup = animGroup;
    const leafMats = [matLeafDeep, matLeafHero, matLeafTip];
    const tips = tree.branchTips || [];
    const crownBaseY = treeBaseY + L.trunkH * 0.72;
    const crownSpanH = L.trunkH * 0.62;

    for (let ti = 0; ti < canopyTiers; ti++) {
        const tFrac = canopyTiers > 1 ? ti / (canopyTiers - 1) : 0.5;
        const ang = ti * 2.18 + 0.45;
        const radialDist = (0.85 - tFrac * 0.52) * L.spread;
        const tierY = crownBaseY + tFrac * crownSpanH;

        let cx = treeOriginX + Math.cos(ang) * radialDist;
        let cy = tierY;
        let cz = treeOriginZ + Math.sin(ang) * radialDist * 0.92;

        if (tips.length > 0 && ti < tips.length) {
            const tip = tips[ti];
            cx = treeOriginX + tip.pos[0] * 0.85 + Math.cos(ang) * 0.16 * L.spread;
            cy = treeBaseY + tip.pos[1] * 0.92 + 0.08 * S;
            cz = treeOriginZ + tip.pos[2] * 0.85 + Math.sin(ang) * 0.16 * L.spread;
        }

        const padRadius = (0.78 - tFrac * 0.16) * L.spread;
        const primaryMat = ti === 0 ? matLeafDeep : (ti === canopyTiers - 1 ? matLeafTip : matLeafHero);

        // Main wide horizontal maple foliage pad
        const mainGeo = makeSmoothBlob(padRadius, {
            wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.4,
            scaleX: 1.38, scaleY: 0.46, scaleZ: 1.24, seed: 100 + ti * 17
        });
        const mainPuff = markNamedPart(makeMesh(`maple_canopy_tier_${ti + 1}_main`, mainGeo, primaryMat));
        mainPuff.position.set(cx, cy, cz);
        mainPuff.rotation.set((rand() - 0.5) * 0.10, ang * 0.5, (rand() - 0.5) * 0.10);
        canopyGroup.add(mainPuff);

        // Two overlapping sculpted sub-puffs for rich 360-degree silhouette & back/top detail
        for (let si = 0; si < 2; si++) {
            const sAng = ang + (si === 0 ? 1.15 : -1.25);
            const subR = padRadius * (0.64 - si * 0.08);
            const subMat = leafMats[(ti + si + 1) % leafMats.length];
            const subGeo = makeSmoothBlob(subR, {
                wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.7,
                scaleX: 1.26, scaleY: 0.48, scaleZ: 1.16, seed: 200 + ti * 23 + si * 7
            });
            const subPuff = makeMesh(`maple_canopy_tier_${ti + 1}_puff_${si + 1}`, subGeo, subMat);
            subPuff.position.set(
                cx + Math.cos(sAng) * padRadius * 0.68,
                cy + (si === 0 ? 0.10 : -0.06) * S,
                cz + Math.sin(sAng) * padRadius * 0.64
            );
            subPuff.rotation.set((rand() - 0.5) * 0.12, sAng, (rand() - 0.5) * 0.12);
            canopyGroup.add(subPuff);
        }
    }

    // Crown apex sun-kissed vermilion cap puff (ensures lush top-down & silhouette peak)
    const apexY = crownBaseY + crownSpanH + 0.18 * S;
    const apexGeo = makeSmoothBlob(0.58 * L.spread, {
        wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.5,
        scaleX: 1.32, scaleY: 0.50, scaleZ: 1.22, seed: 309
    });
    const apexMesh = markNamedPart(makeMesh('maple_canopy_apex', apexGeo, matLeafTip));
    apexMesh.position.set(treeOriginX + 0.08 * S, apexY, treeOriginZ - 0.04 * S);
    animGroup.add(apexMesh);

    // Fallen Crimson Maple Leaf Clusters scattered on the moss mound
    const fallenSpots = [
        [0.52 * S, 0.58 * S, 0.14 * S],
        [-0.64 * S, 0.34 * S, 0.13 * S],
        [0.74 * S, -0.32 * S, 0.15 * S],
        [-0.48 * S, -0.68 * S, 0.12 * S],
        [0.18 * S, -0.82 * S, 0.14 * S],
        [-0.18 * S, 0.84 * S, 0.11 * S]
    ];
    for (let fi = 0; fi < fallenSpots.length; fi++) {
        const [fx, fz, fr] = fallenSpots[fi];
        const fGeo = makeSmoothBlob(fr, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.3, scaleY: 0.24, scaleZ: 1.15, seed: 410 + fi });
        const fMesh = makeMesh(`fallen_maple_leaves_${fi + 1}`, fGeo, fi % 2 === 0 ? matLeafHero : matLeafTip);
        fMesh.position.set(fx, groundTopY + 0.012 * S, fz);
        fMesh.rotation.y = fi * 1.1;
        animGroup.add(fMesh);
    }

    // Grounded Understory Fern Clumps around roots
    const fernPositions = [
        [-0.56 * S, groundTopY - 0.01 * S, -0.36 * S, 0.4],
        [0.60 * S, groundTopY - 0.01 * S, 0.12 * S, 2.1],
        [0.08 * S, groundTopY - 0.01 * S, -0.68 * S, 4.2]
    ];
    for (let gi = 0; gi < fernPositions.length; gi++) {
        const [gx, gy, gz, grot] = fernPositions[gi];
        const clump = makeGroundFoliageClump(`garden_fern_clump_${gi + 1}`, matFern, {
            blades: 6, width: 0.34 * S, height: 0.32 * S, tiltDeg: 34
        });
        clump.position.set(gx, gy, gz);
        clump.rotation.y = grot;
        animGroup.add(clump);
    }

    // 4. Hero Asymmetric Japanese Stone Tōrō Lantern & Chiseled Moss Boulders
    if (hasLanternAndRocks) {
        const lx = -L.rPlinth * 0.48;
        const lz = L.rPlinth * 0.34;
        const lBaseY = groundTopY - 0.03 * S;

        // Tōrō Pedestal Base (Kiso)
        const toroBaseGeo = makeLatheProfile([
            [0, 0],
            [L.rLanternBase, 0],
            [L.rLanternBase * 0.92, 0.10 * S],
            [L.rLanternBase * 0.72, 0.18 * S],
            [0, 0.18 * S]
        ], 6);
        const toroBase = markNamedPart(makeMesh('toro_lantern_base', toroBaseGeo, matStoneDark));
        toroBase.position.set(lx, lBaseY, lz);
        animGroup.add(toroBase);

        // Tapered Stone Post (Sao)
        const postBotY = lBaseY + 0.16 * S;
        const postH = 0.44 * S;
        const toroPostGeo = makeLatheProfile([
            [0, 0],
            [0.11 * S, 0],
            [0.085 * S, postH * 0.55],
            [0.10 * S, postH],
            [0, postH]
        ], 8);
        const toroPost = makeMesh('toro_lantern_post', toroPostGeo, matStone);
        toroPost.position.set(lx, postBotY, lz);
        animGroup.add(toroPost);

        // Flared Firebox Platform (Chūdai)
        const platY = postBotY + postH - 0.02 * S;
        const platGeo = makeLatheProfile([
            [0, 0],
            [0.11 * S, 0],
            [0.21 * S, 0.08 * S],
            [0.22 * S, 0.13 * S],
            [0, 0.13 * S]
        ], 6);
        const toroPlat = makeMesh('toro_lantern_platform', platGeo, matStoneDark);
        toroPlat.position.set(lx, platY, lz);
        animGroup.add(toroPlat);

        // Glowing Paper Firebox Core (Hibukuro) + 4 Corner Stone Mullions
        const coreY = platY + 0.11 * S;
        const coreH = 0.24 * S;
        const coreGeo = makeRoundedBox(0.20 * S, coreH, 0.20 * S, 0.02 * S, 1, 2.5);
        const toroCore = markNamedPart(makeMesh('toro_lantern_core', coreGeo, matLanternGlow, false));
        toroCore.position.set(lx, coreY + coreH * 0.5, lz);
        animGroup.add(toroCore);

        const mullionGeo = makeRoundedBox(0.042 * S, coreH + 0.04 * S, 0.042 * S, 0.008 * S, 1, 2.5);
        for (const mx of [-1, 1]) {
            for (const mz of [-1, 1]) {
                const m = makeMesh(`toro_mullion_${mx > 0 ? 'l' : 'r'}_${mz > 0 ? 'f' : 'b'}`, mullionGeo, matStone);
                m.position.set(lx + mx * 0.105 * S, coreY + coreH * 0.5, lz + mz * 0.105 * S);
                animGroup.add(m);
            }
        }
        mullionGeo.dispose();

        // Upturned Pagoda Stone Roof (Kasa) + Brass Collar + Jewel Finial (Hōju)
        const roofY = coreY + coreH - 0.01 * S;
        const kasaGeo = makeLatheProfile([
            [0, 0],
            [0.29 * S, 0.02 * S],
            [0.32 * S, 0.06 * S],
            [0.22 * S, 0.14 * S],
            [0.10 * S, 0.21 * S],
            [0, 0.22 * S]
        ], 6);
        const toroRoof = markNamedPart(makeMesh('toro_lantern_roof', kasaGeo, matStoneDark));
        toroRoof.position.set(lx, roofY, lz);
        animGroup.add(toroRoof);

        const finialGeo = makeLatheProfile([
            [0, 0],
            [0.065 * S, 0],
            [0.075 * S, 0.04 * S],
            [0.048 * S, 0.09 * S],
            [0, 0.14 * S]
        ], 10);
        const toroFinial = makeMesh('toro_lantern_finial', finialGeo, matBrass);
        toroFinial.position.set(lx, roofY + 0.20 * S, lz);
        animGroup.add(toroFinial);

        // Chiseled Zen Garden Boulders (Non-overlapping footprints on right & back-left)
        const boulderSpecs = [
            { name: 'zen_boulder_right', pos: [L.rPlinth * 0.48, groundTopY + 0.14 * S, -L.rPlinth * 0.10], scale: [1.15, 0.85, 0.95], r: 0.34 * S, rotY: 0.4 },
            { name: 'zen_boulder_back', pos: [-L.rPlinth * 0.36, groundTopY + 0.10 * S, -L.rPlinth * 0.44], scale: [1.0, 0.72, 1.1], r: 0.28 * S, rotY: 1.9 },
            { name: 'zen_boulder_small', pos: [L.rPlinth * 0.32, groundTopY + 0.07 * S, -L.rPlinth * 0.42], scale: [0.95, 0.68, 0.9], r: 0.19 * S, rotY: 3.1 }
        ];
        for (let bi = 0; bi < boulderSpecs.length; bi++) {
            const b = boulderSpecs[bi];
            const rawRock = makeImplicitBlob([
                { op: 'add', pos: [0, 0, 0], r: b.r },
                { op: 'add', pos: [b.r * 0.45, -b.r * 0.18, b.r * 0.15], r: b.r * 0.68 },
                { op: 'add', pos: [-b.r * 0.38, -b.r * 0.22, -b.r * 0.20], r: b.r * 0.58 }
            ], { resolution: 14, blend: 0.12, noiseAmp: 0.03, seed: 500 + bi * 13 });
            const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
            const rockMesh = markNamedPart(makeMesh(b.name, rockGeo, bi % 2 === 0 ? matStone : matStoneDark));
            rockMesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
            rockMesh.scale.set(b.scale[0], b.scale[1], b.scale[2]);
            rockMesh.rotation.y = b.rotY;
            animGroup.add(rockMesh);
        }
    }

    // 5. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, groundTopY + 0.04 * S, L.rPlinth * 0.68], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [treeOriginX + 0.08 * S, apexY + 0.28 * S, treeOriginZ - 0.04 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinthMesh, { name: 'col_maple_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.trunkMesh, { name: 'col_maple_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(apexMesh, { name: 'col_maple_canopy', type: 'sphere', parentNode: animGroup, pad: 0.45 * S, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}