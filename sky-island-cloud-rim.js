// Asset: sky_island_cloud_rim | Pack: sky_backdrop | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'sky_island_cloud_rim',
    name: 'Sky Island Cloud Rim',
    pack: 'sky_backdrop',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['sky_diorama', 'floating_island', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['sky_island', 'cloud_rim', 'floating_island', 'sky_backdrop', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'azure_daybreak', options: ['azure_daybreak', 'sunset_gold', 'starlight_mist'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        islandRadius: { type: 'number', group: 'proportion', default: 2.4, min: 1.9, max: 2.9, step: 0.25 },
        hasShrineAndTree: { type: 'boolean', group: 'structure', default: true },
        cloudDensity: { type: 'select', group: 'structure', default: 'full_rim', options: ['light_wisps', 'full_rim', 'billowing_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Azure Daybreak Rim', values: { colorway: 'azure_daybreak', accentColor: '', islandRadius: 2.4, hasShrineAndTree: true, cloudDensity: 'full_rim', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Mist Islet', values: { colorway: 'azure_daybreak', accentColor: '', islandRadius: 1.9, hasShrineAndTree: false, cloudDensity: 'light_wisps', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sunset Citadel', values: { colorway: 'sunset_gold', accentColor: '', islandRadius: 2.9, hasShrineAndTree: true, cloudDensity: 'billowing_crown', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Aether Rim', values: { colorway: 'starlight_mist', accentColor: '#00E5FF', islandRadius: 2.4, hasShrineAndTree: true, cloudDensity: 'billowing_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Open Meadow', values: { colorway: 'sunset_gold', accentColor: '#FF9E2C', islandRadius: 2.65, hasShrineAndTree: false, cloudDensity: 'full_rim', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['sky_arch_bridge', 'floating_windmill_islet', 'cumulus_cloud_cluster', 'aether_waystone_pillar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
        makeBranchingTree, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['azure_daybreak', 'sunset_gold', 'starlight_mist'], 'azure_daybreak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const islandRadius = clamp(options.islandRadius, 1.9, 2.9, 2.4);
    const hasShrineAndTree = options.hasShrineAndTree !== undefined ? Boolean(options.hasShrineAndTree) : true;
    const cloudDensity = pick(options.cloudDensity, ['light_wisps', 'full_rim', 'billowing_crown'], 'full_rim');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, islandRadius, hasShrineAndTree, cloudDensity, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        azure_daybreak: {
            rock: '#7B8494', rockDark: '#5B6372', turf: '#56A846', turfRim: '#438D39',
            cloud: '#F4F7FC', bark: '#6E4A2E', canopy: '#68BC54',
            water: '#4CC6F0', brass: '#D4A24C', glow: '#00E5FF', motifBg: '#6A7280'
        },
        sunset_gold: {
            rock: '#867874', rockDark: '#635654', turf: '#6EA342', turfRim: '#558334',
            cloud: '#FFF0E0', bark: '#68432A', canopy: '#E07B56',
            water: '#52B4D8', brass: '#DCAA48', glow: '#FF9E2C', motifBg: '#736562'
        },
        starlight_mist: {
            rock: '#646D82', rockDark: '#474F63', turf: '#3D8A6B', turfRim: '#2E6E56',
            cloud: '#DCE6F7', bark: '#523C34', canopy: '#4D96A8',
            water: '#3A9ED6', brass: '#C8A658', glow: '#00E5FF', motifBg: '#50586E'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.azure_daybreak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rIsland = islandRadius * S;
    const L = strictLayout({
        S,
        rIsland,
        spireH: 2.35 * S,
        turfH: 0.34 * S,
        deckTopY: 2.58 * S,
        knollH: 0.30 * S,
        rPlaza: 0.72 * S,
        plazaH: 0.08 * S,
        plazaTopY: 2.64 * S,
        rCloudBase: 0.56 * S,
        rPool: 0.56 * S,
        hasShrineAndTree
    });

    const matRock = makeMat('mat_sky_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'warm'
    });
    const matRockDark = makeMat('mat_sky_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.88, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoMode: 'cool'
    });
    const matTurf = makeMat('mat_sky_turf', 'primary_surface', {
        color: pal.turf, roughness: 0.84, metalness: 0.02, aoMode: 'warm'
    });
    const matCloud = makeMat('mat_sky_cloud', 'secondary_trim', {
        color: pal.cloud, roughness: 0.56, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.80, aoTop: 1.0
    });
    const matBark = makeMat('mat_sky_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.80, metalness: 0.02, microKind: 'bark'
    });
    const matCanopy = makeMat('mat_sky_canopy', 'cloth_accent', {
        color: pal.canopy, roughness: 0.70, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_sky_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWater = makeMat('mat_sky_water', 'glass_clear', {
        color: pal.water, roughness: 0.12, metalness: 0.16,
        emissive: pal.water, emissiveIntensity: nightMode ? 0.18 : 0.04,
        dayEmissive: pal.water, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.water, nightEmissiveIntensity: 0.18
    });
    const matGlow = makeMat('mat_sky_aether_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.azure_daybreak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sky_rock) matByName.mat_sky_rock.color.set(p.rock);
        if (matByName.mat_sky_rock_dark) matByName.mat_sky_rock_dark.color.set(p.rockDark);
        if (matByName.mat_sky_turf) matByName.mat_sky_turf.color.set(p.turf);
        if (matByName.mat_sky_cloud) matByName.mat_sky_cloud.color.set(p.cloud);
        if (matByName.mat_sky_bark) matByName.mat_sky_bark.color.set(p.bark);
        if (matByName.mat_sky_canopy) matByName.mat_sky_canopy.color.set(p.canopy);
        if (matByName.mat_sky_brass) matByName.mat_sky_brass.color.set(p.brass);
        if (matByName.mat_sky_water) {
            matByName.mat_sky_water.color.set(p.water);
            setDayEmissive(matByName.mat_sky_water, p.water, 0.04);
            setNightEmissive(matByName.mat_sky_water, p.water, 0.18);
        }
        if (matByName.mat_sky_aether_glow) {
            matByName.mat_sky_aether_glow.color.set(g);
            setDayEmissive(matByName.mat_sky_aether_glow, g, 0.32);
            setNightEmissive(matByName.mat_sky_aether_glow, g, 1.55);
        }
    });

    const spirePairs = [
        [0, 0],
        [L.rIsland * 0.10, 0.12 * S],
        [L.rIsland * 0.24, 0.55 * S],
        [L.rIsland * 0.44, 1.05 * S],
        [L.rIsland * 0.72, 1.58 * S],
        [L.rIsland * 0.92, 2.08 * S],
        [L.rIsland * 0.96, L.spireH],
        [0, L.spireH]
    ];
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spirePairs, lodSeg(12, 8))));
    const rockSpire = markNamedPart(makeMesh('island_rock_spire', spireGeo, matRock));
    animGroup.add(rockSpire);

    const cragCount = 5;
    for (let i = 0; i < cragCount; i++) {
        const ang = (i / cragCount) * Math.PI * 2 + 0.35;
        const rCrag = L.rIsland * (0.30 + (i % 2) * 0.07);
        const hCrag = (1.15 + (i % 3) * 0.28) * S;
        const cragPairs = [
            [0, 0],
            [rCrag * 0.28, hCrag * 0.24],
            [rCrag * 0.78, hCrag * 0.72],
            [rCrag * 0.94, hCrag],
            [0, hCrag]
        ];
        const cragGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cragPairs, 7)));
        const cragMesh = makeMesh(`island_crag_buttress_${i + 1}`, cragGeo, i % 2 === 0 ? matRockDark : matRock);
        const dist = L.rIsland * (0.46 + (i % 2) * 0.08);
        cragMesh.position.set(Math.cos(ang) * dist, L.spireH - hCrag + 0.06 * S, Math.sin(ang) * dist);
        cragMesh.rotation.set((rand() - 0.5) * 0.12, ang, (rand() - 0.5) * 0.12);
        animGroup.add(cragMesh);
    }

    const turfPairs = [
        [0, 0],
        [L.rIsland * 0.96, 0.02 * S],
        [L.rIsland * 1.04, L.turfH * 0.45],
        [L.rIsland * 1.01, L.turfH * 0.86],
        [L.rIsland * 0.92, L.turfH],
        [0, L.turfH]
    ];
    const turfCap = markNamedPart(makeMesh('island_meadow_cap', makeLatheProfile(turfPairs, lodSeg(20, 12)), matTurf));
    turfCap.position.set(0, L.deckTopY - L.turfH, 0);
    animGroup.add(turfCap);

    const knollPairs = [
        [0, 0],
        [L.rIsland * 0.44, 0.02 * S],
        [L.rIsland * 0.42, L.knollH * 0.65],
        [L.rIsland * 0.34, L.knollH],
        [0, L.knollH]
    ];
    const upperKnoll = markNamedPart(makeMesh('island_upper_knoll', makeLatheProfile(knollPairs, lodSeg(14, 10)), matTurf));
    upperKnoll.position.set(-L.rIsland * 0.32, L.deckTopY - 0.04 * S, -L.rIsland * 0.24);
    animGroup.add(upperKnoll);

    const plazaPairs = [
        [0, 0],
        [L.rPlaza, 0],
        [L.rPlaza * 0.97, L.plazaH],
        [0, L.plazaH]
    ];
    const plazaMesh = markNamedPart(makeMesh('island_plaza_slab', bakeConvexEdgeHighlight(makeLatheProfile(plazaPairs, lodSeg(16, 10))), matRockDark));
    plazaMesh.position.set(0.05 * S, L.deckTopY - 0.02 * S, 0.10 * S);
    animGroup.add(plazaMesh);

    const motifMat = makeCanvasDecal('mat_sky_plaza_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.motifBg, primaryColor: pal.brass, accentColor: glowHex
        });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.16, clipCircle: true });
    mountSurfaceDecal('island_plaza_medallion', plazaMesh, motifMat, [L.rPlaza * 1.66, L.rPlaza * 1.66], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.07 * S, 0.34 * S, 0.024 * S, 2, 2.4));
    const stepCoords = [
        [0.02 * S, L.rIsland * 0.72, 0.08],
        [-0.08 * S, L.rIsland * 0.50, -0.14],
        [-0.36 * S, L.rIsland * 0.06, 0.32],
        [0.44 * S, -L.rIsland * 0.08, -0.26]
    ];
    for (const [idx, [sx, sz, sRot]] of stepCoords.entries()) {
        const stepMesh = makeMesh(`island_step_stone_${idx + 1}`, stepGeo, matRock);
        stepMesh.position.set(sx, L.deckTopY + 0.018 * S, sz);
        stepMesh.rotation.y = sRot;
        animGroup.add(stepMesh);
    }
    stepGeo.dispose();

    const poolX = L.rIsland * 0.38;
    const poolZ = L.rIsland * 0.28;
    const poolPairs = [
        [0, 0],
        [L.rPool, 0],
        [L.rPool * 0.96, 0.07 * S],
        [0, 0.07 * S]
    ];
    const springPool = markNamedPart(makeMesh('island_spring_pool', makeLatheProfile(poolPairs, lodSeg(16, 10)), matWater));
    springPool.position.set(poolX, L.deckTopY - 0.02 * S, poolZ);
    animGroup.add(springPool);

    const rimBoulderGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05 }));
    for (let b = 0; b < 6; b++) {
        const ba = 0.75 + (b / 5) * Math.PI * 1.45;
        const bx = poolX + Math.cos(ba) * (L.rPool * 0.96);
        const bz = poolZ + Math.sin(ba) * (L.rPool * 0.96);
        if (Math.hypot(bx, bz) <= L.rIsland * 0.88) {
            const rb = makeMesh(`pool_rim_stone_${b + 1}`, rimBoulderGeo, b % 2 === 0 ? matRock : matRockDark);
            rb.position.set(bx, L.deckTopY + 0.05 * S, bz);
            rb.rotation.y = ba;
            animGroup.add(rb);
        }
    }
    rimBoulderGeo.dispose();

    const wfAngle = Math.atan2(poolZ + 0.16 * S, poolX + 0.16 * S);
    const wfStartR = L.rIsland * 0.72;
    const wfEdgeR = L.rIsland * 1.03;
    const wfOutR = L.rIsland * 1.15;
    const wfPts = [
        [Math.cos(wfAngle) * wfStartR, L.deckTopY + 0.02 * S, Math.sin(wfAngle) * wfStartR],
        [Math.cos(wfAngle) * wfEdgeR, L.deckTopY - 0.04 * S, Math.sin(wfAngle) * wfEdgeR],
        [Math.cos(wfAngle) * wfOutR, L.deckTopY - 0.62 * S, Math.sin(wfAngle) * wfOutR],
        [Math.cos(wfAngle) * (wfOutR + 0.04 * S), L.deckTopY - 1.24 * S, Math.sin(wfAngle) * (wfOutR + 0.04 * S)]
    ];
    const wfGeo = makeTaperedTube(wfPts, [0.16 * S, 0.19 * S, 0.15 * S, 0.10 * S], lodSeg(14, 8), lodSeg(10, 6), {
        profile: 'ribbon', aspect: 0.34, normalHint: [Math.cos(wfAngle), 0.25, Math.sin(wfAngle)], capEnds: true
    });
    const waterfallMesh = markNamedPart(makeMesh('island_waterfall_stream', wfGeo, matWater));
    animGroup.add(waterfallMesh);

    const cloudGroup = [];
    const innerCloudCount = cloudDensity === 'light_wisps' ? 8 : 10;
    for (let i = 0; i < innerCloudCount; i++) {
        const ang = (i / innerCloudCount) * Math.PI * 2;
        const sizeJitter = 0.88 + ((i * 7) % 5) * 0.08;
        const rPuff = L.rCloudBase * sizeJitter;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), amp: 0.11, freq: 2.2,
            scaleX: 1.26, scaleY: 0.66, scaleZ: 1.14, seed: i * 19 + 7
        });
        const puff = makeMesh(`cloud_rim_inner_${i + 1}`, puffGeo, matCloud);
        const ringDist = L.rIsland * 0.94 + (i % 2 === 0 ? 0.08 * S : -0.02 * S);
        const yOff = L.spireH - 0.32 * S + Math.sin(ang * 2.0) * 0.11 * S;
        puff.position.set(Math.cos(ang) * ringDist, yOff, Math.sin(ang) * ringDist);
        puff.rotation.set(0, -ang, (rand() - 0.5) * 0.08);
        animGroup.add(puff);
        cloudGroup.push(puff);
    }

    if (cloudDensity === 'full_rim' || cloudDensity === 'billowing_crown') {
        const outerCount = cloudDensity === 'billowing_crown' ? 8 : 6;
        for (let i = 0; i < outerCount; i++) {
            const ang = (i / outerCount) * Math.PI * 2 + 0.28;
            const rOuter = L.rCloudBase * (1.06 + (i % 3) * 0.14);
            const outerGeo = makeSmoothBlob(rOuter, {
                wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), amp: 0.12, freq: 2.0,
                scaleX: 1.32, scaleY: 0.62, scaleZ: 1.18, seed: i * 31 + 11
            });
            const outerPuff = makeMesh(`cloud_rim_outer_${i + 1}`, outerGeo, matCloud);
            const ringDist = L.rIsland * 1.18 + (i % 2) * 0.10 * S;
            const yOff = L.spireH - 0.42 * S + Math.cos(ang * 3.0) * 0.14 * S;
            outerPuff.position.set(Math.cos(ang) * ringDist, yOff, Math.sin(ang) * ringDist);
            outerPuff.rotation.y = -ang + 0.4;
            animGroup.add(outerPuff);
            cloudGroup.push(outerPuff);
        }
    }

    if (cloudDensity === 'billowing_crown') {
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2 + 0.55;
            const rLow = L.rCloudBase * (0.76 + (i % 2) * 0.14);
            const lowGeo = makeSmoothBlob(rLow, {
                wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.10, freq: 2.4,
                scaleX: 1.22, scaleY: 0.64, scaleZ: 1.10, seed: i * 43 + 3
            });
            const lowPuff = makeMesh(`cloud_rim_lower_${i + 1}`, lowGeo, matCloud);
            const ringDist = L.rIsland * 0.64;
            lowPuff.position.set(Math.cos(ang) * ringDist, L.spireH - 1.02 * S + (i % 2) * 0.12 * S, Math.sin(ang) * ringDist);
            lowPuff.rotation.y = -ang;
            animGroup.add(lowPuff);
            cloudGroup.push(lowPuff);
        }
    }

    const wfSplashPuff = makeMesh('waterfall_mist_puff', makeSmoothBlob(0.36 * S, {
        wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.2, seed: 88
    }), matCloud);
    wfSplashPuff.position.set(Math.cos(wfAngle) * (wfOutR - 0.04 * S), L.deckTopY - 1.22 * S, Math.sin(wfAngle) * (wfOutR - 0.04 * S));
    animGroup.add(wfSplashPuff);

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.09 * S, 0.12 * S], [0.11 * S, 0.34 * S], [0, 0.54 * S]
    ], 6)));
    for (const [qi, qAng, qY, qTilt] of [
        [1, 2.25, L.spireH - 1.15 * S, 0.72],
        [2, 4.15, L.spireH - 0.96 * S, 0.64],
        [3, 0.52, L.spireH - 1.32 * S, 0.80]
    ]) {
        const qDist = L.rIsland * 0.42;
        const qMesh = makeMesh(`cliff_aether_quartz_${qi}`, crystalGeo, matGlow);
        qMesh.position.set(Math.cos(qAng) * qDist, qY, Math.sin(qAng) * qDist);
        qMesh.rotation.set(0, -qAng, -qTilt);
        animGroup.add(qMesh);
    }
    crystalGeo.dispose();

    const rearWall = makeMesh('rear_retaining_wall', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 0.34 * S, 0.28 * S, 0.04 * S, 2, 2.4, 0.90)), matRockDark);
    rearWall.position.set(0.06 * S, L.deckTopY + 0.12 * S, -L.rIsland * 0.64);
    rearWall.rotation.y = 0.12;
    animGroup.add(rearWall);

    const turfBushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.24, scaleY: 0.76, scaleZ: 1.12 });
    for (const [bi, bx, bz] of [
        [1, -L.rIsland * 0.56, L.rIsland * 0.36],
        [2, L.rIsland * 0.52, -L.rIsland * 0.34],
        [3, -0.44 * S, -L.rIsland * 0.62]
    ]) {
        const bush = makeMesh(`island_meadow_shrub_${bi}`, turfBushGeo, matCanopy);
        bush.position.set(bx, L.deckTopY + 0.12 * S, bz);
        animGroup.add(bush);
    }
    turfBushGeo.dispose();

    const upperFocalMeshes = [];
    if (L.hasShrineAndTree) {
        const treeX = -L.rIsland * 0.34;
        const treeZ = -L.rIsland * 0.24;
        const treeBaseY = L.deckTopY + L.knollH - 0.06 * S;
        const tree = makeBranchingTree('sky_blossom_tree', matBark, {
            trunkHeight: 1.55 * S, baseRadius: 0.17 * S, rootFlare: 1.65,
            branchCount: 4, subBranches: 1, lean: 0.18, seed: 42
        });
        tree.group.position.set(treeX, treeBaseY, treeZ);
        animGroup.add(tree.group);
        upperFocalMeshes.push(tree.trunkMesh);

        const canopyPuffs = [
            [0.04 * S, 1.62 * S, 0.06 * S, 0.62 * S, 1.24, 0.78, 1.16],
            [-0.46 * S, 1.38 * S, 0.22 * S, 0.46 * S, 1.18, 0.80, 1.12],
            [0.44 * S, 1.44 * S, -0.18 * S, 0.48 * S, 1.20, 0.76, 1.14],
            [0.10 * S, 1.96 * S, -0.06 * S, 0.40 * S, 1.16, 0.82, 1.10]
        ];
        for (const [ci, [cx, cy, cz, rC, sx, sy, sz]] of canopyPuffs.entries()) {
            const cGeo = makeSmoothBlob(rC, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), amp: 0.11, scaleX: sx, scaleY: sy, scaleZ: sz, seed: ci * 29 + 5 });
            const cMesh = makeMesh(`sky_tree_canopy_${ci + 1}`, cGeo, matCanopy);
            cMesh.position.set(treeX + cx, treeBaseY + cy, treeZ + cz);
            animGroup.add(cMesh);
            upperFocalMeshes.push(cMesh);
        }

        const shrineX = L.rIsland * 0.34;
        const shrineZ = -L.rIsland * 0.28;
        const shrineBaseY = L.deckTopY - 0.02 * S;
        const shrineRotY = -0.42;
        const cosR = Math.cos(shrineRotY);
        const sinR = Math.sin(shrineRotY);

        const shrinePlinth = markNamedPart(makeMesh('sky_shrine_plinth', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.16 * S, 0.56 * S, 0.04 * S, 2, 2.4)), matRockDark));
        shrinePlinth.position.set(shrineX, shrineBaseY + 0.08 * S, shrineZ);
        shrinePlinth.rotation.y = shrineRotY;
        animGroup.add(shrinePlinth);
        upperFocalMeshes.push(shrinePlinth);

        const pillarH = 1.24 * S;
        const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, pillarH, 0.20 * S, 0.03 * S, 2, 2.4, 0.88));
        for (const sgn of [-1, 1]) {
            const px = shrineX + cosR * (sgn * 0.38 * S);
            const pz = shrineZ - sinR * (sgn * 0.38 * S);
            const pil = makeMesh(`sky_shrine_pillar_${sgn > 0 ? 'l' : 'r'}`, pillarGeo, matRock);
            pil.position.set(px, shrineBaseY + 0.14 * S + pillarH * 0.5, pz);
            pil.rotation.y = shrineRotY;
            animGroup.add(pil);
            upperFocalMeshes.push(pil);
        }
        pillarGeo.dispose();

        const lintelY = shrineBaseY + 0.14 * S + pillarH + 0.06 * S;
        const lintel = markNamedPart(makeMesh('sky_shrine_lintel', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.18 * S, 0.36 * S, 0.04 * S, 2, 2.4, 1.08)), matRockDark));
        lintel.position.set(shrineX, lintelY, shrineZ);
        lintel.rotation.y = shrineRotY;
        animGroup.add(lintel);
        upperFocalMeshes.push(lintel);

        const capTrim = makeMesh('sky_shrine_brass_crest', bakeConvexEdgeHighlight(makeRoundedBox(1.02 * S, 0.07 * S, 0.24 * S, 0.02 * S, 2, 2.5)), matBrass);
        capTrim.position.set(shrineX, lintelY + 0.12 * S, shrineZ);
        capTrim.rotation.y = shrineRotY;
        animGroup.add(capTrim);

        makeStrutBetween('shrine_lantern_chain', [shrineX, lintelY - 0.06 * S, shrineZ], [shrineX, lintelY - 0.38 * S, shrineZ], 0.014 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const beaconPivot = mountPivotAtLocal('beacon_core', animGroup, [shrineX, lintelY - 0.52 * S, shrineZ], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.7 }
        });

        const lanternCage = makeMesh('shrine_lantern_frame', bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.16 * S], [0.11 * S, -0.14 * S], [0.14 * S, 0.0], [0.11 * S, 0.14 * S], [0, 0.16 * S]
        ], 6)), matBrass);
        lanternCage.scale.set(1.0, 0.28, 1.0);
        lanternCage.position.set(0, 0.13 * S, 0);
        beaconPivot.add(lanternCage);

        const beaconCrystal = markNamedPart(makeMesh('shrine_beacon_crystal', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.16 * S], [0.10 * S, -0.02 * S], [0.10 * S, 0.04 * S], [0, 0.16 * S]
        ], 6))), matGlow));
        beaconPivot.add(beaconCrystal);
        upperFocalMeshes.push(beaconCrystal);
    }

    addSocket('front_entry', animGroup, [0.02 * S, L.deckTopY, L.rIsland * 0.74], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.05 * S, L.plazaTopY, 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status', 'pickup'] });
    addSocket('vfx_emitter', animGroup, [Math.cos(wfAngle) * wfEdgeR, L.deckTopY - 0.12 * S, Math.sin(wfAngle) * wfEdgeR], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider([turfCap, upperKnoll, plazaMesh], { name: 'col_island_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([rockSpire, ...cloudGroup], { name: 'col_island_spire_clouds', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (upperFocalMeshes.length > 0) {
        addAutoCollider(upperFocalMeshes, { name: 'col_island_shrine_tree', type: 'box', parentNode: animGroup, layer: 'foliage' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}