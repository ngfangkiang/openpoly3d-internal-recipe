// Asset: giant_tube_worm_cluster | Pack: underwater | OpenPoly3D V1.0 Recipe
// Hydrothermal vent Riftia pachyptila vinyl_chibi reef diorama with basalt vent mound, ringed chitin tubes, feathery crimson plumes & optional black-smoker chimney.

export const meta = {
    id: 'giant_tube_worm_cluster',
    name: 'Giant Tube Worm Cluster',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reef_diorama', 'hydrothermal_glow', 'equippable_sockets'],
    sceneTags: ['underwater', 'reef', 'hydrothermal', 'vent', 'tube_worm', 'deep_sea', 'coral', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_crimson', options: ['abyssal_crimson', 'biolum_cyan', 'volcanic_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clusterHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 },
        tubeCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 1 },
        hasVentChimney: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Crimson Cluster', values: { colorway: 'abyssal_crimson', accentColor: '', clusterHeight: 1.0, tubeCount: 7, hasVentChimney: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Vent Colony', values: { colorway: 'abyssal_crimson', accentColor: '', clusterHeight: 0.8, tubeCount: 5, hasVentChimney: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Giant Smoker Reef', values: { colorway: 'volcanic_amber', accentColor: '', clusterHeight: 1.3, tubeCount: 9, hasVentChimney: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Abyss', values: { colorway: 'biolum_cyan', accentColor: '#00E5FF', clusterHeight: 1.05, tubeCount: 8, hasVentChimney: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Bouquet', values: { colorway: 'volcanic_amber', accentColor: '#FF9E2C', clusterHeight: 1.15, tubeCount: 6, hasVentChimney: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hydrothermal_black_smoker', 'giant_vent_clam_bed', 'abyssal_anglerfish', 'deep_sea_research_sub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeImplicitBlob, makeTaperedTube, makeLatheProfile,
        makeSmoothBlob, makeFeatherGeo, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_crimson', 'biolum_cyan', 'volcanic_amber'], 'abyssal_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clusterHeight = clamp(options.clusterHeight, 0.8, 1.3, 1.0);
    const tubeCount = clampInt(options.tubeCount, 5, 9, 7);
    const hasVentChimney = options.hasVentChimney !== undefined ? Boolean(options.hasVentChimney) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clusterHeight, tubeCount, hasVentChimney, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_crimson: {
            basalt: '#353B45', crust: '#7A6146', tube: '#EFE7D8', collar: '#C8B9A1',
            plume: '#C93242', plumeTip: '#F5626E', clam: '#DCE5EC', glow: '#FF8C2B'
        },
        biolum_cyan: {
            basalt: '#2A3342', crust: '#465B6B', tube: '#E4EEF0', collar: '#A7BCC4',
            plume: '#B8326A', plumeTip: '#FF64A4', clam: '#D2E8F0', glow: '#00E5FF'
        },
        volcanic_amber: {
            basalt: '#322D30', crust: '#8A5B3A', tube: '#F2E5CF', collar: '#C9A882',
            plume: '#D9432B', plumeTip: '#FF8E3C', clam: '#E6DDD0', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        H: clusterHeight * S,
        moundRx: 0.74 * S,
        moundRy: 0.34 * S,
        moundRz: 0.68 * S,
        moundTopY: 0.31 * S,
        heroTubeH: 1.52 * clusterHeight * S,
        rTubeHero: 0.095 * S,
        chimneyX: -0.44 * S,
        chimneyZ: -0.26 * S,
        chimneyH: 0.78 * clusterHeight * S,
        rChimneyBase: 0.22 * S,
        tubeCount,
        hasVentChimney
    });

    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03,
        microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle', aoBottom: 0.56
    });
    const matCrust = makeMat('mat_sulfide_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.84, metalness: 0.14,
        microKind: 'stone', weathering: 'subtle', aoBottom: 0.62
    });
    const matTube = makeMat('mat_worm_tube', 'organic_skin', {
        color: pal.tube, roughness: 0.46, metalness: 0.04,
        microKind: 'horn_bone', aoBottom: 0.70, aoTop: 1.04
    });
    const matCollar = makeMat('mat_tube_collar', 'secondary_trim', {
        color: pal.collar, roughness: 0.58, metalness: 0.04,
        microKind: 'horn_bone', aoBottom: 0.68
    });
    const matPlume = makeMat('mat_plume_crimson', 'organic_skin', {
        color: pal.plume, roughness: 0.36, metalness: 0.06,
        microKind: 'cloth_fold', aoBottom: 0.68, aoTop: 1.06
    });
    const matPlumeTip = makeMat('mat_plume_tip', 'cloth_accent', {
        color: pal.plumeTip, roughness: 0.28, metalness: 0.06,
        aoBottom: 0.76, aoTop: 1.08
    });
    const matClam = makeMat('mat_clam_shell', 'secondary_trim', {
        color: pal.clam, roughness: 0.22, metalness: 0.08, hdrClearcoat: 0.45
    });
    const matThroat = makeMat('mat_throat_dark', 'secondary_trim', {
        color: '#191C22', roughness: 0.88, metalness: 0.02
    });
    const matGlow = makeMat('mat_vent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.82, 1.18] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_sulfide_crust) matByName.mat_sulfide_crust.color.set(p.crust);
        if (matByName.mat_worm_tube) matByName.mat_worm_tube.color.set(p.tube);
        if (matByName.mat_tube_collar) matByName.mat_tube_collar.color.set(p.collar);
        if (matByName.mat_plume_crimson) matByName.mat_plume_crimson.color.set(p.plume);
        if (matByName.mat_plume_tip) matByName.mat_plume_tip.color.set(p.plumeTip);
        if (matByName.mat_clam_shell) matByName.mat_clam_shell.color.set(p.clam);
        if (matByName.mat_vent_glow) {
            matByName.mat_vent_glow.color.set(g);
            setDayEmissive(matByName.mat_vent_glow, g, 0.26);
            setNightEmissive(matByName.mat_vent_glow, g, 1.55);
        }
    });

    const baseGroup = makeGroup('vent_mound_group');
    animGroup.add(baseGroup);

    const moundGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.16 * S, 0], rx: L.moundRx, ry: L.moundRy * 0.72, rz: L.moundRz },
        { op: 'add', pos: [0.22 * S, 0.21 * S, 0.14 * S], rx: 0.42 * S, ry: 0.24 * S, rz: 0.38 * S },
        { op: 'add', pos: [-0.26 * S, 0.22 * S, -0.16 * S], rx: 0.44 * S, ry: 0.26 * S, rz: 0.40 * S },
        { op: 'add', pos: [0.06 * S, 0.25 * S, -0.22 * S], rx: 0.36 * S, ry: 0.23 * S, rz: 0.34 * S },
        { op: 'add', pos: [-0.14 * S, 0.15 * S, 0.34 * S], rx: 0.34 * S, ry: 0.18 * S, rz: 0.28 * S },
        { op: 'sub', pos: [0.26 * S, 0.33 * S, 0.26 * S], r: 0.15 * S },
        { op: 'sub', pos: [-0.08 * S, 0.34 * S, 0.16 * S], r: 0.13 * S }
    ], { resolution: lodSeg(22, 16), blend: 0.14 * S, noiseAmp: 0.022 * S, noiseFreq: 3.4, seed: 109 }));
    const moundMesh = markNamedPart(makeMesh('hydrothermal_basalt_mound', moundGeo, matBasalt));
    moundMesh.position.set(0, 0.04 * S, 0);
    baseGroup.add(moundMesh);

    const crustCoords = [
        [0.36 * S, 0.19 * S, 0.22 * S, 0.24 * S, 0.11 * S, 0.20 * S, 0.2],
        [-0.32 * S, 0.17 * S, 0.28 * S, 0.21 * S, 0.10 * S, 0.18 * S, -0.35],
        [0.34 * S, 0.18 * S, -0.26 * S, 0.25 * S, 0.12 * S, 0.22 * S, 0.5],
        [-0.08 * S, 0.16 * S, -0.44 * S, 0.26 * S, 0.10 * S, 0.18 * S, 0.15]
    ];
    for (const [idx, [cx, cy, cz, sx, sy, sz, rotY]] of crustCoords.entries()) {
        const cGeo = makeSmoothBlob(1.0, {
            wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.14, freq: 2.2,
            scaleX: sx, scaleY: sy, scaleZ: sz, seed: 301 + idx * 17
        });
        const cMesh = makeMesh(`sulfide_crust_ledge_${idx + 1}`, cGeo, matCrust);
        cMesh.position.set(cx, cy, cz);
        cMesh.rotation.y = rotY;
        baseGroup.add(cMesh);
    }

    const fissureCoords = [
        [0.24 * S, 0.21 * S, 0.25 * S, 0.068 * S, 0.14],
        [-0.06 * S, 0.23 * S, 0.17 * S, 0.056 * S, -0.22],
        [0.14 * S, 0.22 * S, -0.26 * S, 0.054 * S, 0.45]
    ];
    for (const [fi, [fx, fy, fz, rFiss, rotY]] of fissureCoords.entries()) {
        const fGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rFiss, {
            wSeg: 7, hSeg: 5, amp: 0.16, scaleX: 1.35, scaleY: 0.52, scaleZ: 0.82, seed: 410 + fi * 13
        })));
        const fMesh = makeMesh(`vent_glow_fissure_${fi + 1}`, fGeo, matGlow, false);
        fMesh.position.set(fx, fy, fz);
        fMesh.rotation.y = rotY;
        baseGroup.add(fMesh);
    }

    const clusterGroup = makeGroup('tube_worm_bouquet_group');
    animGroup.add(clusterGroup);

    const TUBE_SPECS = [
        { x: 0.02, z: -0.02, h: 1.00, r: 1.00, leanX: 0.10, leanZ: 0.08, bendX: -0.06, bendZ: 0.05, rings: 3, sway: true },
        { x: 0.17, z: 0.08, h: 0.86, r: 0.90, leanX: 0.28, leanZ: 0.18, bendX: 0.10, bendZ: 0.08, rings: 3, sway: true },
        { x: -0.14, z: 0.11, h: 0.78, r: 0.86, leanX: -0.24, leanZ: 0.22, bendX: -0.08, bendZ: 0.06, rings: 2, sway: false },
        { x: 0.11, z: -0.19, h: 0.82, r: 0.88, leanX: 0.22, leanZ: -0.26, bendX: 0.06, bendZ: -0.10, rings: 2, sway: false },
        { x: -0.06, z: 0.25, h: 0.56, r: 0.74, leanX: -0.12, leanZ: 0.34, bendX: -0.04, bendZ: 0.10, rings: 2, sway: false },
        { x: 0.29, z: -0.08, h: 0.64, r: 0.78, leanX: 0.42, leanZ: -0.06, bendX: 0.12, bendZ: -0.02, rings: 2, sway: false },
        { x: -0.24, z: -0.04, h: 0.68, r: 0.80, leanX: -0.34, leanZ: -0.08, bendX: -0.10, bendZ: -0.04, rings: 2, sway: false },
        { x: -0.11, z: -0.26, h: 0.72, r: 0.82, leanX: -0.18, leanZ: -0.34, bendX: -0.06, bendZ: -0.10, rings: 2, sway: false },
        { x: 0.20, z: 0.26, h: 0.48, r: 0.68, leanX: 0.32, leanZ: 0.34, bendX: 0.08, bendZ: 0.10, rings: 1, sway: false }
    ];

    const segTube = lodSeg(12, 8);
    const segRad = lodSeg(10, 7);
    const segLathe = lodSeg(12, 8);

    const buildPlumeCrown = (parentNode, idx, rMouth, isHero) => {
        const plumeH = rMouth * (isHero ? 3.55 : 3.25);
        const rObt = rMouth * 0.96;

        const obtPts = [
            [0, -0.024 * S],
            [rObt * 0.68, -0.024 * S],
            [rObt * 0.86, 0.008 * S],
            [rObt * 0.98, 0.036 * S],
            [rObt * 0.74, 0.068 * S],
            [0, 0.072 * S]
        ];
        const obtMesh = makeMesh(`worm_obturaculum_${idx}`, makeLatheProfile(obtPts, segLathe), matTube);
        parentNode.add(obtMesh);

        const stalkPts = [
            [0, 0.02 * S],
            [rMouth * 0.56, 0.04 * S],
            [rMouth * 0.66, plumeH * 0.36],
            [rMouth * 0.50, plumeH * 0.74],
            [rMouth * 0.22, plumeH * 0.96],
            [0, plumeH]
        ];
        const stalkMesh = makeMesh(`worm_plume_core_${idx}`, makeLatheProfile(stalkPts, segLathe), matPlume);
        parentNode.add(stalkMesh);

        const tierConfigs = isHero
            ? [
                { count: 6, yFrac: 0.20, len: plumeH * 0.62, w: rMouth * 0.78, tilt: 0.52, mat: matPlume, azOff: 0.0 },
                { count: 5, yFrac: 0.48, len: plumeH * 0.54, w: rMouth * 0.68, tilt: 0.36, mat: matPlumeTip, azOff: 0.52 }
            ]
            : [
                { count: 5, yFrac: 0.24, len: plumeH * 0.58, w: rMouth * 0.74, tilt: 0.48, mat: matPlume, azOff: 0.2 },
                { count: 4, yFrac: 0.52, len: plumeH * 0.48, w: rMouth * 0.62, tilt: 0.32, mat: matPlumeTip, azOff: 0.75 }
            ];

        for (const [ti, tier] of tierConfigs.entries()) {
            const frondGeo = makeFeatherGeo(tier.len, tier.w, rMouth * 0.24, {
                segL: 4, ringPts: 6, droop: 0.14, curveX: 0.04, side: ti % 2 === 0 ? 'l' : 'r',
                asymmetry: 0.10, tipSharpness: 0.55, style: 'plume_phoenix'
            });
            for (let k = 0; k < tier.count; k++) {
                const az = tier.azOff + (k / tier.count) * Math.PI * 2 + (rand() - 0.5) * 0.14;
                const rRing = rMouth * (ti === 0 ? 0.44 : 0.32);
                const frond = makeMesh(`worm_plume_frond_${idx}_${ti + 1}_${k + 1}`, frondGeo, tier.mat);
                frond.position.set(Math.cos(az) * rRing, plumeH * tier.yFrac, Math.sin(az) * rRing);
                frond.rotation.order = 'YXZ';
                frond.rotation.y = Math.atan2(Math.cos(az), Math.sin(az));
                frond.rotation.x = -Math.PI * 0.5 + tier.tilt;
                parentNode.add(frond);
            }
            frondGeo.dispose();
        }
    };

    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const quatTmp = new THREE.Quaternion();
    let heroPivotIndex = 0;

    for (let i = 0; i < L.tubeCount; i++) {
        const sp = TUBE_SPECS[i];
        const idx = i + 1;
        const jitterX = (rand() - 0.5) * 0.025 * S;
        const jitterZ = (rand() - 0.5) * 0.025 * S;
        const baseX = sp.x * S + jitterX;
        const baseZ = sp.z * S + jitterZ;
        const baseY = 0.14 * S;
        const tubeH = L.heroTubeH * sp.h;
        const rBase = L.rTubeHero * sp.r * 0.76;
        const rMid = L.rTubeHero * sp.r * 0.94;
        const rMouth = L.rTubeHero * sp.r * 1.06;

        const p0 = [baseX, baseY, baseZ];
        const p1 = [baseX + sp.bendX * S, baseY + tubeH * 0.34, baseZ + sp.bendZ * S];
        const p2 = [baseX + (sp.leanX * 0.62 + sp.bendX * 0.3) * S, baseY + tubeH * 0.70, baseZ + (sp.leanZ * 0.62 + sp.bendZ * 0.3) * S];
        const p3 = [baseX + sp.leanX * S, baseY + tubeH, baseZ + sp.leanZ * S];

        const tubeGeo = makeTaperedTube([p0, p1, p2, p3], [rBase, rMid * 0.96, rMid * 1.04, rMouth], segTube, segRad, { capEnds: true });
        const tubeMesh = makeMesh(`tube_worm_shaft_${idx}`, tubeGeo, matTube);
        if (i < 3) markNamedPart(tubeMesh);
        clusterGroup.add(tubeMesh);

        dirVec.set(p3[0] - p2[0], p3[1] - p2[1], p3[2] - p2[2]).normalize();
        quatTmp.setFromUnitVectors(upVec, dirVec);

        const collarGeo = makeLatheProfile([
            [0, -0.026 * S],
            [rMouth * 1.02, -0.026 * S],
            [rMouth * 1.24, -0.008 * S],
            [rMouth * 1.28, 0.012 * S],
            [rMouth * 1.12, 0.028 * S],
            [0, 0.028 * S]
        ], segLathe);
        const lipMesh = makeMesh(`tube_worm_lip_${idx}`, collarGeo, matCollar);
        lipMesh.position.set(p3[0], p3[1], p3[2]);
        lipMesh.quaternion.copy(quatTmp);
        clusterGroup.add(lipMesh);
        collarGeo.dispose();

        const throatGeo = makeLatheProfile([
            [0, -0.012 * S],
            [rMouth * 0.86, -0.012 * S],
            [rMouth * 0.86, 0.016 * S],
            [0, 0.018 * S]
        ], segLathe);
        const throatMesh = makeMesh(`tube_worm_throat_${idx}`, throatGeo, matThroat, false);
        throatMesh.position.set(p3[0], p3[1] + dirVec.y * 0.012 * S, p3[2]);
        throatMesh.quaternion.copy(quatTmp);
        clusterGroup.add(throatMesh);
        throatGeo.dispose();

        const curvePts = [p0, p1, p2, p3];
        for (let rIdx = 0; rIdx < sp.rings; rIdx++) {
            const frac = 0.28 + (rIdx / Math.max(1, sp.rings)) * 0.48;
            const segIdx = Math.min(2, Math.floor(frac * 3));
            const localT = frac * 3 - segIdx;
            const a = curvePts[segIdx];
            const b = curvePts[segIdx + 1];
            const rx = a[0] + (b[0] - a[0]) * localT;
            const ry = a[1] + (b[1] - a[1]) * localT;
            const rz = a[2] + (b[2] - a[2]) * localT;
            const rRing = rBase + (rMouth - rBase) * frac;

            const ringGeo = makeLatheProfile([
                [0, -0.020 * S],
                [rRing * 1.05, -0.020 * S],
                [rRing * 1.22, 0.0],
                [rRing * 1.10, 0.020 * S],
                [0, 0.020 * S]
            ], segLathe);
            const ringMesh = makeMesh(`tube_worm_ring_${idx}_${rIdx + 1}`, ringGeo, matCollar);
            ringMesh.position.set(rx, ry, rz);
            const tanDir = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
            ringMesh.quaternion.setFromUnitVectors(upVec, tanDir);
            clusterGroup.add(ringMesh);
            ringGeo.dispose();
        }

        if (sp.sway) {
            heroPivotIndex += 1;
            const swayPivot = mountPivotAtLocal(`canopy_plume_${heroPivotIndex}_pivot`, clusterGroup, [p3[0], p3[1], p3[2]], {
                role: 'foliage_sway',
                kind: 'rigid_pivot',
                order: 'YXZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-8, 8], z: [-8, 8] },
                idleMotion: { swayAmpDeg: 4.5, swayHz: 0.42 + heroPivotIndex * 0.07 }
            });
            const alignWrap = makeGroup(`plume_align_${idx}`);
            alignWrap.quaternion.copy(quatTmp);
            swayPivot.add(alignWrap);
            buildPlumeCrown(alignWrap, idx, rMouth, true);
        } else {
            const plumeWrap = makeGroup(`plume_wrap_${idx}`);
            plumeWrap.position.set(p3[0], p3[1], p3[2]);
            plumeWrap.quaternion.copy(quatTmp);
            clusterGroup.add(plumeWrap);
            buildPlumeCrown(plumeWrap, idx, rMouth, false);
        }
    }

    const clamPlacements = [
        [0.42 * S, 0.14 * S, 0.34 * S, 0.55, 0.18],
        [-0.36 * S, 0.15 * S, 0.36 * S, -0.45, -0.12],
        [0.32 * S, 0.15 * S, -0.36 * S, 2.35, 0.15]
    ];
    const shellGeo = makeSmoothBlob(0.088 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.45, scaleY: 0.56, scaleZ: 0.88, seed: 505 });
    for (const [ci, [cx, cy, cz, rotY, tiltZ]] of clamPlacements.entries()) {
        const clamGrp = makeGroup(`vent_clam_${ci + 1}`);
        clamGrp.position.set(cx, cy, cz);
        clamGrp.rotation.set(0.12, rotY, tiltZ);
        const topValve = makeMesh(`vent_clam_top_${ci + 1}`, shellGeo, matClam);
        topValve.position.set(0, 0.022 * S, 0);
        topValve.rotation.z = 0.14;
        const botValve = makeMesh(`vent_clam_bot_${ci + 1}`, shellGeo, matClam);
        botValve.position.set(0, -0.016 * S, 0);
        botValve.rotation.z = -0.10;
        clamGrp.add(topValve, botValve);
        baseGroup.add(clamGrp);
    }
    shellGeo.dispose();

    const barnacleGeo = makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.044 * S, 0.036 * S],
        [0.026 * S, 0.054 * S],
        [0, 0.042 * S]
    ], 8);
    const barnacleSpots = [
        [-0.48 * S, 0.16 * S, 0.08 * S, 0.24],
        [0.48 * S, 0.15 * S, -0.04 * S, -0.28],
        [-0.18 * S, 0.17 * S, -0.46 * S, 0.18],
        [0.08 * S, 0.18 * S, 0.48 * S, -0.20]
    ];
    for (const [bi, [bx, by, bz, tilt]] of barnacleSpots.entries()) {
        const bMesh = makeMesh(`vent_barnacle_${bi + 1}`, barnacleGeo, matCollar);
        bMesh.position.set(bx, by, bz);
        bMesh.rotation.set(tilt, bi * 1.4, tilt * 0.6);
        baseGroup.add(bMesh);
    }
    barnacleGeo.dispose();

    let chimneyGroup = null;
    if (L.hasVentChimney) {
        chimneyGroup = makeGroup('hydrothermal_chimney_group');
        chimneyGroup.position.set(L.chimneyX, 0.14 * S, L.chimneyZ);
        animGroup.add(chimneyGroup);

        const chPts = [
            [0, -0.04 * S],
            [L.rChimneyBase * 1.12, -0.04 * S],
            [L.rChimneyBase * 0.96, L.chimneyH * 0.24],
            [L.rChimneyBase * 0.78, L.chimneyH * 0.56],
            [L.rChimneyBase * 0.66, L.chimneyH * 0.84],
            [L.rChimneyBase * 0.74, L.chimneyH * 0.96],
            [L.rChimneyBase * 0.46, L.chimneyH],
            [0, L.chimneyH * 0.92]
        ];
        const chimneyMain = markNamedPart(makeMesh('hydrothermal_vent_chimney', bakeConvexEdgeHighlight(makeLatheProfile(chPts, segLathe)), matBasalt));
        chimneyGroup.add(chimneyMain);

        for (let tier = 0; tier < 2; tier++) {
            const ty = L.chimneyH * (0.34 + tier * 0.34);
            const rLip = L.rChimneyBase * (0.98 - tier * 0.16);
            const lipGeo = makeSmoothBlob(1.0, {
                wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.0,
                scaleX: rLip, scaleY: 0.068 * S, scaleZ: rLip * 0.94, seed: 620 + tier * 19
            });
            const lipMesh = makeMesh(`chimney_mineral_collar_${tier + 1}`, lipGeo, matCrust);
            lipMesh.position.set(0, ty, 0);
            chimneyGroup.add(lipMesh);
        }

        const ventCoreGeo = makeLatheProfile([
            [0, L.chimneyH * 0.86],
            [L.rChimneyBase * 0.42, L.chimneyH * 0.86],
            [L.rChimneyBase * 0.38, L.chimneyH * 0.99],
            [0, L.chimneyH * 1.01]
        ], segLathe);
        const ventCore = markNamedPart(makeMesh('chimney_vent_core', ventCoreGeo, matGlow, false));
        chimneyGroup.add(ventCore);

        const subSpireGeo = makeLatheProfile([
            [0, -0.02 * S],
            [L.rChimneyBase * 0.52, -0.02 * S],
            [L.rChimneyBase * 0.36, L.chimneyH * 0.48],
            [L.rChimneyBase * 0.24, L.chimneyH * 0.62],
            [0, L.chimneyH * 0.56]
        ], 10);
        const subSpire = makeMesh('chimney_side_spire', subSpireGeo, matCrust);
        subSpire.position.set(-L.rChimneyBase * 0.72, 0, L.rChimneyBase * 0.32);
        subSpire.rotation.z = 0.14;
        chimneyGroup.add(subSpire);
    }

    addSocket('tile_center', animGroup, [0, L.moundTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    const ventSocketPos = L.hasVentChimney
        ? [L.chimneyX, 0.14 * S + L.chimneyH + 0.04 * S, L.chimneyZ]
        : [0.24 * S, 0.28 * S, 0.25 * S];
    addSocket('vfx_vent', animGroup, ventSocketPos, [0, 0, 0], { accepts: ['vfx_status', 'vfx_breath'] });

    addAutoCollider(baseGroup, { name: 'col_vent_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(clusterGroup, { name: 'col_worm_cluster', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    if (chimneyGroup) {
        addAutoCollider(chimneyGroup, { name: 'col_vent_chimney', type: 'capsule', parentNode: animGroup, layer: 'terrain' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}