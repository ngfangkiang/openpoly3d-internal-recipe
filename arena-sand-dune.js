// Asset: arena_sand_dune | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi sunken desert combat arena framed by crescent dunes, eroded sandstone pillars, archway & braziers.

export const meta = {
    id: 'arena_sand_dune',
    name: 'Arena Sand Dune',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_arena', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['arena', 'sand', 'dune', 'desert', 'terrain', 'ruins', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_sahara', options: ['golden_sahara', 'crimson_canyon', 'moonlit_oasis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        duneHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.3, step: 0.15 },
        hasRuinedArch: { type: 'boolean', group: 'structure', default: true },
        hasArenaProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Sahara Arena', values: { colorway: 'golden_sahara', accentColor: '', duneHeight: 1.0, hasRuinedArch: true, hasArenaProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Dune Pit', values: { colorway: 'golden_sahara', accentColor: '', duneHeight: 0.7, hasRuinedArch: false, hasArenaProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Canyon Colosseum', values: { colorway: 'crimson_canyon', accentColor: '', duneHeight: 1.3, hasRuinedArch: true, hasArenaProps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Torchlit Oasis Arena', values: { colorway: 'moonlit_oasis', accentColor: '#FF9E2C', duneHeight: 1.0, hasRuinedArch: true, hasArenaProps: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Banner Ring', values: { colorway: 'crimson_canyon', accentColor: '#00E5FF', duneHeight: 1.15, hasRuinedArch: false, hasArenaProps: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_sandstone_obelisk', 'arid_oasis_palm_cluster', 'bazaar_spice_tent', 'ancient_scarab_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeImplicitBlob, makeFaceted, makeSubdividedSheet, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_sahara', 'crimson_canyon', 'moonlit_oasis'], 'golden_sahara');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const duneHeight = clamp(options.duneHeight, 0.7, 1.3, 1.0);
    const hasRuinedArch = options.hasRuinedArch !== undefined ? Boolean(options.hasRuinedArch) : true;
    const hasArenaProps = options.hasArenaProps !== undefined ? Boolean(options.hasArenaProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, duneHeight, hasRuinedArch, hasArenaProps, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_sahara: { sand: '#E4C386', sandDark: '#C99F5E', stone: '#B68957', stoneTrim: '#D3AA74', cloth: '#C93B4B', cactus: '#4E8E49', terra: '#BA5C3B', glow: '#FF9E2C' },
        crimson_canyon: { sand: '#D99966', sandDark: '#B87246', stone: '#9E5A3C', stoneTrim: '#C7815A', cloth: '#2F6FD6', cactus: '#5A8742', terra: '#8F422B', glow: '#FF7B29' },
        moonlit_oasis: { sand: '#D5C5A3', sandDark: '#A89778', stone: '#7E828E', stoneTrim: '#A4A9B5', cloth: '#2B8A7E', cactus: '#3B7A58', terra: '#9A634C', glow: '#FFAE38' }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_sahara;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = 6.2 * S;
    const plinthH = 0.34 * S;
    const plinthD = 5.8 * S;
    const pitFloorY = plinthH + 0.04 * S;
    const rPit = 1.65 * S;
    const rCenter = 0.92 * S;
    const centerTopY = pitFloorY + 0.09 * S;
    const archZ = -1.92 * S;
    const archH = (1.95 + 0.35 * duneHeight) * S;
    const archTopY = pitFloorY + archH + 0.36 * S;
    const backDuneTopY = pitFloorY + 1.05 * duneHeight * S;

    const L = strictLayout({
        S, duneHeight, hasRuinedArch, hasArenaProps,
        plinthW, plinthH, plinthD, pitFloorY,
        rPit, rCenter, centerTopY,
        rPillar: 0.24 * S,
        pillarH: (1.28 + 0.28 * duneHeight) * S,
        archZ, archSpan: 1.56 * S, archH, archTopY, backDuneTopY,
        rBrazier: 0.28 * S
    });

    const matSand = makeMat('mat_dune_sand', 'primary_surface', { color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matSandDark = makeMat('mat_dune_sand_dark', 'secondary_trim', { color: pal.sandDark, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_sandstone', 'stone_mineral', { color: pal.stone, roughness: 0.84, metalness: 0.02, microKind: 'stone' });
    const matStoneTrim = makeMat('mat_sandstone_trim', 'stone_mineral', { color: pal.stoneTrim, roughness: 0.78, metalness: 0.04, microKind: 'stone' });
    const matWood = makeMat('mat_arena_wood', 'wood_natural', { color: '#7A5230', roughness: 0.72, metalness: 0.02 });
    const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matCactus = makeMat('mat_desert_cactus', 'organic_skin', { color: pal.cactus, roughness: 0.56, metalness: 0.02 });
    const matTerra = makeMat('mat_terracotta', 'primary_surface', { color: pal.terra, roughness: 0.46, metalness: 0.04 });
    const matBronze = makeMat('mat_arena_bronze', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_brazier_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_sahara;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dune_sand) matByName.mat_dune_sand.color.set(p.sand);
        if (matByName.mat_dune_sand_dark) matByName.mat_dune_sand_dark.color.set(p.sandDark);
        if (matByName.mat_sandstone) matByName.mat_sandstone.color.set(p.stone);
        if (matByName.mat_sandstone_trim) matByName.mat_sandstone_trim.color.set(p.stoneTrim);
        if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(p.cloth);
        if (matByName.mat_desert_cactus) matByName.mat_desert_cactus.color.set(p.cactus);
        if (matByName.mat_terracotta) matByName.mat_terracotta.color.set(p.terra);
        if (matByName.mat_brazier_ember) {
            matByName.mat_brazier_ember.color.set(g);
            setDayEmissive(matByName.mat_brazier_ember, g, 0.26);
            setNightEmissive(matByName.mat_brazier_ember, g, 1.55);
        }
    });

    // Primary: Diorama Sandstone Plinth & Sunken Arena Floor
    const plinth = markNamedPart(makeMesh('arena_base_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.35, 0.96), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const sandBed = markNamedPart(makeMesh('arena_sand_bed', makeRoundedBox(L.plinthW - 0.16 * S, 0.14 * S, L.plinthD - 0.16 * S, 0.06 * S, 2, 2.4), matSandDark));
    sandBed.position.set(0, L.plinthH + 0.01 * S, 0);
    animGroup.add(sandBed);

    const pitFloorGeo = makeLatheProfile([
        [0, 0], [L.rPit * 1.18, 0], [L.rPit * 1.12, 0.05 * S], [L.rPit * 0.96, 0.03 * S], [0, 0.02 * S]
    ], 24);
    const pitFloor = markNamedPart(makeMesh('arena_sand_pit', pitFloorGeo, matSand));
    pitFloor.position.set(0, L.pitFloorY - 0.02 * S, 0.12 * S);
    animGroup.add(pitFloor);

    // Center Carved Medallion Slab + Sunburst Decal
    const centerRingGeo = makeLatheProfile([
        [0, 0], [L.rCenter + 0.18 * S, 0], [L.rCenter + 0.14 * S, 0.06 * S], [L.rCenter - 0.04 * S, 0.06 * S], [0, 0.05 * S]
    ], 24);
    const centerRing = makeMesh('arena_center_ring', centerRingGeo, matStone);
    centerRing.position.set(0, L.pitFloorY, 0.12 * S);
    animGroup.add(centerRing);

    const centerSlabGeo = makeLatheProfile([
        [0, 0], [L.rCenter, 0], [L.rCenter * 0.96, 0.09 * S], [0, 0.09 * S]
    ], 24);
    const centerSlab = markNamedPart(makeMesh('arena_center_slab', centerSlabGeo, matStoneTrim));
    centerSlab.position.set(0, L.pitFloorY, 0.12 * S);
    animGroup.add(centerSlab);

    const sunburstMat = makeCanvasDecal('mat_arena_sunburst', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.stoneTrim, primaryColor: '#D4A24C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.42, metalness: 0.18, clipCircle: true });
    mountSurfaceDecal('arena_center_medallion', centerSlab, sunburstMat, [L.rCenter * 1.62, L.rCenter * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // Primary: Sweeping Crescent Sand Dunes Around the Arena Perimeter
    const duneSpecs = [
        ['dune_crest_back', 0.0 * S, -1.96 * S, 1.05 * S, 1.85, 0.92 * L.duneHeight, 0.72, 0.06, 11],
        ['dune_ridge_nw', -1.85 * S, -1.48 * S, 0.96 * S, 1.32, 0.98 * L.duneHeight, 0.95, 0.34, 23],
        ['dune_ridge_ne', 1.88 * S, -1.42 * S, 0.94 * S, 1.28, 0.88 * L.duneHeight, 0.96, -0.30, 37],
        ['dune_flank_w', -2.28 * S, 0.08 * S, 0.88 * S, 0.82, 0.86 * L.duneHeight, 1.48, 0.12, 41],
        ['dune_flank_e', 2.24 * S, 0.16 * S, 0.86 * S, 0.84, 0.80 * L.duneHeight, 1.44, -0.14, 53],
        ['dune_drift_sw', -1.78 * S, 1.62 * S, 0.74 * S, 1.25, 0.64 * L.duneHeight, 0.85, -0.42, 67],
        ['dune_drift_se', 1.82 * S, 1.56 * S, 0.72 * S, 1.22, 0.60 * L.duneHeight, 0.88, 0.40, 79]
    ];
    for (const [dName, dx, dz, rad, sx, sy, sz, rotY, dSeed] of duneSpecs) {
        const dGeo = makeSmoothBlob(rad, { wSeg: 16, hSeg: 10, amp: 0.09, freq: 1.9, scaleX: sx, scaleY: sy, scaleZ: sz, seed: dSeed });
        const dune = markNamedPart(makeMesh(dName, dGeo, dSeed % 2 === 0 ? matSandDark : matSand));
        dune.position.set(dx, L.pitFloorY + rad * sy * 0.32, dz);
        dune.rotation.y = rotY;
        animGroup.add(dune);
    }

    // Secondary: Eroded Sandstone Outcrops (Implicit Blob + Faceted Chisel)
    const rockConfigs = [
        { name: 'rock_outcrop_w', pos: [-2.12 * S, L.pitFloorY + 0.38 * L.duneHeight * S, -0.78 * S], rotY: 0.4, seed: 101, scale: 1.0 },
        { name: 'rock_outcrop_e', pos: [2.16 * S, L.pitFloorY + 0.32 * L.duneHeight * S, 1.02 * S], rotY: -0.6, seed: 202, scale: 0.85 },
        { name: 'rock_outcrop_back', pos: [1.46 * S, L.pitFloorY + 0.36 * L.duneHeight * S, -1.96 * S], rotY: 1.1, seed: 303, scale: 0.78 }
    ];
    for (const rc of rockConfigs) {
        const rs = rc.scale * S;
        const rawRock = makeImplicitBlob([
            { op: 'add', pos: [0, 0.10 * rs, 0], r: 0.42 * rs },
            { op: 'add', pos: [0.24 * rs, 0.34 * rs, -0.06 * rs], r: 0.28 * rs },
            { op: 'add', pos: [-0.22 * rs, 0.02 * rs, 0.14 * rs], r: 0.26 * rs },
            { op: 'sub', pos: [0.16 * rs, 0.16 * rs, 0.28 * rs], r: 0.18 * rs }
        ], { resolution: 16, blend: 0.26, noiseAmp: 0.025, noiseFreq: 2.2, seed: rc.seed });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock));
        const rock = markNamedPart(makeMesh(rc.name, rockGeo, matStone));
        rock.position.set(rc.pos[0], rc.pos[1], rc.pos[2]);
        rock.rotation.set((rand() - 0.5) * 0.06, rc.rotY, (rand() - 0.5) * 0.06);
        animGroup.add(rock);
    }

    // Secondary: Four Weathered Perimeter Arena Pillars (Asymmetric Broken NW Pillar)
    const pillarBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, 0.24 * S, 0.60 * S, 0.04 * S, 2, 2.45));
    const pillarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.18 * S, 0.56 * S, 0.04 * S, 2, 2.45));
    const pillarRingGeo = makeRoundedBox(0.46 * S, 0.08 * S, 0.46 * S, 0.02 * S, 1, 2.5);
    const pillarCoords = [
        { tag: 'fl', x: -1.52 * S, z: 1.38 * S, hMul: 0.92, broken: false },
        { tag: 'fr', x: 1.52 * S, z: 1.38 * S, hMul: 0.96, broken: false },
        { tag: 'bl', x: -1.78 * S, z: -0.96 * S, hMul: 0.62, broken: true },
        { tag: 'br', x: 1.78 * S, z: -0.96 * S, hMul: 1.06, broken: false }
    ];
    for (const pc of pillarCoords) {
        const pH = L.pillarH * pc.hMul;
        const pBaseY = L.pitFloorY + 0.02 * S;
        const pBase = makeMesh(`arena_pillar_base_${pc.tag}`, pillarBaseGeo, matStone);
        pBase.position.set(pc.x, pBaseY + 0.10 * S, pc.z);
        const shaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 2, pH, L.rPillar * 2, 0.04 * S, 2, 2.45, 0.86));
        const shaft = markNamedPart(makeMesh(`arena_pillar_shaft_${pc.tag}`, shaftGeo, matStoneTrim));
        shaft.position.set(pc.x, pBaseY + 0.18 * S + pH * 0.5, pc.z);
        shaft.rotation.z = pc.broken ? 0.06 : (rand() - 0.5) * 0.04;
        const band = makeMesh(`arena_pillar_band_${pc.tag}`, pillarRingGeo, matBronze);
        band.position.set(pc.x, pBaseY + 0.18 * S + pH * 0.56, pc.z);
        animGroup.add(pBase, shaft, band);
        if (!pc.broken) {
            const cap = makeMesh(`arena_pillar_cap_${pc.tag}`, pillarCapGeo, matStone);
            cap.position.set(pc.x, pBaseY + 0.18 * S + pH + 0.07 * S, pc.z);
            animGroup.add(cap);
        }
    }
    pillarBaseGeo.dispose(); pillarCapGeo.dispose(); pillarRingGeo.dispose();

    // Tertiary: Entry Stepping Stones
    const stepGeo = makeRoundedBox(0.76 * S, 0.10 * S, 0.42 * S, 0.03 * S, 2, 2.4);
    for (const [si, sx, sz, sRot] of [
        [1, -0.06 * S, 1.56 * S, 0.04],
        [2, 0.08 * S, 2.08 * S, -0.05],
        [3, -0.04 * S, 2.54 * S, 0.03]
    ]) {
        const st = makeMesh(`arena_step_stone_${si}`, stepGeo, matStoneTrim);
        st.position.set(sx, L.pitFloorY + 0.02 * S, sz);
        st.rotation.y = sRot;
        animGroup.add(st);
    }
    stepGeo.dispose();

    // Tertiary: Chunky Vinyl Saguaro & Barrel Cactus Cluster (Hero Asymmetry on East Flank)
    const cacX = 2.08 * S, cacZ = 0.44 * S, cacBaseY = L.pitFloorY + 0.36 * L.duneHeight * S;
    const cacTrunkGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0.02 * S], [0.19 * S, 0.32 * S], [0.18 * S, 0.92 * S], [0.13 * S, 1.08 * S], [0, 1.12 * S]
    ], 12);
    const cacTrunk = markNamedPart(makeMesh('desert_cactus_main', cacTrunkGeo, matCactus));
    cacTrunk.position.set(cacX, cacBaseY, cacZ);
    const cacArmGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0.02 * S], [0.12 * S, 0.38 * S], [0.09 * S, 0.46 * S], [0, 0.48 * S]
    ], 10);
    const cacArmL = makeMesh('desert_cactus_arm_l', cacArmGeo, matCactus);
    cacArmL.position.set(cacX + 0.18 * S, cacBaseY + 0.42 * S, cacZ);
    cacArmL.rotation.z = -0.32;
    const cacArmR = makeMesh('desert_cactus_arm_r', cacArmGeo, matCactus);
    cacArmR.position.set(cacX - 0.16 * S, cacBaseY + 0.56 * S, cacZ + 0.04 * S);
    cacArmR.rotation.z = 0.38;
    const barrelGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.05, seed: 88 });
    const barrelCac = makeMesh('desert_cactus_barrel', barrelGeo, matCactus);
    barrelCac.position.set(-2.06 * S, L.pitFloorY + 0.42 * L.duneHeight * S, 1.24 * S);
    animGroup.add(cacTrunk, cacArmL, cacArmR, barrelCac);
    cacArmGeo.dispose();

    // Structure Knob 1: Rear Sandstone Triumphal Archway with Hieroglyphic Lintel
    let archGroup = null;
    if (L.hasRuinedArch) {
        const archBaseY = L.pitFloorY + 0.24 * L.duneHeight * S;
        const pierH = L.archH;
        const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, pierH, 0.58 * S, 0.05 * S, 2, 2.45, 0.88));
        const pierFootGeo = makeRoundedBox(0.74 * S, 0.28 * S, 0.74 * S, 0.04 * S, 2, 2.45);
        for (const sgn of [-1, 1]) {
            const px = sgn * (L.archSpan * 0.5);
            const pFoot = makeMesh(`arch_foot_${sgn > 0 ? 'l' : 'r'}`, pierFootGeo, matStone);
            pFoot.position.set(px, archBaseY + 0.12 * S, L.archZ);
            const pier = markNamedPart(makeMesh(`arch_pier_${sgn > 0 ? 'l' : 'r'}`, pierGeo, matStoneTrim));
            pier.position.set(px, archBaseY + 0.22 * S + pierH * 0.5, L.archZ);
            animGroup.add(pFoot, pier);
        }
        pierGeo.dispose(); pierFootGeo.dispose();

        const lintel = markNamedPart(makeMesh('arch_lintel_stone', bakeConvexEdgeHighlight(makeRoundedBox(L.archSpan + 0.96 * S, 0.44 * S, 0.68 * S, 0.05 * S, 2, 2.45)), matStone));
        lintel.position.set(0, archBaseY + 0.20 * S + pierH + 0.14 * S, L.archZ);
        const cornice = makeMesh('arch_cornice_cap', makeRoundedBox(L.archSpan + 1.18 * S, 0.16 * S, 0.80 * S, 0.04 * S, 2, 2.45), matStoneTrim);
        cornice.position.set(0, archBaseY + 0.20 * S + pierH + 0.42 * S, L.archZ);
        animGroup.add(lintel, cornice);
        archGroup = lintel;

        const hieroMat = makeCanvasDecal('mat_arch_hieroglyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', { bgColor: pal.stone, primaryColor: '#E8BC5A', accentColor: pal.cloth });
        }, { width: 512, height: 256, roughness: 0.44, metalness: 0.14 });
        mountSurfaceDecal('arch_lintel_plaque', lintel, hieroMat, [1.28 * S, 0.30 * S], {
            face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
        });
    }

    // Structure Knob 2: Twin Fire Braziers, Skinned Arena Banners & Terracotta Amphorae
    if (L.hasArenaProps) {
        const brazPedGeo = makeLatheProfile([
            [0, 0], [0.24 * S, 0], [0.20 * S, 0.12 * S], [0.14 * S, 0.46 * S], [0.22 * S, 0.54 * S], [0, 0.54 * S]
        ], 14);
        const brazBowlGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [L.rBrazier, 0.18 * S], [L.rBrazier * 0.96, 0.24 * S], [0.20 * S, 0.18 * S], [0, 0.14 * S]
        ], 16);
        const emberGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 55 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * 1.12 * S, bz = 1.98 * S, by = L.pitFloorY;
            const ped = markNamedPart(makeMesh(`arena_brazier_ped_${tag}`, brazPedGeo, matStone));
            ped.position.set(bx, by, bz);
            const bowl = markNamedPart(makeMesh(`arena_brazier_bowl_${tag}`, brazBowlGeo, matBronze));
            bowl.position.set(bx, by + 0.52 * S, bz);
            const ember = makeMesh(`arena_brazier_ember_${tag}`, emberGeo, matGlow, false);
            ember.position.set(bx, by + 0.74 * S, bz);
            animGroup.add(ped, bowl, ember);

            // Tall Arena Banner Pole + Skinned Pennant
            const poleX = sgn * 2.18 * S, poleZ = -0.34 * S, poleBaseY = L.pitFloorY + 0.34 * L.duneHeight * S;
            const poleH = 2.05 * S;
            makeStrutBetween(`banner_pole_${tag}`, [poleX, poleBaseY - 0.12 * S, poleZ], [poleX, poleBaseY + poleH, poleZ], 0.048 * S, matWood, { parent: animGroup, embed: 0.04 * S });
            makeStrutBetween(`banner_crossbar_${tag}`, [poleX, poleBaseY + poleH - 0.12 * S, poleZ], [poleX - sgn * 0.56 * S, poleBaseY + poleH - 0.12 * S, poleZ], 0.03 * S, matBronze, { parent: animGroup, embed: 0.03 * S });
            const finial = makeMesh(`banner_finial_${tag}`, makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.35 }), matBronze);
            finial.position.set(poleX, poleBaseY + poleH + 0.06 * S, poleZ);
            animGroup.add(finial);

            const flagGeo = makeSubdividedSheet(0.46 * S, 0.94 * S, 0.022 * S, {
                segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.58,
                curveZ: 0.08 * S, pleatAmp: 0.024 * S, pleatCount: 2, centered: false
            });
            const flagRig = bindAutoSkinByAxis(`arena_banner_${tag}`, flagGeo, matCloth, {
                boneCount: 3, bonePrefix: `flag_${tag}`, axis: 'y', invert: true, pinRoot: true, parent: animGroup
            });
            flagRig.group.position.set(poleX - sgn * 0.28 * S, poleBaseY + poleH - 0.14 * S, poleZ);
        }
        brazPedGeo.dispose(); brazBowlGeo.dispose(); emberGeo.dispose();

        // Terracotta Amphora Jars Tucked Against Left Pillar
        const amphoraGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.19 * S, 0.18 * S], [0.18 * S, 0.34 * S],
            [0.09 * S, 0.46 * S], [0.12 * S, 0.54 * S], [0, 0.54 * S]
        ], 14);
        const jar1 = markNamedPart(makeMesh('arena_amphora_1', amphoraGeo, matTerra));
        jar1.position.set(-1.12 * S, L.pitFloorY, 1.02 * S);
        jar1.rotation.z = 0.06;
        const jar2 = makeMesh('arena_amphora_2', amphoraGeo, matTerra);
        jar2.position.set(-1.32 * S, L.pitFloorY, 0.82 * S);
        jar2.scale.setScalar(0.82);
        jar2.rotation.set(0.08, 0.5, -0.05);
        animGroup.add(jar1, jar2);
        amphoraGeo.dispose();
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.pitFloorY, L.plinthD * 0.5 - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('tile_center', animGroup, [0, L.centerTopY, 0.12 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.hasRuinedArch ? L.archTopY : L.backDuneTopY, L.hasRuinedArch ? L.archZ : -1.96 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_arena_base', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5 + 0.04 * S, 0],
        halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5 + 0.04 * S, L.plinthD * 0.5],
        layer: 'terrain'
    });
    if (archGroup) {
        addAutoCollider(archGroup, { name: 'col_arena_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}