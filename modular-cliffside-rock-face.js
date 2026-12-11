// Asset: modular_cliffside_rock_face | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Seamless 2.0m grid-locked modular cliffside rock face with layered strata, sculpted overhang, climbing pitons, foliage & crystal veins.

export const meta = {
    id: 'modular_cliffside_rock_face',
    name: 'Modular Cliffside Rock Face',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_tile_2m', 'climbable_cliff', 'top_plateau_mount', 'night_bioluminescence'],
    sceneTags: ['cliff', 'rock', 'modular_terrain', 'nature', 'mountain', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'granite_moss', options: ['granite_moss', 'red_canyon', 'basalt_fjord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cliffHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.2, max: 3.8, step: 0.4 },
        ledgeDepth: { type: 'number', group: 'proportion', default: 0.55, min: 0.35, max: 0.75, step: 0.1 },
        foliageAndCrystals: { type: 'boolean', group: 'structure', default: true },
        hasOverhangLedge: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Moss Cliff',
            values: { colorway: 'granite_moss', accentColor: '', cliffHeight: 3.0, ledgeDepth: 0.55, foliageAndCrystals: true, hasOverhangLedge: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Escarpment',
            values: { colorway: 'granite_moss', accentColor: '', cliffHeight: 2.2, ledgeDepth: 0.35, foliageAndCrystals: false, hasOverhangLedge: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Canyon Crag',
            values: { colorway: 'red_canyon', accentColor: '', cliffHeight: 3.8, ledgeDepth: 0.75, foliageAndCrystals: true, hasOverhangLedge: true, nightMode: false }
        },
        night_or_state: {
            label: 'Glowstone Fjord Cliff',
            values: { colorway: 'basalt_fjord', accentColor: '#00E5FF', cliffHeight: 3.0, ledgeDepth: 0.65, foliageAndCrystals: true, hasOverhangLedge: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sheer Red Overhang',
            values: { colorway: 'red_canyon', accentColor: '#FF9E2C', cliffHeight: 3.4, ledgeDepth: 0.45, foliageAndCrystals: false, hasOverhangLedge: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_cliffside_corner_outer',
        'modular_cliffside_waterfall_face',
        'modular_cliffside_cave_arch',
        'modular_cliffside_wooden_stair'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeSmoothBlob, makeImplicitBlob, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['granite_moss', 'red_canyon', 'basalt_fjord'], 'granite_moss');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cliffHeight = clamp(options.cliffHeight, 2.2, 3.8, 3.0);
    const ledgeDepth = clamp(options.ledgeDepth, 0.35, 0.75, 0.55);
    const foliageAndCrystals = options.foliageAndCrystals !== undefined ? Boolean(options.foliageAndCrystals) : true;
    const hasOverhangLedge = options.hasOverhangLedge !== undefined ? Boolean(options.hasOverhangLedge) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway, accentColor, cliffHeight, ledgeDepth,
        foliageAndCrystals, hasOverhangLedge, nightMode
    });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        granite_moss: {
            stone: '#7B838E', strata: '#59616C', turf: '#56A846',
            foliage: '#2E6F40', bark: '#6E4726', crystal: '#00E5FF', plaqueBg: '#4E5661'
        },
        red_canyon: {
            stone: '#B86A4B', strata: '#8A4832', turf: '#8EA34B',
            foliage: '#58783A', bark: '#6E452B', crystal: '#FF9E2C', plaqueBg: '#6B3826'
        },
        basalt_fjord: {
            stone: '#525A66', strata: '#373D47', turf: '#4E8F64',
            foliage: '#2B5B46', bark: '#523C2C', crystal: '#00E5FF', plaqueBg: '#2F3640'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.granite_moss;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        tileW: 2.0,
        cliffH: cliffHeight,
        coreD: 0.78,
        coreZ: -0.26,
        turfH: 0.16,
        ledgeD: ledgeDepth,
        midLedgeY: cliffHeight * 0.44,
        overhangY: cliffHeight * 0.84,
        maxFeatureX: 0.88,
        frontFaceZ: -0.26 + 0.78 * 0.5,
        rearFaceZ: -0.26 - 0.78 * 0.5,
        foliageAndCrystals,
        hasOverhangLedge
    });

    const matStone = makeMat('mat_cliff_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.cliffH + L.turfH]
    });
    const matStrata = makeMat('mat_cliff_strata', 'secondary_trim', {
        color: pal.strata,
        roughness: 0.85,
        metalness: 0.03,
        microKind: 'stone',
        weathering: 'subtle',
        aoYRange: [0, L.cliffH + L.turfH]
    });
    const matTurf = makeMat('mat_cliff_turf', 'primary_surface', {
        color: pal.turf,
        roughness: 0.82,
        metalness: 0.02
    });
    const matFoliage = makeMat('mat_cliff_foliage', 'cloth_accent', {
        color: pal.foliage,
        roughness: 0.74,
        metalness: 0.02
    });
    const matBark = makeMat('mat_cliff_bark', 'wood_natural', {
        color: pal.bark,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matIron = makeMat('mat_cliff_iron', 'metal_hardware', {
        color: '#3A414A',
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_cliff_crystal', 'emissive_core', {
        color: crystalHex,
        roughness: 0.14,
        metalness: 0.18,
        emissive: crystalHex,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: crystalHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: crystalHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.granite_moss;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_cliff_stone) matByName.mat_cliff_stone.color.set(p.stone);
        if (matByName.mat_cliff_strata) matByName.mat_cliff_strata.color.set(p.strata);
        if (matByName.mat_cliff_turf) matByName.mat_cliff_turf.color.set(p.turf);
        if (matByName.mat_cliff_foliage) matByName.mat_cliff_foliage.color.set(p.foliage);
        if (matByName.mat_cliff_bark) matByName.mat_cliff_bark.color.set(p.bark);
        if (matByName.mat_cliff_crystal) {
            matByName.mat_cliff_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_cliff_crystal, cHex, 0.18);
            setNightEmissive(matByName.mat_cliff_crystal, cHex, 1.55);
        }
    });

    const cliffCore = markNamedPart(makeMesh(
        'cliff_core_mass',
        makeRoundedBox(L.tileW, L.cliffH, L.coreD, 0.04, { segments: 2, smoothness: 2.35, flatAxes: ['x', 'y'] }),
        matStone
    ));
    cliffCore.position.set(0, L.cliffH * 0.5, L.coreZ);
    animGroup.add(cliffCore);

    const topTurf = markNamedPart(makeMesh(
        'cliff_top_turf',
        makeRoundedBox(L.tileW, L.turfH, L.coreD + 0.08, 0.05, { segments: 2, smoothness: 2.45, flatAxes: ['x'] }),
        matTurf
    ));
    topTurf.position.set(0, L.cliffH + L.turfH * 0.5 - 0.03, L.coreZ + 0.02);
    animGroup.add(topTurf);

    const strataSpecs = [
        { name: 'cliff_strata_low', yFrac: 0.14, h: 0.28, dExtra: 0.05 },
        { name: 'cliff_strata_mid', yFrac: 0.48, h: 0.22, dExtra: 0.04 },
        { name: 'cliff_strata_high', yFrac: 0.78, h: 0.24, dExtra: 0.055 }
    ];
    for (const st of strataSpecs) {
        const sMesh = makeMesh(
            st.name,
            makeRoundedBox(L.tileW, st.h, L.coreD + st.dExtra, 0.035, { segments: 2, smoothness: 2.3, flatAxes: ['x'] }),
            matStrata
        );
        sMesh.position.set(0, L.cliffH * st.yFrac, L.coreZ + 0.01);
        animGroup.add(sMesh);
    }

    const monoLeftGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [-0.04, 0.25, 0], b: [0.02, L.cliffH * 0.86, -0.04], r: [0.32, 0.26] },
        { op: 'add', a: [0.08, 0.35, 0.06], b: [0.04, L.cliffH * 0.52, 0.08], r: [0.24, 0.20] },
        { op: 'sub', pos: [0.06, L.cliffH * 0.64, 0.22], r: 0.16 }
    ], { resolution: 16, blend: 0.12, noiseAmp: 0.025, noiseFreq: 3.2, seed: 11 })), 0.15, 0.5);
    const monoLeft = markNamedPart(makeMesh('cliff_face_monolith_l', monoLeftGeo, matStone));
    monoLeft.position.set(-0.56, 0.02, L.frontFaceZ - 0.04);
    animGroup.add(monoLeft);

    const monoCenterGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [0.0, 0.22, 0.02], b: [-0.04, L.cliffH * 0.88, -0.02], r: [0.34, 0.27] },
        { op: 'add', a: [-0.08, 0.18, 0.10], b: [0.06, L.cliffH * 0.42, 0.12], r: [0.25, 0.22] },
        { op: 'sub', pos: [-0.06, L.cliffH * 0.58, 0.25], r: 0.17 }
    ], { resolution: 16, blend: 0.13, noiseAmp: 0.028, noiseFreq: 3.0, seed: 23 })), 0.15, 0.5);
    const monoCenter = markNamedPart(makeMesh('cliff_face_monolith_c', monoCenterGeo, matStone));
    monoCenter.position.set(0.02, 0.02, L.frontFaceZ - 0.02);
    animGroup.add(monoCenter);

    const monoRightGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', a: [0.02, 0.24, 0], b: [-0.04, L.cliffH * 0.84, -0.04], r: [0.31, 0.25] },
        { op: 'add', a: [-0.05, 0.30, 0.08], b: [0.04, L.cliffH * 0.62, 0.06], r: [0.22, 0.20] },
        { op: 'sub', pos: [-0.04, L.cliffH * 0.36, 0.22], r: 0.15 }
    ], { resolution: 16, blend: 0.12, noiseAmp: 0.026, noiseFreq: 3.1, seed: 37 })), 0.15, 0.5);
    const monoRight = markNamedPart(makeMesh('cliff_face_monolith_r', monoRightGeo, matStone));
    monoRight.position.set(0.58, 0.02, L.frontFaceZ - 0.05);
    animGroup.add(monoRight);

    const rearRibGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.46, L.cliffH * 0.88, 0.24, 0.05, { segments: 2, smoothness: 2.2, taper: 0.84 })), 0.14, 0.5);
    for (const [idx, rx] of [[-0.52], [0.46]].entries()) {
        const rib = makeMesh(`cliff_rear_buttress_${idx + 1}`, rearRibGeo, matStrata);
        rib.position.set(rx[0], L.cliffH * 0.44, L.rearFaceZ - 0.04);
        rib.rotation.y = (idx === 0 ? -1 : 1) * 0.05;
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const ledgeProfile = [
        [-0.48, -0.14],
        [-0.54, 0.08],
        [-0.18, 0.14],
        [0.34, 0.12],
        [0.52, 0.03],
        [0.44, -0.16],
        [0.02, -0.22]
    ];
    const midLedgeGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeBeveledExtrude(ledgeProfile, L.ledgeD, 0.035, { axis: 'z', cornerRadius: 0.03, bevelSegments: 2 })),
        0.16, 0.5
    );
    const midLedge = markNamedPart(makeMesh('cliff_mid_ledge', midLedgeGeo, matStone));
    midLedge.position.set(-0.14, L.midLedgeY, L.frontFaceZ + L.ledgeD * 0.32);
    animGroup.add(midLedge);

    const corbelGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.68, 0.34, L.ledgeD * 0.72, 0.04, { segments: 2, smoothness: 2.2, taper: 1.24 })), 0.12, 0.5);
    const midCorbel = makeMesh('cliff_mid_corbel', corbelGeo, matStrata);
    midCorbel.position.set(-0.14, L.midLedgeY - 0.24, L.frontFaceZ + L.ledgeD * 0.18);
    animGroup.add(midCorbel);

    const baseRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24, { wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.35, scaleY: 0.72, scaleZ: 1.05, seed: 41 })), 0.14, 0.5);
    for (const [bi, bx, bz, rotY] of [
        [1, -0.58, L.frontFaceZ + 0.18, 0.3],
        [2, 0.62, L.frontFaceZ + 0.14, -0.4]
    ]) {
        const bRock = makeMesh(`cliff_base_plinth_rock_${bi}`, baseRockGeo, matStrata);
        bRock.position.set(bx, 0.15, bz);
        bRock.rotation.y = rotY;
        animGroup.add(bRock);
    }
    baseRockGeo.dispose();

    const mossPadGeo = makeSmoothBlob(0.22, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.45, scaleY: 0.38, scaleZ: 1.05, seed: 53 });
    for (const [mi, mx, my, mz] of [
        [1, -0.24, L.midLedgeY + 0.13, L.frontFaceZ + L.ledgeD * 0.42],
        [2, 0.44, L.cliffH + L.turfH - 0.01, L.coreZ + 0.08]
    ]) {
        const mPad = makeMesh(`cliff_moss_pad_${mi}`, mossPadGeo, matTurf);
        mPad.position.set(mx, my, mz);
        animGroup.add(mPad);
    }
    mossPadGeo.dispose();

    const topStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.14, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.42, scaleZ: 1.1, seed: 67 })), 0.14, 0.5);
    for (const [si, sx, sz, sRot] of [
        [1, -0.12, L.coreZ + 0.08, 0.2],
        [2, 0.24, L.coreZ - 0.12, -0.5],
        [3, 0.62, L.coreZ + 0.04, 0.8]
    ]) {
        const tStone = makeMesh(`cliff_top_stone_${si}`, topStoneGeo, matStrata);
        tStone.position.set(sx, L.cliffH + L.turfH - 0.01, sz);
        tStone.rotation.y = sRot;
        animGroup.add(tStone);
    }
    topStoneGeo.dispose();

    if (hasOverhangLedge) {
        const browGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', a: [-0.42, 0.0, 0.0], b: [0.46, 0.06, 0.04], r: [0.24, 0.28] },
            { op: 'add', a: [0.10, -0.06, 0.16], b: [0.40, 0.02, 0.18], r: [0.20, 0.22] },
            { op: 'sub', pos: [-0.08, -0.20, 0.22], r: 0.16 }
        ], { resolution: 16, blend: 0.12, noiseAmp: 0.024, noiseFreq: 3.4, seed: 79 })), 0.16, 0.5);
        const overhangBrow = markNamedPart(makeMesh('cliff_overhang_brow', browGeo, matStone));
        overhangBrow.position.set(0.14, L.overhangY, L.frontFaceZ + L.ledgeD * 0.34);
        animGroup.add(overhangBrow);

        const browTurf = makeMesh(
            'cliff_overhang_turf',
            makeSmoothBlob(0.28, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.85, scaleY: 0.34, scaleZ: 1.05, seed: 83 }),
            matTurf
        );
        browTurf.position.set(0.16, L.overhangY + 0.24, L.frontFaceZ + L.ledgeD * 0.32);
        animGroup.add(browTurf);

        const holdGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.28, 0.11, 0.24, 0.025, { segments: 2, smoothness: 2.2 })), 0.16, 0.5);
        for (const [hi, hx, hy] of [
            [1, -0.44, L.cliffH * 0.26],
            [2, 0.18, L.cliffH * 0.58],
            [3, -0.28, L.cliffH * 0.72]
        ]) {
            const hold = makeMesh(`cliff_foothold_${hi}`, holdGeo, matStrata);
            hold.position.set(hx, hy, L.frontFaceZ + 0.16);
            hold.rotation.z = (hi % 2 === 0 ? 1 : -1) * 0.06;
            animGroup.add(hold);
        }
        holdGeo.dispose();

        const talusGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.20, { wSeg: 9, hSeg: 7, amp: 0.18, scaleX: 1.2, scaleY: 0.85, scaleZ: 1.15, seed: 97 })), 0.15, 0.5);
        for (const [ti, tx, tz, sc] of [
            [1, -0.18, L.frontFaceZ + 0.34, 1.05],
            [2, 0.32, L.frontFaceZ + 0.30, 0.88],
            [3, -0.36, L.rearFaceZ - 0.16, 0.92],
            [4, 0.54, L.rearFaceZ - 0.14, 0.82]
        ]) {
            const talus = makeMesh(`cliff_talus_boulder_${ti}`, talusGeo, matStone);
            talus.position.set(tx, 0.15 * sc, tz);
            talus.scale.setScalar(sc);
            talus.rotation.set(0, rand() * Math.PI, (rand() - 0.5) * 0.12);
            animGroup.add(talus);
        }
        talusGeo.dispose();

        const pitonSpikeGeo = makeRoundedBox(0.036, 0.036, 0.16, 0.008, 1, 2.4);
        const pitonRingGeo = makeLatheProfile([
            [0, -0.014], [0.044, -0.014], [0.052, 0], [0.044, 0.014], [0, 0.014]
        ], 10);
        for (const [pi, px, py] of [
            [1, 0.34, L.cliffH * 0.62],
            [2, -0.12, L.cliffH * 0.76]
        ]) {
            const spike = makeMesh(`cliff_piton_spike_${pi}`, pitonSpikeGeo, matIron);
            spike.position.set(px, py, L.frontFaceZ + 0.15);
            const ring = makeMesh(`cliff_piton_ring_${pi}`, pitonRingGeo, matIron);
            ring.position.set(px, py - 0.03, L.frontFaceZ + 0.22);
            ring.rotation.x = Math.PI * 0.5;
            animGroup.add(spike, ring);
        }
        pitonSpikeGeo.dispose();
        pitonRingGeo.dispose();
    }

    if (foliageAndCrystals) {
        const shrubX = -0.46;
        const shrubY = L.cliffH + L.turfH - 0.04;
        const shrubZ = L.coreZ + 0.08;
        const trunkPts = [
            [shrubX, shrubY - 0.04, shrubZ],
            [shrubX - 0.04, shrubY + 0.20, shrubZ + 0.04],
            [shrubX + 0.05, shrubY + 0.42, shrubZ + 0.08]
        ];
        const shrubTrunk = markNamedPart(makeMesh(
            'cliff_shrub_trunk',
            makeTaperedTube(trunkPts, [0.085, 0.058, 0.036], 10, 8),
            matBark
        ));
        animGroup.add(shrubTrunk);

        const puffSpecs = [
            { name: 'cliff_shrub_canopy_1', dx: 0.04, dy: 0.52, dz: 0.08, rCanopy: 0.26, sx: 1.25, sy: 0.78, sz: 1.15 },
            { name: 'cliff_shrub_canopy_2', dx: -0.14, dy: 0.42, dz: 0.04, rCanopy: 0.21, sx: 1.18, sy: 0.80, sz: 1.10 },
            { name: 'cliff_shrub_canopy_3', dx: 0.18, dy: 0.38, dz: 0.12, rCanopy: 0.19, sx: 1.15, sy: 0.76, sz: 1.08 }
        ];
        for (const pf of puffSpecs) {
            const pMesh = makeMesh(
                pf.name,
                makeSmoothBlob(pf.rCanopy, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: 109 }),
                matFoliage
            );
            pMesh.position.set(shrubX + pf.dx, shrubY + pf.dy, shrubZ + pf.dz);
            animGroup.add(pMesh);
        }

        const vineConfigs = [
            { name: 'cliff_vine_1', x: -0.34, yTop: L.cliffH + 0.04, len: L.cliffH * 0.42, zBase: L.frontFaceZ + 0.14 },
            { name: 'cliff_vine_2', x: -0.22, yTop: L.cliffH + 0.02, len: L.cliffH * 0.32, zBase: L.frontFaceZ + 0.18 },
            { name: 'cliff_vine_3', x: 0.52, yTop: L.cliffH + 0.03, len: L.cliffH * 0.28, zBase: L.frontFaceZ + 0.12 }
        ];
        for (const vn of vineConfigs) {
            const vPts = [
                [vn.x, vn.yTop, vn.zBase - 0.10],
                [vn.x + 0.03, vn.yTop - vn.len * 0.35, vn.zBase + 0.04],
                [vn.x - 0.02, vn.yTop - vn.len * 0.72, vn.zBase + 0.06],
                [vn.x + 0.02, vn.yTop - vn.len, vn.zBase + 0.02]
            ];
            const vine = makeMesh(vn.name, makeTaperedTube(vPts, [0.036, 0.030, 0.022, 0.012], 12, 6), matFoliage);
            animGroup.add(vine);
        }

        const cryX = 0.44;
        const cryY = L.midLedgeY + 0.04;
        const cryZ = L.frontFaceZ + 0.16;
        const crystalSpecs = [
            { name: 'cliff_crystal_main', dx: 0.0, dy: 0.0, dz: 0.02, h: 0.38, rCrystal: 0.068, rx: 0.32, rz: -0.18 },
            { name: 'cliff_crystal_l', dx: -0.09, dy: -0.02, dz: 0.0, h: 0.27, rCrystal: 0.052, rx: 0.24, rz: 0.28 },
            { name: 'cliff_crystal_r', dx: 0.10, dy: -0.03, dz: 0.01, h: 0.24, rCrystal: 0.048, rx: 0.38, rz: -0.36 },
            { name: 'cliff_crystal_top', dx: 0.02, dy: 0.04, dz: -0.04, h: 0.22, rCrystal: 0.042, rx: 0.14, rz: -0.06 }
        ];
        for (const cr of crystalSpecs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [cr.rCrystal * 0.85, 0.02],
                [cr.rCrystal, cr.h * 0.64],
                [cr.rCrystal * 0.55, cr.h * 0.86],
                [0, cr.h]
            ], 6)), 0.18, 0.45);
            const cMesh = markNamedPart(makeMesh(cr.name, cGeo, matCrystal));
            cMesh.position.set(cryX + cr.dx, cryY + cr.dy, cryZ + cr.dz);
            cMesh.rotation.set(cr.rx, 0.4, cr.rz);
            animGroup.add(cMesh);
        }

        const plaqueMesh = markNamedPart(makeMesh(
            'cliff_wayfinder_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.44, 0.14, 0.03, { segments: 2, smoothness: 2.35, taper: 0.92 })),
            matStrata
        ));
        plaqueMesh.position.set(-0.58, 0.34, L.frontFaceZ + 0.24);
        plaqueMesh.rotation.y = 0.14;
        animGroup.add(plaqueMesh);

        const wayfinderDecalMat = makeCanvasDecal('mat_cliff_wayfinder_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = pal.plaqueBg;
            ctx2d.beginPath();
            ctx2d.roundRect(24, 24, w - 48, h - 48, 36);
            ctx2d.fill();
            ctx2d.strokeStyle = '#E6C26B';
            ctx2d.lineWidth = 14;
            ctx2d.stroke();

            ctx2d.strokeStyle = crystalHex;
            ctx2d.lineWidth = 18;
            ctx2d.lineCap = 'round';
            ctx2d.lineJoin = 'round';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.22);
            ctx2d.lineTo(w * 0.26, h * 0.68);
            ctx2d.lineTo(w * 0.74, h * 0.68);
            ctx2d.closePath();
            ctx2d.stroke();

            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TRAIL 01', w * 0.5, h * 0.82, w * 0.76);
        }, {
            width: 512,
            height: 512,
            roughness: 0.42,
            metalness: 0.12,
            dayEmissive: crystalHex,
            dayEmissiveIntensity: 0.08,
            nightEmissive: crystalHex,
            nightEmissiveIntensity: 0.85,
            nightUseAccent: true
        });
        mountSurfaceDecal('cliff_wayfinder_emblem', plaqueMesh, wayfinderDecalMat, [0.26, 0.32], {
            face: '+z',
            surfaceOffset: 0.005,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.cliffH + L.turfH - 0.02, L.coreZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, 0, L.frontFaceZ + L.ledgeD * 0.55], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(cliffCore, { name: 'col_cliff_core', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(midLedge, { name: 'col_cliff_ledge', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}