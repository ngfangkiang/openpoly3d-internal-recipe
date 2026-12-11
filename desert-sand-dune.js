// Asset: desert_sand_dune | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi barchan sand dune diorama with layered sandstone plinth, wind ripples, and optional desert waystone oasis props.
export const meta = {
    id: 'desert_sand_dune',
    name: 'Desert Sand Dune',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_feature', 'diorama_piece', 'equippable_sockets'],
    sceneTags: ['desert', 'sand_dune', 'arid', 'terrain', 'oasis', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sahara_gold', options: ['sahara_gold', 'red_mesa', 'moonlit_erg'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        duneHeight: { type: 'number', group: 'proportion', default: 1.45, min: 1.0, max: 2.0, step: 0.15 },
        hasOasisProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sahara Gold Dune', values: { colorway: 'sahara_gold', accentColor: '', duneHeight: 1.45, hasOasisProps: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Low Bare Drift', values: { colorway: 'sahara_gold', accentColor: '', duneHeight: 1.0, hasOasisProps: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Red Erg', values: { colorway: 'red_mesa', accentColor: '', duneHeight: 2.0, hasOasisProps: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Waystone', values: { colorway: 'moonlit_erg', accentColor: '#FF9E2C', duneHeight: 1.6, hasOasisProps: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Swept Ridge', values: { colorway: 'red_mesa', accentColor: '#FF9E2C', duneHeight: 1.75, hasOasisProps: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['desert_oasis_palm', 'sandstone_ruin_arch', 'caravan_merchant_tent', 'desert_sand_skiff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLoftSurface, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeStrutBetween, makeGroundFoliageClump, makeFoliageAlphaTexture,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sahara_gold', 'red_mesa', 'moonlit_erg'], 'sahara_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const duneHeight = clamp(options.duneHeight, 1.0, 2.0, 1.45);
    const hasOasisProps = options.hasOasisProps !== undefined ? Boolean(options.hasOasisProps) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, duneHeight, hasOasisProps, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        sahara_gold: {
            sand: '#E4C488', sandDark: '#CFA462', stone: '#A9825A',
            terracotta: '#C46845', cactus: '#3B8C5A', blossom: '#FF8A80',
            tuftBase: '#7C7A3E', tuftTip: '#C8B064', glow: '#FF9E2C'
        },
        red_mesa: {
            sand: '#D98E5C', sandDark: '#BA6D42', stone: '#8F4F38',
            terracotta: '#B25236', cactus: '#447E4D', blossom: '#FFB74D',
            tuftBase: '#7D663A', tuftTip: '#C89E5A', glow: '#FF8C24'
        },
        moonlit_erg: {
            sand: '#C6B8A6', sandDark: '#9B8F84', stone: '#686A78',
            terracotta: '#8A5E56', cactus: '#356E5E', blossom: '#FF758F',
            tuftBase: '#58645A', tuftTip: '#9BA892', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sahara_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 4.6 * S,
        plinthH: 0.26 * S,
        plinthD: 3.8 * S,
        apronW: 4.38 * S,
        apronH: 0.14 * S,
        apronD: 3.58 * S,
        duneH: duneHeight * S,
        duneSpanX: 3.7 * S,
        duneDepthZ: 1.55 * S,
        subDuneH: duneHeight * 0.52 * S,
        rCactus: 0.14 * S,
        rJar: 0.17 * S,
        waystoneH: 1.08 * S
    });

    const matSand = makeMat('mat_dune_sand', 'primary_surface', {
        color: pal.sand, roughness: 0.88, metalness: 0.02, microKind: 'stone', normalScale: 0.35
    });
    const matSandDark = makeMat('mat_dune_sand_dark', 'secondary_trim', {
        color: pal.sandDark, roughness: 0.90, metalness: 0.02, microKind: 'stone', normalScale: 0.42
    });
    const matStone = makeMat('mat_dune_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02, microKind: 'stone', normalScale: 0.65
    });
    const matTerracotta = makeMat('mat_dune_terracotta', 'secondary_trim', {
        color: pal.terracotta, roughness: 0.68, metalness: 0.04, microKind: 'stone', normalScale: 0.30
    });
    const matCactus = makeMat('mat_dune_cactus', 'organic_skin', {
        color: pal.cactus, roughness: 0.46, metalness: 0.04
    });
    const matBlossom = makeMat('mat_dune_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.42, metalness: 0.04
    });
    const matBrass = makeMat('mat_dune_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_dune_iron', 'metal_hardware', {
        color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlass = makeMat('mat_dune_lantern_glass', 'glass_clear', {
        color: '#CFEBF8', roughness: 0.12, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false
    });
    const matGlow = makeMat('mat_dune_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });
    const tuftTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 41, baseColor: pal.tuftBase, tipColor: pal.tuftTip
    });
    const matTuft = makeMat('mat_dune_tuft', 'cloth_accent', {
        color: '#FFFFFF', map: tuftTex, alphaTest: 0.35, side: THREE.DoubleSide,
        roughness: 0.82, metalness: 0.02, aoBottom: 0.50
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sahara_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dune_sand) matByName.mat_dune_sand.color.set(p.sand);
        if (matByName.mat_dune_sand_dark) matByName.mat_dune_sand_dark.color.set(p.sandDark);
        if (matByName.mat_dune_sandstone) matByName.mat_dune_sandstone.color.set(p.stone);
        if (matByName.mat_dune_terracotta) matByName.mat_dune_terracotta.color.set(p.terracotta);
        if (matByName.mat_dune_cactus) matByName.mat_dune_cactus.color.set(p.cactus);
        if (matByName.mat_dune_blossom) matByName.mat_dune_blossom.color.set(p.blossom);
        if (matByName.mat_dune_lantern_glow) {
            matByName.mat_dune_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_dune_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_dune_lantern_glow, g, 1.5);
        }
    });

    const duneProfile = [
        [0.0, -0.74],
        [0.0, 0.0],
        [0.0, 1.02],
        [0.24, 0.84],
        [0.54, 0.56],
        [0.82, 0.28],
        [1.0, 0.0],
        [0.74, -0.26],
        [0.42, -0.48],
        [0.16, -0.64]
    ];

    const plinth = markNamedPart(makeMesh(
        'dune_bedrock_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.11 * S, 2, 2.38, 0.94),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const apronBaseY = L.plinthH - 0.025 * S;
    const sandApron = markNamedPart(makeMesh(
        'dune_sand_apron',
        makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.08 * S, 2, 2.42, 0.96),
        matSandDark
    ));
    sandApron.position.set(0, apronBaseY + L.apronH * 0.5, 0);
    animGroup.add(sandApron);

    const floorY = apronBaseY + L.apronH - 0.02 * S;

    const mainPath = [
        [-L.duneSpanX * 0.48, floorY, 0.42 * S],
        [-L.duneSpanX * 0.24, floorY, 0.06 * S],
        [0.0, floorY, -0.14 * S],
        [L.duneSpanX * 0.26, floorY, -0.02 * S],
        [L.duneSpanX * 0.48, floorY, 0.36 * S]
    ];
    const mainStations = [
        { t: 0.0, profile: duneProfile, scaleX: L.duneH * 0.07, scaleY: L.duneDepthZ * 0.24 },
        { t: 0.22, profile: duneProfile, scaleX: L.duneH * 0.58, scaleY: L.duneDepthZ * 0.78 },
        { t: 0.48, profile: duneProfile, scaleX: L.duneH * 1.0, scaleY: L.duneDepthZ * 1.0 },
        { t: 0.74, profile: duneProfile, scaleX: L.duneH * 0.72, scaleY: L.duneDepthZ * 0.84 },
        { t: 1.0, profile: duneProfile, scaleX: L.duneH * 0.07, scaleY: L.duneDepthZ * 0.24 }
    ];
    const mainDune = markNamedPart(makeMesh(
        'dune_main_crest',
        makeLoftSurface(mainPath, mainStations, {
            tubularSeg: 22, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        }),
        matSand
    ));
    animGroup.add(mainDune);

    const subPath = [
        [-L.duneSpanX * 0.40, floorY, 0.98 * S],
        [-L.duneSpanX * 0.14, floorY, 0.72 * S],
        [L.duneSpanX * 0.16, floorY, 0.80 * S],
        [L.duneSpanX * 0.40, floorY, 1.06 * S]
    ];
    const subStations = [
        { t: 0.0, profile: duneProfile, scaleX: L.subDuneH * 0.08, scaleY: L.duneDepthZ * 0.22 },
        { t: 0.35, profile: duneProfile, scaleX: L.subDuneH * 0.95, scaleY: L.duneDepthZ * 0.56 },
        { t: 0.70, profile: duneProfile, scaleX: L.subDuneH * 0.72, scaleY: L.duneDepthZ * 0.48 },
        { t: 1.0, profile: duneProfile, scaleX: L.subDuneH * 0.08, scaleY: L.duneDepthZ * 0.20 }
    ];
    const subDune = markNamedPart(makeMesh(
        'dune_secondary_drift',
        makeLoftSurface(subPath, subStations, {
            tubularSeg: 16, radialSeg: 12, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        }),
        matSand
    ));
    animGroup.add(subDune);

    const rippleSpecs = [
        { name: 'dune_ripple_front_1', y: floorY + 0.01 * S, zBase: 1.34 * S, span: 1.25 * S, xOff: -0.35 * S, rad: 0.055 * S },
        { name: 'dune_ripple_front_2', y: floorY + 0.01 * S, zBase: 1.52 * S, span: 0.95 * S, xOff: 0.65 * S, rad: 0.048 * S },
        { name: 'dune_ripple_mid_1', y: floorY + L.duneH * 0.24, zBase: 0.48 * S, span: 1.45 * S, xOff: 0.10 * S, rad: 0.052 * S },
        { name: 'dune_ripple_back_1', y: floorY + 0.01 * S, zBase: -1.18 * S, span: 1.40 * S, xOff: 0.20 * S, rad: 0.056 * S },
        { name: 'dune_ripple_back_2', y: floorY + 0.01 * S, zBase: -1.42 * S, span: 1.05 * S, xOff: -0.55 * S, rad: 0.046 * S }
    ];
    for (const rp of rippleSpecs) {
        const pts = [
            [rp.xOff - rp.span * 0.5, rp.y, rp.zBase + 0.08 * S],
            [rp.xOff - rp.span * 0.16, rp.y + 0.02 * S, rp.zBase - 0.06 * S],
            [rp.xOff + rp.span * 0.18, rp.y + 0.02 * S, rp.zBase + 0.05 * S],
            [rp.xOff + rp.span * 0.5, rp.y, rp.zBase - 0.04 * S]
        ];
        const geo = makeTaperedTube(pts, [rp.rad * 0.35, rp.rad, rp.rad * 0.9, rp.rad * 0.35], 12, 8, {
            profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.55
        });
        animGroup.add(makeMesh(rp.name, geo, matSandDark));
    }

    const rockSpecs = [
        { name: 'sandstone_rock_1', pos: [1.56 * S, floorY + 0.16 * S, -0.78 * S], r: 0.36 * S, sx: 1.25, sy: 0.85, sz: 1.05, ry: 0.42 },
        { name: 'sandstone_rock_2', pos: [1.34 * S, floorY + 0.11 * S, -1.16 * S], r: 0.24 * S, sx: 1.15, sy: 0.78, sz: 0.95, ry: 1.35 },
        { name: 'sandstone_rock_3', pos: [-1.52 * S, floorY + 0.14 * S, -0.86 * S], r: 0.30 * S, sx: 1.20, sy: 0.82, sz: 1.10, ry: -0.64 },
        { name: 'sandstone_rock_4', pos: [1.62 * S, floorY + 0.10 * S, 0.82 * S], r: 0.22 * S, sx: 1.18, sy: 0.72, sz: 0.98, ry: 0.88 }
    ];
    for (const [idx, rk] of rockSpecs.entries()) {
        const rawRock = makeSmoothBlob(rk.r, {
            wSeg: 9, hSeg: 7, amp: 0.16, freq: 2.2, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: 101 + idx * 17
        });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.14);
        const rockMesh = makeMesh(rk.name, rockGeo, matStone);
        rockMesh.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
        rockMesh.rotation.set((rand() - 0.5) * 0.06, rk.ry, (rand() - 0.5) * 0.06);
        animGroup.add(rockMesh);
    }

    const pebbleSpecs = [
        { name: 'desert_pebble_1', pos: [1.14 * S, floorY + 0.04 * S, -0.94 * S], r: 0.095 * S },
        { name: 'desert_pebble_2', pos: [-1.22 * S, floorY + 0.04 * S, -1.12 * S], r: 0.088 * S },
        { name: 'desert_pebble_3', pos: [1.28 * S, floorY + 0.035 * S, 1.08 * S], r: 0.082 * S },
        { name: 'desert_pebble_4', pos: [-1.36 * S, floorY + 0.035 * S, 1.22 * S], r: 0.078 * S }
    ];
    for (const [idx, pb] of pebbleSpecs.entries()) {
        const pGeo = makeSmoothBlob(pb.r, {
            wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.22, scaleY: 0.64, scaleZ: 1.05, seed: 211 + idx * 13
        });
        const pMesh = makeMesh(pb.name, pGeo, matStone);
        pMesh.position.set(pb.pos[0], pb.pos[1], pb.pos[2]);
        pMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(pMesh);
    }

    if (hasOasisProps) {
        const wsX = -1.48 * S, wsZ = 0.68 * S;
        const wsBaseH = 0.16 * S;
        const wsBase = markNamedPart(makeMesh(
            'desert_waystone_base',
            makeRoundedBox(0.56 * S, wsBaseH, 0.56 * S, 0.04 * S, 2, 2.45),
            matStone
        ));
        wsBase.position.set(wsX, floorY + wsBaseH * 0.5 - 0.02 * S, wsZ);
        animGroup.add(wsBase);

        const wsPillarBotY = floorY + wsBaseH - 0.035 * S;
        const wsPillar = markNamedPart(makeMesh(
            'desert_waystone_pillar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, L.waystoneH, 0.42 * S, 0.045 * S, 2, 2.45, 0.84)),
            matStone
        ));
        wsPillar.position.set(wsX, wsPillarBotY + L.waystoneH * 0.5, wsZ);
        animGroup.add(wsPillar);

        const wsCapY = wsPillarBotY + L.waystoneH - 0.02 * S;
        const wsCap = makeMesh(
            'desert_waystone_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.13 * S, 0.46 * S, 0.04 * S, 2, 2.4, 0.72)),
            matStone
        );
        wsCap.position.set(wsX, wsCapY + 0.065 * S, wsZ);
        animGroup.add(wsCap);

        const motifMat = makeCanvasDecal('mat_waystone_sunburst', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
                bgColor: pal.stone, primaryColor: '#E8B84B', accentColor: pal.terracotta
            });
        }, { width: 512, height: 512, roughness: 0.44, metalness: 0.16 });
        mountSurfaceDecal('waystone_sunburst_decal', wsPillar, motifMat, [0.28 * S, 0.28 * S], {
            face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
        });

        const armY = wsPillarBotY + L.waystoneH * 0.80;
        const lanX = wsX + 0.40 * S;
        makeStrutBetween('lantern_bracket_arm', [wsX + 0.14 * S, armY, wsZ], [lanX + 0.04 * S, armY, wsZ], 0.024 * S, matIron, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_bracket_brace', [wsX + 0.14 * S, armY - 0.22 * S, wsZ], [lanX - 0.08 * S, armY, wsZ], 0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween('lantern_chain', [lanX, armY, wsZ], [lanX, armY - 0.16 * S, wsZ], 0.011 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCenterY = armY - 0.28 * S;
        const lanCap = makeMesh('lantern_cap', makeLatheProfile([
            [0, 0.06 * S], [0.03 * S, 0.055 * S], [0.11 * S, 0.0], [0.095 * S, -0.02 * S], [0, -0.02 * S]
        ], 12), matBrass);
        lanCap.position.set(lanX, lanCenterY + 0.10 * S, wsZ);

        const lanBase = makeMesh('lantern_base', makeLatheProfile([
            [0, -0.03 * S], [0.085 * S, -0.025 * S], [0.10 * S, 0.02 * S], [0, 0.02 * S]
        ], 12), matBrass);
        lanBase.position.set(lanX, lanCenterY - 0.10 * S, wsZ);

        const lanGlass = makeMesh('lantern_glass', makeLatheProfile([
            [0, -0.09 * S], [0.078 * S, -0.09 * S], [0.086 * S, 0.0], [0.078 * S, 0.09 * S], [0, 0.09 * S]
        ], 12), matGlass, false);
        lanGlass.position.set(lanX, lanCenterY, wsZ);

        const lanCore = markNamedPart(makeMesh('lantern_core', makeSmoothBlob(0.044 * S, {
            wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9
        }), matGlow, false));
        lanCore.position.set(lanX, lanCenterY, wsZ);
        animGroup.add(lanCap, lanBase, lanGlass, lanCore);

        const cacX = 1.42 * S, cacZ = 0.24 * S;
        const cacH = 0.96 * S;
        const cactusTrunk = markNamedPart(makeMesh('desert_cactus_trunk', makeLatheProfile([
            [0, 0], [L.rCactus * 1.12, 0], [L.rCactus * 1.04, cacH * 0.22],
            [L.rCactus * 0.98, cacH * 0.72], [L.rCactus * 0.82, cacH * 0.94],
            [L.rCactus * 0.45, cacH * 0.99], [0, cacH]
        ], 12), matCactus));
        cactusTrunk.position.set(cacX, floorY - 0.03 * S, cacZ);
        animGroup.add(cactusTrunk);

        const armLGeo = makeTaperedTube([
            [cacX, floorY + cacH * 0.42, cacZ],
            [cacX - 0.24 * S, floorY + cacH * 0.45, cacZ + 0.03 * S],
            [cacX - 0.27 * S, floorY + cacH * 0.78, cacZ + 0.04 * S]
        ], [L.rCactus * 0.62, L.rCactus * 0.66, L.rCactus * 0.56], 10, 10, { capEnds: true });
        const armRGeo = makeTaperedTube([
            [cacX, floorY + cacH * 0.54, cacZ],
            [cacX + 0.22 * S, floorY + cacH * 0.57, cacZ - 0.02 * S],
            [cacX + 0.24 * S, floorY + cacH * 0.84, cacZ - 0.03 * S]
        ], [L.rCactus * 0.58, L.rCactus * 0.62, L.rCactus * 0.52], 10, 10, { capEnds: true });
        const cactusFlower = makeMesh('desert_cactus_blossom', makeSmoothBlob(0.055 * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.1
        }), matBlossom);
        cactusFlower.position.set(cacX, floorY + cacH - 0.01 * S, cacZ);
        animGroup.add(makeMesh('desert_cactus_arm_l', armLGeo, matCactus), makeMesh('desert_cactus_arm_r', armRGeo, matCactus), cactusFlower);

        const jarMesh = markNamedPart(makeMesh('desert_terracotta_jar', makeLatheProfile([
            [0, 0], [L.rJar * 0.55, 0], [L.rJar * 1.0, 0.16 * S],
            [L.rJar * 0.92, 0.28 * S], [L.rJar * 0.48, 0.36 * S],
            [L.rJar * 0.62, 0.41 * S], [L.rJar * 0.42, 0.41 * S], [0, 0.36 * S]
        ], 14), matTerracotta));
        jarMesh.position.set(-0.78 * S, floorY + 0.03 * S, 1.18 * S);
        jarMesh.rotation.set(0.46, 0.58, -0.52);
        animGroup.add(jarMesh);

        const tuft1 = makeGroundFoliageClump('desert_tuft_1', matTuft, { blades: 7, width: 0.32 * S, height: 0.34 * S, tiltDeg: 28 });
        tuft1.position.set(-1.12 * S, floorY - 0.01 * S, 0.92 * S);
        const tuft2 = makeGroundFoliageClump('desert_tuft_2', matTuft, { blades: 6, width: 0.28 * S, height: 0.30 * S, tiltDeg: 32 });
        tuft2.position.set(1.06 * S, floorY - 0.01 * S, -0.68 * S);
        tuft2.rotation.y = 1.1;
        animGroup.add(tuft1, tuft2);
    }

    addSocket('front_entry', animGroup, [0, floorY + 0.04 * S, L.plinthD * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, floorY + L.duneH * 0.92, -0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinth, { name: 'col_dune_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(mainDune, { name: 'col_dune_crest', type: 'box', parentNode: animGroup, layer: 'terrain' });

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