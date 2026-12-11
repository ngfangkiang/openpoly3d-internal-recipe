// Asset: weeping_willow_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Hero weeping willow diorama with flared branching bark trunk, layered vinyl canopy puffs, cascading willow vine curtains, lakeside pond, and optional stone/hanging lanterns.
// Rig: static_diorama | 5 presets | 60-30-10 vinyl_chibi PBR ladder

export const meta = {
    id: 'weeping_willow_tree',
    name: 'Weeping Willow Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_canopy', 'night_fireflies', 'equippable_sockets'],
    sceneTags: ['tree', 'willow', 'weeping_willow', 'nature', 'forest', 'lakeside', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_jade', options: ['spring_jade', 'autumn_amber', 'moonlit_sakura'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.3 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasLanternAndStones: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Spring Jade Willow', values: { season: 'spring_jade', accentColor: '', trunkHeight: 2.8, foliageSpread: 1.0, hasLanternAndStones: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sapling Willow', values: { season: 'spring_jade', accentColor: '', trunkHeight: 2.2, foliageSpread: 0.85, hasLanternAndStones: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Amber Willow', values: { season: 'autumn_amber', accentColor: '', trunkHeight: 3.4, foliageSpread: 1.2, hasLanternAndStones: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Lantern Willow', values: { season: 'moonlit_sakura', accentColor: '#FFBE42', trunkHeight: 2.8, foliageSpread: 1.05, hasLanternAndStones: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Grove Willow', values: { season: 'autumn_amber', accentColor: '#FF9E2C', trunkHeight: 3.1, foliageSpread: 1.1, hasLanternAndStones: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_river_bridge', 'lakeside_wooden_dock', 'garden_stone_lantern', 'wildflower_meadow_patch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        inferWorldTerrainRoleProfile, makeBranchingTree, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_jade', 'autumn_amber', 'moonlit_sakura'], 'spring_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 2.2, 3.4, 2.8);
    const foliageSpread = clamp(options.foliageSpread, 0.85, 1.2, 1.0);
    const hasLanternAndStones = options.hasLanternAndStones !== undefined ? Boolean(options.hasLanternAndStones) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ season, accentColor, trunkHeight, foliageSpread, hasLanternAndStones, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_jade: {
            bark: '#6E4C32', barkDark: '#4E331F', soil: '#7B583B', turf: '#56A846',
            leafMain: '#4F9E4A', leafLight: '#8AD05E', stone: '#7C8590', water: '#58B9D6',
            lily: '#3F8E45', mushroom: '#D94B43', glow: '#FFBE42'
        },
        autumn_amber: {
            bark: '#66442C', barkDark: '#472E1B', soil: '#785438', turf: '#8EA242',
            leafMain: '#D88E2E', leafLight: '#F2BE48', stone: '#80848A', water: '#5FA8BE',
            lily: '#6E8E3B', mushroom: '#C9443A', glow: '#FF9E2C'
        },
        moonlit_sakura: {
            bark: '#5B4442', barkDark: '#3E2D2C', soil: '#634D4A', turf: '#477D5B',
            leafMain: '#E38CAE', leafLight: '#F9C4D6', stone: '#727A8A', water: '#4F93C4',
            lily: '#3B785A', mushroom: '#E06B88', glow: '#FFE08A'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_jade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 2.15 * S,
        plinthH: 0.28 * S,
        turfH: 0.09 * S,
        trunkBaseY: 0.28 * S,
        trunkH: trunkHeight * S,
        rBase: 0.34 * S,
        spread: foliageSpread * S,
        rCrownMain: 1.38 * foliageSpread * S,
        rPond: 0.72 * S,
        hasLanternAndStones: hasLanternAndStones ? 1 : 0,
        roughPrimary: roleProfile.roughnessLadder ? roleProfile.roughnessLadder.primary : 0.88
    });

    const matBark = makeMat('mat_willow_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.88, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
    });
    const matBarkDark = makeMat('mat_willow_bark_dark', 'wood_natural', {
        color: pal.barkDark, roughness: 0.90, metalness: 0.02, microKind: 'bark'
    });
    const matSoil = makeMat('mat_willow_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02
    });
    const matTurf = makeMat('mat_willow_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.84, metalness: 0.02
    });
    const matLeafMain = makeMat('mat_willow_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.72, metalness: 0.02, aoBottom: 0.62, aoTop: 1.04
    });
    const matLeafLight = makeMat('mat_willow_leaf_light', 'secondary_trim', {
        color: pal.leafLight, roughness: 0.66, metalness: 0.02, aoBottom: 0.68, aoTop: 1.06
    });
    const matStone = makeMat('mat_willow_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03
    });
    const matWater = makeMat('mat_willow_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.14
    });
    const matBrass = makeMat('mat_willow_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_willow_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
    });
    const matMushroomCap = makeMat('mat_willow_mushroom_cap', 'cloth_accent', {
        color: pal.mushroom, roughness: 0.44, metalness: 0.04
    });
    const matCream = makeMat('mat_willow_cream', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.58, metalness: 0.02
    });
    const matGlow = makeMat('mat_willow_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassAlphaTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: seed + 17, baseColor: '#3E7E36', tipColor: pal.leafLight
    });
    const matGrassTuft = makeMat('mat_willow_grass_tuft', 'primary_surface', {
        color: '#FFFFFF', map: grassAlphaTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.78, metalness: 0.02, aoBottom: 0.48, aoTop: 1.02
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_jade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_willow_bark) matByName.mat_willow_bark.color.set(p.bark);
        if (matByName.mat_willow_bark_dark) matByName.mat_willow_bark_dark.color.set(p.barkDark);
        if (matByName.mat_willow_soil) matByName.mat_willow_soil.color.set(p.soil);
        if (matByName.mat_willow_turf) matByName.mat_willow_turf.color.set(p.turf);
        if (matByName.mat_willow_leaf_main) matByName.mat_willow_leaf_main.color.set(p.leafMain);
        if (matByName.mat_willow_leaf_light) matByName.mat_willow_leaf_light.color.set(p.leafLight);
        if (matByName.mat_willow_water) matByName.mat_willow_water.color.set(p.water);
        if (matByName.mat_willow_mushroom_cap) matByName.mat_willow_mushroom_cap.color.set(p.mushroom);
        if (matByName.mat_willow_glow) {
            matByName.mat_willow_glow.color.set(g);
            setDayEmissive(matByName.mat_willow_glow, g, 0.24);
            setNightEmissive(matByName.mat_willow_glow, g, 1.55);
        }
    });

    // 1. Rounded Miniature Diorama Earth Plinth & Mossy Turf Cap
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.35],
        [L.rPlinth * 0.98, L.plinthH * 0.82],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('willow_earth_plinth', makeLatheProfile(plinthProfile, 24), matSoil));
    animGroup.add(plinthMesh);

    const turfProfile = [
        [0, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.92, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.96, L.plinthH + L.turfH * 0.45],
        [L.rPlinth * 0.88, L.plinthH + L.turfH],
        [L.rPlinth * 0.45, L.plinthH + L.turfH * 1.45],
        [0, L.plinthH + L.turfH * 1.65]
    ];
    const turfMesh = markNamedPart(makeMesh('willow_moss_mound', makeLatheProfile(turfProfile, 24), matTurf));
    animGroup.add(turfMesh);

    // Asymmetric Lakeside Pond Puddle (+X, +Z bank)
    const pondGroup = makeGroup('willow_pond_group');
    const pondX = L.rPlinth * 0.36;
    const pondZ = L.rPlinth * 0.36;
    const pondRimGeo = makeSmoothBlob(L.rPond * 1.06, { wSeg: 14, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.14, scaleZ: 0.92, seed: seed + 3 });
    const pondRim = makeMesh('willow_pond_bank', pondRimGeo, matStone);
    pondRim.position.set(pondX, L.plinthH + L.turfH * 0.55, pondZ);
    const pondWaterGeo = makeLatheProfile([
        [0, 0], [L.rPond * 0.94, 0], [L.rPond * 0.96, 0.035 * S], [L.rPond * 0.90, 0.05 * S], [0, 0.05 * S]
    ], 18, [1.12, 1.0, 0.90]);
    const pondWater = markNamedPart(makeMesh('willow_pond_water', pondWaterGeo, matWater, false));
    pondWater.position.set(pondX, L.plinthH + L.turfH * 0.62, pondZ);
    pondGroup.add(pondRim, pondWater);

    const lilyGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.17 * S, 0.018 * S], [0.14 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    for (const [li, lx, lz, lScale] of [
        [1, pondX - 0.18 * S, pondZ + 0.14 * S, 1.0],
        [2, pondX + 0.24 * S, pondZ - 0.08 * S, 0.82],
        [3, pondX + 0.06 * S, pondZ + 0.26 * S, 0.68]
    ]) {
        const lily = makeMesh(`willow_lily_pad_${li}`, lilyGeo, matLeafMain);
        lily.position.set(lx, L.plinthH + L.turfH * 0.62 + 0.042 * S, lz);
        lily.scale.set(lScale, 1, lScale);
        pondGroup.add(lily);
    }
    lilyGeo.dispose();
    animGroup.add(pondGroup);

    // 2. Branching Bark Trunk with 1.68x Flared Roots & Surface Buttresses
    const tree = makeBranchingTree('willow_trunk', matBark, {
        trunkHeight: L.trunkH,
        baseRadius: L.rBase,
        rootFlare: 1.68,
        branchCount: 6,
        subBranches: 2,
        lean: 0.14,
        seed: seed + 11
    });
    tree.group.position.set(-0.16 * S, L.trunkBaseY, -0.10 * S);
    markNamedPart(tree.trunkMesh);
    animGroup.add(tree.group);

    const trunkOriginX = -0.16 * S;
    const trunkOriginZ = -0.10 * S;
    const rootAngles = [0.4, 1.85, 3.3, 4.9];
    for (let ri = 0; ri < rootAngles.length; ri++) {
        const ang = rootAngles[ri];
        const rLen = (0.95 + (ri % 2) * 0.22) * S;
        const pts = [
            [trunkOriginX + Math.cos(ang) * L.rBase * 0.55, L.trunkBaseY + 0.44 * S, trunkOriginZ + Math.sin(ang) * L.rBase * 0.55],
            [trunkOriginX + Math.cos(ang) * (L.rBase + rLen * 0.42), L.trunkBaseY + 0.22 * S, trunkOriginZ + Math.sin(ang) * (L.rBase + rLen * 0.42)],
            [trunkOriginX + Math.cos(ang) * (L.rBase + rLen * 0.82), L.trunkBaseY + 0.06 * S, trunkOriginZ + Math.sin(ang) * (L.rBase + rLen * 0.82)],
            [trunkOriginX + Math.cos(ang) * (L.rBase + rLen), L.plinthH - 0.04 * S, trunkOriginZ + Math.sin(ang) * (L.rBase + rLen)]
        ];
        const rootGeo = makeTaperedTube(pts, [0.16 * S, 0.13 * S, 0.09 * S, 0.05 * S], 8, 6);
        animGroup.add(makeMesh(`willow_root_buttress_${ri + 1}`, rootGeo, matBark));
    }

    // Charming Tree Hollow on Front-Left Trunk
    const hollowY = L.trunkBaseY + L.trunkH * 0.36;
    const hollowRimGeo = makeLatheProfile([
        [0, 0], [0.19 * S, 0], [0.21 * S, 0.06 * S], [0.17 * S, 0.11 * S], [0, 0.11 * S]
    ], 14, [0.85, 1.0, 1.12]);
    const hollowRim = makeMesh('willow_hollow_rim', hollowRimGeo, matBark);
    hollowRim.position.set(trunkOriginX - 0.10 * S, hollowY, trunkOriginZ + L.rBase * 0.78);
    hollowRim.rotation.set(Math.PI * 0.5, 0, 0.22);
    const hollowInnerGeo = makeLatheProfile([
        [0, 0], [0.12 * S, 0], [0.12 * S, 0.06 * S], [0, 0.06 * S]
    ], 12, [0.82, 1.0, 1.08]);
    const hollowInner = makeMesh('willow_hollow_cavity', hollowInnerGeo, matBarkDark, false);
    hollowInner.position.set(trunkOriginX - 0.11 * S, hollowY, trunkOriginZ + L.rBase * 0.88);
    hollowInner.rotation.set(Math.PI * 0.5, 0, 0.22);
    animGroup.add(hollowRim, hollowInner);

    // 3. Layered Vinyl Cloud-Puff Canopy Domes & Cascading Weeping Willow Curtains
    const canopyGroup = makeGroup('willow_canopy_group');
    const cCenterX = trunkOriginX + tree.canopyCenter[0];
    const cCenterY = L.trunkBaseY + tree.canopyCenter[1];
    const cCenterZ = trunkOriginZ + tree.canopyCenter[2];

    const puffSpecs = [
        { name: 'willow_canopy_crown', pos: [cCenterX, cCenterY + 0.34 * S, cCenterZ], r: L.rCrownMain * 0.96, sx: 1.24, sy: 0.66, sz: 1.18, mat: matLeafMain },
        { name: 'willow_canopy_puff_l', pos: [cCenterX + 0.82 * L.spread, cCenterY + 0.08 * S, cCenterZ + 0.36 * L.spread], r: L.rCrownMain * 0.74, sx: 1.16, sy: 0.68, sz: 1.10, mat: matLeafLight },
        { name: 'willow_canopy_puff_r', pos: [cCenterX - 0.86 * L.spread, cCenterY + 0.06 * S, cCenterZ + 0.24 * L.spread], r: L.rCrownMain * 0.76, sx: 1.18, sy: 0.68, sz: 1.08, mat: matLeafMain },
        { name: 'willow_canopy_puff_back', pos: [cCenterX - 0.14 * L.spread, cCenterY + 0.12 * S, cCenterZ - 0.84 * L.spread], r: L.rCrownMain * 0.78, sx: 1.22, sy: 0.70, sz: 1.12, mat: matLeafMain },
        { name: 'willow_canopy_puff_front', pos: [cCenterX + 0.18 * L.spread, cCenterY + 0.18 * S, cCenterZ + 0.76 * L.spread], r: L.rCrownMain * 0.66, sx: 1.14, sy: 0.64, sz: 1.04, mat: matLeafLight }
    ];

    for (let pi = 0; pi < puffSpecs.length; pi++) {
        const pf = puffSpecs[pi];
        const geo = makeSmoothBlob(pf.r, {
            wSeg: 14, hSeg: 10, amp: 0.10, freq: 2.3,
            scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: seed + 31 + pi * 7
        });
        const m = markNamedPart(makeMesh(pf.name, geo, pf.mat));
        m.position.set(pf.pos[0], pf.pos[1], pf.pos[2]);
        m.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        canopyGroup.add(m);
    }

    // 18 Sculpted Cascading Willow Vine Ribbons (360° drape with front-center storytelling window)
    const vineCount = 18;
    const vineAnchors = [];
    for (let vi = 0; vi < vineCount; vi++) {
        const frac = vi / vineCount;
        const az = frac * Math.PI * 2 + (rand() - 0.5) * 0.12;
        const isFrontGap = Math.abs(Math.atan2(Math.sin(az - 0.25), Math.cos(az - 0.25))) < 0.42;
        const ringR = (isFrontGap ? 1.16 : 1.32 + (vi % 3) * 0.14) * L.spread;
        const startX = cCenterX + Math.sin(az) * ringR;
        const startZ = cCenterZ + Math.cos(az) * ringR;
        const startY = cCenterY + (isFrontGap ? 0.16 : 0.08 - (vi % 2) * 0.12) * S;
        const dropLen = (isFrontGap ? 1.05 : 1.75 + (vi % 3) * 0.34) * (L.trunkH / (2.8 * S)) * S;
        const endY = Math.max(L.plinthH + 0.34 * S, startY - dropLen);
        const swayOut = (0.14 + (vi % 2) * 0.08) * S;
        const swayTan = ((vi % 2 === 0 ? 1 : -1) * 0.10) * S;

        const pts = [
            [startX - Math.sin(az) * 0.18 * S, startY + 0.18 * S, startZ - Math.cos(az) * 0.18 * S],
            [startX + Math.sin(az) * swayOut * 0.55, startY - dropLen * 0.28, startZ + Math.cos(az) * swayOut * 0.55],
            [startX + Math.sin(az) * swayOut + Math.cos(az) * swayTan, startY - dropLen * 0.65, startZ + Math.cos(az) * swayOut - Math.sin(az) * swayTan],
            [startX + Math.sin(az) * (swayOut * 0.75) + Math.cos(az) * swayTan * 1.3, endY, startZ + Math.cos(az) * (swayOut * 0.75) - Math.sin(az) * swayTan * 1.3]
        ];
        const vineMat = vi % 3 === 0 ? matLeafLight : matLeafMain;
        const vineGeo = makeTaperedTube(pts, [0.13 * S, 0.15 * S, 0.10 * S, 0.032 * S], 8, 5, {
            profile: 'ribbon', aspect: 2.1, normalHint: [Math.sin(az), 0, Math.cos(az)]
        });
        canopyGroup.add(makeMesh(`willow_vine_drape_${vi + 1}`, vineGeo, vineMat));
        vineAnchors.push({ x: startX, y: endY + 0.35 * S, z: startZ });
    }
    animGroup.add(canopyGroup);

    // 4. Grounded Understory: Fern/Grass Clumps & Vinyl Toadstool Cluster
    const tuftSpots = [
        [-1.08 * S, 0.72 * S, 1.0],
        [-1.24 * S, -0.56 * S, 0.92],
        [1.12 * S, -0.78 * S, 1.08],
        [0.14 * S, -1.26 * S, 0.88]
    ];
    for (let ti = 0; ti < tuftSpots.length; ti++) {
        const [tx, tz, tScale] = tuftSpots[ti];
        const tuft = makeGroundFoliageClump(`willow_grass_clump_${ti + 1}`, matGrassTuft, {
            blades: 5, width: 0.34 * tScale * S, height: 0.36 * tScale * S, tiltDeg: 24, shadow: false
        });
        tuft.position.set(tx, L.plinthH + L.turfH * 0.72, tz);
        tuft.rotation.y = ti * 1.4;
        animGroup.add(tuft);
    }

    const mushSpecs = [
        { x: -0.78 * S, z: 0.64 * S, h: 0.22 * S, rCap: 0.13 * S, tilt: 0.12 },
        { x: -0.96 * S, z: 0.54 * S, h: 0.16 * S, rCap: 0.095 * S, tilt: -0.16 },
        { x: -0.84 * S, z: 0.80 * S, h: 0.13 * S, rCap: 0.075 * S, tilt: 0.08 }
    ];
    for (let mi = 0; mi < mushSpecs.length; mi++) {
        const ms = mushSpecs[mi];
        const stemGeo = makeLatheProfile([
            [0, -0.02 * S], [ms.rCap * 0.36, -0.02 * S], [ms.rCap * 0.26, ms.h * 0.55], [ms.rCap * 0.30, ms.h], [0, ms.h]
        ], 10);
        const capGeo = makeLatheProfile([
            [0, ms.h * 0.82], [ms.rCap, ms.h * 0.82], [ms.rCap * 0.96, ms.h * 1.05], [ms.rCap * 0.52, ms.h * 1.38], [0, ms.h * 1.48]
        ], 12);
        const mGrp = makeGroup(`willow_mushroom_${mi + 1}`);
        mGrp.position.set(ms.x, L.plinthH + L.turfH * 0.78, ms.z);
        mGrp.rotation.set(ms.tilt * 0.5, mi * 1.2, ms.tilt);
        mGrp.add(makeMesh(`willow_mush_stem_${mi + 1}`, stemGeo, matCream));
        mGrp.add(makeMesh(`willow_mush_cap_${mi + 1}`, capGeo, matMushroomCap));
        animGroup.add(mGrp);
    }

    // 5. Optional Structure Knob: Garden Stone Lantern, Carved Rune Marker, Mossy Boulders & Hanging Branch Lantern
    if (hasLanternAndStones) {
        const lanternX = -1.16 * S;
        const lanternZ = 1.06 * S;
        const lanternBaseY = L.plinthH + L.turfH * 0.65;
        const stoneLanternGroup = makeGroup('willow_stone_lantern');
        stoneLanternGroup.position.set(lanternX, lanternBaseY, lanternZ);
        stoneLanternGroup.rotation.y = 0.42;

        const slFoot = makeMesh('stone_lantern_foot', makeRoundedBox(0.42 * S, 0.14 * S, 0.42 * S, 0.03 * S, 2, 2.4), matStone);
        slFoot.position.y = 0.05 * S;
        const slPost = makeMesh('stone_lantern_post', makeRoundedBox(0.20 * S, 0.44 * S, 0.20 * S, 0.03 * S, 2, 2.4, 0.90), matStone);
        slPost.position.y = 0.32 * S;
        const slPlatform = makeMesh('stone_lantern_platform', makeRoundedBox(0.38 * S, 0.10 * S, 0.38 * S, 0.025 * S, 2, 2.4), matStone);
        slPlatform.position.y = 0.56 * S;
        const slCore = makeMesh('stone_lantern_glow_core', makeRoundedBox(0.20 * S, 0.22 * S, 0.20 * S, 0.02 * S, 1, 2.5), matGlow, false);
        slCore.position.y = 0.71 * S;
        const slRoof = markNamedPart(makeMesh('stone_lantern_roof', makeLatheProfile([
            [0, 0.80 * S], [0.30 * S, 0.80 * S], [0.28 * S, 0.86 * S], [0.12 * S, 0.98 * S], [0.05 * S, 1.08 * S], [0, 1.12 * S]
        ], 6), matStone));
        stoneLanternGroup.add(slFoot, slPost, slPlatform, slCore, slRoof);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const strut = makeMesh(`stone_lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                    makeRoundedBox(0.045 * S, 0.24 * S, 0.045 * S, 0.01 * S, 1, 2.5), matStone);
                strut.position.set(sx * 0.12 * S, 0.71 * S, sz * 0.12 * S);
                stoneLanternGroup.add(strut);
            }
        }
        animGroup.add(stoneLanternGroup);

        // Carved Spirit Rune Stone Marker with 512px Civilization Motif Decal
        const marker = markNamedPart(makeMesh('willow_rune_marker', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.62 * S, 0.18 * S, 0.04 * S, 2, 2.45, 0.88)), matStone));
        marker.position.set(1.18 * S, lanternBaseY + 0.27 * S, -0.34 * S);
        marker.rotation.set(0.05, -0.52, -0.04);
        animGroup.add(marker);

        const motifMat = makeCanvasDecal('mat_willow_rune_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.stone, primaryColor: '#E8D28C', accentColor: pal.leafLight
            });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.12 });
        mountSurfaceDecal('willow_rune_decal', marker, motifMat, [0.34 * S, 0.42 * S], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });

        // Mossy River Boulders (faceted stylized stone)
        const boulder1Geo = makeFaceted(makeSmoothBlob(0.30 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: seed + 51 }));
        const boulder1 = makeMesh('willow_river_boulder_1', boulder1Geo, matStone);
        boulder1.position.set(0.92 * S, L.plinthH + L.turfH * 0.65 + 0.12 * S, 1.18 * S);
        const boulder2Geo = makeFaceted(makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.15, seed: seed + 59 }));
        const boulder2 = makeMesh('willow_river_boulder_2', boulder2Geo, matStone);
        boulder2.position.set(-0.62 * S, L.plinthH + L.turfH * 0.65 + 0.08 * S, -1.32 * S);
        animGroup.add(boulder1, boulder2);

        // Hanging Brass Willow Branch Lantern Suspended by Solid Iron Chain
        const hangX = cCenterX + 0.78 * L.spread;
        const hangZ = cCenterZ + 0.68 * L.spread;
        const hangTopY = cCenterY - 0.04 * S;
        const hangBotY = hangTopY - 0.68 * S;
        makeStrutBetween('willow_lantern_chain', [hangX, hangTopY + 0.14 * S, hangZ], [hangX, hangBotY + 0.18 * S, hangZ], 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const hangGroup = makeGroup('willow_hanging_lantern');
        hangGroup.position.set(hangX, hangBotY, hangZ);
        const hlCap = makeMesh('hanging_lantern_cap', makeLatheProfile([
            [0, 0.12 * S], [0.16 * S, 0.12 * S], [0.13 * S, 0.17 * S], [0.05 * S, 0.21 * S], [0, 0.22 * S]
        ], 12), matBrass);
        const hlBase = makeMesh('hanging_lantern_base', makeLatheProfile([
            [0, -0.14 * S], [0.05 * S, -0.14 * S], [0.13 * S, -0.09 * S], [0.12 * S, -0.05 * S], [0, -0.05 * S]
        ], 12), matBrass);
        const hlGlow = markNamedPart(makeMesh('hanging_lantern_core', makeLatheProfile([
            [0, -0.06 * S], [0.095 * S, -0.06 * S], [0.11 * S, 0.03 * S], [0.095 * S, 0.12 * S], [0, 0.12 * S]
        ], 12), matGlow, false));
        hangGroup.add(hlCap, hlBase, hlGlow);
        animGroup.add(hangGroup);
    }

    // 6. Localized Night Fireflies (levitating VFX orbs marked allowFloat)
    if (nightMode) {
        const fireflyGeo = makeSmoothBlob(0.038 * S, { wSeg: 6, hSeg: 5, amp: 0.05 });
        for (let fi = 0; fi < 6; fi++) {
            const anchor = vineAnchors[(fi * 3) % vineAnchors.length];
            const orb = makeMesh(`willow_firefly_${fi + 1}`, fireflyGeo, matGlow, false);
            orb.position.set(anchor.x + (rand() - 0.5) * 0.24 * S, anchor.y + (fi % 2) * 0.26 * S, anchor.z + (rand() - 0.5) * 0.24 * S);
            orb.userData.allowFloat = true;
            animGroup.add(orb);
        }
        fireflyGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.turfH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [cCenterX, cCenterY + 0.34 * S + L.rCrownMain * 0.64, cCenterZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('familiar_perch', animGroup, [cCenterX - 0.82 * L.spread, cCenterY + 0.36 * S, cCenterZ + 0.38 * L.spread], [0, 0.4, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthMesh, { name: 'col_willow_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(tree.trunkMesh, { name: 'col_willow_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(canopyGroup, { name: 'col_willow_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}