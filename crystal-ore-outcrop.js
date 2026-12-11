// Asset: crystal_ore_outcrop | Pack: nature | OpenPoly3D V1.0 Recipe
// Faceted crystal spire cluster erupting from chiseled basalt strata with metallic ore veins & optional mining gear.
export const meta = {
    id: 'crystal_ore_outcrop',
    name: 'Crystal Ore Outcrop',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_node', 'crystal_glow', 'equippable_sockets'],
    sceneTags: ['crystal', 'ore', 'outcrop', 'rock', 'mineral', 'mining', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_quartz', options: ['amethyst_quartz', 'cobalt_aether', 'emerald_jade', 'amber_citrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        outcropHeight: { type: 'number', group: 'proportion', default: 1.45, min: 1.0, max: 1.9, step: 0.15 },
        clusterDensity: { type: 'select', group: 'structure', default: 'rich', options: ['sparse', 'standard', 'rich'] },
        hasMiningGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amethyst Rich Vein', values: { colorway: 'amethyst_quartz', accentColor: '', outcropHeight: 1.45, clusterDensity: 'rich', hasMiningGear: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Jade Minor Node', values: { colorway: 'emerald_jade', accentColor: '', outcropHeight: 1.0, clusterDensity: 'sparse', hasMiningGear: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Aether Spire', values: { colorway: 'cobalt_aether', accentColor: '', outcropHeight: 1.9, clusterDensity: 'rich', hasMiningGear: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Aether Seam', values: { colorway: 'cobalt_aether', accentColor: '#00E5FF', outcropHeight: 1.6, clusterDensity: 'standard', hasMiningGear: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Untouched Citrine Crag', values: { colorway: 'amber_citrine', accentColor: '#FF9E2C', outcropHeight: 1.3, clusterDensity: 'standard', hasMiningGear: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mining_ore_cart', 'glowing_crystal_lantern', 'dwarven_forge_anvil', 'mossy_cave_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_quartz', 'cobalt_aether', 'emerald_jade', 'amber_citrine'], 'amethyst_quartz');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const outcropHeight = clamp(options.outcropHeight, 1.0, 1.9, 1.45);
    const clusterDensity = pick(options.clusterDensity, ['sparse', 'standard', 'rich'], 'rich');
    const hasMiningGear = options.hasMiningGear !== undefined ? Boolean(options.hasMiningGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, outcropHeight, clusterDensity, hasMiningGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_quartz: { rock: '#5A606E', shale: '#747C8C', moss: '#4C8E46', crystal: '#9B5DE5', glow: '#D980FA', ore: '#D4A24C', wood: '#8B5A34' },
        cobalt_aether: { rock: '#4D5869', shale: '#68768B', moss: '#3B7F6E', crystal: '#2F80ED', glow: '#00E5FF', ore: '#B8C4D0', wood: '#7D5432' },
        emerald_jade: { rock: '#565E5A', shale: '#707B75', moss: '#56A846', crystal: '#2ECC71', glow: '#55FFC2', ore: '#D4A24C', wood: '#8E6238' },
        amber_citrine: { rock: '#635B54', shale: '#7E746B', moss: '#6B8E3D', crystal: '#F39C12', glow: '#FFBE3B', ore: '#E0B052', wood: '#7A4B2A' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_quartz;
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthR: 1.08 * S,
        plinthH: 0.24 * S,
        rockH: 0.68 * S,
        spireH: outcropHeight * S,
        rSpireMain: 0.21 * S,
        coreY: 0.56 * S,
        densityLevel: clusterDensity === 'rich' ? 3 : (clusterDensity === 'standard' ? 2 : 1),
        hasMiningGear: hasMiningGear ? 1 : 0
    });

    const matBasalt = makeMat('mat_outcrop_basalt', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matShale = makeMat('mat_outcrop_shale', 'stone_mineral', {
        color: pal.shale, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_outcrop_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.01
    });
    const matCrystal = makeMat('mat_crystal_body', 'primary_surface', {
        color: crystalHex, roughness: 0.14, metalness: 0.18, hdrMetalness: 0.36,
        clearcoat: 0.85, clearcoatRoughness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.38 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.38, nightUseAccent: true
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.16] });

    const matOre = makeMat('mat_ore_vein', 'metal_hardware', {
        color: pal.ore, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_mining_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWood = makeMat('mat_mining_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_quartz;
        const cHex = rHex(applied.accentColor, p.crystal);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_outcrop_basalt) matByName.mat_outcrop_basalt.color.set(p.rock);
        if (matByName.mat_outcrop_shale) matByName.mat_outcrop_shale.color.set(p.shale);
        if (matByName.mat_outcrop_moss) matByName.mat_outcrop_moss.color.set(p.moss);
        if (matByName.mat_ore_vein) matByName.mat_ore_vein.color.set(p.ore);
        if (matByName.mat_mining_wood) matByName.mat_mining_wood.color.set(p.wood);
        if (matByName.mat_crystal_body) {
            matByName.mat_crystal_body.color.set(cHex);
            setDayEmissive(matByName.mat_crystal_body, gHex, 0.08);
            setNightEmissive(matByName.mat_crystal_body, gHex, 0.38);
        }
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(gHex);
            setDayEmissive(matByName.mat_crystal_core, gHex, 0.28);
            setNightEmissive(matByName.mat_crystal_core, gHex, 1.55);
        }
    });

    const makeCrystalShardGeo = (rBase, height, tipFrac, sides = 6) => {
        const hShaft = height * (1 - tipFrac);
        const raw = makeLatheProfile([
            [0, 0],
            [rBase * 0.88, 0.01 * S],
            [rBase, hShaft * 0.36],
            [rBase * 0.92, hShaft],
            [rBase * 0.42, hShaft + (height - hShaft) * 0.58],
            [0, height]
        ], sides, [1.0, 1.0, 0.88]);
        return bakeConvexEdgeHighlight(makeFaceted(raw, true), 0.22);
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.plinthR, 0.01 * S],
        [L.plinthR * 0.96, L.plinthH * 0.65],
        [L.plinthR * 0.82, L.plinthH],
        [0, L.plinthH + 0.02 * S]
    ], 9, [1.06, 1.0, 0.94]), true), 0.12);
    const plinthMesh = markNamedPart(makeMesh('outcrop_base_plinth', plinthGeo, matBasalt));
    plinthMesh.position.set(0, 0, 0);
    animGroup.add(plinthMesh);

    const ridgeBlobRaw = makeImplicitBlob([
        { op: 'add', a: [-0.28 * S, 0.30 * S, -0.10 * S], b: [0.32 * S, 0.42 * S, 0.08 * S], r: 0.44 * S },
        { op: 'add', a: [-0.08 * S, 0.36 * S, 0.28 * S], b: [0.16 * S, 0.50 * S, -0.28 * S], r: 0.36 * S },
        { op: 'add', pos: [0.02 * S, 0.58 * S, -0.06 * S], r: 0.34 * S },
        { op: 'sub', pos: [0.38 * S, 0.56 * S, 0.24 * S], r: 0.20 * S },
        { op: 'sub', pos: [-0.36 * S, 0.48 * S, -0.26 * S], r: 0.18 * S }
    ], { resolution: 22, blend: 0.14 * S, noiseAmp: 0.03 * S, noiseFreq: 3.4, seed: 42 });
    const ridgeGeo = bakeConvexEdgeHighlight(makeFaceted(ridgeBlobRaw, true), 0.16);
    const ridgeMesh = markNamedPart(makeMesh('outcrop_core_crag', ridgeGeo, matBasalt));
    ridgeMesh.position.set(0, 0.04 * S, 0);
    animGroup.add(ridgeMesh);

    const buttressSpecs = [
        { name: 'rock_buttress_fl', pos: [-0.54 * S, 0.26 * S, 0.34 * S], r: 0.32 * S, sx: 1.15, sy: 0.85, sz: 0.95, ry: 0.45, mat: matShale },
        { name: 'rock_buttress_fr', pos: [0.56 * S, 0.24 * S, 0.30 * S], r: 0.30 * S, sx: 1.05, sy: 0.80, sz: 1.12, ry: -0.62, mat: matBasalt },
        { name: 'rock_buttress_rear', pos: [0.18 * S, 0.32 * S, -0.54 * S], r: 0.36 * S, sx: 1.28, sy: 0.96, sz: 0.88, ry: 0.22, mat: matShale },
        { name: 'rock_buttress_bl', pos: [-0.52 * S, 0.28 * S, -0.38 * S], r: 0.29 * S, sx: 1.08, sy: 0.88, sz: 1.02, ry: 1.12, mat: matBasalt }
    ];
    for (const b of buttressSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: Math.floor(rand() * 999)
        }), true), 0.14);
        const bm = makeMesh(b.name, bGeo, b.mat);
        bm.position.set(b.pos[0], b.pos[1], b.pos[2]);
        bm.rotation.set((rand() - 0.5) * 0.08, b.ry, (rand() - 0.5) * 0.08);
        animGroup.add(bm);
    }

    const geodeCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.44 * S, 0.02 * S],
        [0.48 * S, 0.14 * S],
        [0.36 * S, 0.24 * S],
        [0, 0.20 * S]
    ], 7, [1.12, 1.0, 0.95]), true), 0.15);
    const geodeCollar = markNamedPart(makeMesh('outcrop_geode_collar', geodeCollarGeo, matShale));
    geodeCollar.position.set(0.02 * S, 0.52 * S, -0.02 * S);
    animGroup.add(geodeCollar);

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0.02 * S, L.coreY, 0.04 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const heartGeo = makeCrystalShardGeo(0.11 * S, 0.34 * S, 0.34, 6);
    const heartMesh = markNamedPart(makeMesh('crystal_energy_heart', heartGeo, matCore, false));
    heartMesh.position.set(0, 0.02 * S, 0.14 * S);
    heartMesh.rotation.set(0.28, 0.15, -0.08);
    corePivot.add(heartMesh);

    const heroSpires = [
        { name: 'crystal_spire_hero', pos: [0.02 * S, 0.48 * S, -0.04 * S], r: L.rSpireMain, h: L.spireH, tip: 0.28, rot: [0.08, 0.25, -0.11], sides: 6 },
        { name: 'crystal_spire_shoulder_l', pos: [-0.22 * S, 0.44 * S, 0.06 * S], r: L.rSpireMain * 0.78, h: L.spireH * 0.74, tip: 0.30, rot: [0.16, 0.95, 0.34], sides: 6 },
        { name: 'crystal_spire_rear_r', pos: [0.22 * S, 0.46 * S, -0.22 * S], r: L.rSpireMain * 0.72, h: L.spireH * 0.66, tip: 0.32, rot: [-0.28, -0.55, -0.26], sides: 5 }
    ];
    for (const sp of heroSpires) {
        const sGeo = makeCrystalShardGeo(sp.r, sp.h, sp.tip, sp.sides);
        const sm = markNamedPart(makeMesh(sp.name, sGeo, matCrystal));
        sm.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        sm.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        animGroup.add(sm);
    }

    const secondaryShards = [
        { name: 'crystal_shard_front_r', pos: [0.26 * S, 0.36 * S, 0.22 * S], r: 0.11 * S, h: L.spireH * 0.48, rot: [0.42, -0.35, -0.32], minLvl: 1 },
        { name: 'crystal_shard_side_l', pos: [-0.42 * S, 0.32 * S, -0.08 * S], r: 0.10 * S, h: L.spireH * 0.44, rot: [-0.14, 1.35, 0.56], minLvl: 1 },
        { name: 'crystal_shard_rear_l', pos: [-0.18 * S, 0.40 * S, -0.34 * S], r: 0.11 * S, h: L.spireH * 0.50, rot: [-0.46, 0.40, 0.24], minLvl: 1 },
        { name: 'crystal_shard_front_l', pos: [-0.14 * S, 0.30 * S, 0.38 * S], r: 0.095 * S, h: L.spireH * 0.40, rot: [0.54, 0.20, 0.18], minLvl: 2 },
        { name: 'crystal_shard_mid_r', pos: [0.44 * S, 0.30 * S, -0.04 * S], r: 0.095 * S, h: L.spireH * 0.42, rot: [0.06, -0.90, -0.58], minLvl: 2 },
        { name: 'crystal_shard_crown_back', pos: [0.04 * S, 0.46 * S, -0.30 * S], r: 0.085 * S, h: L.spireH * 0.46, rot: [-0.34, 0.85, -0.06], minLvl: 2 },
        { name: 'crystal_shard_low_fl', pos: [-0.52 * S, 0.22 * S, 0.22 * S], r: 0.075 * S, h: L.spireH * 0.30, rot: [0.40, 0.72, 0.58], minLvl: 3 },
        { name: 'crystal_shard_low_fr', pos: [0.50 * S, 0.20 * S, 0.28 * S], r: 0.072 * S, h: L.spireH * 0.28, rot: [0.48, -0.60, -0.44], minLvl: 3 },
        { name: 'crystal_shard_low_br', pos: [0.38 * S, 0.24 * S, -0.42 * S], r: 0.080 * S, h: L.spireH * 0.34, rot: [-0.52, -0.35, -0.38], minLvl: 3 },
        { name: 'crystal_shard_low_bl', pos: [-0.46 * S, 0.22 * S, -0.34 * S], r: 0.074 * S, h: L.spireH * 0.31, rot: [-0.42, 1.15, 0.48], minLvl: 3 }
    ];
    for (const sh of secondaryShards) {
        if (L.densityLevel < sh.minLvl) continue;
        const shGeo = makeCrystalShardGeo(sh.r, sh.h, 0.33, 5);
        const sm = makeMesh(sh.name, shGeo, matCrystal);
        sm.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
        sm.rotation.set(sh.rot[0], sh.rot[1], sh.rot[2]);
        animGroup.add(sm);
    }

    const veinSpecs = [
        { name: 'ore_vein_front', pos: [0.06 * S, 0.30 * S, 0.44 * S], dims: [0.22 * S, 0.14 * S, 0.14 * S], rot: [0.18, 0.22, -0.14] },
        { name: 'ore_vein_right', pos: [0.52 * S, 0.34 * S, 0.04 * S], dims: [0.16 * S, 0.15 * S, 0.24 * S], rot: [-0.12, 0.40, 0.22] },
        { name: 'ore_vein_back', pos: [-0.12 * S, 0.36 * S, -0.50 * S], dims: [0.26 * S, 0.14 * S, 0.16 * S], rot: [-0.20, -0.18, 0.15] },
        { name: 'ore_vein_left', pos: [-0.48 * S, 0.34 * S, -0.18 * S], dims: [0.16 * S, 0.13 * S, 0.20 * S], rot: [0.14, 0.35, -0.24] }
    ];
    for (const v of veinSpecs) {
        const vGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(v.dims[0], v.dims[1], v.dims[2], 0.025 * S, 1, 2.3), true), 0.18);
        const vm = makeMesh(v.name, vGeo, matOre);
        vm.position.set(v.pos[0], v.pos[1], v.pos[2]);
        vm.rotation.set(v.rot[0], v.rot[1], v.rot[2]);
        animGroup.add(vm);
    }

    const mossGeo = makeSmoothBlob(0.18 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 77 });
    for (const [mi, mx, my, mz, ms] of [
        [1, -0.62 * S, 0.21 * S, 0.10 * S, 1.05],
        [2, 0.42 * S, 0.22 * S, -0.44 * S, 0.92],
        [3, -0.22 * S, 0.22 * S, 0.58 * S, 0.88]
    ]) {
        const mm = makeMesh(`outcrop_moss_${mi}`, mossGeo, matMoss);
        mm.position.set(mx, my, mz);
        mm.scale.set(ms, ms, ms);
        mm.rotation.y = mi * 1.1;
        animGroup.add(mm);
    }
    mossGeo.dispose();

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.08 * S, { wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 19 }), true), 0.12);
    for (const [pi, px, pz, ps] of [
        [1, 0.72 * S, 0.42 * S, 1.1],
        [2, -0.74 * S, -0.22 * S, 0.95],
        [3, 0.34 * S, 0.74 * S, 0.85],
        [4, -0.38 * S, -0.70 * S, 1.05]
    ]) {
        const pm = makeMesh(`scatter_pebble_${pi}`, pebbleGeo, matShale);
        pm.position.set(px, 0.14 * S, pz);
        pm.scale.set(ps, ps, ps);
        pm.rotation.set(0.1 * pi, pi * 0.9, -0.08 * pi);
        animGroup.add(pm);
    }
    pebbleGeo.dispose();

    if (hasMiningGear) {
        const pickOrigin = [0.46 * S, 0.48 * S, 0.24 * S];
        const handleGeo = makeTaperedTube([
            [pickOrigin[0], pickOrigin[1], pickOrigin[2]],
            [pickOrigin[0] + 0.16 * S, pickOrigin[1] + 0.24 * S, pickOrigin[2] + 0.10 * S],
            [pickOrigin[0] + 0.34 * S, pickOrigin[1] + 0.48 * S, pickOrigin[2] + 0.20 * S]
        ], [0.026 * S, 0.023 * S, 0.028 * S], 10, 8);
        const pickHandle = markNamedPart(makeMesh('miner_pickaxe_handle', handleGeo, matWood));
        animGroup.add(pickHandle);

        const pickHeadPts = [
            [-0.24 * S, -0.03 * S],
            [-0.10 * S, 0.04 * S],
            [0.0, 0.055 * S],
            [0.10 * S, 0.04 * S],
            [0.24 * S, -0.04 * S],
            [0.10 * S, -0.015 * S],
            [0.0, -0.02 * S],
            [-0.10 * S, -0.01 * S]
        ];
        const pickHeadGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pickHeadPts, 0.055 * S, 0.012 * S, { cornerRadius: 0.008 * S }), 0.18);
        const pickHead = markNamedPart(makeMesh('miner_pickaxe_head', pickHeadGeo, matIron));
        pickHead.position.set(pickOrigin[0] + 0.02 * S, pickOrigin[1] + 0.02 * S, pickOrigin[2] + 0.01 * S);
        pickHead.rotation.set(0.22, -0.45, -0.62);
        animGroup.add(pickHead);

        const stakeX = -0.62 * S, stakeZ = 0.46 * S;
        const stakeMesh = markNamedPart(makeMesh('survey_stake_post', makeRoundedBox(0.08 * S, 0.72 * S, 0.08 * S, 0.016 * S, 2, 2.4), matWood));
        stakeMesh.position.set(stakeX, 0.18 * S + 0.36 * S, stakeZ);
        stakeMesh.rotation.set(0.04, 0.25, -0.05);
        animGroup.add(stakeMesh);

        const hookStart = [stakeX, 0.78 * S, stakeZ];
        const hookEnd = [stakeX - 0.14 * S, 0.80 * S, stakeZ + 0.14 * S];
        makeStrutBetween('survey_lantern_arm', hookStart, hookEnd, 0.016 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanternCenter = [hookEnd[0], hookEnd[1] - 0.15 * S, hookEnd[2]];
        makeStrutBetween('survey_lantern_bail', hookEnd, [lanternCenter[0], lanternCenter[1] + 0.09 * S, lanternCenter[2]], 0.010 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCapGeo = makeLatheProfile([
            [0, 0],
            [0.085 * S, 0.01 * S],
            [0.068 * S, 0.055 * S],
            [0.032 * S, 0.085 * S],
            [0, 0.095 * S]
        ], 10);
        const lanCap = makeMesh('survey_lantern_cap', lanCapGeo, matOre);
        lanCap.position.set(lanternCenter[0], lanternCenter[1] + 0.05 * S, lanternCenter[2]);
        const lanBase = makeMesh('survey_lantern_base', makeRoundedBox(0.14 * S, 0.045 * S, 0.14 * S, 0.012 * S, 1, 2.4), matOre);
        lanBase.position.set(lanternCenter[0], lanternCenter[1] - 0.075 * S, lanternCenter[2]);
        const lanCore = makeMesh('survey_lantern_glow', makeLatheProfile([
            [0, -0.055 * S],
            [0.052 * S, -0.045 * S],
            [0.058 * S, 0.0],
            [0.050 * S, 0.050 * S],
            [0, 0.055 * S]
        ], 10), matCore, false);
        lanCore.position.set(lanternCenter[0], lanternCenter[1], lanternCenter[2]);
        animGroup.add(lanCap, lanBase, lanCore);

        for (let ci = 0; ci < 3; ci++) {
            const ang = ci * (Math.PI * 2 / 3) + 0.4;
            const rCage = 0.066 * S;
            makeStrutBetween(`survey_lantern_bar_${ci + 1}`, [
                lanternCenter[0] + Math.cos(ang) * rCage, lanternCenter[1] - 0.065 * S, lanternCenter[2] + Math.sin(ang) * rCage
            ], [
                lanternCenter[0] + Math.cos(ang) * rCage, lanternCenter[1] + 0.06 * S, lanternCenter[2] + Math.sin(ang) * rCage
            ], 0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S });
        }

        const plaqueMesh = markNamedPart(makeMesh('survey_claim_plaque', makeRoundedBox(0.24 * S, 0.16 * S, 0.036 * S, 0.008 * S, 1, 2.5), matWood));
        plaqueMesh.position.set(stakeX + 0.02 * S, 0.56 * S, stakeZ + 0.052 * S);
        plaqueMesh.rotation.set(0.04, 0.25, -0.05);
        animGroup.add(plaqueMesh);

        const tagDecalMat = makeCanvasDecal('mat_survey_claim_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#E8D8B8';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#5A3A22';
            ctx2d.lineWidth = 18;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = crystalHex;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.22, h * 0.24);
            ctx2d.lineTo(w * 0.30, h * 0.46);
            ctx2d.lineTo(w * 0.22, h * 0.76);
            ctx2d.lineTo(w * 0.14, h * 0.46);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#2B2118';
            ctx2d.font = 'bold 64px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('VEIN-A1', w * 0.36, h * 0.42, w * 0.56);
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.fillStyle = '#7A4B2A';
            ctx2d.fillText('HIGH ORE', w * 0.36, h * 0.68, w * 0.56);
        }, { width: 512, height: 340, roughness: 0.58, metalness: 0.04, transparent: false });
        mountSurfaceDecal('survey_claim_badge', plaqueMesh, tagDecalMat, [0.21 * S, 0.135 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    addSocket('front_entry', animGroup, [0, 0.04 * S, L.plinthR + 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.02 * S, 0.48 * S + L.spireH + 0.06 * S, -0.04 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('core_fx', corePivot, [0, 0.18 * S, 0.16 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, ridgeMesh], { name: 'col_outcrop_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_outcrop_spires', type: 'capsule', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}