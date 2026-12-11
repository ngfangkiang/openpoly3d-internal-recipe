// Asset: modular_brick_wall_straight | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, static_diorama, seamless X-mating, shared world-height AO)
// Silhouette: 3-tier dado-shaft-cornice brick wall with recessed arch bay, running-bond reliefs, rear conduit & optional lantern

export const meta = {
    id: 'modular_brick_wall_straight',
    name: 'Modular Brick Wall Straight',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['brick', 'wall', 'modular', 'straight', 'architecture', 'urban', 'building'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_red', options: ['terracotta_red', 'aged_ochre', 'charcoal_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cornice', options: ['cornice', 'parapet_coping', 'minimal_cap'] },
        hasWallLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Terracotta Cornice Wall',
            values: { colorway: 'terracotta_red', accentColor: '', wallHeight: 3.0, topTrimStyle: 'cornice', hasWallLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Brick Wall',
            values: { colorway: 'terracotta_red', accentColor: '', wallHeight: 2.6, topTrimStyle: 'minimal_cap', hasWallLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Parapet Brick Wall',
            values: { colorway: 'aged_ochre', accentColor: '', wallHeight: 3.4, topTrimStyle: 'parapet_coping', hasWallLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Charcoal Alley Night',
            values: { colorway: 'charcoal_slate', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'parapet_coping', hasWallLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ochre Cornice Clean',
            values: { colorway: 'aged_ochre', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'cornice', hasWallLantern: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_brick_wall_corner',
        'modular_brick_wall_window',
        'modular_brick_wall_doorway',
        'modular_brick_wall_pillar'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_red', 'aged_ochre', 'charcoal_slate'], 'terracotta_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['cornice', 'parapet_coping', 'minimal_cap'], 'cornice');
    const hasWallLantern = options.hasWallLantern !== undefined ? Boolean(options.hasWallLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWallLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        terracotta_red: {
            brick: '#A84E3B',
            brickAlt: '#8E3E2E',
            stoneTrim: '#8A847C',
            plaque: '#2C3E50',
            iron: '#343A42',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        aged_ochre: {
            brick: '#BC8A52',
            brickAlt: '#9C6D3B',
            stoneTrim: '#989184',
            plaque: '#3B4A3E',
            iron: '#383C42',
            brass: '#C99742',
            glow: '#FF9E2C'
        },
        charcoal_slate: {
            brick: '#565D68',
            brickAlt: '#434952',
            stoneTrim: '#78808C',
            plaque: '#222831',
            iron: '#2B3038',
            brass: '#BFA054',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.42;
    const dadoCapH = 0.056;
    const stringH = 0.11;
    const topCapH = topTrimStyle === 'minimal_cap' ? 0.12 : 0.18;
    const shaftBotY = dadoH + dadoCapH;
    const corniceBaseY = wallHeight - topCapH;
    const stringY = corniceBaseY - stringH;
    const shaftH = stringY - shaftBotY;
    const recessH = clamp(shaftH - 0.34, 1.10, 2.10, 1.65);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH,
        dadoCapH,
        stringH,
        topCapH,
        shaftBotY,
        stringY,
        corniceBaseY,
        shaftH,
        recessW: 1.06,
        recessH,
        recessCenterY: shaftBotY + shaftH * 0.5
    });

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
    const matBrick = makeMat('mat_brick_main', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matBrickAlt = makeMat('mat_brick_alt', 'stone_mineral', {
        color: pal.brickAlt, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matStoneTrim = makeMat('mat_stone_trim', 'stone_mineral', {
        color: pal.stoneTrim, roughness: 0.84, metalness: 0.03, aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matPlaque = makeMat('mat_plaque_enamel', 'primary_surface', {
        color: pal.plaque, roughness: 0.44, metalness: 0.08
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
        color: '#D6EEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_lantern_bulb', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_brick_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E293B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.45)';
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BLK-04', w * 0.5, h * 0.42, w - 72);
        ctx.fillStyle = '#D4A24C';
        ctx.font = '600 22px sans-serif';
        ctx.fillText('SECTOR NORTH', w * 0.5, h * 0.70, w - 72);
    }, { width: 256, height: 160, roughness: 0.38, metalness: 0.10, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_red;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brick_main) matByName.mat_brick_main.color.set(p.brick);
        if (matByName.mat_brick_alt) matByName.mat_brick_alt.color.set(p.brickAlt);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_plaque_enamel) matByName.mat_plaque_enamel.color.set(p.plaque);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_lantern_bulb) {
            matByName.mat_lantern_bulb.color.set(gHex);
            setDayEmissive(matByName.mat_lantern_bulb, gHex, 0.25);
            setNightEmissive(matByName.mat_lantern_bulb, gHex, 1.65);
        }
    });

    // Primary Tier 1: Dado stone plinth & chamfered water-table cap (flat X mating faces at x = +-1.000m)
    const dadoPlinth = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStoneTrim
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    const dadoCap = markNamedPart(makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.dadoCapH, L.wallD + 0.068, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] })),
        matStoneTrim
    ));
    dadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoCap);

    // Primary Tier 2: Main brick shaft & upper soldier-course stringcourse (butt-jointed, zero overlap)
    const coreShaft = markNamedPart(makeMesh(
        'wall_core_main',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matBrick
    ));
    coreShaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    const stringCourse = markNamedPart(makeMesh(
        'wall_stringcourse',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.stringH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] })),
        matStoneTrim
    ));
    stringCourse.position.set(0, L.stringY + L.stringH * 0.5, 0);
    animGroup.add(stringCourse);

    // Primary Tier 3: Top cornice / parapet / minimal cap (strictly bounded at y = L.wallH and x in [-1, 1])
    const baseCapH = topTrimStyle === 'parapet_coping' ? L.topCapH * 0.58 : L.topCapH;
    const topCapD = topTrimStyle === 'minimal_cap' ? L.wallD + 0.048 : L.wallD + 0.076;
    const topCap = markNamedPart(makeMesh(
        'wall_top_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, baseCapH, topCapD, 0.014, { segments: 1, smoothness: smooth, flatAxes: ['x'] })),
        matStoneTrim
    ));
    topCap.position.set(0, L.corniceBaseY + baseCapH * 0.5, 0);
    animGroup.add(topCap);

    // Secondary: Front (+Z) recessed masonry bay (recess back plane strictly proud of wall outer face)
    const frontRecessD = 0.080;
    const frontRecessDepth = 0.048;
    const frontRecess = markNamedPart(makeMesh(
        'wall_front_recess',
        makeRecessedPanel(L.recessW, L.recessH, frontRecessD, 0.085, frontRecessDepth, 0.010, { face: '+z' }),
        matBrickAlt
    ));
    frontRecess.position.set(0, L.recessCenterY, L.wallD * 0.5 + 0.024);
    animGroup.add(frontRecess);

    // Secondary: Front enamel sector plaque mounted cleanly inside the upper bay
    const plaqueW = 0.36;
    const plaqueH = 0.22;
    const plaqueBacking = markNamedPart(makeMesh(
        'wall_plaque_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.026, 0.008, 1, 2.5)),
        matPlaque
    ));
    plaqueBacking.position.set(0, L.recessCenterY + L.recessH * 0.24, L.wallD * 0.5 + 0.022);
    animGroup.add(plaqueBacking);
    mountSurfaceDecal('wall_plaque_decal', plaqueBacking, plaqueDecalMat, [plaqueW * 0.90, plaqueH * 0.88], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // Secondary: Back (-Z) recessed service bay & cast-iron vertical conduit pipe for back_34 richness
    const backRecess = markNamedPart(makeMesh(
        'wall_back_recess',
        makeRecessedPanel(0.96, L.recessH * 0.88, 0.072, 0.075, 0.042, 0.010, { face: '-z' }),
        matBrickAlt
    ));
    backRecess.position.set(-0.18, L.recessCenterY, -(L.wallD * 0.5 + 0.020));
    animGroup.add(backRecess);

    const rPipe = 0.026;
    const pipeTopY = L.stringY - 0.06;
    const pipeBotY = L.dadoH + 0.08;
    const pipePts = [
        [0.64, pipeTopY, -(L.wallD * 0.5 - 0.012)],
        [0.64, pipeTopY - 0.05, -(L.wallD * 0.5 + 0.048)],
        [0.64, pipeBotY + 0.05, -(L.wallD * 0.5 + 0.048)],
        [0.64, pipeBotY, -(L.wallD * 0.5 - 0.012)]
    ];
    const conduitPipe = markNamedPart(makeMesh(
        'back_conduit_pipe',
        makeTaperedTube(pipePts, rPipe, 14, 8, { capEnds: true }),
        matIron
    ));
    animGroup.add(conduitPipe);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092, 0.036, 0.076, 0.008, 1, 2.5));
    const clampFracs = [0.22, 0.52, 0.82];
    for (let i = 0; i < clampFracs.length; i++) {
        const cy = pipeBotY + (pipeTopY - pipeBotY) * clampFracs[i];
        const clampMesh = makeMesh(`back_pipe_clamp_${i + 1}`, clampGeo, matBrass);
        clampMesh.position.set(0.64, cy, -(L.wallD * 0.5 + 0.030));
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // Tertiary: Base ashlar dado relief blocks (front + back, strictly inboard of x = +-0.86m)
    const dadoBlockGeo = makeRoundedBox(0.32, 0.16, 0.028, 0.008, 1, 2.5);
    const dadoSpecs = [
        [-0.64, 0.21, L.wallD * 0.5 + 0.020],
        [0.58, 0.21, L.wallD * 0.5 + 0.020],
        [-0.56, 0.21, -(L.wallD * 0.5 + 0.020)],
        [0.52, 0.21, -(L.wallD * 0.5 + 0.020)]
    ];
    for (let i = 0; i < dadoSpecs.length; i++) {
        const db = makeMesh(`dado_block_${i + 1}`, dadoBlockGeo, matStoneTrim);
        db.position.set(dadoSpecs[i][0], dadoSpecs[i][1], dadoSpecs[i][2]);
        db.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(db);
    }
    dadoBlockGeo.dispose();

    // Tertiary: Running-bond protruding sculpted bricks across front & back piers (anti-tiling rhythm)
    const brickReliefGeo = makeRoundedBox(0.21, 0.076, 0.028, 0.008, 1, 2.4);
    const brickRelPos = [
        [-0.76, L.shaftBotY + 0.26, L.wallD * 0.5 + 0.006, 0],
        [-0.68, L.shaftBotY + 0.68, L.wallD * 0.5 + 0.006, 1],
        [-0.78, L.shaftBotY + 1.14, L.wallD * 0.5 + 0.006, 0],
        [-0.70, L.stringY - 0.34, L.wallD * 0.5 + 0.006, 1],
        [0.74, L.shaftBotY + 0.34, L.wallD * 0.5 + 0.006, 1],
        [0.78, L.shaftBotY + 0.84, L.wallD * 0.5 + 0.006, 0],
        [0.70, L.stringY - 0.38, L.wallD * 0.5 + 0.006, 1],
        [-0.78, L.shaftBotY + 0.44, -(L.wallD * 0.5 + 0.006), 0],
        [-0.76, L.shaftBotY + 1.24, -(L.wallD * 0.5 + 0.006), 1],
        [0.42, L.shaftBotY + 0.58, -(L.wallD * 0.5 + 0.006), 0]
    ];
    for (let i = 0; i < brickRelPos.length; i++) {
        const bp = brickRelPos[i];
        const bMat = bp[3] === 0 ? matBrickAlt : matBrick;
        const bMesh = makeMesh(`brick_relief_${i + 1}`, brickReliefGeo, bMat);
        bMesh.position.set(bp[0], bp[1], bp[2]);
        bMesh.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.035);
        animGroup.add(bMesh);
    }
    brickReliefGeo.dispose();

    // Tertiary: Cast-iron masonry tie-rod anchor plates on upper piers
    const starPts = [
        [0.0, 0.072], [0.022, 0.022], [0.072, 0.0], [0.022, -0.022],
        [0.0, -0.072], [-0.022, -0.022], [-0.072, 0.0], [-0.022, 0.022]
    ];
    const tieGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.024, 0.004, { axis: 'z', cornerRadius: 0.004 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tie = markNamedPart(makeMesh(`wall_tie_plate_${tag}`, tieGeo, matIron));
        tie.position.set(sgn * 0.76, L.stringY - 0.14, L.wallD * 0.5 + 0.008);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    // Structure Knob 1: Top Trim Style variants (strictly inset within |x| <= 0.992m & y <= L.wallH)
    if (topTrimStyle === 'cornice') {
        const corbelPts = [[-0.036, 0.055], [0.036, 0.055], [0.036, -0.015], [0.016, -0.055], [-0.036, -0.055]];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.068, 0.006, { axis: 'x', cornerRadius: 0.006 }));
        const frontCorbelXs = [-0.82, -0.41, 0.0, 0.41, 0.82];
        for (let i = 0; i < frontCorbelXs.length; i++) {
            const cMesh = makeMesh(`cornice_corbel_f_${i + 1}`, corbelGeo, matStoneTrim);
            cMesh.position.set(frontCorbelXs[i], L.corniceBaseY - 0.048, L.wallD * 0.5 + 0.024);
            animGroup.add(cMesh);
        }
        const backCorbelXs = [-0.72, 0.0, 0.72];
        for (let i = 0; i < backCorbelXs.length; i++) {
            const cbMesh = makeMesh(`cornice_corbel_b_${i + 1}`, corbelGeo, matStoneTrim);
            cbMesh.position.set(backCorbelXs[i], L.corniceBaseY - 0.048, -(L.wallD * 0.5 + 0.024));
            cbMesh.rotation.y = Math.PI;
            animGroup.add(cbMesh);
        }
        corbelGeo.dispose();

        const crownStrip = markNamedPart(makeMesh(
            'wall_crown_molding',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.036, topCapD + 0.024, 0.008, 1, 2.5)),
            matBrickAlt
        ));
        crownStrip.position.set(0, L.wallH - 0.036, 0);
        animGroup.add(crownStrip);
    } else if (topTrimStyle === 'parapet_coping') {
        const saddleH = L.topCapH - baseCapH;
        const saddlePts = [[-0.19, 0], [0.19, 0], [0.14, saddleH], [-0.14, saddleH]];
        const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, 0.44, 0.008, { axis: 'x', cornerRadius: 0.008 }));
        const saddleXs = [-0.74, -0.25, 0.25, 0.74];
        for (let i = 0; i < saddleXs.length; i++) {
            const sMesh = makeMesh(`parapet_saddle_${i + 1}`, saddleGeo, matStoneTrim);
            sMesh.position.set(saddleXs[i], L.corniceBaseY + baseCapH - 0.004, 0);
            animGroup.add(sMesh);
        }
        saddleGeo.dispose();

        const scupperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.056, 0.14, 0.008, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sc = makeMesh(`parapet_scupper_${tag}`, scupperGeo, matIron);
            sc.position.set(sgn * 0.52, L.corniceBaseY + 0.02, L.wallD * 0.5 + 0.064);
            animGroup.add(sc);
        }
        scupperGeo.dispose();
    } else {
        const dripTrim = markNamedPart(makeMesh(
            'minimal_drip_trim',
            makeRoundedBox(L.wallW - 0.016, 0.026, topCapD + 0.018, 0.006, 1, 2.6),
            matIron
        ));
        dripTrim.position.set(0, L.corniceBaseY + 0.018, 0);
        animGroup.add(dripTrim);
    }

    // Structure Knob 2: Wrought-iron wall lantern sconce on right pier (+Z)
    if (hasWallLantern) {
        const lx = 0.72;
        const ly = L.dadoH + 1.38;
        const lz = L.wallD * 0.5;

        const backplate = markNamedPart(makeMesh(
            'lantern_backplate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.032, 0.010, 1, 2.6)),
            matIron
        ));
        backplate.position.set(lx, ly, lz + 0.008);
        animGroup.add(backplate);

        const armPts = [
            [lx, ly + 0.02, lz + 0.012],
            [lx, ly + 0.06, lz + 0.12],
            [lx, ly + 0.12, lz + 0.21],
            [lx, ly + 0.08, lz + 0.24]
        ];
        const lanternArm = makeMesh('lantern_arm', makeTaperedTube(armPts, [0.016, 0.013, 0.012, 0.014], 12, 8, { capEnds: true }), matIron);
        animGroup.add(lanternArm);

        const hoodGeo = makeLatheProfile([
            [0.0, 0.10], [0.024, 0.095], [0.036, 0.068], [0.102, 0.018], [0.108, 0.0], [0.0, 0.0]
        ], 12);
        const lanternHood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matIron));
        lanternHood.position.set(lx, ly - 0.005, lz + 0.24);
        animGroup.add(lanternHood);
        hoodGeo.dispose();

        const baseGeo = makeLatheProfile([
            [0.0, 0.0], [0.068, 0.0], [0.052, -0.034], [0.018, -0.054], [0.0, -0.062]
        ], 12);
        const lanternBase = makeMesh('lantern_base', baseGeo, matBrass);
        lanternBase.position.set(lx, ly - 0.175, lz + 0.24);
        animGroup.add(lanternBase);
        baseGeo.dispose();

        const rLantern = 0.066;
        const glassGeo = new THREE.CylinderGeometry(rLantern, rLantern * 0.86, 0.17, 10);
        const lanternGlass = makeMesh('lantern_glass', glassGeo, matGlass, false);
        lanternGlass.position.set(lx, ly - 0.090, lz + 0.24);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const rBulb = 0.030;
        const bulbGeo = new THREE.SphereGeometry(rBulb, 10, 8);
        const lanternBulb = markNamedPart(makeMesh('lantern_bulb_core', bulbGeo, matGlow, false));
        lanternBulb.position.set(lx, ly - 0.088, lz + 0.24);
        animGroup.add(lanternBulb);
        bulbGeo.dispose();

        const ribGeo = new THREE.CylinderGeometry(0.006, 0.006, 0.178, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const rib = makeMesh(`lantern_cage_${i + 1}`, ribGeo, matIron);
            rib.position.set(lx + Math.cos(ang) * 0.076, ly - 0.090, lz + 0.24 + Math.sin(ang) * 0.076);
            animGroup.add(rib);
        }
        ribGeo.dispose();
    }

    // Sockets: 2.000m modular snap ports & front wall-mount slot
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.recessCenterY - L.recessH * 0.12, L.wallD * 0.5 + 0.022], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });

    // Physics collider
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