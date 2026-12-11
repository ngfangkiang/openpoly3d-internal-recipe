// Asset: aqueduct_waterfall_block | Pack: water_river | OpenPoly3D V1.0 Recipe
// Modular 2.0m Roman-style vaulted stone aqueduct block with spillway weir, curved waterfall cascade, and plunge basin.

export const meta = {
    id: 'aqueduct_waterfall_block',
    name: 'Aqueduct Waterfall Block',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'water_channel', 'waterfall_cascade', 'tiling_aqueduct'],
    sceneTags: ['aqueduct', 'waterfall', 'water', 'river', 'modular', 'stone', 'arch', 'block'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'travertine_roman', options: ['travertine_roman', 'mossy_ruin', 'basalt_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        blockHeight: { type: 'number', group: 'proportion', default: 2.4, min: 2.0, max: 3.0, step: 0.2 },
        waterFlow: { type: 'number', group: 'proportion', default: 0.75, min: 0.4, max: 1.0, step: 0.15 },
        hasSluiceAndLantern: { type: 'boolean', group: 'structure', default: true },
        hasMossAndRocks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Travertine Cascade',
            values: { colorway: 'travertine_roman', accentColor: '', blockHeight: 2.4, waterFlow: 0.75, hasSluiceAndLantern: true, hasMossAndRocks: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Aqueduct',
            values: { colorway: 'travertine_roman', accentColor: '', blockHeight: 2.0, waterFlow: 0.4, hasSluiceAndLantern: false, hasMossAndRocks: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Full-Flow Weir',
            values: { colorway: 'travertine_roman', accentColor: '#2EC4E6', blockHeight: 3.0, waterFlow: 1.0, hasSluiceAndLantern: true, hasMossAndRocks: true, nightMode: false }
        },
        night_or_state: {
            label: 'Moonlit Basalt Night',
            values: { colorway: 'basalt_citadel', accentColor: '#FF9E2C', blockHeight: 2.6, waterFlow: 0.85, hasSluiceAndLantern: true, hasMossAndRocks: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Ruin Spillway',
            values: { colorway: 'mossy_ruin', accentColor: '#3FE0C5', blockHeight: 2.2, waterFlow: 0.55, hasSluiceAndLantern: false, hasMossAndRocks: true, nightMode: false }
        }
    },
    relatedAssets: ['aqueduct_straight_block', 'river_sluice_gate_block', 'stone_river_corner_block', 'watermill_wheel_house'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLoftSurface,
        makeSmoothBlob, makeFaceted, makeGroundFoliageClump, makeShockwaveRingGeo,
        makeVfxAlphaGradient, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['travertine_roman', 'mossy_ruin', 'basalt_citadel'], 'travertine_roman');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const blockHeight = clamp(options.blockHeight, 2.0, 3.0, 2.4);
    const waterFlow = clamp(options.waterFlow, 0.4, 1.0, 0.75);
    const hasSluiceAndLantern = options.hasSluiceAndLantern !== undefined ? Boolean(options.hasSluiceAndLantern) : true;
    const hasMossAndRocks = options.hasMossAndRocks !== undefined ? Boolean(options.hasMossAndRocks) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, blockHeight, waterFlow, hasSluiceAndLantern, hasMossAndRocks, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        travertine_roman: {
            stone: '#C6B397',
            trim: '#9C876B',
            bed: '#5D666E',
            bronze: '#B88A44',
            iron: '#3A414A',
            water: '#37B8E8',
            foam: '#EEF8FF',
            moss: '#4F8F46',
            lantern: '#FF9E2C'
        },
        mossy_ruin: {
            stone: '#7E8A80',
            trim: '#5A665D',
            bed: '#3F4B45',
            bronze: '#8E7B48',
            iron: '#30383E',
            water: '#2FBCA8',
            foam: '#E6FBF7',
            moss: '#3E8242',
            lantern: '#3FE0C5'
        },
        basalt_citadel: {
            stone: '#525A66',
            trim: '#3B424D',
            bed: '#292F38',
            bronze: '#C99646',
            iron: '#282E36',
            water: '#299CE0',
            foam: '#DCF2FF',
            moss: '#396B4B',
            lantern: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.travertine_roman;
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const spillW = 0.56 + waterFlow * 0.42;
    const channelFloorY = blockHeight - 0.46;
    const archW = 0.94;
    const archSpringY = Math.max(0.76, channelFloorY - 0.54);

    const L = strictLayout({
        blockW: 2.0,
        blockH: blockHeight,
        blockD: 1.80,
        plinthH: 0.16,
        basinWallH: 0.22,
        basinWaterY: 0.31,
        aqueductCenterZ: -0.36,
        aqueductD: 1.04,
        archW,
        sidePierW: (2.0 - archW) * 0.5,
        archSpringY,
        channelFloorY,
        corniceH: 0.12,
        parapetH: 0.30,
        parapetD: 0.16,
        spillW,
        parapetSideW: (2.0 - spillW) * 0.5,
        channelWaterY: channelFloorY + 0.25,
        waterfallLipZ: 0.28,
        plungeZ: 0.48,
        waterFlow
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matStone = makeMat('mat_aq_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.blockH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_aq_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.blockH], weathering: 'subtle'
    });
    const matBed = makeMat('mat_aq_bed', 'stone_mineral', {
        color: pal.bed, roughness: 0.78, metalness: 0.04, aoYRange: [0, L.blockH]
    });
    const matBronze = makeMat('mat_aq_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_aq_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
    });
    const matMoss = makeMat('mat_aq_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'bark'
    });

    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', {
        size: 256, wrap: 'repeat', seed: 41, colorRamp: ['#FFFFFF', '#CCF2FF', '#7AD9FF']
    });
    const matWater = makeMat('mat_aq_water', 'glass_clear', {
        color: pal.water,
        map: causticsTex,
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.84,
        depthWrite: false,
        renderOrder: 2,
        dayEmissive: pal.water,
        dayEmissiveIntensity: 0.06,
        nightEmissive: pal.water,
        nightEmissiveIntensity: 0.22
    });
    registerMaterialEffect(matWater, { scrollUV: [0, 0.38], pulseHz: 0.5, pulseAmpRange: [0.92, 1.08] });

    const matFoam = makeMat('mat_aq_foam', 'secondary_trim', {
        color: pal.foam,
        roughness: 0.42,
        metalness: 0.02,
        dayEmissive: pal.foam,
        dayEmissiveIntensity: 0.04,
        nightEmissive: pal.foam,
        nightEmissiveIntensity: 0.24
    });

    const matLantern = makeMat('mat_aq_lantern', 'emissive_core', {
        color: lanternHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: lanternHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: lanternHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: lanternHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const gaugeDecalMat = makeCanvasDecal('mat_aq_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#3B342C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#EDE0C8';
        ctx.font = 'bold 34px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AQUA IV', w * 0.5, h * 0.24, w * 0.82);
        const marks = ['III', 'II', 'I'];
        for (let i = 0; i < marks.length; i++) {
            const y = h * (0.46 + i * 0.19);
            ctx.fillStyle = '#D4A24C';
            ctx.fillRect(w * 0.16, y - 3, w * 0.22, 6);
            ctx.fillStyle = '#EDE0C8';
            ctx.font = 'bold 28px serif';
            ctx.fillText(marks[i], w * 0.66, y, w * 0.34);
        }
    }, { width: 256, height: 256, roughness: 0.62, metalness: 0.15, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.travertine_roman;
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_aq_stone) matByName.mat_aq_stone.color.set(p.stone);
        if (matByName.mat_aq_trim) matByName.mat_aq_trim.color.set(p.trim);
        if (matByName.mat_aq_bed) matByName.mat_aq_bed.color.set(p.bed);
        if (matByName.mat_aq_bronze) matByName.mat_aq_bronze.color.set(p.bronze);
        if (matByName.mat_aq_iron) matByName.mat_aq_iron.color.set(p.iron);
        if (matByName.mat_aq_moss) matByName.mat_aq_moss.color.set(p.moss);
        if (matByName.mat_aq_water) {
            matByName.mat_aq_water.color.set(p.water);
            setDayEmissive(matByName.mat_aq_water, p.water, 0.06);
            setNightEmissive(matByName.mat_aq_water, p.water, 0.22);
        }
        if (matByName.mat_aq_foam) {
            matByName.mat_aq_foam.color.set(p.foam);
            setDayEmissive(matByName.mat_aq_foam, p.foam, 0.04);
            setNightEmissive(matByName.mat_aq_foam, p.foam, 0.24);
        }
        if (matByName.mat_aq_lantern) {
            matByName.mat_aq_lantern.color.set(lHex);
            setDayEmissive(matByName.mat_aq_lantern, lHex, 0.35);
            setNightEmissive(matByName.mat_aq_lantern, lHex, 1.65);
        }
    });

    // 1. Foundation Plinth & Plunge Basin (Locked 2.000m X-tiling)
    const plinthBase = markNamedPart(makeMesh(
        'aqueduct_plinth_base',
        makeRoundedBox(L.blockW, L.plinthH, L.blockD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const basinWallFront = markNamedPart(makeMesh(
        'basin_front_wall',
        makeRoundedBox(L.blockW, L.basinWallH, 0.22, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    basinWallFront.position.set(0, L.plinthH + L.basinWallH * 0.5, 0.77);
    animGroup.add(basinWallFront);

    const basinCurbCap = markNamedPart(makeMesh(
        'basin_front_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.blockW - 0.016, 0.052, 0.27, 0.014, 1, smoothVal)),
        matTrim
    ));
    basinCurbCap.position.set(0, L.plinthH + L.basinWallH + 0.022, 0.77);
    animGroup.add(basinCurbCap);

    const basinFloor = markNamedPart(makeMesh(
        'basin_riverbed_floor',
        makeRoundedBox(L.blockW - 0.016, 0.04, 0.64, 0.008, 1, 2.5),
        matBed
    ));
    basinFloor.position.set(0, L.plinthH + 0.016, 0.40);
    animGroup.add(basinFloor);

    const basinWater = markNamedPart(makeMesh(
        'water_surface',
        makeRoundedBox(L.blockW, 0.04, 0.54, 0.006, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWater,
        false
    ));
    basinWater.position.set(0, L.basinWaterY, 0.40);
    animGroup.add(basinWater);

    // 2. Aqueduct Side Piers, Impost Capitals, Arch Spandrel & Keystones
    const pierH = L.channelFloorY - L.plinthH;
    const pierGeo = makeRoundedBox(L.sidePierW, pierH, L.aqueductD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(L.sidePierW - 0.018, 0.26, L.aqueductD + 0.08, 0.014, 1, smoothVal);
    const impostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sidePierW - 0.018, 0.11, L.aqueductD + 0.10, 0.014, 1, smoothVal));
    let frontPierRight = null;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.blockW * 0.5 - L.sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`aqueduct_pier_${tag}`, pierGeo, matStone));
        pier.position.set(px, L.plinthH + pierH * 0.5, L.aqueductCenterZ);
        animGroup.add(pier);
        if (sgn < 0) frontPierRight = pier;

        const dado = makeMesh(`pier_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(px, L.plinthH + 0.13, L.aqueductCenterZ);
        animGroup.add(dado);

        const impost = makeMesh(`pier_impost_${tag}`, impostGeo, matTrim);
        impost.position.set(px, L.archSpringY, L.aqueductCenterZ);
        animGroup.add(impost);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    impostGeo.dispose();

    // True Vaulted Arch Spandrel bridging between left and right piers
    const archHalfW = L.archW * 0.5;
    const archRise = Math.min(archHalfW * 0.92, L.channelFloorY - L.archSpringY - 0.08);
    const spandrelTop = L.channelFloorY - L.archSpringY;
    const archPts = [[-archHalfW, spandrelTop], [archHalfW, spandrelTop], [archHalfW, 0]];
    const archSegs = 12;
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        archPts.push([Math.cos(ang) * archHalfW, Math.sin(ang) * archRise]);
    }
    const spandrelGeo = makeBeveledExtrude(archPts, L.aqueductD - 0.04, 0.012, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.008
    });
    const spandrel = markNamedPart(makeMesh('aqueduct_arch_spandrel', spandrelGeo, matStone));
    spandrel.position.set(0, L.archSpringY, L.aqueductCenterZ);
    animGroup.add(spandrel);
    spandrelGeo.dispose();

    // Recessed under-arch dark wet masonry liner for deep shadow relief
    const underArchBack = markNamedPart(makeMesh(
        'arch_vault_backdrop',
        makeRoundedBox(L.archW + 0.04, L.archSpringY - L.plinthH + archRise * 0.65, 0.16, 0.01, 1, 2.4),
        matBed
    ));
    underArchBack.position.set(0, L.plinthH + (L.archSpringY - L.plinthH + archRise * 0.65) * 0.5, -0.78);
    animGroup.add(underArchBack);

    // Front & Back Arch Keystones (4-view polish)
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.11, 0.14], [0.11, 0.14], [0.075, -0.14], [-0.075, -0.14]],
        0.10, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    for (const [kTag, kz] of [['front', L.aqueductCenterZ + L.aqueductD * 0.5 - 0.01], ['back', L.aqueductCenterZ - L.aqueductD * 0.5 + 0.01]]) {
        const ks = markNamedPart(makeMesh(`arch_keystone_${kTag}`, keystoneGeo, matTrim));
        ks.position.set(0, L.archSpringY + archRise + 0.02, kz);
        animGroup.add(ks);
    }
    keystoneGeo.dispose();

    // Protruding ashlar relief stones on front and back piers (strictly inboard of |x| <= 0.90)
    const ashlarSpecs = [
        [-0.76, L.plinthH + 0.44, L.aqueductCenterZ + L.aqueductD * 0.5 + 0.008, 0.24, 0.12],
        [0.74, L.plinthH + 0.72, L.aqueductCenterZ + L.aqueductD * 0.5 + 0.008, 0.22, 0.11],
        [-0.74, L.plinthH + 0.62, L.aqueductCenterZ - L.aqueductD * 0.5 - 0.008, 0.25, 0.13],
        [0.75, L.plinthH + 0.38, L.aqueductCenterZ - L.aqueductD * 0.5 - 0.008, 0.23, 0.12],
        [0.72, L.channelFloorY - 0.24, L.aqueductCenterZ - L.aqueductD * 0.5 - 0.008, 0.22, 0.11],
        [-0.72, L.channelFloorY - 0.28, L.aqueductCenterZ - L.aqueductD * 0.5 - 0.008, 0.24, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`aqueduct_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.028, 0.008, 1, 2.4), matTrim);
        block.position.set(ax, ay, az);
        animGroup.add(block);
    }

    // Water-level gauge plaque decal on front-right pier
    if (frontPierRight) {
        mountSurfaceDecal('aqueduct_gauge_plaque', frontPierRight, gaugeDecalMat, [0.24, 0.24], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.005,
            offsetUV: [0, -0.06],
            conformToSurface: 'auto'
        });
    }

    // 3. Upper Aqueduct Cornice, Water Channel Specus, Parapets & Spillway Weir
    const cornice = markNamedPart(makeMesh(
        'aqueduct_cornice',
        makeRoundedBox(L.blockW, L.corniceH, L.aqueductD + 0.12, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.channelFloorY + L.corniceH * 0.5, L.aqueductCenterZ);
    animGroup.add(cornice);

    const channelBedY = L.channelFloorY + L.corniceH;
    const channelBed = markNamedPart(makeMesh(
        'aqueduct_channel_bed',
        makeRoundedBox(L.blockW, 0.08, L.aqueductD - 0.06, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matBed
    ));
    channelBed.position.set(0, channelBedY + 0.04, L.aqueductCenterZ);
    animGroup.add(channelBed);

    const parapetBack = markNamedPart(makeMesh(
        'parapet_back_wall',
        makeRoundedBox(L.blockW, L.parapetH, L.parapetD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matStone
    ));
    parapetBack.position.set(0, channelBedY + L.parapetH * 0.5, L.aqueductCenterZ - L.aqueductD * 0.5 + L.parapetD * 0.5);
    animGroup.add(parapetBack);

    const parapetBackCap = makeMesh(
        'parapet_back_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.blockW - 0.016, 0.048, L.parapetD + 0.05, 0.012, 1, smoothVal)),
        matTrim
    );
    parapetBackCap.position.set(0, channelBedY + L.parapetH + 0.02, L.aqueductCenterZ - L.aqueductD * 0.5 + L.parapetD * 0.5);
    animGroup.add(parapetBackCap);

    const frontParapetZ = L.aqueductCenterZ + L.aqueductD * 0.5 - L.parapetD * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (L.blockW * 0.5 - L.parapetSideW * 0.5);
        const pWall = markNamedPart(makeMesh(
            `parapet_front_${tag}`,
            makeRoundedBox(L.parapetSideW, L.parapetH, L.parapetD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
            matStone
        ));
        pWall.position.set(px, channelBedY + L.parapetH * 0.5, frontParapetZ);
        animGroup.add(pWall);

        const pCap = makeMesh(
            `parapet_front_cap_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.parapetSideW - 0.016, 0.048, L.parapetD + 0.05, 0.012, 1, smoothVal)),
            matTrim
        );
        pCap.position.set(px, channelBedY + L.parapetH + 0.02, frontParapetZ);
        animGroup.add(pCap);
    }

    // Sculpted stone spillway chute & cheek curbs
    const spillLip = markNamedPart(makeMesh(
        'waterfall_spillway_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spillW + 0.06, 0.075, 0.30, 0.014, 2, smoothVal)),
        matTrim
    ));
    spillLip.position.set(0, channelBedY + 0.08, frontParapetZ + 0.11);
    animGroup.add(spillLip);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = makeMesh(
            `spillway_cheek_${tag}`,
            makeRoundedBox(0.068, 0.16, 0.28, 0.012, 1, smoothVal),
            matTrim
        );
        cheek.position.set(sgn * (L.spillW * 0.5 + 0.028), channelBedY + 0.15, frontParapetZ + 0.10);
        animGroup.add(cheek);
    }

    // Upper flowing aqueduct water stream (tiles across X = ±1.000m)
    const upperStream = markNamedPart(makeMesh(
        'upper_water_stream',
        makeRoundedBox(L.blockW, 0.05, L.aqueductD - L.parapetD * 2 - 0.04, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matWater,
        false
    ));
    upperStream.position.set(0, L.channelWaterY, L.aqueductCenterZ);
    animGroup.add(upperStream);

    // 4. Curved Sculpted Waterfall Cascade & Plunge Foam
    const fallStartY = L.channelWaterY;
    const fallEndY = L.basinWaterY - 0.04;
    const fallDrop = fallStartY - fallEndY;
    const fallPath = [
        [0, fallStartY, frontParapetZ - 0.08],
        [0, fallStartY - 0.01, L.waterfallLipZ - 0.02],
        [0, fallStartY - fallDrop * 0.14, L.waterfallLipZ + 0.09],
        [0, fallStartY - fallDrop * 0.42, L.waterfallLipZ + 0.16],
        [0, fallStartY - fallDrop * 0.74, L.plungeZ - 0.01],
        [0, fallEndY, L.plungeZ + 0.02]
    ];
    const fallHalfW = (L.spillW - 0.08) * 0.5;
    const fallThick = 0.036 + L.waterFlow * 0.028;
    const waterfallGeo = makeLoftSurface(fallPath, [
        { t: 0.0, profile: 'rect', scaleX: fallHalfW * 0.96, scaleY: fallThick * 0.75 },
        { t: 0.25, profile: 'rect', scaleX: fallHalfW, scaleY: fallThick },
        { t: 0.7, profile: 'rect', scaleX: fallHalfW * 1.04, scaleY: fallThick * 1.05 },
        { t: 1.0, profile: 'rect', scaleX: fallHalfW * 1.12, scaleY: fallThick * 1.18 }
    ], { tubularSeg: 18, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
    const waterfallMain = markNamedPart(makeMesh('waterfall_cascade', waterfallGeo, matWater, false));
    animGroup.add(waterfallMain);
    waterfallGeo.dispose();

    // Crest foam bar & plunge-pool frothy foam puffs
    const crestFoam = markNamedPart(makeMesh(
        'waterfall_crest_foam',
        makeSmoothBlob(0.055, { wSeg: 12, hSeg: 8, amp: 0.14, scaleX: fallHalfW * 17.0, scaleY: 0.85, scaleZ: 1.35, seed: 12 }),
        matFoam,
        false
    ));
    crestFoam.position.set(0, fallStartY + 0.01, L.waterfallLipZ + 0.02);
    animGroup.add(crestFoam);

    const foamCount = Math.round(5 + L.waterFlow * 3);
    for (let i = 0; i < foamCount; i++) {
        const u = foamCount > 1 ? (i / (foamCount - 1)) * 2 - 1 : 0;
        const fx = u * (fallHalfW + 0.06);
        const fz = L.plungeZ + 0.02 + Math.cos(u * 2.1) * 0.07;
        const rFoam = (0.065 + (1 - Math.abs(u)) * 0.045) * (0.82 + L.waterFlow * 0.24);
        const puff = makeMesh(
            `splash_foam_${i + 1}`,
            makeSmoothBlob(rFoam, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.15, seed: 20 + i }),
            matFoam,
            false
        );
        puff.position.set(fx, L.basinWaterY + rFoam * 0.25, fz);
        animGroup.add(puff);
    }

    const rippleGeo = makeShockwaveRingGeo(fallHalfW * 0.65, fallHalfW * 1.28 + 0.12, 0.018, {
        radialSeg: 20, ringSeg: 4, waveCount: 6, waveAmp: 0.012
    });
    const splashRipple = markNamedPart(makeMesh('splash_ripple_ring', rippleGeo, matFoam, false));
    splashRipple.position.set(0, L.basinWaterY + 0.018, L.plungeZ + 0.02);
    splashRipple.scale.set(1.0, 1.0, 0.42);
    animGroup.add(splashRipple);
    rippleGeo.dispose();

    // 5. Structure Knob 1: Bronze Sluice Gate & Asymmetric Stone Lantern
    if (hasSluiceAndLantern) {
        const postH = 0.56;
        const postBaseY = channelBedY + L.parapetH;
        const sluiceHalfW = L.spillW * 0.5 + 0.05;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, postH, 0.064, 0.01, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const post = markNamedPart(makeMesh(`sluice_post_${tag}`, postGeo, matIron));
            post.position.set(sgn * sluiceHalfW, postBaseY + postH * 0.5 - 0.04, frontParapetZ);
            animGroup.add(post);
        }
        postGeo.dispose();

        const crossbar = markNamedPart(makeMesh(
            'sluice_crossbar',
            bakeConvexEdgeHighlight(makeRoundedBox(sluiceHalfW * 2 + 0.14, 0.072, 0.084, 0.012, 1, 2.5)),
            matBronze
        ));
        crossbar.position.set(0, postBaseY + postH - 0.04, frontParapetZ);
        animGroup.add(crossbar);

        const gateLiftY = postBaseY + 0.04 + L.waterFlow * 0.14;
        const gateBeam = makeMesh(
            'sluice_gate_beam',
            makeRoundedBox(L.spillW + 0.02, 0.055, 0.042, 0.008, 1, 2.5),
            matIron
        );
        gateBeam.position.set(0, gateLiftY, frontParapetZ);
        animGroup.add(gateBeam);

        const barGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.22, 6);
        for (let b = -2; b <= 2; b++) {
            const bar = makeMesh(`sluice_bar_${b + 3}`, barGeo, matIron);
            bar.position.set(b * (L.spillW * 0.18), gateLiftY - 0.10, frontParapetZ);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const rWheel = 0.11;
        const wheelRimGeo = new THREE.TorusGeometry(rWheel, 0.016, 6, 16);
        const sluiceWheel = markNamedPart(makeMesh('sluice_handwheel', wheelRimGeo, matBronze));
        sluiceWheel.position.set(0, postBaseY + postH + 0.09, frontParapetZ + 0.05);
        animGroup.add(sluiceWheel);
        wheelRimGeo.dispose();

        const spokeGeo = new THREE.CylinderGeometry(0.009, 0.009, rWheel * 1.9, 6);
        for (let s = 0; s < 2; s++) {
            const spoke = makeMesh(`sluice_wheel_spoke_${s + 1}`, spokeGeo, matBronze);
            spoke.position.copy(sluiceWheel.position);
            spoke.rotation.z = s * Math.PI * 0.5;
            animGroup.add(spoke);
        }
        spokeGeo.dispose();

        // Asymmetric Stone & Bronze Lantern on Left Front Parapet (inboard of x <= 0.94)
        const lanX = Math.min(0.84, L.blockW * 0.5 - L.parapetSideW * 0.5);
        const lanBaseY = channelBedY + L.parapetH + 0.04;
        const lanPedestal = markNamedPart(makeMesh(
            'lantern_pedestal',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.12, 0.16, 0.012, 1, smoothVal)),
            matTrim
        ));
        lanPedestal.position.set(lanX, lanBaseY + 0.05, frontParapetZ);
        animGroup.add(lanPedestal);

        const lanCore = markNamedPart(makeMesh(
            'lantern_glow_core',
            makeFaceted(new THREE.OctahedronGeometry(0.068, 0)),
            matLantern,
            false
        ));
        lanCore.position.set(lanX, lanBaseY + 0.19, frontParapetZ);
        animGroup.add(lanCore);

        const lanFrameGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.17, 6);
        for (const [ci, [cx, cz]] of [[-0.055, -0.055], [0.055, -0.055], [-0.055, 0.055], [0.055, 0.055]].entries()) {
            const pillar = makeMesh(`lantern_strut_${ci + 1}`, lanFrameGeo, matBronze);
            pillar.position.set(lanX + cx, lanBaseY + 0.19, frontParapetZ + cz);
            animGroup.add(pillar);
        }
        lanFrameGeo.dispose();

        const lanCap = markNamedPart(makeMesh(
            'lantern_roof_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.075, 0.20, 0.016, 1, 2.4, 0.45)),
            matBronze
        ));
        lanCap.position.set(lanX, lanBaseY + 0.30, frontParapetZ);
        animGroup.add(lanCap);
    }

    // 6. Structure Knob 2: Moss Cushions, River Rocks & Basin Reeds (strictly |x| <= 0.90)
    if (hasMossAndRocks) {
        const mossSpots = [
            [-0.78, L.channelFloorY + L.corniceH + 0.01, frontParapetZ + 0.09, 0.11, 1.4, 0.65, 0.9],
            [0.74, L.channelFloorY + L.corniceH + 0.01, frontParapetZ + 0.08, 0.10, 1.3, 0.6, 0.85],
            [-0.46, L.archSpringY + 0.08, L.aqueductCenterZ + L.aqueductD * 0.5 + 0.02, 0.085, 1.1, 0.75, 0.7],
            [0.52, L.channelFloorY + 0.04, L.aqueductCenterZ - L.aqueductD * 0.5 - 0.02, 0.095, 1.35, 0.65, 0.75]
        ];
        for (let i = 0; i < mossSpots.length; i++) {
            const [mx, my, mz, mr, sx, sy, sz] = mossSpots[i];
            const moss = makeMesh(
                `aqueduct_moss_${i + 1}`,
                makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.22, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 60 + i }),
                matMoss
            );
            moss.position.set(mx, my, mz);
            moss.rotation.z = (rand() - 0.5) * 0.12;
            animGroup.add(moss);
        }

        const rockSpecs = [
            [-0.74, L.plinthH + 0.08, 0.42, 0.14, 1.25, 0.78, 1.05],
            [0.76, L.plinthH + 0.07, 0.48, 0.13, 1.15, 0.72, 1.10],
            [-0.54, L.plinthH + 0.05, 0.58, 0.095, 1.20, 0.65, 0.95],
            [0.56, L.plinthH + 0.06, 0.34, 0.105, 1.10, 0.70, 1.05],
            [-0.82, L.plinthH + 0.24, 0.76, 0.075, 1.15, 0.68, 0.95]
        ];
        for (let i = 0; i < rockSpecs.length; i++) {
            const [rx, ry, rz, rr, sx, sy, sz] = rockSpecs[i];
            const rock = makeMesh(
                `basin_river_rock_${i + 1}`,
                makeSmoothBlob(rr, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 80 + i }),
                i % 2 === 0 ? matBed : matTrim
            );
            rock.position.set(rx, ry, rz);
            rock.rotation.y = rand() * Math.PI;
            animGroup.add(rock);
        }

        for (const [ri, [rx, rz]] of [[-0.84, 0.58], [0.84, 0.56]].entries()) {
            const reed = makeGroundFoliageClump(`basin_reed_clump_${ri + 1}`, matMoss, {
                blades: 7, width: 0.045, height: 0.28, tiltDeg: 18
            });
            reed.position.set(rx, L.plinthH + 0.02, rz);
            animGroup.add(reed);
        }
    }

    // 7. Modular 2.0m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'], provides: 'pipe_port' });
    addSocket('front_entry', animGroup, [0, 0, 0.90], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('top_stack', animGroup, [0, L.blockH, L.aqueductCenterZ], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinthBase, spandrel, cornice, parapetBack], {
        name: 'col_aqueduct_main', type: 'box', parentNode: animGroup, layer: 'architecture'
    });
    addAutoCollider([basinWallFront, basinFloor], {
        name: 'col_plunge_basin', type: 'box', parentNode: animGroup, layer: 'terrain'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}