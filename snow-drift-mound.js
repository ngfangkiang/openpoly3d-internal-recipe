// Asset: snow_drift_mound | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi wind-carved arctic snow drift mound with optional granite boulders, glacier ice spires, and frost-lantern trail marker.
export const meta = {
    id: 'snow_drift_mound',
    name: 'Snow Drift Mound',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'winter_cover', 'night_glow', 'equippable_sockets'],
    sceneTags: ['snow', 'drift', 'mound', 'arctic', 'tundra', 'winter', 'ice', 'rock', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_frost', options: ['glacier_frost', 'aurora_twilight', 'alpine_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        driftHeight: { type: 'number', group: 'proportion', default: 0.85, min: 0.6, max: 1.15, step: 0.05 },
        hasIceAndMarker: { type: 'boolean', group: 'structure', default: true },
        hasBoulderCluster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Frost Drift', values: { colorway: 'glacier_frost', accentColor: '', driftHeight: 0.85, hasIceAndMarker: true, hasBoulderCluster: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Bare Snowbank', values: { colorway: 'glacier_frost', accentColor: '', driftHeight: 0.65, hasIceAndMarker: false, hasBoulderCluster: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High Alpine Ridge', values: { colorway: 'alpine_slate', accentColor: '', driftHeight: 1.1, hasIceAndMarker: true, hasBoulderCluster: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Aurora Lantern Drift', values: { colorway: 'aurora_twilight', accentColor: '#00E5FF', driftHeight: 0.9, hasIceAndMarker: true, hasBoulderCluster: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rocky Leeward Bank', values: { colorway: 'alpine_slate', accentColor: '#FF9E2C', driftHeight: 0.75, hasIceAndMarker: false, hasBoulderCluster: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_ice_crystal_cluster', 'frosted_pine_stump', 'tundra_trail_cairn', 'frozen_supply_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_frost', 'aurora_twilight', 'alpine_slate'], 'glacier_frost');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const driftHeight = clamp(options.driftHeight, 0.6, 1.15, 0.85);
    const hasIceAndMarker = options.hasIceAndMarker !== undefined ? Boolean(options.hasIceAndMarker) : true;
    const hasBoulderCluster = options.hasBoulderCluster !== undefined ? Boolean(options.hasBoulderCluster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, driftHeight, hasIceAndMarker, hasBoulderCluster, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_frost: {
            snow: '#EEF5FB', snowShade: '#D7E7F5', ice: '#8CD7F7',
            stone: '#6D7887', wood: '#7A5233', brass: '#D4A24C', glow: '#FF9E2C'
        },
        aurora_twilight: {
            snow: '#E6F0FA', snowShade: '#C8DCF2', ice: '#67D4F5',
            stone: '#5B677B', wood: '#66462F', brass: '#CFA052', glow: '#00E5FF'
        },
        alpine_slate: {
            snow: '#F2F6FA', snowShade: '#D9E2EC', ice: '#9ACCE6',
            stone: '#606874', wood: '#6B4628', brass: '#C89844', glow: '#FFB13D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_frost;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 2.35 * S,
        baseD: 1.92 * S,
        skirtH: 0.24 * S,
        driftH: driftHeight * S,
        postH: (0.98 + driftHeight * 0.34) * S,
        postX: 0.64 * S,
        postZ: 0.28 * S,
        iceX: -0.68 * S,
        iceZ: 0.36 * S,
        boulderX: -0.58 * S,
        boulderZ: -0.34 * S,
        hasIceAndMarker: hasIceAndMarker ? 1 : 0,
        hasBoulderCluster: hasBoulderCluster ? 1 : 0
    });

    const matSnow = makeMat('mat_snow_main', 'primary_surface', {
        color: pal.snow, roughness: 0.88, metalness: 0.02, aoMode: 'cool', aoBottom: 0.72, aoTop: 1.0, weathering: 'none'
    });
    const matSnowPack = makeMat('mat_snow_packed', 'secondary_trim', {
        color: pal.snowShade, roughness: 0.82, metalness: 0.03, aoMode: 'cool', aoBottom: 0.68, aoTop: 0.98, weathering: 'none'
    });
    const matIce = makeMat('mat_glacier_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.16, hdrMetalness: 0.32,
        clearcoat: 0.82, clearcoatRoughness: 0.10, aoMode: 'cool', aoBottom: 0.76
    });
    const matStone = makeMat('mat_tundra_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matWood = makeMat('mat_trail_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matIron = makeMat('mat_tundra_iron', 'metal_hardware', {
        color: '#3A414C', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLanternGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#C2ECFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_frost;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_snow_main) matByName.mat_snow_main.color.set(p.snow);
        if (matByName.mat_snow_packed) matByName.mat_snow_packed.color.set(p.snowShade);
        if (matByName.mat_glacier_ice) matByName.mat_glacier_ice.color.set(p.ice);
        if (matByName.mat_tundra_stone) matByName.mat_tundra_stone.color.set(p.stone);
        if (matByName.mat_trail_wood) matByName.mat_trail_wood.color.set(p.wood);
        if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.24);
            setNightEmissive(matByName.mat_lantern_core, g, 1.55);
        }
    });

    // 1. Primary Sculpted Snow Skirt & Wind-Carved Implicit Drift Mass
    const skirtProfile = [
        [0, 0],
        [0.98 * S, 0],
        [1.06 * S, 0.05 * S],
        [1.02 * S, 0.13 * S],
        [0.86 * S, 0.21 * S],
        [0.45 * S, L.skirtH],
        [0, L.skirtH]
    ];
    const baseSkirt = markNamedPart(makeMesh(
        'snow_base_skirt',
        makeLatheProfile(skirtProfile, lodSeg(24, 16), [1.12, 1.0, 0.92]),
        matSnowPack
    ));
    baseSkirt.position.set(0, 0, 0);
    animGroup.add(baseSkirt);

    const driftGeo = makeImplicitBlob([
        { op: 'add', pos: [-0.22 * S, L.driftH * 0.44, -0.06 * S], rx: 0.78 * S, ry: L.driftH * 0.56, rz: 0.64 * S },
        { op: 'add', pos: [0.28 * S, L.driftH * 0.34, 0.08 * S], rx: 0.68 * S, ry: L.driftH * 0.44, rz: 0.58 * S },
        { op: 'add', pos: [-0.04 * S, L.driftH * 0.52, -0.24 * S], rx: 0.56 * S, ry: L.driftH * 0.48, rz: 0.46 * S },
        { op: 'add', pos: [0.58 * S, L.driftH * 0.22, -0.14 * S], rx: 0.48 * S, ry: L.driftH * 0.30, rz: 0.44 * S },
        { op: 'add', pos: [-0.56 * S, L.driftH * 0.24, 0.18 * S], rx: 0.50 * S, ry: L.driftH * 0.30, rz: 0.44 * S },
        { op: 'sub', pos: [0.16 * S, L.driftH * 0.68, 0.44 * S], rx: 0.38 * S, ry: L.driftH * 0.28, rz: 0.32 * S }
    ], { resolution: lodSeg(22, 16), blend: 0.26 * S, noiseAmp: 0.016 * S, noiseFreq: 2.2, creaseAO: 0.18 });
    const heroDrift = markNamedPart(makeMesh('snow_drift_hero', driftGeo, matSnow));
    heroDrift.position.set(0, 0.03 * S, 0);
    animGroup.add(heroDrift);

    // 2. Wind-Carved Cornice Lip & Sastrugi Snow Ripples (All 4 Views)
    const crestPts = [
        [-0.78 * S, L.driftH * 0.48, 0.12 * S],
        [-0.36 * S, L.driftH * 0.88, -0.02 * S],
        [0.06 * S, L.driftH * 0.94, -0.14 * S],
        [0.44 * S, L.driftH * 0.70, -0.18 * S],
        [0.76 * S, L.driftH * 0.36, -0.12 * S]
    ];
    const crestLip = markNamedPart(makeMesh(
        'snow_crest_lip',
        makeTaperedTube(crestPts, [0.06 * S, 0.13 * S, 0.15 * S, 0.11 * S, 0.05 * S], lodSeg(18, 12), lodSeg(10, 8), {
            profile: 'd_trim', aspect: 0.62, normalHint: [0, 1, 0], capEnds: true
        }),
        matSnow
    ));
    animGroup.add(crestLip);

    const rippleDefs = [
        {
            name: 'snow_ripple_front',
            pts: [[-0.58 * S, L.driftH * 0.36, 0.42 * S], [-0.14 * S, L.driftH * 0.44, 0.50 * S], [0.34 * S, L.driftH * 0.30, 0.46 * S]],
            rads: [0.05 * S, 0.11 * S, 0.05 * S]
        },
        {
            name: 'snow_ripple_rear',
            pts: [[-0.62 * S, L.driftH * 0.38, -0.46 * S], [-0.08 * S, L.driftH * 0.50, -0.56 * S], [0.46 * S, L.driftH * 0.34, -0.48 * S]],
            rads: [0.05 * S, 0.12 * S, 0.05 * S]
        },
        {
            name: 'snow_ripple_leeward',
            pts: [[0.22 * S, L.driftH * 0.54, 0.18 * S], [0.56 * S, L.driftH * 0.40, 0.24 * S], [0.88 * S, L.driftH * 0.20, 0.14 * S]],
            rads: [0.05 * S, 0.095 * S, 0.045 * S]
        }
    ];
    for (const rp of rippleDefs) {
        const rm = makeMesh(
            rp.name,
            makeTaperedTube(rp.pts, rp.rads, lodSeg(12, 8), lodSeg(8, 6), {
                profile: 'd_trim', aspect: 0.55, normalHint: [0, 1, 0], capEnds: true
            }),
            matSnowPack
        );
        animGroup.add(rm);
    }

    // 3. Secondary Plump Snow Pillows, Wind-Glazed Ice Crusts & Snow Clods
    const pillowDefs = [
        ['snow_pillow_front', 0.42 * S, 0.14 * S, 0.58 * S, 0.38 * S, 1.32, 0.56, 1.05, 0.22],
        ['snow_pillow_rear', -0.28 * S, 0.16 * S, -0.62 * S, 0.40 * S, 1.28, 0.60, 1.08, -0.35],
        ['snow_pillow_flank', 0.84 * S, 0.12 * S, -0.06 * S, 0.34 * S, 1.18, 0.52, 1.24, 0.15]
    ];
    for (const [pName, px, py, pz, rBlob, sx, sy, sz, ry] of pillowDefs) {
        const pm = makeMesh(pName, makeSmoothBlob(rBlob, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.09, scaleX: sx, scaleY: sy, scaleZ: sz }), matSnow);
        pm.position.set(px, py, pz);
        pm.rotation.y = ry;
        animGroup.add(pm);
    }

    const clodGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.22, scaleY: 0.62, scaleZ: 1.08 });
    const clodCoords = [
        [0.08 * S, 0.08 * S, 0.78 * S],
        [-0.44 * S, 0.09 * S, 0.72 * S],
        [0.72 * S, 0.08 * S, -0.52 * S],
        [-0.86 * S, 0.09 * S, -0.18 * S]
    ];
    for (const [ci, [cx, cy, cz]] of clodCoords.entries()) {
        const clod = makeMesh(`snow_clod_${ci + 1}`, clodGeo, matSnowPack);
        clod.position.set(cx, cy, cz);
        clod.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(clod);
    }
    clodGeo.dispose();

    // Wind-glazed glossy ice-crust patches (ensures >= 0.22 roughness spread in all presets)
    const crustDefs = [
        ['frost_crust_crest', -0.26 * S, L.driftH * 0.66, 0.22 * S, 0.24 * S, 1.35, 0.26, 0.92, 0.28, 0.24],
        ['frost_crust_rear', 0.26 * S, L.driftH * 0.44, -0.44 * S, 0.22 * S, 1.25, 0.24, 0.88, -0.32, -0.28]
    ];
    for (const [cName, cx, cy, cz, rCrust, sx, sy, sz, rx, rz] of crustDefs) {
        const crust = makeMesh(cName, makeSmoothBlob(rCrust, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: sx, scaleY: sy, scaleZ: sz }), matIce);
        crust.position.set(cx, cy, cz);
        crust.rotation.set(rx, 0.4, rz);
        animGroup.add(crust);
    }

    // 4. Hardy Frozen Tundra Twigs & Tiny Snow Puffs
    const twigDefs = [
        { name: 'tundra_twig_1', pts: [[-0.08 * S, L.driftH * 0.34, 0.54 * S], [-0.04 * S, L.driftH * 0.52, 0.62 * S], [0.04 * S, L.driftH * 0.66, 0.68 * S]], cap: true },
        { name: 'tundra_twig_2', pts: [[-0.14 * S, L.driftH * 0.32, 0.56 * S], [-0.22 * S, L.driftH * 0.48, 0.66 * S], [-0.28 * S, L.driftH * 0.58, 0.72 * S]], cap: true },
        { name: 'tundra_twig_3', pts: [[0.46 * S, L.driftH * 0.24, -0.48 * S], [0.54 * S, L.driftH * 0.40, -0.58 * S], [0.60 * S, L.driftH * 0.50, -0.62 * S]], cap: false }
    ];
    const twigCapGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.2, scaleY: 0.72, scaleZ: 1.1 });
    for (const [ti, tw] of twigDefs.entries()) {
        const twigMesh = makeMesh(
            tw.name,
            makeTaperedTube(tw.pts, [0.022 * S, 0.015 * S, 0.008 * S], 8, 6, { capEnds: true }),
            matWood
        );
        animGroup.add(twigMesh);
        if (tw.cap) {
            const tip = tw.pts[tw.pts.length - 1];
            const cap = makeMesh(`tundra_twig_snowcap_${ti + 1}`, twigCapGeo, matSnow);
            cap.position.set(tip[0], tip[1] + 0.01 * S, tip[2]);
            animGroup.add(cap);
        }
    }
    twigCapGeo.dispose();

    // 5. Structure Toggle A: Partially Buried Arctic Granite Boulder Cluster
    if (hasBoulderCluster) {
        const boulderMainGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.36 * S, {
            wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.24, scaleY: 0.88, scaleZ: 1.06, seed: 19
        })));
        const boulderMain = markNamedPart(makeMesh('tundra_boulder_main', boulderMainGeo, matStone));
        boulderMain.position.set(L.boulderX, L.driftH * 0.34, L.boulderZ);
        boulderMain.rotation.set(0.12, 0.55, -0.14);
        animGroup.add(boulderMain);

        const boulderCapMain = makeMesh(
            'tundra_boulder_snowcap_main',
            makeSmoothBlob(0.31 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.24, scaleY: 0.44, scaleZ: 1.05 }),
            matSnow
        );
        boulderCapMain.position.set(L.boulderX + 0.02 * S, L.driftH * 0.34 + 0.25 * S, L.boulderZ + 0.01 * S);
        boulderCapMain.rotation.set(0.10, 0.55, -0.12);
        animGroup.add(boulderCapMain);

        const boulderMidGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, {
            wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.18, scaleY: 0.82, scaleZ: 1.12, seed: 37
        })));
        const boulderMid = makeMesh('tundra_boulder_mid', boulderMidGeo, matStone);
        boulderMid.position.set(0.56 * S, L.driftH * 0.22, 0.46 * S);
        boulderMid.rotation.set(-0.08, -0.62, 0.10);
        animGroup.add(boulderMid);

        const boulderCapMid = makeMesh(
            'tundra_boulder_snowcap_mid',
            makeSmoothBlob(0.20 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.16, scaleY: 0.42, scaleZ: 1.06 }),
            matSnow
        );
        boulderCapMid.position.set(0.56 * S, L.driftH * 0.22 + 0.16 * S, 0.46 * S);
        animGroup.add(boulderCapMid);

        const boulderRearGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.22 * S, {
            wSeg: 7, hSeg: 6, amp: 0.16, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.02, seed: 53
        })));
        const boulderRear = makeMesh('tundra_boulder_rear', boulderRearGeo, matStone);
        boulderRear.position.set(0.18 * S, L.driftH * 0.22, -0.64 * S);
        boulderRear.rotation.set(0.14, 1.1, 0.08);
        animGroup.add(boulderRear);

        const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, { wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.25, scaleY: 0.70, scaleZ: 1.1 })));
        for (const [pi, [px, py, pz]] of [
            [L.boulderX - 0.30 * S, 0.09 * S, L.boulderZ + 0.24 * S],
            [0.34 * S, 0.09 * S, 0.64 * S],
            [-0.08 * S, 0.09 * S, -0.74 * S]
        ].entries()) {
            const pebble = makeMesh(`tundra_pebble_${pi + 1}`, pebbleGeo, matStone);
            pebble.position.set(px, py, pz);
            pebble.rotation.y = pi * 1.4;
            animGroup.add(pebble);
        }
        pebbleGeo.dispose();
    }

    // 6. Structure Toggle B: Glacier Ice Spires & Arctic Trail Marker with Hanging Frost Lantern
    let postMesh = null;
    let signPlank = null;
    if (hasIceAndMarker) {
        const crystalSpecs = [
            ['glacier_spire_main', L.iceX, L.driftH * 0.22, L.iceZ, 0.11 * S, 0.54 * S, 0.14, 0.35, 0.22],
            ['glacier_spire_mid', L.iceX - 0.14 * S, L.driftH * 0.18, L.iceZ - 0.08 * S, 0.085 * S, 0.38 * S, -0.10, 1.1, 0.38],
            ['glacier_spire_small', L.iceX + 0.12 * S, L.driftH * 0.18, L.iceZ + 0.10 * S, 0.072 * S, 0.30 * S, 0.28, -0.45, -0.18]
        ];
        for (const [cName, cx, cy, cz, rCry, hCry, rx, ry, rz] of crystalSpecs) {
            const cryProfile = [
                [0, 0],
                [rCry * 0.85, 0],
                [rCry, hCry * 0.24],
                [rCry * 0.78, hCry * 0.76],
                [0, hCry]
            ];
            const cryGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cryProfile, 6)));
            const cry = markNamedPart(makeMesh(cName, cryGeo, matIce));
            cry.position.set(cx, cy, cz);
            cry.rotation.set(rx, ry, rz);
            animGroup.add(cry);
        }

        // Chunky tapered tundra trail marker post
        const postBaseY = L.driftH * 0.18;
        postMesh = markNamedPart(makeMesh(
            'trail_marker_post',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.postH, 0.14 * S, 0.024 * S, 2, 2.5, 0.90)),
            matWood
        ));
        postMesh.position.set(L.postX, postBaseY + L.postH * 0.5, L.postZ);
        postMesh.rotation.set(0.03, -0.18, -0.04);
        animGroup.add(postMesh);

        const postSnowCollar = makeMesh(
            'trail_post_snow_collar',
            makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 6, amp: 0.08, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.20 }),
            matSnow
        );
        postSnowCollar.position.set(L.postX, postBaseY + 0.12 * S, L.postZ);
        animGroup.add(postSnowCollar);

        const postSnowCap = makeMesh(
            'trail_post_snow_cap',
            makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.18, scaleY: 0.62, scaleZ: 1.15 }),
            matSnow
        );
        postSnowCap.position.set(L.postX - 0.02 * S, postBaseY + L.postH + 0.02 * S, L.postZ + 0.01 * S);
        animGroup.add(postSnowCap);

        // Directional pointed sign plank mounted proud on front of post
        const signY = postBaseY + L.postH * 0.74;
        const plankPts = [
            [-0.24 * S, -0.095 * S],
            [0.18 * S, -0.095 * S],
            [0.29 * S, 0],
            [0.18 * S, 0.095 * S],
            [-0.24 * S, 0.095 * S]
        ];
        signPlank = markNamedPart(makeMesh(
            'trail_sign_plank',
            makeBeveledExtrude(plankPts, 0.042 * S, 0.01 * S, { axis: 'z', cornerRadius: 0.012 * S }),
            matWood
        ));
        signPlank.position.set(L.postX + 0.04 * S, signY, L.postZ + 0.085 * S);
        signPlank.rotation.set(0.02, -0.18, -0.03);
        animGroup.add(signPlank);

        const rivetGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.018 * S, 0.008 * S, 1, 2.4);
        for (const dy of [-0.042 * S, 0.042 * S]) {
            const rv = makeMesh(`trail_sign_rivet_${dy > 0 ? 'top' : 'bot'}`, rivetGeo, matIron);
            rv.position.set(L.postX - 0.01 * S, signY + dy, L.postZ + 0.112 * S);
            animGroup.add(rv);
        }
        rivetGeo.dispose();

        // 512px painted Arctic trail marker decal
        const trailDecalMat = makeCanvasDecal('mat_trail_sign_decal', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.strokeStyle = '#EEF5FB';
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.lineWidth = 10;
            // Snowflake emblem on left
            const cx = w * 0.24, cy = h * 0.5, r = h * 0.28;
            for (let a = 0; a < 3; a++) {
                const ang = (a * Math.PI) / 3;
                ctx2d.beginPath();
                ctx2d.moveTo(cx - Math.cos(ang) * r, cy - Math.sin(ang) * r);
                ctx2d.lineTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
                ctx2d.stroke();
            }
            // Trail distance & arrow label
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('NORTH', w * 0.42, h * 0.40, w * 0.44);
            ctx2d.fillStyle = pal.ice;
            ctx2d.font = 'bold 38px sans-serif';
            ctx2d.fillText('CAMP 2KM', w * 0.42, h * 0.68, w * 0.44);
        }, { width: 512, height: 256, roughness: 0.46, metalness: 0.06 });
        mountSurfaceDecal('trail_sign_graphic', signPlank, trailDecalMat, [0.42 * S, 0.15 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        // Hanging brass frost-lantern physically bridged to post via iron bracket & link
        const armY = postBaseY + L.postH * 0.88;
        const lanX = L.postX + 0.26 * S;
        const lanZ = L.postZ + 0.04 * S;
        makeStrutBetween('lantern_bracket_arm', [L.postX, armY, L.postZ], [lanX + 0.03 * S, armY, lanZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_bracket_brace', [L.postX, armY - 0.16 * S, L.postZ], [lanX - 0.06 * S, armY, lanZ], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain_link', [lanX, armY, lanZ], [lanX, armY - 0.11 * S, lanZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCenterY = armY - 0.21 * S;
        const lanCap = makeMesh('frost_lantern_cap', makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.068 * S, 0.055 * S], [0.026 * S, 0.08 * S], [0, 0.08 * S]
        ], 8), matBrass);
        lanCap.position.set(lanX, lanCenterY + 0.055 * S, lanZ);

        const lanBase = makeMesh('frost_lantern_base', makeRoundedBox(0.14 * S, 0.042 * S, 0.14 * S, 0.012 * S, 2, 2.4), matBrass);
        lanBase.position.set(lanX, lanCenterY - 0.075 * S, lanZ);

        const lanCore = markNamedPart(makeMesh('frost_lantern_core', makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 1.25 }), matGlow, false));
        lanCore.position.set(lanX, lanCenterY - 0.005 * S, lanZ);

        const lanGlass = makeMesh('frost_lantern_glass', makeRoundedBox(0.115 * S, 0.12 * S, 0.115 * S, 0.022 * S, 2, 2.3), matLanternGlass, false);
        lanGlass.position.set(lanX, lanCenterY - 0.005 * S, lanZ);
        animGroup.add(lanCap, lanBase, lanCore, lanGlass);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, 0.08 * S, L.baseD * 0.52], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-0.14 * S, L.driftH + 0.02 * S, -0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider([baseSkirt, heroDrift], { name: 'col_snow_drift_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    if (hasIceAndMarker && postMesh && signPlank) {
        addAutoCollider([postMesh, signPlank], { name: 'col_trail_marker_post', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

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