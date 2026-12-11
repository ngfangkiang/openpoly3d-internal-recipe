// Asset: hex_tundra_tile | Pack: hex_strategy_pack | OpenPoly3D V1.0 Recipe
// Archetype: hex_tile (#14) | Rig: static_diorama | Grid-Locked Pointy-Top (+Z, 1.732m)

export const meta = {
    id: 'hex_tundra_tile',
    name: 'Hex Tundra Tile',
    pack: 'hex_strategy_pack',
    archetype: 'hex_tile',
    rigClass: 'static_diorama',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 1.732,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['hex_grid_tile', 'biome_wilderness'],
    sceneTags: ['hex', 'tile', 'strategy', 'tundra', 'arctic', 'snow', 'ice', 'pine', 'biome'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'arctic_frost', options: ['arctic_frost', 'aurora_glacier', 'boreal_thaw'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        elevationLevel: { type: 'number', group: 'proportion', default: 2, min: 1, max: 4, step: 1 },
        pineCount: { type: 'number', group: 'structure', default: 4, min: 1, max: 6, step: 1 },
        hasIcePondAndCairn: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Arctic Frost Tundra',
            values: { colorway: 'arctic_frost', accentColor: '', elevationLevel: 2, pineCount: 4, hasIcePondAndCairn: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Frozen Steppe',
            values: { colorway: 'boreal_thaw', accentColor: '', elevationLevel: 1, pineCount: 1, hasIcePondAndCairn: false, nightMode: false }
        },
        grand_max: {
            label: 'High Glacial Ridge',
            values: { colorway: 'arctic_frost', accentColor: '', elevationLevel: 4, pineCount: 6, hasIcePondAndCairn: true, nightMode: false }
        },
        night_or_state: {
            label: 'Aurora Night Frost',
            values: { colorway: 'aurora_glacier', accentColor: '#00E5FF', elevationLevel: 3, pineCount: 5, hasIcePondAndCairn: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Barren Permafrost Bluff',
            values: { colorway: 'boreal_thaw', accentColor: '#FF9E2C', elevationLevel: 3, pineCount: 2, hasIcePondAndCairn: false, nightMode: false }
        }
    },
    relatedAssets: [
        'hex_glacial_fjord_tile',
        'hex_boreal_pine_tile',
        'hex_arctic_outpost_tile',
        'hex_frozen_river_tile'
    ],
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

    const colorway = pick(options.colorway, ['arctic_frost', 'aurora_glacier', 'boreal_thaw'], 'arctic_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const elevationLevel = clampInt(options.elevationLevel, 1, 4, 2);
    const pineCount = clampInt(options.pineCount, 1, 6, 4);
    const hasIcePondAndCairn = options.hasIcePondAndCairn !== undefined ? Boolean(options.hasIcePondAndCairn) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, elevationLevel, pineCount, hasIcePondAndCairn, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        arctic_frost: {
            bedrock: '#3F4A59',
            snow: '#EEF5FB',
            cliff: '#697687',
            bark: '#5B4332',
            pine: '#2B5B4E',
            ice: '#8FD3F4',
            glow: '#00E5FF'
        },
        aurora_glacier: {
            bedrock: '#323E52',
            snow: '#DCEBF7',
            cliff: '#566882',
            bark: '#4B392E',
            pine: '#234F52',
            ice: '#76C7F0',
            glow: '#4BF2D6'
        },
        boreal_thaw: {
            bedrock: '#4A494D',
            snow: '#E6ECEF',
            cliff: '#767980',
            bark: '#6A4B33',
            pine: '#356648',
            ice: '#9BC8DE',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.arctic_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tierH = 0.13;
    const topY = (elevationLevel - 1) * tierH;
    const L = strictLayout({
        R: 1.0,
        skirtDepth: 0.40,
        capDepth: 0.056,
        tierH,
        topY,
        rPond: 0.23,
        elevationLevel,
        pineCount
    });

    const matBedrock = makeMat('mat_tundra_bedrock', 'stone_mineral', {
        color: pal.bedrock, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoMode: 'cool'
    });
    const matSnow = makeMat('mat_tundra_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.86, metalness: 0.01,
        aoMode: 'cool', weathering: roleProfile.weatheringPreset
    });
    const matCliff = makeMat('mat_tundra_cliff', 'stone_mineral', {
        color: pal.cliff, roughness: 0.88, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoMode: 'cool'
    });
    const matBark = makeMat('mat_tundra_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'bark'
    });
    const matPine = makeMat('mat_tundra_pine', 'primary_surface', {
        color: pal.pine, roughness: 0.80, metalness: 0.02, aoMode: 'cool'
    });
    const matIce = makeMat('mat_tundra_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.18, hdrMetalness: 0.36
    });
    const matRune = makeMat('mat_tundra_rune', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.arctic_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tundra_bedrock) matByName.mat_tundra_bedrock.color.set(p.bedrock);
        if (matByName.mat_tundra_snow) matByName.mat_tundra_snow.color.set(p.snow);
        if (matByName.mat_tundra_cliff) matByName.mat_tundra_cliff.color.set(p.cliff);
        if (matByName.mat_tundra_bark) matByName.mat_tundra_bark.color.set(p.bark);
        if (matByName.mat_tundra_pine) matByName.mat_tundra_pine.color.set(p.pine);
        if (matByName.mat_tundra_ice) matByName.mat_tundra_ice.color.set(p.ice);
        if (matByName.mat_tundra_rune) {
            matByName.mat_tundra_rune.color.set(g);
            setDayEmissive(matByName.mat_tundra_rune, g, 0.30);
            setNightEmissive(matByName.mat_tundra_rune, g, 1.55);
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

    const hexNorm = (x, z) => Math.max(Math.abs(x), Math.abs(x) * 0.5 + Math.abs(z) * 0.8660254);

    const tierRadii = [];
    for (let lv = 1; lv < L.elevationLevel; lv++) {
        tierRadii.push(L.R * (0.80 - (lv - 1) * 0.12));
    }

    const getTerrainY = (x, z, pad = 0.035) => {
        const hn = hexNorm(x, z);
        for (let lv = L.elevationLevel - 1; lv >= 1; lv--) {
            const rTier = tierRadii[lv - 1];
            if (hn <= rTier * 0.8660254 - pad) return lv * L.tierH;
        }
        return 0.0;
    };

    // Dual-strata Pointy-Top (+Z) hex base: permafrost bedrock skirt (-0.40..0.00m) + beveled snow cap
    const skirtGeo = makeBeveledExtrude(makeHexPts(L.R), L.skirtDepth, 0.015, { axis: 'y', bevelSegments: 2 });
    const skirtMesh = markNamedPart(makeMesh('tundra_bedrock_skirt', skirtGeo, matBedrock));
    skirtMesh.position.set(0, -L.skirtDepth * 0.5, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const capGeo = makeBeveledExtrude(makeHexPts(L.R * 0.990), L.capDepth, 0.012, { axis: 'y', bevelSegments: 2 });
    const capMesh = markNamedPart(makeMesh('tundra_snow_cap', capGeo, matSnow));
    capMesh.position.set(0, -L.capDepth * 0.5 + 0.004, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Stepped permafrost cliff terraces + inset beveled snow blankets
    for (let lv = 1; lv < L.elevationLevel; lv++) {
        const rTier = tierRadii[lv - 1];
        const cliffH = L.tierH - 0.016;
        const cliffGeo = bakeConvexEdgeHighlight(
            makeBeveledExtrude(makeHexPts(rTier), cliffH + 0.012, 0.014, { axis: 'y', bevelSegments: 2 })
        );
        const cliffMesh = markNamedPart(makeMesh(`tundra_terrace_cliff_${lv}`, cliffGeo, matCliff));
        cliffMesh.position.set(0, (lv - 1) * L.tierH + cliffH * 0.5 - 0.006, 0);
        animGroup.add(cliffMesh);
        cliffGeo.dispose();

        const snowH = 0.032;
        const snowGeo = makeBeveledExtrude(makeHexPts(rTier * 0.978), snowH, 0.010, { axis: 'y', bevelSegments: 2 });
        const snowMesh = markNamedPart(makeMesh(`tundra_terrace_snow_${lv}`, snowGeo, matSnow));
        snowMesh.position.set(0, lv * L.tierH - snowH * 0.5, 0);
        animGroup.add(snowMesh);
        snowGeo.dispose();
    }

    // Optional Hero Focal Features: Frozen Glacial Pond + Nordic Stone Cairn with Runestone
    if (hasIcePondAndCairn) {
        const pondPts = [];
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            const rMod = L.rPond * (0.86 + 0.14 * Math.sin(i * 2.1 + 0.4));
            pondPts.push([Math.cos(a) * rMod * 1.12, Math.sin(a) * rMod * 0.88]);
        }
        const pondGeo = makeBeveledExtrude(pondPts, 0.022, 0.005, { axis: 'y', bevelSegments: 1 });
        const pondMesh = markNamedPart(makeMesh('tundra_glacial_pond', pondGeo, matIce));
        pondMesh.position.set(-0.08, L.topY + 0.002, 0.07);
        animGroup.add(pondMesh);
        pondGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068, 0)));
        const shardCoords = [
            [-0.24, 0.16, 0.72, 1.45, 0.68, 0.22, -0.18],
            [-0.18, 0.22, 0.55, 1.15, 0.55, -0.16, 0.25],
            [-0.27, 0.05, 0.52, 0.95, 0.52, 0.14, 0.20]
        ];
        for (const [idx, [sx, sz, scx, scy, scz, rx, rz]] of shardCoords.entries()) {
            const sy = getTerrainY(sx, sz, 0.02);
            const shard = makeMesh(`tundra_ice_shard_${idx + 1}`, shardGeo, matIce);
            shard.position.set(sx, sy + 0.042, sz);
            shard.scale.set(scx, scy, scz);
            shard.rotation.set(rx, idx * 1.1, rz);
            animGroup.add(shard);
        }
        shardGeo.dispose();

        // Asymmetric Nordic Stone Cairn & Glowing Runestone Crystal
        const cairnX = 0.20;
        const cairnZ = -0.14;
        const cairnBaseY = getTerrainY(cairnX, cairnZ, 0.02);
        const cairnStoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.085, 0)));
        const cairnLayers = [
            [0.032, 1.05, 0.55, 0.98],
            [0.082, 0.78, 0.48, 0.74],
            [0.124, 0.54, 0.42, 0.52]
        ];
        for (const [ci, [dy, scx, scy, scz]] of cairnLayers.entries()) {
            const st = markNamedPart(makeMesh(`tundra_cairn_stone_${ci + 1}`, cairnStoneGeo, ci === 1 ? matBedrock : matCliff));
            st.position.set(cairnX + (ci - 1) * 0.006, cairnBaseY + dy, cairnZ + (ci % 2) * 0.005);
            st.scale.set(scx, scy, scz);
            st.rotation.set((rand() - 0.5) * 0.14, ci * 0.95, (rand() - 0.5) * 0.14);
            animGroup.add(st);
        }
        cairnStoneGeo.dispose();

        const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042, 0)));
        const runeMesh = markNamedPart(makeMesh('tundra_wayfinder_rune', runeGeo, matRune, false));
        runeMesh.position.set(cairnX, cairnBaseY + 0.175, cairnZ);
        runeMesh.scale.set(0.70, 1.48, 0.70);
        runeMesh.rotation.set(0.08, 0.65, -0.06);
        animGroup.add(runeMesh);
        runeGeo.dispose();
    }

    // Snow-Dusted Boreal Pine Grove (tiered lathe boughs + sculpted snow crown, strictly inside apothem)
    const trunkGeo = makeLatheProfile([
        [0.0, 0.0],
        [0.030, 0.0],
        [0.024, 0.06],
        [0.017, 0.13],
        [0.0, 0.13]
    ], 7);
    const boughLowGeo = makeLatheProfile([
        [0.0, 0.0],
        [0.105, 0.012],
        [0.086, 0.055],
        [0.050, 0.115],
        [0.0, 0.135]
    ], 8);
    const boughTopGeo = makeLatheProfile([
        [0.0, 0.0],
        [0.078, 0.010],
        [0.056, 0.050],
        [0.022, 0.095],
        [0.0, 0.112]
    ], 8);
    const pineCapGeo = makeSmoothBlob(0.058, { wSeg: 8, hSeg: 6, amp: 0.09, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 17 });

    const pineSlots = [
        [-0.44, -0.26, 1.08],
        [-0.36, -0.44, 0.90],
        [0.45, 0.24, 1.02],
        [0.34, 0.42, 0.86],
        [-0.48, 0.22, 0.94],
        [0.44, -0.28, 0.88]
    ];
    for (let i = 0; i < L.pineCount; i++) {
        const [tx, tz, ts] = pineSlots[i];
        const baseY = getTerrainY(tx, tz, 0.04);
        const tiltX = (rand() - 0.5) * 0.09;
        const tiltZ = (rand() - 0.5) * 0.09;
        const yaw = rand() * Math.PI * 2;

        const trk = makeMesh(`tundra_pine_trunk_${i + 1}`, trunkGeo, matBark);
        trk.position.set(tx, baseY - 0.022, tz);
        trk.scale.set(ts, ts, ts);
        trk.rotation.set(tiltX, yaw, tiltZ);

        const low = makeMesh(`tundra_pine_bough_low_${i + 1}`, boughLowGeo, matPine);
        low.position.set(tx, baseY + 0.055 * ts, tz);
        low.scale.set(ts, ts, ts);
        low.rotation.set(tiltX, yaw, tiltZ);

        const top = makeMesh(`tundra_pine_bough_top_${i + 1}`, boughTopGeo, matPine);
        top.position.set(tx, baseY + 0.135 * ts, tz);
        top.scale.set(ts, ts, ts);
        top.rotation.set(tiltX, yaw + 0.55, tiltZ);

        const crown = makeMesh(`tundra_pine_snow_cap_${i + 1}`, pineCapGeo, matSnow);
        crown.position.set(tx, baseY + 0.228 * ts, tz);
        crown.scale.set(ts, ts, ts);
        crown.rotation.set(tiltX, yaw, tiltZ);

        animGroup.add(trk, low, top, crown);
    }
    trunkGeo.dispose();
    boughLowGeo.dispose();
    boughTopGeo.dispose();
    pineCapGeo.dispose();

    // Permafrost Boulders with Snow Caps (4 quadrants for 360° & back_34 richness)
    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.11, 0)));
    const boulderCapGeo = makeSmoothBlob(0.082, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.12, scaleY: 0.42, scaleZ: 1.04, seed: 31 });
    const boulderSpots = [
        [0.42, -0.06, 1.05, 0.72, 0.92, true],
        [-0.22, 0.48, 0.92, 0.66, 0.85, true],
        [0.14, -0.52, 0.86, 0.62, 0.80, false],
        [-0.50, -0.02, 0.78, 0.58, 0.74, false]
    ];
    for (const [bi, [bx, bz, scx, scy, scz, hasCap]] of boulderSpots.entries()) {
        const by = getTerrainY(bx, bz, 0.04);
        const yaw = bi * 1.35 + 0.3;
        const bMesh = makeMesh(`tundra_boulder_${bi + 1}`, boulderGeo, bi % 2 === 0 ? matCliff : matBedrock);
        bMesh.position.set(bx, by + 0.024, bz);
        bMesh.scale.set(scx, scy, scz);
        bMesh.rotation.set((rand() - 0.5) * 0.25, yaw, (rand() - 0.5) * 0.25);
        animGroup.add(bMesh);

        if (hasCap) {
            const cap = makeMesh(`tundra_boulder_snow_${bi + 1}`, boulderCapGeo, matSnow);
            cap.position.set(bx, by + 0.072 * scy + 0.024, bz);
            cap.scale.set(scx * 0.88, 1.0, scz * 0.86);
            cap.rotation.y = yaw;
            animGroup.add(cap);
        }
    }
    boulderGeo.dispose();
    boulderCapGeo.dispose();

    // Wind-Carved Snowdrifts & Terrace Scree Pebbles (tertiary diorama scatter)
    const driftGeo = makeSmoothBlob(0.12, { wSeg: 9, hSeg: 6, amp: 0.07, scaleX: 1.45, scaleY: 0.34, scaleZ: 0.82, seed: 53 });
    const driftSpots = [
        [-0.12, -0.46, 0.35],
        [0.12, 0.52, -0.48],
        [-0.36, 0.34, 0.92]
    ];
    for (const [di, [dx, dz, ry]] of driftSpots.entries()) {
        const dy = getTerrainY(dx, dz, 0.04);
        const drift = makeMesh(`tundra_snowdrift_${di + 1}`, driftGeo, matSnow);
        drift.position.set(dx, dy + 0.008, dz);
        drift.rotation.y = ry;
        animGroup.add(drift);
    }
    driftGeo.dispose();

    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.052, 0));
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2 + 0.24;
        const pr = 0.54 + (p % 2) * 0.08;
        const px = Math.cos(pa) * pr;
        const pz = Math.sin(pa) * pr;
        const py = getTerrainY(px, pz, 0.02);
        const peb = makeMesh(`tundra_frost_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matCliff : matBedrock);
        peb.position.set(px, py + 0.010, pz);
        peb.scale.set(1.15, 0.52, 0.88);
        peb.rotation.set(0.12, pa, -0.10);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    addSocket('tile_center', animGroup, [0, L.topY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hex_tundra_tile', type: 'box', parentNode: animGroup, layer: 'terrain' });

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