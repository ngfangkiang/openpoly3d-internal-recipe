// Asset: giant_sea_kelp | Pack: underwater | OpenPoly3D V1.0 Recipe
// Underwater Giant Sea Kelp Diorama with Porous Reef Plinth, Swaying Stipe Pivots,
// Bioluminescent Pneumatocyst Bladders, Ruffled 3D Fronds & Asymmetric Coral/Clam Accents.

export const meta = {
    id: 'giant_sea_kelp',
    name: 'Giant Sea Kelp',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['underwater_flora', 'bioluminescent_night', 'canopy_sway', 'equippable_sockets'],
    sceneTags: ['underwater', 'kelp', 'seaweed', 'reef', 'flora', 'ocean', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_reef', options: ['emerald_reef', 'golden_amber', 'abyssal_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        kelpHeight: { type: 'number', group: 'proportion', default: 5.4, min: 4.0, max: 6.8, step: 0.4 },
        stalkCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasCoralAndPearls: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Emerald Kelp Reef',
            values: { colorway: 'emerald_reef', accentColor: '', kelpHeight: 5.4, stalkCount: 3, hasCoralAndPearls: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Kelp Sprout',
            values: { colorway: 'emerald_reef', accentColor: '', kelpHeight: 4.0, stalkCount: 2, hasCoralAndPearls: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Golden Canopy Forest',
            values: { colorway: 'golden_amber', accentColor: '', kelpHeight: 6.8, stalkCount: 5, hasCoralAndPearls: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Abyss',
            values: { colorway: 'abyssal_teal', accentColor: '#00E5FF', kelpHeight: 5.8, stalkCount: 4, hasCoralAndPearls: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Amber Drift Cluster',
            values: { colorway: 'golden_amber', accentColor: '#FF9E2C', kelpHeight: 4.8, stalkCount: 4, hasCoralAndPearls: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['bioluminescent_coral_reef', 'sunken_anchor_chest', 'manta_ray_mount', 'deep_sea_angler_fish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh,
        makeLatheProfile, makeSmoothBlob, makeImplicitBlob, makeTaperedTube,
        makeLoftSurface, makeFaceted, bakeConvexEdgeHighlight,
        inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_reef', 'golden_amber', 'abyssal_teal'], 'emerald_reef');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const kelpHeight = clamp(options.kelpHeight, 4.0, 6.8, 5.4);
    const stalkCount = clampInt(options.stalkCount, 2, 5, 3);
    const hasCoralAndPearls = options.hasCoralAndPearls !== undefined ? Boolean(options.hasCoralAndPearls) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, kelpHeight, stalkCount, hasCoralAndPearls, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        emerald_reef: {
            blade: '#2F8F5B', bladeTip: '#5CC46C', stipe: '#236642',
            rock: '#68737E', sand: '#D8C08B', coral: '#E86A58',
            shell: '#D9CFC1', bladder: '#4AE8C4', glow: '#38F2D6'
        },
        golden_amber: {
            blade: '#7E8E2E', bladeTip: '#C9AD3E', stipe: '#556322',
            rock: '#5E6A75', sand: '#DEC48E', coral: '#D9534F',
            shell: '#E0D5C3', bladder: '#F5C443', glow: '#FFB830'
        },
        abyssal_teal: {
            blade: '#1B6D75', bladeTip: '#3FB3A8', stipe: '#144B54',
            rock: '#485360', sand: '#9AA8B5', coral: '#D9468F',
            shell: '#C5CFD8', bladder: '#2EE5FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_reef;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        kelpH: kelpHeight * S,
        stalkCount,
        hasCoralAndPearls,
        rPlinth: 1.28 * S,
        moundH: 0.28 * S,
        rockH: 0.72 * S,
        rStipeBase: 0.068 * S,
        rStipeTip: 0.026 * S,
        rBladder: 0.056 * S,
        bladderLen: 0.16 * S,
        rPearl: 0.088 * S
    });

    const matSand = makeMat('mat_kelp_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matRock = makeMat('mat_kelp_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStipe = makeMat('mat_kelp_stipe', 'organic_skin', {
        color: pal.stipe, roughness: 0.56, metalness: 0.04, microKind: 'bark'
    });
    const matBlade = makeMat('mat_kelp_blade', 'primary_surface', {
        color: pal.blade, roughness: 0.42, metalness: 0.05, clearcoat: 0.25, clearcoatRoughness: 0.35
    });
    const matBladeTip = makeMat('mat_kelp_blade_tip', 'secondary_trim', {
        color: pal.bladeTip, roughness: 0.38, metalness: 0.06, clearcoat: 0.28, clearcoatRoughness: 0.32
    });
    const matCoral = makeMat('mat_kelp_coral', 'cloth_accent', {
        color: pal.coral, roughness: 0.64, metalness: 0.03, microKind: 'cork'
    });
    const matShell = makeMat('mat_kelp_shell', 'stone_mineral', {
        color: pal.shell, roughness: 0.72, metalness: 0.05, microKind: 'stone'
    });
    const matBladder = makeMat('mat_kelp_bladder', 'emissive_core', {
        color: pal.bladder, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matPearl = makeMat('mat_kelp_pearl', 'glass_clear', {
        color: '#FFF6E5', roughness: 0.10, metalness: 0.16, clearcoat: 0.85, clearcoatRoughness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerMaterialEffect(matBladder, { pulseHz: 0.45, pulseAmpRange: [0.78, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_reef;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kelp_sand) matByName.mat_kelp_sand.color.set(p.sand);
        if (matByName.mat_kelp_rock) matByName.mat_kelp_rock.color.set(p.rock);
        if (matByName.mat_kelp_stipe) matByName.mat_kelp_stipe.color.set(p.stipe);
        if (matByName.mat_kelp_blade) matByName.mat_kelp_blade.color.set(p.blade);
        if (matByName.mat_kelp_blade_tip) matByName.mat_kelp_blade_tip.color.set(p.bladeTip);
        if (matByName.mat_kelp_coral) matByName.mat_kelp_coral.color.set(p.coral);
        if (matByName.mat_kelp_shell) matByName.mat_kelp_shell.color.set(p.shell);
        if (matByName.mat_kelp_bladder) {
            matByName.mat_kelp_bladder.color.set(p.bladder);
            setDayEmissive(matByName.mat_kelp_bladder, g, 0.14);
            setNightEmissive(matByName.mat_kelp_bladder, g, 1.35);
        }
        if (matByName.mat_kelp_pearl) {
            setDayEmissive(matByName.mat_kelp_pearl, g, 0.18);
            setNightEmissive(matByName.mat_kelp_pearl, g, 1.55);
        }
    });

    const baseGroup = makeGroup('seabed_base_group');
    animGroup.add(baseGroup);

    const moundProfile = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.moundH * 0.34],
        [L.rPlinth * 0.92, L.moundH * 0.78],
        [L.rPlinth * 0.72, L.moundH],
        [0, L.moundH * 1.04]
    ];
    const moundMesh = markNamedPart(makeMesh('seabed_sand_plinth', makeLatheProfile(moundProfile, lodSeg(20, 12)), matSand));
    baseGroup.add(moundMesh);

    const reefGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.34 * S, -0.04 * S], r: [0.56 * S, 0.42 * S, 0.50 * S] },
        { op: 'add', pos: [-0.36 * S, 0.26 * S, 0.20 * S], r: [0.36 * S, 0.28 * S, 0.34 * S] },
        { op: 'add', pos: [0.38 * S, 0.24 * S, -0.22 * S], r: [0.38 * S, 0.30 * S, 0.34 * S] },
        { op: 'add', pos: [0.06 * S, 0.52 * S, -0.14 * S], r: [0.30 * S, 0.26 * S, 0.28 * S] },
        { op: 'sub', pos: [-0.14 * S, 0.40 * S, 0.32 * S], r: 0.16 * S },
        { op: 'sub', pos: [0.22 * S, 0.36 * S, 0.24 * S], r: 0.14 * S }
    ], { resolution: lodSeg(16, 12), blend: 0.16 * S, noiseAmp: 0.028 * S, noiseFreq: 2.8, seed: 41 })));
    const heroRock = markNamedPart(makeMesh('reef_hero_rock', reefGeo, matRock));
    heroRock.position.set(0, L.moundH * 0.62, 0);
    baseGroup.add(heroRock);

    const boulderSpecs = [
        { name: 'reef_boulder_fl', pos: [-0.68 * S, L.moundH * 0.72, 0.46 * S], r: 0.28 * S, sc: [1.22, 0.78, 1.05], ry: 0.5 },
        { name: 'reef_boulder_fr', pos: [0.74 * S, L.moundH * 0.68, 0.34 * S], r: 0.24 * S, sc: [1.18, 0.72, 0.96], ry: -0.7 },
        { name: 'reef_boulder_bl', pos: [-0.56 * S, L.moundH * 0.74, -0.58 * S], r: 0.31 * S, sc: [1.15, 0.86, 1.12], ry: 1.1 },
        { name: 'reef_boulder_br', pos: [0.58 * S, L.moundH * 0.76, -0.52 * S], r: 0.27 * S, sc: [1.28, 0.80, 1.04], ry: -1.3 }
    ];
    for (let bi = 0; bi < boulderSpecs.length; bi++) {
        const bs = boulderSpecs[bi];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bs.r, {
            wSeg: lodSeg(9, 6), hSeg: lodSeg(7, 5), amp: 0.14, freq: 2.2,
            scaleX: bs.sc[0], scaleY: bs.sc[1], scaleZ: bs.sc[2], seed: 100 + bi * 17
        })));
        const bMesh = makeMesh(bs.name, bGeo, matRock);
        bMesh.position.set(bs.pos[0], bs.pos[1], bs.pos[2]);
        bMesh.rotation.set((rand() - 0.5) * 0.08, bs.ry, (rand() - 0.5) * 0.08);
        baseGroup.add(bMesh);
    }

    const bladderPairs = [
        [0, 0],
        [L.rBladder * 0.38, L.bladderLen * 0.12],
        [L.rBladder * 0.88, L.bladderLen * 0.42],
        [L.rBladder, L.bladderLen * 0.64],
        [L.rBladder * 0.76, L.bladderLen * 0.86],
        [0, L.bladderLen]
    ];
    const sharedBladderGeo = makeLatheProfile(bladderPairs, lodSeg(10, 7));

    const makeBladeGeo = (bladeLen, bladeW, bladeThick, droop, waveSign) => {
        const pts = [];
        const stations = [];
        const steps = 6;
        for (let s = 0; s <= steps; s++) {
            const u = s / steps;
            const px = u * bladeLen;
            const py = Math.sin(u * Math.PI * 0.82) * bladeLen * 0.22 - u * u * droop;
            const pz = Math.sin(u * Math.PI * 2.2) * bladeW * 0.34 * waveSign * Math.sin(u * Math.PI);
            pts.push([px, py, pz]);
            const widthProfile = Math.sin(Math.pow(u, 0.72) * Math.PI);
            const halfW = Math.max(0.012 * S, bladeW * (0.16 + 0.84 * widthProfile));
            const halfT = Math.max(0.006 * S, bladeThick * (0.35 + 0.65 * (1 - u * 0.65)));
            stations.push({
                t: u,
                profile: 'circle',
                scaleX: halfT,
                scaleY: halfW,
                twistDeg: waveSign * (14 * Math.sin(u * Math.PI * 1.5))
            });
        }
        return makeLoftSurface(pts, stations, {
            tubularSeg: lodSeg(8, 5),
            radialSeg: lodSeg(6, 4),
            normalHint: [0, 1, 0],
            binormalHint: [0, 0, 1],
            smoothCapNormals: true
        });
    };

    const stalkDefinitions = [
        { pos: [0.06 * S, L.moundH + 0.44 * S, -0.08 * S], hFrac: 1.00, ampX: 0.34 * S, ampZ: 0.22 * S, leanX: 0.16 * S, leanZ: -0.10 * S, phase: 0.3, blades: 6, pivotIdx: 1 },
        { pos: [-0.28 * S, L.moundH + 0.30 * S, 0.14 * S], hFrac: 0.80, ampX: 0.28 * S, ampZ: 0.26 * S, leanX: -0.28 * S, leanZ: 0.18 * S, phase: 2.1, blades: 5, pivotIdx: 2 },
        { pos: [0.30 * S, L.moundH + 0.28 * S, -0.18 * S], hFrac: 0.72, ampX: 0.25 * S, ampZ: 0.24 * S, leanX: 0.32 * S, leanZ: -0.20 * S, phase: 4.0, blades: 5, pivotIdx: 3 },
        { pos: [-0.12 * S, L.moundH + 0.26 * S, -0.34 * S], hFrac: 0.64, ampX: 0.22 * S, ampZ: 0.22 * S, leanX: -0.18 * S, leanZ: -0.26 * S, phase: 1.2, blades: 4, pivotIdx: 0 },
        { pos: [0.22 * S, L.moundH + 0.26 * S, 0.22 * S], hFrac: 0.56, ampX: 0.20 * S, ampZ: 0.20 * S, leanX: 0.24 * S, leanZ: 0.26 * S, phase: 5.1, blades: 4, pivotIdx: 0 }
    ];

    const canopyNodes = [];
    for (let si = 0; si < L.stalkCount; si++) {
        const def = stalkDefinitions[si];
        const stipeH = L.kelpH * def.hFrac;
        let stalkHost;
        if (def.pivotIdx > 0) {
            stalkHost = mountPivotAtLocal(`canopy_${def.pivotIdx}_pivot`, animGroup, def.pos, {
                role: 'canopy_sway',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x', 'z'],
                limitsDeg: { x: [-12, 12], z: [-12, 12] },
                idleMotion: { swayAmpDeg: 4.5 + si * 0.7, swayHz: 0.36 + si * 0.05 }
            });
            markNamedPart(stalkHost);
        } else {
            stalkHost = makeGroup(`kelp_stalk_group_${si + 1}`);
            stalkHost.position.set(def.pos[0], def.pos[1], def.pos[2]);
            animGroup.add(stalkHost);
        }
        canopyNodes.push(stalkHost);

        const evalStipe = (t) => [
            Math.sin(t * Math.PI * 1.45 + def.phase) * def.ampX * Math.pow(t, 0.85) + def.leanX * t,
            t * stipeH,
            Math.cos(t * Math.PI * 1.2 + def.phase) * def.ampZ * Math.pow(t, 0.90) + def.leanZ * t
        ];

        const stipePts = [];
        const stipeRadii = [];
        const segPts = 12;
        for (let k = 0; k <= segPts; k++) {
            const t = k / segPts;
            stipePts.push(evalStipe(t));
            stipeRadii.push(L.rStipeBase * (1 - t * 0.62) + L.rStipeTip * (t * 0.62));
        }
        const stipeMesh = markNamedPart(makeMesh(
            `kelp_stipe_${si + 1}`,
            makeTaperedTube(stipePts, stipeRadii, { tubularSeg: lodSeg(14, 9), radialSeg: lodSeg(8, 6) }),
            matStipe
        ));
        stalkHost.add(stipeMesh);

        for (let ri = 0; ri < 3; ri++) {
            const rAng = si * 1.3 + (ri * Math.PI * 2) / 3 + (rand() - 0.5) * 0.25;
            const rSpan = (0.26 + (ri % 2) * 0.08) * S;
            const rootPts = [
                [0, 0.14 * S, 0],
                [Math.cos(rAng) * rSpan * 0.55, 0.05 * S, Math.sin(rAng) * rSpan * 0.55],
                [Math.cos(rAng) * rSpan, -0.18 * S, Math.sin(rAng) * rSpan]
            ];
            const rootMesh = makeMesh(
                `kelp_holdfast_${si + 1}_${ri + 1}`,
                makeTaperedTube(rootPts, [0.044 * S, 0.032 * S, 0.022 * S], { tubularSeg: lodSeg(6, 4), radialSeg: lodSeg(6, 5) }),
                matStipe
            );
            stalkHost.add(rootMesh);
        }

        for (let bi = 0; bi < def.blades; bi++) {
            const uNode = 0.20 + (bi / Math.max(1, def.blades - 1)) * 0.68;
            const pNode = evalStipe(uNode);
            const ang = si * 1.9 + bi * 2.32;
            const dx = Math.cos(ang);
            const dz = Math.sin(ang);

            const nodeWrap = makeGroup(`kelp_frond_node_${si + 1}_${bi + 1}`);
            nodeWrap.position.set(pNode[0], pNode[1], pNode[2]);
            nodeWrap.rotation.y = Math.atan2(-dz, dx);
            stalkHost.add(nodeWrap);

            const petiole = makeMesh(
                `kelp_petiole_${si + 1}_${bi + 1}`,
                makeTaperedTube(
                    [[-0.02 * S, 0, 0], [0.05 * S, 0.02 * S, 0], [0.10 * S, 0.04 * S, 0]],
                    [0.022 * S, 0.018 * S, 0.015 * S],
                    { tubularSeg: 4, radialSeg: 5 }
                ),
                matStipe
            );
            nodeWrap.add(petiole);

            const bladder = makeMesh(`kelp_bladder_${si + 1}_${bi + 1}`, sharedBladderGeo, matBladder);
            bladder.position.set(0.08 * S, 0.03 * S, 0);
            bladder.rotation.z = -Math.PI * 0.36;
            nodeWrap.add(bladder);

            const bLen = (0.78 + (1 - Math.abs(uNode - 0.55)) * 0.34) * S;
            const bW = (0.14 + (1 - uNode * 0.25) * 0.07) * S;
            const bGeo = makeBladeGeo(bLen, bW, 0.020 * S, 0.20 * S, bi % 2 === 0 ? 1 : -1);
            const bMat = (bi % 3 === 2 || uNode > 0.72) ? matBladeTip : matBlade;
            const bladeMesh = makeMesh(`kelp_blade_${si + 1}_${bi + 1}`, bGeo, bMat);
            bladeMesh.position.set(0.20 * S, 0.09 * S, 0);
            bladeMesh.rotation.z = 0.12 - uNode * 0.14 + (rand() - 0.5) * 0.08;
            nodeWrap.add(bladeMesh);
        }

        const crownPt = evalStipe(0.985);
        const crownBladder = makeMesh(`kelp_crown_bladder_${si + 1}`, sharedBladderGeo, matBladder);
        crownBladder.position.set(crownPt[0], crownPt[1] - 0.02 * S, crownPt[2]);
        stalkHost.add(crownBladder);

        for (let ci = 0; ci < 3; ci++) {
            const cAng = si * 1.1 + (ci * Math.PI * 2) / 3;
            const cWrap = makeGroup(`kelp_crown_wrap_${si + 1}_${ci + 1}`);
            cWrap.position.set(crownPt[0], crownPt[1] + 0.06 * S, crownPt[2]);
            cWrap.rotation.y = cAng;
            stalkHost.add(cWrap);

            const cGeo = makeBladeGeo(0.86 * S, 0.17 * S, 0.020 * S, 0.28 * S, ci % 2 === 0 ? 1 : -1);
            const cBlade = makeMesh(`kelp_crown_blade_${si + 1}_${ci + 1}`, cGeo, matBladeTip);
            cBlade.position.set(-0.02 * S, 0, 0);
            cBlade.rotation.z = 0.22;
            cWrap.add(cBlade);
        }
    }

    sharedBladderGeo.dispose();

    if (L.hasCoralAndPearls) {
        const coralRoot = makeGroup('reef_coral_fan_group');
        coralRoot.position.set(-0.62 * S, L.moundH + 0.22 * S, 0.36 * S);
        coralRoot.rotation.y = 0.42;
        baseGroup.add(coralRoot);

        const coralTrunk = markNamedPart(makeMesh(
            'reef_coral_trunk',
            makeTaperedTube(
                [[0, -0.10 * S, 0], [0, 0.14 * S, 0.02 * S], [-0.04 * S, 0.38 * S, 0.05 * S]],
                [0.062 * S, 0.048 * S, 0.030 * S],
                { tubularSeg: 6, radialSeg: 7 }
            ),
            matCoral
        ));
        coralRoot.add(coralTrunk);

        const branchDefs = [
            [[0, 0.12 * S, 0.02 * S], [-0.18 * S, 0.28 * S, 0.04 * S], [-0.30 * S, 0.48 * S, 0.08 * S]],
            [[0, 0.16 * S, 0.02 * S], [0.16 * S, 0.32 * S, 0.05 * S], [0.24 * S, 0.54 * S, 0.04 * S]],
            [[-0.02 * S, 0.28 * S, 0.04 * S], [-0.12 * S, 0.48 * S, -0.02 * S], [-0.16 * S, 0.68 * S, -0.04 * S]],
            [[-0.02 * S, 0.26 * S, 0.04 * S], [0.10 * S, 0.44 * S, 0.09 * S], [0.14 * S, 0.64 * S, 0.10 * S]]
        ];
        for (let ci = 0; ci < branchDefs.length; ci++) {
            const br = makeMesh(
                `reef_coral_branch_${ci + 1}`,
                makeTaperedTube(branchDefs[ci], [0.036 * S, 0.028 * S, 0.022 * S], { tubularSeg: 6, radialSeg: 6 }),
                matCoral
            );
            coralRoot.add(br);
        }

        const clamGroup = makeGroup('giant_clam_group');
        clamGroup.position.set(0.62 * S, L.moundH * 0.90, 0.52 * S);
        clamGroup.rotation.y = 0.55;
        baseGroup.add(clamGroup);

        const shellGeo = makeSmoothBlob(0.24 * S, {
            wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.08, freq: 4.5,
            scaleX: 1.25, scaleY: 0.42, scaleZ: 1.05, seed: 77
        });
        const lowerShell = markNamedPart(makeMesh('giant_clam_lower', shellGeo, matShell));
        lowerShell.position.set(0, 0.04 * S, 0);
        const upperShell = makeMesh('giant_clam_upper', shellGeo, matShell);
        upperShell.position.set(0, 0.16 * S, -0.14 * S);
        upperShell.rotation.x = -0.82;
        const pearlMesh = markNamedPart(makeMesh(
            'giant_clam_pearl',
            makeSmoothBlob(L.rPearl, { wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.01 }),
            matPearl
        ));
        pearlMesh.position.set(0, 0.12 * S, 0.02 * S);
        clamGroup.add(lowerShell, upperShell, pearlMesh);
        shellGeo.dispose();

        const anemoneBase = makeMesh(
            'reef_anemone_base',
            makeLatheProfile([
                [0, 0], [0.22 * S, 0], [0.24 * S, 0.08 * S], [0.18 * S, 0.18 * S], [0, 0.19 * S]
            ], lodSeg(10, 7)),
            matCoral
        );
        anemoneBase.position.set(-0.46 * S, L.moundH + 0.12 * S, -0.52 * S);
        baseGroup.add(anemoneBase);

        for (let ai = 0; ai < 6; ai++) {
            const aAng = (ai * Math.PI * 2) / 6 + 0.25;
            const tent = makeMesh(
                `reef_anemone_tentacle_${ai + 1}`,
                makeTaperedTube(
                    [
                        [Math.cos(aAng) * 0.08 * S, 0.14 * S, Math.sin(aAng) * 0.08 * S],
                        [Math.cos(aAng) * 0.15 * S, 0.28 * S, Math.sin(aAng) * 0.15 * S],
                        [Math.cos(aAng) * 0.19 * S, 0.36 * S, Math.sin(aAng) * 0.19 * S]
                    ],
                    [0.032 * S, 0.028 * S, 0.034 * S],
                    { tubularSeg: 5, radialSeg: 6 }
                ),
                ai % 2 === 0 ? matCoral : matBladder
            );
            tent.position.set(-0.46 * S, L.moundH + 0.12 * S, -0.52 * S);
            baseGroup.add(tent);
        }

        const barnacleGeo = makeLatheProfile([
            [0, 0], [0.085 * S, 0], [0.068 * S, 0.075 * S], [0.042 * S, 0.105 * S], [0, 0.095 * S]
        ], 8);
        for (const [bIdx, bx, by, bz, bSc] of [
            [1, 0.44 * S, L.moundH + 0.22 * S, -0.34 * S, 1.0],
            [2, 0.56 * S, L.moundH + 0.16 * S, -0.24 * S, 0.78],
            [3, -0.22 * S, L.moundH + 0.14 * S, 0.64 * S, 0.85]
        ]) {
            const barn = makeMesh(`reef_barnacle_${bIdx}`, barnacleGeo, matShell);
            barn.position.set(bx, by, bz);
            barn.scale.setScalar(bSc);
            baseGroup.add(barn);
        }
        barnacleGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.moundH * 0.95, L.rPlinth * 0.76], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'vfx_status']
    });
    addSocket('canopy_mount', animGroup, [0.08 * S, L.kelpH * 0.92, -0.06 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(baseGroup, { name: 'col_kelp_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyNodes, { name: 'col_kelp_fronds', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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