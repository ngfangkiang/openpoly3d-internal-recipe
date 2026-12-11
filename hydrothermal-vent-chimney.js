// Asset: hydrothermal_vent_chimney | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Deep-sea volcanic hydrothermal vent with mineral pagoda flanges, pyrite crystals, brine pool, flanking spires & Riftia tube worms.

export const meta = {
    id: 'hydrothermal_vent_chimney',
    name: 'Hydrothermal Vent Chimney',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'emissive_vent', 'equippable_sockets'],
    sceneTags: ['hydrothermal', 'vent', 'chimney', 'black_smoker', 'underwater', 'deep_sea', 'volcanic', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'black_smoker', options: ['black_smoker', 'white_mineral', 'abyssal_bio'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chimneyHeight: { type: 'number', group: 'proportion', default: 2.9, min: 2.1, max: 3.7, step: 0.4 },
        sideSpireCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        hasTubeWorms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Black Smoker Hero',
            values: { colorway: 'black_smoker', accentColor: '', chimneyHeight: 2.9, sideSpireCount: 2, hasTubeWorms: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Solitary White Vent',
            values: { colorway: 'white_mineral', accentColor: '', chimneyHeight: 2.1, sideSpireCount: 0, hasTubeWorms: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Colossal Smoker Cluster',
            values: { colorway: 'black_smoker', accentColor: '#FF5E1A', chimneyHeight: 3.7, sideSpireCount: 3, hasTubeWorms: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Abyssal Biolume Night',
            values: { colorway: 'abyssal_bio', accentColor: '#00E5FF', chimneyHeight: 3.3, sideSpireCount: 3, hasTubeWorms: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Mineral Spire Ridge',
            values: { colorway: 'white_mineral', accentColor: '#00E5FF', chimneyHeight: 2.5, sideSpireCount: 3, hasTubeWorms: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['abyssal_angler_fish', 'deep_sea_coral_arch', 'sunken_research_bathysphere', 'bioluminescent_kelp_clump'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeSmoothBlob, makeImplicitBlob, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['black_smoker', 'white_mineral', 'abyssal_bio'], 'black_smoker');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chimneyHeight = clamp(options.chimneyHeight, 2.1, 3.7, 2.9);
    const sideSpireCount = clampInt(options.sideSpireCount, 0, 3, 2);
    const hasTubeWorms = options.hasTubeWorms !== undefined ? Boolean(options.hasTubeWorms) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chimneyHeight, sideSpireCount, hasTubeWorms, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        black_smoker: {
            basalt: '#3A404A', sulfide: '#564A45', sulfur: '#C9983A', crystal: '#D4A24C',
            pool: '#2F8F9D', plume: '#333A44', wormStalk: '#EFE6D5', wormPlume: '#D43D4A', glow: '#FF7A1A'
        },
        white_mineral: {
            basalt: '#596673', sulfide: '#9EAAB3', sulfur: '#C8A86B', crystal: '#8FD3F4',
            pool: '#4AB8C9', plume: '#D6E0E8', wormStalk: '#F5EFE2', wormPlume: '#E05A6D', glow: '#00E5FF'
        },
        abyssal_bio: {
            basalt: '#2D3442', sulfide: '#45485E', sulfur: '#3B8C85', crystal: '#5FD4E8',
            pool: '#1F6F8B', plume: '#283B4A', wormStalk: '#DCE6EE', wormPlume: '#FF3B6B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.black_smoker;
    const glowHex = resolveHex(accentColor, pal.glow);

    const chimH = chimneyHeight * S;
    const plinthH = 0.34 * S;
    const L = strictLayout({
        S,
        rPlinth: 1.52 * S,
        plinthH,
        chimBaseY: plinthH - 0.04 * S,
        chimH,
        ventTopY: plinthH - 0.04 * S + chimH,
        rChimBase: 0.62 * S,
        rChimMid: 0.42 * S,
        rChimTop: 0.28 * S,
        chimTipX: 0.08 * S,
        chimTipZ: -0.05 * S,
        sideSpireCount,
        hasTubeWorms
    });

    const matBasalt = makeMat('mat_vent_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.03,
        microKind: roleProfile.primaryMicroKind || 'stone', weathering: 'subtle',
        aoMode: 'cool', aoBottom: 0.56, aoTop: 1.02
    });
    const matSulfide = makeMat('mat_vent_sulfide', 'stone_mineral', {
        color: pal.sulfide, roughness: 0.84, metalness: 0.06,
        microKind: 'stone', weathering: 'subtle', aoBottom: 0.62, aoTop: 1.04
    });
    const matSulfur = makeMat('mat_vent_sulfur', 'secondary_trim', {
        color: pal.sulfur, roughness: 0.78, metalness: 0.05,
        aoBottom: 0.68, aoTop: 1.05
    });
    const matCrystal = makeMat('mat_vent_crystal', 'metal_hardware', {
        color: pal.crystal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.88,
        clearcoat: 0.55, clearcoatRoughness: 0.16
    });
    const matPool = makeMat('mat_vent_pool', 'glass_clear', {
        color: pal.pool, roughness: 0.10, metalness: 0.18,
        clearcoat: 0.85, clearcoatRoughness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.35 : 0.08,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matPlume = makeMat('mat_vent_plume', 'primary_surface', {
        color: pal.plume, roughness: 0.72, metalness: 0.02,
        aoAxis: 'y', aoBottom: 0.70, aoTop: 1.06
    });
    const matWormStalk = makeMat('mat_vent_worm_stalk', 'organic_skin', {
        color: pal.wormStalk, roughness: 0.46, metalness: 0.02,
        aoBottom: 0.65, aoTop: 1.04
    });
    const matWormPlume = makeMat('mat_vent_worm_plume', 'cloth_accent', {
        color: pal.wormPlume, roughness: 0.40, metalness: 0.04,
        emissive: pal.wormPlume, emissiveIntensity: nightMode ? 0.52 : 0.06,
        dayEmissive: pal.wormPlume, dayEmissiveIntensity: 0.06,
        nightEmissive: pal.wormPlume, nightEmissiveIntensity: 0.52
    });
    const matGlow = makeMat('mat_vent_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.36,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.72, 1.28] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.black_smoker;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vent_basalt) matByName.mat_vent_basalt.color.set(p.basalt);
        if (matByName.mat_vent_sulfide) matByName.mat_vent_sulfide.color.set(p.sulfide);
        if (matByName.mat_vent_sulfur) matByName.mat_vent_sulfur.color.set(p.sulfur);
        if (matByName.mat_vent_crystal) matByName.mat_vent_crystal.color.set(p.crystal);
        if (matByName.mat_vent_plume) matByName.mat_vent_plume.color.set(p.plume);
        if (matByName.mat_vent_worm_stalk) matByName.mat_vent_worm_stalk.color.set(p.wormStalk);
        if (matByName.mat_vent_worm_plume) {
            matByName.mat_vent_worm_plume.color.set(p.wormPlume);
            setDayEmissive(matByName.mat_vent_worm_plume, p.wormPlume, 0.06);
            setNightEmissive(matByName.mat_vent_worm_plume, p.wormPlume, 0.52);
        }
        if (matByName.mat_vent_pool) {
            matByName.mat_vent_pool.color.set(p.pool);
            setDayEmissive(matByName.mat_vent_pool, g, 0.08);
            setNightEmissive(matByName.mat_vent_pool, g, 0.35);
        }
        if (matByName.mat_vent_glow) {
            matByName.mat_vent_glow.color.set(g);
            setDayEmissive(matByName.mat_vent_glow, g, 0.36);
            setNightEmissive(matByName.mat_vent_glow, g, 1.55);
        }
    });

    // 1. Stepped seabed basalt diorama plinth (watertight lathe base)
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 1.00, L.plinthH * 0.28],
        [L.rPlinth * 0.93, L.plinthH * 0.62],
        [L.rPlinth * 0.85, L.plinthH * 0.92],
        [L.rPlinth * 0.72, L.plinthH],
        [0, L.plinthH]
    ], 16, [1.06, 1.0, 0.95], 38));
    const plinth = markNamedPart(makeMesh('vent_basalt_plinth', plinthGeo, matBasalt));
    plinth.position.set(0, 0, 0);
    animGroup.add(plinth);

    // 2. Hero hydrothermal chimney body via porous implicit metaball + subtracted crater bore
    const chimGeo = bakeConvexEdgeHighlight(makeImplicitBlob([
        { op: 'add', a: [0, 0.06 * S, 0], b: [0.03 * S, L.chimH * 0.38, -0.02 * S], r: [L.rChimBase * 1.06, L.rChimMid * 1.12] },
        { op: 'add', a: [0.03 * S, L.chimH * 0.36, -0.02 * S], b: [L.chimTipX * 0.7, L.chimH * 0.72, L.chimTipZ * 0.7], r: [L.rChimMid * 1.08, L.rChimTop * 1.24] },
        { op: 'add', a: [L.chimTipX * 0.7, L.chimH * 0.70, L.chimTipZ * 0.7], b: [L.chimTipX, L.chimH * 0.98, L.chimTipZ], r: [L.rChimTop * 1.22, L.rChimTop * 0.96] },
        { op: 'add', pos: [-L.rChimBase * 0.56, L.chimH * 0.16, 0.26 * S], r: 0.32 * S },
        { op: 'add', pos: [L.rChimBase * 0.52, L.chimH * 0.22, -0.24 * S], r: 0.30 * S },
        { op: 'add', pos: [-0.22 * S, L.chimH * 0.48, -0.26 * S], r: 0.24 * S },
        { op: 'add', pos: [0.24 * S, L.chimH * 0.58, 0.20 * S], r: 0.22 * S },
        { op: 'sub', pos: [L.chimTipX, L.chimH * 1.04, L.chimTipZ], r: L.rChimTop * 0.72 }
    ], { resolution: 24, blend: 0.14, noiseAmp: 0.032, noiseFreq: 3.4, creaseAO: 0.55, seed: 41 }));
    const mainChimney = markNamedPart(makeMesh('vent_main_chimney', chimGeo, matSulfide));
    mainChimney.position.set(0, L.chimBaseY, 0);
    animGroup.add(mainChimney);

    // 3. Three staggered overhanging hydrothermal mineral pagoda flanges
    const flangeConfigs = [
        { name: 'vent_mineral_flange_low', yFrac: 0.30, rOuter: L.rChimMid * 1.56, h: 0.19 * S, ox: -0.05 * S, oz: 0.06 * S, sx: 1.12, sz: 0.94, mat: matSulfur },
        { name: 'vent_mineral_flange_mid', yFrac: 0.56, rOuter: L.rChimMid * 1.38, h: 0.17 * S, ox: 0.06 * S, oz: -0.04 * S, sx: 0.96, sz: 1.14, mat: matSulfide },
        { name: 'vent_mineral_flange_high', yFrac: 0.78, rOuter: L.rChimTop * 1.52, h: 0.15 * S, ox: L.chimTipX * 0.85, oz: L.chimTipZ * 0.85, sx: 1.08, sz: 0.98, mat: matSulfur }
    ];
    for (const fc of flangeConfigs) {
        const fGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [fc.rOuter * 0.52, 0],
            [fc.rOuter * 0.94, fc.h * 0.32],
            [fc.rOuter * 1.00, fc.h * 0.68],
            [fc.rOuter * 0.82, fc.h],
            [0, fc.h]
        ], 14, [fc.sx, 1.0, fc.sz], 34));
        const flange = markNamedPart(makeMesh(fc.name, fGeo, fc.mat));
        flange.position.set(fc.ox, L.chimBaseY + L.chimH * fc.yFrac, fc.oz);
        flange.rotation.set((rand() - 0.5) * 0.09, rand() * Math.PI * 2, (rand() - 0.5) * 0.09);
        animGroup.add(flange);
    }

    // 4. Sulfur-encrusted crater rim crown + glowing superheated vent throat
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rChimTop * 0.92, 0],
        [L.rChimTop * 1.18, 0.09 * S],
        [L.rChimTop * 1.06, 0.21 * S],
        [L.rChimTop * 0.66, 0.22 * S],
        [L.rChimTop * 0.54, 0.07 * S],
        [0, 0.06 * S]
    ], 14, [1.06, 1.0, 0.96], 32));
    const craterRim = markNamedPart(makeMesh('vent_crater_rim', rimGeo, matSulfur));
    craterRim.position.set(L.chimTipX, L.ventTopY - 0.14 * S, L.chimTipZ);
    animGroup.add(craterRim);

    const throatCore = markNamedPart(makeMesh('vent_throat_core', makeSmoothBlob(L.rChimTop * 0.62, {
        wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 11
    }), matGlow, false));
    throatCore.position.set(L.chimTipX, L.ventTopY - 0.02 * S, L.chimTipZ);
    animGroup.add(throatCore);

    // 5. Stylized rising hydrothermal mineral plume puffs
    const plumeSpecs = [
        { name: 'vent_plume_base', dx: 0.00, dy: 0.16, dz: 0.00, r: 0.24, sx: 1.08, sy: 0.88, sz: 1.02, allowFloat: false },
        { name: 'vent_plume_mid', dx: 0.10, dy: 0.44, dz: -0.06, r: 0.32, sx: 1.16, sy: 0.86, sz: 1.10, allowFloat: true },
        { name: 'vent_plume_upper', dx: 0.22, dy: 0.78, dz: -0.14, r: 0.38, sx: 1.22, sy: 0.82, sz: 1.14, allowFloat: true },
        { name: 'vent_plume_wisp', dx: 0.36, dy: 1.12, dz: -0.22, r: 0.26, sx: 1.18, sy: 0.78, sz: 1.08, allowFloat: true }
    ];
    for (const [idx, ps] of plumeSpecs.entries()) {
        const puff = markNamedPart(makeMesh(ps.name, makeSmoothBlob(ps.r * S, {
            wSeg: 12, hSeg: 10, amp: 0.14, scaleX: ps.sx, scaleY: ps.sy, scaleZ: ps.sz, seed: 70 + idx * 7
        }), matPlume, false));
        puff.position.set(L.chimTipX + ps.dx * S, L.ventTopY + ps.dy * S, L.chimTipZ + ps.dz * S);
        if (ps.allowFloat) puff.userData.allowFloat = true;
        animGroup.add(puff);
    }

    // 6. Five 360-degree seabed basalt boulders clamped cleanly inside plinth footprint
    const boulderSpecs = [
        { x: -0.82, z: 0.56, r: 0.34, sx: 1.25, sy: 0.74, sz: 1.05 },
        { x: 0.86, z: 0.44, r: 0.29, sx: 1.10, sy: 0.78, sz: 1.22 },
        { x: 0.78, z: -0.68, r: 0.36, sx: 1.28, sy: 0.82, sz: 1.04 },
        { x: -0.76, z: -0.66, r: 0.32, sx: 1.14, sy: 0.76, sz: 1.18 },
        { x: -0.12, z: -0.96, r: 0.28, sx: 1.32, sy: 0.72, sz: 0.96 }
    ];
    for (const [bi, bs] of boulderSpecs.entries()) {
        const bGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(bs.r * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: bs.sx, scaleY: bs.sy, scaleZ: bs.sz, seed: 20 + bi * 5
        })));
        const bMesh = makeMesh(`basalt_boulder_${bi + 1}`, bGeo, matBasalt);
        bMesh.position.set(bs.x * S, L.plinthH + bs.r * bs.sy * 0.42 * S, bs.z * S);
        bMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(bMesh);
    }

    // 7. Shimmering hydrothermal brine pool nestled on front-right plinth shelf
    const poolX = 0.42 * S, poolZ = 0.74 * S, rPool = 0.38 * S;
    const poolRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [rPool * 1.14, 0],
        [rPool * 1.18, 0.08 * S],
        [rPool * 0.96, 0.12 * S],
        [rPool * 0.82, 0.07 * S],
        [0, 0.06 * S]
    ], 14, [1.15, 1.0, 0.88], 35));
    const poolRim = markNamedPart(makeMesh('brine_pool_rim', poolRimGeo, matSulfur));
    poolRim.position.set(poolX, L.plinthH - 0.02 * S, poolZ);
    animGroup.add(poolRim);

    const poolSurfGeo = makeLatheProfile([
        [0, 0],
        [rPool * 0.90, 0],
        [rPool * 0.90, 0.04 * S],
        [0, 0.045 * S]
    ], 14, [1.14, 1.0, 0.86], 25);
    const poolSurf = markNamedPart(makeMesh('brine_pool_surface', poolSurfGeo, matPool, false));
    poolSurf.position.set(poolX, L.plinthH + 0.03 * S, poolZ);
    animGroup.add(poolSurf);

    // 8. Glossy faceted pyrite / mineral crystal prisms (high PBR contrast)
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [0.095 * S, 0.02 * S],
        [0.085 * S, 0.32 * S],
        [0.025 * S, 0.46 * S],
        [0, 0.48 * S]
    ], 6)));
    const crystalPlacements = [
        { x: -0.44 * S, y: L.plinthH - 0.02 * S, z: 0.64 * S, rx: 0.24, rz: 0.28, sc: 1.05 },
        { x: -0.32 * S, y: L.plinthH - 0.02 * S, z: 0.72 * S, rx: 0.34, rz: -0.14, sc: 0.76 },
        { x: 0.56 * S, y: L.plinthH + 0.04 * S, z: -0.38 * S, rx: -0.22, rz: -0.32, sc: 0.95 },
        { x: -0.42 * S, y: L.chimBaseY + L.chimH * 0.32, z: -0.28 * S, rx: -0.32, rz: 0.42, sc: 0.72 }
    ];
    for (const [ci, cp] of crystalPlacements.entries()) {
        const crys = makeMesh(`mineral_crystal_${ci + 1}`, crystalGeo, matCrystal);
        crys.position.set(cp.x, cp.y, cp.z);
        crys.rotation.set(cp.rx, ci * 1.15, cp.rz);
        crys.scale.setScalar(cp.sc);
        animGroup.add(crys);
    }
    crystalGeo.dispose();

    // 9. Localized glowing volcanic fissure veins at chimney root (<= 10% emissive area)
    const fissurePaths = [
        [[-0.36 * S, L.plinthH + 0.02 * S, 0.46 * S], [-0.46 * S, L.plinthH + 0.18 * S, 0.30 * S], [-0.36 * S, L.plinthH + 0.42 * S, 0.16 * S]],
        [[0.48 * S, L.plinthH + 0.02 * S, 0.22 * S], [0.44 * S, L.plinthH + 0.24 * S, 0.04 * S], [0.34 * S, L.plinthH + 0.46 * S, -0.06 * S]],
        [[0.14 * S, L.plinthH + 0.02 * S, -0.52 * S], [0.24 * S, L.plinthH + 0.22 * S, -0.40 * S], [0.20 * S, L.plinthH + 0.44 * S, -0.28 * S]]
    ];
    for (const [fi, pts] of fissurePaths.entries()) {
        const fMesh = makeMesh(`fissure_vein_${fi + 1}`, makeTaperedTube(pts, [0.028 * S, 0.036 * S, 0.018 * S], 10, 6), matGlow, false);
        animGroup.add(fMesh);
    }

    // 10. Structure Knob 1: Asymmetric flanking secondary vent spires (0..3)
    const spireLayouts = [
        { x: -0.74 * S, z: 0.14 * S, h: L.chimH * 0.56, rBase: 0.30 * S, rTop: 0.15 * S, tiltX: 0.05, tiltZ: 0.08 },
        { x: 0.68 * S, z: -0.18 * S, h: L.chimH * 0.48, rBase: 0.28 * S, rTop: 0.14 * S, tiltX: -0.06, tiltZ: -0.07 },
        { x: -0.26 * S, z: -0.68 * S, h: L.chimH * 0.42, rBase: 0.26 * S, rTop: 0.13 * S, tiltX: -0.07, tiltZ: 0.04 }
    ];
    for (let si = 0; si < L.sideSpireCount; si++) {
        const sp = spireLayouts[si];
        const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [sp.rBase, 0],
            [sp.rBase * 0.92, sp.h * 0.24],
            [sp.rBase * 0.78, sp.h * 0.52],
            [sp.rTop * 1.24, sp.h * 0.78],
            [sp.rTop * 1.12, sp.h * 0.96],
            [sp.rTop * 0.68, sp.h],
            [sp.rTop * 0.58, sp.h * 0.88],
            [0, sp.h * 0.86]
        ], 12, [1.06, 1.0, 0.95], 36));
        const spireBody = markNamedPart(makeMesh(`side_spire_body_${si + 1}`, spireGeo, matSulfide));
        spireBody.position.set(sp.x, L.chimBaseY, sp.z);
        spireBody.rotation.set(sp.tiltX, si * 1.4, sp.tiltZ);
        animGroup.add(spireBody);

        const sFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [sp.rBase * 0.65, 0],
            [sp.rBase * 1.18, 0.07 * S],
            [sp.rBase * 1.02, 0.14 * S],
            [0, 0.14 * S]
        ], 12, [1.08, 1.0, 0.94], 34));
        const sFlange = makeMesh(`side_spire_flange_${si + 1}`, sFlangeGeo, matSulfur);
        sFlange.position.set(sp.x, L.chimBaseY + sp.h * 0.56, sp.z);
        sFlange.rotation.set(sp.tiltX, si * 0.9, sp.tiltZ);
        animGroup.add(sFlange);

        const sGlow = makeMesh(`side_spire_glow_${si + 1}`, makeSmoothBlob(sp.rTop * 0.58, {
            wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 90 + si
        }), matGlow, false);
        sGlow.position.set(sp.x - Math.sin(sp.tiltZ) * sp.h * 0.96, L.chimBaseY + sp.h * 0.95, sp.z + Math.sin(sp.tiltX) * sp.h * 0.96);
        animGroup.add(sGlow);

        const sPuff = makeMesh(`side_spire_puff_${si + 1}`, makeSmoothBlob(0.15 * S, {
            wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.08, seed: 105 + si
        }), matPlume, false);
        sPuff.position.set(sGlow.position.x + 0.05 * S, sGlow.position.y + 0.20 * S, sGlow.position.z - 0.04 * S);
        sPuff.userData.allowFloat = true;
        animGroup.add(sPuff);
    }

    // 11. Structure Knob 2: Deep-sea Riftia tube worm colonies & vent clams
    if (L.hasTubeWorms) {
        const wormSpecs = [
            { base: [0.64 * S, L.plinthH - 0.02 * S, 0.36 * S], mid: [0.76 * S, L.plinthH + 0.28 * S, 0.44 * S], tip: [0.84 * S, L.plinthH + 0.56 * S, 0.48 * S], r: 0.044 * S },
            { base: [0.54 * S, L.plinthH - 0.02 * S, 0.46 * S], mid: [0.60 * S, L.plinthH + 0.22 * S, 0.58 * S], tip: [0.64 * S, L.plinthH + 0.44 * S, 0.64 * S], r: 0.038 * S },
            { base: [0.72 * S, L.plinthH - 0.02 * S, 0.22 * S], mid: [0.86 * S, L.plinthH + 0.20 * S, 0.26 * S], tip: [0.94 * S, L.plinthH + 0.38 * S, 0.28 * S], r: 0.036 * S },
            { base: [-0.52 * S, L.plinthH - 0.02 * S, -0.44 * S], mid: [-0.66 * S, L.plinthH + 0.26 * S, -0.52 * S], tip: [-0.74 * S, L.plinthH + 0.52 * S, -0.58 * S], r: 0.042 * S },
            { base: [-0.42 * S, L.plinthH - 0.02 * S, -0.56 * S], mid: [-0.48 * S, L.plinthH + 0.22 * S, -0.68 * S], tip: [-0.52 * S, L.plinthH + 0.42 * S, -0.74 * S], r: 0.036 * S },
            { base: [-0.62 * S, L.plinthH - 0.02 * S, -0.32 * S], mid: [-0.76 * S, L.plinthH + 0.18 * S, -0.34 * S], tip: [-0.84 * S, L.plinthH + 0.36 * S, -0.36 * S], r: 0.034 * S }
        ];
        for (const [wi, ws] of wormSpecs.entries()) {
            const stalk = makeMesh(`tube_worm_stalk_${wi + 1}`, makeTaperedTube([ws.base, ws.mid, ws.tip], [ws.r * 0.85, ws.r, ws.r * 0.92], 10, 8), matWormStalk);
            animGroup.add(stalk);

            const plume = markNamedPart(makeMesh(`tube_worm_plume_${wi + 1}`, makeSmoothBlob(ws.r * 1.48, {
                wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 0.92, scaleY: 1.55, scaleZ: 0.92, seed: 130 + wi
            }), matWormPlume));
            plume.position.set(ws.tip[0], ws.tip[1] + ws.r * 0.95, ws.tip[2]);
            animGroup.add(plume);
        }

        const clamGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.35, scaleY: 0.58, scaleZ: 0.82, seed: 160 });
        const clamPositions = [
            [0.52 * S, L.plinthH + 0.02 * S, 0.34 * S],
            [0.66 * S, L.plinthH + 0.02 * S, 0.50 * S],
            [-0.48 * S, L.plinthH + 0.02 * S, -0.38 * S],
            [-0.58 * S, L.plinthH + 0.02 * S, -0.48 * S]
        ];
        for (const [ci, cpos] of clamPositions.entries()) {
            const clam = makeMesh(`vent_clam_${ci + 1}`, clamGeo, matCrystal);
            clam.position.set(cpos[0], cpos[1], cpos[2]);
            clam.rotation.set(0.12, ci * 1.35, (ci % 2 === 0 ? 1 : -1) * 0.18);
            animGroup.add(clam);
        }
        clamGeo.dispose();
    }

    // 12. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.82], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [L.chimTipX, L.ventTopY + 0.04 * S, L.chimTipZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail', 'prop_small'] });
    addSocket('vfx_exhaust', animGroup, [L.chimTipX, L.ventTopY + 0.06 * S, L.chimTipZ], [0, 0, 0], { accepts: ['vfx_trail', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_vent_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mainChimney, { name: 'col_vent_chimney', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'terrain' });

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