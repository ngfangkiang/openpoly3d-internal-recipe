// Asset: yellow_sulfur_vent | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
// Geothermal sulfur fumarole mound with terraced chimneys, faceted sulfur crystals, magma crevices, and stylized vinyl steam puffs.

export const meta = {
    id: 'yellow_sulfur_vent',
    name: 'Yellow Sulfur Vent',
    pack: 'volcanic_lava',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'vfx_emitter', 'night_glow'],
    sceneTags: ['volcanic', 'sulfur', 'vent', 'fumarole', 'geothermal', 'lava', 'rock', 'crystal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'canary_sulfur', options: ['canary_sulfur', 'amber_fumarole', 'acid_brimstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chimneyHeight: { type: 'number', group: 'proportion', default: 1.25, min: 0.85, max: 1.65, step: 0.1 },
        crystalClusters: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasSteamPlume: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Canary Sulfur Vent',
            values: { colorway: 'canary_sulfur', accentColor: '', chimneyHeight: 1.25, crystalClusters: 3, hasSteamPlume: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant Fumarole',
            values: { colorway: 'canary_sulfur', accentColor: '', chimneyHeight: 0.85, crystalClusters: 1, hasSteamPlume: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Grand Amber Geyser',
            values: { colorway: 'amber_fumarole', accentColor: '', chimneyHeight: 1.65, crystalClusters: 5, hasSteamPlume: true, nightMode: false, scale: 1.35 }
        },
        night_or_state: {
            label: 'Glowing Brimstone Night',
            values: { colorway: 'acid_brimstone', accentColor: '#FF6A1A', chimneyHeight: 1.35, crystalClusters: 4, hasSteamPlume: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Crystal-Crowned Mound',
            values: { colorway: 'amber_fumarole', accentColor: '#FFD633', chimneyHeight: 1.05, crystalClusters: 5, hasSteamPlume: false, nightMode: false, scale: 1.15 }
        }
    },
    relatedAssets: ['volcanic_basalt_arch', 'glowing_magma_pool', 'obsidian_crystal_cluster', 'lava_geyser_mound'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeImplicitBlob,
        makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['canary_sulfur', 'amber_fumarole', 'acid_brimstone'], 'canary_sulfur');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chimneyHeight = clamp(options.chimneyHeight, 0.85, 1.65, 1.25);
    const crystalClusters = clampInt(options.crystalClusters, 1, 5, 3);
    const hasSteamPlume = options.hasSteamPlume !== undefined ? Boolean(options.hasSteamPlume) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ colorway, accentColor, chimneyHeight, crystalClusters, hasSteamPlume, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        canary_sulfur: {
            basalt: '#3B4049',
            ashRock: '#535963',
            sulfurCrust: '#E6C62E',
            sulfurCrystal: '#FFEE58',
            ember: '#FF7B1C',
            steam: '#F7F1D5'
        },
        amber_fumarole: {
            basalt: '#3F3938',
            ashRock: '#5B514C',
            sulfurCrust: '#DF9B24',
            sulfurCrystal: '#FFC93C',
            ember: '#FF5722',
            steam: '#F5E7CE'
        },
        acid_brimstone: {
            basalt: '#343A40',
            ashRock: '#4A5258',
            sulfurCrust: '#C9D92B',
            sulfurCrystal: '#E9FF59',
            ember: '#FF8F1F',
            steam: '#EDF4CC'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.canary_sulfur;
    const emberHex = resolveHex(accentColor, pal.ember);

    const L = strictLayout({
        S,
        moundRadius: 0.92 * S,
        moundH: 0.34 * S,
        chimneyH: chimneyHeight * S,
        rChimneyBase: 0.50 * S,
        rChimneyTop: 0.28 * S,
        chimneyBaseY: 0.14 * S,
        chimneyTopY: 0.14 * S + chimneyHeight * S,
        sideX: -0.44 * S,
        sideZ: -0.26 * S,
        sideH: chimneyHeight * 0.56 * S,
        rSideBase: 0.27 * S,
        rSideTop: 0.15 * S,
        sideBaseY: 0.12 * S,
        sideTopY: 0.12 * S + chimneyHeight * 0.56 * S,
        crystalClusters
    });

    const weatherMode = roleProfile.weatheringPreset || 'subtle';

    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.04,
        microKind: 'stone', weathering: weatherMode, aoMode: 'cool', aoBottom: 0.45
    });
    const matAshRock = makeMat('mat_vent_ash_rock', 'stone_mineral', {
        color: pal.ashRock, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', weathering: weatherMode, aoMode: 'warm', aoBottom: 0.52
    });
    const matSulfurCrust = makeMat('mat_vent_sulfur_crust', 'primary_surface', {
        color: pal.sulfurCrust, roughness: 0.56, metalness: 0.04,
        microKind: 'stone', weathering: 'subtle', aoMode: 'warm', aoBottom: 0.62
    });
    const matSulfurCrystal = makeMat('mat_vent_sulfur_crystal', 'glass_clear', {
        color: pal.sulfurCrystal, roughness: 0.16, metalness: 0.12,
        clearcoat: 0.65, clearcoatRoughness: 0.14,
        emissive: pal.sulfurCrystal, emissiveIntensity: nightMode ? 0.34 : 0.06,
        dayEmissive: pal.sulfurCrystal, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.sulfurCrystal, nightEmissiveIntensity: 0.34
    });
    const matEmber = makeMat('mat_vent_ember_core', 'emissive_core', {
        color: emberHex, roughness: 0.22, metalness: 0.06,
        emissive: emberHex, emissiveIntensity: nightMode ? 1.85 : 0.42,
        dayEmissive: emberHex, dayEmissiveIntensity: 0.42,
        nightEmissive: emberHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });
    const matSteam = makeMat('mat_vent_steam', 'secondary_trim', {
        color: pal.steam, roughness: 0.64, metalness: 0.0,
        aoMode: 'warm', aoBottom: 0.74
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.canary_sulfur;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_vent_ash_rock) matByName.mat_vent_ash_rock.color.set(p.ashRock);
        if (matByName.mat_vent_sulfur_crust) matByName.mat_vent_sulfur_crust.color.set(p.sulfurCrust);
        if (matByName.mat_vent_sulfur_crystal) {
            matByName.mat_vent_sulfur_crystal.color.set(p.sulfurCrystal);
            setDayEmissive(matByName.mat_vent_sulfur_crystal, p.sulfurCrystal, 0.06);
            setNightEmissive(matByName.mat_vent_sulfur_crystal, p.sulfurCrystal, 0.34);
        }
        if (matByName.mat_vent_ember_core) {
            matByName.mat_vent_ember_core.color.set(eHex);
            setDayEmissive(matByName.mat_vent_ember_core, eHex, 0.42);
            setNightEmissive(matByName.mat_vent_ember_core, eHex, 1.85);
        }
        if (matByName.mat_vent_steam) matByName.mat_vent_steam.color.set(p.steam);
    });

    // Primary 1: Porous organic volcanic base mound via implicit metaballs
    const baseGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', pos: [0, 0.14 * S, 0], rx: 0.88 * S, ry: 0.24 * S, rz: 0.84 * S },
        { op: 'add', pos: [0.46 * S, 0.12 * S, 0.34 * S], rx: 0.48 * S, ry: 0.20 * S, rz: 0.44 * S },
        { op: 'add', pos: [-0.48 * S, 0.15 * S, -0.26 * S], rx: 0.46 * S, ry: 0.24 * S, rz: 0.44 * S },
        { op: 'add', pos: [0.18 * S, 0.11 * S, -0.52 * S], rx: 0.44 * S, ry: 0.18 * S, rz: 0.40 * S },
        { op: 'add', pos: [-0.36 * S, 0.10 * S, 0.44 * S], rx: 0.40 * S, ry: 0.16 * S, rz: 0.38 * S },
        { op: 'sub', pos: [0.22 * S, 0.22 * S, 0.46 * S], r: 0.14 * S }
    ], { resolution: lodSeg(22, 14), blend: 0.18 * S, noiseAmp: 0.025 * S, noiseFreq: 3.4, creaseAO: 0.48, seed: 19 }), 0.10);
    const baseMound = markNamedPart(makeMesh('vent_base_mound', baseGeo, matBasalt));
    baseMound.position.set(0, 0.02 * S, 0);
    animGroup.add(baseMound);

    // Primary 2: Terraced main volcanic chimney with watertight recessed crater throat
    const mainProfile = [
        [0, 0],
        [L.rChimneyBase * 1.12, 0.02 * S],
        [L.rChimneyBase * 1.04, L.chimneyH * 0.14],
        [L.rChimneyBase * 0.86, L.chimneyH * 0.28],
        [L.rChimneyBase * 0.90, L.chimneyH * 0.38],
        [L.rChimneyBase * 0.74, L.chimneyH * 0.56],
        [L.rChimneyBase * 0.77, L.chimneyH * 0.67],
        [L.rChimneyTop * 1.08, L.chimneyH * 0.86],
        [L.rChimneyTop * 1.24, L.chimneyH * 0.95],
        [L.rChimneyTop * 1.10, L.chimneyH],
        [L.rChimneyTop * 0.72, L.chimneyH * 0.98],
        [L.rChimneyTop * 0.58, L.chimneyH * 0.74],
        [0, L.chimneyH * 0.70]
    ];
    const mainChimneyGeo = bakeConvexEdgeHighlight(makeLatheProfile(mainProfile, lodSeg(18, 12), [1.04, 1.0, 0.96], 42), 0.12);
    const mainChimney = markNamedPart(makeMesh('vent_main_chimney', mainChimneyGeo, matBasalt));
    mainChimney.position.set(0.03 * S, L.chimneyBaseY, 0.02 * S);
    mainChimney.rotation.set(0.035, 0.25, -0.025);
    animGroup.add(mainChimney);

    // Primary 3: Asymmetric secondary side fumarole spire
    const sideProfile = [
        [0, 0],
        [L.rSideBase * 1.10, 0.02 * S],
        [L.rSideBase * 0.92, L.sideH * 0.28],
        [L.rSideBase * 0.96, L.sideH * 0.42],
        [L.rSideTop * 1.16, L.sideH * 0.78],
        [L.rSideTop * 1.28, L.sideH * 0.94],
        [L.rSideTop * 1.08, L.sideH],
        [L.rSideTop * 0.66, L.sideH * 0.96],
        [L.rSideTop * 0.54, L.sideH * 0.72],
        [0, L.sideH * 0.68]
    ];
    const sideChimneyGeo = bakeConvexEdgeHighlight(makeLatheProfile(sideProfile, lodSeg(14, 10), [0.98, 1.0, 1.05], 42), 0.12);
    const sideChimney = markNamedPart(makeMesh('vent_side_chimney', sideChimneyGeo, matAshRock));
    sideChimney.position.set(L.sideX, L.sideBaseY, L.sideZ);
    sideChimney.rotation.set(-0.08, -0.45, 0.14);
    animGroup.add(sideChimney);

    // Secondary 1: Thick yellow sulfur mineral crust collars around crater rims
    const rimCollarMainGeo = makeLatheProfile([
        [0, -0.04 * S],
        [L.rChimneyTop * 0.74, -0.04 * S],
        [L.rChimneyTop * 1.26, -0.02 * S],
        [L.rChimneyTop * 1.38, 0.05 * S],
        [L.rChimneyTop * 1.20, 0.11 * S],
        [L.rChimneyTop * 0.80, 0.10 * S],
        [L.rChimneyTop * 0.66, 0.04 * S],
        [L.rChimneyTop * 0.64, -0.02 * S],
        [0, -0.02 * S]
    ], lodSeg(18, 12), [1.05, 1.0, 0.97], 36);
    const mainSulfurRim = markNamedPart(makeMesh('sulfur_rim_main', rimCollarMainGeo, matSulfurCrust));
    mainSulfurRim.position.set(0.03 * S, L.chimneyTopY - 0.04 * S, 0.02 * S);
    mainSulfurRim.rotation.set(0.04, 0.25, -0.03);
    animGroup.add(mainSulfurRim);

    const rimCollarSideGeo = makeLatheProfile([
        [0, -0.03 * S],
        [L.rSideTop * 0.72, -0.03 * S],
        [L.rSideTop * 1.30, -0.01 * S],
        [L.rSideTop * 1.40, 0.04 * S],
        [L.rSideTop * 1.15, 0.08 * S],
        [L.rSideTop * 0.74, 0.07 * S],
        [L.rSideTop * 0.62, 0.02 * S],
        [0, -0.01 * S]
    ], lodSeg(14, 10), [1.0, 1.0, 1.06], 36);
    const sideSulfurRim = markNamedPart(makeMesh('sulfur_rim_side', rimCollarSideGeo, matSulfurCrust));
    sideSulfurRim.position.set(L.sideX - 0.04 * S, L.sideTopY - 0.03 * S, L.sideZ - 0.03 * S);
    sideSulfurRim.rotation.set(-0.08, -0.45, 0.14);
    animGroup.add(sideSulfurRim);

    const midSulfurShelf = makeMesh('sulfur_shoulder_crust', makeSmoothBlob(0.24 * S, {
        wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 6), amp: 0.14, freq: 2.6, scaleX: 1.45, scaleY: 0.42, scaleZ: 1.25, seed: 31
    }), matSulfurCrust);
    midSulfurShelf.position.set(0.26 * S, L.chimneyBaseY + L.chimneyH * 0.46, 0.22 * S);
    midSulfurShelf.rotation.set(0.24, 0.4, -0.18);
    animGroup.add(midSulfurShelf);

    // Secondary 2: Cascading sulfur mineral drips running down the main chimney flanks
    const dripSpecs = [
        { ang: 0.35, hStart: 0.94, hEnd: 0.38, rThick: 0.048 * S },
        { ang: 1.85, hStart: 0.92, hEnd: 0.46, rThick: 0.042 * S },
        { ang: 3.45, hStart: 0.93, hEnd: 0.34, rThick: 0.050 * S },
        { ang: 5.05, hStart: 0.91, hEnd: 0.48, rThick: 0.040 * S }
    ];
    for (let i = 0; i < dripSpecs.length; i++) {
        const d = dripSpecs[i];
        const ca = Math.cos(d.ang), sa = Math.sin(d.ang);
        const y0 = L.chimneyBaseY + L.chimneyH * d.hStart;
        const y1 = L.chimneyBaseY + L.chimneyH * ((d.hStart + d.hEnd) * 0.52);
        const y2 = L.chimneyBaseY + L.chimneyH * d.hEnd;
        const r0 = L.rChimneyTop * 1.12;
        const r1 = (L.rChimneyTop + L.rChimneyBase) * 0.44;
        const r2 = L.rChimneyBase * 0.86;
        const pts = [
            [0.03 * S + ca * r0, y0, 0.02 * S + sa * r0],
            [0.03 * S + ca * r1, y1, 0.02 * S + sa * r1],
            [0.03 * S + ca * r2, y2, 0.02 * S + sa * r2]
        ];
        const dripGeo = makeTaperedTube(pts, [d.rThick * 0.9, d.rThick * 1.15, d.rThick * 0.55], lodSeg(10, 6), lodSeg(8, 6), { capEnds: true });
        animGroup.add(makeMesh(`sulfur_drip_${i + 1}`, dripGeo, matSulfurCrust));
    }

    // Secondary 3: Glowing crater ember cores & magma fissure veins (localized <= 10% emissive)
    const mainEmberCore = markNamedPart(makeMesh('vent_ember_core', makeSmoothBlob(L.rChimneyTop * 0.62, {
        wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, freq: 3.2, scaleX: 1.0, scaleY: 0.48, scaleZ: 1.0, seed: 47
    }), matEmber, false));
    mainEmberCore.position.set(0.03 * S, L.chimneyBaseY + L.chimneyH * 0.78, 0.02 * S);
    animGroup.add(mainEmberCore);

    const sideEmberCore = makeMesh('side_ember_core', makeSmoothBlob(L.rSideTop * 0.62, {
        wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.14, freq: 3.0, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 53
    }), matEmber, false);
    sideEmberCore.position.set(L.sideX - 0.03 * S, L.sideBaseY + L.sideH * 0.76, L.sideZ - 0.02 * S);
    animGroup.add(sideEmberCore);

    const vein1Pts = [
        [0.14 * S, 0.24 * S, 0.34 * S],
        [0.24 * S, 0.17 * S, 0.52 * S],
        [0.36 * S, 0.09 * S, 0.68 * S]
    ];
    animGroup.add(makeMesh('magma_vein_front', makeTaperedTube(vein1Pts, [0.036 * S, 0.044 * S, 0.022 * S], lodSeg(8, 6), lodSeg(7, 6), { capEnds: true }), matEmber, false));

    const vein2Pts = [
        [-0.22 * S, 0.22 * S, -0.32 * S],
        [-0.36 * S, 0.14 * S, -0.48 * S],
        [-0.50 * S, 0.08 * S, -0.62 * S]
    ];
    animGroup.add(makeMesh('magma_vein_back', makeTaperedTube(vein2Pts, [0.032 * S, 0.038 * S, 0.018 * S], lodSeg(8, 6), lodSeg(7, 6), { capEnds: true }), matEmber, false));

    // Secondary 4: Chiseled basalt perimeter boulders (grounded y >= 0, 360-degree silhouettes)
    const boulderSpecs = [
        { x: 0.66 * S, z: 0.24 * S, r: 0.22 * S, sx: 1.18, sy: 0.86, sz: 0.95, seed: 61 },
        { x: -0.58 * S, z: 0.42 * S, r: 0.19 * S, sx: 1.12, sy: 0.80, sz: 1.08, seed: 67 },
        { x: 0.44 * S, z: -0.56 * S, r: 0.21 * S, sx: 1.22, sy: 0.92, sz: 0.90, seed: 73 },
        { x: -0.18 * S, z: -0.68 * S, r: 0.17 * S, sx: 1.05, sy: 0.78, sz: 1.14, seed: 79 }
    ];
    for (let i = 0; i < boulderSpecs.length; i++) {
        const b = boulderSpecs[i];
        const rawGeo = makeSmoothBlob(b.r, {
            wSeg: lodSeg(9, 7), hSeg: lodSeg(7, 6), amp: 0.16, freq: 2.5,
            scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: b.seed
        });
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(rawGeo), 0.14);
        const mesh = makeMesh(`basalt_boulder_${i + 1}`, bGeo, i % 2 === 0 ? matBasalt : matAshRock);
        mesh.position.set(b.x, b.r * b.sy * 0.72, b.z);
        mesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(mesh);
    }

    // Tertiary 1: Faceted yellow sulfur crystal clusters (structure knob: 1..5 clusters)
    const crystalAnchorSpecs = [
        { x: 0.42 * S, y: 0.24 * S, z: 0.44 * S, yaw: 0.4, scale: 1.05 },
        { x: -0.54 * S, y: 0.20 * S, z: 0.16 * S, yaw: 2.1, scale: 0.92 },
        { x: 0.48 * S, y: 0.22 * S, z: -0.28 * S, yaw: -1.1, scale: 0.96 },
        { x: -0.06 * S, y: 0.22 * S, z: 0.62 * S, yaw: 1.4, scale: 0.84 },
        { x: -0.26 * S, y: 0.24 * S, z: -0.56 * S, yaw: -2.4, scale: 0.88 }
    ];
    const crystalGeoBase = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.058 * S, 0.02 * S],
        [0.068 * S, 0.16 * S],
        [0.048 * S, 0.27 * S],
        [0, 0.34 * S]
    ], 6)), 0.18);

    const spireOffsets = [
        { dx: 0, dz: 0, rx: 0.08, rz: -0.10, sc: 1.0 },
        { dx: 0.055 * S, dz: 0.03 * S, rx: 0.34, rz: -0.28, sc: 0.74 },
        { dx: -0.045 * S, dz: 0.04 * S, rx: -0.26, rz: 0.32, sc: 0.62 }
    ];
    for (let c = 0; c < L.crystalClusters; c++) {
        const anc = crystalAnchorSpecs[c];
        for (let s = 0; s < spireOffsets.length; s++) {
            const sp = spireOffsets[s];
            const cMesh = makeMesh(`sulfur_crystal_${c + 1}_${s + 1}`, crystalGeoBase, matSulfurCrystal);
            if (s === 0 && c === 0) markNamedPart(cMesh);
            const cy = Math.cos(anc.yaw), sy = Math.sin(anc.yaw);
            const wx = anc.x + sp.dx * cy - sp.dz * sy;
            const wz = anc.z + sp.dx * sy + sp.dz * cy;
            cMesh.position.set(wx, anc.y - 0.04 * S, wz);
            cMesh.rotation.set(sp.rx, anc.yaw + s * 0.9, sp.rz);
            cMesh.scale.setScalar(anc.scale * sp.sc);
            animGroup.add(cMesh);
        }
    }
    crystalGeoBase.dispose();

    // Tertiary 2: Sulfur mineral pebbles & vent blisters for 360-degree diorama polish
    const pebbleSpecs = [
        { x: 0.12 * S, z: 0.76 * S, r: 0.075 * S, seed: 83 },
        { x: -0.72 * S, z: -0.06 * S, r: 0.082 * S, seed: 89 },
        { x: 0.74 * S, z: -0.14 * S, r: 0.070 * S, seed: 97 },
        { x: 0.08 * S, z: -0.78 * S, r: 0.078 * S, seed: 101 }
    ];
    for (let i = 0; i < pebbleSpecs.length; i++) {
        const p = pebbleSpecs[i];
        const pGeo = makeSmoothBlob(p.r, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.08, seed: p.seed });
        const pMesh = makeMesh(`sulfur_pebble_${i + 1}`, pGeo, i % 2 === 0 ? matSulfurCrust : matAshRock);
        pMesh.position.set(p.x, p.r * 0.48, p.z);
        pMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pMesh);
    }

    const blisterSpecs = [
        { x: -0.26 * S, y: L.chimneyBaseY + L.chimneyH * 0.34, z: 0.32 * S, r: 0.10 * S, seed: 107 },
        { x: 0.32 * S, y: L.chimneyBaseY + L.chimneyH * 0.62, z: -0.20 * S, r: 0.09 * S, seed: 113 },
        { x: -0.14 * S, y: L.chimneyBaseY + L.chimneyH * 0.52, z: -0.34 * S, r: 0.095 * S, seed: 127 }
    ];
    for (let i = 0; i < blisterSpecs.length; i++) {
        const bl = blisterSpecs[i];
        const blMesh = makeMesh(`mineral_blister_${i + 1}`, makeSmoothBlob(bl.r, {
            wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.1, seed: bl.seed
        }), matSulfurCrust);
        blMesh.position.set(bl.x, bl.y, bl.z);
        animGroup.add(blMesh);
    }

    // Tertiary 3: Stylized vinyl-chibi rising sulfur steam puffs (structure knob: hasSteamPlume)
    if (hasSteamPlume) {
        const puffSpecs = [
            { name: 'steam_puff_main_1', x: 0.04 * S, y: L.chimneyTopY + 0.14 * S, z: 0.02 * S, r: 0.16 * S, sx: 1.12, sy: 0.92, sz: 1.08, seed: 131, allowFloat: true },
            { name: 'steam_puff_main_2', x: 0.14 * S, y: L.chimneyTopY + 0.36 * S, z: -0.04 * S, r: 0.22 * S, sx: 1.18, sy: 0.96, sz: 1.14, seed: 137, allowFloat: true },
            { name: 'steam_puff_main_3', x: 0.26 * S, y: L.chimneyTopY + 0.62 * S, z: -0.10 * S, r: 0.17 * S, sx: 1.24, sy: 0.88, sz: 1.10, seed: 139, allowFloat: true },
            { name: 'steam_puff_side_1', x: L.sideX - 0.06 * S, y: L.sideTopY + 0.14 * S, z: L.sideZ - 0.03 * S, r: 0.11 * S, sx: 1.10, sy: 0.92, sz: 1.05, seed: 149, allowFloat: true }
        ];
        for (let i = 0; i < puffSpecs.length; i++) {
            const pf = puffSpecs[i];
            const pfMesh = makeMesh(pf.name, makeSmoothBlob(pf.r, {
                wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.10, freq: 2.2,
                scaleX: pf.sx, scaleY: pf.sy, scaleZ: pf.sz, seed: pf.seed
            }), matSteam, false);
            if (i === 1) markNamedPart(pfMesh);
            pfMesh.position.set(pf.x, pf.y, pf.z);
            pfMesh.userData.allowFloat = pf.allowFloat;
            animGroup.add(pfMesh);
        }
    }

    // Standard Sockets & Analytical Colliders
    addSocket('vfx_exhaust', animGroup, [0.03 * S, L.chimneyTopY + 0.04 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_trail', 'prop_small']
    });
    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider([baseMound, sideChimney], { name: 'col_vent_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([mainChimney, mainSulfurRim], { name: 'col_vent_chimney', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'terrain' });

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