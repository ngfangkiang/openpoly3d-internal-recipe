// Asset: medieval_stone_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m seamless modular medieval castle curtain wall with arrow-slit embrasure, crenellations, heraldic shield, torch sconce, and rear timber wall-walk.

export const meta = {
    id: 'medieval_stone_wall',
    name: 'Medieval Stone Battlement Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'fortification_cover'],
    sceneTags: ['medieval', 'castle', 'wall', 'battlement', 'modular', 'stone', 'fortress'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'castle_granite', options: ['castle_granite', 'limestone_keep', 'mossy_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'machicolated', 'flat_parapet'] },
        hasWallProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Granite Castle Wall',
            values: { colorway: 'castle_granite', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasWallProps: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Curtain Wall',
            values: { colorway: 'castle_granite', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_parapet', hasWallProps: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Limestone Machicolation',
            values: { colorway: 'limestone_keep', accentColor: '', wallHeight: 3.4, topTrimStyle: 'machicolated', hasWallProps: true, nightMode: false }
        },
        night_or_state: {
            label: 'Torchlit Watch Wall',
            values: { colorway: 'castle_granite', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'crenellated', hasWallProps: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Citadel Parapet',
            values: { colorway: 'mossy_citadel', accentColor: '#4ADE80', wallHeight: 2.8, topTrimStyle: 'machicolated', hasWallProps: false, nightMode: false }
        }
    },
    relatedAssets: ['medieval_corner_tower', 'medieval_gatehouse_arch', 'medieval_wooden_palisade', 'medieval_stone_stairway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['castle_granite', 'limestone_keep', 'mossy_citadel'], 'castle_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'machicolated', 'flat_parapet'], 'crenellated');
    const hasWallProps = options.hasWallProps !== undefined ? Boolean(options.hasWallProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallProps, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        castle_granite: {
            stone: '#7A828E',
            trim: '#565E6A',
            recess: '#262B33',
            wood: '#855832',
            iron: '#363D46',
            brass: '#D4A24C',
            bannerBg: '#9E2B38',
            bannerPrimary: '#E8D5A3',
            flame: '#FF9E2C'
        },
        limestone_keep: {
            stone: '#C6B392',
            trim: '#9A8666',
            recess: '#3B3429',
            wood: '#734A28',
            iron: '#3D424A',
            brass: '#DCA848',
            bannerBg: '#2759A5',
            bannerPrimary: '#F5E6C4',
            flame: '#FF9E2C'
        },
        mossy_citadel: {
            stone: '#667569',
            trim: '#49574D',
            recess: '#232B26',
            wood: '#5E422C',
            iron: '#30373E',
            brass: '#C49A4A',
            bannerBg: '#2F6F45',
            bannerPrimary: '#E4D8B4',
            flame: '#4ADE80'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.castle_granite;
    const flameHex = resolveHex(accentColor, pal.flame);
    const isFlatParapet = topTrimStyle === 'flat_parapet';
    const isMachicolated = topTrimStyle === 'machicolated';

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.38,
        dadoH: 0.54,
        corniceH: 0.16,
        breastworkH: 0.16,
        merlonH: isFlatParapet ? 0.12 : 0.44,
        bayW: 0.72,
        bayBotY: 0.92,
        bayH: Math.min(1.06, Math.max(0.76, wallHeight - 1.98)),
        parapetD: 0.22,
        walkwayDepth: 0.34,
        smoothness: roleProfile.smoothness || 2.5
    });

    const shaftTopY = L.wallH - L.merlonH - L.breastworkH - L.corniceH;
    const bayTopY = L.bayBotY + L.bayH;
    const parapetBaseY = shaftTopY + L.corniceH;
    const merlonBaseY = parapetBaseY + L.breastworkH;
    const sidePierW = (L.wallW - L.bayW) * 0.5;
    const frontZ = L.wallD * 0.5;
    const backZ = -L.wallD * 0.5;

    const matStone = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matRecess = makeMat('mat_wall_recess', 'stone_mineral', {
        color: pal.recess,
        roughness: 0.92,
        metalness: 0.0
    });
    const matWood = makeMat('mat_wall_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.03,
        microTexture: true,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_wall_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_wall_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_wall_flame', 'emissive_core', {
        color: flameHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: flameHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.castle_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.stone);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_wall_recess) matByName.mat_wall_recess.color.set(p.recess);
        if (matByName.mat_wall_wood) matByName.mat_wall_wood.color.set(p.wood);
        if (matByName.mat_wall_iron) matByName.mat_wall_iron.color.set(p.iron);
        if (matByName.mat_wall_brass) matByName.mat_wall_brass.color.set(p.brass);
        if (matByName.mat_wall_flame) {
            matByName.mat_wall_flame.color.set(f);
            setDayEmissive(matByName.mat_wall_flame, f, 0.35);
            setNightEmissive(matByName.mat_wall_flame, f, 1.65);
        }
    });

    // ---- Tier 1: Seamless 2.0m Battered Base Dado ----
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.08, 0.014, {
        segments: 1,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });
    const dadoMesh = markNamedPart(makeMesh('wall_base_dado', dadoGeo, matTrim));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);
    dadoGeo.dispose();

    // ---- Tier 2: Main Ashlar Wall Shaft with True Recessed Arrow-Slit Bay ----
    const shaftH = shaftTopY - L.dadoH;
    const pierGeo = makeRoundedBox(sidePierW, shaftH, L.wallD, 0.010, {
        segments: 1,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.dadoH + shaftH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const lowerSillH = L.bayBotY - L.dadoH;
    const lowerSill = markNamedPart(makeMesh(
        'wall_bay_lower',
        makeRoundedBox(L.bayW, lowerSillH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    lowerSill.position.set(0, L.dadoH + lowerSillH * 0.5, 0);
    animGroup.add(lowerSill);

    const upperLintelH = shaftTopY - bayTopY;
    const upperLintel = markNamedPart(makeMesh(
        'wall_bay_upper',
        makeRoundedBox(L.bayW, upperLintelH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    upperLintel.position.set(0, bayTopY + upperLintelH * 0.5, 0);
    animGroup.add(upperLintel);

    // Recessed bay back slab (leaves 0.22m deep alcove on +Z front)
    const alcoveBackD = 0.16;
    const alcoveBack = markNamedPart(makeMesh(
        'wall_alcove_back',
        makeRoundedBox(L.bayW, L.bayH, alcoveBackD, 0.008, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    alcoveBack.position.set(0, L.bayBotY + L.bayH * 0.5, backZ + alcoveBackD * 0.5);
    animGroup.add(alcoveBack);

    // Arrow-slit embrasure frame: jambs, stepped sill, beveled keystone, and cross loophole
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, L.bayH + 0.04, 0.24, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = makeMesh(`embrasure_jamb_${tag}`, jambGeo, matTrim);
        jamb.position.set(sgn * (L.bayW * 0.5 - 0.045), L.bayBotY + L.bayH * 0.5, frontZ - 0.09);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    const embrasureSill = makeMesh(
        'embrasure_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.08, 0.08, 0.28, 0.012, 1, 2.5)),
        matTrim
    );
    embrasureSill.position.set(0, L.bayBotY - 0.02, frontZ - 0.07);
    animGroup.add(embrasureSill);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.12, 0.11], [0.12, 0.11], [0.08, -0.10], [-0.08, -0.10]],
        0.12,
        0.012,
        { axis: 'z', cornerRadius: 0.010 }
    ));
    const keystone = markNamedPart(makeMesh('embrasure_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, bayTopY + 0.03, frontZ - 0.02);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const slitFrontZ = backZ + alcoveBackD + 0.012;
    const slitVert = makeMesh('arrow_slit_vert', makeRoundedBox(0.075, L.bayH * 0.72, 0.03, 0.006, 1, 2.5), matRecess);
    slitVert.position.set(0, L.bayBotY + L.bayH * 0.52, slitFrontZ);
    animGroup.add(slitVert);

    const slitCross = makeMesh('arrow_slit_cross', makeRoundedBox(0.28, 0.068, 0.03, 0.006, 1, 2.5), matRecess);
    slitCross.position.set(0, L.bayBotY + L.bayH * 0.62, slitFrontZ + 0.004);
    animGroup.add(slitCross);

    // ---- Chiseled Ashlar Masonry Relief Stones (Front & Back, strictly inboard of x = ±0.84) ----
    const ashlarSpecs = [
        [-0.76, L.dadoH + 0.26, frontZ + 0.008, 0.26, 0.14],
        [0.74, L.dadoH + 0.44, frontZ + 0.008, 0.28, 0.15],
        [-0.70, shaftTopY - 0.34, frontZ + 0.008, 0.24, 0.13],
        [0.78, shaftTopY - 0.28, frontZ + 0.008, 0.22, 0.14],
        [-0.68, L.dadoH + 0.38, backZ - 0.008, 0.26, 0.14],
        [0.70, L.dadoH + 0.62, backZ - 0.008, 0.26, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.022, 0.007, 1, 2.5);
        const stone = makeMesh(`wall_ashlar_${i + 1}`, aGeo, matTrim);
        stone.position.set(ax, ay, az);
        animGroup.add(stone);
        aGeo.dispose();
    }

    // ---- Rear Stone Buttress Ribs (Back 3/4 Structural Detail) ----
    const rearRibH = shaftTopY - L.dadoH - 0.08;
    const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, rearRibH, 0.09, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`wall_rear_buttress_${tag}`, rearRibGeo, matTrim);
        rib.position.set(sgn * 0.52, L.dadoH + rearRibH * 0.5, backZ - 0.035);
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    // ---- Tier 3: Seamless 2.0m Upper Stringcourse Cornice & Corbels ----
    const corniceD = L.wallD + 0.10;
    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, corniceD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, shaftTopY + L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const corbelPts = [
        [0.0, 0.16],
        [0.09, 0.16],
        [0.09, 0.06],
        [0.04, 0.0],
        [0.0, 0.0]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.11, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    const corbelXs = [-0.72, -0.24, 0.24, 0.72];
    for (let i = 0; i < corbelXs.length; i++) {
        const corbel = makeMesh(`wall_corbel_${i + 1}`, corbelGeo, matTrim);
        corbel.position.set(corbelXs[i], shaftTopY - 0.15, frontZ - 0.01);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // ---- Tier 4: Battlement Parapet, Crenellations / Machicolations / Flat Coping ----
    const parapetZ = frontZ + 0.04 - L.parapetD * 0.5;
    const breastwork = markNamedPart(makeMesh(
        'wall_parapet_base',
        makeRoundedBox(L.wallW, L.breastworkH, L.parapetD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    breastwork.position.set(0, parapetBaseY + L.breastworkH * 0.5, parapetZ);
    animGroup.add(breastwork);

    if (isFlatParapet) {
        const flatCoping = markNamedPart(makeMesh(
            'wall_flat_coping',
            makeRoundedBox(L.wallW, L.merlonH, L.parapetD + 0.06, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matTrim
        ));
        flatCoping.position.set(0, merlonBaseY + L.merlonH * 0.5, parapetZ);
        animGroup.add(flatCoping);

        const ringGeo = new THREE.TorusGeometry(0.048, 0.011, 6, 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const ring = makeMesh(`parapet_tie_ring_${tag}`, ringGeo, matIron);
            ring.position.set(sgn * 0.56, parapetBaseY + L.breastworkH * 0.55, parapetZ - L.parapetD * 0.5 - 0.016);
            animGroup.add(ring);
        }
        ringGeo.dispose();
    } else {
        const merlonW = 0.58;
        const merlonBodyH = L.merlonH - 0.08;
        const merlonGeo = makeRoundedBox(merlonW, merlonBodyH, L.parapetD, 0.012, 1, 2.5);
        const capPts = [
            [-merlonW * 0.5 - 0.03, 0.0],
            [merlonW * 0.5 + 0.03, 0.0],
            [merlonW * 0.5 - 0.02, 0.085],
            [-merlonW * 0.5 + 0.02, 0.085]
        ];
        const capGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(capPts, L.parapetD + 0.05, 0.010, { axis: 'z', cornerRadius: 0.008 }));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mx = sgn * 0.50;
            const merlon = markNamedPart(makeMesh(`wall_merlon_${tag}`, merlonGeo, matStone));
            merlon.position.set(mx, merlonBaseY + merlonBodyH * 0.5, parapetZ);
            animGroup.add(merlon);

            const cap = makeMesh(`wall_merlon_cap_${tag}`, capGeo, matTrim);
            cap.position.set(mx, merlonBaseY + merlonBodyH + 0.038, parapetZ);
            animGroup.add(cap);
        }
        merlonGeo.dispose();
        capGeo.dispose();

        if (isMachicolated) {
            const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, L.merlonH * 0.56, 0.028, 0.006, 1, 2.6));
            for (const bx of [-0.10, 0.0, 0.10]) {
                const idx = bx < 0 ? 1 : (bx > 0 ? 3 : 2);
                const bar = makeMesh(`embrasure_guard_bar_${idx}`, grateBarGeo, matIron);
                bar.position.set(bx, merlonBaseY + L.merlonH * 0.28, parapetZ);
                animGroup.add(bar);
            }
            grateBarGeo.dispose();

            const guardRail = makeMesh(
                'embrasure_guard_rail',
                bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.032, 0.036, 0.006, 1, 2.6)),
                matIron
            );
            guardRail.position.set(0, merlonBaseY + L.merlonH * 0.52, parapetZ);
            animGroup.add(guardRail);
        }
    }

    // ---- Optional Medieval Props: Wrought-Iron Torch Sconce, Heraldic Shield & Rear Timber Wall-Walk ----
    if (hasWallProps) {
        // Left Pier: Wrought-iron torch sconce (localized night emissive accent)
        const torchX = -0.68;
        const torchY = L.bayBotY + L.bayH * 0.62;
        const sconcePlate = markNamedPart(makeMesh(
            'torch_sconce_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.22, 0.032, 0.008, 1, 2.6)),
            matIron
        ));
        sconcePlate.position.set(torchX, torchY, frontZ + 0.012);
        animGroup.add(sconcePlate);

        makeStrutBetween(
            'torch_sconce_arm',
            [torchX, torchY - 0.05, frontZ + 0.01],
            [torchX, torchY + 0.05, frontZ + 0.16],
            0.016,
            matIron,
            { embed: 0.015, parent: animGroup }
        );

        const cupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.09, 0.11, 0.014, 1, 2.4, 1.18));
        const torchCup = makeMesh('torch_brazier_cup', cupGeo, matIron);
        torchCup.position.set(torchX, torchY + 0.09, frontZ + 0.16);
        animGroup.add(torchCup);
        cupGeo.dispose();

        const torchFlame = markNamedPart(makeMesh(
            'torch_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.062, 0)),
            matFlame,
            false
        ));
        torchFlame.scale.set(0.85, 1.35, 0.85);
        torchFlame.position.set(torchX, torchY + 0.19, frontZ + 0.16);
        animGroup.add(torchFlame);

        // Right Pier: Asymmetric Heraldic Heater Shield with Canvas Crest Decal
        const shieldX = 0.68;
        const shieldY = L.bayBotY + L.bayH * 0.56;
        const shieldPts = [
            [-0.17, 0.20],
            [0.17, 0.20],
            [0.16, -0.02],
            [0.0, -0.22],
            [-0.16, -0.02]
        ];
        const shieldGeo = makeBeveledExtrude(shieldPts, 0.042, 0.010, { axis: 'z', cornerRadius: 0.016 });
        const shieldMesh = markNamedPart(makeMesh('wall_heraldic_shield', shieldGeo, matWood));
        shieldMesh.position.set(shieldX, shieldY, frontZ + 0.022);
        animGroup.add(shieldMesh);
        shieldGeo.dispose();

        const shieldBoss = makeMesh(
            'wall_shield_boss',
            bakeConvexEdgeHighlight(makeRoundedBox(0.07, 0.07, 0.026, 0.012, 1, 2.4)),
            matBrass
        );
        shieldBoss.position.set(shieldX, shieldY + 0.14, frontZ + 0.044);
        animGroup.add(shieldBoss);

        const matHeraldry = makeCanvasDecal('mat_heraldry_decal', (ctx, w, h) => {
            drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
                bgColor: pal.bannerBg,
                primaryColor: pal.bannerPrimary,
                accentColor: pal.brass
            });
        }, { width: 256, height: 256, roughness: 0.52, metalness: 0.12 });
        mountSurfaceDecal('wall_shield_crest', shieldMesh, matHeraldry, [0.22, 0.26], {
            face: '+z',
            surfaceOffset: 0.005,
            offsetUV: [0, -0.01],
            conformToSurface: 'auto'
        });

        // Rear Side (-Z): Timber Wall-Walk Catwalk Planks & Angled Oak Knee-Braces
        const walkY = shaftTopY - 0.04;
        const plankW = L.wallW - 0.016;
        const plankGeo = makeRoundedBox(plankW, 0.048, 0.098, 0.008, 1, 2.5);
        for (let i = 0; i < 3; i++) {
            const pz = backZ - 0.065 - i * 0.106;
            const plank = makeMesh(`rear_walkway_plank_${i + 1}`, plankGeo, matWood);
            plank.position.set(0, walkY, pz);
            animGroup.add(plank);
        }
        plankGeo.dispose();

        const braceXs = [-0.68, 0.0, 0.68];
        for (let i = 0; i < braceXs.length; i++) {
            const bx = braceXs[i];
            makeStrutBetween(
                `rear_walkway_brace_${i + 1}`,
                [bx, walkY - 0.34, backZ + 0.02],
                [bx, walkY - 0.02, backZ - L.walkwayDepth + 0.04],
                [0.032, 0.032],
                matWood,
                { embed: 0.02, parent: animGroup }
            );
        }

        const ledgerBeam = markNamedPart(makeMesh(
            'rear_walkway_ledger',
            makeRoundedBox(plankW, 0.075, 0.075, 0.010, 1, 2.5),
            matWood
        ));
        ledgerBeam.position.set(0, walkY - 0.055, backZ - 0.03);
        animGroup.add(ledgerBeam);
    }

    // ---- Sockets & Analytical Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.bayBotY + L.bayH * 0.5, frontZ], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_medieval_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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