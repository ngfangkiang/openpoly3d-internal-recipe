// Asset: modular_snow_drift_bank | Pack: modular_terrain | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (2.0m Grid-Locked Terrain Bank) | Rig: static_diorama
// Features: Wind-carved snow cornice, permafrost boulders, glacier crystals, alpine trail marker

export const meta = {
    id: 'modular_snow_drift_bank',
    name: 'Modular Snow Drift Bank',
    pack: 'modular_terrain',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'terrain_bank', 'snow_cover', 'night_marker'],
    sceneTags: ['snow', 'drift', 'bank', 'modular', 'terrain', 'arctic', 'winter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_powder', options: ['alpine_powder', 'glacier_cobalt', 'twilight_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        driftHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.52, max: 1.04, step: 0.13 },
        bankProfile: { type: 'select', group: 'structure', default: 'swept_cornice', options: ['swept_cornice', 'terraced_ledge', 'rock_cut'] },
        hasTrailMarker: { type: 'boolean', group: 'structure', default: true },
        hasIceOutcrops: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Alpine Trail Drift',
            values: { colorway: 'alpine_powder', accentColor: '', driftHeight: 0.78, bankProfile: 'swept_cornice', hasTrailMarker: true, hasIceOutcrops: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Snowbank',
            values: { colorway: 'alpine_powder', accentColor: '', driftHeight: 0.52, bankProfile: 'swept_cornice', hasTrailMarker: false, hasIceOutcrops: false, nightMode: false }
        },
        grand_max: {
            label: 'High Glacier Terrace',
            values: { colorway: 'glacier_cobalt', accentColor: '', driftHeight: 1.04, bankProfile: 'terraced_ledge', hasTrailMarker: true, hasIceOutcrops: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Frost Pass',
            values: { colorway: 'twilight_frost', accentColor: '#FF9E2C', driftHeight: 0.78, bankProfile: 'rock_cut', hasTrailMarker: true, hasIceOutcrops: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Glacier Rock Cut',
            values: { colorway: 'glacier_cobalt', accentColor: '#00E5FF', driftHeight: 0.91, bankProfile: 'rock_cut', hasTrailMarker: false, hasIceOutcrops: true, nightMode: false }
        }
    },
    relatedAssets: ['modular_snow_drift_corner', 'arctic_pine_snow_cluster', 'wooden_alpine_snow_bridge', 'frost_lantern_trail_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeImplicitBlob, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_powder', 'glacier_cobalt', 'twilight_frost'], 'alpine_powder');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const driftHeight = clamp(options.driftHeight, 0.52, 1.04, 0.78);
    const bankProfile = pick(options.bankProfile, ['swept_cornice', 'terraced_ledge', 'rock_cut'], 'swept_cornice');
    const hasTrailMarker = options.hasTrailMarker !== undefined ? Boolean(options.hasTrailMarker) : true;
    const hasIceOutcrops = options.hasIceOutcrops !== undefined ? Boolean(options.hasIceOutcrops) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, driftHeight, bankProfile, hasTrailMarker, hasIceOutcrops, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway,
        season: 'winter'
    });

    const PALETTES = {
        alpine_powder: {
            snow: '#EEF5FB', crust: '#D5E7F6', rock: '#687382', rockDark: '#4D5563',
            ice: '#8FD3F4', wood: '#7D5432', pine: '#2E6F40', brass: '#D4A24C', glow: '#FF9E2C'
        },
        glacier_cobalt: {
            snow: '#E6F2FC', crust: '#BBDDF6', rock: '#58677B', rockDark: '#3E4B5C',
            ice: '#68C5F2', wood: '#6A4930', pine: '#266144', brass: '#C99B4E', glow: '#00E5FF'
        },
        twilight_frost: {
            snow: '#E2E9F7', crust: '#C0CEE8', rock: '#5A6075', rockDark: '#3E4354',
            ice: '#88BCEF', wood: '#6E482E', pine: '#2A5C48', brass: '#D8A852', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_powder;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        tileW: 2.0,
        tileD: 2.0,
        baseH: 0.22,
        snowBedH: 0.065,
        driftH: driftHeight,
        totalH: 0.22 + 0.065 + driftHeight,
        bankExtrudeW: 1.94,
        bankBevel: 0.026,
        rPost: 0.052,
        postH: 0.96,
        smooth: roleProfile.smoothness || 2.45
    });

    const aoRange = [0, L.totalH];
    const matSnow = makeMat('mat_snow_powder', 'primary_surface', {
        color: pal.snow, roughness: 0.78, metalness: 0.02, aoMode: 'cool', aoYRange: aoRange
    });
    const matSnowCrust = makeMat('mat_snow_crust', 'secondary_trim', {
        color: pal.crust, roughness: 0.62, metalness: 0.04, aoMode: 'cool', aoYRange: aoRange
    });
    const matRock = makeMat('mat_frost_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoMode: 'cool', aoYRange: aoRange
    });
    const matRockDark = makeMat('mat_frost_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.90, metalness: 0.03, microKind: 'stone', aoMode: 'cool', aoYRange: aoRange
    });
    const matIceGlaze = makeMat('mat_ice_glaze', 'glass_clear', {
        color: pal.ice, roughness: 0.14, metalness: 0.14, clearcoat: 0.72, clearcoatRoughness: 0.10, aoMode: 'cool'
    });
    const matTimber = makeMat('mat_trail_timber', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matPine = makeMat('mat_alpine_pine', 'primary_surface', {
        color: pal.pine, roughness: 0.82, metalness: 0.02, aoMode: 'cool'
    });
    const matBrass = makeMat('mat_trail_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_powder;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snow_powder) matByName.mat_snow_powder.color.set(p.snow);
        if (matByName.mat_snow_crust) matByName.mat_snow_crust.color.set(p.crust);
        if (matByName.mat_frost_rock) matByName.mat_frost_rock.color.set(p.rock);
        if (matByName.mat_frost_rock_dark) matByName.mat_frost_rock_dark.color.set(p.rockDark);
        if (matByName.mat_ice_glaze) matByName.mat_ice_glaze.color.set(p.ice);
        if (matByName.mat_trail_timber) matByName.mat_trail_timber.color.set(p.wood);
        if (matByName.mat_alpine_pine) matByName.mat_alpine_pine.color.set(p.pine);
        if (matByName.mat_trail_brass) matByName.mat_trail_brass.color.set(p.brass);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary 2.000m x 2.000m Grid-Locked Permafrost Plinth & Snow Bed
    const baseSlab = markNamedPart(makeMesh(
        'terrain_base_slab',
        makeRoundedBox(L.tileW, L.baseH, L.tileD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matRockDark
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const snowBedY = L.baseH + L.snowBedH * 0.5 - 0.012;
    const snowBed = markNamedPart(makeMesh(
        'snow_carpet_bed',
        makeRoundedBox(L.tileW - 0.008, L.snowBedH, L.tileD - 0.008, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matSnow
    ));
    snowBed.position.set(0, snowBedY, 0);
    animGroup.add(snowBed);

    const deckY = L.baseH + L.snowBedH - 0.012;

    // 2. Primary Sculpted Snow Drift Bank Core (Extruded along X for Seamless Left/Right Tiling)
    let bankPts;
    if (bankProfile === 'terraced_ledge') {
        bankPts = [
            [-0.90, -0.02],
            [-0.88, L.driftH * 0.84],
            [-0.64, L.driftH],
            [-0.30, L.driftH * 0.96],
            [-0.22, L.driftH * 0.56],
            [0.10, L.driftH * 0.52],
            [0.24, L.driftH * 0.26],
            [0.46, 0.04],
            [0.52, -0.02]
        ];
    } else if (bankProfile === 'rock_cut') {
        bankPts = [
            [-0.90, -0.02],
            [-0.86, L.driftH * 0.90],
            [-0.56, L.driftH],
            [-0.26, L.driftH * 0.88],
            [-0.20, L.driftH * 0.34],
            [0.06, L.driftH * 0.24],
            [0.34, 0.05],
            [0.42, -0.02]
        ];
    } else {
        bankPts = [
            [-0.90, -0.02],
            [-0.86, L.driftH * 0.72],
            [-0.62, L.driftH * 0.98],
            [-0.34, L.driftH],
            [-0.08, L.driftH * 0.88],
            [-0.14, L.driftH * 0.56],
            [0.14, L.driftH * 0.30],
            [0.44, 0.06],
            [0.54, -0.02]
        ];
    }
    const bankGeo = makeBeveledExtrude(bankPts, L.bankExtrudeW, L.bankBevel, {
        axis: 'x', cornerRadius: 0.045, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
    });
    const bankMesh = markNamedPart(makeMesh('snow_drift_bank_core', bankGeo, matSnow));
    bankMesh.position.set(0, deckY - 0.015, 0);
    animGroup.add(bankMesh);
    bankGeo.dispose();

    // Secondary wind-packed cornice crust cap along the upper ridge
    const crustPts = [
        [-0.78, L.driftH * 0.68],
        [-0.58, L.driftH * 0.99],
        [-0.28, L.driftH * 1.02],
        [-0.05, L.driftH * 0.88],
        [-0.18, L.driftH * 0.74],
        [-0.62, L.driftH * 0.68]
    ];
    const crustGeo = makeBeveledExtrude(crustPts, 1.66, 0.020, {
        axis: 'x', cornerRadius: 0.03, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    });
    const crustCap = markNamedPart(makeMesh('snow_cornice_crust', crustGeo, matSnowCrust));
    crustCap.position.set(0.04, deckY - 0.01, 0);
    animGroup.add(crustCap);
    crustGeo.dispose();

    // 3. Secondary Organic Vinyl-Chibi Snow Drift Pillows (Front, Crest & Back-3/4 Polish)
    const pillowDefs = [
        { name: 'drift_pillow_crest_l', pos: [-0.46, deckY + L.driftH * 0.76, -0.46], r: 0.30, sx: 1.55, sy: 0.62, sz: 1.08, ry: 0.14, mat: matSnow },
        { name: 'drift_pillow_crest_r', pos: [0.42, deckY + L.driftH * 0.70, -0.42], r: 0.28, sx: 1.48, sy: 0.58, sz: 1.05, ry: -0.18, mat: matSnowCrust },
        { name: 'drift_pillow_toe_l', pos: [-0.52, deckY + 0.10, 0.24], r: 0.24, sx: 1.45, sy: 0.52, sz: 1.15, ry: 0.22, mat: matSnow },
        { name: 'drift_pillow_toe_r', pos: [0.32, deckY + 0.09, 0.34], r: 0.22, sx: 1.38, sy: 0.48, sz: 1.08, ry: -0.25, mat: matSnowCrust },
        { name: 'drift_pillow_rear', pos: [0.06, deckY + L.driftH * 0.34, -0.74], r: 0.24, sx: 1.85, sy: 0.66, sz: 0.72, ry: 0.05, mat: matSnow }
    ];
    for (let i = 0; i < pillowDefs.length; i++) {
        const pd = pillowDefs[i];
        const pGeo = makeSmoothBlob(pd.r, {
            wSeg: 12, hSeg: 9, amp: 0.10, freq: 1.6,
            scaleX: pd.sx, scaleY: pd.sy, scaleZ: pd.sz, seed: 31 + i * 17
        });
        const pMesh = makeMesh(pd.name, pGeo, pd.mat);
        pMesh.position.set(pd.pos[0], pd.pos[1], pd.pos[2]);
        pMesh.rotation.y = pd.ry;
        animGroup.add(pMesh);
    }

    // 4. Wind-Carved Sastrugi Snow Ripples (Top-Down & Front Slope Flow)
    const rippleSpecs = [
        { name: 'snow_ripple_front_1', pts: [[-0.68, deckY + 0.015, 0.54], [-0.22, deckY + 0.045, 0.46], [0.26, deckY + 0.025, 0.60]], r: [0.022, 0.048, 0.018] },
        { name: 'snow_ripple_front_2', pts: [[-0.18, deckY + 0.015, 0.74], [0.28, deckY + 0.040, 0.68], [0.72, deckY + 0.018, 0.76]], r: [0.018, 0.042, 0.016] },
        { name: 'snow_ripple_rear_1', pts: [[-0.72, deckY + L.driftH * 0.42, -0.78], [-0.12, deckY + L.driftH * 0.52, -0.82], [0.64, deckY + L.driftH * 0.38, -0.76]], r: [0.024, 0.046, 0.020] }
    ];
    for (const rs of rippleSpecs) {
        const rGeo = makeTaperedTube(rs.pts, rs.r, 12, 8, { profile: 'd_trim', aspect: 0.55, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(rs.name, rGeo, matSnowCrust));
    }

    // 5. Frozen Meltwater Ice Glaze Patches (Guarantees High Specular Contrast in All Presets)
    const glazeDefs = [
        { name: 'ice_glaze_front_l', pos: [-0.22, deckY + 0.008, 0.62], r: 0.24, sx: 1.45, sy: 0.14, sz: 0.92, ry: 0.32 },
        { name: 'ice_glaze_front_r', pos: [0.56, deckY + 0.008, 0.66], r: 0.16, sx: 1.25, sy: 0.14, sz: 0.85, ry: -0.44 }
    ];
    for (let i = 0; i < glazeDefs.length; i++) {
        const gd = glazeDefs[i];
        const gGeo = makeSmoothBlob(gd.r, {
            wSeg: 10, hSeg: 6, amp: 0.08, scaleX: gd.sx, scaleY: gd.sy, scaleZ: gd.sz, seed: 83 + i * 11
        });
        const gMesh = makeMesh(gd.name, gGeo, matIceGlaze);
        gMesh.position.set(gd.pos[0], gd.pos[1], gd.pos[2]);
        gMesh.rotation.y = gd.ry;
        animGroup.add(gMesh);
    }

    // 6. Chiseled Permafrost Granite Boulders & Rear Strata Buttresses
    const boulderMainGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.04, 0], r: [0.28, 0.22, 0.24] },
        { op: 'add', pos: [-0.14, -0.02, 0.08], r: [0.18, 0.15, 0.16] },
        { op: 'add', pos: [0.15, 0.02, -0.06], r: [0.17, 0.16, 0.15] },
        { op: 'sub', pos: [0.05, 0.16, 0.14], r: 0.09 }
    ], { resolution: 14, blend: 0.06, noiseAmp: 0.025, seed: 19 })));
    const boulderMain = markNamedPart(makeMesh('frost_boulder_main', boulderMainGeo, matRock));
    boulderMain.position.set(-0.56, deckY + 0.16, -0.02);
    boulderMain.rotation.set(0.04, 0.42, -0.05);
    animGroup.add(boulderMain);

    const boulderCapGeo = makeSmoothBlob(0.18, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.45, scaleY: 0.44, scaleZ: 1.15, seed: 47 });
    const boulderCap = makeMesh('frost_boulder_snow_cap', boulderCapGeo, matSnow);
    boulderCap.position.set(-0.56, deckY + 0.34, -0.04);
    boulderCap.rotation.y = 0.35;
    animGroup.add(boulderCap);

    const rearButtressDefs = [
        { name: 'rear_granite_buttress_l', pos: [-0.52, deckY + 0.18, -0.78], w: 0.46, h: 0.38, d: 0.22, rz: 0.06 },
        { name: 'rear_granite_buttress_r', pos: [0.48, deckY + 0.16, -0.78], w: 0.42, h: 0.34, d: 0.20, rz: -0.05 }
    ];
    for (const rb of rearButtressDefs) {
        const rbGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(rb.w, rb.h, rb.d, 0.04, 1, 2.3, 0.84)));
        const rbMesh = makeMesh(rb.name, rbGeo, matRock);
        rbMesh.position.set(rb.pos[0], rb.pos[1], rb.pos[2]);
        rbMesh.rotation.z = rb.rz;
        animGroup.add(rbMesh);
    }

    if (bankProfile === 'rock_cut') {
        const cutCliffGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(1.18, L.driftH * 0.72, 0.26, 0.045, 1, 2.35, 0.88)));
        const cutCliff = markNamedPart(makeMesh('rock_cut_cliff_face', cutCliffGeo, matRock));
        cutCliff.position.set(0.08, deckY + L.driftH * 0.34, -0.22);
        animGroup.add(cutCliff);
    }

    // 7. Optional Faceted Glacier Ice Crystal Outcrops & Cornice Icicles
    if (hasIceOutcrops) {
        const crystalDefs = [
            { name: 'ice_spire_1', pos: [-0.26, deckY + 0.14, 0.08], h: 0.40, rIce: 0.082, rx: 0.18, rz: -0.20 },
            { name: 'ice_spire_2', pos: [-0.14, deckY + 0.10, 0.16], h: 0.28, rIce: 0.062, rx: 0.26, rz: -0.34 },
            { name: 'ice_spire_3', pos: [0.68, deckY + 0.24, -0.26], h: 0.36, rIce: 0.074, rx: -0.14, rz: 0.24 },
            { name: 'ice_spire_4', pos: [0.58, deckY + 0.18, -0.16], h: 0.24, rIce: 0.055, rx: 0.16, rz: 0.30 }
        ];
        for (const cd of crystalDefs) {
            const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
                [0, 0],
                [cd.rIce * 0.88, 0.02],
                [cd.rIce, cd.h * 0.42],
                [cd.rIce * 0.68, cd.h * 0.78],
                [0, cd.h]
            ], 6)));
            const cMesh = markNamedPart(makeMesh(cd.name, cGeo, matIceGlaze));
            cMesh.position.set(cd.pos[0], cd.pos[1], cd.pos[2]);
            cMesh.rotation.set(cd.rx, rand() * Math.PI * 2, cd.rz);
            animGroup.add(cMesh);
        }

        const icicleY = deckY + L.driftH * 0.76;
        for (const [ii, ix] of [-0.36, 0.02, 0.34].entries()) {
            const icLen = 0.15 + (ii % 2) * 0.045;
            const icGeo = makeFaceted(makeLatheProfile([
                [0, 0],
                [0.012, icLen * 0.35],
                [0.028, icLen * 0.86],
                [0, icLen]
            ], 6));
            const icMesh = makeMesh(`cornice_icicle_${ii + 1}`, icGeo, matIceGlaze);
            icMesh.position.set(ix, icicleY - icLen + 0.03, -0.10);
            animGroup.add(icMesh);
        }
    }

    // 8. Optional Asymmetric Alpine Trail Marker, Hanging Lantern, Snow Fence & Frosted Pine Sapling
    if (hasTrailMarker) {
        const postX = 0.56, postZ = 0.38;
        const postBaseY = deckY - 0.02;
        const postGeo = makeLatheProfile([
            [0, 0],
            [L.rPost * 1.18, 0.03],
            [L.rPost, L.postH * 0.65],
            [L.rPost * 0.90, L.postH - 0.04],
            [0, L.postH]
        ], 8);
        const postMesh = markNamedPart(makeMesh('trail_marker_post', postGeo, matTimber));
        postMesh.position.set(postX, postBaseY, postZ);
        postMesh.rotation.set(0.03, 0.12, -0.04);
        animGroup.add(postMesh);

        const collarMesh = makeMesh('trail_post_snow_collar', makeSmoothBlob(0.11, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.3, scaleY: 0.58, scaleZ: 1.25, seed: 61 }), matSnow);
        collarMesh.position.set(postX, deckY + 0.03, postZ);
        animGroup.add(collarMesh);

        const signPts = [[-0.24, -0.075], [0.14, -0.075], [0.24, 0], [0.14, 0.075], [-0.24, 0.075]];
        const signGeo = makeBeveledExtrude(signPts, 0.038, 0.008, { axis: 'z', cornerRadius: 0.012 });
        const signBoard = markNamedPart(makeMesh('trail_sign_plank', signGeo, matTimber));
        signBoard.position.set(postX - 0.06, postBaseY + L.postH * 0.68, postZ + 0.048);
        signBoard.rotation.set(0, -0.18, 0.03);
        animGroup.add(signBoard);
        signGeo.dispose();

        const signDecalMat = makeCanvasDecal('mat_trail_sign_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = '#EEF5FB';
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(48, h * 0.72);
            ctx2d.lineTo(126, h * 0.24);
            ctx2d.lineTo(192, h * 0.72);
            ctx2d.closePath();
            ctx2d.stroke();
            ctx2d.font = 'bold 58px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PASS 2K', 220, h * 0.52, w - 250);
        }, { width: 512, height: 192, roughness: 0.55, metalness: 0.04 });
        mountSurfaceDecal('trail_sign_decal', signBoard, signDecalMat, [0.36, 0.11], {
            face: '+z', surfaceOffset: 0.0045, parent: animGroup
        });

        const signBracket = makeMesh('trail_sign_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.16, 0.11, 0.012, 1, 2.5)), matBrass);
        signBracket.position.set(postX, postBaseY + L.postH * 0.68, postZ);
        animGroup.add(signBracket);

        const armStart = [postX, postBaseY + L.postH * 0.88, postZ];
        const armTip = [postX - 0.22, postBaseY + L.postH * 0.90, postZ + 0.14];
        makeStrutBetween('lantern_bracket_arm', armStart, armTip, 0.016, matBrass, { parent: animGroup, embed: 0.025 });
        makeStrutBetween('lantern_bracket_brace', [postX, postBaseY + L.postH * 0.76, postZ], [postX - 0.13, postBaseY + L.postH * 0.88, postZ + 0.08], 0.012, matBrass, { parent: animGroup, embed: 0.02 });

        const lanX = armTip[0], lanTopY = armTip[1] - 0.05, lanZ = armTip[2];
        makeStrutBetween('lantern_hang_link', armTip, [lanX, lanTopY, lanZ], 0.010, matBrass, { parent: animGroup, embed: 0.014 });

        const lanCap = markNamedPart(makeMesh('trail_lantern_cap', makeLatheProfile([
            [0, 0], [0.082, 0.012], [0.058, 0.052], [0.020, 0.080], [0, 0.088]
        ], 8), matBrass));
        lanCap.position.set(lanX, lanTopY - 0.068, lanZ);
        animGroup.add(lanCap);

        const lanCore = markNamedPart(makeMesh('trail_lantern_core', makeLatheProfile([
            [0, 0], [0.050, 0.012], [0.056, 0.070], [0.048, 0.118], [0, 0.128]
        ], 8), matGlow, false));
        lanCore.position.set(lanX, lanTopY - 0.188, lanZ);
        animGroup.add(lanCore);

        const lanBase = makeMesh('trail_lantern_base', makeLatheProfile([
            [0, 0], [0.042, 0.010], [0.068, 0.028], [0.062, 0.042], [0, 0.045]
        ], 8), matBrass);
        lanBase.position.set(lanX, lanTopY - 0.222, lanZ);
        animGroup.add(lanBase);

        for (const [si, ang] of [0, Math.PI * 0.66, Math.PI * 1.33].entries()) {
            const gx = lanX + Math.cos(ang) * 0.062;
            const gz = lanZ + Math.sin(ang) * 0.062;
            makeStrutBetween(`lantern_guard_${si + 1}`, [gx, lanTopY - 0.062, gz], [gx, lanTopY - 0.195, gz], 0.007, matBrass, { parent: animGroup, embed: 0.012 });
        }

        // Upper-Left Timber Snow Fence (Balances Silhouette on Crest & Back-3/4)
        const fenceBaseY = deckY + L.driftH * 0.84;
        const fPosts = [[-0.64, -0.58], [-0.24, -0.62]];
        for (const [fi, fp] of fPosts.entries()) {
            const fPost = makeMesh(`snow_fence_post_${fi + 1}`, makeRoundedBox(0.068, 0.42, 0.068, 0.012, 1, 2.5), matTimber);
            fPost.position.set(fp[0], fenceBaseY + 0.12, fp[1]);
            fPost.rotation.set(0.06, 0.08, fi === 0 ? 0.05 : -0.04);
            animGroup.add(fPost);
        }
        for (const [ri, ry] of [0.12, 0.24].entries()) {
            const rail = makeMesh(`snow_fence_rail_${ri + 1}`, makeRoundedBox(0.56, 0.056, 0.032, 0.008, 1, 2.5), matTimber);
            rail.position.set(-0.44, fenceBaseY + ry, -0.57);
            rail.rotation.y = 0.09;
            animGroup.add(rail);
        }

        // Frosted Miniature Vinyl Pine Sapling Tucked Next to the Left Boulder
        const pineX = -0.68, pineZ = 0.28;
        const pineTrunk = makeMesh('pine_sapling_trunk', makeLatheProfile([
            [0, 0], [0.052, 0.02], [0.036, 0.18], [0, 0.22]
        ], 7), matTimber);
        pineTrunk.position.set(pineX, deckY - 0.01, pineZ);
        animGroup.add(pineTrunk);

        const pineTiers = [
            { y: deckY + 0.20, r: 0.20, sy: 0.72 },
            { y: deckY + 0.34, r: 0.15, sy: 0.78 },
            { y: deckY + 0.46, r: 0.10, sy: 0.86 }
        ];
        for (const [ti, pt] of pineTiers.entries()) {
            const bough = makeMesh(`pine_sapling_tier_${ti + 1}`, makeSmoothBlob(pt.r, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.08, scaleY: pt.sy, scaleZ: 1.05, seed: 101 + ti * 13 }), matPine);
            bough.position.set(pineX, pt.y, pineZ);
            animGroup.add(bough);
        }
        const pineSnow = makeMesh('pine_sapling_snow_cap', makeSmoothBlob(0.09, { wSeg: 9, hSeg: 6, amp: 0.10, scaleX: 1.18, scaleY: 0.56, scaleZ: 1.12, seed: 149 }), matSnow);
        pineSnow.position.set(pineX, deckY + 0.52, pineZ);
        animGroup.add(pineSnow);
    }

    // 9. Standard Sockets & Analytical Terrain Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['prop_small'] });
    addSocket('front_entry', animGroup, [0, deckY + 0.02, 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, deckY + L.driftH * 0.65, -0.34], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_terrain_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.baseH + L.snowBedH) * 0.5, 0],
        halfExtents: [L.tileW * 0.5, (L.baseH + L.snowBedH) * 0.5, L.tileD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_drift_bank',
        type: 'box',
        parentNode: animGroup,
        center: [0, deckY + L.driftH * 0.5, -0.38],
        halfExtents: [L.tileW * 0.495, L.driftH * 0.5, 0.54],
        layer: 'terrain'
    });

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