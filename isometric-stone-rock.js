// Asset: isometric_stone_rock | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure (biome_rock_scatter) | Rig: static_diorama
// Sculpted chiseled isometric stone boulder cluster with moss cushions, grass tufts, rune plaque, and glowing mineral crystals.

export const meta = {
    id: 'isometric_stone_rock',
    name: 'Isometric Stone Rock',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'cover_prop', 'night_crystals'],
    sceneTags: ['rock', 'stone', 'boulder', 'isometric', 'diorama', 'nature', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_moss', options: ['granite_moss', 'sandstone_arid', 'obsidian_rune', 'glacial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        hasCrystals: { type: 'boolean', group: 'structure', default: true },
        hasMossAndFoliage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 }
    },
    presets: {
        default_hero: {
            label: 'Granite Moss Boulder',
            values: { colorway: 'granite_moss', accentColor: '', rockHeight: 1.15, hasCrystals: true, hasMossAndFoliage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Arid Sandstone Outcrop',
            values: { colorway: 'sandstone_arid', accentColor: '', rockHeight: 0.85, hasCrystals: false, hasMossAndFoliage: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Glacial Crystal Monolith',
            values: { colorway: 'glacial_slate', accentColor: '', rockHeight: 1.45, hasCrystals: true, hasMossAndFoliage: true, nightMode: false, scale: 1.3 }
        },
        night_or_state: {
            label: 'Glowing Obsidian Spire',
            values: { colorway: 'obsidian_rune', accentColor: '#00E5FF', rockHeight: 1.15, hasCrystals: true, hasMossAndFoliage: true, nightMode: true, scale: 1.1 }
        },
        alt_silhouette: {
            label: 'Tall Mossy Crag',
            values: { colorway: 'granite_moss', accentColor: '#FF9E2C', rockHeight: 1.30, hasCrystals: false, hasMossAndFoliage: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['stylized_pine_cluster', 'mossy_stone_arch', 'wooden_trail_signpost', 'crystal_ore_vein'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeBeveledExtrude, makeSmoothBlob, makeImplicitBlob,
        makeLatheProfile, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_moss', 'sandstone_arid', 'obsidian_rune', 'glacial_slate'], 'granite_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 0.85, 1.45, 1.15);
    const hasCrystals = options.hasCrystals !== undefined ? Boolean(options.hasCrystals) : true;
    const hasMossAndFoliage = options.hasMossAndFoliage !== undefined ? Boolean(options.hasMossAndFoliage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, rockHeight, hasCrystals, hasMossAndFoliage, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_moss: {
            stone: '#7C8590', stoneDark: '#59616B', earth: '#6D5B49',
            moss: '#58A646', mossDark: '#366E30', cap: '#D9534F', stem: '#F3E8D2', crystal: '#00E5FF'
        },
        sandstone_arid: {
            stone: '#C6996B', stoneDark: '#9A6F48', earth: '#A88259',
            moss: '#8FA04B', mossDark: '#637133', cap: '#E07A3D', stem: '#F5E6CC', crystal: '#FF9E2C'
        },
        obsidian_rune: {
            stone: '#464C59', stoneDark: '#2E333D', earth: '#3A3E47',
            moss: '#3D7D6E', mossDark: '#265349', cap: '#8B5CF6', stem: '#D8D4E8', crystal: '#FF3B6B'
        },
        glacial_slate: {
            stone: '#8EA2B4', stoneDark: '#627689', earth: '#778A99',
            moss: '#70B59D', mossDark: '#47806D', cap: '#3B82F6', stem: '#EEF5FB', crystal: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_moss;
    const glowHex = resolveHex(accentColor, pal.crystal);

    const hScale = rockHeight / 1.15;
    const L = strictLayout({
        S,
        hScale,
        plinthR: 0.88 * S,
        plinthH: 0.14 * S,
        plinthD: 1.66 * S,
        heroH: rockHeight * S,
        heroTopY: (0.12 + rockHeight * 0.92) * S,
        shoulderH: 0.62 * hScale * S,
        rearH: 0.78 * hScale * S,
        hasCrystals,
        hasMossAndFoliage
    });

    const stoneRough = roleProfile && roleProfile.roughnessLadder ? clamp(roleProfile.roughnessLadder.primary, 0.84, 0.92, 0.88) : 0.88;

    const matStone = makeMat('mat_rock_stone_main', 'stone_mineral', {
        color: pal.stone, roughness: stoneRough, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle', aoMode: 'warm', aoBottom: 0.64
    });
    const matStoneDark = makeMat('mat_rock_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.90, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoMode: 'cool', aoBottom: 0.58
    });
    const matEarth = makeMat('mat_rock_earth_plinth', 'primary_surface', {
        color: pal.earth, roughness: 0.92, metalness: 0.01,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.55
    });
    const matMoss = makeMat('mat_rock_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.62
    });
    const matMushroomCap = makeMat('mat_rock_mushroom_cap', 'organic_skin', {
        color: pal.cap, roughness: 0.44, metalness: 0.04,
        aoMode: 'warm', aoBottom: 0.72
    });
    const matMushroomStem = makeMat('mat_rock_mushroom_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.68, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.66
    });
    const matCrystal = makeMat('mat_rock_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.22, hdrMetalness: 0.42,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_moss;
        const g = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_rock_stone_main) matByName.mat_rock_stone_main.color.set(p.stone);
        if (matByName.mat_rock_stone_dark) matByName.mat_rock_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_rock_earth_plinth) matByName.mat_rock_earth_plinth.color.set(p.earth);
        if (matByName.mat_rock_moss) matByName.mat_rock_moss.color.set(p.moss);
        if (matByName.mat_rock_mushroom_cap) matByName.mat_rock_mushroom_cap.color.set(p.cap);
        if (matByName.mat_rock_mushroom_stem) matByName.mat_rock_mushroom_stem.color.set(p.stem);
        if (matByName.mat_rock_crystal) {
            matByName.mat_rock_crystal.color.set(g);
            setDayEmissive(matByName.mat_rock_crystal, g, 0.18);
            setNightEmissive(matByName.mat_rock_crystal, g, 1.35);
        }
    });

    const plinthPts = [];
    const plinthSides = 8;
    for (let i = 0; i < plinthSides; i++) {
        const ang = (i / plinthSides) * Math.PI * 2 + Math.PI / 8;
        const rJitter = L.plinthR * (0.90 + 0.14 * Math.sin(i * 2.1 + 0.6));
        plinthPts.push([Math.cos(ang) * rJitter, Math.sin(ang) * rJitter * 0.92]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(plinthPts, L.plinthH, 0.032 * S, { axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2 }),
        0.10, 0.25
    );
    const earthPlinth = markNamedPart(makeMesh('rock_earth_plinth', plinthGeo, matEarth));
    earthPlinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(earthPlinth);

    const heroBlobRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.34 * L.hScale * S, 0], rx: 0.48 * S, ry: 0.42 * L.hScale * S, rz: 0.44 * S },
        { op: 'add', pos: [-0.14 * S, 0.62 * L.hScale * S, -0.05 * S], rx: 0.36 * S, ry: 0.38 * L.hScale * S, rz: 0.33 * S },
        { op: 'add', pos: [0.18 * S, 0.46 * L.hScale * S, 0.12 * S], rx: 0.30 * S, ry: 0.28 * L.hScale * S, rz: 0.28 * S },
        { op: 'add', pos: [0.02 * S, 0.84 * L.hScale * S, -0.06 * S], rx: 0.24 * S, ry: 0.22 * L.hScale * S, rz: 0.22 * S },
        { op: 'sub', pos: [0.34 * S, 0.72 * L.hScale * S, 0.24 * S], r: 0.20 * S },
        { op: 'sub', pos: [-0.36 * S, 0.24 * L.hScale * S, 0.30 * S], r: 0.16 * S }
    ], { resolution: 22, blend: 0.14 * S, noiseAmp: 0.028 * S, noiseFreq: 3.1, creaseAO: 0.24, seed: 17 });
    const heroGeo = bakeConvexEdgeHighlight(makeFaceted(heroBlobRaw, true), 0.15, 0.26);
    const heroBoulder = markNamedPart(makeMesh('hero_boulder_main', heroGeo, matStone));
    heroBoulder.position.set(-0.04 * S, L.plinthH - 0.03 * S, -0.02 * S);
    animGroup.add(heroBoulder);

    const shoulderRaw = makeSmoothBlob(0.36 * S, {
        wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.3,
        scaleX: 1.15, scaleY: 0.92 * L.hScale, scaleZ: 1.02, seed: 31
    });
    const shoulderGeo = bakeConvexEdgeHighlight(makeFaceted(shoulderRaw, true), 0.14, 0.28);
    const shoulderBoulder = markNamedPart(makeMesh('hero_boulder_shoulder', shoulderGeo, matStoneDark));
    shoulderBoulder.position.set(-0.42 * S, L.plinthH + 0.22 * L.hScale * S, 0.24 * S);
    shoulderBoulder.rotation.set(0.08, 0.42, 0.14);
    animGroup.add(shoulderBoulder);

    const rearRaw = makeSmoothBlob(0.38 * S, {
        wSeg: 8, hSeg: 6, amp: 0.15, freq: 2.5,
        scaleX: 1.08, scaleY: 1.12 * L.hScale, scaleZ: 0.96, seed: 53
    });
    const rearGeo = bakeConvexEdgeHighlight(makeFaceted(rearRaw, true), 0.14, 0.28);
    const rearBoulder = markNamedPart(makeMesh('hero_boulder_rear', rearGeo, matStoneDark));
    rearBoulder.position.set(0.36 * S, L.plinthH + 0.30 * L.hScale * S, -0.26 * S);
    rearBoulder.rotation.set(-0.10, -0.55, -0.12);
    animGroup.add(rearBoulder);

    const ledgeConfigs = [
        { name: 'rock_ledge_front', pos: [0.06 * S, L.plinthH + 0.22 * L.hScale * S, 0.34 * S], w: 0.46 * S, d: 0.30 * S, h: 0.14 * S, ry: 0.18, rx: 0.04, mat: matStoneDark },
        { name: 'rock_ledge_side', pos: [0.34 * S, L.plinthH + 0.46 * L.hScale * S, 0.08 * S], w: 0.38 * S, d: 0.34 * S, h: 0.12 * S, ry: -0.45, rx: -0.05, mat: matStone },
        { name: 'rock_ledge_back', pos: [-0.26 * S, L.plinthH + 0.36 * L.hScale * S, -0.34 * S], w: 0.42 * S, d: 0.28 * S, h: 0.13 * S, ry: 2.75, rx: 0.06, mat: matStone }
    ];
    for (const lc of ledgeConfigs) {
        const hw = lc.w * 0.5, hd = lc.d * 0.5;
        const lPts = [[-hw, -hd * 0.82], [hw * 0.78, -hd], [hw, hd * 0.35], [hw * 0.55, hd], [-hw * 0.72, hd * 0.92], [-hw * 0.96, 0]];
        const lGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(lPts, lc.h, 0.022 * S, { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 1 }),
            0.13, 0.26
        );
        const lMesh = makeMesh(lc.name, lGeo, lc.mat);
        lMesh.position.set(lc.pos[0], lc.pos[1], lc.pos[2]);
        lMesh.rotation.set(lc.rx, lc.ry, (rand() - 0.5) * 0.06);
        animGroup.add(lMesh);
    }

    const screeSpecs = [
        [1, 0.54 * S, 0.36 * S, 0.16 * S, 1.2, 0.72, 1.0, 101, matStone],
        [2, -0.58 * S, -0.18 * S, 0.15 * S, 1.1, 0.80, 1.15, 107, matStoneDark],
        [3, -0.16 * S, 0.58 * S, 0.13 * S, 1.25, 0.68, 0.95, 113, matStone],
        [4, 0.14 * S, -0.58 * S, 0.14 * S, 1.15, 0.76, 1.05, 127, matStoneDark],
        [5, 0.62 * S, -0.06 * S, 0.12 * S, 1.05, 0.70, 1.20, 131, matStone]
    ];
    for (const [idx, sx, sz, rScree, scX, scY, scZ, sSeed, matRef] of screeSpecs) {
        const sRaw = makeSmoothBlob(rScree, { wSeg: 6, hSeg: 5, amp: 0.18, freq: 2.6, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: sSeed });
        const sGeo = bakeConvexEdgeHighlight(makeFaceted(sRaw, true), 0.12, 0.28);
        const sMesh = makeMesh(`scree_rock_${idx}`, sGeo, matRef);
        sMesh.position.set(sx, L.plinthH + rScree * scY * 0.58, sz);
        sMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(sMesh);
    }

    const pebbleSpecs = [
        [1, -0.34 * S, 0.56 * S, 0.068 * S, 211],
        [2, 0.38 * S, 0.54 * S, 0.058 * S, 223],
        [3, -0.52 * S, -0.44 * S, 0.064 * S, 227],
        [4, 0.48 * S, -0.46 * S, 0.060 * S, 229]
    ];
    for (const [idx, px, pz, rPeb, pSeed] of pebbleSpecs) {
        const pGeo = makeFaceted(makeSmoothBlob(rPeb, { wSeg: 5, hSeg: 4, amp: 0.14, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: pSeed }), true);
        const pMesh = makeMesh(`pebble_${idx}`, pGeo, idx % 2 === 0 ? matStone : matStoneDark);
        pMesh.position.set(px, L.plinthH + rPeb * 0.38, pz);
        pMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pMesh);
    }

    const plaqueW = 0.28 * S, plaqueH = 0.30 * S, plaqueD = 0.08 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.018 * S, 2, 2.5, 0.92), 0.12, 0.25);
    const runePlaque = markNamedPart(makeMesh('rune_plaque_slab', plaqueGeo, matStoneDark));
    runePlaque.position.set(0.24 * S, L.plinthH + 0.32 * L.hScale * S, 0.38 * S);
    runePlaque.rotation.set(-0.18, 0.32, 0.05);
    animGroup.add(runePlaque);

    const runeDecalMat = makeCanvasDecal('mat_rock_rune_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE6F2';
        ctx2d.lineWidth = Math.max(6, w * 0.045);
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.14);
        ctx2d.lineTo(w * 0.50, h * 0.86);
        ctx2d.moveTo(w * 0.50, h * 0.24);
        ctx2d.lineTo(w * 0.74, h * 0.42);
        ctx2d.lineTo(w * 0.50, h * 0.56);
        ctx2d.moveTo(w * 0.26, h * 0.38);
        ctx2d.lineTo(w * 0.50, h * 0.56);
        ctx2d.lineTo(w * 0.72, h * 0.74);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = Math.max(3, w * 0.022);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.50, h * 0.50, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, roughness: 0.45, metalness: 0.10,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });
    mountSurfaceDecal('rock_rune_decal', runePlaque, runeDecalMat, [plaqueW * 0.78, plaqueH * 0.78], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    if (hasCrystals) {
        const collarRaw = makeSmoothBlob(0.16 * S, { wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.2, seed: 307 });
        const collarMesh = makeMesh('crystal_bed_collar', makeFaceted(collarRaw, true), matStoneDark);
        collarMesh.position.set(0.28 * S, L.plinthH + 0.54 * L.hScale * S, 0.12 * S);
        collarMesh.rotation.set(0.12, -0.35, -0.22);
        animGroup.add(collarMesh);

        const shardSpecs = [
            [1, 0.30 * S, L.plinthH + 0.54 * L.hScale * S, 0.10 * S, 0.068 * S, 0.42 * S, 0.16, 0.20, -0.32],
            [2, 0.36 * S, L.plinthH + 0.50 * L.hScale * S, 0.18 * S, 0.052 * S, 0.30 * S, 0.32, 0.75, -0.52],
            [3, 0.22 * S, L.plinthH + 0.56 * L.hScale * S, 0.18 * S, 0.048 * S, 0.26 * S, 0.38, -0.40, -0.14],
            [4, 0.34 * S, L.plinthH + 0.52 * L.hScale * S, 0.02 * S, 0.044 * S, 0.24 * S, -0.22, 0.55, -0.48],
            [5, -0.36 * S, L.plinthH + 0.40 * L.hScale * S, 0.22 * S, 0.046 * S, 0.24 * S, 0.28, -0.60, 0.42]
        ];
        for (const [idx, cx, cy, cz, rCry, hCry, rx, ry, rz] of shardSpecs) {
            const cPts = [
                [0, 0],
                [rCry * 0.88, 0.02 * hCry],
                [rCry, 0.68 * hCry],
                [rCry * 0.45, 0.90 * hCry],
                [0, hCry]
            ];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cPts, 6), true), 0.18, 0.24);
            const cMesh = markNamedPart(makeMesh(`crystal_shard_${idx}`, cGeo, matCrystal));
            cMesh.position.set(cx, cy, cz);
            cMesh.rotation.set(rx, ry, rz);
            animGroup.add(cMesh);
        }
    }

    if (hasMossAndFoliage) {
        const mossSpecs = [
            [1, -0.08 * S, L.plinthH + 0.90 * L.hScale * S, -0.05 * S, 0.22 * S, 1.35, 0.46, 1.15, 401],
            [2, -0.44 * S, L.plinthH + 0.48 * L.hScale * S, 0.22 * S, 0.18 * S, 1.25, 0.44, 1.10, 409],
            [3, 0.36 * S, L.plinthH + 0.62 * L.hScale * S, -0.24 * S, 0.17 * S, 1.20, 0.42, 1.12, 419]
        ];
        for (const [idx, mx, my, mz, rMoss, scX, scY, scZ, mSeed] of mossSpecs) {
            const mGeo = makeSmoothBlob(rMoss, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 2.8, scaleX: scX, scaleY: scY, scaleZ: scZ, seed: mSeed });
            const mMesh = markNamedPart(makeMesh(`moss_cushion_${idx}`, mGeo, matMoss));
            mMesh.position.set(mx, my, mz);
            mMesh.rotation.y = idx * 1.1;
            animGroup.add(mMesh);
        }

        const grassTex = makeFoliageAlphaTexture('grass_tuft', {
            size: 256, seed: 77, baseColor: pal.mossDark, tipColor: pal.moss
        });
        const matGrassCard = makeMat('mat_rock_grass_card', 'primary_surface', {
            color: '#FFFFFF', map: grassTex, alphaTest: 0.35, side: THREE.DoubleSide,
            roughness: 0.84, metalness: 0.02, aoBottom: 0.48
        });
        const tuftPositions = [
            [1, -0.52 * S, 0.44 * S, 0.24 * S, 0.22 * S],
            [2, 0.52 * S, -0.30 * S, 0.22 * S, 0.20 * S],
            [3, -0.10 * S, -0.56 * S, 0.23 * S, 0.21 * S]
        ];
        for (const [idx, gx, gz, gw, gh] of tuftPositions) {
            const clump = makeGroundFoliageClump(`grass_tuft_${idx}`, matGrassCard, {
                blades: 5, width: gw, height: gh, tiltDeg: 22, shadow: true
            });
            clump.position.set(gx, L.plinthH - 0.02 * S, gz);
            clump.rotation.y = idx * 1.35;
            animGroup.add(clump);
        }

        const mushSpecs = [
            [1, -0.56 * S, 0.14 * S, 0.085 * S, 0.11 * S, 0.12],
            [2, -0.46 * S, 0.04 * S, 0.062 * S, 0.08 * S, -0.16]
        ];
        for (const [idx, ux, uz, rCap, hStem, tiltZ] of mushSpecs) {
            const stemPts = [[0, 0], [rCap * 0.36, 0.01 * S], [rCap * 0.28, hStem * 0.65], [rCap * 0.24, hStem], [0, hStem]];
            const stemMesh = makeMesh(`mushroom_stem_${idx}`, makeLatheProfile(stemPts, 8), matMushroomStem);
            stemMesh.position.set(ux, L.plinthH - 0.015 * S, uz);
            stemMesh.rotation.z = tiltZ;
            animGroup.add(stemMesh);

            const capPts = [[0, 0], [rCap * 0.85, 0.005 * S], [rCap, rCap * 0.24], [rCap * 0.72, rCap * 0.56], [rCap * 0.28, rCap * 0.74], [0, rCap * 0.78]];
            const capMesh = makeMesh(`mushroom_cap_${idx}`, makeLatheProfile(capPts, 10), matMushroomCap);
            capMesh.position.set(ux - Math.sin(tiltZ) * hStem * 0.85, L.plinthH + hStem * 0.84, uz);
            capMesh.rotation.z = tiltZ;
            animGroup.add(capMesh);
        }
    }

    addSocket('top_perch', animGroup, [-0.04 * S, L.heroTopY, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.46], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_rock_cluster', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(heroBoulder, { name: 'col_rock_hero', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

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