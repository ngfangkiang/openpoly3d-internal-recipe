// Asset: arena_mossy_rock | Pack: nature | OpenPoly3D V1.0 Recipe
// Tactical arena cover boulder formation with chiseled implicit rock, layered moss cushions, bronze mooring ring & runic mana crystals.

export const meta = {
    id: 'arena_mossy_rock',
    name: 'Arena Mossy Rock',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cover_obstacle', 'night_glow', 'equippable_sockets'],
    sceneTags: ['rock', 'boulder', 'moss', 'arena', 'nature', 'cover', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_emerald', options: ['granite_emerald', 'basalt_jade', 'sandstone_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rockHeight: { type: 'number', group: 'proportion', default: 1.8, min: 1.3, max: 2.3, step: 0.2 },
        mossDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasRunicCarvingAndCrystals: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Arena Boulder', values: { colorway: 'granite_emerald', accentColor: '', rockHeight: 1.8, mossDensity: 'lush', hasRunicCarvingAndCrystals: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Cover Crag', values: { colorway: 'granite_emerald', accentColor: '', rockHeight: 1.3, mossDensity: 'sparse', hasRunicCarvingAndCrystals: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Overgrown Monolith', values: { colorway: 'basalt_jade', accentColor: '', rockHeight: 2.3, mossDensity: 'overgrown', hasRunicCarvingAndCrystals: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Rune Crag', values: { colorway: 'basalt_jade', accentColor: '#00E5FF', rockHeight: 1.9, mossDensity: 'lush', hasRunicCarvingAndCrystals: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunlit Sandstone Outcrop', values: { colorway: 'sandstone_olive', accentColor: '#FF9E2C', rockHeight: 1.5, mossDensity: 'overgrown', hasRunicCarvingAndCrystals: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arena_stone_pillar', 'arena_wooden_barricade', 'arena_torch_brazier', 'mossy_ruin_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_emerald', 'basalt_jade', 'sandstone_olive'], 'granite_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rockHeight = clamp(options.rockHeight, 1.3, 2.3, 1.8);
    const mossDensity = pick(options.mossDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasRunicCarvingAndCrystals = options.hasRunicCarvingAndCrystals !== undefined ? Boolean(options.hasRunicCarvingAndCrystals) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rockHeight, mossDensity, hasRunicCarvingAndCrystals, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        granite_emerald: { stone: '#767E8A', stoneLight: '#8E97A4', earth: '#59483B', moss: '#4E9A42', mossDeep: '#357435', cap: '#D95D48', bronze: '#C49246', glow: '#00E5FF' },
        basalt_jade: { stone: '#4E5562', stoneLight: '#667080', earth: '#433A36', moss: '#3B8C68', mossDeep: '#27644B', cap: '#E07A5F', bronze: '#B58442', glow: '#3CF2B8' },
        sandstone_olive: { stone: '#A99272', stoneLight: '#C2AC8C', earth: '#6D543D', moss: '#6E8F3E', mossDeep: '#4D6A2B', cap: '#C94D3B', bronze: '#CE9B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hRatio = rockHeight / 1.8;
    const L = strictLayout({
        S,
        rockH: rockHeight * S,
        hRatio,
        rBase: 1.28 * S,
        moundH: 0.16 * S,
        coreW: 0.96 * S,
        coreH: 1.56 * hRatio * S,
        coreD: 0.88 * S,
        topPerchY: (0.14 + 1.54 * hRatio) * S,
        mossLevel: mossDensity === 'overgrown' ? 2 : (mossDensity === 'lush' ? 1 : 0),
        hasRunes: hasRunicCarvingAndCrystals ? 1 : 0
    });

    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'cool', aoBottom: 0.56, aoTop: 1.04
    });
    const matStoneTrim = makeMat('mat_arena_stone_light', 'secondary_trim', {
        color: pal.stoneLight, roughness: 0.82, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle',
        aoMode: 'cool', aoBottom: 0.62, aoTop: 1.06
    });
    const matEarth = makeMat('mat_arena_earth', 'stone_mineral', {
        color: pal.earth, roughness: 0.92, metalness: 0.02,
        microKind: 'stone', aoMode: 'warm', aoBottom: 0.52, aoTop: 0.98
    });
    const matMoss = makeMat('mat_arena_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.76, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.60, aoTop: 1.08
    });
    const matMossDeep = makeMat('mat_arena_moss_deep', 'cloth_accent', {
        color: pal.mossDeep, roughness: 0.72, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.58, aoTop: 1.06
    });
    const matWood = makeMat('mat_arena_root_wood', 'wood_natural', {
        color: '#7A5638', roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matShroomCap = makeMat('mat_arena_shroom_cap', 'organic_skin', {
        color: pal.cap, roughness: 0.44, metalness: 0.04, aoMode: 'warm', aoBottom: 0.70, aoTop: 1.08
    });
    const matBronze = makeMat('mat_arena_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_arena_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 128, seed: 42, baseColor: pal.mossDeep, tipColor: pal.moss });
    const matFern = makeMat('mat_arena_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, roughness: 0.64, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48, aoTop: 1.06
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_stone_light) matByName.mat_arena_stone_light.color.set(p.stoneLight);
        if (matByName.mat_arena_earth) matByName.mat_arena_earth.color.set(p.earth);
        if (matByName.mat_arena_moss) matByName.mat_arena_moss.color.set(p.moss);
        if (matByName.mat_arena_moss_deep) matByName.mat_arena_moss_deep.color.set(p.mossDeep);
        if (matByName.mat_arena_shroom_cap) matByName.mat_arena_shroom_cap.color.set(p.cap);
        if (matByName.mat_arena_bronze) matByName.mat_arena_bronze.color.set(p.bronze);
        if (matByName.mat_arena_crystal) {
            matByName.mat_arena_crystal.color.set(g);
            setDayEmissive(matByName.mat_arena_crystal, g, 0.20);
            setNightEmissive(matByName.mat_arena_crystal, g, 1.55);
        }
    });

    // 1. Grounded Earth Plinth & Stepped Gravel Ring (watertight bottom at y = 0)
    const earthGeo = makeLatheProfile([
        [0, 0],
        [L.rBase * 0.96, 0],
        [L.rBase * 1.00, L.moundH * 0.36],
        [L.rBase * 0.88, L.moundH * 0.82],
        [L.rBase * 0.64, L.moundH],
        [0, L.moundH]
    ], 16, [1.06, 1.0, 0.94]);
    const earthMound = markNamedPart(makeMesh('arena_earth_mound', earthGeo, matEarth));
    earthMound.position.set(0, 0, 0);
    animGroup.add(earthMound);

    const gravelGeo = makeLatheProfile([
        [0, 0.008 * S],
        [L.rBase * 0.78, 0.008 * S],
        [L.rBase * 0.82, L.moundH * 0.74],
        [L.rBase * 0.68, L.moundH + 0.045 * S],
        [0, L.moundH + 0.045 * S]
    ], 14, [0.98, 1.0, 1.04]);
    const gravelCollar = makeMesh('arena_gravel_ring', gravelGeo, matStoneTrim);
    gravelCollar.position.set(0.03 * S, 0, -0.02 * S);
    animGroup.add(gravelCollar);

    // 2. Primary Sculpted Hero Boulder (Implicit Chiseled Stone)
    const heroRawGeo = makeImplicitBlob([
        { op: 'add', a: [-0.22 * S, 0.34 * S, 0.06 * S], b: [0.16 * S, 0.42 * S, -0.08 * S], r: 0.68 * S },
        { op: 'add', a: [-0.08 * S, 0.54 * S, 0.02 * S], b: [0.06 * S, L.coreH * 0.82, -0.06 * S], r: [0.62 * S, 0.46 * S] },
        { op: 'add', a: [0.34 * S, 0.36 * S, 0.14 * S], b: [0.24 * S, 0.84 * L.hRatio * S, 0.06 * S], r: 0.44 * S },
        { op: 'add', a: [-0.36 * S, 0.32 * S, -0.18 * S], b: [-0.20 * S, 0.92 * L.hRatio * S, -0.12 * S], r: 0.46 * S },
        { op: 'sub', pos: [-0.52 * S, 0.96 * L.hRatio * S, 0.42 * S], r: 0.34 * S, k: 0.16 },
        { op: 'sub', pos: [0.46 * S, 1.24 * L.hRatio * S, -0.36 * S], r: 0.30 * S, k: 0.14 }
    ], { resolution: 22, blend: 0.22, noiseAmp: 0.038 * S, noiseFreq: 2.3, creaseAO: 0.38, seed: 107 });
    const heroGeo = bakeConvexEdgeHighlight(makeFaceted(heroRawGeo, true), 0.15, 0.22);
    const heroBoulder = markNamedPart(makeMesh('hero_boulder_core', heroGeo, matStone));
    heroBoulder.position.set(0, 0.04 * S, 0);
    animGroup.add(heroBoulder);

    // 3. Asymmetric Flanking Boulders & Rear Terraced Buttress (4-View Polish)
    const flankLRaw = makeImplicitBlob([
        { op: 'add', a: [0, 0.24 * S, 0], b: [0.10 * S, 0.68 * L.hRatio * S, -0.06 * S], r: [0.44 * S, 0.32 * S] },
        { op: 'add', a: [-0.14 * S, 0.22 * S, 0.12 * S], b: [-0.04 * S, 0.44 * S, 0.04 * S], r: 0.30 * S },
        { op: 'sub', pos: [-0.36 * S, 0.56 * S, 0.24 * S], r: 0.22 * S, k: 0.12 }
    ], { resolution: 16, blend: 0.18, noiseAmp: 0.03 * S, noiseFreq: 2.8, creaseAO: 0.35, seed: 211 });
    const flankL = markNamedPart(makeMesh('boulder_flank_l', bakeConvexEdgeHighlight(makeFaceted(flankLRaw, true), 0.14, 0.22), matStoneTrim));
    flankL.position.set(-0.62 * S, 0.04 * S, 0.26 * S);
    flankL.rotation.set(0.05, 0.32, 0.08);
    animGroup.add(flankL);

    const flankRRaw = makeImplicitBlob([
        { op: 'add', a: [0, 0.22 * S, 0], b: [-0.08 * S, 0.58 * L.hRatio * S, 0.06 * S], r: [0.40 * S, 0.28 * S] },
        { op: 'add', a: [0.16 * S, 0.20 * S, -0.10 * S], b: [0.06 * S, 0.40 * S, -0.04 * S], r: 0.28 * S }
    ], { resolution: 15, blend: 0.18, noiseAmp: 0.028 * S, noiseFreq: 2.6, creaseAO: 0.34, seed: 317 });
    const flankR = markNamedPart(makeMesh('boulder_flank_r', bakeConvexEdgeHighlight(makeFaceted(flankRRaw, true), 0.14, 0.22), matStone));
    flankR.position.set(0.64 * S, 0.04 * S, -0.22 * S);
    flankR.rotation.set(-0.04, -0.45, -0.07);
    animGroup.add(flankR);

    const rearRaw = makeImplicitBlob([
        { op: 'add', a: [-0.26 * S, 0.24 * S, 0], b: [0.22 * S, 0.52 * L.hRatio * S, 0.04 * S], r: [0.36 * S, 0.30 * S] },
        { op: 'add', a: [0.06 * S, 0.44 * S, 0.06 * S], b: [-0.06 * S, 0.86 * L.hRatio * S, 0.12 * S], r: 0.32 * S }
    ], { resolution: 15, blend: 0.20, noiseAmp: 0.028 * S, noiseFreq: 2.5, creaseAO: 0.34, seed: 421 });
    const rearRidge = markNamedPart(makeMesh('boulder_rear_ridge', bakeConvexEdgeHighlight(makeFaceted(rearRaw, true), 0.14, 0.22), matStoneTrim));
    rearRidge.position.set(-0.14 * S, 0.04 * S, -0.58 * S);
    rearRidge.rotation.set(0.04, 0.18, -0.03);
    animGroup.add(rearRidge);

    // 4. Perimeter Arena Cobbles / Grounded Scatter Stones (y >= 0.02 * S)
    const pebbleSpecs = [
        { name: 'base_pebble_1', pos: [0.76 * S, 0.14 * S, 0.56 * S], dim: [0.34, 0.22, 0.28], rotY: 0.42 },
        { name: 'base_pebble_2', pos: [-0.88 * S, 0.13 * S, -0.26 * S], dim: [0.30, 0.20, 0.36], rotY: -0.65 },
        { name: 'base_pebble_3', pos: [0.16 * S, 0.12 * S, 0.84 * S], dim: [0.38, 0.18, 0.26], rotY: 0.18 },
        { name: 'base_pebble_4', pos: [0.32 * S, 0.14 * S, -0.82 * S], dim: [0.34, 0.22, 0.30], rotY: 1.05 },
        { name: 'base_pebble_5', pos: [-0.46 * S, 0.12 * S, 0.78 * S], dim: [0.26, 0.17, 0.24], rotY: -0.35 }
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const ps = pebbleSpecs[i];
        const pGeo = bakeConvexEdgeHighlight(makeRoundedBox(ps.dim[0] * S, ps.dim[1] * S, ps.dim[2] * S, 0.05 * S, 2, 2.35, 0.86), 0.10, 0.25);
        const pMesh = makeMesh(ps.name, pGeo, i % 2 === 0 ? matStoneTrim : matStone);
        pMesh.position.set(ps.pos[0], ps.pos[1], ps.pos[2]);
        pMesh.rotation.set((rand() - 0.5) * 0.08, ps.rotY, (rand() - 0.5) * 0.08);
        animGroup.add(pMesh);
    }

    // 5. Layered Moss Cushions (Base set always present; extra density in lush/overgrown)
    const mossBaseSpecs = [
        { name: 'moss_crown_cap', r: 0.46 * S, sx: 1.18, sy: 0.34, sz: 1.05, pos: [0.02 * S, L.topPerchY - 0.12 * S, -0.06 * S], rot: [0.08, 0.2, -0.06], mat: matMoss, seed: 501 },
        { name: 'moss_ledge_l', r: 0.34 * S, sx: 1.24, sy: 0.36, sz: 0.96, pos: [-0.56 * S, (0.64 * L.hRatio + 0.08) * S, 0.24 * S], rot: [0.14, 0.45, 0.20], mat: matMoss, seed: 502 },
        { name: 'moss_ledge_r', r: 0.30 * S, sx: 1.15, sy: 0.35, sz: 1.08, pos: [0.58 * S, (0.54 * L.hRatio + 0.08) * S, -0.20 * S], rot: [-0.12, -0.35, -0.22], mat: matMossDeep, seed: 503 },
        { name: 'moss_rear_pad', r: 0.36 * S, sx: 1.26, sy: 0.34, sz: 0.92, pos: [-0.14 * S, (0.78 * L.hRatio + 0.06) * S, -0.52 * S], rot: [-0.18, 0.12, 0.08], mat: matMoss, seed: 504 }
    ];
    for (const ms of mossBaseSpecs) {
        const mGeo = makeSmoothBlob(ms.r, { wSeg: 12, hSeg: 9, amp: 0.11, freq: 2.6, scaleX: ms.sx, scaleY: ms.sy, scaleZ: ms.sz, seed: ms.seed });
        const mMesh = markNamedPart(makeMesh(ms.name, mGeo, ms.mat));
        mMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
        mMesh.rotation.set(ms.rot[0], ms.rot[1], ms.rot[2]);
        animGroup.add(mMesh);
    }

    if (L.mossLevel >= 1) {
        // Lush draped moss vine ribbons hugging rock flanks
        const vinePaths = [
            {
                name: 'moss_vine_front_l',
                pts: [
                    [-0.44 * S, (0.72 * L.hRatio + 0.06) * S, 0.34 * S],
                    [-0.58 * S, (0.50 * L.hRatio + 0.04) * S, 0.52 * S],
                    [-0.64 * S, 0.34 * S, 0.58 * S],
                    [-0.58 * S, 0.14 * S, 0.64 * S]
                ],
                radii: [0.065 * S, 0.055 * S, 0.045 * S, 0.028 * S]
            },
            {
                name: 'moss_vine_rear_r',
                pts: [
                    [0.24 * S, (0.98 * L.hRatio + 0.04) * S, -0.38 * S],
                    [0.44 * S, (0.66 * L.hRatio + 0.04) * S, -0.48 * S],
                    [0.58 * S, 0.38 * S, -0.46 * S],
                    [0.64 * S, 0.14 * S, -0.38 * S]
                ],
                radii: [0.060 * S, 0.052 * S, 0.042 * S, 0.025 * S]
            },
            {
                name: 'moss_vine_crown_drop',
                pts: [
                    [-0.08 * S, L.topPerchY - 0.14 * S, 0.32 * S],
                    [-0.14 * S, (1.02 * L.hRatio) * S, 0.56 * S],
                    [-0.18 * S, (0.64 * L.hRatio) * S, 0.62 * S],
                    [-0.16 * S, 0.32 * S, 0.68 * S]
                ],
                radii: [0.068 * S, 0.054 * S, 0.042 * S, 0.024 * S]
            }
        ];
        for (const vp of vinePaths) {
            const vGeo = makeTaperedTube(vp.pts, vp.radii, 12, 8, { profile: 'strap', aspect: 0.45 });
            const vMesh = makeMesh(vp.name, vGeo, matMossDeep);
            animGroup.add(vMesh);
        }

        // Grounded fern foliage clumps tucked into crevices
        const fernSpots = [
            { name: 'arena_fern_fl', pos: [-0.84 * S, 0.12 * S, 0.48 * S], rotY: 0.55, w: 0.30 * S, h: 0.36 * S },
            { name: 'arena_fern_fr', pos: [0.68 * S, 0.14 * S, 0.38 * S], rotY: -0.82, w: 0.28 * S, h: 0.32 * S },
            { name: 'arena_fern_rear', pos: [-0.48 * S, 0.14 * S, -0.76 * S], rotY: 2.40, w: 0.32 * S, h: 0.38 * S }
        ];
        for (const fs of fernSpots) {
            const fern = makeGroundFoliageClump(fs.name, matFern, { blades: 6, width: fs.w, height: fs.h, tiltDeg: 34 });
            fern.position.set(fs.pos[0], fs.pos[1], fs.pos[2]);
            fern.rotation.y = fs.rotY;
            animGroup.add(fern);
        }
    }

    if (L.mossLevel >= 2) {
        // Overgrown extra moss pillows, gnarled root tendril & stylized woodland mushroom cluster
        const extraMoss = [
            { name: 'moss_overgrow_crest', r: 0.32 * S, sx: 1.32, sy: 0.42, sz: 0.96, pos: [-0.18 * S, L.topPerchY - 0.02 * S, -0.14 * S], rot: [0.04, -0.3, 0.12], seed: 511 },
            { name: 'moss_overgrow_front', r: 0.30 * S, sx: 1.25, sy: 0.34, sz: 0.90, pos: [-0.10 * S, 0.24 * S, 0.72 * S], rot: [0.22, 0.1, 0], seed: 512 }
        ];
        for (const em of extraMoss) {
            const emGeo = makeSmoothBlob(em.r, { wSeg: 10, hSeg: 8, amp: 0.13, freq: 2.8, scaleX: em.sx, scaleY: em.sy, scaleZ: em.sz, seed: em.seed });
            const emMesh = makeMesh(em.name, emGeo, matMoss);
            emMesh.position.set(em.pos[0], em.pos[1], em.pos[2]);
            emMesh.rotation.set(em.rot[0], em.rot[1], em.rot[2]);
            animGroup.add(emMesh);
        }

        const rootGeo = makeTaperedTube([
            [-0.42 * S, 0.48 * S, -0.44 * S],
            [-0.64 * S, 0.34 * S, -0.58 * S],
            [-0.78 * S, 0.18 * S, -0.52 * S],
            [-0.96 * S, 0.08 * S, -0.34 * S]
        ], [0.065 * S, 0.052 * S, 0.040 * S, 0.024 * S], 12, 8);
        animGroup.add(makeMesh('arena_gnarled_root', rootGeo, matWood));

        const shrooms = [
            { name: 'shroom_1', pos: [-0.72 * S, 0.14 * S, 0.64 * S], stemH: 0.18 * S, rCap: 0.12 * S, tilt: [0.10, 0.2, 0.12] },
            { name: 'shroom_2', pos: [-0.58 * S, 0.13 * S, 0.72 * S], stemH: 0.13 * S, rCap: 0.085 * S, tilt: [-0.08, 0.6, -0.14] },
            { name: 'shroom_3', pos: [-0.82 * S, 0.13 * S, 0.56 * S], stemH: 0.11 * S, rCap: 0.072 * S, tilt: [0.14, -0.4, 0.08] }
        ];
        for (const sh of shrooms) {
            const stemGeo = makeLatheProfile([
                [0, 0],
                [sh.rCap * 0.38, 0],
                [sh.rCap * 0.28, sh.stemH * 0.55],
                [sh.rCap * 0.24, sh.stemH],
                [0, sh.stemH]
            ], 10);
            const capGeo = makeLatheProfile([
                [0, sh.stemH * 0.84],
                [sh.rCap * 0.96, sh.stemH * 0.86],
                [sh.rCap * 1.00, sh.stemH * 1.06],
                [sh.rCap * 0.66, sh.stemH * 1.48],
                [0, sh.stemH * 1.62]
            ], 12);
            const stemMesh = makeMesh(`${sh.name}_stem`, stemGeo, matWood);
            const capMesh = makeMesh(`${sh.name}_cap`, capGeo, matShroomCap);
            stemMesh.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
            stemMesh.rotation.set(sh.tilt[0], sh.tilt[1], sh.tilt[2]);
            capMesh.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
            capMesh.rotation.set(sh.tilt[0], sh.tilt[1], sh.tilt[2]);
            animGroup.add(stemMesh, capMesh);
        }
    }

    // 6. Arena Hardware Anchor: Chunky Bronze Piton Plate & Mooring Ring (Front-Left)
    const pitonPos = [-0.56 * S, 0.44 * S, 0.52 * S];
    const pitonRot = [0.06, -0.52, 0.04];
    const pitonPlate = markNamedPart(makeMesh('arena_piton_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.09 * S, 0.025 * S, 2, 2.5)), matBronze));
    pitonPlate.position.set(pitonPos[0], pitonPos[1], pitonPos[2]);
    pitonPlate.rotation.set(pitonRot[0], pitonRot[1], pitonRot[2]);
    animGroup.add(pitonPlate);

    const rRing = 0.11 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.024 * S, 10, 18);
    const mooringRing = markNamedPart(makeMesh('arena_mooring_ring', ringGeo, matBronze));
    mooringRing.position.set(pitonPos[0] - Math.sin(-0.52) * 0.06 * S, pitonPos[1] - 0.09 * S, pitonPos[2] + Math.cos(-0.52) * 0.06 * S);
    mooringRing.rotation.set(0.22, -0.52, 0);
    animGroup.add(mooringRing);

    const boltGeo = makeRoundedBox(0.042 * S, 0.042 * S, 0.042 * S, 0.010 * S, 1, 2.4);
    for (const [bi, bx, by] of [[1, -0.065 * S, 0.065 * S], [2, 0.065 * S, 0.065 * S]]) {
        const bolt = makeMesh(`arena_piton_bolt_${bi}`, boltGeo, matBronze);
        bolt.position.set(bx, by, 0.04 * S);
        pitonPlate.add(bolt);
    }
    boltGeo.dispose();

    // 7. Arena Carved Rune Tablet & Glowing Mana Crystals (Structure Toggle)
    if (hasRunicCarvingAndCrystals) {
        const tabletW = 0.50 * S, tabletH = 0.64 * S, tabletD = 0.14 * S;
        const tabletGeo = makeRecessedPanel(tabletW, tabletH, tabletD, 0.055 * S, 0.045 * S, 0.016 * S, { face: '+z' });
        const runeTablet = markNamedPart(makeMesh('arena_rune_tablet', tabletGeo, matStoneTrim));
        runeTablet.position.set(0.36 * S, (0.58 * L.hRatio + 0.10) * S, 0.58 * S);
        runeTablet.rotation.set(-0.18, 0.44, 0.04);
        animGroup.add(runeTablet);

        const runeDecalMat = makeCanvasDecal('mat_arena_rune_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
                bgColor: pal.stone,
                primaryColor: glowHex,
                accentColor: pal.bronze
            });
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = Math.max(4, w * 0.016);
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.18);
            ctx2d.lineTo(w * 0.5, h * 0.82);
            ctx2d.moveTo(w * 0.34, h * 0.36);
            ctx2d.lineTo(w * 0.66, h * 0.64);
            ctx2d.moveTo(w * 0.66, h * 0.36);
            ctx2d.lineTo(w * 0.34, h * 0.64);
            ctx2d.stroke();
        }, {
            width: 512, height: 512, roughness: 0.32, metalness: 0.15,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('arena_rune_face_decal', runeTablet, runeDecalMat, [tabletW * 0.72, tabletH * 0.74], {
            face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S
        });

        // Bronze corner clasps on rune tablet
        const claspGeo = makeRoundedBox(0.08 * S, 0.08 * S, 0.06 * S, 0.014 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sy of [-1, 1]) {
                const clasp = makeMesh(`rune_clasp_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, claspGeo, matBronze);
                clasp.position.set(sx * (tabletW * 0.44), sy * (tabletH * 0.44), tabletD * 0.36);
                runeTablet.add(clasp);
            }
        }
        claspGeo.dispose();

        // Faceted Mana Crystal Cluster (Right-Rear & Upper-Left Fissures, clear of tablet)
        const crystalSpecs = [
            { name: 'mana_crystal_1', pos: [0.48 * S, (0.76 * L.hRatio + 0.04) * S, -0.14 * S], h: 0.48 * S, rBot: 0.095 * S, rot: [-0.18, 0.35, -0.34] },
            { name: 'mana_crystal_2', pos: [0.62 * S, (0.58 * L.hRatio + 0.02) * S, -0.02 * S], h: 0.34 * S, rBot: 0.072 * S, rot: [0.14, -0.25, -0.52] },
            { name: 'mana_crystal_3', pos: [0.36 * S, (0.64 * L.hRatio + 0.04) * S, -0.32 * S], h: 0.30 * S, rBot: 0.064 * S, rot: [-0.36, 0.60, -0.22] },
            { name: 'mana_crystal_4', pos: [-0.36 * S, (1.06 * L.hRatio + 0.02) * S, -0.18 * S], h: 0.36 * S, rBot: 0.076 * S, rot: [-0.22, -0.40, 0.38] }
        ];
        for (const cs of crystalSpecs) {
            const cRaw = makeLatheProfile([
                [0, 0],
                [cs.rBot * 0.92, 0],
                [cs.rBot, cs.h * 0.16],
                [cs.rBot * 0.84, cs.h * 0.76],
                [0, cs.h]
            ], 6);
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(cRaw, true), 0.18, 0.25);
            const cMesh = markNamedPart(makeMesh(cs.name, cGeo, matCrystal));
            cMesh.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
            cMesh.rotation.set(cs.rot[0], cs.rot[1], cs.rot[2]);
            animGroup.add(cMesh);
        }

        // Localized Bioluminescent Moss Spore Orbs
        const sporeGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.85, seed: 707 });
        const sporeSpots = [
            [0.14 * S, L.topPerchY - 0.02 * S, -0.04 * S],
            [-0.48 * S, (0.68 * L.hRatio + 0.14) * S, 0.28 * S],
            [-0.08 * S, (0.82 * L.hRatio + 0.12) * S, -0.48 * S]
        ];
        for (let si = 0; si < sporeSpots.length; si++) {
            const sp = makeMesh(`moss_spore_orb_${si + 1}`, sporeGeo, matCrystal, false);
            sp.position.set(sporeSpots[si][0], sporeSpots[si][1], sporeSpots[si][2]);
            animGroup.add(sp);
        }
        sporeGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Physics Colliders
    addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.topPerchY + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([heroBoulder, flankL, flankR, rearRidge], { name: 'col_arena_rock_main', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(earthMound, { name: 'col_arena_rock_base', type: 'box', parentNode: animGroup, layer: 'terrain' });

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