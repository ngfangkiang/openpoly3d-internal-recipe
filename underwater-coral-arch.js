// Asset: underwater_coral_arch | Pack: underwater | OpenPoly3D V1.0 Recipe
// Sculpted sea-eroded porous coral arch diorama with branching staghorn, tiered plate corals, kelp, and sunken relic.

export const meta = {
    id: 'underwater_coral_arch',
    name: 'Underwater Coral Arch',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_passage', 'bioluminescent_night', 'reef_landmark', 'equippable_sockets'],
    sceneTags: ['underwater', 'coral', 'arch', 'reef', 'ocean', 'nature', 'biome', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tropical_reef', options: ['tropical_reef', 'abyssal_amethyst', 'sunlit_lagoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.8, min: 3.0, max: 4.8, step: 0.3 },
        coralDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'overgrown'] },
        hasSunkenRelic: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tropical Reef Arch',
            values: { colorway: 'tropical_reef', accentColor: '', archSpan: 3.8, coralDensity: 'lush', hasSunkenRelic: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Lagoon Gate',
            values: { colorway: 'sunlit_lagoon', accentColor: '', archSpan: 3.0, coralDensity: 'sparse', hasSunkenRelic: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Overgrown Reef',
            values: { colorway: 'tropical_reef', accentColor: '', archSpan: 4.8, coralDensity: 'overgrown', hasSunkenRelic: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Abyss',
            values: { colorway: 'abyssal_amethyst', accentColor: '#00E5FF', archSpan: 3.8, coralDensity: 'overgrown', hasSunkenRelic: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Sunlit Causeway',
            values: { colorway: 'sunlit_lagoon', accentColor: '#FF9E2C', archSpan: 4.4, coralDensity: 'lush', hasSunkenRelic: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['giant_clam_pearl_bed', 'kelp_forest_cluster', 'sunken_anchor_ruin', 'reef_manta_ray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tropical_reef', 'abyssal_amethyst', 'sunlit_lagoon'], 'tropical_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 3.0, 4.8, 3.8);
    const coralDensity = pick(options.coralDensity, ['sparse', 'lush', 'overgrown'], 'lush');
    const hasSunkenRelic = options.hasSunkenRelic !== undefined ? Boolean(options.hasSunkenRelic) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, coralDensity, hasSunkenRelic, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tropical_reef: {
            rock: '#6C7D87', sand: '#DEC48C', coralMain: '#F26B5B', coralAlt: '#F4A259',
            kelp: '#2E8B6E', clay: '#B66A4A', brass: '#D4A24C', pearl: '#FFF6E5', glow: '#00E5FF'
        },
        abyssal_amethyst: {
            rock: '#4C546B', sand: '#7E8799', coralMain: '#9B5DE5', coralAlt: '#F15BB5',
            kelp: '#256D7B', clay: '#7D5C65', brass: '#C49A52', pearl: '#E8F4FA', glow: '#00E5FF'
        },
        sunlit_lagoon: {
            rock: '#7C8A88', sand: '#EAD39C', coralMain: '#FF7B54', coralAlt: '#FFB26B',
            kelp: '#49A078', clay: '#C27D58', brass: '#D9AE59', pearl: '#FFF8EB', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tropical_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = archSpan * 0.5 * S;
    const plinthH = 0.24 * S;
    const archH = (2.45 + (archSpan - 3.8) * 0.26) * S;

    const L = strictLayout({
        S,
        halfSpan,
        plinthW: (archSpan + 1.55) * S,
        plinthH,
        plinthD: 3.15 * S,
        collarW: (archSpan + 1.72) * S,
        collarH: 0.12 * S,
        collarD: 3.32 * S,
        archBaseY: plinthH - 0.04 * S,
        archH,
        archCrownTopY: plinthH - 0.04 * S + archH + 0.40 * S,
        rPillarBaseL: 0.64 * S,
        rPillarBaseR: 0.72 * S,
        rCrown: 0.38 * S,
        densityTier: coralDensity === 'overgrown' ? 2 : (coralDensity === 'lush' ? 1 : 0)
    });

    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.91, metalness: 0.01, microKind: 'stone'
    });
    const matCoralMain = makeMat('mat_coral_primary', 'organic_skin', {
        color: pal.coralMain, roughness: 0.44, metalness: 0.03, microKind: 'hide_wrinkle'
    });
    const matCoralAlt = makeMat('mat_coral_secondary', 'secondary_trim', {
        color: pal.coralAlt, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle'
    });
    const matKelp = makeMat('mat_kelp_frond', 'cloth_accent', {
        color: pal.kelp, roughness: 0.62, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_relic_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matClay = makeMat('mat_relic_clay', 'wood_natural', {
        color: pal.clay, roughness: 0.74, metalness: 0.02
    });
    const matPearl = makeMat('mat_pearl_orb', 'primary_surface', {
        color: pal.pearl, roughness: 0.12, metalness: 0.15
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matBioGlow = makeMat('mat_bio_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matBioGlow, { pulseHz: 0.65, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tropical_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_coral_primary) matByName.mat_coral_primary.color.set(p.coralMain);
        if (matByName.mat_coral_secondary) matByName.mat_coral_secondary.color.set(p.coralAlt);
        if (matByName.mat_kelp_frond) matByName.mat_kelp_frond.color.set(p.kelp);
        if (matByName.mat_relic_clay) matByName.mat_relic_clay.color.set(p.clay);
        if (matByName.mat_bio_glow) {
            matByName.mat_bio_glow.color.set(g);
            setDayEmissive(matByName.mat_bio_glow, g, 0.22);
            setNightEmissive(matByName.mat_bio_glow, g, 1.55);
        }
    });

    // 1. Primary Seabed Plinth & Bedrock Collar
    const plinthCollar = markNamedPart(makeMesh(
        'reef_bedrock_collar',
        makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.05 * S, 2, 2.35),
        matRock
    ));
    plinthCollar.position.set(0, L.collarH * 0.5, 0);
    animGroup.add(plinthCollar);

    const seabedPlinth = markNamedPart(makeMesh(
        'reef_seabed_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.40),
        matSand
    ));
    seabedPlinth.position.set(0, L.plinthH * 0.5 + 0.02 * S, 0);
    animGroup.add(seabedPlinth);

    const sandTopY = L.plinthH + 0.02 * S;
    const maxPropX = L.plinthW * 0.5 - 0.36 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.36 * S;
    const clampX = (x) => clamp(x, -maxPropX, maxPropX, 0);
    const clampZ = (z) => clamp(z, -maxPropZ, maxPropZ, 0);

    // 2. Hero Porous Sea-Eroded Coral Arch (Implicit SDF Metaballs + Negative Erosion Cavities)
    const archPrims = [
        { op: 'add', a: [-L.halfSpan, 0.14 * S, 0.04 * S], b: [-L.halfSpan * 0.86, L.archH * 0.54, -0.02 * S], r: [L.rPillarBaseL, 0.46 * S] },
        { op: 'add', a: [-L.halfSpan * 0.86, L.archH * 0.54, -0.02 * S], b: [-L.halfSpan * 0.34, L.archH * 0.93, 0.02 * S], r: [0.44 * S, 0.36 * S] },
        { op: 'add', a: [-L.halfSpan * 0.34, L.archH * 0.93, 0.02 * S], b: [L.halfSpan * 0.36, L.archH * 0.98, -0.04 * S], r: [L.rCrown, 0.41 * S] },
        { op: 'add', a: [L.halfSpan * 0.36, L.archH * 0.98, -0.04 * S], b: [L.halfSpan * 0.84, L.archH * 0.58, 0.03 * S], r: [0.39 * S, 0.49 * S] },
        { op: 'add', a: [L.halfSpan * 0.84, L.archH * 0.58, 0.03 * S], b: [L.halfSpan * 1.02, 0.15 * S, -0.03 * S], r: [0.50 * S, L.rPillarBaseR] },
        // Broad stabilizing buttress toes (front & back 4-view grounding)
        { op: 'add', pos: [-L.halfSpan * 1.06, 0.16 * S, 0.36 * S], r: 0.44 * S },
        { op: 'add', pos: [-L.halfSpan * 0.94, 0.18 * S, -0.42 * S], r: 0.46 * S },
        { op: 'add', pos: [L.halfSpan * 1.04, 0.20 * S, 0.40 * S], r: 0.48 * S },
        { op: 'add', pos: [L.halfSpan * 0.96, 0.22 * S, -0.44 * S], r: 0.50 * S },
        // Asymmetric upper crown reef crest
        { op: 'add', pos: [L.halfSpan * 0.22, L.archH * 1.06, -0.08 * S], r: 0.34 * S },
        // Sea-eroded porous cavities (subtractive pockets)
        { op: 'sub', pos: [-L.halfSpan * 0.72, L.archH * 0.62, 0.34 * S], r: 0.22 * S },
        { op: 'sub', pos: [L.halfSpan * 0.66, L.archH * 0.72, -0.34 * S], r: 0.24 * S },
        { op: 'sub', pos: [-L.halfSpan * 0.08, L.archH * 0.84, 0.30 * S], r: 0.18 * S }
    ];
    const archGeo = makeImplicitBlob(archPrims, {
        resolution: lodSeg(24, 18), blend: 0.24 * S, noiseAmp: 0.032 * S, noiseFreq: 2.3, creaseAO: 0.28, seed: 42
    });
    const coralArch = markNamedPart(makeMesh('coral_arch_main', archGeo, matRock));
    coralArch.position.set(0, L.archBaseY, 0);
    animGroup.add(coralArch);

    // 3. Seabed Sandbars & Channel Stepping Limestone Cobbles
    const moundGeo = makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.55, scaleY: 0.34, scaleZ: 1.15, seed: 11 });
    for (const [mi, mx, mz, ry] of [
        [1, clampX(-L.halfSpan * 0.56), clampZ(0.68 * S), 0.35],
        [2, clampX(L.halfSpan * 0.52), clampZ(-0.62 * S), -0.48],
        [3, clampX(-L.halfSpan * 0.42), clampZ(-0.74 * S), 0.72]
    ]) {
        const mound = makeMesh(`seabed_sandbar_${mi}`, moundGeo, matSand);
        mound.position.set(mx, sandTopY + 0.02 * S, mz);
        mound.rotation.y = ry;
        animGroup.add(mound);
    }
    moundGeo.dispose();

    const cobbleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.09 * S, 0.34 * S, 0.03 * S, 2, 2.35));
    for (const [ci, cx, cz, sc, ry] of [
        [1, -0.18 * S, 0.76 * S, 1.05, 0.18],
        [2, 0.22 * S, 0.16 * S, 0.92, -0.24],
        [3, -0.12 * S, -0.44 * S, 1.12, 0.32],
        [4, 0.28 * S, -0.94 * S, 0.86, -0.15]
    ]) {
        const cobble = makeMesh(`channel_cobble_${ci}`, cobbleGeo, matRock);
        cobble.position.set(clampX(cx), sandTopY + 0.025 * S, clampZ(cz));
        cobble.scale.set(sc, 1.0, sc * 0.95);
        cobble.rotation.set((rand() - 0.5) * 0.06, ry, (rand() - 0.5) * 0.06);
        animGroup.add(cobble);
    }
    cobbleGeo.dispose();

    // 4. Tiered Plate / Table Corals (Watertight Lathe Profiles jutting asymmetrically from arch)
    const rPlate = 0.42 * S;
    const platePts = [
        [0, -0.10 * S], [0.09 * S, -0.09 * S], [0.13 * S, -0.02 * S],
        [rPlate * 0.72, 0.01 * S], [rPlate, 0.06 * S], [rPlate * 0.94, 0.10 * S],
        [rPlate * 0.48, 0.07 * S], [0, 0.05 * S]
    ];
    const plateGeo = makeLatheProfile(platePts, lodSeg(16, 12));
    const platePlacements = [
        [1, -L.halfSpan * 0.90, L.archBaseY + L.archH * 0.58, 0.24 * S, 1.05, 0.14, 0.22, matCoralAlt],
        [2, -L.halfSpan * 0.96, L.archBaseY + L.archH * 0.44, 0.30 * S, 0.76, -0.08, 0.18, matCoralMain],
        [3, L.halfSpan * 0.88, L.archBaseY + L.archH * 0.66, -0.22 * S, 0.96, 0.18, -0.24, matCoralAlt],
        [4, L.halfSpan * 0.96, L.archBaseY + L.archH * 0.48, -0.32 * S, 0.72, -0.12, -0.18, matCoralMain]
    ];
    if (L.densityTier >= 1) {
        platePlacements.push(
            [5, -L.halfSpan * 0.76, L.archBaseY + L.archH * 0.78, -0.24 * S, 0.82, 0.22, 0.16, matCoralMain],
            [6, L.halfSpan * 0.68, L.archBaseY + L.archH * 0.84, 0.26 * S, 0.78, -0.16, -0.14, matCoralAlt]
        );
    }
    for (const [pi, px, py, pz, sc, rx, rz, pMat] of platePlacements) {
        const plate = markNamedPart(makeMesh(`coral_plate_${pi}`, plateGeo, pMat));
        plate.position.set(px, py, pz);
        plate.scale.set(sc, sc * 0.92, sc * 0.88);
        plate.rotation.set(rx, rand() * Math.PI * 2, rz);
        animGroup.add(plate);
    }
    plateGeo.dispose();

    // 5. Branching Staghorn Tube Corals (Multi-forked Sculpted Clusters)
    const stagClusters = [
        { id: 'crown_l', base: [-L.halfSpan * 0.42, L.archBaseY + L.archH * 0.96, 0.08 * S], sc: 1.0, mat: matCoralMain, yaw: 0.3 },
        { id: 'crown_r', base: [L.halfSpan * 0.34, L.archBaseY + L.archH * 1.02, -0.10 * S], sc: 1.12, mat: matCoralAlt, yaw: 2.1 }
    ];
    if (L.densityTier >= 1) {
        stagClusters.push(
            { id: 'foot_l_f', base: [-L.halfSpan * 1.05, sandTopY + 0.14 * S, 0.42 * S], sc: 0.92, mat: matCoralAlt, yaw: 0.8 },
            { id: 'foot_r_b', base: [L.halfSpan * 0.96, sandTopY + 0.18 * S, -0.48 * S], sc: 0.96, mat: matCoralMain, yaw: -1.2 },
            { id: 'shoulder_r', base: [L.halfSpan * 0.74, L.archBaseY + L.archH * 0.72, 0.26 * S], sc: 0.82, mat: matCoralMain, yaw: 1.4 }
        );
    }
    if (L.densityTier >= 2) {
        stagClusters.push(
            { id: 'crest_mid', base: [0.02 * S, L.archBaseY + L.archH * 1.04, 0.14 * S], sc: 0.90, mat: matCoralMain, yaw: -0.5 },
            { id: 'foot_l_b', base: [-L.halfSpan * 0.92, sandTopY + 0.16 * S, -0.46 * S], sc: 0.86, mat: matCoralAlt, yaw: 2.6 },
            { id: 'foot_r_f', base: [L.halfSpan * 1.06, sandTopY + 0.16 * S, 0.46 * S], sc: 0.84, mat: matCoralAlt, yaw: -0.3 }
        );
    }

    const rBranchBase = 0.078 * S;
    const rBranchTip = 0.036 * S;
    for (const cl of stagClusters) {
        const bSc = cl.sc;
        const cosY = Math.cos(cl.yaw), sinY = Math.sin(cl.yaw);
        const toWorld = (lx, ly, lz) => [
            cl.base[0] + (lx * cosY - lz * sinY) * bSc,
            cl.base[1] + ly * bSc,
            cl.base[2] + (lx * sinY + lz * cosY) * bSc
        ];
        const stemPts = [
            toWorld(0, -0.08 * S, 0),
            toWorld(0.03 * S, 0.20 * S, 0.02 * S),
            toWorld(-0.04 * S, 0.46 * S, -0.03 * S),
            toWorld(-0.10 * S, 0.68 * S, 0.04 * S)
        ];
        const forkA = [
            toWorld(0.03 * S, 0.18 * S, 0.02 * S),
            toWorld(0.18 * S, 0.38 * S, 0.12 * S),
            toWorld(0.28 * S, 0.58 * S, 0.16 * S)
        ];
        const forkB = [
            toWorld(-0.02 * S, 0.30 * S, -0.01 * S),
            toWorld(-0.16 * S, 0.48 * S, -0.14 * S),
            toWorld(-0.24 * S, 0.62 * S, -0.18 * S)
        ];
        const stemGeo = makeTaperedTube(stemPts, [rBranchBase * bSc, rBranchBase * 0.8 * bSc, rBranchTip * 1.2 * bSc, rBranchTip * bSc], 10, 7);
        const forkAGeo = makeTaperedTube(forkA, [rBranchBase * 0.72 * bSc, rBranchTip * 1.15 * bSc, rBranchTip * 0.9 * bSc], 8, 6);
        const forkBGeo = makeTaperedTube(forkB, [rBranchBase * 0.68 * bSc, rBranchTip * 1.1 * bSc, rBranchTip * 0.85 * bSc], 8, 6);
        animGroup.add(
            markNamedPart(makeMesh(`staghorn_${cl.id}_stem`, stemGeo, cl.mat)),
            makeMesh(`staghorn_${cl.id}_fork_a`, forkAGeo, cl.mat),
            makeMesh(`staghorn_${cl.id}_fork_b`, forkBGeo, cl.mat)
        );
    }

    // 6. Brain Coral Domes & Bioluminescent Sea Anemones (Localized <= 10% Emissive Accents)
    const brainGeo = makeSmoothBlob(0.28 * S, { wSeg: 12, hSeg: 9, amp: 0.09, scaleX: 1.18, scaleY: 0.76, scaleZ: 1.08, seed: 29 });
    const brainCoords = [
        [1, clampX(-L.halfSpan * 0.78), sandTopY + 0.12 * S, clampZ(0.56 * S), 1.05, matCoralAlt],
        [2, clampX(L.halfSpan * 0.74), sandTopY + 0.14 * S, clampZ(-0.58 * S), 0.94, matCoralMain],
        [3, clampX(-L.halfSpan * 0.68), sandTopY + 0.10 * S, clampZ(-0.62 * S), 0.82, matCoralMain]
    ];
    for (const [bi, bx, by, bz, sc, bMat] of brainCoords) {
        const dome = markNamedPart(makeMesh(`brain_coral_${bi}`, brainGeo, bMat));
        dome.position.set(bx, by, bz);
        dome.scale.setScalar(sc);
        dome.rotation.y = bi * 1.4;
        animGroup.add(dome);
    }
    brainGeo.dispose();

    const stalkGeo = makeLatheProfile([
        [0, -0.04 * S], [0.06 * S, -0.03 * S], [0.048 * S, 0.08 * S], [0.075 * S, 0.16 * S], [0, 0.17 * S]
    ], 10);
    const bulbGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 1.15, seed: 7 });
    const anemoneSites = [
        [1, -L.halfSpan * 0.68, L.archBaseY + L.archH * 0.64, 0.28 * S, 0.28, -0.18],
        [2, L.halfSpan * 0.60, L.archBaseY + L.archH * 0.74, -0.26 * S, -0.24, 0.16],
        [3, -0.06 * S, L.archBaseY + L.archH * 0.90, 0.26 * S, 0.34, 0.06],
        [4, clampX(L.halfSpan * 0.56), sandTopY + 0.06 * S, clampZ(0.54 * S), 0.05, -0.08]
    ];
    if (L.densityTier >= 2) {
        anemoneSites.push(
            [5, -L.halfSpan * 0.24, L.archBaseY + L.archH * 0.98, -0.24 * S, -0.32, 0.10],
            [6, clampX(-L.halfSpan * 0.54), sandTopY + 0.06 * S, clampZ(-0.48 * S), -0.06, 0.08]
        );
    }
    for (const [ai, ax, ay, az, rx, rz] of anemoneSites) {
        const stalk = makeMesh(`anemone_stalk_${ai}`, stalkGeo, matCoralMain);
        stalk.position.set(ax, ay, az);
        stalk.rotation.set(rx, ai * 1.1, rz);
        const bulb = makeMesh(`anemone_glow_tip_${ai}`, bulbGeo, matBioGlow, false);
        bulb.position.set(ax - Math.sin(rz) * 0.16 * S, ay + Math.cos(rx) * Math.cos(rz) * 0.17 * S, az + Math.sin(rx) * 0.16 * S);
        animGroup.add(stalk, bulb);
    }
    stalkGeo.dispose();
    bulbGeo.dispose();

    // 7. Swaying Kelp Ribbon Fronds Anchored to Holdfast Rocks (Front & Back Corners)
    const holdfastGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.68, scaleZ: 1.1, seed: 55 });
    const kelpSites = [
        [1, clampX(-L.halfSpan * 1.12), clampZ(0.76 * S), 1.38 * S, 0.42],
        [2, clampX(L.halfSpan * 1.10), clampZ(-0.78 * S), 1.52 * S, -2.45]
    ];
    if (L.densityTier >= 1) {
        kelpSites.push(
            [3, clampX(-L.halfSpan * 1.06), clampZ(-0.82 * S), 1.22 * S, 2.15],
            [4, clampX(L.halfSpan * 1.12), clampZ(0.72 * S), 1.16 * S, -0.68]
        );
    }
    for (const [ki, kx, kz, kh, kyaw] of kelpSites) {
        const hf = makeMesh(`kelp_holdfast_${ki}`, holdfastGeo, matRock);
        hf.position.set(kx, sandTopY + 0.04 * S, kz);
        animGroup.add(hf);
        for (let b = 0; b < 2; b++) {
            const bladeH = kh * (b === 0 ? 1.0 : 0.76);
            const bladeGeo = makeSubdividedSheet(0.22 * S, bladeH, 0.022 * S, {
                segX: 4, segY: 8, topWidthRatio: 0.28, bottomWidthRatio: 0.62,
                curveZ: (b === 0 ? 0.18 : -0.14) * S, pleatAmp: 0.024 * S, pleatCount: 2, centered: false
            });
            const blade = makeMesh(`kelp_blade_${ki}_${b + 1}`, bladeGeo, matKelp);
            blade.position.set(kx + (b === 0 ? -0.04 : 0.05) * S, sandTopY + 0.02 * S, kz + (b === 0 ? 0.03 : -0.04) * S);
            blade.rotation.set(0.06 * (b === 0 ? 1 : -1), kyaw + b * 1.35, 0.08 * (b === 0 ? -1 : 1));
            animGroup.add(blade);
        }
    }
    holdfastGeo.dispose();

    // 8. Hero Asymmetric Focal Accents: Sunken Brass Lantern, Amphora, Pearl Clam & Maritime Medallion
    if (hasSunkenRelic) {
        const relX = clampX(L.halfSpan * 0.68);
        const relZ = clampZ(0.68 * S);

        // Sunken Limestone Relic Pedestal Rock
        const relRock = markNamedPart(makeMesh(
            'relic_pedestal_rock',
            makeRoundedBox(0.68 * S, 0.34 * S, 0.58 * S, 0.08 * S, 2, 2.30, 0.90),
            matRock
        ));
        relRock.position.set(relX, sandTopY + 0.14 * S, relZ);
        relRock.rotation.y = -0.32;
        animGroup.add(relRock);

        // Sunken Brass Lantern resting embedded on the relic rock
        const lanBaseY = sandTopY + 0.29 * S;
        const rLantern = 0.14 * S;
        const lanBaseGeo = makeLatheProfile([
            [0, 0], [rLantern * 1.15, 0.01 * S], [rLantern * 1.08, 0.06 * S], [rLantern * 0.85, 0.08 * S], [0, 0.08 * S]
        ], 12);
        const lanCapGeo = makeLatheProfile([
            [0, 0], [rLantern * 1.18, 0.01 * S], [rLantern * 0.82, 0.08 * S], [rLantern * 0.36, 0.14 * S], [0, 0.16 * S]
        ], 12);
        const lanGlassGeo = makeLatheProfile([
            [0, 0], [rLantern * 0.82, 0.01 * S], [rLantern * 0.88, 0.14 * S], [rLantern * 0.80, 0.26 * S], [0, 0.27 * S]
        ], 12);
        const lanCoreGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 1.35, seed: 3 });

        const lanBase = markNamedPart(makeMesh('sunken_lantern_base', lanBaseGeo, matBrass));
        lanBase.position.set(relX - 0.06 * S, lanBaseY, relZ + 0.02 * S);
        const lanGlass = makeMesh('sunken_lantern_glass', lanGlassGeo, matGlass, false);
        lanGlass.position.set(relX - 0.06 * S, lanBaseY + 0.06 * S, relZ + 0.02 * S);
        const lanCore = makeMesh('sunken_lantern_core', lanCoreGeo, matBioGlow, false);
        lanCore.position.set(relX - 0.06 * S, lanBaseY + 0.18 * S, relZ + 0.02 * S);
        const lanCap = makeMesh('sunken_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(relX - 0.06 * S, lanBaseY + 0.31 * S, relZ + 0.02 * S);
        animGroup.add(lanBase, lanGlass, lanCore, lanCap);

        for (let k = 0; k < 4; k++) {
            const ang = k * Math.PI * 0.5 + Math.PI * 0.25;
            const gx = relX - 0.06 * S + Math.cos(ang) * rLantern * 0.94;
            const gz = relZ + 0.02 * S + Math.sin(ang) * rLantern * 0.94;
            makeStrutBetween(
                `lantern_guard_${k + 1}`,
                [gx, lanBaseY + 0.05 * S, gz],
                [gx, lanBaseY + 0.33 * S, gz],
                0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S }
            );
        }

        // Sunken Maritime Compass Medallion with 512px Circular Decal
        const rDisk = 0.18 * S;
        const diskGeo = makeLatheProfile([
            [0, -0.025 * S], [rDisk, -0.025 * S], [rDisk, 0.025 * S], [0, 0.025 * S]
        ], 18);
        const medallion = markNamedPart(makeMesh('sunken_compass_medallion', diskGeo, matBrass));
        medallion.position.set(relX + 0.24 * S, sandTopY + 0.24 * S, relZ + 0.26 * S);
        medallion.rotation.set(Math.PI * 0.38, -0.28, 0.12);
        animGroup.add(medallion);

        const compassMat = makeCanvasDecal('mat_sunken_compass_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
                bgColor: '#2B3A42', primaryColor: pal.brass, accentColor: glowHex
            });
        }, { width: 512, height: 512, roughness: 0.32, metalness: 0.24, clipCircle: true });
        mountSurfaceDecal('sunken_compass_face', medallion, compassMat, [rDisk * 1.72, rDisk * 1.72], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // Half-Buried Sunken Terracotta Amphora
        const amphoraGeo = makeLatheProfile([
            [0, 0], [0.06 * S, 0.02 * S], [0.16 * S, 0.16 * S], [0.18 * S, 0.30 * S],
            [0.09 * S, 0.44 * S], [0.08 * S, 0.52 * S], [0.11 * S, 0.56 * S], [0, 0.55 * S]
        ], 14);
        const amphora = markNamedPart(makeMesh('sunken_amphora', amphoraGeo, matClay));
        amphora.position.set(clampX(L.halfSpan * 0.34), sandTopY + 0.08 * S, clampZ(0.84 * S));
        amphora.rotation.set(0.95, 0.58, -0.34);
        animGroup.add(amphora);

        // Giant Vinyl Pearl Clam on opposite left-front sandbar
        const clamX = clampX(-L.halfSpan * 0.56);
        const clamZ = clampZ(0.76 * S);
        const shellGeo = makeSmoothBlob(0.24 * S, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: 1.28, scaleY: 0.36, scaleZ: 1.05, seed: 64 });
        const clamBot = markNamedPart(makeMesh('giant_clam_bottom', shellGeo, matCoralAlt));
        clamBot.position.set(clamX, sandTopY + 0.08 * S, clamZ);
        clamBot.rotation.y = 0.45;
        const clamTop = makeMesh('giant_clam_top', shellGeo, matCoralAlt);
        clamTop.position.set(clamX - 0.06 * S, sandTopY + 0.22 * S, clamZ - 0.12 * S);
        clamTop.rotation.set(-0.68, 0.45, 0.06);
        const rPearl = 0.085 * S;
        const pearlGeo = makeSmoothBlob(rPearl, { wSeg: 12, hSeg: 10, amp: 0.01, seed: 1 });
        const pearlOrb = markNamedPart(makeMesh('giant_clam_pearl', pearlGeo, matPearl));
        pearlOrb.position.set(clamX, sandTopY + 0.15 * S, clamZ + 0.02 * S);
        animGroup.add(clamBot, clamTop, pearlOrb);
        shellGeo.dispose();
    }

    // 9. Standard Sockets & Pass-Through Analytical Colliders
    addSocket('front_entry', animGroup, [0, sandTopY, L.plinthD * 0.36], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, sandTopY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.archCrownTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });

    addCollider({
        name: 'col_reef_plinth', type: 'box', parentNode: animGroup, layer: 'terrain',
        center: [0, L.plinthH * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.plinthH * 0.55, L.plinthD * 0.5]
    });
    addCollider({
        name: 'col_arch_pillar_l', type: 'box', parentNode: animGroup, layer: 'terrain',
        center: [-L.halfSpan * 0.92, L.archBaseY + L.archH * 0.48, 0],
        halfExtents: [0.58 * S, L.archH * 0.48, 0.62 * S]
    });
    addCollider({
        name: 'col_arch_pillar_r', type: 'box', parentNode: animGroup, layer: 'terrain',
        center: [L.halfSpan * 0.94, L.archBaseY + L.archH * 0.48, 0],
        halfExtents: [0.64 * S, L.archH * 0.48, 0.66 * S]
    });
    addCollider({
        name: 'col_arch_crown', type: 'box', parentNode: animGroup, layer: 'terrain',
        center: [0, L.archBaseY + L.archH * 0.96, 0],
        halfExtents: [L.halfSpan * 0.74, 0.42 * S, 0.52 * S]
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