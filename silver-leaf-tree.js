// Asset: silver_leaf_tree | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi silverwood tree with flared roots, layered silver cloud-puff canopies,
// elven filigree waystone, and hanging moon-dew lantern on a miniature stone diorama plinth.

export const meta = {
    id: 'silver_leaf_tree',
    name: 'Silver Leaf Tree',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_canopy', 'night_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'silver_leaf', 'nature', 'fantasy', 'elven', 'foliage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moon_silver', options: ['moon_silver', 'frost_birch', 'gilded_autumn'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.4, step: 0.2 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasShrineLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Moon Silver Grove', values: { colorway: 'moon_silver', accentColor: '', trunkHeight: 3.4, foliageSpread: 1.0, canopyTiers: 4, hasShrineLantern: true, nightMode: false } },
        compact_min: { label: 'Young Frost Sapling', values: { colorway: 'frost_birch', accentColor: '', trunkHeight: 2.6, foliageSpread: 0.8, canopyTiers: 3, hasShrineLantern: false, nightMode: false } },
        grand_max: { label: 'Elder Silver Canopy', values: { colorway: 'moon_silver', accentColor: '#7CE8FF', trunkHeight: 4.4, foliageSpread: 1.25, canopyTiers: 5, hasShrineLantern: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Shrine Tree', values: { colorway: 'moon_silver', accentColor: '#00E5FF', trunkHeight: 3.6, foliageSpread: 1.05, canopyTiers: 4, hasShrineLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Gilded Silver Autumn', values: { colorway: 'gilded_autumn', accentColor: '#FF9E2C', trunkHeight: 3.8, foliageSpread: 1.15, canopyTiers: 5, hasShrineLantern: false, nightMode: false } }
    },
    relatedAssets: ['elven_moon_archway', 'silver_grove_waystone', 'mossy_crystal_boulder', 'elven_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeStrutBetween, makeBranchingTree,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moon_silver', 'frost_birch', 'gilded_autumn'], 'moon_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.6, 4.4, 3.4);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasShrineLantern = options.hasShrineLantern !== undefined ? Boolean(options.hasShrineLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, trunkHeight, foliageSpread, canopyTiers, hasShrineLantern, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        moon_silver: {
            bark: '#C8CFD8', leafMain: '#D2DDE8', leafLight: '#EEF5FC',
            moss: '#4F9A68', stone: '#7C8694', soil: '#5B4B3E',
            metal: '#C0CCD8', glow: '#66E8FF'
        },
        frost_birch: {
            bark: '#DDE3EA', leafMain: '#BFD4E8', leafLight: '#F0F7FF',
            moss: '#5C988A', stone: '#86919E', soil: '#585452',
            metal: '#B8C6D6', glow: '#80D8FF'
        },
        gilded_autumn: {
            bark: '#B8AEA2', leafMain: '#D8D4C8', leafLight: '#F4E5B8',
            moss: '#6C8F4B', stone: '#837E78', soil: '#624A36',
            metal: '#D4A24C', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moon_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = trunkHeight / 3.4;
    const L = strictLayout({
        S,
        trunkH: trunkHeight,
        rTrunk: 0.34 * Math.pow(S, 0.85),
        rPlinth: 1.55 * Math.max(0.92, Math.min(1.18, S * 0.96)),
        plinthH: 0.24 * S,
        moundH: 0.28 * S,
        spread: foliageSpread,
        tiers: canopyTiers,
        hasShrine: hasShrineLantern ? 1 : 0
    });

    const matStone = makeMat('mat_tree_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSoil = makeMat('mat_tree_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02
    });
    const matMoss = makeMat('mat_tree_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matBark = makeMat('mat_tree_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.82, metalness: 0.04,
        microKind: 'bark', weathering: 'subtle'
    });
    const matLeafMain = makeMat('mat_tree_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.38,
        aoMode: 'cool', aoBottom: 0.62, aoTop: 1.06
    });
    const matLeafLight = makeMat('mat_tree_leaf_light', 'secondary_trim', {
        color: pal.leafLight, roughness: 0.34, metalness: 0.30, hdrMetalness: 0.46,
        aoMode: 'cool', aoBottom: 0.70, aoTop: 1.08
    });
    const matSilverMetal = makeMat('mat_tree_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_tree_glass', 'glass_clear', {
        color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_tree_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: 19, baseColor: pal.moss, tipColor: pal.leafLight
    });
    const matUnderstory = makeMat('mat_tree_understory', 'cloth_accent', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.04, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moon_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tree_bark) matByName.mat_tree_bark.color.set(p.bark);
        if (matByName.mat_tree_leaf_main) matByName.mat_tree_leaf_main.color.set(p.leafMain);
        if (matByName.mat_tree_leaf_light) matByName.mat_tree_leaf_light.color.set(p.leafLight);
        if (matByName.mat_tree_moss) matByName.mat_tree_moss.color.set(p.moss);
        if (matByName.mat_tree_stone) matByName.mat_tree_stone.color.set(p.stone);
        if (matByName.mat_tree_metal) matByName.mat_tree_metal.color.set(p.metal);
        if (matByName.mat_tree_glow) {
            matByName.mat_tree_glow.color.set(g);
            setDayEmissive(matByName.mat_tree_glow, g, 0.24);
            setNightEmissive(matByName.mat_tree_glow, g, 1.55);
        }
    });

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 1.03, 0],
        [L.rPlinth * 1.06, L.plinthH * 0.28],
        [L.rPlinth * 1.00, L.plinthH * 0.84],
        [L.rPlinth * 0.94, L.plinthH],
        [0, L.plinthH]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('silver_tree_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.92, 0],
        [L.rPlinth * 0.95, 0.045 * S],
        [L.rPlinth * 0.88, 0.07 * S],
        [0, 0.07 * S]
    ], 16));
    const rimMesh = makeMesh('plinth_silver_trim', rimGeo, matSilverMetal);
    rimMesh.position.y = L.plinthH - 0.012 * S;
    animGroup.add(rimMesh);

    const moundGeo = makeSmoothBlob(L.rPlinth * 0.84, {
        wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.1,
        scaleX: 1.0, scaleY: (L.moundH / (L.rPlinth * 0.84)) * 1.35, scaleZ: 1.0, seed: 11
    });
    const moundMesh = markNamedPart(makeMesh('silver_tree_mound', moundGeo, matMoss));
    moundMesh.position.y = L.plinthH + 0.03 * S;
    animGroup.add(moundMesh);

    const soilCapGeo = makeLatheProfile([
        [0, 0],
        [L.rTrunk * 2.15, 0],
        [L.rTrunk * 1.95, 0.08 * S],
        [0, 0.10 * S]
    ], 12);
    const soilCap = makeMesh('root_soil_bed', soilCapGeo, matSoil);
    soilCap.position.y = L.plinthH + L.moundH * 0.48;
    animGroup.add(soilCap);

    const trunkBaseY = L.plinthH + L.moundH * 0.52;
    const tree = makeBranchingTree('silver_tree_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.68,
        branchCount: 5,
        subBranches: 2,
        lean: 0.07,
        seed: 42
    });
    tree.group.position.set(0, trunkBaseY - 0.06 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    for (let r = 0; r < 4; r++) {
        const ang = (r / 4) * Math.PI * 2 + 0.42 + (rand() - 0.5) * 0.25;
        const rLen = L.rPlinth * (0.52 + rand() * 0.14);
        const pts = [
            [Math.cos(ang) * L.rTrunk * 0.55, trunkBaseY + 0.42 * S, Math.sin(ang) * L.rTrunk * 0.55],
            [Math.cos(ang) * rLen * 0.54, trunkBaseY + 0.18 * S, Math.sin(ang) * rLen * 0.54],
            [Math.cos(ang) * rLen, trunkBaseY - 0.04 * S, Math.sin(ang) * rLen]
        ];
        const rootGeo = makeTaperedTube(pts, [L.rTrunk * 0.46, L.rTrunk * 0.30, L.rTrunk * 0.13], 8, 7);
        const rootMesh = makeMesh(`silver_root_spur_${r + 1}`, rootGeo, matBark);
        animGroup.add(rootMesh);
    }

    const trunkYOffset = trunkBaseY - 0.06 * S;
    const crownCenterY = trunkYOffset + tree.canopyCenter[1];
    const canopyMeshes = [];

    const mainCrownGeo = makeSmoothBlob(0.92 * S * L.spread, {
        wSeg: 14, hSeg: 10, amp: 0.14, freq: 2.4,
        scaleX: 1.18, scaleY: 0.72, scaleZ: 1.14, seed: 101
    });
    const mainCrown = markNamedPart(makeMesh('silver_canopy_apex', mainCrownGeo, matLeafLight));
    mainCrown.position.set(tree.canopyCenter[0], crownCenterY + 0.42 * S, tree.canopyCenter[2]);
    animGroup.add(mainCrown);
    canopyMeshes.push(mainCrown);

    const tipStep = Math.max(1, Math.floor(tree.branchTips.length / Math.max(4, L.tiers + 2)));
    let puffIdx = 0;
    for (let i = 0; i < tree.branchTips.length && puffIdx < L.tiers + 3; i += tipStep) {
        const tip = tree.branchTips[i];
        const isUpper = (puffIdx % 2 === 1);
        const rPuff = (0.64 + (puffIdx % 3) * 0.09) * S * L.spread;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 12, hSeg: 9, amp: 0.15, freq: 2.6,
            scaleX: 1.24, scaleY: 0.66, scaleZ: 1.18, seed: 200 + puffIdx * 17
        });
        const puff = makeMesh(`silver_canopy_puff_${puffIdx + 1}`, puffGeo, isUpper ? matLeafLight : matLeafMain);
        puff.position.set(
            tip.pos[0] * L.spread * 0.92,
            trunkYOffset + tip.pos[1] + (isUpper ? 0.18 : 0.04) * S,
            tip.pos[2] * L.spread * 0.92
        );
        puff.rotation.set((rand() - 0.5) * 0.12, puffIdx * 1.15, (rand() - 0.5) * 0.12);
        animGroup.add(puff);
        canopyMeshes.push(puff);
        puffIdx++;
    }

    for (let t = 0; t < L.tiers; t++) {
        const ang = (t / L.tiers) * Math.PI * 2 + 0.35;
        const rOrbit = (0.86 + (t % 2) * 0.24) * S * L.spread;
        const tierY = crownCenterY - 0.18 * S + (t % 2) * 0.30 * S;
        const rBlob = (0.58 + (t % 2) * 0.10) * S * L.spread;
        const tGeo = makeSmoothBlob(rBlob, {
            wSeg: 11, hSeg: 8, amp: 0.16, freq: 2.8,
            scaleX: 1.28, scaleY: 0.62, scaleZ: 1.12, seed: 310 + t * 23
        });
        const tMesh = makeMesh(`silver_canopy_tier_${t + 1}`, tGeo, t % 2 === 0 ? matLeafMain : matLeafLight);
        tMesh.position.set(Math.cos(ang) * rOrbit, tierY, Math.sin(ang) * rOrbit);
        tMesh.rotation.y = ang;
        animGroup.add(tMesh);
        canopyMeshes.push(tMesh);
    }

    const leafSprigGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.055 * S, 0.08 * S],
        [0.085 * S, 0.20 * S],
        [0.045 * S, 0.34 * S],
        [0, 0.44 * S]
    ], 8, [1.0, 1.0, 0.32]));
    const budGeo = makeLatheProfile([
        [0, 0],
        [0.058 * S, 0.05 * S],
        [0.068 * S, 0.11 * S],
        [0.032 * S, 0.19 * S],
        [0, 0.23 * S]
    ], 10);

    for (let b = 0; b < 5; b++) {
        const ang = (b / 5) * Math.PI * 2 + 0.65;
        const rOrb = (0.98 + (b % 2) * 0.18) * S * L.spread;
        const topY = crownCenterY - 0.14 * S + (b % 2) * 0.16 * S;
        const bx = Math.cos(ang) * rOrb;
        const bz = Math.sin(ang) * rOrb;

        const sprig = makeMesh(`silver_leaf_sprig_${b + 1}`, leafSprigGeo, matSilverMetal);
        sprig.position.set(bx * 0.94, topY + 0.04 * S, bz * 0.94);
        sprig.rotation.set(0.55, -ang + Math.PI * 0.5, 0.25);
        animGroup.add(sprig);

        const dropLen = (0.28 + (b % 2) * 0.12) * S;
        makeStrutBetween(
            `moon_dew_stem_${b + 1}`,
            [bx, topY + 0.06 * S, bz],
            [bx, topY - dropLen, bz],
            0.011 * S, matSilverMetal, { parent: animGroup, embed: 0.02 * S }
        );
        const bud = makeMesh(`moon_dew_blossom_${b + 1}`, budGeo, matGlow, false);
        bud.position.set(bx, topY - dropLen - 0.18 * S, bz);
        animGroup.add(bud);
    }
    leafSprigGeo.dispose();
    budGeo.dispose();

    const boulderConfigs = [
        { ang: -0.75, dist: L.rPlinth * 0.58, r: 0.26 * S, sx: 1.25, sy: 0.72, sz: 1.05 },
        { ang: 2.35, dist: L.rPlinth * 0.62, r: 0.29 * S, sx: 1.15, sy: 0.78, sz: 1.20 },
        { ang: 3.45, dist: L.rPlinth * 0.55, r: 0.22 * S, sx: 1.20, sy: 0.68, sz: 0.95 }
    ];
    for (let bi = 0; bi < boulderConfigs.length; bi++) {
        const bc = boulderConfigs[bi];
        const bGeo = makeSmoothBlob(bc.r, {
            wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2,
            scaleX: bc.sx, scaleY: bc.sy, scaleZ: bc.sz, seed: 400 + bi * 19
        });
        const boulder = makeMesh(`grove_boulder_${bi + 1}`, bGeo, matStone);
        boulder.position.set(Math.cos(bc.ang) * bc.dist, L.plinthH + bc.r * bc.sy * 0.45, Math.sin(bc.ang) * bc.dist);
        boulder.rotation.set((rand() - 0.5) * 0.14, bc.ang, (rand() - 0.5) * 0.14);
        animGroup.add(boulder);
    }

    for (let fi = 0; fi < 4; fi++) {
        const ang = (fi / 4) * Math.PI * 2 + 0.18;
        const dist = L.rPlinth * (0.56 + (fi % 2) * 0.08);
        const clump = makeGroundFoliageClump(`understory_fern_${fi + 1}`, matUnderstory, {
            blades: 6, width: 0.22 * S, height: 0.32 * S, tiltDeg: 34, shadow: false
        });
        clump.position.set(Math.cos(ang) * dist, L.plinthH + L.moundH * 0.30, Math.sin(ang) * dist);
        clump.rotation.y = ang + 0.5;
        animGroup.add(clump);
    }

    if (hasShrineLantern) {
        const stoneX = L.rPlinth * 0.48;
        const stoneZ = L.rPlinth * 0.44;
        const waystoneW = 0.46 * S;
        const waystoneH = 0.78 * S;
        const waystoneD = 0.22 * S;
        const waystone = markNamedPart(makeMesh(
            'elven_waystone',
            bakeConvexEdgeHighlight(makeRoundedBox(waystoneW, waystoneH, waystoneD, 0.045 * S, 2, 2.4, 0.82)),
            matStone
        ));
        waystone.position.set(stoneX, L.plinthH + waystoneH * 0.44, stoneZ);
        waystone.rotation.set(0.04, 0.42, -0.04);
        animGroup.add(waystone);

        const filigreeMat = makeCanvasDecal('mat_elven_waystone_filigree', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.stone, primaryColor: pal.leafLight, accentColor: glowHex, transparentBg: true
            });
        }, {
            width: 512, height: 512, roughness: 0.28, metalness: 0.22,
            emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.12,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
        });
        mountSurfaceDecal('waystone_filigree_decal', waystone, filigreeMat, [waystoneW * 0.68, waystoneH * 0.64], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        const postX = -L.rPlinth * 0.50;
        const postZ = L.rPlinth * 0.42;
        const postBaseY = L.plinthH + 0.06 * S;
        const postTopY = postBaseY + 1.48 * S;
        const crookPts = [
            [postX, postBaseY - 0.04 * S, postZ],
            [postX - 0.06 * S, postBaseY + 0.72 * S, postZ + 0.02 * S],
            [postX - 0.04 * S, postTopY, postZ + 0.08 * S],
            [postX + 0.24 * S, postTopY + 0.10 * S, postZ + 0.20 * S],
            [postX + 0.34 * S, postTopY - 0.04 * S, postZ + 0.24 * S]
        ];
        const crookMesh = markNamedPart(makeMesh('lantern_crook_post', makeTaperedTube(crookPts, [0.055 * S, 0.042 * S, 0.032 * S, 0.024 * S, 0.018 * S], 14, 8), matSilverMetal));
        animGroup.add(crookMesh);

        const lantX = postX + 0.34 * S;
        const lantZ = postZ + 0.24 * S;
        const hookY = postTopY - 0.04 * S;
        const lantTopY = hookY - 0.16 * S;
        makeStrutBetween('lantern_hang_chain', [lantX, hookY + 0.02 * S, lantZ], [lantX, lantTopY, lantZ], 0.012 * S, matSilverMetal, { parent: animGroup, embed: 0.015 * S });

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.13 * S, 0], [0.10 * S, 0.06 * S], [0.03 * S, 0.12 * S], [0, 0.14 * S]
        ], 8));
        const lantCap = markNamedPart(makeMesh('silver_lantern_cap', capGeo, matSilverMetal));
        lantCap.position.set(lantX, lantTopY - 0.10 * S, lantZ);
        animGroup.add(lantCap);

        const glassGeo = makeLatheProfile([
            [0, 0], [0.082 * S, 0], [0.096 * S, 0.11 * S], [0.084 * S, 0.22 * S], [0, 0.22 * S]
        ], 10);
        const lantGlass = makeMesh('silver_lantern_glass', glassGeo, matGlass, false);
        lantGlass.position.set(lantX, lantTopY - 0.32 * S, lantZ);
        animGroup.add(lantGlass);

        const orbGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.04, seed: 77 });
        const lantCore = makeMesh('silver_lantern_core', orbGeo, matGlow, false);
        lantCore.position.set(lantX, lantTopY - 0.21 * S, lantZ);
        animGroup.add(lantCore);

        const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.04 * S, 0.02 * S], [0.11 * S, 0.07 * S], [0.10 * S, 0.10 * S], [0, 0.10 * S]
        ], 8));
        const lantBase = makeMesh('silver_lantern_base', baseGeo, matSilverMetal);
        lantBase.position.set(lantX, lantTopY - 0.41 * S, lantZ);
        animGroup.add(lantBase);
    }

    addSocket('front_entry', animGroup, [0, L.plinthH + L.moundH * 0.45, L.rPlinth * 0.74], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [tree.canopyCenter[0], crownCenterY + 1.08 * S * L.spread, tree.canopyCenter[2]], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('familiar_perch', animGroup, [L.rTrunk * 1.45, trunkBaseY + L.trunkH * 0.62, L.rTrunk * 0.85], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthMesh, tree.group], { name: 'col_silver_tree_trunk', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addCollider({
        name: 'col_silver_tree_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [tree.canopyCenter[0], crownCenterY + 0.12 * S, tree.canopyCenter[2]],
        radius: 1.42 * S * L.spread,
        layer: 'foliage'
    });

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