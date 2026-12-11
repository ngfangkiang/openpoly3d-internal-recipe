// Asset: table_coral_shelf | Pack: underwater | OpenPoly3D V1.0 Recipe
// Tiered Acropora table coral shelf with porous limestone plinth, tube sponges, clam pearl, and optional anemone/kelp.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center | Shading: hybrid

export const meta = {
    id: 'table_coral_shelf',
    name: 'Table Coral Shelf',
    pack: 'underwater',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['reef_cover', 'platform_perch', 'bioluminescent_night', 'equippable_sockets'],
    sceneTags: ['coral', 'table_coral', 'reef', 'underwater', 'ocean', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunset_acropora', options: ['sunset_acropora', 'lagoon_teal', 'amethyst_reef'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.24, step: 0.08 },
        tierCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasAnemoneAndKelp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sunset Acropora',
            values: { colorway: 'sunset_acropora', accentColor: '', canopySpread: 1.0, tierCount: 3, hasAnemoneAndKelp: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Reef Outcrop',
            values: { colorway: 'lagoon_teal', accentColor: '', canopySpread: 0.78, tierCount: 2, hasAnemoneAndKelp: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Grand Tiered Shelf',
            values: { colorway: 'amethyst_reef', accentColor: '', canopySpread: 1.24, tierCount: 4, hasAnemoneAndKelp: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Bioluminescent Reef',
            values: { colorway: 'amethyst_reef', accentColor: '#00E5FF', canopySpread: 1.08, tierCount: 3, hasAnemoneAndKelp: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wide Bare Shelf',
            values: { colorway: 'lagoon_teal', accentColor: '#FF9E2C', canopySpread: 1.16, tierCount: 4, hasAnemoneAndKelp: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['brain_coral_mound', 'giant_clam_pearl', 'glowing_sea_anemone', 'stylized_clownfish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeGroup, makeImplicitBlob, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunset_acropora', 'lagoon_teal', 'amethyst_reef'], 'sunset_acropora');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopySpread = clamp(options.canopySpread, 0.78, 1.24, 1.0);
    const tierCount = clampInt(options.tierCount, 2, 4, 3);
    const hasAnemoneAndKelp = options.hasAnemoneAndKelp !== undefined ? Boolean(options.hasAnemoneAndKelp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, canopySpread, tierCount, hasAnemoneAndKelp, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sunset_acropora: {
            coral: '#E86A58',
            rim: '#FFD4B8',
            stem: '#B84A47',
            sponge: '#E39A3B',
            anemone: '#F26B9E',
            kelp: '#2E8B6E',
            rock: '#6E7A85',
            sand: '#DFC79A',
            shell: '#D8C7D6',
            glow: '#00E5FF'
        },
        lagoon_teal: {
            coral: '#2CA89D',
            rim: '#B7F4E8',
            stem: '#217574',
            sponge: '#F08A4B',
            anemone: '#FF7B6B',
            kelp: '#49A35B',
            rock: '#637682',
            sand: '#E4D2A6',
            shell: '#C9DCE0',
            glow: '#5CFFD1'
        },
        amethyst_reef: {
            coral: '#8E5CC4',
            rim: '#E3C7FF',
            stem: '#5C388C',
            sponge: '#D95D89',
            anemone: '#49B8E8',
            kelp: '#3A7D8C',
            rock: '#5D6478',
            sand: '#C9BEAD',
            shell: '#D2CBE3',
            glow: '#FF4FD8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunset_acropora;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        canopySpread,
        tierCount,
        baseRadiusX: 1.08 * S,
        baseRadiusZ: 0.96 * S,
        rockH: 0.44 * S,
        stemBaseY: 0.28 * S,
        stemH: (0.48 + tierCount * 0.17) * S,
        rStemBot: 0.34 * S,
        rStemMid: 0.20 * S,
        rStemTop: 0.36 * S,
        heroPlateR: 0.92 * canopySpread * S,
        plateThick: 0.088 * S,
        bevelSize: 0.024 * S
    });

    const matRock = makeMat('mat_reef_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matSand = makeMat('mat_reef_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.88, metalness: 0.0, microKind: 'stone'
    });
    const matCoral = makeMat('mat_coral_body', 'organic_skin', {
        color: pal.coral, roughness: 0.62, metalness: 0.02, microKind: 'cork', aoMode: 'warm'
    });
    const matCoralRim = makeMat('mat_coral_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.50, metalness: 0.04, microKind: 'cork', aoMode: 'warm'
    });
    const matCoralStem = makeMat('mat_coral_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.68, metalness: 0.02, microKind: 'cork', aoMode: 'warm'
    });
    const matSponge = makeMat('mat_tube_sponge', 'cloth_accent', {
        color: pal.sponge, roughness: 0.58, metalness: 0.02, microKind: 'cork', aoMode: 'warm'
    });
    const matAnemone = makeMat('mat_sea_anemone', 'cloth_accent', {
        color: pal.anemone, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matKelp = makeMat('mat_reef_kelp', 'primary_surface', {
        color: pal.kelp, roughness: 0.48, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matShell = makeMat('mat_clam_shell', 'metal_hardware', {
        color: pal.shell, roughness: 0.28, metalness: 0.36, hdrMetalness: 0.68
    });
    const matPearl = makeMat('mat_pearl_gloss', 'glass_clear', {
        color: '#FFF9F0', roughness: 0.10, metalness: 0.18
    });
    const matGlow = makeMat('mat_coral_glow', 'emissive_core', {
        color: glowHex, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.85, 1.15] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunset_acropora;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_reef_rock) matByName.mat_reef_rock.color.set(p.rock);
        if (matByName.mat_reef_sand) matByName.mat_reef_sand.color.set(p.sand);
        if (matByName.mat_coral_body) matByName.mat_coral_body.color.set(p.coral);
        if (matByName.mat_coral_rim) matByName.mat_coral_rim.color.set(p.rim);
        if (matByName.mat_coral_stem) matByName.mat_coral_stem.color.set(p.stem);
        if (matByName.mat_tube_sponge) matByName.mat_tube_sponge.color.set(p.sponge);
        if (matByName.mat_sea_anemone) matByName.mat_sea_anemone.color.set(p.anemone);
        if (matByName.mat_reef_kelp) matByName.mat_reef_kelp.color.set(p.kelp);
        if (matByName.mat_clam_shell) matByName.mat_clam_shell.color.set(p.shell);
        if (matByName.mat_coral_glow) {
            matByName.mat_coral_glow.color.set(g);
            setDayEmissive(matByName.mat_coral_glow, g, 0.18);
            setNightEmissive(matByName.mat_coral_glow, g, 1.45);
        }
    });

    function makeScallopedPoints(rx, rz, lobes, lobeAmp, phase, count) {
        const pts = [];
        for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2;
            const wave = 1 + lobeAmp * Math.sin(a * lobes + phase) + (lobeAmp * 0.45) * Math.cos(a * (lobes - 2) - phase * 0.6);
            pts.push([Math.cos(a) * rx * wave, Math.sin(a) * rz * wave]);
        }
        return pts;
    }

    const baseGroup = makeGroup('reef_base_group');
    animGroup.add(baseGroup);

    const sandGeo = makeSmoothBlob(1.0, {
        wSeg: lodSeg(18, 12), hSeg: lodSeg(10, 8), amp: 0.055, freq: 2.6,
        scaleX: L.baseRadiusX * 1.12, scaleY: 0.14 * S, scaleZ: L.baseRadiusZ * 1.12, seed: 17
    });
    const sandBed = markNamedPart(makeMesh('reef_sand_bed', sandGeo, matSand));
    sandBed.position.set(0, 0.11 * S, 0);
    baseGroup.add(sandBed);

    const rockImplicitGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.22 * S, 0], rx: 0.84 * S, ry: 0.26 * S, rz: 0.74 * S },
        { op: 'add', pos: [0.46 * S, 0.18 * S, -0.22 * S], rx: 0.44 * S, ry: 0.24 * S, rz: 0.42 * S },
        { op: 'add', pos: [-0.48 * S, 0.16 * S, 0.18 * S], rx: 0.42 * S, ry: 0.20 * S, rz: 0.38 * S },
        { op: 'add', pos: [0.12 * S, 0.20 * S, 0.44 * S], rx: 0.46 * S, ry: 0.18 * S, rz: 0.32 * S },
        { op: 'sub', pos: [-0.28 * S, 0.18 * S, 0.48 * S], r: 0.20 * S },
        { op: 'sub', pos: [0.56 * S, 0.24 * S, 0.22 * S], r: 0.17 * S },
        { op: 'sub', pos: [-0.36 * S, 0.26 * S, -0.46 * S], r: 0.19 * S }
    ], { resolution: lodSeg(18, 14), blend: 0.16 * S, noiseAmp: 0.025 * S, noiseFreq: 3.4, creaseAO: 0.26, seed: 41 });
    const rockBase = markNamedPart(makeMesh('reef_limestone_base', rockImplicitGeo, matRock));
    rockBase.position.set(0, 0.04 * S, 0);
    baseGroup.add(rockBase);

    const accentRocks = [
        [-0.78 * S, 0.14 * S, -0.26 * S, 0.22 * S, 0.15 * S, 0.19 * S, 0.22],
        [0.74 * S, 0.13 * S, 0.32 * S, 0.19 * S, 0.13 * S, 0.17 * S, -0.35],
        [-0.14 * S, 0.12 * S, -0.72 * S, 0.24 * S, 0.14 * S, 0.18 * S, 0.48]
    ];
    for (const [idx, cfg] of accentRocks.entries()) {
        const bGeo = makeFaceted(makeSmoothBlob(1.0, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.4, scaleX: cfg[3], scaleY: cfg[4], scaleZ: cfg[5], seed: 70 + idx * 13
        }));
        const boulder = makeMesh(`reef_boulder_${idx + 1}`, bakeConvexEdgeHighlight(bGeo, 0.08), matRock);
        boulder.position.set(cfg[0], cfg[1], cfg[2]);
        boulder.rotation.set((rand() - 0.5) * 0.1, cfg[6], (rand() - 0.5) * 0.1);
        baseGroup.add(boulder);
    }

    const barnacleGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.062 * S, 0.03 * S], [0.044 * S, 0.065 * S],
        [0.028 * S, 0.072 * S], [0.018 * S, 0.045 * S], [0, 0.042 * S]
    ], lodSeg(10, 8));
    for (const [bi, bx, by, bz, bs] of [
        [1, -0.58 * S, 0.22 * S, 0.34 * S, 1.0],
        [2, -0.49 * S, 0.24 * S, 0.42 * S, 0.78],
        [3, 0.62 * S, 0.22 * S, -0.42 * S, 0.92]
    ]) {
        const b = makeMesh(`reef_barnacle_${bi}`, barnacleGeo, matShell);
        b.position.set(bx, by, bz);
        b.scale.setScalar(bs);
        b.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI * 2, (rand() - 0.5) * 0.18);
        baseGroup.add(b);
    }
    barnacleGeo.dispose();

    const canopyGroup = makeGroup('coral_canopy_group');
    animGroup.add(canopyGroup);

    const stemPts = [
        [0, 0],
        [L.rStemBot * 1.15, 0],
        [L.rStemBot, L.stemH * 0.14],
        [L.rStemMid * 1.08, L.stemH * 0.36],
        [L.rStemMid, L.stemH * 0.56],
        [L.rStemTop * 0.82, L.stemH * 0.80],
        [L.rStemTop, L.stemH * 0.96],
        [0, L.stemH]
    ];
    const stemMesh = markNamedPart(makeMesh('coral_pedestal_trunk', makeLatheProfile(stemPts, lodSeg(16, 12)), matCoralStem));
    stemMesh.position.set(-0.04 * S, L.stemBaseY, -0.02 * S);
    canopyGroup.add(stemMesh);

    for (let r = 0; r < 4; r++) {
        const ang = r * (Math.PI * 0.5) + 0.38;
        const p0 = [-0.04 * S + Math.cos(ang) * 0.14 * S, L.stemBaseY + L.stemH * 0.44, -0.02 * S + Math.sin(ang) * 0.14 * S];
        const p1 = [-0.04 * S + Math.cos(ang) * 0.34 * S, L.stemBaseY + L.stemH * 0.18, -0.02 * S + Math.sin(ang) * 0.34 * S];
        const p2 = [-0.04 * S + Math.cos(ang) * 0.48 * S, L.stemBaseY - 0.06 * S, -0.02 * S + Math.sin(ang) * 0.48 * S];
        const rootGeo = makeTaperedTube([p0, p1, p2], [0.065 * S, 0.088 * S, 0.11 * S], lodSeg(8, 6), lodSeg(8, 6));
        canopyGroup.add(makeMesh(`coral_buttress_root_${r + 1}`, rootGeo, matCoralStem));
    }

    const tierConfigs = [
        { ox: -0.34 * S, oz: 0.24 * S, yFrac: 0.48, rx: L.heroPlateR * 0.62, rz: L.heroPlateR * 0.52, lobes: 7, phase: 0.4, tiltX: 0.05, tiltZ: 0.06 },
        { ox: 0.36 * S, oz: -0.18 * S, yFrac: 0.72, rx: L.heroPlateR * 0.76, rz: L.heroPlateR * 0.64, lobes: 8, phase: 1.5, tiltX: -0.04, tiltZ: -0.05 },
        { ox: -0.05 * S, oz: 0.02 * S, yFrac: 0.98, rx: L.heroPlateR * 1.0, rz: L.heroPlateR * 0.86, lobes: 9, phase: 2.3, tiltX: 0.03, tiltZ: -0.03 },
        { ox: -0.38 * S, oz: -0.32 * S, yFrac: 0.86, rx: L.heroPlateR * 0.56, rz: L.heroPlateR * 0.48, lobes: 7, phase: 3.1, tiltX: -0.06, tiltZ: 0.05 }
    ];
    const activeTiers = tierConfigs.slice(0, tierCount);
    const polypGeo = makeSmoothBlob(0.036 * S, { wSeg: 7, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 });
    const glowBudGeo = makeSmoothBlob(0.022 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0 });

    let heroTopPlate = null;
    let heroTopY = L.stemBaseY + L.stemH;
    let heroTopPos = [0, heroTopY, 0];
    const secondarySockets = [];

    for (const [ti, cfg] of activeTiers.entries()) {
        const plateY = L.stemBaseY + L.stemH * cfg.yFrac;
        const rimPts = makeScallopedPoints(cfg.rx, cfg.rz, cfg.lobes, 0.085, cfg.phase, lodSeg(24, 18));
        const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimPts, L.plateThick * 0.72, L.bevelSize, {
            axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 2, smoothBevel: true
        }), 0.06);
        const plateRim = markNamedPart(makeMesh(`coral_plate_rim_${ti + 1}`, rimGeo, matCoralRim));
        plateRim.position.set(cfg.ox, plateY, cfg.oz);
        plateRim.rotation.set(cfg.tiltX, cfg.phase * 0.25, cfg.tiltZ);
        canopyGroup.add(plateRim);

        const bodyPts = makeScallopedPoints(cfg.rx * 0.89, cfg.rz * 0.89, cfg.lobes, 0.07, cfg.phase + 0.2, lodSeg(22, 16));
        const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.plateThick * 0.68, L.bevelSize * 0.85, {
            axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2, smoothBevel: true
        }), 0.05);
        const plateBody = markNamedPart(makeMesh(`coral_plate_body_${ti + 1}`, bodyGeo, matCoral));
        plateBody.position.set(cfg.ox, plateY + L.plateThick * 0.24, cfg.oz);
        plateBody.rotation.set(cfg.tiltX, cfg.phase * 0.25, cfg.tiltZ);
        canopyGroup.add(plateBody);

        const terracePts = makeScallopedPoints(cfg.rx * 0.56, cfg.rz * 0.56, cfg.lobes - 2, 0.06, cfg.phase + 0.8, lodSeg(16, 12));
        const terraceGeo = makeBeveledExtrude(terracePts, L.plateThick * 0.42, L.bevelSize * 0.6, {
            axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 1, smoothBevel: true
        });
        const terrace = makeMesh(`coral_plate_terrace_${ti + 1}`, terraceGeo, matCoralRim);
        terrace.position.set(cfg.ox + (ti % 2 === 0 ? 0.04 : -0.04) * S, plateY + L.plateThick * 0.56, cfg.oz);
        terrace.rotation.set(cfg.tiltX, cfg.phase * 0.25, cfg.tiltZ);
        canopyGroup.add(terrace);

        const strutStart = [-0.04 * S, Math.max(L.stemBaseY + 0.08 * S, plateY - 0.22 * S), -0.02 * S];
        const strutMid = [cfg.ox * 0.55, plateY - 0.09 * S, cfg.oz * 0.55];
        const strutEnd = [cfg.ox, plateY + 0.01 * S, cfg.oz];
        const branchGeo = makeTaperedTube([strutStart, strutMid, strutEnd], [0.11 * S, 0.095 * S, 0.13 * S], lodSeg(8, 6), lodSeg(8, 6));
        canopyGroup.add(makeMesh(`coral_branch_arm_${ti + 1}`, branchGeo, matCoralStem));

        for (let k = 0; k < 3; k++) {
            const ra = (k / 3) * Math.PI * 2 + cfg.phase;
            const ribEnd = [cfg.ox + Math.cos(ra) * cfg.rx * 0.68, plateY - 0.005 * S, cfg.oz + Math.sin(ra) * cfg.rz * 0.68];
            const ribGeo = makeTaperedTube([
                [cfg.ox, plateY - 0.06 * S, cfg.oz],
                [cfg.ox + Math.cos(ra) * cfg.rx * 0.34, plateY - 0.03 * S, cfg.oz + Math.sin(ra) * cfg.rz * 0.34],
                ribEnd
            ], [0.05 * S, 0.036 * S, 0.02 * S], lodSeg(6, 5), lodSeg(6, 5));
            canopyGroup.add(makeMesh(`coral_under_rib_${ti + 1}_${k + 1}`, ribGeo, matCoralStem));
        }

        const budCount = ti === 2 ? 6 : 4;
        for (let b = 0; b < budCount; b++) {
            const ba = (b / budCount) * Math.PI * 2 + cfg.phase * 0.7;
            const br = 0.58 + (b % 2) * 0.18;
            const px = cfg.ox + Math.cos(ba) * cfg.rx * br;
            const pz = cfg.oz + Math.sin(ba) * cfg.rz * br;
            const py = plateY + L.plateThick * 0.88;
            const polyp = makeMesh(`coral_polyp_${ti + 1}_${b + 1}`, polypGeo, b % 2 === 0 ? matCoralRim : matCoral);
            polyp.position.set(px, py, pz);
            canopyGroup.add(polyp);
            if (b % 2 === 0) {
                const bud = makeMesh(`coral_glow_tip_${ti + 1}_${b + 1}`, glowBudGeo, matGlow, false);
                bud.position.set(px, py + 0.024 * S, pz);
                canopyGroup.add(bud);
            }
        }

        const topSurfaceY = plateY + L.plateThick * 0.96;
        if (!heroTopPlate || cfg.rx >= L.heroPlateR * 0.95 || topSurfaceY > heroTopY) {
            heroTopPlate = plateBody;
            heroTopY = topSurfaceY;
            heroTopPos = [cfg.ox, topSurfaceY, cfg.oz];
        }
        if (ti < 2) {
            secondarySockets.push([cfg.ox, topSurfaceY, cfg.oz]);
        }
    }
    polypGeo.dispose();
    glowBudGeo.dispose();

    const polypDecalMat = makeCanvasDecal('mat_coral_polyp_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
        ctx2d.clearRect(0, 0, w, h);
        const grad = ctx2d.createRadialGradient(cx, cy, rMax * 0.12, cx, cy, rMax);
        grad.addColorStop(0, 'rgba(255, 244, 232, 0.34)');
        grad.addColorStop(0.68, 'rgba(255, 212, 184, 0.16)');
        grad.addColorStop(1, 'rgba(255, 212, 184, 0.0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.strokeStyle = 'rgba(255, 246, 236, 0.38)';
        ctx2d.lineWidth = 4;
        for (const frac of [0.30, 0.52, 0.74, 0.88]) {
            ctx2d.beginPath();
            for (let i = 0; i <= 48; i++) {
                const a = (i / 48) * Math.PI * 2;
                const rr = rMax * frac * (1 + 0.04 * Math.sin(a * 9));
                const x = cx + Math.cos(a) * rr;
                const y = cy + Math.sin(a) * rr;
                if (i === 0) ctx2d.moveTo(x, y);
                else ctx2d.lineTo(x, y);
            }
            ctx2d.closePath();
            ctx2d.stroke();
        }
        ctx2d.fillStyle = 'rgba(255, 250, 242, 0.52)';
        for (let ring = 1; ring <= 3; ring++) {
            const dots = ring * 10;
            const rr = rMax * (0.24 + ring * 0.21);
            for (let d = 0; d < dots; d++) {
                const a = (d / dots) * Math.PI * 2 + ring * 0.35;
                ctx2d.beginPath();
                ctx2d.arc(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 4.5, 0, Math.PI * 2);
                ctx2d.fill();
            }
        }
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.48, metalness: 0.02 });

    if (heroTopPlate) {
        const decalD = Math.min(L.heroPlateR * 1.15, 1.05 * S);
        mountSurfaceDecal('coral_top_rosette_decal', heroTopPlate, polypDecalMat, [decalD, decalD], {
            face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, conformToSurface: 'auto', parent: canopyGroup
        });
    }

    const spongeConfigs = [
        { x: 0.56 * S, y: 0.24 * S, z: -0.26 * S, h: 0.44 * S, rTube: 0.092 * S, tiltX: -0.14, tiltZ: -0.18 },
        { x: 0.68 * S, y: 0.20 * S, z: -0.12 * S, h: 0.34 * S, rTube: 0.074 * S, tiltX: 0.10, tiltZ: -0.24 },
        { x: 0.46 * S, y: 0.22 * S, z: -0.38 * S, h: 0.28 * S, rTube: 0.068 * S, tiltX: -0.22, tiltZ: -0.08 }
    ];
    for (const [si, sc] of spongeConfigs.entries()) {
        const sPts = [
            [0, 0],
            [sc.rTube * 1.18, 0],
            [sc.rTube * 0.96, sc.h * 0.32],
            [sc.rTube * 1.04, sc.h * 0.72],
            [sc.rTube * 0.92, sc.h * 0.96],
            [sc.rTube * 0.62, sc.h],
            [sc.rTube * 0.52, sc.h * 0.78],
            [0, sc.h * 0.76]
        ];
        const sp = markNamedPart(makeMesh(`tube_sponge_${si + 1}`, makeLatheProfile(sPts, lodSeg(12, 10)), matSponge));
        sp.position.set(sc.x, sc.y, sc.z);
        sp.rotation.set(sc.tiltX, si * 0.8, sc.tiltZ);
        baseGroup.add(sp);

        const glowCore = makeMesh(`tube_sponge_glow_${si + 1}`, makeSmoothBlob(sc.rTube * 0.44, {
            wSeg: 7, hSeg: 6, amp: 0.06, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0
        }), matGlow, false);
        glowCore.position.set(0, sc.h * 0.84, 0);
        sp.add(glowCore);
    }

    const clamGroup = makeGroup('reef_giant_clam');
    clamGroup.position.set(0.32 * S, 0.27 * S, 0.44 * S);
    clamGroup.rotation.y = 0.42;
    baseGroup.add(clamGroup);

    const clamPts = makeScallopedPoints(0.18 * S, 0.14 * S, 6, 0.10, 0.2, 16);
    const clamShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clamPts, 0.055 * S, 0.016 * S, {
        axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2, smoothBevel: true
    }), 0.08);
    const clamBot = markNamedPart(makeMesh('clam_shell_lower', clamShellGeo, matShell));
    clamBot.position.set(0, 0, 0);
    const clamTop = markNamedPart(makeMesh('clam_shell_upper', clamShellGeo, matShell));
    clamTop.position.set(0, 0.075 * S, -0.055 * S);
    clamTop.rotation.x = -0.58;
    const clamPearl = markNamedPart(makeMesh('clam_pearl', makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matPearl));
    clamPearl.position.set(0, 0.068 * S, 0.015 * S);
    clamGroup.add(clamBot, clamTop, clamPearl);
    clamShellGeo.dispose();

    if (hasAnemoneAndKelp) {
        const anemGroup = makeGroup('sea_anemone_cluster');
        anemGroup.position.set(-0.52 * S, 0.24 * S, 0.18 * S);
        baseGroup.add(anemGroup);

        const anemBase = markNamedPart(makeMesh('anemone_stalk', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.18 * S, 0.06 * S], [0.14 * S, 0.12 * S], [0, 0.13 * S]
        ], lodSeg(12, 10)), matAnemone));
        anemGroup.add(anemBase);

        const tentacleCount = 8;
        const tipGeo = makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 5, amp: 0.05 });
        for (let t = 0; t < tentacleCount; t++) {
            const ta = (t / tentacleCount) * Math.PI * 2 + 0.25;
            const reach = (0.14 + (t % 2) * 0.05) * S;
            const hTent = (0.19 + (t % 3) * 0.04) * S;
            const p0 = [Math.cos(ta) * 0.06 * S, 0.09 * S, Math.sin(ta) * 0.06 * S];
            const p1 = [Math.cos(ta) * reach * 0.72, hTent * 0.78, Math.sin(ta) * reach * 0.72];
            const p2 = [Math.cos(ta) * reach, hTent, Math.sin(ta) * reach];
            const tGeo = makeTaperedTube([p0, p1, p2], [0.028 * S, 0.022 * S, 0.018 * S], lodSeg(7, 5), lodSeg(6, 5));
            anemGroup.add(makeMesh(`anemone_tentacle_${t + 1}`, tGeo, matAnemone));
            if (t % 2 === 0) {
                const tip = makeMesh(`anemone_glow_tip_${t + 1}`, tipGeo, matGlow, false);
                tip.position.set(p2[0], p2[1], p2[2]);
                anemGroup.add(tip);
            }
        }
        tipGeo.dispose();

        const kelpAnchors = [
            { x: -0.46 * S, z: -0.46 * S, h: 1.02 * S, bendX: -0.18 * S, bendZ: -0.14 * S, w: 0.072 * S },
            { x: -0.32 * S, z: -0.54 * S, h: 0.84 * S, bendX: -0.10 * S, bendZ: -0.20 * S, w: 0.062 * S },
            { x: -0.56 * S, z: -0.34 * S, h: 0.72 * S, bendX: -0.22 * S, bendZ: -0.06 * S, w: 0.056 * S }
        ];
        for (const [ki, ka] of kelpAnchors.entries()) {
            const kPts = [
                [ka.x, 0.16 * S, ka.z],
                [ka.x + ka.bendX * 0.35, 0.16 * S + ka.h * 0.34, ka.z + ka.bendZ * 0.35],
                [ka.x + ka.bendX * 0.92, 0.16 * S + ka.h * 0.68, ka.z + ka.bendZ * 0.65],
                [ka.x + ka.bendX * 0.64, 0.16 * S + ka.h, ka.z + ka.bendZ * 1.05]
            ];
            const kGeo = makeTaperedTube(kPts, [ka.w * 0.55, ka.w, ka.w * 0.82, ka.w * 0.22], lodSeg(12, 8), lodSeg(6, 5), {
                profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
            });
            baseGroup.add(markNamedPart(makeMesh(`reef_kelp_frond_${ki + 1}`, kGeo, matKelp)));
        }
    }

    addSocket('front_entry', animGroup, [0, 0.24 * S, L.baseRadiusZ * 0.92], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, heroTopPos, [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    for (const [idx, sPos] of secondarySockets.entries()) {
        addSocket(`shelf_slot_${idx + 1}`, animGroup, sPos, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addAutoCollider(baseGroup, { name: 'col_reef_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(canopyGroup, { name: 'col_coral_canopy', type: 'box', parentNode: animGroup, layer: 'foliage' });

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