// Asset: desert_sandstone_cliff | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Stratified red-rock sandstone mesa cliff with wind-carved alcove, quartz cluster, and desert wayfinder outpost.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'desert_sandstone_cliff',
    name: 'Desert Sandstone Cliff',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_landmark', 'elevation_ledge', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['cliff', 'sandstone', 'desert', 'mesa', 'canyon', 'arid', 'rock', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_canyon', options: ['red_canyon', 'ochre_mesa', 'sun_bleached'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cliffHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.2, max: 5.8, step: 0.4 },
        hasOutpostAndCacti: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Canyon Cliff', values: { colorway: 'red_canyon', accentColor: '', cliffHeight: 4.4, hasOutpostAndCacti: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Ochre Outcrop', values: { colorway: 'ochre_mesa', accentColor: '', cliffHeight: 3.2, hasOutpostAndCacti: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Towering Mesa Spire', values: { colorway: 'red_canyon', accentColor: '', cliffHeight: 5.8, hasOutpostAndCacti: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Lantern Dusk Bluff', values: { colorway: 'ochre_mesa', accentColor: '#FF9E2C', cliffHeight: 4.8, hasOutpostAndCacti: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sun-Bleached Bare Bluff', values: { colorway: 'sun_bleached', accentColor: '#00E5FF', cliffHeight: 4.0, hasOutpostAndCacti: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['desert_oasis_palm', 'sandstone_canyon_arch', 'desert_nomad_tent', 'arid_saguaro_cactus'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeImplicitBlob, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_canyon', 'ochre_mesa', 'sun_bleached'], 'red_canyon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cliffHeight = clamp(options.cliffHeight, 3.2, 5.8, 4.4);
    const hasOutpostAndCacti = options.hasOutpostAndCacti !== undefined ? Boolean(options.hasOutpostAndCacti) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cliffHeight, hasOutpostAndCacti, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_canyon: {
            sand: '#E4C48A', rockMain: '#C45B3B', rockBand: '#DE8B52', rockDark: '#8F3E28',
            caprock: '#D67646', cactus: '#4E9452', bloom: '#F26B5B', sage: '#8A9E65',
            wood: '#7E5433', brass: '#D4A24C', crystal: '#7ADAF0', glow: '#FF9E2C'
        },
        ochre_mesa: {
            sand: '#E7CC96', rockMain: '#C98341', rockBand: '#E2AC64', rockDark: '#8E5829',
            caprock: '#D89A52', cactus: '#559A54', bloom: '#FF8A5C', sage: '#93A26A',
            wood: '#764E2E', brass: '#D8A852', crystal: '#8CE2D8', glow: '#FFAE38'
        },
        sun_bleached: {
            sand: '#EAE0C8', rockMain: '#CFA882', rockBand: '#E5CCB0', rockDark: '#9A7759',
            caprock: '#DEC09E', cactus: '#5E9C66', bloom: '#E86A78', sage: '#99A87E',
            wood: '#88674A', brass: '#C99B4E', crystal: '#84E6FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_canyon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cliffH = cliffHeight * S;
    const plinthH = 0.34 * S;
    const yBase = plinthH - 0.06 * S;
    const yTier1Top = yBase + cliffH * 0.28;
    const yTier2Top = yBase + cliffH * 0.56;
    const yTier3Top = yBase + cliffH * 0.80;
    const topPlateauY = yBase + cliffH;

    const L = strictLayout({
        S,
        cliffH,
        plinthW: 5.4 * S,
        plinthH,
        plinthD: 4.3 * S,
        yBase,
        yTier1Top,
        yTier2Top,
        yTier3Top,
        topPlateauY,
        terraceX: 1.32 * S,
        terraceY: yTier2Top,
        terraceZ: 0.42 * S,
        steleX: -1.16 * S,
        steleZ: 0.62 * S,
        alcoveX: -0.78 * S,
        alcoveZ: 0.92 * S,
        hasOutpostAndCacti: hasOutpostAndCacti ? 1 : 0
    });

    const matSand = makeMat('mat_cliff_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, aoMode: 'warm'
    });
    const matRockMain = makeMat('mat_cliff_rock_main', 'stone_mineral', {
        color: pal.rockMain, roughness: 0.87, metalness: 0.02, aoMode: 'warm'
    });
    const matRockBand = makeMat('mat_cliff_rock_band', 'secondary_trim', {
        color: pal.rockBand, roughness: 0.84, metalness: 0.03, aoMode: 'warm'
    });
    const matRockDark = makeMat('mat_cliff_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.89, metalness: 0.02, aoMode: 'warm'
    });
    const matCaprock = makeMat('mat_cliff_caprock', 'stone_mineral', {
        color: pal.caprock, roughness: 0.82, metalness: 0.03, aoMode: 'warm'
    });
    const matWood = makeMat('mat_cliff_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'bark'
    });
    const matCactus = makeMat('mat_cliff_cactus', 'organic_skin', {
        color: pal.cactus, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
    });
    const matBloom = makeMat('mat_cliff_bloom', 'cloth_accent', {
        color: pal.bloom, roughness: 0.42, metalness: 0.04
    });
    const matSage = makeMat('mat_cliff_sage', 'primary_surface', {
        color: pal.sage, roughness: 0.78, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_cliff_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_cliff_glass', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.68, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cliff_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_canyon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cliff_sand) matByName.mat_cliff_sand.color.set(p.sand);
        if (matByName.mat_cliff_rock_main) matByName.mat_cliff_rock_main.color.set(p.rockMain);
        if (matByName.mat_cliff_rock_band) matByName.mat_cliff_rock_band.color.set(p.rockBand);
        if (matByName.mat_cliff_rock_dark) matByName.mat_cliff_rock_dark.color.set(p.rockDark);
        if (matByName.mat_cliff_caprock) matByName.mat_cliff_caprock.color.set(p.caprock);
        if (matByName.mat_cliff_cactus) matByName.mat_cliff_cactus.color.set(p.cactus);
        if (matByName.mat_cliff_bloom) matByName.mat_cliff_bloom.color.set(p.bloom);
        if (matByName.mat_cliff_sage) matByName.mat_cliff_sage.color.set(p.sage);
        if (matByName.mat_cliff_wood) matByName.mat_cliff_wood.color.set(p.wood);
        if (matByName.mat_cliff_brass) matByName.mat_cliff_brass.color.set(p.brass);
        if (matByName.mat_cliff_glass) matByName.mat_cliff_glass.color.set(p.crystal);
        if (matByName.mat_cliff_glow) {
            matByName.mat_cliff_glow.color.set(g);
            setDayEmissive(matByName.mat_cliff_glow, g, 0.24);
            setNightEmissive(matByName.mat_cliff_glow, g, 1.55);
        }
    });

    const smoothTier = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.35;

    // 1. Sculpted Desert Dune Plinth (Bottom at y = 0)
    const plinth = markNamedPart(makeMesh(
        'cliff_sand_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, smoothTier),
        matSand
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // Wind-swept sand drifts banking smoothly against cliff base
    const driftSpecs = [
        ['sand_drift_front_r', 1.48 * S, 0.22 * S, 1.24 * S, 1.05 * S, 0.34, 0.72, 0.25],
        ['sand_drift_front_l', -1.52 * S, 0.20 * S, 1.18 * S, 0.96 * S, 0.30, 0.68, -0.32],
        ['sand_drift_rear_r', 1.38 * S, 0.24 * S, -1.26 * S, 1.08 * S, 0.36, 0.74, -0.45],
        ['sand_drift_rear_l', -1.42 * S, 0.22 * S, -1.16 * S, 0.98 * S, 0.32, 0.70, 0.40]
    ];
    for (const [dName, dx, dy, dz, rDrift, sy, sz, rotY] of driftSpecs) {
        const dGeo = makeSmoothBlob(rDrift, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.22, scaleY: sy, scaleZ: sz, seed: Math.round(rand() * 999) });
        const drift = makeMesh(dName, dGeo, matSand);
        drift.position.set(dx, dy, dz);
        drift.rotation.y = rotY;
        animGroup.add(drift);
    }

    // 2. Stratified Sedimentary Sandstone Mesa Tiers (Distinct Stepped Footprints, Zero Coplanar Faces)
    const tier1H = (L.yTier1Top - L.yBase) + 0.04 * S;
    const tier1Pts = [
        [-2.02 * S, 1.18 * S], [-0.95 * S, 1.42 * S], [0.55 * S, 1.34 * S], [1.96 * S, 1.08 * S],
        [2.18 * S, -0.18 * S], [1.72 * S, -1.36 * S], [0.18 * S, -1.52 * S], [-1.56 * S, -1.32 * S],
        [-2.14 * S, -0.12 * S]
    ];
    const tier1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(tier1Pts, tier1H, 0.09 * S, {
        axis: 'y', cornerRadius: 0.22 * S, bevelSegments: 2
    }), 0.12);
    const tier1 = markNamedPart(makeMesh('cliff_strata_base', tier1Geo, matRockDark));
    tier1.position.set(0, L.yBase + tier1H * 0.5 - 0.02 * S, 0);
    animGroup.add(tier1);

    const tier2H = (L.yTier2Top - L.yTier1Top) + 0.14 * S;
    const tier2Pts = [
        [-1.72 * S, 0.96 * S], [-0.42 * S, 1.12 * S], [1.66 * S, 0.98 * S], [1.92 * S, 0.05 * S],
        [1.46 * S, -1.16 * S], [-0.15 * S, -1.32 * S], [-1.52 * S, -1.04 * S], [-1.84 * S, 0.04 * S]
    ];
    const tier2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(tier2Pts, tier2H, 0.08 * S, {
        axis: 'y', cornerRadius: 0.20 * S, bevelSegments: 2
    }), 0.14);
    const tier2 = markNamedPart(makeMesh('cliff_strata_mid', tier2Geo, matRockMain));
    tier2.position.set(0.06 * S, L.yTier1Top + (L.yTier2Top - L.yTier1Top) * 0.5 - 0.03 * S, -0.04 * S);
    animGroup.add(tier2);

    const tier3H = (L.yTier3Top - L.yTier2Top) + 0.14 * S;
    const tier3Pts = [
        [-1.34 * S, 0.72 * S], [0.22 * S, 0.86 * S], [1.24 * S, 0.58 * S], [1.14 * S, -0.82 * S],
        [-0.24 * S, -1.08 * S], [-1.36 * S, -0.78 * S]
    ];
    const tier3Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(tier3Pts, tier3H, 0.08 * S, {
        axis: 'y', cornerRadius: 0.18 * S, bevelSegments: 2
    }), 0.13);
    const tier3 = markNamedPart(makeMesh('cliff_strata_neck', tier3Geo, matRockBand));
    tier3.position.set(-0.08 * S, L.yTier2Top + (L.yTier3Top - L.yTier2Top) * 0.5 - 0.03 * S, -0.10 * S);
    animGroup.add(tier3);

    // Tier 4: Cantilevered Caprock Overhang jutting asymmetrically toward +X / +Z
    const tier4H = (L.topPlateauY - L.yTier3Top) + 0.14 * S;
    const tier4Pts = [
        [-1.58 * S, 0.94 * S], [-0.18 * S, 1.24 * S], [1.44 * S, 1.06 * S], [1.62 * S, -0.18 * S],
        [1.16 * S, -1.04 * S], [-0.42 * S, -1.24 * S], [-1.54 * S, -0.84 * S]
    ];
    const tier4Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(tier4Pts, tier4H, 0.09 * S, {
        axis: 'y', cornerRadius: 0.22 * S, bevelSegments: 2
    }), 0.16);
    const tier4 = markNamedPart(makeMesh('cliff_caprock_overhang', tier4Geo, matCaprock));
    tier4.position.set(0.08 * S, L.yTier3Top + (L.topPlateauY - L.yTier3Top) * 0.5 - 0.04 * S, 0.04 * S);
    animGroup.add(tier4);

    // 3. Porous Wind-Carved Implicit Sandstone Core & Canyon Alcoves (makeImplicitBlob + makeFaceted)
    const coreH = L.cliffH * 0.86;
    const erodedGeoRaw = makeImplicitBlob([
        { op: 'add', a: [-0.45 * S, L.yBase + 0.35 * S, -0.15 * S], b: [-0.25 * S, L.yBase + coreH * 0.92, -0.05 * S], r: [1.35 * S, 1.05 * S] },
        { op: 'add', a: [0.62 * S, L.yBase + 0.32 * S, -0.22 * S], b: [0.48 * S, L.yBase + coreH * 0.86, 0.04 * S], r: [1.22 * S, 0.96 * S] },
        { op: 'add', a: [-0.10 * S, L.yBase + coreH * 0.55, 0.22 * S], b: [0.32 * S, L.yBase + coreH * 0.82, 0.35 * S], r: [0.98 * S, 0.82 * S] },
        { op: 'add', a: [-1.18 * S, L.yBase + 0.28 * S, -0.45 * S], b: [-0.95 * S, L.yBase + coreH * 0.62, -0.35 * S], r: [0.95 * S, 0.72 * S] },
        { op: 'sub', pos: [L.alcoveX, L.yBase + L.cliffH * 0.28, L.alcoveZ + 0.28 * S], r: 0.78 * S, k: 0.16 },
        { op: 'sub', pos: [0.92 * S, L.yBase + L.cliffH * 0.44, -1.18 * S], r: 0.74 * S, k: 0.16 }
    ], { resolution: 20, blend: 0.22, noiseAmp: 0.035, noiseFreq: 2.2, creaseAO: 0.26, seed: 107 });
    const erodedGeo = bakeConvexEdgeHighlight(makeFaceted(erodedGeoRaw), 0.14);
    const erodedCore = markNamedPart(makeMesh('cliff_eroded_core', erodedGeo, matRockMain));
    animGroup.add(erodedCore);

    // 4. Natural Wind-Carved Buttress Pillar Framing the Front-Left Alcove
    const buttressPts = [
        [-1.38 * S, L.yBase + 0.04 * S, 0.94 * S],
        [-1.44 * S, L.yBase + L.cliffH * 0.36, 0.88 * S],
        [-1.32 * S, L.yBase + L.cliffH * 0.68, 0.74 * S],
        [-1.16 * S, L.yTier3Top + 0.16 * S, 0.62 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeTaperedTube(buttressPts, [0.34 * S, 0.24 * S, 0.20 * S, 0.30 * S], 10, 7)),
        0.14
    );
    const buttress = markNamedPart(makeMesh('cliff_alcove_buttress', buttressGeo, matRockBand));
    animGroup.add(buttress);

    // 5. Top Caprock Outcrops (Rich Top-Down & Back-3/4 Silhouette)
    const topOutcrop1Geo = bakeConvexEdgeHighlight(makeFaceted(
        makeSmoothBlob(0.56 * S, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.45, scaleY: 0.54, scaleZ: 0.92, seed: 211 })
    ), 0.14);
    const topOutcrop1 = makeMesh('cliff_cap_ridge_l', topOutcrop1Geo, matRockMain);
    topOutcrop1.position.set(-0.62 * S, L.topPlateauY + 0.14 * S, -0.34 * S);
    topOutcrop1.rotation.set(0.04, 0.38, -0.05);
    animGroup.add(topOutcrop1);

    const topOutcrop2Geo = bakeConvexEdgeHighlight(makeFaceted(
        makeSmoothBlob(0.42 * S, { wSeg: 9, hSeg: 7, amp: 0.15, scaleX: 1.18, scaleY: 0.48, scaleZ: 1.05, seed: 229 })
    ), 0.14);
    const topOutcrop2 = makeMesh('cliff_cap_ridge_r', topOutcrop2Geo, matRockBand);
    topOutcrop2.position.set(0.74 * S, L.topPlateauY + 0.10 * S, -0.46 * S);
    topOutcrop2.rotation.set(-0.04, -0.52, 0.04);
    animGroup.add(topOutcrop2);

    // 6. Chiseled Talus Boulders Around Base (All Seated on Plinth, Zero Overhang)
    const boulderSpecs = [
        ['talus_boulder_fl', -1.86 * S, L.plinthH + 0.14 * S, 1.32 * S, 0.40 * S, [1.22, 0.76, 0.94], matRockMain],
        ['talus_boulder_fr', 1.72 * S, L.plinthH + 0.16 * S, 1.24 * S, 0.44 * S, [1.14, 0.82, 1.06], matRockDark],
        ['talus_boulder_fc', 0.24 * S, L.plinthH + 0.11 * S, 1.54 * S, 0.32 * S, [1.34, 0.66, 0.84], matRockBand],
        ['talus_boulder_rl', -1.78 * S, L.plinthH + 0.18 * S, -1.24 * S, 0.46 * S, [1.18, 0.84, 0.96], matRockMain],
        ['talus_boulder_rr', 1.66 * S, L.plinthH + 0.15 * S, -1.32 * S, 0.42 * S, [1.26, 0.72, 0.92], matRockDark],
        ['talus_boulder_rc', -0.18 * S, L.plinthH + 0.14 * S, -1.56 * S, 0.38 * S, [1.32, 0.68, 0.88], matCaprock]
    ];
    for (const [bName, bx, by, bz, rB, sc, bMat] of boulderSpecs) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(
            makeSmoothBlob(rB, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: sc[0], scaleY: sc[1], scaleZ: sc[2], seed: Math.round(rand() * 999) })
        ), 0.14);
        const boulder = makeMesh(bName, bGeo, bMat);
        boulder.position.set(bx, by, bz);
        boulder.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(boulder);
    }

    // 7. Alcove Desert Quartz Crystal Cluster (Localized Night Glow Accent)
    const quartzBed = makeMesh(
        'alcove_mineral_bed',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.30 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.46, scaleZ: 1.05, seed: 307 })), 0.12),
        matRockDark
    );
    quartzBed.position.set(L.alcoveX, L.yTier1Top + 0.04 * S, L.alcoveZ);
    animGroup.add(quartzBed);

    const crystalSpireSpecs = [
        ['alcove_quartz_main', 0, 0, 0.46 * S, 0.095 * S, 0.12, 0.06, matGlass],
        ['alcove_quartz_l', -0.12 * S, 0.05 * S, 0.32 * S, 0.072 * S, 0.24, 0.34, matGlass],
        ['alcove_quartz_r', 0.11 * S, -0.04 * S, 0.28 * S, 0.066 * S, -0.18, -0.28, matGlass],
        ['alcove_quartz_core', 0.01 * S, 0.01 * S, 0.30 * S, 0.052 * S, 0.10, 0.04, matGlow]
    ];
    for (const [cName, ox, oz, ch, rC, rx, rz, cMat] of crystalSpireSpecs) {
        const cGeo = makeFaceted(makeLatheProfile([
            [0, 0], [rC * 0.92, 0.02 * S], [rC, ch * 0.72], [rC * 0.45, ch * 0.90], [0, ch]
        ], 6));
        const spire = makeMesh(cName, cGeo, cMat, cMat !== matGlow);
        spire.position.set(L.alcoveX + ox, L.yTier1Top + 0.06 * S, L.alcoveZ + oz);
        spire.rotation.set(rx, rand() * Math.PI, rz);
        animGroup.add(spire);
    }

    // 8. Ancient Petroglyph Rock Slab & 512px Arid Hieroglyph Decal
    const glyphSlab = markNamedPart(makeMesh(
        'cliff_petroglyph_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.72 * S, 0.24 * S, 0.04 * S, 2, 2.4), 0.12),
        matCaprock
    ));
    glyphSlab.position.set(0.68 * S, L.yBase + (L.yTier1Top - L.yBase) * 0.58, 1.36 * S);
    glyphSlab.rotation.set(-0.08, 0.16, 0.02);
    animGroup.add(glyphSlab);

    const hieroglyphMat = makeCanvasDecal('mat_cliff_hieroglyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.caprock, primaryColor: pal.rockDark, accentColor: pal.brass
        });
    }, { width: 512, height: 512, roughness: 0.76, metalness: 0.06 });
    mountSurfaceDecal('cliff_petroglyph_decal', glyphSlab, hieroglyphMat, [0.62 * S, 0.52 * S], {
        face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 9. Optional Structure Group: Wayfinder Lantern Outpost, Sunburst Stele, Cairn & Saguaro Cacti
    if (hasOutpostAndCacti) {
        // 9A. Wayfinder Trail Post & Hanging Brass Lantern on Mid-Cliff Terrace
        const postH = 1.48 * S;
        const postBaseY = L.terraceY - 0.08 * S;
        const trailPost = markNamedPart(makeMesh(
            'wayfinder_trail_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, postH, 0.16 * S, 0.03 * S, 2, 2.5, 0.86), 0.10),
            matWood
        ));
        trailPost.position.set(L.terraceX, postBaseY + postH * 0.5, L.terraceZ);
        animGroup.add(trailPost);

        const postCap = makeMesh(
            'wayfinder_post_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.08 * S, 0.22 * S, 0.02 * S, 2, 2.5), 0.12),
            matBrass
        );
        postCap.position.set(L.terraceX, postBaseY + postH + 0.02 * S, L.terraceZ);
        animGroup.add(postCap);

        const armY = postBaseY + postH - 0.18 * S;
        const lanternZ = L.terraceZ + 0.44 * S;
        makeStrutBetween('wayfinder_cross_arm',
            [L.terraceX, armY, L.terraceZ - 0.08 * S],
            [L.terraceX, armY, lanternZ + 0.14 * S],
            0.034 * S, matWood, { parent: animGroup, embed: 0.02 * S }
        );
        makeStrutBetween('wayfinder_arm_brace',
            [L.terraceX, armY - 0.34 * S, L.terraceZ],
            [L.terraceX, armY, L.terraceZ + 0.30 * S],
            0.024 * S, matBrass, { parent: animGroup, embed: 0.02 * S }
        );

        const lanternTopY = armY - 0.16 * S;
        for (const sx of [-0.045 * S, 0.045 * S]) {
            makeStrutBetween(`lantern_chain_${sx > 0 ? 'l' : 'r'}`,
                [L.terraceX + sx, armY, lanternZ],
                [L.terraceX + sx * 0.6, lanternTopY, lanternZ],
                0.010 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
            );
        }

        const lanternCapGeo = makeLatheProfile([
            [0, 0], [0.15 * S, 0], [0.13 * S, 0.05 * S], [0.06 * S, 0.12 * S], [0, 0.14 * S]
        ], 8);
        const lanternCap = markNamedPart(makeMesh('wayfinder_lantern_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(L.terraceX, lanternTopY - 0.11 * S, lanternZ);
        animGroup.add(lanternCap);

        const lanternGlassY = lanternTopY - 0.25 * S;
        const lanternGlass = makeMesh(
            'wayfinder_lantern_glass',
            makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.025 * S, 2, 2.5),
            matGlass, false
        );
        lanternGlass.position.set(L.terraceX, lanternGlassY, lanternZ);
        animGroup.add(lanternGlass);

        const lanternFlame = markNamedPart(makeMesh(
            'wayfinder_lantern_flame',
            makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 401 }),
            matGlow, false
        ));
        lanternFlame.position.set(L.terraceX, lanternGlassY, lanternZ);
        animGroup.add(lanternFlame);

        const lanternBaseGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0.02 * S], [0.14 * S, 0.07 * S], [0.13 * S, 0.10 * S], [0, 0.10 * S]
        ], 8);
        const lanternBase = makeMesh('wayfinder_lantern_base', lanternBaseGeo, matBrass);
        lanternBase.position.set(L.terraceX, lanternGlassY - 0.20 * S, lanternZ);
        animGroup.add(lanternBase);

        // 9B. Carved Desert Sunburst Stele on Upper-Left Terrace
        const steleH = 0.96 * S;
        const stele = markNamedPart(makeMesh(
            'cliff_sunburst_stele',
            bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, steleH, 0.22 * S, 0.05 * S, 2, 2.4, 0.88), 0.14),
            matCaprock
        ));
        stele.position.set(L.steleX, L.yTier2Top + steleH * 0.5 - 0.06 * S, L.steleZ);
        stele.rotation.y = -0.22;
        animGroup.add(stele);

        const sunburstMat = makeCanvasDecal('mat_cliff_sunburst', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.rockDark, primaryColor: pal.brass, accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22 });
        mountSurfaceDecal('cliff_sunburst_decal', stele, sunburstMat, [0.46 * S, 0.56 * S], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });

        // 9C. 2 Vinyl Saguaro Cacti (Front-Right Hero + Rear-Left Balance)
        const cactusSpecs = [
            { tag: 'hero_r', x: 2.08 * S, z: 1.48 * S, h: 1.46 * S, rTrunk: 0.16 * S, ry: -0.35 },
            { tag: 'rear_l', x: -2.06 * S, z: -1.42 * S, h: 1.12 * S, rTrunk: 0.135 * S, ry: 2.45 }
        ];
        for (const c of cactusSpecs) {
            const cGroup = new THREE.Group();
            cGroup.name = `saguaro_${c.tag}_group`;
            cGroup.position.set(c.x, L.plinthH - 0.04 * S, c.z);
            cGroup.rotation.y = c.ry;
            animGroup.add(cGroup);

            const trunkGeo = makeLatheProfile([
                [0, 0], [c.rTrunk * 1.06, 0.04 * S], [c.rTrunk, c.h * 0.48],
                [c.rTrunk * 0.94, c.h * 0.88], [c.rTrunk * 0.62, c.h * 0.97], [0, c.h]
            ], 12);
            const trunk = markNamedPart(makeMesh(`cactus_trunk_${c.tag}`, trunkGeo, matCactus));
            cGroup.add(trunk);

            const armLGeo = makeTaperedTube([
                [0, c.h * 0.44, 0],
                [c.rTrunk * 1.95, c.h * 0.44, 0],
                [c.rTrunk * 2.18, c.h * 0.56, 0],
                [c.rTrunk * 2.15, c.h * 0.84, 0]
            ], [c.rTrunk * 0.70, c.rTrunk * 0.68, c.rTrunk * 0.66, c.rTrunk * 0.58], 10, 8);
            cGroup.add(makeMesh(`cactus_arm_l_${c.tag}`, armLGeo, matCactus));

            const armRGeo = makeTaperedTube([
                [0, c.h * 0.56, 0],
                [-c.rTrunk * 1.85, c.h * 0.56, 0.04 * S],
                [-c.rTrunk * 2.02, c.h * 0.68, 0.05 * S],
                [-c.rTrunk * 1.98, c.h * 0.90, 0.05 * S]
            ], [c.rTrunk * 0.64, c.rTrunk * 0.62, c.rTrunk * 0.60, c.rTrunk * 0.52], 10, 8);
            cGroup.add(makeMesh(`cactus_arm_r_${c.tag}`, armRGeo, matCactus));

            const bloom = makeMesh(
                `cactus_bloom_${c.tag}`,
                makeSmoothBlob(c.rTrunk * 0.56, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.72, scaleZ: 1.1, seed: 503 }),
                matBloom
            );
            bloom.position.set(0, c.h + c.rTrunk * 0.18, 0);
            cGroup.add(bloom);
        }

        // 9D. Top Caprock Wayfinder Stone Cairn (3 Stacked Chiseled Stones)
        const cairnX = 0.54 * S, cairnZ = 0.44 * S;
        const cairnSpecs = [
            ['cairn_stone_1', 0.08 * S, 0.24 * S, 0.58, matRockDark],
            ['cairn_stone_2', 0.23 * S, 0.18 * S, 0.60, matRockMain],
            ['cairn_stone_3', 0.35 * S, 0.12 * S, 0.64, matCaprock]
        ];
        for (const [kName, ky, rK, sy, kMat] of cairnSpecs) {
            const kGeo = bakeConvexEdgeHighlight(makeFaceted(
                makeSmoothBlob(rK, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.18, scaleY: sy, scaleZ: 1.06, seed: Math.round(rand() * 999) })
            ), 0.12);
            const stone = makeMesh(kName, kGeo, kMat);
            stone.position.set(cairnX + (rand() - 0.5) * 0.03 * S, L.topPlateauY + ky, cairnZ + (rand() - 0.5) * 0.03 * S);
            stone.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
            animGroup.add(stone);
        }

        // 9E. Desert Sagebrush Clumps on Plinth Apron
        const sageSpecs = [
            ['desert_sage_fl', -2.14 * S, L.plinthH + 0.10 * S, 0.68 * S, 0.26 * S],
            ['desert_sage_fr', 1.18 * S, L.plinthH + 0.09 * S, 1.62 * S, 0.22 * S],
            ['desert_sage_rear', 0.88 * S, L.plinthH + 0.11 * S, -1.62 * S, 0.28 * S]
        ];
        for (const [sName, sx, sy, sz, rS] of sageSpecs) {
            const sGeo = makeSmoothBlob(rS, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.32, scaleY: 0.68, scaleZ: 1.18, seed: Math.round(rand() * 999) });
            const shrub = makeMesh(sName, sGeo, matSage);
            shrub.position.set(sx, sy, sz);
            shrub.rotation.y = rand() * Math.PI * 2;
            animGroup.add(shrub);
        }
    }

    // 10. Standard Sockets (Building / Nature Bounded-Autonomy Protocol)
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.44], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0.08 * S, L.topPlateauY, 0.04 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status', 'character_rider']
    });
    addSocket('wall_mount', animGroup, [L.terraceX, L.terraceY, L.terraceZ + 0.25 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup', 'vfx_status']
    });

    // 11. Analytical Terrain Colliders (1-6 primitives derived from L)
    addCollider({
        name: 'col_cliff_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0], halfExtents: [L.plinthW * 0.48, L.plinthH * 0.5, L.plinthD * 0.48],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_cliff_core', type: 'box', parentNode: animGroup,
        center: [0, L.yBase + L.cliffH * 0.44, -0.04 * S],
        halfExtents: [1.78 * S, L.cliffH * 0.44, 1.24 * S],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_cliff_caprock', type: 'box', parentNode: animGroup,
        center: [0.08 * S, L.yTier3Top + (L.topPlateauY - L.yTier3Top) * 0.5, 0.04 * S],
        halfExtents: [1.56 * S, (L.topPlateauY - L.yTier3Top) * 0.52, 1.18 * S],
        layer: 'terrain'
    });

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