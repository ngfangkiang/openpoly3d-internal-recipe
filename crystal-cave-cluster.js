// Asset: crystal_cave_cluster | Pack: nature | OpenPoly3D V1.0 Recipe
// Stylized crystal cave diorama cluster with chiseled basalt bedrock, faceted hexagonal spires,
// bioluminescent cave mushrooms, and an asymmetric miner's lantern stake.

export const meta = {
    id: 'crystal_cave_cluster',
    name: 'Crystal Cave Cluster',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'bioluminescent_glow', 'equippable_sockets'],
    sceneTags: ['crystal', 'cave', 'cluster', 'geode', 'rock', 'mineral', 'nature', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_cavern', options: ['amethyst_cavern', 'azure_grotto', 'emerald_geode', 'amber_citrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crystalHeight: { type: 'number', group: 'proportion', default: 1.55, min: 1.15, max: 2.05, step: 0.15 },
        clusterTier: { type: 'select', group: 'structure', default: 'rich', options: ['minimal', 'rich', 'overgrown'] },
        hasLanternAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Cavern',
            values: { colorway: 'amethyst_cavern', accentColor: '', crystalHeight: 1.55, clusterTier: 'rich', hasLanternAndMushrooms: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Azure Pocket',
            values: { colorway: 'azure_grotto', accentColor: '', crystalHeight: 1.15, clusterTier: 'minimal', hasLanternAndMushrooms: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Overgrown Emerald Spire',
            values: { colorway: 'emerald_geode', accentColor: '', crystalHeight: 2.05, clusterTier: 'overgrown', hasLanternAndMushrooms: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Grotto',
            values: { colorway: 'amethyst_cavern', accentColor: '#00E5FF', crystalHeight: 1.7, clusterTier: 'rich', hasLanternAndMushrooms: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Citrine Monolith Cluster',
            values: { colorway: 'amber_citrine', accentColor: '#FF9E2C', crystalHeight: 1.85, clusterTier: 'overgrown', hasLanternAndMushrooms: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['bioluminescent_cave_mushrooms', 'stalagmite_rock_arch', 'cave_miner_lantern_post', 'glowing_geode_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_cavern', 'azure_grotto', 'emerald_geode', 'amber_citrine'], 'amethyst_cavern');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crystalHeight = clamp(options.crystalHeight, 1.15, 2.05, 1.55);
    const clusterTier = pick(options.clusterTier, ['minimal', 'rich', 'overgrown'], 'rich');
    const hasLanternAndMushrooms = options.hasLanternAndMushrooms !== undefined ? Boolean(options.hasLanternAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, crystalHeight, clusterTier, hasLanternAndMushrooms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_cavern: {
            slate: '#494E5C', stoneLight: '#6A7182', moss: '#3B7D58',
            crystalMain: '#8A4FFF', crystalSub: '#C06CFF', coreGlow: '#FF4FD8',
            mushCap: '#9D5CFF', mushStem: '#EBDCCB'
        },
        azure_grotto: {
            slate: '#424E5E', stoneLight: '#637387', moss: '#34836E',
            crystalMain: '#2E9BFF', crystalSub: '#6FD4FF', coreGlow: '#00E5FF',
            mushCap: '#38B6FF', mushStem: '#E8E4D8'
        },
        emerald_geode: {
            slate: '#454F4D', stoneLight: '#667570', moss: '#4C9648',
            crystalMain: '#28B872', crystalSub: '#6BE6A0', coreGlow: '#42FF9E',
            mushCap: '#3AD186', mushStem: '#EFE4D0'
        },
        amber_citrine: {
            slate: '#544B48', stoneLight: '#7A6C64', moss: '#6B8242',
            crystalMain: '#F29A2E', crystalSub: '#FFD06B', coreGlow: '#FF9E2C',
            mushCap: '#FF7B3B', mushStem: '#F2E5D2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_cavern;
    const glowHex = resolveHex(accentColor, pal.coreGlow);

    const L = strictLayout({
        S,
        plinthR: 1.24 * S,
        plinthH: 0.22 * S,
        rockH: 0.62 * S,
        heroH: crystalHeight * S,
        rHero: 0.23 * S,
        rSec: 0.145 * S,
        rShard: 0.088 * S,
        isRich: clusterTier === 'rich' || clusterTier === 'overgrown' ? 1 : 0,
        isOvergrown: clusterTier === 'overgrown' ? 1 : 0
    });

    const matSlate = makeMat('mat_cave_slate', 'stone_mineral', {
        color: pal.slate, roughness: 0.90, metalness: 0.03,
        weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.50, aoTop: 1.0
    });
    const matStoneLight = makeMat('mat_cave_stone_light', 'secondary_trim', {
        color: pal.stoneLight, roughness: 0.86, metalness: 0.02, microKind: 'stone', aoBottom: 0.56
    });
    const matMoss = makeMat('mat_cave_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02, aoBottom: 0.58
    });
    const matCrystalMain = makeMat('mat_crystal_body', 'primary_surface', {
        color: pal.crystalMain, roughness: 0.14, metalness: 0.18, hdrMetalness: 0.36,
        clearcoat: 0.85, clearcoatRoughness: 0.10,
        emissive: pal.crystalMain, emissiveIntensity: nightMode ? 0.24 : 0.06,
        dayEmissive: pal.crystalMain, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.crystalMain, nightEmissiveIntensity: 0.24
    });
    const matCrystalSub = makeMat('mat_crystal_accent', 'secondary_trim', {
        color: pal.crystalSub, roughness: 0.16, metalness: 0.15, hdrMetalness: 0.32,
        clearcoat: 0.80, clearcoatRoughness: 0.12,
        emissive: pal.crystalSub, emissiveIntensity: nightMode ? 0.22 : 0.05,
        dayEmissive: pal.crystalSub, dayEmissiveIntensity: 0.05,
        nightEmissive: pal.crystalSub, nightEmissiveIntensity: 0.22
    });
    const matCrystalCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48, nightUseAccent: true
    });
    const matIron = makeMat('mat_cave_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cave_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matMushCap = makeMat('mat_mushroom_cap', 'organic_skin', {
        color: pal.mushCap, roughness: 0.42, metalness: 0.04,
        emissive: pal.mushCap, emissiveIntensity: nightMode ? 0.32 : 0.04,
        dayEmissive: pal.mushCap, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.mushCap, nightEmissiveIntensity: 0.32
    });
    const matMushStem = makeMat('mat_mushroom_stem', 'wood_natural', {
        color: pal.mushStem, roughness: 0.72, metalness: 0.02
    });

    registerMaterialEffect(matCrystalCore, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_cavern;
        const g = rHex(applied.accentColor, p.coreGlow);
        if (matByName.mat_cave_slate) matByName.mat_cave_slate.color.set(p.slate);
        if (matByName.mat_cave_stone_light) matByName.mat_cave_stone_light.color.set(p.stoneLight);
        if (matByName.mat_cave_moss) matByName.mat_cave_moss.color.set(p.moss);
        if (matByName.mat_crystal_body) {
            matByName.mat_crystal_body.color.set(p.crystalMain);
            setDayEmissive(matByName.mat_crystal_body, p.crystalMain, 0.06);
            setNightEmissive(matByName.mat_crystal_body, p.crystalMain, 0.24);
        }
        if (matByName.mat_crystal_accent) {
            matByName.mat_crystal_accent.color.set(p.crystalSub);
            setDayEmissive(matByName.mat_crystal_accent, p.crystalSub, 0.05);
            setNightEmissive(matByName.mat_crystal_accent, p.crystalSub, 0.22);
        }
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(g);
            setDayEmissive(matByName.mat_crystal_core, g, 0.32);
            setNightEmissive(matByName.mat_crystal_core, g, 1.48);
        }
        if (matByName.mat_mushroom_cap) {
            matByName.mat_mushroom_cap.color.set(p.mushCap);
            setDayEmissive(matByName.mat_mushroom_cap, p.mushCap, 0.04);
            setNightEmissive(matByName.mat_mushroom_cap, p.mushCap, 0.32);
        }
        if (matByName.mat_mushroom_stem) matByName.mat_mushroom_stem.color.set(p.mushStem);
    });

    const makeCrystalGeo = (height, rBase, bulge = 1.10, tipFrac = 0.24, sides = 6) => {
        const pairs = [
            [0, 0],
            [rBase * 0.84, 0],
            [rBase * bulge, height * 0.34],
            [rBase * 0.95, height * (1 - tipFrac)],
            [rBase * 0.30, height * (1 - tipFrac * 0.32)],
            [0, height]
        ];
        return bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pairs, sides)), 0.18);
    };

    const plinthPts = [];
    const plinthSides = 8;
    for (let i = 0; i < plinthSides; i++) {
        const ang = (i / plinthSides) * Math.PI * 2 + 0.22;
        const rJitter = L.plinthR * (0.93 + 0.11 * Math.sin(i * 2.1 + 0.6));
        plinthPts.push([Math.cos(ang) * rJitter, Math.sin(ang) * rJitter]);
    }
    const plinthGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(plinthPts, L.plinthH, 0.045 * S, { axis: 'y', cornerRadius: 0.10 * S, bevelSegments: 2 }),
        0.10
    );
    const plinthMesh = markNamedPart(makeMesh('cave_bedrock_plinth', plinthGeo, matSlate));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const bedrockGeo = bakeConvexEdgeHighlight(
        makeFaceted(
            makeImplicitBlob([
                { op: 'add', pos: [0, 0.28 * S, -0.06 * S], r: [0.76 * S, 0.44 * S, 0.72 * S] },
                { op: 'add', pos: [-0.46 * S, 0.20 * S, 0.12 * S], r: [0.46 * S, 0.34 * S, 0.44 * S] },
                { op: 'add', pos: [0.44 * S, 0.24 * S, -0.14 * S], r: [0.48 * S, 0.38 * S, 0.46 * S] },
                { op: 'add', pos: [0.06 * S, 0.22 * S, -0.46 * S], r: [0.54 * S, 0.36 * S, 0.42 * S] },
                { op: 'add', pos: [0.22 * S, 0.14 * S, 0.40 * S], r: [0.40 * S, 0.24 * S, 0.38 * S] },
                { op: 'sub', pos: [-0.14 * S, 0.46 * S, 0.42 * S], r: 0.24 * S, k: 0.08 * S },
                { op: 'sub', pos: [0.36 * S, 0.44 * S, 0.32 * S], r: 0.20 * S, k: 0.08 * S }
            ], { resolution: 18, blend: 0.16 * S, noiseAmp: 0.025 * S, noiseFreq: 3.4, seed: 19 })
        ),
        0.14
    );
    const bedrockMesh = markNamedPart(makeMesh('cave_bedrock_mound', bedrockGeo, matSlate));
    bedrockMesh.position.set(0, L.plinthH * 0.65, 0);
    animGroup.add(bedrockMesh);

    const ledgeSpecs = [
        { name: 'cave_strata_rear', pts: [[-0.58 * S, -0.34 * S], [0.52 * S, -0.30 * S], [0.64 * S, 0.12 * S], [0.18 * S, 0.36 * S], [-0.44 * S, 0.28 * S]], h: 0.22 * S, pos: [-0.06 * S, L.plinthH + 0.14 * S, -0.44 * S], rotY: 0.15 },
        { name: 'cave_strata_right', pts: [[-0.36 * S, -0.28 * S], [0.38 * S, -0.24 * S], [0.42 * S, 0.18 * S], [-0.08 * S, 0.32 * S], [-0.34 * S, 0.14 * S]], h: 0.18 * S, pos: [0.56 * S, L.plinthH + 0.10 * S, 0.12 * S], rotY: -0.32 },
        { name: 'cave_strata_left', pts: [[-0.34 * S, -0.24 * S], [0.32 * S, -0.28 * S], [0.36 * S, 0.16 * S], [-0.18 * S, 0.26 * S]], h: 0.16 * S, pos: [-0.58 * S, L.plinthH + 0.09 * S, 0.18 * S], rotY: 0.42 }
    ];
    for (const lg of ledgeSpecs) {
        const lgGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(lg.pts, lg.h, 0.028 * S, { axis: 'y', cornerRadius: 0.05 * S, bevelSegments: 2 }),
            0.12
        );
        const lgMesh = makeMesh(lg.name, lgGeo, matStoneLight);
        lgMesh.position.set(lg.pos[0], lg.pos[1], lg.pos[2]);
        lgMesh.rotation.y = lg.rotY;
        animGroup.add(lgMesh);
    }

    const mossSpecs = [
        { name: 'cave_moss_front', r: 0.22 * S, sx: 1.45, sy: 0.42, sz: 1.12, pos: [-0.22 * S, L.plinthH + 0.20 * S, 0.56 * S], ry: 0.3 },
        { name: 'cave_moss_rear', r: 0.26 * S, sx: 1.55, sy: 0.46, sz: 1.05, pos: [0.20 * S, L.plinthH + 0.28 * S, -0.58 * S], ry: -0.4 },
        { name: 'cave_moss_left', r: 0.20 * S, sx: 1.30, sy: 0.40, sz: 1.20, pos: [-0.66 * S, L.plinthH + 0.18 * S, -0.14 * S], ry: 0.8 }
    ];
    for (const ms of mossSpecs) {
        const mGeo = makeSmoothBlob(ms.r, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz });
        const mMesh = makeMesh(ms.name, mGeo, matMoss);
        mMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        mMesh.rotation.y = ms.ry;
        animGroup.add(mMesh);
    }

    const heroCrystalGeo = makeCrystalGeo(L.heroH, L.rHero, 1.12, 0.23, 6);
    const heroSpire = markNamedPart(makeMesh('crystal_spire_hero', heroCrystalGeo, matCrystalMain));
    heroSpire.position.set(-0.04 * S, L.plinthH + 0.14 * S, -0.06 * S);
    heroSpire.rotation.set(-0.08, 0.28, 0.09);
    animGroup.add(heroSpire);

    const secSpireSpecs = [
        { name: 'crystal_spire_fl', h: L.heroH * 0.72, r: L.rSec * 1.04, sides: 6, mat: matCrystalSub, pos: [-0.34 * S, L.plinthH + 0.12 * S, 0.20 * S], rot: [0.24, 0.52, 0.34] },
        { name: 'crystal_spire_fr', h: L.heroH * 0.66, r: L.rSec * 0.98, sides: 6, mat: matCrystalMain, pos: [0.30 * S, L.plinthH + 0.14 * S, 0.16 * S], rot: [0.22, -0.44, -0.32] },
        { name: 'crystal_spire_bl', h: L.heroH * 0.78, r: L.rSec * 1.08, sides: 7, mat: matCrystalMain, pos: [-0.30 * S, L.plinthH + 0.18 * S, -0.28 * S], rot: [-0.26, 0.85, 0.28] },
        { name: 'crystal_spire_br', h: L.heroH * 0.62, r: L.rSec * 0.94, sides: 5, mat: matCrystalSub, pos: [0.34 * S, L.plinthH + 0.16 * S, -0.30 * S], rot: [-0.24, -0.68, -0.34] }
    ];
    for (const sp of secSpireSpecs) {
        const spMesh = markNamedPart(makeMesh(sp.name, makeCrystalGeo(sp.h, sp.r, 1.08, 0.25, sp.sides), sp.mat));
        spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
        spMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
        animGroup.add(spMesh);
    }

    const coreShardSpecs = [
        { name: 'crystal_core_heart', h: L.heroH * 0.42, r: L.rShard * 0.92, pos: [0.06 * S, L.plinthH + 0.22 * S, 0.16 * S], rot: [0.28, 0.18, -0.10] },
        { name: 'crystal_core_left', h: L.heroH * 0.34, r: L.rShard * 0.78, pos: [-0.18 * S, L.plinthH + 0.20 * S, 0.06 * S], rot: [0.16, 0.62, 0.26] },
        { name: 'crystal_core_rear', h: L.heroH * 0.36, r: L.rShard * 0.82, pos: [0.04 * S, L.plinthH + 0.24 * S, -0.24 * S], rot: [-0.28, -0.35, 0.08] }
    ];
    for (const cs of coreShardSpecs) {
        const csMesh = markNamedPart(makeMesh(cs.name, makeCrystalGeo(cs.h, cs.r, 1.06, 0.28, 6), matCrystalCore));
        csMesh.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
        csMesh.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
        animGroup.add(csMesh);
    }

    if (L.isRich) {
        const richSpireSpecs = [
            { name: 'crystal_shard_rich_fl', h: L.heroH * 0.44, r: L.rShard * 1.05, sides: 6, mat: matCrystalMain, pos: [-0.56 * S, L.plinthH + 0.10 * S, 0.36 * S], rot: [0.42, 0.32, 0.48] },
            { name: 'crystal_shard_rich_fr', h: L.heroH * 0.40, r: L.rShard * 1.0, sides: 5, mat: matCrystalSub, pos: [0.48 * S, L.plinthH + 0.12 * S, 0.38 * S], rot: [0.46, -0.25, -0.44] },
            { name: 'crystal_shard_rich_bl', h: L.heroH * 0.48, r: L.rShard * 1.08, sides: 6, mat: matCrystalSub, pos: [-0.58 * S, L.plinthH + 0.14 * S, -0.42 * S], rot: [-0.44, 0.72, 0.46] },
            { name: 'crystal_shard_rich_br', h: L.heroH * 0.42, r: L.rShard * 0.96, sides: 6, mat: matCrystalMain, pos: [0.56 * S, L.plinthH + 0.14 * S, -0.46 * S], rot: [-0.46, -0.60, -0.42] }
        ];
        for (const sp of richSpireSpecs) {
            const spMesh = makeMesh(sp.name, makeCrystalGeo(sp.h, sp.r, 1.06, 0.26, sp.sides), sp.mat);
            spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            spMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
            animGroup.add(spMesh);
        }

        const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05 })), 0.12);
        for (const [ci, cx, cz, ry] of [
            [1, 0.24 * S, 0.78 * S, 0.4],
            [2, -0.34 * S, -0.76 * S, -0.7],
            [3, 0.78 * S, -0.24 * S, 1.1]
        ]) {
            const cb = makeMesh(`cave_cobble_${ci}`, cobbleGeo, matStoneLight);
            cb.position.set(cx, L.plinthH + 0.08 * S, cz);
            cb.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
            animGroup.add(cb);
        }
        cobbleGeo.dispose();
    }

    if (L.isOvergrown) {
        const overSpecs = [
            { name: 'crystal_over_crown_l', h: L.heroH * 0.86, r: L.rSec * 0.92, sides: 6, mat: matCrystalSub, pos: [-0.22 * S, L.plinthH + 0.18 * S, -0.02 * S], rot: [-0.04, 0.92, 0.22] },
            { name: 'crystal_over_crown_r', h: L.heroH * 0.54, r: L.rShard * 1.12, sides: 7, mat: matCrystalMain, pos: [0.68 * S, L.plinthH + 0.10 * S, -0.06 * S], rot: [0.10, -0.52, -0.58] },
            { name: 'crystal_over_rear_tall', h: L.heroH * 0.68, r: L.rSec * 0.88, sides: 6, mat: matCrystalMain, pos: [0.02 * S, L.plinthH + 0.18 * S, -0.56 * S], rot: [-0.42, 0.15, 0.06] },
            { name: 'crystal_over_front_low', h: L.heroH * 0.34, r: L.rShard * 0.92, sides: 5, mat: matCrystalCore, pos: [0.14 * S, L.plinthH + 0.12 * S, 0.54 * S], rot: [0.56, 0.22, -0.18] }
        ];
        for (const sp of overSpecs) {
            const spMesh = makeMesh(sp.name, makeCrystalGeo(sp.h, sp.r, 1.10, 0.24, sp.sides), sp.mat);
            spMesh.position.set(sp.pos[0], sp.pos[1], sp.pos[2]);
            spMesh.rotation.set(sp.rot[0], sp.rot[1], sp.rot[2]);
            animGroup.add(spMesh);
        }
    }

    const tabletMesh = markNamedPart(makeMesh(
        'cave_survey_tablet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.42 * S, 0.16 * S, 0.032 * S, 2, 2.5, 0.90), 0.12),
        matStoneLight
    ));
    tabletMesh.position.set(-0.08 * S, L.plinthH + 0.20 * S, 0.68 * S);
    tabletMesh.rotation.set(-0.14, 0.12, 0.03);
    animGroup.add(tabletMesh);

    const runeDecalMat = makeCanvasDecal('mat_cave_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: '#3A4150', primaryColor: pal.crystalSub, accentColor: glowHex
        });
    }, {
        width: 512, height: 512, roughness: 0.34, metalness: 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('cave_tablet_sigil', tabletMesh, runeDecalMat, [0.28 * S, 0.30 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    if (hasLanternAndMushrooms) {
        const stakeBase = [0.68 * S, L.plinthH + 0.08 * S, 0.32 * S];
        const stakeTop = [0.76 * S, L.plinthH + 0.96 * S, 0.42 * S];
        const stakeTip = [0.58 * S, L.plinthH + 0.94 * S, 0.56 * S];
        makeStrutBetween('lantern_stake_post', stakeBase, stakeTop, [0.034 * S, 0.024 * S], matIron, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween('lantern_stake_arm', [0.75 * S, L.plinthH + 0.92 * S, 0.41 * S], stakeTip, [0.024 * S, 0.018 * S], matIron, { parent: animGroup, embed: 0.02 * S });

        const stakeCollar = makeMesh('lantern_stake_collar', makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.02 * S, 1, 2.5), matBrass);
        stakeCollar.position.set(stakeBase[0], stakeBase[1] + 0.04 * S, stakeBase[2]);
        animGroup.add(stakeCollar);

        const lanX = stakeTip[0], lanZ = stakeTip[2];
        const lanTopY = stakeTip[1] - 0.11 * S;
        makeStrutBetween('lantern_chain_link', stakeTip, [lanX, lanTopY, lanZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCapGeo = makeLatheProfile([[0, 0], [0.115 * S, 0], [0.095 * S, 0.055 * S], [0.038 * S, 0.095 * S], [0, 0.105 * S]], 8);
        const lanCap = markNamedPart(makeMesh('cave_lantern_cap', bakeConvexEdgeHighlight(lanCapGeo, 0.12), matBrass));
        lanCap.position.set(lanX, lanTopY - 0.095 * S, lanZ);
        animGroup.add(lanCap);

        const lanCoreH = 0.16 * S;
        const lanCoreY = lanTopY - 0.095 * S - lanCoreH * 0.5;
        const lanCore = markNamedPart(makeMesh('cave_lantern_core', makeRoundedBox(0.12 * S, lanCoreH, 0.12 * S, 0.03 * S, 2, 2.4), matCrystalCore, false));
        lanCore.position.set(lanX, lanCoreY, lanZ);
        animGroup.add(lanCore);

        const lanBase = makeMesh('cave_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.055 * S, 0.18 * S, 0.018 * S, 2, 2.5)), matIron);
        lanBase.position.set(lanX, lanCoreY - lanCoreH * 0.5 - 0.02 * S, lanZ);
        animGroup.add(lanBase);

        for (let b = 0; b < 4; b++) {
            const ba = (b / 4) * Math.PI * 2 + Math.PI * 0.25;
            const bx = lanX + Math.cos(ba) * 0.08 * S;
            const bz = lanZ + Math.sin(ba) * 0.08 * S;
            makeStrutBetween(
                `cave_lantern_bar_${b + 1}`,
                [bx, lanCoreY - lanCoreH * 0.5 - 0.01 * S, bz],
                [bx, lanTopY - 0.09 * S, bz],
                0.009 * S,
                matIron,
                { parent: animGroup, embed: 0.012 * S }
            );
        }

        const mushSpecs = [
            { id: 1, x: -0.64 * S, y: L.plinthH + 0.12 * S, z: 0.44 * S, h: 0.28 * S, rCap: 0.14 * S, leanX: -0.05 * S, leanZ: 0.04 * S },
            { id: 2, x: -0.46 * S, y: L.plinthH + 0.10 * S, z: 0.60 * S, h: 0.20 * S, rCap: 0.105 * S, leanX: 0.03 * S, leanZ: 0.04 * S },
            { id: 3, x: -0.78 * S, y: L.plinthH + 0.08 * S, z: 0.24 * S, h: 0.16 * S, rCap: 0.088 * S, leanX: -0.04 * S, leanZ: -0.02 * S }
        ];
        for (const m of mushSpecs) {
            const stemPts = [
                [m.x, m.y - 0.04 * S, m.z],
                [m.x + m.leanX * 0.55, m.y + m.h * 0.52, m.z + m.leanZ * 0.55],
                [m.x + m.leanX, m.y + m.h, m.z + m.leanZ]
            ];
            const stemGeo = makeTaperedTube(stemPts, [m.rCap * 0.34, m.rCap * 0.22, m.rCap * 0.26], 8, 8);
            animGroup.add(makeMesh(`cave_mushroom_stem_${m.id}`, stemGeo, matMushStem));

            const capGeo = makeLatheProfile([
                [0, 0],
                [m.rCap * 0.88, -0.01 * S],
                [m.rCap, 0.025 * S],
                [m.rCap * 0.76, m.rCap * 0.58],
                [m.rCap * 0.32, m.rCap * 0.82],
                [0, m.rCap * 0.88]
            ], 12);
            const capMesh = markNamedPart(makeMesh(`cave_mushroom_cap_${m.id}`, capGeo, matMushCap));
            capMesh.position.set(m.x + m.leanX, m.y + m.h - 0.015 * S, m.z + m.leanZ);
            capMesh.rotation.set(m.leanZ * 1.4, 0, -m.leanX * 1.4);
            animGroup.add(capMesh);

            const gillGeo = makeLatheProfile([
                [0, 0],
                [m.rCap * 0.74, 0],
                [m.rCap * 0.72, 0.018 * S],
                [0, 0.024 * S]
            ], 10);
            const gillMesh = makeMesh(`cave_mushroom_gill_${m.id}`, gillGeo, matCrystalCore, false);
            gillMesh.position.set(m.x + m.leanX, m.y + m.h - 0.022 * S, m.z + m.leanZ);
            gillMesh.rotation.set(m.leanZ * 1.4, 0, -m.leanX * 1.4);
            animGroup.add(gillMesh);
        }
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthR * 0.84], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-0.04 * S, L.plinthH + 0.14 * S + L.heroH * 0.96, -0.06 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addSocket('crystal_core_fx', animGroup, [0.04 * S, L.plinthH + 0.42 * S, 0.12 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthMesh, bedrockMesh], { name: 'col_cave_bedrock', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([heroSpire], { name: 'col_crystal_spires', type: 'capsule', parentNode: animGroup, layer: 'architecture' });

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