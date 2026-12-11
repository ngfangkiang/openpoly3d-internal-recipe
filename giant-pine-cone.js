// Asset: giant_pine_cone | Pack: nature | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'giant_pine_cone',
    name: 'Giant Pine Cone',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['forest_landmark', 'organic_cover', 'night_bioluminescence'],
    sceneTags: ['pine_cone', 'forest', 'nature', 'giant', 'woodland', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_cedar', options: ['autumn_cedar', 'frosted_spruce', 'amber_redwood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coneHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.35, max: 2.35, step: 0.25 },
        scaleSpread: { type: 'number', group: 'proportion', default: 0.62, min: 0.25, max: 0.95, step: 0.15 },
        hasForestCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Autumn Cedar Cone', values: { colorway: 'autumn_cedar', accentColor: '', coneHeight: 1.85, scaleSpread: 0.62, hasForestCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Closed Young Cone', values: { colorway: 'autumn_cedar', accentColor: '', coneHeight: 1.35, scaleSpread: 0.30, hasForestCluster: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Redwood Cone', values: { colorway: 'amber_redwood', accentColor: '', coneHeight: 2.35, scaleSpread: 0.90, hasForestCluster: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Resin Cone', values: { colorway: 'frosted_spruce', accentColor: '#00E5FF', coneHeight: 1.85, scaleSpread: 0.78, hasForestCluster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Frosted Cone', values: { colorway: 'frosted_spruce', accentColor: '#FF9E2C', coneHeight: 2.10, scaleSpread: 0.45, hasForestCluster: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['giant_mossy_acorn', 'pine_tree_canopy', 'woodland_mushroom_cluster', 'mossy_forest_boulder'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_cedar', 'frosted_spruce', 'amber_redwood'], 'autumn_cedar');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coneHeight = clamp(options.coneHeight, 1.35, 2.35, 1.85);
    const scaleSpread = clamp(options.scaleSpread, 0.25, 0.95, 0.62);
    const hasForestCluster = options.hasForestCluster !== undefined ? Boolean(options.hasForestCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coneHeight, scaleSpread, hasForestCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        autumn_cedar: {
            core: '#5C3A21', scale: '#8C5832', tip: '#B87F4B',
            soil: '#5E4B3C', moss: '#4E8F42', pine: '#2E6F40',
            stone: '#7A828E', mushCap: '#C94B3B', mushStem: '#F2E5CF', glow: '#FF9E2C'
        },
        frosted_spruce: {
            core: '#4C3D38', scale: '#725B4F', tip: '#DCE8F2',
            soil: '#595F68', moss: '#4C7F64', pine: '#2B5B4C',
            stone: '#808B96', mushCap: '#4A7BC7', mushStem: '#EEF4FA', glow: '#00E5FF'
        },
        amber_redwood: {
            core: '#4E2A1B', scale: '#7E3F24', tip: '#C67B3E',
            soil: '#564336', moss: '#56A846', pine: '#357845',
            stone: '#757B84', mushCap: '#D47B2C', mushStem: '#F5E7CE', glow: '#FFB838'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_cedar;
    const glowHex = resolveHex(accentColor, pal.glow);

    const coneH = coneHeight * S;
    const L = strictLayout({
        S,
        coneH,
        scaleSpread,
        hasForestCluster: hasForestCluster ? 1 : 0,
        rCoreMax: coneH * 0.255,
        plinthH: 0.20 * S,
        rPlinth: Math.max(0.76 * S, coneH * 0.48),
        coreBaseY: 0.11 * S,
        stemH: 0.24 * S,
        tierCount: coneHeight >= 2.15 ? 8 : (coneHeight <= 1.5 ? 6 : 7)
    });

    const matCore = makeMat('mat_cone_core', 'wood_natural', {
        color: pal.core, roughness: 0.82, metalness: 0.02, microKind: 'bark'
    });
    const matScale = makeMat('mat_cone_scale', 'wood_natural', {
        color: pal.scale, roughness: 0.72, metalness: 0.03, microKind: 'bark',
        weathering: roleProfile.weatheringPreset
    });
    const matScaleTip = makeMat('mat_cone_scale_tip', 'secondary_trim', {
        color: pal.tip, roughness: 0.58, metalness: 0.04, microKind: 'wood'
    });
    const matSoil = makeMat('mat_forest_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02
    });
    const matMoss = makeMat('mat_forest_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02
    });
    const matPine = makeMat('mat_pine_needle', 'primary_surface', {
        color: pal.pine, roughness: 0.48, metalness: 0.04
    });
    const matStone = makeMat('mat_forest_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03
    });
    const matMushCap = makeMat('mat_mush_cap', 'cloth_accent', {
        color: pal.mushCap, roughness: 0.42, metalness: 0.04
    });
    const matMushStem = makeMat('mat_mush_stem', 'organic_skin', {
        color: pal.mushStem, roughness: 0.56, metalness: 0.02
    });
    const matResin = makeMat('mat_amber_resin', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_cedar;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cone_core) matByName.mat_cone_core.color.set(p.core);
        if (matByName.mat_cone_scale) matByName.mat_cone_scale.color.set(p.scale);
        if (matByName.mat_cone_scale_tip) matByName.mat_cone_scale_tip.color.set(p.tip);
        if (matByName.mat_forest_soil) matByName.mat_forest_soil.color.set(p.soil);
        if (matByName.mat_forest_moss) matByName.mat_forest_moss.color.set(p.moss);
        if (matByName.mat_pine_needle) matByName.mat_pine_needle.color.set(p.pine);
        if (matByName.mat_forest_stone) matByName.mat_forest_stone.color.set(p.stone);
        if (matByName.mat_mush_cap) matByName.mat_mush_cap.color.set(p.mushCap);
        if (matByName.mat_mush_stem) matByName.mat_mush_stem.color.set(p.mushStem);
        if (matByName.mat_amber_resin) {
            matByName.mat_amber_resin.color.set(g);
            setDayEmissive(matByName.mat_amber_resin, g, 0.18);
            setNightEmissive(matByName.mat_amber_resin, g, 1.50);
        }
    });

    // 1. Grounded Mossy Forest Plinth
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.32],
        [L.rPlinth * 0.93, L.plinthH * 0.72],
        [L.rPlinth * 0.78, L.plinthH],
        [0, L.plinthH * 1.04]
    ];
    const plinthMesh = markNamedPart(makeMesh('forest_floor_plinth', makeLatheProfile(plinthProfile, 18), matSoil));
    animGroup.add(plinthMesh);

    const mossCapProfile = [
        [0, L.plinthH * 0.58],
        [L.rPlinth * 0.87, L.plinthH * 0.62],
        [L.rPlinth * 0.89, L.plinthH * 0.86],
        [L.rPlinth * 0.72, L.plinthH * 1.07],
        [0, L.plinthH * 1.12]
    ];
    const mossCapMesh = markNamedPart(makeMesh('forest_moss_bed', makeLatheProfile(mossCapProfile, 18), matMoss));
    animGroup.add(mossCapMesh);

    // 2. Central Woody Cone Core
    const coneGroup = makeGroup('pine_cone_body_group');
    coneGroup.position.set(0, L.coreBaseY, 0);
    animGroup.add(coneGroup);

    const evalCoreRadius = (u) => {
        const s = Math.sin(Math.pow(u, 0.78) * Math.PI);
        const fullness = 0.72 + 0.28 * (1 - u);
        return Math.max(0.055 * S, L.rCoreMax * s * fullness);
    };

    const corePts = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const r = i === 0 ? L.rCoreMax * 0.42 : (i === 10 ? 0.045 * S : evalCoreRadius(u));
        corePts.push([r, u * L.coneH]);
    }
    corePts.push([0, L.coneH + 0.02 * S]);
    const coreMesh = markNamedPart(makeMesh('pine_cone_core', makeLatheProfile(corePts, 16), matCore));
    coneGroup.add(coreMesh);

    // 3. Sculpted Fibonacci Spiral Woody Scales + Two-Tone Tip Umbo
    const baseScaleW = 0.24 * S * (coneHeight / 1.85);
    const baseScaleL = 0.35 * S * (coneHeight / 1.85);
    const baseScaleT = 0.068 * S;

    const bractPts = [
        [-baseScaleW * 0.30, -baseScaleL * 0.14],
        [baseScaleW * 0.30, -baseScaleL * 0.14],
        [baseScaleW * 0.52, baseScaleL * 0.38],
        [baseScaleW * 0.42, baseScaleL * 0.78],
        [0, baseScaleL],
        [-baseScaleW * 0.42, baseScaleL * 0.78],
        [-baseScaleW * 0.52, baseScaleL * 0.38]
    ];
    const scaleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bractPts, baseScaleT, 0.014 * S, {
        cornerRadius: 0.024 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const umboGeo = bakeConvexEdgeHighlight(makeRoundedBox(baseScaleW * 0.62, baseScaleL * 0.30, baseScaleT * 0.88, 0.016 * S, 1, 2.35, 0.78));

    const goldenAngle = 2.39996323;
    let scaleIdx = 0;
    for (let t = 0; t < L.tierCount; t++) {
        const u = 0.09 + (t / (L.tierCount - 1)) * 0.84;
        const yTier = u * L.coneH;
        const rCore = evalCoreRadius(u);
        const countInTier = t === 0 ? 6 : (t === L.tierCount - 1 ? 5 : (t <= L.tierCount - 3 ? 7 : 6));
        const tierSize = (0.76 + 0.38 * Math.sin(u * Math.PI)) * (1 - 0.18 * u);
        const spreadMin = 0.28 + (1 - u) * 0.34;
        const spreadMax = 0.58 + (1 - u) * 0.72;
        const flareBase = spreadMin + L.scaleSpread * (spreadMax - spreadMin);

        for (let k = 0; k < countInTier; k++) {
            scaleIdx++;
            const ang = (k / countInTier) * Math.PI * 2 + t * goldenAngle + (rand() - 0.5) * 0.08;
            const rAttach = Math.max(0.03 * S, rCore - 0.032 * S);
            const yJitter = (rand() - 0.5) * 0.024 * S;
            const flare = flareBase + (rand() - 0.5) * 0.09;

            const scaleMesh = makeMesh(`cone_scale_t${t}_${k}`, scaleGeo, matScale);
            scaleMesh.position.set(Math.sin(ang) * rAttach, yTier + yJitter, Math.cos(ang) * rAttach);
            scaleMesh.rotation.order = 'YXZ';
            scaleMesh.rotation.set(flare, ang, (rand() - 0.5) * 0.08);
            scaleMesh.scale.set(tierSize, tierSize * (0.94 + rand() * 0.12), tierSize);

            const umbo = makeMesh(`cone_umbo_t${t}_${k}`, umboGeo, matScaleTip);
            umbo.position.set(0, baseScaleL * 0.68, baseScaleT * 0.38);
            umbo.rotation.x = -0.18;
            scaleMesh.add(umbo);

            coneGroup.add(scaleMesh);
        }
    }
    scaleGeo.dispose();
    umboGeo.dispose();

    // 4. Apex Crown Rosette & Curved Woody Peduncle (Stem)
    const apexCap = markNamedPart(makeMesh('pine_cone_apex_cap', makeSmoothBlob(0.11 * S, {
        wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 1.25, scaleZ: 1.0, seed: 11
    }), matScaleTip));
    apexCap.position.set(0, L.coneH - 0.02 * S, 0);
    coneGroup.add(apexCap);

    const stemPts = [
        [0, L.coneH - 0.06 * S, 0],
        [0.02 * S, L.coneH + L.stemH * 0.38, -0.01 * S],
        [0.08 * S, L.coneH + L.stemH * 0.76, -0.04 * S],
        [0.16 * S, L.coneH + L.stemH, -0.07 * S]
    ];
    const stemMesh = markNamedPart(makeMesh('pine_cone_stem', makeTaperedTube(
        stemPts, [0.068 * S, 0.056 * S, 0.048 * S, 0.042 * S], 10, 8, { capEnds: true }
    ), matCore));
    coneGroup.add(stemMesh);

    // 5. Amber Resin Droplets (Localized Night Glow Accent)
    const dropGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.9, scaleY: 1.32, scaleZ: 0.9, seed: 27 });
    const dropAnchors = [
        [0.36, 0.42], [0.54, 2.35], [0.68, -1.15], [0.46, -2.55]
    ];
    for (let i = 0; i < dropAnchors.length; i++) {
        const [uDrop, angDrop] = dropAnchors[i];
        const rDropHost = evalCoreRadius(uDrop) + 0.08 * S + L.scaleSpread * 0.08 * S;
        const drop = makeMesh(`resin_drop_${i + 1}`, dropGeo, matResin);
        drop.position.set(Math.sin(angDrop) * rDropHost, uDrop * L.coneH, Math.cos(angDrop) * rDropHost);
        drop.rotation.set(0.15, angDrop, 0);
        coneGroup.add(drop);
    }
    dropGeo.dispose();

    // 6. Hero Asymmetric Forest Cluster (Pine Sprig, Mossy Stones & Woodland Mushrooms)
    if (hasForestCluster) {
        // Asymmetric Pine-Needle Bough Sprouting Near Upper-Left Stem
        const boughPts = [
            [0.04 * S, L.coneH + 0.04 * S, -0.02 * S],
            [0.24 * S, L.coneH + 0.08 * S, 0.06 * S],
            [0.44 * S, L.coneH + 0.02 * S, 0.14 * S]
        ];
        const boughTwig = markNamedPart(makeMesh('pine_bough_twig', makeTaperedTube(
            boughPts, [0.036 * S, 0.026 * S, 0.018 * S], 8, 7, { capEnds: true }
        ), matCore));
        coneGroup.add(boughTwig);

        const puffGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.05, seed: 41 });
        const puffCoords = [
            [0.28 * S, L.coneH + 0.11 * S, 0.09 * S, 1.0, 0.35],
            [0.46 * S, L.coneH + 0.05 * S, 0.16 * S, 0.88, -0.25],
            [0.36 * S, L.coneH + 0.02 * S, -0.04 * S, 0.82, 0.75],
            [0.18 * S, L.coneH + 0.14 * S, -0.06 * S, 0.76, -0.55]
        ];
        for (let i = 0; i < puffCoords.length; i++) {
            const [px, py, pz, pScale, pRotY] = puffCoords[i];
            const puff = makeMesh(`pine_needle_puff_${i + 1}`, puffGeo, matPine);
            puff.position.set(px, py, pz);
            puff.rotation.set((rand() - 0.5) * 0.25, pRotY, -0.18);
            puff.scale.setScalar(pScale);
            coneGroup.add(puff);
        }
        puffGeo.dispose();

        // Clamped Mossy Forest Stones on Plinth
        const rockGeo = makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.15, scaleX: 1.25, scaleY: 0.74, scaleZ: 1.05, seed: 63 });
        const rockSpecs = [
            [-0.46, 0.42, 1.15, 0.4],
            [0.48, -0.36, 0.92, -0.8],
            [-0.24, -0.52, 0.85, 1.2]
        ];
        for (let i = 0; i < rockSpecs.length; i++) {
            const [rxFrac, rzFrac, rScale, rYaw] = rockSpecs[i];
            const rock = makeMesh(`forest_stone_${i + 1}`, rockGeo, matStone);
            rock.position.set(rxFrac * L.rPlinth, L.plinthH * 0.96, rzFrac * L.rPlinth);
            rock.rotation.set(0.06, rYaw, -0.05);
            rock.scale.setScalar(rScale);
            animGroup.add(rock);
        }
        rockGeo.dispose();

        // Asymmetric Cluster of 3 Chunky Bioluminescent Woodland Mushrooms (Front-Right Base)
        const mushCapProfile = [
            [0, 0.01 * S],
            [0.095 * S, 0],
            [0.115 * S, 0.025 * S],
            [0.095 * S, 0.072 * S],
            [0.045 * S, 0.105 * S],
            [0, 0.112 * S]
        ];
        const mushCapGeo = makeLatheProfile(mushCapProfile, 14);
        const mushGillGeo = makeRoundedBox(0.13 * S, 0.024 * S, 0.13 * S, 0.008 * S, 1, 2.5);
        const mushSpecs = [
            [0.44 * L.rPlinth, 0.34 * L.rPlinth, 1.12, 0.12, 0.08],
            [0.57 * L.rPlinth, 0.18 * L.rPlinth, 0.82, -0.10, -0.14],
            [0.31 * L.rPlinth, 0.49 * L.rPlinth, 0.68, 0.16, 0.12]
        ];
        for (let i = 0; i < mushSpecs.length; i++) {
            const [mx, mz, mScale, leanX, leanZ] = mushSpecs[i];
            const stemH = 0.20 * S * mScale;
            const mStem = makeMesh(`woodland_mush_stem_${i + 1}`, makeTaperedTube(
                [
                    [mx, L.plinthH * 0.84, mz],
                    [mx + leanX * 0.10 * S, L.plinthH * 0.84 + stemH * 0.55, mz + leanZ * 0.10 * S],
                    [mx + leanX * 0.18 * S, L.plinthH * 0.84 + stemH, mz + leanZ * 0.18 * S]
                ],
                [0.036 * S * mScale, 0.028 * S * mScale, 0.024 * S * mScale], 8, 7, { capEnds: true }
            ), matMushStem);
            const capX = mx + leanX * 0.18 * S;
            const capY = L.plinthH * 0.84 + stemH - 0.015 * S * mScale;
            const capZ = mz + leanZ * 0.18 * S;
            const mCap = makeMesh(`woodland_mush_cap_${i + 1}`, mushCapGeo, matMushCap);
            mCap.position.set(capX, capY, capZ);
            mCap.rotation.set(leanZ * 0.9, i * 1.1, -leanX * 0.9);
            mCap.scale.setScalar(mScale);
            const mGill = makeMesh(`woodland_mush_gill_${i + 1}`, mushGillGeo, matResin);
            mGill.position.set(capX, capY + 0.008 * S * mScale, capZ);
            mGill.rotation.copy(mCap.rotation);
            mGill.scale.setScalar(mScale * 0.82);
            animGroup.add(mStem, mCap, mGill);
        }
        mushCapGeo.dispose();
        mushGillGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('top_stack', animGroup, [0, L.coreBaseY + L.coneH + L.stemH, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(plinthMesh, { name: 'col_forest_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(coneGroup, { name: 'col_pine_cone_body', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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