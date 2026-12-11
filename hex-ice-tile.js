// Asset: hex_ice_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'hex_ice_tile',
    name: 'Glacial Ice Hex Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness'],
    sceneTags: ['hex', 'tile', 'strategy', 'ice', 'arctic', 'glacier', 'fjord', 'snow', 'frost'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_fjord', options: ['arctic_fjord', 'aurora_glacier', 'frozen_tundra'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        spireCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasSnowPines: { type: 'boolean', group: 'structure', default: true },
        hasIceChannel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Arctic Glacial Fjord',
            values: { colorway: 'arctic_fjord', accentColor: '', elevationLevel: 2, spireCount: 4, hasSnowPines: true, hasIceChannel: true, nightMode: false }
        },
        compact_min: {
            label: 'Flat Frozen Pack Ice',
            values: { colorway: 'frozen_tundra', accentColor: '', elevationLevel: 1, spireCount: 2, hasSnowPines: false, hasIceChannel: true, nightMode: false }
        },
        grand_max: {
            label: 'Aurora Glacier Summit',
            values: { colorway: 'aurora_glacier', accentColor: '', elevationLevel: 4, spireCount: 6, hasSnowPines: true, hasIceChannel: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bioluminescent Frost Night',
            values: { colorway: 'aurora_glacier', accentColor: '#00E5FF', elevationLevel: 3, spireCount: 5, hasSnowPines: true, hasIceChannel: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Barren Permafrost Ridge',
            values: { colorway: 'frozen_tundra', accentColor: '#7CE8FF', elevationLevel: 3, spireCount: 4, hasSnowPines: false, hasIceChannel: false, nightMode: false }
        }
    },
    relatedAssets: ['hex_volcanic_tile', 'hex_forest_tile', 'arctic_ice_crystal_spire', 'nordic_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile, makeMat, makeMesh,
        makeBeveledExtrude, makeLatheProfile, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['arctic_fjord', 'aurora_glacier', 'frozen_tundra'], 'arctic_fjord');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const spireCount = clampInt(options.spireCount, 2, 6, 4);
    const hasSnowPines = options.hasSnowPines !== undefined ? Boolean(options.hasSnowPines) : true;
    const hasIceChannel = options.hasIceChannel !== undefined ? Boolean(options.hasIceChannel) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, spireCount, hasSnowPines, hasIceChannel, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        arctic_fjord: {
            bedrock: '#3B4859', rock: '#63758A', snow: '#EEF5FB', ice: '#8FD3F4',
            pine: '#2D5E52', wood: '#5A3E2B', brass: '#C9A255', glow: '#38E8FF'
        },
        aurora_glacier: {
            bedrock: '#303952', rock: '#556482', snow: '#E7F2FC', ice: '#72C6F2',
            pine: '#27595E', wood: '#4D3629', brass: '#D4B062', glow: '#00E5FF'
        },
        frozen_tundra: {
            bedrock: '#434A54', rock: '#6E7782', snow: '#E9EEF2', ice: '#9DC4D9',
            pine: '#3B5C49', wood: '#634632', brass: '#B8944B', glow: '#7CE8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_fjord;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.13;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.35,
        capDepth: 0.062,
        tierH,
        topY,
        elevationLevel,
        spireCount,
        hasSnowPines,
        hasIceChannel
    });

    const matBedrock = makeMat('mat_hex_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_hex_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.86, metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matSnow = makeMat('mat_hex_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.02, aoMode: 'cool'
    });
    const matIce = makeMat('mat_hex_ice', 'secondary_trim', {
        color: pal.ice, roughness: 0.13, metalness: 0.14,
        surfaceFinish: 'glossy', aoMode: 'cool',
        clearcoat: 0.35, clearcoatRoughness: 0.12
    });
    const matPine = makeMat('mat_hex_pine', 'primary_surface', {
        color: pal.pine, roughness: 0.84, metalness: 0.02
    });
    const matWood = makeMat('mat_hex_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02
    });
    const matBrass = makeMat('mat_hex_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.85
    });
    const matRuneCore = makeMat('mat_hex_frost_core', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.16,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_fjord;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hex_bedrock) matByName.mat_hex_bedrock.color.set(p.bedrock);
        if (matByName.mat_hex_rock) matByName.mat_hex_rock.color.set(p.rock);
        if (matByName.mat_hex_snow) matByName.mat_hex_snow.color.set(p.snow);
        if (matByName.mat_hex_ice) matByName.mat_hex_ice.color.set(p.ice);
        if (matByName.mat_hex_pine) matByName.mat_hex_pine.color.set(p.pine);
        if (matByName.mat_hex_wood) matByName.mat_hex_wood.color.set(p.wood);
        if (matByName.mat_hex_brass) matByName.mat_hex_brass.color.set(p.brass);
        if (matByName.mat_hex_frost_core) {
            matByName.mat_hex_frost_core.color.set(g);
            setDayEmissive(matByName.mat_hex_frost_core, g, 0.30);
            setNightEmissive(matByName.mat_hex_frost_core, g, 1.50);
        }
    });

    const makeHexPts = (rad) => {
        const pts = [];
        for (let i = 0; i < 6; i++) {
            const ang = i * (Math.PI / 3) + Math.PI / 6;
            pts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
        }
        return pts;
    };

    const clampHexPos = (x, z, maxApothem = 0.70) => {
        const ax = Math.abs(x);
        const az = Math.abs(z);
        const d = Math.max(ax, ax * 0.5 + az * 0.8660254);
        if (d <= maxApothem || d < 1e-6) return [x, z];
        const s = maxApothem / d;
        return [x * s, z * s];
    };

    const tierRadii = [];
    for (let lv = 1; lv < L.elevationLevel; lv++) {
        tierRadii.push(L.R * (0.76 - (lv - 1) * 0.12));
    }

    const evalSurfaceY = (x, z) => {
        const ax = Math.abs(x);
        const az = Math.abs(z);
        const apothemDist = Math.max(ax, ax * 0.5 + az * 0.8660254);
        let y = 0;
        for (let i = 0; i < tierRadii.length; i++) {
            if (apothemDist <= tierRadii[i] * 0.83) {
                y = (i + 1) * L.tierH;
            }
        }
        return y;
    };

    // Dual-strata hex base: permafrost bedrock skirt (-0.40..-0.05) + snow cap (-0.062..0.000)
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.014, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('hex_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -0.40 + L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.992), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('hex_snow_cap', capGeo, matSnow));
    capMesh.position.set(0, -L.capDepth * 0.5, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Stepped glacial rock & snow terraces
    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = tierRadii[lv - 1];
        const isTop = lv === L.elevationLevel - 1;
        const tGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeHexPts(rTier), L.tierH + 0.024, 0.014, { axis: 'y', bevelSegments: 2 })
        );
        const tMesh = markNamedPart(makeMesh(`hex_glacier_terrace_${lv}`, tGeo, isTop ? matSnow : matRock));
        tMesh.position.set(0, lv * L.tierH - (L.tierH + 0.024) * 0.5, 0);
        animGroup.add(tMesh);
        tGeo.dispose();
    }

    // Optional glossy glacial ice channel & summit ice sheet
    if (L.hasIceChannel) {
        const channelPts = [
            [-0.56, 0.22], [-0.26, 0.36], [0.10, 0.44], [0.46, 0.32],
            [0.54, 0.14], [0.22, 0.24], [-0.14, 0.20], [-0.46, 0.06]
        ];
        const channelGeo = makeBeveledExtrude(channelPts, 0.024, 0.005, { axis: 'y', bevelSegments: 1 });
        const channelMesh = markNamedPart(makeMesh('hex_ice_channel_ribbon', channelGeo, matIce));
        channelMesh.position.set(0, 0.004, 0);
        animGroup.add(channelMesh);
        channelGeo.dispose();

        const shelfGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHexPts(0.20), 0.022, 0.005, { axis: 'y', bevelSegments: 1 }));
        const [sx1, sz1] = clampHexPos(0.24, 0.18, 0.52);
        const sy1 = evalSurfaceY(sx1, sz1);
        const shelf1 = markNamedPart(makeMesh('hex_ice_shelf_summit', shelfGeo, matIce));
        shelf1.position.set(sx1, sy1 + 0.003, sz1);
        shelf1.scale.set(1.10, 1.0, 0.85);
        shelf1.rotation.y = 0.42;
        animGroup.add(shelf1);

        const [sx2, sz2] = clampHexPos(-0.42, 0.34, 0.56);
        const sy2 = evalSurfaceY(sx2, sz2);
        const shelf2 = makeMesh('hex_ice_shelf_apron', shelfGeo, matIce);
        shelf2.position.set(sx2, sy2 + 0.004, sz2);
        shelf2.scale.set(0.78, 1.0, 0.65);
        shelf2.rotation.y = -0.35;
        animGroup.add(shelf2);
        shelfGeo.dispose();

        const bankGeo = makeSmoothBlob(0.11, { wSeg: 10, hSeg: 7, amp: 0.12, scaleX: 1.55, scaleY: 0.42, scaleZ: 0.85, seed: 19 });
        for (const [bi, bx, bz, rotY] of [[1, 0.18, 0.48, 0.32], [2, -0.34, 0.46, -0.45]]) {
            const [cx, cz] = clampHexPos(bx, bz, 0.60);
            const by = evalSurfaceY(cx, cz);
            const bank = makeMesh(`hex_channel_snowbank_${bi}`, bankGeo, matSnow);
            bank.position.set(cx, by + 0.012, cz);
            bank.rotation.y = rotY;
            animGroup.add(bank);
        }
        bankGeo.dispose();
    }

    // Hero faceted glacial ice spires + secondary frost shards
    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.072, 0.018],
        [0.084, 0.068],
        [0.056, 0.185],
        [0.022, 0.275],
        [0, 0.335]
    ], 6)));
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.042, 0.012],
        [0.048, 0.045],
        [0.022, 0.125],
        [0, 0.165]
    ], 6)));

    const rSummitSafe = L.elevationLevel === 1 ? 0.38 : Math.max(0.24, tierRadii[tierRadii.length - 1] * 0.64);
    for (let i = 0; i < L.spireCount; i++) {
        const ang = (i / L.spireCount) * Math.PI * 2 + 0.55;
        const dist = rSummitSafe * (0.86 + (i % 2) * 0.14);
        const [cx, cz] = clampHexPos(Math.cos(ang) * dist, Math.sin(ang) * dist, 0.62);
        const sy = evalSurfaceY(cx, cz);
        const spire = markNamedPart(makeMesh(`hex_ice_spire_${i + 1}`, spireGeo, matIce));
        const hScale = 0.82 + (i % 3) * 0.22;
        spire.position.set(cx, sy - 0.035, cz);
        spire.scale.set(0.85 + (i % 2) * 0.18, hScale, 0.85 + (i % 2) * 0.18);
        spire.rotation.set((rand() - 0.5) * 0.26, ang, (rand() - 0.5) * 0.26);
        animGroup.add(spire);
    }

    for (let k = 0; k < 4; k++) {
        const ka = (k / 4) * Math.PI * 2 + 0.92;
        const kd = rSummitSafe * 0.92 + 0.08;
        const [kx, kz] = clampHexPos(Math.cos(ka) * kd, Math.sin(ka) * kd, 0.64);
        const ky = evalSurfaceY(kx, kz);
        const sh = makeMesh(`hex_ice_shard_${k + 1}`, shardGeo, matIce);
        sh.position.set(kx, ky - 0.028, kz);
        sh.scale.set(0.90, 0.85 + (k % 2) * 0.32, 0.90);
        sh.rotation.set(0.24, ka, -0.18);
        animGroup.add(sh);
    }
    spireGeo.dispose();
    shardGeo.dispose();

    // Matte slate boulders, perimeter scree pebbles, and organic snowdrifts
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.115, 0)));
    const boulderSpecs = [
        [-0.36, -0.32, 1.12, 0.72, 0.95],
        [0.40, -0.26, 0.98, 0.68, 1.08],
        [-0.46, 0.08, 0.88, 0.62, 0.86],
        [0.12, -0.44, 1.05, 0.70, 0.92]
    ];
    for (let b = 0; b < boulderSpecs.length; b++) {
        const [bx, bz, sx, syScale, sz] = boulderSpecs[b];
        const [cx, cz] = clampHexPos(bx, bz, 0.62);
        const baseY = evalSurfaceY(cx, cz);
        const bMesh = makeMesh(`hex_glacier_boulder_${b + 1}`, boulderGeo, b % 2 === 0 ? matRock : matBedrock);
        bMesh.position.set(cx, baseY + 0.015, cz);
        bMesh.scale.set(sx, syScale, sz);
        bMesh.rotation.set(0.12, b * 1.15, -0.08);
        animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    const driftGeo = makeSmoothBlob(0.11, { wSeg: 10, hSeg: 7, amp: 0.10, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.0, seed: 42 });
    const driftCoords = [[-0.24, -0.48], [0.46, -0.06], [-0.52, -0.14], [0.06, -0.54]];
    for (let d = 0; d < driftCoords.length; d++) {
        const [cx, cz] = clampHexPos(driftCoords[d][0], driftCoords[d][1], 0.62);
        const dy = evalSurfaceY(cx, cz);
        const drift = makeMesh(`hex_snow_drift_${d + 1}`, driftGeo, matSnow);
        drift.position.set(cx, dy + 0.010, cz);
        drift.rotation.y = d * 1.3 + 0.4;
        animGroup.add(drift);
    }
    driftGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.055, 0));
    for (let p = 0; p < 4; p++) {
        const pa = (p / 4) * Math.PI * 2 + 0.34;
        const [px, pz] = clampHexPos(Math.cos(pa) * 0.62, Math.sin(pa) * 0.62, 0.66);
        const py = evalSurfaceY(px, pz);
        const peb = makeMesh(`hex_frost_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matRock : matBedrock);
        peb.position.set(px, py + 0.008, pz);
        peb.scale.set(1.18, 0.52, 0.92);
        peb.rotation.y = pa;
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // Miniature Nordic frost waystone cairn (localized emissive core for night_or_state)
    const [cairnX, cairnZ] = clampHexPos(-0.22, -0.16, 0.44);
    const cairnY = evalSurfaceY(cairnX, cairnZ);
    const cairnBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.078, 0.006], [0.070, 0.055], [0.052, 0.115], [0, 0.125]
    ], 6)));
    const cairnBase = markNamedPart(makeMesh('hex_glacial_cairn_base', cairnBaseGeo, matRock));
    cairnBase.position.set(cairnX, cairnY - 0.020, cairnZ);
    animGroup.add(cairnBase);
    cairnBaseGeo.dispose();

    const cairnRingGeo = makeLatheProfile([
        [0, 0], [0.058, 0.004], [0.058, 0.022], [0, 0.026]
    ], 8);
    const cairnRing = makeMesh('hex_glacial_cairn_collar', cairnRingGeo, matBrass);
    cairnRing.position.set(cairnX, cairnY + 0.095, cairnZ);
    animGroup.add(cairnRing);
    cairnRingGeo.dispose();

    const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.036, 0.022], [0.044, 0.055], [0.026, 0.098], [0, 0.120]
    ], 6)));
    const beaconCore = markNamedPart(makeMesh('hex_frost_beacon_core', beaconGeo, matRuneCore, false));
    beaconCore.position.set(cairnX, cairnY + 0.105, cairnZ);
    animGroup.add(beaconCore);
    beaconGeo.dispose();

    // Optional snow-dusted tiered Arctic pine cluster
    if (L.hasSnowPines) {
        const trunkGeo = makeLatheProfile([
            [0, 0], [0.028, 0.005], [0.022, 0.08], [0.016, 0.14], [0, 0.145]
        ], 6);
        const boughLowGeo = makeLatheProfile([
            [0, 0], [0.102, 0.008], [0.092, 0.032], [0.044, 0.095], [0, 0.132]
        ], 8);
        const boughMidGeo = makeLatheProfile([
            [0, 0], [0.080, 0.006], [0.068, 0.028], [0.030, 0.082], [0, 0.112]
        ], 8);
        const snowCrownGeo = makeLatheProfile([
            [0, 0], [0.058, 0.006], [0.036, 0.042], [0, 0.078]
        ], 8);

        const pineSpots = [
            [1, -0.44, 0.18, 1.05],
            [2, -0.34, 0.36, 0.86],
            [3, 0.42, -0.26, 0.96]
        ];
        for (const [ti, px, pz, sc] of pineSpots) {
            const [cx, cz] = clampHexPos(px, pz, 0.60);
            const py = evalSurfaceY(cx, cz);
            const tiltX = (rand() - 0.5) * 0.08;
            const tiltZ = (rand() - 0.5) * 0.08;

            const trk = makeMesh(`hex_pine_trunk_${ti}`, trunkGeo, matWood);
            trk.position.set(cx, py - 0.025, cz);
            trk.scale.setScalar(sc);
            trk.rotation.set(tiltX, ti * 0.9, tiltZ);

            const low = makeMesh(`hex_pine_bough_low_${ti}`, boughLowGeo, matPine);
            low.position.set(cx, py + 0.060 * sc, cz);
            low.scale.setScalar(sc);
            low.rotation.set(tiltX, ti * 0.9, tiltZ);

            const mid = makeMesh(`hex_pine_bough_mid_${ti}`, boughMidGeo, matPine);
            mid.position.set(cx, py + 0.140 * sc, cz);
            mid.scale.setScalar(sc);
            mid.rotation.set(tiltX, ti * 0.9 + 0.4, tiltZ);

            const crown = makeMesh(`hex_pine_snow_crown_${ti}`, snowCrownGeo, matSnow);
            crown.position.set(cx, py + 0.205 * sc, cz);
            crown.scale.setScalar(sc);
            crown.rotation.set(tiltX, ti * 0.9 + 0.2, tiltZ);

            animGroup.add(trk, low, mid, crown);
        }
        trunkGeo.dispose();
        boughLowGeo.dispose();
        boughMidGeo.dispose();
        snowCrownGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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