// Asset: amber_resin_boulder | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted split-basalt boulder oozing translucent golden amber resin, crystal shards, and ancient gnarled roots.

export const meta = {
    id: 'amber_resin_boulder',
    name: 'Amber Resin Boulder',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environment_scatter', 'resource_node', 'night_glow'],
    sceneTags: ['boulder', 'rock', 'amber', 'resin', 'crystal', 'nature', 'forest', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_honey', options: ['golden_honey', 'crimson_copal', 'emerald_sap'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boulderHeight: { type: 'number', group: 'proportion', default: 1.45, min: 1.1, max: 1.85, step: 0.15 },
        resinRichness: { type: 'select', group: 'structure', default: 'abundant', options: ['veined', 'abundant', 'overflowing'] },
        hasRootAndMoss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Honey Boulder',
            values: { colorway: 'golden_honey', accentColor: '', boulderHeight: 1.45, resinRichness: 'abundant', hasRootAndMoss: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Veined Outcrop',
            values: { colorway: 'golden_honey', accentColor: '', boulderHeight: 1.1, resinRichness: 'veined', hasRootAndMoss: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Ancient Crimson Copal',
            values: { colorway: 'crimson_copal', accentColor: '', boulderHeight: 1.85, resinRichness: 'overflowing', hasRootAndMoss: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Amber Heart',
            values: { colorway: 'golden_honey', accentColor: '#FF9E2C', boulderHeight: 1.55, resinRichness: 'overflowing', hasRootAndMoss: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Emerald Sapstone',
            values: { colorway: 'emerald_sap', accentColor: '#48E5A8', boulderHeight: 1.3, resinRichness: 'abundant', hasRootAndMoss: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['ancient_pine_stump', 'glowing_moss_arch', 'amber_crystal_cluster', 'forest_forager_cairn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeImplicitBlob, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_honey', 'crimson_copal', 'emerald_sap'], 'golden_honey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boulderHeight = clamp(options.boulderHeight, 1.1, 1.85, 1.45);
    const resinRichness = pick(options.resinRichness, ['veined', 'abundant', 'overflowing'], 'abundant');
    const hasRootAndMoss = options.hasRootAndMoss !== undefined ? Boolean(options.hasRootAndMoss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, boulderHeight, resinRichness, hasRootAndMoss, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        golden_honey: {
            stone: '#6B727D',
            stoneDark: '#4D545E',
            soil: '#5E4B3B',
            bark: '#6E4726',
            moss: '#56A846',
            resinGlass: '#F5A623',
            resinShard: '#E07B16',
            resinCore: '#FFB833',
            fossil: '#4A2511'
        },
        crimson_copal: {
            stone: '#665D68',
            stoneDark: '#49414C',
            soil: '#543F35',
            bark: '#5A3620',
            moss: '#6A943B',
            resinGlass: '#E64A2E',
            resinShard: '#B8291E',
            resinCore: '#FF6B3D',
            fossil: '#38160C'
        },
        emerald_sap: {
            stone: '#5E6D6E',
            stoneDark: '#435052',
            soil: '#4B4539',
            bark: '#56412E',
            moss: '#3E9B63',
            resinGlass: '#32C78E',
            resinShard: '#1D8F66',
            resinCore: '#52F2B3',
            fossil: '#18382B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_honey;
    const coreGlowHex = resolveHex(accentColor, pal.resinCore);
    const hRatio = boulderHeight / 1.45;

    const L = strictLayout({
        S,
        hRatio,
        moundW: 2.15 * S,
        moundH: 0.28 * S,
        moundD: 1.92 * S,
        rockH: boulderHeight * S,
        rockW: 1.48 * S,
        rockD: 1.32 * S,
        rockCenterY: 0.16 * S + boulderHeight * 0.44 * S,
        rockTopY: 0.16 * S + boulderHeight * 0.88 * S,
        rCore: 0.28 * S * Math.pow(hRatio, 0.35),
        rDome: 0.38 * S * Math.pow(hRatio, 0.35),
        domeCenterX: 0.16 * S,
        domeCenterY: 0.18 * S + boulderHeight * 0.46 * S,
        domeCenterZ: 0.24 * S,
        rRoot: 0.11 * S
    });

    const matStone = makeMat('mat_boulder_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.03,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm',
        aoBottom: 0.62,
        aoTop: 1.0
    });
    const matStoneDark = makeMat('mat_boulder_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.90,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle',
        aoMode: 'warm',
        aoBottom: 0.56,
        aoTop: 0.98
    });
    const matSoil = makeMat('mat_boulder_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.92,
        metalness: 0.01,
        microKind: 'cork',
        aoMode: 'warm',
        aoBottom: 0.52,
        aoTop: 0.95
    });
    const matBark = makeMat('mat_boulder_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'bark',
        aoMode: 'warm',
        aoBottom: 0.58,
        aoTop: 1.0
    });
    const matMoss = makeMat('mat_moss_cushion', 'primary_surface', {
        color: pal.moss,
        roughness: 0.84,
        metalness: 0.02,
        aoMode: 'warm',
        aoBottom: 0.65,
        aoTop: 1.04
    });
    const matResinShard = makeMat('mat_amber_crystal', 'secondary_trim', {
        color: pal.resinShard,
        roughness: 0.16,
        metalness: 0.16,
        clearcoat: 0.85,
        clearcoatRoughness: 0.10,
        emissive: coreGlowHex,
        emissiveIntensity: nightMode ? 0.32 : 0.05,
        dayEmissive: coreGlowHex,
        dayEmissiveIntensity: 0.05,
        nightEmissive: coreGlowHex,
        nightEmissiveIntensity: 0.32,
        nightUseAccent: true
    });
    const matResinGlass = makeMat('mat_amber_dome', 'glass_clear', {
        color: pal.resinGlass,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.76,
        side: THREE.FrontSide,
        depthWrite: false,
        transparentLayer: 'outer',
        clearcoat: 0.95,
        clearcoatRoughness: 0.06,
        emissive: coreGlowHex,
        emissiveIntensity: nightMode ? 0.24 : 0.04,
        dayEmissive: coreGlowHex,
        dayEmissiveIntensity: 0.04,
        nightEmissive: coreGlowHex,
        nightEmissiveIntensity: 0.24,
        nightUseAccent: true
    });
    const matResinCore = makeMat('mat_amber_core', 'emissive_core', {
        color: coreGlowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: coreGlowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: coreGlowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: coreGlowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matFossil = makeMat('mat_amber_fossil', 'organic_skin', {
        color: pal.fossil,
        roughness: 0.44,
        metalness: 0.06
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256,
        seed: 41,
        baseColor: '#2E6F40',
        tipColor: pal.moss
    });
    const matFern = makeMat('mat_boulder_fern', 'primary_surface', {
        color: '#FFFFFF',
        map: fernTex,
        alphaTest: 0.35,
        side: THREE.DoubleSide,
        roughness: 0.76,
        metalness: 0.02,
        aoBottom: 0.48,
        aoTop: 1.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_honey;
        const g = rHex(applied.accentColor, p.resinCore);
        if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.stone);
        if (matByName.mat_boulder_stone_dark) matByName.mat_boulder_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_boulder_soil) matByName.mat_boulder_soil.color.set(p.soil);
        if (matByName.mat_boulder_bark) matByName.mat_boulder_bark.color.set(p.bark);
        if (matByName.mat_moss_cushion) matByName.mat_moss_cushion.color.set(p.moss);
        if (matByName.mat_amber_fossil) matByName.mat_amber_fossil.color.set(p.fossil);
        if (matByName.mat_amber_crystal) {
            matByName.mat_amber_crystal.color.set(p.resinShard);
            setDayEmissive(matByName.mat_amber_crystal, g, 0.05);
            setNightEmissive(matByName.mat_amber_crystal, g, 0.32);
        }
        if (matByName.mat_amber_dome) {
            matByName.mat_amber_dome.color.set(p.resinGlass);
            setDayEmissive(matByName.mat_amber_dome, g, 0.04);
            setNightEmissive(matByName.mat_amber_dome, g, 0.24);
        }
        if (matByName.mat_amber_core) {
            matByName.mat_amber_core.color.set(g);
            setDayEmissive(matByName.mat_amber_core, g, 0.28);
            setNightEmissive(matByName.mat_amber_core, g, 1.55);
        }
    });

    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.moundW * 0.50, 0],
        [L.moundW * 0.48, L.moundH * 0.42],
        [L.moundW * 0.38, L.moundH * 0.85],
        [L.moundW * 0.20, L.moundH],
        [0, L.moundH * 1.02]
    ], 18, [1.0, 1.0, L.moundD / L.moundW]);
    const earthMound = markNamedPart(makeMesh('boulder_earth_mound', moundGeo, matSoil));
    earthMound.position.set(0, 0, 0);
    animGroup.add(earthMound);

    const heroRockRaw = makeImplicitBlob([
        { op: 'add', pos: [-0.08 * S, 0.0 * S, -0.06 * S], rx: 0.68 * S, ry: 0.64 * S * L.hRatio, rz: 0.60 * S, k: 0.22 },
        { op: 'add', pos: [-0.34 * S, -0.18 * S * L.hRatio, 0.14 * S], rx: 0.42 * S, ry: 0.40 * S * L.hRatio, rz: 0.44 * S, k: 0.20 },
        { op: 'add', pos: [0.30 * S, -0.22 * S * L.hRatio, -0.14 * S], rx: 0.44 * S, ry: 0.42 * S * L.hRatio, rz: 0.42 * S, k: 0.20 },
        { op: 'add', pos: [-0.05 * S, 0.34 * S * L.hRatio, -0.10 * S], rx: 0.48 * S, ry: 0.36 * S * L.hRatio, rz: 0.44 * S, k: 0.18 },
        { op: 'sub', pos: [0.24 * S, 0.06 * S * L.hRatio, 0.30 * S], rx: 0.32 * S, ry: 0.34 * S * L.hRatio, rz: 0.30 * S, k: 0.14 },
        { op: 'sub', pos: [-0.28 * S, 0.16 * S * L.hRatio, -0.32 * S], rx: 0.22 * S, ry: 0.26 * S * L.hRatio, rz: 0.22 * S, k: 0.12 }
    ], { resolution: 20, blend: 0.16, noiseAmp: 0.032 * S, noiseFreq: 2.3, creaseAO: 0.35, seed: 19 });
    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(heroRockRaw, true), 0.14, 0.26);
    const heroRock = markNamedPart(makeMesh('boulder_hero_rock', heroRockGeo, matStone));
    heroRock.position.set(0, L.rockCenterY, 0);
    animGroup.add(heroRock);

    const flankLGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.36 * S, {
        wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.1, scaleX: 1.18, scaleY: 0.88 * L.hRatio, scaleZ: 1.05, seed: 31
    }), true), 0.13);
    const flankL = markNamedPart(makeMesh('boulder_flank_l', flankLGeo, matStoneDark));
    flankL.position.set(-0.62 * S, L.moundH + 0.18 * S * L.hRatio, 0.32 * S);
    flankL.rotation.set(0.08, 0.45, 0.16);
    animGroup.add(flankL);

    const flankRGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.32 * S, {
        wSeg: 9, hSeg: 7, amp: 0.15, freq: 2.3, scaleX: 1.12, scaleY: 0.82 * L.hRatio, scaleZ: 1.16, seed: 47
    }), true), 0.13);
    const flankR = markNamedPart(makeMesh('boulder_flank_r', flankRGeo, matStoneDark));
    flankR.position.set(0.64 * S, L.moundH + 0.14 * S * L.hRatio, -0.18 * S);
    flankR.rotation.set(-0.06, -0.52, -0.14);
    animGroup.add(flankR);

    const rearGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.42 * S, {
        wSeg: 10, hSeg: 8, amp: 0.13, freq: 2.0, scaleX: 1.24, scaleY: 1.02 * L.hRatio, scaleZ: 0.92, seed: 63
    }), true), 0.13);
    const rearButtress = markNamedPart(makeMesh('boulder_rear_buttress', rearGeo, matStone));
    rearButtress.position.set(-0.18 * S, L.moundH + 0.30 * S * L.hRatio, -0.54 * S);
    rearButtress.rotation.set(-0.14, 0.22, 0.06);
    animGroup.add(rearButtress);

    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, {
        wSeg: 7, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.1, seed: 71
    }), true), 0.10);
    for (const [pi, px, pz, ps, pyaw] of [
        [1, -0.34 * S, 0.72 * S, 1.05, 0.4],
        [2, 0.56 * S, 0.54 * S, 0.88, -0.8],
        [3, 0.28 * S, -0.74 * S, 1.15, 1.2],
        [4, -0.76 * S, -0.26 * S, 0.92, -0.3]
    ]) {
        const peb = makeMesh(`boulder_pebble_${pi}`, pebbleGeo, pi % 2 === 0 ? matStone : matStoneDark);
        peb.position.set(px, L.moundH * 0.62, pz);
        peb.scale.setScalar(ps);
        peb.rotation.set((rand() - 0.5) * 0.12, pyaw, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const coreGeo = makeSmoothBlob(L.rCore * 0.76, {
        wSeg: 12, hSeg: 10, amp: 0.09, freq: 2.2, scaleX: 1.05, scaleY: 1.16, scaleZ: 0.96, seed: 83
    });
    const amberCore = markNamedPart(makeMesh('amber_resin_inner_core', coreGeo, matResinCore, false));
    amberCore.position.set(L.domeCenterX - 0.05 * S, L.domeCenterY - 0.02 * S, L.domeCenterZ - 0.05 * S);
    animGroup.add(amberCore);

    const domeGeo = makeSmoothBlob(L.rDome, {
        wSeg: 16, hSeg: 12, amp: 0.08, freq: 1.8, scaleX: 1.08, scaleY: 1.14, scaleZ: 1.02, seed: 97
    });
    const amberDome = markNamedPart(makeMesh('amber_resin_dome', domeGeo, matResinGlass, false));
    amberDome.position.set(L.domeCenterX, L.domeCenterY, L.domeCenterZ);
    amberDome.rotation.set(0.18, 0.32, -0.12);
    animGroup.add(amberDome);

    const fossilStalkGeo = makeTaperedTube([
        [L.domeCenterX - 0.04 * S, L.domeCenterY - 0.03 * S, L.domeCenterZ - 0.03 * S],
        [L.domeCenterX + 0.06 * S, L.domeCenterY + 0.02 * S, L.domeCenterZ + 0.09 * S],
        [L.domeCenterX + 0.09 * S, L.domeCenterY + 0.08 * S, L.domeCenterZ + 0.15 * S]
    ], [0.022 * S, 0.016 * S, 0.010 * S], 8, 6);
    const fossilStalk = makeMesh('amber_fossil_stem', fossilStalkGeo, matFossil, false);
    const fossilBodyGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.036 * S, -0.025 * S],
        [0.044 * S, 0.010 * S],
        [0.028 * S, 0.042 * S],
        [0, 0.058 * S]
    ], 8, [1.0, 1.0, 0.65]);
    const fossilBody = markNamedPart(makeMesh('amber_fossil_inclusion', fossilBodyGeo, matFossil, false));
    fossilBody.position.set(L.domeCenterX + 0.09 * S, L.domeCenterY + 0.08 * S, L.domeCenterZ + 0.15 * S);
    fossilBody.rotation.set(0.55, 0.42, -0.35);
    animGroup.add(fossilStalk, fossilBody);

    const rearAmberGeo = makeSmoothBlob(0.22 * S, {
        wSeg: 12, hSeg: 10, amp: 0.10, scaleX: 1.15, scaleY: 1.05, scaleZ: 0.92, seed: 109
    });
    const rearAmberPod = markNamedPart(makeMesh('amber_rear_pocket', rearAmberGeo, matResinGlass, false));
    rearAmberPod.position.set(-0.24 * S, L.rockCenterY + 0.14 * S * L.hRatio, -0.36 * S);
    const rearCoreMesh = makeMesh('amber_rear_core', makeSmoothBlob(0.13 * S, { wSeg: 10, hSeg: 8, amp: 0.08, seed: 113 }), matResinCore, false);
    rearCoreMesh.position.set(-0.22 * S, L.rockCenterY + 0.13 * S * L.hRatio, -0.32 * S);
    animGroup.add(rearAmberPod, rearCoreMesh);

    const shardTemplate = (rShard, hShard) => bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [rShard * 0.92, 0.04 * hShard],
        [rShard, 0.62 * hShard],
        [rShard * 0.65, 0.84 * hShard],
        [0, hShard]
    ], 6), true), 0.16, 0.22);

    const shardConfigs = [
        { name: 'amber_crystal_crest', r: 0.11 * S, h: 0.46 * S * L.hRatio, pos: [0.34 * S, L.domeCenterY + 0.14 * S, 0.22 * S], rot: [0.34, 0.25, -0.58] },
        { name: 'amber_crystal_crown', r: 0.09 * S, h: 0.38 * S * L.hRatio, pos: [0.06 * S, L.rockTopY - 0.16 * S, 0.16 * S], rot: [0.22, -0.30, -0.18] },
        { name: 'amber_crystal_rear', r: 0.10 * S, h: 0.40 * S * L.hRatio, pos: [-0.30 * S, L.rockCenterY + 0.22 * S * L.hRatio, -0.34 * S], rot: [-0.46, 0.35, 0.42] }
    ];
    if (resinRichness !== 'veined') {
        shardConfigs.push(
            { name: 'amber_crystal_flank_r', r: 0.085 * S, h: 0.34 * S, pos: [0.54 * S, L.moundH + 0.28 * S, 0.12 * S], rot: [0.18, 0.12, -0.82] },
            { name: 'amber_crystal_front_low', r: 0.075 * S, h: 0.28 * S, pos: [-0.14 * S, L.moundH + 0.24 * S, 0.54 * S], rot: [0.72, -0.18, 0.22] }
        );
    }
    if (resinRichness === 'overflowing') {
        shardConfigs.push(
            { name: 'amber_crystal_spire_top', r: 0.115 * S, h: 0.52 * S * L.hRatio, pos: [0.18 * S, L.rockTopY - 0.10 * S, -0.08 * S], rot: [-0.16, 0.40, -0.26] },
            { name: 'amber_crystal_rear_r', r: 0.08 * S, h: 0.32 * S, pos: [0.42 * S, L.moundH + 0.32 * S, -0.44 * S], rot: [-0.62, -0.25, -0.45] }
        );
    }
    for (const sc of shardConfigs) {
        const g = shardTemplate(sc.r, sc.h);
        const m = markNamedPart(makeMesh(sc.name, g, matResinShard));
        m.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
        m.rotation.set(sc.rot[0], sc.rot[1], sc.rot[2]);
        animGroup.add(m);
    }

    if (resinRichness !== 'veined') {
        const dripFrontGeo = makeTaperedTube([
            [L.domeCenterX + 0.04 * S, L.domeCenterY - 0.14 * S, L.domeCenterZ + 0.20 * S],
            [L.domeCenterX + 0.10 * S, L.domeCenterY - 0.34 * S, L.domeCenterZ + 0.32 * S],
            [L.domeCenterX + 0.16 * S, L.moundH + 0.02 * S, L.domeCenterZ + 0.38 * S]
        ], [0.09 * S, 0.068 * S, 0.11 * S], 12, 10);
        const dripFront = markNamedPart(makeMesh('amber_drip_front', dripFrontGeo, matResinShard));
        animGroup.add(dripFront);

        const puddleGeo = makeLatheProfile([
            [0, 0],
            [0.34 * S, 0],
            [0.33 * S, 0.035 * S],
            [0.24 * S, 0.058 * S],
            [0, 0.068 * S]
        ], 16, [1.18, 1.0, 0.92]);
        const resinPuddle = markNamedPart(makeMesh('amber_base_puddle', puddleGeo, matResinShard));
        resinPuddle.position.set(L.domeCenterX + 0.18 * S, L.moundH - 0.03 * S, L.domeCenterZ + 0.38 * S);
        animGroup.add(resinPuddle);
    }

    if (resinRichness === 'overflowing') {
        const dripSideGeo = makeTaperedTube([
            [0.36 * S, L.domeCenterY + 0.02 * S, 0.06 * S],
            [0.48 * S, L.domeCenterY - 0.24 * S, 0.10 * S],
            [0.54 * S, L.moundH + 0.02 * S, 0.18 * S]
        ], [0.075 * S, 0.055 * S, 0.088 * S], 10, 8);
        const dripBackGeo = makeTaperedTube([
            [-0.24 * S, L.rockCenterY + 0.06 * S * L.hRatio, -0.38 * S],
            [-0.32 * S, L.moundH + 0.24 * S, -0.52 * S],
            [-0.36 * S, L.moundH + 0.01 * S, -0.56 * S]
        ], [0.068 * S, 0.050 * S, 0.082 * S], 10, 8);
        animGroup.add(
            makeMesh('amber_drip_side', dripSideGeo, matResinShard),
            makeMesh('amber_drip_back', dripBackGeo, matResinShard)
        );

        const dropGeo = makeLatheProfile([
            [0, 0],
            [0.052 * S, 0.012 * S],
            [0.066 * S, 0.058 * S],
            [0.044 * S, 0.115 * S],
            [0, 0.165 * S]
        ], 10);
        for (const [di, dx, dy, dz] of [
            [1, L.domeCenterX + 0.34 * S, L.moundH - 0.01 * S, L.domeCenterZ + 0.44 * S],
            [2, L.domeCenterX - 0.04 * S, L.moundH - 0.01 * S, L.domeCenterZ + 0.50 * S]
        ]) {
            const drop = makeMesh(`amber_globule_${di}`, dropGeo, matResinGlass, false);
            drop.position.set(dx, dy, dz);
            animGroup.add(drop);
        }
        dropGeo.dispose();
    }

    if (hasRootAndMoss) {
        const rootMainGeo = makeTaperedTube([
            [-0.78 * S, L.moundH * 0.45, -0.34 * S],
            [-0.64 * S, L.moundH + 0.32 * S * L.hRatio, -0.26 * S],
            [-0.46 * S, L.rockCenterY + 0.24 * S * L.hRatio, -0.06 * S],
            [-0.22 * S, L.rockTopY - 0.12 * S, 0.04 * S],
            [-0.08 * S, L.rockTopY - 0.20 * S, -0.18 * S]
        ], [L.rRoot * 1.15, L.rRoot * 0.96, L.rRoot * 0.82, L.rRoot * 0.62, L.rRoot * 0.36], 16, 10);
        const rootMain = markNamedPart(makeMesh('boulder_root_wrap_main', rootMainGeo, matBark));
        animGroup.add(rootMain);

        const rootForkGeo = makeTaperedTube([
            [-0.56 * S, L.moundH + 0.42 * S * L.hRatio, -0.14 * S],
            [-0.58 * S, L.moundH + 0.28 * S * L.hRatio, 0.14 * S],
            [-0.52 * S, L.moundH * 0.55, 0.46 * S]
        ], [L.rRoot * 0.72, L.rRoot * 0.54, L.rRoot * 0.32], 12, 8);
        const rootFork = markNamedPart(makeMesh('boulder_root_wrap_fork', rootForkGeo, matBark));
        animGroup.add(rootFork);

        const mossSpecs = [
            { name: 'moss_cushion_crown', r: 0.26 * S, sx: 1.35, sy: 0.56, sz: 1.12, pos: [-0.18 * S, L.rockTopY - 0.06 * S, -0.08 * S], rot: [0.08, 0.35, 0.16] },
            { name: 'moss_cushion_flank_l', r: 0.22 * S, sx: 1.28, sy: 0.52, sz: 1.05, pos: [-0.58 * S, L.moundH + 0.38 * S * L.hRatio, 0.28 * S], rot: [0.14, -0.40, 0.24] },
            { name: 'moss_cushion_rear', r: 0.24 * S, sx: 1.32, sy: 0.54, sz: 1.10, pos: [0.16 * S, L.moundH + 0.48 * S * L.hRatio, -0.44 * S], rot: [-0.22, 0.20, -0.15] },
            { name: 'moss_cushion_base_r', r: 0.18 * S, sx: 1.25, sy: 0.48, sz: 1.18, pos: [0.68 * S, L.moundH + 0.08 * S, 0.24 * S], rot: [0.06, 0.75, -0.10] }
        ];
        for (const ms of mossSpecs) {
            const mg = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: Math.round(ms.r * 500) });
            const mm = markNamedPart(makeMesh(ms.name, mg, matMoss));
            mm.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
            mm.rotation.set(ms.rot[0], ms.rot[1], ms.rot[2]);
            animGroup.add(mm);
        }

        const fern1 = makeGroundFoliageClump('boulder_fern_front_l', matFern, { blades: 6, width: 0.20 * S, height: 0.34 * S, tiltDeg: 38 });
        fern1.position.set(-0.68 * S, L.moundH * 0.65, 0.56 * S);
        fern1.rotation.y = 0.5;
        const fern2 = makeGroundFoliageClump('boulder_fern_rear_r', matFern, { blades: 5, width: 0.18 * S, height: 0.30 * S, tiltDeg: 36 });
        fern2.position.set(0.58 * S, L.moundH * 0.65, -0.56 * S);
        fern2.rotation.y = -2.1;
        animGroup.add(fern1, fern2);
    }

    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [-0.06 * S, L.rockTopY, -0.04 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0.16 * S, L.moundH * 0.5, L.moundD * 0.52], [0, 0, 0], { accepts: ['vfx_impact', 'pickup'] });

    addAutoCollider([earthMound, heroRock], { name: 'col_boulder_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([flankL, flankR, rearButtress], { name: 'col_boulder_flanks', type: 'box', parentNode: animGroup, layer: 'terrain' });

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