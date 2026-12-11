// Asset: isometric_rock_prop | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Isometric diorama mossy rock formation with chiseled implicit monolith, flanking boulders,
// optional bioluminescent crystal cluster + flora, and optional recessed ancient rune slab.

export const meta = {
    id: 'isometric_rock_prop',
    name: 'Isometric Mossy Rock Prop',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'cover_prop', 'night_glow_accents', 'equippable_sockets'],
    sceneTags: ['rock', 'boulder', 'isometric', 'scatter', 'nature', 'moss', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        biome: { type: 'select', group: 'style', default: 'mossy_granite', options: ['mossy_granite', 'sandstone_mesa', 'obsidian_basalt', 'alpine_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.45, step: 0.1 },
        hasCrystalsAndFlora: { type: 'boolean', group: 'structure', default: true },
        hasCarvedRuneSlab: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Mossy Granite Hero',
            values: { biome: 'mossy_granite', accentColor: '', rockHeight: 1.05, hasCrystalsAndFlora: true, hasCarvedRuneSlab: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Alpine Boulder',
            values: { biome: 'alpine_slate', accentColor: '', rockHeight: 0.75, hasCrystalsAndFlora: false, hasCarvedRuneSlab: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Mesa Monolith',
            values: { biome: 'sandstone_mesa', accentColor: '', rockHeight: 1.45, hasCrystalsAndFlora: true, hasCarvedRuneSlab: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Obsidian Night Crystals',
            values: { biome: 'obsidian_basalt', accentColor: '#00E5FF', rockHeight: 1.15, hasCrystalsAndFlora: true, hasCarvedRuneSlab: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wild Flora Outcrop',
            values: { biome: 'mossy_granite', accentColor: '#FF9E2C', rockHeight: 1.25, hasCrystalsAndFlora: true, hasCarvedRuneSlab: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: [
        'isometric_moss_log_prop',
        'isometric_crystal_cluster_prop',
        'isometric_mushroom_ring_prop',
        'isometric_stepping_stones_prop'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeImplicitBlob,
        inferWorldTerrainRoleProfile, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const biome = pick(options.biome, ['mossy_granite', 'sandstone_mesa', 'obsidian_basalt', 'alpine_slate'], 'mossy_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 0.75, 1.45, 1.05);
    const hasCrystalsAndFlora = options.hasCrystalsAndFlora !== undefined ? Boolean(options.hasCrystalsAndFlora) : true;
    const hasCarvedRuneSlab = options.hasCarvedRuneSlab !== undefined ? Boolean(options.hasCarvedRuneSlab) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({ biome, accentColor, rockHeight, hasCrystalsAndFlora, hasCarvedRuneSlab, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway: biome
    });

    const PALETTES = {
        mossy_granite: {
            stone: '#7A828E', strata: '#565E6A', soil: '#6B4D35', moss: '#56A846',
            mossTip: '#84C95A', shroom: '#D9534F', crystal: '#00E5FF', runeBg: '#4A525E', runeInk: '#66F0FF'
        },
        sandstone_mesa: {
            stone: '#C98A5B', strata: '#9C5E39', soil: '#8A5636', moss: '#9AA84E',
            mossTip: '#C6C86B', shroom: '#E6A145', crystal: '#FF9E2C', runeBg: '#7A4B2E', runeInk: '#FFC46B'
        },
        obsidian_basalt: {
            stone: '#424752', strata: '#2B2F38', soil: '#36333B', moss: '#3B8C5A',
            mossTip: '#54B882', shroom: '#B84CE0', crystal: '#00E5FF', runeBg: '#252932', runeInk: '#00E5FF'
        },
        alpine_slate: {
            stone: '#707B8C', strata: '#4E5868', soil: '#5E534A', moss: '#DDEAF5',
            mossTip: '#F2F8FD', shroom: '#4F9AD6', crystal: '#7CE8FF', runeBg: '#465060', runeInk: '#A8F0FF'
        }
    };
    const pal = PALETTES[biome] || PALETTES.mossy_granite;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        S,
        plinthW: 1.94 * S,
        plinthH: 0.16 * S,
        plinthD: 1.84 * S,
        turfH: 0.05 * S,
        heroH: rockHeight * S,
        heroX: -0.06 * S,
        heroZ: -0.08 * S,
        heroTopY: (0.16 + rockHeight) * S,
        hasCrystalsAndFlora,
        hasCarvedRuneSlab
    });

    const matStone = makeMat('mat_rock_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.56,
        aoTop: 1.0,
        weathering: roleProfile.weatheringPreset
    });
    const matStrata = makeMat('mat_rock_strata', 'stone_mineral', {
        color: pal.strata,
        roughness: 0.85,
        metalness: 0.04,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.52,
        aoTop: 1.0
    });
    const matSoil = makeMat('mat_rock_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.91,
        metalness: 0.01,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.50,
        aoTop: 1.0
    });
    const matMoss = makeMat('mat_rock_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.74,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.62,
        aoTop: 1.04
    });
    const matShroom = makeMat('mat_rock_shroom', 'secondary_trim', {
        color: pal.shroom,
        roughness: 0.42,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matStem = makeMat('mat_rock_stem', 'organic_skin', {
        color: '#F3E7D3',
        roughness: 0.64,
        metalness: 0.02
    });
    const matBronze = makeMat('mat_rock_bronze', 'metal_hardware', {
        color: '#C7984B',
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_rock_crystal', 'emissive_core', {
        color: crystalHex,
        roughness: 0.12,
        metalness: 0.18,
        emissive: crystalHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: crystalHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: crystalHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const foliageTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256,
        seed: 42,
        baseColor: pal.moss,
        tipColor: pal.mossTip
    });
    const matFoliage = makeMat('mat_rock_foliage', 'primary_surface', {
        color: '#FFFFFF',
        map: foliageTex,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.76,
        metalness: 0.0,
        aoBottom: 0.48,
        aoTop: 1.04
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.biome] || PALETTES.mossy_granite;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_rock_stone) matByName.mat_rock_stone.color.set(p.stone);
        if (matByName.mat_rock_strata) matByName.mat_rock_strata.color.set(p.strata);
        if (matByName.mat_rock_soil) matByName.mat_rock_soil.color.set(p.soil);
        if (matByName.mat_rock_moss) matByName.mat_rock_moss.color.set(p.moss);
        if (matByName.mat_rock_shroom) matByName.mat_rock_shroom.color.set(p.shroom);
        if (matByName.mat_rock_crystal) {
            matByName.mat_rock_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_rock_crystal, cHex, 0.28);
            setNightEmissive(matByName.mat_rock_crystal, cHex, 1.55);
        }
    });

    // 1. Stepped Isometric Diorama Plinth (zero coplanar Z-fighting via 14mm inset)
    const plinthBase = markNamedPart(makeMesh(
        'rock_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.07 * S, 2, 2.4, 0.92),
        matSoil
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const turfCap = markNamedPart(makeMesh(
        'rock_plinth_turf',
        makeRoundedBox(L.plinthW - 0.10 * S, L.turfH, L.plinthD - 0.10 * S, 0.025 * S, 2, 2.45, 0.96),
        matMoss
    ));
    turfCap.position.set(0, L.plinthH + L.turfH * 0.36, 0);
    animGroup.add(turfCap);

    // 2. Primary Hero Chiseled Monolith (Implicit SDF -> Faceted -> Convex Edge Highlight)
    const hBaseY = L.plinthH - 0.03 * S;
    const rawHeroGeo = makeImplicitBlob([
        { op: 'add', a: [-0.08 * S, 0.16 * S, -0.06 * S], b: [-0.14 * S, L.heroH * 0.82, -0.10 * S], r: [0.48 * S, 0.26 * S] },
        { op: 'add', a: [0.16 * S, 0.14 * S, 0.06 * S], b: [0.12 * S, L.heroH * 0.62, 0.02 * S], r: [0.36 * S, 0.22 * S] },
        { op: 'add', a: [-0.24 * S, 0.15 * S, 0.18 * S], b: [-0.18 * S, L.heroH * 0.48, 0.12 * S], r: [0.30 * S, 0.18 * S] },
        { op: 'add', a: [0.02 * S, 0.18 * S, -0.26 * S], b: [-0.04 * S, L.heroH * 0.70, -0.22 * S], r: [0.34 * S, 0.20 * S] },
        { op: 'sub', pos: [0.28 * S, L.heroH * 0.52, 0.24 * S], r: 0.24 * S }
    ], { resolution: 26, blend: 0.14 * S, noiseAmp: 0.032 * S, noiseFreq: 3.1, creaseAO: 0.34, seed: 17 });
    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(rawHeroGeo), 0.14, 0.26);
    const heroRock = markNamedPart(makeMesh('rock_hero_monolith', heroRockGeo, matStone));
    heroRock.position.set(L.heroX, hBaseY, L.heroZ);
    animGroup.add(heroRock);

    // 3. Secondary Asymmetric Flanking Boulders & Back-3/4 Terraced Ledge
    const boulderSpecs = [
        { name: 'rock_boulder_front_l', r: 0.31 * S, sx: 1.24, sy: 0.86, sz: 1.08, pos: [-0.46 * S, hBaseY + 0.18 * S, 0.36 * S], rot: [0.04, 0.42, -0.05], mat: matStrata, seed: 31 },
        { name: 'rock_boulder_rear_r', r: 0.35 * S, sx: 1.18, sy: 0.96, sz: 1.14, pos: [0.44 * S, hBaseY + 0.24 * S, -0.32 * S], rot: [-0.05, -0.58, 0.04], mat: matStone, seed: 47 },
        { name: 'rock_boulder_back_l', r: 0.28 * S, sx: 1.32, sy: 0.72, sz: 1.12, pos: [-0.44 * S, hBaseY + 0.15 * S, -0.40 * S], rot: [0.03, 0.85, -0.03], mat: matStrata, seed: 63 },
        { name: 'rock_boulder_front_r', r: 0.24 * S, sx: 1.20, sy: 0.68, sz: 1.15, pos: [0.46 * S, hBaseY + 0.12 * S, 0.34 * S], rot: [-0.04, -0.35, 0.05], mat: matStone, seed: 79 }
    ];
    for (const b of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
            wSeg: 8, hSeg: 6, amp: 0.13, freq: 2.4, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: b.seed
        })), 0.12, 0.28);
        const bm = markNamedPart(makeMesh(b.name, bGeo, b.mat));
        bm.position.set(b.pos[0], b.pos[1], b.pos[2]);
        bm.rotation.set(b.rot[0] + (rand() - 0.5) * 0.05, b.rot[1], b.rot[2] + (rand() - 0.5) * 0.05);
        animGroup.add(bm);
    }

    // 4. Sculpted Stone Strata Rib & Rear Terrace Shelf (Back-3/4 & Top-Down Polish)
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.12 * S, 0.34 * S, 0.035 * S, 2, 2.35, 0.90), 0.10, 0.30);
    const rearShelf = markNamedPart(makeMesh('rock_rear_strata_shelf', shelfGeo, matStrata));
    rearShelf.position.set(0.06 * S, hBaseY + L.heroH * 0.34, -0.44 * S);
    rearShelf.rotation.set(0.04, 0.18, -0.06);
    animGroup.add(rearShelf);

    const stepSlab = makeMesh('rock_front_step_slab', bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.09 * S, 0.28 * S, 0.03 * S, 2, 2.4), 0.10, 0.30), matStrata);
    stepSlab.position.set(0.02 * S, hBaseY + 0.06 * S, 0.54 * S);
    stepSlab.rotation.y = -0.14;
    animGroup.add(stepSlab);

    // 5. Layered Vinyl Moss / Snow Caps (Top-Down Readability)
    const mossCapSpecs = [
        { name: 'rock_moss_cap_crown', r: 0.26 * S, sx: 1.22, sy: 0.32, sz: 1.08, pos: [-0.16 * S, hBaseY + L.heroH * 0.84, -0.14 * S], rot: [0.06, 0.25, -0.08], seed: 11 },
        { name: 'rock_moss_cap_shoulder', r: 0.21 * S, sx: 1.18, sy: 0.30, sz: 1.10, pos: [0.10 * S, hBaseY + L.heroH * 0.62, -0.02 * S], rot: [0.05, -0.35, 0.10], seed: 23 },
        { name: 'rock_moss_cap_rear_r', r: 0.23 * S, sx: 1.24, sy: 0.28, sz: 1.06, pos: [0.43 * S, hBaseY + 0.44 * S, -0.31 * S], rot: [-0.04, 0.42, 0.06], seed: 37 },
        { name: 'rock_moss_cap_front_l', r: 0.19 * S, sx: 1.20, sy: 0.28, sz: 1.05, pos: [-0.45 * S, hBaseY + 0.36 * S, 0.35 * S], rot: [0.06, -0.20, -0.06], seed: 53 }
    ];
    for (const mc of mossCapSpecs) {
        const mcGeo = makeSmoothBlob(mc.r, {
            wSeg: 10, hSeg: 7, amp: 0.10, freq: 2.8, scaleX: mc.sx, scaleY: mc.sy, scaleZ: mc.sz, seed: mc.seed
        });
        const mcm = makeMesh(mc.name, mcGeo, matMoss);
        mcm.position.set(mc.pos[0], mc.pos[1], mc.pos[2]);
        mcm.rotation.set(mc.rot[0], mc.rot[1], mc.rot[2]);
        animGroup.add(mcm);
    }

    // 6. Tertiary Ground Scatter Pebbles (Clamped strictly inside plinth)
    const pebbleSpecs = [
        [1, -0.68 * S, 0.56 * S, 0.085 * S, 1.3, 0.65, 1.1, matStone],
        [2, -0.52 * S, 0.68 * S, 0.065 * S, 1.1, 0.62, 1.2, matStrata],
        [3, 0.30 * S, 0.66 * S, 0.078 * S, 1.25, 0.60, 1.05, matStone],
        [4, 0.68 * S, 0.46 * S, 0.072 * S, 1.15, 0.68, 1.1, matStrata],
        [5, 0.66 * S, -0.58 * S, 0.082 * S, 1.28, 0.64, 1.08, matStone],
        [6, -0.66 * S, -0.56 * S, 0.076 * S, 1.18, 0.66, 1.15, matStrata],
        [7, 0.14 * S, -0.68 * S, 0.068 * S, 1.22, 0.58, 1.12, matStone]
    ];
    for (const [idx, px, pz, rPebble, sx, sy, sz, pMat] of pebbleSpecs) {
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPebble, {
            wSeg: 6, hSeg: 5, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + idx * 13
        })), 0.10, 0.30);
        const pm = makeMesh(`rock_pebble_${idx}`, pGeo, pMat);
        pm.position.set(px, L.plinthH + rPebble * sy * 0.45, pz);
        pm.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(pm);
    }

    // 7. Structure Knob A: Bioluminescent Crystal Cluster + Vinyl Mushrooms + Grass Clumps
    if (hasCrystalsAndFlora) {
        const crystalSpecs = [
            { name: 'rock_crystal_main', rBase: 0.078 * S, h: 0.42 * S, pos: [0.34 * S, hBaseY + 0.22 * S, 0.22 * S], rot: [0.16, 0.35, -0.24] },
            { name: 'rock_crystal_sub_1', rBase: 0.056 * S, h: 0.30 * S, pos: [0.44 * S, hBaseY + 0.18 * S, 0.16 * S], rot: [0.08, 1.12, -0.44] },
            { name: 'rock_crystal_sub_2', rBase: 0.048 * S, h: 0.25 * S, pos: [0.28 * S, hBaseY + 0.20 * S, 0.34 * S], rot: [0.38, -0.42, -0.14] },
            { name: 'rock_crystal_sub_3', rBase: 0.042 * S, h: 0.20 * S, pos: [0.46 * S, hBaseY + 0.16 * S, 0.28 * S], rot: [0.28, 0.78, -0.52] },
            { name: 'rock_crystal_rear', rBase: 0.052 * S, h: 0.26 * S, pos: [0.28 * S, hBaseY + 0.38 * S, -0.26 * S], rot: [-0.28, 0.60, -0.22] }
        ];
        for (const cr of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [cr.rBase * 0.85, 0],
                [cr.rBase, cr.h * 0.18],
                [cr.rBase * 0.86, cr.h * 0.76],
                [0, cr.h]
            ], 6, null, 18)), 0.16, 0.24);
            const cm = markNamedPart(makeMesh(cr.name, cGeo, matCrystal));
            cm.position.set(cr.pos[0], cr.pos[1], cr.pos[2]);
            cm.rotation.set(cr.rot[0], cr.rot[1], cr.rot[2]);
            animGroup.add(cm);
        }

        const shroomSpecs = [
            { idx: 1, pos: [-0.24 * S, L.plinthH + 0.01 * S, 0.58 * S], h: 0.16 * S, rCap: 0.082 * S, leanZ: 0.12, leanX: 0.08 },
            { idx: 2, pos: [-0.34 * S, L.plinthH + 0.01 * S, 0.64 * S], h: 0.11 * S, rCap: 0.058 * S, leanZ: 0.18, leanX: -0.10 },
            { idx: 3, pos: [-0.16 * S, L.plinthH + 0.01 * S, 0.65 * S], h: 0.09 * S, rCap: 0.046 * S, leanZ: -0.10, leanX: 0.14 }
        ];
        for (const sh of shroomSpecs) {
            const stemGeo = makeLatheProfile([
                [0, -0.02 * S],
                [sh.rCap * 0.34, -0.02 * S],
                [sh.rCap * 0.28, sh.h * 0.45],
                [sh.rCap * 0.22, sh.h * 0.96],
                [0, sh.h]
            ], 8);
            const stem = makeMesh(`rock_shroom_stem_${sh.idx}`, stemGeo, matStem);
            stem.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
            stem.rotation.set(sh.leanX, 0, sh.leanZ);
            animGroup.add(stem);

            const capGeo = makeSmoothBlob(sh.rCap, { wSeg: 10, hSeg: 7, amp: 0.06, scaleX: 1.06, scaleY: 0.62, scaleZ: 1.06, seed: 200 + sh.idx });
            const cap = makeMesh(`rock_shroom_cap_${sh.idx}`, capGeo, matShroom);
            cap.position.set(
                sh.pos[0] - Math.sin(sh.leanZ) * sh.h * 0.92,
                sh.pos[1] + Math.cos(sh.leanZ) * sh.h * 0.92,
                sh.pos[2] + Math.sin(sh.leanX) * sh.h * 0.92
            );
            cap.rotation.set(sh.leanX, 0, sh.leanZ);
            animGroup.add(cap);
        }

        const tuftPositions = [
            [1, -0.62 * S, 0.24 * S, 0.18 * S, 0.22 * S],
            [2, 0.60 * S, 0.06 * S, 0.16 * S, 0.20 * S],
            [3, 0.26 * S, -0.62 * S, 0.19 * S, 0.22 * S],
            [4, -0.34 * S, -0.62 * S, 0.16 * S, 0.18 * S]
        ];
        for (const [ti, gx, gz, gw, gh] of tuftPositions) {
            const clump = makeGroundFoliageClump(`rock_grass_clump_${ti}`, matFoliage, {
                blades: 5,
                width: gw,
                height: gh,
                tiltDeg: 24,
                shadow: true
            });
            clump.position.set(gx, L.plinthH + 0.01 * S, gz);
            clump.rotation.y = ti * 1.15;
            animGroup.add(clump);
        }
    }

    // 8. Structure Knob B: Recessed Ancient Rune Slab + Rear Balanced Stone Cairn
    if (hasCarvedRuneSlab) {
        const runeSlab = markNamedPart(makeMesh(
            'rock_rune_tablet',
            makeRecessedPanel(0.34 * S, 0.44 * S, 0.12 * S, 0.042 * S, 0.032 * S, 0.014 * S),
            matStrata
        ));
        runeSlab.position.set(-0.24 * S, hBaseY + 0.34 * S, 0.44 * S);
        animGroup.add(runeSlab);

        const runePinGeo = makeRoundedBox(0.055 * S, 0.055 * S, 0.04 * S, 0.012 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const pin = makeMesh(`rock_rune_pin_${sx > 0 ? 'l' : 'r'}`, runePinGeo, matBronze);
            pin.position.set(-0.24 * S + sx * 0.125 * S, hBaseY + 0.51 * S, 0.49 * S);
            animGroup.add(pin);
        }
        runePinGeo.dispose();

        const runeDecalMat = makeCanvasDecal('mat_rock_rune_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.runeBg,
                primaryColor: pal.runeInk,
                accentColor: crystalHex
            });
        }, {
            width: 512,
            height: 512,
            roughness: 0.42,
            metalness: 0.14,
            dayEmissive: crystalHex,
            dayEmissiveIntensity: 0.16,
            nightEmissive: crystalHex,
            nightEmissiveIntensity: 1.15,
            nightUseAccent: true
        });
        mountSurfaceDecal('rock_rune_glyph', runeSlab, runeDecalMat, [0.22 * S, 0.30 * S], {
            face: '+z',
            insideRecess: true,
            surfaceOffset: 0.0045 * S,
            parent: animGroup
        });

        // Balanced miniature stone cairn on the rear-left boulder (back-3/4 focal accent)
        const cairnBaseY = hBaseY + 0.34 * S;
        const cairnTiers = [
            { idx: 1, w: 0.22 * S, h: 0.075 * S, d: 0.18 * S, dy: 0.03 * S, ry: 0.22, mat: matStone },
            { idx: 2, w: 0.16 * S, h: 0.065 * S, d: 0.14 * S, dy: 0.095 * S, ry: -0.35, mat: matStrata },
            { idx: 3, w: 0.105 * S, h: 0.055 * S, d: 0.095 * S, dy: 0.150 * S, ry: 0.48, mat: matStone }
        ];
        for (const ct of cairnTiers) {
            const ctGeo = bakeConvexEdgeHighlight(makeRoundedBox(ct.w, ct.h, ct.d, 0.022 * S, 2, 2.35), 0.10, 0.28);
            const ctm = makeMesh(`rock_cairn_stone_${ct.idx}`, ctGeo, ct.mat);
            ctm.position.set(-0.46 * S, cairnBaseY + ct.dy, -0.40 * S);
            ctm.rotation.y = ct.ry;
            animGroup.add(ctm);
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.plinthH + L.turfH * 0.7, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('top_stack', animGroup, [L.heroX - 0.10 * S, hBaseY + L.heroH * 0.90, L.heroZ - 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });

    addAutoCollider([plinthBase, turfCap], { name: 'col_rock_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([heroRock], { name: 'col_rock_monolith', type: 'box', parentNode: animGroup, layer: 'terrain' });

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