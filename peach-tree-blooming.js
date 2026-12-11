// Asset: peach_tree_blooming | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (hero_tree_foliage) | Rig: static_diorama | Style: vinyl_chibi
// Features: Branching flared-root trunk, layered cloud-puff peach blossoms, ripe peaches, garden lantern & shrine plinth

export const meta = {
    id: 'peach_tree_blooming',
    name: 'Blooming Peach Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hero_foliage', 'seasonal_bloom', 'night_lantern', 'diorama_plinth'],
    sceneTags: ['tree', 'peach', 'blossom', 'spring', 'nature', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_pink', options: ['spring_pink', 'coral_nectar', 'jade_blossom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.9, max: 2.9, step: 0.25 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasLanternAndShrine: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Peach Blossom', values: { season: 'spring_pink', accentColor: '', trunkHeight: 2.4, canopyTiers: 4, hasLanternAndShrine: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Orchard Sapling', values: { season: 'spring_pink', accentColor: '', trunkHeight: 1.9, canopyTiers: 3, hasLanternAndShrine: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Coral Orchard', values: { season: 'coral_nectar', accentColor: '', trunkHeight: 2.9, canopyTiers: 5, hasLanternAndShrine: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Blossom', values: { season: 'jade_blossom', accentColor: '#FF9E2C', trunkHeight: 2.65, canopyTiers: 4, hasLanternAndShrine: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lush Bare Crown', values: { season: 'coral_nectar', accentColor: '#FF6B9A', trunkHeight: 2.15, canopyTiers: 5, hasLanternAndShrine: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['garden_stone_lantern', 'wooden_tea_bench', 'mossy_koi_pond', 'bamboo_garden_fence'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, makeBranchingTree,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_pink', 'coral_nectar', 'jade_blossom'], 'spring_pink');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.9, 2.9, 2.4);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasLanternAndShrine = options.hasLanternAndShrine !== undefined ? Boolean(options.hasLanternAndShrine) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasLanternAndShrine, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_pink: {
            blossomMain: '#F89BB8', blossomLight: '#FFD3E2', blossomDeep: '#DC618B',
            leaf: '#5AA853', grass: '#5BA94B', peach: '#FF9868',
            bark: '#6E4832', stone: '#7C8590', soil: '#6D5039', glow: '#FFAE42'
        },
        coral_nectar: {
            blossomMain: '#FF8680', blossomLight: '#FFC5B8', blossomDeep: '#D85159',
            leaf: '#4E9A4E', grass: '#65AA46', peach: '#FFA552',
            bark: '#633F2B', stone: '#83817E', soil: '#735338', glow: '#FF9E2C'
        },
        jade_blossom: {
            blossomMain: '#F6B8CD', blossomLight: '#FFF0F5', blossomDeep: '#CE799B',
            leaf: '#3D8E68', grass: '#479460', peach: '#FFB07A',
            bark: '#5B4034', stone: '#6E7C86', soil: '#5B4636', glow: '#FFBA49'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_pink;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.72 * S,
        plinthH: 0.24 * S,
        moundH: 0.20 * S,
        trunkBaseY: 0.34 * S,
        trunkH: trunkHeight * S,
        rTrunk: 0.31 * S,
        rCanopyMain: 0.82 * S,
        rCanopySub: 0.56 * S,
        rPeach: 0.115 * S,
        rLantern: 0.15 * S,
        canopyTiers,
        hasLanternAndShrine: hasLanternAndShrine ? 1 : 0
    });

    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_plinth_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, aoBottom: 0.55
    });
    const matGrass = makeMat('mat_grass_mound', 'primary_surface', {
        color: pal.grass, roughness: 0.82, metalness: 0.02, aoBottom: 0.62
    });
    const matBark = makeMat('mat_peach_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark', aoBottom: 0.52
    });
    const matBlossomMain = makeMat('mat_blossom_main', 'primary_surface', {
        color: pal.blossomMain, roughness: 0.56, metalness: 0.02, aoMode: 'warm', aoBottom: 0.72
    });
    const matBlossomLight = makeMat('mat_blossom_light', 'secondary_trim', {
        color: pal.blossomLight, roughness: 0.50, metalness: 0.02, aoMode: 'warm', aoBottom: 0.78
    });
    const matBlossomDeep = makeMat('mat_blossom_deep', 'cloth_accent', {
        color: pal.blossomDeep, roughness: 0.60, metalness: 0.02, aoMode: 'warm', aoBottom: 0.66
    });
    const matLeaf = makeMat('mat_foliage_leaf', 'secondary_trim', {
        color: pal.leaf, roughness: 0.64, metalness: 0.02, aoBottom: 0.65
    });
    const matPeach = makeMat('mat_peach_fruit', 'organic_skin', {
        color: pal.peach, roughness: 0.34, metalness: 0.04, surfaceFinish: 'satin', aoMode: 'warm'
    });
    const matStamen = makeMat('mat_blossom_stamen', 'secondary_trim', {
        color: '#FFD95A', roughness: 0.36, metalness: 0.08
    });
    const matWood = makeMat('mat_garden_wood', 'wood_natural', {
        color: '#8D5E38', roughness: 0.74, metalness: 0.02
    });
    const matBasket = makeMat('mat_woven_basket', 'wood_natural', {
        color: '#B6844E', roughness: 0.78, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBronze = makeMat('mat_garden_bronze', 'metal_hardware', {
        color: '#463E38', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed, baseColor: '#3C7E3B', tipColor: '#8ED06B'
    });
    const matGrassTuft = makeMat('mat_grass_tuft', 'secondary_trim', {
        map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.0, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_pink;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_blossom_main) matByName.mat_blossom_main.color.set(p.blossomMain);
        if (matByName.mat_blossom_light) matByName.mat_blossom_light.color.set(p.blossomLight);
        if (matByName.mat_blossom_deep) matByName.mat_blossom_deep.color.set(p.blossomDeep);
        if (matByName.mat_foliage_leaf) matByName.mat_foliage_leaf.color.set(p.leaf);
        if (matByName.mat_grass_mound) matByName.mat_grass_mound.color.set(p.grass);
        if (matByName.mat_peach_fruit) matByName.mat_peach_fruit.color.set(p.peach);
        if (matByName.mat_peach_bark) matByName.mat_peach_bark.color.set(p.bark);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Miniature Diorama Plinth & Grass Mound ----
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.25],
        [L.rPlinth * 0.99, L.plinthH * 0.82],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthBase = markNamedPart(makeMesh('peach_plinth_base', makeLatheProfile(plinthProfile, 24, [1.04, 1, 0.98], 35), matStone));
    animGroup.add(plinthBase);

    const soilRimProfile = [
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.88, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.90, L.plinthH + 0.04 * S],
        [L.rPlinth * 0.84, L.plinthH + 0.08 * S],
        [0, L.plinthH + 0.08 * S]
    ];
    const soilRim = makeMesh('peach_soil_rim', makeLatheProfile(soilRimProfile, 24, [1.03, 1, 0.97], 35), matSoil);
    animGroup.add(soilRim);

    const grassMound = markNamedPart(makeMesh(
        'peach_grass_mound',
        makeSmoothBlob(L.rPlinth * 0.83, { wSeg: 18, hSeg: 12, amp: 0.06, freq: 2.2, scaleX: 1.03, scaleY: 0.22, scaleZ: 0.97, seed: seed + 3 }),
        matGrass
    ));
    grassMound.position.set(0, L.plinthH + 0.04 * S, 0);
    animGroup.add(grassMound);

    const grassTopY = L.plinthH + L.moundH * 0.82;

    // ---- 2. Branching Flared-Root Bark Trunk ----
    const tree = makeBranchingTree('peach_tree_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.14,
        seed: seed + 11
    });
    tree.group.position.set(0, L.trunkBaseY, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // Sculpted surface roots hugging the grass mound
    const rootAngles = [0.25, 1.55, 2.85, 4.15, 5.35];
    for (const [ri, ang] of rootAngles.entries()) {
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const reach = (0.78 + (ri % 2) * 0.16) * S;
        const pts = [
            [ca * L.rTrunk * 0.45, L.trunkBaseY + 0.36 * S, sa * L.rTrunk * 0.45],
            [ca * (L.rTrunk * 1.35), grassTopY + 0.07 * S, sa * (L.rTrunk * 1.35)],
            [ca * reach, grassTopY - 0.04 * S, sa * reach]
        ];
        const rootGeo = makeTaperedTube(pts, [0.13 * S, 0.085 * S, 0.032 * S], 10, 7, { capEnds: true });
        const rootMesh = makeMesh(`peach_root_${ri + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    // ---- 3. Layered Cloud-Puff Blossom Canopies ----
    const canopyGroup = new THREE.Group();
    canopyGroup.name = 'peach_canopy_group';
    animGroup.add(canopyGroup);

    const canopyCenterWorld = [
        tree.canopyCenter[0],
        L.trunkBaseY + tree.canopyCenter[1],
        tree.canopyCenter[2]
    ];

    const blossomMats = [matBlossomMain, matBlossomLight, matBlossomDeep];
    const puffSpecs = [
        { dx: 0.0, dy: 0.38, dz: 0.0, r: L.rCanopyMain * 1.12, sx: 1.28, sy: 0.72, sz: 1.20, m: 0 },
        { dx: 0.86, dy: 0.08, dz: 0.48, r: L.rCanopyMain * 0.92, sx: 1.22, sy: 0.74, sz: 1.12, m: 1 },
        { dx: -0.88, dy: 0.14, dz: 0.42, r: L.rCanopyMain * 0.96, sx: 1.24, sy: 0.76, sz: 1.14, m: 0 },
        { dx: 0.18, dy: 0.06, dz: -0.88, r: L.rCanopyMain * 0.94, sx: 1.26, sy: 0.74, sz: 1.16, m: 2 },
        { dx: -0.58, dy: -0.14, dz: -0.68, r: L.rCanopyMain * 0.82, sx: 1.18, sy: 0.72, sz: 1.14, m: 1 }
    ];

    const activeCanopyMeshes = [];
    for (let i = 0; i < L.canopyTiers; i++) {
        const sp = puffSpecs[i];
        const tip = tree.branchTips[i % Math.max(1, tree.branchTips.length)];
        const px = tip ? tip.pos[0] * 0.55 + sp.dx * 0.55 * S : sp.dx * S;
        const py = tip ? L.trunkBaseY + tip.pos[1] * 0.55 + (canopyCenterWorld[1] - L.trunkBaseY + sp.dy * S) * 0.45 : canopyCenterWorld[1] + sp.dy * S;
        const pz = tip ? tip.pos[2] * 0.55 + sp.dz * 0.55 * S : sp.dz * S;

        const puffGeo = makeSmoothBlob(sp.r, {
            wSeg: 14, hSeg: 10, amp: 0.13, freq: 2.3,
            scaleX: sp.sx, scaleY: sp.sy, scaleZ: sp.sz, seed: seed + 30 + i * 7
        });
        const puff = markNamedPart(makeMesh(`peach_canopy_tier_${i + 1}`, puffGeo, blossomMats[sp.m]));
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        canopyGroup.add(puff);
        activeCanopyMeshes.push(puff);
    }

    // Secondary accent blossom puffs & fresh green leaf clusters for depth
    const subPuffs = [
        [0.42 * S, 0.58 * S, 0.28 * S, 0.48 * S, matBlossomLight],
        [-0.44 * S, 0.52 * S, -0.26 * S, 0.46 * S, matBlossomMain],
        [0.68 * S, -0.26 * S, -0.32 * S, 0.44 * S, matBlossomDeep],
        [-0.72 * S, -0.22 * S, 0.64 * S, 0.42 * S, matBlossomLight],
        [0.10 * S, -0.18 * S, 0.88 * S, 0.46 * S, matBlossomMain],
        [0.54 * S, -0.30 * S, 0.62 * S, 0.34 * S, matLeaf],
        [-0.64 * S, -0.28 * S, -0.24 * S, 0.36 * S, matLeaf],
        [0.16 * S, -0.32 * S, -0.66 * S, 0.35 * S, matLeaf]
    ];
    for (const [si, [ox, oy, oz, rad, mat]] of subPuffs.entries()) {
        const subGeo = makeSmoothBlob(rad, {
            wSeg: 12, hSeg: 8, amp: 0.14, freq: 2.5,
            scaleX: 1.18, scaleY: 0.72, scaleZ: 1.12, seed: seed + 90 + si * 5
        });
        const sub = makeMesh(`peach_canopy_puff_${si + 1}`, subGeo, mat);
        sub.position.set(canopyCenterWorld[0] + ox, canopyCenterWorld[1] + oy, canopyCenterWorld[2] + oz);
        sub.rotation.y = rand() * Math.PI * 2;
        canopyGroup.add(sub);
    }

    // ---- 4. Hero Blooming Flowers & Ripe Glossy Peaches ----
    const petalGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.3, scaleY: 0.38, scaleZ: 1.0, seed: seed + 140 });
    const stamenGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.75, scaleZ: 1.0, seed: seed + 141 });

    const flowerAnchors = [
        [0.72 * S, 0.22 * S, 0.96 * S, 0.55, 0.35],
        [-0.86 * S, 0.26 * S, 0.84 * S, 0.45, -0.55],
        [0.24 * S, 0.68 * S, 0.62 * S, 0.28, 0.18],
        [-0.22 * S, 0.54 * S, -0.82 * S, -0.45, 2.85],
        [0.88 * S, 0.16 * S, -0.62 * S, -0.35, 1.95],
        [-0.96 * S, 0.04 * S, -0.36 * S, -0.25, -2.25],
        [0.12 * S, 0.02 * S, 1.14 * S, 0.75, 0.08],
        [-0.48 * S, 0.74 * S, 0.18 * S, 0.22, -0.42]
    ];
    for (const [fi, [fx, fy, fz, rx, ry]] of flowerAnchors.entries()) {
        const fGroup = new THREE.Group();
        fGroup.name = `peach_flower_${fi + 1}`;
        fGroup.position.set(canopyCenterWorld[0] + fx, canopyCenterWorld[1] + fy, canopyCenterWorld[2] + fz);
        fGroup.rotation.set(rx, ry, 0);
        const core = makeMesh(`peach_flower_core_${fi + 1}`, stamenGeo, matStamen, false);
        fGroup.add(core);
        for (let p = 0; p < 5; p++) {
            const pa = (p / 5) * Math.PI * 2;
            const pet = makeMesh(`peach_flower_${fi + 1}_p${p + 1}`, petalGeo, p % 2 === 0 ? matBlossomLight : matBlossomMain, false);
            pet.position.set(Math.cos(pa) * 0.075 * S, 0.005 * S, Math.sin(pa) * 0.075 * S);
            pet.rotation.y = -pa;
            fGroup.add(pet);
        }
        canopyGroup.add(fGroup);
    }
    petalGeo.dispose();
    stamenGeo.dispose();

    // Sculpted ripe peaches (closed watertight lathe) hanging beneath the canopy
    const peachProfile = [
        [0, -L.rPeach * 0.95],
        [L.rPeach * 0.42, -L.rPeach * 0.85],
        [L.rPeach * 0.92, -L.rPeach * 0.35],
        [L.rPeach * 1.0, 0.12 * L.rPeach],
        [L.rPeach * 0.82, L.rPeach * 0.72],
        [L.rPeach * 0.34, L.rPeach * 0.96],
        [0, L.rPeach * 0.86]
    ];
    const peachGeo = makeLatheProfile(peachProfile, 14, [1.04, 1.08, 0.98], 40);
    const peachLeafGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.6, scaleY: 0.28, scaleZ: 0.85, seed: seed + 160 });

    const peachPositions = [
        [0.54 * S, -0.34 * S, 0.72 * S],
        [-0.62 * S, -0.30 * S, 0.58 * S],
        [0.78 * S, -0.22 * S, -0.18 * S],
        [-0.44 * S, -0.32 * S, -0.76 * S],
        [0.12 * S, -0.26 * S, -0.88 * S]
    ];
    for (const [pi, [px, py, pz]] of peachPositions.entries()) {
        const fruit = makeMesh(`peach_fruit_${pi + 1}`, peachGeo, matPeach);
        fruit.position.set(canopyCenterWorld[0] + px, canopyCenterWorld[1] + py, canopyCenterWorld[2] + pz);
        fruit.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI * 2, (rand() - 0.5) * 0.25);
        const leaf = makeMesh(`peach_fruit_leaf_${pi + 1}`, peachLeafGeo, matLeaf, false);
        leaf.position.set(0.05 * S, L.rPeach * 0.88, 0);
        leaf.rotation.z = -0.38;
        fruit.add(leaf);
        canopyGroup.add(fruit);
    }

    // ---- 5. Understory Grass Clumps, Stepping Stones & Fallen Petals ----
    const clumpPositions = [
        [0.64 * S, 0.42 * S, 0.28],
        [-0.58 * S, 0.52 * S, 1.45],
        [0.48 * S, -0.66 * S, 2.70],
        [-0.72 * S, -0.44 * S, 4.10]
    ];
    for (const [ci, [cx, cz, cyaw]] of clumpPositions.entries()) {
        const clump = makeGroundFoliageClump(`peach_grass_clump_${ci + 1}`, matGrassTuft, {
            blades: 6, width: 0.28 * S, height: 0.30 * S, tiltDeg: 18, shadow: false
        });
        clump.position.set(cx, grassTopY - 0.03 * S, cz);
        clump.rotation.y = cyaw;
        animGroup.add(clump);
    }

    const stoneAnchors = [
        [0.18 * S, 1.06 * S, 0.24 * S, 1.25, 0.42, 0.95],
        [-0.36 * S, 1.18 * S, 0.19 * S, 1.18, 0.38, 0.90],
        [0.86 * S, -0.78 * S, 0.28 * S, 1.20, 0.65, 1.05]
    ];
    for (const [si, [sx, sz, sr, scx, scy, scz]] of stoneAnchors.entries()) {
        const stGeo = makeSmoothBlob(sr, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: scx, scaleY: scy, scaleZ: scz, seed: seed + 180 + si });
        const st = makeMesh(`peach_garden_stone_${si + 1}`, stGeo, matStone);
        st.position.set(sx, grassTopY + sr * scy * 0.32, sz);
        st.rotation.y = rand() * Math.PI;
        animGroup.add(st);
    }

    const fallenPetalGeo = makeSmoothBlob(0.055 * S, { wSeg: 6, hSeg: 5, amp: 0.06, scaleX: 1.35, scaleY: 0.18, scaleZ: 0.92, seed: seed + 210 });
    const fallenCoords = [
        [0.52, 0.88], [-0.14, 0.92], [-0.88, 0.72], [1.05, 0.34],
        [0.74, -0.44], [-0.94, -0.18], [-0.32, -0.96], [0.34, -1.04]
    ];
    for (const [fi, [fx, fz]] of fallenCoords.entries()) {
        const fp = makeMesh(`peach_fallen_petal_${fi + 1}`, fallenPetalGeo, fi % 2 === 0 ? matBlossomLight : matBlossomMain, false);
        fp.position.set(fx * S, grassTopY + 0.012 * S, fz * S);
        fp.rotation.y = rand() * Math.PI * 2;
        animGroup.add(fp);
    }
    fallenPetalGeo.dispose();

    // ---- 6. Hero Asymmetric Garden Lantern, Stone Shrine & Peach Basket ----
    if (hasLanternAndShrine) {
        // Hanging branch blossom lantern on viewer-left (+X) side
        const branchStart = [0.22 * S, L.trunkBaseY + L.trunkH * 0.76, 0.12 * S];
        const branchEnd = [1.14 * S, L.trunkBaseY + L.trunkH * 0.88, 0.44 * S];
        makeStrutBetween('peach_lantern_branch', branchStart, branchEnd, [0.075 * S, 0.042 * S], matBark, {
            parent: animGroup, embedA: 0.06 * S, embedB: 0.02 * S, radialSeg: 8
        });

        const lanX = branchEnd[0] - 0.08 * S;
        const lanZ = branchEnd[2] - 0.03 * S;
        const lanTopY = branchEnd[1] - 0.30 * S;
        makeStrutBetween('peach_lantern_cord', [lanX, branchEnd[1], lanZ], [lanX, lanTopY + 0.08 * S, lanZ], 0.012 * S, matBronze, {
            parent: animGroup, embed: 0.02 * S, radialSeg: 6
        });

        const lanCapProfile = [
            [0, 0],
            [L.rLantern * 0.82, 0],
            [L.rLantern * 0.95, 0.03 * S],
            [L.rLantern * 0.42, 0.08 * S],
            [0, 0.08 * S]
        ];
        const lanCapTop = makeMesh('peach_lantern_cap_top', makeLatheProfile(lanCapProfile, 12, null, 30), matBronze);
        lanCapTop.position.set(lanX, lanTopY, lanZ);
        animGroup.add(lanCapTop);

        const lanBodyProfile = [
            [0, -0.26 * S],
            [L.rLantern * 0.56, -0.26 * S],
            [L.rLantern * 1.0, -0.18 * S],
            [L.rLantern * 1.02, -0.08 * S],
            [L.rLantern * 0.62, 0.01 * S],
            [0, 0.01 * S]
        ];
        const lanBody = markNamedPart(makeMesh('peach_hanging_lantern', makeLatheProfile(lanBodyProfile, 14, null, 35), matGlow));
        lanBody.position.set(lanX, lanTopY, lanZ);
        animGroup.add(lanBody);

        const lanCapBot = makeMesh('peach_lantern_cap_bot', makeLatheProfile(lanCapProfile, 12, [0.85, -0.75, 0.85], 30), matBronze);
        lanCapBot.position.set(lanX, lanTopY - 0.26 * S, lanZ);
        animGroup.add(lanCapBot);

        const lanTassel = makeMesh('peach_lantern_tassel', makeRoundedBox(0.036 * S, 0.14 * S, 0.036 * S, 0.012 * S, 1, 2.5), matBlossomDeep);
        lanTassel.position.set(lanX, lanTopY - 0.36 * S, lanZ);
        animGroup.add(lanTassel);

        // Miniature carved stone garden lantern (toro) on right-rear (-X, -Z) clamped inside plinth
        const stLanX = -0.92 * S, stLanZ = 0.52 * S;
        const stBase = makeMesh('garden_toro_base', makeRoundedBox(0.38 * S, 0.12 * S, 0.38 * S, 0.03 * S, 2, 2.4), matStone);
        stBase.position.set(stLanX, grassTopY + 0.04 * S, stLanZ);
        const stShaft = makeMesh('garden_toro_shaft', makeRoundedBox(0.18 * S, 0.36 * S, 0.18 * S, 0.03 * S, 2, 2.4, 0.88), matStone);
        stShaft.position.set(stLanX, grassTopY + 0.26 * S, stLanZ);
        const stFirebox = makeMesh('garden_toro_firebox', makeRoundedBox(0.22 * S, 0.18 * S, 0.22 * S, 0.02 * S, 1, 2.5), matGlow);
        stFirebox.position.set(stLanX, grassTopY + 0.52 * S, stLanZ);
        const stRoof = markNamedPart(makeMesh('garden_toro_roof', makeRoundedBox(0.46 * S, 0.14 * S, 0.46 * S, 0.04 * S, 2, 2.4, 0.56), matStone));
        stRoof.position.set(stLanX, grassTopY + 0.66 * S, stLanZ);
        const stFinial = makeMesh('garden_toro_finial', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.25 }), matStone);
        stFinial.position.set(stLanX, grassTopY + 0.76 * S, stLanZ);
        animGroup.add(stBase, stShaft, stFirebox, stRoof, stFinial);

        // Woven harvest basket with ripe peaches on front-right (+X, +Z)
        const bskX = 0.86 * S, bskZ = 0.58 * S;
        const bskProfile = [
            [0, 0],
            [0.20 * S, 0],
            [0.26 * S, 0.16 * S],
            [0.28 * S, 0.24 * S],
            [0.23 * S, 0.24 * S],
            [0.19 * S, 0.06 * S],
            [0, 0.06 * S]
        ];
        const basket = markNamedPart(makeMesh('peach_harvest_basket', makeLatheProfile(bskProfile, 16, null, 35), matBasket));
        basket.position.set(bskX, grassTopY - 0.02 * S, bskZ);
        animGroup.add(basket);

        for (const [bi, [bx, by, bz]] of [[0, [-0.07 * S, 0.18 * S, 0.05 * S]], [1, [0.08 * S, 0.18 * S, 0.04 * S]], [2, [0.0, 0.24 * S, -0.06 * S]]]) {
            const bp = makeMesh(`basket_peach_${bi + 1}`, peachGeo, matPeach);
            bp.position.set(bskX + bx, grassTopY + by, bskZ + bz);
            bp.scale.setScalar(0.84);
            bp.rotation.set(0.2 * bi, bi * 1.7, 0.15);
            animGroup.add(bp);
        }

        // Wooden garden dedication plaque with 512px blossom emblem decal
        const signX = -0.78 * S, signZ = -0.68 * S;
        const signPost = makeMesh('garden_sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.62 * S, 0.09 * S, 0.02 * S, 1, 2.5)), matWood);
        signPost.position.set(signX, grassTopY + 0.28 * S, signZ);
        const signBoard = markNamedPart(makeMesh('garden_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.07 * S, 0.02 * S, 2, 2.5)), matWood));
        signBoard.position.set(signX, grassTopY + 0.56 * S, signZ);
        signBoard.rotation.y = Math.PI * 0.85;
        animGroup.add(signPost, signBoard);

        const plaqueMat = makeCanvasDecal('mat_peach_plaque_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
                bgColor: '#5B3922', primaryColor: '#FFD3E2', accentColor: '#F89BB8'
            });
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PEACH GROVE', w * 0.5, h * 0.86, w * 0.84);
        }, { width: 512, height: 320, roughness: 0.44, metalness: 0.10 });
        mountSurfaceDecal('garden_sign_emblem', signBoard, plaqueMat, [0.46 * S, 0.28 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: signBoard
        });
    }

    peachGeo.dispose();
    peachLeafGeo.dispose();

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.96], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [canopyCenterWorld[0], canopyCenterWorld[1] + L.rCanopyMain * 0.85, canopyCenterWorld[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthBase, { name: 'col_peach_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.trunkMesh, { name: 'col_peach_trunk', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'foliage' });
    addAutoCollider(activeCanopyMeshes, { name: 'col_peach_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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