// Asset: underwater_volcanic_fissure | Pack: underwater | OpenPoly3D V1.0 Recipe
// Deep-sea tectonic basalt rift with glowing magma trench, hydrothermal smoker chimneys,
// abyssal tube worm colonies, basalt arch bridge, thermal bubble plumes, and survey plaque.

export const meta = {
    id: 'underwater_volcanic_fissure',
    name: 'Underwater Volcanic Fissure',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['geological_hazard', 'emissive_vent', 'equippable_sockets'],
    sceneTags: ['underwater', 'volcanic', 'fissure', 'hydrothermal', 'vent', 'basalt', 'magma', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_magma', options: ['abyssal_magma', 'bioluminescent_trench', 'sulfur_smoker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fissureWidth: { type: 'number', group: 'proportion', default: 3.4, min: 2.8, max: 4.2, step: 0.2 },
        chimneyCount: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasBasaltArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Magma Rift', values: { colorway: 'abyssal_magma', accentColor: '', fissureWidth: 3.4, chimneyCount: 2, hasBasaltArch: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minor Sulfur Vent', values: { colorway: 'sulfur_smoker', accentColor: '', fissureWidth: 2.8, chimneyCount: 1, hasBasaltArch: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Caldera Trench', values: { colorway: 'abyssal_magma', accentColor: '', fissureWidth: 4.2, chimneyCount: 3, hasBasaltArch: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Abyss', values: { colorway: 'bioluminescent_trench', accentColor: '#00E5FF', fissureWidth: 3.4, chimneyCount: 3, hasBasaltArch: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Sulfur Chasm', values: { colorway: 'sulfur_smoker', accentColor: '#FF9E2C', fissureWidth: 3.8, chimneyCount: 2, hasBasaltArch: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_angler_leviathan', 'deep_sea_research_sub', 'bioluminescent_coral_reef', 'hydrothermal_crystal_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeGroup, makeMat, makeMesh,
        makeRoundedBox, makeImplicitBlob, makeLatheProfile, makeTaperedTube,
        makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_magma', 'bioluminescent_trench', 'sulfur_smoker'], 'abyssal_magma');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fissureWidth = clamp(options.fissureWidth, 2.8, 4.2, 3.4);
    const chimneyCount = clampInt(options.chimneyCount, 1, 3, 2);
    const hasBasaltArch = options.hasBasaltArch !== undefined ? Boolean(options.hasBasaltArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fissureWidth, chimneyCount, hasBasaltArch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_magma: {
            seafloor: '#2F3B47', basalt: '#3A424E', obsidian: '#20262E',
            crust: '#B87E34', plume: '#D94256', tube: '#DDD6C7',
            crystal: '#FF7B42', glow: '#FF5A1F', bubble: '#9EE6FF'
        },
        bioluminescent_trench: {
            seafloor: '#223644', basalt: '#2B3E4D', obsidian: '#192530',
            crust: '#3C888F', plume: '#FF3B8D', tube: '#CFE6EB',
            crystal: '#47F3FF', glow: '#00E5FF', bubble: '#B8F7FF'
        },
        sulfur_smoker: {
            seafloor: '#3B3D38', basalt: '#474A44', obsidian: '#282B27',
            crust: '#D9A738', plume: '#E66A3C', tube: '#E4DEC9',
            crystal: '#FFD046', glow: '#FF9E2C', bubble: '#D6F0D8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_magma;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fissureWidth,
        chimneyCount,
        hasBasaltArch,
        plinthW: fissureWidth * S,
        plinthH: 0.28 * S,
        plinthD: (fissureWidth * 0.78) * S,
        trenchHalfW: 0.34 * S,
        ridgeOffsetX: (fissureWidth * 0.27) * S,
        ridgeBaseY: 0.24 * S,
        ridgePeakH: 1.18 * S,
        chimneyBaseR: 0.25 * S,
        chimneyHeroH: 1.38 * S
    });

    const matSeafloor = makeMat('mat_fissure_seafloor', 'stone_mineral', {
        color: pal.seafloor, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBasalt = makeMat('mat_fissure_basalt', 'primary_surface', {
        color: pal.basalt, roughness: 0.86, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
    });
    const matObsidian = makeMat('mat_fissure_obsidian', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.28, metalness: 0.42, hdrMetalness: 0.76
    });
    const matCrust = makeMat('mat_fissure_crust', 'stone_mineral', {
        color: pal.crust, roughness: 0.78, metalness: 0.05, microKind: 'stone'
    });
    const matTube = makeMat('mat_fissure_worm_tube', 'organic_skin', {
        color: pal.tube, roughness: 0.62, metalness: 0.02, microKind: 'horn_bone'
    });
    const matPlume = makeMat('mat_fissure_worm_plume', 'organic_skin', {
        color: pal.plume, roughness: 0.44, metalness: 0.04
    });
    const matCrystal = makeMat('mat_fissure_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matMagma = makeMat('mat_fissure_magma', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.95,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.95, nightEmissive: glowHex, nightEmissiveIntensity: 1.85, nightUseAccent: true
    });
    registerMaterialEffect(matMagma, { pulseHz: 0.48, pulseAmpRange: [0.85, 1.32] });

    const matBubble = makeMat('mat_fissure_bubble', 'glass_clear', {
        color: pal.bubble, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matBrass = makeMat('mat_fissure_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_magma;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fissure_seafloor) matByName.mat_fissure_seafloor.color.set(p.seafloor);
        if (matByName.mat_fissure_basalt) matByName.mat_fissure_basalt.color.set(p.basalt);
        if (matByName.mat_fissure_obsidian) matByName.mat_fissure_obsidian.color.set(p.obsidian);
        if (matByName.mat_fissure_crust) matByName.mat_fissure_crust.color.set(p.crust);
        if (matByName.mat_fissure_worm_tube) matByName.mat_fissure_worm_tube.color.set(p.tube);
        if (matByName.mat_fissure_worm_plume) matByName.mat_fissure_worm_plume.color.set(p.plume);
        if (matByName.mat_fissure_bubble) matByName.mat_fissure_bubble.color.set(p.bubble);
        if (matByName.mat_fissure_crystal) {
            matByName.mat_fissure_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_fissure_crystal, g, 0.18);
            setNightEmissive(matByName.mat_fissure_crystal, g, 0.85);
        }
        if (matByName.mat_fissure_magma) {
            matByName.mat_fissure_magma.color.set(g);
            setDayEmissive(matByName.mat_fissure_magma, g, 0.95);
            setNightEmissive(matByName.mat_fissure_magma, g, 1.85);
        }
    });

    // 1. Seafloor Diorama Plinth & Recessed Magma Trench
    const plinth = markNamedPart(makeMesh(
        'fissure_seafloor_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35, 0.94),
        matSeafloor
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const subPlinth = makeMesh(
        'fissure_basalt_shelf',
        makeRoundedBox(L.plinthW - 0.24 * S, 0.14 * S, L.plinthD - 0.22 * S, 0.06 * S, 2, 2.4, 0.92),
        matBasalt
    );
    subPlinth.position.set(0, L.plinthH + 0.04 * S, 0);
    animGroup.add(subPlinth);

    // Glowing magma fissure bed nestled inside the central rift
    const riftLen = L.plinthD * 0.78;
    const magmaPath = [
        [-0.14 * S, L.plinthH + 0.08 * S, -riftLen * 0.5],
        [0.06 * S, L.plinthH + 0.09 * S, -riftLen * 0.18],
        [-0.08 * S, L.plinthH + 0.09 * S, riftLen * 0.16],
        [0.10 * S, L.plinthH + 0.08 * S, riftLen * 0.5]
    ];
    const magmaBed = markNamedPart(makeMesh(
        'fissure_magma_bed',
        makeTaperedTube(magmaPath, [0.18 * S, 0.30 * S, 0.28 * S, 0.16 * S], lodSeg(18, 12), lodSeg(10, 6), {
            profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0], capEnds: true
        }),
        matMagma, false
    ));
    animGroup.add(magmaBed);

    // Secondary jagged side magma cracks branching into the canyon walls
    for (const [ci, pts] of [
        [1, [[0.02 * S, L.plinthH + 0.10 * S, -0.22 * S], [-0.46 * S, L.plinthH + 0.14 * S, -0.36 * S]]],
        [2, [[-0.04 * S, L.plinthH + 0.10 * S, 0.24 * S], [0.48 * S, L.plinthH + 0.14 * S, 0.38 * S]]]
    ]) {
        const crack = makeMesh(
            `fissure_magma_crack_${ci}`,
            makeTaperedTube(pts, [0.09 * S, 0.03 * S], 8, 6, { profile: 'ribbon', aspect: 0.4, normalHint: [0, 1, 0], capEnds: true }),
            matMagma, false
        );
        animGroup.add(crack);
    }

    // 2. Split Asymmetric Basalt Canyon Ridges (Implicit Sculpted Rock + Hexagonal Basalt Columns)
    const leftRidgeGroup = makeGroup('fissure_ridge_left_grp');
    const rightRidgeGroup = makeGroup('fissure_ridge_right_grp');
    animGroup.add(leftRidgeGroup, rightRidgeGroup);

    const leftRidgeGeo = makeImplicitBlob([
        { op: 'add', a: [-L.ridgeOffsetX - 0.12 * S, L.ridgeBaseY + 0.14 * S, -0.72 * S], b: [-L.ridgeOffsetX + 0.04 * S, L.ridgeBaseY + 0.66 * S, -0.18 * S], r: [0.46 * S, 0.56 * S] },
        { op: 'add', a: [-L.ridgeOffsetX - 0.06 * S, L.ridgeBaseY + 0.16 * S, 0.12 * S], b: [-L.ridgeOffsetX - 0.18 * S, L.ridgeBaseY + 0.52 * S, 0.64 * S], r: [0.52 * S, 0.38 * S] },
        { op: 'add', pos: [-L.ridgeOffsetX - 0.38 * S, L.ridgeBaseY + 0.22 * S, -0.15 * S], r: 0.44 * S },
        { op: 'sub', pos: [-L.trenchHalfW * 0.55, L.ridgeBaseY + 0.38 * S, 0.05 * S], r: 0.38 * S },
        { op: 'sub', pos: [-L.ridgeOffsetX + 0.28 * S, L.ridgeBaseY + 0.55 * S, -0.45 * S], r: 0.26 * S }
    ], { resolution: 22, blend: 0.22 * S, noiseAmp: 0.032 * S, noiseFreq: 2.6, seed: 11 });
    const leftRidge = markNamedPart(makeMesh('fissure_ridge_left', bakeConvexEdgeHighlight(leftRidgeGeo, 0.08), matBasalt));
    leftRidgeGroup.add(leftRidge);

    const rightRidgeGeo = makeImplicitBlob([
        { op: 'add', a: [L.ridgeOffsetX + 0.08 * S, L.ridgeBaseY + 0.14 * S, 0.68 * S], b: [L.ridgeOffsetX - 0.02 * S, L.ridgeBaseY + 0.58 * S, 0.08 * S], r: [0.44 * S, 0.52 * S] },
        { op: 'add', a: [L.ridgeOffsetX + 0.14 * S, L.ridgeBaseY + 0.14 * S, -0.18 * S], b: [L.ridgeOffsetX + 0.20 * S, L.ridgeBaseY + 0.44 * S, -0.68 * S], r: [0.48 * S, 0.36 * S] },
        { op: 'add', pos: [L.ridgeOffsetX + 0.36 * S, L.ridgeBaseY + 0.20 * S, 0.20 * S], r: 0.40 * S },
        { op: 'sub', pos: [L.trenchHalfW * 0.52, L.ridgeBaseY + 0.36 * S, -0.08 * S], r: 0.36 * S },
        { op: 'sub', pos: [L.ridgeOffsetX - 0.26 * S, L.ridgeBaseY + 0.50 * S, 0.42 * S], r: 0.24 * S }
    ], { resolution: 22, blend: 0.22 * S, noiseAmp: 0.032 * S, noiseFreq: 2.6, seed: 29 });
    const rightRidge = markNamedPart(makeMesh('fissure_ridge_right', bakeConvexEdgeHighlight(rightRidgeGeo, 0.08), matBasalt));
    rightRidgeGroup.add(rightRidge);

    // Chiseled hexagonal obsidian basalt columns framing both ridges (front & back 3/4 polish)
    const hexPts = [];
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        hexPts.push([Math.cos(a) * 0.15 * S, Math.sin(a) * 0.15 * S]);
    }
    const colSpecs = [
        { side: 'l', x: -L.ridgeOffsetX - 0.48 * S, z: 0.54 * S, h: 0.62 * S, sc: 1.05, tilt: [0.05, 0.2, -0.06] },
        { side: 'l', x: -L.ridgeOffsetX - 0.26 * S, z: 0.72 * S, h: 0.46 * S, sc: 0.88, tilt: [-0.04, 0.6, 0.05] },
        { side: 'l', x: -L.ridgeOffsetX - 0.52 * S, z: -0.58 * S, h: 0.76 * S, sc: 1.12, tilt: [-0.06, 0.4, -0.04] },
        { side: 'r', x: L.ridgeOffsetX + 0.46 * S, z: -0.52 * S, h: 0.68 * S, sc: 1.04, tilt: [0.04, 0.1, 0.06] },
        { side: 'r', x: L.ridgeOffsetX + 0.28 * S, z: -0.74 * S, h: 0.44 * S, sc: 0.86, tilt: [0.05, 0.8, -0.05] },
        { side: 'r', x: L.ridgeOffsetX + 0.50 * S, z: 0.52 * S, h: 0.56 * S, sc: 0.96, tilt: [-0.05, 0.3, 0.05] }
    ];
    for (const [idx, c] of colSpecs.entries()) {
        const colGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, c.h, 0.02 * S, { axis: 'y', cornerRadius: 0.015 * S, bevelSegments: 2 }), 0.12);
        const colMesh = makeMesh(`basalt_hex_col_${idx + 1}`, colGeo, matObsidian);
        colMesh.position.set(c.x, L.plinthH + c.h * 0.44, c.z);
        colMesh.scale.set(c.sc, 1, c.sc);
        colMesh.rotation.set(c.tilt[0], c.tilt[1], c.tilt[2]);
        (c.side === 'l' ? leftRidgeGroup : rightRidgeGroup).add(colMesh);
    }

    // Sulfur / mineral crust ledges hugging the canyon rims
    const crustGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.45, scaleY: 0.42, scaleZ: 1.15, seed: 7 });
    for (const [ki, kx, ky, kz, ry] of [
        [1, -L.ridgeOffsetX + 0.10 * S, L.ridgeBaseY + 0.46 * S, -0.34 * S, 0.3],
        [2, L.ridgeOffsetX - 0.12 * S, L.ridgeBaseY + 0.40 * S, 0.30 * S, -0.4],
        [3, -L.ridgeOffsetX - 0.18 * S, L.ridgeBaseY + 0.32 * S, 0.42 * S, 0.9],
        [4, L.ridgeOffsetX + 0.16 * S, L.ridgeBaseY + 0.30 * S, -0.44 * S, -0.8]
    ]) {
        const crust = makeMesh(`fissure_mineral_crust_${ki}`, crustGeo, matCrust);
        crust.position.set(kx, ky, kz);
        crust.rotation.y = ry;
        animGroup.add(crust);
    }
    crustGeo.dispose();

    // 3. Hydrothermal Black-Smoker Chimneys (Structure Knob: chimneyCount 1..3)
    const chimneyConfigs = [
        { x: -L.ridgeOffsetX - 0.04 * S, y: L.ridgeBaseY + 0.56 * S, z: -0.26 * S, h: L.chimneyHeroH, rBase: L.chimneyBaseR * 1.15, rTop: L.chimneyBaseR * 0.48, side: 'l', leanX: 0.05, leanZ: 0.04 },
        { x: L.ridgeOffsetX + 0.02 * S, y: L.ridgeBaseY + 0.48 * S, z: 0.24 * S, h: L.chimneyHeroH * 0.78, rBase: L.chimneyBaseR * 0.95, rTop: L.chimneyBaseR * 0.42, side: 'r', leanX: -0.06, leanZ: -0.03 },
        { x: L.ridgeOffsetX + 0.18 * S, y: L.ridgeBaseY + 0.38 * S, z: -0.48 * S, h: L.chimneyHeroH * 0.62, rBase: L.chimneyBaseR * 0.82, rTop: L.chimneyBaseR * 0.36, side: 'r', leanX: -0.04, leanZ: 0.06 }
    ];
    const ventTopPositions = [];
    const bubbleGeo = makeSmoothBlob(0.09 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 5 });

    for (let i = 0; i < L.chimneyCount; i++) {
        const cfg = chimneyConfigs[i];
        const prof = [
            [0, 0],
            [cfg.rBase * 1.12, 0.02 * cfg.h],
            [cfg.rBase * 0.96, 0.22 * cfg.h],
            [cfg.rBase * 1.06, 0.36 * cfg.h],
            [cfg.rBase * 0.78, 0.54 * cfg.h],
            [cfg.rBase * 0.86, 0.68 * cfg.h],
            [cfg.rTop * 1.18, 0.86 * cfg.h],
            [cfg.rTop * 1.06, 0.98 * cfg.h],
            [cfg.rTop * 0.62, 1.0 * cfg.h],
            [cfg.rTop * 0.52, 0.82 * cfg.h],
            [0, 0.78 * cfg.h]
        ];
        const chimGeo = bakeConvexEdgeHighlight(makeLatheProfile(prof, lodSeg(14, 10)), 0.08);
        const chimMesh = markNamedPart(makeMesh(`hydrothermal_chimney_${i + 1}`, chimGeo, matBasalt));
        chimMesh.position.set(cfg.x, cfg.y - 0.10 * S, cfg.z);
        chimMesh.rotation.set(cfg.leanZ, i * 1.1, cfg.leanX);
        (cfg.side === 'l' ? leftRidgeGroup : rightRidgeGroup).add(chimMesh);

        // Mineral sulfur collar around chimney waist
        const collarProf = [
            [0, 0],
            [cfg.rBase * 1.24, 0.02 * S],
            [cfg.rBase * 1.18, 0.12 * S],
            [cfg.rBase * 0.90, 0.18 * S],
            [0, 0.18 * S]
        ];
        const collar = makeMesh(`chimney_sulfur_collar_${i + 1}`, makeLatheProfile(collarProf, lodSeg(12, 8)), matCrust);
        collar.position.set(cfg.x, cfg.y - 0.04 * S, cfg.z);
        (cfg.side === 'l' ? leftRidgeGroup : rightRidgeGroup).add(collar);

        // Localized glowing vent throat recessed inside the chimney crater
        const throatGeo = makeSmoothBlob(cfg.rTop * 0.56, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: i + 3 });
        const throat = makeMesh(`chimney_vent_throat_${i + 1}`, throatGeo, matMagma, false);
        const topX = cfg.x - Math.sin(cfg.leanX) * cfg.h * 0.86;
        const topY = cfg.y - 0.10 * S + Math.cos(cfg.leanX) * cfg.h * 0.86;
        const topZ = cfg.z + Math.sin(cfg.leanZ) * cfg.h * 0.86;
        throat.position.set(topX, topY, topZ);
        animGroup.add(throat);
        ventTopPositions.push([topX, topY + 0.14 * cfg.h, topZ]);

        // Stylized rising hydrothermal bubble plume above each active chimney
        for (let b = 0; b < 3; b++) {
            const bScale = (0.72 + b * 0.28) * (i === 0 ? 1.05 : 0.85);
            const bub = makeMesh(`thermal_bubble_${i + 1}_${b + 1}`, bubbleGeo, matBubble, false);
            bub.position.set(
                topX + (rand() - 0.5) * 0.18 * S,
                topY + (0.24 + b * 0.26) * S,
                topZ + (rand() - 0.5) * 0.18 * S
            );
            bub.scale.setScalar(bScale);
            bub.userData.allowFloat = true;
            animGroup.add(bub);
        }
    }
    bubbleGeo.dispose();

    // 4. Optional Basalt Arch Bridge Spanning the Fissure (Structure Knob: hasBasaltArch)
    if (L.hasBasaltArch) {
        const archPts = [
            [-L.ridgeOffsetX + 0.08 * S, L.ridgeBaseY + 0.42 * S, 0.26 * S],
            [-0.36 * S, L.ridgeBaseY + 0.88 * S, 0.14 * S],
            [0.02 * S, L.ridgeBaseY + 0.98 * S, 0.04 * S],
            [0.38 * S, L.ridgeBaseY + 0.82 * S, -0.08 * S],
            [L.ridgeOffsetX - 0.06 * S, L.ridgeBaseY + 0.36 * S, -0.22 * S]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(
            archPts,
            [0.24 * S, 0.17 * S, 0.15 * S, 0.18 * S, 0.24 * S],
            lodSeg(18, 12), lodSeg(10, 8),
            { profile: 'd_trim', aspect: 0.78, normalHint: [0, 1, 0], capEnds: true }
        ), 0.10);
        const archMesh = markNamedPart(makeMesh('fissure_basalt_arch', archGeo, matObsidian));
        animGroup.add(archMesh);
    }

    // 5. Abyssal Giant Tube Worm Colonies (Front & Back 3/4 Organic Storytelling)
    const plumeGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: 1.0, scaleY: 1.45, scaleZ: 1.0, seed: 17 });
    const wormClusters = [
        { x: -L.ridgeOffsetX + 0.12 * S, y: L.plinthH + 0.14 * S, z: 0.74 * S, count: 4, dirX: 0.25, dirZ: 0.35 },
        { x: L.ridgeOffsetX - 0.10 * S, y: L.plinthH + 0.16 * S, z: -0.70 * S, count: 4, dirX: -0.22, dirZ: -0.32 },
        { x: -L.ridgeOffsetX - 0.36 * S, y: L.plinthH + 0.14 * S, z: -0.20 * S, count: 3, dirX: -0.30, dirZ: 0.10 }
    ];
    let wormIdx = 0;
    for (const cl of wormClusters) {
        for (let w = 0; w < cl.count; w++) {
            wormIdx++;
            const ox = (w - (cl.count - 1) * 0.5) * 0.09 * S;
            const oz = ((w % 2) - 0.5) * 0.08 * S;
            const h = (0.34 + (w % 3) * 0.11) * S;
            const p0 = [cl.x + ox, cl.y - 0.06 * S, cl.z + oz];
            const p1 = [cl.x + ox + cl.dirX * 0.18 * S, cl.y + h * 0.52, cl.z + oz + cl.dirZ * 0.18 * S];
            const p2 = [cl.x + ox + cl.dirX * 0.32 * S, cl.y + h, cl.z + oz + cl.dirZ * 0.28 * S];
            const wTube = makeMesh(
                `abyssal_worm_tube_${wormIdx}`,
                makeTaperedTube([p0, p1, p2], [0.040 * S, 0.032 * S, 0.026 * S], 8, 6, { capEnds: true }),
                matTube
            );
            const wPlume = makeMesh(`abyssal_worm_plume_${wormIdx}`, plumeGeo, matPlume);
            wPlume.position.set(p2[0], p2[1] + 0.03 * S, p2[2]);
            animGroup.add(wTube, wPlume);
        }
    }
    plumeGeo.dispose();

    // 6. Chiseled Hydrothermal Mineral Crystal Clusters (Non-Overlapping Footprints)
    const crystalSpecs = [
        { x: L.ridgeOffsetX + 0.26 * S, y: L.plinthH + 0.12 * S, z: 0.72 * S, h: 0.36 * S, r: 0.075 * S, rx: 0.22, rz: -0.18 },
        { x: L.ridgeOffsetX + 0.38 * S, y: L.plinthH + 0.10 * S, z: 0.64 * S, h: 0.24 * S, r: 0.055 * S, rx: -0.16, rz: -0.30 },
        { x: -L.ridgeOffsetX - 0.34 * S, y: L.plinthH + 0.12 * S, z: -0.72 * S, h: 0.32 * S, r: 0.070 * S, rx: -0.24, rz: 0.20 }
    ];
    for (const [ci, cr] of crystalSpecs.entries()) {
        const rawCrystal = makeLatheProfile([
            [0, 0], [cr.r, 0.08 * cr.h], [cr.r * 0.88, 0.72 * cr.h], [0, cr.h]
        ], 6);
        const facetCrystal = bakeConvexEdgeHighlight(makeFaceted(rawCrystal, true), 0.18);
        const cMesh = makeMesh(`vent_mineral_crystal_${ci + 1}`, facetCrystal, matCrystal);
        cMesh.position.set(cr.x, cr.y - 0.04 * S, cr.z);
        cMesh.rotation.set(cr.rx, ci * 0.9, cr.rz);
        animGroup.add(cMesh);
    }

    // 7. Deep-Sea Geological Survey Brass Marker Stone + 512px Procedural Decal
    const markerStone = markNamedPart(makeMesh(
        'fissure_survey_marker',
        makeRoundedBox(0.56 * S, 0.28 * S, 0.24 * S, 0.03 * S, 2, 2.5, 0.92),
        matObsidian
    ));
    const markerX = L.plinthW * 0.26;
    const markerZ = L.plinthD * 0.38;
    markerStone.position.set(markerX, L.plinthH + 0.10 * S, markerZ);
    markerStone.rotation.set(-0.18, -0.22, 0);
    animGroup.add(markerStone);

    const plaqueFrame = makeMesh(
        'fissure_survey_bezel',
        makeRoundedBox(0.46 * S, 0.20 * S, 0.04 * S, 0.015 * S, 2, 2.5),
        matBrass
    );
    plaqueFrame.position.set(0, 0.01 * S, 0.115 * S);
    markerStone.add(plaqueFrame);

    const surveyDecalMat = makeCanvasDecal('mat_fissure_survey_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2832';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.35)';
        ctx2d.lineWidth = 4;
        for (let r = 44; r <= 120; r += 26) {
            ctx2d.beginPath();
            ctx2d.ellipse(w * 0.78, h * 0.52, r * 0.75, r * 0.45, -0.2, 0, Math.PI * 2);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#F6D37A';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('VENT-07', 38, 108, w * 0.56);
        ctx2d.fillStyle = '#9EE6FF';
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('3240M · 380°C', 38, 168, w * 0.58);
        ctx2d.fillStyle = '#FF7B42';
        ctx2d.fillRect(38, 194, 190, 10);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.24, transparent: false });

    mountSurfaceDecal('fissure_survey_plaque', plaqueFrame, surveyDecalMat, [0.40 * S, 0.16 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: markerStone
    });

    // 8. Standard Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.plinthH + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (ventTopPositions.length > 0) {
        addSocket('vfx_emitter', animGroup, ventTopPositions[0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });
    }

    addAutoCollider([plinth, subPlinth], { name: 'col_fissure_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(leftRidgeGroup, { name: 'col_fissure_ridge_l', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(rightRidgeGroup, { name: 'col_fissure_ridge_r', type: 'box', parentNode: animGroup, layer: 'terrain' });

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