// Asset: cherry_blossom_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl chibi hero sakura tree with flared branching trunk, layered blossom cloud canopy, and optional stone toro lantern & ema plaque.
// Static diorama rig with localized lantern night emissives and grounded mossy plinth.

export const meta = {
    id: 'cherry_blossom_tree',
    name: 'Cherry Blossom Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_hero_tree', 'night_lantern_glow', 'equippable_sockets'],
    sceneTags: ['tree', 'cherry_blossom', 'sakura', 'nature', 'spring', 'japan', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_sakura', options: ['spring_sakura', 'ivory_yoshino', 'autumn_blush', 'moonlit_plum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.6, min: 1.9, max: 3.4, step: 0.25 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasShrineLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Sakura Hero', values: { season: 'spring_sakura', accentColor: '', trunkHeight: 2.6, canopyTiers: 4, hasShrineLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Yoshino Sapling', values: { season: 'ivory_yoshino', accentColor: '', trunkHeight: 1.9, canopyTiers: 3, hasShrineLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Shrine Sakura', values: { season: 'spring_sakura', accentColor: '', trunkHeight: 3.4, canopyTiers: 5, hasShrineLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Lantern Sakura', values: { season: 'moonlit_plum', accentColor: '#FF9E2C', trunkHeight: 2.85, canopyTiers: 4, hasShrineLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Blush Canopy', values: { season: 'autumn_blush', accentColor: '#FFB86C', trunkHeight: 2.35, canopyTiers: 5, hasShrineLantern: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['stone_toro_lantern', 'wooden_torii_gate', 'koi_garden_bridge', 'mossy_stepping_stones'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, makeBranchingTree, makeGroundFoliageClump,
        makeFoliageAlphaTexture, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_sakura', 'ivory_yoshino', 'autumn_blush', 'moonlit_plum'], 'spring_sakura');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.9, 3.4, 2.6);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasShrineLantern = options.hasShrineLantern !== undefined ? Boolean(options.hasShrineLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasShrineLantern, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_sakura: {
            blossomMain: '#F7B2C4', blossomDeep: '#E37E9D', blossomCream: '#FFE8F0',
            bark: '#5B3E36', moss: '#5BA34A', stone: '#7C8490', glow: '#FF9E2C'
        },
        ivory_yoshino: {
            blossomMain: '#FBE7ED', blossomDeep: '#EAB8C7', blossomCream: '#FFF8FA',
            bark: '#63473D', moss: '#68B052', stone: '#868D98', glow: '#FFB84D'
        },
        autumn_blush: {
            blossomMain: '#F29A86', blossomDeep: '#D4605B', blossomCream: '#FFD5BE',
            bark: '#54382E', moss: '#8A9642', stone: '#767B84', glow: '#FF8C32'
        },
        moonlit_plum: {
            blossomMain: '#D98AB8', blossomDeep: '#9E4C7E', blossomCream: '#F5CEE6',
            bark: '#46323A', moss: '#427A58', stone: '#687182', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_sakura;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.88 * S,
        plinthH: 0.24 * S,
        mossH: 0.14 * S,
        trunkH: trunkHeight * S,
        rBase: 0.34 * S,
        canopySpread: (1.55 + (canopyTiers - 3) * 0.18) * S,
        rLanternFoot: 0.28 * S,
        lanternH: 1.12 * S
    });

    const matBark = makeMat('mat_sakura_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark' });
    const matMoss = makeMat('mat_sakura_moss', 'primary_surface', { color: pal.moss, roughness: 0.82, metalness: 0.02, aoMode: 'warm' });
    const matStone = makeMat('mat_sakura_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matTimber = makeMat('mat_sakura_timber', 'wood_natural', { color: '#9C6B3F', roughness: 0.72, metalness: 0.02 });
    const matBlossomMain = makeMat('mat_sakura_blossom_main', 'primary_surface', { color: pal.blossomMain, roughness: 0.46, metalness: 0.03, aoMode: 'warm' });
    const matBlossomDeep = makeMat('mat_sakura_blossom_deep', 'primary_surface', { color: pal.blossomDeep, roughness: 0.52, metalness: 0.02, aoMode: 'warm' });
    const matBlossomCream = makeMat('mat_sakura_blossom_cream', 'secondary_trim', { color: pal.blossomCream, roughness: 0.42, metalness: 0.03, aoMode: 'warm' });
    const matCord = makeMat('mat_sakura_cord', 'cloth_accent', { color: '#C93B4B', roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matBrass = makeMat('mat_sakura_brass', 'metal_hardware', { color: '#E2B44F', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_sakura_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', { baseColor: pal.moss, tipColor: '#98D46A', seed: seed + 17 });
    const matGrassCard = makeMat('mat_sakura_grass_card', 'primary_surface', {
        map: grassTex, color: '#FFFFFF', roughness: 0.80, metalness: 0.02,
        alphaTest: 0.35, side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_sakura;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sakura_blossom_main) matByName.mat_sakura_blossom_main.color.set(p.blossomMain);
        if (matByName.mat_sakura_blossom_deep) matByName.mat_sakura_blossom_deep.color.set(p.blossomDeep);
        if (matByName.mat_sakura_blossom_cream) matByName.mat_sakura_blossom_cream.color.set(p.blossomCream);
        if (matByName.mat_sakura_bark) matByName.mat_sakura_bark.color.set(p.bark);
        if (matByName.mat_sakura_moss) matByName.mat_sakura_moss.color.set(p.moss);
        if (matByName.mat_sakura_stone) matByName.mat_sakura_stone.color.set(p.stone);
        if (matByName.mat_sakura_lantern_glow) {
            matByName.mat_sakura_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_sakura_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_sakura_lantern_glow, g, 1.55);
        }
    });

    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.28],
        [L.rPlinth * 0.98, L.plinthH * 0.82],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthBase = markNamedPart(makeMesh('sakura_stone_plinth', makeLatheProfile(plinthProfile, 20), matStone));
    animGroup.add(plinthBase);

    const mossCapProfile = [
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.86, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.84, L.plinthH + L.mossH * 0.55],
        [L.rPlinth * 0.62, L.plinthH + L.mossH],
        [0, L.plinthH + L.mossH * 1.12]
    ];
    const mossMound = markNamedPart(makeMesh('sakura_moss_mound', makeLatheProfile(mossCapProfile, 20), matMoss));
    animGroup.add(mossMound);

    const moundTopY = L.plinthH + L.mossH * 0.92;

    const tree = makeBranchingTree('sakura_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.14,
        seed: seed + 101
    });
    tree.group.position.set(-0.08 * S, moundTopY - 0.05 * S, -0.06 * S);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2 + 0.35;
        const rootPts = [
            [-0.08 * S + Math.cos(ang) * L.rBase * 0.72, moundTopY + 0.24 * S, -0.06 * S + Math.sin(ang) * L.rBase * 0.72],
            [-0.08 * S + Math.cos(ang) * L.rBase * 1.55, moundTopY + 0.08 * S, -0.06 * S + Math.sin(ang) * L.rBase * 1.55],
            [-0.08 * S + Math.cos(ang) * L.rBase * 2.35, moundTopY - 0.05 * S, -0.06 * S + Math.sin(ang) * L.rBase * 2.35]
        ];
        const rootMesh = makeMesh(`sakura_root_${ri + 1}`, makeTaperedTube(rootPts, [0.13 * S, 0.095 * S, 0.045 * S], 8, 8), matBark);
        animGroup.add(rootMesh);
    }

    const canopyGroup = makeGroup('sakura_canopy_group');
    animGroup.add(canopyGroup);

    const tipWorld = (tip) => [
        tip.pos[0] + tree.group.position.x,
        tip.pos[1] + tree.group.position.y,
        tip.pos[2] + tree.group.position.z
    ];
    const centerWorld = [
        tree.canopyCenter[0] + tree.group.position.x,
        tree.canopyCenter[1] + tree.group.position.y,
        tree.canopyCenter[2] + tree.group.position.z
    ];

    const puffAnchors = [];
    const usableTips = tree.branchTips.slice(0, Math.min(tree.branchTips.length, canopyTiers * 2 + 2));
    for (let ti = 0; ti < usableTips.length; ti++) {
        const wp = tipWorld(usableTips[ti]);
        const rPuff = (0.58 + (ti % 3) * 0.12) * S;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 14, hSeg: 10, amp: 0.13, freq: 2.1,
            scaleX: 1.28, scaleY: 0.76, scaleZ: 1.22, seed: seed + 200 + ti * 13
        });
        const matChoice = ti % 3 === 0 ? matBlossomDeep : matBlossomMain;
        const puff = makeMesh(`sakura_canopy_puff_${ti + 1}`, puffGeo, matChoice);
        puff.position.set(wp[0], wp[1] + 0.08 * S, wp[2]);
        puff.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        canopyGroup.add(puff);
        puffAnchors.push({ pos: [puff.position.x, puff.position.y, puff.position.z], rPuff });
    }

    const crownConfigs = [
        { ox: 0, oy: 0.44 * S, oz: 0, r: 0.96 * S, sx: 1.32, sy: 0.72, sz: 1.28, mat: matBlossomMain, named: true },
        { ox: 0.56 * S, oy: 0.24 * S, oz: 0.42 * S, r: 0.74 * S, sx: 1.22, sy: 0.74, sz: 1.18, mat: matBlossomCream, named: false },
        { ox: -0.62 * S, oy: 0.28 * S, oz: 0.30 * S, r: 0.78 * S, sx: 1.26, sy: 0.72, sz: 1.15, mat: matBlossomMain, named: false },
        { ox: -0.24 * S, oy: 0.18 * S, oz: -0.64 * S, r: 0.80 * S, sx: 1.24, sy: 0.74, sz: 1.22, mat: matBlossomDeep, named: false },
        { ox: 0.48 * S, oy: 0.16 * S, oz: -0.52 * S, r: 0.72 * S, sx: 1.20, sy: 0.74, sz: 1.20, mat: matBlossomCream, named: false }
    ];
    let canopyTopY = centerWorld[1] + 0.85 * S;
    for (let ci = 0; ci < canopyTiers; ci++) {
        const cfg = crownConfigs[ci];
        const crownGeo = makeSmoothBlob(cfg.r, {
            wSeg: 14, hSeg: 10, amp: 0.12, freq: 2.0,
            scaleX: cfg.sx, scaleY: cfg.sy, scaleZ: cfg.sz, seed: seed + 400 + ci * 19
        });
        const crown = makeMesh(`sakura_crown_tier_${ci + 1}`, crownGeo, cfg.mat);
        crown.position.set(centerWorld[0] + cfg.ox, centerWorld[1] + cfg.oy, centerWorld[2] + cfg.oz);
        if (cfg.named) markNamedPart(crown);
        canopyGroup.add(crown);
        const topCandidate = crown.position.y + cfg.r * cfg.sy;
        if (topCandidate > canopyTopY) canopyTopY = topCandidate;
        puffAnchors.push({ pos: [crown.position.x, crown.position.y, crown.position.z], rPuff: cfg.r });
    }

    const rosettePetalGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.35, scaleY: 0.42, scaleZ: 1.35, seed: seed + 511 });
    const stamenGeo = makeSmoothBlob(0.042 * S, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 1.0, scaleY: 0.75, scaleZ: 1.0, seed: seed + 523 });
    const rosetteCount = Math.min(8, puffAnchors.length);
    for (let bi = 0; bi < rosetteCount; bi++) {
        const anchor = puffAnchors[bi];
        const ang = (bi / rosetteCount) * Math.PI * 2 + 0.4;
        const rx = anchor.pos[0] + Math.cos(ang) * anchor.rPuff * 0.92;
        const ry = anchor.pos[1] + 0.14 * S;
        const rz = anchor.pos[2] + Math.sin(ang) * anchor.rPuff * 0.92;
        const blossom = makeMesh(`sakura_rosette_${bi + 1}`, rosettePetalGeo, bi % 2 === 0 ? matBlossomCream : matBlossomMain);
        blossom.position.set(rx, ry, rz);
        blossom.rotation.set(0.35 * Math.sin(ang), ang, -0.35 * Math.cos(ang));
        const stamen = makeMesh(`sakura_stamen_${bi + 1}`, stamenGeo, matBrass, false);
        stamen.position.set(rx + Math.cos(ang) * 0.03 * S, ry + 0.04 * S, rz + Math.sin(ang) * 0.03 * S);
        canopyGroup.add(blossom, stamen);
    }
    rosettePetalGeo.dispose();
    stamenGeo.dispose();

    const rockSpecs = [
        { x: -0.96 * S, z: 0.76 * S, r: 0.24 * S, sx: 1.25, sy: 0.72, sz: 1.08 },
        { x: -1.12 * S, z: -0.58 * S, r: 0.28 * S, sx: 1.18, sy: 0.78, sz: 1.12 },
        { x: 0.84 * S, z: -0.82 * S, r: 0.22 * S, sx: 1.30, sy: 0.68, sz: 1.05 }
    ];
    for (let ki = 0; ki < rockSpecs.length; ki++) {
        const rk = rockSpecs[ki];
        const rGeo = makeSmoothBlob(rk.r, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: seed + 610 + ki * 17 });
        const rock = makeMesh(`sakura_moss_rock_${ki + 1}`, rGeo, matStone);
        rock.position.set(rk.x, L.plinthH + rk.r * rk.sy * 0.42, rk.z);
        rock.rotation.y = rand() * Math.PI * 2;
        animGroup.add(rock);
    }

    const clumpPositions = [
        [-0.56 * S, 0.78 * S],
        [0.48 * S, -0.68 * S],
        [-0.78 * S, -0.32 * S],
        [0.64 * S, 0.28 * S]
    ];
    for (let gi = 0; gi < clumpPositions.length; gi++) {
        const [gx, gz] = clumpPositions[gi];
        const clump = makeGroundFoliageClump(`sakura_grass_clump_${gi + 1}`, matGrassCard, {
            blades: 5, width: 0.30 * S, height: 0.26 * S, tiltDeg: 22
        });
        clump.position.set(gx, moundTopY - 0.03 * S, gz);
        clump.rotation.y = gi * 1.4;
        animGroup.add(clump);
    }

    const petalGeo = makeSmoothBlob(0.065 * S, { wSeg: 6, hSeg: 5, amp: 0.06, scaleX: 1.45, scaleY: 0.24, scaleZ: 1.15, seed: seed + 701 });
    const petalSpots = [
        [-0.24 * S, 1.02 * S], [0.28 * S, 0.96 * S], [-0.82 * S, 0.24 * S],
        [0.14 * S, 1.24 * S], [0.76 * S, -0.22 * S], [-0.36 * S, -0.94 * S]
    ];
    for (let pi = 0; pi < petalSpots.length; pi++) {
        const [px, pz] = petalSpots[pi];
        const petal = makeMesh(`sakura_fallen_petal_${pi + 1}`, petalGeo, pi % 2 === 0 ? matBlossomCream : matBlossomMain, false);
        petal.position.set(px, L.plinthH + L.mossH * 0.62, pz);
        petal.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(petal);
    }
    petalGeo.dispose();

    if (hasShrineLantern) {
        const lanX = 0.88 * S;
        const lanZ = 0.62 * S;
        const lanBaseY = L.plinthH + 0.04 * S;

        const lanFoot = markNamedPart(makeMesh('sakura_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(L.rLanternFoot * 2, 0.14 * S, L.rLanternFoot * 2, 0.03 * S, 2, 2.5)), matStone));
        lanFoot.position.set(lanX, lanBaseY + 0.07 * S, lanZ);
        animGroup.add(lanFoot);

        const pillarProfile = [
            [0, 0], [0.16 * S, 0], [0.12 * S, 0.08 * S], [0.105 * S, 0.42 * S], [0.18 * S, 0.50 * S], [0, 0.50 * S]
        ];
        const lanPillar = makeMesh('sakura_lantern_pillar', makeLatheProfile(pillarProfile, 12), matStone);
        lanPillar.position.set(lanX, lanBaseY + 0.12 * S, lanZ);
        animGroup.add(lanPillar);

        const fireboxY = lanBaseY + 0.74 * S;
        const fireboxCore = markNamedPart(makeMesh('sakura_lantern_core', makeRoundedBox(0.22 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.4), matGlow, false));
        fireboxCore.position.set(lanX, fireboxY, lanZ);
        animGroup.add(fireboxCore);

        const cornerGeo = makeRoundedBox(0.055 * S, 0.28 * S, 0.055 * S, 0.012 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bar = makeMesh(`lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matStone);
                bar.position.set(lanX + sx * 0.115 * S, fireboxY, lanZ + sz * 0.115 * S);
                animGroup.add(bar);
            }
        }
        cornerGeo.dispose();

        const roofProfile = [
            [0, 0], [0.34 * S, 0], [0.36 * S, 0.05 * S], [0.22 * S, 0.16 * S],
            [0.09 * S, 0.22 * S], [0.07 * S, 0.28 * S], [0.03 * S, 0.34 * S], [0, 0.36 * S]
        ];
        const lanRoof = markNamedPart(makeMesh('sakura_lantern_roof', makeLatheProfile(roofProfile, 12), matStone));
        lanRoof.position.set(lanX, fireboxY + 0.13 * S, lanZ);
        animGroup.add(lanRoof);

        const boughAnchor = [
            tree.group.position.x - 0.56 * S,
            moundTopY + L.trunkH * 0.68,
            tree.group.position.z + 0.46 * S
        ];
        makeStrutBetween('sakura_ema_bough',
            [tree.group.position.x - 0.06 * S, moundTopY + L.trunkH * 0.58, tree.group.position.z + 0.04 * S],
            boughAnchor, [0.075 * S, 0.045 * S], matBark, { parent: animGroup, embed: 0.04 * S }
        );

        const emaW = 0.34 * S, emaH = 0.28 * S;
        const emaPts = [
            [-emaW * 0.5, -emaH * 0.5],
            [emaW * 0.5, -emaH * 0.5],
            [emaW * 0.5, emaH * 0.18],
            [0, emaH * 0.5],
            [-emaW * 0.5, emaH * 0.18]
        ];
        const emaPlaque = markNamedPart(makeMesh('sakura_ema_plaque', makeBeveledExtrude(emaPts, 0.04 * S, 0.008 * S, { cornerRadius: 0.01 * S }), matTimber));
        const emaY = boughAnchor[1] - 0.34 * S;
        emaPlaque.position.set(boughAnchor[0], emaY, boughAnchor[2]);
        animGroup.add(emaPlaque);

        for (const sx of [-0.07 * S, 0.07 * S]) {
            makeStrutBetween(`sakura_ema_cord_${sx > 0 ? 'l' : 'r'}`,
                [boughAnchor[0] + sx * 0.4, boughAnchor[1], boughAnchor[2]],
                [boughAnchor[0] + sx, emaY + emaH * 0.34, boughAnchor[2]],
                0.011 * S, matCord, { parent: animGroup, embed: 0.015 * S }
            );
        }

        const emaDecalMat = makeCanvasDecal('mat_sakura_ema_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
                bgColor: '#F5E7CE', primaryColor: '#C93B4B', accentColor: '#E2B44F'
            });
        }, { width: 512, height: 512, roughness: 0.44, metalness: 0.08 });
        mountSurfaceDecal('sakura_ema_crest', emaPlaque, emaDecalMat, [0.20 * S, 0.18 * S], {
            face: '+z', offsetUV: [0, -0.02 * S], surfaceOffset: 0.005 * S, parent: animGroup
        });

        const stepGeo = makeRoundedBox(0.38 * S, 0.07 * S, 0.30 * S, 0.03 * S, 2, 2.4);
        for (const [si, sx, sz] of [[1, -0.22 * S, 1.18 * S], [2, 0.26 * S, 1.34 * S]]) {
            const st = makeMesh(`sakura_step_stone_${si}`, stepGeo, matStone);
            st.position.set(sx, L.plinthH + 0.035 * S, sz);
            st.rotation.y = si === 1 ? 0.22 : -0.18;
            animGroup.add(st);
        }
        stepGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.86], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('canopy_perch', animGroup, [centerWorld[0] + 0.42 * S, moundTopY + L.trunkH * 0.94, centerWorld[2] + 0.38 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [centerWorld[0], canopyTopY, centerWorld[2]], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(plinthBase, { name: 'col_sakura_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.group, { name: 'col_sakura_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_sakura_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}