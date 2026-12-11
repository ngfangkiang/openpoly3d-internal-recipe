// Asset: tiered_plaza_fountain | Pack: greco_roman | OpenPoly3D V1.0 Recipe
// Tiered Classical Plaza Fountain with octagonal plinth, gadrooned bowls, arcing water jets, bronze spouts, and plaza lanterns.

export const meta = {
    id: 'tiered_plaza_fountain',
    name: 'Tiered Plaza Fountain',
    pack: 'greco_roman',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['plaza_centerpiece', 'water_feature', 'night_uplights'],
    sceneTags: ['fountain', 'plaza', 'landmark', 'water', 'classical', 'stone', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_bronze', options: ['travertine_bronze', 'carrara_azure', 'verdigris_granite'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        basinRadius: { type: 'number', group: 'proportion', default: 2.3, min: 1.9, max: 2.7, step: 0.2 },
        hasLanternBollards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Travertine Grand Fountain', values: { colorway: 'travertine_bronze', accentColor: '', tierCount: 3, basinRadius: 2.3, hasLanternBollards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Courtyard Two-Tier', values: { colorway: 'travertine_bronze', accentColor: '', tierCount: 2, basinRadius: 1.9, hasLanternBollards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Carrara Plaza', values: { colorway: 'carrara_azure', accentColor: '', tierCount: 3, basinRadius: 2.7, hasLanternBollards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Illuminated Night Plaza', values: { colorway: 'verdigris_granite', accentColor: '#00E5FF', tierCount: 3, basinRadius: 2.3, hasLanternBollards: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Two-Tier Promenade', values: { colorway: 'carrara_azure', accentColor: '#FF9E2C', tierCount: 2, basinRadius: 2.5, hasLanternBollards: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['marble_plaza_bench', 'classical_colonnade_arch', 'plaza_lantern_post', 'terracotta_planter_urn'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_bronze', 'carrara_azure', 'verdigris_granite'], 'travertine_bronze');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tierCount = clampInt(options.tierCount, 2, 3, 3);
    const basinRadius = clamp(options.basinRadius, 1.9, 2.7, 2.3);
    const hasLanternBollards = options.hasLanternBollards !== undefined ? Boolean(options.hasLanternBollards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tierCount, basinRadius, hasLanternBollards, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        travertine_bronze: { stone: '#E7DEC8', stoneDark: '#B9AE97', bronze: '#B58442', mosaic: '#2F8A9C', water: '#5ACCE6', foam: '#E8F9FC', foliage: '#4E9A47', glow: '#FF9E2C' },
        carrara_azure: { stone: '#EFF2F5', stoneDark: '#BCC4CE', bronze: '#D4A24C', mosaic: '#2B6CB0', water: '#66D4F4', foam: '#F0FAFF', foliage: '#3B8C5A', glow: '#FFBE42' },
        verdigris_granite: { stone: '#7C858C', stoneDark: '#535B63', bronze: '#4F9A8A', mosaic: '#246B7A', water: '#4EC4D8', foam: '#E2F7FA', foliage: '#3D7E52', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_bronze;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const rPlinthLower = rBasin + 0.84 * S;
    const rPlinthUpper = rBasin + 0.24 * S;
    const step1H = 0.20 * S;
    const step2H = 0.16 * S;
    const basinBaseY = step1H + step2H - 0.02 * S;
    const basinH = 0.78 * S;
    const yMainWater = basinBaseY + basinH - 0.16 * S;

    const rPedestal = 0.56 * S;
    const pedTopY = basinBaseY + 1.48 * S;
    const rTier1 = Math.min(rBasin * 0.56, 1.38 * S);
    const tier1BowlH = 0.42 * S;
    const yTier1Rim = pedTopY + tier1BowlH;
    const yTier1Water = yTier1Rim - 0.08 * S;

    const col1H = 0.88 * S;
    const rTier2 = rTier1 * 0.64;
    const tier2BowlH = 0.34 * S;
    const yTier2Base = yTier1Rim - 0.12 * S + col1H;
    const yTier2Rim = yTier2Base + tier2BowlH;
    const yTier2Water = yTier2Rim - 0.07 * S;

    const col2H = 0.68 * S;
    const rTier3 = rTier2 * 0.62;
    const tier3BowlH = 0.26 * S;
    const yTier3Base = yTier2Rim - 0.10 * S + col2H;
    const yTier3Rim = yTier3Base + tier3BowlH;
    const yTier3Water = yTier3Rim - 0.06 * S;

    const topRimY = tierCount === 3 ? yTier3Rim : yTier2Rim;
    const topWaterY = tierCount === 3 ? yTier3Water : yTier2Water;

    const L = strictLayout({
        S, tierCount, rBasin, rPlinthLower, rPlinthUpper,
        step1H, step2H, basinBaseY, basinH, yMainWater,
        rPedestal, pedTopY, rTier1, tier1BowlH, yTier1Rim, yTier1Water,
        col1H, rTier2, tier2BowlH, yTier2Base, yTier2Rim, yTier2Water,
        col2H, rTier3, tier3BowlH, yTier3Base, yTier3Rim, yTier3Water,
        topRimY, topWaterY,
        rBollard: rBasin + 0.34 * S,
        plaqueZ: rBasin + 0.34 * S
    });

    const matStone = makeMat('mat_fnt_stone', 'stone_mineral', { color: pal.stone, roughness: 0.86, metalness: 0.02 });
    const matStoneDark = makeMat('mat_fnt_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.03 });
    const matBronze = makeMat('mat_fnt_bronze', 'metal_hardware', { color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matMosaic = makeMat('mat_fnt_mosaic', 'secondary_trim', { color: pal.mosaic, roughness: 0.44, metalness: 0.06 });
    const matWater = makeMat('mat_fnt_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.82, depthWrite: false, side: THREE.FrontSide
    });
    const matFoam = makeMat('mat_fnt_foam', 'secondary_trim', { color: pal.foam, roughness: 0.36, metalness: 0.04 });
    const matFoliage = makeMat('mat_fnt_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.80, metalness: 0.02 });
    const matGlow = makeMat('mat_fnt_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_bronze;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fnt_stone) matByName.mat_fnt_stone.color.set(p.stone);
        if (matByName.mat_fnt_stone_dark) matByName.mat_fnt_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_fnt_bronze) matByName.mat_fnt_bronze.color.set(p.bronze);
        if (matByName.mat_fnt_mosaic) matByName.mat_fnt_mosaic.color.set(p.mosaic);
        if (matByName.mat_fnt_water) matByName.mat_fnt_water.color.set(p.water);
        if (matByName.mat_fnt_foam) matByName.mat_fnt_foam.color.set(p.foam);
        if (matByName.mat_fnt_foliage) matByName.mat_fnt_foliage.color.set(p.foliage);
        if (matByName.mat_fnt_glow) {
            matByName.mat_fnt_glow.color.set(g);
            setDayEmissive(matByName.mat_fnt_glow, g, 0.25);
            setNightEmissive(matByName.mat_fnt_glow, g, 1.55);
        }
    });

    const segOct = 8;
    const segRound = lodSeg(24, 14);
    const octPts = (rad) => {
        const pts = [];
        for (let i = 0; i < segOct; i++) {
            const a = (i / segOct) * Math.PI * 2 + Math.PI / segOct;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    const step1Geo = makeBeveledExtrude(octPts(L.rPlinthLower), L.step1H, 0.03 * S, { axis: 'y', cornerRadius: 0.14 * S });
    const step1 = markNamedPart(makeMesh('fountain_plaza_step_lower', step1Geo, matStoneDark));
    step1.position.set(0, L.step1H * 0.5, 0);
    animGroup.add(step1);
    step1Geo.dispose();

    const step2Geo = makeBeveledExtrude(octPts(L.rPlinthUpper), L.step2H, 0.025 * S, { axis: 'y', cornerRadius: 0.10 * S });
    const step2 = markNamedPart(makeMesh('fountain_plaza_step_upper', step2Geo, matStone));
    step2.position.set(0, L.step1H + L.step2H * 0.5 - 0.015 * S, 0);
    animGroup.add(step2);
    step2Geo.dispose();

    const basinProfile = [
        [0, 0],
        [L.rBasin + 0.08 * S, 0],
        [L.rBasin + 0.08 * S, 0.12 * S],
        [L.rBasin - 0.02 * S, 0.20 * S],
        [L.rBasin - 0.04 * S, L.basinH - 0.18 * S],
        [L.rBasin + 0.10 * S, L.basinH - 0.08 * S],
        [L.rBasin + 0.10 * S, L.basinH],
        [L.rBasin - 0.22 * S, L.basinH],
        [L.rBasin - 0.26 * S, L.basinH - 0.08 * S],
        [L.rBasin - 0.28 * S, 0.16 * S],
        [0, 0.16 * S]
    ];
    const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, segRound));
    const basinWall = markNamedPart(makeMesh('fountain_main_basin_wall', basinGeo, matStone));
    basinWall.position.set(0, L.basinBaseY, 0);
    animGroup.add(basinWall);
    basinGeo.dispose();

    const mosaicGeo = makeLatheProfile([
        [0, 0], [L.rBasin - 0.24 * S, 0], [L.rBasin - 0.24 * S, 0.05 * S], [0, 0.05 * S]
    ], segRound);
    const mosaicFloor = makeMesh('fountain_basin_floor_mosaic', mosaicGeo, matMosaic);
    mosaicFloor.position.set(0, L.basinBaseY + 0.14 * S, 0);
    animGroup.add(mosaicFloor);
    mosaicGeo.dispose();

    const waterMainGeo = makeLatheProfile([
        [0, 0], [L.rBasin - 0.25 * S, 0], [L.rBasin - 0.25 * S, 0.06 * S], [0, 0.06 * S]
    ], segRound);
    const waterMain = markNamedPart(makeMesh('fountain_main_water', waterMainGeo, matWater, false));
    waterMain.position.set(0, L.yMainWater - 0.04 * S, 0);
    animGroup.add(waterMain);
    waterMainGeo.dispose();

    const rippleGeo = new THREE.TorusGeometry(L.rBasin * 0.54, 0.032 * S, 6, segRound);
    rippleGeo.rotateX(Math.PI * 0.5);
    const rippleRing = makeMesh('fountain_water_ripple_ring', rippleGeo, matFoam, false);
    rippleRing.position.set(0, L.yMainWater + 0.015 * S, 0);
    animGroup.add(rippleRing);
    rippleGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.basinH - 0.10 * S, 0.22 * S, 0.04 * S, 2, 2.5, 0.86));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const bx = Math.sin(ang) * (L.rBasin - 0.01 * S);
        const bz = Math.cos(ang) * (L.rBasin - 0.01 * S);
        const but = makeMesh(`fountain_basin_buttress_${i + 1}`, buttressGeo, matStoneDark);
        but.position.set(bx, L.basinBaseY + (L.basinH - 0.10 * S) * 0.5 + 0.02 * S, bz);
        but.rotation.y = ang;
        animGroup.add(but);
    }
    buttressGeo.dispose();

    const lampBaseGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.09 * S, 0.07 * S], [0, 0.07 * S]], 10);
    const lampLensGeo = makeLatheProfile([[0, 0], [0.075 * S, 0], [0.065 * S, 0.03 * S], [0, 0.03 * S]], 10);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const lx = Math.sin(ang) * (L.rBasin * 0.68);
        const lz = Math.cos(ang) * (L.rBasin * 0.68);
        const housing = makeMesh(`fountain_uplight_housing_${i + 1}`, lampBaseGeo, matBronze);
        housing.position.set(lx, L.basinBaseY + 0.18 * S, lz);
        const lens = makeMesh(`fountain_underwater_lamp_${i + 1}`, lampLensGeo, matGlow, false);
        lens.position.set(lx, L.basinBaseY + 0.24 * S, lz);
        animGroup.add(housing, lens);
    }
    lampBaseGeo.dispose(); lampLensGeo.dispose();

    const pedProfile = [
        [0, 0],
        [L.rPedestal + 0.16 * S, 0],
        [L.rPedestal + 0.14 * S, 0.18 * S],
        [L.rPedestal, 0.28 * S],
        [L.rPedestal * 0.86, 0.78 * S],
        [L.rPedestal * 0.96, 1.05 * S],
        [L.rPedestal * 0.76, 1.24 * S],
        [L.rPedestal * 0.90, 1.48 * S],
        [0, 1.48 * S]
    ];
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, segRound));
    const pedestal = markNamedPart(makeMesh('fountain_pedestal_base', pedGeo, matStone));
    pedestal.position.set(0, L.basinBaseY + 0.14 * S, 0);
    animGroup.add(pedestal);
    pedGeo.dispose();

    const medGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.15 * S, 0.04 * S], [0.10 * S, 0.09 * S], [0, 0.09 * S]], 12);
    const ySpout = L.basinBaseY + 1.06 * S;
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const sx = Math.sin(ang);
        const sz = Math.cos(ang);
        const med = makeMesh(`fountain_spout_medallion_${i + 1}`, medGeo, matBronze);
        med.position.set(sx * (L.rPedestal * 0.86), ySpout, sz * (L.rPedestal * 0.86));
        med.rotation.set(Math.PI * 0.5, 0, -ang);
        animGroup.add(med);

        const pipePts = [
            [sx * (L.rPedestal * 0.78), ySpout, sz * (L.rPedestal * 0.78)],
            [sx * (L.rPedestal + 0.12 * S), ySpout - 0.02 * S, sz * (L.rPedestal + 0.12 * S)],
            [sx * (L.rPedestal + 0.20 * S), ySpout - 0.06 * S, sz * (L.rPedestal + 0.20 * S)]
        ];
        const pipeGeo = makeTaperedTube(pipePts, [0.045 * S, 0.036 * S, 0.030 * S], 6, 8);
        animGroup.add(makeMesh(`fountain_spout_pipe_${i + 1}`, pipeGeo, matBronze));
        pipeGeo.dispose();

        const rDrop = L.rBasin * 0.54;
        const arcPts = [
            [sx * (L.rPedestal + 0.17 * S), ySpout - 0.05 * S, sz * (L.rPedestal + 0.17 * S)],
            [sx * ((L.rPedestal + rDrop) * 0.52), ySpout - 0.02 * S, sz * ((L.rPedestal + rDrop) * 0.52)],
            [sx * (rDrop * 0.88), (ySpout + L.yMainWater) * 0.54, sz * (rDrop * 0.88)],
            [sx * rDrop, L.yMainWater - 0.05 * S, sz * rDrop]
        ];
        const arcGeo = makeTaperedTube(arcPts, [0.024 * S, 0.034 * S, 0.042 * S, 0.054 * S], 10, 8);
        animGroup.add(makeMesh(`fountain_base_stream_${i + 1}`, arcGeo, matWater, false));
        arcGeo.dispose();
    }
    medGeo.dispose();

    const makeBowlProfile = (rOuter, hBowl) => [
        [0, 0],
        [rOuter * 0.36, 0],
        [rOuter * 0.62, hBowl * 0.24],
        [rOuter * 0.90, hBowl * 0.62],
        [rOuter, hBowl * 0.84],
        [rOuter + 0.06 * S, hBowl * 0.94],
        [rOuter + 0.03 * S, hBowl],
        [rOuter - 0.12 * S, hBowl],
        [rOuter - 0.16 * S, hBowl * 0.72],
        [rOuter * 0.42, hBowl * 0.30],
        [0, hBowl * 0.26]
    ];

    const bowl1Geo = bakeConvexEdgeHighlight(makeLatheProfile(makeBowlProfile(L.rTier1, L.tier1BowlH), segRound));
    const bowl1 = markNamedPart(makeMesh('fountain_tier1_bowl', bowl1Geo, matStone));
    bowl1.position.set(0, L.pedTopY, 0);
    animGroup.add(bowl1);
    bowl1Geo.dispose();

    const w1Geo = makeLatheProfile([[0, 0], [L.rTier1 - 0.14 * S, 0], [L.rTier1 - 0.14 * S, 0.04 * S], [0, 0.04 * S]], segRound);
    const water1 = makeMesh('fountain_tier1_water', w1Geo, matWater, false);
    water1.position.set(0, L.yTier1Water - 0.02 * S, 0);
    animGroup.add(water1);
    w1Geo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const sx = Math.sin(ang), sz = Math.cos(ang);
        const rStart = L.rTier1 - 0.04 * S;
        const rEnd = L.rBasin * 0.62;
        const sPts = [
            [sx * rStart, L.yTier1Rim - 0.03 * S, sz * rStart],
            [sx * (rStart + 0.18 * S), L.yTier1Rim - 0.08 * S, sz * (rStart + 0.18 * S)],
            [sx * ((rStart + rEnd) * 0.54), (L.yTier1Rim + L.yMainWater) * 0.52, sz * ((rStart + rEnd) * 0.54)],
            [sx * rEnd, L.yMainWater - 0.05 * S, sz * rEnd]
        ];
        const sGeo = makeTaperedTube(sPts, [0.026 * S, 0.032 * S, 0.038 * S, 0.052 * S], 10, 8);
        animGroup.add(makeMesh(`fountain_tier1_stream_${i + 1}`, sGeo, matWater, false));
        sGeo.dispose();
    }

    const col1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.30 * S, 0], [0.24 * S, 0.16 * S], [0.19 * S, L.col1H * 0.5], [0.26 * S, L.col1H * 0.82], [0.32 * S, L.col1H], [0, L.col1H]
    ], segRound));
    const col1 = markNamedPart(makeMesh('fountain_column_1', col1Geo, matStone));
    col1.position.set(0, L.yTier1Rim - 0.14 * S, 0);
    animGroup.add(col1);
    col1Geo.dispose();

    const collar1Geo = new THREE.TorusGeometry(0.24 * S, 0.042 * S, 8, segRound);
    collar1Geo.rotateX(Math.PI * 0.5);
    const collar1 = makeMesh('fountain_collar_1', collar1Geo, matBronze);
    collar1.position.set(0, L.yTier1Rim - 0.14 * S + L.col1H * 0.5, 0);
    animGroup.add(collar1);
    collar1Geo.dispose();

    const bowl2Geo = bakeConvexEdgeHighlight(makeLatheProfile(makeBowlProfile(L.rTier2, L.tier2BowlH), segRound));
    const bowl2 = markNamedPart(makeMesh('fountain_tier2_bowl', bowl2Geo, matStone));
    bowl2.position.set(0, L.yTier2Base, 0);
    animGroup.add(bowl2);
    bowl2Geo.dispose();

    const w2Geo = makeLatheProfile([[0, 0], [L.rTier2 - 0.12 * S, 0], [L.rTier2 - 0.12 * S, 0.04 * S], [0, 0.04 * S]], segRound);
    const water2 = makeMesh('fountain_tier2_water', w2Geo, matWater, false);
    water2.position.set(0, L.yTier2Water - 0.02 * S, 0);
    animGroup.add(water2);
    w2Geo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const sx = Math.sin(ang), sz = Math.cos(ang);
        const rStart = L.rTier2 - 0.04 * S;
        const rEnd = L.rTier1 * 0.66;
        const sPts = [
            [sx * rStart, L.yTier2Rim - 0.03 * S, sz * rStart],
            [sx * (rStart + 0.12 * S), L.yTier2Rim - 0.07 * S, sz * (rStart + 0.12 * S)],
            [sx * ((rStart + rEnd) * 0.54), (L.yTier2Rim + L.yTier1Water) * 0.52, sz * ((rStart + rEnd) * 0.54)],
            [sx * rEnd, L.yTier1Water - 0.04 * S, sz * rEnd]
        ];
        const sGeo = makeTaperedTube(sPts, [0.020 * S, 0.025 * S, 0.030 * S, 0.040 * S], 9, 8);
        animGroup.add(makeMesh(`fountain_tier2_stream_${i + 1}`, sGeo, matWater, false));
        sGeo.dispose();
    }

    if (tierCount === 3) {
        const col2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.16 * S, 0.14 * S], [0.14 * S, L.col2H * 0.52], [0.20 * S, L.col2H], [0, L.col2H]
        ], segRound));
        const col2 = markNamedPart(makeMesh('fountain_column_2', col2Geo, matStone));
        col2.position.set(0, L.yTier2Rim - 0.12 * S, 0);
        animGroup.add(col2);
        col2Geo.dispose();

        const collar2Geo = new THREE.TorusGeometry(0.18 * S, 0.034 * S, 8, segRound);
        collar2Geo.rotateX(Math.PI * 0.5);
        const collar2 = makeMesh('fountain_collar_2', collar2Geo, matBronze);
        collar2.position.set(0, L.yTier2Rim - 0.12 * S + L.col2H * 0.52, 0);
        animGroup.add(collar2);
        collar2Geo.dispose();

        const bowl3Geo = bakeConvexEdgeHighlight(makeLatheProfile(makeBowlProfile(L.rTier3, L.tier3BowlH), segRound));
        const bowl3 = markNamedPart(makeMesh('fountain_tier3_bowl', bowl3Geo, matStone));
        bowl3.position.set(0, L.yTier3Base, 0);
        animGroup.add(bowl3);
        bowl3Geo.dispose();

        const w3Geo = makeLatheProfile([[0, 0], [L.rTier3 - 0.10 * S, 0], [L.rTier3 - 0.10 * S, 0.03 * S], [0, 0.03 * S]], segRound);
        const water3 = makeMesh('fountain_tier3_water', w3Geo, matWater, false);
        water3.position.set(0, L.yTier3Water - 0.02 * S, 0);
        animGroup.add(water3);
        w3Geo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const sx = Math.sin(ang), sz = Math.cos(ang);
            const rStart = L.rTier3 - 0.03 * S;
            const rEnd = L.rTier2 * 0.65;
            const sPts = [
                [sx * rStart, L.yTier3Rim - 0.02 * S, sz * rStart],
                [sx * (rStart + 0.09 * S), L.yTier3Rim - 0.06 * S, sz * (rStart + 0.09 * S)],
                [sx * ((rStart + rEnd) * 0.54), (L.yTier3Rim + L.yTier2Water) * 0.52, sz * ((rStart + rEnd) * 0.54)],
                [sx * rEnd, L.yTier2Water - 0.04 * S, sz * rEnd]
            ];
            const sGeo = makeTaperedTube(sPts, [0.016 * S, 0.020 * S, 0.025 * S, 0.034 * S], 8, 8);
            animGroup.add(makeMesh(`fountain_tier3_stream_${i + 1}`, sGeo, matWater, false));
            sGeo.dispose();
        }
    }

    const finialBaseY = L.topWaterY - 0.08 * S;
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.13 * S, 0.10 * S], [0.09 * S, 0.18 * S],
        [0.15 * S, 0.30 * S], [0.11 * S, 0.44 * S], [0.05 * S, 0.54 * S], [0, 0.56 * S]
    ], 16));
    const finial = markNamedPart(makeMesh('fountain_apex_finial', finialGeo, matBronze));
    finial.position.set(0, finialBaseY, 0);
    animGroup.add(finial);
    finialGeo.dispose();

    const plumeGeo = makeLatheProfile([
        [0, 0], [0.035 * S, 0], [0.042 * S, 0.22 * S], [0.11 * S, 0.46 * S],
        [0.14 * S, 0.58 * S], [0.08 * S, 0.66 * S], [0, 0.70 * S]
    ], 14);
    const apexPlume = markNamedPart(makeMesh('fountain_apex_plume', plumeGeo, matWater, false));
    apexPlume.position.set(0, finialBaseY + 0.50 * S, 0);
    animGroup.add(apexPlume);
    plumeGeo.dispose();

    const plaqueH = 0.58 * S;
    const plaquePed = markNamedPart(makeMesh('fountain_plaque_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, plaqueH, 0.24 * S, 0.03 * S, 2, 2.5, 0.90)), matStoneDark));
    plaquePed.position.set(0, L.step1H + plaqueH * 0.5 - 0.02 * S, L.plaqueZ);
    animGroup.add(plaquePed);

    const plaqueMat = makeCanvasDecal('mat_fnt_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', { bgColor: '#2E2A25', primaryColor: '#E0B45A', accentColor: pal.mosaic });
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 54px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('PLAZA FOUNTAIN', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.42 });
    mountSurfaceDecal('fountain_plaque_face', plaquePed, plaqueMat, [0.42 * S, 0.22 * S], {
        face: '+z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.008 * S, parent: animGroup
    });

    const urnAng = Math.PI * 0.14;
    const urnR = L.rBasin + 0.34 * S;
    const urnX = Math.sin(urnAng) * urnR;
    const urnZ = Math.cos(urnAng) * urnR;
    const urnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.11 * S, 0.12 * S], [0.20 * S, 0.28 * S],
        [0.18 * S, 0.42 * S], [0.22 * S, 0.48 * S], [0.16 * S, 0.48 * S], [0, 0.38 * S]
    ], 14));
    const urn = markNamedPart(makeMesh('fountain_asymmetric_urn', urnGeo, matStone));
    urn.position.set(urnX, L.step1H - 0.015 * S, urnZ);
    animGroup.add(urn);
    urnGeo.dispose();

    const shrub1Geo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.1, scaleY: 0.95, scaleZ: 1.05, seed: 11 });
    const shrub1 = makeMesh('fountain_urn_shrub_1', shrub1Geo, matFoliage);
    shrub1.position.set(urnX, L.step1H + 0.54 * S, urnZ);
    const shrub2Geo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.15, scaleY: 0.9, scaleZ: 1.0, seed: 23 });
    const shrub2 = makeMesh('fountain_urn_shrub_2', shrub2Geo, matFoliage);
    shrub2.position.set(urnX + 0.11 * S, L.step1H + 0.64 * S, urnZ - 0.06 * S);
    animGroup.add(shrub1, shrub2);
    shrub1Geo.dispose(); shrub2Geo.dispose();

    const birdBodyGeo = makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 0.85, scaleY: 0.85, scaleZ: 1.35, seed: 7 });
    const birdBody = makeMesh('fountain_rim_bird_body', birdBodyGeo, matBronze);
    birdBody.position.set(-(L.rTier1 - 0.04 * S), L.yTier1Rim + 0.045 * S, 0.08 * S);
    birdBody.rotation.y = Math.PI * 0.42;
    const birdHeadGeo = new THREE.SphereGeometry(0.042 * S, 8, 6);
    const birdHead = makeMesh('fountain_rim_bird_head', birdHeadGeo, matBronze);
    birdHead.position.set(-(L.rTier1 - 0.10 * S), L.yTier1Rim + 0.095 * S, 0.10 * S);
    animGroup.add(birdBody, birdHead);
    birdBodyGeo.dispose(); birdHeadGeo.dispose();

    if (hasLanternBollards) {
        const bolBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.22 * S, 0.28 * S, 0.03 * S, 1, 2.5));
        const bolPostGeo = makeLatheProfile([[0, 0], [0.09 * S, 0], [0.075 * S, 0.58 * S], [0.11 * S, 0.66 * S], [0, 0.66 * S]], 12);
        const bolGlobeGeo = new THREE.SphereGeometry(0.11 * S, 10, 8);
        const bolCapGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.08 * S, 0.08 * S], [0, 0.12 * S]], 12);

        for (let i = 0; i < 4; i++) {
            const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const bx = Math.sin(ang) * L.rBollard;
            const bz = Math.cos(ang) * L.rBollard;
            const bBase = makeMesh(`fountain_bollard_base_${i + 1}`, bolBaseGeo, matStoneDark);
            bBase.position.set(bx, L.step1H + 0.10 * S - 0.015 * S, bz);
            bBase.rotation.y = ang;
            const bPost = makeMesh(`fountain_bollard_post_${i + 1}`, bolPostGeo, matBronze);
            bPost.position.set(bx, L.step1H + 0.18 * S, bz);
            const bGlobe = makeMesh(`fountain_bollard_globe_${i + 1}`, bolGlobeGeo, matGlow, false);
            bGlobe.position.set(bx, L.step1H + 0.92 * S, bz);
            const bCap = makeMesh(`fountain_bollard_cap_${i + 1}`, bolCapGeo, matBronze);
            bCap.position.set(bx, L.step1H + 1.00 * S, bz);
            animGroup.add(bBase, bPost, bGlobe, bCap);
        }
        bolBaseGeo.dispose(); bolPostGeo.dispose(); bolGlobeGeo.dispose(); bolCapGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.step1H, L.rPlinthLower + 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, finialBaseY + 1.24 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([step1, step2, basinWall], { name: 'col_fountain_basin', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([pedestal, bowl1, bowl2, finial], { name: 'col_fountain_spire', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}