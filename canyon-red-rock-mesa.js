// Asset: canyon_red_rock_mesa | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Stratified red sandstone mesa diorama with eroded implicit arch, saguaro cacti, and frontier trail lantern.

export const meta = {
    id: 'canyon_red_rock_mesa',
    name: 'Canyon Red Rock Mesa',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_landmark', 'climbable_plateau', 'desert_flora', 'night_campfire_glow'],
    sceneTags: ['mesa', 'canyon', 'red_rock', 'desert', 'butte', 'sandstone', 'arid', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sedona_crimson', options: ['sedona_crimson', 'monument_ochre', 'twilight_terracotta'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mesaHeight: { type: 'number', group: 'proportion', default: 4.2, min: 3.0, max: 5.4, step: 0.4 },
        hasArchAndCacti: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sedona Crimson Mesa', values: { colorway: 'sedona_crimson', accentColor: '', mesaHeight: 4.2, hasArchAndCacti: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Ochre Butte', values: { colorway: 'monument_ochre', accentColor: '', mesaHeight: 3.0, hasArchAndCacti: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Canyon Spire', values: { colorway: 'sedona_crimson', accentColor: '', mesaHeight: 5.4, hasArchAndCacti: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Twilight Campfire Mesa', values: { colorway: 'twilight_terracotta', accentColor: '#FF9E2C', mesaHeight: 4.6, hasArchAndCacti: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Monument Plateau', values: { colorway: 'monument_ochre', accentColor: '#FF9E2C', mesaHeight: 3.8, hasArchAndCacti: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_saguaro_cluster', 'canyon_sandstone_arch', 'frontier_wooden_watchtower', 'arid_oasis_palms'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sedona_crimson', 'monument_ochre', 'twilight_terracotta'], 'sedona_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mesaHeight = clamp(options.mesaHeight, 3.0, 5.4, 4.2);
    const hasArchAndCacti = options.hasArchAndCacti !== undefined ? Boolean(options.hasArchAndCacti) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mesaHeight, hasArchAndCacti, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sedona_crimson: {
            sand: '#E0B57E', rockPrimary: '#B84B32', rockDark: '#8A3324',
            rockLight: '#D88355', caprock: '#9E3C28', cactus: '#4E8C4A',
            timber: '#7A5434', glow: '#FF9E2C'
        },
        monument_ochre: {
            sand: '#E6C68E', rockPrimary: '#C96A36', rockDark: '#964522',
            rockLight: '#E3A468', caprock: '#B05328', cactus: '#5A9652',
            timber: '#87603C', glow: '#FFAE3B'
        },
        twilight_terracotta: {
            sand: '#C99672', rockPrimary: '#9E4240', rockDark: '#6B2B32',
            rockLight: '#C76E58', caprock: '#823438', cactus: '#3F7852',
            timber: '#694630', glow: '#FF8C24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sedona_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalMesaH = mesaHeight * S;
    const plinthH = 0.28 * S;
    const baseY = plinthH - 0.04 * S;

    const L = strictLayout({
        S,
        plinthW: 6.2 * S,
        plinthH,
        plinthD: 5.6 * S,
        baseY,
        mesaH: totalMesaH,
        mesaTopY: baseY + totalMesaH,
        tier0H: totalMesaH * 0.24,
        tier1H: totalMesaH * 0.21,
        tier2H: totalMesaH * 0.19,
        tier3H: totalMesaH * 0.18,
        tier4H: totalMesaH * 0.18,
        topShiftX: -0.22 * S,
        topShiftZ: -0.18 * S,
        archX: 1.88 * S,
        archZ: 0.78 * S,
        postX: -1.78 * S,
        postZ: 1.62 * S,
        campX: 0.42 * S,
        campZ: 1.92 * S
    });

    const matSand = makeMat('mat_mesa_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.92, metalness: 0.0, microKind: 'stone', weathering: 'subtle'
    });
    const matRockPrimary = makeMat('mat_mesa_rock_primary', 'stone_mineral', {
        color: pal.rockPrimary, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matRockDark = makeMat('mat_mesa_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matRockLight = makeMat('mat_mesa_rock_light', 'stone_mineral', {
        color: pal.rockLight, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: 'subtle'
    });
    const matCaprock = makeMat('mat_mesa_caprock', 'primary_surface', {
        color: pal.caprock, roughness: 0.84, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matCactus = makeMat('mat_mesa_cactus', 'organic_skin', {
        color: pal.cactus, roughness: 0.54, metalness: 0.02
    });
    const matAgave = makeMat('mat_mesa_agave', 'primary_surface', {
        color: '#63915C', roughness: 0.68, metalness: 0.02
    });
    const matTimber = makeMat('mat_mesa_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.76, metalness: 0.02, microKind: 'bark'
    });
    const matBrass = makeMat('mat_mesa_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_mesa_iron', 'metal_hardware', {
        color: '#3B424C', roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_mesa_lantern_glass', 'glass_clear', {
        color: '#FFF3D1', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matEmissive = makeMat('mat_mesa_warm_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sedona_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mesa_sand) matByName.mat_mesa_sand.color.set(p.sand);
        if (matByName.mat_mesa_rock_primary) matByName.mat_mesa_rock_primary.color.set(p.rockPrimary);
        if (matByName.mat_mesa_rock_dark) matByName.mat_mesa_rock_dark.color.set(p.rockDark);
        if (matByName.mat_mesa_rock_light) matByName.mat_mesa_rock_light.color.set(p.rockLight);
        if (matByName.mat_mesa_caprock) matByName.mat_mesa_caprock.color.set(p.caprock);
        if (matByName.mat_mesa_cactus) matByName.mat_mesa_cactus.color.set(p.cactus);
        if (matByName.mat_mesa_timber) matByName.mat_mesa_timber.color.set(p.timber);
        if (matByName.mat_mesa_warm_glow) {
            matByName.mat_mesa_warm_glow.color.set(g);
            setDayEmissive(matByName.mat_mesa_warm_glow, g, 0.24);
            setNightEmissive(matByName.mat_mesa_warm_glow, g, 1.55);
        }
    });

    const clampOnPlinth = (x, z, halfW, halfD) => [
        clamp(x, -(L.plinthW * 0.5 - halfW - 0.12 * S), L.plinthW * 0.5 - halfW - 0.12 * S, x),
        clamp(z, -(L.plinthD * 0.5 - halfD - 0.12 * S), L.plinthD * 0.5 - halfD - 0.12 * S, z)
    ];

    const makeStratumRing = (rx, rz, lobes, phase) => {
        const pts = [];
        const count = 12;
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            const mod = 1 + 0.11 * Math.sin(a * lobes + phase) + 0.06 * Math.cos(a * (lobes + 2) - phase * 0.7);
            pts.push([Math.cos(a) * rx * mod, Math.sin(a) * rz * mod]);
        }
        return pts;
    };

    const plinthBase = markNamedPart(makeMesh(
        'mesa_sand_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.36 * S, 2, 2.35),
        matRockDark
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const sandDeck = markNamedPart(makeMesh(
        'mesa_sand_deck',
        makeRoundedBox(L.plinthW - 0.18 * S, 0.12 * S, L.plinthD - 0.18 * S, 0.30 * S, 2, 2.35),
        matSand
    ));
    sandDeck.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(sandDeck);

    const sandTopY = L.plinthH + 0.08 * S;

    const duneSpecs = [
        [-1.95 * S, -1.45 * S, 0.82 * S, 0.22 * S, 0.65 * S],
        [1.82 * S, -1.52 * S, 0.74 * S, 0.18 * S, 0.58 * S],
        [-0.35 * S, 1.85 * S, 0.92 * S, 0.15 * S, 0.52 * S]
    ];
    for (const [idx, spec] of duneSpecs.entries()) {
        const [dx, dz] = clampOnPlinth(spec[0], spec[1], spec[2] * 0.6, spec[4] * 0.6);
        const duneGeo = makeSmoothBlob(1.0, {
            wSeg: 10, hSeg: 7, amp: 0.08, freq: 2.2,
            scaleX: spec[2], scaleY: spec[3], scaleZ: spec[4], seed: 101 + idx * 17
        });
        const dune = makeMesh(`mesa_sand_drift_${idx + 1}`, duneGeo, matSand);
        dune.position.set(dx, sandTopY - 0.03 * S, dz);
        animGroup.add(dune);
    }

    const strataDefs = [
        { name: 'mesa_stratum_talus', h: L.tier0H, rx: 2.24 * S, rz: 1.86 * S, ox: -0.10 * S, oz: -0.12 * S, lobes: 3, phase: 0.4, mat: matRockDark, bev: 0.09 * S },
        { name: 'mesa_stratum_lower', h: L.tier1H, rx: 1.92 * S, rz: 1.56 * S, ox: -0.16 * S, oz: -0.16 * S, lobes: 4, phase: 1.1, mat: matRockPrimary, bev: 0.07 * S },
        { name: 'mesa_stratum_shale', h: L.tier2H, rx: 1.62 * S, rz: 1.32 * S, ox: -0.20 * S, oz: -0.18 * S, lobes: 3, phase: 2.0, mat: matRockLight, bev: 0.06 * S },
        { name: 'mesa_stratum_cliff', h: L.tier3H, rx: 1.44 * S, rz: 1.18 * S, ox: -0.22 * S, oz: -0.18 * S, lobes: 5, phase: 0.7, mat: matRockPrimary, bev: 0.06 * S },
        { name: 'mesa_stratum_caprock', h: L.tier4H, rx: 1.52 * S, rz: 1.24 * S, ox: L.topShiftX, oz: L.topShiftZ, lobes: 4, phase: 1.6, mat: matCaprock, bev: 0.08 * S }
    ];

    let curY = L.baseY;
    for (const [ti, st] of strataDefs.entries()) {
        const ring = makeStratumRing(st.rx, st.rz, st.lobes, st.phase);
        const embed = 0.06 * S;
        const geo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(ring, st.h + embed, st.bev, {
                axis: 'y', cornerRadius: 0.22 * S, cornerSegments: 2, bevelSegments: 2
            }),
            0.14
        );
        const mesh = markNamedPart(makeMesh(st.name, geo, st.mat));
        mesh.position.set(st.ox, curY + (st.h - embed) * 0.5, st.oz);
        mesh.rotation.y = (ti % 2 === 0 ? 1 : -1) * 0.04;
        animGroup.add(mesh);
        curY += st.h;
    }

    const plateauSlab = markNamedPart(makeMesh(
        'mesa_summit_cap_slab',
        bakeConvexEdgeHighlight(makeBeveledExtrude(makeStratumRing(1.16 * S, 0.92 * S, 3, 2.4), 0.14 * S, 0.04 * S, {
            axis: 'y', cornerRadius: 0.18 * S, cornerSegments: 2, bevelSegments: 2
        }), 0.16),
        matRockLight
    ));
    plateauSlab.position.set(L.topShiftX + 0.06 * S, L.mesaTopY + 0.03 * S, L.topShiftZ - 0.04 * S);
    animGroup.add(plateauSlab);

    const buttressSpecs = [
        { ang: 0.45, dist: 1.62 * S, rx: 0.56 * S, h: L.mesaH * 0.56, rz: 0.48 * S, mat: matRockPrimary },
        { ang: 1.52, dist: 1.48 * S, rx: 0.62 * S, h: L.mesaH * 0.44, rz: 0.52 * S, mat: matRockDark },
        { ang: 2.55, dist: 1.66 * S, rx: 0.58 * S, h: L.mesaH * 0.62, rz: 0.50 * S, mat: matRockPrimary },
        { ang: 3.68, dist: 1.54 * S, rx: 0.64 * S, h: L.mesaH * 0.52, rz: 0.52 * S, mat: matRockLight },
        { ang: 4.82, dist: 1.46 * S, rx: 0.54 * S, h: L.mesaH * 0.48, rz: 0.46 * S, mat: matRockDark },
        { ang: 5.65, dist: 1.60 * S, rx: 0.50 * S, h: L.mesaH * 0.40, rz: 0.44 * S, mat: matRockPrimary }
    ];
    for (const [bi, b] of buttressSpecs.entries()) {
        const bx = L.topShiftX + Math.cos(b.ang) * b.dist;
        const bz = L.topShiftZ + Math.sin(b.ang) * b.dist * 0.86;
        const [cx, cz] = clampOnPlinth(bx, bz, b.rx, b.rz);
        const bGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(b.rx * 1.45, b.h, b.rz * 1.45, 0.14 * S, 2, 2.35, 0.72),
            0.12
        );
        const buttress = makeMesh(`mesa_buttress_${bi + 1}`, bGeo, b.mat);
        buttress.position.set(cx, L.baseY + b.h * 0.46, cz);
        buttress.rotation.set((rand() - 0.5) * 0.06, -b.ang + (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.06);
        animGroup.add(buttress);
    }

    const boulderCoords = [
        [-2.15 * S, 0.45 * S, 0.34 * S, matRockDark],
        [-1.35 * S, -1.78 * S, 0.38 * S, matRockPrimary],
        [1.18 * S, -1.86 * S, 0.32 * S, matRockLight],
        [2.24 * S, -0.58 * S, 0.36 * S, matRockPrimary],
        [-0.85 * S, 1.88 * S, 0.26 * S, matRockDark]
    ];
    for (const [ri, rc] of boulderCoords.entries()) {
        const [rx, rz] = clampOnPlinth(rc[0], rc[1], rc[2], rc[2]);
        const rGeo = bakeConvexEdgeHighlight(
            makeSmoothBlob(rc[2], { wSeg: 9, hSeg: 7, amp: 0.16, freq: 2.6, scaleX: 1.25, scaleY: 0.74, scaleZ: 1.05, seed: 220 + ri * 31 }),
            0.14
        );
        const boulder = makeMesh(`mesa_talus_boulder_${ri + 1}`, rGeo, rc[3]);
        boulder.position.set(rx, sandTopY + rc[2] * 0.32, rz);
        boulder.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(boulder);
    }

    const cairnX = L.topShiftX + 0.58 * S;
    const cairnZ = L.topShiftZ + 0.34 * S;
    const cairnBaseY = L.mesaTopY + 0.08 * S;
    const cairnRadii = [0.22 * S, 0.16 * S, 0.11 * S];
    let cairnY = cairnBaseY;
    for (const [ci, rStone] of cairnRadii.entries()) {
        const stoneH = rStone * 0.58;
        const cGeo = makeSmoothBlob(rStone, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.58, scaleZ: 1.05, seed: 410 + ci * 19 });
        const stone = makeMesh(`mesa_summit_cairn_${ci + 1}`, cGeo, ci === 1 ? matRockLight : matRockDark);
        stone.position.set(cairnX + (ci - 1) * 0.015 * S, cairnY + stoneH * 0.45, cairnZ);
        stone.rotation.y = ci * 0.8;
        animGroup.add(stone);
        cairnY += stoneH * 0.82;
    }

    if (hasArchAndCacti) {
        const [archX, archZ] = clampOnPlinth(L.archX, L.archZ, 0.85 * S, 0.75 * S);
        const archGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
            { op: 'add', a: [-0.62 * S, 0.0, 0.0], b: [-0.52 * S, 1.38 * S, 0.04 * S], r: [0.42 * S, 0.30 * S] },
            { op: 'add', a: [0.58 * S, 0.0, -0.06 * S], b: [0.46 * S, 1.24 * S, 0.02 * S], r: [0.38 * S, 0.28 * S] },
            { op: 'add', a: [-0.52 * S, 1.38 * S, 0.04 * S], b: [0.02 * S, 1.66 * S, 0.0], r: [0.32 * S, 0.30 * S] },
            { op: 'add', a: [0.02 * S, 1.66 * S, 0.0], b: [0.46 * S, 1.24 * S, 0.02 * S], r: [0.30 * S, 0.28 * S] },
            { op: 'sub', pos: [0.0, 0.68 * S, 0.0], rx: 0.46 * S, ry: 0.62 * S, rz: 0.56 * S }
        ], { resolution: 20, blend: 0.14 * S, noiseAmp: 0.032 * S, noiseFreq: 3.1, seed: 77 }), 0.15);
        const archMesh = markNamedPart(makeMesh('mesa_eroded_arch', archGeo, matRockPrimary));
        archMesh.position.set(archX, sandTopY - 0.08 * S, archZ);
        archMesh.rotation.y = -0.52;
        animGroup.add(archMesh);

        const saguaroSpecs = [
            { x: -2.22 * S, z: 1.25 * S, h: 1.62 * S, rTrunk: 0.16 * S, rotY: 0.38, hasTwoArms: true },
            { x: 1.98 * S, z: -1.32 * S, h: 1.26 * S, rTrunk: 0.13 * S, rotY: -1.12, hasTwoArms: false }
        ];
        for (const [si, sg] of saguaroSpecs.entries()) {
            const [sx, sz] = clampOnPlinth(sg.x, sg.z, 0.46 * S, 0.46 * S);
            const trunkGeo = makeLatheProfile([
                [0, 0], [sg.rTrunk * 1.08, 0.06 * S], [sg.rTrunk, sg.h * 0.45],
                [sg.rTrunk * 0.96, sg.h * 0.86], [sg.rTrunk * 0.68, sg.h * 0.97], [0, sg.h]
            ], 10);
            const trunk = markNamedPart(makeMesh(`canyon_saguaro_${si + 1}`, trunkGeo, matCactus));
            trunk.position.set(sx, sandTopY - 0.05 * S, sz);
            trunk.rotation.y = sg.rotY;
            animGroup.add(trunk);

            const armDirs = sg.hasTwoArms ? [[1, 0.46, 0.42], [-1, 0.60, 0.34]] : [[1, 0.50, 0.36]];
            for (const [ai, ad] of armDirs.entries()) {
                const sgn = ad[0];
                const yJoin = sg.h * ad[1];
                const armReach = 0.32 * S;
                const armRise = sg.h * ad[2];
                const armGeo = makeTaperedTube([
                    [0, yJoin, 0],
                    [sgn * armReach * 0.72, yJoin + 0.02 * S, 0],
                    [sgn * armReach, yJoin + armRise * 0.32, 0],
                    [sgn * armReach, yJoin + armRise, 0]
                ], [sg.rTrunk * 0.74, sg.rTrunk * 0.70, sg.rTrunk * 0.66, sg.rTrunk * 0.56], 8, 8, { capEnds: true });
                const arm = makeMesh(`canyon_saguaro_${si + 1}_arm_${ai + 1}`, armGeo, matCactus);
                trunk.add(arm);
            }

            const bloom = makeMesh(
                `canyon_saguaro_${si + 1}_bloom`,
                makeSmoothBlob(0.065 * S, { wSeg: 7, hSeg: 6, amp: 0.12, scaleY: 0.72, seed: 300 + si }),
                matEmissive
            );
            bloom.position.set(0, sg.h + 0.02 * S, 0);
            trunk.add(bloom);
        }

        const agaveSpots = [[-1.12 * S, 2.02 * S], [1.46 * S, 1.72 * S]];
        for (const [gi, ag] of agaveSpots.entries()) {
            const [ax, az] = clampOnPlinth(ag[0], ag[1], 0.34 * S, 0.34 * S);
            for (let b = 0; b < 5; b++) {
                const ang = (b / 5) * Math.PI * 2 + gi * 0.6;
                const leafGeo = makeTaperedTube([
                    [0, 0, 0],
                    [Math.cos(ang) * 0.18 * S, 0.16 * S, Math.sin(ang) * 0.18 * S],
                    [Math.cos(ang) * 0.30 * S, 0.24 * S, Math.sin(ang) * 0.30 * S]
                ], [0.055 * S, 0.042 * S, 0.012 * S], 5, 5, { profile: 'ribbon', aspect: 0.38, capEnds: true });
                const leaf = makeMesh(`canyon_agave_${gi + 1}_leaf_${b + 1}`, leafGeo, matAgave);
                leaf.position.set(ax, sandTopY - 0.03 * S, az);
                animGroup.add(leaf);
            }
        }

        const [postX, postZ] = clampOnPlinth(L.postX, L.postZ, 0.45 * S, 0.45 * S);
        const postH = 1.48 * S;
        const trailPost = markNamedPart(makeMesh(
            'mesa_trail_signpost',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, postH, 0.14 * S, 0.025 * S, 1, 2.5)),
            matTimber
        ));
        trailPost.position.set(postX, sandTopY + postH * 0.5 - 0.06 * S, postZ);
        trailPost.rotation.set(0.03, 0.32, -0.04);
        animGroup.add(trailPost);

        const crossArm = makeMesh(
            'mesa_trail_crossarm',
            makeRoundedBox(0.68 * S, 0.10 * S, 0.10 * S, 0.02 * S, 1, 2.5),
            matTimber
        );
        crossArm.position.set(0.24 * S, postH * 0.38, 0);
        trailPost.add(crossArm);

        const signPlank = markNamedPart(makeMesh(
            'mesa_trail_plank',
            makeRoundedBox(0.58 * S, 0.26 * S, 0.06 * S, 0.016 * S, 1, 2.5),
            matTimber
        ));
        signPlank.position.set(-0.08 * S, postH * 0.14, 0.08 * S);
        trailPost.add(signPlank);

        const trailDecalMat = makeCanvasDecal('mat_mesa_trail_decal', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.timber, primaryColor: '#F2C15A', accentColor: pal.rockPrimary
            });
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('MESA TRAIL', w * 0.5, h * 0.86, w * 0.84);
        }, { width: 512, height: 256, roughness: 0.48, metalness: 0.08 });
        mountSurfaceDecal('mesa_trail_sign_decal', signPlank, trailDecalMat, [0.50 * S, 0.22 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: trailPost
        });

        const lanternX = 0.46 * S;
        const armHookY = postH * 0.38 - 0.04 * S;
        const lanternTopY = armHookY - 0.18 * S;
        makeStrutBetween('mesa_lantern_chain', [lanternX, armHookY, 0], [lanternX, lanternTopY, 0], 0.012 * S, matIron, {
            parent: trailPost, embed: 0.02 * S
        });

        const lanternCap = makeMesh(
            'mesa_lantern_cap',
            makeLatheProfile([[0, 0.07 * S], [0.12 * S, 0.02 * S], [0.13 * S, 0], [0, 0]], 8),
            matBrass
        );
        lanternCap.position.set(lanternX, lanternTopY - 0.04 * S, 0);
        trailPost.add(lanternCap);

        const lanternGlass = makeMesh(
            'mesa_lantern_glass',
            makeRoundedBox(0.16 * S, 0.22 * S, 0.16 * S, 0.03 * S, 1, 2.4),
            matGlass, false
        );
        lanternGlass.position.set(lanternX, lanternTopY - 0.15 * S, 0);
        trailPost.add(lanternGlass);

        const lanternCore = markNamedPart(makeMesh(
            'mesa_lantern_core',
            makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.35, seed: 55 }),
            matEmissive, false
        ));
        lanternCore.position.set(lanternX, lanternTopY - 0.15 * S, 0);
        trailPost.add(lanternCore);

        const lanternBase = makeMesh(
            'mesa_lantern_base',
            makeRoundedBox(0.18 * S, 0.05 * S, 0.18 * S, 0.015 * S, 1, 2.5),
            matBrass
        );
        lanternBase.position.set(lanternX, lanternTopY - 0.27 * S, 0);
        trailPost.add(lanternBase);

        const [campX, campZ] = clampOnPlinth(L.campX, L.campZ, 0.44 * S, 0.44 * S);
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const ringStone = makeMesh(
                `mesa_campfire_stone_${i + 1}`,
                makeSmoothBlob(0.095 * S, { wSeg: 7, hSeg: 5, amp: 0.14, scaleX: 1.2, scaleY: 0.68, scaleZ: 1.0, seed: 600 + i }),
                matRockDark
            );
            ringStone.position.set(campX + Math.cos(a) * 0.26 * S, sandTopY + 0.03 * S, campZ + Math.sin(a) * 0.26 * S);
            animGroup.add(ringStone);
        }
        for (const [li, ry] of [0.45, -0.58].entries()) {
            const logMesh = makeMesh(
                `mesa_campfire_log_${li + 1}`,
                makeRoundedBox(0.36 * S, 0.07 * S, 0.07 * S, 0.025 * S, 1, 2.4),
                matTimber
            );
            logMesh.position.set(campX, sandTopY + 0.04 * S + li * 0.03 * S, campZ);
            logMesh.rotation.set(0.12, ry, 0.08);
            animGroup.add(logMesh);
        }
        const emberCore = markNamedPart(makeMesh(
            'mesa_campfire_embers',
            makeSmoothBlob(0.13 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleY: 0.62, seed: 712 }),
            matEmissive, false
        ));
        emberCore.position.set(campX, sandTopY + 0.05 * S, campZ);
        animGroup.add(emberCore);
    }

    addSocket('front_entry', animGroup, [L.campX - 0.65 * S, sandTopY, L.plinthD * 0.42], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [L.topShiftX, L.mesaTopY + 0.10 * S, L.topShiftZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_mesa_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.55, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_mesa_main', type: 'box', parentNode: animGroup,
        center: [L.topShiftX, L.baseY + L.mesaH * 0.5, L.topShiftZ],
        halfExtents: [1.82 * S, L.mesaH * 0.5, 1.48 * S],
        layer: 'terrain'
    });
    if (hasArchAndCacti) {
        addCollider({
            name: 'col_mesa_arch', type: 'box', parentNode: animGroup,
            center: [L.archX, sandTopY + 0.85 * S, L.archZ],
            halfExtents: [0.76 * S, 0.88 * S, 0.42 * S],
            rot: [0, -0.52, 0],
            layer: 'terrain'
        });
    }

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: roleProfile ? meta.shading : 'hybrid',
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}