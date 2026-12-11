// Asset: canyon_dry_creek_bed | Pack: arid_desert | OpenPoly3D V1.0 Recipe
// Sculpted vinyl_chibi red-rock canyon diorama with sunken cracked-mud creek bed,
// wind-eroded hoodoo arch, driftwood, desert flora, optional timber footbridge & trail lantern.

export const meta = {
    id: 'canyon_dry_creek_bed',
    name: 'Canyon Dry Creek Bed',
    pack: 'arid_desert',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['terrain_diorama', 'night_lantern', 'equippable_sockets'],
    sceneTags: ['canyon', 'creek', 'arid', 'desert', 'sandstone', 'diorama', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_rock', options: ['red_rock', 'ochre_badlands', 'twilight_mesa'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        channelWidth: { type: 'number', group: 'proportion', default: 1.45, min: 1.1, max: 1.9, step: 0.15 },
        hasFootbridge: { type: 'boolean', group: 'structure', default: true },
        hasTrailCairnAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Red Rock Crossing',
            values: { colorway: 'red_rock', accentColor: '', channelWidth: 1.45, hasFootbridge: true, hasTrailCairnAndLantern: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Narrow Dry Wash',
            values: { colorway: 'ochre_badlands', accentColor: '', channelWidth: 1.1, hasFootbridge: false, hasTrailCairnAndLantern: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Canyon Gorge',
            values: { colorway: 'red_rock', accentColor: '', channelWidth: 1.9, hasFootbridge: true, hasTrailCairnAndLantern: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Twilight Lantern Wash',
            values: { colorway: 'twilight_mesa', accentColor: '#FF9E2C', channelWidth: 1.45, hasFootbridge: false, hasTrailCairnAndLantern: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Ochre Timber Span',
            values: { colorway: 'ochre_badlands', accentColor: '#E88B38', channelWidth: 1.75, hasFootbridge: true, hasTrailCairnAndLantern: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['desert_canyon_arch', 'cactus_cluster_patch', 'frontier_wooden_signpost', 'arid_oasis_spring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_rock', 'ochre_badlands', 'twilight_mesa'], 'red_rock');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const channelWidth = clamp(options.channelWidth, 1.1, 1.9, 1.45);
    const hasFootbridge = options.hasFootbridge !== undefined ? Boolean(options.hasFootbridge) : true;
    const hasTrailCairnAndLantern = options.hasTrailCairnAndLantern !== undefined ? Boolean(options.hasTrailCairnAndLantern) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, channelWidth, hasFootbridge, hasTrailCairnAndLantern, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_rock: {
            bedrock: '#6E3B2B', rockMain: '#B95B3C', rockStrata: '#D8834E',
            mud: '#C99B6D', sand: '#E2C285', cobble: '#8C7B6E',
            wood: '#8A6444', driftwood: '#BDA88E', cactus: '#4B8E4B',
            sage: '#7A965E', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C'
        },
        ochre_badlands: {
            bedrock: '#685038', rockMain: '#C78A4B', rockStrata: '#E0B26B',
            mud: '#C4A57B', sand: '#E6CFA0', cobble: '#847C70',
            wood: '#7A5636', driftwood: '#C4B39B', cactus: '#529148',
            sage: '#899B62', iron: '#3E434B', brass: '#D4A24C', glow: '#FFB03B'
        },
        twilight_mesa: {
            bedrock: '#4D3342', rockMain: '#8C4E56', rockStrata: '#B86E66',
            mud: '#9E7D70', sand: '#C9A48B', cobble: '#6B6470',
            wood: '#6A4D3E', driftwood: '#A49692', cactus: '#3D7A57',
            sage: '#607D62', iron: '#323844', brass: '#D6A454', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_rock;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthW = (channelWidth + 2.75) * S;
    const plinthD = 3.40 * S;
    const plinthH = 0.24 * S;
    const channelHalfW = channelWidth * 0.5 * S;
    const bankW = (plinthW * 0.5 - 0.08 * S) - channelHalfW;
    const bedTopY = plinthH + 0.04 * S;
    const leftLowH = 0.44 * S;
    const rightLowH = 0.36 * S;

    const L = strictLayout({
        S,
        plinthW, plinthH, plinthD,
        channelHalfW,
        bankW,
        bedTopY,
        leftBankX: channelHalfW + bankW * 0.5,
        rightBankX: -(channelHalfW + bankW * 0.5),
        leftLowH,
        leftLowTopY: bedTopY + leftLowH - 0.03 * S,
        rightLowH,
        rightLowTopY: bedTopY + rightLowH - 0.03 * S,
        bridgeDeckY: bedTopY + leftLowH + 0.07 * S,
        bridgeSpanX: channelWidth * S + 0.62 * S,
        bridgeDepthZ: 0.92 * S,
        hasFootbridge: hasFootbridge ? 1 : 0,
        hasTrailCairnAndLantern: hasTrailCairnAndLantern ? 1 : 0
    });

    const weatherOpt = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');
    const matBedrock = makeMat('mat_creek_bedrock', 'stone_mineral', { color: pal.bedrock, roughness: 0.91, metalness: 0.02, weathering: weatherOpt });
    const matRockMain = makeMat('mat_creek_rock_main', 'stone_mineral', { color: pal.rockMain, roughness: 0.88, metalness: 0.02, weathering: weatherOpt });
    const matRockStrata = makeMat('mat_creek_rock_strata', 'secondary_trim', { color: pal.rockStrata, roughness: 0.85, metalness: 0.02, microKind: 'stone' });
    const matMud = makeMat('mat_creek_mud', 'primary_surface', { color: pal.mud, roughness: 0.90, metalness: 0.01, microKind: 'stone' });
    const matSand = makeMat('mat_creek_sand', 'primary_surface', { color: pal.sand, roughness: 0.89, metalness: 0.01 });
    const matCobble = makeMat('mat_creek_cobble', 'stone_mineral', { color: pal.cobble, roughness: 0.62, metalness: 0.04 });
    const matQuartz = makeMat('mat_creek_quartz', 'secondary_trim', { color: '#EADCC8', roughness: 0.22, metalness: 0.06 });
    const matWood = makeMat('mat_creek_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02 });
    const matDriftwood = makeMat('mat_creek_driftwood', 'wood_natural', { color: pal.driftwood, roughness: 0.78, metalness: 0.02, microKind: 'bark' });
    const matCactus = makeMat('mat_creek_cactus', 'organic_skin', { color: pal.cactus, roughness: 0.44, metalness: 0.03 });
    const matSage = makeMat('mat_creek_sage', 'cloth_accent', { color: pal.sage, roughness: 0.52, metalness: 0.02 });
    const matIron = makeMat('mat_creek_iron', 'metal_hardware', { color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86 });
    const matBrass = makeMat('mat_creek_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlass = makeMat('mat_creek_lantern_glass', 'glass_clear', {
        color: '#DDF2FA', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_creek_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_rock;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_creek_bedrock) matByName.mat_creek_bedrock.color.set(p.bedrock);
        if (matByName.mat_creek_rock_main) matByName.mat_creek_rock_main.color.set(p.rockMain);
        if (matByName.mat_creek_rock_strata) matByName.mat_creek_rock_strata.color.set(p.rockStrata);
        if (matByName.mat_creek_mud) matByName.mat_creek_mud.color.set(p.mud);
        if (matByName.mat_creek_sand) matByName.mat_creek_sand.color.set(p.sand);
        if (matByName.mat_creek_cobble) matByName.mat_creek_cobble.color.set(p.cobble);
        if (matByName.mat_creek_wood) matByName.mat_creek_wood.color.set(p.wood);
        if (matByName.mat_creek_driftwood) matByName.mat_creek_driftwood.color.set(p.driftwood);
        if (matByName.mat_creek_cactus) matByName.mat_creek_cactus.color.set(p.cactus);
        if (matByName.mat_creek_sage) matByName.mat_creek_sage.color.set(p.sage);
        if (matByName.mat_creek_lantern_glow) {
            matByName.mat_creek_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_creek_lantern_glow, g, 0.24);
            setNightEmissive(matByName.mat_creek_lantern_glow, g, 1.55);
        }
    });

    // 1. Primary Diorama Plinth & Sunken Dry Creek Bed
    const baseCollar = markNamedPart(makeMesh('creek_bedrock_plinth', makeRoundedBox(L.plinthW, L.plinthH * 0.62, L.plinthD, 0.08 * S, 2, 2.35), matBedrock));
    baseCollar.position.set(0, L.plinthH * 0.31, 0);
    animGroup.add(baseCollar);

    const upperPlinth = makeMesh('creek_sandstone_deck', makeRoundedBox(L.plinthW - 0.10 * S, L.plinthH * 0.56, L.plinthD - 0.10 * S, 0.07 * S, 2, 2.4), matRockMain);
    upperPlinth.position.set(0, L.plinthH * 0.68, 0);
    animGroup.add(upperPlinth);

    const channelBed = markNamedPart(makeMesh('creek_channel_bed', makeRoundedBox(L.channelHalfW * 2 + 0.22 * S, 0.08 * S, L.plinthD - 0.16 * S, 0.03 * S, 2, 2.5), matSand));
    channelBed.position.set(0, L.bedTopY - 0.04 * S, 0);
    animGroup.add(channelBed);

    const siltBar1 = makeMesh('creek_silt_bar_front', makeSmoothBlob(0.42 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.18, scaleZ: 1.65, seed: 11 }), matSand);
    siltBar1.position.set(-L.channelHalfW * 0.36, L.bedTopY + 0.01 * S, 0.72 * S);
    siltBar1.rotation.y = 0.22;
    const siltBar2 = makeMesh('creek_silt_bar_rear', makeSmoothBlob(0.40 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.05, scaleY: 0.20, scaleZ: 1.55, seed: 23 }), matSand);
    siltBar2.position.set(L.channelHalfW * 0.34, L.bedTopY + 0.01 * S, -0.78 * S);
    siltBar2.rotation.y = -0.18;
    animGroup.add(siltBar1, siltBar2);

    // Cracked sun-baked mudflat polygons curving along the dry wash
    const mudSpecs = [
        [0.08, -1.20, 0.44, 0.38, 0.12],
        [-0.14, -0.68, 0.48, 0.40, -0.18],
        [0.12, -0.18, 0.46, 0.42, 0.24],
        [-0.10, 0.32, 0.50, 0.38, -0.10],
        [0.14, 0.82, 0.45, 0.40, 0.16],
        [-0.08, 1.24, 0.42, 0.34, -0.22],
        [-0.28, -0.12, 0.30, 0.30, 0.42]
    ];
    for (const [idx, [mx, mz, mw, md, rotY]] of mudSpecs.entries()) {
        const clampedX = clamp(mx * S, -(L.channelHalfW - 0.20 * S), L.channelHalfW - 0.20 * S, 0);
        const platePts = [
            [-mw * 0.48 * S, -md * 0.42 * S],
            [mw * 0.36 * S, -md * 0.50 * S],
            [mw * 0.52 * S, md * 0.08 * S],
            [mw * 0.28 * S, md * 0.48 * S],
            [-mw * 0.40 * S, md * 0.44 * S],
            [-mw * 0.52 * S, -md * 0.04 * S]
        ];
        const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, 0.036 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.03 * S }));
        const plate = makeMesh(`creek_mud_plate_${idx + 1}`, plateGeo, matMud);
        plate.position.set(clampedX, L.bedTopY + 0.008 * S, mz * S);
        plate.rotation.set((rand() - 0.5) * 0.04, rotY, (rand() - 0.5) * 0.04);
        animGroup.add(plate);
    }

    // 2. Flanking Stratified Red-Rock Canyon Banks (+X higher cliff, -X stepped terrace)
    const bankGroupLeft = markNamedPart(makeMesh('canyon_bank_left_low', makeRoundedBox(L.bankW, L.leftLowH, L.plinthD - 0.20 * S, 0.08 * S, 2, 2.35, 0.92), matRockMain));
    bankGroupLeft.position.set(L.leftBankX, L.bedTopY + L.leftLowH * 0.5 - 0.03 * S, 0);
    animGroup.add(bankGroupLeft);

    const leftStrataBand = makeMesh('canyon_bank_left_strata', makeRoundedBox(L.bankW * 0.88, 0.14 * S, L.plinthD - 0.36 * S, 0.05 * S, 2, 2.4, 0.94), matRockStrata);
    leftStrataBand.position.set(L.leftBankX + 0.04 * S, L.leftLowTopY + 0.04 * S, -0.04 * S);
    animGroup.add(leftStrataBand);

    const leftUpperCliff = markNamedPart(makeMesh('canyon_bank_left_upper', makeRoundedBox(L.bankW * 0.72, 0.58 * S, L.plinthD * 0.52, 0.08 * S, 2, 2.3, 0.86), matRockMain));
    leftUpperCliff.position.set(L.leftBankX + L.bankW * 0.12, L.leftLowTopY + 0.32 * S, -L.plinthD * 0.18);
    animGroup.add(leftUpperCliff);

    const leftCapLedge = makeMesh('canyon_bank_left_cap', makeRoundedBox(L.bankW * 0.64, 0.18 * S, L.plinthD * 0.44, 0.06 * S, 2, 2.35, 0.90), matRockStrata);
    leftCapLedge.position.set(L.leftBankX + L.bankW * 0.14, L.leftLowTopY + 0.64 * S, -L.plinthD * 0.19);
    animGroup.add(leftCapLedge);

    // Wind-carved porous canyon hoodoo / mini arch on left cliff (makeImplicitBlob + makeFaceted)
    const hoodooGeoRaw = makeImplicitBlob([
        { op: 'add', a: [-0.22 * S, 0, -0.12 * S], b: [-0.14 * S, 0.56 * S, -0.06 * S], r: [0.22 * S, 0.17 * S] },
        { op: 'add', a: [0.24 * S, 0, 0.14 * S], b: [0.16 * S, 0.52 * S, 0.08 * S], r: [0.20 * S, 0.16 * S] },
        { op: 'add', a: [-0.16 * S, 0.54 * S, -0.06 * S], b: [0.18 * S, 0.50 * S, 0.08 * S], r: [0.18 * S, 0.16 * S] },
        { op: 'sub', pos: [0.02 * S, 0.24 * S, 0.02 * S], r: 0.16 * S }
    ], { resolution: 22, blend: 0.10 * S, noiseAmp: 0.024 * S, noiseFreq: 3.2, seed: 42 });
    const hoodooGeo = bakeConvexEdgeHighlight(makeFaceted(hoodooGeoRaw, true));
    const hoodooMesh = markNamedPart(makeMesh('hero_canyon_hoodoo_arch', hoodooGeo, matRockMain));
    hoodooMesh.position.set(L.leftBankX + L.bankW * 0.10, L.leftLowTopY + 0.68 * S, -L.plinthD * 0.18);
    hoodooMesh.rotation.y = 0.34;
    animGroup.add(hoodooMesh);

    // Right bank (-X): gentler stepped terrace + rear bluff for balanced 360° silhouette
    const bankRightLow = markNamedPart(makeMesh('canyon_bank_right_low', makeRoundedBox(L.bankW, L.rightLowH, L.plinthD - 0.22 * S, 0.08 * S, 2, 2.35, 0.92), matRockMain));
    bankRightLow.position.set(L.rightBankX, L.bedTopY + L.rightLowH * 0.5 - 0.03 * S, 0);
    animGroup.add(bankRightLow);

    const rightStrataBand = makeMesh('canyon_bank_right_strata', makeRoundedBox(L.bankW * 0.86, 0.13 * S, L.plinthD - 0.42 * S, 0.05 * S, 2, 2.4, 0.94), matRockStrata);
    rightStrataBand.position.set(L.rightBankX - 0.04 * S, L.rightLowTopY + 0.03 * S, -0.06 * S);
    animGroup.add(rightStrataBand);

    const rightRearBluff = markNamedPart(makeMesh('canyon_bank_right_bluff', makeRoundedBox(L.bankW * 0.68, 0.42 * S, L.plinthD * 0.40, 0.07 * S, 2, 2.35, 0.88), matRockMain));
    rightRearBluff.position.set(L.rightBankX - L.bankW * 0.12, L.rightLowTopY + 0.24 * S, -L.plinthD * 0.24);
    animGroup.add(rightRearBluff);

    const rightBluffCap = makeMesh('canyon_bank_right_cap', makeRoundedBox(L.bankW * 0.56, 0.14 * S, L.plinthD * 0.32, 0.05 * S, 2, 2.4, 0.92), matRockStrata);
    rightBluffCap.position.set(L.rightBankX - L.bankW * 0.13, L.rightLowTopY + 0.47 * S, -L.plinthD * 0.25);
    animGroup.add(rightBluffCap);

    // 3. Petroglyph Sandstone Monolith + 512px Desert Sunburst Decal
    const petroSlab = markNamedPart(makeMesh('canyon_petroglyph_monolith', makeRoundedBox(0.56 * S, 0.62 * S, 0.24 * S, 0.04 * S, 2, 2.45, 0.90), matRockStrata));
    petroSlab.position.set(L.leftBankX - L.bankW * 0.06, L.leftLowTopY + 0.32 * S, L.plinthD * 0.24);
    animGroup.add(petroSlab);

    const petroDecalMat = makeCanvasDecal('mat_creek_petroglyph_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
            bgColor: pal.rockStrata, primaryColor: '#5B2B1E', accentColor: '#F3D299', transparentBg: true
        });
    }, { width: 512, height: 512, roughness: 0.82, metalness: 0.02 });
    mountSurfaceDecal('canyon_petroglyph_carving', petroSlab, petroDecalMat, [0.42 * S, 0.42 * S], {
        face: '+z', surfaceOffset: 0.008 * S, parent: animGroup
    });

    // 4. River-Worn Cobble Boulders & Polished Quartz Pebbles along Creek Margins
    const boulderDefs = [
        [L.channelHalfW - 0.16 * S, 0.54 * S, 0.20, 1.25, 0.72, 1.05, false],
        [L.channelHalfW - 0.12 * S, -0.46 * S, 0.24, 1.10, 0.80, 1.20, false],
        [-(L.channelHalfW - 0.16 * S), 0.18 * S, 0.22, 1.18, 0.74, 1.12, false],
        [-(L.channelHalfW - 0.18 * S), -0.92 * S, 0.26, 1.22, 0.78, 1.04, false],
        [-(L.channelHalfW - 0.14 * S), 1.08 * S, 0.18, 1.15, 0.68, 1.10, false],
        [L.channelHalfW - 0.22 * S, 1.18 * S, 0.16, 1.10, 0.65, 1.18, false],
        [0.18 * S, -0.96 * S, 0.11, 1.30, 0.58, 1.10, true],
        [-0.22 * S, 0.62 * S, 0.10, 1.20, 0.55, 1.15, true],
        [0.06 * S, 1.02 * S, 0.09, 1.25, 0.52, 1.05, true]
    ];
    for (const [bi, [bx, bz, rBld, sx, sy, sz, isQuartz]] of boulderDefs.entries()) {
        const bGeo = makeSmoothBlob(rBld * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 70 + bi * 13 });
        const bMesh = makeMesh(`creek_cobble_${bi + 1}`, bGeo, isQuartz ? matQuartz : matCobble);
        bMesh.position.set(bx, L.bedTopY + rBld * sy * 0.58 * S, bz);
        bMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(bMesh);
    }

    // 5. Bleached Gnarled Driftwood Log Wedged in the Dry Wash
    const driftPts = [
        [-(L.channelHalfW * 0.72), L.bedTopY + 0.08 * S, 0.96 * S],
        [-(L.channelHalfW * 0.22), L.bedTopY + 0.12 * S, 0.76 * S],
        [L.channelHalfW * 0.30, L.bedTopY + 0.11 * S, 0.54 * S],
        [L.channelHalfW * 0.68, L.bedTopY + 0.18 * S, 0.40 * S]
    ];
    const driftTrunk = markNamedPart(makeMesh('creek_driftwood_log', makeTaperedTube(driftPts, [0.095 * S, 0.082 * S, 0.068 * S, 0.044 * S], 12, 8), matDriftwood));
    animGroup.add(driftTrunk);

    const driftBranch1 = makeMesh('creek_driftwood_snag_1', makeTaperedTube([
        [L.channelHalfW * 0.18, L.bedTopY + 0.11 * S, 0.60 * S],
        [L.channelHalfW * 0.36, L.bedTopY + 0.22 * S, 0.72 * S],
        [L.channelHalfW * 0.48, L.bedTopY + 0.32 * S, 0.80 * S]
    ], [0.048 * S, 0.032 * S, 0.016 * S], 8, 7), matDriftwood);
    const driftBranch2 = makeMesh('creek_driftwood_snag_2', makeTaperedTube([
        [-(L.channelHalfW * 0.32), L.bedTopY + 0.11 * S, 0.82 * S],
        [-(L.channelHalfW * 0.44), L.bedTopY + 0.20 * S, 0.66 * S],
        [-(L.channelHalfW * 0.52), L.bedTopY + 0.26 * S, 0.54 * S]
    ], [0.042 * S, 0.026 * S, 0.014 * S], 8, 7), matDriftwood);
    animGroup.add(driftBranch1, driftBranch2);

    // 6. Vinyl-Chibi Desert Cacti & Sagebrush Clumps (Front & Back-3/4 Polish)
    const saguaroX = L.leftBankX + L.bankW * 0.18;
    const saguaroZ = L.plinthD * 0.24;
    const saguaroBaseY = L.leftLowTopY + 0.05 * S;
    const saguaroProfile = [
        [0, 0], [0.11 * S, 0.02 * S], [0.14 * S, 0.14 * S], [0.13 * S, 0.52 * S],
        [0.12 * S, 0.84 * S], [0.09 * S, 0.96 * S], [0, 1.02 * S]
    ];
    const saguaroTrunk = markNamedPart(makeMesh('canyon_saguaro_trunk', makeLatheProfile(saguaroProfile, 12), matCactus));
    saguaroTrunk.position.set(saguaroX, saguaroBaseY, saguaroZ);
    animGroup.add(saguaroTrunk);

    const armL = makeMesh('canyon_saguaro_arm_l', makeTaperedTube([
        [saguaroX + 0.08 * S, saguaroBaseY + 0.44 * S, saguaroZ],
        [saguaroX + 0.26 * S, saguaroBaseY + 0.48 * S, saguaroZ + 0.03 * S],
        [saguaroX + 0.28 * S, saguaroBaseY + 0.78 * S, saguaroZ + 0.04 * S]
    ], [0.075 * S, 0.072 * S, 0.062 * S], 10, 8), matCactus);
    const armR = makeMesh('canyon_saguaro_arm_r', makeTaperedTube([
        [saguaroX - 0.08 * S, saguaroBaseY + 0.34 * S, saguaroZ],
        [saguaroX - 0.24 * S, saguaroBaseY + 0.38 * S, saguaroZ - 0.03 * S],
        [saguaroX - 0.25 * S, saguaroBaseY + 0.64 * S, saguaroZ - 0.04 * S]
    ], [0.070 * S, 0.066 * S, 0.056 * S], 10, 8), matCactus);
    animGroup.add(armL, armR);

    const barrelProfile = [
        [0, 0], [0.12 * S, 0.02 * S], [0.17 * S, 0.14 * S], [0.15 * S, 0.26 * S], [0, 0.31 * S]
    ];
    const barrelCactus = makeMesh('canyon_barrel_cactus', makeLatheProfile(barrelProfile, 12), matCactus);
    barrelCactus.position.set(L.rightBankX - L.bankW * 0.14, L.rightLowTopY + 0.50 * S, -L.plinthD * 0.24);
    animGroup.add(barrelCactus);

    const sageSpecs = [
        [L.leftBankX - L.bankW * 0.18, L.leftLowTopY + 0.10 * S, -L.plinthD * 0.34, 0.20],
        [L.leftBankX + L.bankW * 0.16, L.leftLowTopY + 0.76 * S, -L.plinthD * 0.04, 0.18],
        [L.rightBankX + L.bankW * 0.16, L.rightLowTopY + 0.10 * S, -L.plinthD * 0.32, 0.21],
        [L.rightBankX - L.bankW * 0.16, L.rightLowTopY + 0.10 * S, L.plinthD * 0.32, 0.19],
        [L.rightBankX + L.bankW * 0.12, L.rightLowTopY + 0.10 * S, L.plinthD * 0.10, 0.16]
    ];
    for (const [si, [sx, sy, sz, rSage]] of sageSpecs.entries()) {
        const sGeo = makeSmoothBlob(rSage * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15, seed: 130 + si * 17 });
        const sMesh = makeMesh(`canyon_sagebrush_${si + 1}`, sGeo, matSage);
        sMesh.position.set(sx, sy, sz);
        sMesh.rotation.y = rand() * Math.PI * 2;
        animGroup.add(sMesh);
    }

    // 7. Structural Option A: Weathered Frontier Timber Footbridge Spanning the Creek
    if (hasFootbridge) {
        const bz = -0.14 * S;
        const deckY = L.bridgeDeckY;
        const halfSpan = L.bridgeSpanX * 0.5;

        // Bank abutments seated firmly into both canyon banks
        const abutGeo = makeRoundedBox(0.32 * S, 0.22 * S, L.bridgeDepthZ + 0.12 * S, 0.04 * S, 2, 2.4);
        const abutL = makeMesh('bridge_abutment_l', abutGeo, matBedrock);
        abutL.position.set(halfSpan - 0.14 * S, deckY - 0.12 * S, bz);
        const abutR = makeMesh('bridge_abutment_r', abutGeo, matBedrock);
        abutR.position.set(-(halfSpan - 0.14 * S), deckY - 0.14 * S, bz);
        animGroup.add(abutL, abutR);
        abutGeo.dispose();

        // Twin underside timber stringers
        const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeSpanX, 0.11 * S, 0.12 * S, 0.02 * S, 2, 2.5));
        for (const sz of [-0.30 * S, 0.30 * S]) {
            const st = makeMesh(`bridge_stringer_${sz > 0 ? 'f' : 'b'}`, stringerGeo, matWood);
            st.position.set(0, deckY - 0.06 * S, bz + sz);
            animGroup.add(st);
        }
        stringerGeo.dispose();

        // Chunky weathered deck planks with slight organic tilts
        const plankCount = Math.max(6, Math.round(L.bridgeSpanX / (0.28 * S)));
        const plankW = (L.bridgeSpanX - 0.22 * S) / plankCount - 0.03 * S;
        const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, 0.065 * S, L.bridgeDepthZ, 0.015 * S, 2, 2.5));
        for (let i = 0; i < plankCount; i++) {
            const px = -(L.bridgeSpanX * 0.5 - 0.14 * S) + (i + 0.5) * ((L.bridgeSpanX - 0.28 * S) / plankCount);
            const plank = makeMesh(`bridge_plank_${i + 1}`, plankGeo, i % 3 === 1 ? matDriftwood : matWood);
            plank.position.set(px, deckY + 0.025 * S, bz);
            plank.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.04, (rand() - 0.5) * 0.03);
            animGroup.add(plank);
        }
        plankGeo.dispose();

        // 4 corner posts + iron brackets + rope handrails via makeStrutBetween
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.68 * S, 0.11 * S, 0.02 * S, 2, 2.5));
        const capGeo = makeRoundedBox(0.13 * S, 0.05 * S, 0.13 * S, 0.012 * S, 1, 2.5);
        const postX = halfSpan - 0.16 * S;
        const postZ = L.bridgeDepthZ * 0.5 - 0.05 * S;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const post = markNamedPart(makeMesh(`bridge_post_${tag}`, postGeo, matWood));
                post.position.set(sx * postX, deckY + 0.24 * S, bz + sz * postZ);
                const cap = makeMesh(`bridge_post_cap_${tag}`, capGeo, matIron);
                cap.position.set(sx * postX, deckY + 0.58 * S, bz + sz * postZ);
                animGroup.add(post, cap);
            }
        }
        postGeo.dispose();
        capGeo.dispose();

        for (const sz of [-1, 1]) {
            const zRail = bz + sz * postZ;
            const rTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(`bridge_rail_top_${rTag}`, [-postX, deckY + 0.48 * S, zRail], [postX, deckY + 0.48 * S, zRail], 0.024 * S, matDriftwood, { parent: animGroup, embed: 0.03 * S });
            makeStrutBetween(`bridge_rail_mid_${rTag}`, [-postX, deckY + 0.28 * S, zRail], [postX, deckY + 0.28 * S, zRail], 0.018 * S, matDriftwood, { parent: animGroup, embed: 0.03 * S });
        }
    }

    // 8. Structural Option B: Stacked Trail Cairn & Crooked Frontier Lantern Post
    if (hasTrailCairnAndLantern) {
        const cairnX = L.rightBankX - L.bankW * 0.14;
        const cairnZ = L.plinthD * 0.08;
        const cairnBaseY = L.rightLowTopY + 0.06 * S;
        const cairnRadii = [0.16, 0.125, 0.095, 0.065];
        let curY = cairnBaseY;
        for (const [ci, rStone] of cairnRadii.entries()) {
            const cGeo = makeSmoothBlob(rStone * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.54, scaleZ: 1.15, seed: 210 + ci * 19 });
            const cMesh = makeMesh(`trail_cairn_stone_${ci + 1}`, cGeo, ci % 2 === 0 ? matRockStrata : matCobble);
            const hHalf = rStone * 0.54 * S;
            cMesh.position.set(cairnX + (ci % 2 === 0 ? 0.01 : -0.01) * S, curY + hHalf * 0.85, cairnZ);
            cMesh.rotation.y = ci * 0.9;
            animGroup.add(cMesh);
            curY += hHalf * 1.48;
        }

        const postX = L.rightBankX + L.bankW * 0.08;
        const postZ = L.plinthD * 0.26;
        const postBaseY = L.rightLowTopY + 0.02 * S;
        const lanternPost = markNamedPart(makeMesh('trail_lantern_post', makeTaperedTube([
            [postX, postBaseY - 0.06 * S, postZ],
            [postX - 0.03 * S, postBaseY + 0.56 * S, postZ - 0.02 * S],
            [postX + 0.02 * S, postBaseY + 1.12 * S, postZ]
        ], [0.068 * S, 0.056 * S, 0.048 * S], 10, 8), matWood));
        animGroup.add(lanternPost);

        const armEndX = postX + 0.34 * S;
        const armY = postBaseY + 1.04 * S;
        makeStrutBetween('trail_lantern_arm', [postX - 0.02 * S, armY, postZ], [armEndX, armY + 0.02 * S, postZ], 0.034 * S, matWood, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('trail_lantern_brace', [postX, armY - 0.24 * S, postZ], [postX + 0.22 * S, armY, postZ], 0.022 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lanCenterY = armY - 0.22 * S;
        makeStrutBetween('trail_lantern_chain', [armEndX - 0.03 * S, armY + 0.01 * S, postZ], [armEndX - 0.03 * S, lanCenterY + 0.11 * S, postZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.015 * S });

        const lanCapProfile = [[0, 0], [0.11 * S, 0.01 * S], [0.06 * S, 0.07 * S], [0, 0.09 * S]];
        const lanCap = makeMesh('trail_lantern_cap', makeLatheProfile(lanCapProfile, 8), matBrass);
        lanCap.position.set(armEndX - 0.03 * S, lanCenterY + 0.07 * S, postZ);
        const lanBase = makeMesh('trail_lantern_base', makeRoundedBox(0.16 * S, 0.045 * S, 0.16 * S, 0.012 * S, 1, 2.5), matBrass);
        lanBase.position.set(armEndX - 0.03 * S, lanCenterY - 0.10 * S, postZ);
        const lanCore = markNamedPart(makeMesh('trail_lantern_core', makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 8, amp: 0.04, scaleY: 1.35 }), matGlow, false));
        lanCore.position.set(armEndX - 0.03 * S, lanCenterY - 0.01 * S, postZ);
        const lanGlass = makeMesh('trail_lantern_glass', makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.02 * S, 1, 2.5), matGlass, false);
        lanGlass.position.set(armEndX - 0.03 * S, lanCenterY - 0.01 * S, postZ);
        animGroup.add(lanCap, lanBase, lanCore, lanGlass);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('entry_port', animGroup, [0, L.bedTopY, L.plinthD * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('exit_port', animGroup, [0, L.bedTopY, -L.plinthD * 0.45], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('tile_center', animGroup, [0, hasFootbridge ? L.bridgeDeckY + 0.06 * S : L.bedTopY + 0.02 * S, hasFootbridge ? -0.14 * S : 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [L.rightBankX, L.rightLowTopY + 0.04 * S, L.plinthD * 0.36], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([baseCollar, upperPlinth, channelBed], { name: 'col_creek_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([bankGroupLeft, leftUpperCliff, hoodooMesh], { name: 'col_bank_left', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([bankRightLow, rightRearBluff], { name: 'col_bank_right', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}