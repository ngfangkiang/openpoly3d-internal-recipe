// Asset: glowing_moss_clump | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'glowing_moss_clump',
    name: 'Glowing Moss Clump',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_scatter', 'night_glow', 'ground_cover', 'equippable_sockets'],
    sceneTags: ['moss', 'glowing', 'bioluminescent', 'scatter', 'nature', 'cave', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_cyan', options: ['emerald_cyan', 'twilight_violet', 'amber_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clumpSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.05 },
        hasSporeCaps: { type: 'boolean', group: 'structure', default: true },
        hasCrystalShard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Glow Clump', values: { colorway: 'emerald_cyan', accentColor: '', clumpSpread: 1.0, hasSporeCaps: true, hasCrystalShard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Cave Patch', values: { colorway: 'emerald_cyan', accentColor: '', clumpSpread: 0.75, hasSporeCaps: false, hasCrystalShard: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Lush Twilight Cluster', values: { colorway: 'twilight_violet', accentColor: '', clumpSpread: 1.25, hasSporeCaps: true, hasCrystalShard: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Bloom', values: { colorway: 'emerald_cyan', accentColor: '#00E5FF', clumpSpread: 1.05, hasSporeCaps: true, hasCrystalShard: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Amber Spore Mound', values: { colorway: 'amber_spore', accentColor: '#FF9E2C', clumpSpread: 1.15, hasSporeCaps: true, hasCrystalShard: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['bioluminescent_mushroom_ring', 'cave_quartz_cluster', 'mossy_stepping_stones', 'ancient_forest_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeImplicitBlob, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_cyan', 'twilight_violet', 'amber_spore'], 'emerald_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clumpSpread = clamp(options.clumpSpread, 0.75, 1.25, 1.0);
    const hasSporeCaps = options.hasSporeCaps !== undefined ? Boolean(options.hasSporeCaps) : true;
    const hasCrystalShard = options.hasCrystalShard !== undefined ? Boolean(options.hasCrystalShard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clumpSpread, hasSporeCaps, hasCrystalShard, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_cyan: {
            soil: '#4B3C32', rock: '#68737E', mossDark: '#266343', mossLight: '#49A868',
            cap: '#2D8B88', stem: '#DFEFE6', crystal: '#7CF2FF', glow: '#00E5FF', bark: '#6A4A30'
        },
        twilight_violet: {
            soil: '#3F3545', rock: '#63687A', mossDark: '#2B5958', mossLight: '#4C938C',
            cap: '#7B4FA3', stem: '#E8DFF2', crystal: '#D29CFF', glow: '#D946EF', bark: '#584038'
        },
        amber_spore: {
            soil: '#524032', rock: '#76736A', mossDark: '#3A6633', mossLight: '#6EA844',
            cap: '#C96D2E', stem: '#F5E8D0', crystal: '#FFD27A', glow: '#FF9E2C', bark: '#6E492A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: clumpSpread * S,
        baseH: 0.11 * S,
        rSoil: 0.42 * clumpSpread * S,
        rHeroRock: 0.21 * S,
        rMidRock: 0.13 * S,
        rSmallRock: 0.095 * S,
        rMossHero: 0.24 * clumpSpread * S,
        hasSporeCaps,
        hasCrystalShard
    });

    const matSoil = makeMat('mat_moss_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.02, aoBottom: 0.46 });
    const matRock = makeMat('mat_moss_rock', 'stone_mineral', { color: pal.rock, roughness: 0.88, metalness: 0.03, microKind: 'stone', weathering: roleProfile.weatheringPreset });
    const matBark = makeMat('mat_moss_bark', 'wood_natural', { color: pal.bark, roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    const matMossDark = makeMat('mat_moss_base', 'primary_surface', { color: pal.mossDark, roughness: 0.82, metalness: 0.02, aoBottom: 0.50 });
    const matMossLight = makeMat('mat_moss_cushion', 'secondary_trim', { color: pal.mossLight, roughness: 0.68, metalness: 0.04, aoBottom: 0.58 });
    const matCap = makeMat('mat_spore_cap', 'organic_skin', { color: pal.cap, roughness: 0.42, metalness: 0.05 });
    const matStem = makeMat('mat_spore_stem', 'organic_skin', { color: pal.stem, roughness: 0.56, metalness: 0.02 });
    const matCrystal = makeMat('mat_moss_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18, hdrClearcoat: 0.85,
        transparent: true, opacity: 0.84, depthWrite: false
    });
    const matGlow = makeMat('mat_moss_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.75, 1.35] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', { size: 256, baseColor: pal.mossDark, tipColor: pal.mossLight });
    const matFern = makeMat('mat_moss_fern', 'primary_surface', {
        color: '#FFFFFF', map: fernTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.64, metalness: 0.02, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_moss_soil) matByName.mat_moss_soil.color.set(p.soil);
        if (matByName.mat_moss_rock) matByName.mat_moss_rock.color.set(p.rock);
        if (matByName.mat_moss_bark) matByName.mat_moss_bark.color.set(p.bark);
        if (matByName.mat_moss_base) matByName.mat_moss_base.color.set(p.mossDark);
        if (matByName.mat_moss_cushion) matByName.mat_moss_cushion.color.set(p.mossLight);
        if (matByName.mat_spore_cap) matByName.mat_spore_cap.color.set(p.cap);
        if (matByName.mat_spore_stem) matByName.mat_spore_stem.color.set(p.stem);
        if (matByName.mat_moss_crystal) matByName.mat_moss_crystal.color.set(p.crystal);
        if (matByName.mat_moss_glow) {
            matByName.mat_moss_glow.color.set(g);
            setDayEmissive(matByName.mat_moss_glow, g, 0.35);
            setNightEmissive(matByName.mat_moss_glow, g, 1.65);
        }
    });

    const soilGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.06 * S, 0], rx: L.rSoil * 1.04, ry: L.baseH * 0.85, rz: L.rSoil * 0.94 },
        { op: 'add', pos: [-0.18 * L.spread, 0.07 * S, -0.10 * L.spread], rx: L.rSoil * 0.68, ry: L.baseH * 0.92, rz: L.rSoil * 0.62 },
        { op: 'add', pos: [0.20 * L.spread, 0.055 * S, 0.12 * L.spread], rx: L.rSoil * 0.60, ry: L.baseH * 0.78, rz: L.rSoil * 0.56 },
        { op: 'add', pos: [0.12 * L.spread, 0.05 * S, -0.18 * L.spread], rx: L.rSoil * 0.52, ry: L.baseH * 0.74, rz: L.rSoil * 0.52 }
    ], { resolution: 20, blend: 0.12 * S, noiseAmp: 0.012 * S, noiseFreq: 4.8, creaseAO: 0.24 });
    const soilBase = markNamedPart(makeMesh('moss_soil_bed', soilGeo, matSoil));
    animGroup.add(soilBase);

    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rHeroRock, {
        wSeg: 10, hSeg: 8, amp: 0.11, freq: 2.2, scaleX: 1.15, scaleY: 0.96, scaleZ: 0.92, seed: 11
    })));
    const heroRock = markNamedPart(makeMesh('hero_cave_boulder', heroRockGeo, matRock));
    heroRock.position.set(-0.16 * L.spread, 0.19 * S, -0.11 * L.spread);
    heroRock.rotation.set(0.06, 0.34, -0.05);
    animGroup.add(heroRock);

    const midRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rMidRock, {
        wSeg: 9, hSeg: 7, amp: 0.12, freq: 2.4, scaleX: 1.20, scaleY: 0.74, scaleZ: 1.02, seed: 23
    })));
    const midRock = makeMesh('side_cave_rock', midRockGeo, matRock);
    midRock.position.set(0.22 * L.spread, 0.11 * S, 0.14 * L.spread);
    midRock.rotation.set(-0.04, -0.52, 0.05);
    animGroup.add(midRock);

    const smallRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rSmallRock, {
        wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.6, scaleX: 1.12, scaleY: 0.78, scaleZ: 0.94, seed: 37
    })));
    const smallRock = makeMesh('rear_cave_rock', smallRockGeo, matRock);
    smallRock.position.set(0.14 * L.spread, 0.10 * S, -0.22 * L.spread);
    smallRock.rotation.set(0.05, 0.85, -0.04);
    animGroup.add(smallRock);

    const mossCushionSpecs = [
        { name: 'moss_cushion_hero', pos: [0.02 * L.spread, 0.15 * S, 0.02 * L.spread], r: L.rMossHero, sx: 1.18, sy: 0.62, sz: 1.06, mat: matMossLight, seed: 41 },
        { name: 'moss_cushion_front_l', pos: [-0.19 * L.spread, 0.12 * S, 0.14 * L.spread], r: L.rMossHero * 0.78, sx: 1.16, sy: 0.56, sz: 1.08, mat: matMossDark, seed: 53 },
        { name: 'moss_cushion_back_r', pos: [0.16 * L.spread, 0.14 * S, -0.10 * L.spread], r: L.rMossHero * 0.82, sx: 1.10, sy: 0.66, sz: 1.02, mat: matMossDark, seed: 67 },
        { name: 'moss_cushion_crown', pos: [-0.08 * L.spread, 0.28 * S, -0.06 * L.spread], r: L.rMossHero * 0.56, sx: 1.12, sy: 0.52, sz: 1.04, mat: matMossLight, seed: 79 },
        { name: 'moss_cushion_apron_r', pos: [0.22 * L.spread, 0.10 * S, 0.00 * L.spread], r: L.rMossHero * 0.62, sx: 1.08, sy: 0.54, sz: 1.14, mat: matMossLight, seed: 89 }
    ];
    for (const c of mossCushionSpecs) {
        const geo = makeSmoothBlob(c.r, { wSeg: 12, hSeg: 9, amp: 0.11, freq: 3.1, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: c.seed });
        const m = markNamedPart(makeMesh(c.name, geo, c.mat));
        m.position.set(c.pos[0], c.pos[1], c.pos[2]);
        m.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(m);
    }

    const rBulb = 0.026 * S;
    const bulbGeo = makeLatheProfile([
        [0, 0],
        [rBulb * 0.72, rBulb * 0.25],
        [rBulb * 1.0, rBulb * 0.95],
        [rBulb * 0.68, rBulb * 1.75],
        [0, rBulb * 2.15]
    ], 10);
    const dewPodCoords = [
        [0.03 * L.spread, 0.27 * S, 0.08 * L.spread, 0.055 * S, 0.015 * S, 0.02 * S],
        [-0.08 * L.spread, 0.34 * S, -0.02 * L.spread, 0.062 * S, -0.02 * S, 0.015 * S],
        [-0.20 * L.spread, 0.19 * S, 0.18 * L.spread, 0.050 * S, -0.025 * S, 0.022 * S],
        [0.14 * L.spread, 0.22 * S, -0.14 * L.spread, 0.058 * S, 0.02 * S, -0.02 * S],
        [0.24 * L.spread, 0.16 * S, -0.02 * L.spread, 0.048 * S, 0.024 * S, 0.01 * S]
    ];
    for (let i = 0; i < dewPodCoords.length; i++) {
        const [px, py, pz, stemH, dx, dz] = dewPodCoords[i];
        const stemGeo = makeTaperedTube([
            [px, py - 0.03 * S, pz],
            [px + dx * 0.45, py + stemH * 0.5, pz + dz * 0.45],
            [px + dx, py + stemH, pz + dz]
        ], [0.008 * S, 0.006 * S, 0.005 * S], 6, 6);
        const stem = makeMesh(`glow_pod_stem_${i + 1}`, stemGeo, matMossLight);
        const pod = makeMesh(`glow_dew_pod_${i + 1}`, bulbGeo, matGlow, false);
        pod.position.set(px + dx, py + stemH - 0.004 * S, pz + dz);
        pod.rotation.set(dz * 2.8, i * 1.1, -dx * 2.8);
        animGroup.add(stem, pod);
    }
    bulbGeo.dispose();

    const fernPlacements = [
        [-0.29 * L.spread, 0.09 * S, 0.04 * L.spread, 0.4],
        [0.02 * L.spread, 0.09 * S, -0.27 * L.spread, 2.4],
        [0.29 * L.spread, 0.08 * S, 0.09 * L.spread, -1.2]
    ];
    for (let i = 0; i < fernPlacements.length; i++) {
        const [fx, fy, fz, fyRot] = fernPlacements[i];
        const fern = makeGroundFoliageClump(`moss_fern_tuft_${i + 1}`, matFern, {
            blades: 5, width: 0.18 * S, height: 0.15 * S, tiltDeg: 40
        });
        fern.position.set(fx, fy, fz);
        fern.rotation.y = fyRot;
        animGroup.add(fern);
    }

    const twigGeo = makeTaperedTube([
        [-0.31 * L.spread, 0.085 * S, 0.20 * L.spread],
        [-0.17 * L.spread, 0.125 * S, 0.25 * L.spread],
        [-0.03 * L.spread, 0.115 * S, 0.29 * L.spread]
    ], [0.022 * S, 0.017 * S, 0.011 * S], 8, 6);
    const twig = markNamedPart(makeMesh('mossy_fallen_twig', twigGeo, matBark));
    animGroup.add(twig);

    const pebbleGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.0, seed: 101 });
    for (const [pi, px, pz, pr] of [[1, 0.06 * L.spread, 0.28 * L.spread, 0.5], [2, -0.26 * L.spread, -0.20 * L.spread, 1.9]]) {
        const peb = makeMesh(`moss_pebble_${pi}`, pebbleGeo, matRock);
        peb.position.set(px, 0.075 * S, pz);
        peb.rotation.y = pr;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const runeMat = makeCanvasDecal('mat_moss_rune_glyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: pal.rock, primaryColor: glowHex, accentColor: pal.mossLight });
    }, {
        width: 512, height: 512, roughness: 0.36, metalness: 0.12, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('boulder_moss_rune', heroRock, runeMat, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    if (L.hasSporeCaps) {
        const mushroomSpecs = [
            { id: 1, base: [0.11 * L.spread, 0.17 * S, 0.10 * L.spread], top: [0.14 * L.spread, 0.36 * S, 0.13 * L.spread], rStem: 0.022 * S, rCap: 0.092 * S, hCap: 0.075 * S, tilt: [0.14, 0.2, -0.16] },
            { id: 2, base: [0.21 * L.spread, 0.15 * S, 0.06 * L.spread], top: [0.25 * L.spread, 0.28 * S, 0.07 * L.spread], rStem: 0.017 * S, rCap: 0.066 * S, hCap: 0.056 * S, tilt: [0.10, -0.4, -0.24] },
            { id: 3, base: [0.06 * L.spread, 0.18 * S, 0.18 * L.spread], top: [0.07 * L.spread, 0.25 * S, 0.21 * L.spread], rStem: 0.014 * S, rCap: 0.048 * S, hCap: 0.042 * S, tilt: [0.22, 0.7, -0.08] }
        ];
        for (const ms of mushroomSpecs) {
            const mid = [
                (ms.base[0] + ms.top[0]) * 0.5 + 0.008 * S,
                (ms.base[1] + ms.top[1]) * 0.5,
                (ms.base[2] + ms.top[2]) * 0.5 + 0.006 * S
            ];
            const sGeo = makeTaperedTube([[ms.base[0], ms.base[1] - 0.03 * S, ms.base[2]], mid, ms.top], [ms.rStem * 1.18, ms.rStem * 0.88, ms.rStem * 0.72], 8, 8);
            const stemMesh = makeMesh(`spore_cap_stem_${ms.id}`, sGeo, matStem);

            const capGeo = makeLatheProfile([
                [0, 0],
                [ms.rCap * 0.88, 0.004 * S],
                [ms.rCap * 1.0, ms.hCap * 0.22],
                [ms.rCap * 0.86, ms.hCap * 0.62],
                [ms.rCap * 0.45, ms.hCap * 0.92],
                [0, ms.hCap]
            ], 14);
            const capMesh = markNamedPart(makeMesh(`spore_cap_dome_${ms.id}`, capGeo, matCap));
            capMesh.position.set(ms.top[0], ms.top[1] - 0.008 * S, ms.top[2]);
            capMesh.rotation.set(ms.tilt[0], ms.tilt[1], ms.tilt[2]);

            const gillGeo = makeLatheProfile([
                [0, 0],
                [ms.rCap * 0.78, 0.002 * S],
                [ms.rCap * 0.76, 0.012 * S],
                [0, 0.014 * S]
            ], 12);
            const gillMesh = makeMesh(`spore_cap_gills_${ms.id}`, gillGeo, matGlow, false);
            gillMesh.position.set(ms.top[0], ms.top[1] - 0.011 * S, ms.top[2]);
            gillMesh.rotation.set(ms.tilt[0], ms.tilt[1], ms.tilt[2]);

            animGroup.add(stemMesh, capMesh, gillMesh);
        }
    }

    if (L.hasCrystalShard) {
        const shardSpecs = [
            { id: 1, pos: [-0.21 * L.spread, 0.25 * S, -0.14 * L.spread], rBase: 0.044 * S, h: 0.24 * S, rot: [-0.20, 0.35, 0.26] },
            { id: 2, pos: [-0.14 * L.spread, 0.26 * S, -0.20 * L.spread], rBase: 0.032 * S, h: 0.18 * S, rot: [-0.32, -0.50, 0.08] },
            { id: 3, pos: [-0.26 * L.spread, 0.20 * S, -0.07 * L.spread], rBase: 0.028 * S, h: 0.14 * S, rot: [0.14, 0.90, 0.42] }
        ];
        for (const sh of shardSpecs) {
            const rawShard = makeLatheProfile([
                [0, 0],
                [sh.rBase * 0.85, sh.h * 0.08],
                [sh.rBase, sh.h * 0.68],
                [sh.rBase * 0.62, sh.h * 0.88],
                [0, sh.h]
            ], 6);
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(rawShard));
            const shardMesh = markNamedPart(makeMesh(`cave_crystal_shard_${sh.id}`, shardGeo, matCrystal));
            shardMesh.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
            shardMesh.rotation.set(sh.rot[0], sh.rot[1], sh.rot[2]);
            animGroup.add(shardMesh);
        }

        const coreGeo = makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.15, seed: 131 });
        const coreMesh = makeMesh('crystal_glow_seam', coreGeo, matGlow, false);
        coreMesh.position.set(-0.20 * L.spread, 0.26 * S, -0.14 * L.spread);
        animGroup.add(coreMesh);
    }

    addSocket('tile_center', animGroup, [0, 0.29 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0.08 * S, L.rSoil * 0.92], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_moss_clump_main', type: 'box', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(heroRock, { name: 'col_hero_boulder', type: 'sphere', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}