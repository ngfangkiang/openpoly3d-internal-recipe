// Asset: isometric_tree_prop | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi isometric diorama oak tree on stepped turf plinth with flared roots, cloud-puff canopy, and asymmetric branch lantern.
export const meta = {
    id: 'isometric_tree_prop',
    name: 'Isometric Diorama Oak Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environment_prop', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'oak', 'isometric', 'nature', 'forest', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'autumn_amber', 'sakura_bloom', 'winter_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.35, min: 1.85, max: 2.95, step: 0.25 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasLanternAndHollow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Spring Meadow Oak',
            values: { season: 'spring_meadow', accentColor: '', trunkHeight: 2.35, canopyTiers: 4, hasLanternAndHollow: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sapling',
            values: { season: 'spring_meadow', accentColor: '', trunkHeight: 1.85, canopyTiers: 3, hasLanternAndHollow: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Autumn Giant',
            values: { season: 'autumn_amber', accentColor: '', trunkHeight: 2.95, canopyTiers: 5, hasLanternAndHollow: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Sakura Lantern Night',
            values: { season: 'sakura_bloom', accentColor: '#FF9E2C', trunkHeight: 2.60, canopyTiers: 4, hasLanternAndHollow: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Winter Frost Crown',
            values: { season: 'winter_frost', accentColor: '#00E5FF', trunkHeight: 2.10, canopyTiers: 5, hasLanternAndHollow: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mossy_boulder_cluster', 'wooden_trail_signpost', 'meadow_flower_patch', 'cozy_camp_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeStrutBetween, registerStyleUpdater, markNamedPart,
        makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeTaperedTube, makeBranchingTree,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_meadow', 'autumn_amber', 'sakura_bloom', 'winter_frost'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.85, 2.95, 2.35);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasLanternAndHollow = options.hasLanternAndHollow !== undefined ? Boolean(options.hasLanternAndHollow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, canopyTiers, hasLanternAndHollow, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        colorway: season, season
    });

    const PALETTES = {
        spring_meadow: {
            soil: '#6E523A', turf: '#56A846', bark: '#8B5A32', barkDark: '#5A381D',
            foliageMain: '#4E9E42', foliageHi: '#78C456', foliageDeep: '#2E6F40',
            stone: '#7E8692', mushCap: '#D64545', glow: '#FF9E2C'
        },
        autumn_amber: {
            soil: '#6A4C34', turf: '#8E8B3E', bark: '#7C4D2A', barkDark: '#4F2E16',
            foliageMain: '#D96B27', foliageHi: '#F2A33C', foliageDeep: '#A63A26',
            stone: '#7A7D84', mushCap: '#E07A2F', glow: '#FFB347'
        },
        sakura_bloom: {
            soil: '#6C5142', turf: '#63AD52', bark: '#6E4A3E', barkDark: '#4A2F27',
            foliageMain: '#F29CB8', foliageHi: '#FFD0E0', foliageDeep: '#D66D92',
            stone: '#848894', mushCap: '#E85D75', glow: '#FF9E2C'
        },
        winter_frost: {
            soil: '#5E6874', turf: '#DCEAF5', bark: '#6A5B52', barkDark: '#433832',
            foliageMain: '#CFE6F5', foliageHi: '#EEF6FC', foliageDeep: '#6E9CB8',
            stone: '#748292', mushCap: '#4E86C6', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthSoilH: 0.22 * S,
        plinthTurfH: 0.16 * S,
        rPlinthSoil: 1.72 * S,
        rPlinthTurf: 1.56 * S,
        plinthTopY: 0.36 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.36 * S,
        rCanopyMain: 1.02 * S,
        canopyTiers,
        hasLanternAndHollow: hasLanternAndHollow ? 1 : 0,
        rLantern: 0.14 * S
    });

    const matSoil = makeMat('mat_tree_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTurf = makeMat('mat_tree_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.80, metalness: 0.02, aoBottom: 0.62
    });
    const matBark = makeMat('mat_tree_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matBarkDark = makeMat('mat_tree_bark_dark', 'wood_natural', {
        color: pal.barkDark, roughness: 0.84, metalness: 0.02
    });
    const matFoliageMain = makeMat('mat_tree_foliage_main', 'primary_surface', {
        color: pal.foliageMain, roughness: 0.54, metalness: 0.02, aoBottom: 0.66
    });
    const matFoliageHi = makeMat('mat_tree_foliage_hi', 'secondary_trim', {
        color: pal.foliageHi, roughness: 0.46, metalness: 0.02, aoBottom: 0.72
    });
    const matFoliageDeep = makeMat('mat_tree_foliage_deep', 'primary_surface', {
        color: pal.foliageDeep, roughness: 0.60, metalness: 0.02, aoBottom: 0.60
    });
    const matStone = makeMat('mat_tree_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03
    });
    const matMushCap = makeMat('mat_tree_mush_cap', 'secondary_trim', {
        color: pal.mushCap, roughness: 0.42, metalness: 0.04
    });
    const matCream = makeMat('mat_tree_cream', 'organic_skin', {
        color: '#FFF4DE', roughness: 0.58, metalness: 0.02
    });
    const matIron = makeMat('mat_tree_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tree_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLanternCore = makeMat('mat_tree_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 23, baseColor: pal.turf, tipColor: pal.foliageHi
    });
    const matGrassCard = makeMat('mat_tree_grass_card', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tree_soil) matByName.mat_tree_soil.color.set(p.soil);
        if (matByName.mat_tree_turf) matByName.mat_tree_turf.color.set(p.turf);
        if (matByName.mat_tree_bark) matByName.mat_tree_bark.color.set(p.bark);
        if (matByName.mat_tree_bark_dark) matByName.mat_tree_bark_dark.color.set(p.barkDark);
        if (matByName.mat_tree_foliage_main) matByName.mat_tree_foliage_main.color.set(p.foliageMain);
        if (matByName.mat_tree_foliage_hi) matByName.mat_tree_foliage_hi.color.set(p.foliageHi);
        if (matByName.mat_tree_foliage_deep) matByName.mat_tree_foliage_deep.color.set(p.foliageDeep);
        if (matByName.mat_tree_stone) matByName.mat_tree_stone.color.set(p.stone);
        if (matByName.mat_tree_mush_cap) matByName.mat_tree_mush_cap.color.set(p.mushCap);
        if (matByName.mat_tree_lantern_glow) {
            matByName.mat_tree_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_tree_lantern_glow, g, 0.28);
            setNightEmissive(matByName.mat_tree_lantern_glow, g, 1.65);
        }
    });

    // 1. Stepped Isometric Diorama Plinth (rounded soil base + inset turf mound)
    const soilProfile = [
        [0, 0],
        [L.rPlinthSoil * 0.94, 0],
        [L.rPlinthSoil, 0.04 * S],
        [L.rPlinthSoil * 0.98, L.plinthSoilH - 0.03 * S],
        [L.rPlinthSoil * 0.90, L.plinthSoilH],
        [0, L.plinthSoilH]
    ];
    const plinthSoil = markNamedPart(makeMesh('diorama_plinth_soil', makeLatheProfile(soilProfile, 12, null, 28), matSoil));
    animGroup.add(plinthSoil);

    const turfProfile = [
        [0, L.plinthSoilH - 0.02 * S],
        [L.rPlinthTurf, L.plinthSoilH - 0.02 * S],
        [L.rPlinthTurf * 1.02, L.plinthSoilH + L.plinthTurfH * 0.45],
        [L.rPlinthTurf * 0.92, L.plinthTopY],
        [L.rPlinthTurf * 0.48, L.plinthTopY + 0.04 * S],
        [0, L.plinthTopY + 0.05 * S]
    ];
    const plinthTurf = markNamedPart(makeMesh('diorama_plinth_turf', makeLatheProfile(turfProfile, 14, null, 32), matTurf));
    animGroup.add(plinthTurf);

    // 2. Branching Bark Trunk & Sculpted 1.6x Flared Root Buttresses
    const trunkBaseY = L.plinthTopY - 0.05 * S;
    const tree = makeBranchingTree('hero_oak_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: canopyTiers + 1,
        subBranches: 2,
        lean: 0.055,
        seed: 42
    });
    tree.group.position.set(0, trunkBaseY, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    const rootAngles = [0.35, 1.85, 3.45, 4.95];
    for (let i = 0; i < rootAngles.length; i++) {
        const ang = rootAngles[i] + (rand() - 0.5) * 0.25;
        const c = Math.cos(ang), sn = Math.sin(ang);
        const reach = (0.76 + rand() * 0.22) * S;
        const rootGeo = makeTaperedTube([
            [c * L.rTrunkBase * 0.45, trunkBaseY + 0.42 * S, sn * L.rTrunkBase * 0.45],
            [c * (L.rTrunkBase * 0.95), trunkBaseY + 0.16 * S, sn * (L.rTrunkBase * 0.95)],
            [c * reach, trunkBaseY + 0.01 * S, sn * reach]
        ], [0.16 * S, 0.12 * S, 0.055 * S], 10, 8);
        animGroup.add(makeMesh(`root_buttress_${i + 1}`, rootGeo, matBark));
    }

    // 3. Layered Plump Cloud-Puff Vinyl Canopy
    const canopyMeshes = [];
    const crownCenterY = trunkBaseY + tree.canopyCenter[1];
    const crownCenterX = tree.canopyCenter[0];
    const crownCenterZ = tree.canopyCenter[2];

    const crownMainGeo = makeSmoothBlob(L.rCanopyMain, {
        wSeg: 14, hSeg: 11, amp: 0.11, freq: 2.2,
        scaleX: 1.18, scaleY: 0.80, scaleZ: 1.14, seed: 101
    });
    const crownMain = markNamedPart(makeMesh('canopy_crown_center', crownMainGeo, matFoliageMain));
    crownMain.position.set(crownCenterX, crownCenterY + 0.34 * S, crownCenterZ);
    animGroup.add(crownMain);
    canopyMeshes.push(crownMain);

    const tierMats = [matFoliageMain, matFoliageHi, matFoliageDeep, matFoliageMain, matFoliageHi];
    for (let t = 0; t < canopyTiers; t++) {
        const az = (t / canopyTiers) * Math.PI * 2 + 0.42;
        const radialDist = (0.64 + (t % 2) * 0.16) * S;
        const yOff = (-0.08 + (t % 3) * 0.22) * S;
        const rPuff = (0.66 + (t % 2 === 0 ? 0.10 : -0.04)) * S;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: 12, hSeg: 9, amp: 0.12, freq: 2.4,
            scaleX: 1.16, scaleY: 0.76, scaleZ: 1.12, seed: 200 + t * 17
        });
        const puff = markNamedPart(makeMesh(`canopy_puff_tier_${t + 1}`, puffGeo, tierMats[t % tierMats.length]));
        puff.position.set(
            crownCenterX + Math.cos(az) * radialDist,
            crownCenterY + yOff,
            crownCenterZ + Math.sin(az) * radialDist
        );
        puff.rotation.set((rand() - 0.5) * 0.10, az, (rand() - 0.5) * 0.10);
        animGroup.add(puff);
        canopyMeshes.push(puff);
    }

    const topCapGeo = makeSmoothBlob(0.68 * S, {
        wSeg: 12, hSeg: 9, amp: 0.10, freq: 2.1,
        scaleX: 1.10, scaleY: 0.74, scaleZ: 1.08, seed: 309
    });
    const topCap = markNamedPart(makeMesh('canopy_crown_top', topCapGeo, matFoliageHi));
    topCap.position.set(crownCenterX - 0.08 * S, crownCenterY + 0.78 * S, crownCenterZ + 0.06 * S);
    animGroup.add(topCap);
    canopyMeshes.push(topCap);

    // Secondary lower tuck puffs for 360-degree silhouette fullness (including back-3/4)
    for (let k = 0; k < 3; k++) {
        const az = k * ((Math.PI * 2) / 3) + 1.15;
        const subGeo = makeSmoothBlob(0.46 * S, {
            wSeg: 10, hSeg: 8, amp: 0.11, freq: 2.3,
            scaleX: 1.18, scaleY: 0.72, scaleZ: 1.10, seed: 410 + k * 13
        });
        const subPuff = makeMesh(`canopy_sub_puff_${k + 1}`, subGeo, k === 1 ? matFoliageHi : matFoliageDeep);
        subPuff.position.set(
            crownCenterX + Math.cos(az) * 0.86 * S,
            crownCenterY - 0.24 * S + (k === 1 ? 0.14 * S : 0),
            crownCenterZ + Math.sin(az) * 0.86 * S
        );
        animGroup.add(subPuff);
        canopyMeshes.push(subPuff);
    }

    // 4. Grounded Diorama Understory: Mossy Boulders, Fallen Log & Grass Clumps (clamped inside plinth)
    const boulderSpecs = [
        { x: -0.92 * S, z: 0.56 * S, r: 0.26 * S, sx: 1.25, sy: 0.78, sz: 1.05, seed: 51 },
        { x: -0.68 * S, z: 0.82 * S, r: 0.17 * S, sx: 1.15, sy: 0.72, sz: 1.10, seed: 63 },
        { x: 0.86 * S, z: -0.72 * S, r: 0.28 * S, sx: 1.20, sy: 0.84, sz: 1.08, seed: 77 }
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const b = boulderSpecs[i];
        const rawRock = makeSmoothBlob(b.r, { wSeg: 7, hSeg: 6, amp: 0.14, freq: 2.1, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: b.seed });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.08);
        const rock = makeMesh(`diorama_boulder_${i + 1}`, rockGeo, matStone);
        rock.position.set(b.x, L.plinthTopY + b.r * b.sy * 0.42, b.z);
        rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(rock);
    }

    // Back-3/4 fallen mossy log for rear diorama storytelling
    const fallenLogGeo = makeTaperedTube([
        [-0.95 * S, L.plinthTopY + 0.08 * S, -0.78 * S],
        [-0.45 * S, L.plinthTopY + 0.09 * S, -0.96 * S],
        [0.05 * S, L.plinthTopY + 0.07 * S, -1.04 * S]
    ], [0.13 * S, 0.11 * S, 0.095 * S], 8, 8);
    animGroup.add(makeMesh('diorama_fallen_log', fallenLogGeo, matBarkDark));

    const grassPositions = [
        [0.88 * S, 0.64 * S],
        [-1.02 * S, -0.22 * S],
        [0.24 * S, 1.06 * S],
        [0.36 * S, -1.08 * S]
    ];
    for (let i = 0; i < grassPositions.length; i++) {
        const [gx, gz] = grassPositions[i];
        const clump = makeGroundFoliageClump(`understory_grass_${i + 1}`, matGrassCard, {
            blades: 6, width: 0.34 * S, height: 0.28 * S, tiltDeg: 28, shadow: false
        });
        clump.receiveShadow = false;
        clump.position.set(gx, L.plinthTopY - 0.01 * S, gz);
        clump.rotation.y = rand() * Math.PI * 2;
        animGroup.add(clump);
    }

    // 5. Hero Asymmetric Details: Hanging Branch Lantern, Tree Hollow, Trail Plaque & Mushroom Cluster
    const branchHookX = 1.08 * S;
    const branchHookY = trunkBaseY + L.trunkH * 0.72;
    const branchHookZ = 0.44 * S;

    if (hasLanternAndHollow) {
        // Asymmetric stout bough extending +X/+Z
        const lanternBoughGeo = makeTaperedTube([
            [0.08 * S, trunkBaseY + L.trunkH * 0.60, 0.04 * S],
            [0.62 * S, trunkBaseY + L.trunkH * 0.70, 0.26 * S],
            [branchHookX + 0.14 * S, branchHookY + 0.04 * S, branchHookZ + 0.06 * S]
        ], [0.13 * S, 0.095 * S, 0.058 * S], 10, 8);
        animGroup.add(markNamedPart(makeMesh('asymmetric_lantern_bough', lanternBoughGeo, matBark)));

        // Iron hanger chain & chunky vinyl brass lantern
        const lanternTopY = branchHookY - 0.22 * S;
        makeStrutBetween('lantern_chain_link', [branchHookX, branchHookY + 0.02 * S, branchHookZ], [branchHookX, lanternTopY + 0.02 * S, branchHookZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.018 * S });

        const capGeo = makeLatheProfile([
            [0, 0],
            [L.rLantern * 1.15, 0],
            [L.rLantern * 1.08, 0.05 * S],
            [L.rLantern * 0.52, 0.13 * S],
            [L.rLantern * 0.22, 0.16 * S],
            [0, 0.17 * S]
        ], 10, null, 25);
        const lanternCap = markNamedPart(makeMesh('hanging_lantern_cap', capGeo, matBrass));
        lanternCap.position.set(branchHookX, lanternTopY - 0.14 * S, branchHookZ);
        animGroup.add(lanternCap);

        const lanternCore = markNamedPart(makeMesh('hanging_lantern_core', makeRoundedBox(L.rLantern * 1.38, 0.24 * S, L.rLantern * 1.38, 0.03 * S, 2, 2.4), matLanternCore, false));
        lanternCore.position.set(branchHookX, lanternTopY - 0.26 * S, branchHookZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh('hanging_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(L.rLantern * 1.72, 0.07 * S, L.rLantern * 1.72, 0.02 * S, 2, 2.5)), matBrass);
        lanternBase.position.set(branchHookX, lanternTopY - 0.40 * S, branchHookZ);
        animGroup.add(lanternBase);

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const px = branchHookX + sx * L.rLantern * 0.72;
                const pz = branchHookZ + sz * L.rLantern * 0.72;
                makeStrutBetween(`lantern_bar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [px, lanternTopY - 0.14 * S, pz], [px, lanternTopY - 0.38 * S, pz], 0.013 * S, matIron, { parent: animGroup, embed: 0.014 * S });
            }
        }

        // Sculpted tree hollow knot on front-left trunk face
        const hollowY = trunkBaseY + L.trunkH * 0.42;
        const hollowRim = markNamedPart(makeMesh('trunk_hollow_rim', makeRoundedBox(0.28 * S, 0.34 * S, 0.14 * S, 0.06 * S, 2, 2.3), matBark));
        hollowRim.position.set(-0.08 * S, hollowY, L.rTrunkBase * 0.78);
        hollowRim.rotation.y = -0.22;
        const hollowDepth = makeMesh('trunk_hollow_interior', makeRoundedBox(0.18 * S, 0.22 * S, 0.08 * S, 0.04 * S, 1, 2.4), matBarkDark, false);
        hollowDepth.position.set(-0.08 * S - Math.sin(0.22) * 0.04 * S, hollowY, L.rTrunkBase * 0.78 + Math.cos(0.22) * 0.04 * S);
        hollowDepth.rotation.y = -0.22;
        animGroup.add(hollowRim, hollowDepth);

        // Chunky vinyl toadstool mushroom cluster near front-right roots
        const mushSpecs = [
            { x: 0.74 * S, z: 0.72 * S, h: 0.22 * S, rCap: 0.16 * S, tilt: 0.10 },
            { x: 0.94 * S, z: 0.56 * S, h: 0.15 * S, rCap: 0.11 * S, tilt: -0.14 },
            { x: 0.58 * S, z: 0.88 * S, h: 0.12 * S, rCap: 0.09 * S, tilt: 0.18 }
        ];
        for (let i = 0; i < mushSpecs.length; i++) {
            const m = mushSpecs[i];
            const stalkGeo = makeLatheProfile([
                [0, 0],
                [m.rCap * 0.46, 0],
                [m.rCap * 0.36, m.h * 0.55],
                [m.rCap * 0.32, m.h],
                [0, m.h]
            ], 8, null, 28);
            const stalk = makeMesh(`toadstool_stalk_${i + 1}`, stalkGeo, matCream);
            stalk.position.set(m.x, L.plinthTopY - 0.02 * S, m.z);
            stalk.rotation.z = m.tilt;

            const mCapGeo = makeLatheProfile([
                [0, 0],
                [m.rCap * 0.85, 0],
                [m.rCap, m.rCap * 0.24],
                [m.rCap * 0.72, m.rCap * 0.58],
                [m.rCap * 0.30, m.rCap * 0.74],
                [0, m.rCap * 0.76]
            ], 10, null, 30);
            const mCap = makeMesh(`toadstool_cap_${i + 1}`, mCapGeo, matMushCap);
            mCap.position.set(m.x - Math.sin(m.tilt) * m.h * 0.88, L.plinthTopY + m.h * 0.86, m.z);
            mCap.rotation.z = m.tilt;
            animGroup.add(stalk, mCap);
        }

        // Miniature wooden trail-marker post & 512px painted nature plaque
        const signX = -0.34 * S, signZ = 1.12 * S;
        const signPost = makeMesh('trail_sign_post', makeRoundedBox(0.09 * S, 0.54 * S, 0.09 * S, 0.02 * S, 1, 2.5), matBarkDark);
        signPost.position.set(signX, L.plinthTopY + 0.23 * S, signZ);
        signPost.rotation.z = 0.06;
        const signBoard = markNamedPart(makeMesh('trail_sign_board', makeRoundedBox(0.46 * S, 0.26 * S, 0.07 * S, 0.02 * S, 2, 2.4), matBark));
        signBoard.position.set(signX - 0.02 * S, L.plinthTopY + 0.44 * S, signZ + 0.03 * S);
        signBoard.rotation.set(0, 0.24, 0.05);
        animGroup.add(signPost, signBoard);

        const trailDecalMat = makeCanvasDecal('mat_trail_emblem_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E8D5B0';
            ctx2d.fillRect(16, 16, w - 32, h - 32);
            ctx2d.strokeStyle = '#5A381D';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(24, 24, w - 48, h - 48);
            ctx2d.fillStyle = '#3B7A3B';
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.30, h * 0.50, 56, 36, -0.35, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#5A381D';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('OAK GROVE', w * 0.62, h * 0.52, w * 0.56);
        }, { width: 512, height: 256, roughness: 0.48, metalness: 0.05 });
        mountSurfaceDecal('trail_sign_emblem', signBoard, trailDecalMat, [0.38 * S, 0.19 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // 6. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.rPlinthTurf * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [crownCenterX, crownCenterY + 1.28 * S, crownCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [branchHookX * 0.65, branchHookY + 0.08 * S, branchHookZ * 0.65], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthSoil, { name: 'col_plinth_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_trunk_core', type: 'capsule', parentNode: animGroup,
        center: [0, trunkBaseY + L.trunkH * 0.5, 0],
        radius: L.rTrunkBase * 1.15, height: L.trunkH, axis: 'y', layer: 'foliage'
    });
    addAutoCollider(canopyMeshes, { name: 'col_canopy_crown', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}