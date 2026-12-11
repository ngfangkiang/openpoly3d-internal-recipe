// Asset: smoking_subterranean_bug_hole | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Subterranean alien insectoid burrow crater with glowing pit core, overhanging porous hive arch,
// chitin ribs, egg clutch, survey hazard marker, and rising stylized vinyl smoke plumes.

export const meta = {
    id: 'smoking_subterranean_bug_hole',
    name: 'Smoking Subterranean Bug Hole',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_spawner', 'vfx_smoke_plume', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['alien', 'bug_hole', 'hive', 'crater', 'burrow', 'smoke', 'subterranean', 'exoplanet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amber_hive', options: ['amber_hive', 'toxic_spore', 'crimson_magma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        craterRadius: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.15 },
        smokeDensity: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        hasEggClutchAndSpines: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amber Hive Breach',
            values: { colorway: 'amber_hive', accentColor: '', craterRadius: 1.55, smokeDensity: 3, hasEggClutchAndSpines: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Dormant Small Burrow',
            values: { colorway: 'amber_hive', accentColor: '', craterRadius: 1.25, smokeDensity: 1, hasEggClutchAndSpines: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Erupting Brood Crater',
            values: { colorway: 'crimson_magma', accentColor: '', craterRadius: 1.85, smokeDensity: 5, hasEggClutchAndSpines: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Bioluminescent Spore Pit',
            values: { colorway: 'toxic_spore', accentColor: '#7CFF3B', craterRadius: 1.65, smokeDensity: 4, hasEggClutchAndSpines: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Scorch Vent',
            values: { colorway: 'crimson_magma', accentColor: '#FF6B2C', craterRadius: 1.40, smokeDensity: 2, hasEggClutchAndSpines: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['alien_spore_spire', 'chitin_hive_eggsack', 'exoplanet_hazard_beacon', 'subterranean_grub_larva'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeTaperedTube, makeImplicitBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amber_hive', 'toxic_spore', 'crimson_magma'], 'amber_hive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const craterRadius = clamp(options.craterRadius, 1.25, 1.85, 1.55);
    const smokeDensity = clampInt(options.smokeDensity, 1, 5, 3);
    const hasEggClutchAndSpines = options.hasEggClutchAndSpines !== undefined ? Boolean(options.hasEggClutchAndSpines) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, craterRadius, smokeDensity, hasEggClutchAndSpines, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        amber_hive: {
            soil: '#785B46',
            basalt: '#464148',
            chitin: '#3C2836',
            membrane: '#6E3B46',
            egg: '#D8B468',
            smoke: '#58525A',
            glow: '#FF9E2C'
        },
        toxic_spore: {
            soil: '#4B574B',
            basalt: '#383E46',
            chitin: '#28363B',
            membrane: '#3E5E4E',
            egg: '#A4E25C',
            smoke: '#4E5A54',
            glow: '#7CFF3B'
        },
        crimson_magma: {
            soil: '#5A4340',
            basalt: '#363238',
            chitin: '#2E1F26',
            membrane: '#742B34',
            egg: '#E68A54',
            smoke: '#48434A',
            glow: '#FF4F2B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.amber_hive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: craterRadius * S,
        rRim: craterRadius * 0.68 * S,
        rPit: craterRadius * 0.44 * S,
        plinthH: 0.24 * S,
        moundH: 0.78 * S,
        archH: 1.38 * S,
        smokeTopY: (1.55 + smokeDensity * 0.34) * S,
        smokeDensity,
        hasEggClutchAndSpines
    });

    const matSoil = makeMat('mat_hole_soil', 'stone_mineral', {
        color: pal.soil,
        roughness: 0.90,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matBasalt = makeMat('mat_hole_basalt', 'stone_mineral', {
        color: pal.basalt,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matChitin = makeMat('mat_hole_chitin', 'organic_skin', {
        color: pal.chitin,
        roughness: 0.44,
        metalness: 0.14,
        microKind: 'scales'
    });
    const matMembrane = makeMat('mat_hole_membrane', 'organic_skin', {
        color: pal.membrane,
        roughness: 0.58,
        metalness: 0.04,
        microKind: 'hide_wrinkle'
    });
    const matEgg = makeMat('mat_hole_egg', 'organic_skin', {
        color: pal.egg,
        roughness: 0.18,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 0.55 : 0.10,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.55,
        nightUseAccent: true
    });
    const matAbyss = makeMat('mat_hole_abyss', 'secondary_trim', {
        color: '#19141C',
        roughness: 0.92,
        metalness: 0.0
    });
    const matSmoke = makeMat('mat_hole_smoke', 'cloth_accent', {
        color: pal.smoke,
        roughness: 0.88,
        metalness: 0.0,
        aoBottom: 0.72,
        aoTop: 1.06
    });
    const matMetal = makeMat('mat_hole_metal', 'metal_hardware', {
        color: '#6A7480',
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_hole_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.65,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.65,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.84, 1.16] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amber_hive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hole_soil) matByName.mat_hole_soil.color.set(p.soil);
        if (matByName.mat_hole_basalt) matByName.mat_hole_basalt.color.set(p.basalt);
        if (matByName.mat_hole_chitin) matByName.mat_hole_chitin.color.set(p.chitin);
        if (matByName.mat_hole_membrane) matByName.mat_hole_membrane.color.set(p.membrane);
        if (matByName.mat_hole_smoke) matByName.mat_hole_smoke.color.set(p.smoke);
        if (matByName.mat_hole_egg) {
            matByName.mat_hole_egg.color.set(p.egg);
            setDayEmissive(matByName.mat_hole_egg, g, 0.10);
            setNightEmissive(matByName.mat_hole_egg, g, 0.55);
        }
        if (matByName.mat_hole_glow) {
            matByName.mat_hole_glow.color.set(g);
            setDayEmissive(matByName.mat_hole_glow, g, 0.65);
            setNightEmissive(matByName.mat_hole_glow, g, 1.65);
        }
    });

    // 1. Primary Massing: Watertight crater mound with sunken subterranean pit
    const moundProfile = [
        [0, 0],
        [L.rBase * 0.94, 0],
        [L.rBase * 1.00, L.plinthH * 0.45],
        [L.rBase * 0.92, L.plinthH],
        [L.rRim * 1.24, L.moundH * 0.58],
        [L.rRim * 1.04, L.moundH],
        [L.rRim * 0.86, L.moundH * 0.94],
        [L.rPit * 0.98, L.moundH * 0.46],
        [L.rPit * 0.64, L.plinthH * 0.54],
        [0, L.plinthH * 0.42]
    ];
    const moundGeo = makeLatheProfile(moundProfile, lodSeg(24, 14), [1.06, 1.0, 0.96]);
    const moundMesh = markNamedPart(makeMesh('bug_hole_earth_mound', moundGeo, matSoil));
    animGroup.add(moundMesh);

    const throatProfile = [
        [0, L.plinthH * 0.44],
        [L.rPit * 0.72, L.plinthH * 0.44],
        [L.rPit * 0.92, L.moundH * 0.52],
        [L.rPit * 0.74, L.moundH * 0.62],
        [L.rPit * 0.48, L.plinthH * 0.56],
        [0, L.plinthH * 0.52]
    ];
    const throatMesh = markNamedPart(makeMesh('bug_hole_abyss_throat', makeLatheProfile(throatProfile, lodSeg(20, 12)), matAbyss));
    animGroup.add(throatMesh);

    const glowCoreGeo = makeSmoothBlob(L.rPit * 0.54, { wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.08, scaleX: 1.08, scaleY: 0.34, scaleZ: 0.98, seed: 11 });
    const glowCore = markNamedPart(makeMesh('bug_hole_glow_core', glowCoreGeo, matGlow, false));
    glowCore.position.set(0, L.plinthH * 0.60, 0.04 * S);
    animGroup.add(glowCore);

    // Radiating glowing fissures inside the subterranean throat
    for (let f = 0; f < 3; f++) {
        const ang = -0.75 + f * 0.78;
        const pts = [
            [Math.sin(ang) * L.rPit * 0.25, L.plinthH * 0.58, Math.cos(ang) * L.rPit * 0.25],
            [Math.sin(ang) * L.rPit * 0.68, L.moundH * 0.44, Math.cos(ang) * L.rPit * 0.68],
            [Math.sin(ang) * L.rRim * 0.88, L.moundH * 0.82, Math.cos(ang) * L.rRim * 0.88]
        ];
        const fissure = makeMesh(`pit_glow_vein_${f + 1}`, makeTaperedTube(pts, [0.065 * S, 0.045 * S, 0.022 * S], lodSeg(8, 6), 6), matGlow, false);
        animGroup.add(fissure);
    }

    // 2. Hero Asymmetric Overhanging Hive Arch (Porous Implicit Blob on Rear -Z Rim)
    const archGeo = makeImplicitBlob([
        { op: 'add', a: [-L.rRim * 0.78, L.moundH * 0.58, -L.rRim * 0.36], b: [-L.rRim * 0.42, L.archH * 0.88, -L.rRim * 0.62], r0: 0.34 * S, r1: 0.28 * S },
        { op: 'add', a: [-L.rRim * 0.42, L.archH * 0.88, -L.rRim * 0.62], b: [L.rRim * 0.28, L.archH * 0.94, -L.rRim * 0.54], r0: 0.30 * S, r1: 0.27 * S },
        { op: 'add', a: [L.rRim * 0.28, L.archH * 0.94, -L.rRim * 0.54], b: [L.rRim * 0.82, L.moundH * 0.56, -L.rRim * 0.22], r0: 0.28 * S, r1: 0.34 * S },
        { op: 'add', pos: [0.06 * S, L.archH * 0.98, -L.rRim * 0.46], r: 0.32 * S },
        { op: 'sub', pos: [0, L.moundH * 0.78, -L.rRim * 0.16], r: L.rPit * 0.74 },
        { op: 'sub', pos: [-L.rRim * 0.28, L.archH * 0.74, -L.rRim * 0.82], r: 0.16 * S },
        { op: 'sub', pos: [L.rRim * 0.36, L.archH * 0.70, -L.rRim * 0.76], r: 0.15 * S }
    ], { resolution: lodSeg(22, 16), blend: 0.22 * S, noiseAmp: 0.03 * S, noiseFreq: 3.2, creaseAO: 0.42, seed: 27 });
    const archMesh = markNamedPart(makeMesh('bug_hole_hive_arch', archGeo, matBasalt));
    animGroup.add(archMesh);

    // 3. Secondary Massing: Curved Chitin Exoskeleton Ribs framing the burrow mouth
    const ribAngles = [-2.55, -2.02, -1.38, 1.32, 1.98, 2.52];
    for (let i = 0; i < ribAngles.length; i++) {
        const ang = ribAngles[i];
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const hBoost = i === 1 || i === 4 ? 1.14 : 1.0;
        const pts = [
            [sa * L.rBase * 0.78, L.plinthH * 0.52, ca * L.rBase * 0.78],
            [sa * L.rRim * 1.06, L.moundH * 1.12 * hBoost, ca * L.rRim * 1.06],
            [sa * L.rPit * 0.88, L.moundH * 1.24 * hBoost, ca * L.rPit * 0.88],
            [sa * L.rPit * 0.62, L.moundH * 0.84, ca * L.rPit * 0.62]
        ];
        const ribGeo = makeTaperedTube(pts, [0.11 * S, 0.14 * S, 0.10 * S, 0.055 * S], lodSeg(12, 8), lodSeg(8, 6), { profile: 'd_trim', normalHint: [0, 1, 0] });
        const rib = markNamedPart(makeMesh(`chitin_arch_rib_${i + 1}`, ribGeo, matChitin));
        animGroup.add(rib);
    }

    // Fleshy hive resin collar lip along front-side entrance
    const lipPts = [];
    for (let k = 0; k <= 10; k++) {
        const ang = -1.15 + (k / 10) * 2.30;
        lipPts.push([Math.sin(ang) * L.rRim * 0.94, L.moundH * (0.88 + 0.06 * Math.cos(ang * 2)), Math.cos(ang) * L.rRim * 0.94]);
    }
    const lipMesh = makeMesh('hive_resin_lip', makeTaperedTube(lipPts, 0.10 * S, lodSeg(16, 10), 8), matMembrane);
    animGroup.add(lipMesh);

    // 4. Perimeter Fractured Basalt Boulders (Front, Sides & Back-3/4 Polish)
    const boulderDefs = [
        [0.86, 0.34, 0.34, 1.35, 0.78, 1.10, 101],
        [-0.88, 0.24, 0.30, 1.20, 0.85, 1.05, 102],
        [0.64, -0.78, 0.38, 1.30, 0.96, 1.15, 103],
        [-0.68, -0.76, 0.36, 1.24, 0.92, 1.18, 104],
        [0.04, -0.92, 0.42, 1.45, 1.08, 1.02, 105],
        [-0.36, 0.88, 0.22, 1.28, 0.65, 0.96, 106],
        [0.44, 0.84, 0.24, 1.22, 0.68, 1.04, 107]
    ];
    for (let bi = 0; bi < boulderDefs.length; bi++) {
        const [nx, nz, rMul, sx, sy, sz, bSeed] = boulderDefs[bi];
        const rRock = rMul * S;
        const bGeo = makeSmoothBlob(rRock, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.14, scaleX: sx, scaleY: sy, scaleZ: sz, seed: bSeed });
        const boulder = makeMesh(`rim_basalt_boulder_${bi + 1}`, bGeo, matBasalt);
        boulder.position.set(nx * L.rBase * 0.82, Math.max(rRock * sy * 0.68, L.plinthH * 0.62), nz * L.rBase * 0.82);
        boulder.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
        animGroup.add(boulder);
    }

    // 5. Sinuous Hive Tendrils / Roots gripping the outer slope
    for (let t = 0; t < 6; t++) {
        const ang = (t / 6) * Math.PI * 2 + 0.32;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const sideWiggle = (t % 2 === 0 ? 1 : -1) * 0.14 * S;
        const pts = [
            [sa * L.rRim * 0.92, L.moundH * 0.82, ca * L.rRim * 0.92],
            [sa * L.rBase * 0.76 + ca * sideWiggle, L.moundH * 0.44, ca * L.rBase * 0.76 - sa * sideWiggle],
            [sa * L.rBase * 0.94, L.plinthH * 0.34, ca * L.rBase * 0.94]
        ];
        const tendril = makeMesh(`hive_tendril_${t + 1}`, makeTaperedTube(pts, [0.068 * S, 0.048 * S, 0.024 * S], lodSeg(10, 6), 6), matMembrane);
        animGroup.add(tendril);
    }

    // 6. Optional Structure Knob: Alien Egg Clutch, Dorsal Chitin Spines & Side Breather Vent
    if (L.hasEggClutchAndSpines) {
        const clutchX = -L.rBase * 0.56;
        const clutchZ = L.rBase * 0.46;
        const cradleGeo = makeSmoothBlob(0.36 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.32, scaleY: 0.46, scaleZ: 1.18, seed: 303 });
        const cradle = markNamedPart(makeMesh('egg_resin_cradle', cradleGeo, matMembrane));
        cradle.position.set(clutchX, L.plinthH * 0.96, clutchZ);
        animGroup.add(cradle);

        const eggProfile = [
            [0, 0],
            [0.095 * S, 0.03 * S],
            [0.125 * S, 0.11 * S],
            [0.112 * S, 0.21 * S],
            [0.065 * S, 0.28 * S],
            [0, 0.30 * S]
        ];
        const eggGeo = makeLatheProfile(eggProfile, lodSeg(12, 8));
        const eggOffsets = [
            [0.0, 0.02, 0.0, 1.08, 0.08, -0.10],
            [-0.17, 0.0, 0.08, 0.88, 0.16, 0.18],
            [0.16, 0.0, 0.10, 0.92, -0.12, -0.22],
            [-0.08, 0.01, -0.15, 0.96, -0.18, 0.12],
            [0.14, 0.0, -0.12, 0.82, -0.14, -0.15]
        ];
        for (let ei = 0; ei < eggOffsets.length; ei++) {
            const [dx, dy, dz, eSc, rx, rz] = eggOffsets[ei];
            const egg = makeMesh(`alien_egg_${ei + 1}`, eggGeo, matEgg);
            egg.position.set(clutchX + dx * S, L.plinthH * 0.98 + dy * S, clutchZ + dz * S);
            egg.scale.setScalar(eSc);
            egg.rotation.set(rx, ei * 1.1, rz);
            animGroup.add(egg);
        }
        eggGeo.dispose();

        // Dorsal Chitin Spines on the overhanging rear arch
        const spineDefs = [
            [-0.46 * S, L.archH * 0.86, -L.rRim * 0.62, -0.34 * S, L.archH + 0.42 * S, -L.rRim * 0.78],
            [0.02 * S, L.archH * 0.94, -L.rRim * 0.56, 0.08 * S, L.archH + 0.54 * S, -L.rRim * 0.72],
            [0.44 * S, L.archH * 0.86, -L.rRim * 0.52, 0.62 * S, L.archH + 0.38 * S, -L.rRim * 0.66],
            [-0.22 * S, L.archH * 0.74, -L.rRim * 0.80, -0.36 * S, L.archH + 0.14 * S, -L.rRim * 1.06]
        ];
        for (let si = 0; si < spineDefs.length; si++) {
            const [x0, y0, z0, x1, y1, z1] = spineDefs[si];
            const mx = (x0 + x1) * 0.5, my = (y0 + y1) * 0.5 + 0.06 * S, mz = (z0 + z1) * 0.5;
            const spGeo = makeTaperedTube([[x0, y0 - 0.10 * S, z0], [mx, my, mz], [x1, y1, z1]], [0.095 * S, 0.062 * S, 0.014 * S], lodSeg(8, 6), 6);
            const spine = makeMesh(`arch_chitin_spine_${si + 1}`, spGeo, matChitin);
            animGroup.add(spine);
        }

        // Asymmetric Secondary Breather Vent Stack on +X/-Z flank
        const ventX = L.rBase * 0.68;
        const ventZ = -L.rBase * 0.32;
        const ventProfile = [
            [0, 0],
            [0.34 * S, 0],
            [0.30 * S, 0.24 * S],
            [0.24 * S, 0.58 * S],
            [0.27 * S, 0.74 * S],
            [0.18 * S, 0.76 * S],
            [0.14 * S, 0.54 * S],
            [0, 0.48 * S]
        ];
        const ventMesh = markNamedPart(makeMesh('side_breather_vent', makeLatheProfile(ventProfile, lodSeg(14, 10)), matSoil));
        ventMesh.position.set(ventX, L.plinthH * 0.42, ventZ);
        ventMesh.rotation.set(-0.08, 0.3, -0.14);
        animGroup.add(ventMesh);

        const ventGlow = makeMesh('side_vent_glow', makeSmoothBlob(0.13 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 0.5, seed: 404 }), matGlow, false);
        ventGlow.position.set(ventX + 0.08 * S, L.plinthH * 0.42 + 0.56 * S, ventZ - 0.04 * S);
        animGroup.add(ventGlow);

        const sidePuff = makeMesh('side_vent_smoke_puff', makeSmoothBlob(0.20 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.15, scaleY: 0.88, scaleZ: 1.05, seed: 409 }), matSmoke, false);
        sidePuff.position.set(ventX + 0.16 * S, L.plinthH * 0.42 + 0.86 * S, ventZ - 0.08 * S);
        sidePuff.userData.allowFloat = true;
        animGroup.add(sidePuff);
    }

    // 7. Stylized Rising Smoke Plume & Glowing Embers (Controlled by smokeDensity 1..5)
    const puffBaseY = L.moundH * 0.72;
    const totalPuffs = 2 + L.smokeDensity * 2;
    for (let pi = 0; pi < totalPuffs; pi++) {
        const u = pi / Math.max(1, totalPuffs - 1);
        const py = puffBaseY + u * (L.smokeTopY - puffBaseY);
        const px = Math.sin(u * 4.2 + 0.6) * (0.14 + u * 0.24) * S + u * 0.22 * S;
        const pz = Math.cos(u * 3.4) * (0.10 + u * 0.16) * S - u * 0.18 * S;
        const rPuff = (0.24 + Math.sin(u * Math.PI * 0.85) * 0.18 + u * 0.08) * S;
        const puffGeo = makeSmoothBlob(rPuff, {
            wSeg: lodSeg(12, 8),
            hSeg: lodSeg(10, 6),
            amp: 0.15,
            scaleX: 1.18,
            scaleY: 0.86,
            scaleZ: 1.10,
            seed: 500 + pi * 17
        });
        const puff = makeMesh(`smoke_plume_puff_${pi + 1}`, puffGeo, matSmoke, false);
        puff.position.set(px, py, pz);
        puff.rotation.y = pi * 0.85;
        if (pi >= 2) puff.userData.allowFloat = true;
        animGroup.add(puff);
    }

    const emberCount = 2 + L.smokeDensity;
    const emberGeo = makeSmoothBlob(0.042 * S, { wSeg: 6, hSeg: 5, amp: 0.12, seed: 612 });
    for (let em = 0; em < emberCount; em++) {
        const u = (em + 0.5) / emberCount;
        const ang = em * 2.35;
        const rOrbit = (0.22 + u * 0.34) * S;
        const ember = makeMesh(`rising_ember_mote_${em + 1}`, emberGeo, matGlow, false);
        ember.position.set(
            Math.cos(ang) * rOrbit + u * 0.18 * S,
            L.moundH * 0.88 + u * (L.smokeTopY - L.moundH * 0.65),
            Math.sin(ang) * rOrbit - u * 0.12 * S
        );
        ember.userData.allowFloat = true;
        animGroup.add(ember);
    }
    emberGeo.dispose();

    // 8. Storytelling Prop: Dropped Exo-Surveyor Hazard Stake & 512px Bio-Hazard Decal
    const stakeX = L.rBase * 0.62;
    const stakeZ = L.rBase * 0.56;
    const stakeTopY = L.plinthH + 0.58 * S;
    makeStrutBetween('survey_hazard_post', [stakeX, L.plinthH * 0.25, stakeZ], [stakeX + 0.06 * S, stakeTopY, stakeZ + 0.04 * S], 0.032 * S, matMetal, { parent: animGroup, embed: 0.04 * S });
    const signBoard = markNamedPart(makeMesh('survey_hazard_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.34 * S, 0.05 * S, 0.015 * S, 2, 2.5)), matMetal));
    signBoard.position.set(stakeX + 0.06 * S, stakeTopY - 0.06 * S, stakeZ + 0.04 * S);
    signBoard.rotation.set(-0.08, 0.42, -0.06);
    animGroup.add(signBoard);

    const hazardDecalMat = makeCanvasDecal('mat_bug_hole_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E5A924';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#22242A';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 - 28, 72);
            ctx2d.lineTo(i * 64 - 60, 72);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, h - 72);
            ctx2d.lineTo(i * 64 + 32, h - 72);
            ctx2d.lineTo(i * 64 - 28, h);
            ctx2d.lineTo(i * 64 - 60, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#22242A';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.22);
        ctx2d.lineTo(w * 0.72, h * 0.66);
        ctx2d.lineTo(w * 0.28, h * 0.66);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#E5A924';
        ctx2d.font = 'bold 124px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('!', w * 0.5, h * 0.50, w * 0.30);
        ctx2d.fillStyle = '#22242A';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.fillText('BUG BREACH', w * 0.5, h * 0.76, w * 0.84);
    }, { width: 512, height: 384, roughness: 0.42, metalness: 0.12 });
    mountSurfaceDecal('survey_hazard_decal', signBoard, hazardDecalMat, [0.40 * S, 0.28 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: signBoard
    });

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH * 0.85, L.rRim * 0.92], [0, 0, 0], { accepts: ['prop_small', 'vfx_breath', 'vfx_impact'] });
    addSocket('roof_mount', animGroup, [0.06 * S, L.archH + 0.14 * S, -L.rRim * 0.48], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_emitter', animGroup, [0, L.moundH * 0.72, 0], [0, 0, 0], { accepts: ['vfx_thruster', 'vfx_breath', 'vfx_status'] });

    addAutoCollider(moundMesh, { name: 'col_bug_hole_mound', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(archMesh, { name: 'col_bug_hole_arch', type: 'box', parentNode: animGroup, layer: 'terrain' });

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