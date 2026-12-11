// Asset: modular_ruined_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Ruined Masonry Wall · 3 Breach Silhouettes · Moss/Ivy Overgrowth · Runic Sconce

export const meta = {
    id: 'modular_ruined_wall',
    name: 'Modular Ruined Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'ruined_cover'],
    sceneTags: ['dungeon', 'ruin', 'wall', 'modular', 'stone', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_ruin', options: ['mossy_ruin', 'crypt_slate', 'sunbleached_sandstone'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        breachStyle: { type: 'select', group: 'structure', default: 'crown_collapse', options: ['crown_collapse', 'deep_breach', 'intact_cracked'] },
        hasOvergrowth: { type: 'boolean', group: 'structure', default: true },
        hasRuneLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Mossy Crown Collapse', values: { colorway: 'mossy_ruin', accentColor: '', wallHeight: 3.0, breachStyle: 'crown_collapse', hasOvergrowth: true, hasRuneLantern: true, nightMode: false } },
        compact_min: { label: 'Low Bare Breach', values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, breachStyle: 'deep_breach', hasOvergrowth: false, hasRuneLantern: false, nightMode: false } },
        grand_max: { label: 'Tall Cracked Bastion', values: { colorway: 'sunbleached_sandstone', accentColor: '', wallHeight: 3.4, breachStyle: 'intact_cracked', hasOvergrowth: true, hasRuneLantern: true, nightMode: false } },
        night_or_state: { label: 'Lit Crypt Breach', values: { colorway: 'crypt_slate', accentColor: '#00E5FF', wallHeight: 3.0, breachStyle: 'deep_breach', hasOvergrowth: true, hasRuneLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Barren Desert Ruin', values: { colorway: 'sunbleached_sandstone', accentColor: '#FF9E2C', wallHeight: 3.2, breachStyle: 'crown_collapse', hasOvergrowth: false, hasRuneLantern: false, nightMode: false } }
    },
    relatedAssets: ['modular_ruined_corner_pillar', 'modular_ruined_archway', 'modular_rubble_floor_tile', 'dungeon_brazier_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_ruin', 'crypt_slate', 'sunbleached_sandstone'], 'mossy_ruin');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const breachStyle = pick(options.breachStyle, ['crown_collapse', 'deep_breach', 'intact_cracked'], 'crown_collapse');
    const hasOvergrowth = options.hasOvergrowth !== undefined ? Boolean(options.hasOvergrowth) : true;
    const hasRuneLantern = options.hasRuneLantern !== undefined ? Boolean(options.hasRuneLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, breachStyle, hasOvergrowth, hasRuneLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        mossy_ruin: {
            stone: '#6B7472', trim: '#4E5654', rubble: '#5D6562',
            moss: '#467D42', vine: '#2F5E34', wood: '#6A4A2E',
            iron: '#343B44', glow: '#3FB950', motifBg: '#464E4C'
        },
        crypt_slate: {
            stone: '#66707D', trim: '#474F5B', rubble: '#575F6B',
            moss: '#3E695A', vine: '#2B4C43', wood: '#573B26',
            iron: '#2E343E', glow: '#00E5FF', motifBg: '#3D4450'
        },
        sunbleached_sandstone: {
            stone: '#C4A87E', trim: '#927856', rubble: '#B0946C',
            moss: '#6A8344', vine: '#4F6532', wood: '#7D5533',
            iron: '#3E3C3B', glow: '#FF9E2C', motifBg: '#836A4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_ruin;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isDeep = breachStyle === 'deep_breach';
    const isIntact = breachStyle === 'intact_cracked';
    const baseH = isDeep ? 0.88 : 1.18;
    const pierTopL = isDeep ? wallHeight * 0.78 : (isIntact ? wallHeight - 0.22 : wallHeight * 0.90);
    const pierTopR = isDeep ? wallHeight * 0.64 : (isIntact ? wallHeight - 0.22 : wallHeight * 0.76);
    const centerTopY = isDeep ? baseH + 0.16 : (isIntact ? wallHeight - 0.22 : wallHeight * 0.58);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.22,
        pierW: 0.36,
        centerW: 1.28,
        baseH,
        pierTopL,
        pierTopR,
        centerTopY,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_ruin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_ruin_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.85, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matRubble = makeMat('mat_ruin_rubble', 'stone_mineral', {
        color: pal.rubble, roughness: 0.90, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matMoss = makeMat('mat_ruin_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.82, metalness: 0.0,
        microTexture: true, microKind: 'bark'
    });
    const matVine = makeMat('mat_ruin_vine', 'secondary_trim', {
        color: pal.vine, roughness: 0.76, metalness: 0.0,
        microTexture: true, microKind: 'bark'
    });
    const matWood = makeMat('mat_ruin_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02,
        microTexture: true, microKind: 'wood', weathering: 'subtle'
    });
    const matIron = makeMat('mat_ruin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matGlow = makeMat('mat_ruin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalPlaqueMat = makeCanvasDecal('mat_ruin_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.motifBg,
            primaryColor: '#D6CFC0',
            accentColor: glowHex,
            transparentBg: false
        });
        ctx.strokeStyle = 'rgba(20, 24, 28, 0.55)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.12);
        ctx.lineTo(w * 0.48, h * 0.44);
        ctx.lineTo(w * 0.39, h * 0.78);
        ctx.stroke();
        ctx.fillStyle = 'rgba(235, 228, 212, 0.82)';
        ctx.font = 'bold 24px serif';
        ctx.textAlign = 'center';
        ctx.fillText('WARD IV', w * 0.5, h * 0.88, w * 0.76);
    }, {
        width: 256, height: 256, roughness: 0.86, metalness: 0.02,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_ruin;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ruin_stone) matByName.mat_ruin_stone.color.set(p.stone);
        if (matByName.mat_ruin_trim) matByName.mat_ruin_trim.color.set(p.trim);
        if (matByName.mat_ruin_rubble) matByName.mat_ruin_rubble.color.set(p.rubble);
        if (matByName.mat_ruin_moss) matByName.mat_ruin_moss.color.set(p.moss);
        if (matByName.mat_ruin_vine) matByName.mat_ruin_vine.color.set(p.vine);
        if (matByName.mat_ruin_wood) matByName.mat_ruin_wood.color.set(p.wood);
        if (matByName.mat_ruin_iron) matByName.mat_ruin_iron.color.set(p.iron);
        if (matByName.mat_ruin_glow) {
            matByName.mat_ruin_glow.color.set(g);
            setDayEmissive(matByName.mat_ruin_glow, g, 0.32);
            setNightEmissive(matByName.mat_ruin_glow, g, 1.55);
        }
        if (matByName.mat_ruin_crest_decal) {
            setNightEmissive(matByName.mat_ruin_crest_decal, g, 0.22);
        }
    });

    // 1. Seamless 2.000m Mating Base & Side Piers (flatAxes: ['x'] locks x = ±1.000m flush)
    const baseWall = markNamedPart(makeMesh(
        'wall_base_course',
        makeRoundedBox(L.wallW, L.baseH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    baseWall.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseWall);

    const dadoPlinth = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW - 0.012, L.dadoH, L.wallD + 0.044, 0.014, 1, L.smooth),
        matTrim
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    const dadoCap = makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.018, 0.056, L.wallD + 0.068, 0.010, 1, 2.6)),
        matTrim
    );
    dadoCap.position.set(0, L.dadoH + 0.022, 0);
    animGroup.add(dadoCap);

    const pierSpec = [
        { tag: 'l', sgn: -1, topY: L.pierTopL },
        { tag: 'r', sgn: 1, topY: L.pierTopR }
    ];
    let rightPilasterMesh = null;
    for (const ps of pierSpec) {
        const pH = Math.max(0.32, ps.topY - L.baseH);
        const pierX = ps.sgn * (L.wallW * 0.5 - L.pierW * 0.5);
        const pier = markNamedPart(makeMesh(
            `wall_pier_${ps.tag}`,
            makeRoundedBox(L.pierW, pH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
            matStone
        ));
        pier.position.set(pierX, L.baseH + pH * 0.5, 0);
        animGroup.add(pier);

        const pilH = Math.min(ps.topY - L.dadoH - 0.06, 1.56);
        const pilaster = markNamedPart(makeMesh(
            `wall_pilaster_${ps.tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, pilH, L.wallD + 0.052, 0.014, 1, 2.6)),
            matTrim
        ));
        pilaster.position.set(ps.sgn * 0.78, L.dadoH + 0.04 + pilH * 0.5, 0);
        animGroup.add(pilaster);
        if (ps.tag === 'r') rightPilasterMesh = pilaster;

        if (!isIntact) {
            const capBlock = makeMesh(
                `wall_pier_cap_${ps.tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.016, 0.14, L.wallD + 0.024, 0.014, 1, 2.4)),
                matTrim
            );
            capBlock.position.set(pierX - ps.sgn * 0.008, ps.topY + 0.06, 0);
            capBlock.rotation.z = ps.sgn * (0.04 + rand() * 0.03);
            animGroup.add(capBlock);
        }
    }

    // 2. Central Wall Core & Fracture Silhouette Courses
    const coreH = Math.max(0.16, L.centerTopY - L.baseH);
    const coreWall = markNamedPart(makeMesh(
        'wall_core_upper',
        makeRoundedBox(L.centerW, coreH, L.wallD - 0.016, 0.010, 1, L.smooth),
        matStone
    ));
    coreWall.position.set(0, L.baseH + coreH * 0.5, 0);
    animGroup.add(coreWall);

    if (isIntact) {
        const cornice = markNamedPart(makeMesh(
            'wall_cornice',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.016, { segments: 1, smoothness: 2.6, flatAxes: ['x'] })),
            matTrim
        ));
        cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
        animGroup.add(cornice);

        const crackWedgeGeo = makeBeveledExtrude(
            [[-0.08, 0.24], [0.06, 0.24], [0.11, -0.18], [-0.03, -0.22]],
            L.wallD + 0.036, 0.010, { axis: 'z', cornerRadius: 0.008 }
        );
        const crackWedge = markNamedPart(makeMesh('wall_fracture_keystone', crackWedgeGeo, matRubble));
        crackWedge.position.set(-0.14, L.wallH - L.corniceH - 0.24, 0);
        crackWedge.rotation.z = 0.08;
        animGroup.add(crackWedge);
        crackWedgeGeo.dispose();
    }

    // Stepped Jagged Ruin Courses along top breach (inset in Z vs piers for zero coplanar conflict)
    const jaggedCourses = isDeep
        ? [
            { x: -0.48, y: L.baseH + 0.34, w: 0.30, h: 0.26, d: L.wallD - 0.028, rz: -0.04, mat: matStone },
            { x: -0.46, y: L.baseH + 0.60, w: 0.22, h: 0.22, d: L.wallD - 0.040, rz: 0.05, mat: matTrim },
            { x: -0.20, y: L.baseH + 0.20, w: 0.28, h: 0.18, d: L.wallD - 0.034, rz: -0.06, mat: matRubble },
            { x: 0.14, y: L.baseH + 0.18, w: 0.24, h: 0.16, d: L.wallD - 0.038, rz: 0.07, mat: matStone },
            { x: 0.44, y: L.baseH + 0.28, w: 0.32, h: 0.24, d: L.wallD - 0.028, rz: 0.03, mat: matStone },
            { x: 0.50, y: L.baseH + 0.50, w: 0.20, h: 0.20, d: L.wallD - 0.042, rz: -0.05, mat: matTrim }
        ]
        : isIntact
            ? [
                { x: -0.42, y: L.wallH - L.corniceH - 0.12, w: 0.34, h: 0.16, d: L.wallD + 0.018, rz: -0.02, mat: matTrim },
                { x: 0.28, y: L.wallH - L.corniceH - 0.12, w: 0.38, h: 0.16, d: L.wallD + 0.018, rz: 0.02, mat: matTrim },
                { x: -0.10, y: L.wallH - 0.04, w: 0.36, h: 0.10, d: L.wallD + 0.032, rz: -0.03, mat: matRubble },
                { x: 0.46, y: L.wallH - 0.04, w: 0.32, h: 0.10, d: L.wallD + 0.032, rz: 0.02, mat: matRubble },
                { x: -0.52, y: L.wallH - 0.04, w: 0.28, h: 0.10, d: L.wallD + 0.032, rz: 0.01, mat: matTrim },
                { x: 0.06, y: L.baseH + 0.72, w: 0.26, h: 0.14, d: L.wallD + 0.016, rz: -0.04, mat: matRubble }
            ]
            : [
                { x: -0.46, y: L.centerTopY + 0.24, w: 0.34, h: 0.26, d: L.wallD - 0.024, rz: -0.03, mat: matStone },
                { x: -0.50, y: L.centerTopY + 0.50, w: 0.26, h: 0.24, d: L.wallD - 0.036, rz: 0.04, mat: matTrim },
                { x: -0.18, y: L.centerTopY + 0.14, w: 0.28, h: 0.20, d: L.wallD - 0.032, rz: -0.05, mat: matRubble },
                { x: 0.16, y: L.centerTopY + 0.10, w: 0.24, h: 0.16, d: L.wallD - 0.038, rz: 0.06, mat: matStone },
                { x: 0.44, y: L.centerTopY + 0.20, w: 0.32, h: 0.24, d: L.wallD - 0.026, rz: 0.04, mat: matStone },
                { x: 0.50, y: L.centerTopY + 0.42, w: 0.22, h: 0.20, d: L.wallD - 0.040, rz: -0.06, mat: matTrim }
            ];

    for (let i = 0; i < jaggedCourses.length; i++) {
        const jc = jaggedCourses[i];
        const block = makeMesh(
            `wall_breach_block_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(jc.w, jc.h, jc.d, 0.014, 1, 2.4)),
            jc.mat
        );
        block.position.set(jc.x, jc.y, (rand() - 0.5) * 0.014);
        block.rotation.z = jc.rz;
        animGroup.add(block);
    }

    // 3. Front & Back Recessed Architectural Alcoves (rich 4-view depth, proud of central wall)
    const alcoveH = isDeep ? 0.56 : 0.92;
    const alcoveY = L.dadoH + 0.08 + alcoveH * 0.5;
    const frontAlcove = markNamedPart(makeMesh(
        'wall_front_alcove',
        makeRecessedPanel(0.84, alcoveH, 0.072, 0.075, 0.038, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    frontAlcove.position.set(0, alcoveY, L.wallD * 0.5 + 0.014);
    animGroup.add(frontAlcove);

    const backNiche = markNamedPart(makeMesh(
        'wall_back_niche',
        makeRecessedPanel(0.76, alcoveH * 0.86, 0.064, 0.070, 0.032, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    backNiche.position.set(0, alcoveY, -(L.wallD * 0.5 + 0.012));
    animGroup.add(backNiche);

    // 4. Anti-Tiling Protruding Ashlar Stones (both +Z and -Z faces, strictly inboard of |x| <= 0.86)
    const ashlarSpecs = [
        [-0.78, 0.72, L.wallD * 0.5 + 0.018, 0.22, 0.13],
        [0.76, 0.96, L.wallD * 0.5 + 0.018, 0.24, 0.14],
        [-0.36, 0.62, L.wallD * 0.5 + 0.012, 0.26, 0.12],
        [0.34, 0.58, -(L.wallD * 0.5 + 0.014), 0.24, 0.13],
        [-0.76, 1.38, -(L.wallD * 0.5 + 0.018), 0.22, 0.14],
        [0.74, 1.24, -(L.wallD * 0.5 + 0.018), 0.20, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aMesh = makeMesh(
            `wall_ashlar_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(aw, ah, 0.032, 0.008, 1, 2.5)),
            i % 2 === 0 ? matTrim : matRubble
        );
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(aMesh);
    }

    // 5. Structural Ruins Detail: Broken Timber Beam Stub + Iron Tie-Rods
    const timberY = Math.min(L.centerTopY - 0.08, L.pierTopL - 0.24);
    const beamStub = markNamedPart(makeMesh(
        'ruin_timber_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.13, 0.14, 0.012, 1, 2.4)),
        matWood
    ));
    beamStub.position.set(-0.46, timberY, 0.04);
    beamStub.rotation.set(0.04, 0.06, -0.14);
    animGroup.add(beamStub);

    const beamCollar = makeMesh(
        'ruin_beam_iron_strap',
        makeRoundedBox(0.06, 0.155, 0.165, 0.008, 1, 2.6),
        matIron
    );
    beamCollar.position.set(-0.62, timberY + 0.02, 0.04);
    beamCollar.rotation.set(0.04, 0.06, -0.14);
    animGroup.add(beamCollar);

    const rebar1 = makeStrutBetween(
        'ruin_iron_rebar_1',
        [-0.36, L.centerTopY - 0.06, 0.04],
        [-0.14, L.centerTopY + 0.26, 0.08],
        [0.014, 0.011],
        matIron,
        { embedA: 0.04, embedB: 0.0, radialSeg: 8, parent: animGroup }
    );
    const rebar2 = makeStrutBetween(
        'ruin_iron_rebar_2',
        [0.34, L.centerTopY - 0.08, -0.04],
        [0.18, L.centerTopY + 0.22, -0.09],
        [0.013, 0.010],
        matIron,
        { embedA: 0.04, embedB: 0.0, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(rebar1);
    markNamedPart(rebar2);

    // 6. Grounded Rubble Mound & Fractured Stones (embedded into wall base & floor, zero float)
    const rubbleBedFront = markNamedPart(makeMesh(
        'rubble_mound_front',
        makeSmoothBlob(0.24, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.2, scaleX: 2.2, scaleY: 0.42, scaleZ: 0.85, seed: 19 }),
        matRubble
    ));
    rubbleBedFront.position.set(-0.08, 0.07, L.wallD * 0.5 + 0.14);
    animGroup.add(rubbleBedFront);

    const rubbleBedBack = makeMesh(
        'rubble_mound_back',
        makeSmoothBlob(0.20, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.0, scaleX: 1.8, scaleY: 0.38, scaleZ: 0.78, seed: 37 }),
        matRubble
    );
    rubbleBedBack.position.set(0.24, 0.06, -(L.wallD * 0.5 + 0.12));
    animGroup.add(rubbleBedBack);

    const rubbleStones = [
        { x: -0.34, y: 0.10, z: L.wallD * 0.5 + 0.16, w: 0.24, h: 0.18, d: 0.19, ry: 0.34, rz: 0.10 },
        { x: -0.06, y: 0.12, z: L.wallD * 0.5 + 0.22, w: 0.22, h: 0.16, d: 0.18, ry: -0.48, rz: -0.08 },
        { x: 0.24, y: 0.09, z: L.wallD * 0.5 + 0.15, w: 0.20, h: 0.15, d: 0.16, ry: 0.72, rz: 0.06 },
        { x: 0.16, y: 0.10, z: -(L.wallD * 0.5 + 0.16), w: 0.24, h: 0.16, d: 0.18, ry: -0.28, rz: 0.09 },
        { x: 0.42, y: 0.08, z: -(L.wallD * 0.5 + 0.13), w: 0.18, h: 0.14, d: 0.15, ry: 0.55, rz: -0.07 }
    ];
    for (let i = 0; i < rubbleStones.length; i++) {
        const rs = rubbleStones[i];
        const stone = makeMesh(
            `rubble_chunk_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(rs.w, rs.h, rs.d, 0.018, 1, 2.2)),
            i % 2 === 0 ? matRubble : matStone
        );
        stone.position.set(rs.x, rs.y, rs.z);
        stone.rotation.set((rand() - 0.5) * 0.14, rs.ry, rs.rz);
        animGroup.add(stone);
    }

    // 7. Carved Heraldic Ruin Plaque Decal (mounted on unobstructed right pilaster +Z face)
    if (rightPilasterMesh) {
        mountSurfaceDecal('decal_ruin_crest', rightPilasterMesh, decalPlaqueMat, [0.14, 0.14], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045,
            offsetUV: [0, 0.12],
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    // 8. Overgrowth: Moss Cushions & Clinging Ivy Vines (toggleable structure knob)
    if (hasOvergrowth) {
        const mossPads = [
            { x: -0.74, y: L.pierTopL + 0.02, z: 0.02, sx: 1.5, sy: 0.42, sz: 1.3, s: 11 },
            { x: -0.46, y: L.centerTopY + 0.28, z: 0.04, sx: 1.3, sy: 0.36, sz: 1.1, s: 23 },
            { x: 0.46, y: L.centerTopY + 0.22, z: -0.03, sx: 1.4, sy: 0.38, sz: 1.2, s: 41 },
            { x: -0.58, y: L.dadoH + 0.05, z: L.wallD * 0.5 + 0.03, sx: 1.6, sy: 0.34, sz: 0.65, s: 53 },
            { x: 0.52, y: L.dadoH + 0.04, z: -(L.wallD * 0.5 + 0.03), sx: 1.4, sy: 0.32, sz: 0.62, s: 67 }
        ];
        for (let i = 0; i < mossPads.length; i++) {
            const mp = mossPads[i];
            const pad = makeMesh(
                `ruin_moss_pad_${i + 1}`,
                makeSmoothBlob(0.11, { wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.5, scaleX: mp.sx, scaleY: mp.sy, scaleZ: mp.sz, seed: mp.s }),
                matMoss
            );
            pad.position.set(mp.x, mp.y, mp.z);
            animGroup.add(pad);
        }

        const vineFrontPts = [
            [-0.56, Math.min(L.pierTopL - 0.08, 2.25), L.wallD * 0.5 + 0.012],
            [-0.48, Math.min(L.pierTopL - 0.46, 1.78), L.wallD * 0.5 + 0.024],
            [-0.54, 1.24, L.wallD * 0.5 + 0.022],
            [-0.44, 0.78, L.wallD * 0.5 + 0.026],
            [-0.50, 0.36, L.wallD * 0.5 + 0.036]
        ];
        const vineFront = markNamedPart(makeMesh(
            'ruin_ivy_vine_front',
            makeTaperedTube(vineFrontPts, [0.026, 0.022, 0.019, 0.016, 0.010], 14, 6),
            matVine
        ));
        animGroup.add(vineFront);

        const vineBackPts = [
            [0.54, Math.min(L.pierTopR - 0.10, 1.95), -(L.wallD * 0.5 + 0.012)],
            [0.46, 1.42, -(L.wallD * 0.5 + 0.024)],
            [0.52, 0.96, -(L.wallD * 0.5 + 0.022)],
            [0.42, 0.44, -(L.wallD * 0.5 + 0.034)]
        ];
        const vineBack = makeMesh(
            'ruin_ivy_vine_back',
            makeTaperedTube(vineBackPts, [0.024, 0.020, 0.016, 0.010], 12, 6),
            matVine
        );
        animGroup.add(vineBack);
    }

    // 9. Wrought-Iron Wall Sconce & Runic Crystal Lantern (toggleable structure knob, localized <= 10% emissive)
    if (hasRuneLantern) {
        const sx = -0.78;
        const sy = Math.min(L.pierTopL - 0.42, 1.72);
        const sz = L.wallD * 0.5 + 0.03;

        const backplate = markNamedPart(makeMesh(
            'sconce_backplate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.032, 0.008, 1, 2.6)),
            matIron
        ));
        backplate.position.set(sx, sy, sz);
        animGroup.add(backplate);

        const arm = makeStrutBetween(
            'sconce_bracket_arm',
            [sx, sy - 0.04, sz],
            [sx, sy + 0.06, sz + 0.17],
            [0.018, 0.015],
            matIron,
            { embedA: 0.02, embedB: 0.01, radialSeg: 8, parent: animGroup }
        );
        markNamedPart(arm);

        const lanternBase = makeMesh(
            'sconce_lantern_cup',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.044, 0.11, 0.010, 1, 2.5)),
            matIron
        );
        lanternBase.position.set(sx, sy + 0.06, sz + 0.17);
        animGroup.add(lanternBase);

        const lanternCap = makeMesh(
            'sconce_lantern_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.036, 0.12, 0.010, 1, 2.5)),
            matIron
        );
        lanternCap.position.set(sx, sy + 0.23, sz + 0.17);
        animGroup.add(lanternCap);

        const runeCore = markNamedPart(makeMesh(
            'sconce_rune_crystal',
            makeFaceted(new THREE.OctahedronGeometry(0.056, 0)),
            matGlow,
            false
        ));
        runeCore.position.set(sx, sy + 0.145, sz + 0.17);
        runeCore.scale.set(0.85, 1.35, 0.85);
        animGroup.add(runeCore);
    }

    // 10. Modular 2m Snap Sockets & Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.78, Math.min(L.pierTopR - 0.36, 1.62), L.wallD * 0.5 + 0.032], [0, 0, 0], { accepts: ['prop_small'] });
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