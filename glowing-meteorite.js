// Asset: glowing_meteorite | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Grounded impact crater diorama with chiseled meteorite crust, pulsing mineral veins, crystals & survey beacon.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'glowing_meteorite',
    name: 'Glowing Meteorite',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['glowing_core', 'biome_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['meteorite', 'alien', 'crystal', 'crater', 'glowing', 'rock', 'scifi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cosmic_cyan', options: ['cosmic_cyan', 'solar_magma', 'void_amethyst'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        meteorScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.1 },
        hasCrystalCluster: { type: 'boolean', group: 'structure', default: true },
        hasSurveyBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Cosmic Cyan Impact',
            values: { colorway: 'cosmic_cyan', accentColor: '', meteorScale: 1.0, hasCrystalCluster: true, hasSurveyBeacon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bare Impact Boulder',
            values: { colorway: 'cosmic_cyan', accentColor: '', meteorScale: 0.75, hasCrystalCluster: false, hasSurveyBeacon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Magma Titan Crater',
            values: { colorway: 'solar_magma', accentColor: '', meteorScale: 1.25, hasCrystalCluster: true, hasSurveyBeacon: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Void Pulse Night',
            values: { colorway: 'void_amethyst', accentColor: '#00E5FF', meteorScale: 1.05, hasCrystalCluster: true, hasSurveyBeacon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wild Crystal Spire',
            values: { colorway: 'solar_magma', accentColor: '#FF9E2C', meteorScale: 1.15, hasCrystalCluster: true, hasSurveyBeacon: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_survey_probe', 'volcanic_lava_vent', 'sci_fi_mineral_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cosmic_cyan', 'solar_magma', 'void_amethyst'], 'cosmic_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const meteorScale = clamp(options.meteorScale, 0.75, 1.25, 1.0);
    const hasCrystalCluster = options.hasCrystalCluster !== undefined ? Boolean(options.hasCrystalCluster) : true;
    const hasSurveyBeacon = options.hasSurveyBeacon !== undefined ? Boolean(options.hasSurveyBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, meteorScale, hasCrystalCluster, hasSurveyBeacon, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cosmic_cyan: {
            soil: '#5E6578', meteor: '#3A404D', slag: '#252B36',
            beacon: '#D6DDE8', core: '#00E5FF', crystal: '#38F2FF'
        },
        solar_magma: {
            soil: '#6B5852', meteor: '#383336', slag: '#2B2224',
            beacon: '#E2D6C5', core: '#FF9E2C', crystal: '#FF6B2B'
        },
        void_amethyst: {
            soil: '#5A5572', meteor: '#343044', slag: '#221D30',
            beacon: '#D9D4E8', core: '#FF3B6B', crystal: '#C855FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.cosmic_cyan;
    const coreHex = resolveHex(accentColor, pal.core);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const MS = meteorScale * S;
    const L = strictLayout({
        S,
        MS,
        rPlinth: 1.38 * S,
        rRimOuter: 1.12 * S,
        rRimInner: 0.78 * S,
        rBasin: 0.56 * S,
        plinthEdgeH: 0.14 * S,
        rimH: 0.34 * S,
        basinH: 0.09 * S,
        rMeteor: 0.58 * MS,
        meteorH: 1.02 * MS,
        coreY: 0.12 * S + 0.44 * MS,
        hasCrystalCluster,
        hasSurveyBeacon
    });

    const matSoil = makeMat('mat_crater_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle'
    });
    const matMeteor = makeMat('mat_meteor_crust', 'stone_mineral', {
        color: pal.meteor, roughness: 0.84, metalness: 0.14,
        microKind: 'stone', weathering: 'subtle'
    });
    const matSlag = makeMat('mat_vitrified_slag', 'secondary_trim', {
        color: pal.slag, roughness: 0.18, metalness: 0.36, hdrMetalness: 0.65
    });
    const matMetal = makeMat('mat_survey_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBeaconBody = makeMat('mat_survey_body', 'primary_surface', {
        color: pal.beacon, roughness: 0.44, metalness: 0.08
    });
    const matCore = makeMat('mat_meteor_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.65,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matCrystal = makeMat('mat_meteor_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.18,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.35 : 0.45,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.45,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.32] });
    registerMaterialEffect(matCrystal, { pulseHz: 0.50, pulseAmpRange: [0.85, 1.22] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cosmic_cyan;
        const cHex = rHex(applied.accentColor, p.core);
        const kHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_crater_soil) matByName.mat_crater_soil.color.set(p.soil);
        if (matByName.mat_meteor_crust) matByName.mat_meteor_crust.color.set(p.meteor);
        if (matByName.mat_vitrified_slag) matByName.mat_vitrified_slag.color.set(p.slag);
        if (matByName.mat_survey_body) matByName.mat_survey_body.color.set(p.beacon);
        if (matByName.mat_meteor_core) {
            matByName.mat_meteor_core.color.set(cHex);
            setDayEmissive(matByName.mat_meteor_core, cHex, 0.65);
            setNightEmissive(matByName.mat_meteor_core, cHex, 1.65);
        }
        if (matByName.mat_meteor_crystal) {
            matByName.mat_meteor_crystal.color.set(kHex);
            setDayEmissive(matByName.mat_meteor_crystal, kHex, 0.45);
            setNightEmissive(matByName.mat_meteor_crystal, kHex, 1.35);
        }
    });

    // 1. Crater Plinth & Vitrified Basin
    const craterProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthEdgeH * 0.55],
        [L.rPlinth * 0.95, L.plinthEdgeH],
        [L.rRimOuter, L.rimH * 0.88],
        [L.rRimOuter * 0.90, L.rimH],
        [L.rRimInner, L.rimH * 0.82],
        [L.rBasin, L.basinH],
        [0, L.basinH]
    ];
    const craterMesh = markNamedPart(makeMesh('crater_base_mound', makeLatheProfile(craterProfile, 24, [1.04, 1.0, 0.96], 34), matSoil));
    animGroup.add(craterMesh);

    const scorchProfile = [
        [0, L.basinH - 0.01 * S],
        [L.rBasin * 1.12, L.basinH - 0.01 * S],
        [L.rBasin * 1.18, L.basinH + 0.04 * S],
        [L.rBasin * 0.86, L.basinH + 0.08 * S],
        [0, L.basinH + 0.06 * S]
    ];
    const scorchMesh = markNamedPart(makeMesh('crater_scorch_ring', makeLatheProfile(scorchProfile, 20, [1.02, 1.0, 0.98], 32), matSlag));
    animGroup.add(scorchMesh);

    // 2. Crater Rim Ejecta Boulders & Scatter Pebbles (360-deg coverage)
    const rimSpecs = [
        [0.18, 0.98, 0.24, 1.30, 0.78, 1.05],
        [0.92, 0.94, 0.20, 1.15, 0.84, 0.95],
        [1.72, 1.02, 0.26, 1.25, 0.76, 1.12],
        [2.52, 0.96, 0.22, 1.18, 0.88, 1.00],
        [3.35, 1.00, 0.25, 1.28, 0.82, 1.08],
        [4.18, 0.95, 0.19, 1.12, 0.80, 0.96],
        [4.95, 1.01, 0.23, 1.22, 0.85, 1.04],
        [5.68, 0.93, 0.18, 1.10, 0.75, 0.94]
    ];
    rimSpecs.forEach(([ang, rMul, rad, sx, sy, sz], idx) => {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad * S, {
            wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seed + idx * 17
        })), 0.16);
        const bMesh = makeMesh(`crater_rim_rock_${idx + 1}`, bGeo, idx % 3 === 0 ? matMeteor : matSoil);
        const rDist = L.rRimOuter * 0.86 * rMul;
        bMesh.position.set(Math.cos(ang) * rDist, L.rimH * 0.72, Math.sin(ang) * rDist);
        bMesh.rotation.set((rand() - 0.5) * 0.14, ang + idx * 0.5, (rand() - 0.5) * 0.14);
        animGroup.add(bMesh);
    });

    const pebbleAngles = [0.55, 2.15, 3.85, 5.25];
    pebbleAngles.forEach((ang, idx) => {
        const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob((0.08 + (idx % 2) * 0.03) * S, {
            wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.05, seed: seed + 101 + idx * 11
        })), 0.14);
        const pMesh = makeMesh(`outer_ejecta_pebble_${idx + 1}`, pGeo, matMeteor);
        const rDist = L.rPlinth * 0.82;
        pMesh.position.set(Math.cos(ang) * rDist, L.plinthEdgeH + 0.03 * S, Math.sin(ang) * rDist);
        pMesh.rotation.set(0.05, ang, -0.04);
        animGroup.add(pMesh);
    });

    // 3. Glossy Vitrified Slag Pools around Meteorite Base
    const slagOffsets = [
        [0.44, 0.34, 0.18],
        [-0.46, 0.24, 0.16],
        [0.14, -0.52, 0.19]
    ];
    slagOffsets.forEach(([ox, oz, rad], idx) => {
        const sGeo = makeSmoothBlob(rad * S, {
            wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.35, scaleY: 0.32, scaleZ: 1.15, seed: seed + 211 + idx * 19
        });
        const sMesh = makeMesh(`crater_slag_pool_${idx + 1}`, sGeo, matSlag);
        sMesh.position.set(ox * S, L.basinH + 0.04 * S, oz * S);
        sMesh.rotation.y = idx * 1.1;
        animGroup.add(sMesh);
    });

    // 4. Hero Chiseled Meteorite Body (Implicit SDF with Impact Regmaglypts)
    const meteorImplicitGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.0, 0], r: [L.rMeteor * 0.96, L.rMeteor * 0.92, L.rMeteor * 0.90] },
        { op: 'add', pos: [0.16 * MS, 0.28 * MS, -0.06 * MS], r: [L.rMeteor * 0.76, L.rMeteor * 0.78, L.rMeteor * 0.72] },
        { op: 'add', pos: [-0.20 * MS, -0.10 * MS, 0.14 * MS], r: [L.rMeteor * 0.68, L.rMeteor * 0.62, L.rMeteor * 0.64] },
        { op: 'add', pos: [-0.08 * MS, 0.42 * MS, -0.14 * MS], r: [L.rMeteor * 0.56, L.rMeteor * 0.54, L.rMeteor * 0.52] },
        { op: 'sub', pos: [0.10 * MS, 0.22 * MS, 0.44 * MS], r: L.rMeteor * 0.46 },
        { op: 'sub', pos: [-0.42 * MS, 0.16 * MS, -0.12 * MS], r: L.rMeteor * 0.36 },
        { op: 'sub', pos: [0.34 * MS, -0.04 * MS, -0.34 * MS], r: L.rMeteor * 0.34 }
    ], { resolution: 22, blend: 0.14, noiseAmp: 0.032, noiseFreq: 3.1, creaseAO: 0.52, seed });

    const meteorMesh = markNamedPart(makeMesh('meteorite_main_body', bakeConvexEdgeHighlight(makeFaceted(meteorImplicitGeo), 0.20), matMeteor));
    meteorMesh.position.set(0.04 * S, L.coreY, -0.04 * S);
    meteorMesh.rotation.set(0.12, 0.24, -0.22);
    animGroup.add(meteorMesh);

    const ridgeSpecs = [
        ['front_ridge', [0.34 * MS, L.coreY - 0.12 * MS, 0.26 * MS], [0.22, 0.55, -0.35], 0.22],
        ['rear_ridge', [-0.26 * MS, L.coreY + 0.04 * MS, -0.38 * MS], [-0.18, -0.65, 0.28], 0.24],
        ['crown_plate', [-0.14 * MS, L.coreY + 0.34 * MS, 0.12 * MS], [0.28, 0.32, 0.18], 0.20]
    ];
    ridgeSpecs.forEach(([rName, pos, rot, rad], idx) => {
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad * MS, {
            wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.35, scaleY: 0.65, scaleZ: 0.92, seed: seed + 307 + idx * 23
        })), 0.18);
        const rMesh = makeMesh(`meteorite_${rName}`, rGeo, matSlag);
        rMesh.position.set(pos[0], pos[1], pos[2]);
        rMesh.rotation.set(rot[0], rot[1], rot[2]);
        animGroup.add(rMesh);
    });

    // 5. Standard Energy Core Pivot (`core_pivot`) + Glowing Mineral Heart & Fissure Veins
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.04 * S, L.coreY, -0.04 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const coreHeartGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.26 * MS, {
        wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.95, seed: seed + 409
    })), 0.15);
    const coreHeart = markNamedPart(makeMesh('meteorite_glow_core', coreHeartGeo, matCore, false));
    coreHeart.position.set(0.08 * MS, 0.14 * MS, 0.24 * MS);
    corePivot.add(coreHeart);

    const veinCurves = [
        [[0.06 * MS, 0.12 * MS, 0.30 * MS], [0.28 * MS, 0.28 * MS, 0.22 * MS], [0.20 * MS, 0.48 * MS, 0.02 * MS]],
        [[0.06 * MS, 0.10 * MS, 0.30 * MS], [-0.18 * MS, 0.04 * MS, 0.36 * MS], [-0.36 * MS, -0.14 * MS, 0.20 * MS]],
        [[0.08 * MS, 0.18 * MS, 0.26 * MS], [0.36 * MS, -0.04 * MS, 0.12 * MS], [0.42 * MS, -0.22 * MS, -0.14 * MS]],
        [[0.14 * MS, 0.44 * MS, -0.04 * MS], [-0.08 * MS, 0.30 * MS, -0.34 * MS], [-0.30 * MS, 0.06 * MS, -0.38 * MS]]
    ];
    veinCurves.forEach((pts, idx) => {
        const vGeo = makeTaperedTube(pts, [0.048 * MS, 0.036 * MS, 0.018 * MS], 12, 6, { profile: 'd_trim', capEnds: true });
        const vMesh = makeMesh(`meteorite_vein_${idx + 1}`, vGeo, matCore, false);
        corePivot.add(vMesh);
    });

    // 6. Structure Knob 1: Protruding Alien Crystal Cluster & Levitating Micro-Shards
    if (L.hasCrystalCluster) {
        const crystalSpecs = [
            [0.32 * MS, L.coreY + 0.26 * MS, 0.16 * MS, 0.46 * MS, 0.095 * MS, 0.24, 0.35, -0.52],
            [-0.24 * MS, L.coreY + 0.36 * MS, -0.12 * MS, 0.52 * MS, 0.105 * MS, -0.22, -0.45, 0.44],
            [0.14 * MS, L.coreY + 0.48 * MS, -0.26 * MS, 0.38 * MS, 0.082 * MS, -0.38, 0.20, -0.24],
            [-0.38 * MS, L.coreY + 0.04 * MS, 0.28 * MS, 0.34 * MS, 0.078 * MS, 0.42, -0.60, 0.58],
            [0.52 * S, L.basinH + 0.10 * S, -0.34 * S, 0.36 * S, 0.084 * S, -0.26, 0.55, -0.40]
        ];
        crystalSpecs.forEach(([cx, cy, cz, h, rBase, rx, ry, rz], idx) => {
            const cProfile = [
                [0, 0],
                [rBase * 0.92, 0],
                [rBase, h * 0.28],
                [rBase * 0.78, h * 0.74],
                [0, h]
            ];
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cProfile, 6)), 0.22);
            const cMesh = markNamedPart(makeMesh(`meteor_crystal_${idx + 1}`, cGeo, matCrystal, false));
            cMesh.position.set(cx, cy, cz);
            cMesh.rotation.set(rx, ry, rz);
            animGroup.add(cMesh);

            const collarGeo = makeFaceted(makeLatheProfile([
                [0, -0.02 * S],
                [rBase * 1.48, -0.02 * S],
                [rBase * 1.32, h * 0.16],
                [rBase * 0.95, h * 0.22],
                [0, h * 0.18]
            ], 6));
            const collar = makeMesh(`crystal_collar_${idx + 1}`, collarGeo, matSlag);
            collar.position.set(cx, cy, cz);
            collar.rotation.set(rx, ry, rz);
            animGroup.add(collar);
        });

        const floatSpecs = [
            [0.18 * MS, L.coreY + 0.78 * MS, 0.18 * MS, 0.068 * MS],
            [-0.26 * MS, L.coreY + 0.86 * MS, 0.04 * MS, 0.056 * MS],
            [0.02 * MS, L.coreY + 0.94 * MS, -0.18 * MS, 0.062 * MS]
        ];
        floatSpecs.forEach(([fx, fy, fz, rad], idx) => {
            const fGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rad, {
                wSeg: 6, hSeg: 5, amp: 0.22, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.82, seed: seed + 521 + idx * 13
            })), 0.18);
            const fMesh = makeMesh(`float_shard_${idx + 1}`, fGeo, idx === 1 ? matCrystal : matMeteor, false);
            fMesh.position.set(fx, fy, fz);
            fMesh.rotation.set(0.35 * idx, 0.8 * idx, -0.25 * idx);
            fMesh.userData.allowFloat = true;
            animGroup.add(fMesh);
        });
    }

    // 7. Structure Knob 2: Asymmetric Field Survey Beacon + 512px Telemetry Screen
    if (L.hasSurveyBeacon) {
        const bx = -L.rPlinth * 0.56;
        const bz = L.rPlinth * 0.44;
        const groundY = L.rimH * 0.76;
        const hubY = groundY + 0.44 * S;

        const basePad = makeMesh('survey_base_pad', makeRoundedBox(0.30 * S, 0.08 * S, 0.30 * S, 0.02 * S, 2, 2.4), matSlag);
        basePad.position.set(bx, groundY, bz);
        animGroup.add(basePad);

        const legAngles = [0.4, 2.5, 4.6];
        legAngles.forEach((la, idx) => {
            const footX = bx + Math.cos(la) * 0.18 * S;
            const footZ = bz + Math.sin(la) * 0.18 * S;
            makeStrutBetween(
                `survey_leg_${idx + 1}`,
                [footX, groundY - 0.02 * S, footZ],
                [bx, hubY, bz],
                [0.022 * S, 0.018 * S],
                matMetal,
                { parent: animGroup, embed: 0.025 * S }
            );
        });

        const sensorHub = markNamedPart(makeMesh('survey_sensor_head', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.22 * S, 0.03 * S, 2, 2.45)), matBeaconBody));
        sensorHub.position.set(bx, hubY + 0.10 * S, bz);
        sensorHub.rotation.y = Math.atan2(-bx, -bz) * 0.55;
        animGroup.add(sensorHub);

        const screenBezel = makeMesh('survey_screen_bezel', makeRecessedPanel(0.24 * S, 0.16 * S, 0.04 * S, 0.022 * S, 0.024 * S, 0.008 * S), matMetal);
        screenBezel.position.set(0, 0.0, 0.115 * S);
        sensorHub.add(screenBezel);

        const screenMat = makeCanvasDecal('mat_survey_telemetry', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: '#0E1726', primaryColor: coreHex, accentColor: '#E6F7FF' });
            ctx2d.fillStyle = 'rgba(10, 18, 30, 0.72)';
            ctx2d.fillRect(36, 36, w - 72, h - 72);
            ctx2d.strokeStyle = coreHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(64, h * 0.58);
            ctx2d.lineTo(148, h * 0.58);
            ctx2d.lineTo(192, h * 0.34);
            ctx2d.lineTo(246, h * 0.72);
            ctx2d.lineTo(304, h * 0.42);
            ctx2d.lineTo(362, h * 0.58);
            ctx2d.lineTo(448, h * 0.58);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E8F9FF';
            ctx2d.font = 'bold 42px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('METEOR SCAN', w * 0.5, 118, w - 110);
            ctx2d.font = 'bold 30px monospace';
            ctx2d.fillStyle = coreHex;
            ctx2d.fillText('FLUX: 98.4%', w * 0.5, h - 74, w - 110);
        }, {
            width: 512, height: 512, transparent: false, roughness: 0.18, metalness: 0.08,
            dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
            nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
        });
        mountSurfaceDecal('survey_screen_decal', screenBezel, screenMat, [0.19 * S, 0.115 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.0045, parent: sensorHub
        });

        makeStrutBetween('survey_antenna_mast', [0.11 * S, 0.08 * S, -0.04 * S], [0.13 * S, 0.42 * S, -0.06 * S], [0.014 * S, 0.008 * S], matMetal, { parent: sensorHub, embed: 0.02 * S });
        const antennaTip = makeMesh('survey_antenna_tip', makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.0 }), matCore, false);
        antennaTip.position.set(0.13 * S, 0.43 * S, -0.06 * S);
        sensorHub.add(antennaTip);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthEdgeH, L.rPlinth * 0.85], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('core_fx', corePivot, [0, L.meteorH * 0.42, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_impact'] });
    addSocket('sample_pickup', animGroup, [L.rPlinth * 0.46, L.rimH * 0.65, L.rPlinth * 0.36], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(craterMesh, { name: 'col_crater_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(meteorMesh, { name: 'col_meteorite_core', type: 'sphere', parentNode: animGroup, layer: 'terrain' });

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