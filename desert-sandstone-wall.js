// Asset: desert_sandstone_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m modular desert adobe & sandstone wall with 3-tier facade, optional arched lantern niche, and parapet trims.
// Strict 2.000m locked grid snap with flat X mating faces and continuous world-height AO.

export const meta = {
    id: 'desert_sandstone_wall',
    name: 'Desert Sandstone Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'desert_fortification'],
    sceneTags: ['desert', 'sandstone', 'adobe', 'wall', 'modular', 'kasbah', 'oasis'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sunbaked_adobe', options: ['sunbaked_adobe', 'golden_sandstone', 'terracotta_kasbah'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'stepped_merlons', options: ['stepped_merlons', 'flat_parapet', 'timber_eaves'] },
        hasLanternNiche: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sunbaked Kasbah Wall',
            values: { colorway: 'sunbaked_adobe', accentColor: '', wallHeight: 3.0, topTrimStyle: 'stepped_merlons', hasLanternNiche: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Parapet Wall',
            values: { colorway: 'sunbaked_adobe', accentColor: '', wallHeight: 2.6, topTrimStyle: 'flat_parapet', hasLanternNiche: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Battlement',
            values: { colorway: 'golden_sandstone', accentColor: '', wallHeight: 3.4, topTrimStyle: 'stepped_merlons', hasLanternNiche: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lantern-Lit Desert Night',
            values: { colorway: 'terracotta_kasbah', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'timber_eaves', hasLanternNiche: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Timber Eaves Fortress Wall',
            values: { colorway: 'golden_sandstone', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'timber_eaves', hasLanternNiche: false, nightMode: false }
        }
    },
    relatedAssets: ['desert_arch_gate', 'desert_corner_bastion', 'desert_watchtower_module', 'desert_bazaar_stall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sunbaked_adobe', 'golden_sandstone', 'terracotta_kasbah'], 'sunbaked_adobe');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['stepped_merlons', 'flat_parapet', 'timber_eaves'], 'stepped_merlons');
    const hasLanternNiche = options.hasLanternNiche !== undefined ? Boolean(options.hasLanternNiche) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasLanternNiche, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        sunbaked_adobe: {
            wall: '#DEC196',
            trim: '#B79263',
            sand: '#E8CF9C',
            wood: '#6E4726',
            brass: '#D4A24C',
            iron: '#3A4049',
            tileBg: '#1F5C73',
            glow: '#FF9E2C'
        },
        golden_sandstone: {
            wall: '#D8B173',
            trim: '#A67C46',
            sand: '#E6C88C',
            wood: '#5E3D22',
            brass: '#DFB054',
            iron: '#363C45',
            tileBg: '#254C6E',
            glow: '#FFB347'
        },
        terracotta_kasbah: {
            wall: '#C98A65',
            trim: '#9A5E42',
            sand: '#DEC092',
            wood: '#553420',
            brass: '#D8A24A',
            iron: '#343840',
            tileBg: '#1E615B',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.sunbaked_adobe;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.20,
        pilasterX: 0.78,
        pilasterW: 0.22,
        nicheW: 0.56,
        nicheH: 0.88,
        nicheCenterY: Math.min(1.48, wallHeight * 0.49),
        vigaY: wallHeight - 0.36
    });
    const shaftH = L.wallH - L.dadoH - L.corniceH;
    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

    const matWall = makeMat('mat_desert_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_desert_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.85, metalness: 0.03,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: 'subtle'
    });
    const matSand = makeMat('mat_desert_sand', 'stone_mineral', {
        color: pal.sand, roughness: 0.92, metalness: 0.0, microKind: 'stone'
    });
    const matWood = makeMat('mat_desert_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_desert_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_desert_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
    });
    const matGlow = makeMat('mat_desert_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matTileDecal = makeCanvasDecal('mat_desert_tile_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'desert_sunburst', {
            bgColor: pal.tileBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(ctx.lineWidth * 0.5, ctx.lineWidth * 0.5, w - ctx.lineWidth, h - ctx.lineWidth);
    }, { width: 256, height: 256, roughness: 0.32, metalness: 0.06, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sunbaked_adobe;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desert_wall) matByName.mat_desert_wall.color.set(p.wall);
        if (matByName.mat_desert_trim) matByName.mat_desert_trim.color.set(p.trim);
        if (matByName.mat_desert_sand) matByName.mat_desert_sand.color.set(p.sand);
        if (matByName.mat_desert_wood) matByName.mat_desert_wood.color.set(p.wood);
        if (matByName.mat_desert_brass) matByName.mat_desert_brass.color.set(p.brass);
        if (matByName.mat_desert_glow) {
            matByName.mat_desert_glow.color.set(g);
            setDayEmissive(matByName.mat_desert_glow, g, 0.35);
            setNightEmissive(matByName.mat_desert_glow, g, 1.65);
        }
    });

    // Primary 3-tier masonry structure (flat X mating faces at x = ±1.000m)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.044, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const shaftMesh = markNamedPart(makeMesh(
        'wall_shaft',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWall
    ));
    shaftMesh.position.set(0, L.dadoH + shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // Flanking stepped pilasters (strictly inboard of x = ±0.998m)
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, shaftH, L.wallD + 0.032, 0.012, 1, smooth));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.09, L.wallD + 0.056, 0.010, 1, smooth));
    const pilasterBaseGeo = makeRoundedBox(L.pilasterW + 0.04, 0.09, L.wallD + 0.056, 0.010, 1, smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(px, L.dadoH + shaftH * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, pilasterCapGeo, matWall);
        cap.position.set(px, L.wallH - L.corniceH - 0.045, 0);
        animGroup.add(cap);

        const base = makeMesh(`wall_pilaster_base_${tag}`, pilasterBaseGeo, matWall);
        base.position.set(px, L.dadoH + 0.045, 0);
        animGroup.add(base);
    }
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();
    pilasterBaseGeo.dispose();

    // Protruding desert cedar viga tie-beams near top of shaft
    const vigaGeo = makeRoundedBox(0.10, 0.10, L.wallD + 0.24, 0.012, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const viga = markNamedPart(makeMesh(`wall_viga_beam_${tag}`, vigaGeo, matWood));
        viga.position.set(sgn * 0.50, L.vigaY, 0);
        viga.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(viga);
    }
    vigaGeo.dispose();

    // Anti-tiling weathered sandstone ashlar relief blocks (front + back)
    const ashlarSpecs = [
        [-0.52, L.dadoH + 0.34, L.wallD * 0.5 + 0.008, 0.26, 0.13],
        [0.48, L.dadoH + 0.62, L.wallD * 0.5 + 0.009, 0.24, 0.12],
        [-0.46, L.wallH - 0.64, L.wallD * 0.5 + 0.008, 0.22, 0.11],
        [0.54, L.dadoH + 0.42, -(L.wallD * 0.5 + 0.008), 0.28, 0.14],
        [-0.50, L.dadoH + 1.18, -(L.wallD * 0.5 + 0.009), 0.24, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const block = makeMesh(`wall_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.006, 1, 2.5), matTrim);
        block.position.set(ax, ay, az);
        block.rotation.z = (rand() - 0.5) * 0.035;
        animGroup.add(block);
    }

    // Center hero feature: Arched lantern niche OR carved blind-arch medallion
    if (hasLanternNiche) {
        const nicheRecess = markNamedPart(makeMesh(
            'wall_niche_recess',
            makeRecessedPanel(L.nicheW, L.nicheH, 0.08, 0.055, 0.042, 0.008, { upAxis: '+z' }),
            matTrim
        ));
        nicheRecess.position.set(0, L.nicheCenterY, L.wallD * 0.5 + 0.024);
        animGroup.add(nicheRecess);

        const archPts = [
            [-0.31, -0.04], [-0.31, 0.12], [-0.18, 0.28], [0, 0.36],
            [0.18, 0.28], [0.31, 0.12], [0.31, -0.04],
            [0.21, -0.04], [0.21, 0.09], [0.11, 0.20], [0, 0.25],
            [-0.11, 0.20], [-0.21, 0.09], [-0.21, -0.04]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.072, 0.009, { axis: 'z', cornerRadius: 0.008 }));
        const archMesh = markNamedPart(makeMesh('wall_niche_arch', archGeo, matWall));
        archMesh.position.set(0, L.nicheCenterY + L.nicheH * 0.5 - 0.06, L.wallD * 0.5 + 0.048);
        animGroup.add(archMesh);
        archGeo.dispose();

        const sillMesh = makeMesh('wall_niche_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.nicheW + 0.10, 0.065, 0.11, 0.010, 1, smooth)), matWall);
        sillMesh.position.set(0, L.nicheCenterY - L.nicheH * 0.5 - 0.01, L.wallD * 0.5 + 0.045);
        animGroup.add(sillMesh);

        // Glazed desert mosaic tile plaque above the arch
        const plaqueMesh = markNamedPart(makeMesh('wall_mosaic_plaque', makeRoundedBox(0.32, 0.32, 0.036, 0.006, 1, 2.5), matTrim));
        plaqueMesh.position.set(0, L.nicheCenterY + L.nicheH * 0.5 + 0.36, L.wallD * 0.5 + 0.012);
        animGroup.add(plaqueMesh);
        mountSurfaceDecal('wall_mosaic_decal', plaqueMesh, matTileDecal, [0.26, 0.26], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Hanging brass oil lantern inside/front of niche
        const hookY = L.nicheCenterY + L.nicheH * 0.5 - 0.02;
        const hookZ = L.wallD * 0.5 + 0.04;
        const bracketPlate = makeMesh('lantern_bracket_plate', makeRoundedBox(0.08, 0.12, 0.028, 0.006, 1, 2.6), matIron);
        bracketPlate.position.set(0, hookY, hookZ);
        animGroup.add(bracketPlate);

        const armGeo = makeTaperedTube([
            [0, hookY, hookZ],
            [0, hookY + 0.03, hookZ + 0.09],
            [0, hookY - 0.04, hookZ + 0.16]
        ], [0.014, 0.012, 0.010], 10, 6);
        const bracketArm = makeMesh('lantern_bracket_arm', armGeo, matIron);
        animGroup.add(bracketArm);
        armGeo.dispose();

        const lanX = 0;
        const lanY = hookY - 0.24;
        const lanZ = hookZ + 0.16;

        const lanternCapGeo = makeLatheProfile([
            [0, 0.16], [0.022, 0.155], [0.032, 0.11], [0.095, 0.04], [0.105, 0.0], [0, 0.0]
        ], 12);
        const lanternCap = markNamedPart(makeMesh('lantern_brass_cap', lanternCapGeo, matBrass));
        lanternCap.position.set(lanX, lanY + 0.07, lanZ);
        animGroup.add(lanternCap);
        lanternCapGeo.dispose();

        const lanternBaseGeo = makeLatheProfile([
            [0, -0.09], [0.032, -0.07], [0.085, -0.02], [0.092, 0.0], [0, 0.0]
        ], 12);
        const lanternBase = makeMesh('lantern_brass_base', lanternBaseGeo, matBrass);
        lanternBase.position.set(lanX, lanY - 0.07, lanZ);
        animGroup.add(lanternBase);
        lanternBaseGeo.dispose();

        const lanternCoreGeo = makeLatheProfile([
            [0, -0.072], [0.062, -0.068], [0.072, 0.0], [0.062, 0.068], [0, 0.072]
        ], 10);
        const lanternCore = markNamedPart(makeMesh('lantern_glow_core', lanternCoreGeo, matGlow, false));
        lanternCore.position.set(lanX, lanY, lanZ);
        animGroup.add(lanternCore);
        lanternCoreGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const rx = Math.cos(ang) * 0.080;
            const rz = Math.sin(ang) * 0.080;
            makeStrutBetween(
                `lantern_rib_${i + 1}`,
                [lanX + rx, lanY - 0.072, lanZ + rz],
                [lanX + rx, lanY + 0.072, lanZ + rz],
                0.008, matBrass, { embed: 0.012, radialSeg: 6, parent: animGroup }
            );
        }
    } else {
        const blindPanel = markNamedPart(makeMesh(
            'wall_blind_arch_panel',
            makeRecessedPanel(0.76, 0.86, 0.068, 0.06, 0.034, 0.008, { upAxis: '+z' }),
            matTrim
        ));
        blindPanel.position.set(0, L.nicheCenterY, L.wallD * 0.5 + 0.020);
        animGroup.add(blindPanel);

        const medallionPlaque = markNamedPart(makeMesh('wall_blind_medallion', makeRoundedBox(0.42, 0.42, 0.038, 0.008, 1, 2.5), matWall));
        medallionPlaque.position.set(0, L.nicheCenterY, L.wallD * 0.5 + 0.036);
        animGroup.add(medallionPlaque);
        mountSurfaceDecal('wall_blind_decal', medallionPlaque, matTileDecal, [0.34, 0.34], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const midTimber = makeMesh('wall_mid_timber_band', makeRoundedBox(1.24, 0.09, 0.056, 0.010, 1, 2.5), matWood);
        midTimber.position.set(0, L.nicheCenterY + 0.56, L.wallD * 0.5 + 0.022);
        animGroup.add(midTimber);
    }

    // Back-3/4 architectural detail (recessed masonry bay, timber ledger, iron mooring ring)
    const backRecess = markNamedPart(makeMesh(
        'wall_back_recess',
        makeRecessedPanel(0.92, 0.96, 0.070, 0.065, 0.036, 0.008, { upAxis: '-z' }),
        matTrim
    ));
    backRecess.position.set(0, L.nicheCenterY, -(L.wallD * 0.5 + 0.022));
    animGroup.add(backRecess);

    const backLedger = markNamedPart(makeMesh('wall_back_ledger', makeRoundedBox(1.30, 0.11, 0.068, 0.010, 1, 2.4), matWood));
    backLedger.position.set(0, L.dadoH + 0.18, -(L.wallD * 0.5 + 0.026));
    animGroup.add(backLedger);

    const ringPlate = makeMesh('wall_back_ring_plate', makeRoundedBox(0.11, 0.11, 0.026, 0.006, 1, 2.6), matIron);
    ringPlate.position.set(0.28, L.dadoH + 0.58, -(L.wallD * 0.5 + 0.012));
    animGroup.add(ringPlate);

    const ringGeo = new THREE.TorusGeometry(0.052, 0.011, 6, 12);
    const moorRing = makeMesh('wall_back_ring', ringGeo, matIron);
    moorRing.position.set(0.28, L.dadoH + 0.54, -(L.wallD * 0.5 + 0.032));
    animGroup.add(moorRing);
    ringGeo.dispose();

    // Top trim variations (strictly clamped within |x| <= 0.996m)
    if (topTrimStyle === 'stepped_merlons') {
        const merlonXs = [-0.64, 0, 0.64];
        const merlonBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.22, L.wallD + 0.016, 0.012, 1, smooth));
        const merlonTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.14, L.wallD - 0.024, 0.010, 1, smooth));
        for (let i = 0; i < merlonXs.length; i++) {
            const mx = merlonXs[i];
            const mBot = markNamedPart(makeMesh(`wall_merlon_base_${i + 1}`, merlonBotGeo, matWall));
            mBot.position.set(mx, L.wallH + 0.11, 0);
            const mTop = makeMesh(`wall_merlon_cap_${i + 1}`, merlonTopGeo, matTrim);
            mTop.position.set(mx, L.wallH + 0.22 + 0.07, 0);
            animGroup.add(mBot, mTop);
        }
        merlonBotGeo.dispose();
        merlonTopGeo.dispose();
    } else if (topTrimStyle === 'flat_parapet') {
        const coping = markNamedPart(makeMesh('wall_parapet_coping', bakeConvexEdgeHighlight(makeRoundedBox(1.992, 0.09, L.wallD + 0.024, 0.010, 1, smooth)), matWall));
        coping.position.set(0, L.wallH + 0.045, 0);
        animGroup.add(coping);

        const capBlockGeo = makeRoundedBox(0.36, 0.07, L.wallD - 0.016, 0.008, 1, smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const blk = makeMesh(`wall_parapet_block_${tag}`, capBlockGeo, matTrim);
            blk.position.set(sgn * 0.78, L.wallH + 0.09 + 0.035, 0);
            animGroup.add(blk);
        }
        capBlockGeo.dispose();
    } else {
        // timber_eaves: overhanging desert cedar rafters + sloped timber canopy
        const rafterGeo = makeRoundedBox(0.085, 0.095, L.wallD + 0.42, 0.010, 1, 2.5);
        const rafterXs = [-0.74, -0.37, 0, 0.37, 0.74];
        for (let i = 0; i < rafterXs.length; i++) {
            const rafter = makeMesh(`wall_eave_rafter_${i + 1}`, rafterGeo, matWood);
            rafter.position.set(rafterXs[i], L.wallH + 0.048, 0.03);
            animGroup.add(rafter);
        }
        rafterGeo.dispose();

        const eaveDeck = markNamedPart(makeMesh('wall_eave_deck', bakeConvexEdgeHighlight(makeRoundedBox(1.988, 0.065, L.wallD + 0.48, 0.010, 1, 2.5)), matTrim));
        eaveDeck.position.set(0, L.wallH + 0.125, 0.04);
        eaveDeck.rotation.x = 0.08;
        animGroup.add(eaveDeck);

        const eaveFascia = makeMesh('wall_eave_fascia', makeRoundedBox(1.984, 0.08, 0.042, 0.008, 1, 2.5), matWood);
        eaveFascia.position.set(0, L.wallH + 0.085, (L.wallD + 0.48) * 0.5 + 0.02);
        animGroup.add(eaveFascia);
    }

    // Subtle wind-blown desert sand drifts at base (asymmetric grounding, inboard of x = ±0.88m)
    const driftL = makeMesh('wall_sand_drift_l', makeSmoothBlob(0.16, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.2, scaleX: 1.75, scaleY: 0.48, scaleZ: 0.95, seed: 11 }), matSand);
    driftL.position.set(-0.56, 0.055, L.wallD * 0.5 + 0.075);
    animGroup.add(driftL);

    const driftR = makeMesh('wall_sand_drift_r', makeSmoothBlob(0.13, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.4, scaleX: 1.55, scaleY: 0.44, scaleZ: 0.88, seed: 29 }), matSand);
    driftR.position.set(0.60, 0.048, -(L.wallD * 0.5 + 0.065));
    animGroup.add(driftR);

    // Modular 2m snap sockets & architecture collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    if (topTrimStyle === 'flat_parapet') {
        addSocket('top_stack', animGroup, [0, L.wallH + 0.09, 0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });
    }
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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