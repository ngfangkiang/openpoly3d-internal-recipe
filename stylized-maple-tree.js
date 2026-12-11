// Asset: stylized_maple_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi autumn maple tree diorama with branching flared trunk, layered cloud-puff canopy, and garden lantern.

export const meta = {
    id: 'stylized_maple_tree',
    name: 'Autumn Maple Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'maple', 'autumn', 'forest', 'nature', 'garden', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'autumn_crimson', options: ['autumn_crimson', 'golden_amber', 'summer_jade', 'sakura_blush'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.6, min: 1.9, max: 3.4, step: 0.15 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasShrineLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Autumn Maple', values: { season: 'autumn_crimson', accentColor: '', trunkHeight: 2.6, canopyTiers: 4, hasShrineLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Jade Sapling', values: { season: 'summer_jade', accentColor: '', trunkHeight: 1.9, canopyTiers: 3, hasShrineLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Golden Maple', values: { season: 'golden_amber', accentColor: '', trunkHeight: 3.4, canopyTiers: 5, hasShrineLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Maple', values: { season: 'autumn_crimson', accentColor: '#FF9E2C', trunkHeight: 2.75, canopyTiers: 4, hasShrineLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Sakura Maple', values: { season: 'sakura_blush', accentColor: '#FF7EA8', trunkHeight: 3.05, canopyTiers: 5, hasShrineLantern: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mossy_garden_boulder', 'carved_stone_toro_lantern', 'wooden_park_bench', 'autumn_shrub_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeTaperedTube, makeImplicitBlob, makeFaceted, makeStrutBetween,
        makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['autumn_crimson', 'golden_amber', 'summer_jade', 'sakura_blush'], 'autumn_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.9, 3.4, 2.6);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasShrineLantern = options.hasShrineLantern !== undefined ? Boolean(options.hasShrineLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasShrineLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        autumn_crimson: {
            bark: '#6A462C', leafDeep: '#9E2A2B', leafMid: '#D94B2B', leafBright: '#F28F3B',
            moss: '#5F8D4E', fernBase: '#4B773E', fernTip: '#8AB556', stone: '#7C838C',
            signWood: '#8A5B36', glow: '#FF9E2C', chime: '#FFE4A3'
        },
        golden_amber: {
            bark: '#6E4C32', leafDeep: '#B5631E', leafMid: '#E39424', leafBright: '#F7C948',
            moss: '#6A9447', fernBase: '#567E3B', fernTip: '#9CC15B', stone: '#81878F',
            signWood: '#8D5F3A', glow: '#FFB833', chime: '#FFF0B8'
        },
        summer_jade: {
            bark: '#64442B', leafDeep: '#2C6E49', leafMid: '#4C956C', leafBright: '#82C074',
            moss: '#56A846', fernBase: '#3A7D44', fernTip: '#7AC46B', stone: '#78828A',
            signWood: '#8E623C', glow: '#FFE066', chime: '#C4F1BE'
        },
        sakura_blush: {
            bark: '#5E4644', leafDeep: '#C95D7E', leafMid: '#EE8EA8', leafBright: '#FFD1DC',
            moss: '#63A355', fernBase: '#498249', fernTip: '#8CC475', stone: '#868A94',
            signWood: '#7D5444', glow: '#FF85B3', chime: '#FFE6F0'
        }
    };
    const pal = PALETTES[season] || PALETTES.autumn_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.72 * S,
        plinthH: 0.24 * S,
        rMound: 1.48 * S,
        moundH: 0.22 * S,
        trunkH: trunkHeight * S,
        rBase: 0.30 * S,
        rCanopy: (1.55 + canopyTiers * 0.14) * S,
        canopyH: (1.65 + canopyTiers * 0.22) * S,
        canopyTiers,
        hasShrineLantern: hasShrineLantern ? 1 : 0
    });

    const matBark = makeMat('mat_maple_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark',
        aoMode: 'warm', aoBottom: 0.56, aoTop: 1.0, weathering: roleProfile.weatheringPreset
    });
    const matLeafDeep = makeMat('mat_maple_leaf_deep', 'primary_surface', {
        color: pal.leafDeep, roughness: 0.68, metalness: 0.02, aoMode: 'warm', aoBottom: 0.64, aoTop: 1.0
    });
    const matLeafMid = makeMat('mat_maple_leaf_mid', 'primary_surface', {
        color: pal.leafMid, roughness: 0.65, metalness: 0.02, aoMode: 'warm', aoBottom: 0.70, aoTop: 1.02
    });
    const matLeafBright = makeMat('mat_maple_leaf_bright', 'primary_surface', {
        color: pal.leafBright, roughness: 0.62, metalness: 0.02, aoMode: 'warm', aoBottom: 0.74, aoTop: 1.04
    });
    const matMoss = makeMat('mat_maple_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoMode: 'warm', aoBottom: 0.62, aoTop: 1.0
    });
    const matStone = makeMat('mat_maple_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoMode: 'warm', aoBottom: 0.60, aoTop: 1.0
    });
    const matSignWood = makeMat('mat_maple_sign_wood', 'wood_natural', {
        color: pal.signWood, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_maple_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFungi = makeMat('mat_maple_fungi', 'organic_skin', {
        color: '#E8D6B9', roughness: 0.52, metalness: 0.02
    });
    const matFernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256, seed: seed + 19, baseColor: pal.fernBase, tipColor: pal.fernTip
    });
    const matFern = makeMat('mat_maple_fern', 'primary_surface', {
        color: '#FFFFFF', map: matFernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.02, aoMode: 'warm', aoBottom: 0.48, aoTop: 1.0
    });
    const matLanternGlow = makeMat('mat_maple_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matChimeGlass = makeMat('mat_maple_chime_glass', 'glass_clear', {
        color: pal.chime, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.78, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.autumn_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_maple_bark) matByName.mat_maple_bark.color.set(p.bark);
        if (matByName.mat_maple_leaf_deep) matByName.mat_maple_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_maple_leaf_mid) matByName.mat_maple_leaf_mid.color.set(p.leafMid);
        if (matByName.mat_maple_leaf_bright) matByName.mat_maple_leaf_bright.color.set(p.leafBright);
        if (matByName.mat_maple_moss) matByName.mat_maple_moss.color.set(p.moss);
        if (matByName.mat_maple_stone) matByName.mat_maple_stone.color.set(p.stone);
        if (matByName.mat_maple_sign_wood) matByName.mat_maple_sign_wood.color.set(p.signWood);
        if (matByName.mat_maple_lantern_glow) {
            matByName.mat_maple_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_maple_lantern_glow, g, 0.18);
            setNightEmissive(matByName.mat_maple_lantern_glow, g, 1.55);
        }
        if (matByName.mat_maple_chime_glass) {
            matByName.mat_maple_chime_glass.color.set(p.chime);
            setDayEmissive(matByName.mat_maple_chime_glass, g, 0.06);
            setNightEmissive(matByName.mat_maple_chime_glass, g, 0.65);
        }
    });

    // 1. Stepped Diorama Stone Plinth & Mossy Earth Mound
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.62],
        [L.rPlinth - 0.06 * S, L.plinthH], [0, L.plinthH]
    ], 24));
    const plinthMesh = markNamedPart(makeMesh('maple_diorama_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const moundGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rMound, L.plinthH - 0.02 * S],
        [L.rMound * 0.94, L.plinthH + L.moundH * 0.42],
        [L.rMound * 0.62, L.plinthH + L.moundH * 0.86],
        [L.rMound * 0.25, L.plinthH + L.moundH],
        [0, L.plinthH + L.moundH]
    ], 22);
    const moundMesh = markNamedPart(makeMesh('maple_moss_mound', moundGeo, matMoss));
    animGroup.add(moundMesh);

    const groundY = L.plinthH + L.moundH - 0.04 * S;

    // 2. Branching Bark Trunk with 1.65x Root Flare & Buttress Roots
    const tree = makeBranchingTree('maple_trunk', matBark, {
        trunkHeight: L.trunkH, baseRadius: L.rBase, rootFlare: 1.65,
        branchCount: 5, subBranches: 2, lean: 0.10, seed: seed + 7
    });
    tree.group.position.set(0, groundY - 0.06 * S, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + 0.35 + (rand() - 0.5) * 0.28;
        const rReach = L.rBase * (2.6 + rand() * 0.55);
        const rootPts = [
            [Math.cos(ang) * L.rBase * 0.55, groundY + 0.34 * S, Math.sin(ang) * L.rBase * 0.55],
            [Math.cos(ang) * rReach * 0.58, groundY + 0.14 * S, Math.sin(ang) * rReach * 0.58],
            [Math.cos(ang) * rReach, L.plinthH + 0.02 * S, Math.sin(ang) * rReach]
        ];
        const rootMesh = makeMesh(`maple_root_spur_${i + 1}`, makeTaperedTube(rootPts, [0.13 * S, 0.095 * S, 0.045 * S], 10, 8), matBark);
        animGroup.add(rootMesh);
    }

    // Back-left trunk shelf fungi for 360-degree back_34 interest
    for (const [fi, fy, fr] of [[1, groundY + L.trunkH * 0.34, 0.13 * S], [2, groundY + L.trunkH * 0.42, 0.095 * S]]) {
        const shelfGeo = makeSmoothBlob(fr, { wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.35, scaleY: 0.34, scaleZ: 1.15, seed: seed + fi * 13 });
        const shelf = makeMesh(`maple_trunk_fungi_${fi}`, shelfGeo, matFungi);
        const fAng = Math.PI * 0.78 + fi * 0.22;
        shelf.position.set(Math.cos(fAng) * L.rBase * 0.78, fy, Math.sin(fAng) * L.rBase * 0.78);
        shelf.rotation.set(0.08, -fAng, 0.12);
        animGroup.add(shelf);
    }

    // 3. Layered Vinyl Cloud-Puff Maple Canopy (3 to 5 tiers + branch-tip puffs)
    const leafMats = [matLeafDeep, matLeafMid, matLeafBright];
    const canopyOriginY = groundY - 0.06 * S;
    const cCenter = [tree.canopyCenter[0], canopyOriginY + tree.canopyCenter[1], tree.canopyCenter[2]];

    const maxTips = Math.min(tree.branchTips.length, 6 + canopyTiers * 2);
    for (let i = 0; i < maxTips; i++) {
        const tip = tree.branchTips[i];
        const tierFrac = (i % canopyTiers) / Math.max(1, canopyTiers - 1);
        const rPuff = (0.58 + (1 - tierFrac * 0.28) * 0.26 + rand() * 0.10) * S;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.2,
            scaleX: 1.32 + rand() * 0.16, scaleY: 0.66 + rand() * 0.14, scaleZ: 1.24 + rand() * 0.16,
            seed: seed + 101 + i * 17
        });
        const matPick = leafMats[Math.min(2, Math.floor(tierFrac * 2.6))];
        const puff = makeMesh(`maple_canopy_puff_${i + 1}`, puffGeo, matPick);
        puff.position.set(
            tip.pos[0] + tip.dir[0] * 0.16 * S,
            canopyOriginY + tip.pos[1] + 0.10 * S,
            tip.pos[2] + tip.dir[2] * 0.16 * S
        );
        puff.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(puff);
    }

    for (let t = 0; t < canopyTiers; t++) {
        const u = t / Math.max(1, canopyTiers - 1);
        const tierY = cCenter[1] - 0.18 * S + u * L.canopyH * 0.72;
        const rTier = L.rCanopy * (0.58 - u * 0.22);
        const tierGeo = makeSmoothBlob(rTier, {
            wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.1,
            scaleX: 1.36 - u * 0.10, scaleY: 0.56 + u * 0.08, scaleZ: 1.28 - u * 0.08,
            seed: seed + 301 + t * 29
        });
        const tierMat = t === 0 ? matLeafDeep : (t === canopyTiers - 1 ? matLeafBright : matLeafMid);
        const tierMesh = markNamedPart(makeMesh(`maple_crown_tier_${t + 1}`, tierGeo, tierMat));
        const offAng = t * 2.15 + 0.4;
        const offR = (1 - u) * 0.26 * S;
        tierMesh.position.set(cCenter[0] + Math.cos(offAng) * offR, tierY, cCenter[2] + Math.sin(offAng) * offR);
        animGroup.add(tierMesh);
    }

    // 4. Sculpted Palmate Maple Leaf Accents (on lower crown rim & fallen on moss)
    const mapleLeafPts = [
        [0, -0.14 * S], [0.06 * S, -0.08 * S], [0.16 * S, -0.09 * S], [0.10 * S, -0.01 * S],
        [0.19 * S, 0.07 * S], [0.08 * S, 0.07 * S], [0, 0.19 * S],
        [-0.08 * S, 0.07 * S], [-0.19 * S, 0.07 * S], [-0.10 * S, -0.01 * S],
        [-0.16 * S, -0.09 * S], [-0.06 * S, -0.08 * S]
    ];
    const leafGeo = makeBeveledExtrude(mapleLeafPts, 0.022 * S, 0.008 * S, { axis: 'y', cornerRadius: 0.012 * S });
    const fallenCoords = [
        [0.52 * S, L.plinthH + L.moundH * 0.72, 0.86 * S, 0.12, 0.6, -0.08],
        [-0.78 * S, L.plinthH + L.moundH * 0.64, 0.62 * S, 0.08, 1.9, 0.10],
        [0.24 * S, L.plinthH + L.moundH * 0.54, -0.96 * S, -0.10, 2.7, 0.06],
        [-0.44 * S, L.plinthH + L.moundH * 0.76, -0.68 * S, -0.08, 0.3, -0.09]
    ];
    for (let i = 0; i < fallenCoords.length; i++) {
        const [lx, ly, lz, rx, ry, rz] = fallenCoords[i];
        const lm = makeMesh(`maple_fallen_leaf_${i + 1}`, leafGeo, i % 2 === 0 ? matLeafBright : matLeafMid);
        lm.position.set(lx, ly, lz);
        lm.rotation.set(rx, ry, rz);
        animGroup.add(lm);
    }
    leafGeo.dispose();

    // 5. Hanging Glass Dewdrop Wind-Chimes on Lower Branches (Zero Floating — Bridged by Cords)
    const chimeTipCount = Math.min(2, tree.branchTips.length);
    for (let i = 0; i < chimeTipCount; i++) {
        const tip = tree.branchTips[i];
        const topPt = [tip.pos[0], canopyOriginY + tip.pos[1] - 0.04 * S, tip.pos[2]];
        const dropPt = [topPt[0], topPt[1] - 0.44 * S, topPt[2]];
        makeStrutBetween(`maple_chime_cord_${i + 1}`, topPt, dropPt, 0.009 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
        const orb = makeMesh(`maple_chime_orb_${i + 1}`, makeSmoothBlob(0.075 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleY: 1.18 }), matChimeGlass, false);
        orb.position.set(dropPt[0], dropPt[1] - 0.05 * S, dropPt[2]);
        animGroup.add(orb);
        const cap = makeMesh(`maple_chime_cap_${i + 1}`, makeLatheProfile([[0, 0], [0.048 * S, 0], [0.032 * S, 0.04 * S], [0, 0.045 * S]], 10), matBrass);
        cap.position.set(dropPt[0], dropPt[1] + 0.02 * S, dropPt[2]);
        animGroup.add(cap);
    }

    // 6. Grounded Understory Fern Clumps & Chiseled Mossy Boulders
    const fernSpecs = [
        [-0.74 * S, L.plinthH + L.moundH * 0.56, 0.52 * S, 0.56 * S, 0.44 * S],
        [0.64 * S, L.plinthH + L.moundH * 0.54, -0.68 * S, 0.52 * S, 0.40 * S],
        [-0.22 * S, L.plinthH + L.moundH * 0.62, -0.84 * S, 0.48 * S, 0.36 * S]
    ];
    for (let i = 0; i < fernSpecs.length; i++) {
        const [fx, fy, fz, fw, fh] = fernSpecs[i];
        const fern = makeGroundFoliageClump(`maple_fern_clump_${i + 1}`, matFern, {
            blades: 7, width: fw, height: fh, tiltDeg: 34, shadow: true
        });
        fern.position.set(fx, fy - 0.03 * S, fz);
        fern.rotation.y = i * 2.1 + 0.4;
        animGroup.add(fern);
    }

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, 0], r: [0.34 * S, 0.24 * S, 0.30 * S] },
        { op: 'add', pos: [0.20 * S, 0.10 * S, 0.08 * S], r: [0.22 * S, 0.18 * S, 0.20 * S] }
    ], { resolution: 18, blend: 0.12, noiseAmp: 0.02, seed: seed + 41 })));
    const rockBack = markNamedPart(makeMesh('maple_garden_boulder_1', boulderGeo, matStone));
    rockBack.position.set(-0.88 * S, L.plinthH + 0.02 * S, -0.52 * S);
    rockBack.rotation.y = 0.7;
    const rockSide = makeMesh('maple_garden_boulder_2', boulderGeo, matStone);
    rockSide.position.set(0.96 * S, L.plinthH + 0.02 * S, -0.34 * S);
    rockSide.scale.set(0.76, 0.72, 0.80);
    rockSide.rotation.y = 2.4;
    animGroup.add(rockBack, rockSide);
    boulderGeo.dispose();

    // 7. Hero Asymmetry: Stone Garden Lantern, Trail Plaque & Stepping Stones
    if (hasShrineLantern) {
        const lanX = 0.84 * S;
        const lanZ = 0.68 * S;
        const lanBaseY = L.plinthH + 0.06 * S;

        const lanPedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.26 * S, 0], [0.24 * S, 0.12 * S], [0.13 * S, 0.20 * S],
            [0.11 * S, 0.56 * S], [0.22 * S, 0.64 * S], [0.22 * S, 0.72 * S], [0, 0.72 * S]
        ], 8));
        const lanPed = markNamedPart(makeMesh('maple_stone_lantern_base', lanPedGeo, matStone));
        lanPed.position.set(lanX, lanBaseY, lanZ);
        animGroup.add(lanPed);

        const fireboxY = lanBaseY + 0.72 * S;
        const glowCore = markNamedPart(makeMesh('maple_lantern_firebox', makeRoundedBox(0.24 * S, 0.28 * S, 0.24 * S, 0.03 * S, 2, 2.4), matLanternGlow, false));
        glowCore.position.set(lanX, fireboxY + 0.14 * S, lanZ);
        animGroup.add(glowCore);

        const pillarGeo = makeRoundedBox(0.055 * S, 0.30 * S, 0.055 * S, 0.012 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const lp = makeMesh(`maple_lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pillarGeo, matStone);
                lp.position.set(lanX + sx * 0.13 * S, fireboxY + 0.14 * S, lanZ + sz * 0.13 * S);
                animGroup.add(lp);
            }
        }
        pillarGeo.dispose();

        const lanRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.36 * S, 0], [0.34 * S, 0.06 * S], [0.18 * S, 0.18 * S],
            [0.09 * S, 0.24 * S], [0, 0.25 * S]
        ], 8));
        const lanRoof = markNamedPart(makeMesh('maple_stone_lantern_roof', lanRoofGeo, matStone));
        lanRoof.position.set(lanX, fireboxY + 0.27 * S, lanZ);
        animGroup.add(lanRoof);

        const lanFinial = makeMesh('maple_lantern_finial', makeLatheProfile([
            [0, 0], [0.065 * S, 0.02 * S], [0.055 * S, 0.09 * S], [0.018 * S, 0.15 * S], [0, 0.17 * S]
        ], 10), matBrass);
        lanFinial.position.set(lanX, fireboxY + 0.50 * S, lanZ);
        animGroup.add(lanFinial);

        // Front-left botanical trail plaque with 512px maple emblem decal
        const signX = -0.78 * S;
        const signZ = 0.78 * S;
        const signPost = makeMesh('maple_trail_sign_post', makeRoundedBox(0.09 * S, 0.64 * S, 0.09 * S, 0.02 * S, 1, 2.5), matSignWood);
        signPost.position.set(signX, L.plinthH + 0.30 * S, signZ);
        const signBoard = markNamedPart(makeMesh('maple_trail_sign_board', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.30 * S, 0.07 * S, 0.018 * S, 2, 2.45)), matSignWood));
        signBoard.position.set(signX, L.plinthH + 0.56 * S, signZ + 0.04 * S);
        signBoard.rotation.set(-0.22, 0.36, 0);
        animGroup.add(signPost, signBoard);

        const plaqueMat = makeCanvasDecal('mat_maple_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F5E9D3';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#C93B2B';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.24, h * 0.22);
            ctx2d.lineTo(w * 0.30, h * 0.42);
            ctx2d.lineTo(w * 0.40, h * 0.38);
            ctx2d.lineTo(w * 0.32, h * 0.56);
            ctx2d.lineTo(w * 0.38, h * 0.68);
            ctx2d.lineTo(w * 0.26, h * 0.64);
            ctx2d.lineTo(w * 0.24, h * 0.80);
            ctx2d.lineTo(w * 0.22, h * 0.64);
            ctx2d.lineTo(w * 0.10, h * 0.68);
            ctx2d.lineTo(w * 0.16, h * 0.56);
            ctx2d.lineTo(w * 0.08, h * 0.38);
            ctx2d.lineTo(w * 0.18, h * 0.42);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#4A2F1B';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MAPLE', w * 0.44, h * 0.40, w * 0.48);
            ctx2d.font = '600 32px sans-serif';
            ctx2d.fillStyle = '#7A5230';
            ctx2d.fillText('GROVE', w * 0.44, h * 0.66, w * 0.48);
        }, { width: 512, height: 320, roughness: 0.42, metalness: 0.04, transparent: false });
        mountSurfaceDecal('maple_trail_sign_decal', signBoard, plaqueMat, [0.38 * S, 0.24 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: signBoard
        });

        // Stepping stones inside plinth footprint
        for (const [si, sx, sz, sw, sd, ry] of [
            [1, 0.14 * S, 1.12 * S, 0.44 * S, 0.30 * S, 0.18],
            [2, 0.46 * S, 0.96 * S, 0.34 * S, 0.26 * S, -0.32]
        ]) {
            const step = makeMesh(`maple_stepping_stone_${si}`, makeRoundedBox(sw, 0.08 * S, sd, 0.03 * S, 2, 2.4), matStone);
            step.position.set(sx, L.plinthH + 0.06 * S, sz);
            step.rotation.y = ry;
            animGroup.add(step);
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + 0.04 * S, L.rPlinth * 0.72], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('familiar_perch', animGroup, [cCenter[0] + L.rCanopy * 0.26, cCenter[1] + L.canopyH * 0.22, cCenter[2] + L.rCanopy * 0.22], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinthMesh, { name: 'col_maple_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_maple_trunk', type: 'capsule', parentNode: animGroup,
        center: [0, groundY + L.trunkH * 0.5, 0],
        radius: L.rBase * 1.15, height: L.trunkH, axis: 'y', layer: 'foliage'
    });
    addCollider({
        name: 'col_maple_canopy', type: 'sphere', parentNode: animGroup,
        center: [cCenter[0], cCenter[1] + L.canopyH * 0.24, cCenter[2]],
        radius: L.rCanopy * 0.88, layer: 'foliage'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}