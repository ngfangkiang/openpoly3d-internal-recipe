// Asset: black_smoker_chimney | Pack: underwater | OpenPoly3D V1.0 Recipe
// Hydrothermal deep-sea black smoker spire with mineral flanges, pyrite crystals, billowing plume & tube worm colony.
export const meta = {
    id: 'black_smoker_chimney',
    name: 'Black Smoker Chimney',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['deep_sea_vent', 'night_glow', 'equippable_sockets'],
    sceneTags: ['underwater', 'hydrothermal', 'vent', 'chimney', 'deep_sea', 'volcanic', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_basalt', options: ['abyssal_basalt', 'sulfur_ochre', 'cobalt_trench'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chimneyHeight: { type: 'number', group: 'proportion', default: 3.6, min: 2.6, max: 4.8, step: 0.2 },
        sideVentCount: { type: 'integer', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasTubeWormColony: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Basalt Smoker', values: { colorway: 'abyssal_basalt', accentColor: '', chimneyHeight: 3.6, sideVentCount: 2, hasTubeWormColony: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lone Young Vent', values: { colorway: 'abyssal_basalt', accentColor: '', chimneyHeight: 2.6, sideVentCount: 0, hasTubeWormColony: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Sulfur Citadel', values: { colorway: 'sulfur_ochre', accentColor: '', chimneyHeight: 4.8, sideVentCount: 3, hasTubeWormColony: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Trench', values: { colorway: 'cobalt_trench', accentColor: '#00E5FF', chimneyHeight: 3.8, sideVentCount: 2, hasTubeWormColony: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clustered Ochre Vents', values: { colorway: 'sulfur_ochre', accentColor: '#FF6B2B', chimneyHeight: 3.2, sideVentCount: 3, hasTubeWormColony: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_giant_tube_worms', 'deep_sea_angler_beacon', 'sunken_bathysphere_pod', 'bioluminescent_coral_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeImplicitBlob,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        inferWorldTerrainRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_basalt', 'sulfur_ochre', 'cobalt_trench'], 'abyssal_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chimneyHeight = clamp(options.chimneyHeight, 2.6, 4.8, 3.6);
    const sideVentCount = clampInt(options.sideVentCount, 0, 3, 2);
    const hasTubeWormColony = options.hasTubeWormColony !== undefined ? Boolean(options.hasTubeWormColony) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chimneyHeight, sideVentCount, hasTubeWormColony, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_basalt: {
            basalt: '#2E343D', chimney: '#414752', sulfur: '#B5893D',
            pyrite: '#D4A84E', wormTube: '#E9DFCA', wormPlume: '#D93B4E',
            smoke: '#232830', glow: '#FF6A1A', bioGlow: '#FF4B5C'
        },
        sulfur_ochre: {
            basalt: '#3B3632', chimney: '#574C42', sulfur: '#D6A13C',
            pyrite: '#E5BD58', wormTube: '#EFE5D1', wormPlume: '#E64D3B',
            smoke: '#2B2927', glow: '#FF8C24', bioGlow: '#FF7043'
        },
        cobalt_trench: {
            basalt: '#232D3B', chimney: '#35455A', sulfur: '#5F938D',
            pyrite: '#9BBBD4', wormTube: '#DCE8EB', wormPlume: '#2ED3C6',
            smoke: '#1B232E', glow: '#00E5FF', bioGlow: '#38F2E6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthH: 0.34 * S,
        rPlinth: 1.92 * S,
        moundH: 0.96 * S,
        mainH: chimneyHeight * S,
        mainBaseY: 0.24 * S,
        mainTopY: (0.24 + chimneyHeight) * S,
        rMainBase: 0.88 * S,
        rMainMid: 0.54 * S,
        rMainTop: 0.38 * S,
        rThroat: 0.23 * S,
        throatDepth: 0.38 * S,
        sideVentCount,
        hasTubeWormColony
    });

    const weatherOpt = roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset;
    const matBasalt = makeMat('mat_smoker_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03, microKind: 'stone', weathering: weatherOpt
    });
    const matChimney = makeMat('mat_smoker_chimney', 'primary_surface', {
        color: pal.chimney, roughness: 0.84, metalness: 0.08, microKind: 'stone', weathering: weatherOpt
    });
    const matSulfur = makeMat('mat_smoker_sulfur', 'secondary_trim', {
        color: pal.sulfur, roughness: 0.72, metalness: 0.06, microKind: 'stone'
    });
    const matPyrite = makeMat('mat_smoker_pyrite', 'metal_hardware', {
        color: pal.pyrite, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWormTube = makeMat('mat_smoker_worm_tube', 'organic_skin', {
        color: pal.wormTube, roughness: 0.58, metalness: 0.02
    });
    const matWormPlume = makeMat('mat_smoker_worm_plume', 'cloth_accent', {
        color: pal.wormPlume, roughness: 0.36, metalness: 0.04,
        emissive: pal.bioGlow, emissiveIntensity: nightMode ? 0.65 : 0.06,
        dayEmissive: pal.bioGlow, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.bioGlow, nightEmissiveIntensity: 0.65
    });
    const matSmoke = makeMat('mat_smoker_smoke', 'primary_surface', {
        color: pal.smoke, roughness: 0.92, metalness: 0.02, aoBottom: 0.55, aoTop: 1.05
    });
    const matMagma = makeMat('mat_smoker_magma', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_smoker_basalt) matByName.mat_smoker_basalt.color.set(p.basalt);
        if (matByName.mat_smoker_chimney) matByName.mat_smoker_chimney.color.set(p.chimney);
        if (matByName.mat_smoker_sulfur) matByName.mat_smoker_sulfur.color.set(p.sulfur);
        if (matByName.mat_smoker_pyrite) matByName.mat_smoker_pyrite.color.set(p.pyrite);
        if (matByName.mat_smoker_worm_tube) matByName.mat_smoker_worm_tube.color.set(p.wormTube);
        if (matByName.mat_smoker_worm_plume) {
            matByName.mat_smoker_worm_plume.color.set(p.wormPlume);
            setDayEmissive(matByName.mat_smoker_worm_plume, p.bioGlow, 0.06);
            setNightEmissive(matByName.mat_smoker_worm_plume, p.bioGlow, 0.65);
        }
        if (matByName.mat_smoker_smoke) matByName.mat_smoker_smoke.color.set(p.smoke);
        if (matByName.mat_smoker_magma) {
            matByName.mat_smoker_magma.color.set(g);
            setDayEmissive(matByName.mat_smoker_magma, g, 0.45);
            setNightEmissive(matByName.mat_smoker_magma, g, 1.65);
        }
    });

    const baseGroup = [];
    const spireGroup = [];

    const plinthGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, L.plinthH * 0.30],
        [L.rPlinth * 0.95, L.plinthH * 0.78],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ], lodSeg(20, 12), [1.06, 1.0, 0.96], 42);
    const plinth = markNamedPart(makeMesh('smoker_basalt_plinth', plinthGeo, matBasalt));
    animGroup.add(plinth);
    baseGroup.push(plinth);

    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.56 * S, 0], rx: 1.38 * S, ry: 0.52 * S, rz: 1.30 * S },
        { op: 'add', pos: [0.68 * S, 0.46 * S, 0.52 * S], rx: 0.78 * S, ry: 0.40 * S, rz: 0.72 * S },
        { op: 'add', pos: [-0.74 * S, 0.50 * S, -0.44 * S], rx: 0.84 * S, ry: 0.44 * S, rz: 0.76 * S },
        { op: 'add', pos: [-0.46 * S, 0.44 * S, 0.72 * S], rx: 0.66 * S, ry: 0.36 * S, rz: 0.64 * S },
        { op: 'add', pos: [0.58 * S, 0.48 * S, -0.68 * S], rx: 0.72 * S, ry: 0.40 * S, rz: 0.68 * S },
        { op: 'sub', pos: [0.85 * S, 0.76 * S, 0.78 * S], r: 0.28 * S },
        { op: 'sub', pos: [-0.88 * S, 0.74 * S, -0.72 * S], r: 0.30 * S }
    ], { resolution: lodSeg(18, 12), blend: 0.16 * S, noiseAmp: 0.032 * S, noiseFreq: 2.4, seed: 41 });
    const mound = markNamedPart(makeMesh('smoker_talus_mound', moundGeo, matBasalt));
    animGroup.add(mound);
    baseGroup.push(mound);

    const spireProfile = [
        [0, 0],
        [L.rMainBase * 1.04, 0],
        [L.rMainBase, L.mainH * 0.10],
        [L.rMainBase * 0.82, L.mainH * 0.24],
        [L.rMainMid * 1.18, L.mainH * 0.38],
        [L.rMainMid * 0.94, L.mainH * 0.52],
        [L.rMainMid * 1.05, L.mainH * 0.64],
        [L.rMainTop * 1.24, L.mainH * 0.78],
        [L.rMainTop * 0.96, L.mainH * 0.90],
        [L.rMainTop * 1.12, L.mainH * 0.96],
        [L.rMainTop * 0.92, L.mainH],
        [L.rThroat, L.mainH * 0.985],
        [L.rThroat * 0.82, L.mainH - L.throatDepth],
        [0, L.mainH - L.throatDepth]
    ];
    const mainSpireGeo = makeLatheProfile(spireProfile, lodSeg(18, 10), [1.05, 1.0, 0.95], 38);
    const mainSpire = markNamedPart(makeMesh('smoker_main_spire', mainSpireGeo, matChimney));
    mainSpire.position.set(0, L.mainBaseY, 0);
    animGroup.add(mainSpire);
    spireGroup.push(mainSpire);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rMainTop * 1.28, 0.02 * S],
        [L.rMainTop * 1.36, 0.10 * S],
        [L.rMainTop * 1.16, 0.20 * S],
        [L.rThroat * 1.08, 0.21 * S],
        [L.rThroat * 1.02, 0.04 * S],
        [0, 0.04 * S]
    ], lodSeg(16, 10), [1.04, 1.0, 0.96], 34);
    const mainCollar = markNamedPart(makeMesh('smoker_main_collar', collarGeo, matSulfur));
    mainCollar.position.set(0, L.mainTopY - 0.16 * S, 0);
    mainCollar.rotation.set(0.03, 0.3, -0.02);
    animGroup.add(mainCollar);
    spireGroup.push(mainCollar);

    const flangeSpecs = [
        { frac: 0.28, r: L.rMainBase * 0.92, sy: 0.26, ox: 0.10 * S, oz: 0.08 * S, rx: 0.05, rz: -0.04, mat: matSulfur },
        { frac: 0.56, r: L.rMainMid * 1.26, sy: 0.24, ox: -0.10 * S, oz: -0.06 * S, rx: -0.04, rz: 0.05, mat: matChimney },
        { frac: 0.78, r: L.rMainTop * 1.44, sy: 0.23, ox: 0.07 * S, oz: -0.08 * S, rx: 0.04, rz: 0.04, mat: matSulfur }
    ];
    for (const [fi, f] of flangeSpecs.entries()) {
        const fGeo = makeSmoothBlob(f.r, {
            wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6),
            amp: 0.14, freq: 2.3, scaleX: 1.12, scaleY: f.sy, scaleZ: 1.04, seed: 100 + fi * 17
        });
        const flange = markNamedPart(makeMesh(`smoker_flange_${fi + 1}`, fGeo, f.mat));
        flange.position.set(f.ox, L.mainBaseY + L.mainH * f.frac, f.oz);
        flange.rotation.set(f.rx, fi * 1.25, f.rz);
        animGroup.add(flange);
        spireGroup.push(flange);
    }

    const throatCoreGeo = makeSmoothBlob(L.rThroat * 0.92, {
        wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6), amp: 0.08, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.0, seed: 19
    });
    const throatCore = markNamedPart(makeMesh('smoker_throat_core', throatCoreGeo, matMagma, false));
    throatCore.position.set(0, L.mainTopY - L.throatDepth * 0.55, 0);
    animGroup.add(throatCore);

    for (let bi = 0; bi < 4; bi++) {
        const ang = bi * Math.PI * 0.5 + 0.42;
        const ribH = (0.72 + (bi % 2) * 0.24) * S;
        const ribPts = [
            [Math.cos(ang) * L.rMainBase * 0.62, L.mainBaseY + ribH, Math.sin(ang) * L.rMainBase * 0.62],
            [Math.cos(ang) * L.rMainBase * 0.98, L.mainBaseY + ribH * 0.48, Math.sin(ang) * L.rMainBase * 0.98],
            [Math.cos(ang) * L.rPlinth * 0.72, L.plinthH * 0.52, Math.sin(ang) * L.rPlinth * 0.72]
        ];
        const ribGeo = makeTaperedTube(ribPts, [0.14 * S, 0.22 * S, 0.26 * S], lodSeg(8, 6), lodSeg(8, 6), {
            profile: 'round', capEnds: true
        });
        const rib = makeMesh(`smoker_buttress_${bi + 1}`, ribGeo, bi % 2 === 0 ? matBasalt : matChimney);
        animGroup.add(rib);
        baseGroup.push(rib);
    }

    const fissureSpecs = [
        [
            [-0.42 * S, 0.86 * S, 0.52 * S],
            [-0.64 * S, 0.62 * S, 0.86 * S],
            [-0.86 * S, 0.36 * S, 1.18 * S]
        ],
        [
            [0.48 * S, 0.84 * S, -0.46 * S],
            [0.72 * S, 0.58 * S, -0.82 * S],
            [0.94 * S, 0.34 * S, -1.12 * S]
        ]
    ];
    for (const [fi, pts] of fissureSpecs.entries()) {
        const fisGeo = makeTaperedTube(pts, [0.055 * S, 0.048 * S, 0.032 * S], lodSeg(8, 5), lodSeg(6, 5), {
            profile: 'round', capEnds: true
        });
        const fis = makeMesh(`smoker_fissure_${fi + 1}`, fisGeo, matMagma, false);
        animGroup.add(fis);
    }

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.095 * S, 0.02 * S],
        [0.105 * S, 0.24 * S],
        [0.045 * S, 0.36 * S],
        [0, 0.42 * S]
    ], 6, null, 20)));
    const crystalPlacements = [
        { x: 0.52 * S, y: L.mainBaseY + L.mainH * 0.22, z: 0.46 * S, rx: 0.42, ry: 0.6, rz: -0.35, sc: 1.1 },
        { x: -0.48 * S, y: L.mainBaseY + L.mainH * 0.44, z: 0.36 * S, rx: 0.35, ry: -0.8, rz: 0.45, sc: 0.92 },
        { x: -0.46 * S, y: L.mainBaseY + L.mainH * 0.30, z: -0.48 * S, rx: -0.44, ry: 0.4, rz: 0.38, sc: 1.05 },
        { x: 0.40 * S, y: L.mainBaseY + L.mainH * 0.62, z: -0.34 * S, rx: -0.36, ry: -0.5, rz: -0.42, sc: 0.85 },
        { x: 0.14 * S, y: L.mainBaseY + L.mainH * 0.72, z: 0.42 * S, rx: 0.48, ry: 0.2, rz: -0.15, sc: 0.78 }
    ];
    for (const [ci, cp] of crystalPlacements.entries()) {
        const crys = makeMesh(`smoker_pyrite_${ci + 1}`, crystalGeo, matPyrite);
        crys.position.set(cp.x, cp.y, cp.z);
        crys.rotation.set(cp.rx, cp.ry, cp.rz);
        crys.scale.setScalar(cp.sc);
        animGroup.add(crys);
    }
    crystalGeo.dispose();

    const mainPlumeSpecs = [
        { r: 0.24 * S, ox: 0.02 * S, oy: 0.10 * S, oz: 0.01 * S, sx: 1.05, sy: 0.95, sz: 1.05 },
        { r: 0.34 * S, ox: 0.10 * S, oy: 0.42 * S, oz: -0.05 * S, sx: 1.14, sy: 0.92, sz: 1.08 },
        { r: 0.44 * S, ox: 0.24 * S, oy: 0.84 * S, oz: -0.12 * S, sx: 1.22, sy: 0.88, sz: 1.14 },
        { r: 0.54 * S, ox: 0.42 * S, oy: 1.32 * S, oz: -0.20 * S, sx: 1.30, sy: 0.82, sz: 1.18 }
    ];
    for (const [pi, ps] of mainPlumeSpecs.entries()) {
        const pGeo = makeSmoothBlob(ps.r, {
            wSeg: lodSeg(10, 6), hSeg: lodSeg(8, 6),
            amp: 0.16, freq: 2.1, scaleX: ps.sx, scaleY: ps.sy, scaleZ: ps.sz, seed: 210 + pi * 13
        });
        const puff = markNamedPart(makeMesh(`smoker_plume_${pi + 1}`, pGeo, matSmoke, false));
        puff.position.set(ps.ox, L.mainTopY + ps.oy, ps.oz);
        puff.rotation.set((rand() - 0.5) * 0.2, pi * 0.9, (rand() - 0.5) * 0.2);
        animGroup.add(puff);
    }

    const sideVentConfigs = [
        { x: 0.92 * S, z: 0.62 * S, h: L.mainH * 0.52, rBot: 0.42 * S, rTop: 0.22 * S, tiltX: 0.05, tiltZ: -0.07 },
        { x: -0.96 * S, z: -0.52 * S, h: L.mainH * 0.62, rBot: 0.46 * S, rTop: 0.24 * S, tiltX: -0.04, tiltZ: 0.06 },
        { x: -0.82 * S, z: 0.72 * S, h: L.mainH * 0.42, rBot: 0.36 * S, rTop: 0.19 * S, tiltX: 0.06, tiltZ: 0.05 }
    ];
    for (let si = 0; si < sideVentCount; si++) {
        const cfg = sideVentConfigs[si];
        const sBaseY = L.plinthH * 0.80;
        const rSideThroat = cfg.rTop * 0.58;
        const sGeo = makeLatheProfile([
            [0, 0],
            [cfg.rBot * 1.05, 0],
            [cfg.rBot, cfg.h * 0.16],
            [cfg.rBot * 0.78, cfg.h * 0.48],
            [cfg.rTop * 1.24, cfg.h * 0.78],
            [cfg.rTop * 1.08, cfg.h * 0.95],
            [cfg.rTop * 0.90, cfg.h],
            [rSideThroat, cfg.h * 0.98],
            [rSideThroat * 0.80, cfg.h - 0.22 * S],
            [0, cfg.h - 0.22 * S]
        ], lodSeg(14, 8), null, 38);
        const sMesh = markNamedPart(makeMesh(`smoker_side_spire_${si + 1}`, sGeo, si === 1 ? matChimney : matBasalt));
        sMesh.position.set(cfg.x, sBaseY, cfg.z);
        sMesh.rotation.set(cfg.tiltX, si * 1.1, cfg.tiltZ);
        animGroup.add(sMesh);

        const sRimGeo = makeSmoothBlob(cfg.rTop * 1.32, {
            wSeg: lodSeg(10, 6), hSeg: lodSeg(6, 5), amp: 0.12, scaleX: 1.08, scaleY: 0.30, scaleZ: 1.04, seed: 300 + si * 19
        });
        const sRim = makeMesh(`smoker_side_flange_${si + 1}`, sRimGeo, matSulfur);
        sRim.position.set(cfg.x, sBaseY + cfg.h * 0.58, cfg.z);
        animGroup.add(sRim);

        const sTopX = cfg.x - Math.sin(cfg.tiltZ) * cfg.h;
        const sTopY = sBaseY + cfg.h;
        const sTopZ = cfg.z + Math.sin(cfg.tiltX) * cfg.h;

        const sCoreGeo = makeSmoothBlob(rSideThroat * 0.88, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.55, seed: 340 + si });
        const sCore = makeMesh(`smoker_side_core_${si + 1}`, sCoreGeo, matMagma, false);
        sCore.position.set(sTopX, sTopY - 0.11 * S, sTopZ);
        animGroup.add(sCore);

        const sPuff1Geo = makeSmoothBlob(cfg.rTop * 0.82, { wSeg: 8, hSeg: 6, amp: 0.15, scaleX: 1.12, scaleY: 0.92, scaleZ: 1.06, seed: 360 + si });
        const sPuff1 = makeMesh(`smoker_side_plume_${si + 1}a`, sPuff1Geo, matSmoke, false);
        sPuff1.position.set(sTopX + 0.04 * S, sTopY + 0.10 * S, sTopZ - 0.02 * S);
        const sPuff2Geo = makeSmoothBlob(cfg.rTop * 1.08, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.20, scaleY: 0.86, scaleZ: 1.12, seed: 380 + si });
        const sPuff2 = makeMesh(`smoker_side_plume_${si + 1}b`, sPuff2Geo, matSmoke, false);
        sPuff2.position.set(sTopX + 0.14 * S, sTopY + 0.36 * S, sTopZ - 0.08 * S);
        animGroup.add(sPuff1, sPuff2);
    }

    if (hasTubeWormColony) {
        const wormClusters = [
            { bx: -0.52 * S, by: 0.62 * S, bz: 1.06 * S, dirX: -0.22, dirZ: 0.34, h: 0.56 * S, r: 0.052 * S },
            { bx: -0.28 * S, by: 0.68 * S, bz: 1.16 * S, dirX: 0.10, dirZ: 0.38, h: 0.68 * S, r: 0.058 * S },
            { bx: -0.08 * S, by: 0.58 * S, bz: 1.24 * S, dirX: 0.24, dirZ: 0.30, h: 0.48 * S, r: 0.046 * S },
            { bx: 0.72 * S, by: 0.56 * S, bz: -0.96 * S, dirX: 0.28, dirZ: -0.28, h: 0.62 * S, r: 0.054 * S },
            { bx: 0.48 * S, by: 0.64 * S, bz: -1.08 * S, dirX: -0.06, dirZ: -0.36, h: 0.50 * S, r: 0.048 * S },
            { bx: 1.16 * S, by: 0.46 * S, bz: -0.26 * S, dirX: 0.36, dirZ: -0.10, h: 0.54 * S, r: 0.050 * S }
        ];
        for (const [wi, wc] of wormClusters.entries()) {
            const p0 = [wc.bx, wc.by - 0.12 * S, wc.bz];
            const p1 = [wc.bx + wc.dirX * 0.45 * S, wc.by + wc.h * 0.52, wc.bz + wc.dirZ * 0.45 * S];
            const p2 = [wc.bx + wc.dirX * 0.72 * S, wc.by + wc.h, wc.bz + wc.dirZ * 0.72 * S];
            const tubeGeo = makeTaperedTube([p0, p1, p2], [wc.r * 0.84, wc.r * 1.02, wc.r * 1.12], lodSeg(8, 5), lodSeg(7, 5), {
                profile: 'round', capEnds: true
            });
            const tube = markNamedPart(makeMesh(`tube_worm_stalk_${wi + 1}`, tubeGeo, matWormTube));
            const plumeGeo = makeSmoothBlob(wc.r * 1.48, {
                wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.14, scaleX: 1.0, scaleY: 1.45, scaleZ: 1.0, seed: 420 + wi * 11
            });
            const plume = makeMesh(`tube_worm_plume_${wi + 1}`, plumeGeo, matWormPlume);
            plume.position.set(p2[0], p2[1] + wc.r * 0.65, p2[2]);
            animGroup.add(tube, plume);
        }

        const clamGeo = makeSmoothBlob(0.14 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.45, scaleY: 0.52, scaleZ: 0.92, seed: 510 });
        for (const [mi, mx, my, mz, mry] of [
            [1, 0.36 * S, L.plinthH + 0.04 * S, 1.38 * S, 0.4],
            [2, 0.58 * S, L.plinthH + 0.03 * S, 1.24 * S, -0.5],
            [3, -0.92 * S, L.plinthH + 0.04 * S, 0.14 * S, 1.2]
        ]) {
            const clam = makeMesh(`vent_clam_${mi}`, clamGeo, matWormTube);
            clam.position.set(mx, my, mz);
            clam.rotation.y = mry;
            animGroup.add(clam);
        }
        clamGeo.dispose();
    }

    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.mainTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail', 'prop_small'] });

    addAutoCollider(baseGroup, { name: 'col_smoker_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(spireGroup, { name: 'col_smoker_spire', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}