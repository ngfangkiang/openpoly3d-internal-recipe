// Asset: urban_brick_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m grid-locked) | Rig: static_diorama
// 3-tier urban masonry facade with recessed alcoves, pilaster piers, top trims & street fixtures

export const meta = {
    id: 'urban_brick_wall',
    name: 'Urban Brick Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'urban_cover'],
    sceneTags: ['urban', 'brick', 'wall', 'modular', 'city', 'street', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_clay', options: ['red_clay', 'industrial_ochre', 'weathered_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'stone_coping', options: ['stone_coping', 'iron_rail', 'parapet_cap'] },
        hasStreetFixtures: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Red Clay Street Wall', values: { colorway: 'red_clay', accentColor: '', wallHeight: 3.0, topTrimStyle: 'stone_coping', hasStreetFixtures: true, nightMode: false } },
        compact_min: { label: 'Low Bare Brick Wall', values: { colorway: 'red_clay', accentColor: '', wallHeight: 2.4, topTrimStyle: 'stone_coping', hasStreetFixtures: false, nightMode: false } },
        grand_max: { label: 'Tall Iron-Rail Wall', values: { colorway: 'industrial_ochre', accentColor: '', wallHeight: 3.6, topTrimStyle: 'iron_rail', hasStreetFixtures: true, nightMode: false } },
        night_or_state: { label: 'Lit Parapet Night', values: { colorway: 'red_clay', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'parapet_cap', hasStreetFixtures: true, nightMode: true } },
        alt_silhouette: { label: 'Slate Yard Rail Wall', values: { colorway: 'weathered_slate', accentColor: '#00E5FF', wallHeight: 2.8, topTrimStyle: 'iron_rail', hasStreetFixtures: false, nightMode: false } }
    },
    relatedAssets: ['urban_brick_corner_pillar', 'urban_brick_arch_gate', 'city_alley_dumpster', 'industrial_street_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_clay', 'industrial_ochre', 'weathered_slate'], 'red_clay');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.6, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['stone_coping', 'iron_rail', 'parapet_cap'], 'stone_coping');
    const hasStreetFixtures = options.hasStreetFixtures !== undefined ? Boolean(options.hasStreetFixtures) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasStreetFixtures, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_clay: { brick: '#9E4738', brickAccent: '#7F3428', concrete: '#8E939A', trimDark: '#5E646D', iron: '#353C45', brass: '#CFA049', lamp: '#FF9E2C', signBg: '#27303B' },
        industrial_ochre: { brick: '#B27A48', brickAccent: '#8F5E34', concrete: '#9B9588', trimDark: '#6A655C', iron: '#383E46', brass: '#D4A24C', lamp: '#FFB347', signBg: '#2F3338' },
        weathered_slate: { brick: '#646D78', brickAccent: '#4B535D', concrete: '#8A9199', trimDark: '#4D5560', iron: '#2C323A', brass: '#B89B5E', lamp: '#00E5FF', signBg: '#222831' }
    };
    const pal = PALETTES[colorway] || PALETTES.red_clay;
    const lampHex = resolveHex(accentColor, pal.lamp);

    const plinthH = 0.44;
    const copingH = 0.16;
    const shaftH = wallHeight - plinthH - copingH;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        plinthH,
        copingH,
        shaftH,
        shaftCenterY: plinthH + shaftH * 0.5,
        pilasterX: 0.76,
        pilasterW: 0.26,
        pilasterD: 0.368,
        recessW: 1.06,
        recessH: Math.max(0.95, shaftH * 0.62),
        rConduit: 0.019,
        rLampDome: 0.068
    });

    const matBrick = makeMat('mat_brick_primary', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matBrickAccent = makeMat('mat_brick_accent', 'stone_mineral', {
        color: pal.brickAccent, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matConcrete = makeMat('mat_brick_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.84, metalness: 0.03,
        microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matTrimDark = makeMat('mat_brick_trim_dark', 'secondary_trim', {
        color: pal.trimDark, roughness: 0.82, metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_brick_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brick_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matLampGlow = makeMat('mat_brick_lamp_glow', 'emissive_core', {
        color: lampHex, roughness: 0.14, metalness: 0.06,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.28,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_brick_sign_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.signBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6EDF3';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(24, 24, w - 48, 22);
        ctx.fillStyle = '#222831';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MUNICIPAL SECTOR 04', w * 0.5, 35, w - 64);
        ctx.fillStyle = '#F5F7FA';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('BRICKWORKS', w * 0.5, h * 0.56, w - 56);
        ctx.fillStyle = '#B8C4D0';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('BLOCK 2M · EAST', w * 0.5, h * 0.80, w - 56);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_clay;
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_brick_primary) matByName.mat_brick_primary.color.set(p.brick);
        if (matByName.mat_brick_accent) matByName.mat_brick_accent.color.set(p.brickAccent);
        if (matByName.mat_brick_concrete) matByName.mat_brick_concrete.color.set(p.concrete);
        if (matByName.mat_brick_trim_dark) matByName.mat_brick_trim_dark.color.set(p.trimDark);
        if (matByName.mat_brick_iron) matByName.mat_brick_iron.color.set(p.iron);
        if (matByName.mat_brick_brass) matByName.mat_brick_brass.color.set(p.brass);
        if (matByName.mat_brick_lamp_glow) {
            matByName.mat_brick_lamp_glow.color.set(lHex);
            setDayEmissive(matByName.mat_brick_lamp_glow, lHex, 0.28);
            setNightEmissive(matByName.mat_brick_lamp_glow, lHex, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Structural Tiers (flat X mating faces)
    const plinth = markNamedPart(makeMesh('wall_plinth', makeRoundedBox(L.wallW, L.plinthH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const wallCore = markNamedPart(makeMesh('wall_core', makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matBrick));
    wallCore.position.set(0, L.shaftCenterY, 0);
    animGroup.add(wallCore);

    const plinthLedge = markNamedPart(makeMesh('wall_plinth_ledge', bakeConvexEdgeHighlight(makeRoundedBox(1.990, 0.056, L.wallD + 0.068, 0.012, 1, 2.5)), matTrimDark));
    plinthLedge.position.set(0, L.plinthH + 0.028, 0);
    animGroup.add(plinthLedge);

    const wallCoping = markNamedPart(makeMesh('wall_coping', makeRoundedBox(L.wallW, L.copingH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }), matConcrete));
    wallCoping.position.set(0, L.wallH - L.copingH * 0.5, 0);
    animGroup.add(wallCoping);

    // 2. Twin Pilaster Piers & Capitals (strictly inboard of x = ±1.000m)
    const pilasterH = L.shaftH - 0.066;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.pilasterD, 0.014, 1, 2.5));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.044, 0.084, L.pilasterD + 0.036, 0.012, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matBrickAccent));
        pilaster.position.set(sgn * L.pilasterX, L.plinthH + 0.056 + pilasterH * 0.5, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, pilasterCapGeo, matConcrete);
        cap.position.set(sgn * L.pilasterX, L.wallH - L.copingH - 0.044, 0);
        animGroup.add(cap);
    }
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();

    // 3. Recessed Architectural Brick Bays (Front +Z & Back -Z for 4-view polish)
    const recessGeo = makeRecessedPanel(L.recessW, L.recessH, 0.060, 0.068, 0.040, 0.008);
    const recessFront = markNamedPart(makeMesh('wall_recess_front', recessGeo, matBrickAccent));
    recessFront.position.set(0, L.shaftCenterY + 0.03, L.wallD * 0.5 + 0.018);
    animGroup.add(recessFront);

    const recessBack = markNamedPart(makeMesh('wall_recess_back', recessGeo, matBrickAccent));
    recessBack.position.set(0, L.shaftCenterY + 0.03, -(L.wallD * 0.5 + 0.018));
    recessBack.rotation.y = Math.PI;
    animGroup.add(recessBack);
    recessGeo.dispose();

    // 4. Corbel Dentil Blocks under Coping (Front & Back)
    const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.075, 0.056, 0.008, 1, 2.5));
    const frontDentilXs = [-0.52, -0.31, -0.10, 0.10, 0.31, 0.52];
    for (let i = 0; i < frontDentilXs.length; i++) {
        const df = makeMesh(`wall_dentil_front_${i + 1}`, dentilGeo, matTrimDark);
        df.position.set(frontDentilXs[i], L.wallH - L.copingH - 0.042, L.wallD * 0.5 + 0.014);
        animGroup.add(df);
    }
    const backDentilXs = [-0.45, -0.15, 0.15, 0.45];
    for (let i = 0; i < backDentilXs.length; i++) {
        const db = makeMesh(`wall_dentil_back_${i + 1}`, dentilGeo, matTrimDark);
        db.position.set(backDentilXs[i], L.wallH - L.copingH - 0.042, -(L.wallD * 0.5 + 0.014));
        animGroup.add(db);
    }
    dentilGeo.dispose();

    // 5. Anti-Tiling Protruding Hero Bricks (4-10mm proud relief, deterministic micro-tilt)
    const brickReliefGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21, 0.078, 0.024, 0.006, 1, 2.4));
    const brickSpecs = [
        [-0.36, L.plinthH + 0.24, 1],
        [0.34, L.plinthH + 0.46, 1],
        [-0.28, L.wallH - L.copingH - 0.24, 1],
        [0.40, L.wallH - L.copingH - 0.32, 1],
        [-0.38, L.plinthH + 0.34, -1],
        [0.32, L.shaftCenterY - 0.14, -1],
        [-0.22, L.shaftCenterY + 0.24, -1],
        [0.42, L.wallH - L.copingH - 0.28, -1]
    ];
    for (let i = 0; i < brickSpecs.length; i++) {
        const [bx, by, zSgn] = brickSpecs[i];
        const relief = makeMesh(`wall_brick_relief_${i + 1}`, brickReliefGeo, i % 2 === 0 ? matBrickAccent : matBrick);
        const zBase = zSgn > 0 ? L.wallD * 0.5 + 0.008 : -(L.wallD * 0.5 + 0.008);
        relief.position.set(bx, by, zBase);
        relief.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(relief);
    }
    brickReliefGeo.dispose();

    // 6. Plinth Foundation Vent Grate (Front & Back Drainage)
    const ventFrameGeo = makeRecessedPanel(0.36, 0.16, 0.036, 0.028, 0.022, 0.006);
    const ventFrameFront = markNamedPart(makeMesh('wall_plinth_vent_front', ventFrameGeo, matIron));
    ventFrameFront.position.set(0, L.plinthH * 0.5, L.wallD * 0.5 + 0.024);
    animGroup.add(ventFrameFront);

    const ventFrameBack = makeMesh('wall_plinth_vent_back', ventFrameGeo, matIron);
    ventFrameBack.position.set(0, L.plinthH * 0.5, -(L.wallD * 0.5 + 0.024));
    ventFrameBack.rotation.y = Math.PI;
    animGroup.add(ventFrameBack);
    ventFrameGeo.dispose();

    const ventSlatGeo = makeRoundedBox(0.30, 0.018, 0.016, 0.003, 1, 2.5);
    for (const [si, sy] of [[1, -0.026], [2, 0.026]]) {
        const slatF = makeMesh(`wall_vent_slat_f_${si}`, ventSlatGeo, matIron);
        slatF.position.set(0, L.plinthH * 0.5 + sy, L.wallD * 0.5 + 0.034);
        slatF.rotation.x = 0.28;
        animGroup.add(slatF);
    }
    ventSlatGeo.dispose();

    // 7. Top Trim Structure Variants (all strictly within x in [-0.994, +0.994])
    if (topTrimStyle === 'stone_coping') {
        const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.058, L.wallD + 0.088, 0.012, 1, 2.5));
        for (const [si, sx] of [[1, -0.65], [2, 0], [3, 0.65]]) {
            const slab = markNamedPart(makeMesh(`wall_coping_slab_${si}`, slabGeo, matTrimDark));
            slab.position.set(sx, L.wallH + 0.029, 0);
            animGroup.add(slab);
        }
        slabGeo.dispose();
    } else if (topTrimStyle === 'iron_rail') {
        const railH = 0.44;
        const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046, railH, 0.046, 0.008, 1, 2.5));
        for (const [pi, px] of [[1, -0.86], [2, 0], [3, 0.86]]) {
            const post = markNamedPart(makeMesh(`wall_rail_post_${pi}`, postGeo, matIron));
            post.position.set(px, L.wallH + railH * 0.5 - 0.012, 0);
            animGroup.add(post);
        }
        postGeo.dispose();

        const barGeo = makeRoundedBox(1.96, 0.030, 0.030, 0.006, 1, 2.5);
        for (const [bi, by] of [[1, 0.10], [2, 0.37]]) {
            const bar = makeMesh(`wall_rail_bar_${bi}`, barGeo, matIron);
            bar.position.set(0, L.wallH + by, 0);
            animGroup.add(bar);
        }
        barGeo.dispose();

        const picketGeo = makeRoundedBox(0.020, 0.36, 0.020, 0.004, 1, 2.5);
        const finialGeo = makeFaceted(new THREE.OctahedronGeometry(0.022, 0));
        const picketXs = [-0.66, -0.44, -0.22, 0.22, 0.44, 0.66];
        for (let i = 0; i < picketXs.length; i++) {
            const px = picketXs[i];
            const picket = makeMesh(`wall_rail_picket_${i + 1}`, picketGeo, matIron);
            picket.position.set(px, L.wallH + 0.22, 0);
            const finial = makeMesh(`wall_rail_finial_${i + 1}`, finialGeo, matBrass);
            finial.position.set(px, L.wallH + 0.415, 0);
            animGroup.add(picket, finial);
        }
        picketGeo.dispose();
        finialGeo.dispose();
    } else {
        const parapetBody = markNamedPart(makeMesh('wall_parapet_body', makeRoundedBox(1.98, 0.22, L.wallD - 0.04, 0.012, 1, 2.5), matBrick));
        parapetBody.position.set(0, L.wallH + 0.11, 0);
        animGroup.add(parapetBody);

        const capPierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.28, L.wallD + 0.04, 0.014, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pierCap = markNamedPart(makeMesh(`wall_parapet_pier_${tag}`, capPierGeo, matConcrete));
            pierCap.position.set(sgn * L.pilasterX, L.wallH + 0.14, 0);
            animGroup.add(pierCap);
        }
        capPierGeo.dispose();

        const tiePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.075, L.wallD - 0.012, 0.008, 1, 2.5));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tie = makeMesh(`wall_parapet_tie_${tag}`, tiePlateGeo, matIron);
            tie.position.set(sgn * 0.34, L.wallH + 0.11, 0);
            animGroup.add(tie);
        }
        tiePlateGeo.dispose();
    }

    // 8. Optional Urban Street Fixtures (Bulkhead Lamp, Conduit Pipe & Municipal Street Plaque)
    if (hasStreetFixtures) {
        const lampY = L.wallH - 0.72;
        const lampX = -L.pilasterX;
        const pilasterFrontZ = L.pilasterD * 0.5;

        const lampBase = markNamedPart(makeMesh('wall_lamp_base', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.22, 0.044, 0.022, 2, 2.4)), matIron));
        lampBase.position.set(lampX, lampY, pilasterFrontZ + 0.012);
        animGroup.add(lampBase);

        const lampDome = markNamedPart(makeMesh('wall_lamp_dome', makeRoundedBox(L.rLampDome * 1.45, L.rLampDome * 2.15, L.rLampDome * 1.15, 0.038, 2, 2.2), matLampGlow, false));
        lampDome.position.set(lampX, lampY, pilasterFrontZ + 0.044);
        animGroup.add(lampDome);

        const cageV = makeMesh('wall_lamp_cage_v', makeRoundedBox(0.016, 0.18, 0.072, 0.004, 1, 2.5), matIron);
        cageV.position.set(lampX, lampY, pilasterFrontZ + 0.056);
        const cageH = makeMesh('wall_lamp_cage_h', makeRoundedBox(0.125, 0.016, 0.072, 0.004, 1, 2.5), matIron);
        cageH.position.set(lampX, lampY, pilasterFrontZ + 0.056);
        animGroup.add(cageV, cageH);

        const pipeX = L.pilasterX;
        const pipeZ = pilasterFrontZ + 0.024;
        const conduitGeo = makeTaperedTube([
            [pipeX, L.plinthH + 0.12, pilasterFrontZ - 0.03],
            [pipeX, L.plinthH + 0.16, pipeZ],
            [pipeX, L.wallH - L.copingH - 0.26, pipeZ],
            [pipeX, L.wallH - L.copingH - 0.22, pilasterFrontZ - 0.03]
        ], L.rConduit, 14, 8, { profile: 'round' });
        const conduit = markNamedPart(makeMesh('wall_conduit_pipe', conduitGeo, matIron));
        animGroup.add(conduit);
        conduitGeo.dispose();

        const jBox = markNamedPart(makeMesh('wall_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.15, 0.072, 0.010, 1, 2.5)), matIron));
        jBox.position.set(pipeX, L.plinthH + 0.78, pilasterFrontZ + 0.024);
        animGroup.add(jBox);

        const clampGeo = makeRoundedBox(0.076, 0.028, 0.046, 0.006, 1, 2.5);
        for (const [ci, cy] of [[1, L.plinthH + 0.36], [2, L.wallH - L.copingH - 0.50]]) {
            const clampMesh = makeMesh(`wall_conduit_clamp_${ci}`, clampGeo, matBrass);
            clampMesh.position.set(pipeX, cy, pilasterFrontZ + 0.016);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const signPlate = markNamedPart(makeMesh('wall_street_sign_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.28, 0.020, 0.006, 1, 2.6)), matIron));
        signPlate.position.set(0, L.shaftCenterY + 0.14, L.wallD * 0.5 + 0.018);
        animGroup.add(signPlate);
        mountSurfaceDecal('wall_street_sign_decal', signPlate, matSignDecal, [0.51, 0.24], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 9. Standard 2m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.shaftCenterY, L.wallD * 0.5 + 0.03], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}