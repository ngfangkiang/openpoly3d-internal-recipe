// Asset: gold_ore_vein | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi geological crag with carved gold ore veins, quartz shards, and optional embedded miner's pickaxe & assay stake.

export const meta = {
    id: 'gold_ore_vein',
    name: 'Gold Ore Vein',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['harvestable_resource', 'mining_node', 'night_glint', 'equippable_sockets'],
    sceneTags: ['ore', 'gold', 'vein', 'rock', 'mineral', 'mining', 'resource', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'slate_gold', options: ['slate_gold', 'obsidian_aurum', 'sandstone_pyrite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        outcropHeight: { type: 'number', group: 'proportion', default: 1.35, min: 0.95, max: 1.75, step: 0.2 },
        veinRichness: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.3, step: 0.15 },
        hasMiningGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rich Slate Gold Vein', values: { colorway: 'slate_gold', accentColor: '', outcropHeight: 1.35, veinRichness: 1.0, hasMiningGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Exposed Seam', values: { colorway: 'slate_gold', accentColor: '', outcropHeight: 0.95, veinRichness: 0.7, hasMiningGear: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Motherlode Obsidian Crag', values: { colorway: 'obsidian_aurum', accentColor: '', outcropHeight: 1.75, veinRichness: 1.3, hasMiningGear: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Cavern Shimmer Vein', values: { colorway: 'obsidian_aurum', accentColor: '#FFBE3B', outcropHeight: 1.45, veinRichness: 1.15, hasMiningGear: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Desert Sandstone Pyrite', values: { colorway: 'sandstone_pyrite', accentColor: '#FFD54F', outcropHeight: 1.15, veinRichness: 1.15, hasMiningGear: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['miners_ore_cart', 'iron_pickaxe_prop', 'crystal_geode_cluster', 'wooden_mine_support_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['slate_gold', 'obsidian_aurum', 'sandstone_pyrite'], 'slate_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const outcropHeight = clamp(options.outcropHeight, 0.95, 1.75, 1.35);
    const veinRichness = clamp(options.veinRichness, 0.7, 1.3, 1.0);
    const hasMiningGear = options.hasMiningGear !== undefined ? Boolean(options.hasMiningGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, outcropHeight, veinRichness, hasMiningGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        slate_gold: {
            rock: '#6C7582', rockDark: '#474F5B', soil: '#7B6651', moss: '#4E9942',
            gold: '#E8B339', glint: '#FFD95E', quartz: '#EDF5FC',
            wood: '#8D5B34', iron: '#3C434E', rope: '#C8AE82'
        },
        obsidian_aurum: {
            rock: '#3E424E', rockDark: '#262933', soil: '#4E4744', moss: '#3B7D56',
            gold: '#F2B830', glint: '#FFE066', quartz: '#DCEBFF',
            wood: '#6E4528', iron: '#4B5361', rope: '#B89B72'
        },
        sandstone_pyrite: {
            rock: '#B88D63', rockDark: '#8A6340', soil: '#A47D54', moss: '#6E8F3D',
            gold: '#DFA62E', glint: '#FFE159', quartz: '#FFF6E3',
            wood: '#7A4D2A', iron: '#45484F', rope: '#D1B88E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.slate_gold;
    const glintHex = resolveHex(accentColor, pal.glint);

    const L = strictLayout({
        S,
        plinthW: 1.92 * S,
        plinthH: 0.17 * S,
        plinthD: 1.76 * S,
        rPlinth: 0.84 * S,
        peakY: outcropHeight * S,
        rockBaseY: 0.13 * S,
        richness: veinRichness,
        hasMiningGear: hasMiningGear ? 1 : 0
    });

    const matRock = makeMat('mat_rock_host', 'stone_mineral', {
        color: pal.rock, roughness: Math.max(0.86, roleProfile.roughnessLadder.primary), metalness: 0.03,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.62, weathering: 'subtle'
    });
    const matRockDark = makeMat('mat_rock_dark', 'secondary_trim', {
        color: pal.rockDark, roughness: 0.90, metalness: 0.04,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.56
    });
    const matSoil = makeMat('mat_soil_plinth', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.01,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.68
    });
    const matMoss = makeMat('mat_moss_tuft', 'primary_surface', {
        color: pal.moss, roughness: 0.80, metalness: 0.02, aoMode: 'warm', aoBottom: 0.66
    });
    const matGold = makeMat('mat_gold_ore', 'metal_hardware', {
        color: pal.gold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        clearcoat: 0.25, clearcoatRoughness: 0.20,
        emissive: glintHex, emissiveIntensity: nightMode ? 0.52 : 0.06,
        dayEmissive: glintHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glintHex, nightEmissiveIntensity: 0.52, nightUseAccent: true
    });
    const matGlint = makeMat('mat_gold_glint', 'emissive_core', {
        color: glintHex, roughness: 0.14, metalness: 0.44, hdrMetalness: 0.86,
        emissive: glintHex, emissiveIntensity: nightMode ? 1.38 : 0.20,
        dayEmissive: glintHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glintHex, nightEmissiveIntensity: 1.38, nightUseAccent: true
    });
    const matQuartz = makeMat('mat_quartz_crystal', 'glass_clear', {
        color: pal.quartz, roughness: 0.14, metalness: 0.08,
        transparent: true, opacity: 0.80, depthWrite: false
    });
    const matWood = makeMat('mat_wood_handle', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_iron_tool', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matRope = makeMat('mat_rope_wrap', 'cloth_accent', {
        color: pal.rope, roughness: 0.84, metalness: 0.01, microKind: 'cloth'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.slate_gold;
        const g = rHex(applied.accentColor, p.glint);
        if (matByName.mat_rock_host) matByName.mat_rock_host.color.set(p.rock);
        if (matByName.mat_rock_dark) matByName.mat_rock_dark.color.set(p.rockDark);
        if (matByName.mat_soil_plinth) matByName.mat_soil_plinth.color.set(p.soil);
        if (matByName.mat_moss_tuft) matByName.mat_moss_tuft.color.set(p.moss);
        if (matByName.mat_quartz_crystal) matByName.mat_quartz_crystal.color.set(p.quartz);
        if (matByName.mat_wood_handle) matByName.mat_wood_handle.color.set(p.wood);
        if (matByName.mat_iron_tool) matByName.mat_iron_tool.color.set(p.iron);
        if (matByName.mat_rope_wrap) matByName.mat_rope_wrap.color.set(p.rope);
        if (matByName.mat_gold_ore) {
            matByName.mat_gold_ore.color.set(p.gold);
            setDayEmissive(matByName.mat_gold_ore, g, 0.06);
            setNightEmissive(matByName.mat_gold_ore, g, 0.52);
        }
        if (matByName.mat_gold_glint) {
            matByName.mat_gold_glint.color.set(g);
            setDayEmissive(matByName.mat_gold_glint, g, 0.20);
            setNightEmissive(matByName.mat_gold_glint, g, 1.38);
        }
    });

    // ---- 1. Ground Plinth & Earth Mound (y >= 0) ----
    const plinthBase = markNamedPart(makeMesh(
        'ore_earth_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.45, 0.90),
        matSoil
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const earthCollar = makeMesh(
        'ore_earth_mound',
        makeFaceted(makeSmoothBlob(0.76 * S, { wSeg: 14, hSeg: 10, amp: 0.08, scaleX: 1.08, scaleY: 0.24, scaleZ: 0.98, seed: 11 })),
        matRockDark
    );
    earthCollar.position.set(0, L.plinthH + 0.03 * S, -0.02 * S);
    animGroup.add(earthCollar);

    // ---- 2. Primary Sculpted Host Crags (makeImplicitBlob -> makeFaceted -> bakeConvexEdgeHighlight) ----
    const hRatio = L.peakY / (1.35 * S);
    const mainCragRaw = makeImplicitBlob([
        { op: 'add', a: [-0.04 * S, 0.14 * S, -0.02 * S], b: [0.06 * S, 0.72 * S * hRatio, -0.04 * S], r: [0.46 * S, 0.34 * S] },
        { op: 'add', a: [0.04 * S, 0.58 * S * hRatio, -0.04 * S], b: [0.10 * S, L.peakY - 0.18 * S, -0.08 * S], r: [0.33 * S, 0.18 * S] },
        { op: 'add', a: [-0.26 * S, 0.16 * S, 0.14 * S], b: [-0.18 * S, 0.54 * S * hRatio, 0.06 * S], r: [0.32 * S, 0.22 * S] },
        { op: 'add', a: [0.28 * S, 0.16 * S, -0.10 * S], b: [0.22 * S, 0.52 * S * hRatio, -0.14 * S], r: [0.30 * S, 0.21 * S] },
        { op: 'sub', pos: [0.16 * S, 0.54 * S * hRatio, 0.26 * S], r: 0.22 * S },
        { op: 'sub', pos: [-0.16 * S, 0.76 * S * hRatio, 0.18 * S], r: 0.17 * S }
    ], { resolution: 22, blend: 0.14 * S, noiseAmp: 0.032 * S, noiseFreq: 3.1, seed: 42 });
    const mainCragGeo = bakeConvexEdgeHighlight(makeFaceted(mainCragRaw), 0.14);
    const mainCrag = markNamedPart(makeMesh('ore_host_crag_main', mainCragGeo, matRock));
    mainCrag.position.set(0, 0.04 * S, 0);
    animGroup.add(mainCrag);

    const leftButtressRaw = makeImplicitBlob([
        { op: 'add', a: [0, 0.10 * S, 0], b: [0.08 * S, 0.56 * S * hRatio, -0.04 * S], r: [0.31 * S, 0.18 * S] },
        { op: 'add', a: [-0.10 * S, 0.12 * S, 0.10 * S], b: [-0.04 * S, 0.36 * S * hRatio, 0.04 * S], r: [0.22 * S, 0.15 * S] }
    ], { resolution: 16, blend: 0.10 * S, noiseAmp: 0.026 * S, noiseFreq: 3.4, seed: 73 });
    const leftButtress = markNamedPart(makeMesh('ore_buttress_left', bakeConvexEdgeHighlight(makeFaceted(leftButtressRaw), 0.12), matRockDark));
    leftButtress.position.set(0.42 * S, 0.04 * S, 0.16 * S);
    leftButtress.rotation.set(0.05, 0.42, -0.12);
    animGroup.add(leftButtress);

    const backButtressRaw = makeImplicitBlob([
        { op: 'add', a: [0, 0.10 * S, 0], b: [-0.06 * S, 0.66 * S * hRatio, 0.04 * S], r: [0.34 * S, 0.20 * S] },
        { op: 'add', a: [0.14 * S, 0.12 * S, -0.06 * S], b: [0.08 * S, 0.42 * S * hRatio, -0.02 * S], r: [0.24 * S, 0.15 * S] }
    ], { resolution: 16, blend: 0.10 * S, noiseAmp: 0.028 * S, noiseFreq: 3.2, seed: 91 });
    const backButtress = markNamedPart(makeMesh('ore_buttress_back', bakeConvexEdgeHighlight(makeFaceted(backButtressRaw), 0.12), matRock));
    backButtress.position.set(-0.34 * S, 0.04 * S, -0.28 * S);
    backButtress.rotation.set(-0.08, -0.55, 0.10);
    animGroup.add(backButtress);

    const strataShelf = makeMesh(
        'ore_strata_shelf',
        bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.56 * S, 0.24 * S, 0.44 * S, 0.05 * S, 2, 2.3, 0.84)), 0.12),
        matRockDark
    );
    strataShelf.position.set(-0.46 * S, L.rockBaseY + 0.14 * S, 0.24 * S);
    strataShelf.rotation.set(0.10, 0.48, 0.14);
    animGroup.add(strataShelf);

    // ---- 3. Hero Gold Ore Veins (Embedded Diagonal Seams + Crystalline Pockets) ----
    const rVein = 0.055 * S * L.richness;
    const frontVeinPts = [
        [-0.24 * S, L.rockBaseY + 0.08 * S, 0.34 * S],
        [-0.08 * S, 0.42 * S * hRatio, 0.31 * S],
        [0.09 * S, 0.68 * S * hRatio, 0.24 * S],
        [0.14 * S, 0.96 * S * hRatio, 0.13 * S],
        [0.08 * S, L.peakY - 0.20 * S, 0.03 * S]
    ];
    const frontVeinGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeTaperedTube(frontVeinPts, [rVein * 0.85, rVein * 1.15, rVein * 1.25, rVein * 0.95, rVein * 0.55], 14, 6, {
            profile: 'd_trim', aspect: 1.35, capEnds: true
        })
    ), 0.18);
    const frontVein = markNamedPart(makeMesh('gold_vein_ribbon_main', frontVeinGeo, matGold));
    animGroup.add(frontVein);

    const backVeinPts = [
        [0.34 * S, L.rockBaseY + 0.12 * S, -0.24 * S],
        [0.16 * S, 0.44 * S * hRatio, -0.32 * S],
        [-0.06 * S, 0.72 * S * hRatio, -0.30 * S],
        [-0.22 * S, 0.52 * S * hRatio, -0.40 * S]
    ];
    const backVeinGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeTaperedTube(backVeinPts, [rVein * 0.75, rVein * 1.05, rVein * 1.0, rVein * 0.65], 12, 6, {
            profile: 'd_trim', aspect: 1.25, capEnds: true
        })
    ), 0.16);
    const backVein = markNamedPart(makeMesh('gold_vein_ribbon_back', backVeinGeo, matGold));
    animGroup.add(backVein);

    const sideVeinPts = [
        [0.44 * S, L.rockBaseY + 0.10 * S, 0.30 * S],
        [0.36 * S, 0.36 * S * hRatio, 0.22 * S],
        [0.24 * S, 0.56 * S * hRatio, 0.14 * S]
    ];
    const sideVeinGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeTaperedTube(sideVeinPts, [rVein * 0.72, rVein * 0.95, rVein * 0.60], 10, 6, {
            profile: 'd_trim', aspect: 1.20, capEnds: true
        })
    ), 0.16);
    const sideVein = makeMesh('gold_vein_ribbon_side', sideVeinGeo, matGold);
    animGroup.add(sideVein);

    const nuggetSpecs = [
        { pos: [0.06 * S, 0.66 * S * hRatio, 0.25 * S], r: 0.125 * S, rot: [0.3, 0.4, -0.2], scale: [1.18, 0.92, 0.85] },
        { pos: [-0.14 * S, 0.36 * S * hRatio, 0.33 * S], r: 0.115 * S, rot: [-0.2, 0.8, 0.3], scale: [1.10, 0.88, 0.92] },
        { pos: [0.12 * S, 0.96 * S * hRatio, 0.14 * S], r: 0.100 * S, rot: [0.4, -0.5, 0.2], scale: [0.95, 1.15, 0.88] },
        { pos: [0.38 * S, 0.36 * S * hRatio, 0.22 * S], r: 0.105 * S, rot: [0.1, 0.6, -0.4], scale: [1.12, 0.85, 0.95] },
        { pos: [-0.05 * S, 0.70 * S * hRatio, -0.31 * S], r: 0.115 * S, rot: [-0.3, 1.1, 0.1], scale: [1.15, 0.94, 0.88] },
        { pos: [-0.30 * S, 0.42 * S * hRatio, -0.36 * S], r: 0.095 * S, rot: [0.2, -0.9, 0.3], scale: [1.05, 0.90, 0.92] }
    ];
    for (let i = 0; i < nuggetSpecs.length; i++) {
        const sp = nuggetSpecs[i];
        const rNug = sp.r * L.richness;
        const nGeo = bakeConvexEdgeHighlight(makeFaceted(
            makeSmoothBlob(rNug, { wSeg: 7, hSeg: 6, amp: 0.18, scaleX: sp.scale[0], scaleY: sp.scale[1], scaleZ: sp.scale[2], seed: 200 + i * 17 })
        ), 0.22);
        const nMesh = makeMesh(`gold_nugget_cluster_${i + 1}`, nGeo, matGold);
        nMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        nMesh.rotation.set(sp.rot[0] + (rand() - 0.5) * 0.12, sp.rot[1] + (rand() - 0.5) * 0.12, sp.rot[2]);
        if (i === 0) markNamedPart(nMesh);
        animGroup.add(nMesh);
    }

    // ---- 4. Localized Crystalline Gold Glints (<= 10% Accent Emissive) & Milky Quartz Shards ----
    const hexPts = [];
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * 0.048 * S * L.richness, Math.sin(a) * 0.048 * S * L.richness]);
    }
    const glintPrismGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeBeveledExtrude(hexPts, 0.11 * S * L.richness, 0.016 * S, { axis: 'y', bevelSegments: 1 })
    ), 0.24);
    const glintSpecs = [
        [0.09 * S, 0.70 * S * hRatio, 0.29 * S, 0.55, 0.25, -0.32],
        [-0.12 * S, 0.40 * S * hRatio, 0.37 * S, 0.62, -0.35, 0.28],
        [0.41 * S, 0.40 * S * hRatio, 0.25 * S, 0.48, 0.72, -0.45],
        [-0.04 * S, 0.74 * S * hRatio, -0.35 * S, -0.58, 0.20, 0.24]
    ];
    for (let i = 0; i < glintSpecs.length; i++) {
        const [gx, gy, gz, rx, ry, rz] = glintSpecs[i];
        const gm = makeMesh(`gold_glint_facet_${i + 1}`, glintPrismGeo, matGlint, false);
        gm.position.set(gx, gy, gz);
        gm.rotation.set(rx, ry, rz);
        animGroup.add(gm);
    }
    glintPrismGeo.dispose();

    const quartzPts = [];
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        quartzPts.push([Math.cos(a) * 0.044 * S, Math.sin(a) * 0.038 * S]);
    }
    const quartzGeo = makeFaceted(makeBeveledExtrude(quartzPts, 0.22 * S, 0.018 * S, { axis: 'y', bevelSegments: 1 }));
    const quartzSpecs = [
        [0.24 * S, 0.56 * S * hRatio, 0.22 * S, 0.42, 0.35, -0.52, 1.05],
        [-0.26 * S, 0.52 * S * hRatio, 0.24 * S, 0.46, -0.40, 0.48, 0.92],
        [0.16 * S, 0.88 * S * hRatio, -0.22 * S, -0.40, 0.55, -0.35, 0.88],
        [-0.36 * S, 0.26 * S * hRatio, 0.36 * S, 0.62, -0.65, 0.30, 0.78]
    ];
    for (let i = 0; i < quartzSpecs.length; i++) {
        const [qx, qy, qz, rx, ry, rz, sc] = quartzSpecs[i];
        const qm = makeMesh(`quartz_shard_${i + 1}`, quartzGeo, matQuartz, false);
        qm.position.set(qx, qy, qz);
        qm.rotation.set(rx, ry, rz);
        qm.scale.set(sc, sc, sc);
        if (i === 0) markNamedPart(qm);
        animGroup.add(qm);
    }
    quartzGeo.dispose();

    // ---- 5. Ground Scatter: Vinyl Moss Pillows, Rubble Pebbles & Loose Gold Nuggets ----
    const mossGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.52, scaleZ: 1.15, seed: 301 });
    for (const [mi, mx, mz, ry, sc] of [
        [1, -0.58 * S, 0.34 * S, 0.4, 1.05],
        [2, 0.56 * S, -0.28 * S, -0.8, 0.95],
        [3, -0.18 * S, -0.56 * S, 1.1, 0.88],
        [4, 0.34 * S, 0.52 * S, 0.2, 0.82]
    ]) {
        const mm = makeMesh(`ore_moss_tuft_${mi}`, mossGeo, matMoss);
        mm.position.set(mx, L.plinthH + 0.04 * S, mz);
        mm.rotation.y = ry;
        mm.scale.set(sc, sc, sc);
        animGroup.add(mm);
    }
    mossGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeSmoothBlob(0.085 * S, { wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.22, scaleY: 0.74, scaleZ: 1.04, seed: 405 })
    ), 0.12);
    for (const [pi, px, pz, sc, ry] of [
        [1, -0.44 * S, 0.56 * S, 1.10, 0.3],
        [2, 0.16 * S, 0.62 * S, 0.85, 1.2],
        [3, 0.62 * S, 0.14 * S, 0.95, -0.6],
        [4, -0.60 * S, -0.18 * S, 1.05, 0.9],
        [5, 0.28 * S, -0.58 * S, 0.90, -1.1]
    ]) {
        const pm = makeMesh(`ore_rubble_pebble_${pi}`, pebbleGeo, pi % 2 === 0 ? matRockDark : matRock);
        pm.position.set(px, L.plinthH + 0.045 * S * sc, pz);
        pm.rotation.set(0.05, ry, -0.04);
        pm.scale.set(sc, sc, sc);
        animGroup.add(pm);
    }
    pebbleGeo.dispose();

    const looseGoldGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeSmoothBlob(0.055 * S * L.richness, { wSeg: 6, hSeg: 5, amp: 0.20, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 512 })
    ), 0.20);
    for (const [ni, nx, nz, ry] of [
        [1, -0.04 * S, 0.56 * S, 0.45],
        [2, 0.22 * S, 0.50 * S, -0.75],
        [3, -0.26 * S, 0.52 * S, 1.15]
    ]) {
        const nm = makeMesh(`loose_gold_nugget_${ni}`, looseGoldGeo, matGold);
        nm.position.set(nx, L.plinthH + 0.032 * S * L.richness, nz);
        nm.rotation.set(0.06, ry, 0.04);
        animGroup.add(nm);
    }
    looseGoldGeo.dispose();

    // ---- 6. Hero Asymmetric Mining Gear (Embedded Pickaxe, Assay Stake & Iron Wedge) ----
    if (hasMiningGear) {
        const pickGroup = K.makeGroup('embedded_pickaxe_group');
        pickGroup.position.set(-0.22 * S, 0.72 * S * hRatio, 0.12 * S);
        pickGroup.rotation.set(0.18, 0.42, 0.62);
        animGroup.add(pickGroup);

        const handlePts = [
            [0, -0.04 * S, 0],
            [0.01 * S, 0.26 * S, 0],
            [-0.01 * S, 0.56 * S, 0],
            [0, 0.76 * S, 0]
        ];
        const handleMesh = markNamedPart(makeMesh(
            'pickaxe_handle',
            makeTaperedTube(handlePts, [0.028 * S, 0.024 * S, 0.025 * S, 0.030 * S], 12, 8, { capEnds: true }),
            matWood
        ));
        pickGroup.add(handleMesh);

        const gripWrap = makeMesh(
            'pickaxe_grip_wrap',
            makeRoundedBox(0.064 * S, 0.20 * S, 0.064 * S, 0.022 * S, 2, 2.3),
            matRope
        );
        gripWrap.position.set(0, 0.56 * S, 0);
        pickGroup.add(gripWrap);

        const headPts = [
            [-0.28 * S, -0.06 * S],
            [-0.14 * S, 0.02 * S],
            [0, 0.048 * S],
            [0.14 * S, 0.022 * S],
            [0.24 * S, -0.035 * S],
            [0.24 * S, -0.072 * S],
            [0.10 * S, -0.032 * S],
            [0, -0.038 * S],
            [-0.12 * S, -0.034 * S]
        ];
        const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, 0.056 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S }), 0.18);
        const pickHead = markNamedPart(makeMesh('pickaxe_head', headGeo, matIron));
        pickHead.position.set(0, 0.02 * S, 0);
        pickGroup.add(pickHead);

        const pickCollar = makeMesh('pickaxe_collar', makeRoundedBox(0.082 * S, 0.095 * S, 0.082 * S, 0.016 * S, 2, 2.4), matIron);
        pickCollar.position.set(0, 0.02 * S, 0);
        pickGroup.add(pickCollar);

        const stakeX = 0.56 * S, stakeZ = 0.44 * S;
        makeStrutBetween('survey_stake_post', [stakeX, L.plinthH - 0.03 * S, stakeZ], [stakeX + 0.03 * S, L.plinthH + 0.56 * S, stakeZ + 0.02 * S], 0.026 * S, matWood, { parent: animGroup, embed: 0.02 * S });

        const plaqueBoard = markNamedPart(makeMesh(
            'survey_plaque_board',
            makeRoundedBox(0.32 * S, 0.20 * S, 0.036 * S, 0.010 * S, 2, 2.4),
            matWood
        ));
        plaqueBoard.position.set(stakeX + 0.02 * S, L.plinthH + 0.46 * S, stakeZ + 0.045 * S);
        plaqueBoard.rotation.set(-0.08, -0.34, 0.05);
        animGroup.add(plaqueBoard);

        const assayDecalMat = makeCanvasDecal('mat_assay_tag_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F5E7C6';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#5E3A1C';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(14, 14, w - 28, h - 28);
            ctx2d.fillStyle = '#D99B26';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.34, h * 0.36);
            ctx2d.lineTo(w * 0.66, h * 0.36);
            ctx2d.lineTo(w * 0.74, h * 0.54);
            ctx2d.lineTo(w * 0.26, h * 0.54);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.strokeStyle = '#7A4E12';
            ctx2d.lineWidth = 6;
            ctx2d.stroke();
            ctx2d.fillStyle = '#3B2614';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('AU-79', w * 0.5, h * 0.22, w * 0.78);
            ctx2d.font = 'bold 34px sans-serif';
            ctx2d.fillText('RICH VEIN', w * 0.5, h * 0.74, w * 0.80);
        }, { width: 512, height: 320, roughness: 0.52, metalness: 0.06, transparent: false });

        mountSurfaceDecal('survey_tag_decal', plaqueBoard, assayDecalMat, [0.27 * S, 0.16 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: plaqueBoard
        });

        const wedgePts = [[-0.036 * S, 0], [0.036 * S, 0], [0.012 * S, 0.15 * S], [-0.012 * S, 0.15 * S]];
        const wedgeMesh = makeMesh(
            'mining_iron_wedge',
            bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, 0.048 * S, 0.006 * S, { axis: 'z' }), 0.16),
            matIron
        );
        wedgeMesh.position.set(0.32 * S, L.rockBaseY + 0.16 * S, 0.36 * S);
        wedgeMesh.rotation.set(-0.55, 0.42, -0.35);
        animGroup.add(wedgeMesh);
    }

    // ---- 7. Sockets & Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.18 * S], [0, 0, 0], { accepts: ['character_npc', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0.08 * S, L.peakY + 0.04 * S, -0.04 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('vfx_emitter', animGroup, [0.06 * S, 0.66 * S * hRatio, 0.32 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([mainCrag, leftButtress, backButtress], { name: 'col_ore_crag_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(plinthBase, { name: 'col_ore_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}