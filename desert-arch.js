// Asset: desert_arch | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted sandstone canyon arch diorama with stratified pillars, desert flora, and optional wayfarer camp.
// Static diorama with walkthrough multi-collider envelope, 512px arid hieroglyph stele, and night lantern glow.

export const meta = {
    id: 'desert_arch',
    name: 'Desert Sandstone Arch',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_arch', 'walkthrough_passage', 'desert_diorama', 'night_beacon'],
    sceneTags: ['desert', 'arch', 'sandstone', 'canyon', 'rock', 'arid', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_canyon', options: ['red_canyon', 'ochre_dunes', 'moonlit_mesa'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 3.6, min: 3.0, max: 4.4, step: 0.2 },
        archHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.6, max: 4.0, step: 0.2 },
        hasWayfarerCamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Canyon Arch', values: { colorway: 'red_canyon', accentColor: '', archSpan: 3.6, archHeight: 3.2, hasWayfarerCamp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dune Span', values: { colorway: 'ochre_dunes', accentColor: '', archSpan: 3.0, archHeight: 2.6, hasWayfarerCamp: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Mesa Bridge', values: { colorway: 'red_canyon', accentColor: '', archSpan: 4.4, archHeight: 4.0, hasWayfarerCamp: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Wayfarer Arch', values: { colorway: 'moonlit_mesa', accentColor: '#FF9E2C', archSpan: 3.8, archHeight: 3.4, hasWayfarerCamp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Bare Canyon', values: { colorway: 'ochre_dunes', accentColor: '#00E5FF', archSpan: 4.2, archHeight: 2.8, hasWayfarerCamp: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_oasis_palm', 'desert_sandstone_obelisk', 'arid_caravan_tent', 'canyon_boulder_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        seed, rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeImplicitBlob,
        makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_canyon', 'ochre_dunes', 'moonlit_mesa'], 'red_canyon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 3.0, 4.4, 3.6);
    const archHeight = clamp(options.archHeight, 2.6, 4.0, 3.2);
    const hasWayfarerCamp = options.hasWayfarerCamp !== undefined ? Boolean(options.hasWayfarerCamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, archHeight, hasWayfarerCamp, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_canyon: {
            sand: '#E2C285', stoneMain: '#C86D44', stoneStrata: '#E39A68',
            stoneDark: '#8C4329', cloth: '#C93B4B', cactus: '#4E9A54',
            pottery: '#B85434', glow: '#FF9E2C'
        },
        ochre_dunes: {
            sand: '#E8CFA0', stoneMain: '#C98A4B', stoneStrata: '#E6B87A',
            stoneDark: '#8B5B2F', cloth: '#2F6FD6', cactus: '#5A9E52',
            pottery: '#C4683B', glow: '#FFB833'
        },
        moonlit_mesa: {
            sand: '#C2B3A3', stoneMain: '#7E6174', stoneStrata: '#A8899B',
            stoneDark: '#4E3B4B', cloth: '#D4882A', cactus: '#437F58',
            pottery: '#8E5348', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_canyon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanVal = archSpan * S;
    const archHVal = archHeight * S;
    const halfSpanVal = spanVal * 0.5;
    const plinthHVal = 0.28 * S;
    const sandPadHVal = 0.12 * S;
    const sandTopYVal = plinthHVal + sandPadHVal - 0.04 * S;

    const L = strictLayout({
        S,
        span: spanVal,
        halfSpan: halfSpanVal,
        archH: archHVal,
        pillarX: halfSpanVal * 0.86,
        pillarW: 1.12 * S,
        pillarD: 1.32 * S,
        plinthW: spanVal + 2.35 * S,
        plinthD: 3.55 * S,
        plinthH: plinthHVal,
        sandPadH: sandPadHVal,
        sandTopY: sandTopYVal,
        crownX: -0.08 * S,
        crownY: sandTopYVal + archHVal,
        crownZ: 0.04 * S,
        rHaunch: 0.50 * S,
        rCrown: 0.34 * S,
        hasWayfarerCamp
    });

    const matSand = makeMat('mat_arch_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
    });
    const matStoneMain = makeMat('mat_arch_sandstone', 'stone_mineral', {
        color: pal.stoneMain, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matStoneStrata = makeMat('mat_arch_strata', 'secondary_trim', {
        color: pal.stoneStrata, roughness: 0.82, metalness: 0.02, microKind: 'stone'
    });
    const matStoneDark = makeMat('mat_arch_stone_dark', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.89, metalness: 0.02, microKind: 'stone'
    });
    const matCactus = makeMat('mat_arch_cactus', 'organic_skin', {
        color: pal.cactus, roughness: 0.46, metalness: 0.03
    });
    const matTimber = makeMat('mat_arch_timber', 'wood_natural', {
        color: '#8C6239', roughness: 0.74, metalness: 0.02, microKind: 'bark'
    });
    const matCloth = makeMat('mat_arch_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matPottery = makeMat('mat_arch_pottery', 'secondary_trim', {
        color: pal.pottery, roughness: 0.42, metalness: 0.04
    });
    const matBrass = makeMat('mat_arch_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_arch_lantern_glass', 'glass_clear', {
        color: '#FFF2D0', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_arch_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const grassTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: seed + 17, baseColor: '#7D8B46', tipColor: '#CBB86E'
    });
    const matDryGrass = makeMat('mat_arch_dry_grass', 'cloth_accent', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.80, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_canyon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_sand) matByName.mat_arch_sand.color.set(p.sand);
        if (matByName.mat_arch_sandstone) matByName.mat_arch_sandstone.color.set(p.stoneMain);
        if (matByName.mat_arch_strata) matByName.mat_arch_strata.color.set(p.stoneStrata);
        if (matByName.mat_arch_stone_dark) matByName.mat_arch_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_arch_cloth) matByName.mat_arch_cloth.color.set(p.cloth);
        if (matByName.mat_arch_cactus) matByName.mat_arch_cactus.color.set(p.cactus);
        if (matByName.mat_arch_pottery) matByName.mat_arch_pottery.color.set(p.pottery);
        if (matByName.mat_arch_emissive) {
            matByName.mat_arch_emissive.color.set(g);
            setDayEmissive(matByName.mat_arch_emissive, g, 0.20);
            setNightEmissive(matByName.mat_arch_emissive, g, 1.55);
        }
    });

    // 1. Stepped Desert Diorama Plinth & Walkthrough Stepping Stones
    const plinthBase = markNamedPart(makeMesh(
        'arch_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.10 * S, 2, 2.35),
        matStoneDark
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const sandPad = markNamedPart(makeMesh(
        'arch_dune_pad',
        makeRoundedBox(L.plinthW - 0.16 * S, L.sandPadH, L.plinthD - 0.16 * S, 0.05 * S, 2, 2.45),
        matSand
    ));
    sandPad.position.set(0, L.plinthH + L.sandPadH * 0.5 - 0.04 * S, 0);
    animGroup.add(sandPad);

    const duneSpecs = [
        ['dune_mound_fl', -L.pillarX - 0.35 * S, L.plinthD * 0.20, 0.72 * S, 1.45, 0.30, 1.15],
        ['dune_mound_br', L.pillarX + 0.30 * S, -L.plinthD * 0.22, 0.68 * S, 1.35, 0.32, 1.10]
    ];
    for (const [dName, dx, dz, rDune, sx, sy, sz] of duneSpecs) {
        const dMesh = makeMesh(dName, makeSmoothBlob(rDune, { wSeg: 12, hSeg: 8, amp: 0.08, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seed + 3 }), matSand);
        dMesh.position.set(dx, L.sandTopY + 0.02 * S, dz);
        animGroup.add(dMesh);
    }

    const pathSlabs = [
        [-0.08 * S, 1.05 * S, 0.78 * S, 0.54 * S, 0.08],
        [0.06 * S, 0.04 * S, 0.86 * S, 0.62 * S, -0.06],
        [-0.05 * S, -0.96 * S, 0.74 * S, 0.52 * S, 0.11]
    ];
    for (const [idx, [px, pz, pw, pd, rotY]] of pathSlabs.entries()) {
        const slab = makeMesh(
            `arch_path_slab_${idx + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(pw, 0.09 * S, pd, 0.03 * S, 2, 2.5)),
            idx % 2 === 0 ? matStoneStrata : matStoneMain
        );
        slab.position.set(px, L.sandTopY + 0.02 * S, pz);
        slab.rotation.y = rotY;
        animGroup.add(slab);
    }

    // 2. Hero Sculpted Sandstone Arch (Organic ImplicitBlob Bridge + Stratified Pillars)
    const arcPts = [];
    const arcSamples = 9;
    for (let i = 0; i <= arcSamples; i++) {
        const t = i / arcSamples;
        const ang = Math.PI * (1 - t);
        const ax = Math.cos(ang) * L.pillarX + L.crownX * Math.sin(ang);
        const ay = L.sandTopY + 0.14 * S + Math.pow(Math.sin(ang), 0.86) * (L.archH - 0.14 * S);
        const az = Math.sin(ang) * L.crownZ + (t - 0.5) * -0.06 * S;
        const rSeg = L.rCrown + (L.rHaunch - L.rCrown) * Math.pow(Math.cos(ang), 2) + (i === 3 ? 0.05 * S : 0);
        arcPts.push({ p: [ax, ay, az], r: rSeg });
    }
    const archPrims = [];
    for (let i = 0; i < arcPts.length - 1; i++) {
        archPrims.push({ op: 'add', a: arcPts[i].p, b: arcPts[i + 1].p, r0: arcPts[i].r, r1: arcPts[i + 1].r });
    }
    // Wind-carved erosion dimples on upper outer flanks
    archPrims.push({ op: 'sub', pos: [-L.pillarX * 0.78, L.sandTopY + L.archH * 0.52, 0.48 * S], r: 0.24 * S });
    archPrims.push({ op: 'sub', pos: [L.pillarX * 0.74, L.sandTopY + L.archH * 0.44, -0.46 * S], r: 0.22 * S });

    const archCoreGeo = makeImplicitBlob(archPrims, {
        resolution: 22, blend: 0.22 * S, noiseAmp: 0.028 * S, noiseFreq: 1.75, creaseAO: 0.28, seed: seed + 11
    });
    const archCoreMesh = markNamedPart(makeMesh('desert_arch_span', archCoreGeo, matStoneMain));
    animGroup.add(archCoreMesh);

    // Stratified Pillar Buttresses (Left & Right, alternating strata colors, zero Z-fighting)
    const pillarConfigs = [
        { tag: 'l', sgn: -1, zShift: 0.04 * S, extraH: 0.10 * S },
        { tag: 'r', sgn: 1, zShift: -0.04 * S, extraH: 0.0 }
    ];
    for (const cfg of pillarConfigs) {
        const px = cfg.sgn * L.pillarX;
        const tierSpecs = [
            { h: 0.56 * S, w: L.pillarW * 1.18, d: L.pillarD * 1.16, yOff: 0, mat: matStoneDark, taper: 0.90 },
            { h: 0.52 * S, w: L.pillarW * 1.02, d: L.pillarD * 1.00, yOff: 0.50 * S, mat: matStoneStrata, taper: 0.92 },
            { h: 0.58 * S + cfg.extraH, w: L.pillarW * 0.88, d: L.pillarD * 0.86, yOff: 0.96 * S, mat: matStoneMain, taper: 0.91 }
        ];
        for (const [ti, ts] of tierSpecs.entries()) {
            const tierGeo = bakeConvexEdgeHighlight(makeRoundedBox(ts.w, ts.h, ts.d, 0.08 * S, 2, 2.35, ts.taper));
            const tierMesh = markNamedPart(makeMesh(`arch_pillar_${cfg.tag}_tier_${ti + 1}`, tierGeo, ts.mat));
            tierMesh.position.set(px + cfg.sgn * (0.04 * S * (1 - ti * 0.4)), L.sandTopY - 0.03 * S + ts.yOff + ts.h * 0.5, cfg.zShift);
            tierMesh.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.05);
            animGroup.add(tierMesh);
        }
    }

    // Crown Sedimentary Capstone Ledges (Top-down & Back-3/4 focal silhouette)
    const crownCapA = markNamedPart(makeMesh(
        'arch_crown_ledge_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.span * 0.46, 0.24 * S, 0.92 * S, 0.07 * S, 2, 2.35, 1.06)),
        matStoneStrata
    ));
    crownCapA.position.set(L.crownX - 0.14 * S, L.crownY + 0.24 * S, L.crownZ);
    crownCapA.rotation.set(0.03, 0.06, -0.04);
    animGroup.add(crownCapA);

    const crownCapB = makeMesh(
        'arch_crown_ledge_upper',
        bakeConvexEdgeHighlight(makeRoundedBox(L.span * 0.26, 0.18 * S, 0.68 * S, 0.05 * S, 2, 2.4, 0.92)),
        matStoneMain
    );
    crownCapB.position.set(L.crownX + 0.22 * S, L.crownY + 0.34 * S, L.crownZ - 0.04 * S);
    crownCapB.rotation.set(-0.02, -0.08, 0.06);
    animGroup.add(crownCapB);

    // Grounded Canyon Boulders (Front & Back-3/4 balance, clamped strictly inside plinth)
    const maxPropX = L.plinthW * 0.5 - 0.42 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.42 * S;
    const boulderSpecs = [
        ['boulder_fl_1', -L.pillarX - 0.58 * S, 0.52 * S, 0.34 * S, 1.25, 0.78, 1.05, matStoneMain],
        ['boulder_bl_2', -L.pillarX - 0.38 * S, -0.68 * S, 0.38 * S, 1.30, 0.88, 1.12, matStoneDark],
        ['boulder_br_1', L.pillarX + 0.48 * S, -0.64 * S, 0.36 * S, 1.20, 0.82, 1.08, matStoneStrata],
        ['boulder_fr_2', L.pillarX + 0.54 * S, 0.66 * S, 0.26 * S, 1.15, 0.72, 1.00, matStoneDark]
    ];
    for (const [bName, bx, bz, rB, sx, sy, sz, bMat] of boulderSpecs) {
        const cx = clamp(bx, -maxPropX, maxPropX, bx);
        const cz = clamp(bz, -maxPropZ, maxPropZ, bz);
        const bMesh = makeMesh(bName, makeSmoothBlob(rB, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seed + bName.length }), bMat);
        bMesh.position.set(cx, L.sandTopY + rB * sy * 0.52, cz);
        bMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
        animGroup.add(bMesh);
    }

    // 3. Desert Flora — Hero Vinyl Saguaro Cactus (Right Front) + Back Agave Rosette + Dry Grass Tufts
    const cactusX = clamp(L.pillarX + 0.68 * S, -maxPropX, maxPropX, L.pillarX + 0.60 * S);
    const cactusZ = clamp(0.42 * S, -maxPropZ, maxPropZ, 0.42 * S);
    const cactusH = 1.48 * S;
    const rCactus = 0.16 * S;
    const cactusTrunk = markNamedPart(makeMesh(
        'desert_saguaro_trunk',
        makeTaperedTube(
            [[cactusX, L.sandTopY - 0.04 * S, cactusZ], [cactusX, L.sandTopY + cactusH * 0.52, cactusZ + 0.02 * S], [cactusX - 0.02 * S, L.sandTopY + cactusH, cactusZ]],
            [rCactus * 0.92, rCactus, rCactus * 0.86],
            12, 10, { capEnds: true }
        ),
        matCactus
    ));
    animGroup.add(cactusTrunk);

    const cactusArmL = makeMesh(
        'desert_saguaro_arm_l',
        makeTaperedTube(
            [
                [cactusX - 0.04 * S, L.sandTopY + cactusH * 0.44, cactusZ],
                [cactusX - 0.34 * S, L.sandTopY + cactusH * 0.48, cactusZ + 0.04 * S],
                [cactusX - 0.36 * S, L.sandTopY + cactusH * 0.82, cactusZ + 0.05 * S]
            ],
            [rCactus * 0.68, rCactus * 0.72, rCactus * 0.62],
            10, 8, { capEnds: true }
        ),
        matCactus
    );
    const cactusArmR = makeMesh(
        'desert_saguaro_arm_r',
        makeTaperedTube(
            [
                [cactusX + 0.04 * S, L.sandTopY + cactusH * 0.56, cactusZ],
                [cactusX + 0.28 * S, L.sandTopY + cactusH * 0.60, cactusZ - 0.04 * S],
                [cactusX + 0.30 * S, L.sandTopY + cactusH * 0.90, cactusZ - 0.04 * S]
            ],
            [rCactus * 0.64, rCactus * 0.68, rCactus * 0.58],
            10, 8, { capEnds: true }
        ),
        matCactus
    );
    const cactusBlossom = makeMesh(
        'desert_saguaro_blossom',
        makeSmoothBlob(0.08 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.15 }),
        matCloth
    );
    cactusBlossom.position.set(cactusX - 0.02 * S, L.sandTopY + cactusH + 0.05 * S, cactusZ);
    animGroup.add(cactusArmL, cactusArmR, cactusBlossom);

    // Back-Left Agave Succulent Rosette (Back-3/4 visual richness)
    const agaveX = clamp(-L.pillarX + 0.18 * S, -maxPropX, maxPropX, -L.pillarX + 0.18 * S);
    const agaveZ = clamp(-0.92 * S, -maxPropZ, maxPropZ, -0.92 * S);
    for (let li = 0; li < 6; li++) {
        const ang = (li / 6) * Math.PI * 2 + 0.3;
        const lenLeaf = (0.36 + (li % 2) * 0.08) * S;
        const leaf = makeMesh(
            `desert_agave_leaf_${li + 1}`,
            makeTaperedTube(
                [
                    [agaveX, L.sandTopY - 0.02 * S, agaveZ],
                    [agaveX + Math.cos(ang) * lenLeaf * 0.55, L.sandTopY + 0.18 * S, agaveZ + Math.sin(ang) * lenLeaf * 0.55],
                    [agaveX + Math.cos(ang) * lenLeaf, L.sandTopY + 0.28 * S, agaveZ + Math.sin(ang) * lenLeaf]
                ],
                [0.065 * S, 0.048 * S, 0.012 * S],
                8, 6, { profile: 'ribbon', aspect: 0.35, capEnds: true }
            ),
            matCactus
        );
        animGroup.add(leaf);
    }

    // Grounded Dry Desert Grass Clumps
    const tuftCoords = [
        [L.pillarX - 0.42 * S, 0.78 * S],
        [-L.pillarX + 0.46 * S, 0.88 * S],
        [L.pillarX - 0.25 * S, -0.84 * S]
    ];
    for (const [ti, [tx, tz]] of tuftCoords.entries()) {
        const tuft = makeGroundFoliageClump(`desert_grass_tuft_${ti + 1}`, matDryGrass, {
            blades: 6, width: 0.28 * S, height: 0.30 * S, tiltDeg: 28, shadow: false
        });
        tuft.position.set(clamp(tx, -maxPropX, maxPropX, tx), L.sandTopY - 0.01 * S, clamp(tz, -maxPropZ, maxPropZ, tz));
        animGroup.add(tuft);
    }

    // 4. Optional Hero Asymmetric Wayfarer Camp (Stele + 512px Motif, Hanging Lantern, Amphorae, Banner)
    if (L.hasWayfarerCamp) {
        // 4A. Carved Waymarker Stele with 512px Arid Hieroglyph Decal
        const steleX = clamp(-L.pillarX - 0.56 * S, -maxPropX + 0.12 * S, maxPropX - 0.12 * S, -L.pillarX - 0.52 * S);
        const steleZ = clamp(0.92 * S, -maxPropZ + 0.12 * S, maxPropZ - 0.12 * S, 0.88 * S);

        const steleBase = makeMesh(
            'waymarker_base',
            bakeConvexEdgeHighlight(makeRoundedBox(0.64 * S, 0.18 * S, 0.44 * S, 0.04 * S, 2, 2.45)),
            matStoneDark
        );
        steleBase.position.set(steleX, L.sandTopY + 0.06 * S, steleZ);
        animGroup.add(steleBase);

        const steleBody = markNamedPart(makeMesh(
            'waymarker_stele',
            bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 1.06 * S, 0.28 * S, 0.05 * S, 2, 2.4, 0.88)),
            matStoneStrata
        ));
        steleBody.position.set(steleX, L.sandTopY + 0.12 * S + 0.53 * S, steleZ);
        animGroup.add(steleBody);

        const steleTablet = makeMesh(
            'waymarker_glyph_tablet',
            makeRecessedPanel(0.38 * S, 0.52 * S, 0.07 * S, 0.04 * S, 0.03 * S, 0.01 * S),
            matStoneDark
        );
        mountOnBounds(steleTablet, steleBody, '+z', 0.012 * S, [0, 0.06 * S, 0], animGroup);

        const glyphMat = makeCanvasDecal('mat_waymarker_glyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
                bgColor: pal.stoneDark, primaryColor: '#E6B84C', accentColor: glowHex
            });
        }, {
            width: 512, height: 512, roughness: 0.42, metalness: 0.18,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
            nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
        });
        mountSurfaceDecal('waymarker_glyph_decal', steleTablet, glyphMat, [0.28 * S, 0.40 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: animGroup
        });

        // 4B. Crooked Driftwood Lantern Post + Physically Chained Brass Lantern
        const postX = clamp(-L.pillarX + 0.62 * S, -maxPropX, maxPropX, -L.pillarX + 0.62 * S);
        const postZ = clamp(0.62 * S, -maxPropZ, maxPropZ, 0.62 * S);
        const postTopY = L.sandTopY + 1.92 * S;
        const rPost = 0.062 * S;

        const lanternPost = markNamedPart(makeMesh(
            'wayfarer_lantern_post',
            makeTaperedTube(
                [[postX, L.sandTopY - 0.04 * S, postZ], [postX - 0.06 * S, L.sandTopY + 1.02 * S, postZ + 0.02 * S], [postX - 0.02 * S, postTopY, postZ]],
                [rPost * 1.25, rPost, rPost * 0.82],
                10, 8, { capEnds: true }
            ),
            matTimber
        ));
        animGroup.add(lanternPost);

        const armEndX = postX + 0.46 * S;
        const armY = postTopY - 0.12 * S;
        makeStrutBetween('lantern_bracket_arm', [postX - 0.02 * S, armY, postZ], [armEndX, armY + 0.06 * S, postZ], 0.036 * S, matTimber, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_bracket_brace', [postX - 0.03 * S, armY - 0.34 * S, postZ], [postX + 0.28 * S, armY + 0.02 * S, postZ], 0.026 * S, matTimber, { parent: animGroup, embed: 0.025 * S });

        const lanX = armEndX - 0.08 * S;
        const lanTopY = armY - 0.18 * S;
        for (const dx of [-0.045 * S, 0.045 * S]) {
            makeStrutBetween(`lantern_chain_${dx < 0 ? 'l' : 'r'}`, [lanX + dx, armY + 0.04 * S, postZ], [lanX + dx, lanTopY, postZ], 0.011 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }

        const capPts = [[0, 0], [0.15 * S, 0], [0.13 * S, 0.05 * S], [0.06 * S, 0.11 * S], [0, 0.13 * S]];
        const lanCap = markNamedPart(makeMesh('wayfarer_lantern_cap', makeLatheProfile(capPts, 10), matBrass));
        lanCap.position.set(lanX, lanTopY - 0.08 * S, postZ);

        const glassPts = [[0, 0], [0.105 * S, 0], [0.125 * S, 0.11 * S], [0.105 * S, 0.22 * S], [0, 0.22 * S]];
        const lanGlass = makeMesh('wayfarer_lantern_glass', makeLatheProfile(glassPts, 10), matGlass, false);
        lanGlass.position.set(lanX, lanTopY - 0.30 * S, postZ);

        const basePts = [[0, 0], [0.09 * S, 0.01 * S], [0.13 * S, 0.06 * S], [0, 0.07 * S]];
        const lanBase = makeMesh('wayfarer_lantern_base', makeLatheProfile(basePts, 10), matBrass);
        lanBase.position.set(lanX, lanTopY - 0.36 * S, postZ);

        const lanCore = markNamedPart(makeMesh(
            'wayfarer_lantern_core',
            makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9 }),
            matGlow,
            false
        ));
        lanCore.position.set(lanX, lanTopY - 0.19 * S, postZ);
        animGroup.add(lanCap, lanGlass, lanBase, lanCore);

        // 4C. Sculpted Terracotta Amphora Jars (Watertight Lathe Profiles, Clamped inside Plinth)
        const jarPtsTall = [
            [0, 0], [0.11 * S, 0], [0.18 * S, 0.14 * S], [0.17 * S, 0.30 * S],
            [0.08 * S, 0.42 * S], [0.11 * S, 0.49 * S], [0.09 * S, 0.51 * S], [0, 0.46 * S]
        ];
        const jarTall = markNamedPart(makeMesh('wayfarer_amphora_tall', makeLatheProfile(jarPtsTall, 12), matPottery));
        jarTall.position.set(clamp(-L.pillarX + 0.42 * S, -maxPropX, maxPropX, -L.pillarX + 0.42 * S), L.sandTopY - 0.01 * S, clamp(0.18 * S, -maxPropZ, maxPropZ, 0.18 * S));
        jarTall.rotation.z = 0.05;

        const jarPtsWide = [
            [0, 0], [0.13 * S, 0], [0.21 * S, 0.12 * S], [0.18 * S, 0.25 * S],
            [0.10 * S, 0.32 * S], [0.12 * S, 0.36 * S], [0, 0.33 * S]
        ];
        const jarWide = makeMesh('wayfarer_amphora_wide', makeLatheProfile(jarPtsWide, 12), matPottery);
        jarWide.position.set(clamp(-L.pillarX + 0.68 * S, -maxPropX, maxPropX, -L.pillarX + 0.68 * S), L.sandTopY - 0.01 * S, clamp(-0.08 * S, -maxPropZ, maxPropZ, -0.08 * S));
        jarWide.rotation.set(-0.04, 0, -0.05);
        animGroup.add(jarTall, jarWide);

        // 4D. Wind-Swept Desert Pennant Mounted on Upper-Left Arch Ledge
        const flagX = -L.pillarX * 0.62;
        const flagBaseY = L.sandTopY + L.archH * 0.78;
        const flagTopY = flagBaseY + 0.88 * S;
        makeStrutBetween('wayfarer_banner_pole', [flagX, flagBaseY - 0.14 * S, 0.12 * S], [flagX - 0.08 * S, flagTopY, 0.14 * S], 0.028 * S, matTimber, { parent: animGroup, embed: 0.04 * S });
        const pennant = markNamedPart(makeMesh(
            'wayfarer_banner_pennant',
            makeSubdividedSheet(0.68 * S, 0.32 * S, 0.016 * S, {
                segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.42,
                curveZ: 0.10 * S, pleatAmp: 0.022 * S, pleatCount: 2, centered: false
            }),
            matCloth
        ));
        pennant.position.set(flagX - 0.06 * S, flagTopY - 0.08 * S, 0.14 * S);
        pennant.rotation.set(0, -0.18, Math.PI * 0.46);
        animGroup.add(pennant);
    }

    // 5. Standard Sockets & Multi-Collider Walkthrough Physics Envelope
    addSocket('front_entry', animGroup, [0, L.sandTopY, L.plinthD * 0.44], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [L.crownX, L.crownY + 0.44 * S, L.crownZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('passage_center', animGroup, [0, L.sandTopY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addCollider({
        name: 'col_arch_plinth', type: 'box', parentNode: animGroup,
        center: [0, L.plinthH * 0.5, 0], halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5], layer: 'terrain'
    });
    addCollider({
        name: 'col_arch_pillar_l', type: 'box', parentNode: animGroup,
        center: [-L.pillarX, L.sandTopY + L.archH * 0.45, 0],
        halfExtents: [L.pillarW * 0.62, L.archH * 0.45, L.pillarD * 0.58], layer: 'terrain'
    });
    addCollider({
        name: 'col_arch_pillar_r', type: 'box', parentNode: animGroup,
        center: [L.pillarX, L.sandTopY + L.archH * 0.45, 0],
        halfExtents: [L.pillarW * 0.62, L.archH * 0.45, L.pillarD * 0.58], layer: 'terrain'
    });
    addCollider({
        name: 'col_arch_bridge', type: 'box', parentNode: animGroup,
        center: [L.crownX, L.crownY + 0.06 * S, L.crownZ],
        halfExtents: [L.halfSpan * 0.94, 0.38 * S, 0.52 * S], layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}