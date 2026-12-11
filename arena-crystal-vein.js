// Asset: arena_crystal_vein | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Competitive arena crystal vein on stepped octagonal basalt plinth with faceted spires, energy fissures, iron clamps & optional rune pylon.
export const meta = {
    id: 'arena_crystal_vein',
    name: 'Arena Crystal Vein',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['resource_node', 'night_glow', 'equippable_sockets'],
    sceneTags: ['arena', 'crystal', 'vein', 'resource', 'rts', 'moba', 'mineral', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_cyan', options: ['aether_cyan', 'crimson_pyre', 'verdant_jade', 'void_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.35, max: 2.35, step: 0.25 },
        shardCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasRunePylon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Aether Arena Vein', values: { colorway: 'aether_cyan', accentColor: '', spireHeight: 1.85, shardCount: 5, hasRunePylon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minor Jade Outcrop', values: { colorway: 'verdant_jade', accentColor: '', spireHeight: 1.35, shardCount: 3, hasRunePylon: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Crimson Cluster', values: { colorway: 'crimson_pyre', accentColor: '', spireHeight: 2.35, shardCount: 7, hasRunePylon: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Void Surge Night', values: { colorway: 'void_amethyst', accentColor: '#C86BFF', spireHeight: 2.10, shardCount: 6, hasRunePylon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wild Crystal Spire', values: { colorway: 'aether_cyan', accentColor: '#00E5FF', spireHeight: 1.60, shardCount: 7, hasRunePylon: false, nightMode: false, scale: 1.1 } }
    },
    relatedAssets: ['arena_energy_pylon', 'arena_mineral_extractor', 'arena_rune_obelisk', 'arena_crystal_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeImplicitBlob, makeFaceted,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_cyan', 'crimson_pyre', 'verdant_jade', 'void_amethyst'], 'aether_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 1.35, 2.35, 1.85);
    const shardCount = clampInt(options.shardCount, 3, 7, 5);
    const hasRunePylon = options.hasRunePylon !== undefined ? Boolean(options.hasRunePylon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, shardCount, hasRunePylon, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aether_cyan: { stone: '#4B5360', plinth: '#66707E', crystal: '#1FA8DC', crystalDeep: '#126B9E', glow: '#00E5FF', brass: '#D4A24C' },
        crimson_pyre: { stone: '#4E474C', plinth: '#6A6168', crystal: '#D63858', crystalDeep: '#8E1D38', glow: '#FF6B4A', brass: '#D8A852' },
        verdant_jade: { stone: '#48544E', plinth: '#627069', crystal: '#2AB874', crystalDeep: '#19754A', glow: '#52FF9A', brass: '#CFA04B' },
        void_amethyst: { stone: '#474659', plinth: '#626078', crystal: '#8B4CE6', crystalDeep: '#5626A3', glow: '#C86BFF', brass: '#CCA158' }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 1.22 * S,
        plinthH: 0.22 * S,
        rCollar: 1.04 * S,
        collarH: 0.14 * S,
        rockBaseY: 0.20 * S,
        rockTopY: 0.72 * S,
        heroSpireH: spireHeight * S,
        rHeroSpire: 0.29 * S,
        rShardRing: 0.44 * S,
        rClampRing: 0.96 * S,
        pylonX: 0.58 * S,
        pylonZ: 0.44 * S,
        pylonH: 0.78 * S,
        shardCount,
        hasRunePylon: hasRunePylon ? 1 : 0
    });

    const matStone = makeMat('mat_vein_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matPlinth = makeMat('mat_vein_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle'
    });
    const matIron = makeMat('mat_vein_iron', 'metal_hardware', {
        color: '#39404A', roughness: 0.32, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_vein_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matCrystal = makeMat('mat_vein_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.16,
        clearcoat: 0.78, clearcoatRoughness: 0.12,
        emissive: pal.crystalDeep, emissiveIntensity: nightMode ? 0.24 : 0.08,
        dayEmissive: pal.crystalDeep, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.24, nightUseAccent: true
    });
    const matCrystalDeep = makeMat('mat_vein_crystal_deep', 'secondary_trim', {
        color: pal.crystalDeep, roughness: 0.18, metalness: 0.18,
        clearcoat: 0.65, clearcoatRoughness: 0.16
    });
    const matCore = makeMat('mat_vein_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vein_stone) matByName.mat_vein_stone.color.set(p.stone);
        if (matByName.mat_vein_plinth) matByName.mat_vein_plinth.color.set(p.plinth);
        if (matByName.mat_vein_brass) matByName.mat_vein_brass.color.set(p.brass);
        if (matByName.mat_vein_crystal) {
            matByName.mat_vein_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_vein_crystal, p.crystalDeep, 0.08);
            setNightEmissive(matByName.mat_vein_crystal, g, 0.24);
        }
        if (matByName.mat_vein_crystal_deep) matByName.mat_vein_crystal_deep.color.set(p.crystalDeep);
        if (matByName.mat_vein_core) {
            matByName.mat_vein_core.color.set(g);
            setDayEmissive(matByName.mat_vein_core, g, 0.38);
            setNightEmissive(matByName.mat_vein_core, g, 1.55);
        }
    });

    const makeCrystalGeo = (rBase, height, sides = 6) => {
        const lathe = makeLatheProfile([
            [0, 0],
            [rBase * 0.84, 0],
            [rBase * 1.04, height * 0.24],
            [rBase * 0.98, height * 0.68],
            [rBase * 0.62, height * 0.84],
            [0, height]
        ], sides, null, 20);
        return bakeConvexEdgeHighlight(makeFaceted(lathe), 0.18, 0.24);
    };

    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth * 0.98, L.plinthH * 0.68],
        [L.rPlinth * 0.90, L.plinthH],
        [0, L.plinthH]
    ], 8, null, 25)), 0.12, 0.28);
    const plinthMesh = markNamedPart(makeMesh('vein_arena_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, 0, 0);
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rCollar, 0],
        [L.rCollar * 0.94, L.collarH * 0.72],
        [L.rCollar * 0.84, L.collarH],
        [0, L.collarH]
    ], 8, null, 25)), 0.12, 0.28);
    const collarMesh = markNamedPart(makeMesh('vein_plinth_collar', collarGeo, matStone));
    collarMesh.position.set(0, L.plinthH - 0.02 * S, 0);
    collarMesh.rotation.y = Math.PI / 8;
    animGroup.add(collarMesh);

    const rockRaw = makeImplicitBlob([
        { op: 'add', pos: [0, 0.36 * S, 0], r: [0.56 * S, 0.30 * S, 0.54 * S] },
        { op: 'add', pos: [-0.36 * S, 0.28 * S, 0.18 * S], r: [0.34 * S, 0.22 * S, 0.32 * S] },
        { op: 'add', pos: [0.32 * S, 0.28 * S, -0.22 * S], r: [0.34 * S, 0.22 * S, 0.30 * S] },
        { op: 'add', pos: [-0.14 * S, 0.32 * S, -0.36 * S], r: [0.30 * S, 0.24 * S, 0.30 * S] },
        { op: 'add', pos: [0.22 * S, 0.26 * S, 0.26 * S], r: [0.28 * S, 0.20 * S, 0.28 * S] },
        { op: 'sub', pos: [0.10 * S, 0.68 * S, 0.12 * S], r: 0.16 * S }
    ], { resolution: 26, blend: 0.12 * S, noiseAmp: 0.028 * S, noiseFreq: 3.4, seed: 17 });
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rockRaw), 0.14, 0.26);
    const rockMesh = markNamedPart(makeMesh('vein_rock_base', rockGeo, matStone));
    rockMesh.position.set(0, 0.06 * S, 0);
    animGroup.add(rockMesh);

    const heroSpireGeo = makeCrystalGeo(L.rHeroSpire, L.heroSpireH, 6);
    const heroSpire = markNamedPart(makeMesh('crystal_spire_hero', heroSpireGeo, matCrystal));
    const heroTiltX = 0.07;
    const heroTiltZ = -0.09;
    const heroBaseX = -0.06 * S;
    const heroBaseY = L.rockBaseY + 0.16 * S;
    const heroBaseZ = -0.04 * S;
    heroSpire.position.set(heroBaseX, heroBaseY, heroBaseZ);
    heroSpire.rotation.set(heroTiltX, 0.28, heroTiltZ);
    animGroup.add(heroSpire);

    const spireNodes = [heroSpire];
    const shardAngles = [-2.55, -1.65, -0.68, 1.48, 2.38, -2.08, 0.92];
    for (let i = 0; i < L.shardCount; i++) {
        const ang = shardAngles[i % shardAngles.length];
        const frac = 0.44 + (i % 3) * 0.13 + (rand() - 0.5) * 0.04;
        const shH = L.heroSpireH * frac;
        const rSh = L.rHeroSpire * (0.48 + (i % 2) * 0.14);
        const radDist = L.rShardRing * (0.78 + (i % 3) * 0.14);
        const sx = Math.sin(ang) * radDist;
        const sz = Math.cos(ang) * radDist;
        const shardGeo = makeCrystalGeo(rSh, shH, i % 2 === 0 ? 6 : 5);
        const shardMat = i % 3 === 1 ? matCrystalDeep : matCrystal;
        const shard = markNamedPart(makeMesh(`crystal_shard_${i + 1}`, shardGeo, shardMat));
        shard.position.set(sx, L.rockBaseY + 0.14 * S, sz);
        const lean = 0.24 + (i % 3) * 0.09;
        shard.rotation.set(Math.cos(ang) * lean, ang * 0.7, -Math.sin(ang) * lean);
        animGroup.add(shard);
        spireNodes.push(shard);
    }

    const budSpecs = [
        [-0.48 * S, 0.34 * S, 0.30 * S, 0.10 * S, 0.34 * S, 0.42, -0.35],
        [0.46 * S, 0.32 * S, -0.36 * S, 0.11 * S, 0.38 * S, -0.38, 0.32],
        [-0.22 * S, 0.36 * S, 0.54 * S, 0.09 * S, 0.28 * S, 0.46, -0.14],
        [0.08 * S, 0.35 * S, -0.56 * S, 0.10 * S, 0.32 * S, -0.44, 0.12]
    ];
    for (let bi = 0; bi < budSpecs.length; bi++) {
        const [bx, by, bz, rBud, hBud, rx, rz] = budSpecs[bi];
        const bud = makeMesh(`crystal_bud_${bi + 1}`, makeCrystalGeo(rBud, hBud, 5), bi % 2 === 0 ? matCrystal : matCrystalDeep);
        bud.position.set(bx, by, bz);
        bud.rotation.set(rx, bi * 1.1, rz);
        animGroup.add(bud);
    }

    const fissureRoutes = [
        [[-0.04 * S, 0.58 * S, 0.06 * S], [0.02 * S, 0.46 * S, 0.34 * S], [0.06 * S, 0.32 * S, 0.62 * S]],
        [[-0.10 * S, 0.54 * S, -0.06 * S], [-0.34 * S, 0.44 * S, -0.22 * S], [-0.58 * S, 0.30 * S, -0.36 * S]],
        [[0.08 * S, 0.52 * S, -0.02 * S], [0.34 * S, 0.42 * S, 0.08 * S], [0.58 * S, 0.28 * S, 0.18 * S]]
    ];
    for (let fi = 0; fi < fissureRoutes.length; fi++) {
        const fisGeo = makeTaperedTube(fissureRoutes[fi], [0.036 * S, 0.028 * S, 0.014 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        const fisMesh = makeMesh(`vein_fissure_${fi + 1}`, fisGeo, matCore, false);
        animGroup.add(fisMesh);
    }

    const clampAngles = [-Math.PI * 0.24, Math.PI * 0.52, -Math.PI * 0.88];
    const clampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.24 * S, 0.32 * S, 0.03 * S, 2, 2.5, 0.86));
    const clampBarGeo = makeRoundedBox(0.32 * S, 0.07 * S, 0.10 * S, 0.018 * S, 1, 2.5);
    const rivetGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.04 * S, 8);
    for (let ci = 0; ci < clampAngles.length; ci++) {
        const ang = clampAngles[ci];
        const cx = Math.sin(ang) * L.rClampRing;
        const cz = Math.cos(ang) * L.rClampRing;
        const clampMesh = markNamedPart(makeMesh(`arena_clamp_${ci + 1}`, clampBodyGeo, matIron));
        clampMesh.position.set(cx, L.plinthH + 0.08 * S, cz);
        clampMesh.rotation.y = ang;
        animGroup.add(clampMesh);

        const barMesh = makeMesh(`arena_clamp_bar_${ci + 1}`, clampBarGeo, matBrass);
        barMesh.position.set(Math.sin(ang) * (L.rClampRing + 0.08 * S), L.plinthH + 0.14 * S, Math.cos(ang) * (L.rClampRing + 0.08 * S));
        barMesh.rotation.y = ang;
        animGroup.add(barMesh);

        for (const sgn of [-1, 1]) {
            const perpX = Math.cos(ang) * sgn * 0.10 * S;
            const perpZ = -Math.sin(ang) * sgn * 0.10 * S;
            const rv = makeMesh(`clamp_rivet_${ci + 1}_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
            rv.position.set(cx + perpX, L.plinthH + 0.21 * S, cz + perpZ);
            animGroup.add(rv);
        }

        makeStrutBetween(
            `clamp_brace_${ci + 1}`,
            [Math.sin(ang) * (L.rClampRing - 0.06 * S), L.plinthH + 0.16 * S, Math.cos(ang) * (L.rClampRing - 0.06 * S)],
            [Math.sin(ang) * 0.44 * S, L.plinthH + 0.30 * S, Math.cos(ang) * 0.44 * S],
            [0.036 * S, 0.028 * S],
            matIron,
            { parent: animGroup, embed: 0.04 * S }
        );
    }
    clampBodyGeo.dispose();
    clampBarGeo.dispose();
    rivetGeo.dispose();

    const frontPlaque = markNamedPart(makeMesh('arena_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.12 * S, 0.024 * S, 2, 2.5)), matIron));
    frontPlaque.position.set(0, L.plinthH * 0.62, L.rPlinth * 0.90);
    frontPlaque.rotation.x = -0.18;
    animGroup.add(frontPlaque);

    const sigilMat = makeCanvasDecal('mat_arena_sigil', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#252C36', primaryColor: pal.brass, accentColor: glowHex });
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    mountSurfaceDecal('arena_plinth_sigil', frontPlaque, sigilMat, [0.19 * S, 0.19 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    if (L.hasRunePylon) {
        const pylonBase = markNamedPart(makeMesh('arena_rune_pylon', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.pylonH, 0.30 * S, 0.035 * S, 2, 2.5, 0.80)), matIron));
        pylonBase.position.set(L.pylonX, L.plinthH - 0.02 * S + L.pylonH * 0.5, L.pylonZ);
        pylonBase.rotation.y = 0.56;
        animGroup.add(pylonBase);

        const pylonCap = makeMesh('pylon_brass_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.10 * S, 0.26 * S, 0.02 * S, 2, 2.5)), matBrass);
        pylonCap.position.set(L.pylonX, L.plinthH - 0.02 * S + L.pylonH + 0.03 * S, L.pylonZ);
        pylonCap.rotation.y = 0.56;
        animGroup.add(pylonCap);

        const pylonOrb = makeMesh('pylon_beacon_orb', makeCrystalGeo(0.085 * S, 0.22 * S, 6), matCore, false);
        pylonOrb.position.set(L.pylonX, L.plinthH - 0.02 * S + L.pylonH + 0.06 * S, L.pylonZ);
        animGroup.add(pylonOrb);

        const pylonPanel = makeMesh('pylon_rune_panel', makeRecessedPanel(0.20 * S, 0.32 * S, 0.08 * S, 0.028 * S, 0.035 * S, 0.01 * S), matBrass);
        const pyDirX = Math.sin(0.56), pyDirZ = Math.cos(0.56);
        pylonPanel.position.set(L.pylonX + pyDirX * 0.14 * S, L.plinthH + L.pylonH * 0.54, L.pylonZ + pyDirZ * 0.14 * S);
        pylonPanel.rotation.y = 0.56;
        animGroup.add(pylonPanel);

        const finPts = [[0, 0], [0.16 * S, 0.04 * S], [0.12 * S, 0.38 * S], [0, 0.44 * S]];
        const finGeo = makeBeveledExtrude(finPts, 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S });
        for (const sgn of [-1, 1]) {
            const fin = makeMesh(`pylon_fin_${sgn > 0 ? 'l' : 'r'}`, finGeo, matBrass);
            const fx = Math.cos(0.56) * sgn * 0.13 * S;
            const fz = -Math.sin(0.56) * sgn * 0.13 * S;
            fin.position.set(L.pylonX + fx, L.plinthH + 0.18 * S, L.pylonZ + fz);
            fin.rotation.y = 0.56 + (sgn > 0 ? 0 : Math.PI);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const runeGlyphMat = makeCanvasDecal('mat_pylon_rune_glyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: '#1E2530', primaryColor: glowHex, accentColor: pal.brass });
        }, {
            width: 512, height: 512, roughness: 0.28, metalness: 0.18,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
        });
        mountSurfaceDecal('pylon_rune_decal', pylonPanel, runeGlyphMat, [0.12 * S, 0.22 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
        });

        const rubbleRaw = makeImplicitBlob([
            { op: 'add', pos: [0, 0.10 * S, 0], r: [0.22 * S, 0.14 * S, 0.18 * S] },
            { op: 'add', pos: [0.16 * S, 0.07 * S, 0.12 * S], r: [0.14 * S, 0.10 * S, 0.14 * S] }
        ], { resolution: 18, blend: 0.05 * S, noiseAmp: 0.018 * S, seed: 31 });
        const rubbleMesh = makeMesh('vein_rear_rubble', bakeConvexEdgeHighlight(makeFaceted(rubbleRaw), 0.12, 0.26), matStone);
        rubbleMesh.position.set(-0.62 * S, L.plinthH - 0.01 * S, -0.50 * S);
        animGroup.add(rubbleMesh);
    }

    const heroTipX = heroBaseX - Math.sin(heroTiltZ) * L.heroSpireH;
    const heroTipY = heroBaseY + Math.cos(heroTiltX) * Math.cos(heroTiltZ) * L.heroSpireH;
    const heroTipZ = heroBaseZ + Math.sin(heroTiltX) * L.heroSpireH;

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [heroTipX, heroTipY + 0.24 * S, heroTipZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.85 }
    }));

    const coreDiamondGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * S],
        [0.095 * S, 0],
        [0, 0.16 * S]
    ], 6, null, 20)), 0.20, 0.24);
    const coreDiamond = markNamedPart(makeMesh('core_resonance_crystal', coreDiamondGeo, matCore, false));
    coreDiamond.userData.allowFloat = true;
    corePivot.add(coreDiamond);

    const haloRingGeo = makeTaperedTube(
        Array.from({ length: 16 }, (_, idx) => {
            const a = (idx / 16) * Math.PI * 2;
            return [Math.cos(a) * 0.19 * S, Math.sin(a) * 0.04 * S, Math.sin(a) * 0.19 * S];
        }),
        0.016 * S, 24, 6, { closed: true, profile: 'round' }
    );
    const haloRing = makeMesh('core_halo_ring', haloRingGeo, matBrass, false);
    haloRing.userData.allowFloat = true;
    corePivot.add(haloRing);

    addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.10 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('tile_center', animGroup, [0, L.plinthH, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });
    addSocket('roof_mount', corePivot, [0, 0.22 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });

    addAutoCollider([plinthMesh, collarMesh, rockMesh], { name: 'col_vein_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(spireNodes, { name: 'col_vein_spires', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}