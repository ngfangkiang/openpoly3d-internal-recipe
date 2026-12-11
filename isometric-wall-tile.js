// Asset: isometric_wall_tile | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked isometric wall tile with 3-tier masonry facade, recessed iron-grille alcove, rear timber tie-beam, optional wall lantern, and crest medallion.
// Rig: static_diorama | alignMode: locked | sockets: snap_left, snap_right, wall_mount

export const meta = {
    id: 'isometric_wall_tile',
    name: 'Isometric Wall Tile',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'isometric_architecture'],
    sceneTags: ['isometric', 'wall', 'tile', 'modular', 'castle', 'masonry', 'building'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'limestone_keep', options: ['limestone_keep', 'obsidian_citadel', 'terracotta_courtyard', 'mossy_bastion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.4, max: 3.6, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement', options: ['battlement', 'cornice', 'beveled_cap'] },
        brickReliefRows: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasWallLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Limestone Battlement',
            values: { colorway: 'limestone_keep', accentColor: '', wallHeight: 3.0, topTrimStyle: 'battlement', brickReliefRows: 3, hasWallLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Coping Wall',
            values: { colorway: 'limestone_keep', accentColor: '', wallHeight: 2.4, topTrimStyle: 'beveled_cap', brickReliefRows: 1, hasWallLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Terracotta Bastion',
            values: { colorway: 'terracotta_courtyard', accentColor: '', wallHeight: 3.6, topTrimStyle: 'battlement', brickReliefRows: 4, hasWallLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Obsidian Lantern Night',
            values: { colorway: 'obsidian_citadel', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'cornice', brickReliefRows: 3, hasWallLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Cornice Wall',
            values: { colorway: 'mossy_bastion', accentColor: '#4ADE80', wallHeight: 3.2, topTrimStyle: 'cornice', brickReliefRows: 2, hasWallLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['isometric_corner_wall_tile', 'isometric_archway_wall_tile', 'isometric_cobble_floor_tile', 'isometric_staircase_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, rand, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, drawCivilizationMotif,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['limestone_keep', 'obsidian_citadel', 'terracotta_courtyard', 'mossy_bastion'], 'limestone_keep');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.4, 3.6, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['battlement', 'cornice', 'beveled_cap'], 'battlement');
    const brickReliefRows = clampInt(options.brickReliefRows, 1, 4, 3);
    const hasWallLantern = options.hasWallLantern !== undefined ? Boolean(options.hasWallLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, brickReliefRows, hasWallLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        limestone_keep: { stone: '#8B939E', trim: '#626A75', wood: '#7C5332', iron: '#353C46', brass: '#D4A24C', glow: '#FF9E2C', crestBg: '#4A515E' },
        obsidian_citadel: { stone: '#49505C', trim: '#323842', wood: '#4A3322', iron: '#2A3038', brass: '#C89B42', glow: '#FF9E2C', crestBg: '#262C34' },
        terracotta_courtyard: { stone: '#C9A982', trim: '#9A7652', wood: '#6E4726', iron: '#3A3E46', brass: '#D8A84E', glow: '#FFB347', crestBg: '#7A5638' },
        mossy_bastion: { stone: '#68786C', trim: '#4B594F', wood: '#5A402A', iron: '#30373F', brass: '#BFA054', glow: '#4ADE80', crestBg: '#3D4B41' }
    };
    const pal = PALETTES[colorway] || PALETTES.limestone_keep;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.48;
    const corniceH = 0.22;
    const topExtraH = topTrimStyle === 'battlement' ? 0.28 : 0.08;
    const coreTopY = wallHeight - topExtraH;
    const shaftH = coreTopY - corniceH - dadoH;
    const alcoveH = clamp(shaftH * 0.56, 0.72, 1.38, 1.02);
    const alcoveCenterY = dadoH + shaftH * 0.44;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        corniceH,
        topExtraH,
        coreTopY,
        shaftH,
        pilasterX: 0.76,
        pilasterW: 0.22,
        alcoveW: 0.96,
        alcoveH,
        alcoveCenterY,
        medallionY: alcoveCenterY + alcoveH * 0.5 + 0.20,
        rMedallion: 0.135,
        rBar: 0.014,
        rRivet: 0.016,
        rLantern: 0.095,
        smoothness: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_iso_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_iso_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.82,
        metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_iso_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.72,
        metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_iso_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_iso_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_iso_glass', 'glass_clear', {
        color: '#C8ECFF',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.42,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matGlow = makeMat('mat_iso_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_iso_crest_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.stone,
            accentColor: pal.brass,
            transparentBg: false
        });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.65, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.limestone_keep;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_iso_stone) matByName.mat_iso_stone.color.set(p.stone);
        if (matByName.mat_iso_trim) matByName.mat_iso_trim.color.set(p.trim);
        if (matByName.mat_iso_wood) matByName.mat_iso_wood.color.set(p.wood);
        if (matByName.mat_iso_iron) matByName.mat_iso_iron.color.set(p.iron);
        if (matByName.mat_iso_brass) matByName.mat_iso_brass.color.set(p.brass);
        if (matByName.mat_iso_glow) {
            matByName.mat_iso_glow.color.set(g);
            setDayEmissive(matByName.mat_iso_glow, g, 0.35);
            setNightEmissive(matByName.mat_iso_glow, g, 1.65);
        }
    });

    // Primary Tier 1: Dado plinth + water-table rail (exact 2.000m flat-X mating faces)
    const dadoPlinth = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.05, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);

    const dadoRail = markNamedPart(makeMesh(
        'wall_dado_rail',
        makeRoundedBox(L.wallW, 0.06, L.wallD + 0.08, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    dadoRail.position.set(0, L.dadoH + 0.02, 0);
    animGroup.add(dadoRail);

    // Primary Tier 2: Main wall shaft (exact 2.000m flat-X mating faces)
    const coreShaft = markNamedPart(makeMesh(
        'wall_core_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matStone
    ));
    coreShaft.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    // Primary Tier 3: Continuous cornice base + style-driven top trim
    const corniceBase = markNamedPart(makeMesh(
        'wall_cornice_base',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.07, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
        matTrim
    ));
    corniceBase.position.set(0, L.coreTopY - L.corniceH * 0.5, 0);
    animGroup.add(corniceBase);

    if (topTrimStyle === 'battlement') {
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, L.topExtraH - 0.04, L.wallD + 0.04, 0.014, 2, L.smoothness));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.05, L.wallD + 0.08, 0.012, 1, L.smoothness));
        for (const [idx, mx] of [-0.68, 0.0, 0.68].entries()) {
            const merlon = markNamedPart(makeMesh(`wall_merlon_${idx + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, L.coreTopY + (L.topExtraH - 0.04) * 0.5 - 0.008, 0);
            const mCap = makeMesh(`wall_merlon_cap_${idx + 1}`, merlonCapGeo, matTrim);
            mCap.position.set(mx, L.wallH - 0.025, 0);
            animGroup.add(merlon, mCap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'cornice') {
        const crownCap = markNamedPart(makeMesh(
            'wall_cornice_crown',
            makeRoundedBox(L.wallW, L.topExtraH, L.wallD + 0.11, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] }),
            matTrim
        ));
        crownCap.position.set(0, L.coreTopY + L.topExtraH * 0.5, 0);
        animGroup.add(crownCap);

        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.07, 0.05, 0.008, 1, 2.5));
        for (const [idx, dx] of [-0.82, -0.41, 0.0, 0.41, 0.82].entries()) {
            const dentF = makeMesh(`wall_dentil_f_${idx + 1}`, dentilGeo, matStone);
            dentF.position.set(dx, L.coreTopY - L.corniceH - 0.03, L.wallD * 0.5 + 0.02);
            const dentB = makeMesh(`wall_dentil_b_${idx + 1}`, dentilGeo, matStone);
            dentB.position.set(dx, L.coreTopY - L.corniceH - 0.03, -(L.wallD * 0.5 + 0.02));
            animGroup.add(dentF, dentB);
        }
        dentilGeo.dispose();
    } else {
        const copingCap = markNamedPart(makeMesh(
            'wall_top_cap',
            makeRoundedBox(L.wallW, L.topExtraH, L.wallD + 0.03, 0.016, { segments: 2, smoothness: L.smoothness, flatAxes: ['x'] }),
            matStone
        ));
        copingCap.position.set(0, L.coreTopY + L.topExtraH * 0.5, 0);
        animGroup.add(copingCap);
    }

    // Secondary: Twin inboard stone pilasters (strictly within |x| <= 0.89m)
    const pilasterShaftH = Math.max(0.4, L.shaftH - 0.24);
    const pilShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterShaftH, L.wallD + 0.044, 0.012, 1, L.smoothness));
    const pilCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.10, L.wallD + 0.068, 0.012, 1, L.smoothness));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const pShaft = markNamedPart(makeMesh(`pilaster_shaft_${tag}`, pilShaftGeo, matTrim));
        pShaft.position.set(px, L.dadoH + 0.05 + 0.09 + pilasterShaftH * 0.5, 0);

        const pBase = makeMesh(`pilaster_base_${tag}`, pilCollarGeo, matStone);
        pBase.position.set(px, L.dadoH + 0.05 + 0.05, 0);

        const pCap = makeMesh(`pilaster_cap_${tag}`, pilCollarGeo, matStone);
        pCap.position.set(px, L.coreTopY - L.corniceH - 0.05, 0);

        animGroup.add(pShaft, pBase, pCap);
    }
    pilShaftGeo.dispose();
    pilCollarGeo.dispose();

    // Secondary: Front recessed alcove bay + sill + keystone + iron grille
    const frontAlcove = markNamedPart(makeMesh(
        'front_alcove_panel',
        makeRecessedPanel(L.alcoveW, L.alcoveH, 0.076, 0.068, 0.044, 0.010, { face: '+z' }),
        matTrim
    ));
    frontAlcove.position.set(0, L.alcoveCenterY, L.wallD * 0.5 + 0.028);
    animGroup.add(frontAlcove);

    const alcoveSill = markNamedPart(makeMesh(
        'front_alcove_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.08, 0.07, 0.11, 0.012, 1, L.smoothness)),
        matStone
    ));
    alcoveSill.position.set(0, L.alcoveCenterY - L.alcoveH * 0.5 - 0.025, L.wallD * 0.5 + 0.045);
    animGroup.add(alcoveSill);

    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.095, 0.09], [0.095, 0.09], [0.065, -0.09], [-0.065, -0.09]],
        0.09, 0.010, { axis: 'z', cornerRadius: 0.010 }
    ));
    const alcoveKeystone = markNamedPart(makeMesh('front_alcove_keystone', keystoneGeo, matStone));
    alcoveKeystone.position.set(0, L.alcoveCenterY + L.alcoveH * 0.5 + 0.02, L.wallD * 0.5 + 0.042);
    animGroup.add(alcoveKeystone);
    keystoneGeo.dispose();

    const barH = L.alcoveH - 0.12;
    const vBarGeo = makeLatheProfile([[0, -barH * 0.5], [L.rBar, -barH * 0.5], [L.rBar, barH * 0.5], [0, barH * 0.5]], 8);
    for (const [idx, bx] of [-0.22, 0.0, 0.22].entries()) {
        const bar = makeMesh(`alcove_grille_bar_${idx + 1}`, vBarGeo, matIron);
        bar.position.set(bx, L.alcoveCenterY, L.wallD * 0.5 + 0.044);
        animGroup.add(bar);
    }
    vBarGeo.dispose();

    const crossBar = makeMesh(
        'alcove_grille_cross',
        makeRoundedBox(L.alcoveW - 0.12, 0.036, 0.022, 0.006, 1, 2.4),
        matIron
    );
    crossBar.position.set(0, L.alcoveCenterY, L.wallD * 0.5 + 0.056);
    animGroup.add(crossBar);

    // Tertiary: Sculpted crest medallion + 256px canvas heraldry decal (front upper bay)
    const medallionGeo = makeLatheProfile([
        [0, 0],
        [L.rMedallion, 0],
        [L.rMedallion, 0.022],
        [L.rMedallion * 0.88, 0.032],
        [0, 0.032]
    ], 18);
    const medallionMesh = markNamedPart(makeMesh('alcove_crest_medallion', medallionGeo, matBrass));
    medallionMesh.rotation.x = Math.PI * 0.5;
    medallionMesh.position.set(0, Math.min(L.medallionY, L.coreTopY - L.corniceH - L.rMedallion - 0.04), L.wallD * 0.5 - 0.004);
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    const crestDecal = mountSurfaceDecal(
        'alcove_crest_decal',
        medallionMesh,
        matCrestDecal,
        [L.rMedallion * 1.62, L.rMedallion * 1.62],
        { face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup }
    );
    if (crestDecal) markNamedPart(crestDecal);

    // Back-3/4 Polish: Rear recessed wainscot + timber tie-beam + iron bolt plates & rivets
    const rearWainscot = markNamedPart(makeMesh(
        'rear_wainscot_panel',
        makeRecessedPanel(1.06, L.alcoveH * 0.82, 0.062, 0.060, 0.032, 0.008, { face: '-z' }),
        matTrim
    ));
    rearWainscot.position.set(0, L.dadoH + L.shaftH * 0.38, -(L.wallD * 0.5 + 0.022));
    animGroup.add(rearWainscot);

    const beamY = L.coreTopY - L.corniceH - 0.24;
    const rearBeam = markNamedPart(makeMesh(
        'rear_timber_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(1.86, 0.14, 0.074, 0.012, 1, L.smoothness)),
        matWood
    ));
    rearBeam.position.set(0, beamY, -(L.wallD * 0.5 + 0.026));
    animGroup.add(rearBeam);

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.17, 0.024, 0.006, 1, 2.6));
    const rivetGeo = makeFaceted(new THREE.OctahedronGeometry(L.rRivet, 0));
    for (const [idx, px] of [-0.76, 0.76].entries()) {
        const tag = px > 0 ? 'l' : 'r';
        const plate = makeMesh(`rear_bolt_plate_${tag}`, plateGeo, matIron);
        plate.position.set(px, beamY, -(L.wallD * 0.5 + 0.062));
        animGroup.add(plate);

        for (const [ri, ry] of [-0.045, 0.045].entries()) {
            const riv = makeMesh(`rear_rivet_${idx * 2 + ri + 1}`, rivetGeo, matBrass);
            riv.position.set(px, beamY + ry, -(L.wallD * 0.5 + 0.074));
            animGroup.add(riv);
        }
    }
    plateGeo.dispose();
    rivetGeo.dispose();

    // Structure Knob: Deterministic protruding ashlar stone relief blocks (strictly inboard of |x| <= 0.84m)
    const ashlarSlots = [
        { x: -0.58, yFrac: 0.22, zSgn: 1, w: 0.24, h: 0.12 },
        { x: 0.56, yFrac: 0.68, zSgn: 1, w: 0.26, h: 0.13 },
        { x: -0.56, yFrac: 0.56, zSgn: -1, w: 0.24, h: 0.12 },
        { x: 0.58, yFrac: 0.28, zSgn: -1, w: 0.22, h: 0.12 },
        { x: -0.34, yFrac: 0.84, zSgn: 1, w: 0.28, h: 0.11 },
        { x: 0.36, yFrac: 0.86, zSgn: -1, w: 0.25, h: 0.11 },
        { x: 0.58, yFrac: 0.44, zSgn: 1, w: 0.20, h: 0.11 },
        { x: -0.58, yFrac: 0.76, zSgn: -1, w: 0.22, h: 0.12 }
    ];
    const activeAshlars = brickReliefRows * 2;
    for (let i = 0; i < activeAshlars; i++) {
        const sl = ashlarSlots[i];
        const depthRelief = 0.022 + (rand() * 0.008);
        const block = makeMesh(
            `wall_ashlar_${i + 1}`,
            bakeConvexEdgeHighlight(makeRoundedBox(sl.w, sl.h, depthRelief, 0.007, 1, 2.4)),
            i % 2 === 0 ? matTrim : matStone
        );
        block.position.set(sl.x, L.dadoH + 0.10 + sl.yFrac * (L.shaftH - 0.22), sl.zSgn * (L.wallD * 0.5 + depthRelief * 0.32));
        block.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(block);
    }

    // Structure Knob: Asymmetric wrought-iron wall lantern on left pilaster (+X)
    if (hasWallLantern) {
        const lx = L.pilasterX;
        const ly = L.dadoH + L.shaftH * 0.64;
        const lzWall = L.wallD * 0.5 + 0.022;

        const backPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.032, 0.008, 1, 2.5)),
            matIron
        ));
        backPlate.position.set(lx, ly, lzWall + 0.012);

        const armBar = makeMesh(
            'lantern_bracket_arm',
            makeRoundedBox(0.036, 0.036, 0.24, 0.006, 1, 2.4),
            matIron
        );
        armBar.position.set(lx, ly + 0.07, lzWall + 0.12);

        const braceBar = makeMesh(
            'lantern_bracket_brace',
            makeRoundedBox(0.028, 0.14, 0.028, 0.005, 1, 2.4),
            matIron
        );
        braceBar.position.set(lx, ly + 0.01, lzWall + 0.08);
        braceBar.rotation.x = 0.72;

        const lanZ = lzWall + 0.21;
        const lanCapGeo = makeLatheProfile([
            [0, 0.08], [0.022, 0.06], [L.rLantern * 1.18, 0], [0, 0]
        ], 6);
        const lanCap = markNamedPart(makeMesh('lantern_roof_cap', lanCapGeo, matIron));
        lanCap.position.set(lx, ly - 0.01, lanZ);
        lanCapGeo.dispose();

        const lanBaseGeo = makeLatheProfile([
            [0, -0.05], [0.025, -0.03], [L.rLantern * 1.05, 0], [0, 0]
        ], 6);
        const lanBase = makeMesh('lantern_base_cup', lanBaseGeo, matIron);
        lanBase.position.set(lx, ly - 0.19, lanZ);
        lanBaseGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, 0], [L.rLantern * 0.92, 0], [L.rLantern * 0.96, 0.18], [0, 0.18]
        ], 6);
        const lanGlass = makeMesh('lantern_glass_cage', lanGlassGeo, matGlass, false);
        lanGlass.position.set(lx, ly - 0.19, lanZ);
        lanGlassGeo.dispose();

        const lanFlame = markNamedPart(makeMesh(
            'lantern_flame_core',
            makeFaceted(new THREE.OctahedronGeometry(0.044, 0)),
            matGlow,
            false
        ));
        lanFlame.position.set(lx, ly - 0.10, lanZ);

        animGroup.add(backPlate, armBar, braceBar, lanCap, lanBase, lanGlass, lanFlame);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-L.pilasterX, L.dadoH + L.shaftH * 0.64, L.wallD * 0.5 + 0.045], [0, 0, 0], { accepts: ['prop_small'] });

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