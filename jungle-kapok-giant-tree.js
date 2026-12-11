// Asset: jungle_kapok_giant_tree | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi emergent rainforest kapok tree with massive buttress roots, multi-tier cloud canopy, lianas & night bioluminescence.

export const meta = {
    id: 'jungle_kapok_giant_tree',
    name: 'Jungle Kapok Giant Tree',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hero_tree', 'jungle_canopy', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['tree', 'kapok', 'jungle', 'rainforest', 'giant_tree', 'tropical', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_rainforest', options: ['emerald_rainforest', 'golden_monsoon', 'twilight_mist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.2, max: 6.8, step: 0.2 },
        canopyTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasVinesAndLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Giant Kapok',
            values: { season: 'emerald_rainforest', accentColor: '', trunkHeight: 5.4, canopyTiers: 3, hasVinesAndLanterns: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Rainforest Sapling',
            values: { season: 'emerald_rainforest', accentColor: '', trunkHeight: 4.2, canopyTiers: 2, hasVinesAndLanterns: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Ancient Monsoon Colossus',
            values: { season: 'golden_monsoon', accentColor: '', trunkHeight: 6.8, canopyTiers: 4, hasVinesAndLanterns: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Twilight',
            values: { season: 'twilight_mist', accentColor: '#00E5FF', trunkHeight: 5.8, canopyTiers: 3, hasVinesAndLanterns: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Crowned Canopy',
            values: { season: 'golden_monsoon', accentColor: '#FF9E2C', trunkHeight: 5.0, canopyTiers: 4, hasVinesAndLanterns: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tropical_ruin_shrine', 'jungle_hanging_rope_bridge', 'rainforest_fern_cluster', 'ancient_stone_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeImplicitBlob, makeBranchingTree, makeGroundFoliageClump,
        makeFoliageAlphaTexture, makeStrutBetween, wrapRibbonOnSurface,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_rainforest', 'golden_monsoon', 'twilight_mist'], 'emerald_rainforest');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 4.2, 6.8, 5.4);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasVinesAndLanterns = options.hasVinesAndLanterns !== undefined ? Boolean(options.hasVinesAndLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasVinesAndLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        emerald_rainforest: {
            bark: '#6E5540', soil: '#5C4330', moss: '#4C9A42', stone: '#76808A',
            leafMain: '#2E7D46', leafBright: '#58B452', leafDeep: '#1E5434',
            vine: '#3D7A38', fungi: '#F2DEC0', blossom: '#FF8A65', glow: '#FFBE42'
        },
        golden_monsoon: {
            bark: '#6A4D38', soil: '#64462E', moss: '#6B993C', stone: '#7F7B72',
            leafMain: '#4F8B36', leafBright: '#B8B03C', leafDeep: '#2D5928',
            vine: '#567832', fungi: '#F6E2C4', blossom: '#FF7043', glow: '#FF9E2C'
        },
        twilight_mist: {
            bark: '#4D4754', soil: '#3F3A47', moss: '#2E7D6F', stone: '#646D7C',
            leafMain: '#236960', leafBright: '#3E9E8C', leafDeep: '#164244',
            vine: '#296E5E', fungi: '#DCECF2', blossom: '#FF6B9A', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_rainforest;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        trunkH: trunkHeight * S,
        canopyTiers,
        rPlinth: 2.25 * S,
        plinthH: 0.34 * S,
        mossCapH: 0.14 * S,
        rTrunkBase: 0.56 * S,
        buttressSpan: 1.72 * S,
        buttressTopH: trunkHeight * 0.40 * S,
        rCanopyBase: 1.42 * S,
        totemW: 0.42 * S,
        totemH: 0.96 * S,
        totemD: 0.30 * S
    });

    const matSoil = makeMat('mat_kapok_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.02, aoBottom: 0.52 });
    const matMoss = makeMat('mat_kapok_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matBark = makeMat('mat_kapok_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark', weathering: roleProfile.weatheringPreset });
    const matStone = makeMat('mat_kapok_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.03 });
    const matLeafMain = makeMat('mat_kapok_leaf_main', 'primary_surface', { color: pal.leafMain, roughness: 0.74, metalness: 0.02, aoBottom: 0.56 });
    const matLeafBright = makeMat('mat_kapok_leaf_bright', 'primary_surface', { color: pal.leafBright, roughness: 0.68, metalness: 0.02, aoBottom: 0.64 });
    const matLeafDeep = makeMat('mat_kapok_leaf_deep', 'primary_surface', { color: pal.leafDeep, roughness: 0.78, metalness: 0.02, aoBottom: 0.50 });
    const matVine = makeMat('mat_kapok_vine', 'secondary_trim', { color: pal.vine, roughness: 0.66, metalness: 0.02 });
    const matFungi = makeMat('mat_kapok_fungi', 'organic_skin', { color: pal.fungi, roughness: 0.46, metalness: 0.04 });
    const matBlossom = makeMat('mat_kapok_blossom', 'cloth_accent', { color: pal.blossom, roughness: 0.44, metalness: 0.04 });
    const matBrass = makeMat('mat_kapok_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_kapok_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: pal.leafDeep, tipColor: pal.leafBright });
    const matFern = makeMat('mat_kapok_fern', 'secondary_trim', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.72, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_rainforest;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kapok_soil) matByName.mat_kapok_soil.color.set(p.soil);
        if (matByName.mat_kapok_moss) matByName.mat_kapok_moss.color.set(p.moss);
        if (matByName.mat_kapok_bark) matByName.mat_kapok_bark.color.set(p.bark);
        if (matByName.mat_kapok_stone) matByName.mat_kapok_stone.color.set(p.stone);
        if (matByName.mat_kapok_leaf_main) matByName.mat_kapok_leaf_main.color.set(p.leafMain);
        if (matByName.mat_kapok_leaf_bright) matByName.mat_kapok_leaf_bright.color.set(p.leafBright);
        if (matByName.mat_kapok_leaf_deep) matByName.mat_kapok_leaf_deep.color.set(p.leafDeep);
        if (matByName.mat_kapok_vine) matByName.mat_kapok_vine.color.set(p.vine);
        if (matByName.mat_kapok_fungi) matByName.mat_kapok_fungi.color.set(p.fungi);
        if (matByName.mat_kapok_blossom) matByName.mat_kapok_blossom.color.set(p.blossom);
        if (matByName.mat_kapok_glow) {
            matByName.mat_kapok_glow.color.set(g);
            setDayEmissive(matByName.mat_kapok_glow, g, 0.28);
            setNightEmissive(matByName.mat_kapok_glow, g, 1.55);
        }
    });

    // 1. Miniature Diorama Soil Plinth & Stepped Moss Cap (watertight lathe)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 1.0, L.plinthH * 0.38],
        [L.rPlinth * 0.94, L.plinthH * 0.88],
        [L.rPlinth * 0.86, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('kapok_earth_plinth', makeLatheProfile(plinthProfile, lodSeg(18, 12)), matSoil));
    animGroup.add(plinthMesh);

    const mossTopY = L.plinthH + L.mossCapH * 0.72;
    const mossProfile = [
        [0, L.plinthH - 0.03 * S],
        [L.rPlinth * 0.84, L.plinthH - 0.03 * S],
        [L.rPlinth * 0.88, L.plinthH + L.mossCapH * 0.35],
        [L.rPlinth * 0.76, mossTopY],
        [0, mossTopY + 0.05 * S]
    ];
    const mossCap = markNamedPart(makeMesh('kapok_moss_cap', makeLatheProfile(mossProfile, lodSeg(18, 12)), matMoss));
    animGroup.add(mossCap);

    // 2. Branching Giant Kapok Trunk
    const trunkBaseY = mossTopY - 0.08 * S;
    const tree = makeBranchingTree('kapok_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.07,
        seed: 42
    });
    tree.group.position.set(0, trunkBaseY, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    // 3. Five Signature Sweeping Kapok Buttress Root Fins (clamped strictly inside plinth)
    const buttressAngles = [0.22, 1.48, 2.75, 4.02, 5.28];
    const maxRootReach = L.rPlinth * 0.78;
    for (const [bi, ang] of buttressAngles.entries()) {
        const reach = Math.min(maxRootReach, L.buttressSpan * (0.86 + (bi % 2) * 0.14));
        const topH = L.buttressTopH * (0.84 + ((bi * 3) % 4) * 0.09);
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const sideSway = (bi % 2 === 0 ? 1 : -1) * 0.16 * S;
        const pts = [
            [ca * L.rTrunkBase * 0.38, trunkBaseY + topH, sa * L.rTrunkBase * 0.38],
            [ca * (L.rTrunkBase * 0.88) - sa * sideSway * 0.4, trunkBaseY + topH * 0.56, sa * (L.rTrunkBase * 0.88) + ca * sideSway * 0.4],
            [ca * (reach * 0.68) - sa * sideSway, trunkBaseY + topH * 0.22, sa * (reach * 0.68) + ca * sideSway],
            [ca * reach, L.plinthH * 0.72, sa * reach]
        ];
        const rFin = [0.16 * S, 0.24 * S, 0.19 * S, 0.11 * S];
        const rootGeo = makeTaperedTube(pts, rFin, lodSeg(10, 6), lodSeg(8, 6), {
            profile: 'ribbon', aspect: 1.85, normalHint: [0, 1, 0], capEnds: true
        });
        const rootMesh = makeMesh(`kapok_buttress_root_${bi + 1}`, rootGeo, matBark);
        if (bi === 0) markNamedPart(rootMesh);
        animGroup.add(rootMesh);

        // Root gnarl / mossy knot seated inside buttress pocket
        if (bi < 4) {
            const kAng = ang + 0.58;
            const kR = L.rTrunkBase * 1.15;
            const knotGeo = makeSmoothBlob(0.24 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.05, seed: 10 + bi });
            const knot = makeMesh(`kapok_root_knot_${bi + 1}`, knotGeo, bi % 2 === 0 ? matBark : matMoss);
            knot.position.set(Math.cos(kAng) * kR, trunkBaseY + 0.14 * S, Math.sin(kAng) * kR);
            knot.rotation.y = kAng;
            animGroup.add(knot);
        }
    }

    // 4. Hero Asymmetry: Mossy Jungle Ruin Totem + Carved Decal (Front-Left) & Shelf Fungi Cluster (Right Trunk)
    const totemX = -L.rPlinth * 0.46;
    const totemZ = L.rPlinth * 0.44;
    const totemMesh = markNamedPart(makeMesh(
        'kapok_ruin_totem',
        bakeConvexEdgeHighlight(makeRoundedBox(L.totemW, L.totemH, L.totemD, 0.05 * S, 2, 2.4, 0.86)),
        matStone
    ));
    totemMesh.position.set(totemX, mossTopY + L.totemH * 0.44, totemZ);
    totemMesh.rotation.set(-0.04, 0.48, 0.06);
    animGroup.add(totemMesh);

    const totemCap = makeMesh('kapok_ruin_totem_moss', makeSmoothBlob(0.22 * S, { wSeg: 9, hSeg: 7, amp: 0.15, scaleX: 1.15, scaleY: 0.52, scaleZ: 0.92, seed: 77 }), matMoss);
    totemCap.position.set(totemX - 0.03 * S, mossTopY + L.totemH * 0.92, totemZ + 0.01 * S);
    totemCap.rotation.y = 0.48;
    animGroup.add(totemCap);

    const totemDecalMat = makeCanvasDecal('mat_kapok_totem_glyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.stone, primaryColor: '#D8C7A0', accentColor: pal.moss });
    }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04 });
    mountSurfaceDecal('kapok_totem_glyph_decal', totemMesh, totemDecalMat, [L.totemW * 0.68, L.totemH * 0.62], {
        face: '+z', surfaceOffset: 0.008 * S, conformToSurface: 'auto', parent: animGroup
    });

    // Organic Mossy Jungle Boulders (porous implicit blob + smooth boulders, clamped inside plinth)
    const boulderGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0, 0], r: 0.28 * S },
        { op: 'add', pos: [0.18 * S, -0.05 * S, 0.08 * S], r: 0.20 * S },
        { op: 'sub', pos: [0.06 * S, 0.16 * S, 0.18 * S], r: 0.11 * S }
    ], { resolution: 14, blend: 0.12, noiseAmp: 0.025, seed: 19 });
    const boulderCoords = [
        [L.rPlinth * 0.52, L.rPlinth * 0.36, 1.0, 0.6],
        [-L.rPlinth * 0.38, -L.rPlinth * 0.50, 0.85, 2.2],
        [L.rPlinth * 0.44, -L.rPlinth * 0.44, 0.76, 4.1]
    ];
    for (const [ri, [bx, bz, bScale, bRot]] of boulderCoords.entries()) {
        const b = makeMesh(`kapok_boulder_${ri + 1}`, boulderGeo, matStone);
        b.position.set(bx, mossTopY + 0.10 * S * bScale, bz);
        b.rotation.y = bRot;
        b.scale.set(bScale, bScale * 0.82, bScale);
        animGroup.add(b);
    }
    boulderGeo.dispose();

    // Climbing Bracket Fungi on Right Flank of Trunk
    const fungiSpecs = [
        [0.42, 0.28, 0.20 * S],
        [0.54, 0.44, 0.16 * S],
        [0.34, 0.52, 0.13 * S],
        [0.64, 0.20, 0.14 * S]
    ];
    for (const [fi, [yFrac, ang, rCap]] of fungiSpecs.entries()) {
        const fy = trunkBaseY + L.trunkH * yFrac;
        const rAtY = L.rTrunkBase * (1.0 - yFrac * 0.42);
        const fGeo = makeSmoothBlob(rCap, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.35, scaleY: 0.36, scaleZ: 1.15, seed: 30 + fi });
        const fMesh = makeMesh(`kapok_shelf_fungi_${fi + 1}`, fGeo, matFungi);
        fMesh.position.set(Math.cos(ang) * (rAtY + rCap * 0.42), fy, Math.sin(ang) * (rAtY + rCap * 0.42));
        fMesh.rotation.set(0.08 * (rand() - 0.5), -ang, -0.10);
        animGroup.add(fMesh);
    }

    // 5. Lush Multi-Tier Cloud-Puff Kapok Umbrella Canopy (anchored on real branch tips + crown)
    const canopyCenterWorld = [
        tree.canopyCenter[0],
        trunkBaseY + tree.canopyCenter[1],
        tree.canopyCenter[2]
    ];
    const canopyMats = [matLeafMain, matLeafBright, matLeafDeep];
    const puffGeoMain = makeSmoothBlob(L.rCanopyBase, { wSeg: lodSeg(12, 9), hSeg: lodSeg(9, 7), amp: 0.13, scaleX: 1.38, scaleY: 0.58, scaleZ: 1.32, seed: 101 });
    const puffGeoSmall = makeSmoothBlob(L.rCanopyBase * 0.74, { wSeg: lodSeg(11, 8), hSeg: lodSeg(8, 6), amp: 0.15, scaleX: 1.28, scaleY: 0.62, scaleZ: 1.22, seed: 202 });

    // Anchor primary puffs onto branching tips
    const usedTips = tree.branchTips.slice(0, 6);
    for (const [ti, tip] of usedTips.entries()) {
        const px = tip.pos[0];
        const py = trunkBaseY + tip.pos[1] + 0.12 * S;
        const pz = tip.pos[2];
        const matPuff = ti % 3 === 1 ? matLeafBright : (ti % 3 === 2 ? matLeafDeep : matLeafMain);
        const puff = makeMesh(`kapok_canopy_tip_${ti + 1}`, ti % 2 === 0 ? puffGeoMain : puffGeoSmall, matPuff);
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.14, ti * 1.1, (rand() - 0.5) * 0.14);
        if (ti === 0) markNamedPart(puff);
        animGroup.add(puff);
    }

    // Emergent Kapok Umbrella Crown Tiers (controlled by canopyTiers 2..4)
    let crownTopY = canopyCenterWorld[1] + 0.9 * S;
    for (let tier = 0; tier < L.canopyTiers; tier++) {
        const tierRatio = tier / Math.max(1, L.canopyTiers - 1);
        const tierY = canopyCenterWorld[1] + (tier - 0.45) * 0.72 * S;
        const tierRingR = (1.65 - tierRatio * 0.85) * S;
        const lobes = tier === L.canopyTiers - 1 ? 2 : 3;
        for (let li = 0; li < lobes; li++) {
            const ang = tier * 1.15 + (li / lobes) * Math.PI * 2 + 0.35;
            const lx = canopyCenterWorld[0] + Math.cos(ang) * tierRingR + (tier === L.canopyTiers - 1 ? 0.22 * S : 0);
            const lz = canopyCenterWorld[2] + Math.sin(ang) * tierRingR;
            const lobeScale = (1.06 - tierRatio * 0.22) * (li === 0 ? 1.08 : 0.92);
            const matTier = tier === L.canopyTiers - 1 ? matLeafBright : canopyMats[(tier + li) % 3];
            const lobe = makeMesh(`kapok_canopy_tier_${tier + 1}_${li + 1}`, puffGeoMain, matTier);
            lobe.position.set(lx, tierY + (li % 2) * 0.14 * S, lz);
            lobe.scale.set(lobeScale, lobeScale * 0.96, lobeScale);
            lobe.rotation.y = ang;
            animGroup.add(lobe);
            crownTopY = Math.max(crownTopY, tierY + L.rCanopyBase * 0.58 * lobeScale);
        }
    }
    puffGeoMain.dispose();
    puffGeoSmall.dispose();

    // Kapok Blossom Accents on Sunlit Crown
    const blossomGeo = makeSmoothBlob(0.24 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.2, seed: 303 });
    for (let bi = 0; bi < 4; bi++) {
        const bAng = bi * 1.55 + 0.4;
        const bR = (0.95 + (bi % 2) * 0.65) * S;
        const bl = makeMesh(`kapok_blossom_${bi + 1}`, blossomGeo, matBlossom);
        bl.position.set(canopyCenterWorld[0] + Math.cos(bAng) * bR, crownTopY - (0.35 + (bi % 2) * 0.38) * S, canopyCenterWorld[2] + Math.sin(bAng) * bR);
        animGroup.add(bl);
    }
    blossomGeo.dispose();

    // 6. Grounded Understory Jungle Ferns (spherical-friendly alpha-cutout clumps)
    for (let fi = 0; fi < 4; fi++) {
        const fAng = fi * 1.57 + 0.82;
        const fR = L.rPlinth * 0.62;
        const fern = makeGroundFoliageClump(`kapok_understory_fern_${fi + 1}`, matFern, {
            blades: 7, width: 0.36 * S, height: 0.52 * S, tiltDeg: 34
        });
        fern.position.set(Math.cos(fAng) * fR, mossTopY - 0.04 * S, Math.sin(fAng) * fR);
        fern.rotation.y = fAng;
        animGroup.add(fern);
    }

    // 7. Structural Toggle: Spiral Creeper Vine, Hanging Lianas & Bioluminescent Spore Lanterns
    if (hasVinesAndLanterns) {
        const spiralGeo = wrapRibbonOnSurface(
            (y) => {
                const u = clamp((y - trunkBaseY) / L.trunkH, 0, 1, 0);
                return L.rTrunkBase * (1.28 * (1 - u * 0.48)) + 0.04 * S;
            },
            trunkBaseY + 0.35 * S,
            trunkBaseY + L.trunkH * 0.76,
            { turns: 1.85, samples: 28, thickness: 0.07 * S, width: 0.12 * S, embed: 0.025 * S, startDeg: 25, profile: 'round' }
        );
        const spiralVine = markNamedPart(makeMesh('kapok_spiral_vine', spiralGeo, matVine));
        animGroup.add(spiralVine);

        // Hanging Lianas bridging upper canopy branches back into trunk/plinth
        const lianaTips = usedTips.slice(0, 4);
        for (const [li, tip] of lianaTips.entries()) {
            const tx = tip.pos[0], ty = trunkBaseY + tip.pos[1], tz = tip.pos[2];
            const ang = Math.atan2(tz, tx);
            const anchorR = L.rTrunkBase * 0.85;
            const anchorY = trunkBaseY + L.trunkH * (0.18 + (li % 2) * 0.14);
            const midR = Math.hypot(tx, tz) * 0.82;
            const midY = (ty + anchorY) * 0.48;
            const lianaPts = [
                [tx * 0.92, ty + 0.04 * S, tz * 0.92],
                [Math.cos(ang + 0.18) * midR, midY + 0.25 * S, Math.sin(ang + 0.18) * midR],
                [Math.cos(ang + 0.08) * (anchorR + 0.35 * S), anchorY + 0.32 * S, Math.sin(ang + 0.08) * (anchorR + 0.35 * S)],
                [Math.cos(ang) * anchorR, anchorY, Math.sin(ang) * anchorR]
            ];
            const liana = makeMesh(`kapok_liana_vine_${li + 1}`, makeTaperedTube(lianaPts, [0.055 * S, 0.045 * S, 0.04 * S, 0.035 * S], lodSeg(12, 8), lodSeg(6, 5), { capEnds: true }), matVine);
            animGroup.add(liana);
        }

        // Hanging Bioluminescent Spore Pods / Jungle Lanterns (localized <= 10% emissive accent)
        const capGeo = makeLatheProfile([
            [0, 0], [0.14 * S, 0.02 * S], [0.16 * S, 0.07 * S], [0.07 * S, 0.13 * S], [0, 0.15 * S]
        ], lodSeg(10, 8));
        const podGeo = makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.92, scaleY: 1.24, scaleZ: 0.92, seed: 55 });
        for (let pi = 0; pi < 3; pi++) {
            const tip = usedTips[pi % usedTips.length];
            const px = tip.pos[0] * 0.88;
            const topY = trunkBaseY + tip.pos[1] - 0.04 * S;
            const pz = tip.pos[2] * 0.88;
            const hangDrop = (0.58 + (pi % 2) * 0.22) * S;
            const podY = topY - hangDrop;

            makeStrutBetween(`kapok_lantern_cord_${pi + 1}`, [px, topY + 0.12 * S, pz], [px, podY + 0.14 * S, pz], 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S });
            const cap = makeMesh(`kapok_lantern_cap_${pi + 1}`, capGeo, matBrass);
            cap.position.set(px, podY + 0.11 * S, pz);
            const pod = makeMesh(`kapok_spore_lantern_${pi + 1}`, podGeo, matGlow, false);
            pod.position.set(px, podY, pz);
            if (pi === 0) markNamedPart(pod);
            animGroup.add(cap, pod);
        }
        capGeo.dispose();
        podGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    const perchTip = usedTips[0] || { pos: [1.1 * S, L.trunkH * 0.78, 0.6 * S] };
    addSocket('front_entry', animGroup, [0, mossTopY, L.rPlinth * 0.76], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [canopyCenterWorld[0], crownTopY, canopyCenterWorld[2]], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [perchTip.pos[0], trunkBaseY + perchTip.pos[1] + 0.16 * S, perchTip.pos[2]], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthMesh, { name: 'col_kapok_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_kapok_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, trunkBaseY + L.trunkH * 0.48, 0],
        radius: L.rTrunkBase * 1.15,
        height: L.trunkH * 0.92,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_kapok_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [canopyCenterWorld[0], canopyCenterWorld[1] + 0.45 * S, canopyCenterWorld[2]],
        radius: (L.rCanopyBase * 1.55 + (L.canopyTiers - 2) * 0.18 * S),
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