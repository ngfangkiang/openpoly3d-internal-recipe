// Asset: modular_stone_wall_straight | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked straight stone wall) | Rig: static_diorama
// Features: 3-tier dado-shaft-cornice, recessed alcove + heraldic relief, 3 crown trims, night brazier sconce

export const meta = {
    id: 'modular_stone_wall_straight',
    name: 'Modular Stone Wall Straight',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['dungeon', 'stone', 'wall', 'modular', 'straight', 'medieval', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fortress_granite', options: ['fortress_granite', 'sandstone_keep', 'mossy_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'cornice_cap', 'chamfer_coping'] },
        hasWallSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Granite Crenellated Wall', values: { colorway: 'fortress_granite', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasWallSconce: true, nightMode: false } },
        compact_min: { label: 'Low Bare Coping Wall', values: { colorway: 'fortress_granite', accentColor: '', wallHeight: 2.4, topTrimStyle: 'chamfer_coping', hasWallSconce: false, nightMode: false } },
        grand_max: { label: 'Tall Sandstone Rampart', values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.6, topTrimStyle: 'crenellated', hasWallSconce: true, nightMode: false } },
        night_or_state: { label: 'Lit Fortress Night', values: { colorway: 'fortress_granite', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'cornice_cap', hasWallSconce: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Bastion Cornice', values: { colorway: 'mossy_bastion', accentColor: '#4EE080', wallHeight: 3.2, topTrimStyle: 'cornice_cap', hasWallSconce: false, nightMode: false } }
    },
    relatedAssets: ['modular_stone_wall_corner', 'modular_stone_arch_gate', 'modular_stone_floor_2m', 'modular_stone_pillar_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fortress_granite', 'sandstone_keep', 'mossy_bastion'], 'fortress_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.6, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'cornice_cap', 'chamfer_coping'], 'crenellated');
    const hasWallSconce = options.hasWallSconce !== undefined ? Boolean(options.hasWallSconce) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallSconce, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fortress_granite: { stone: '#767E8A', trim: '#535B67', ashlar: '#858E9B', iron: '#353C45', brass: '#CFA04E', flame: '#FF9E2C', crestBg: '#464D58' },
        sandstone_keep: { stone: '#C4A87E', trim: '#927957', ashlar: '#D1B891', iron: '#3A3E46', brass: '#D6A854', flame: '#FF9E2C', crestBg: '#7A6345' },
        mossy_bastion: { stone: '#66756A', trim: '#46544B', ashlar: '#77877B', iron: '#2F363D', brass: '#B89752', flame: '#4EE080', crestBg: '#3A473E' }
    };
    const pal = PALETTES[colorway] || PALETTES.fortress_granite;
    const flameHex = resolveHex(accentColor, pal.flame);

    const topCrownH = topTrimStyle === 'crenellated' ? 0.34 : (topTrimStyle === 'cornice_cap' ? 0.14 : 0.16);
    const dadoH = 0.44;
    const dadoCapH = 0.08;
    const corniceH = 0.18;
    const shaftBotY = dadoH + dadoCapH;
    const shaftTopY = wallHeight - topCrownH - corniceH;
    const shaftH = Math.max(1.2, shaftTopY - shaftBotY);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        dadoCapH,
        dadoD: 0.42,
        corniceH,
        topCrownH,
        shaftBotY,
        shaftTopY,
        shaftH,
        corniceTopY: wallHeight - topCrownH,
        pilasterX: 0.78,
        pilasterW: 0.24,
        pilasterD: 0.40,
        alcoveW: 0.86,
        alcoveH: Math.min(1.28, shaftH * 0.68),
        alcoveY: shaftBotY + shaftH * 0.52,
        sconceY: shaftBotY + shaftH * 0.64,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_wall_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_wall_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matAshlar = makeMat('mat_wall_ashlar', 'stone_mineral', {
        color: pal.ashlar, roughness: 0.86, metalness: 0.03,
        aoYRange: [0, L.wallH], microKind: 'stone'
    });
    const matIron = makeMat('mat_wall_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_wall_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_wall_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_wall_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.ashlar, accentColor: pal.brass, transparentBg: false
        });
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fortress_granite;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_wall_stone) matByName.mat_wall_stone.color.set(p.stone);
        if (matByName.mat_wall_trim) matByName.mat_wall_trim.color.set(p.trim);
        if (matByName.mat_wall_ashlar) matByName.mat_wall_ashlar.color.set(p.ashlar);
        if (matByName.mat_wall_iron) matByName.mat_wall_iron.color.set(p.iron);
        if (matByName.mat_wall_brass) matByName.mat_wall_brass.color.set(p.brass);
        if (matByName.mat_wall_flame) {
            matByName.mat_wall_flame.color.set(f);
            setDayEmissive(matByName.mat_wall_flame, f, 0.35);
            setNightEmissive(matByName.mat_wall_flame, f, 1.65);
        }
    });

    // Tier 1: Seamless 2.000m Dado Base & Inset Chamfered Cap
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = markNamedPart(makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.dadoCapH, L.dadoD + 0.036, 0.012, { segments: 1, smoothness: L.smooth, taper: 0.94 })),
        matTrim
    ));
    dadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoCap);

    // Tier 2: Seamless 2.000m Main Stone Shaft
    const coreShaft = markNamedPart(makeMesh(
        'wall_core_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    coreShaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    // Twin Stepped Pilasters (strictly inboard of |x| <= 0.998m)
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH - 0.016, L.pilasterD, 0.014, 1, L.smooth));
    const pilBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.044, 0.12, L.pilasterD + 0.036, 0.012, 1, L.smooth));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.056, 0.13, L.pilasterD + 0.044, 0.014, { segments: 1, smoothness: L.smooth, taper: 1.08 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(px, L.shaftBotY + L.shaftH * 0.5, 0);
        const pBase = makeMesh(`wall_pilaster_base_${tag}`, pilBaseGeo, matAshlar);
        pBase.position.set(px, L.shaftBotY + 0.06, 0);
        const pCap = makeMesh(`wall_pilaster_cap_${tag}`, pilCapGeo, matAshlar);
        pCap.position.set(px, L.shaftTopY - 0.065, 0);
        animGroup.add(pil, pBase, pCap);
    }
    pilasterGeo.dispose();
    pilBaseGeo.dispose();
    pilCapGeo.dispose();

    // Front Recessed Blind-Arch Alcove & Heraldic Mason Plaque (+Z)
    const alcoveD = 0.092;
    const alcoveRecess = 0.056;
    const alcoveZ = L.wallD * 0.5 + 0.038;
    const frontAlcove = markNamedPart(makeMesh(
        'wall_front_alcove',
        makeRecessedPanel(L.alcoveW, L.alcoveH, alcoveD, 0.075, alcoveRecess, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    frontAlcove.position.set(0, L.alcoveY, alcoveZ);
    animGroup.add(frontAlcove);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.095, 0.105], [0.095, 0.105], [0.065, -0.105], [-0.065, -0.105]],
        0.11, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const alcoveKeystone = markNamedPart(makeMesh('wall_alcove_keystone', keystoneGeo, matAshlar));
    alcoveKeystone.position.set(0, L.alcoveY + L.alcoveH * 0.5 - 0.01, alcoveZ + 0.012);
    animGroup.add(alcoveKeystone);
    keystoneGeo.dispose();

    const plaqueZ = alcoveZ + alcoveD * 0.5 - alcoveRecess + 0.014;
    const alcovePlaque = markNamedPart(makeMesh(
        'wall_alcove_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.44, 0.028, 0.008, 1, L.smooth)),
        matAshlar
    ));
    alcovePlaque.position.set(0, L.alcoveY + 0.02, plaqueZ);
    animGroup.add(alcovePlaque);

    mountSurfaceDecal('wall_mason_crest', alcovePlaque, matCrestDecal, [0.30, 0.34], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Back-Side Architectural Detail (-Z: Recessed Service Niche, Corbel Ribs & Iron Tie-Rod Plate)
    const backNiche = markNamedPart(makeMesh(
        'wall_back_niche',
        makeRecessedPanel(0.78, Math.min(1.06, L.shaftH * 0.56), 0.084, 0.070, 0.048, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    backNiche.position.set(0, L.alcoveY, -(L.wallD * 0.5 + 0.032));
    animGroup.add(backNiche);

    const backCorbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.12, 0], [0.12, 0.24], [0.04, 0.24], [0, 0.08]],
        0.10, 0.008, { axis: 'x', cornerRadius: 0.008 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = makeMesh(`wall_back_corbel_${tag}`, backCorbelGeo, matAshlar);
        corbel.rotation.y = Math.PI;
        corbel.position.set(sgn * 0.44, L.shaftTopY - 0.14, -(L.wallD * 0.5 - 0.01));
        animGroup.add(corbel);
    }
    backCorbelGeo.dispose();

    const tiePlate = markNamedPart(makeMesh(
        'wall_back_tie_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.09, 0.024, 0.008, 1, 2.6)),
        matIron
    ));
    tiePlate.position.set(0, L.shaftBotY + L.shaftH * 0.16, -(L.wallD * 0.5 + 0.008));
    animGroup.add(tiePlate);

    const rivetGeo = new THREE.CylinderGeometry(0.018, 0.020, 0.022, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const rivet = makeMesh(`wall_back_rivet_${sgn > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
        rivet.position.set(sgn * 0.11, L.shaftBotY + L.shaftH * 0.16, -(L.wallD * 0.5 + 0.020));
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    // Anti-Tiling Chiseled Ashlar Relief Blocks (deterministic micro-tilts, inboard of |x| <= 0.84m)
    const ashlarSpecs = [
        { x: -0.52, yFrac: 0.20, zSgn: 1, w: 0.26, h: 0.14 },
        { x: 0.50, yFrac: 0.82, zSgn: 1, w: 0.24, h: 0.13 },
        { x: -0.48, yFrac: 0.86, zSgn: 1, w: 0.22, h: 0.12 },
        { x: 0.52, yFrac: 0.24, zSgn: -1, w: 0.26, h: 0.14 },
        { x: -0.50, yFrac: 0.78, zSgn: -1, w: 0.24, h: 0.13 },
        { x: 0.46, yFrac: 0.62, zSgn: -1, w: 0.20, h: 0.12 }
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const sp = ashlarSpecs[i];
        const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(sp.w, sp.h, 0.032, 0.008, 1, 2.4));
        const block = makeMesh(`wall_ashlar_${i + 1}`, blockGeo, matAshlar);
        block.position.set(sp.x, L.shaftBotY + L.shaftH * sp.yFrac, sp.zSgn * (L.wallD * 0.5 + 0.008));
        block.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(block);
        blockGeo.dispose();
    }

    // Tier 3: Seamless 2.000m Cornice Band & Structural Top Trim Variants
    const corniceBand = markNamedPart(makeMesh(
        'wall_cornice_band',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.08, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceBand.position.set(0, L.shaftTopY + L.corniceH * 0.5, 0);
    animGroup.add(corniceBand);

    if (topTrimStyle === 'crenellated') {
        const merlonW = 0.66;
        const merlonBodyH = L.topCrownH - 0.07;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, merlonBodyH, L.wallD + 0.02, 0.014, 1, L.smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.06, 0.07, L.wallD + 0.08, 0.012, { segments: 1, smoothness: L.smooth, taper: 0.92 }));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const merlon = markNamedPart(makeMesh(`wall_merlon_${tag}`, merlonGeo, matStone));
            merlon.position.set(sgn * 0.56, L.corniceTopY + merlonBodyH * 0.5, 0);
            const mCap = makeMesh(`wall_merlon_cap_${tag}`, merlonCapGeo, matAshlar);
            mCap.position.set(sgn * 0.56, L.wallH - 0.035, 0);
            animGroup.add(merlon, mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();

        const corbelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.13, L.wallD + 0.11, 0.010, { segments: 1, smoothness: L.smooth, taper: 1.12 }));
        const corbelXs = [-0.66, -0.22, 0.22, 0.66];
        for (let i = 0; i < corbelXs.length; i++) {
            const cb = makeMesh(`wall_machicolation_${i + 1}`, corbelGeo, matAshlar);
            cb.position.set(corbelXs[i], L.shaftTopY - 0.055, 0);
            animGroup.add(cb);
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'cornice_cap') {
        const crownCoping = markNamedPart(makeMesh(
            'wall_crown_coping',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.topCrownH, L.wallD + 0.13, 0.016, { segments: 1, smoothness: L.smooth, taper: 0.93 })),
            matAshlar
        ));
        crownCoping.position.set(0, L.corniceTopY + L.topCrownH * 0.5, 0);
        animGroup.add(crownCoping);

        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.08, L.wallD + 0.11, 0.008, 1, 2.5));
        const dentilXs = [-0.80, -0.48, -0.16, 0.16, 0.48, 0.80];
        for (let i = 0; i < dentilXs.length; i++) {
            const dt = makeMesh(`wall_dentil_${i + 1}`, dentilGeo, matAshlar);
            dt.position.set(dentilXs[i], L.shaftTopY - 0.036, 0);
            animGroup.add(dt);
        }
        dentilGeo.dispose();

        const crownFinial = markNamedPart(makeMesh(
            'wall_crown_keystone',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.12, L.wallD + 0.15, 0.012, 1, L.smooth)),
            matTrim
        ));
        crownFinial.position.set(0, L.corniceTopY + L.topCrownH * 0.48, 0);
        animGroup.add(crownFinial);
    } else {
        const copingProfile = [
            [-0.21, 0], [0.21, 0], [0.21, 0.06], [0.11, L.topCrownH], [-0.11, L.topCrownH], [-0.21, 0.06]
        ];
        const segW = 0.65;
        const copingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(copingProfile, segW, 0.008, { axis: 'x', cornerRadius: 0.008 }));
        const segXs = [-0.66, 0.0, 0.66];
        for (let i = 0; i < segXs.length; i++) {
            const cp = markNamedPart(makeMesh(`wall_coping_stone_${i + 1}`, copingGeo, matAshlar));
            cp.position.set(segXs[i], L.corniceTopY, 0);
            animGroup.add(cp);
        }
        copingGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, L.topCrownH + 0.012, L.wallD + 0.075, 0.006, 1, 2.6));
        for (const [ci, cx] of [[1, -0.33], [2, 0.33]]) {
            const cl = makeMesh(`wall_coping_clamp_${ci}`, clampGeo, matIron);
            cl.position.set(cx, L.corniceTopY + L.topCrownH * 0.48, 0);
            animGroup.add(cl);
        }
        clampGeo.dispose();
    }

    // Optional Forged Iron Brazier Sconce (left pilaster) & Mooring Ring Bracket (right pilaster)
    if (hasWallSconce) {
        const frontPilZ = L.pilasterD * 0.5;
        const sx = -L.pilasterX;

        const sconcePlate = markNamedPart(makeMesh(
            'wall_sconce_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.026, 0.008, 1, 2.6)),
            matIron
        ));
        sconcePlate.position.set(sx, L.sconceY, frontPilZ + 0.008);
        animGroup.add(sconcePlate);

        const armPts = [
            [sx, L.sconceY - 0.07, frontPilZ + 0.01],
            [sx, L.sconceY - 0.03, frontPilZ + 0.11],
            [sx, L.sconceY + 0.05, frontPilZ + 0.16]
        ];
        const sconceArm = makeMesh('wall_sconce_arm', makeTaperedTube(armPts, [0.016, 0.014, 0.018], 10, 8), matIron);
        animGroup.add(sconceArm);

        const cupGeo = makeLatheProfile([
            [0, 0], [0.038, 0], [0.068, 0.055], [0.074, 0.105], [0.058, 0.105], [0.048, 0.048], [0, 0.042]
        ], 12);
        const sconceCup = markNamedPart(makeMesh('wall_sconce_brazier', cupGeo, matIron));
        sconceCup.position.set(sx, L.sconceY + 0.04, frontPilZ + 0.16);
        animGroup.add(sconceCup);
        cupGeo.dispose();

        const sconceCollar = makeMesh('wall_sconce_collar', new THREE.TorusGeometry(0.072, 0.010, 6, 12), matBrass);
        sconceCollar.rotation.x = Math.PI * 0.5;
        sconceCollar.position.set(sx, L.sconceY + 0.125, frontPilZ + 0.16);
        animGroup.add(sconceCollar);

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.056, 0));
        flameGeo.scale(0.86, 1.38, 0.86);
        const sconceFlame = markNamedPart(makeMesh('wall_sconce_flame', flameGeo, matFlame, false));
        sconceFlame.position.set(sx, L.sconceY + 0.175, frontPilZ + 0.16);
        animGroup.add(sconceFlame);
        flameGeo.dispose();

        const rx = L.pilasterX;
        const ringPlate = markNamedPart(makeMesh(
            'wall_ring_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.026, 0.008, 1, 2.6)),
            matIron
        ));
        ringPlate.position.set(rx, L.sconceY - 0.10, frontPilZ + 0.008);
        animGroup.add(ringPlate);

        const ironRing = makeMesh('wall_mooring_ring', new THREE.TorusGeometry(0.062, 0.013, 6, 12), matBrass);
        ironRing.position.set(rx, L.sconceY - 0.15, frontPilZ + 0.040);
        ironRing.rotation.x = 0.22;
        animGroup.add(ironRing);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveY, L.wallD * 0.5 + 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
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