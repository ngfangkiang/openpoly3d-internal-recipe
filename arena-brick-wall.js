// Asset: arena_brick_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked arena brick wall with 3-tier masonry, recessed heraldic niche, back buttresses, top trim variants & brazier sconces

export const meta = {
    id: 'arena_brick_wall',
    name: 'Arena Brick Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'cover_barrier'],
    sceneTags: ['arena', 'brick', 'wall', 'modular', 'coliseum', 'gladiator', 'fortress'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_arena', options: ['terracotta_arena', 'obsidian_pit', 'sandstone_coliseum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'iron_spikes', 'flat_coping'] },
        hasArenaProps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Terracotta Arena Wall', values: { colorway: 'terracotta_arena', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasArenaProps: true, nightMode: false } },
        compact_min: { label: 'Low Coping Wall', values: { colorway: 'terracotta_arena', accentColor: '', wallHeight: 2.4, topTrimStyle: 'flat_coping', hasArenaProps: false, nightMode: false } },
        grand_max: { label: 'Tall Spiked Coliseum', values: { colorway: 'sandstone_coliseum', accentColor: '', wallHeight: 3.6, topTrimStyle: 'iron_spikes', hasArenaProps: true, nightMode: false } },
        night_or_state: { label: 'Obsidian Pit Night', values: { colorway: 'obsidian_pit', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'iron_spikes', hasArenaProps: true, nightMode: true } },
        alt_silhouette: { label: 'Sandstone Battlement', values: { colorway: 'sandstone_coliseum', accentColor: '#C93B4B', wallHeight: 3.2, topTrimStyle: 'crenellated', hasArenaProps: false, nightMode: false } }
    },
    relatedAssets: ['arena_corner_pillar', 'arena_iron_gate_wall', 'arena_torch_brazier', 'arena_floor_cobble_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_arena', 'obsidian_pit', 'sandstone_coliseum'], 'terracotta_arena');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.6, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'iron_spikes', 'flat_coping'], 'crenellated');
    const hasArenaProps = options.hasArenaProps !== undefined ? Boolean(options.hasArenaProps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasArenaProps, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        terracotta_arena: { brick: '#A85842', brickAlt: '#8E4735', trim: '#7A7670', iron: '#363C45', brass: '#D4A24C', crestBg: '#6B242B', flame: '#FF9E2C' },
        obsidian_pit: { brick: '#4B505C', brickAlt: '#3B404B', trim: '#2E333D', iron: '#2A3038', brass: '#C7923E', crestBg: '#2A2233', flame: '#FF9E2C' },
        sandstone_coliseum: { brick: '#C8A575', brickAlt: '#B08C5E', trim: '#927B5C', iron: '#3A4049', brass: '#D9AA52', crestBg: '#7A2E36', flame: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_arena;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.46,
        ledgeH: 0.056,
        corniceH: 0.22,
        nicheW: 0.96,
        nicheH: Math.min(1.42, wallHeight - 1.15),
        nicheY: 0.46 + 0.056 + Math.min(1.42, wallHeight - 1.15) * 0.5 + 0.16,
        smooth: roleProfile.smoothness || 2.45
    });

    const shaftBotY = L.dadoH + L.ledgeH;
    const shaftTopY = L.wallH - L.corniceH;
    const shaftH = shaftTopY - shaftBotY;

    const matBrick = makeMat('mat_arena_brick', 'stone_mineral', {
        color: pal.brick, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matBrickAlt = makeMat('mat_arena_brick_alt', 'stone_mineral', {
        color: pal.brickAlt, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matTrim = makeMat('mat_arena_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'stone', aoYRange: [0, L.wallH], weathering: 'subtle'
    });
    const matIron = makeMat('mat_arena_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matBrass = makeMat('mat_arena_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_arena_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg, primaryColor: pal.brass, accentColor: '#FFF6E5', transparentBg: false
        });
    }, { size: 256, clipCircle: true, transparent: true, roughness: 0.42, metalness: 0.28 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_arena;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_arena_brick) matByName.mat_arena_brick.color.set(p.brick);
        if (matByName.mat_arena_brick_alt) matByName.mat_arena_brick_alt.color.set(p.brickAlt);
        if (matByName.mat_arena_trim) matByName.mat_arena_trim.color.set(p.trim);
        if (matByName.mat_arena_iron) matByName.mat_arena_iron.color.set(p.iron);
        if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.brass);
        if (matByName.mat_arena_flame) {
            matByName.mat_arena_flame.color.set(f);
            setDayEmissive(matByName.mat_arena_flame, f, 0.32);
            setNightEmissive(matByName.mat_arena_flame, f, 1.55);
        }
    });

    // 1. Primary 3-Tier Seamless 2.000m Wall Structure (flatAxes: ['x'] at x = +-1.000m, non-overlapping Y spans)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.056, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoLedge = markNamedPart(makeMesh(
        'wall_dado_ledge',
        makeRoundedBox(L.wallW, L.ledgeH, L.wallD + 0.084, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoLedge.position.set(0, L.dadoH + L.ledgeH * 0.5, 0);
    animGroup.add(dadoLedge);

    const wallCore = markNamedPart(makeMesh(
        'wall_core_main',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matBrick
    ));
    wallCore.position.set(0, shaftBotY + shaftH * 0.5, 0);
    animGroup.add(wallCore);

    const corniceCap = markNamedPart(makeMesh(
        'wall_cornice_cap',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.088, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceCap.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceCap);

    // 2. Inset Side Pilasters (clamped strictly inside |x| <= 0.992m to prevent inter-tile Z-fighting)
    const pilasterW = 0.16;
    const pilasterH = shaftH - 0.02;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW, pilasterH, L.wallD + 0.044, 0.014, 1, L.smooth));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(pilasterW + 0.028, 0.08, L.wallD + 0.072, 0.012, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * (1.0 - pilasterW * 0.5 - 0.018);
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(px, shaftBotY + shaftH * 0.5, 0);
        animGroup.add(pil);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, pilCapGeo, matTrim);
        cap.position.set(px, shaftTopY - 0.045, 0);
        animGroup.add(cap);
    }
    pilasterGeo.dispose();
    pilCapGeo.dispose();

    // 3. Front Recessed Arena Niche, Keystone & Heraldic Medallion
    const nicheD = 0.09;
    const nicheRecess = 0.048;
    const nicheZ = L.wallD * 0.5 + 0.035;
    const nicheFrame = markNamedPart(makeMesh(
        'wall_niche_frame',
        makeRecessedPanel(L.nicheW, L.nicheH, nicheD, 0.085, nicheRecess, 0.012, { upAxis: '+z' }),
        matTrim
    ));
    nicheFrame.position.set(0, L.nicheY, nicheZ);
    animGroup.add(nicheFrame);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.11, 0.11], [0.11, 0.11], [0.075, -0.11], [-0.075, -0.11]],
        0.095, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
    keystone.position.set(0, L.nicheY + L.nicheH * 0.5 + 0.015, L.wallD * 0.5 + 0.042);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const rMedallion = 0.24;
    const recessFloorZ = nicheZ + nicheD * 0.5 - nicheRecess;
    const discGeo = new THREE.CylinderGeometry(rMedallion, rMedallion * 1.04, 0.032, 16);
    discGeo.rotateX(Math.PI * 0.5);
    const emblemDisc = markNamedPart(makeMesh('wall_emblem_disc', discGeo, matIron));
    emblemDisc.position.set(0, L.nicheY, recessFloorZ + 0.014);
    animGroup.add(emblemDisc);
    discGeo.dispose();

    const rimGeo = new THREE.TorusGeometry(rMedallion, 0.022, 8, 18);
    const emblemRim = makeMesh('wall_emblem_rim', rimGeo, matBrass);
    emblemRim.position.set(0, L.nicheY, recessFloorZ + 0.026);
    animGroup.add(emblemRim);
    rimGeo.dispose();

    mountSurfaceDecal('wall_emblem_decal', emblemDisc, decalCrest, [rMedallion * 1.76, rMedallion * 1.76], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // 4. Back-Face Architectural Detail (Recessed Panel, Buttress Ribs & Iron Tie-Rod Plates)
    const backPanel = markNamedPart(makeMesh(
        'wall_back_panel',
        makeRecessedPanel(1.12, L.nicheH * 0.92, 0.085, 0.09, 0.042, 0.012, { upAxis: '-z' }),
        matTrim
    ));
    backPanel.position.set(0, L.nicheY, -(L.wallD * 0.5 + 0.032));
    animGroup.add(backPanel);

    const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, shaftH * 0.88, 0.055, 0.012, 1, L.smooth));
    const tiePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.08, 0.024], [-0.024, 0.024], [-0.024, 0.08], [0.024, 0.08], [0.024, 0.024], [0.08, 0.024],
         [0.08, -0.024], [0.024, -0.024], [0.024, -0.08], [-0.024, -0.08], [-0.024, -0.024], [-0.08, -0.024]],
        0.028, 0.006, { axis: 'z', cornerRadius: 0.006 }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`wall_back_rib_${tag}`, backRibGeo, matTrim);
        rib.position.set(sgn * 0.62, shaftBotY + shaftH * 0.5, -(L.wallD * 0.5 + 0.02));
        animGroup.add(rib);

        const tiePlate = makeMesh(`wall_tie_plate_${tag}`, tiePlateGeo, matIron);
        tiePlate.position.set(sgn * 0.36, L.nicheY, -(L.wallD * 0.5 + 0.032));
        animGroup.add(tiePlate);
    }
    backRibGeo.dispose();
    tiePlateGeo.dispose();

    // 5. Sculpted 3D Brick Relief Courses & Dado Plinth Stones (Anti-Tiling Rhythm, strictly inboard |x| <= 0.85m)
    const brickGeo = makeRoundedBox(0.25, 0.115, 0.034, 0.010, 1, 2.4);
    const brickSpecs = [
        [-0.66, shaftBotY + shaftH * 0.14, 1, true],
        [0.66, shaftBotY + shaftH * 0.24, 1, false],
        [-0.64, shaftBotY + shaftH * 0.42, 1, false],
        [0.65, shaftBotY + shaftH * 0.58, 1, true],
        [-0.66, shaftBotY + shaftH * 0.78, 1, true],
        [0.64, shaftBotY + shaftH * 0.84, 1, false],
        [-0.22, shaftTopY - 0.12, 1, true],
        [0.24, shaftTopY - 0.12, 1, false],
        [-0.36, shaftBotY + shaftH * 0.18, -1, true],
        [0.34, shaftBotY + shaftH * 0.22, -1, false],
        [-0.30, shaftTopY - 0.14, -1, false],
        [0.32, shaftTopY - 0.14, -1, true]
    ];
    for (let i = 0; i < brickSpecs.length; i++) {
        const [bx, by, zSgn, isAlt] = brickSpecs[i];
        const bMesh = makeMesh(`wall_brick_relief_${i + 1}`, brickGeo, isAlt ? matBrickAlt : matBrick);
        bMesh.position.set(bx, by, zSgn * (L.wallD * 0.5 + 0.008));
        bMesh.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(bMesh);
    }
    brickGeo.dispose();

    const plinthStoneGeo = makeRoundedBox(0.42, L.dadoH * 0.68, 0.036, 0.012, 1, 2.5);
    for (const [pi, px] of [[-0.58, -0.58], [0, 0], [0.58, 0.58]].entries()) {
        const pStone = makeMesh(`wall_dado_stone_${pi + 1}`, plinthStoneGeo, matBrickAlt);
        pStone.position.set(px[0], L.dadoH * 0.48, L.wallD * 0.5 + 0.024);
        animGroup.add(pStone);
    }
    plinthStoneGeo.dispose();

    // 6. Structure Knob: Top Trim Silhouette Variants (all inset strictly inside |x| <= 0.96m)
    const topY = L.wallH;
    if (topTrimStyle === 'crenellated') {
        const merlonW = 0.44;
        const merlonH = 0.34;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW, merlonH, L.wallD + 0.02, 0.016, 1, L.smooth));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(merlonW + 0.05, 0.065, L.wallD + 0.07, 0.012, 1, L.smooth));
        for (const [mi, mx] of [-0.66, 0.0, 0.66].entries()) {
            const merlon = markNamedPart(makeMesh(`top_merlon_${mi + 1}`, merlonGeo, matBrick));
            merlon.position.set(mx, topY + merlonH * 0.5 - 0.012, 0);
            animGroup.add(merlon);

            const mCap = makeMesh(`top_merlon_cap_${mi + 1}`, merlonCapGeo, matTrim);
            mCap.position.set(mx, topY + merlonH + 0.015, 0);
            animGroup.add(mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'iron_spikes') {
        const rail = markNamedPart(makeMesh('top_spike_rail', makeRoundedBox(1.88, 0.052, 0.064, 0.010, 1, 2.6), matIron));
        rail.position.set(0, topY + 0.095, 0);
        animGroup.add(rail);

        const stanchionGeo = makeRoundedBox(0.06, 0.12, 0.08, 0.010, 1, 2.5);
        for (const [si, sx] of [-0.72, 0.0, 0.72].entries()) {
            const st = makeMesh(`top_rail_stanchion_${si + 1}`, stanchionGeo, matIron);
            st.position.set(sx, topY + 0.048, 0);
            animGroup.add(st);
        }
        stanchionGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0.28], [0.042, 0.08], [0.026, 0], [-0.026, 0], [-0.042, 0.08]],
            0.032, 0.006, { axis: 'z', cornerRadius: 0.004 }
        ));
        for (let i = 0; i < 7; i++) {
            const sx = -0.78 + i * 0.26;
            const spike = makeMesh(`top_iron_spike_${i + 1}`, spikeGeo, matIron);
            spike.position.set(sx, topY + 0.11, 0);
            animGroup.add(spike);
        }
        spikeGeo.dispose();
    } else {
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58, 0.09, L.wallD + 0.06, 0.016, 1, L.smooth));
        for (const [ci, cx] of [-0.62, 0.0, 0.62].entries()) {
            const slab = markNamedPart(makeMesh(`top_coping_slab_${ci + 1}`, copingGeo, matTrim));
            slab.position.set(cx, topY + 0.036, 0);
            animGroup.add(slab);
        }
        copingGeo.dispose();

        const clampGeo = makeRoundedBox(0.08, 0.04, L.wallD + 0.09, 0.008, 1, 2.6);
        for (const [ki, kx] of [-0.31, 0.31].entries()) {
            const ironClamp = makeMesh(`top_coping_clamp_${ki + 1}`, clampGeo, matIron);
            ironClamp.position.set(kx, topY + 0.068, 0);
            animGroup.add(ironClamp);
        }
        clampGeo.dispose();
    }

    // 7. Structure Knob: Arena Props (Twin Wall Brazier Sconces & Iron Gladiator Tether Rings)
    if (hasArenaProps) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.036, 0], [0.055, 0.035], [0.095, 0.095], [0.105, 0.115], [0.085, 0.115], [0.068, 0.065], [0, 0.055]
        ], 12);
        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.22, 0.032, 0.012, 1, 2.6));
        const tetherPlateGeo = new THREE.CylinderGeometry(0.065, 0.072, 0.028, 10);
        tetherPlateGeo.rotateX(Math.PI * 0.5);
        const tetherRingGeo = new THREE.TorusGeometry(0.068, 0.015, 7, 14);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.062, 0));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.68;
            const sy = Math.min(L.nicheY + 0.22, shaftTopY - 0.32);
            const frontZ = L.wallD * 0.5;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, backplateGeo, matIron));
            plate.position.set(sx, sy, frontZ + 0.008);
            animGroup.add(plate);

            const armGeo = makeTaperedTube(
                [[sx, sy - 0.06, frontZ + 0.01], [sx, sy - 0.04, frontZ + 0.11], [sx, sy + 0.04, frontZ + 0.16]],
                [0.018, 0.016, 0.014], 8, 8
            );
            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            animGroup.add(arm);
            armGeo.dispose();

            const bowl = markNamedPart(makeMesh(`sconce_bowl_${tag}`, bowlGeo, matIron));
            bowl.position.set(sx, sy + 0.03, frontZ + 0.16);
            animGroup.add(bowl);

            const flame = makeMesh(`sconce_flame_${tag}`, emberGeo, matFlame, false);
            flame.position.set(sx, sy + 0.155, frontZ + 0.16);
            flame.scale.set(0.85, 1.35, 0.85);
            animGroup.add(flame);

            const tPlate = makeMesh(`tether_boss_${tag}`, tetherPlateGeo, matBrass);
            tPlate.position.set(sx, L.dadoH * 0.52, frontZ + 0.032);
            animGroup.add(tPlate);

            const tRing = markNamedPart(makeMesh(`tether_ring_${tag}`, tetherRingGeo, matIron));
            tRing.position.set(sx, L.dadoH * 0.52 - 0.048, frontZ + 0.056);
            tRing.rotation.x = 0.22;
            animGroup.add(tRing);
        }

        bowlGeo.dispose();
        backplateGeo.dispose();
        tetherPlateGeo.dispose();
        tetherRingGeo.dispose();
        emberGeo.dispose();
    }

    // 8. Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.nicheY, L.wallD * 0.5 + 0.09], [0, 0, 0], { accepts: ['prop_small', 'shield'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}