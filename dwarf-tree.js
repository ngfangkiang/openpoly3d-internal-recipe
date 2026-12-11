// Asset: dwarf_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi gnarled dwarf bonsai tree with flared roots, tiered cloud-puff canopies,
// mossy stone plinth, understory clumps, and optional hanging brass lantern + glowing mushrooms.

export const meta = {
    id: 'dwarf_tree',
    name: 'Dwarf Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_landmark', 'seasonal_foliage', 'night_glow_accents', 'equippable_sockets'],
    sceneTags: ['tree', 'dwarf_tree', 'bonsai', 'nature', 'foliage', 'forest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_jade', options: ['spring_jade', 'autumn_amber', 'sakura_blossom', 'winter_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasLanternAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Spring Jade Bonsai',
            values: { season: 'spring_jade', accentColor: '', trunkHeight: 1.55, foliageSpread: 1.0, canopyTiers: 3, hasLanternAndMushrooms: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Sprout',
            values: { season: 'spring_jade', accentColor: '', trunkHeight: 1.15, foliageSpread: 0.80, canopyTiers: 2, hasLanternAndMushrooms: false, nightMode: false }
        },
        grand_max: {
            label: 'Elder Autumn Tree',
            values: { season: 'autumn_amber', accentColor: '', trunkHeight: 2.05, foliageSpread: 1.25, canopyTiers: 4, hasLanternAndMushrooms: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Sakura',
            values: { season: 'sakura_blossom', accentColor: '#FF9E2C', trunkHeight: 1.65, foliageSpread: 1.05, canopyTiers: 3, hasLanternAndMushrooms: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Frost Crown Pine',
            values: { season: 'winter_frost', accentColor: '#00E5FF', trunkHeight: 1.40, foliageSpread: 1.15, canopyTiers: 4, hasLanternAndMushrooms: false, nightMode: false }
        }
    },
    relatedAssets: ['mossy_forest_boulder', 'glowing_mushroom_cluster', 'wooden_garden_lantern', 'ancient_stone_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_jade', 'autumn_amber', 'sakura_blossom', 'winter_frost'], 'spring_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.15, 2.05, 1.55);
    const foliageSpread = clamp(options.foliageSpread, 0.80, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 2, 4, 3);
    const hasLanternAndMushrooms = options.hasLanternAndMushrooms !== undefined ? Boolean(options.hasLanternAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, canopyTiers, hasLanternAndMushrooms, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_jade: {
            foliageMain: '#479C46', foliageHi: '#6EC258', moss: '#529E42',
            bark: '#6E4A2E', barkDark: '#4D321E', stone: '#76808C',
            blossom: '#F2C94C', mushroomCap: '#C9444B', glow: '#FF9E2C'
        },
        autumn_amber: {
            foliageMain: '#D4682A', foliageHi: '#F09D38', moss: '#7E8A3A',
            bark: '#634128', barkDark: '#452B19', stone: '#7C7872',
            blossom: '#FFE066', mushroomCap: '#E07A2F', glow: '#FF9E2C'
        },
        sakura_blossom: {
            foliageMain: '#F29EB8', foliageHi: '#FFD0DF', moss: '#58A34E',
            bark: '#5E4238', barkDark: '#422D26', stone: '#7B808A',
            blossom: '#FFF3F7', mushroomCap: '#D95B82', glow: '#FF9E2C'
        },
        winter_frost: {
            foliageMain: '#3B7A6E', foliageHi: '#DCEAF2', moss: '#8EA8B5',
            bark: '#5A4A42', barkDark: '#3E332E', stone: '#6E7A88',
            blossom: '#BCE8FF', mushroomCap: '#4E8FB8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_jade;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const L = strictLayout({
        trunkH: trunkHeight,
        foliageSpread,
        canopyTiers,
        plinthH: 0.22,
        moundH: 0.16,
        rPlinthBot: 1.06 * (0.88 + foliageSpread * 0.14),
        rPlinthTop: 0.96 * (0.88 + foliageSpread * 0.14),
        rTrunkBase: 0.19 + (trunkHeight - 1.15) * 0.06,
        branchCount: canopyTiers + 2,
        rCanopyBase: 0.52 * foliageSpread,
        crownTopY: 0.22 + 0.12 + trunkHeight + 0.52 * foliageSpread * 0.72
    });

    const matBark = makeMat('mat_tree_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'bark', weathering: roleProfile.weatheringPreset
    });
    const matBarkDark = makeMat('mat_tree_bark_dark', 'wood_natural', {
        color: pal.barkDark, roughness: 0.90, metalness: 0.02
    });
    const matStone = makeMat('mat_tree_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_tree_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02, aoBottom: 0.56
    });
    const matFoliageMain = makeMat('mat_tree_foliage_main', 'primary_surface', {
        color: pal.foliageMain, roughness: 0.78, metalness: 0.02, aoBottom: 0.58, aoTop: 1.06
    });
    const matFoliageHi = makeMat('mat_tree_foliage_hi', 'primary_surface', {
        color: pal.foliageHi, roughness: 0.74, metalness: 0.02, aoBottom: 0.64, aoTop: 1.08
    });
    const matBlossom = makeMat('mat_tree_blossom', 'secondary_trim', {
        color: blossomHex, roughness: 0.26, metalness: 0.06
    });
    const matBrass = makeMat('mat_tree_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_tree_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matMushStem = makeMat('mat_tree_mush_stem', 'organic_skin', {
        color: '#F2E6D0', roughness: 0.68, metalness: 0.02
    });
    const matMushCap = makeMat('mat_tree_mush_cap', 'secondary_trim', {
        color: pal.mushroomCap, roughness: 0.34, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_tree_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 128, seed: 17, baseColor: '#356E2C', tipColor: pal.foliageHi
    });
    const matGrassTuft = makeMat('mat_tree_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.82, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_jade;
        const g = rHex(applied.accentColor, p.glow);
        const b = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_tree_bark) matByName.mat_tree_bark.color.set(p.bark);
        if (matByName.mat_tree_bark_dark) matByName.mat_tree_bark_dark.color.set(p.barkDark);
        if (matByName.mat_tree_stone) matByName.mat_tree_stone.color.set(p.stone);
        if (matByName.mat_tree_moss) matByName.mat_tree_moss.color.set(p.moss);
        if (matByName.mat_tree_foliage_main) matByName.mat_tree_foliage_main.color.set(p.foliageMain);
        if (matByName.mat_tree_foliage_hi) matByName.mat_tree_foliage_hi.color.set(p.foliageHi);
        if (matByName.mat_tree_blossom) matByName.mat_tree_blossom.color.set(b);
        if (matByName.mat_tree_mush_cap) {
            matByName.mat_tree_mush_cap.color.set(p.mushroomCap);
            setDayEmissive(matByName.mat_tree_mush_cap, '#000000', 0.0);
            setNightEmissive(matByName.mat_tree_mush_cap, g, 0.42);
        }
        if (matByName.mat_tree_lantern_glow) {
            matByName.mat_tree_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_tree_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_tree_lantern_glow, g, 1.55);
        }
    });

    // 1. Stepped Miniature Stone Plinth & Moss Mound (watertight lathe profiles, y >= 0)
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot * 0.96, 0],
        [L.rPlinthBot, 0.04],
        [L.rPlinthBot * 0.98, L.plinthH * 0.62],
        [L.rPlinthTop * 1.03, L.plinthH * 0.72],
        [L.rPlinthTop * 1.03, L.plinthH * 0.94],
        [L.rPlinthTop * 0.95, L.plinthH],
        [0, L.plinthH]
    ], 16));
    const plinthMesh = markNamedPart(makeMesh('dwarf_tree_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const rMound = L.rPlinthTop * 0.91;
    const moundGeo = makeLatheProfile([
        [0, L.plinthH - 0.02],
        [rMound, L.plinthH - 0.02],
        [rMound * 0.97, L.plinthH + L.moundH * 0.35],
        [rMound * 0.72, L.plinthH + L.moundH * 0.82],
        [rMound * 0.36, L.plinthH + L.moundH],
        [0, L.plinthH + L.moundH * 1.02]
    ], 18);
    const moundMesh = markNamedPart(makeMesh('dwarf_tree_moss_mound', moundGeo, matMoss));
    animGroup.add(moundMesh);

    const groundY = L.plinthH + L.moundH * 0.76;

    // 2. Gnarled Branching Trunk & 4 Sculpted Surface Roots
    const tree = makeBranchingTree('dwarf_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunkBase,
        rootFlare: 1.65,
        branchCount: L.branchCount,
        subBranches: 2,
        lean: 0.14,
        seed: 42
    });
    tree.group.position.set(0, groundY - 0.06, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    const rootAngles = [0.35, 1.85, 3.38, 4.95];
    for (let i = 0; i < rootAngles.length; i++) {
        const ang = rootAngles[i];
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const reach = Math.min(rMound * 0.76, L.rTrunkBase * (2.6 + (i % 2) * 0.45));
        const rootPts = [
            [ca * L.rTrunkBase * 0.45, groundY + 0.18, sa * L.rTrunkBase * 0.45],
            [ca * reach * 0.48, groundY + 0.09, sa * reach * 0.48],
            [ca * reach * 0.82, groundY - 0.02, sa * reach * 0.82],
            [ca * reach, L.plinthH + 0.01, sa * reach]
        ];
        const rootRadii = [L.rTrunkBase * 0.42, L.rTrunkBase * 0.30, L.rTrunkBase * 0.19, L.rTrunkBase * 0.09];
        const rootMesh = makeMesh(`dwarf_root_${i + 1}`, makeTaperedTube(rootPts, rootRadii, 12, 8), matBark);
        animGroup.add(rootMesh);
    }

    // Cozy recessed trunk hollow on +Z face
    const hollowY = groundY + L.trunkH * 0.34;
    const hollowRim = makeMesh('dwarf_trunk_hollow_rim', makeRoundedBox(0.18, 0.24, 0.10, 0.04, 2, 2.4), matBark);
    hollowRim.position.set(-0.04, hollowY, L.rTrunkBase * 0.82);
    hollowRim.rotation.y = -0.18;
    const hollowCore = makeMesh('dwarf_trunk_hollow_core', makeRoundedBox(0.11, 0.16, 0.06, 0.03, 1, 2.5), matBarkDark);
    hollowCore.position.set(-0.045, hollowY, L.rTrunkBase * 0.855);
    hollowCore.rotation.y = -0.18;
    animGroup.add(hollowRim, hollowCore);

    // 3. Tiered Cloud-Puff Vinyl Canopies (Big-Medium-Small layered bonsai pads)
    const canopyClusters = [];
    const tierDefs = [
        { yFrac: 0.72, xOff: -0.46 * foliageSpread, zOff: 0.24 * foliageSpread, rPad: L.rCanopyBase * 0.86, hi: false },
        { yFrac: 0.84, xOff: 0.48 * foliageSpread, zOff: -0.18 * foliageSpread, rPad: L.rCanopyBase * 0.82, hi: false },
        { yFrac: 1.02, xOff: 0.04 * foliageSpread, zOff: 0.05 * foliageSpread, rPad: L.rCanopyBase * 1.06, hi: true },
        { yFrac: 0.90, xOff: -0.22 * foliageSpread, zOff: -0.42 * foliageSpread, rPad: L.rCanopyBase * 0.76, hi: false }
    ];

    const activeTierCount = Math.min(canopyTiers, tierDefs.length);
    for (let t = 0; t < activeTierCount; t++) {
        const td = tierDefs[t];
        const cy = groundY + L.trunkH * td.yFrac;
        const cx = td.xOff;
        const cz = td.zOff;
        canopyClusters.push({ cx, cy, cz, rPad: td.rPad });

        // Bridge branch strut from trunk to lower/side bonsai pads so zero canopy pad ever floats
        if (t !== 2) {
            makeStrutBetween(
                `canopy_bough_${t + 1}`,
                [0, groundY + L.trunkH * (td.yFrac - 0.18), 0],
                [cx * 0.82, cy - td.rPad * 0.22, cz * 0.82],
                [L.rTrunkBase * 0.36, L.rTrunkBase * 0.18],
                matBark,
                { parent: animGroup, embed: 0.05 }
            );
        }

        // Primary cloud puff
        const mainPuff = markNamedPart(makeMesh(
            `canopy_pad_${t + 1}`,
            makeSmoothBlob(td.rPad, { wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.3, scaleX: 1.32, scaleY: 0.62, scaleZ: 1.22, seed: 100 + t * 17 }),
            td.hi ? matFoliageHi : matFoliageMain
        ));
        mainPuff.position.set(cx, cy, cz);
        mainPuff.rotation.set((rand() - 0.5) * 0.08, t * 1.1, (rand() - 0.5) * 0.08);
        animGroup.add(mainPuff);

        // Secondary overlapping cloud puffs for sculptural Big-Medium-Small volume
        const subOffsets = [
            [td.rPad * 0.62, -td.rPad * 0.08, td.rPad * 0.34, 0.68, matFoliageMain],
            [-td.rPad * 0.56, td.rPad * 0.10, -td.rPad * 0.28, 0.62, matFoliageHi]
        ];
        for (let s = 0; s < subOffsets.length; s++) {
            const [ox, oy, oz, rScale, pMat] = subOffsets[s];
            const subPuff = makeMesh(
                `canopy_puff_${t + 1}_${s + 1}`,
                makeSmoothBlob(td.rPad * rScale, { wSeg: 12, hSeg: 8, amp: 0.12, freq: 2.5, scaleX: 1.24, scaleY: 0.66, scaleZ: 1.18, seed: 200 + t * 31 + s * 7 }),
                pMat
            );
            subPuff.position.set(cx + ox, cy + oy, cz + oz);
            animGroup.add(subPuff);
        }
    }

    // Add crown highlight puff on top of the highest active tier
    const topCluster = canopyClusters[Math.min(2, canopyClusters.length - 1)];
    const crownCap = makeMesh(
        'canopy_crown_highlight',
        makeSmoothBlob(topCluster.rPad * 0.68, { wSeg: 12, hSeg: 8, amp: 0.10, freq: 2.4, scaleX: 1.28, scaleY: 0.58, scaleZ: 1.20, seed: 333 }),
        matFoliageHi
    );
    crownCap.position.set(topCluster.cx + 0.04, topCluster.cy + topCluster.rPad * 0.34, topCluster.cz + 0.03);
    animGroup.add(crownCap);

    // 4. Glossy Seasonal Blossom / Berry Accent Buds nestled on canopy pads
    const budGeo = makeSmoothBlob(0.068, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.05, seed: 55 });
    for (let t = 0; t < canopyClusters.length; t++) {
        const cl = canopyClusters[t];
        for (let b = 0; b < 2; b++) {
            const bAng = t * 1.9 + b * 2.8 + 0.5;
            const bud = makeMesh(`canopy_blossom_${t + 1}_${b + 1}`, budGeo, matBlossom);
            bud.position.set(
                cl.cx + Math.cos(bAng) * cl.rPad * 0.68,
                cl.cy + cl.rPad * (0.28 + b * 0.12),
                cl.cz + Math.sin(bAng) * cl.rPad * 0.62
            );
            animGroup.add(bud);
        }
    }
    budGeo.dispose();

    // 5. Grounded Understory Grass Clumps (strictly inside plinth radius)
    const clumpPositions = [
        [rMound * 0.52, -rMound * 0.34, 0.25],
        [-rMound * 0.54, -rMound * 0.28, 1.4],
        [rMound * 0.18, rMound * 0.58, 2.6],
        [-rMound * 0.24, -rMound * 0.56, 4.1]
    ];
    for (let i = 0; i < clumpPositions.length; i++) {
        const [gx, gz, gyRot] = clumpPositions[i];
        const clump = makeGroundFoliageClump(`understory_grass_${i + 1}`, matGrassTuft, {
            blades: 5, width: 0.22, height: 0.20, tiltDeg: 24, shadow: false
        });
        clump.position.set(gx, L.plinthH + L.moundH * 0.36, gz);
        clump.rotation.y = gyRot;
        animGroup.add(clump);
    }

    // 6. Chiseled Mossy Garden Boulders (non-overlapping, clamped inside plinth)
    const rockSpecs = [
        { x: -rMound * 0.48, z: rMound * 0.42, r: 0.16, seed: 71 },
        { x: rMound * 0.50, z: rMound * 0.32, r: 0.13, seed: 83 }
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const rs = rockSpecs[i];
        const rawRock = makeImplicitBlob([
            { op: 'add', pos: [0, 0, 0], r: rs.r },
            { op: 'add', pos: [rs.r * 0.52, -rs.r * 0.15, rs.r * 0.22], r: rs.r * 0.72 },
            { op: 'add', pos: [-rs.r * 0.42, -rs.r * 0.18, -rs.r * 0.26], r: rs.r * 0.65 }
        ], { resolution: 14, blend: 0.18, noiseAmp: 0.025, seed: rs.seed });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
        const rockMesh = makeMesh(`mossy_boulder_${i + 1}`, rockGeo, matStone);
        rockMesh.position.set(rs.x, L.plinthH + L.moundH * 0.45, rs.z);
        rockMesh.rotation.y = i * 1.4 + 0.3;
        animGroup.add(rockMesh);
    }

    // 7. Miniature Botanical Plaque Marker on front-right plinth edge (clamped inside plinth)
    const markerX = rMound * 0.38;
    const markerZ = rMound * 0.58;
    const markerPost = makeMesh('waystone_post', makeRoundedBox(0.06, 0.24, 0.05, 0.012, 1, 2.4), matBarkDark);
    markerPost.position.set(markerX, L.plinthH + 0.14, markerZ);
    markerPost.rotation.y = 0.35;
    const markerBoard = markNamedPart(makeMesh('waystone_board', makeRoundedBox(0.24, 0.17, 0.045, 0.014, 2, 2.4), matBark));
    markerBoard.position.set(markerX, L.plinthH + 0.25, markerZ);
    markerBoard.rotation.set(-0.18, 0.35, 0);
    animGroup.add(markerPost, markerBoard);

    const crestMat = makeCanvasDecal('mat_dwarf_tree_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3E2716';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        // Stylized botanical leaf emblem
        ctx2d.fillStyle = '#7FD46B';
        ctx2d.beginPath();
        ctx2d.ellipse(w * 0.5, h * 0.46, w * 0.18, h * 0.26, -0.35, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.38, h * 0.66);
        ctx2d.lineTo(w * 0.62, h * 0.30);
        ctx2d.stroke();
    }, { width: 256, height: 192, roughness: 0.46, metalness: 0.08 });
    mountSurfaceDecal('waystone_emblem_decal', markerBoard, crestMat, [0.20, 0.135], {
        face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // 8. Hero Asymmetric Accents: Hanging Brass Lantern + Glowing Mushroom Cluster
    if (hasLanternAndMushrooms) {
        // Hanging Brass Fairy Lantern suspended from the right lower bough
        const anchorBough = canopyClusters[1] || canopyClusters[0];
        const lanX = anchorBough.cx * 0.86;
        const lanZ = anchorBough.cz + 0.16;
        const hookTopY = anchorBough.cy - anchorBough.rPad * 0.26;
        const lanTopY = hookTopY - 0.22;

        makeStrutBetween('lantern_chain', [lanX, hookTopY + 0.04, lanZ], [lanX, lanTopY + 0.02, lanZ], 0.011, matIron, {
            parent: animGroup, embed: 0.02
        });

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.095, 0], [0.082, 0.032], [0.038, 0.062], [0.022, 0.084], [0, 0.088]
        ], 10);
        const lanCap = markNamedPart(makeMesh('garden_lantern_cap', lanCapGeo, matBrass));
        lanCap.position.set(lanX, lanTopY - 0.06, lanZ);

        const lanCoreGeo = makeLatheProfile([
            [0, 0], [0.052, 0], [0.062, 0.05], [0.058, 0.12], [0.048, 0.155], [0, 0.155]
        ], 10);
        const lanCore = markNamedPart(makeMesh('garden_lantern_core', lanCoreGeo, matLanternGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.21, lanZ);

        const lanBaseGeo = makeLatheProfile([
            [0, 0], [0.028, 0.018], [0.072, 0.045], [0.078, 0.062], [0, 0.062]
        ], 10);
        const lanBase = makeMesh('garden_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(lanX, lanTopY - 0.265, lanZ);
        animGroup.add(lanCap, lanCore, lanBase);

        for (let k = 0; k < 4; k++) {
            const ka = k * Math.PI * 0.5 + Math.PI * 0.25;
            makeStrutBetween(
                `lantern_cage_rib_${k + 1}`,
                [lanX + Math.cos(ka) * 0.072, lanTopY - 0.055, lanZ + Math.sin(ka) * 0.072],
                [lanX + Math.cos(ka) * 0.068, lanTopY - 0.21, lanZ + Math.sin(ka) * 0.068],
                0.008, matIron, { parent: animGroup, embed: 0.012 }
            );
        }

        // Cluster of 3 Chunky Forest Mushrooms nestled at left root (clamped inside plinth)
        const mushSpecs = [
            { x: -rMound * 0.26, z: rMound * 0.52, h: 0.18, rCap: 0.105, tiltX: 0.10, tiltZ: 0.08 },
            { x: -rMound * 0.12, z: rMound * 0.60, h: 0.13, rCap: 0.078, tiltX: 0.14, tiltZ: -0.06 },
            { x: -rMound * 0.34, z: rMound * 0.62, h: 0.11, rCap: 0.068, tiltX: -0.08, tiltZ: 0.12 }
        ];
        for (let m = 0; m < mushSpecs.length; m++) {
            const ms = mushSpecs[m];
            const stemGeo = makeLatheProfile([
                [0, 0], [ms.rCap * 0.36, 0], [ms.rCap * 0.28, ms.h * 0.55], [ms.rCap * 0.24, ms.h], [0, ms.h]
            ], 8);
            const capGeo = makeLatheProfile([
                [0, 0], [ms.rCap * 0.92, 0], [ms.rCap, ms.rCap * 0.24], [ms.rCap * 0.72, ms.rCap * 0.56],
                [ms.rCap * 0.32, ms.rCap * 0.72], [0, ms.rCap * 0.76]
            ], 10);
            const stem = makeMesh(`forest_mush_stem_${m + 1}`, stemGeo, matMushStem);
            stem.position.set(ms.x, L.plinthH + L.moundH * 0.42, ms.z);
            stem.rotation.set(ms.tiltX, 0, ms.tiltZ);
            const cap = makeMesh(`forest_mush_cap_${m + 1}`, capGeo, matMushCap);
            cap.position.set(ms.x + Math.sin(ms.tiltZ) * -ms.h * 0.6, L.plinthH + L.moundH * 0.42 + ms.h * 0.88, ms.z + Math.sin(ms.tiltX) * ms.h * 0.6);
            cap.rotation.set(ms.tiltX, 0, ms.tiltZ);
            animGroup.add(stem, cap);
        }
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.moundH * 0.55, rMound * 0.72], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [topCluster.cx, topCluster.cy + topCluster.rPad * 0.72, topCluster.cz], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('familiar_perch', animGroup, [canopyClusters[0].cx, canopyClusters[0].cy + canopyClusters[0].rPad * 0.58, canopyClusters[0].cz], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinthMesh, { name: 'col_dwarf_tree_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addCollider({
        name: 'col_dwarf_tree_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, groundY + L.trunkH * 0.48, 0],
        radius: L.rTrunkBase * 1.15,
        height: L.trunkH * 0.92,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_dwarf_tree_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, groundY + L.trunkH * 0.92, 0],
        radius: L.rCanopyBase * 1.42,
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