// Asset: deep_sea_hydrothermal_vent | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'deep_sea_hydrothermal_vent',
    name: 'Deep Sea Hydrothermal Vent',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'thermal_plume', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['underwater', 'hydrothermal_vent', 'black_smoker', 'deep_sea', 'geology', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_smoker', options: ['abyssal_smoker', 'sulfide_amber', 'hadal_biolum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chimneyHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.0, max: 3.6, step: 0.4 },
        ventClusterTier: { type: 'select', group: 'structure', default: 'clustered', options: ['single', 'clustered', 'reef_spire'] },
        hasThermalPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Black Smoker', values: { colorway: 'abyssal_smoker', accentColor: '', chimneyHeight: 2.8, ventClusterTier: 'clustered', hasThermalPlume: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Dormant Solo Vent', values: { colorway: 'abyssal_smoker', accentColor: '', chimneyHeight: 2.0, ventClusterTier: 'single', hasThermalPlume: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sulfide Spire', values: { colorway: 'sulfide_amber', accentColor: '', chimneyHeight: 3.6, ventClusterTier: 'reef_spire', hasThermalPlume: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Hadal Bioluminescence', values: { colorway: 'hadal_biolum', accentColor: '#00E5FF', chimneyHeight: 2.8, ventClusterTier: 'reef_spire', hasThermalPlume: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Quiet Sulfide Cluster', values: { colorway: 'sulfide_amber', accentColor: '#FF9E2C', chimneyHeight: 3.2, ventClusterTier: 'clustered', hasThermalPlume: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['deep_sea_anglerfish', 'abyssal_research_submersible', 'bioluminescent_coral_arch', 'giant_tube_worm_colony'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_smoker', 'sulfide_amber', 'hadal_biolum'], 'abyssal_smoker');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chimneyHeight = clamp(options.chimneyHeight, 2.0, 3.6, 2.8);
    const ventClusterTier = pick(options.ventClusterTier, ['single', 'clustered', 'reef_spire'], 'clustered');
    const hasThermalPlume = options.hasThermalPlume !== undefined ? Boolean(options.hasThermalPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chimneyHeight, ventClusterTier, hasThermalPlume, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_smoker: {
            basalt: '#363C47', sulfide: '#6A5B4D', crust: '#9E7848',
            wormTube: '#E6DFD3', wormPlume: '#D93B4E', smoke: '#2C313A',
            crystal: '#62D4E8', glow: '#FF6B2C', metal: '#D4A24C'
        },
        sulfide_amber: {
            basalt: '#3F3A38', sulfide: '#87633E', crust: '#C7944A',
            wormTube: '#EFE7DA', wormPlume: '#E04F3E', smoke: '#3D3734',
            crystal: '#F2B84B', glow: '#FF9E2C', metal: '#C9973E'
        },
        hadal_biolum: {
            basalt: '#2A3342', sulfide: '#3F5266', crust: '#4F7A8A',
            wormTube: '#DCEAF2', wormPlume: '#FF3B6B', smoke: '#232B38',
            crystal: '#3AE8FF', glow: '#00E5FF', metal: '#98B4C4'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_smoker;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rMoundBase: 1.62 * S,
        rMoundTop: 1.02 * S,
        moundH: 0.62 * S,
        mainChimX: -0.14 * S,
        mainChimZ: -0.06 * S,
        mainChimH: chimneyHeight * S,
        rMainBase: 0.62 * S,
        rMainTop: 0.28 * S,
        isClustered: ventClusterTier !== 'single',
        isReefSpire: ventClusterTier === 'reef_spire',
        hasThermalPlume
    });

    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matSulfide = makeMat('mat_vent_sulfide', 'stone_mineral', {
        color: pal.sulfide, roughness: 0.80, metalness: 0.06, microKind: 'stone', weathering: 'subtle'
    });
    const matCrust = makeMat('mat_vent_crust', 'secondary_trim', {
        color: pal.crust, roughness: 0.72, metalness: 0.08, microKind: 'stone'
    });
    const matWormTube = makeMat('mat_worm_tube', 'organic_skin', {
        color: pal.wormTube, roughness: 0.50, metalness: 0.02
    });
    const matWormPlume = makeMat('mat_worm_plume', 'cloth_accent', {
        color: pal.wormPlume, roughness: 0.42, metalness: 0.04
    });
    const matSmoke = makeMat('mat_plume_smoke', 'secondary_trim', {
        color: pal.smoke, roughness: 0.88, metalness: 0.02
    });
    const matSurveyMetal = makeMat('mat_survey_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkIron = makeMat('mat_survey_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matCrystal = makeMat('mat_vent_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.16,
        transparent: true, opacity: 0.82, depthWrite: false
    });
    const matVentCore = makeMat('mat_vent_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matVentCore, { pulseHz: 0.55, pulseAmpRange: [0.78, 1.24] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_smoker;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_vent_sulfide) matByName.mat_vent_sulfide.color.set(p.sulfide);
        if (matByName.mat_vent_crust) matByName.mat_vent_crust.color.set(p.crust);
        if (matByName.mat_worm_tube) matByName.mat_worm_tube.color.set(p.wormTube);
        if (matByName.mat_worm_plume) matByName.mat_worm_plume.color.set(p.wormPlume);
        if (matByName.mat_plume_smoke) matByName.mat_plume_smoke.color.set(p.smoke);
        if (matByName.mat_survey_metal) matByName.mat_survey_metal.color.set(p.metal);
        if (matByName.mat_vent_crystal) matByName.mat_vent_crystal.color.set(p.crystal);
        if (matByName.mat_vent_core) {
            matByName.mat_vent_core.color.set(g);
            setDayEmissive(matByName.mat_vent_core, g, 0.48);
            setNightEmissive(matByName.mat_vent_core, g, 1.55);
        }
    });

    // 1. Seabed Basalt Mound Plinth (watertight lathe + organic pillow basalt boulders)
    const moundPts = [
        [0, 0],
        [L.rMoundBase, 0],
        [L.rMoundBase * 0.96, L.moundH * 0.24],
        [L.rMoundBase * 0.84, L.moundH * 0.56],
        [L.rMoundTop * 1.08, L.moundH * 0.84],
        [L.rMoundTop, L.moundH],
        [0, L.moundH]
    ];
    const moundGeo = makeLatheProfile(moundPts, lodSeg(18, 12), [1.04, 1.0, 0.96]);
    const moundMesh = markNamedPart(makeMesh('vent_basalt_mound', moundGeo, matBasalt));
    animGroup.add(moundMesh);

    const shelfPts = [
        [0, 0],
        [L.rMoundBase * 0.78, 0],
        [L.rMoundBase * 0.72, 0.22 * S],
        [L.rMoundBase * 0.54, 0.34 * S],
        [0, 0.34 * S]
    ];
    const shelfMesh = makeMesh('vent_sulfide_apron', makeLatheProfile(shelfPts, lodSeg(14, 10), [1.08, 1.0, 0.92]), matSulfide);
    shelfMesh.position.set(L.mainChimX, L.moundH - 0.08 * S, L.mainChimZ);
    animGroup.add(shelfMesh);

    const pillowSpec = [
        [1, 1.18, 0.24, 0.62, 0.42, 1.35, 0.72, 1.10, 0.15],
        [2, -1.16, 0.22, 0.72, 0.38, 1.20, 0.68, 1.22, -0.25],
        [3, -1.24, 0.26, -0.58, 0.46, 1.30, 0.78, 1.05, 0.40],
        [4, 1.08, 0.24, -0.82, 0.40, 1.25, 0.74, 1.15, -0.35],
        [5, 0.12, 0.20, 1.28, 0.34, 1.45, 0.62, 0.95, 0.10],
        [6, -0.22, 0.26, -1.24, 0.44, 1.32, 0.76, 1.08, -0.18]
    ];
    for (const [bi, bx, by, bz, rBlob, sx, sy, sz, rotY] of pillowSpec) {
        const bGeo = makeSmoothBlob(rBlob * S, { wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.13, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + bi * 17 });
        const bMesh = makeMesh(`basalt_pillow_${bi}`, bGeo, bi % 2 === 0 ? matSulfide : matBasalt);
        bMesh.position.set(bx * S, Math.max(by * S, rBlob * sy * S * 0.92), bz * S);
        bMesh.rotation.set((rand() - 0.5) * 0.08, rotY, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
    }

    // Helper to build a pagoda-flanged hydrothermal chimney with glowing recessed throat
    const buildChimney = (prefix, cx, cz, baseY, h, rBase, rTop, tiltX, tiltZ, flangeCount, isHero) => {
        const segs = lodSeg(isHero ? 16 : 12, 10);
        const bodyPts = [
            [0, 0],
            [rBase, 0],
            [rBase * 0.92, h * 0.18],
            [rBase * 0.78, h * 0.42],
            [rBase * 0.64, h * 0.68],
            [rTop * 1.12, h * 0.88],
            [rTop, h],
            [rTop * 0.62, h],
            [rTop * 0.52, h - 0.14 * S],
            [0, h - 0.14 * S]
        ];
        const chimGeo = makeLatheProfile(bodyPts, segs);
        const chimMesh = makeMesh(`${prefix}_shaft`, chimGeo, isHero ? matBasalt : matSulfide);
        if (isHero) markNamedPart(chimMesh);
        chimMesh.position.set(cx, baseY, cz);
        chimMesh.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
        animGroup.add(chimMesh);

        for (let fi = 0; fi < flangeCount; fi++) {
            const frac = 0.24 + (fi / Math.max(1, flangeCount)) * 0.56;
            const rAtH = rBase * (1 - frac * 0.48) + 0.04 * S;
            const rOuter = rAtH + (0.14 + (fi % 2) * 0.05) * S;
            const fH = (0.13 + (fi % 2) * 0.03) * S;
            const fPts = [
                [0, 0],
                [rAtH * 0.86, 0],
                [rOuter, fH * 0.42],
                [rOuter * 0.92, fH * 0.82],
                [rAtH * 0.82, fH],
                [0, fH]
            ];
            const fMesh = makeMesh(`${prefix}_flange_${fi + 1}`, makeLatheProfile(fPts, lodSeg(14, 9), [1.06, 1.0, 0.94]), fi % 2 === 0 ? matCrust : matSulfide);
            fMesh.position.set(cx + Math.sin(tiltZ) * h * frac * -0.5, baseY + h * frac, cz + Math.sin(tiltX) * h * frac * 0.5);
            fMesh.rotation.set(tiltX * 0.7, fi * 1.15 + rand() * 0.4, tiltZ * 0.7);
            animGroup.add(fMesh);
        }

        const throatR = rTop * 0.56;
        const throatPts = [
            [0, 0],
            [throatR, 0],
            [throatR * 0.92, 0.10 * S],
            [0, 0.13 * S]
        ];
        const throatMesh = makeMesh(`${prefix}_throat_glow`, makeLatheProfile(throatPts, lodSeg(12, 8)), matVentCore, false);
        throatMesh.position.set(cx - Math.sin(tiltZ) * (h - 0.10 * S), baseY + h - 0.13 * S, cz + Math.sin(tiltX) * (h - 0.10 * S));
        throatMesh.rotation.set(tiltX, 0, tiltZ);
        animGroup.add(throatMesh);

        return {
            chimMesh,
            topPos: [cx - Math.sin(tiltZ) * h, baseY + h, cz + Math.sin(tiltX) * h]
        };
    };

    const mainBaseY = L.moundH - 0.08 * S;
    const mainChim = buildChimney(
        'vent_main_chimney',
        L.mainChimX, L.mainChimZ, mainBaseY,
        L.mainChimH, L.rMainBase, L.rMainTop,
        0.035, -0.045, 3, true
    );

    // 2. Satellite Chimneys (structure knob: ventClusterTier)
    const satTops = [];
    if (L.isClustered) {
        const satList = [
            ['vent_sat_e', 0.64 * S, 0.22 * S, L.moundH - 0.14 * S, L.mainChimH * 0.58, 0.34 * S, 0.16 * S, 0.05, -0.07, 2],
            ['vent_sat_nw', -0.74 * S, -0.34 * S, L.moundH - 0.16 * S, L.mainChimH * 0.46, 0.30 * S, 0.14 * S, -0.06, 0.06, 2]
        ];
        if (L.isReefSpire) {
            satList.push(
                ['vent_sat_sw', -0.62 * S, 0.52 * S, L.moundH - 0.18 * S, L.mainChimH * 0.38, 0.26 * S, 0.13 * S, 0.07, 0.05, 1],
                ['vent_sat_ne', 0.56 * S, -0.58 * S, L.moundH - 0.18 * S, L.mainChimH * 0.72, 0.36 * S, 0.17 * S, -0.05, -0.06, 2]
            );
        }
        for (const [id, sx, sz, sy, sh, rB, rT, tx, tz, fc] of satList) {
            const res = buildChimney(id, sx, sz, sy, sh, rB, rT, tx, tz, fc, false);
            satTops.push(res.topPos);
        }
    }

    // 3. Glowing Magma Fissure Veins embedded in Basalt Mound
    const fissurePaths = [
        [[-0.38 * S, L.moundH * 0.84, 0.44 * S], [-0.14 * S, L.moundH * 0.64, 0.88 * S], [0.16 * S, L.moundH * 0.34, 1.12 * S]],
        [[0.46 * S, L.moundH * 0.80, -0.18 * S], [0.84 * S, L.moundH * 0.54, -0.44 * S], [1.06 * S, L.moundH * 0.28, -0.68 * S]],
        [[-0.64 * S, L.moundH * 0.76, -0.16 * S], [-0.96 * S, L.moundH * 0.48, 0.12 * S], [-1.14 * S, L.moundH * 0.26, 0.36 * S]]
    ];
    for (let vi = 0; vi < fissurePaths.length; vi++) {
        const veinGeo = makeTaperedTube(fissurePaths[vi], [0.055 * S, 0.042 * S, 0.022 * S], lodSeg(10, 6), lodSeg(6, 5));
        const veinMesh = makeMesh(`vent_magma_vein_${vi + 1}`, veinGeo, matVentCore, false);
        animGroup.add(veinMesh);
    }

    // 4. Giant Tube Worm Colonies (Riftia pachyptila) — organic vinyl color contrast
    const wormClusters = [
        { ox: -0.68 * S, oz: 0.68 * S, oy: L.moundH * 0.52, count: L.isClustered ? 5 : 3 },
        { ox: 0.78 * S, oz: -0.22 * S, oy: L.moundH * 0.56, count: L.isReefSpire ? 5 : 3 }
    ];
    if (L.isReefSpire) {
        wormClusters.push({ ox: -0.18 * S, oz: -0.88 * S, oy: L.moundH * 0.60, count: 4 });
    }
    let wormIdx = 0;
    for (const cl of wormClusters) {
        for (let wi = 0; wi < cl.count; wi++) {
            wormIdx++;
            const ang = (wi / cl.count) * Math.PI * 2 + 0.35;
            const spread = (0.09 + (wi % 2) * 0.07) * S;
            const wx0 = cl.ox + Math.cos(ang) * spread;
            const wz0 = cl.oz + Math.sin(ang) * spread;
            const wH = (0.36 + (wi % 3) * 0.11) * S;
            const leanX = Math.cos(ang) * 0.14 * S;
            const leanZ = Math.sin(ang) * 0.14 * S;
            const p0 = [wx0, cl.oy - 0.06 * S, wz0];
            const p1 = [wx0 + leanX * 0.45, cl.oy + wH * 0.52, wz0 + leanZ * 0.45];
            const p2 = [wx0 + leanX, cl.oy + wH, wz0 + leanZ];
            const rWorm = (0.036 + (wi % 2) * 0.008) * S;
            const tubeGeo = makeTaperedTube([p0, p1, p2], [rWorm * 0.85, rWorm, rWorm * 0.92], lodSeg(8, 6), lodSeg(7, 6));
            const tubeMesh = makeMesh(`tube_worm_stalk_${wormIdx}`, tubeGeo, matWormTube);
            if (wormIdx === 1) markNamedPart(tubeMesh);
            animGroup.add(tubeMesh);

            const plumeGeo = makeSmoothBlob(rWorm * 1.45, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.16, scaleX: 0.95, scaleY: 1.55, scaleZ: 0.95, seed: 300 + wormIdx });
            const plumeMesh = makeMesh(`tube_worm_plume_${wormIdx}`, plumeGeo, matWormPlume);
            plumeMesh.position.set(p2[0], p2[1] + rWorm * 0.72, p2[2]);
            plumeMesh.rotation.set(leanZ * 1.4, ang, -leanX * 1.4);
            animGroup.add(plumeMesh);
        }
    }

    // 5. Bioluminescent Mineral Crystal Clusters (faceted glossy PBR contrast)
    const crystalSpots = [
        [0.42 * S, L.moundH * 0.88, 0.72 * S, 0.28 * S, 0.068 * S, 0.16, -0.14],
        [0.54 * S, L.moundH * 0.76, 0.64 * S, 0.20 * S, 0.052 * S, 0.24, -0.26],
        [-0.86 * S, L.moundH * 0.66, 0.18 * S, 0.24 * S, 0.058 * S, -0.12, 0.22],
        [0.24 * S, L.moundH * 0.82, -0.78 * S, 0.26 * S, 0.062 * S, -0.22, -0.10]
    ];
    if (L.isReefSpire) {
        crystalSpots.push(
            [-0.46 * S, L.moundH * 0.90, -0.62 * S, 0.30 * S, 0.072 * S, -0.18, 0.18],
            [0.88 * S, L.moundH * 0.56, 0.36 * S, 0.22 * S, 0.054 * S, 0.15, -0.28]
        );
    }
    for (let ci = 0; ci < crystalSpots.length; ci++) {
        const [cx, cy, cz, ch, rCrys, tx, tz] = crystalSpots[ci];
        const cPts = [
            [0, 0],
            [rCrys * 0.88, 0],
            [rCrys, ch * 0.68],
            [0, ch]
        ];
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cPts, 6)));
        const cMesh = makeMesh(`vent_crystal_${ci + 1}`, cGeo, matCrystal, false);
        cMesh.position.set(cx, cy - 0.05 * S, cz);
        cMesh.rotation.set(tx, ci * 0.9, tz);
        animGroup.add(cMesh);
    }

    // 6. Hero Asymmetric Storytelling Prop: Oceanographic Survey Beacon & 512px Depth Plaque
    const postX = 0.88 * S, postZ = 0.76 * S;
    const postBaseY = L.moundH * 0.36;
    const postTopY = postBaseY + 0.92 * S;
    makeStrutBetween('survey_beacon_stake', [postX, postBaseY - 0.12 * S, postZ], [postX, postTopY, postZ], [0.036 * S, 0.028 * S], matDarkIron, { parent: animGroup, embed: 0.03 * S });

    const collarMesh = makeMesh('survey_stake_collar', makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.02 * S, 2, 2.4), matSurveyMetal);
    collarMesh.position.set(postX, postBaseY + 0.06 * S, postZ);
    animGroup.add(collarMesh);

    const plaqueBoard = markNamedPart(makeMesh('survey_depth_plaque', makeRoundedBox(0.46 * S, 0.30 * S, 0.06 * S, 0.018 * S, 2, 2.5), matSurveyMetal));
    plaqueBoard.position.set(postX, postTopY - 0.16 * S, postZ + 0.04 * S);
    plaqueBoard.rotation.set(-0.08, -0.32, 0.04);
    animGroup.add(plaqueBoard);

    const beaconCap = makeMesh('survey_beacon_cap', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.082 * S, 0.05 * S], [0.052 * S, 0.09 * S], [0, 0.09 * S]], lodSeg(12, 8)), matSurveyMetal);
    beaconCap.position.set(postX, postTopY - 0.01 * S, postZ);
    animGroup.add(beaconCap);

    const beaconLamp = makeMesh('survey_beacon_lamp', makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleY: 1.25 }), matVentCore, false);
    beaconLamp.position.set(postX, postTopY + 0.11 * S, postZ);
    animGroup.add(beaconLamp);

    const decalMat = makeCanvasDecal('mat_survey_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2733';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6B84C';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#E6B84C';
        ctx2d.fillRect(18, 18, w - 36, 78);
        ctx2d.fillStyle = '#1E2733';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ABYSSAL SURVEY', w * 0.5, 58, w - 72);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 72px monospace';
        ctx2d.fillText('VENT-07', w * 0.5, 178, w - 72);
        ctx2d.fillStyle = '#5CE1E6';
        ctx2d.font = 'bold 44px monospace';
        ctx2d.fillText('DEPTH 3,240M', w * 0.5, 260, w - 72);
    }, { width: 512, height: 340, roughness: 0.36, metalness: 0.15, transparent: false });
    mountSurfaceDecal('survey_plaque_face', plaqueBoard, decalMat, [0.40 * S, 0.25 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // 7. Stylized Vinyl Thermal Plume & Rising Gas Bubbles (structure knob: hasThermalPlume)
    if (L.hasThermalPlume) {
        const [tx, ty, tz] = mainChim.topPos;
        const plumeSpecs = [
            [0.00, 0.14, 0.00, 0.26, 1.05, 0.92, 1.02, false],
            [0.08, 0.44, -0.05, 0.34, 1.15, 0.88, 1.10, false],
            [-0.10, 0.78, 0.06, 0.42, 1.18, 0.86, 1.14, false],
            [0.14, 1.16, -0.04, 0.48, 1.24, 0.84, 1.16, true],
            [-0.08, 1.56, 0.08, 0.38, 1.16, 0.88, 1.12, true]
        ];
        for (let pi = 0; pi < plumeSpecs.length; pi++) {
            const [dx, dy, dz, rPuff, sx, sy, sz, isFloat] = plumeSpecs[pi];
            const puffGeo = makeSmoothBlob(rPuff * S, { wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 500 + pi * 23 });
            const puffMesh = makeMesh(`thermal_plume_puff_${pi + 1}`, puffGeo, matSmoke);
            if (pi === 1) markNamedPart(puffMesh);
            puffMesh.position.set(tx + dx * S, ty + dy * S, tz + dz * S);
            if (isFloat) puffMesh.userData.allowFloat = true;
            animGroup.add(puffMesh);
        }

        for (let si = 0; si < Math.min(2, satTops.length); si++) {
            const [stx, sty, stz] = satTops[si];
            const sPuff = makeMesh(`sat_plume_puff_${si + 1}`, makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.1, seed: 610 + si }), matSmoke);
            sPuff.position.set(stx, sty + 0.16 * S, stz);
            animGroup.add(sPuff);
        }

        const bubbleOffsets = [
            [0.32, 0.42, 0.18, 0.055],
            [-0.36, 0.74, -0.14, 0.048],
            [0.24, 1.06, -0.24, 0.062],
            [-0.28, 1.38, 0.22, 0.044]
        ];
        for (let bi = 0; bi < bubbleOffsets.length; bi++) {
            const [bx, by, bz, rBub] = bubbleOffsets[bi];
            const bubMesh = makeMesh(`thermal_bubble_${bi + 1}`, makeSmoothBlob(rBub * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matCrystal, false);
            bubMesh.position.set(tx + bx * S, ty + by * S, tz + bz * S);
            bubMesh.userData.allowFloat = true;
            animGroup.add(bubMesh);
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.moundH * 0.24, L.rMoundBase + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [mainChim.topPos[0], mainChim.topPos[1] + 0.06 * S, mainChim.topPos[2]], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster', 'prop_small'] });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(moundMesh, { name: 'col_vent_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mainChim.chimMesh, { name: 'col_vent_chimney', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}