// Asset: arctic_iceberg | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi glacial iceberg diorama on sculpted ocean plinth with snow ledges, faceted ice ridges, crystal crevasse veins, drift floes, and optional asymmetric expedition beacon.

export const meta = {
    id: 'arctic_iceberg',
    name: 'Arctic Iceberg',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['environment_landmark', 'night_glow', 'equippable_sockets'],
    sceneTags: ['iceberg', 'arctic', 'glacier', 'ice', 'tundra', 'nature', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacial_azure', options: ['glacial_azure', 'aurora_teal', 'twilight_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        peakHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.6, max: 4.6, step: 0.5 },
        floeCount: { type: 'integer', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasResearchBeacon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacial Azure', values: { colorway: 'glacial_azure', accentColor: '', peakHeight: 3.6, floeCount: 3, hasResearchBeacon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Drift Berg', values: { colorway: 'glacial_azure', accentColor: '', peakHeight: 2.6, floeCount: 1, hasResearchBeacon: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Arctic Spire', values: { colorway: 'twilight_cobalt', accentColor: '', peakHeight: 4.6, floeCount: 5, hasResearchBeacon: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aurora Lit Glacier', values: { colorway: 'aurora_teal', accentColor: '#00E5FF', peakHeight: 3.6, floeCount: 4, hasResearchBeacon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Wild Iceberg', values: { colorway: 'twilight_cobalt', accentColor: '#FF9E2C', peakHeight: 4.1, floeCount: 2, hasResearchBeacon: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['arctic_research_igloo', 'polar_bear_mount', 'frozen_pine_cluster', 'ice_breaker_buoy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeSubdividedSheet, makeStrutBetween,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacial_azure', 'aurora_teal', 'twilight_cobalt'], 'glacial_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const peakHeight = clamp(options.peakHeight, 2.6, 4.6, 3.6);
    const floeCount = clampInt(options.floeCount, 1, 5, 3);
    const hasResearchBeacon = options.hasResearchBeacon !== undefined ? Boolean(options.hasResearchBeacon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, peakHeight, floeCount, hasResearchBeacon, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacial_azure: { ice: '#8FD3F4', deepIce: '#3B82B8', snow: '#EEF5FB', water: '#1D5B8A', waterRim: '#2B76A8', glow: '#00E5FF', flag: '#C93B4B' },
        aurora_teal: { ice: '#7CE0DC', deepIce: '#257B84', snow: '#EAF7F7', water: '#155469', waterRim: '#247388', glow: '#36F5D2', flag: '#E86A33' },
        twilight_cobalt: { ice: '#90B8F0', deepIce: '#35569A', snow: '#E9EEF8', water: '#1A396E', waterRim: '#2C5294', glow: '#4CC9FF', flag: '#D94350' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacial_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const waterH = 0.34 * S;
    const rPlinth = 3.15 * S;
    const peakH = peakHeight * S;
    const ledgeX = 1.08 * S;
    const ledgeZ = 0.78 * S;
    const ledgeY = waterH + 0.82 * S;
    const L = strictLayout({
        S,
        waterH,
        rPlinth,
        peakH,
        peakX: -0.26 * S,
        peakZ: -0.18 * S,
        ledgeX,
        ledgeZ,
        ledgeY,
        floeCount,
        hasResearchBeacon: hasResearchBeacon ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matWater = makeMat('mat_iceberg_water', 'primary_surface', { color: pal.water, roughness: 0.18, metalness: 0.08, aoMode: 'cool' });
    const matWaterRim = makeMat('mat_iceberg_water_rim', 'secondary_trim', { color: pal.waterRim, roughness: 0.24, metalness: 0.06, aoMode: 'cool' });
    const matIce = makeMat('mat_iceberg_ice', 'stone_mineral', { color: pal.ice, roughness: 0.24, metalness: 0.06, aoMode: 'cool' });
    const matDeepIce = makeMat('mat_iceberg_deep_ice', 'secondary_trim', { color: pal.deepIce, roughness: 0.16, metalness: 0.10, aoMode: 'cool' });
    const matSnow = makeMat('mat_iceberg_snow', 'primary_surface', { color: pal.snow, roughness: 0.90, metalness: 0.02, aoMode: 'cool' });
    const matFoam = makeMat('mat_iceberg_foam', 'secondary_trim', { color: '#F2FAFF', roughness: 0.78, metalness: 0.02, aoMode: 'cool' });
    const matCrystal = makeMat('mat_iceberg_crystal', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matWood = makeMat('mat_iceberg_wood', 'wood_natural', { color: '#8C5B32', roughness: 0.74, metalness: 0.02 });
    const matMetal = makeMat('mat_iceberg_metal', 'metal_hardware', { color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_iceberg_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matFlag = makeMat('mat_iceberg_flag', 'cloth_accent', { color: pal.flag, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLantern = makeMat('mat_iceberg_lantern', 'emissive_core', {
        color: '#FF9E2C', roughness: 0.14, metalness: 0.06,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.24, nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.55
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacial_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_iceberg_water) matByName.mat_iceberg_water.color.set(p.water);
        if (matByName.mat_iceberg_water_rim) matByName.mat_iceberg_water_rim.color.set(p.waterRim);
        if (matByName.mat_iceberg_ice) matByName.mat_iceberg_ice.color.set(p.ice);
        if (matByName.mat_iceberg_deep_ice) matByName.mat_iceberg_deep_ice.color.set(p.deepIce);
        if (matByName.mat_iceberg_snow) matByName.mat_iceberg_snow.color.set(p.snow);
        if (matByName.mat_iceberg_flag) matByName.mat_iceberg_flag.color.set(p.flag);
        if (matByName.mat_iceberg_crystal) {
            matByName.mat_iceberg_crystal.color.set(g);
            setDayEmissive(matByName.mat_iceberg_crystal, g, 0.18);
            setNightEmissive(matByName.mat_iceberg_crystal, g, 1.35);
        }
        if (matByName.mat_iceberg_lantern) {
            setDayEmissive(matByName.mat_iceberg_lantern, '#FF9E2C', 0.24);
            setNightEmissive(matByName.mat_iceberg_lantern, '#FF9E2C', 1.55);
        }
    });

    const waterPlinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.94, 0],
        [L.rPlinth, 0.06 * S],
        [L.rPlinth, L.waterH - 0.06 * S],
        [L.rPlinth * 0.96, L.waterH],
        [0, L.waterH]
    ], 18);
    const waterPlinth = markNamedPart(makeMesh('iceberg_water_plinth', waterPlinthGeo, matWater));
    animGroup.add(waterPlinth);

    const waterRimGeo = makeLatheProfile([
        [0, L.waterH - 0.03 * S],
        [L.rPlinth * 0.72, L.waterH - 0.03 * S],
        [L.rPlinth * 0.74, L.waterH + 0.015 * S],
        [L.rPlinth * 0.68, L.waterH + 0.045 * S],
        [0, L.waterH + 0.045 * S]
    ], 16);
    const waterRim = makeMesh('iceberg_water_rim', waterRimGeo, matWaterRim);
    animGroup.add(waterRim);

    const mainBlobRaw = makeImplicitBlob([
        { op: 'add', a: [-0.20 * S, L.waterH + 0.10 * S, -0.10 * S], b: [L.peakX, L.waterH + L.peakH * 0.90, L.peakZ], r: [1.32 * S, 0.44 * S] },
        { op: 'add', a: [-0.95 * S, L.waterH + 0.12 * S, 0.18 * S], b: [-1.12 * S, L.waterH + L.peakH * 0.56, -0.06 * S], r: [0.88 * S, 0.38 * S] },
        { op: 'add', a: [0.72 * S, L.waterH + 0.10 * S, 0.42 * S], b: [L.ledgeX, L.ledgeY - 0.14 * S, L.ledgeZ], r: [0.96 * S, 0.66 * S] },
        { op: 'add', a: [0.32 * S, L.waterH + 0.15 * S, -0.78 * S], b: [0.46 * S, L.waterH + L.peakH * 0.62, -0.92 * S], r: [0.86 * S, 0.36 * S] },
        { op: 'sub', pos: [-0.08 * S, L.waterH + 0.56 * S, 1.05 * S], r: 0.54 * S },
        { op: 'sub', pos: [-1.24 * S, L.waterH + 0.48 * S, -0.74 * S], r: 0.46 * S }
    ], { resolution: 24, blend: 0.24, noiseAmp: 0.035, noiseFreq: 1.8, seed: 42 });
    const mainIceGeo = bakeConvexEdgeHighlight(makeFaceted(mainBlobRaw), 0.20, 0.14);
    const mainIceMesh = markNamedPart(makeMesh('iceberg_main_mass', mainIceGeo, matIce));
    animGroup.add(mainIceMesh);

    const rearRidgePts = [
        [-0.86 * S, 0], [-0.52 * S, L.peakH * 0.44], [-0.06 * S, L.peakH * 0.58],
        [0.48 * S, L.peakH * 0.40], [0.92 * S, 0]
    ];
    const rearRidgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(rearRidgePts, 0.72 * S, 0.06 * S, { cornerRadius: 0.05 * S })), 0.18, 0.14);
    const rearRidge = markNamedPart(makeMesh('iceberg_rear_ridge', rearRidgeGeo, matDeepIce));
    rearRidge.position.set(0.18 * S, L.waterH - 0.04 * S, -0.96 * S);
    rearRidge.rotation.set(-0.08, 0.22, -0.05);
    animGroup.add(rearRidge);

    const flankLPts = [[-0.64 * S, 0], [-0.42 * S, 0.72 * S], [0.16 * S, 0.94 * S], [0.58 * S, 0.48 * S], [0.68 * S, 0]];
    const flankLGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(flankLPts, 0.62 * S, 0.05 * S, { cornerRadius: 0.04 * S })), 0.18, 0.14);
    const flankL = makeMesh('iceberg_flank_shelf_l', flankLGeo, matDeepIce);
    flankL.position.set(-1.32 * S, L.waterH - 0.04 * S, 0.56 * S);
    flankL.rotation.set(0.06, -0.52, 0.08);
    animGroup.add(flankL);

    const flankRPts = [[-0.70 * S, 0], [-0.48 * S, 0.78 * S], [0.22 * S, 0.88 * S], [0.66 * S, 0.54 * S], [0.74 * S, 0]];
    const flankRGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(flankRPts, 0.68 * S, 0.05 * S, { cornerRadius: 0.04 * S })), 0.18, 0.14);
    const flankR = makeMesh('iceberg_flank_shelf_r', flankRGeo, matDeepIce);
    flankR.position.set(1.24 * S, L.waterH - 0.04 * S, -0.32 * S);
    flankR.rotation.set(-0.05, 0.64, -0.06);
    animGroup.add(flankR);

    const snowCapMain = markNamedPart(makeMesh('iceberg_snow_cap_main', makeSmoothBlob(0.56 * S, { wSeg: 14, hSeg: 10, amp: 0.09, scaleX: 1.32, scaleY: 0.56, scaleZ: 1.18, seed: 11 }), matSnow));
    snowCapMain.position.set(L.peakX, L.waterH + L.peakH * 0.86, L.peakZ + 0.06 * S);
    snowCapMain.rotation.set(0.10, 0.18, -0.08);
    animGroup.add(snowCapMain);

    const snowLedge = markNamedPart(makeMesh('iceberg_snow_ledge', makeRoundedBox(1.16 * S, 0.24 * S, 1.06 * S, 0.09 * S, 2, L.smoothness, 0.92), matSnow));
    snowLedge.position.set(L.ledgeX, L.ledgeY - 0.08 * S, L.ledgeZ);
    snowLedge.rotation.y = 0.24;
    animGroup.add(snowLedge);

    const snowRear = makeMesh('iceberg_snow_rear', makeSmoothBlob(0.54 * S, { wSeg: 12, hSeg: 10, amp: 0.10, scaleX: 1.42, scaleY: 0.48, scaleZ: 1.08, seed: 23 }), matSnow);
    snowRear.position.set(0.32 * S, L.waterH + L.peakH * 0.56, -0.84 * S);
    snowRear.rotation.set(-0.12, -0.25, 0.06);
    animGroup.add(snowRear);

    const snowShoulder = makeMesh('iceberg_snow_shoulder', makeSmoothBlob(0.48 * S, { wSeg: 12, hSeg: 10, amp: 0.10, scaleX: 1.25, scaleY: 0.50, scaleZ: 1.15, seed: 31 }), matSnow);
    snowShoulder.position.set(-1.04 * S, L.waterH + L.peakH * 0.54, 0.04 * S);
    snowShoulder.rotation.set(0.08, 0.42, 0.12);
    animGroup.add(snowShoulder);

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.11 * S, 0.08 * S], [0.14 * S, 0.36 * S], [0.06 * S, 0.62 * S], [0, 0.74 * S]
    ], 6)), 0.22, 0.14);
    for (const [ci, cx, cy, cz, rx, rz, sc] of [
        [1, -0.06 * S, L.waterH + 0.34 * S, 0.86 * S, 0.24, -0.18, 1.05],
        [2, -0.92 * S, L.waterH + 0.46 * S, -0.58 * S, -0.22, 0.32, 0.92],
        [3, 0.74 * S, L.waterH + 0.36 * S, -0.68 * S, -0.26, -0.24, 0.86]
    ]) {
        const crys = makeMesh(`iceberg_crystal_vein_${ci}`, crystalGeo, matCrystal, false);
        crys.position.set(cx, cy, cz);
        crys.rotation.set(rx, ci * 0.8, rz);
        crys.scale.setScalar(sc);
        animGroup.add(crys);
    }
    crystalGeo.dispose();

    const icicleGeo = makeFaceted(makeLatheProfile([
        [0, 0], [0.025 * S, 0.14 * S], [0.065 * S, 0.38 * S], [0.08 * S, 0.46 * S], [0, 0.48 * S]
    ], 6));
    for (const [ii, ix, iy, iz, isc] of [
        [1, 0.66 * S, L.ledgeY - 0.54 * S, 1.12 * S, 1.0],
        [2, 1.38 * S, L.ledgeY - 0.50 * S, 1.08 * S, 0.88],
        [3, -0.44 * S, L.waterH + 0.62 * S, 0.98 * S, 0.94],
        [4, 0.18 * S, L.waterH + 0.58 * S, 1.06 * S, 0.82]
    ]) {
        const icicle = makeMesh(`iceberg_icicle_${ii}`, icicleGeo, matDeepIce);
        icicle.position.set(ix, iy, iz);
        icicle.scale.set(isc, isc, isc);
        animGroup.add(icicle);
    }
    icicleGeo.dispose();

    const foamGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.55, scaleY: 0.36, scaleZ: 1.12, seed: 77 });
    for (let f = 0; f < 6; f++) {
        const ang = (f / 6) * Math.PI * 2 + 0.35;
        const rFoamRing = (1.68 + (f % 2) * 0.18) * S;
        const foam = makeMesh(`iceberg_foam_${f + 1}`, foamGeo, matFoam, false);
        foam.position.set(Math.cos(ang) * rFoamRing, L.waterH + 0.02 * S, Math.sin(ang) * rFoamRing);
        foam.rotation.y = -ang + (rand() - 0.5) * 0.25;
        animGroup.add(foam);
    }
    foamGeo.dispose();

    const floeSpecs = [
        { ang: 0.82, dist: 2.34 * S, rFloe: 0.48 * S, h: 0.18 * S },
        { ang: 2.15, dist: 2.40 * S, rFloe: 0.44 * S, h: 0.16 * S },
        { ang: 3.55, dist: 2.30 * S, rFloe: 0.52 * S, h: 0.19 * S },
        { ang: 4.82, dist: 2.38 * S, rFloe: 0.42 * S, h: 0.15 * S },
        { ang: 5.75, dist: 2.32 * S, rFloe: 0.46 * S, h: 0.17 * S }
    ];
    for (let i = 0; i < L.floeCount; i++) {
        const fs = floeSpecs[i];
        const maxDist = L.rPlinth - fs.rFloe - 0.10 * S;
        const dist = Math.min(fs.dist, maxDist);
        const fx = Math.cos(fs.ang) * dist;
        const fz = Math.sin(fs.ang) * dist;
        const floePts = [];
        const sides = 6;
        for (let k = 0; k < sides; k++) {
            const ka = (k / sides) * Math.PI * 2;
            const kr = fs.rFloe * (0.84 + 0.22 * ((k + i) % 2));
            floePts.push([Math.cos(ka) * kr, Math.sin(ka) * kr]);
        }
        const floeGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(floePts, fs.h, 0.025 * S, { axis: 'y', cornerRadius: 0.03 * S })), 0.16, 0.14);
        const floe = makeMesh(`iceberg_floe_${i + 1}`, floeGeo, matIce);
        floe.position.set(fx, L.waterH - 0.04 * S, fz);
        floe.rotation.y = fs.ang + (rand() - 0.5) * 0.3;
        animGroup.add(floe);

        const floeSnow = makeMesh(`iceberg_floe_snow_${i + 1}`, makeSmoothBlob(fs.rFloe * 0.58, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.26, scaleZ: 1.05, seed: 50 + i }), matSnow);
        floeSnow.position.set(fx, L.waterH + fs.h - 0.04 * S, fz);
        floeSnow.rotation.y = fs.ang;
        animGroup.add(floeSnow);
    }

    if (hasResearchBeacon) {
        const deckY = L.ledgeY + 0.02 * S;
        const crate = markNamedPart(makeMesh('expedition_crate', makeRoundedBox(0.46 * S, 0.38 * S, 0.42 * S, 0.03 * S, 2, 2.5), matWood));
        crate.position.set(L.ledgeX + 0.18 * S, deckY + 0.17 * S, L.ledgeZ + 0.10 * S);
        crate.rotation.y = 0.32;
        animGroup.add(crate);

        const crateBand = makeMesh('expedition_crate_band', makeRoundedBox(0.48 * S, 0.07 * S, 0.44 * S, 0.015 * S, 1, 2.6), matBrass);
        crateBand.position.set(L.ledgeX + 0.18 * S, deckY + 0.17 * S, L.ledgeZ + 0.10 * S);
        crateBand.rotation.y = 0.32;
        animGroup.add(crateBand);

        const compassDecalMat = makeCanvasDecal('mat_expedition_compass', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', { bgColor: '#244A6E', primaryColor: '#E6B84C', accentColor: '#EEF5FB' });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16, clipCircle: true });
        mountSurfaceDecal('expedition_crate_compass', crate, compassDecalMat, [0.24 * S, 0.24 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.014 * S, parent: animGroup
        });

        const poleX = L.ledgeX - 0.24 * S;
        const poleZ = L.ledgeZ - 0.10 * S;
        const poleBase = makeMesh('beacon_base_plate', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.08 * S], [0.06 * S, 0.12 * S], [0, 0.12 * S]
        ], 10), matMetal);
        poleBase.position.set(poleX, deckY - 0.02 * S, poleZ);
        animGroup.add(poleBase);

        const poleTopY = deckY + 1.38 * S;
        const poleMesh = markNamedPart(makeStrutBetween('beacon_mast_pole', [poleX, deckY + 0.02 * S, poleZ], [poleX, poleTopY, poleZ], [0.042 * S, 0.032 * S], matMetal, { parent: animGroup, embed: 0.03 * S }));

        const crossArmY = poleTopY - 0.22 * S;
        makeStrutBetween('beacon_cross_arm', [poleX - 0.28 * S, crossArmY, poleZ], [poleX + 0.30 * S, crossArmY, poleZ], 0.024 * S, matMetal, { parent: animGroup, embed: 0.02 * S });

        const beaconCap = makeMesh('beacon_top_cap', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.09 * S, 0.06 * S], [0.04 * S, 0.12 * S], [0, 0.14 * S]
        ], 10), matBrass);
        beaconCap.position.set(poleX, poleTopY + 0.14 * S, poleZ);
        animGroup.add(beaconCap);

        const beaconOrb = markNamedPart(makeMesh('beacon_signal_orb', makeLatheProfile([
            [0, 0], [0.085 * S, 0.03 * S], [0.095 * S, 0.09 * S], [0.08 * S, 0.15 * S], [0, 0.18 * S]
        ], 12), matCrystal, false));
        beaconOrb.position.set(poleX, poleTopY - 0.02 * S, poleZ);
        animGroup.add(beaconOrb);

        const lanternX = poleX + 0.26 * S;
        const lanternTopY = crossArmY - 0.02 * S;
        makeStrutBetween('lantern_hang_link', [lanternX, crossArmY, poleZ], [lanternX, lanternTopY - 0.10 * S, poleZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        const lanternHood = makeMesh('camp_lantern_hood', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.07 * S, 0.07 * S], [0, 0.09 * S]
        ], 10), matBrass);
        lanternHood.position.set(lanternX, lanternTopY - 0.16 * S, poleZ);
        const lanternCore = markNamedPart(makeMesh('camp_lantern_glow', makeLatheProfile([
            [0, 0], [0.075 * S, 0.02 * S], [0.08 * S, 0.10 * S], [0.07 * S, 0.17 * S], [0, 0.19 * S]
        ], 10), matLantern, false));
        lanternCore.position.set(lanternX, lanternTopY - 0.34 * S, poleZ);
        const lanternFoot = makeMesh('camp_lantern_base', makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.085 * S, 0.05 * S], [0, 0.05 * S]
        ], 10), matBrass);
        lanternFoot.position.set(lanternX, lanternTopY - 0.37 * S, poleZ);
        animGroup.add(lanternHood, lanternCore, lanternFoot);

        const pennantGeo = makeSubdividedSheet(0.46 * S, 0.22 * S, 0.018 * S, {
            segX: 6, segY: 3, topWidthRatio: 1.0, bottomWidthRatio: 0.85,
            curveZ: 0.04 * S, pleatAmp: 0.015 * S, pleatCount: 2, centered: false
        });
        const pennant = markNamedPart(makeMesh('expedition_pennant', pennantGeo, matFlag));
        pennant.position.set(poleX - 0.24 * S, crossArmY + 0.04 * S, poleZ);
        pennant.rotation.y = Math.PI * 0.5;
        animGroup.add(pennant);

        if (poleMesh) poleMesh.castShadow = true;
    }

    addSocket('front_entry', animGroup, [0, L.waterH, L.rPlinth * 0.72], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.peakX, L.waterH + L.peakH * 0.96, L.peakZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.waterH + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(waterPlinth, { name: 'col_iceberg_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mainIceMesh, { name: 'col_iceberg_peak', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}