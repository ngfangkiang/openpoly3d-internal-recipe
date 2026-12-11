// Asset: translucent_crystal_spire | Pack: fantasy_elven | OpenPoly3D V1.0 Recipe
// Translucent faceted crystal spire with glowing inner core, satellite cluster, runic brass filigree & diorama plinth.
// Rig: static_diorama (optional beacon_core halo spinner) | Alignment: bottom-only | Pivot: bottom-center

export const meta = {
    id: 'translucent_crystal_spire',
    name: 'Translucent Crystal Spire',
    pack: 'fantasy_elven',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_focal', 'night_glow', 'equippable_sockets'],
    sceneTags: ['crystal', 'spire', 'magic', 'elven', 'fantasy', 'translucent', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aether_cyan', options: ['aether_cyan', 'amethyst_arcane', 'emerald_sanctum', 'solar_citrine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spireHeight: { type: 'number', group: 'proportion', default: 5.6, min: 4.2, max: 7.2, step: 0.5 },
        clusterCount: { type: 'number', group: 'structure', default: 6, min: 4, max: 8, step: 2 },
        hasRunicRings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aether Crystal Spire', values: { colorway: 'aether_cyan', accentColor: '', spireHeight: 5.6, clusterCount: 6, hasRunicRings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Emerald Outcrop', values: { colorway: 'emerald_sanctum', accentColor: '', spireHeight: 4.2, clusterCount: 4, hasRunicRings: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Amethyst Obelisk', values: { colorway: 'amethyst_arcane', accentColor: '', spireHeight: 7.2, clusterCount: 8, hasRunicRings: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Resonance', values: { colorway: 'aether_cyan', accentColor: '#00E5FF', spireHeight: 6.2, clusterCount: 8, hasRunicRings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Raw Citrine Cluster', values: { colorway: 'solar_citrine', accentColor: '#FF9E2C', spireHeight: 4.7, clusterCount: 8, hasRunicRings: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['elven_moon_fountain', 'arcane_waystone_arch', 'glowing_crystal_lantern', 'enchanted_silver_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aether_cyan', 'amethyst_arcane', 'emerald_sanctum', 'solar_citrine'], 'aether_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spireHeight = clamp(options.spireHeight, 4.2, 7.2, 5.6);
    const clusterCount = clampInt(options.clusterCount, 4, 8, 6);
    const hasRunicRings = options.hasRunicRings !== undefined ? Boolean(options.hasRunicRings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, spireHeight, clusterCount, hasRunicRings, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        aether_cyan: { crystal: '#7BE3F6', shard: '#4CC3E8', core: '#00E5FF', stone: '#687382', trim: '#D6D9E0', moss: '#4C9A6A', brass: '#D4A24C' },
        amethyst_arcane: { crystal: '#C98BFF', shard: '#9A54E6', core: '#FF4FD8', stone: '#5E6275', trim: '#DDD6E8', moss: '#488B68', brass: '#CFA052' },
        emerald_sanctum: { crystal: '#6EF2B6', shard: '#34C785', core: '#2BFF9A', stone: '#64726D', trim: '#DCE4DC', moss: '#56A846', brass: '#D6AA4E' },
        solar_citrine: { crystal: '#FFE07A', shard: '#F5B53B', core: '#FF9E2C', stone: '#756C63', trim: '#E8DFCF', moss: '#689C4E', brass: '#C88D38' }
    };
    const pal = PALETTES[colorway] || PALETTES.aether_cyan;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        spireH: spireHeight * S,
        clusterCount,
        hasRunicRings: hasRunicRings ? 1 : 0,
        rPlinthBot: 1.85 * S,
        rPlinthTop: 1.56 * S,
        plinthBaseH: 0.24 * S,
        plinthTierH: 0.20 * S,
        rSpireBot: 0.56 * S,
        rSpireBelly: 0.64 * S,
        rSpireShoulder: 0.34 * S,
        rHalo: 0.92 * S,
        weatheringStrength: roleProfile.weatheringPreset === 'worn' ? 0.15 : 0.08
    });

    const plinthTopY = L.plinthBaseH + L.plinthTierH;
    const spireBaseY = plinthTopY + 0.06 * S;

    const matCrystalShell = makeMat('mat_crystal_shell', 'glass_clear', {
        color: pal.crystal,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.68,
        side: THREE.FrontSide,
        depthWrite: false,
        transparentLayer: 'outer',
        hdrClearcoat: 1.0,
        hdrClearcoatRoughness: 0.08,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.28 : 0.08,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.28,
        nightUseAccent: true
    });

    const matCrystalShard = makeMat('mat_crystal_shard', 'glass_clear', {
        color: pal.shard,
        roughness: 0.12,
        metalness: 0.16,
        transparent: true,
        opacity: 0.78,
        side: THREE.FrontSide,
        depthWrite: false,
        transparentLayer: 'inner',
        hdrClearcoat: 0.9,
        hdrClearcoatRoughness: 0.10,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 0.22 : 0.06,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.06,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.22,
        nightUseAccent: true
    });

    const matCrystalCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.14,
        metalness: 0.12,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.36,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matCrystalCore, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.25] });

    const matStone = makeMat('mat_spire_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        weathering: 'subtle'
    });

    const matTrim = makeMat('mat_spire_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'stone'
    });

    const matMoss = makeMat('mat_spire_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.86,
        metalness: 0.02
    });

    const matBrass = makeMat('mat_spire_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });

    const matRuneDecal = makeCanvasDecal('mat_spire_rune_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.stone,
            primaryColor: pal.brass,
            accentColor: coreHex
        });
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.10,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aether_cyan;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_crystal_shell) {
            matByName.mat_crystal_shell.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_shell, cHex, 0.08);
            setNightEmissive(matByName.mat_crystal_shell, cHex, 0.28);
        }
        if (matByName.mat_crystal_shard) {
            matByName.mat_crystal_shard.color.set(p.shard);
            setDayEmissive(matByName.mat_crystal_shard, cHex, 0.06);
            setNightEmissive(matByName.mat_crystal_shard, cHex, 0.22);
        }
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(cHex);
            setDayEmissive(matByName.mat_crystal_core, cHex, 0.36);
            setNightEmissive(matByName.mat_crystal_core, cHex, 1.55);
        }
        if (matByName.mat_spire_stone) matByName.mat_spire_stone.color.set(p.stone);
        if (matByName.mat_spire_trim) matByName.mat_spire_trim.color.set(p.trim);
        if (matByName.mat_spire_moss) matByName.mat_spire_moss.color.set(p.moss);
        if (matByName.mat_spire_brass) matByName.mat_spire_brass.color.set(p.brass);
        if (matByName.mat_spire_rune_decal) {
            setDayEmissive(matByName.mat_spire_rune_decal, cHex, 0.10);
            setNightEmissive(matByName.mat_spire_rune_decal, cHex, 0.75);
        }
    });

    // 1. Stepped Octagonal Stone Plinth (grounded strictly at y = 0, clean step offsets)
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rPlinthBot, 0],
        [L.rPlinthBot, L.plinthBaseH * 0.78],
        [L.rPlinthBot - 0.07 * S, L.plinthBaseH],
        [0, L.plinthBaseH]
    ], 8)), 0.14, 0.40);
    const plinthBase = markNamedPart(makeMesh('spire_plinth_base', plinthBaseGeo, matStone));
    plinthBase.rotation.y = Math.PI / 8;
    animGroup.add(plinthBase);

    const plinthTierGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.plinthBaseH - 0.01 * S],
        [L.rPlinthTop, L.plinthBaseH - 0.01 * S],
        [L.rPlinthTop - 0.04 * S, plinthTopY * 0.94],
        [L.rPlinthTop - 0.10 * S, plinthTopY],
        [0, plinthTopY]
    ], 8)), 0.14, 0.40);
    const plinthTier = markNamedPart(makeMesh('spire_plinth_tier', plinthTierGeo, matTrim));
    plinthTier.rotation.y = Math.PI / 8;
    animGroup.add(plinthTier);

    // 2. Porous Sculpted Rock Cradle (makeImplicitBlob + makeFaceted)
    const rockCradleGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, plinthTopY + 0.14 * S, 0], r: [0.92 * S, 0.34 * S, 0.88 * S] },
        { op: 'add', pos: [0.46 * S, plinthTopY + 0.12 * S, 0.24 * S], r: [0.44 * S, 0.26 * S, 0.42 * S] },
        { op: 'add', pos: [-0.48 * S, plinthTopY + 0.16 * S, -0.22 * S], r: [0.48 * S, 0.30 * S, 0.44 * S] },
        { op: 'add', pos: [-0.18 * S, plinthTopY + 0.10 * S, 0.52 * S], r: [0.40 * S, 0.22 * S, 0.38 * S] },
        { op: 'sub', pos: [0.16 * S, plinthTopY + 0.36 * S, 0.44 * S], r: 0.22 * S }
    ], { resolution: 18, blend: 0.18 * S, noiseAmp: 0.03 * S, noiseFreq: 2.2 })), 0.14, 0.42);
    const rockCradle = markNamedPart(makeMesh('spire_rock_cradle', rockCradleGeo, matStone));
    animGroup.add(rockCradle);

    // 3. Hero Central Translucent Crystal Spire + Inner Glowing Core
    const evalSpireRadiusAtY = (y) => {
        const t = Math.max(0, Math.min(1, (y - spireBaseY) / L.spireH));
        if (t < 0.24) return L.rSpireBot + (L.rSpireBelly - L.rSpireBot) * (t / 0.24);
        if (t < 0.78) return L.rSpireBelly + (L.rSpireShoulder - L.rSpireBelly) * ((t - 0.24) / 0.54);
        return L.rSpireShoulder * (1 - (t - 0.78) / 0.22);
    };

    const mainSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.14 * S],
        [L.rSpireBot * 0.94, -0.14 * S],
        [L.rSpireBot, 0],
        [L.rSpireBelly, L.spireH * 0.24],
        [L.rSpireShoulder, L.spireH * 0.78],
        [0, L.spireH]
    ], 6)), 0.24, 0.32);
    const mainSpire = markNamedPart(makeMesh('crystal_spire_main', mainSpireGeo, matCrystalShell));
    mainSpire.position.set(0, spireBaseY, 0);
    mainSpire.rotation.y = Math.PI / 6;
    animGroup.add(mainSpire);

    const coreH = L.spireH * 0.72;
    const coreGeo = makeFaceted(makeLatheProfile([
        [0, 0.04 * S],
        [L.rSpireBot * 0.38, 0.04 * S],
        [L.rSpireBelly * 0.42, coreH * 0.30],
        [L.rSpireShoulder * 0.36, coreH * 0.78],
        [0, coreH]
    ], 6));
    const innerCore = markNamedPart(makeMesh('crystal_spire_core', coreGeo, matCrystalCore, false));
    innerCore.position.set(0, spireBaseY + 0.06 * S, 0);
    innerCore.rotation.y = Math.PI / 6;
    animGroup.add(innerCore);

    // 4. Flanking Satellite Crystal Cluster (structure knob: clusterCount 4..8, clamped inside plinth)
    const maxShardOrbit = L.rPlinthTop - 0.48 * S;
    for (let i = 0; i < L.clusterCount; i++) {
        const ang = (i / L.clusterCount) * Math.PI * 2 + 0.32 + (rand() - 0.5) * 0.16;
        const heightFrac = 0.26 + ((i % 3) * 0.11) + rand() * 0.08;
        const shardH = L.spireH * heightFrac;
        const rShard = (0.16 + ((i + 1) % 3) * 0.045) * S;
        const orbitR = Math.min(maxShardOrbit, (0.58 + (i % 2) * 0.22) * S);
        const tilt = 0.22 + (i % 3) * 0.09 + rand() * 0.05;

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.14 * S],
            [rShard * 0.85, -0.14 * S],
            [rShard, shardH * 0.18],
            [rShard * 0.72, shardH * 0.76],
            [0, shardH]
        ], 6)), 0.22, 0.34);
        const shard = markNamedPart(makeMesh(`crystal_shard_${i + 1}`, shardGeo, matCrystalShard));
        shard.position.set(Math.cos(ang) * orbitR, spireBaseY - 0.04 * S, Math.sin(ang) * orbitR);
        shard.rotation.order = 'YXZ';
        shard.rotation.y = -ang + Math.PI * 0.5;
        shard.rotation.x = tilt;
        animGroup.add(shard);
    }

    // 5. Mini Base Crystal Sprouts (tertiary silhouette breakup)
    const sproutPlacements = [
        [0.42 * S, 0.74 * S, 0.34, -0.25, 0.72 * S],
        [-0.78 * S, 0.36 * S, 0.28, 1.15, 0.62 * S],
        [0.14 * S, -0.82 * S, -0.32, 0.42, 0.68 * S]
    ];
    for (let si = 0; si < sproutPlacements.length; si++) {
        const [sx, sz, rx, ry, sh] = sproutPlacements[si];
        const rSpr = 0.11 * S;
        const sprGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.08 * S],
            [rSpr, 0],
            [rSpr * 0.78, sh * 0.72],
            [0, sh]
        ], 5)), 0.20, 0.36);
        const sprout = makeMesh(`crystal_sprout_${si + 1}`, sprGeo, matCrystalShell);
        sprout.position.set(sx, plinthTopY - 0.02 * S, sz);
        sprout.rotation.set(rx, ry, 0.12 * (si - 1));
        animGroup.add(sprout);
    }

    // 6. Cloud-Puff Vinyl Moss Cushions (tucked on plinth seams)
    const mossGeo = makeSmoothBlob(0.26 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.15 });
    for (const [mi, mx, mz, myScale] of [
        [1, -0.64 * S, 0.68 * S, 1.0],
        [2, 0.88 * S, -0.32 * S, 0.9],
        [3, -0.26 * S, -0.92 * S, 1.05],
        [4, 0.28 * S, 0.94 * S, 0.85]
    ]) {
        const moss = makeMesh(`spire_moss_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, plinthTopY + 0.08 * S * myScale, mz);
        moss.scale.set(myScale, myScale, myScale);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 7. Hero Asymmetric Focal #1: Elven Rune Stele Tablet (front-right plinth terrace, clamped inside footprint)
    const steleGroup = makeOffsetGroup(animGroup, 'rune_stele_offset', [0, -0.34, 0], [0.76 * S, plinthTopY, 0.78 * S]);
    const steleBody = markNamedPart(makeMesh('elven_rune_stele', makeRecessedPanel(0.48 * S, 0.76 * S, 0.18 * S, 0.06 * S, 0.045 * S, 0.018 * S), matTrim));
    steleBody.position.set(0, 0.34 * S, 0);
    steleGroup.add(steleBody);
    const steleCap = makeMesh('elven_rune_stele_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.10 * S, 0.22 * S, 0.025 * S, 2, 2.5)), matBrass);
    steleCap.position.set(0, 0.74 * S, 0);
    steleGroup.add(steleCap);
    mountSurfaceDecal('elven_stele_filigree', steleBody, matRuneDecal, [0.34 * S, 0.56 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S, parent: steleGroup
    });

    // 8. Hero Asymmetric Focal #2: Weathered Elven Broken Pillar (back-left silhouette balance)
    const pillarBase = markNamedPart(makeMesh('broken_pillar_base', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.46 * S, 0.03 * S, 2, 2.5)), matTrim));
    pillarBase.position.set(-0.78 * S, plinthTopY + 0.06 * S, -0.68 * S);
    pillarBase.rotation.y = 0.42;
    animGroup.add(pillarBase);

    const pillarShaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.16 * S, 0.92 * S],
        [0.12 * S, 1.06 * S],
        [0, 1.02 * S]
    ], 8)), 0.14, 0.42);
    const pillarShaft = makeMesh('broken_pillar_shaft', pillarShaftGeo, matStone);
    pillarShaft.position.set(-0.78 * S, plinthTopY + 0.12 * S, -0.68 * S);
    pillarShaft.rotation.set(0.06, 0.42, -0.05);
    animGroup.add(pillarShaft);

    // 9. Three Plinth Perimeter Glow Nodes (clamped inside plinth edge, <= 10% emissive accent)
    const pedestalGeo = makeRoundedBox(0.22 * S, 0.14 * S, 0.22 * S, 0.03 * S, 2, 2.5);
    const gemGeo = makeFaceted(makeLatheProfile([[0, 0], [0.065 * S, 0.06 * S], [0, 0.14 * S]], 6));
    for (const [gi, gang] of [[1, Math.PI * 0.72], [2, -Math.PI * 0.25], [3, Math.PI * 1.48]]) {
        const gr = L.rPlinthTop - 0.30 * S;
        const gx = Math.cos(gang) * gr;
        const gz = Math.sin(gang) * gr;
        const ped = makeMesh(`plinth_lantern_ped_${gi}`, pedestalGeo, matBrass);
        ped.position.set(gx, plinthTopY + 0.05 * S, gz);
        ped.rotation.y = -gang;
        const gem = makeMesh(`plinth_lantern_gem_${gi}`, gemGeo, matCrystalCore, false);
        gem.position.set(gx, plinthTopY + 0.11 * S, gz);
        animGroup.add(ped, gem);
    }
    pedestalGeo.dispose();
    gemGeo.dispose();

    // 10. Optional Runic Brass Collar, Helical Crystal-Hugging Ribbon & Levitating Halo (structure knob)
    if (hasRunicRings) {
        const collarY = spireBaseY + L.spireH * 0.14;
        const rCollar = evalSpireRadiusAtY(collarY) + 0.03 * S;
        const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [rCollar - 0.04 * S, -0.09 * S],
            [rCollar + 0.06 * S, -0.06 * S],
            [rCollar + 0.07 * S, 0.06 * S],
            [rCollar - 0.04 * S, 0.09 * S],
            [rCollar - 0.04 * S, -0.09 * S]
        ], 6)), 0.18, 0.35);
        const brassCollar = markNamedPart(makeMesh('spire_brass_collar', collarGeo, matBrass));
        brassCollar.position.set(0, collarY, 0);
        brassCollar.rotation.y = Math.PI / 6;
        animGroup.add(brassCollar);

        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.20 * S, 0.09 * S, 0.02 * S, 1, 2.5));
        for (let ci = 0; ci < 6; ci++) {
            const cAng = (ci / 6) * Math.PI * 2 + Math.PI / 6;
            const clasp = makeMesh(`spire_collar_clasp_${ci + 1}`, claspGeo, matBrass);
            clasp.position.set(Math.cos(cAng) * (rCollar + 0.04 * S), collarY, Math.sin(cAng) * (rCollar + 0.04 * S));
            clasp.rotation.y = -cAng + Math.PI * 0.5;
            animGroup.add(clasp);
        }
        claspGeo.dispose();

        const ribbonY0 = spireBaseY + L.spireH * 0.16;
        const ribbonY1 = spireBaseY + L.spireH * 0.68;
        const ribbonGeo = wrapRibbonOnSurface(evalSpireRadiusAtY, ribbonY0, ribbonY1, {
            turns: 1.35,
            samples: 44,
            thickness: 0.036 * S,
            width: 0.088 * S,
            embed: 0.008 * S,
            startDeg: 30,
            profile: 'strap'
        });
        const helicalRibbon = markNamedPart(makeMesh('spire_helical_ribbon', ribbonGeo, matBrass));
        animGroup.add(helicalRibbon);

        // Zeroed beacon_core pivot for levitating halo & orbiting crystal motes
        const beaconCore = mountPivotAtLocal('beacon_core', animGroup, [0, spireBaseY + L.spireH * 0.72, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.05 * S, bobHz: 0.6 }
        });
        const haloOffset = makeOffsetGroup(beaconCore, 'beacon_halo_offset', [0.16, 0, -0.10], [0, 0, 0]);

        const haloGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [L.rHalo - 0.055 * S, -0.045 * S],
            [L.rHalo + 0.055 * S, -0.032 * S],
            [L.rHalo + 0.055 * S, 0.032 * S],
            [L.rHalo - 0.055 * S, 0.045 * S],
            [L.rHalo - 0.055 * S, -0.045 * S]
        ], 12)), 0.18, 0.35);
        const haloRing = markNamedPart(makeMesh('spire_halo_ring', haloGeo, matBrass));
        haloRing.userData.allowFloat = true;
        haloOffset.add(haloRing);

        const moteGeo = makeFaceted(makeLatheProfile([
            [0, -0.16 * S],
            [0.085 * S, 0],
            [0, 0.20 * S]
        ], 6));
        for (let mi = 0; mi < 3; mi++) {
            const mAng = (mi / 3) * Math.PI * 2;
            const mote = makeMesh(`spire_mote_${mi + 1}`, moteGeo, matCrystalCore, false);
            mote.position.set(Math.cos(mAng) * (L.rHalo + 0.08 * S), 0.04 * S * (mi - 1), Math.sin(mAng) * (L.rHalo + 0.08 * S));
            mote.userData.allowFloat = true;
            haloOffset.add(mote);
        }
        moteGeo.dispose();
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, plinthTopY, L.rPlinthTop * 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, spireBaseY + L.spireH + 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([plinthBase, plinthTier, rockCradle], { name: 'col_spire_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mainSpire, { name: 'col_spire_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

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