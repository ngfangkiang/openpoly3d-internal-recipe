// Asset: lowpoly_crystal_cluster | Pack: nature | OpenPoly3D V1.0 Recipe
// Faceted quartz-crystal cluster seated in a chiseled basalt matrix with moss, ore veins, and a glowing core.
// Rig: static_diorama | 5 unique presets | Zero-float embedded layout

export const meta = {
    id: 'lowpoly_crystal_cluster',
    name: 'Lowpoly Crystal Cluster',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['crystal', 'mineral', 'cluster', 'geode', 'lowpoly', 'rock', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_quartz', options: ['amethyst_quartz', 'aquamarine_ice', 'citrine_amber', 'emerald_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.75, max: 1.55, step: 0.1 },
        spireCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasMineralVeins: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amethyst Geode', values: { colorway: 'amethyst_quartz', accentColor: '', clusterHeight: 1.15, spireCount: 7, hasMineralVeins: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Ice Shard Outcrop', values: { colorway: 'aquamarine_ice', accentColor: '', clusterHeight: 0.75, spireCount: 5, hasMineralVeins: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Grand Emerald Spire', values: { colorway: 'emerald_jade', accentColor: '', clusterHeight: 1.55, spireCount: 9, hasMineralVeins: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Luminous Cavern', values: { colorway: 'amethyst_quartz', accentColor: '#00E5FF', clusterHeight: 1.25, spireCount: 8, hasMineralVeins: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Citrine Basalt', values: { colorway: 'citrine_amber', accentColor: '#FF9E2C', clusterHeight: 0.95, spireCount: 6, hasMineralVeins: false, nightMode: false, scale: 1.15 } }
    },
    relatedAssets: ['glowing_mushroom_grove', 'mossy_runestone_monolith', 'stylized_treasure_chest', 'crystal_mining_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, inferWorldTerrainRoleProfile,
        registerStyleUpdater, registerMaterialEffect, mountPivotAtLocal,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_quartz', 'aquamarine_ice', 'citrine_amber', 'emerald_jade'], 'amethyst_quartz');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterHeight = clamp(options.clusterHeight, 0.75, 1.55, 1.15);
    const spireCount = clampInt(options.spireCount, 5, 9, 7);
    const hasMineralVeins = options.hasMineralVeins !== undefined ? Boolean(options.hasMineralVeins) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, clusterHeight, spireCount, hasMineralVeins, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_quartz: { crystal: '#8B4CE6', crystalTip: '#D2A6FF', rock: '#4E5563', rockLight: '#6B7485', moss: '#4E9A4B', ore: '#D4A24C', glow: '#D56CFF' },
        aquamarine_ice: { crystal: '#2EB7E5', crystalTip: '#A6F0FF', rock: '#475361', rockLight: '#6A7B8C', moss: '#4D8F78', ore: '#B8C4D0', glow: '#00E5FF' },
        citrine_amber: { crystal: '#E58E26', crystalTip: '#FFE08A', rock: '#5A504B', rockLight: '#7A6E67', moss: '#6B9642', ore: '#D4A24C', glow: '#FF9E2C' },
        emerald_jade: { crystal: '#28A86B', crystalTip: '#9CF5C6', rock: '#46524D', rockLight: '#63736B', moss: '#56A846', ore: '#CFA355', glow: '#3CFFB0' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_quartz;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spireCount,
        hasMineralVeins,
        heroH: clusterHeight * S,
        rBase: 0.72 * S,
        plinthH: 0.22 * S,
        moundH: 0.34 * S,
        coreY: 0.28 * S,
        rCore: 0.13 * S,
        heroTipY: (0.24 + clusterHeight) * S
    });

    const matRock = makeMat('mat_cluster_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRockTrim = makeMat('mat_cluster_rock_trim', 'secondary_trim', {
        color: pal.rockLight, roughness: 0.84, metalness: 0.03,
        microKind: 'stone', weathering: 'subtle'
    });
    const matCrystal = makeMat('mat_crystal_main', 'primary_surface', {
        color: pal.crystal, roughness: 0.15, metalness: 0.14,
        clearcoat: 0.65, clearcoatRoughness: 0.12, surfaceFinish: 'glossy',
        aoMode: 'cool', aoBottom: 0.58, aoTop: 1.0
    });
    const matCrystalGlass = makeMat('mat_crystal_prism', 'glass_clear', {
        color: pal.crystalTip, roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.76, depthWrite: false,
        clearcoat: 0.80, clearcoatRoughness: 0.08
    });
    const matMoss = makeMat('mat_cluster_moss', 'secondary_trim', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, aoMode: 'warm'
    });
    const matOre = makeMat('mat_cluster_ore', 'metal_hardware', {
        color: pal.ore, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_crystal_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_quartz;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cluster_rock) matByName.mat_cluster_rock.color.set(p.rock);
        if (matByName.mat_cluster_rock_trim) matByName.mat_cluster_rock_trim.color.set(p.rockLight);
        if (matByName.mat_crystal_main) matByName.mat_crystal_main.color.set(p.crystal);
        if (matByName.mat_crystal_prism) matByName.mat_crystal_prism.color.set(p.crystalTip);
        if (matByName.mat_cluster_moss) matByName.mat_cluster_moss.color.set(p.moss);
        if (matByName.mat_cluster_ore) matByName.mat_cluster_ore.color.set(p.ore);
        if (matByName.mat_crystal_core_glow) {
            matByName.mat_crystal_core_glow.color.set(g);
            setDayEmissive(matByName.mat_crystal_core_glow, g, 0.24);
            setNightEmissive(matByName.mat_crystal_core_glow, g, 1.55);
        }
    });

    const rockNodes = [];
    const spireNodes = [];

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.rBase * 1.92, L.plinthH, L.rBase * 1.78, 0.06 * S, 2, 2.35, 0.86)));
    const plinthMesh = markNamedPart(makeMesh('rock_plinth_base', plinthGeo, matRock));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    rockNodes.push(plinthMesh);

    const moundGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], rx: 0.62 * S, ry: 0.22 * S, rz: 0.56 * S },
        { op: 'add', pos: [0.34 * S, 0.20 * S, 0.22 * S], rx: 0.34 * S, ry: 0.19 * S, rz: 0.32 * S },
        { op: 'add', pos: [-0.36 * S, 0.21 * S, -0.18 * S], rx: 0.36 * S, ry: 0.20 * S, rz: 0.34 * S },
        { op: 'add', pos: [-0.14 * S, 0.18 * S, 0.34 * S], rx: 0.30 * S, ry: 0.17 * S, rz: 0.28 * S },
        { op: 'add', pos: [0.22 * S, 0.19 * S, -0.30 * S], rx: 0.32 * S, ry: 0.18 * S, rz: 0.30 * S },
        { op: 'sub', pos: [0.02 * S, 0.44 * S, 0.04 * S], r: 0.16 * S }
    ], { resolution: 18, blend: 0.08 * S, noiseAmp: 0.022 * S, noiseFreq: 4.2, seed: 41 })));
    const moundMesh = markNamedPart(makeMesh('rock_matrix_mound', moundGeo, matRock));
    moundMesh.position.set(0, 0.02 * S, 0);
    animGroup.add(moundMesh);
    rockNodes.push(moundMesh);

    const boulderSpecs = [
        { name: 'rock_outcrop_fl', pos: [0.54 * S, 0.14 * S, 0.36 * S], r: 0.24 * S, sx: 1.25, sy: 0.72, sz: 1.05, ry: 0.45 },
        { name: 'rock_outcrop_br', pos: [-0.52 * S, 0.16 * S, -0.34 * S], r: 0.26 * S, sx: 1.15, sy: 0.78, sz: 1.20, ry: -0.62 },
        { name: 'rock_outcrop_bl', pos: [0.38 * S, 0.13 * S, -0.46 * S], r: 0.21 * S, sx: 1.20, sy: 0.68, sz: 0.96, ry: 1.15 }
    ];
    for (const bs of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bs.r, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: bs.sx, scaleY: bs.sy, scaleZ: bs.sz })));
        const bMesh = makeMesh(bs.name, bGeo, matRockTrim);
        bMesh.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
        bMesh.rotation.set((rand() - 0.5) * 0.08, bs.ry, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
        rockNodes.push(bMesh);
    }

    const ledgeSpecs = [
        { name: 'rock_shelf_front', pos: [-0.26 * S, 0.15 * S, 0.48 * S], w: 0.44 * S, h: 0.18 * S, d: 0.32 * S, ry: -0.32 },
        { name: 'rock_shelf_back', pos: [0.12 * S, 0.18 * S, -0.42 * S], w: 0.48 * S, h: 0.22 * S, d: 0.34 * S, ry: 0.26 }
    ];
    for (const ls of ledgeSpecs) {
        const lGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(ls.w, ls.h, ls.d, 0.035 * S, 1, 2.3, 0.84)));
        const lMesh = makeMesh(ls.name, lGeo, matRockTrim);
        lMesh.position.set(ls.pos[0], ls.pos[1], ls.pos[2]);
        lMesh.rotation.y = ls.ry;
        animGroup.add(lMesh);
        rockNodes.push(lMesh);
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const coreH = L.rCore * 2.4;
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -coreH * 0.35],
        [L.rCore * 0.85, -coreH * 0.10],
        [L.rCore, coreH * 0.22],
        [L.rCore * 0.65, coreH * 0.48],
        [0, coreH * 0.65]
    ], 6)));
    const coreMesh = markNamedPart(makeMesh('crystal_heart_core', coreGeo, matGlow));
    corePivot.add(coreMesh);

    const spireDefs = [
        { name: 'crystal_spire_hero', x: 0.05 * S, y: 0.22 * S, z: 0.03 * S, h: L.heroH, rBase: 0.20 * S, rx: 0.08, ry: 0.32, rz: -0.10, zSquash: 0.90 },
        { name: 'crystal_spire_twin', x: -0.22 * S, y: 0.20 * S, z: -0.16 * S, h: L.heroH * 0.82, rBase: 0.165 * S, rx: -0.16, ry: 1.12, rz: 0.22, zSquash: 0.88 },
        { name: 'crystal_spire_front_l', x: 0.28 * S, y: 0.18 * S, z: 0.20 * S, h: L.heroH * 0.66, rBase: 0.145 * S, rx: 0.26, ry: -0.58, rz: -0.28, zSquash: 0.92 },
        { name: 'crystal_spire_front_r', x: -0.26 * S, y: 0.17 * S, z: 0.24 * S, h: L.heroH * 0.56, rBase: 0.13 * S, rx: 0.30, ry: 0.84, rz: 0.24, zSquash: 0.86 },
        { name: 'crystal_spire_back_l', x: 0.26 * S, y: 0.19 * S, z: -0.22 * S, h: L.heroH * 0.62, rBase: 0.14 * S, rx: -0.28, ry: 2.15, rz: -0.24, zSquash: 0.90 },
        { name: 'crystal_spire_side_l', x: 0.42 * S, y: 0.14 * S, z: -0.02 * S, h: L.heroH * 0.48, rBase: 0.115 * S, rx: 0.06, ry: 1.48, rz: -0.44, zSquash: 0.88 },
        { name: 'crystal_spire_side_r', x: -0.40 * S, y: 0.15 * S, z: 0.02 * S, h: L.heroH * 0.50, rBase: 0.12 * S, rx: -0.08, ry: -1.32, rz: 0.42, zSquash: 0.90 },
        { name: 'crystal_spire_back_c', x: -0.04 * S, y: 0.18 * S, z: -0.34 * S, h: L.heroH * 0.54, rBase: 0.125 * S, rx: -0.36, ry: 0.52, rz: 0.08, zSquash: 0.86 },
        { name: 'crystal_spire_front_c', x: 0.02 * S, y: 0.15 * S, z: 0.36 * S, h: L.heroH * 0.42, rBase: 0.105 * S, rx: 0.40, ry: -0.24, rz: -0.06, zSquash: 0.92 }
    ];

    for (let i = 0; i < L.spireCount; i++) {
        const sp = spireDefs[i];
        const rMid = sp.rBase * 0.94;
        const rShoulder = sp.rBase * 0.78;
        const rNeck = sp.rBase * 0.42;
        const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.06 * S],
            [sp.rBase, 0.02 * sp.h],
            [rMid, 0.28 * sp.h],
            [rShoulder, 0.72 * sp.h],
            [rNeck, 0.88 * sp.h],
            [0, sp.h]
        ], 6, [1, 1, sp.zSquash])));
        const spMesh = i < 3 ? markNamedPart(makeMesh(sp.name, spireGeo, matCrystal)) : makeMesh(sp.name, spireGeo, matCrystal);
        spMesh.position.set(sp.x, sp.y, sp.z);
        spMesh.rotation.set(sp.rx, sp.ry, sp.rz);
        animGroup.add(spMesh);
        spireNodes.push(spMesh);
    }

    const prismBudDefs = [
        { name: 'crystal_prism_bud_1', x: 0.18 * S, y: 0.18 * S, z: 0.32 * S, h: 0.36 * S, r: 0.075 * S, rx: 0.46, ry: 0.35, rz: -0.24 },
        { name: 'crystal_prism_bud_2', x: -0.34 * S, y: 0.17 * S, z: -0.26 * S, h: 0.40 * S, r: 0.08 * S, rx: -0.38, ry: 1.40, rz: 0.36 },
        { name: 'crystal_prism_bud_3', x: 0.34 * S, y: 0.16 * S, z: -0.28 * S, h: 0.34 * S, r: 0.072 * S, rx: -0.44, ry: -0.82, rz: -0.38 }
    ];
    for (const pb of prismBudDefs) {
        const pbGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.04 * S],
            [pb.r, 0.04 * pb.h],
            [pb.r * 0.82, 0.68 * pb.h],
            [0, pb.h]
        ], 6)));
        const pbMesh = makeMesh(pb.name, pbGeo, matCrystalGlass, false);
        pbMesh.position.set(pb.x, pb.y, pb.z);
        pbMesh.rotation.set(pb.rx, pb.ry, pb.rz);
        animGroup.add(pbMesh);
    }

    const mossSpecs = [
        { name: 'moss_tuft_front', x: 0.36 * S, y: 0.22 * S, z: 0.40 * S, r: 0.12 * S, sx: 1.35, sy: 0.56, sz: 1.15 },
        { name: 'moss_tuft_left', x: -0.44 * S, y: 0.21 * S, z: 0.16 * S, r: 0.11 * S, sx: 1.25, sy: 0.54, sz: 1.10 },
        { name: 'moss_tuft_back', x: -0.18 * S, y: 0.22 * S, z: -0.42 * S, r: 0.13 * S, sx: 1.40, sy: 0.58, sz: 1.08 }
    ];
    for (const ms of mossSpecs) {
        const mGeo = makeSmoothBlob(ms.r, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz });
        const mMesh = makeMesh(ms.name, mGeo, matMoss);
        mMesh.position.set(ms.x, ms.y, ms.z);
        animGroup.add(mMesh);
    }

    const shardDefs = [
        { name: 'fallen_shard_front', x: -0.16 * S, y: 0.08 * S, z: 0.62 * S, h: 0.24 * S, r: 0.052 * S, rx: 1.44, ry: 0.55, rz: 0.12 },
        { name: 'fallen_shard_back', x: 0.30 * S, y: 0.07 * S, z: -0.58 * S, h: 0.22 * S, r: 0.048 * S, rx: -1.42, ry: -0.78, rz: -0.15 }
    ];
    for (const sh of shardDefs) {
        const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0],
            [sh.r, 0.15 * sh.h],
            [sh.r * 0.78, 0.72 * sh.h],
            [0, sh.h]
        ], 6)));
        const shMesh = makeMesh(sh.name, shGeo, matCrystal);
        shMesh.position.set(sh.x, sh.y, sh.z);
        shMesh.rotation.set(sh.rx, sh.ry, sh.rz);
        animGroup.add(shMesh);
    }

    if (L.hasMineralVeins) {
        const oreGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11 * S, 0.09 * S, 0.10 * S, 0.02 * S, 1, 2.2)));
        const oreSpecs = [
            { name: 'mineral_ore_1', x: 0.48 * S, y: 0.22 * S, z: 0.18 * S, ry: 0.42 },
            { name: 'mineral_ore_2', x: -0.46 * S, y: 0.24 * S, z: -0.14 * S, ry: -0.68 },
            { name: 'mineral_ore_3', x: 0.14 * S, y: 0.24 * S, z: -0.44 * S, ry: 1.05 },
            { name: 'mineral_ore_4', x: -0.12 * S, y: 0.20 * S, z: 0.48 * S, ry: -0.35 }
        ];
        for (const os of oreSpecs) {
            const oMesh = makeMesh(os.name, oreGeo, matOre);
            oMesh.position.set(os.x, os.y, os.z);
            oMesh.rotation.set(0.24, os.ry, -0.18);
            animGroup.add(oMesh);
        }
        oreGeo.dispose();

        const veinGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.02 * S],
            [0.038 * S, 0.03 * S],
            [0.028 * S, 0.13 * S],
            [0, 0.17 * S]
        ], 5)));
        const veinSpecs = [
            { name: 'glow_vein_1', x: 0.14 * S, y: 0.27 * S, z: 0.14 * S, rx: 0.42, rz: -0.36 },
            { name: 'glow_vein_2', x: -0.14 * S, y: 0.26 * S, z: 0.12 * S, rx: 0.38, rz: 0.40 },
            { name: 'glow_vein_3', x: 0.12 * S, y: 0.27 * S, z: -0.15 * S, rx: -0.40, rz: -0.34 },
            { name: 'glow_vein_4', x: -0.13 * S, y: 0.26 * S, z: -0.14 * S, rx: -0.36, rz: 0.38 }
        ];
        for (const vs of veinSpecs) {
            const vMesh = makeMesh(vs.name, veinGeo, matGlow);
            vMesh.position.set(vs.x, vs.y, vs.z);
            vMesh.rotation.set(vs.rx, 0.4, vs.rz);
            animGroup.add(vMesh);
        }
        veinGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.05 * S, L.heroTipY, 0.03 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(rockNodes, { name: 'col_crystal_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(spireNodes, { name: 'col_crystal_spires', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}