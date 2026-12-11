// Asset: red_rock_canyon_mesa | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Stratified red rock canyon mesa diorama with asymmetric hoodoo spire, eroded arch, saguaro cacti, and summit cairn.
// Static diorama rig with front trailhead and flat summit plateau sockets; PBR roughness spread across matte sandstone, vinyl flora, forged iron, and quartz.

export const meta = {
    id: 'red_rock_canyon_mesa',
    name: 'Red Rock Canyon Mesa',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_landmark', 'summit_plateau', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['mesa', 'canyon', 'red_rock', 'desert', 'butte', 'arid', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sedona_ochre', options: ['sedona_ochre', 'monument_crimson', 'badlands_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        mesaHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.6, max: 6.4, step: 0.4 },
        strataTiers: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasArchAndCactus: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sedona Ochre Mesa',
            values: { colorway: 'sedona_ochre', accentColor: '', mesaHeight: 4.8, strataTiers: 3, hasArchAndCactus: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Badlands Butte',
            values: { colorway: 'badlands_sandstone', accentColor: '', mesaHeight: 3.6, strataTiers: 2, hasArchAndCactus: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Monument Valley Giant',
            values: { colorway: 'monument_crimson', accentColor: '', mesaHeight: 6.4, strataTiers: 4, hasArchAndCactus: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Twilight Campfire Mesa',
            values: { colorway: 'sedona_ochre', accentColor: '#FF9E2C', mesaHeight: 5.2, strataTiers: 3, hasArchAndCactus: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stepped Sandstone Spire',
            values: { colorway: 'badlands_sandstone', accentColor: '#FF7A2E', mesaHeight: 4.4, strataTiers: 4, hasArchAndCactus: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['desert_sandstone_arch', 'saguaro_cactus_cluster', 'canyon_wooden_outpost', 'arid_oasis_waterhole'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sedona_ochre', 'monument_crimson', 'badlands_sandstone'], 'sedona_ochre');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const mesaHeight = clamp(options.mesaHeight, 3.6, 6.4, 4.8);
    const strataTiers = clampInt(options.strataTiers, 2, 4, 3);
    const hasArchAndCactus = options.hasArchAndCactus !== undefined ? Boolean(options.hasArchAndCactus) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, mesaHeight, strataTiers, hasArchAndCactus, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sedona_ochre: {
            sand: '#DFB684', rock: '#C45B3B', band: '#E18E5A', cap: '#8C3B2B',
            cactus: '#4F8F52', shrub: '#7E9A54', timber: '#8D6644', quartz: '#4FD1C5', glow: '#FF9E2C'
        },
        monument_crimson: {
            sand: '#D49E72', rock: '#A83F2E', band: '#D46E48', cap: '#6E261E',
            cactus: '#3F7D48', shrub: '#6D8849', timber: '#7A5536', quartz: '#58D6E8', glow: '#FF8A2B'
        },
        badlands_sandstone: {
            sand: '#E4C89B', rock: '#C98350', band: '#E8B57C', cap: '#995936',
            cactus: '#5B9858', shrub: '#8FA362', timber: '#9B7550', quartz: '#63E2C6', glow: '#FFB13D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sedona_ochre;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const mesaBodyH = mesaHeight * S;
    const capH = 0.44 * S;
    const summitY = plinthH - 0.04 * S + mesaBodyH + capH;

    const L = strictLayout({
        S,
        plinthW: 6.4 * S,
        plinthH,
        plinthD: 5.8 * S,
        mesaBaseRx: 2.35 * S,
        mesaBaseRz: 2.05 * S,
        mesaBodyH,
        capH,
        summitY,
        strataTiers,
        hasArchAndCactus: hasArchAndCactus ? 1 : 0,
        spireX: -2.05 * S,
        spireZ: -1.42 * S,
        spireH: mesaBodyH * 0.72,
        archX: 1.95 * S,
        archZ: 1.15 * S
    });

    const matSand = makeMat('mat_mesa_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_mesa_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBand = makeMat('mat_mesa_band', 'secondary_trim', {
        color: pal.band, roughness: 0.82, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
    });
    const matCap = makeMat('mat_mesa_cap', 'stone_mineral', {
        color: pal.cap, roughness: 0.78, metalness: 0.06, microKind: 'stone', weathering: 'subtle'
    });
    const matCactus = makeMat('mat_mesa_cactus', 'primary_surface', {
        color: pal.cactus, roughness: 0.46, metalness: 0.04
    });
    const matShrub = makeMat('mat_mesa_shrub', 'primary_surface', {
        color: pal.shrub, roughness: 0.56, metalness: 0.02
    });
    const matTimber = makeMat('mat_mesa_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matIron = makeMat('mat_mesa_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matQuartz = makeMat('mat_mesa_quartz', 'glass_clear', {
        color: pal.quartz, roughness: 0.14, metalness: 0.18, clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matFlower = makeMat('mat_mesa_flower', 'cloth_accent', {
        color: '#FFD166', roughness: 0.42, metalness: 0.04
    });
    const matGlow = makeMat('mat_mesa_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sedona_ochre;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mesa_sand) matByName.mat_mesa_sand.color.set(p.sand);
        if (matByName.mat_mesa_rock) matByName.mat_mesa_rock.color.set(p.rock);
        if (matByName.mat_mesa_band) matByName.mat_mesa_band.color.set(p.band);
        if (matByName.mat_mesa_cap) matByName.mat_mesa_cap.color.set(p.cap);
        if (matByName.mat_mesa_cactus) matByName.mat_mesa_cactus.color.set(p.cactus);
        if (matByName.mat_mesa_shrub) matByName.mat_mesa_shrub.color.set(p.shrub);
        if (matByName.mat_mesa_timber) matByName.mat_mesa_timber.color.set(p.timber);
        if (matByName.mat_mesa_quartz) matByName.mat_mesa_quartz.color.set(p.quartz);
        if (matByName.mat_mesa_glow) {
            matByName.mat_mesa_glow.color.set(g);
            setDayEmissive(matByName.mat_mesa_glow, g, 0.18);
            setNightEmissive(matByName.mat_mesa_glow, g, 1.45);
        }
    });

    const makeContour = (rx, rz, seedShift, lobiness) => {
        const pts = [];
        const count = 10;
        for (let i = 0; i < count; i++) {
            const ang = (i / count) * Math.PI * 2;
            const wave = 1.0 + lobiness * Math.sin(ang * 3 + seedShift) + (lobiness * 0.55) * Math.cos(ang * 2 - seedShift * 1.4);
            pts.push([Math.cos(ang) * rx * wave, Math.sin(ang) * rz * wave]);
        }
        return pts;
    };

    // 1. Stepped Desert Diorama Plinth
    const plinth = markNamedPart(makeMesh(
        'mesa_diorama_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.35),
        matSand
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthCollar = makeMesh(
        'mesa_plinth_rim',
        makeRoundedBox(L.plinthW - 0.36 * S, 0.14 * S, L.plinthD - 0.36 * S, 0.08 * S, 2, 2.4),
        matBand
    );
    plinthCollar.position.set(0, L.plinthH + 0.03 * S, 0);
    animGroup.add(plinthCollar);

    // 2. Stratified Mesa Core Tiers + Sedimentary Bands + Overhanging Caprock
    const mesaNodes = [];
    const tierH = L.mesaBodyH / strataTiers;
    let curY = L.plinthH - 0.04 * S;

    for (let t = 0; t < strataTiers; t++) {
        const frac = t / strataTiers;
        const nextFrac = (t + 1) / strataTiers;
        const shrink = 1.0 - frac * 0.34;
        const tierRx = L.mesaBaseRx * shrink;
        const tierRz = L.mesaBaseRz * shrink;
        const offsetX = (t % 2 === 0 ? -0.10 : 0.08) * S * frac;
        const offsetZ = (-0.12 + frac * 0.14) * S;

        const ptsMain = makeContour(tierRx, tierRz, 0.6 + t * 1.3, 0.11);
        const geoMain = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsMain, tierH + 0.06 * S, 0.07 * S, {
            axis: 'y', cornerRadius: 0.18 * S, cornerSegments: 2, bevelSegments: 2
        }));
        const tierMesh = markNamedPart(makeMesh(`mesa_stratum_tier_${t + 1}`, geoMain, t % 2 === 0 ? matRock : matBand));
        tierMesh.position.set(offsetX, curY + tierH * 0.5, offsetZ);
        tierMesh.rotation.y = (t - 1) * 0.08;
        animGroup.add(tierMesh);
        mesaNodes.push(tierMesh);

        // Protruding sedimentary ledge band (stepped outward >= 0.07 * S for zero coplanar Z-fighting)
        const ledgeRx = L.mesaBaseRx * (1.0 - nextFrac * 0.30) + 0.08 * S;
        const ledgeRz = L.mesaBaseRz * (1.0 - nextFrac * 0.30) + 0.08 * S;
        const ledgeH = 0.16 * S;
        const ptsLedge = makeContour(ledgeRx, ledgeRz, 1.1 + t * 1.3, 0.10);
        const geoLedge = bakeConvexEdgeHighlight(makeBeveledExtrude(ptsLedge, ledgeH, 0.04 * S, {
            axis: 'y', cornerRadius: 0.14 * S, cornerSegments: 2, bevelSegments: 2
        }));
        const ledgeMesh = makeMesh(`mesa_strata_band_${t + 1}`, geoLedge, t % 2 === 0 ? matBand : matCap);
        ledgeMesh.position.set(offsetX * 0.8, curY + tierH - 0.04 * S, offsetZ * 0.8);
        ledgeMesh.rotation.y = (t - 1) * 0.08 + 0.05;
        animGroup.add(ledgeMesh);
        mesaNodes.push(ledgeMesh);

        curY += tierH;
    }

    // Overhanging Flat-Topped Caprock
    const topShrink = 1.0 - (strataTiers - 1) * 0.11;
    const capRx = L.mesaBaseRx * topShrink * 0.84;
    const capRz = L.mesaBaseRz * topShrink * 0.84;
    const capPts = makeContour(capRx, capRz, 2.4, 0.09);
    const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, L.capH, 0.08 * S, {
        axis: 'y', cornerRadius: 0.20 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const capMesh = markNamedPart(makeMesh('mesa_caprock_plateau', capGeo, matCap));
    capMesh.position.set(0, curY + L.capH * 0.5 - 0.03 * S, -0.04 * S);
    animGroup.add(capMesh);
    mesaNodes.push(capMesh);

    const actualSummitY = curY + L.capH - 0.03 * S;

    // 3. Asymmetric Flanking Hoodoo Spire (Back-Right Hero Silhouette)
    const spireBaseY = L.plinthH - 0.04 * S;
    const spireProfile = [
        [0, 0],
        [0.64 * S, 0],
        [0.58 * S, L.spireH * 0.22],
        [0.42 * S, L.spireH * 0.48],
        [0.30 * S, L.spireH * 0.72],
        [0.52 * S, L.spireH * 0.88],
        [0.48 * S, L.spireH],
        [0, L.spireH]
    ];
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spireProfile, 9, [1.08, 1.0, 0.92])));
    const spireMesh = markNamedPart(makeMesh('canyon_hoodoo_spire', spireGeo, matRock));
    spireMesh.position.set(L.spireX, spireBaseY, L.spireZ);
    spireMesh.rotation.y = 0.45;
    animGroup.add(spireMesh);

    const spireBandPts = makeContour(0.49 * S, 0.44 * S, 0.9, 0.10);
    const spireBandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spireBandPts, 0.18 * S, 0.035 * S, {
        axis: 'y', cornerRadius: 0.08 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const spireBand = makeMesh('hoodoo_strata_collar', spireBandGeo, matBand);
    spireBand.position.set(L.spireX, spireBaseY + L.spireH * 0.34, L.spireZ);
    animGroup.add(spireBand);

    const spireCapPts = makeContour(0.58 * S, 0.50 * S, 1.7, 0.12);
    const spireCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spireCapPts, 0.28 * S, 0.05 * S, {
        axis: 'y', cornerRadius: 0.12 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const spireCap = makeMesh('hoodoo_caprock', spireCapGeo, matCap);
    spireCap.position.set(L.spireX, spireBaseY + L.spireH + 0.06 * S, L.spireZ);
    spireCap.rotation.set(0.03, 0.3, -0.04);
    animGroup.add(spireCap);

    // 4. Grounded Talus Boulders (Front, Sides, and Back-3/4 Polish — Clamped Inside Plinth)
    const boulderSpecs = [
        { id: 'talus_boulder_front_r', x: -1.45 * S, z: 1.95 * S, r: 0.46 * S, sx: 1.35, sy: 0.72, sz: 1.10, mat: matRock },
        { id: 'talus_boulder_front_l', x: 1.15 * S, z: 2.08 * S, r: 0.34 * S, sx: 1.25, sy: 0.68, sz: 1.15, mat: matBand },
        { id: 'talus_boulder_side_r', x: -2.42 * S, z: 0.45 * S, r: 0.42 * S, sx: 1.15, sy: 0.78, sz: 1.30, mat: matCap },
        { id: 'talus_boulder_back_l', x: 1.88 * S, z: -1.85 * S, r: 0.52 * S, sx: 1.30, sy: 0.85, sz: 1.15, mat: matRock },
        { id: 'talus_boulder_back_c', x: -0.35 * S, z: -2.18 * S, r: 0.44 * S, sx: 1.40, sy: 0.70, sz: 1.05, mat: matBand },
        { id: 'talus_boulder_side_l', x: 2.38 * S, z: -0.35 * S, r: 0.38 * S, sx: 1.10, sy: 0.74, sz: 1.25, mat: matCap }
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const b = boulderSpecs[i];
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(b.r, {
            wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.2, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 101 + i * 19
        })));
        const bMesh = makeMesh(b.id, bGeo, b.mat);
        bMesh.position.set(b.x, L.plinthH + b.r * b.sy * 0.42, b.z);
        bMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(bMesh);
    }

    // 5. Summit Plateau Storytelling (Top-Down & Back-3/4 Polish)
    // 5a. Wind-Carved Rock Cairn (3 stacked rounded stones)
    const cairnX = -0.58 * S, cairnZ = 0.25 * S;
    const cairnRadii = [0.24 * S, 0.17 * S, 0.11 * S];
    let cairnY = actualSummitY - 0.02 * S;
    for (let c = 0; c < cairnRadii.length; c++) {
        const rCairn = cairnRadii[c];
        const cGeo = makeSmoothBlob(rCairn, { wSeg: 9, hSeg: 7, amp: 0.08, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.15, seed: 300 + c * 7 });
        const cMesh = makeMesh(`summit_cairn_stone_${c + 1}`, cGeo, c === 1 ? matBand : matRock);
        cMesh.position.set(cairnX + (c % 2 === 0 ? 0 : 0.02 * S), cairnY + rCairn * 0.52, cairnZ);
        cMesh.rotation.y = c * 1.1;
        animGroup.add(cMesh);
        cairnY += rCairn * 0.92;
    }

    // 5b. Twisted Desert Juniper Branch + Vinyl Sagebrush Clumps on Summit
    const shrubBranchGeo = makeTaperedTube(
        [[0, 0, 0], [0.16 * S, 0.28 * S, -0.10 * S], [0.34 * S, 0.44 * S, -0.22 * S]],
        [0.075 * S, 0.052 * S, 0.026 * S],
        10, 7
    );
    const summitBranch = makeMesh('summit_juniper_trunk', shrubBranchGeo, matTimber);
    summitBranch.position.set(0.45 * S, actualSummitY - 0.03 * S, -0.32 * S);
    animGroup.add(summitBranch);

    const sageSpecs = [
        { id: 'summit_juniper_canopy_1', x: 0.78 * S, y: actualSummitY + 0.44 * S, z: -0.52 * S, r: 0.26 * S, mat: matShrub },
        { id: 'summit_juniper_canopy_2', x: 0.56 * S, y: actualSummitY + 0.34 * S, z: -0.36 * S, r: 0.21 * S, mat: matCactus },
        { id: 'summit_sage_tuft', x: -0.18 * S, y: actualSummitY + 0.11 * S, z: -0.58 * S, r: 0.19 * S, mat: matShrub }
    ];
    for (let i = 0; i < sageSpecs.length; i++) {
        const sg = sageSpecs[i];
        const sgGeo = makeSmoothBlob(sg.r, { wSeg: 10, hSeg: 8, amp: 0.13, scaleX: 1.28, scaleY: 0.72, scaleZ: 1.15, seed: 410 + i * 13 });
        const sgMesh = makeMesh(sg.id, sgGeo, sg.mat);
        sgMesh.position.set(sg.x, sg.y, sg.z);
        animGroup.add(sgMesh);
    }

    // 5c. Sunlit Turquoise/Quartz Mineral Cluster on Summit Rim (PBR Glossy Focal Accent)
    const quartzBaseX = 0.62 * S, quartzBaseZ = 0.44 * S;
    const quartzConfigs = [
        { h: 0.34 * S, r: 0.072 * S, dx: 0, dz: 0, rx: 0.12, rz: -0.18 },
        { h: 0.24 * S, r: 0.056 * S, dx: 0.09 * S, dz: 0.05 * S, rx: -0.22, rz: -0.32 },
        { h: 0.20 * S, r: 0.050 * S, dx: -0.07 * S, dz: 0.07 * S, rx: 0.26, rz: 0.24 }
    ];
    for (let q = 0; q < quartzConfigs.length; q++) {
        const qc = quartzConfigs[q];
        const qProf = [[0, 0], [qc.r, 0], [qc.r * 0.92, qc.h * 0.72], [0, qc.h]];
        const qGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(qProf, 6)));
        const qMesh = makeMesh(`summit_quartz_crystal_${q + 1}`, qGeo, matQuartz);
        qMesh.position.set(quartzBaseX + qc.dx, actualSummitY - 0.03 * S, quartzBaseZ + qc.dz);
        qMesh.rotation.set(qc.rx, q * 0.9, qc.rz);
        animGroup.add(qMesh);
    }

    // 5d. Front Trailhead Campfire Stone Ring + Warm Night Embers (Localized <= 10% Accent)
    const campX = -0.32 * S, campZ = 2.22 * S;
    const rCampRing = 0.28 * S;
    const campStoneGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.1, seed: 520 });
    for (let s = 0; s < 5; s++) {
        const ang = (s / 5) * Math.PI * 2;
        const st = makeMesh(`campfire_stone_${s + 1}`, campStoneGeo, matCap);
        st.position.set(campX + Math.cos(ang) * rCampRing, L.plinthH + 0.045 * S, campZ + Math.sin(ang) * rCampRing);
        st.rotation.y = ang;
        animGroup.add(st);
    }
    campStoneGeo.dispose();

    const emberGeo = makeSmoothBlob(0.14 * S, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.15, scaleY: 0.55, scaleZ: 1.15, seed: 530 });
    const emberCore = markNamedPart(makeMesh('trail_campfire_embers', emberGeo, matGlow, false));
    emberCore.position.set(campX, L.plinthH + 0.05 * S, campZ);
    animGroup.add(emberCore);

    // 6. Optional Structure Group: Eroded Sandstone Arch, Saguaro Cacti, Trail Signpost & Petroglyph Tablet
    if (hasArchAndCactus) {
        // 6a. Porous Eroded Red-Rock Arch via makeImplicitBlob (add arch ribs + sub erosion tunnel)
        const archGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', a: [-0.62 * S, 0.0, 0.0], b: [-0.42 * S, 1.18 * S, 0.0], r: [0.34 * S, 0.28 * S] },
            { op: 'add', a: [-0.42 * S, 1.18 * S, 0.0], b: [0.42 * S, 1.22 * S, 0.0], r: [0.28 * S, 0.26 * S] },
            { op: 'add', a: [0.42 * S, 1.22 * S, 0.0], b: [0.64 * S, 0.0, 0.0], r: [0.26 * S, 0.34 * S] },
            { op: 'sub', pos: [0.0, 0.42 * S, 0.0], r: 0.46 * S }
        ], { resolution: 22, blend: 0.16 * S, noiseAmp: 0.03, noiseFreq: 3.4, seed: 707 })));
        const archMesh = markNamedPart(makeMesh('canyon_natural_arch', archGeo, matRock));
        archMesh.position.set(L.archX, L.plinthH - 0.04 * S, L.archZ);
        archMesh.rotation.y = -0.52;
        animGroup.add(archMesh);

        // 6b. Hero Saguaro Cacti (Chunky Vinyl-Chibi Silhouettes)
        const buildSaguaro = (tag, cx, cz, h, rotY, hasRightArm) => {
            const rTrunk = 0.145 * S;
            const trunkGeo = makeTaperedTube(
                [[0, 0, 0], [0, h * 0.5, 0], [0, h, 0]],
                [rTrunk * 0.92, rTrunk * 1.04, rTrunk * 0.94],
                10, 9
            );
            const trunk = markNamedPart(makeMesh(`saguaro_${tag}_trunk`, trunkGeo, matCactus));
            trunk.position.set(cx, L.plinthH - 0.03 * S, cz);
            trunk.rotation.y = rotY;
            animGroup.add(trunk);

            const capDome = makeMesh(`saguaro_${tag}_crown`, makeSmoothBlob(rTrunk * 0.94, { wSeg: 9, hSeg: 7, amp: 0.04 }), matCactus);
            capDome.position.set(cx, L.plinthH - 0.03 * S + h, cz);
            animGroup.add(capDome);

            const flower = makeMesh(`saguaro_${tag}_flower`, makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 0.7 }), matFlower);
            flower.position.set(cx, L.plinthH - 0.01 * S + h + rTrunk * 0.85, cz);
            animGroup.add(flower);

            const armLGeo = makeTaperedTube(
                [[0, h * 0.42, 0], [0.28 * S, h * 0.45, 0], [0.32 * S, h * 0.78, 0]],
                [rTrunk * 0.74, rTrunk * 0.70, rTrunk * 0.64],
                10, 8
            );
            const armL = makeMesh(`saguaro_${tag}_arm_l`, armLGeo, matCactus);
            armL.position.set(cx, L.plinthH - 0.03 * S, cz);
            armL.rotation.y = rotY;
            animGroup.add(armL);

            if (hasRightArm) {
                const armRGeo = makeTaperedTube(
                    [[0, h * 0.56, 0], [-0.26 * S, h * 0.59, 0], [-0.30 * S, h * 0.88, 0]],
                    [rTrunk * 0.70, rTrunk * 0.66, rTrunk * 0.60],
                    10, 8
                );
                const armR = makeMesh(`saguaro_${tag}_arm_r`, armRGeo, matCactus);
                armR.position.set(cx, L.plinthH - 0.03 * S, cz);
                armR.rotation.y = rotY;
                animGroup.add(armR);
            }
        };

        buildSaguaro('hero', -2.28 * S, 1.62 * S, 1.48 * S, 0.35, true);
        buildSaguaro('small', 2.48 * S, 0.32 * S, 1.05 * S, -0.78, false);

        // 6c. Desert Trailhead Signpost & Hanging Lantern (Clamped Inside Front-Left Plinth)
        const postX = 0.68 * S, postZ = 2.24 * S;
        const postH = 1.48 * S;
        const signPost = markNamedPart(makeMesh('trail_sign_post', makeRoundedBox(0.14 * S, postH, 0.14 * S, 0.025 * S, 2, 2.45), matTimber));
        signPost.position.set(postX, L.plinthH + postH * 0.5 - 0.03 * S, postZ);
        animGroup.add(signPost);

        const armEndX = postX + 0.44 * S;
        const armY = L.plinthH + postH - 0.18 * S;
        makeStrutBetween('trail_sign_arm', [postX, armY, postZ], [armEndX, armY, postZ], 0.042 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('trail_sign_brace', [postX, armY - 0.28 * S, postZ], [postX + 0.24 * S, armY, postZ], 0.028 * S, matTimber, { parent: animGroup, embed: 0.025 * S });

        const lantX = armEndX - 0.06 * S;
        const lantY = armY - 0.28 * S;
        makeStrutBetween('trail_lantern_chain', [lantX, armY, postZ], [lantX, lantY + 0.13 * S, postZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lantCap = makeMesh('trail_lantern_cap', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.018 * S, 1, 2.5), matIron);
        lantCap.position.set(lantX, lantY + 0.11 * S, postZ);
        const lantBase = makeMesh('trail_lantern_base', makeRoundedBox(0.20 * S, 0.05 * S, 0.20 * S, 0.016 * S, 1, 2.5), matIron);
        lantBase.position.set(lantX, lantY - 0.11 * S, postZ);
        const lantCore = markNamedPart(makeMesh('trail_lantern_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.025 * S, 1, 2.4), matGlow, false));
        lantCore.position.set(lantX, lantY, postZ);
        animGroup.add(lantCap, lantBase, lantCore);

        // 6d. Carved Desert Sunburst Petroglyph Slab + 512px Canvas Decal
        const slabMesh = markNamedPart(makeMesh(
            'canyon_petroglyph_slab',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.88 * S, 0.20 * S, 0.04 * S, 2, 2.45)),
            matBand
        ));
        slabMesh.position.set(-0.92 * S, L.plinthH + 0.42 * S, 1.98 * S);
        slabMesh.rotation.set(-0.10, 0.24, 0.03);
        animGroup.add(slabMesh);

        const petroglyphMat = makeCanvasDecal('mat_canyon_petroglyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.band,
                primaryColor: pal.cap,
                accentColor: '#F6E2B3'
            });
        }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04 });
        mountSurfaceDecal('canyon_petroglyph_decal', slabMesh, petroglyphMat, [0.58 * S, 0.66 * S], {
            face: '+z', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.42], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, actualSummitY, -0.04 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinth, { name: 'col_mesa_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mesaNodes, { name: 'col_mesa_core', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([spireMesh, spireCap], { name: 'col_hoodoo_spire', type: 'box', parentNode: animGroup, layer: 'terrain' });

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