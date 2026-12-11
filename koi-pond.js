// Asset: koi_pond | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Zen miniature diorama koi pond with swimming vinyl koi, bonsai maple, bamboo shishi-odoshi, optional vermilion bridge & stone toro lantern.
// 4-view vinyl_chibi polish: stepped stone plinth, mossy shoreline boulders, lily pads & lotus, localized warm amber night lantern glow.

export const meta = {
    id: 'koi_pond',
    name: 'Zen Koi Pond',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['scenic_diorama', 'water_feature', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['koi_pond', 'zen_garden', 'feudal_japan', 'pond', 'water', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'autumn_maple', options: ['autumn_maple', 'spring_sakura', 'jade_moss'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pondRadius: { type: 'number', group: 'proportion', default: 1.95, min: 1.65, max: 2.25, step: 0.15 },
        koiCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasBridgeAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Maple Pond', values: { colorway: 'autumn_maple', accentColor: '', pondRadius: 1.95, koiCount: 5, hasBridgeAndLantern: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quiet Moss Pool', values: { colorway: 'jade_moss', accentColor: '', pondRadius: 1.65, koiCount: 3, hasBridgeAndLantern: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sakura Garden', values: { colorway: 'spring_sakura', accentColor: '', pondRadius: 2.25, koiCount: 7, hasBridgeAndLantern: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Night Pond', values: { colorway: 'autumn_maple', accentColor: '#FF9E2C', pondRadius: 1.95, koiCount: 6, hasBridgeAndLantern: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Sakura Reflection', values: { colorway: 'spring_sakura', accentColor: '#FFB7C5', pondRadius: 2.1, koiCount: 4, hasBridgeAndLantern: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['japanese_torii_gate', 'zen_stone_lantern', 'wooden_garden_bench', 'bonsai_maple_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeSmoothBlob, makeImplicitBlob, makeLoftSurface, makeTaperedTube, makeStrutBetween,
        makeBranchingTree, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, inferWorldTerrainRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['autumn_maple', 'spring_sakura', 'jade_moss'], 'autumn_maple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pondRadius = clamp(options.pondRadius, 1.65, 2.25, 1.95);
    const koiCount = clampInt(options.koiCount, 3, 7, 5);
    const hasBridgeAndLantern = options.hasBridgeAndLantern !== undefined ? Boolean(options.hasBridgeAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pondRadius, koiCount, hasBridgeAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        autumn_maple: {
            stone: '#7A818B', stoneDark: '#5A616B', moss: '#5B8F45', soil: '#6D543D',
            water: '#2F95A8', waterBed: '#1B4954', foliage: '#C94436', foliageHi: '#E8743B',
            bridge: '#B8362B', bridgeTrim: '#5B3420', bamboo: '#7DA24E', lotus: '#F4A0B5', glow: '#FF9E2C'
        },
        spring_sakura: {
            stone: '#848A94', stoneDark: '#616873', moss: '#64A64E', soil: '#745B43',
            water: '#3AA6B8', waterBed: '#1F5360', foliage: '#F29BB2', foliageHi: '#FFD0DC',
            bridge: '#A93832', bridgeTrim: '#663B24', bamboo: '#86AC56', lotus: '#FFF0F5', glow: '#FFB85C'
        },
        jade_moss: {
            stone: '#70797E', stoneDark: '#4F575C', moss: '#4C8A47', soil: '#634E3A',
            water: '#2A8A8E', waterBed: '#174247', foliage: '#3D834D', foliageHi: '#62A863',
            bridge: '#7E4D2B', bridgeTrim: '#4E2F1B', bamboo: '#6D9646', lotus: '#F7C6D0', glow: '#FFA93A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.autumn_maple;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rPlinth = (pondRadius + 0.52) * S;
    const rBerm = (pondRadius + 0.34) * S;
    const rWater = (pondRadius - 0.14) * S;
    const plinthH = 0.28 * S;
    const bermTopY = 0.44 * S;
    const waterBotY = 0.20 * S;
    const waterTopY = 0.35 * S;

    const L = strictLayout({
        S,
        rPlinth,
        rBerm,
        rWater,
        plinthH,
        bermTopY,
        waterBotY,
        waterTopY,
        koiCount,
        hasBridgeAndLantern
    });

    const matStone = makeMat('mat_pond_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matStoneDark = makeMat('mat_pond_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.02 });
    const matMoss = makeMat('mat_pond_moss', 'primary_surface', { color: pal.moss, roughness: 0.85, metalness: 0.02 });
    const matSoil = makeMat('mat_pond_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.02 });
    const matWaterBed = makeMat('mat_pond_bed', 'stone_mineral', { color: pal.waterBed, roughness: 0.86, metalness: 0.02 });
    const matWater = makeMat('mat_pond_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.62,
        depthWrite: false, side: THREE.FrontSide
    });
    const matFoam = makeMat('mat_pond_foam', 'glass_clear', {
        color: '#E8F9FC', roughness: 0.14, metalness: 0.08, transparent: true, opacity: 0.78,
        depthWrite: false, side: THREE.FrontSide
    });
    const matBark = makeMat('mat_pond_bark', 'wood_natural', { color: '#61412A', roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matFoliage = makeMat('mat_pond_foliage', 'cloth_accent', { color: pal.foliage, roughness: 0.56, metalness: 0.02 });
    const matFoliageHi = makeMat('mat_pond_foliage_hi', 'cloth_accent', { color: pal.foliageHi, roughness: 0.52, metalness: 0.02 });
    const matBridge = makeMat('mat_pond_bridge', 'wood_natural', { color: pal.bridge, roughness: 0.62, metalness: 0.04 });
    const matBridgeTrim = makeMat('mat_pond_bridge_trim', 'wood_natural', { color: pal.bridgeTrim, roughness: 0.74, metalness: 0.03 });
    const matBamboo = makeMat('mat_pond_bamboo', 'wood_natural', { color: pal.bamboo, roughness: 0.54, metalness: 0.04 });
    const matBrass = makeMat('mat_pond_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matLily = makeMat('mat_pond_lily', 'primary_surface', { color: '#469448', roughness: 0.44, metalness: 0.04 });
    const matLotus = makeMat('mat_pond_lotus', 'cloth_accent', { color: pal.lotus, roughness: 0.42, metalness: 0.03 });
    const matKoiOrange = makeMat('mat_koi_orange', 'organic_skin', { color: '#EC582E', roughness: 0.34, metalness: 0.06, microKind: 'scales' });
    const matKoiGold = makeMat('mat_koi_gold', 'organic_skin', { color: '#F2AE30', roughness: 0.34, metalness: 0.08, microKind: 'scales' });
    const matKoiWhite = makeMat('mat_koi_white', 'organic_skin', { color: '#F7F2E7', roughness: 0.36, metalness: 0.05, microKind: 'scales' });
    const matKoiFin = makeMat('mat_koi_fin', 'organic_skin', { color: '#FFF4E0', roughness: 0.30, metalness: 0.04 });
    const matLanternGlow = makeMat('mat_pond_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.autumn_maple;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pond_stone) matByName.mat_pond_stone.color.set(p.stone);
        if (matByName.mat_pond_stone_dark) matByName.mat_pond_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_pond_moss) matByName.mat_pond_moss.color.set(p.moss);
        if (matByName.mat_pond_water) matByName.mat_pond_water.color.set(p.water);
        if (matByName.mat_pond_bed) matByName.mat_pond_bed.color.set(p.waterBed);
        if (matByName.mat_pond_foliage) matByName.mat_pond_foliage.color.set(p.foliage);
        if (matByName.mat_pond_foliage_hi) matByName.mat_pond_foliage_hi.color.set(p.foliageHi);
        if (matByName.mat_pond_bridge) matByName.mat_pond_bridge.color.set(p.bridge);
        if (matByName.mat_pond_bridge_trim) matByName.mat_pond_bridge_trim.color.set(p.bridgeTrim);
        if (matByName.mat_pond_bamboo) matByName.mat_pond_bamboo.color.set(p.bamboo);
        if (matByName.mat_pond_lotus) matByName.mat_pond_lotus.color.set(p.lotus);
        if (matByName.mat_pond_lantern_glow) {
            matByName.mat_pond_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_pond_lantern_glow, g, 0.20);
            setNightEmissive(matByName.mat_pond_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary Diorama Plinth, Mossy Earth Rim & Water Basin
    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, 0.05 * S],
        [L.rPlinth, L.plinthH - 0.05 * S],
        [L.rPlinth * 0.96, L.plinthH],
        [0, L.plinthH]
    ], 28);
    const plinthMesh = markNamedPart(makeMesh('pond_stone_plinth', plinthGeo, matStone));
    animGroup.add(plinthMesh);

    const bermGeo = makeLatheProfile([
        [L.rWater - 0.08 * S, L.waterBotY],
        [L.rWater + 0.05 * S, L.bermTopY - 0.02 * S],
        [L.rWater + 0.24 * S, L.bermTopY],
        [L.rBerm, L.bermTopY - 0.06 * S],
        [L.rBerm + 0.06 * S, L.plinthH - 0.02 * S],
        [L.rWater - 0.08 * S, L.plinthH - 0.02 * S],
        [L.rWater - 0.08 * S, L.waterBotY]
    ], 28);
    const bermMesh = markNamedPart(makeMesh('pond_moss_berm', bermGeo, matMoss));
    animGroup.add(bermMesh);

    const bedGeo = makeLatheProfile([
        [0, L.waterBotY - 0.04 * S],
        [L.rWater + 0.06 * S, L.waterBotY - 0.04 * S],
        [L.rWater + 0.06 * S, L.waterBotY + 0.03 * S],
        [L.rWater * 0.86, L.waterBotY],
        [0, L.waterBotY]
    ], 24);
    const bedMesh = makeMesh('pond_basin_bed', bedGeo, matWaterBed);
    animGroup.add(bedMesh);

    const waterGeo = makeLatheProfile([
        [0, L.waterBotY + 0.01 * S],
        [L.rWater + 0.03 * S, L.waterBotY + 0.01 * S],
        [L.rWater + 0.03 * S, L.waterTopY],
        [0, L.waterTopY]
    ], 28);
    const waterMesh = markNamedPart(makeMesh('water_surface', waterGeo, matWater, false));
    animGroup.add(waterMesh);

    // Front plinth stone plaque with 512px East Asian wadang motif
    const plaqueMesh = makeMesh('pond_front_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.14 * S, 0.025 * S, 2, 2.4)), matStoneDark);
    plaqueMesh.position.set(0, L.plinthH * 0.56, L.rPlinth - 0.03 * S);
    animGroup.add(plaqueMesh);
    const wadangMat = makeCanvasDecal('mat_pond_wadang', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', { bgColor: pal.stoneDark, primaryColor: '#E5B85C', accentColor: pal.bridge });
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.40, metalness: 0.16 });
    mountSurfaceDecal('pond_plaque_crest', plaqueMesh, wadangMat, [0.18 * S, 0.18 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. River Pebbles on Pond Floor + Shoreline Boulders + Stepping Stones
    const pebbleGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.1 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.3;
        const dist = L.rWater * (0.28 + (i % 3) * 0.22);
        const peb = makeMesh(`pond_pebble_${i + 1}`, pebbleGeo, i % 2 === 0 ? matStone : matStoneDark);
        peb.position.set(Math.cos(ang) * dist, L.waterBotY + 0.02 * S, Math.sin(ang) * dist);
        peb.rotation.y = rand() * Math.PI * 2;
        peb.scale.setScalar(0.8 + (i % 3) * 0.24);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    const boulderAngles = [-2.55, -2.05, -1.55, -0.95, -0.45, 0.35, 1.05, 2.35, 2.85];
    for (let i = 0; i < boulderAngles.length; i++) {
        const ang = boulderAngles[i];
        const rRad = (0.22 + (i % 3) * 0.07) * S;
        const dist = L.rWater + 0.14 * S;
        const bx = Math.cos(ang) * dist;
        const bz = Math.sin(ang) * dist;
        const bGeo = i % 3 === 0
            ? makeImplicitBlob([
                { op: 'add', pos: [0, 0, 0], r: rRad },
                { op: 'add', pos: [rRad * 0.55, -rRad * 0.15, rRad * 0.2], r: rRad * 0.72 }
            ], { resolution: 14, noiseAmp: 0.025, seed: 20 + i })
            : makeSmoothBlob(rRad, { wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.76, scaleZ: 1.08, seed: 40 + i });
        const rock = makeMesh(`shore_boulder_${i + 1}`, bGeo, i % 2 === 0 ? matStone : matStoneDark);
        rock.position.set(bx, L.bermTopY - 0.05 * S, bz);
        rock.rotation.set((rand() - 0.5) * 0.08, ang + 0.6, (rand() - 0.5) * 0.08);
        animGroup.add(rock);
    }

    const stepGeo = makeRoundedBox(0.46 * S, 0.10 * S, 0.32 * S, 0.04 * S, 2, 2.3);
    const stepCoords = [
        [-0.36 * S, L.rWater + 0.22 * S, 0.12],
        [0.08 * S, L.rWater + 0.26 * S, -0.08],
        [0.48 * S, L.rWater + 0.18 * S, 0.18]
    ];
    for (let i = 0; i < stepCoords.length; i++) {
        const [sx, sz, ry] = stepCoords[i];
        const step = makeMesh(`stepping_stone_${i + 1}`, stepGeo, matStone);
        step.position.set(sx, L.bermTopY + 0.01 * S, sz);
        step.rotation.y = ry;
        animGroup.add(step);
    }
    stepGeo.dispose();

    // 3. Sculpted Vinyl-Chibi Koi Fish (Embedded inside Water Volume)
    const koiBodyGeo = makeLoftSurface(
        [
            [0, 0, 0.24 * S],
            [0, 0.008 * S, 0.12 * S],
            [0, 0.006 * S, -0.02 * S],
            [0, 0, -0.15 * S],
            [0, 0, -0.24 * S]
        ],
        [
            { t: 0.0, profile: 'circle', scaleX: 0.016 * S, scaleY: 0.014 * S },
            { t: 0.25, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.058 * S },
            { t: 0.55, profile: 'circle', scaleX: 0.062 * S, scaleY: 0.054 * S },
            { t: 0.82, profile: 'circle', scaleX: 0.026 * S, scaleY: 0.030 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.012 * S, scaleY: 0.020 * S }
        ],
        { tubularSeg: 10, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
    );
    const koiTailGeo = makeBeveledExtrude([
        [0, 0.018 * S],
        [-0.12 * S, 0.068 * S],
        [-0.085 * S, 0],
        [-0.12 * S, -0.068 * S],
        [0, -0.018 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S });
    const koiPecGeo = makeBeveledExtrude([
        [0, 0],
        [0.09 * S, -0.03 * S],
        [0.07 * S, -0.075 * S],
        [0.01 * S, -0.045 * S]
    ], 0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S });
    const koiDorsalGeo = makeBeveledExtrude([
        [0.05 * S, 0],
        [-0.06 * S, 0.045 * S],
        [-0.09 * S, 0.022 * S],
        [-0.06 * S, 0]
    ], 0.010 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S });
    const koiSpotGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1.05, scaleY: 0.42, scaleZ: 1.25 });

    const koiMats = [matKoiOrange, matKoiWhite, matKoiGold];
    for (let i = 0; i < L.koiCount; i++) {
        const koiGrp = makeGroup(`koi_fish_${i + 1}`);
        const ang = (i / L.koiCount) * Math.PI * 2 + 0.45;
        const orbitR = L.rWater * (i % 2 === 0 ? 0.44 : 0.64);
        const kx = Math.cos(ang) * orbitR;
        const kz = Math.sin(ang) * orbitR;
        const heading = -ang + Math.PI * 0.05;
        const kScale = 0.88 + (i % 3) * 0.14;

        const bodyMat = koiMats[i % koiMats.length];
        const body = makeMesh(`koi_body_${i + 1}`, koiBodyGeo, bodyMat);
        const tail = makeMesh(`koi_tail_${i + 1}`, koiTailGeo, matKoiFin);
        tail.position.set(0, 0, -0.22 * S);
        tail.rotation.y = (i % 2 === 0 ? 0.24 : -0.24);
        const dorsal = makeMesh(`koi_dorsal_${i + 1}`, koiDorsalGeo, matKoiFin);
        dorsal.position.set(0, 0.045 * S, 0.02 * S);
        const pecL = makeMesh(`koi_pec_l_${i + 1}`, koiPecGeo, matKoiFin);
        pecL.position.set(0.045 * S, -0.012 * S, 0.08 * S);
        const pecR = makeMesh(`koi_pec_r_${i + 1}`, koiPecGeo, matKoiFin);
        pecR.position.set(-0.045 * S, -0.012 * S, 0.08 * S);
        pecR.rotation.z = Math.PI;
        koiGrp.add(body, tail, dorsal, pecL, pecR);

        if (i % 3 === 1) {
            const spot = makeMesh(`koi_tancho_spot_${i + 1}`, koiSpotGeo, matKoiOrange);
            spot.position.set(0, 0.044 * S, 0.10 * S);
            koiGrp.add(spot);
        }

        koiGrp.position.set(kx, L.waterTopY - 0.036 * S, kz);
        koiGrp.rotation.y = heading;
        koiGrp.scale.setScalar(kScale);
        animGroup.add(koiGrp);
    }
    koiBodyGeo.dispose();
    koiTailGeo.dispose();
    koiPecGeo.dispose();
    koiDorsalGeo.dispose();
    koiSpotGeo.dispose();

    // 4. Lily Pads & Lotus Blossoms on Water Surface
    const lilyPts = [];
    const lilySegs = 14;
    for (let k = 0; k <= lilySegs; k++) {
        const a = 0.22 + (k / lilySegs) * (Math.PI * 2 - 0.44);
        lilyPts.push([Math.cos(a) * 0.21 * S, Math.sin(a) * 0.21 * S]);
    }
    lilyPts.push([0, 0]);
    const lilyGeo = makeBeveledExtrude(lilyPts, 0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.01 * S });
    const lotusOuterGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0.015 * S], [0.105 * S, 0.055 * S], [0.068 * S, 0.072 * S], [0, 0.032 * S]
    ], 10);
    const lotusCoreGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.72 });

    const lilyPositions = [
        [-L.rWater * 0.56, L.rWater * 0.36, 1.05, true],
        [-L.rWater * 0.34, L.rWater * 0.58, 0.82, false],
        [L.rWater * 0.52, L.rWater * 0.44, 0.94, true],
        [L.rWater * 0.62, -L.rWater * 0.12, 0.86, false],
        [-L.rWater * 0.16, -L.rWater * 0.62, 0.96, true]
    ];
    for (let i = 0; i < lilyPositions.length; i++) {
        const [lx, lz, lScale, hasFlower] = lilyPositions[i];
        const pad = makeMesh(`lily_pad_${i + 1}`, lilyGeo, matLily);
        pad.position.set(lx, L.waterTopY - 0.004 * S, lz);
        pad.rotation.y = i * 1.35 + 0.4;
        pad.scale.setScalar(lScale);
        animGroup.add(pad);

        if (hasFlower) {
            const flower = makeMesh(`lotus_blossom_${i + 1}`, lotusOuterGeo, matLotus);
            flower.position.set(lx, L.waterTopY + 0.010 * S, lz);
            const stamen = makeMesh(`lotus_stamen_${i + 1}`, lotusCoreGeo, matKoiGold);
            stamen.position.set(lx, L.waterTopY + 0.056 * S, lz);
            animGroup.add(flower, stamen);
        }
    }
    lilyGeo.dispose();
    lotusOuterGeo.dispose();
    lotusCoreGeo.dispose();

    // 5. Hero Asymmetric Focal Accent #1: Japanese Maple / Sakura Bonsai Tree (Back-Left)
    const treeGroup = markNamedPart(makeGroup('pond_bonsai_tree'));
    const treeX = -L.rWater * 0.76;
    const treeZ = -L.rWater * 0.72;
    const treeRes = makeBranchingTree('bonsai_trunk', matBark, {
        trunkHeight: 1.28 * S, baseRadius: 0.14 * S, rootFlare: 1.65,
        branchCount: 4, subBranches: 1, lean: 0.26, seed: 77
    });
    treeRes.group.position.set(treeX, L.bermTopY - 0.06 * S, treeZ);
    treeRes.group.rotation.y = 0.65;
    treeGroup.add(treeRes.group);

    const puffSpecs = [
        [0.02 * S, 1.38 * S, 0.14 * S, 0.48 * S, 1.35, 0.68, 1.15, matFoliage],
        [0.44 * S, 1.18 * S, 0.42 * S, 0.38 * S, 1.30, 0.65, 1.18, matFoliageHi],
        [-0.36 * S, 1.24 * S, -0.18 * S, 0.36 * S, 1.25, 0.66, 1.10, matFoliage],
        [0.16 * S, 1.56 * S, 0.06 * S, 0.32 * S, 1.22, 0.70, 1.12, matFoliageHi]
    ];
    for (let i = 0; i < puffSpecs.length; i++) {
        const [px, py, pz, rPuff, sx, sy, sz, fMat] = puffSpecs[i];
        const puffGeo = makeSmoothBlob(rPuff, { wSeg: 12, hSeg: 9, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 100 + i });
        const puff = makeMesh(`bonsai_canopy_${i + 1}`, puffGeo, fMat);
        puff.position.set(treeX + px, L.bermTopY - 0.06 * S + py, treeZ + pz);
        treeGroup.add(puff);
    }
    animGroup.add(treeGroup);

    // 6. Hero Asymmetric Focal Accent #2: Bamboo Shishi-Odoshi Water Spout (Back-Right)
    const spoutGroup = markNamedPart(makeGroup('bamboo_shishi_odoshi'));
    const spX = L.rWater * 0.78;
    const spZ = -L.rWater * 0.74;
    const bamPostGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.042 * S, 0.24 * S], [0.048 * S, 0.255 * S],
        [0.040 * S, 0.27 * S], [0.038 * S, 0.56 * S], [0.044 * S, 0.575 * S],
        [0.038 * S, 0.64 * S], [0, 0.64 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`bamboo_post_${sgn > 0 ? 'l' : 'r'}`, bamPostGeo, matBamboo);
        post.position.set(spX + sgn * 0.10 * S, L.bermTopY - 0.06 * S, spZ - sgn * 0.08 * S);
        spoutGroup.add(post);
    }
    bamPostGeo.dispose();

    makeStrutBetween('bamboo_crossbar', [spX - 0.13 * S, L.bermTopY + 0.44 * S, spZ + 0.10 * S], [spX + 0.13 * S, L.bermTopY + 0.44 * S, spZ - 0.10 * S], 0.022 * S, matBamboo, { parent: spoutGroup, embed: 0.015 * S });
    makeStrutBetween('bamboo_spout_tube', [spX + 0.22 * S, L.bermTopY + 0.56 * S, spZ - 0.20 * S], [spX - 0.26 * S, L.bermTopY + 0.32 * S, spZ + 0.24 * S], [0.048 * S, 0.042 * S], matBamboo, { parent: spoutGroup, embed: 0.02 * S });

    const splashX = spX - 0.42 * S;
    const splashZ = spZ + 0.40 * S;
    const streamGeo = makeTaperedTube([
        [spX - 0.24 * S, L.bermTopY + 0.32 * S, spZ + 0.22 * S],
        [spX - 0.36 * S, L.bermTopY + 0.18 * S, spZ + 0.34 * S],
        [splashX, L.waterTopY - 0.02 * S, splashZ]
    ], [0.022 * S, 0.018 * S, 0.026 * S], 10, 8);
    spoutGroup.add(makeMesh('spout_water_stream', streamGeo, matFoam, false));

    const rippleGeo = makeLatheProfile([
        [0.04 * S, 0], [0.16 * S, 0], [0.16 * S, 0.014 * S], [0.04 * S, 0.014 * S], [0.04 * S, 0]
    ], 16);
    const rippleMesh = makeMesh('spout_splash_ripple', rippleGeo, matFoam, false);
    rippleMesh.position.set(splashX, L.waterTopY - 0.004 * S, splashZ);
    spoutGroup.add(rippleMesh);
    animGroup.add(spoutGroup);

    // 7. Conditional Structure: Arched Vermilion Footbridge & Carved Stone Toro Lantern
    let bridgeGroup = null;
    if (L.hasBridgeAndLantern) {
        bridgeGroup = markNamedPart(makeGroup('zen_arched_bridge'));
        const spanHalf = L.rWater * 0.96;
        const archLift = 0.44 * S;
        const bridgeW = 0.72 * S;
        const bridgeYaw = -0.32;
        bridgeGroup.position.set(0.18 * S, L.bermTopY - 0.03 * S, 0.22 * S);
        bridgeGroup.rotation.y = bridgeYaw;

        const abutGeo = makeRoundedBox(0.32 * S, 0.14 * S, bridgeW + 0.18 * S, 0.03 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const abut = makeMesh(`bridge_abutment_${sx > 0 ? 'l' : 'r'}`, abutGeo, matStoneDark);
            abut.position.set(sx * (spanHalf + 0.06 * S), 0.02 * S, 0);
            bridgeGroup.add(abut);
        }
        abutGeo.dispose();

        const plankCount = 11;
        const plankGeo = makeRoundedBox(0.24 * S, 0.055 * S, bridgeW, 0.014 * S, 1, 2.5);
        const railCurveL = [];
        const railCurveR = [];
        const stringerL = [];
        const stringerR = [];
        for (let i = 0; i < plankCount; i++) {
            const u = -1 + (i / (plankCount - 1)) * 2;
            const px = u * spanHalf;
            const py = (1 - u * u) * archLift + 0.06 * S;
            const slope = Math.atan2(-2 * u * archLift, spanHalf);
            const plank = makeMesh(`bridge_plank_${i + 1}`, plankGeo, matBridgeTrim);
            plank.position.set(px, py, 0);
            plank.rotation.z = slope;
            bridgeGroup.add(plank);
            stringerL.push([px, py - 0.04 * S, bridgeW * 0.44]);
            stringerR.push([px, py - 0.04 * S, -bridgeW * 0.44]);
            railCurveL.push([px, py + 0.42 * S, bridgeW * 0.46]);
            railCurveR.push([px, py + 0.42 * S, -bridgeW * 0.46]);
        }
        plankGeo.dispose();

        bridgeGroup.add(makeMesh('bridge_stringer_l', makeTaperedTube(stringerL, 0.048 * S, 12, 8), matBridge));
        bridgeGroup.add(makeMesh('bridge_stringer_r', makeTaperedTube(stringerR, 0.048 * S, 12, 8), matBridge));
        bridgeGroup.add(makeMesh('bridge_handrail_l', makeTaperedTube(railCurveL, 0.034 * S, 12, 8), matBridge));
        bridgeGroup.add(makeMesh('bridge_handrail_r', makeTaperedTube(railCurveR, 0.034 * S, 12, 8), matBridge));

        const postGeo = makeRoundedBox(0.08 * S, 0.48 * S, 0.08 * S, 0.015 * S, 1, 2.5);
        const finialGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.052 * S, 0.04 * S], [0.032 * S, 0.08 * S], [0, 0.11 * S]
        ], 10);
        for (const u of [-0.94, 0, 0.94]) {
            const px = u * spanHalf;
            const py = (1 - u * u) * archLift + 0.06 * S;
            for (const sz of [-1, 1]) {
                const post = makeMesh(`bridge_post_${u < 0 ? 'r' : u > 0 ? 'l' : 'm'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBridge);
                post.position.set(px, py + 0.22 * S, sz * bridgeW * 0.46);
                const fin = makeMesh(`bridge_finial_${u < 0 ? 'r' : u > 0 ? 'l' : 'm'}_${sz > 0 ? 'f' : 'b'}`, finialGeo, matBrass);
                fin.position.set(px, py + 0.45 * S, sz * bridgeW * 0.46);
                bridgeGroup.add(post, fin);
            }
        }
        postGeo.dispose();
        finialGeo.dispose();
        animGroup.add(bridgeGroup);

        // Carved Stone Toro Lantern (Front-Left Shoreline, Clamped Inside Plinth)
        const lanternGroup = markNamedPart(makeGroup('zen_stone_lantern'));
        const lanX = -L.rWater * 0.88;
        const lanZ = L.rWater * 0.56;
        lanternGroup.position.set(lanX, L.bermTopY - 0.04 * S, lanZ);

        const lanBaseGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, 0.08 * S], [0.11 * S, 0.14 * S],
            [0.095 * S, 0.46 * S], [0.20 * S, 0.54 * S], [0.22 * S, 0.60 * S], [0, 0.60 * S]
        ], 6);
        lanternGroup.add(makeMesh('lantern_pedestal', lanBaseGeo, matStone));

        const fireCore = makeMesh('lantern_firebox_glow', makeRoundedBox(0.18 * S, 0.20 * S, 0.18 * S, 0.02 * S, 1, 2.5), matLanternGlow, false);
        fireCore.position.set(0, 0.70 * S, 0);
        lanternGroup.add(fireCore);

        const pilGeo = makeRoundedBox(0.045 * S, 0.24 * S, 0.045 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const pil = makeMesh(`lantern_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilGeo, matStoneDark);
                pil.position.set(sx * 0.11 * S, 0.70 * S, sz * 0.11 * S);
                lanternGroup.add(pil);
            }
        }
        pilGeo.dispose();

        const lanRoofGeo = makeLatheProfile([
            [0, 0.80 * S], [0.30 * S, 0.80 * S], [0.28 * S, 0.86 * S],
            [0.14 * S, 0.96 * S], [0.06 * S, 1.00 * S], [0.085 * S, 1.06 * S], [0, 1.16 * S]
        ], 6);
        lanternGroup.add(makeMesh('lantern_pagoda_roof', lanRoofGeo, matStone));
        animGroup.add(lanternGroup);
    } else {
        // Open Zen Reflection Mode: Extra Reeds & Shoreline Stone Cluster
        const reedGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.014 * S, 0.54 * S], [0, 0.60 * S]
        ], 8);
        const headGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0.03 * S], [0.026 * S, 0.13 * S], [0, 0.16 * S]
        ], 8);
        const reedCoords = [
            [-L.rWater * 0.84, L.rWater * 0.44, 0.08],
            [-L.rWater * 0.78, L.rWater * 0.54, -0.10],
            [L.rWater * 0.80, L.rWater * 0.42, 0.12],
            [L.rWater * 0.86, L.rWater * 0.30, -0.07]
        ];
        for (let i = 0; i < reedCoords.length; i++) {
            const [rx, rz, tilt] = reedCoords[i];
            const stalk = makeMesh(`pond_reed_stalk_${i + 1}`, reedGeo, matBamboo);
            stalk.position.set(rx, L.bermTopY - 0.05 * S, rz);
            stalk.rotation.z = tilt;
            const head = makeMesh(`pond_reed_head_${i + 1}`, headGeo, matSoil);
            head.position.set(rx - Math.sin(tilt) * 0.44 * S, L.bermTopY + 0.38 * S, rz);
            head.rotation.z = tilt;
            animGroup.add(stalk, head);
        }
        reedGeo.dispose();
        headGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.bermTopY, L.rWater + 0.28 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.waterTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_pond_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(treeGroup, { name: 'col_pond_bonsai', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    if (bridgeGroup) {
        addAutoCollider(bridgeGroup, { name: 'col_pond_bridge', type: 'box', parentNode: animGroup, layer: 'architecture' });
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