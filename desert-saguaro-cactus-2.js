// Asset: desert_saguaro_cactus | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Desert Saguaro Diorama with Ribbed Loft Trunk, Curved Arms, Night Blooms & Hieroglyph Trail Stone

export const meta = {
    id: 'desert_saguaro_cactus',
    name: 'Desert Saguaro Cactus',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_cover', 'biome_scatter', 'night_glow'],
    sceneTags: ['cactus', 'saguaro', 'desert', 'arid', 'nature', 'plant', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saguaro_sage', options: ['saguaro_sage', 'jade_oasis', 'sunbaked_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        trunkHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.6, max: 3.4, step: 0.2 },
        armCount: { type: 'integer', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasBloomsAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Saguaro Sage Hero',
            values: { colorway: 'saguaro_sage', accentColor: '', trunkHeight: 2.4, armCount: 2, hasBloomsAndRocks: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Desert Column',
            values: { colorway: 'sunbaked_olive', accentColor: '', trunkHeight: 1.6, armCount: 0, hasBloomsAndRocks: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Ancient Oasis Giant',
            values: { colorway: 'jade_oasis', accentColor: '#FF4D88', trunkHeight: 3.4, armCount: 3, hasBloomsAndRocks: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Moonlit Night-Bloomer',
            values: { colorway: 'jade_oasis', accentColor: '#FF9E2C', trunkHeight: 2.6, armCount: 2, hasBloomsAndRocks: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Lone Sentinel Saguaro',
            values: { colorway: 'sunbaked_olive', accentColor: '#FFD147', trunkHeight: 2.8, armCount: 1, hasBloomsAndRocks: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['desert_sandstone_arch', 'arid_adobe_well', 'desert_barrel_cactus_cluster', 'wild_west_wooden_signpost'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeSmoothBlob,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saguaro_sage', 'jade_oasis', 'sunbaked_olive'], 'saguaro_sage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const trunkHeight = clamp(options.trunkHeight, 1.6, 3.4, 2.4);
    const armCount = clampInt(options.armCount, 0, 3, 2);
    const hasBloomsAndRocks = options.hasBloomsAndRocks !== undefined ? Boolean(options.hasBloomsAndRocks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, trunkHeight, armCount, hasBloomsAndRocks, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        saguaro_sage: {
            skin: '#4B9456', collar: '#7D6347', spine: '#F4E3B8',
            sand: '#E2C285', rock: '#B97852', petal: '#E85478', glow: '#FFBE42'
        },
        jade_oasis: {
            skin: '#368C6B', collar: '#6E5A46', spine: '#F7ECD0',
            sand: '#DFC592', rock: '#A67258', petal: '#FF6B9A', glow: '#FF9E2C'
        },
        sunbaked_olive: {
            skin: '#6B8E42', collar: '#826444', spine: '#EFE0B0',
            sand: '#D9B273', rock: '#C47746', petal: '#F07A3E', glow: '#FFD147'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saguaro_sage;
    const bloomHex = resolveHex(accentColor, pal.petal);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.16 * S,
        rPlinth: 0.96 * S,
        moundH: 0.14 * S,
        rMound: 0.72 * S,
        trunkH: trunkHeight * S,
        rTrunkBase: 0.27 * S,
        rTrunkMid: 0.25 * S,
        rTrunkTop: 0.22 * S,
        rArm: 0.165 * S,
        rSpine: 0.026 * S,
        rBaby: 0.19 * S,
        armCount,
        hasBloomsAndRocks
    });

    const matSkin = makeMat('mat_cactus_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.03, microKind: 'hide_wrinkle',
        aoBottom: 0.58, aoTop: 1.04
    });
    const matCollar = makeMat('mat_cactus_collar', 'wood_natural', {
        color: pal.collar, roughness: 0.84, metalness: 0.02, microKind: 'bark'
    });
    const matSpine = makeMat('mat_cactus_spine', 'secondary_trim', {
        color: pal.spine, roughness: 0.56, metalness: 0.04, microKind: 'horn_bone'
    });
    const matSand = makeMat('mat_desert_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.90, metalness: 0.01, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_desert_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.88, metalness: 0.02, microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matPetal = makeMat('mat_bloom_petal', 'cloth_accent', {
        color: bloomHex, roughness: 0.30, metalness: 0.04
    });
    const matBloomCore = makeMat('mat_bloom_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saguaro_sage;
        const bHex = rHex(applied.accentColor, p.petal);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cactus_skin) matByName.mat_cactus_skin.color.set(p.skin);
        if (matByName.mat_cactus_collar) matByName.mat_cactus_collar.color.set(p.collar);
        if (matByName.mat_cactus_spine) matByName.mat_cactus_spine.color.set(p.spine);
        if (matByName.mat_desert_sand) matByName.mat_desert_sand.color.set(p.sand);
        if (matByName.mat_desert_rock) matByName.mat_desert_rock.color.set(p.rock);
        if (matByName.mat_bloom_petal) matByName.mat_bloom_petal.color.set(bHex);
        if (matByName.mat_bloom_core) {
            matByName.mat_bloom_core.color.set(gHex);
            setDayEmissive(matByName.mat_bloom_core, gHex, 0.18);
            setNightEmissive(matByName.mat_bloom_core, gHex, 1.55);
        }
    });

    const makeRibProfile = (lobes, depthRatio) => {
        const pts = [];
        const total = lobes * 2;
        for (let i = 0; i < total; i++) {
            const a = (i / total) * Math.PI * 2;
            const r = i % 2 === 0 ? 1.0 : (1.0 - depthRatio);
            pts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        return pts;
    };

    const trunkProfile = makeRibProfile(10, 0.16);
    const armProfile = makeRibProfile(8, 0.15);

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.plinthH * 0.32],
        [L.rPlinth * 0.96, L.plinthH * 0.78],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH * 1.04]
    ], 24);
    const plinth = markNamedPart(makeMesh('cactus_sand_plinth', plinthGeo, matSand));
    animGroup.add(plinth);

    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.6,
        scaleX: 1.08, scaleY: 0.24, scaleZ: 0.96, seed: 17
    });
    const mound = makeMesh('cactus_dune_mound', moundGeo, matSand);
    mound.position.set(0, L.plinthH * 0.88, 0);
    animGroup.add(mound);

    const baseY = L.plinthH * 0.92;
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rTrunkBase * 1.38, 0],
        [L.rTrunkBase * 1.32, 0.09 * S],
        [L.rTrunkBase * 1.12, 0.22 * S],
        [L.rTrunkBase * 0.98, 0.30 * S],
        [0, 0.30 * S]
    ], 18);
    const collar = markNamedPart(makeMesh('cactus_root_collar', collarGeo, matCollar));
    collar.position.set(0, baseY - 0.03 * S, 0);
    animGroup.add(collar);

    const trunkPath = [
        [0, baseY - 0.02 * S, 0],
        [0.015 * S, baseY + L.trunkH * 0.26, 0.01 * S],
        [-0.01 * S, baseY + L.trunkH * 0.58, -0.01 * S],
        [0.012 * S, baseY + L.trunkH * 0.84, 0.008 * S],
        [0.01 * S, baseY + L.trunkH * 0.94, 0.005 * S],
        [0.008 * S, baseY + L.trunkH, 0.004 * S]
    ];
    const trunkStations = [
        { t: 0.00, profile: trunkProfile, scale: L.rTrunkBase * 1.08 },
        { t: 0.16, profile: trunkProfile, scale: L.rTrunkBase * 0.96 },
        { t: 0.52, profile: trunkProfile, scale: L.rTrunkMid * 1.04 },
        { t: 0.86, profile: trunkProfile, scale: L.rTrunkTop * 1.02 },
        { t: 0.94, profile: trunkProfile, scale: L.rTrunkTop * 0.72 },
        { t: 0.985, profile: trunkProfile, scale: L.rTrunkTop * 0.32 },
        { t: 1.00, profile: trunkProfile, scale: L.rTrunkTop * 0.04 }
    ];
    const trunkGeo = makeLoftSurface(trunkPath, trunkStations, {
        tubularSeg: 20, radialSeg: 20,
        normalHint: [1, 0, 0], binormalHint: [0, 0, 1],
        smoothStep: true, smoothCapNormals: true
    });
    const trunkMesh = markNamedPart(makeMesh('cactus_trunk_core', trunkGeo, matSkin));
    animGroup.add(trunkMesh);

    const crownY = baseY + L.trunkH;
    const crownCapGeo = makeLatheProfile([
        [0, 0],
        [L.rTrunkTop * 0.44, 0],
        [L.rTrunkTop * 0.48, 0.025 * S],
        [L.rTrunkTop * 0.30, 0.05 * S],
        [0, 0.055 * S]
    ], 12);
    const crownCap = makeMesh('cactus_crown_areole', crownCapGeo, matSpine);
    crownCap.position.set(0.008 * S, crownY - 0.02 * S, 0.004 * S);
    animGroup.add(crownCap);

    const spineTuftGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [L.rSpine * 0.72, 0],
        [L.rSpine * 1.05, L.rSpine * 0.55],
        [L.rSpine * 0.35, L.rSpine * 1.45],
        [0, L.rSpine * 1.95]
    ], 6)));

    const spineSpecs = [
        [0.24, 0.18], [0.36, 1.44], [0.48, 2.70], [0.60, 3.96],
        [0.72, 5.22], [0.80, 0.80], [0.54, 4.55], [0.30, 3.30]
    ];
    for (let si = 0; si < spineSpecs.length; si++) {
        const [fracY, ang] = spineSpecs[si];
        const sy = baseY + L.trunkH * fracY;
        const rAtY = L.rTrunkMid * (1.02 - 0.10 * fracY);
        const tuft = makeMesh(`cactus_trunk_spine_${si + 1}`, spineTuftGeo, matSpine);
        tuft.position.set(Math.cos(ang) * (rAtY - 0.012 * S), sy, Math.sin(ang) * (rAtY - 0.012 * S));
        tuft.rotation.set(0, -ang + Math.PI * 0.5, 0);
        tuft.rotateX(Math.PI * 0.48);
        animGroup.add(tuft);
    }

    const basePebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, {
        wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.35, scaleY: 0.68, scaleZ: 1.08, seed: 31
    })));
    for (const [pi, px, pz, ry, sc] of [
        [1, 0.44 * S, 0.34 * S, 0.5, 1.0],
        [2, -0.46 * S, -0.28 * S, 2.1, 0.86]
    ]) {
        const pebble = makeMesh(`desert_pebble_${pi}`, basePebbleGeo, matRock);
        pebble.position.set(px, L.plinthH + 0.015 * S, pz);
        pebble.rotation.y = ry;
        pebble.scale.setScalar(sc);
        animGroup.add(pebble);
    }
    basePebbleGeo.dispose();

    const armTips = [];
    const armConfigs = [
        { tag: 'l', yFrac: 0.42, yaw: 0.22, reach: 0.54 * S, rise: 0.88 * S, rScale: 1.0 },
        { tag: 'r', yFrac: 0.58, yaw: Math.PI - 0.28, reach: 0.48 * S, rise: 0.72 * S, rScale: 0.92 },
        { tag: 'b', yFrac: 0.34, yaw: -Math.PI * 0.62, reach: 0.45 * S, rise: 0.76 * S, rScale: 0.88 }
    ];

    for (let ai = 0; ai < L.armCount; ai++) {
        const cfg = armConfigs[ai];
        const ay = baseY + L.trunkH * cfg.yFrac;
        const rA = L.rArm * cfg.rScale;
        const cY = Math.cos(cfg.yaw), sY = Math.sin(cfg.yaw);
        const toW = (u, dy) => [cY * u, ay + dy, sY * u];
        const armPath = [
            toW(L.rTrunkMid * 0.42, 0),
            toW(L.rTrunkMid * 0.92 + cfg.reach * 0.32, -0.02 * S),
            toW(L.rTrunkMid * 0.95 + cfg.reach * 0.76, 0.04 * S),
            toW(L.rTrunkMid * 0.95 + cfg.reach, 0.24 * S),
            toW(L.rTrunkMid * 0.94 + cfg.reach * 1.02, cfg.rise * 0.62),
            toW(L.rTrunkMid * 0.92 + cfg.reach * 1.00, cfg.rise * 0.92),
            toW(L.rTrunkMid * 0.92 + cfg.reach * 1.00, cfg.rise)
        ];
        const armStations = [
            { t: 0.00, profile: armProfile, scale: rA * 0.72 },
            { t: 0.16, profile: armProfile, scale: rA * 0.82 },
            { t: 0.42, profile: armProfile, scale: rA * 1.04 },
            { t: 0.84, profile: armProfile, scale: rA * 0.96 },
            { t: 0.94, profile: armProfile, scale: rA * 0.64 },
            { t: 1.00, profile: armProfile, scale: rA * 0.05 }
        ];
        const armGeo = makeLoftSurface(armPath, armStations, {
            tubularSeg: 18, radialSeg: 16,
            normalHint: [-sY, 0, cY],
            smoothStep: true, smoothCapNormals: true
        });
        const armMesh = markNamedPart(makeMesh(`cactus_arm_${cfg.tag}`, armGeo, matSkin));
        animGroup.add(armMesh);

        const jointCollarGeo = makeLatheProfile([
            [0, 0], [rA * 1.04, 0], [rA * 1.08, 0.04 * S], [rA * 0.96, 0.08 * S], [0, 0.08 * S]
        ], 12);
        const jointCollar = makeMesh(`cactus_arm_collar_${cfg.tag}`, jointCollarGeo, matCollar);
        jointCollar.position.set(cY * (L.rTrunkMid * 0.88), ay, sY * (L.rTrunkMid * 0.88));
        jointCollar.rotation.set(0, -cfg.yaw, -Math.PI * 0.5);
        animGroup.add(jointCollar);

        const elbowPos = toW(L.rTrunkMid * 0.95 + cfg.reach + rA * 0.88, 0.22 * S);
        const elbowSpine = makeMesh(`cactus_arm_spine_${cfg.tag}_a`, spineTuftGeo, matSpine);
        elbowSpine.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
        elbowSpine.rotation.set(0, -cfg.yaw + Math.PI * 0.5, 0);
        elbowSpine.rotateX(Math.PI * 0.45);
        animGroup.add(elbowSpine);

        const upperPos = toW(L.rTrunkMid * 0.94 + cfg.reach + rA * 0.84, cfg.rise * 0.68);
        const upperSpine = makeMesh(`cactus_arm_spine_${cfg.tag}_b`, spineTuftGeo, matSpine);
        upperSpine.position.set(upperPos[0], upperPos[1], upperPos[2]);
        upperSpine.rotation.set(0, -cfg.yaw + Math.PI * 0.5, 0);
        upperSpine.rotateX(Math.PI * 0.48);
        animGroup.add(upperSpine);

        armTips.push({ tag: cfg.tag, pos: toW(L.rTrunkMid * 0.92 + cfg.reach, ay - ay + cfg.rise), rA });
    }

    const addBlossom = (namePrefix, pos, bloomScale) => {
        const bCoreGeo = makeSmoothBlob(0.055 * bloomScale * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 0.82 });
        const bCore = markNamedPart(makeMesh(`${namePrefix}_core`, bCoreGeo, matBloomCore, false));
        bCore.position.set(pos[0], pos[1] + 0.04 * bloomScale * S, pos[2]);
        animGroup.add(bCore);

        const petalGeo = makeSmoothBlob(0.052 * bloomScale * S, {
            wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.72, scaleY: 0.45, scaleZ: 1.48
        });
        for (let k = 0; k < 5; k++) {
            const ang = (k / 5) * Math.PI * 2 + 0.3;
            const pet = makeMesh(`${namePrefix}_petal_${k + 1}`, petalGeo, matPetal);
            pet.position.set(
                pos[0] + Math.cos(ang) * 0.065 * bloomScale * S,
                pos[1] + 0.025 * bloomScale * S,
                pos[2] + Math.sin(ang) * 0.065 * bloomScale * S
            );
            pet.rotation.set(0, -ang + Math.PI * 0.5, 0);
            pet.rotateX(-0.42);
            animGroup.add(pet);
        }
        petalGeo.dispose();
    };

    if (L.hasBloomsAndRocks) {
        addBlossom('cactus_crown_bloom', [0.008 * S, crownY - 0.015 * S, 0.004 * S], 1.15);
        for (let bi = 0; bi < Math.min(2, armTips.length); bi++) {
            addBlossom(`cactus_arm_bloom_${armTips[bi].tag}`, [armTips[bi].pos[0], armTips[bi].pos[1] - 0.012 * S, armTips[bi].pos[2]], 0.85);
        }

        const babyX = -0.44 * S, babyZ = 0.38 * S;
        const babyPath = [
            [babyX, baseY - 0.03 * S, babyZ],
            [babyX, baseY + 0.12 * S, babyZ],
            [babyX, baseY + 0.25 * S, babyZ],
            [babyX, baseY + 0.32 * S, babyZ]
        ];
        const babyStations = [
            { t: 0.00, profile: armProfile, scale: L.rBaby * 0.82 },
            { t: 0.42, profile: armProfile, scale: L.rBaby * 1.04 },
            { t: 0.82, profile: armProfile, scale: L.rBaby * 0.74 },
            { t: 1.00, profile: armProfile, scale: L.rBaby * 0.08 }
        ];
        const babyGeo = makeLoftSurface(babyPath, babyStations, {
            tubularSeg: 12, radialSeg: 16,
            normalHint: [1, 0, 0], binormalHint: [0, 0, 1],
            smoothStep: true, smoothCapNormals: true
        });
        const babyCactus = markNamedPart(makeMesh('cactus_baby_barrel', babyGeo, matSkin));
        animGroup.add(babyCactus);
        addBlossom('cactus_baby_bloom', [babyX, baseY + 0.30 * S, babyZ], 0.62);

        const heroRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, {
            wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.28, scaleY: 0.78, scaleZ: 1.05, seed: 53
        })));
        const heroRock = markNamedPart(makeMesh('desert_hero_boulder', heroRockGeo, matRock));
        heroRock.position.set(0.46 * S, L.plinthH + 0.08 * S, -0.34 * S);
        heroRock.rotation.y = 0.72;
        animGroup.add(heroRock);

        const trailStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.38 * S, 0.14 * S, 0.04 * S, 2, 2.45, 0.86));
        const trailStone = markNamedPart(makeMesh('desert_trail_stone', trailStoneGeo, matRock));
        trailStone.position.set(0.38 * S, L.plinthH + 0.15 * S, 0.42 * S);
        trailStone.rotation.set(-0.08, -0.36, 0.04);
        animGroup.add(trailStone);

        const motifMat = makeCanvasDecal('mat_desert_trail_glyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.rock, primaryColor: '#F4E3B8', accentColor: pal.sand
            });
        }, { width: 512, height: 512, roughness: 0.48, metalness: 0.06 });
        mountSurfaceDecal('desert_trail_stone_glyph', trailStone, motifMat, [0.22 * S, 0.24 * S], {
            face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    spineTuftGeo.dispose();

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.78], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0.008 * S, crownY + 0.04 * S, 0.004 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_cactus_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(trunkMesh, { name: 'col_cactus_trunk', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}