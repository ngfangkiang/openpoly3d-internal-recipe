// Asset: hanging_garden_block | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Terraced 2m modular hanging garden block with recessed arches, stepped planters, cascading vines, and aqueduct spillway.

export const meta = {
    id: 'hanging_garden_block',
    name: 'Hanging Garden Block',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'terraced_planter', 'water_channel', 'night_lantern'],
    sceneTags: ['hanging_garden', 'modular', 'block', 'terrace', 'planter', 'vine', 'arch', 'babylon', 'solarpunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'babylon_sandstone', options: ['babylon_sandstone', 'solarpunk_ivory', 'mossy_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 2.8, min: 2.4, max: 3.4, step: 0.2 },
        terraceTiers: { type: 'integer', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasWaterSpillway: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Babylon Terraced Block', values: { colorway: 'babylon_sandstone', accentColor: '', wallHeight: 2.8, terraceTiers: 2, hasWaterSpillway: true, nightMode: false } },
        compact_min: { label: 'Low Single Planter', values: { colorway: 'babylon_sandstone', accentColor: '', wallHeight: 2.4, terraceTiers: 1, hasWaterSpillway: false, nightMode: false } },
        grand_max: { label: 'Solarpunk Triple Cascade', values: { colorway: 'solarpunk_ivory', accentColor: '', wallHeight: 3.4, terraceTiers: 3, hasWaterSpillway: true, nightMode: false } },
        night_or_state: { label: 'Lantern Lit Garden', values: { colorway: 'babylon_sandstone', accentColor: '#FF9E2C', wallHeight: 3.0, terraceTiers: 2, hasWaterSpillway: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Basalt Ruin', values: { colorway: 'mossy_basalt', accentColor: '#00E5FF', wallHeight: 3.2, terraceTiers: 3, hasWaterSpillway: false, nightMode: false } }
    },
    relatedAssets: ['hanging_garden_corner_tower', 'aqueduct_arch_bridge_2m', 'terracotta_planter_balustrade', 'solarpunk_green_wall_panel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob, makeTaperedTube,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeVfxAlphaGradient, registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['babylon_sandstone', 'solarpunk_ivory', 'mossy_basalt'], 'babylon_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.4, 2.8);
    const terraceTiers = clampInt(options.terraceTiers, 1, 3, 2);
    const hasWaterSpillway = options.hasWaterSpillway !== undefined ? Boolean(options.hasWaterSpillway) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, terraceTiers, hasWaterSpillway, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        babylon_sandstone: {
            stone: '#C9AE86', trim: '#9B7D56', terracotta: '#B56343', soil: '#4B3626',
            foliage: '#4C9A42', foliageLight: '#76BE54', blossom: '#E86A58',
            brass: '#D4A24C', water: '#58C4DC', glow: '#FF9E2C', motifBg: '#8A6B46'
        },
        solarpunk_ivory: {
            stone: '#E5DFD2', trim: '#B8B0A0', terracotta: '#C67B52', soil: '#463529',
            foliage: '#3F9B58', foliageLight: '#6CC96E', blossom: '#F4A63B',
            brass: '#CFA052', water: '#4ECAE6', glow: '#FFE082', motifBg: '#9E9484'
        },
        mossy_basalt: {
            stone: '#5E6864', trim: '#434C48', terracotta: '#7E5A46', soil: '#382C23',
            foliage: '#387F46', foliageLight: '#5EA85A', blossom: '#D95D82',
            brass: '#B89452', water: '#4AB8C8', glow: '#00E5FF', motifBg: '#3A433F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.babylon_sandstone;
    const glowHex = resolveHex(accentColor, pal.glow);
    const blossomHex = resolveHex(accentColor, pal.blossom);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        coreD: 0.62,
        coreZ: -0.14,
        dadoH: 0.44,
        dadoD: 0.94,
        dadoZ: 0.01,
        corniceH: 0.22,
        corniceD: 0.74,
        archW: 1.06,
        archH: Math.min(1.62, wallHeight - 0.96),
        tierCount: terraceTiers,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matStone = makeMat('mat_garden_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_garden_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matTerracotta = makeMat('mat_garden_terracotta', 'secondary_trim', {
        color: pal.terracotta, roughness: 0.74, metalness: 0.02, microKind: 'stone'
    });
    const matSoil = makeMat('mat_garden_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, aoBottom: 0.55
    });
    const matFoliage = makeMat('mat_garden_foliage', 'organic_skin', {
        color: pal.foliage, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matFoliageLight = makeMat('mat_garden_foliage_light', 'organic_skin', {
        color: pal.foliageLight, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matBlossom = makeMat('mat_garden_blossom', 'cloth_accent', {
        color: blossomHex, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_garden_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const causticsTex = makeVfxAlphaGradient('voronoi_caustics', { size: 128, wrap: 'repeat', seed: 19 });
    const matWater = makeMat('mat_garden_water', 'glass_clear', {
        color: pal.water, map: causticsTex, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.80, depthWrite: false, side: THREE.DoubleSide
    });
    registerMaterialEffect(matWater, { scrollUV: [0, -0.42] });

    const matGlow = makeMat('mat_garden_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matFriezeDecal = makeCanvasDecal('mat_garden_frieze_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, colorway === 'solarpunk_ivory' ? 'elven_filigree' : 'arid_hieroglyph', {
            bgColor: pal.motifBg, primaryColor: pal.stone, accentColor: pal.brass
        });
    }, { width: 512, height: 256, roughness: 0.78, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.babylon_sandstone;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.blossom);
        if (matByName.mat_garden_stone) matByName.mat_garden_stone.color.set(p.stone);
        if (matByName.mat_garden_trim) matByName.mat_garden_trim.color.set(p.trim);
        if (matByName.mat_garden_terracotta) matByName.mat_garden_terracotta.color.set(p.terracotta);
        if (matByName.mat_garden_soil) matByName.mat_garden_soil.color.set(p.soil);
        if (matByName.mat_garden_foliage) matByName.mat_garden_foliage.color.set(p.foliage);
        if (matByName.mat_garden_foliage_light) matByName.mat_garden_foliage_light.color.set(p.foliageLight);
        if (matByName.mat_garden_blossom) matByName.mat_garden_blossom.color.set(bHex);
        if (matByName.mat_garden_brass) matByName.mat_garden_brass.color.set(p.brass);
        if (matByName.mat_garden_water) matByName.mat_garden_water.color.set(p.water);
        if (matByName.mat_garden_glow) {
            matByName.mat_garden_glow.color.set(gHex);
            setDayEmissive(matByName.mat_garden_glow, gHex, 0.24);
            setNightEmissive(matByName.mat_garden_glow, gHex, 1.65);
        }
    });

    // 1. Primary 2.000m Locked Structural Shell (flatAxes: ['x'] for seamless tiling)
    const dadoBase = markNamedPart(makeMesh(
        'block_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.016, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, L.dadoZ);
    animGroup.add(dadoBase);

    const coreH = L.wallH - L.dadoH - L.corniceH;
    const coreWall = markNamedPart(makeMesh(
        'block_core_wall',
        makeRoundedBox(L.wallW, coreH, L.coreD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    coreWall.position.set(0, L.dadoH + coreH * 0.5, L.coreZ);
    animGroup.add(coreWall);

    const topCornice = markNamedPart(makeMesh(
        'block_top_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.018, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    topCornice.position.set(0, L.wallH - L.corniceH * 0.5, L.coreZ + 0.02);
    animGroup.add(topCornice);

    const frontWallZ = L.coreZ + L.coreD * 0.5;
    const backWallZ = L.coreZ - L.coreD * 0.5;

    // 2. Twin Inset Pilasters, Capitals & Front Recessed Arch Bay
    const pilasterH = coreH - 0.02;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, pilasterH, 0.14, 0.014, 1, L.smoothness));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.10, 0.18, 0.014, 1, L.smoothness));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`front_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(sgn * 0.80, L.dadoH + pilasterH * 0.5, frontWallZ + 0.04);
        animGroup.add(pil);

        const cap = makeMesh(`front_pilaster_cap_${tag}`, capGeo, matTerracotta);
        cap.position.set(sgn * 0.80, L.wallH - L.corniceH - 0.05, frontWallZ + 0.055);
        animGroup.add(cap);
    }
    pilasterGeo.dispose();
    capGeo.dispose();

    const archBay = markNamedPart(makeMesh(
        'front_arch_recess',
        makeRecessedPanel(L.archW, L.archH, 0.14, 0.08, 0.10, 0.012, { face: '+z' }),
        matTrim
    ));
    archBay.position.set(0, L.dadoH + L.archH * 0.5 + 0.02, frontWallZ + 0.055);
    animGroup.add(archBay);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.11], [0.12, 0.11], [0.08, -0.11], [-0.08, -0.11]],
        0.16, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('front_arch_keystone', keystoneGeo, matTerracotta));
    keystone.position.set(0, L.dadoH + L.archH + 0.02, frontWallZ + 0.07);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const friezePlaque = markNamedPart(makeMesh(
        'front_frieze_plaque',
        makeRoundedBox(0.76, 0.18, 0.05, 0.008, 1, 2.5),
        matTrim
    ));
    friezePlaque.position.set(0, L.wallH - L.corniceH * 0.5, L.coreZ + 0.02 + L.corniceD * 0.5 + 0.015);
    animGroup.add(friezePlaque);
    mountSurfaceDecal('front_frieze_motif_decal', friezePlaque, matFriezeDecal, [0.68, 0.14], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Subtle protruding ashlar stones (strictly inboard of |x| <= 0.85)
    const ashlarSpecs = [
        [-0.64, L.dadoH + coreH * 0.28, frontWallZ + 0.012],
        [0.64, L.dadoH + coreH * 0.62, frontWallZ + 0.012],
        [-0.62, L.dadoH + coreH * 0.74, backWallZ - 0.012],
        [0.62, L.dadoH + coreH * 0.34, backWallZ - 0.012]
    ];
    const ashlarGeo = makeRoundedBox(0.24, 0.13, 0.032, 0.008, 1, 2.5);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const s = makeMesh(`wall_ashlar_relief_${i + 1}`, ashlarGeo, matTrim);
        s.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        animGroup.add(s);
    }
    ashlarGeo.dispose();

    // 3. Back-3/4 Architectural Detailing (Buttresses, Recessed Inspection Arch & Aqueduct Valve)
    const buttressGeo = makeRoundedBox(0.18, coreH - 0.04, 0.12, 0.012, 1, L.smoothness);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const b = makeMesh(`back_buttress_${tag}`, buttressGeo, matTrim);
        b.position.set(sgn * 0.66, L.dadoH + coreH * 0.5, backWallZ - 0.04);
        animGroup.add(b);
    }
    buttressGeo.dispose();

    const backRecess = markNamedPart(makeMesh(
        'back_aqueduct_recess',
        makeRecessedPanel(0.86, Math.min(1.24, coreH * 0.62), 0.10, 0.07, 0.07, 0.010, { face: '-z' }),
        matTrim
    ));
    backRecess.position.set(0, L.dadoH + coreH * 0.44, backWallZ - 0.035);
    animGroup.add(backRecess);

    const backBand = makeMesh(
        'back_stringcourse',
        makeRoundedBox(1.88, 0.08, 0.06, 0.008, 1, 2.5),
        matTerracotta
    );
    backBand.position.set(0, L.dadoH + coreH * 0.80, backWallZ - 0.02);
    animGroup.add(backBand);

    const rValve = 0.068;
    const valveGeo = makeLatheProfile([[0, -0.04], [rValve * 0.45, -0.04], [rValve * 0.45, 0.02], [rValve, 0.02], [rValve, 0.05], [0, 0.05]], 12);
    const backValve = makeMesh('back_aqueduct_valve', valveGeo, matBrass);
    backValve.rotation.x = -Math.PI * 0.5;
    backValve.position.set(0.32, L.dadoH + coreH * 0.52, backWallZ - 0.05);
    animGroup.add(backValve);
    valveGeo.dispose();

    // 4. Lower Catch Basin / Front Curb (Water Pool or Pebble Fern Bed)
    const basinW = 1.64;
    const basinD = 0.42;
    const basinZ = L.dadoZ + L.dadoD * 0.5 - basinD * 0.5 - 0.03;
    const basinTrough = markNamedPart(makeMesh(
        'lower_catch_basin',
        makeRecessedPanel(basinW, 0.22, basinD, 0.07, 0.14, 0.012, { upAxis: '+y' }),
        matTerracotta
    ));
    basinTrough.position.set(0, L.dadoH + 0.08, basinZ);
    animGroup.add(basinTrough);

    const basinFloorY = L.dadoH + 0.04;
    if (hasWaterSpillway) {
        const poolBed = makeMesh('basin_stone_bed', makeRoundedBox(basinW - 0.14, 0.04, basinD - 0.14, 0.006, 1, 2.4), matTrim);
        poolBed.position.set(0, basinFloorY, basinZ);
        animGroup.add(poolBed);

        const waterPool = markNamedPart(makeMesh('basin_water_pool', makeRoundedBox(basinW - 0.15, 0.02, basinD - 0.15, 0.004, 1, 2.2), matWater, false));
        waterPool.position.set(0, L.dadoH + 0.14, basinZ);
        animGroup.add(waterPool);

        const rPebble = 0.052;
        const pebPositions = [[-0.46, 0.02], [-0.14, -0.04], [0.28, 0.05], [0.54, -0.03]];
        for (let i = 0; i < pebPositions.length; i++) {
            const peb = makeMesh(
                `basin_pebble_${i + 1}`,
                makeSmoothBlob(rPebble, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.0, seed: 30 + i }),
                matStone
            );
            peb.position.set(pebPositions[i][0], basinFloorY + 0.025, basinZ + pebPositions[i][1]);
            animGroup.add(peb);
        }
    } else {
        const lowerSoil = makeMesh('basin_soil_bed', makeRoundedBox(basinW - 0.14, 0.09, basinD - 0.14, 0.010, 1, 2.3), matSoil);
        lowerSoil.position.set(0, L.dadoH + 0.09, basinZ);
        animGroup.add(lowerSoil);

        for (let i = 0; i < 4; i++) {
            const fx = -0.54 + i * 0.36;
            const shrub = makeMesh(
                `lower_fern_puff_${i + 1}`,
                makeSmoothBlob(0.11 + (i % 2) * 0.025, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.05, seed: 50 + i }),
                i % 2 === 0 ? matFoliage : matFoliageLight
            );
            shrub.position.set(fx, L.dadoH + 0.18, basinZ + (rand() - 0.5) * 0.06);
            animGroup.add(shrub);
        }
    }

    // 5. Dynamic Stepped Hanging Garden Terrace Planters & Cascading Vines
    const corbelGeo = makeBeveledExtrude(
        [[0, 0], [0.22, 0], [0.22, -0.06], [0.06, -0.22], [0, -0.22]],
        0.09, 0.008, { axis: 'x', cornerRadius: 0.010 }
    );
    const tierSpanY = Math.max(0.60, L.wallH - L.corniceH - L.dadoH - 0.56);

    for (let t = 0; t < L.tierCount; t++) {
        const frac = L.tierCount === 1 ? 0.52 : (t / (L.tierCount - 1));
        const tierY = L.dadoH + 0.52 + frac * tierSpanY;
        const tierW = 1.48 - t * 0.10;
        const tierD = 0.34 - t * 0.03;
        const tierZ = frontWallZ + tierD * 0.5 + 0.02;

        const trough = markNamedPart(makeMesh(
            `terrace_planter_${t + 1}`,
            makeRecessedPanel(tierW, 0.18, tierD, 0.055, 0.11, 0.012, { upAxis: '+y' }),
            matTerracotta
        ));
        trough.position.set(0, tierY, tierZ);
        animGroup.add(trough);

        for (const sgn of [-1, 1]) {
            const cTag = sgn > 0 ? 'l' : 'r';
            const corbel = makeMesh(`terrace_${t + 1}_corbel_${cTag}`, corbelGeo, matTrim);
            corbel.position.set(sgn * (tierW * 0.36), tierY - 0.06, frontWallZ - 0.02);
            animGroup.add(corbel);
        }

        const soil = makeMesh(
            `terrace_${t + 1}_soil`,
            makeRoundedBox(tierW - 0.11, 0.07, tierD - 0.11, 0.008, 1, 2.3),
            matSoil
        );
        soil.position.set(0, tierY + 0.03, tierZ);
        animGroup.add(soil);

        const bushCount = 4;
        for (let b = 0; b < bushCount; b++) {
            const bx = -tierW * 0.34 + (b / (bushCount - 1)) * tierW * 0.68;
            if (hasWaterSpillway && Math.abs(bx) < 0.18) continue;
            const rBush = 0.105 + ((b + t) % 2) * 0.028;
            const bush = makeMesh(
                `terrace_${t + 1}_foliage_${b + 1}`,
                makeSmoothBlob(rBush, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.25, scaleY: 0.80, scaleZ: 1.05, seed: 100 + t * 17 + b }),
                (b + t) % 2 === 0 ? matFoliage : matFoliageLight
            );
            bush.position.set(bx, tierY + 0.12, tierZ + (b % 2 === 0 ? 0.02 : -0.02));
            bush.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
            animGroup.add(bush);

            if ((b + t) % 2 === 1) {
                const bloom = makeMesh(
                    `terrace_${t + 1}_blossom_${b + 1}`,
                    makeFaceted(makeSmoothBlob(0.038, { wSeg: 7, hSeg: 6, amp: 0.12, seed: 200 + t * 11 + b })),
                    matBlossom
                );
                bloom.position.set(bx + 0.04, tierY + 0.18, tierZ + 0.07);
                animGroup.add(bloom);
            }
        }

        // Cascading hanging vines spilling over front planter lip
        const vineXs = hasWaterSpillway ? [-tierW * 0.38, tierW * 0.36] : [-tierW * 0.36, 0.04, tierW * 0.38];
        for (let v = 0; v < vineXs.length; v++) {
            const vx = vineXs[v];
            const dropH = 0.34 + ((v + t) % 2) * 0.14;
            const lipZ = tierZ + tierD * 0.5;
            const pts = [
                [vx, tierY + 0.06, tierZ],
                [vx + (v % 2 === 0 ? -0.03 : 0.03), tierY + 0.09, lipZ + 0.02],
                [vx + (v % 2 === 0 ? -0.05 : 0.05), tierY - dropH * 0.42, lipZ + 0.05],
                [vx + (v % 2 === 0 ? -0.02 : 0.04), tierY - dropH, lipZ + 0.03]
            ];
            const vineGeo = makeTaperedTube(pts, [0.024, 0.022, 0.018, 0.008], 10, 6);
            const vine = makeMesh(`terrace_${t + 1}_vine_${v + 1}`, vineGeo, v % 2 === 0 ? matFoliage : matFoliageLight);
            animGroup.add(vine);
            vineGeo.dispose();

            const leafBud = makeMesh(
                `terrace_${t + 1}_vine_leaf_${v + 1}`,
                makeSmoothBlob(0.046, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.85, seed: 300 + t * 13 + v }),
                matFoliageLight
            );
            leafBud.position.set(pts[2][0], pts[2][1], pts[2][2] + 0.015);
            animGroup.add(leafBud);
        }
    }
    corbelGeo.dispose();

    // 6. Top-Down Crown Garden Bed & Hero Asymmetric Ornamental Shrub Tree
    const crownW = 1.84;
    const crownD = 0.62;
    const crownZ = L.coreZ + 0.02;
    const crownParapet = markNamedPart(makeMesh(
        'crown_planter_parapet',
        makeRecessedPanel(crownW, 0.16, crownD, 0.065, 0.10, 0.012, { upAxis: '+y' }),
        matTrim
    ));
    crownParapet.position.set(0, L.wallH + 0.06, crownZ);
    animGroup.add(crownParapet);

    const crownSoil = makeMesh(
        'crown_soil_bed',
        makeRoundedBox(crownW - 0.13, 0.06, crownD - 0.13, 0.008, 1, 2.3),
        matSoil
    );
    crownSoil.position.set(0, L.wallH + 0.05, crownZ);
    animGroup.add(crownSoil);

    const crownShrubs = [
        [-0.64, 0.04, 0.15, matFoliage],
        [-0.24, -0.05, 0.14, matFoliageLight],
        [0.18, 0.06, 0.16, matFoliage],
        [0.62, -0.02, 0.18, matFoliageLight]
    ];
    for (let i = 0; i < crownShrubs.length; i++) {
        const [sx, sz, sr, smat] = crownShrubs[i];
        const puff = makeMesh(
            `crown_shrub_${i + 1}`,
            makeSmoothBlob(sr, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.3, scaleY: 0.82, scaleZ: 1.1, seed: 400 + i }),
            smat
        );
        puff.position.set(sx, L.wallH + 0.15, crownZ + sz);
        animGroup.add(puff);
    }

    // Hero Asymmetric Miniature Crown Tree on +X corner (stays strictly inside |x| <= 0.90)
    const trunkPts = [
        [0.56, L.wallH + 0.05, crownZ - 0.02],
        [0.54, L.wallH + 0.28, crownZ],
        [0.60, L.wallH + 0.50, crownZ + 0.04]
    ];
    const trunkGeo = makeTaperedTube(trunkPts, [0.062, 0.046, 0.032], 8, 7);
    const crownTrunk = markNamedPart(makeMesh('crown_ornamental_trunk', trunkGeo, matSoil));
    animGroup.add(crownTrunk);
    trunkGeo.dispose();

    const canopyOffsets = [[0.60, 0.58, 0.04, 0.20, matFoliage], [0.46, 0.52, -0.02, 0.14, matFoliageLight], [0.70, 0.50, 0.08, 0.13, matFoliageLight]];
    for (let i = 0; i < canopyOffsets.length; i++) {
        const [cx, cy, cz, cr, cmat] = canopyOffsets[i];
        const can = makeMesh(
            `crown_tree_canopy_${i + 1}`,
            makeSmoothBlob(cr, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.2, scaleY: 0.78, scaleZ: 1.1, seed: 450 + i }),
            cmat
        );
        can.position.set(cx, L.wallH + cy, crownZ + cz);
        animGroup.add(can);
    }

    // 7. Central Brass Aqueduct Water Spillway & Cascade (Structure Toggle)
    if (hasWaterSpillway) {
        const spoutY = L.wallH - L.corniceH - 0.26;
        const spoutPlate = markNamedPart(makeMesh(
            'aqueduct_spout_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.08, 0.014, 1, 2.5)),
            matBrass
        ));
        spoutPlate.position.set(0, spoutY, frontWallZ + 0.05);
        animGroup.add(spoutPlate);

        const rSpout = 0.052;
        const spoutGeo = makeLatheProfile([[0, 0], [rSpout, 0], [rSpout * 0.85, 0.12], [rSpout * 0.65, 0.20], [0, 0.20]], 12);
        const spoutNozzle = makeMesh('aqueduct_spout_nozzle', spoutGeo, matBrass);
        spoutNozzle.rotation.x = Math.PI * 0.5;
        spoutNozzle.position.set(0, spoutY - 0.01, frontWallZ + 0.06);
        animGroup.add(spoutNozzle);
        spoutGeo.dispose();

        const cascadePts = [
            [0, spoutY - 0.02, frontWallZ + 0.22],
            [0, spoutY - 0.24, frontWallZ + 0.34],
            [0, L.dadoH + 0.65, basinZ + 0.02],
            [0, L.dadoH + 0.13, basinZ]
        ];
        const cascadeGeo = makeTaperedTube(cascadePts, [0.036, 0.055, 0.072, 0.088], 12, 8, {
            profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
        });
        const waterCascade = markNamedPart(makeMesh('aqueduct_water_cascade', cascadeGeo, matWater, false));
        animGroup.add(waterCascade);
        cascadeGeo.dispose();
    }

    // 8. Ornate Brass Garden Lantern Sconces (Localized Night Emissive <= 5%)
    const lanternCapGeo = makeLatheProfile([[0, 0], [0.085, 0], [0.065, 0.04], [0.02, 0.08], [0, 0.09]], 10);
    const lanternCoreGeo = makeFaceted(makeSmoothBlob(0.052, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.9, seed: 510 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lx = sgn * 0.80;
        const ly = L.dadoH + coreH * (sgn > 0 ? 0.68 : 0.56);
        const lz = frontWallZ + 0.22;

        makeStrutBetween(
            `lantern_arm_${tag}`,
            [lx, ly + 0.08, frontWallZ + 0.04],
            [lx, ly + 0.08, lz],
            [0.018, 0.014], matBrass, { embed: 0.02, parent: animGroup }
        );
        makeStrutBetween(
            `lantern_brace_${tag}`,
            [lx, ly - 0.06, frontWallZ + 0.04],
            [lx, ly + 0.08, lz - 0.04],
            [0.014, 0.012], matBrass, { embed: 0.02, parent: animGroup }
        );

        const cap = makeMesh(`lantern_cap_${tag}`, lanternCapGeo, matBrass);
        cap.position.set(lx, ly + 0.01, lz);
        animGroup.add(cap);

        const core = markNamedPart(makeMesh(`lantern_glow_core_${tag}`, lanternCoreGeo, matGlow, false));
        core.position.set(lx, ly - 0.045, lz);
        animGroup.add(core);
    }
    lanternCapGeo.dispose();
    lanternCoreGeo.dispose();

    // 9. Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['prop_small', 'modular_wall'] });

    addCollider({
        name: 'col_block_core', type: 'box', parentNode: animGroup,
        center: [0, L.wallH * 0.5, L.coreZ],
        halfExtents: [L.wallW * 0.5, L.wallH * 0.5, L.coreD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_block_terrace', type: 'box', parentNode: animGroup,
        center: [0, L.dadoH * 0.5, L.dadoZ],
        halfExtents: [L.wallW * 0.5, L.dadoH * 0.5, L.dadoD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}