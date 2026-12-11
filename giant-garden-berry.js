// Asset: giant_garden_berry | Pack: nature | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant garden berry diorama on cobblestone-ringed soil mound with calyx crown, seeds, vines & prize plaque.
// Presets: default_hero, compact_min, grand_max, night_or_state, alt_silhouette

export const meta = {
    id: 'giant_garden_berry',
    name: 'Giant Garden Berry',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['botanical_landmark', 'harvestable_prop', 'night_glow'],
    sceneTags: ['berry', 'strawberry', 'garden', 'fruit', 'plant', 'nature', 'farm', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ruby_strawberry', options: ['ruby_strawberry', 'sun_golden', 'midnight_blueberry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        berryPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasVinesAndSign: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ruby Prize Berry', values: { colorway: 'ruby_strawberry', accentColor: '', berryPlumpness: 1.0, hasVinesAndSign: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprout Berry Patch', values: { colorway: 'ruby_strawberry', accentColor: '', berryPlumpness: 0.82, hasVinesAndSign: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Harvest King Golden', values: { colorway: 'sun_golden', accentColor: '', berryPlumpness: 1.22, hasVinesAndSign: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Moonlit Dew Berry', values: { colorway: 'midnight_blueberry', accentColor: '#00E5FF', berryPlumpness: 1.05, hasVinesAndSign: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Plump Bare Harvest', values: { colorway: 'sun_golden', accentColor: '#FF9E2C', berryPlumpness: 1.15, hasVinesAndSign: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['giant_garden_pumpkin', 'cozy_wooden_wheelbarrow', 'garden_watering_can', 'vintage_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ruby_strawberry', 'sun_golden', 'midnight_blueberry'], 'ruby_strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const berryPlumpness = clamp(options.berryPlumpness, 0.82, 1.22, 1.0);
    const hasVinesAndSign = options.hasVinesAndSign !== undefined ? Boolean(options.hasVinesAndSign) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, berryPlumpness, hasVinesAndSign, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ruby_strawberry: {
            berry: '#D93446', berryDeep: '#B52436', seed: '#F2C96B',
            leaf: '#3E9B4F', leafDark: '#2A733B', moss: '#56A846',
            soil: '#5E4332', stone: '#7C848F', wood: '#9C6B3F',
            petal: '#FFF7EA', glow: '#FFBE42'
        },
        sun_golden: {
            berry: '#E89B2D', berryDeep: '#C97B18', seed: '#FFF0B8',
            leaf: '#4AA148', leafDark: '#2F7A38', moss: '#64B34C',
            soil: '#634834', stone: '#868A8E', wood: '#8F5F35',
            petal: '#FFF9ED', glow: '#FF9E2C'
        },
        midnight_blueberry: {
            berry: '#3A52A8', berryDeep: '#273A82', seed: '#A8D8FF',
            leaf: '#2E7D63', leafDark: '#1E5B49', moss: '#3A8F6B',
            soil: '#463A48', stone: '#687385', wood: '#6E4F38',
            petal: '#EEF6FF', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ruby_strawberry;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rPlinth: 0.96 * S,
        moundH: 0.24 * S,
        rStone: 0.135 * S,
        berryH: 1.28 * S,
        rBerryMax: 0.56 * berryPlumpness * S,
        rSeed: 0.026 * S,
        seedLen: 0.068 * S,
        rStemBase: 0.068 * S,
        rDew: 0.044 * S,
        rMiniBerry: 0.145 * S,
        miniBerryH: 0.28 * S,
        signPostH: 0.62 * S,
        plaqueW: 0.42 * S,
        plaqueH: 0.26 * S,
        plaqueD: 0.048 * S
    });

    const matSoil = makeMat('mat_garden_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.01, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_garden_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_garden_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.02, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_berry_skin', 'organic_skin', {
        color: pal.berry, roughness: 0.34, metalness: 0.04,
        clearcoat: 0.36, clearcoatRoughness: 0.22, aoMode: 'warm', aoBottom: 0.58, aoTop: 1.02
    });
    const matSeed = makeMat('mat_berry_seed', 'secondary_trim', {
        color: pal.seed, roughness: 0.42, metalness: 0.08
    });
    const matLeaf = makeMat('mat_berry_leaf', 'primary_surface', {
        color: pal.leaf, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matStem = makeMat('mat_berry_stem', 'wood_natural', {
        color: pal.leafDark, roughness: 0.66, metalness: 0.02, microKind: 'bark'
    });
    const matWood = makeMat('mat_garden_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_garden_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPetal = makeMat('mat_blossom_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.46, metalness: 0.02
    });
    const matDew = makeMat('mat_berry_dew', 'glass_clear', {
        color: '#DDF6FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.76, depthWrite: false, clearcoat: 0.8, clearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_nectar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ruby_strawberry;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_berry_skin) matByName.mat_berry_skin.color.set(p.berry);
        if (matByName.mat_berry_seed) matByName.mat_berry_seed.color.set(p.seed);
        if (matByName.mat_berry_leaf) matByName.mat_berry_leaf.color.set(p.leaf);
        if (matByName.mat_berry_stem) matByName.mat_berry_stem.color.set(p.leafDark);
        if (matByName.mat_garden_moss) matByName.mat_garden_moss.color.set(p.moss);
        if (matByName.mat_garden_soil) matByName.mat_garden_soil.color.set(p.soil);
        if (matByName.mat_garden_stone) matByName.mat_garden_stone.color.set(p.stone);
        if (matByName.mat_garden_wood) matByName.mat_garden_wood.color.set(p.wood);
        if (matByName.mat_blossom_petal) matByName.mat_blossom_petal.color.set(p.petal);
        if (matByName.mat_nectar_glow) {
            matByName.mat_nectar_glow.color.set(g);
            setDayEmissive(matByName.mat_nectar_glow, g, 0.18);
            setNightEmissive(matByName.mat_nectar_glow, g, 1.55);
        }
    });

    // 1. Grounded Garden Soil Mound & Cobblestone Border Ring
    const soilProfile = [
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, L.moundH * 0.26],
        [L.rPlinth * 0.93, L.moundH * 0.62],
        [L.rPlinth * 0.72, L.moundH * 0.90],
        [L.rPlinth * 0.36, L.moundH],
        [0, L.moundH]
    ];
    const soilMound = markNamedPart(makeMesh('garden_soil_mound', makeLatheProfile(soilProfile, lodSeg(24, 16)), matSoil));
    animGroup.add(soilMound);

    const cobbleGeo = bakeConvexEdgeHighlight(makeSmoothBlob(L.rStone, {
        wSeg: lodSeg(9, 6), hSeg: lodSeg(7, 5), amp: 0.14, freq: 2.2, scaleX: 1.22, scaleY: 0.74, scaleZ: 0.96, seed: 11
    }));
    const stoneCount = 10;
    for (let i = 0; i < stoneCount; i++) {
        const ang = (i / stoneCount) * Math.PI * 2 + 0.18;
        const rRing = L.rPlinth - L.rStone * 0.42;
        const sc = 0.88 + (i % 3) * 0.11;
        const cobble = makeMesh(`garden_cobble_${i + 1}`, cobbleGeo, matStone);
        cobble.position.set(Math.cos(ang) * rRing, L.rStone * 0.62 * sc, Math.sin(ang) * rRing);
        cobble.rotation.set((rand() - 0.5) * 0.12, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.10);
        cobble.scale.set(sc, sc, sc);
        animGroup.add(cobble);
    }
    cobbleGeo.dispose();

    const mossGeo = makeSmoothBlob(0.36 * S, {
        wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.13, freq: 2.4, scaleX: 1.38, scaleY: 0.42, scaleZ: 1.24, seed: 23
    });
    for (const [mi, mx, my, mz, mry, msc] of [
        [1, -0.24 * S, L.moundH - 0.02 * S, 0.22 * S, 0.4, 1.02],
        [2, 0.28 * S, L.moundH - 0.03 * S, -0.18 * S, 2.1, 0.96],
        [3, -0.10 * S, L.moundH - 0.04 * S, -0.30 * S, -1.2, 0.88]
    ]) {
        const moss = makeMesh(`garden_moss_cushion_${mi}`, mossGeo, matMoss);
        moss.position.set(mx, my, mz);
        moss.rotation.y = mry;
        moss.scale.set(msc, msc, msc);
        animGroup.add(moss);
    }
    mossGeo.dispose();

    // 2. Hero Giant Garden Berry (Local Tilted Cluster for Exact Surface Math)
    const evalBerryRadius = (u) => {
        const t = Math.max(0, Math.min(1, u));
        if (t <= 0 || t >= 1) return 0;
        const sinPart = Math.sin(Math.pow(t, 0.72) * Math.PI);
        const shoulderBulge = 1.0 + 0.16 * Math.sin(t * Math.PI) * (1.0 - t * 0.45);
        return L.rBerryMax * sinPart * shoulderBulge;
    };

    const berryCluster = makeGroup('hero_berry_cluster');
    const berryBaseY = L.moundH - 0.05 * S;
    berryCluster.position.set(0.03 * S, berryBaseY, -0.02 * S);
    berryCluster.rotation.set(0.05, 0.18, -0.06);
    animGroup.add(berryCluster);

    const berryPts = [[0, 0]];
    const berrySteps = 16;
    for (let k = 1; k < berrySteps; k++) {
        const u = k / berrySteps;
        berryPts.push([evalBerryRadius(u), u * L.berryH]);
    }
    berryPts.push([0, L.berryH]);
    const berryMesh = markNamedPart(makeMesh('hero_berry_body', makeLatheProfile(berryPts, lodSeg(28, 18)), matBerry));
    berryCluster.add(berryMesh);

    // 24 Sculpted Vinyl Berry Seeds Hugging Surface Tangent
    const seedGeo = makeLatheProfile([
        [0, -L.seedLen * 0.5],
        [L.rSeed * 0.72, -L.seedLen * 0.25],
        [L.rSeed, 0.0],
        [L.rSeed * 0.62, L.seedLen * 0.28],
        [0, L.seedLen * 0.5]
    ], lodSeg(8, 6));
    const seedRings = [
        { u: 0.24, count: 7, phase: 0.12 },
        { u: 0.46, count: 9, phase: 0.48 },
        { u: 0.68, count: 8, phase: 0.22 }
    ];
    let seedIdx = 0;
    for (const ring of seedRings) {
        const rSurf = evalBerryRadius(ring.u);
        const ySurf = ring.u * L.berryH;
        const drDy = (evalBerryRadius(ring.u + 0.02) - evalBerryRadius(ring.u - 0.02)) / (0.04 * L.berryH);
        const tiltZ = -Math.atan2(drDy, 1);
        for (let i = 0; i < ring.count; i++) {
            seedIdx++;
            const ang = ring.phase + (i / ring.count) * Math.PI * 2;
            const rSeat = rSurf - L.rSeed * 0.22;
            const seed = makeMesh(`berry_seed_${seedIdx}`, seedGeo, matSeed, false);
            seed.position.set(Math.cos(ang) * rSeat, ySurf, Math.sin(ang) * rSeat);
            seed.rotation.order = 'YXZ';
            seed.rotation.set(0, -ang, tiltZ);
            berryCluster.add(seed);
        }
    }
    seedGeo.dispose();

    // 3. Sculpted Calyx Crown (7 Curved Plump Sepals + Collar + Arched Stem + Tendril)
    const calyxY = L.berryH * 0.93;
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rBerryMax * 0.34, 0.01 * S],
        [L.rBerryMax * 0.30, 0.075 * S],
        [L.rStemBase * 1.35, 0.11 * S],
        [0, 0.11 * S]
    ], lodSeg(16, 10));
    const calyxCollar = markNamedPart(makeMesh('berry_calyx_collar', collarGeo, matLeaf));
    calyxCollar.position.set(0, calyxY - 0.02 * S, 0);
    berryCluster.add(calyxCollar);

    const sepalCount = 7;
    for (let i = 0; i < sepalCount; i++) {
        const ang = (i / sepalCount) * Math.PI * 2 + 0.2;
        const lenScale = 0.92 + (i % 2) * 0.16;
        const sLen = (0.34 + 0.12 * berryPlumpness) * S * lenScale;
        const sDrop = (0.15 + (i % 2) * 0.04) * S;
        const sepalGeo = makeLoftSurface([
            [0, 0.025 * S, 0.02 * S],
            [0, 0.032 * S, sLen * 0.38],
            [0, -sDrop * 0.42, sLen * 0.76],
            [0, -sDrop, sLen]
        ], [
            { t: 0.0, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.068 * S },
            { t: 0.38, profile: 'circle', scaleX: 0.028 * S, scaleY: 0.108 * S },
            { t: 0.76, profile: 'circle', scaleX: 0.018 * S, scaleY: 0.068 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.006 * S, scaleY: 0.012 * S }
        ], { tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(8, 6), normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
        const sepal = makeMesh(`berry_calyx_sepal_${i + 1}`, sepalGeo, matLeaf);
        sepal.position.set(0, calyxY + 0.02 * S + (i % 2) * 0.008 * S, 0);
        sepal.rotation.y = ang;
        berryCluster.add(sepal);
    }

    const stemPts = [
        [0, calyxY + 0.04 * S, 0],
        [0.03 * S, calyxY + 0.19 * S, -0.02 * S],
        [0.10 * S, calyxY + 0.31 * S, -0.07 * S],
        [0.19 * S, calyxY + 0.36 * S, -0.11 * S]
    ];
    const stemMesh = markNamedPart(makeMesh('berry_hero_stem', makeTaperedTube(stemPts, [L.rStemBase, L.rStemBase * 0.82, L.rStemBase * 0.72, L.rStemBase * 0.88], {
        tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(10, 8), capEnds: true
    }), matStem));
    berryCluster.add(stemMesh);

    const tendrilPts = [
        [0.07 * S, calyxY + 0.25 * S, -0.05 * S],
        [0.16 * S, calyxY + 0.29 * S, 0.04 * S],
        [0.24 * S, calyxY + 0.22 * S, 0.08 * S],
        [0.21 * S, calyxY + 0.16 * S, 0.01 * S],
        [0.15 * S, calyxY + 0.19 * S, -0.02 * S]
    ];
    const tendrilMesh = makeMesh('berry_crown_tendril', makeTaperedTube(tendrilPts, [0.020 * S, 0.016 * S, 0.014 * S, 0.012 * S, 0.008 * S], {
        tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(8, 6), capEnds: true
    }), matLeaf);
    berryCluster.add(tendrilMesh);

    // 4. Three Broad Basal Garden Leaves (360-Degree Silhouette Coverage)
    const basalAngles = [0.68, 2.55, -2.05];
    for (const [li, lang] of basalAngles.entries()) {
        const lLen = (0.58 + (li % 2) * 0.08) * S;
        const leafGeo = makeLoftSurface([
            [0, 0.02 * S, 0],
            [0, 0.14 * S, lLen * 0.36],
            [0, 0.11 * S, lLen * 0.74],
            [0, -0.02 * S, lLen]
        ], [
            { t: 0.0, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.052 * S },
            { t: 0.36, profile: 'circle', scaleX: 0.026 * S, scaleY: 0.21 * S },
            { t: 0.74, profile: 'circle', scaleX: 0.020 * S, scaleY: 0.17 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.008 * S, scaleY: 0.022 * S }
        ], { tubularSeg: lodSeg(10, 7), radialSeg: lodSeg(10, 6), normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
        const leaf = markNamedPart(makeMesh(`garden_basal_leaf_${li + 1}`, leafGeo, matLeaf));
        leaf.position.set(Math.sin(lang) * 0.28 * S, L.moundH - 0.02 * S, Math.cos(lang) * 0.28 * S);
        leaf.rotation.y = lang;
        animGroup.add(leaf);
    }

    // 5. Glossy Dewdrops & Localized Bioluminescent Nectar Pearls
    const dewGeo = makeSmoothBlob(L.rDew, { wSeg: lodSeg(10, 7), hSeg: lodSeg(8, 6), amp: 0.05, scaleX: 1.0, scaleY: 1.18, scaleZ: 0.85, seed: 37 });
    const dewSpecs = [
        { u: 0.58, ang: 0.42, sc: 1.05 },
        { u: 0.36, ang: 1.15, sc: 0.86 },
        { u: 0.52, ang: -2.45, sc: 0.94 }
    ];
    for (const [di, ds] of dewSpecs.entries()) {
        const rS = evalBerryRadius(ds.u);
        const dew = makeMesh(`berry_dewdrop_${di + 1}`, dewGeo, matDew, false);
        dew.position.set(Math.cos(ds.ang) * (rS + L.rDew * 0.12), ds.u * L.berryH, Math.sin(ds.ang) * (rS + L.rDew * 0.12));
        dew.scale.set(ds.sc, ds.sc, ds.sc);
        berryCluster.add(dew);
    }
    dewGeo.dispose();

    const nectarGeo = makeSmoothBlob(0.038 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.04, seed: 41 });
    for (const [ni, nAng] of [0.35, 2.45, -1.55].entries()) {
        const orb = makeMesh(`calyx_nectar_pearl_${ni + 1}`, nectarGeo, matGlow, false);
        orb.position.set(Math.cos(nAng) * (L.rBerryMax * 0.32), calyxY + 0.055 * S, Math.sin(nAng) * (L.rBerryMax * 0.32));
        berryCluster.add(orb);
    }
    nectarGeo.dispose();

    // 6. Optional Runner Vines, Baby Berries, Garden Blossoms & Prize Sign Plaque
    if (hasVinesAndSign) {
        const vineFrontPts = [
            [0.24 * S, L.moundH - 0.03 * S, 0.18 * S],
            [0.48 * S, L.moundH + 0.02 * S, 0.32 * S],
            [0.62 * S, L.moundH - 0.03 * S, 0.44 * S],
            [0.54 * S, L.moundH - 0.06 * S, 0.62 * S]
        ];
        const vineBackPts = [
            [-0.22 * S, L.moundH - 0.03 * S, -0.20 * S],
            [-0.46 * S, L.moundH + 0.01 * S, -0.36 * S],
            [-0.60 * S, L.moundH - 0.04 * S, -0.22 * S],
            [-0.64 * S, L.moundH - 0.07 * S, 0.02 * S]
        ];
        animGroup.add(
            markNamedPart(makeMesh('garden_runner_vine_f', makeTaperedTube(vineFrontPts, [0.032 * S, 0.026 * S, 0.022 * S, 0.014 * S], { tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(8, 6), capEnds: true }), matStem)),
            markNamedPart(makeMesh('garden_runner_vine_b', makeTaperedTube(vineBackPts, [0.030 * S, 0.024 * S, 0.020 * S, 0.014 * S], { tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(8, 6), capEnds: true }), matStem))
        );

        const miniPts = [[0, 0]];
        for (let k = 1; k < 10; k++) {
            const u = k / 10;
            miniPts.push([L.rMiniBerry * Math.sin(Math.pow(u, 0.72) * Math.PI), u * L.miniBerryH]);
        }
        miniPts.push([0, L.miniBerryH]);
        const miniBerryGeo = makeLatheProfile(miniPts, lodSeg(14, 10));
        const miniCapGeo = makeLatheProfile([
            [0, 0], [L.rMiniBerry * 0.72, 0.01 * S], [L.rMiniBerry * 0.45, 0.05 * S], [0, 0.065 * S]
        ], lodSeg(10, 8));
        for (const [bi, bx, bz, rotZ] of [
            [1, 0.56 * S, 0.42 * S, -0.18],
            [2, -0.52 * S, -0.34 * S, 0.16]
        ]) {
            const mb = makeMesh(`garden_mini_berry_${bi}`, miniBerryGeo, matBerry);
            mb.position.set(bx, L.moundH - 0.06 * S, bz);
            mb.rotation.z = rotZ;
            const mc = makeMesh(`garden_mini_calyx_${bi}`, miniCapGeo, matLeaf);
            mc.position.set(bx - Math.sin(rotZ) * L.miniBerryH * 0.90, L.moundH - 0.06 * S + Math.cos(rotZ) * L.miniBerryH * 0.90, bz);
            mc.rotation.z = rotZ;
            animGroup.add(mb, mc);
        }
        miniBerryGeo.dispose();
        miniCapGeo.dispose();

        const petalGeo = makeSmoothBlob(0.052 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.04, scaleX: 0.88, scaleY: 0.34, scaleZ: 1.25, seed: 53 });
        const stamenGeo = makeSmoothBlob(0.036 * S, { wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.05, scaleY: 0.72, seed: 59 });
        const blossomAnchors = [
            [0.44 * S, L.moundH + 0.14 * S, 0.56 * S, 0.22, -0.14],
            [-0.58 * S, L.moundH + 0.13 * S, -0.06 * S, -0.18, 0.24],
            [0.24 * S, L.moundH + 0.16 * S, -0.54 * S, -0.24, -0.12]
        ];
        for (const [fi, [fx, fy, fz, rx, rz]] of blossomAnchors.entries()) {
            makeStrutBetween(`blossom_stalk_${fi + 1}`, [fx * 0.92, L.moundH - 0.06 * S, fz * 0.92], [fx, fy, fz], 0.016 * S, matStem, { parent: animGroup, embed: 0.02 * S });
            const flowerGrp = makeGroup(`garden_blossom_${fi + 1}`);
            flowerGrp.position.set(fx, fy, fz);
            flowerGrp.rotation.set(rx, fi * 1.1, rz);
            for (let p = 0; p < 5; p++) {
                const pa = (p / 5) * Math.PI * 2;
                const pt = makeMesh(`blossom_${fi + 1}_petal_${p + 1}`, petalGeo, matPetal);
                pt.position.set(Math.sin(pa) * 0.056 * S, 0, Math.cos(pa) * 0.056 * S);
                pt.rotation.y = pa;
                flowerGrp.add(pt);
            }
            const stm = makeMesh(`blossom_${fi + 1}_stamen`, stamenGeo, matGlow, false);
            stm.position.set(0, 0.018 * S, 0);
            flowerGrp.add(stm);
            animGroup.add(flowerGrp);
        }
        petalGeo.dispose();
        stamenGeo.dispose();

        // Hero Asymmetric Wooden Garden Prize Stake & Botanical Plaque (Clamped Inside Plinth)
        const signGrp = makeGroup('garden_prize_sign_group');
        signGrp.position.set(-0.50 * S, L.moundH - 0.06 * S, 0.46 * S);
        signGrp.rotation.set(-0.04, 0.42, 0.05);
        animGroup.add(signGrp);

        const signPost = markNamedPart(makeMesh('garden_sign_post', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.signPostH, 0.068 * S, 0.014 * S, 2, 2.5)), matWood));
        signPost.position.set(0, L.signPostH * 0.5, 0);
        const postCap = makeMesh('garden_sign_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.044 * S, 0.096 * S, 0.012 * S, 2, 2.4)), matBrass);
        postCap.position.set(0, L.signPostH + 0.01 * S, 0);
        const signBoard = markNamedPart(makeMesh('garden_sign_plaque', bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.014 * S, 2, 2.45)), matWood));
        signBoard.position.set(0, L.signPostH - 0.14 * S, 0.046 * S);
        signGrp.add(signPost, postCap, signBoard);

        const rivetGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.010 * S], [0, 0.015 * S]], lodSeg(8, 6));
        for (const [ri, rx] of [-0.15 * S, 0.15 * S].entries()) {
            const rv = makeMesh(`garden_sign_rivet_${ri + 1}`, rivetGeo, matBrass);
            rv.position.set(rx, L.signPostH - 0.14 * S, 0.046 * S + L.plaqueD * 0.5 - 0.002 * S);
            rv.rotation.x = Math.PI * 0.5;
            signGrp.add(rv);
        }
        rivetGeo.dispose();

        const plaqueDecalMat = makeCanvasDecal('mat_garden_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.fillRect(24, 24, w - 48, h - 48);
            ctx2d.strokeStyle = '#6E4726';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(32, 32, w - 64, h - 64);
            ctx2d.fillStyle = pal.berry;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.24, h * 0.52, h * 0.20, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = pal.leaf;
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.24, h * 0.30, h * 0.13, h * 0.06, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#4A2E1A';
            ctx2d.font = 'bold 52px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PRIZE', w * 0.64, h * 0.40, w * 0.52);
            ctx2d.fillStyle = pal.berryDeep;
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.fillText('BERRY', w * 0.64, h * 0.66, w * 0.52);
        }, { width: 512, height: 320, roughness: 0.42, metalness: 0.04 });
        mountSurfaceDecal('garden_sign_label', signBoard, plaqueDecalMat, [L.plaqueW * 0.84, L.plaqueH * 0.78], {
            face: '+z', surfaceOffset: 0.005 * S, parent: signGrp
        });
    }

    addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.03 * S, berryBaseY + L.berryH + 0.24 * S, -0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_giant_berry_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}