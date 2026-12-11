// Asset: pile_of_sand | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl Chibi sculpted sand mound (makeImplicitBlob + lathe skirt + ripple crests)
// Asymmetry: Tilted spade & vinyl sand bucket (toggleable) + back-left brass marker lantern

export const meta = {
    id: 'pile_of_sand',
    name: 'Pile of Sand',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.88, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_scatter', 'night_beacon', 'stackable_top'],
    sceneTags: ['sand', 'pile', 'mound', 'beach', 'desert', 'scatter', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_beach', options: ['warm_beach', 'red_dune', 'pale_silica'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        moundHeight: { type: 'number', group: 'proportion', default: 0.62, min: 0.42, max: 0.86, step: 0.04 },
        hasShovelAndBucket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Warm Beach Mound', values: { colorway: 'warm_beach', accentColor: '', moundHeight: 0.62, hasShovelAndBucket: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Silica Drift', values: { colorway: 'pale_silica', accentColor: '', moundHeight: 0.42, hasShovelAndBucket: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Red Dune Pile', values: { colorway: 'red_dune', accentColor: '', moundHeight: 0.86, hasShovelAndBucket: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Lantern Lit Mound', values: { colorway: 'warm_beach', accentColor: '#FF9E2C', moundHeight: 0.66, hasShovelAndBucket: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Tall Bare Sand Heap', values: { colorway: 'red_dune', accentColor: '#00E5FF', moundHeight: 0.74, hasShovelAndBucket: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_sandstone_boulder', 'beach_wooden_crate', 'stylized_cactus_cluster', 'construction_gravel_heap'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_beach', 'red_dune', 'pale_silica'], 'warm_beach');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const moundHeight = clamp(options.moundHeight, 0.42, 0.86, 0.62);
    const hasShovelAndBucket = options.hasShovelAndBucket !== undefined ? Boolean(options.hasShovelAndBucket) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, moundHeight, hasShovelAndBucket, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_beach: { sand: '#E4C488', damp: '#C9A263', rock: '#8A8378', wood: '#8C5B34', bucket: '#D44B48', tuft: '#6B9944', glow: '#FF9E2C' },
        red_dune: { sand: '#D68956', damp: '#B2673A', rock: '#7E5E52', wood: '#724729', bucket: '#2F6FD6', tuft: '#8A8C3E', glow: '#FF8A2B' },
        pale_silica: { sand: '#ECE3CE', damp: '#CFC2A6', rock: '#8C929C', wood: '#9C6B3F', bucket: '#3B8C5A', tuft: '#759B5C', glow: '#FFB84D' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_beach;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.78 * S,
        moundH: moundHeight * S,
        skirtH: 0.13 * S,
        rBucketBot: 0.095 * S,
        rBucketTop: 0.128 * S,
        bucketH: 0.23 * S,
        rShaft: 0.018 * S,
        rLantern: 0.056 * S,
        hasShovelAndBucket: hasShovelAndBucket ? 1 : 0
    });

    const matSand = makeMat('mat_sand_main', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, aoMode: 'warm', microKind: 'stone'
    });
    const matSandDamp = makeMat('mat_sand_damp', 'secondary_trim', {
        color: pal.damp, roughness: 0.87, metalness: 0.02, aoMode: 'warm', microKind: 'stone'
    });
    const matRock = makeMat('mat_sand_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.84, metalness: 0.03, aoMode: 'warm'
    });
    const matWood = makeMat('mat_sand_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matBucket = makeMat('mat_sand_bucket', 'primary_surface', {
        color: pal.bucket, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matTuft = makeMat('mat_sand_tuft', 'cloth_accent', {
        color: pal.tuft, roughness: 0.82, metalness: 0.02, aoMode: 'warm'
    });
    const matSteel = makeMat('mat_sand_steel', 'metal_hardware', {
        color: '#A9B6C4', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_sand_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLanternCore = makeMat('mat_sand_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_beach;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sand_main) matByName.mat_sand_main.color.set(p.sand);
        if (matByName.mat_sand_damp) matByName.mat_sand_damp.color.set(p.damp);
        if (matByName.mat_sand_rock) matByName.mat_sand_rock.color.set(p.rock);
        if (matByName.mat_sand_wood) matByName.mat_sand_wood.color.set(p.wood);
        if (matByName.mat_sand_bucket) matByName.mat_sand_bucket.color.set(p.bucket);
        if (matByName.mat_sand_tuft) matByName.mat_sand_tuft.color.set(p.tuft);
        if (matByName.mat_sand_lantern_core) {
            matByName.mat_sand_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_sand_lantern_core, g, 0.18);
            setNightEmissive(matByName.mat_sand_lantern_core, g, 1.55);
        }
    });

    // 1. Primary Sand Apron Skirt (watertight flat-seated base at y = 0)
    const skirtProfile = [
        [0, 0],
        [L.rBase * 0.96, 0],
        [L.rBase, 0.018 * S],
        [L.rBase * 0.92, 0.055 * S],
        [L.rBase * 0.72, L.skirtH * 0.85],
        [L.rBase * 0.45, L.skirtH],
        [0, L.skirtH]
    ];
    const sandSkirt = markNamedPart(makeMesh('sand_base_skirt', makeLatheProfile(skirtProfile, 24, [1.04, 1.0, 0.95]), matSandDamp));
    sandSkirt.position.set(0, 0, 0);
    animGroup.add(sandSkirt);

    // 2. Primary Sculpted Sand Mound (makeImplicitBlob for organic dune crest & flowing lobes)
    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, L.moundH * 0.34, 0], rx: L.rBase * 0.66, ry: L.moundH * 0.36, rz: L.rBase * 0.62 },
        { op: 'add', pos: [0.05 * S, L.moundH * 0.62, -0.04 * S], rx: L.rBase * 0.36, ry: L.moundH * 0.34, rz: L.rBase * 0.34 },
        { op: 'add', pos: [0.30 * S, L.moundH * 0.22, 0.20 * S], rx: L.rBase * 0.34, ry: L.moundH * 0.21, rz: L.rBase * 0.32 },
        { op: 'add', pos: [-0.28 * S, L.moundH * 0.21, 0.22 * S], rx: L.rBase * 0.32, ry: L.moundH * 0.20, rz: L.rBase * 0.30 },
        { op: 'add', pos: [-0.10 * S, L.moundH * 0.24, -0.32 * S], rx: L.rBase * 0.35, ry: L.moundH * 0.22, rz: L.rBase * 0.32 }
    ], { resolution: 22, blend: 0.20 * S, noiseAmp: 0.022 * S, noiseFreq: 2.8, creaseAO: 0.14, seed: 41 });
    const sandMound = markNamedPart(makeMesh('sand_mound_main', moundGeo, matSand));
    sandMound.position.set(0, 0.02 * S, 0);
    animGroup.add(sandMound);

    // 3. Secondary Spill-Out Sand Drifts around Base
    const lobeSpecs = [
        [1, 0.44 * S, 0.08 * S, 0.34 * S, 0.28 * S, 1.30, 0.44, 1.05, 0.35],
        [2, -0.46 * S, 0.075 * S, 0.16 * S, 0.25 * S, 1.15, 0.42, 1.22, -0.50],
        [3, 0.18 * S, 0.085 * S, -0.48 * S, 0.27 * S, 1.25, 0.46, 1.08, 0.80]
    ];
    for (const [li, lx, ly, lz, rLobe, sx, sy, sz, ry] of lobeSpecs) {
        const lGeo = makeSmoothBlob(rLobe, { wSeg: 12, hSeg: 8, amp: 0.09, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + li * 7 });
        const lobe = makeMesh(`sand_lobe_${li}`, lGeo, li === 2 ? matSandDamp : matSand);
        lobe.position.set(lx, ly, lz);
        lobe.rotation.y = ry;
        animGroup.add(lobe);
    }

    // 4. Wind-Swept Dune Ripple Crests (hugging front, sides & rear slopes for 4-view polish)
    const rippleSpecs = [
        [1, [[-0.24 * S, L.moundH * 0.48, 0.32 * S], [0.02 * S, L.moundH * 0.54, 0.35 * S], [0.26 * S, L.moundH * 0.42, 0.26 * S]], 0.036 * S],
        [2, [[-0.34 * S, L.moundH * 0.30, 0.38 * S], [-0.04 * S, L.moundH * 0.34, 0.46 * S], [0.28 * S, L.moundH * 0.28, 0.40 * S]], 0.032 * S],
        [3, [[0.24 * S, L.moundH * 0.46, -0.28 * S], [-0.02 * S, L.moundH * 0.52, -0.34 * S], [-0.26 * S, L.moundH * 0.40, -0.26 * S]], 0.034 * S],
        [4, [[0.40 * S, L.moundH * 0.26, -0.18 * S], [0.44 * S, L.moundH * 0.30, 0.06 * S], [0.36 * S, L.moundH * 0.24, 0.28 * S]], 0.030 * S]
    ];
    for (const [ri, pts, rRip] of rippleSpecs) {
        const ripGeo = makeTaperedTube(pts, [rRip * 0.45, rRip, rRip * 0.45], 12, 8, {
            profile: 'd_trim', aspect: 0.52, normalHint: [0, 1, 0], capEnds: true
        });
        const rip = makeMesh(`sand_ripple_${ri}`, ripGeo, ri % 2 === 0 ? matSandDamp : matSand);
        animGroup.add(rip);
    }

    // 5. Buried Hero Sandstone Rock & Scattered Pebbles
    const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.15 * S, {
        wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.35, scaleY: 0.78, scaleZ: 1.12, seed: 19
    })));
    const heroRock = markNamedPart(makeMesh('sand_hero_rock', heroRockGeo, matRock));
    heroRock.position.set(0.46 * S, 0.095 * S, -0.18 * S);
    heroRock.rotation.set(0.12, 0.62, -0.16);
    animGroup.add(heroRock);

    const pebbleSpecs = [
        [1, 0.58 * S, 0.042 * S, 0.16 * S, 0.056 * S, 1.25, 0.65, 1.05],
        [2, 0.22 * S, 0.040 * S, 0.56 * S, 0.048 * S, 1.18, 0.62, 0.96],
        [3, -0.22 * S, 0.038 * S, 0.58 * S, 0.044 * S, 1.30, 0.58, 1.10],
        [4, -0.58 * S, 0.044 * S, -0.06 * S, 0.058 * S, 1.22, 0.68, 1.02],
        [5, 0.12 * S, 0.042 * S, -0.58 * S, 0.052 * S, 1.15, 0.66, 1.18]
    ];
    for (const [pi, px, py, pz, rPeb, sx, sy, sz] of pebbleSpecs) {
        const pebGeo = makeFaceted(makeSmoothBlob(rPeb, {
            wSeg: 6, hSeg: 5, amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 55 + pi * 11
        }));
        const peb = makeMesh(`sand_pebble_${pi}`, pebGeo, matRock);
        peb.position.set(px, py, pz);
        peb.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(peb);
    }

    // 6. Dry Coastal/Desert Grass Tufts tucked beside Rocks
    const tuftSpecs = [
        [1, 0.50 * S, 0.06 * S, -0.32 * S, 0.4],
        [2, -0.52 * S, 0.055 * S, 0.08 * S, -0.9]
    ];
    for (const [ti, tx, ty, tz, ry] of tuftSpecs) {
        const bladeGeo = makeTaperedTube(
            [[0, 0, 0], [0.025 * S, 0.08 * S, 0.01 * S], [0.065 * S, 0.13 * S, 0.02 * S]],
            [0.016 * S, 0.012 * S, 0.004 * S], 6, 6, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1], capEnds: true }
        );
        const tuft = makeMesh(`sand_grass_tuft_${ti}`, bladeGeo, matTuft);
        tuft.position.set(tx, ty, tz);
        tuft.rotation.set(0, ry, 0);
        animGroup.add(tuft);
    }

    // 7. Back-Left Wooden Marker Stake & Hanging Brass Lantern (back_34 focal + night glow)
    const lanternGroup = makeGroup('sand_lantern_grp');
    lanternGroup.position.set(-L.rBase * 0.44, 0.02 * S, -L.rBase * 0.36);
    lanternGroup.rotation.set(-0.04, 0.42, 0.05);
    animGroup.add(lanternGroup);

    const markerPost = markNamedPart(makeMesh('sand_marker_post', bakeConvexEdgeHighlight(
        makeRoundedBox(0.068 * S, 0.44 * S, 0.068 * S, 0.014 * S, 2, 2.4, 0.90)
    ), matWood));
    markerPost.position.set(0, 0.21 * S, 0);
    lanternGroup.add(markerPost);

    makeStrutBetween('sand_lantern_arm', [0, 0.38 * S, 0], [0.145 * S, 0.40 * S, 0], 0.013 * S, matSteel, { parent: lanternGroup, embed: 0.015 * S });
    makeStrutBetween('sand_lantern_hook', [0.132 * S, 0.398 * S, 0], [0.132 * S, 0.356 * S, 0], 0.007 * S, matSteel, { parent: lanternGroup, embed: 0.008 * S });

    const lanternCap = markNamedPart(makeMesh('sand_lantern_cap', makeLatheProfile([
        [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.88, 0.026 * S], [L.rLantern * 0.38, 0.048 * S], [0, 0.054 * S]
    ], 12), matBrass));
    lanternCap.position.set(0.132 * S, 0.315 * S, 0);
    lanternGroup.add(lanternCap);

    const lanternCore = markNamedPart(makeMesh('sand_lantern_core', makeLatheProfile([
        [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.82, 0.042 * S], [L.rLantern * 0.74, 0.084 * S], [0, 0.084 * S]
    ], 12), matLanternCore, false));
    lanternCore.position.set(0.132 * S, 0.236 * S, 0);
    lanternGroup.add(lanternCore);

    const lanternBase = makeMesh('sand_lantern_base', makeLatheProfile([
        [0, 0], [L.rLantern * 0.84, 0], [L.rLantern * 0.96, 0.018 * S], [L.rLantern * 0.78, 0.030 * S], [0, 0.030 * S]
    ], 12), matBrass);
    lanternBase.position.set(0.132 * S, 0.212 * S, 0);
    lanternGroup.add(lanternBase);

    // 8. Optional Toggleable Hero Props: Planted Spade & Vinyl Sand Bucket
    if (hasShovelAndBucket) {
        const shovelGroup = makeGroup('sand_shovel_grp');
        shovelGroup.position.set(L.rBase * 0.24, L.moundH * 0.62, -L.rBase * 0.06);
        shovelGroup.rotation.set(0.14, -0.45, -0.26);
        animGroup.add(shovelGroup);

        const spadeBlade = markNamedPart(makeMesh('sand_shovel_blade', bakeConvexEdgeHighlight(
            makeRoundedBox(0.19 * S, 0.26 * S, 0.024 * S, 0.01 * S, 2, 2.4, 0.84)
        ), matSteel));
        spadeBlade.position.set(0, -0.07 * S, 0);
        shovelGroup.add(spadeBlade);

        const spadeSocket = makeMesh('sand_shovel_socket', makeLatheProfile([
            [0, 0], [0.026 * S, 0], [0.028 * S, 0.08 * S], [0.022 * S, 0.115 * S], [0, 0.115 * S]
        ], 10), matSteel);
        spadeSocket.position.set(0, 0.04 * S, 0);
        shovelGroup.add(spadeSocket);

        const spadeShaft = markNamedPart(makeMesh('sand_shovel_shaft', makeTaperedTube(
            [[0, 0.11 * S, 0], [0, 0.56 * S, 0]], [L.rShaft * 1.06, L.rShaft], 8, 10, { capEnds: true }
        ), matWood));
        shovelGroup.add(spadeShaft);

        makeStrutBetween('sand_shovel_yoke_l', [0, 0.54 * S, 0], [0.054 * S, 0.63 * S, 0], 0.013 * S, matSteel, { parent: shovelGroup, embed: 0.015 * S });
        makeStrutBetween('sand_shovel_yoke_r', [0, 0.54 * S, 0], [-0.054 * S, 0.63 * S, 0], 0.013 * S, matSteel, { parent: shovelGroup, embed: 0.015 * S });

        const spadeGrip = makeMesh('sand_shovel_grip_bar', makeRoundedBox(0.135 * S, 0.032 * S, 0.032 * S, 0.012 * S, 2, 2.4), matWood);
        spadeGrip.position.set(0, 0.64 * S, 0);
        shovelGroup.add(spadeGrip);

        const bucketGroup = makeGroup('sand_bucket_grp');
        bucketGroup.position.set(-L.rBase * 0.48, 0.125 * S, L.rBase * 0.40);
        bucketGroup.rotation.set(0.08, 0.48, 0.14);
        animGroup.add(bucketGroup);

        const bucketBody = markNamedPart(makeMesh('sand_bucket_body', makeLatheProfile([
            [0, -L.bucketH * 0.5],
            [L.rBucketBot, -L.bucketH * 0.5],
            [L.rBucketTop, L.bucketH * 0.40],
            [L.rBucketTop * 1.09, L.bucketH * 0.44],
            [L.rBucketTop * 1.09, L.bucketH * 0.50],
            [L.rBucketTop * 0.94, L.bucketH * 0.50],
            [L.rBucketTop * 0.90, L.bucketH * 0.34],
            [0, L.bucketH * 0.34]
        ], 18), matBucket));
        bucketGroup.add(bucketBody);

        const bucketFill = makeMesh('sand_bucket_fill', makeSmoothBlob(L.rBucketTop * 0.88, {
            wSeg: 10, hSeg: 7, amp: 0.08, scaleX: 1.0, scaleY: 0.46, scaleZ: 1.0, seed: 73
        }), matSand);
        bucketFill.position.set(0, L.bucketH * 0.36, 0);
        bucketGroup.add(bucketFill);

        for (const sgn of [-1, 1]) {
            const lug = makeMesh(`sand_bucket_lug_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.5), matBrass);
            lug.position.set(sgn * (L.rBucketTop * 1.03), L.bucketH * 0.34, 0);
            bucketGroup.add(lug);
        }

        const bucketHandle = makeMesh('sand_bucket_handle', makeTaperedTube([
            [-L.rBucketTop * 1.04, L.bucketH * 0.35, 0],
            [-L.rBucketTop * 0.82, L.bucketH * 0.30, L.rBucketTop * 0.95],
            [0, L.bucketH * 0.25, L.rBucketTop * 1.24],
            [L.rBucketTop * 0.82, L.bucketH * 0.30, L.rBucketTop * 0.95],
            [L.rBucketTop * 1.04, L.bucketH * 0.35, 0]
        ], 0.0075 * S, 14, 6, { capEnds: true }), matSteel);
        bucketGroup.add(bucketHandle);

        const sunBadgeMat = makeCanvasDecal('mat_bucket_sun_badge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#D4A24C';
            ctx2d.lineWidth = w * 0.06;
            ctx2d.stroke();
            ctx2d.fillStyle = '#FF9E2C';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.20, 0, Math.PI * 2);
            ctx2d.fill();
            for (let k = 0; k < 8; k++) {
                const ang = (k / 8) * Math.PI * 2;
                ctx2d.strokeStyle = '#FF9E2C';
                ctx2d.lineWidth = w * 0.045;
                ctx2d.lineCap = 'round';
                ctx2d.beginPath();
                ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.26, h * 0.5 + Math.sin(ang) * h * 0.26);
                ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.34, h * 0.5 + Math.sin(ang) * h * 0.34);
                ctx2d.stroke();
            }
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.06 });

        mountSurfaceDecal('sand_bucket_badge', bucketBody, sunBadgeMat, [0.095 * S, 0.095 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: bucketGroup
        });
    }

    addSocket('front_entry', animGroup, [0, 0, L.rBase + 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.moundH - 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_sand_pile_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}