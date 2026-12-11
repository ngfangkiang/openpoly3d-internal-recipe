// Asset: snowy_mountain | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Archetype: #15 nature_structure | Rig: static_diorama | Style: vinyl_chibi Miniature Diorama
// Primary: Multi-peak faceted alpine granite + plump snow caps | Secondary: Glacial cascade, snowy pines, summit beacon

export const meta = {
    id: 'snowy_mountain',
    name: 'Snowy Alpine Mountain',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_landmark', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['mountain', 'snow', 'alpine', 'arctic', 'glacier', 'nature', 'peak', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'alpine_classic', options: ['alpine_classic', 'glacier_aurora', 'sunset_alpenglow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        peakHeight: { type: 'number', group: 'proportion', default: 4.8, min: 3.8, max: 5.8, step: 0.5 },
        snowCoverage: { type: 'select', group: 'structure', default: 'heavy', options: ['heavy', 'medium', 'light'] },
        hasSummitBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Alpine Classic Peak',
            values: { colorway: 'alpine_classic', accentColor: '', peakHeight: 4.8, snowCoverage: 'heavy', hasSummitBeacon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Snow Crag',
            values: { colorway: 'alpine_classic', accentColor: '', peakHeight: 3.8, snowCoverage: 'medium', hasSummitBeacon: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Glacier Spire',
            values: { colorway: 'glacier_aurora', accentColor: '', peakHeight: 5.8, snowCoverage: 'heavy', hasSummitBeacon: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Aurora Beacon Night',
            values: { colorway: 'glacier_aurora', accentColor: '#00E5FF', peakHeight: 4.8, snowCoverage: 'medium', hasSummitBeacon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Alpenglow Bare Ridge',
            values: { colorway: 'sunset_alpenglow', accentColor: '#FF9E2C', peakHeight: 4.3, snowCoverage: 'light', hasSummitBeacon: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['arctic_pine_cluster', 'frozen_glacier_arch', 'alpine_timber_cabin', 'snowy_wooden_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['alpine_classic', 'glacier_aurora', 'sunset_alpenglow'], 'alpine_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const peakHeight = clamp(options.peakHeight, 3.8, 5.8, 4.8);
    const snowCoverage = pick(options.snowCoverage, ['heavy', 'medium', 'light'], 'heavy');
    const hasSummitBeacon = options.hasSummitBeacon !== undefined ? Boolean(options.hasSummitBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, peakHeight, snowCoverage, hasSummitBeacon, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        alpine_classic: {
            rock: '#6A7482', rockDark: '#4D5562', snow: '#EEF5FB', ice: '#8FD3F4',
            pine: '#2E6F40', bark: '#6E4726', flag: '#C93B4B', brass: '#D4A24C',
            lantern: '#FF9E2C', crystal: '#00E5FF'
        },
        glacier_aurora: {
            rock: '#58697C', rockDark: '#3E4B5C', snow: '#E6F4FA', ice: '#67C6F0',
            pine: '#27644E', bark: '#5C3D26', flag: '#2F6FD6', brass: '#C8A85A',
            lantern: '#00E5FF', crystal: '#00E5FF'
        },
        sunset_alpenglow: {
            rock: '#7B6D72', rockDark: '#5B4E54', snow: '#F7EDE8', ice: '#9AC6DF',
            pine: '#356B45', bark: '#7A4E2D', flag: '#D9643A', brass: '#DDA84E',
            lantern: '#FF9E2C', crystal: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.alpine_classic;
    const lanternHex = resolveHex(accentColor, pal.lantern);
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const snowStartFrac = snowCoverage === 'heavy' ? 0.36 : (snowCoverage === 'medium' ? 0.50 : 0.64);
    const L = strictLayout({
        S,
        plinthW: 6.2 * S, plinthH: 0.32 * S, plinthD: 5.8 * S,
        snowSkirtW: 5.75 * S, snowSkirtH: 0.16 * S, snowSkirtD: 5.35 * S,
        mainH: peakHeight * S, rMainBase: 2.25 * S,
        subH: peakHeight * 0.64 * S, rSubBase: 1.48 * S,
        spurH: peakHeight * 0.42 * S, rSpurBase: 1.12 * S,
        snowStartFrac,
        hasSummitBeacon: hasSummitBeacon ? 1 : 0
    });

    const matRock = makeMat('mat_mtn_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matRockDark = makeMat('mat_mtn_rock_dark', 'stone_mineral', {
        color: pal.rockDark, roughness: 0.92, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matSnow = makeMat('mat_mtn_snow', 'primary_surface', {
        color: pal.snow, roughness: 0.84, metalness: 0.02, aoMode: 'cool'
    });
    const matIce = makeMat('mat_mtn_glacier_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.16, clearcoat: 0.35, clearcoatRoughness: 0.15
    });
    const matPine = makeMat('mat_mtn_pine', 'primary_surface', {
        color: pal.pine, roughness: 0.78, metalness: 0.02
    });
    const matBark = makeMat('mat_mtn_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.74, metalness: 0.03, microKind: 'bark'
    });
    const matFlag = makeMat('mat_mtn_flag', 'cloth_accent', {
        color: pal.flag, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_mtn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLanternGlow = makeMat('mat_mtn_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.06,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.24,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCrystal = makeMat('mat_mtn_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.25 : 0.16,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.16,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.alpine_classic;
        const lHex = rHex(applied.accentColor, p.lantern);
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_mtn_rock) matByName.mat_mtn_rock.color.set(p.rock);
        if (matByName.mat_mtn_rock_dark) matByName.mat_mtn_rock_dark.color.set(p.rockDark);
        if (matByName.mat_mtn_snow) matByName.mat_mtn_snow.color.set(p.snow);
        if (matByName.mat_mtn_glacier_ice) matByName.mat_mtn_glacier_ice.color.set(p.ice);
        if (matByName.mat_mtn_pine) matByName.mat_mtn_pine.color.set(p.pine);
        if (matByName.mat_mtn_bark) matByName.mat_mtn_bark.color.set(p.bark);
        if (matByName.mat_mtn_flag) matByName.mat_mtn_flag.color.set(p.flag);
        if (matByName.mat_mtn_lantern_glow) {
            matByName.mat_mtn_lantern_glow.color.set(lHex);
            setDayEmissive(matByName.mat_mtn_lantern_glow, lHex, 0.24);
            setNightEmissive(matByName.mat_mtn_lantern_glow, lHex, 1.65);
        }
        if (matByName.mat_mtn_crystal) {
            matByName.mat_mtn_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_mtn_crystal, cHex, 0.16);
            setNightEmissive(matByName.mat_mtn_crystal, cHex, 1.25);
        }
    });

    const makeRidgeProfile = (sides, ridgeAmp, phase) => {
        const pts = [];
        for (let i = 0; i < sides; i++) {
            const ang = (i / sides) * Math.PI * 2;
            const mod = 1 + ridgeAmp * Math.cos(ang * 3 + phase) + (ridgeAmp * 0.55) * Math.sin(ang * 5 - phase * 0.7);
            pts.push([Math.cos(ang) * mod, Math.sin(ang) * mod]);
        }
        return pts;
    };

    const plinth = markNamedPart(makeMesh('mountain_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.4, 0.96), matRockDark));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const snowBaseY = L.plinthH - 0.02 * S;
    const snowSkirt = markNamedPart(makeMesh('mountain_snow_skirt', makeRoundedBox(L.snowSkirtW, L.snowSkirtH, L.snowSkirtD, 0.12 * S, 2, 2.35, 0.94), matSnow));
    snowSkirt.position.set(0, snowBaseY + L.snowSkirtH * 0.5, 0);
    animGroup.add(snowSkirt);

    const deckY = snowBaseY + L.snowSkirtH - 0.02 * S;

    const mainProfile = makeRidgeProfile(10, 0.18, 0.4);
    const mainPath = [
        [0.08 * S, deckY - 0.06 * S, -0.18 * S],
        [0.14 * S, deckY + L.mainH * 0.34, -0.22 * S],
        [0.06 * S, deckY + L.mainH * 0.68, -0.26 * S],
        [0.02 * S, deckY + L.mainH, -0.28 * S]
    ];
    const mainRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(mainPath, [
        { t: 0.0, profile: mainProfile, scaleX: L.rMainBase, scaleY: L.rMainBase * 0.92, twistDeg: 0 },
        { t: 0.36, profile: mainProfile, scaleX: L.rMainBase * 0.64, scaleY: L.rMainBase * 0.58, twistDeg: 10 },
        { t: 0.72, profile: mainProfile, scaleX: L.rMainBase * 0.28, scaleY: L.rMainBase * 0.26, twistDeg: 18 },
        { t: 1.0, profile: mainProfile, scaleX: 0.12 * S, scaleY: 0.11 * S, twistDeg: 24 }
    ], { tubularSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false })));
    const mainPeakMesh = markNamedPart(makeMesh('mountain_main_peak', mainRockGeo, matRock));
    animGroup.add(mainPeakMesh);

    const capBaseFrac = L.snowStartFrac;
    const capBaseR = L.rMainBase * (1 - capBaseFrac * 0.88) + 0.12 * S;
    const capMidR = L.rMainBase * (1 - (capBaseFrac + 0.30) * 0.90) + 0.09 * S;
    const snowCapProfile = makeRidgeProfile(12, 0.14, 0.4);
    const mainSnowPath = [
        [0.11 * S, deckY + L.mainH * capBaseFrac, -0.23 * S],
        [0.07 * S, deckY + L.mainH * (capBaseFrac + (1 - capBaseFrac) * 0.48), -0.26 * S],
        [0.02 * S, deckY + L.mainH + 0.07 * S, -0.28 * S]
    ];
    const mainSnowGeo = makeLoftSurface(mainSnowPath, [
        { t: 0.0, profile: snowCapProfile, scaleX: capBaseR * 1.06, scaleY: capBaseR * 0.98, twistDeg: 10 },
        { t: 0.52, profile: snowCapProfile, scaleX: Math.max(0.28 * S, capMidR * 1.05), scaleY: Math.max(0.26 * S, capMidR * 0.98), twistDeg: 17 },
        { t: 1.0, profile: snowCapProfile, scaleX: 0.14 * S, scaleY: 0.13 * S, twistDeg: 24 }
    ], { tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: true });
    const mainSnowCap = markNamedPart(makeMesh('mountain_main_snow_cap', mainSnowGeo, matSnow));
    animGroup.add(mainSnowCap);

    const subProfile = makeRidgeProfile(9, 0.16, 1.7);
    const subX = -1.42 * S, subZ = -0.58 * S;
    const subPath = [
        [subX, deckY - 0.06 * S, subZ],
        [subX - 0.12 * S, deckY + L.subH * 0.52, subZ - 0.08 * S],
        [subX - 0.18 * S, deckY + L.subH, subZ - 0.12 * S]
    ];
    const subRockGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(subPath, [
        { t: 0.0, profile: subProfile, scaleX: L.rSubBase, scaleY: L.rSubBase * 0.94, twistDeg: 0 },
        { t: 0.55, profile: subProfile, scaleX: L.rSubBase * 0.46, scaleY: L.rSubBase * 0.44, twistDeg: -12 },
        { t: 1.0, profile: subProfile, scaleX: 0.10 * S, scaleY: 0.09 * S, twistDeg: -20 }
    ], { tubularSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false })));
    const subPeakMesh = markNamedPart(makeMesh('mountain_sub_peak', subRockGeo, matRock));
    animGroup.add(subPeakMesh);

    const subSnowFrac = Math.min(0.72, capBaseFrac + 0.08);
    const subSnowR = L.rSubBase * (1 - subSnowFrac * 0.86) + 0.10 * S;
    const subSnowPath = [
        [subX - 0.10 * S, deckY + L.subH * subSnowFrac, subZ - 0.07 * S],
        [subX - 0.18 * S, deckY + L.subH + 0.05 * S, subZ - 0.12 * S]
    ];
    const subSnowCap = markNamedPart(makeMesh('mountain_sub_snow_cap', makeLoftSurface(subSnowPath, [
        { t: 0.0, profile: snowCapProfile, scaleX: subSnowR * 1.06, scaleY: subSnowR * 1.0, twistDeg: -10 },
        { t: 1.0, profile: snowCapProfile, scaleX: 0.12 * S, scaleY: 0.11 * S, twistDeg: -20 }
    ], { tubularSeg: 7, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: true }), matSnow));
    animGroup.add(subSnowCap);

    const spurX = 1.52 * S, spurZ = 0.24 * S;
    const spurPath = [
        [spurX, deckY - 0.06 * S, spurZ],
        [spurX + 0.10 * S, deckY + L.spurH * 0.55, spurZ + 0.04 * S],
        [spurX + 0.04 * S, deckY + L.spurH, spurZ - 0.04 * S]
    ];
    const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(spurPath, [
        { t: 0.0, profile: subProfile, scaleX: L.rSpurBase, scaleY: L.rSpurBase * 0.88, twistDeg: 0 },
        { t: 0.6, profile: subProfile, scaleX: L.rSpurBase * 0.45, scaleY: L.rSpurBase * 0.40, twistDeg: 14 },
        { t: 1.0, profile: subProfile, scaleX: 0.12 * S, scaleY: 0.10 * S, twistDeg: 22 }
    ], { tubularSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false })));
    const spurMesh = markNamedPart(makeMesh('mountain_east_spur', spurGeo, matRockDark));
    animGroup.add(spurMesh);

    if (snowCoverage !== 'light') {
        const spurSnowCap = makeMesh('mountain_spur_snow_cap', makeSmoothBlob(0.46 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.62, scaleZ: 1.05 }), matSnow);
        spurSnowCap.position.set(spurX + 0.04 * S, deckY + L.spurH - 0.06 * S, spurZ - 0.02 * S);
        animGroup.add(spurSnowCap);
    }

    const glacierRibbon = markNamedPart(makeMesh('glacier_ice_cascade', makeLoftSurface([
        [0.48 * S, deckY + L.mainH * 0.42, 0.72 * S],
        [0.72 * S, deckY + L.mainH * 0.20, 1.24 * S],
        [0.86 * S, deckY + 0.10 * S, 1.66 * S]
    ], [
        { t: 0.0, profile: 'd_trim', scaleX: 0.14 * S, scaleY: 0.34 * S },
        { t: 0.5, profile: 'd_trim', scaleX: 0.18 * S, scaleY: 0.46 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.56 * S }
    ], { tubularSeg: 10, normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothStep: true }), matIce));
    animGroup.add(glacierRibbon);

    const frozenTarn = markNamedPart(makeMesh('glacier_frozen_tarn', makeLatheProfile([
        [0, 0], [0.88 * S, 0], [0.92 * S, 0.05 * S], [0.84 * S, 0.08 * S], [0, 0.08 * S]
    ], 16, [1.18, 1, 0.88]), matIce));
    frozenTarn.position.set(0.95 * S, deckY - 0.01 * S, 1.82 * S);
    animGroup.add(frozenTarn);

    const tarnRimGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.35, scaleY: 0.58, scaleZ: 1.05 });
    for (const [ri, rx, rz, sy] of [
        [1, 0.18 * S, 2.02 * S, 0.9], [2, 1.62 * S, 1.62 * S, 0.8], [3, 1.25 * S, 2.34 * S, 0.75]
    ]) {
        const rim = makeMesh(`tarn_snow_bank_${ri}`, tarnRimGeo, matSnow);
        rim.position.set(rx, deckY + 0.08 * S, rz);
        rim.scale.y = sy;
        animGroup.add(rim);
    }
    tarnRimGeo.dispose();

    const trunkGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.10 * S, 0.18 * S], [0.06 * S, 0.58 * S], [0, 0.58 * S]
    ], 8);
    const tierGeo1 = makeLatheProfile([
        [0, 0], [0.44 * S, 0.02 * S], [0.36 * S, 0.24 * S], [0.14 * S, 0.52 * S], [0, 0.54 * S]
    ], 10);
    const tierGeo2 = makeLatheProfile([
        [0, 0], [0.34 * S, 0.02 * S], [0.26 * S, 0.22 * S], [0.09 * S, 0.46 * S], [0, 0.48 * S]
    ], 10);
    const tierGeo3 = makeLatheProfile([
        [0, 0], [0.22 * S, 0.02 * S], [0.14 * S, 0.20 * S], [0, 0.40 * S]
    ], 10);
    const treeSnowGeo = makeSmoothBlob(0.20 * S, { wSeg: 9, hSeg: 7, amp: 0.08, scaleX: 1.18, scaleY: 0.55, scaleZ: 1.18 });

    const pineSpots = [
        [1, -1.92 * S, 1.38 * S, 1.05],
        [2, -1.26 * S, 1.98 * S, 0.86],
        [3, 2.08 * S, 1.06 * S, 0.94],
        [4, 1.98 * S, -1.42 * S, 1.02],
        [5, -1.96 * S, -1.66 * S, 0.90]
    ];
    for (const [ti, tx, tz, ts] of pineSpots) {
        const tiltX = (rand() - 0.5) * 0.06;
        const tiltZ = (rand() - 0.5) * 0.06;
        const treeGroup = K.makeGroup(`alpine_pine_${ti}`);
        treeGroup.position.set(tx, deckY - 0.03 * S, tz);
        treeGroup.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
        treeGroup.scale.set(ts, ts, ts);

        const tr = makeMesh(`pine_trunk_${ti}`, trunkGeo, matBark);
        const f1 = makeMesh(`pine_tier1_${ti}`, tierGeo1, matPine);
        f1.position.y = 0.28 * S;
        const f2 = makeMesh(`pine_tier2_${ti}`, tierGeo2, matPine);
        f2.position.y = 0.62 * S;
        const f3 = makeMesh(`pine_tier3_${ti}`, tierGeo3, matPine);
        f3.position.y = 0.92 * S;
        treeGroup.add(tr, f1, f2, f3);

        if (snowCoverage !== 'light') {
            const sc = makeMesh(`pine_snow_crown_${ti}`, treeSnowGeo, matSnow);
            sc.position.y = 1.24 * S;
            treeGroup.add(sc);
        }
        animGroup.add(treeGroup);
    }
    trunkGeo.dispose(); tierGeo1.dispose(); tierGeo2.dispose(); tierGeo3.dispose(); treeSnowGeo.dispose();

    const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.36 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.08 })));
    for (const [bi, bx, bz, bs, ry] of [
        [1, -0.58 * S, 2.08 * S, 0.92, 0.4],
        [2, 2.18 * S, -0.44 * S, 1.08, 1.3],
        [3, -0.24 * S, -2.06 * S, 1.15, 2.2],
        [4, 0.88 * S, -1.94 * S, 0.84, 0.9]
    ]) {
        const bMesh = makeMesh(`alpine_boulder_${bi}`, boulderGeo, bi % 2 === 0 ? matRockDark : matRock);
        bMesh.position.set(bx, deckY + 0.16 * S * bs, bz);
        bMesh.rotation.y = ry;
        bMesh.scale.set(bs, bs, bs);
        animGroup.add(bMesh);
    }
    boulderGeo.dispose();

    if (snowCoverage === 'heavy') {
        const driftGeo = makeSmoothBlob(0.48 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.55, scaleY: 0.46, scaleZ: 1.15 });
        for (const [di, dx, dz, ry] of [
            [1, -2.02 * S, 0.44 * S, 0.3],
            [2, 0.24 * S, -2.14 * S, -0.4],
            [3, 1.88 * S, 1.92 * S, 0.7]
        ]) {
            const dr = makeMesh(`snow_drift_${di}`, driftGeo, matSnow);
            dr.position.set(dx, deckY + 0.10 * S, dz);
            dr.rotation.y = ry;
            animGroup.add(dr);
        }
        driftGeo.dispose();
    }

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.14 * S, 0.04 * S], [0.16 * S, 0.24 * S], [0.10 * S, 0.58 * S], [0, 0.72 * S]
    ], 6)));
    for (const [ci, cx, cy, cz, rx, rz, cs] of [
        [1, -0.78 * S, deckY + 0.04 * S, -1.86 * S, 0.18, -0.14, 1.05],
        [2, -0.54 * S, deckY + 0.04 * S, -1.72 * S, -0.12, 0.22, 0.78],
        [3, 1.76 * S, deckY + 0.10 * S, -0.96 * S, 0.16, 0.18, 0.88]
    ]) {
        const cr = makeMesh(`glacial_crystal_${ci}`, crystalGeo, matCrystal);
        cr.position.set(cx, cy, cz);
        cr.rotation.set(rx, ci * 1.1, rz);
        cr.scale.set(cs, cs, cs);
        animGroup.add(cr);
    }
    crystalGeo.dispose();

    if (hasSummitBeacon) {
        const ledgeX = -0.92 * S, ledgeZ = 1.24 * S;
        const cairnBase = markNamedPart(makeMesh('trail_cairn_base', bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [0.46 * S, 0], [0.42 * S, 0.22 * S], [0.32 * S, 0.44 * S], [0, 0.46 * S]
        ], 8))), matRockDark));
        cairnBase.position.set(ledgeX, deckY - 0.02 * S, ledgeZ);
        animGroup.add(cairnBase);

        const beaconPost = makeMesh('trail_beacon_post', makeRoundedBox(0.14 * S, 1.08 * S, 0.14 * S, 0.025 * S, 2, 2.5), matBark);
        beaconPost.position.set(ledgeX, deckY + 0.86 * S, ledgeZ);
        animGroup.add(beaconPost);

        const armEnd = [ledgeX + 0.44 * S, deckY + 1.28 * S, ledgeZ];
        makeStrutBetween('beacon_arm', [ledgeX, deckY + 1.28 * S, ledgeZ], armEnd, 0.036 * S, matBark, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('beacon_brace', [ledgeX + 0.02 * S, deckY + 0.98 * S, ledgeZ], [ledgeX + 0.30 * S, deckY + 1.26 * S, ledgeZ], 0.026 * S, matBark, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_chain', armEnd, [armEnd[0], deckY + 1.10 * S, armEnd[2]], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lanternCap = makeMesh('beacon_lantern_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.10 * S, 0.10 * S], [0, 0.14 * S]
        ], 8), matBrass);
        lanternCap.position.set(armEnd[0], deckY + 1.04 * S, armEnd[2]);
        const lanternCore = markNamedPart(makeMesh('beacon_lantern_core', makeRoundedBox(0.18 * S, 0.24 * S, 0.18 * S, 0.03 * S, 2, 2.5), matLanternGlow, false));
        lanternCore.position.set(armEnd[0], deckY + 0.92 * S, armEnd[2]);
        const lanternBase = makeMesh('beacon_lantern_base', makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.015 * S, 2, 2.5), matBrass);
        lanternBase.position.set(armEnd[0], deckY + 0.78 * S, armEnd[2]);
        animGroup.add(lanternCap, lanternCore, lanternBase);

        const signPlank = markNamedPart(makeMesh('trail_sign_plank', makeRoundedBox(0.58 * S, 0.32 * S, 0.08 * S, 0.018 * S, 2, 2.5), matBark));
        signPlank.position.set(ledgeX - 0.18 * S, deckY + 0.92 * S, ledgeZ + 0.10 * S);
        animGroup.add(signPlank);

        const signDecalMat = makeCanvasDecal('mat_alpine_trail_sign', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#5E3D22';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#E6C27A';
            ctx2d.lineWidth = 14;
            ctx2d.strokeRect(18, 18, w - 36, h - 36);
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.beginPath();
            ctx2d.moveTo(76, h * 0.68);
            ctx2d.lineTo(132, h * 0.28);
            ctx2d.lineTo(188, h * 0.68);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.fillStyle = '#FFE4A8';
            ctx2d.font = 'bold 54px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('PEAK', 216, h * 0.42, 250);
            ctx2d.fillText('4810M', 216, h * 0.68, 250);
        }, { width: 512, height: 256, roughness: 0.48, metalness: 0.06 });
        mountSurfaceDecal('trail_sign_emblem', signPlank, signDecalMat, [0.50 * S, 0.25 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });

        const flagPoleBase = [subX - 0.16 * S, deckY + L.subH - 0.08 * S, subZ - 0.10 * S];
        const flagPoleTop = [subX - 0.16 * S, deckY + L.subH + 0.92 * S, subZ - 0.10 * S];
        makeStrutBetween('summit_flag_pole', flagPoleBase, flagPoleTop, 0.024 * S, matBrass, { parent: animGroup, embed: 0.05 * S });
        const flagFinial = makeMesh('summit_flag_finial', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matBrass);
        flagFinial.position.set(flagPoleTop[0], flagPoleTop[1] + 0.02 * S, flagPoleTop[2]);
        const flagSheet = markNamedPart(makeMesh('summit_flag_pennant', makeSubdividedSheet(0.56 * S, 0.28 * S, 0.024 * S, {
            segX: 6, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.68, curveZ: 0.05 * S, pleatAmp: 0.02 * S, pleatCount: 2, centered: false
        }), matFlag));
        flagSheet.position.set(flagPoleTop[0] + 0.02 * S, flagPoleTop[1] - 0.04 * S, flagPoleTop[2]);
        animGroup.add(flagFinial, flagSheet);
    }

    addSocket('front_entry', animGroup, [0, deckY, L.snowSkirtD * 0.44], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0.02 * S, deckY + L.mainH + 0.08 * S, -0.28 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider(plinth, { name: 'col_mountain_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([mainPeakMesh, mainSnowCap], { name: 'col_mountain_main_peak', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([subPeakMesh, subSnowCap], { name: 'col_mountain_sub_peak', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}