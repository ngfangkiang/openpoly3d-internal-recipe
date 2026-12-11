// Asset: isometric_tree_prop | Pack: nature | OpenPoly3D V1.0 Recipe
// Vinyl-chibi isometric tree prop on a stepped miniature diorama plinth with branching bark trunk,
// layered cloud-puff canopies, mossy boulders, trail emblem stone, and optional hanging firefly lantern & mushrooms.

export const meta = {
    id: 'isometric_tree_prop',
    name: 'Isometric Stylized Tree Prop',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environment_foliage', 'diorama_plinth', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['tree', 'isometric', 'nature', 'forest', 'prop', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'autumn_amber', 'sakura_blossom', 'winter_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 3.2, step: 0.2 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasLanternAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Spring Meadow Tree',
            values: { season: 'spring_meadow', accentColor: '', trunkHeight: 2.4, foliageSpread: 1.0, canopyTiers: 4, hasLanternAndMushrooms: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Sapling',
            values: { season: 'spring_meadow', accentColor: '', trunkHeight: 1.8, foliageSpread: 0.8, canopyTiers: 3, hasLanternAndMushrooms: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Autumn Oak',
            values: { season: 'autumn_amber', accentColor: '', trunkHeight: 3.2, foliageSpread: 1.25, canopyTiers: 5, hasLanternAndMushrooms: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Sakura Dusk',
            values: { season: 'sakura_blossom', accentColor: '#FF9E2C', trunkHeight: 2.4, foliageSpread: 1.05, canopyTiers: 4, hasLanternAndMushrooms: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Tall Frost Pine',
            values: { season: 'winter_frost', accentColor: '#00E5FF', trunkHeight: 2.8, foliageSpread: 0.9, canopyTiers: 5, hasLanternAndMushrooms: false, nightMode: false }
        }
    },
    relatedAssets: ['isometric_mossy_boulder_cluster', 'isometric_wooden_trail_signpost', 'isometric_forest_campfire_ring', 'isometric_stone_well_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        makeBranchingTree, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_meadow', 'autumn_amber', 'sakura_blossom', 'winter_frost'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.8, 3.2, 2.4);
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 3, 5, 4);
    const hasLanternAndMushrooms = options.hasLanternAndMushrooms !== undefined ? Boolean(options.hasLanternAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, canopyTiers, hasLanternAndMushrooms, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        season
    });

    const PALETTES = {
        spring_meadow: {
            soil: '#78553A', grass: '#56A846', stone: '#7D8692', bark: '#7A5030',
            leafMain: '#429B48', leafLight: '#73C255', fruit: '#E64B52',
            mushCap: '#D64545', mushSpot: '#FFF6E5', glow: '#FF9E2C'
        },
        autumn_amber: {
            soil: '#6E4C34', grass: '#9E8C3B', stone: '#7B7D85', bark: '#654026',
            leafMain: '#D96B2B', leafLight: '#F0A43A', fruit: '#9B2D30',
            mushCap: '#C85A28', mushSpot: '#FFF0D6', glow: '#FFAE34'
        },
        sakura_blossom: {
            soil: '#765744', grass: '#62A856', stone: '#868C96', bark: '#6E4A3A',
            leafMain: '#F29BB2', leafLight: '#FFD1DF', fruit: '#FFF6E5',
            mushCap: '#E06C88', mushSpot: '#FFF6E5', glow: '#FF9E2C'
        },
        winter_frost: {
            soil: '#6B6666', grass: '#DDEAF4', stone: '#7A8694', bark: '#5C4A3E',
            leafMain: '#377662', leafLight: '#E8F3FA', fruit: '#5EC2E6',
            mushCap: '#4E82A8', mushSpot: '#EEF6FC', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        rPlinth: 1.48 * (0.9 + 0.12 * foliageSpread),
        plinthH: 0.24,
        turfH: 0.11,
        groundY: 0.35,
        trunkH: trunkHeight,
        rTrunk: 0.28 * (0.88 + 0.08 * trunkHeight),
        rCanopy: 0.92 * foliageSpread,
        rCrown: 0.78 * foliageSpread,
        foliageSpread,
        canopyTiers,
        hasLanternAndMushrooms
    });

    const matSoil = makeMat('mat_tree_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matGrass = makeMat('mat_tree_grass', 'primary_surface', {
        color: pal.grass, roughness: 0.84, metalness: 0.02, aoBottom: 0.62
    });
    const matStone = makeMat('mat_tree_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02
    });
    const matBark = makeMat('mat_tree_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.86, metalness: 0.02, microKind: 'bark', aoBottom: 0.56
    });
    const matCutWood = makeMat('mat_tree_cut_wood', 'wood_natural', {
        color: '#C79B68', roughness: 0.74, metalness: 0.02
    });
    const matLeafMain = makeMat('mat_tree_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.60, metalness: 0.02, aoBottom: 0.68
    });
    const matLeafLight = makeMat('mat_tree_leaf_light', 'secondary_trim', {
        color: pal.leafLight, roughness: 0.54, metalness: 0.02, aoBottom: 0.74
    });
    const matFruit = makeMat('mat_tree_fruit', 'cloth_accent', {
        color: pal.fruit, roughness: 0.32, metalness: 0.04
    });
    const matMushCap = makeMat('mat_tree_mush_cap', 'cloth_accent', {
        color: pal.mushCap, roughness: 0.42, metalness: 0.04
    });
    const matMushStem = makeMat('mat_tree_mush_stem', 'organic_skin', {
        color: pal.mushSpot, roughness: 0.68, metalness: 0.02
    });
    const matBrass = makeMat('mat_tree_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_tree_lantern_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.12, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_tree_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tree_soil) matByName.mat_tree_soil.color.set(p.soil);
        if (matByName.mat_tree_grass) matByName.mat_tree_grass.color.set(p.grass);
        if (matByName.mat_tree_stone) matByName.mat_tree_stone.color.set(p.stone);
        if (matByName.mat_tree_bark) matByName.mat_tree_bark.color.set(p.bark);
        if (matByName.mat_tree_leaf_main) matByName.mat_tree_leaf_main.color.set(p.leafMain);
        if (matByName.mat_tree_leaf_light) matByName.mat_tree_leaf_light.color.set(p.leafLight);
        if (matByName.mat_tree_fruit) matByName.mat_tree_fruit.color.set(p.fruit);
        if (matByName.mat_tree_mush_cap) matByName.mat_tree_mush_cap.color.set(p.mushCap);
        if (matByName.mat_tree_mush_stem) matByName.mat_tree_mush_stem.color.set(p.mushSpot);
        if (matByName.mat_tree_lantern_core) {
            matByName.mat_tree_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_tree_lantern_core, g, 0.22);
            setNightEmissive(matByName.mat_tree_lantern_core, g, 1.55);
        }
    });

    // 1. Stepped Miniature Isometric Diorama Plinth
    const plinthSoilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.90, 0],
        [L.rPlinth * 0.98, 0.05],
        [L.rPlinth * 1.00, 0.14],
        [L.rPlinth * 0.96, L.plinthH],
        [0, L.plinthH]
    ], 22));
    const plinthSoil = markNamedPart(makeMesh('diorama_plinth_soil', plinthSoilGeo, matSoil));
    animGroup.add(plinthSoil);

    const turfCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.02],
        [L.rPlinth * 0.98, L.plinthH - 0.02],
        [L.rPlinth * 1.04, L.plinthH + 0.03],
        [L.rPlinth * 1.02, L.plinthH + 0.08],
        [L.rPlinth * 0.94, L.groundY],
        [0, L.groundY]
    ], 22));
    const turfCap = markNamedPart(makeMesh('diorama_turf_cap', turfCapGeo, matGrass));
    animGroup.add(turfCap);

    const rootMound = makeMesh('tree_root_mound', makeSmoothBlob(L.rTrunk * 1.95, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2, scaleX: 1.15, scaleY: 0.34, scaleZ: 1.08, seed: 11
    }), matGrass);
    rootMound.position.set(0, L.groundY + 0.03, 0);
    animGroup.add(rootMound);

    // 2. Branching Bark Trunk & Sculpted Flared Root Buttresses
    const tree = makeBranchingTree('hero_tree_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rTrunk,
        rootFlare: 1.65,
        branchCount: 5,
        subBranches: 2,
        lean: 0.07,
        seed: 42
    });
    tree.group.position.set(0, L.groundY - 0.04, 0);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    const rootAngles = [0.35, 2.38, 4.45];
    for (const [ri, ang] of rootAngles.entries()) {
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rootPts = [
            [ca * L.rTrunk * 0.45, L.groundY + 0.42, sa * L.rTrunk * 0.45],
            [ca * L.rTrunk * 1.35, L.groundY + 0.16, sa * L.rTrunk * 1.35],
            [ca * L.rTrunk * 2.15, L.groundY - 0.03, sa * L.rTrunk * 2.15]
        ];
        const rootMesh = makeMesh(`tree_root_buttress_${ri + 1}`, makeTaperedTube(rootPts, [L.rTrunk * 0.42, L.rTrunk * 0.28, L.rTrunk * 0.12], 10, 8, { capEnds: true }), matBark);
        animGroup.add(rootMesh);
    }

    // 3. Layered Vinyl Cloud-Puff Canopies (Big-Medium-Small)
    const canopyCenterY = L.groundY - 0.04 + tree.canopyCenter[1];
    const canopyCenterX = tree.canopyCenter[0];
    const canopyCenterZ = tree.canopyCenter[2];

    const coreCrown = markNamedPart(makeMesh('canopy_puff_core', makeSmoothBlob(L.rCanopy * 1.06, {
        wSeg: 16, hSeg: 12, amp: 0.10, freq: 2.4, scaleX: 1.12, scaleY: 0.78, scaleZ: 1.06, seed: 101
    }), matLeafMain));
    coreCrown.position.set(canopyCenterX, canopyCenterY + 0.12, canopyCenterZ);
    animGroup.add(coreCrown);

    const topCrown = markNamedPart(makeMesh('canopy_puff_crown', makeSmoothBlob(L.rCrown * 0.92, {
        wSeg: 14, hSeg: 10, amp: 0.11, freq: 2.6, scaleX: 1.04, scaleY: 0.80, scaleZ: 0.98, seed: 109
    }), matLeafLight));
    topCrown.position.set(canopyCenterX - 0.10, canopyCenterY + L.rCanopy * 0.74, canopyCenterZ + 0.08);
    animGroup.add(topCrown);

    const puffAnchors = [];
    for (let i = 0; i < L.canopyTiers; i++) {
        const tip = tree.branchTips[i % tree.branchTips.length];
        const ang = (i / L.canopyTiers) * Math.PI * 2 + 0.45;
        const rOrbit = L.rCanopy * (0.76 + (i % 2) * 0.14);
        const px = tip ? (tree.group.position.x + tip.pos[0] * 0.72 + Math.cos(ang) * 0.24 * L.foliageSpread) : (canopyCenterX + Math.cos(ang) * rOrbit);
        const pz = tip ? (tree.group.position.z + tip.pos[2] * 0.72 + Math.sin(ang) * 0.24 * L.foliageSpread) : (canopyCenterZ + Math.sin(ang) * rOrbit);
        const py = canopyCenterY + ((i % 2 === 0) ? -0.14 : 0.22) + (i === 0 ? 0.08 : 0);
        const rPuff = L.rCanopy * (0.64 + (i % 3) * 0.07);
        const puffMat = (i % 2 === 1) ? matLeafLight : matLeafMain;
        const puff = markNamedPart(makeMesh(`canopy_puff_lobe_${i + 1}`, makeSmoothBlob(rPuff, {
            wSeg: 14, hSeg: 10, amp: 0.12, freq: 2.5, scaleX: 1.14, scaleY: 0.74, scaleZ: 1.05, seed: 200 + i * 17
        }), puffMat));
        puff.position.set(px, py, pz);
        puff.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        animGroup.add(puff);
        puffAnchors.push({ pos: [px, py, pz], rPuff });
    }

    // Secondary mid-canopy accent puffs for back-3/4 and top-down silhouette fullness
    for (const [si, sx, sy, sz, sr] of [
        [1, -0.58 * L.foliageSpread, canopyCenterY - 0.34, -0.52 * L.foliageSpread, 0.46 * L.foliageSpread],
        [2, 0.52 * L.foliageSpread, canopyCenterY + 0.44, -0.44 * L.foliageSpread, 0.42 * L.foliageSpread]
    ]) {
        const subPuff = makeMesh(`canopy_puff_sub_${si}`, makeSmoothBlob(sr, {
            wSeg: 12, hSeg: 8, amp: 0.10, freq: 2.3, scaleX: 1.1, scaleY: 0.76, scaleZ: 1.0, seed: 310 + si * 19
        }), si === 2 ? matLeafLight : matLeafMain);
        subPuff.position.set(canopyCenterX + sx, sy, canopyCenterZ + sz);
        animGroup.add(subPuff);
    }

    // Glossy vinyl fruits / blossoms nestled into outer canopy puffs
    const rFruit = 0.085 * (0.9 + 0.1 * L.foliageSpread);
    const fruitGeo = makeSmoothBlob(rFruit, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 0.94, scaleZ: 1.0, seed: 77 });
    for (let fi = 0; fi < puffAnchors.length * 2; fi++) {
        const anchor = puffAnchors[fi % puffAnchors.length];
        const fAng = fi * 1.72 + 0.3;
        const elev = (fi % 2 === 0) ? -0.18 : 0.24;
        const fx = anchor.pos[0] + Math.cos(fAng) * anchor.rPuff * 0.92;
        const fy = anchor.pos[1] + elev * anchor.rPuff * 0.72;
        const fz = anchor.pos[2] + Math.sin(fAng) * anchor.rPuff * 0.92;
        const fruit = makeMesh(`canopy_fruit_${fi + 1}`, fruitGeo, matFruit);
        fruit.position.set(fx, fy, fz);
        animGroup.add(fruit);
    }
    fruitGeo.dispose();

    // 4. Mossy Diorama Boulders & Trail Emblem Plaque (Clamped inside plinth footprint)
    const boulderGeoA = bakeConvexEdgeHighlight(makeImplicitBlob([
        { pos: [0, 0.12, 0], r: 0.26 },
        { pos: [0.18, 0.08, 0.08], r: 0.18 },
        { pos: [-0.14, 0.10, -0.06], r: 0.16 }
    ], { resolution: 16, blend: 0.09, noiseAmp: 0.015, seed: 55 }));
    const boulderA = markNamedPart(makeMesh('plinth_boulder_front', boulderGeoA, matStone));
    boulderA.position.set(0.68, L.groundY - 0.03, 0.62);
    boulderA.rotation.y = 0.42;
    animGroup.add(boulderA);

    const boulderGeoB = bakeConvexEdgeHighlight(makeImplicitBlob([
        { pos: [0, 0.10, 0], r: 0.22 },
        { pos: [-0.14, 0.07, 0.06], r: 0.14 }
    ], { resolution: 14, blend: 0.08, noiseAmp: 0.014, seed: 63 }));
    const boulderB = makeMesh('plinth_boulder_rear', boulderGeoB, matStone);
    boulderB.position.set(0.56, L.groundY - 0.03, -0.68);
    boulderB.rotation.y = -0.85;
    animGroup.add(boulderB);

    // 512px Trail Marker Stone with Circular Compass/Leaf Decal
    const markerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.19, 0],
        [0.21, 0.16],
        [0.18, 0.34],
        [0.13, 0.40],
        [0, 0.42]
    ], 14, [1.0, 1.0, 0.56]));
    const markerStone = markNamedPart(makeMesh('trail_marker_stone', markerGeo, matStone));
    markerStone.position.set(-0.22, L.groundY - 0.03, 0.92);
    markerStone.rotation.set(-0.04, -0.18, 0.03);
    animGroup.add(markerStone);

    const trailDecalMat = makeCanvasDecal('mat_trail_emblem', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#4B5563';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E5C478';
        ctx2d.lineWidth = w * 0.045;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#73C255';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.18);
        ctx2d.quadraticCurveTo(w * 0.74, h * 0.46, w * 0.5, h * 0.76);
        ctx2d.quadraticCurveTo(w * 0.26, h * 0.46, w * 0.5, h * 0.18);
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.028;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.26);
        ctx2d.lineTo(w * 0.5, h * 0.80);
        ctx2d.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.48, metalness: 0.12 });
    mountSurfaceDecal('trail_emblem_decal', markerStone, trailDecalMat, [0.20, 0.20], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.01], surfaceOffset: 0.006, conformToSurface: 'auto', parent: markerStone
    });

    // Sculpted Vinyl Grass Tufts around plinth perimeter
    const tuftPositions = [
        [0.92, 0.12],
        [-0.86, 0.34],
        [-0.48, -0.82],
        [0.14, -0.94]
    ];
    for (const [ti, [tx, tz]] of tuftPositions.entries()) {
        for (let b = 0; b < 3; b++) {
            const ba = b * 2.09 + ti * 0.7;
            const bladeH = 0.20 + (b % 2) * 0.06;
            const bladePts = [
                [tx, L.groundY - 0.02, tz],
                [tx + Math.cos(ba) * 0.06, L.groundY + bladeH * 0.55, tz + Math.sin(ba) * 0.06],
                [tx + Math.cos(ba) * 0.14, L.groundY + bladeH, tz + Math.sin(ba) * 0.14]
            ];
            const blade = makeMesh(`grass_tuft_${ti + 1}_${b + 1}`, makeTaperedTube(bladePts, [0.036, 0.026, 0.008], 6, 5, { profile: 'ribbon', aspect: 0.45, capEnds: true }), matLeafLight);
            animGroup.add(blade);
        }
    }

    // 5. Optional Asymmetric Hero Accents: Hanging Branch Lantern, Vinyl Mushrooms & Cut Stump
    if (L.hasLanternAndMushrooms) {
        // Asymmetric lower bough for hanging lantern
        const boughStartY = L.groundY + L.trunkH * 0.56;
        const boughTip = [0.84, boughStartY + 0.24, 0.42];
        const boughPts = [
            [0.08, boughStartY - 0.04, 0.04],
            [0.48, boughStartY + 0.16, 0.24],
            boughTip
        ];
        const lanternBough = markNamedPart(makeMesh('lantern_support_bough', makeTaperedTube(boughPts, [L.rTrunk * 0.34, L.rTrunk * 0.22, L.rTrunk * 0.12], 10, 8, { capEnds: true }), matBark));
        animGroup.add(lanternBough);

        const lanternTopY = boughTip[1] - 0.28;
        const lanternBotY = lanternTopY - 0.32;
        makeStrutBetween('lantern_chain_rod', [boughTip[0], boughTip[1] - 0.02, boughTip[2]], [boughTip[0], lanternTopY + 0.06, boughTip[2]], 0.014, matBrass, { parent: animGroup, embed: 0.02 });

        const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, lanternTopY - 0.02],
            [0.14, lanternTopY - 0.02],
            [0.12, lanternTopY + 0.03],
            [0.05, lanternTopY + 0.08],
            [0, lanternTopY + 0.09]
        ], 12)), matBrass));
        lanternCap.position.set(boughTip[0], 0, boughTip[2]);
        animGroup.add(lanternCap);

        const lanternBase = makeMesh('lantern_brass_base', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, lanternBotY - 0.05],
            [0.04, lanternBotY - 0.03],
            [0.12, lanternBotY],
            [0.13, lanternBotY + 0.04],
            [0, lanternBotY + 0.04]
        ], 12)), matBrass);
        lanternBase.position.set(boughTip[0], 0, boughTip[2]);
        animGroup.add(lanternBase);

        const lanternGlass = makeMesh('lantern_glass_body', makeLatheProfile([
            [0, lanternBotY + 0.03],
            [0.10, lanternBotY + 0.03],
            [0.115, (lanternBotY + lanternTopY) * 0.5],
            [0.10, lanternTopY - 0.01],
            [0, lanternTopY - 0.01]
        ], 12), matGlass, false);
        lanternGlass.position.set(boughTip[0], 0, boughTip[2]);
        animGroup.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', makeSmoothBlob(0.055, {
            wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 88
        }), matGlow, false));
        lanternCore.position.set(boughTip[0], (lanternBotY + lanternTopY) * 0.5, boughTip[2]);
        animGroup.add(lanternCore);

        for (let ci = 0; ci < 4; ci++) {
            const ca = ci * Math.PI * 0.5 + Math.PI * 0.25;
            const rx = boughTip[0] + Math.cos(ca) * 0.112;
            const rz = boughTip[2] + Math.sin(ca) * 0.112;
            makeStrutBetween(`lantern_cage_rib_${ci + 1}`, [rx, lanternBotY + 0.02, rz], [rx, lanternTopY - 0.01, rz], 0.009, matBrass, { parent: animGroup, embed: 0.015 });
        }

        // Asymmetric Vinyl Toadstool Mushroom Cluster on -X/+Z plinth
        const mushSpecs = [
            { x: -0.72, z: 0.56, h: 0.28, rCap: 0.18, tilt: 0.10 },
            { x: -0.92, z: 0.36, h: 0.19, rCap: 0.12, tilt: -0.14 },
            { x: -0.58, z: 0.72, h: 0.14, rCap: 0.095, tilt: 0.12 }
        ];
        const spotGeo = makeSmoothBlob(0.026, { wSeg: 6, hSeg: 5, amp: 0.04, scaleY: 0.55, seed: 91 });
        for (const [mi, ms] of mushSpecs.entries()) {
            const stemPts = [
                [ms.x, L.groundY - 0.02, ms.z],
                [ms.x + ms.tilt * 0.15, L.groundY + ms.h * 0.55, ms.z],
                [ms.x + ms.tilt * 0.24, L.groundY + ms.h, ms.z]
            ];
            const stem = makeMesh(`mushroom_stem_${mi + 1}`, makeTaperedTube(stemPts, [ms.rCap * 0.36, ms.rCap * 0.28, ms.rCap * 0.24], 8, 8, { capEnds: true }), matMushStem);
            const cap = makeMesh(`mushroom_cap_${mi + 1}`, makeLatheProfile([
                [0, 0],
                [ms.rCap * 0.92, 0.01],
                [ms.rCap * 1.00, 0.04],
                [ms.rCap * 0.82, ms.rCap * 0.44],
                [ms.rCap * 0.42, ms.rCap * 0.68],
                [0, ms.rCap * 0.74]
            ], 14), matMushCap);
            cap.position.set(ms.x + ms.tilt * 0.24, L.groundY + ms.h - 0.02, ms.z);
            cap.rotation.z = -ms.tilt;
            animGroup.add(stem, cap);

            if (mi === 0) {
                for (let sp = 0; sp < 4; sp++) {
                    const sa = sp * 1.57 + 0.4;
                    const spot = makeMesh(`mushroom_spot_${sp + 1}`, spotGeo, matMushStem);
                    spot.position.set(
                        cap.position.x + Math.cos(sa) * ms.rCap * 0.62,
                        cap.position.y + ms.rCap * 0.44,
                        cap.position.z + Math.sin(sa) * ms.rCap * 0.62
                    );
                    animGroup.add(spot);
                }
            }
        }
        spotGeo.dispose();

        // Asymmetric Rear-Left Cut Stump for Back-3/4 & Top-Down Storytelling
        const stumpX = -0.68, stumpZ = -0.58;
        const stumpBody = markNamedPart(makeMesh('plinth_cut_stump', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.groundY - 0.03],
            [0.24, L.groundY - 0.03],
            [0.20, L.groundY + 0.06],
            [0.17, L.groundY + 0.26],
            [0, L.groundY + 0.26]
        ], 14)), matBark));
        stumpBody.position.set(stumpX, 0, stumpZ);
        const stumpTop = makeMesh('plinth_stump_rings', makeLatheProfile([
            [0, L.groundY + 0.255],
            [0.15, L.groundY + 0.255],
            [0.145, L.groundY + 0.272],
            [0, L.groundY + 0.272]
        ], 14), matCutWood);
        stumpTop.position.set(stumpX, 0, stumpZ);
        animGroup.add(stumpBody, stumpTop);
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.groundY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('canopy_top', animGroup, [canopyCenterX, canopyCenterY + L.rCanopy * 0.74 + L.rCrown * 0.75, canopyCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_tree_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.groundY * 0.5, 0],
        halfExtents: [L.rPlinth, L.groundY * 0.5, L.rPlinth],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_tree_trunk',
        type: 'capsule',
        parentNode: animGroup,
        center: [0, L.groundY + L.trunkH * 0.5, 0],
        radius: L.rTrunk * 1.15,
        height: L.trunkH,
        axis: 'y',
        layer: 'foliage'
    });
    addCollider({
        name: 'col_tree_canopy',
        type: 'sphere',
        parentNode: animGroup,
        center: [canopyCenterX, canopyCenterY + 0.15, canopyCenterZ],
        radius: L.rCanopy * 1.25,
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