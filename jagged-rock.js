// Asset: jagged_rock | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'jagged_rock',
    name: 'Jagged Rock',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cover_obstacle', 'terrain_scatter', 'bioluminescent_night'],
    sceneTags: ['rock', 'boulder', 'jagged', 'crag', 'stone', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_moss', options: ['granite_moss', 'basalt_obsidian', 'sandstone_arid', 'alpine_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.75, max: 1.55, step: 0.1 },
        cragSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasCrystalAndMoss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Granite Moss Crag',
            values: { colorway: 'granite_moss', accentColor: '', spireHeight: 1.15, cragSpread: 1.0, hasCrystalAndMoss: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Arid Scree Outcrop',
            values: { colorway: 'sandstone_arid', accentColor: '', spireHeight: 0.75, cragSpread: 0.8, hasCrystalAndMoss: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Obsidian Spire Cluster',
            values: { colorway: 'basalt_obsidian', accentColor: '#00E5FF', spireHeight: 1.55, cragSpread: 1.25, hasCrystalAndMoss: true, nightMode: false, scale: 1.3 }
        },
        night_or_state: {
            label: 'Moonlit Frost Quartz',
            values: { colorway: 'alpine_frost', accentColor: '#00E5FF', spireHeight: 1.25, cragSpread: 1.05, hasCrystalAndMoss: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Basalt Monolith',
            values: { colorway: 'basalt_obsidian', accentColor: '#FF9E2C', spireHeight: 1.35, cragSpread: 0.9, hasCrystalAndMoss: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['mossy_boulder_cluster', 'ancient_stone_arch', 'glowing_crystal_node', 'alpine_pine_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeLatheProfile, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_moss', 'basalt_obsidian', 'sandstone_arid', 'alpine_frost'], 'granite_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 0.75, 1.55, 1.15);
    const cragSpread = clamp(options.cragSpread, 0.8, 1.25, 1.0);
    const hasCrystalAndMoss = options.hasCrystalAndMoss !== undefined ? Boolean(options.hasCrystalAndMoss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, cragSpread, hasCrystalAndMoss, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_moss: {
            primary: '#78808C', dark: '#525A66', ledge: '#8D95A1', ore: '#C5A258',
            moss: '#4F9A46', grassBase: '#2F6C36', grassTip: '#76BC54', glow: '#38E8C6'
        },
        basalt_obsidian: {
            primary: '#464C58', dark: '#2D323B', ledge: '#5C6472', ore: '#A6B4C4',
            moss: '#3E6E52', grassBase: '#274E3B', grassTip: '#5C986E', glow: '#FF8A2B'
        },
        sandstone_arid: {
            primary: '#B9875B', dark: '#8A5D3B', ledge: '#D2A578', ore: '#D4A24C',
            moss: '#7E8F44', grassBase: '#5B6A2E', grassTip: '#A5B25C', glow: '#FFB838'
        },
        alpine_frost: {
            primary: '#7D8B9B', dark: '#546170', ledge: '#D9E6F2', ore: '#9BBCD6',
            moss: '#5D8E78', grassBase: '#3A665A', grassTip: '#92C2B0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_moss;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireH: spireHeight * S,
        spread: cragSpread * S,
        rPlinth: 0.88 * cragSpread * S,
        plinthH: 0.14 * S,
        mainBaseY: 0.08 * S,
        rCore: 0.42 * cragSpread * S,
        hasCrystalAndMoss
    });

    const matRockPrimary = makeMat('mat_rock_primary', 'stone_mineral', {
        color: pal.primary,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoBottom: 0.54,
        aoTop: 1.02
    });
    const matRockDark = makeMat('mat_rock_dark', 'stone_mineral', {
        color: pal.dark,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle',
        aoBottom: 0.50,
        aoTop: 1.0
    });
    const matRockLedge = makeMat('mat_rock_ledge', 'secondary_trim', {
        color: pal.ledge,
        roughness: 0.82,
        metalness: 0.05,
        microKind: 'stone',
        aoBottom: 0.62,
        aoTop: 1.04
    });
    const matOreVein = makeMat('mat_rock_ore', 'metal_hardware', {
        color: pal.ore,
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matMoss = makeMat('mat_rock_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.78,
        metalness: 0.02,
        aoBottom: 0.60,
        aoTop: 1.04
    });
    const matCrystal = makeMat('mat_rock_crystal', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, baseColor: pal.grassBase, tipColor: pal.grassTip, seed: 41
    });
    const matGrassTuft = makeMat('mat_rock_grass', 'cloth_accent', {
        color: '#FFFFFF',
        map: grassTex,
        alphaTest: 0.35,
        roughness: 0.74,
        metalness: 0.02,
        side: THREE.DoubleSide,
        aoBottom: 0.48,
        aoTop: 1.02
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_moss;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rock_primary) matByName.mat_rock_primary.color.set(p.primary);
        if (matByName.mat_rock_dark) matByName.mat_rock_dark.color.set(p.dark);
        if (matByName.mat_rock_ledge) matByName.mat_rock_ledge.color.set(p.ledge);
        if (matByName.mat_rock_ore) matByName.mat_rock_ore.color.set(p.ore);
        if (matByName.mat_rock_moss) matByName.mat_rock_moss.color.set(p.moss);
        if (matByName.mat_rock_crystal) {
            matByName.mat_rock_crystal.color.set(g);
            setDayEmissive(matByName.mat_rock_crystal, g, 0.24);
            setNightEmissive(matByName.mat_rock_crystal, g, 1.55);
        }
    });

    // 1. Grounded Chiseled Bedrock Plinth (y >= 0)
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.42],
        [L.rPlinth * 0.88, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinthProfile, 11, [1.06, 1.0, 0.94])), 0.12);
    const plinthMesh = markNamedPart(makeMesh('rock_bedrock_plinth', plinthGeo, matRockDark));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);

    // 2. Hero Central Jagged Monolith (makeImplicitBlob + negative erosion + makeFaceted)
    const coreH = L.spireH;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.04 * L.spread, 0.08 * S, 0.02 * L.spread], b: [0.06 * L.spread, coreH * 0.88, -0.05 * L.spread], r: [L.rCore * 0.96, L.rCore * 0.34] },
        { op: 'add', a: [-0.14 * L.spread, 0.12 * S, 0.10 * L.spread], b: [-0.24 * L.spread, coreH * 0.62, 0.14 * L.spread], r: [L.rCore * 0.66, L.rCore * 0.24] },
        { op: 'add', a: [0.16 * L.spread, 0.10 * S, -0.08 * L.spread], b: [0.22 * L.spread, coreH * 0.72, -0.16 * L.spread], r: [L.rCore * 0.64, L.rCore * 0.22] },
        { op: 'add', a: [0.02 * L.spread, 0.10 * S, 0.16 * L.spread], b: [0.08 * L.spread, coreH * 0.46, 0.28 * L.spread], r: [L.rCore * 0.54, L.rCore * 0.22] },
        { op: 'sub', pos: [-0.26 * L.spread, coreH * 0.42, 0.28 * L.spread], r: 0.22 * L.spread },
        { op: 'sub', pos: [0.28 * L.spread, coreH * 0.56, 0.14 * L.spread], r: 0.20 * L.spread },
        { op: 'sub', pos: [-0.08 * L.spread, coreH * 0.64, -0.30 * L.spread], r: 0.21 * L.spread }
    ], { resolution: 22, blend: 0.14 * S, noiseAmp: 0.032 * S, noiseFreq: 3.2, creaseAO: 0.32, seed: 17 })), 0.16);
    const mainCrag = markNamedPart(makeMesh('rock_main_crag', coreGeo, matRockPrimary));
    mainCrag.position.set(0, L.mainBaseY, 0);
    animGroup.add(mainCrag);

    // 3. Secondary Flanking Jagged Crag Spurs (asymmetric front-left, front-right, and back-3/4 massing)
    const spurSpecs = [
        { name: 'rock_spur_fl', pos: [-0.36 * L.spread, L.mainBaseY, 0.20 * L.spread], h: coreH * 0.62, rBase: 0.24 * L.spread, rTop: 0.05 * L.spread, rot: [0.16, 0.45, 0.28], mat: matRockLedge },
        { name: 'rock_spur_fr', pos: [0.34 * L.spread, L.mainBaseY, 0.22 * L.spread], h: coreH * 0.48, rBase: 0.22 * L.spread, rTop: 0.045 * L.spread, rot: [0.22, -0.62, -0.32], mat: matRockDark },
        { name: 'rock_spur_rear', pos: [-0.14 * L.spread, L.mainBaseY, -0.34 * L.spread], h: coreH * 0.74, rBase: 0.28 * L.spread, rTop: 0.055 * L.spread, rot: [-0.24, 0.28, 0.14], mat: matRockDark }
    ];
    const spurNodes = [];
    for (const sp of spurSpecs) {
        const spProf = [
            [0, 0],
            [sp.rBase, 0],
            [sp.rBase * 0.84, sp.h * 0.36],
            [sp.rBase * 0.48, sp.h * 0.74],
            [sp.rTop, sp.h * 0.96],
            [0, sp.h]
        ];
        const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spProf, 6, [1.14, 1.0, 0.86])), 0.16);
        const spMesh = markNamedPart(makeMesh(sp.name, spGeo, sp.mat));
        spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        spMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        animGroup.add(spMesh);
        spurNodes.push(spMesh);
    }

    // 4. Chiseled Sedimentary Strata Ledges (4 stepped non-coplanar angular plates)
    const ledgeSpecs = [
        { name: 'rock_ledge_front', w: 0.56 * L.spread, h: 0.16 * S, d: 0.38 * L.spread, pos: [0.06 * L.spread, L.plinthH + 0.08 * S, 0.34 * L.spread], rot: [0.08, 0.18, -0.06], mat: matRockLedge },
        { name: 'rock_ledge_left', w: 0.44 * L.spread, h: 0.18 * S, d: 0.48 * L.spread, pos: [-0.36 * L.spread, L.plinthH + 0.14 * S, -0.06 * L.spread], rot: [-0.06, -0.34, 0.14], mat: matRockPrimary },
        { name: 'rock_ledge_right', w: 0.48 * L.spread, h: 0.14 * S, d: 0.42 * L.spread, pos: [0.36 * L.spread, L.plinthH + 0.10 * S, -0.12 * L.spread], rot: [0.05, 0.42, -0.12], mat: matRockLedge },
        { name: 'rock_ledge_back', w: 0.52 * L.spread, h: 0.20 * S, d: 0.36 * L.spread, pos: [0.08 * L.spread, L.plinthH + 0.18 * S, -0.34 * L.spread], rot: [-0.14, -0.22, 0.08], mat: matRockDark }
    ];
    for (const lg of ledgeSpecs) {
        const lgGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(lg.w, lg.h, lg.d, 0.03 * S, 1, 2.2, 0.84)), 0.15);
        const lgMesh = makeMesh(lg.name, lgGeo, lg.mat);
        lgMesh.position.set(lg.pos[0], lg.pos[1], lg.pos[2]);
        lgMesh.rotation.set(lg.rot[0], lg.rot[1], lg.rot[2]);
        animGroup.add(lgMesh);
    }

    // 5. Sharp Dorsal Ridge Fins (beveled angular shards crowning the monolith)
    const finSpecs = [
        { name: 'rock_ridge_fin_1', pts: [[-0.14 * L.spread, 0], [0.16 * L.spread, 0], [0.09 * L.spread, coreH * 0.46], [-0.02 * L.spread, coreH * 0.56], [-0.16 * L.spread, coreH * 0.28]], thick: 0.16 * L.spread, pos: [0.05 * L.spread, coreH * 0.48, -0.04 * L.spread], rot: [0.08, 0.32, -0.14], mat: matRockLedge },
        { name: 'rock_ridge_fin_2', pts: [[-0.12 * L.spread, 0], [0.14 * L.spread, 0], [0.06 * L.spread, coreH * 0.36], [-0.08 * L.spread, coreH * 0.42]], thick: 0.14 * L.spread, pos: [-0.14 * L.spread, coreH * 0.38, 0.08 * L.spread], rot: [0.12, -0.58, 0.22], mat: matRockPrimary },
        { name: 'rock_ridge_fin_3', pts: [[-0.13 * L.spread, 0], [0.13 * L.spread, 0], [0.04 * L.spread, coreH * 0.38], [-0.10 * L.spread, coreH * 0.26]], thick: 0.14 * L.spread, pos: [0.16 * L.spread, coreH * 0.34, -0.14 * L.spread], rot: [-0.16, 0.82, -0.18], mat: matRockDark }
    ];
    for (const fn of finSpecs) {
        const fnGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(fn.pts, fn.thick, 0.018 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0.012 * S })), 0.18);
        const fnMesh = makeMesh(fn.name, fnGeo, fn.mat);
        fnMesh.position.set(fn.pos[0], fn.pos[1], fn.pos[2]);
        fnMesh.rotation.set(fn.rot[0], fn.rot[1], fn.rot[2]);
        animGroup.add(fnMesh);
    }

    // 6. Metallic Mineral / Mica Ore Seams (ensures >= 0.60 PBR roughness contrast across all presets)
    const oreSpecs = [
        { name: 'rock_ore_vein_1', pos: [0.18 * L.spread, L.mainBaseY + coreH * 0.36, 0.19 * L.spread], rot: [0.24, 0.52, -0.38], size: [0.09 * L.spread, 0.26 * S, 0.08 * L.spread] },
        { name: 'rock_ore_vein_2', pos: [-0.19 * L.spread, L.mainBaseY + coreH * 0.44, -0.16 * L.spread], rot: [-0.28, -0.44, 0.32], size: [0.08 * L.spread, 0.22 * S, 0.08 * L.spread] }
    ];
    for (const ov of oreSpecs) {
        const ovGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(ov.size[0], ov.size[1], ov.size[2], 0.016 * S, 1, 2.2, 0.72)), 0.16);
        const ovMesh = makeMesh(ov.name, ovGeo, matOreVein);
        ovMesh.position.set(ov.pos[0], ov.pos[1], ov.pos[2]);
        ovMesh.rotation.set(ov.rot[0], ov.rot[1], ov.rot[2]);
        animGroup.add(ovMesh);
    }

    // 7. Grounded Perimeter Scree & Talus Stones (strictly clamped inside plinth radius)
    const screeSpecs = [
        { ang: 0.35, dist: 0.64, r: 0.15, sy: 0.68, mat: matRockLedge },
        { ang: 1.28, dist: 0.68, r: 0.12, sy: 0.62, mat: matRockPrimary },
        { ang: 2.24, dist: 0.62, r: 0.16, sy: 0.72, mat: matRockDark },
        { ang: 3.32, dist: 0.66, r: 0.13, sy: 0.65, mat: matRockLedge },
        { ang: 4.38, dist: 0.65, r: 0.14, sy: 0.70, mat: matRockPrimary },
        { ang: 5.45, dist: 0.62, r: 0.11, sy: 0.64, mat: matRockDark }
    ];
    for (const [si, sc] of screeSpecs.entries()) {
        const rScree = sc.r * L.spread;
        const scGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rScree, {
            wSeg: 7, hSeg: 5, amp: 0.18, freq: 2.4, scaleX: 1.18, scaleY: sc.sy, scaleZ: 0.92, seed: 30 + si * 7
        })), 0.14);
        const scMesh = makeMesh(`rock_scree_${si + 1}`, scGeo, sc.mat);
        const clampDist = Math.min(sc.dist * L.rPlinth, L.rPlinth - rScree * 0.85);
        scMesh.position.set(
            Math.cos(sc.ang) * clampDist,
            L.plinthH * 0.72 + rScree * sc.sy * 0.42,
            Math.sin(sc.ang) * clampDist
        );
        scMesh.rotation.set((rand() - 0.5) * 0.25, sc.ang + (rand() - 0.5) * 0.4, (rand() - 0.5) * 0.25);
        animGroup.add(scMesh);
    }

    // 8. Structure Knob: Glowing Quartz Crystal Clusters + Vinyl Moss Cushions + Grass Tufts
    if (hasCrystalAndMoss) {
        const crystalSpecs = [
            { pos: [0.22 * L.spread, L.plinthH + 0.14 * S, 0.24 * L.spread], h: 0.36 * S, r: 0.056 * S, rot: [0.26, 0.35, -0.34] },
            { pos: [0.29 * L.spread, L.plinthH + 0.10 * S, 0.18 * L.spread], h: 0.24 * S, r: 0.042 * S, rot: [0.18, -0.40, -0.52] },
            { pos: [-0.26 * L.spread, L.plinthH + 0.22 * S, 0.12 * L.spread], h: 0.30 * S, r: 0.048 * S, rot: [0.22, 0.62, 0.42] },
            { pos: [-0.18 * L.spread, L.plinthH + 0.28 * S, -0.22 * L.spread], h: 0.28 * S, r: 0.046 * S, rot: [-0.34, 0.25, 0.26] },
            { pos: [0.14 * L.spread, L.plinthH + 0.18 * S, -0.28 * L.spread], h: 0.22 * S, r: 0.038 * S, rot: [-0.42, -0.55, -0.22] }
        ];
        for (const [ci, cr] of crystalSpecs.entries()) {
            const crProf = [
                [0, 0],
                [cr.r * 0.92, 0],
                [cr.r, cr.h * 0.68],
                [0, cr.h]
            ];
            const crGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crProf, 6)), 0.14);
            const crMesh = markNamedPart(makeMesh(`rock_crystal_${ci + 1}`, crGeo, matCrystal));
            crMesh.position.set(cr.pos[0], cr.pos[1], cr.pos[2]);
            crMesh.rotation.set(cr.rot[0], cr.rot[1], cr.rot[2]);
            animGroup.add(crMesh);
        }

        const mossSpecs = [
            { pos: [-0.12 * L.spread, L.plinthH + 0.17 * S, 0.30 * L.spread], r: 0.16 * L.spread, sx: 1.35, sy: 0.48, sz: 1.05, rotY: 0.3 },
            { pos: [0.28 * L.spread, L.plinthH + 0.18 * S, -0.06 * L.spread], r: 0.15 * L.spread, sx: 1.25, sy: 0.52, sz: 1.12, rotY: -0.6 },
            { pos: [-0.32 * L.spread, L.plinthH + 0.24 * S, -0.10 * L.spread], r: 0.14 * L.spread, sx: 1.18, sy: 0.46, sz: 1.22, rotY: 0.9 },
            { pos: [0.04 * L.spread, L.plinthH + 0.28 * S, -0.30 * L.spread], r: 0.15 * L.spread, sx: 1.30, sy: 0.48, sz: 1.0, rotY: -0.2 }
        ];
        for (const [mi, ms] of mossSpecs.entries()) {
            const msGeo = makeSmoothBlob(ms.r, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: 70 + mi * 5 });
            const msMesh = makeMesh(`rock_moss_${mi + 1}`, msGeo, matMoss);
            msMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
            msMesh.rotation.y = ms.rotY;
            animGroup.add(msMesh);
        }

        const tuftPositions = [
            [-0.44 * L.spread, L.plinthH * 0.84, 0.36 * L.spread],
            [0.42 * L.spread, L.plinthH * 0.84, -0.32 * L.spread]
        ];
        for (const [ti, tp] of tuftPositions.entries()) {
            const tuft = makeGroundFoliageClump(`rock_grass_tuft_${ti + 1}`, matGrassTuft, {
                blades: 6, width: 0.14 * S, height: 0.22 * S, tiltDeg: 22
            });
            tuft.position.set(tp[0], tp[1], tp[2]);
            tuft.rotation.y = ti * 1.4 + 0.4;
            animGroup.add(tuft);
        }
    }

    // 9. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', animGroup, [0.06 * L.spread, L.mainBaseY + coreH * 0.86, -0.04 * L.spread], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([mainCrag, ...spurNodes], { name: 'col_rock_crag', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(plinthMesh, { name: 'col_rock_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });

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