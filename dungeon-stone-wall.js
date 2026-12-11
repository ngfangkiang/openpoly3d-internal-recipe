// Asset: dungeon_stone_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Seamless Grid-Locked Wall

export const meta = {
    id: 'dungeon_stone_wall',
    name: 'Dungeon Stone Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface', 'light_source'],
    sceneTags: ['dungeon', 'stone', 'wall', 'modular', 'masonry', 'fantasy', 'crypt'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_keep', 'mossy_catacomb', 'sandstone_vault'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        brickRows: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'battlement', options: ['cornice', 'battlement', 'corbel_arch'] },
        hasWallSconce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Battlement Wall',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, brickRows: 6, topTrimStyle: 'battlement', hasWallSconce: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Crypt Wall',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, brickRows: 4, topTrimStyle: 'cornice', hasWallSconce: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Vault Corbel Wall',
            values: { colorway: 'sandstone_vault', accentColor: '', wallHeight: 3.4, brickRows: 8, topTrimStyle: 'corbel_arch', hasWallSconce: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Crypt Night',
            values: { colorway: 'obsidian_keep', accentColor: '#FF9E2C', wallHeight: 3.0, brickRows: 6, topTrimStyle: 'corbel_arch', hasWallSconce: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Catacomb Rampart',
            values: { colorway: 'mossy_catacomb', accentColor: '#3FB950', wallHeight: 3.2, brickRows: 5, topTrimStyle: 'battlement', hasWallSconce: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_arch_gate', 'dungeon_corner_pillar', 'dungeon_stone_floor', 'dungeon_iron_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_keep', 'mossy_catacomb', 'sandstone_vault'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const brickRows = clampInt(options.brickRows, 4, 8, 6);
    const topTrimStyle = pick(options.topTrimStyle, ['cornice', 'battlement', 'corbel_arch'], 'battlement');
    const hasWallSconce = options.hasWallSconce !== undefined ? Boolean(options.hasWallSconce) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, brickRows, topTrimStyle, hasWallSconce, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#6E7785', trim: '#505866', dark: '#39404B', wood: '#6A462B', iron: '#343A44', brass: '#C79B4B', flame: '#FF9E2C' },
        obsidian_keep: { stone: '#494E5C', trim: '#343844', dark: '#242833', wood: '#533522', iron: '#2A2F38', brass: '#D4A24C', flame: '#FF7B29' },
        mossy_catacomb: { stone: '#617066', trim: '#46544B', dark: '#313D35', wood: '#59412C', iron: '#30373D', brass: '#B69A58', flame: '#3FB950' },
        sandstone_vault: { stone: '#C4A87E', trim: '#987E5A', dark: '#6F5A3F', wood: '#734B2B', iron: '#3B3F47', brass: '#D6A854', flame: '#FFAE38' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const topCapReserve = topTrimStyle === 'battlement' ? 0.34 : 0.24;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.46,
        dadoLedgeH: 0.056,
        corniceH: topCapReserve,
        shaftH: wallHeight - 0.46 - topCapReserve,
        pilasterX: 0.78,
        pilasterW: 0.20,
        alcoveW: 0.86,
        alcoveH: Math.min(1.42, (wallHeight - 0.46 - topCapReserve) * 0.64),
        alcoveCenterY: 0.46 + (wallHeight - 0.46 - topCapReserve) * 0.48,
        brickRows,
        smoothness: roleProfile.smoothness
    });

    const matStone = makeMat('mat_dungeon_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_dungeon_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matDark = makeMat('mat_dungeon_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.92, metalness: 0.01,
        aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_dungeon_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
    });
    const matIron = makeMat('mat_dungeon_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_dungeon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_dungeon_flame', 'emissive_core', {
        color: flameHex, roughness: 0.12, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.32,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalHeraldry = makeCanvasDecal('decal_dungeon_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.dark,
            primaryColor: pal.brass,
            accentColor: pal.stone,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.58, metalness: 0.18, alphaTest: 0.35, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_dungeon_stone) matByName.mat_dungeon_stone.color.set(p.stone);
        if (matByName.mat_dungeon_trim) matByName.mat_dungeon_trim.color.set(p.trim);
        if (matByName.mat_dungeon_dark) matByName.mat_dungeon_dark.color.set(p.dark);
        if (matByName.mat_dungeon_wood) matByName.mat_dungeon_wood.color.set(p.wood);
        if (matByName.mat_dungeon_iron) matByName.mat_dungeon_iron.color.set(p.iron);
        if (matByName.mat_dungeon_brass) matByName.mat_dungeon_brass.color.set(p.brass);
        if (matByName.mat_dungeon_flame) {
            matByName.mat_dungeon_flame.color.set(f);
            setDayEmissive(matByName.mat_dungeon_flame, f, 0.32);
            setNightEmissive(matByName.mat_dungeon_flame, f, 1.55);
        }
    });

    // ---- Tier 1: Seamless 2.000m Dado Base & Water-Table Ledge ----
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const dadoBase = markNamedPart(makeMesh('wall_dado_base', dadoGeo, matTrim));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);
    dadoGeo.dispose();

    const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, L.dadoLedgeH, L.wallD + 0.092, 0.014, 1, L.smoothness));
    const dadoLedge = markNamedPart(makeMesh('wall_dado_ledge', ledgeGeo, matTrim));
    dadoLedge.position.set(0, L.dadoH + L.dadoLedgeH * 0.5, 0);
    animGroup.add(dadoLedge);
    ledgeGeo.dispose();

    // ---- Tier 2: Seamless 2.000m Main Shaft Core ----
    const coreGeo = makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.012, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const wallCore = markNamedPart(makeMesh('wall_core_main', coreGeo, matStone));
    wallCore.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(wallCore);
    coreGeo.dispose();

    // ---- Twin Chamfered Stone Pilasters (Strictly Inset |x| <= 0.96m) ----
    const pilasterH = L.shaftH - L.dadoLedgeH + 0.02;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.064, 0.016, 1, L.smoothness));
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.052, 0.09, L.wallD + 0.104, 0.014, 1, L.smoothness));
    const pilasterFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.056, L.dadoH + 0.02, L.wallD + 0.104, 0.014, 1, L.smoothness));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;

        const foot = makeMesh(`pilaster_foot_${tag}`, pilasterFootGeo, matTrim);
        foot.position.set(px, (L.dadoH + 0.02) * 0.5, 0);
        animGroup.add(foot);

        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(px, L.dadoH + L.dadoLedgeH + pilasterH * 0.5 - 0.01, 0);
        animGroup.add(pilaster);

        const cap = makeMesh(`pilaster_cap_${tag}`, pilasterCapGeo, matTrim);
        cap.position.set(px, L.dadoH + L.shaftH - 0.045, 0);
        animGroup.add(cap);
    }
    pilasterGeo.dispose();
    pilasterCapGeo.dispose();
    pilasterFootGeo.dispose();

    // ---- Front (+Z) Recessed Gothic Alcove & Wrought-Iron Grille ----
    const alcoveD = 0.095;
    const alcoveRecessD = 0.058;
    const alcoveZ = L.wallD * 0.5 - 0.015 + alcoveD * 0.5;
    const alcoveGeo = makeRecessedPanel(L.alcoveW, L.alcoveH, alcoveD, 0.085, alcoveRecessD, 0.012, { face: '+z' });
    const alcovePanel = markNamedPart(makeMesh('alcove_recess_front', alcoveGeo, matTrim));
    alcovePanel.position.set(0, L.alcoveCenterY, alcoveZ);
    animGroup.add(alcovePanel);
    alcoveGeo.dispose();

    const alcoveBackZ = alcoveZ + alcoveD * 0.5 - alcoveRecessD;
    const alcoveInnerPad = makeMesh('alcove_inner_back', makeRoundedBox(L.alcoveW - 0.175, L.alcoveH - 0.175, 0.012, 0.004, 1, 2.4), matDark);
    alcoveInnerPad.position.set(0, L.alcoveCenterY, alcoveBackZ + 0.008);
    animGroup.add(alcoveInnerPad);

    const archPts = [
        [-L.alcoveW * 0.5 - 0.03, 0],
        [-L.alcoveW * 0.42, 0.14],
        [-0.14, 0.24],
        [0, 0.28],
        [0.14, 0.24],
        [L.alcoveW * 0.42, 0.14],
        [L.alcoveW * 0.5 + 0.03, 0],
        [L.alcoveW * 0.36, -0.02],
        [0, 0.12],
        [-L.alcoveW * 0.36, -0.02]
    ];
    const archCrownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.085, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    const archCrown = markNamedPart(makeMesh('alcove_arch_crown', archCrownGeo, matTrim));
    archCrown.position.set(0, L.alcoveCenterY + L.alcoveH * 0.5 - 0.02, L.wallD * 0.5 + 0.036);
    animGroup.add(archCrown);
    archCrownGeo.dispose();

    const keystonePts = [[-0.09, 0.11], [0.09, 0.11], [0.06, -0.10], [-0.06, -0.10]];
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.096, 0.010, { axis: 'z', cornerRadius: 0.008 }));
    const keystone = markNamedPart(makeMesh('alcove_keystone', keystoneGeo, matStone));
    keystone.position.set(0, L.alcoveCenterY + L.alcoveH * 0.5 + 0.15, L.wallD * 0.5 + 0.044);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    const plaquePadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.24, 0.032, 0.008, 1, 2.6));
    const plaquePad = markNamedPart(makeMesh('alcove_plaque_pad', plaquePadGeo, matDark));
    plaquePad.position.set(0, L.alcoveCenterY + L.alcoveH * 0.18, alcoveBackZ + 0.024);
    animGroup.add(plaquePad);
    plaquePadGeo.dispose();

    mountSurfaceDecal('alcove_heraldry_decal', plaquePad, decalHeraldry, [0.20, 0.20], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    // Wrought-iron barred grille inside alcove (offset Z between vertical & horizontal bars)
    const vBarGeo = new THREE.CylinderGeometry(0.012, 0.012, L.alcoveH - 0.14, 8);
    for (let i = 0; i < 3; i++) {
        const bx = (i - 1) * 0.20;
        const vBar = makeMesh(`alcove_bar_v${i + 1}`, vBarGeo, matIron);
        vBar.position.set(bx, L.alcoveCenterY, alcoveBackZ + 0.046);
        animGroup.add(vBar);
    }
    vBarGeo.dispose();

    const hBarGeo = makeRoundedBox(L.alcoveW - 0.14, 0.024, 0.018, 0.005, 1, 2.6);
    for (let j = 0; j < 2; j++) {
        const by = L.alcoveCenterY + (j === 0 ? -0.34 : 0.34);
        const hBar = makeMesh(`alcove_bar_h${j + 1}`, hBarGeo, matIron);
        hBar.position.set(0, by, alcoveBackZ + 0.030);
        animGroup.add(hBar);
    }
    hBarGeo.dispose();

    // Lower Dado Drainage Grate (+Z Front)
    const drainFrameGeo = makeRecessedPanel(0.36, 0.22, 0.056, 0.036, 0.034, 0.008, { face: '+z' });
    const drainFrame = markNamedPart(makeMesh('dado_drain_grate', drainFrameGeo, matDark));
    drainFrame.position.set(0, 0.23, L.wallD * 0.5 + 0.03 + 0.018);
    animGroup.add(drainFrame);
    drainFrameGeo.dispose();

    const drainBarGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.15, 6);
    for (let i = 0; i < 3; i++) {
        const dBar = makeMesh(`dado_drain_bar_${i + 1}`, drainBarGeo, matIron);
        dBar.position.set((i - 1) * 0.072, 0.23, L.wallD * 0.5 + 0.056);
        animGroup.add(dBar);
    }
    drainBarGeo.dispose();

    // ---- Back (-Z) 3/4 Polish: Timber Cross-Brace, Iron Straps & Rear Niche ----
    const rearNicheGeo = makeRecessedPanel(0.76, L.alcoveH * 0.68, 0.072, 0.068, 0.044, 0.010, { face: '-z' });
    const rearNiche = markNamedPart(makeMesh('rear_niche_panel', rearNicheGeo, matTrim));
    rearNiche.position.set(0, L.alcoveCenterY + 0.12, -(L.wallD * 0.5 - 0.012 + 0.036));
    animGroup.add(rearNiche);
    rearNicheGeo.dispose();

    const rearBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.15, 0.088, 0.012, 1, 2.5));
    const rearBeam = markNamedPart(makeMesh('rear_timber_beam', rearBeamGeo, matWood));
    rearBeam.position.set(0, L.dadoH + 0.28, -(L.wallD * 0.5 + 0.032));
    animGroup.add(rearBeam);
    rearBeamGeo.dispose();

    const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09, 0.175, 0.104, 0.008, 1, 2.8));
    const rivetGeo = new THREE.CylinderGeometry(0.016, 0.018, 0.022, 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * 0.54;
        const strap = makeMesh(`rear_iron_strap_${tag}`, rearStrapGeo, matIron);
        strap.position.set(sx, L.dadoH + 0.28, -(L.wallD * 0.5 + 0.034));
        animGroup.add(strap);

        const rivet = makeMesh(`rear_strap_rivet_${tag}`, rivetGeo, matBrass);
        rivet.position.set(sx, L.dadoH + 0.28, -(L.wallD * 0.5 + 0.088));
        animGroup.add(rivet);
    }
    rearStrapGeo.dispose();

    // ---- Anti-Tiling Chiseled Ashlar Relief Masonry (Front & Back, Inboard of |x| <= 0.85m) ----
    const rowSpanH = L.shaftH - 0.16;
    const rowStep = rowSpanH / L.brickRows;
    const ashlarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, Math.min(0.14, rowStep * 0.56), 0.028, 0.009, 1, L.smoothness));

    for (let r = 0; r < L.brickRows; r++) {
        const ry = L.dadoH + L.dadoLedgeH + 0.08 + r * rowStep;
        const frontSide = r % 2 === 0 ? -1 : 1;
        const fx = frontSide * (0.52 + (rand() - 0.5) * 0.06);
        const fStone = makeMesh(`ashlar_front_${r + 1}`, ashlarGeo, r % 2 === 0 ? matTrim : matStone);
        fStone.position.set(fx, ry, L.wallD * 0.5 + 0.009);
        fStone.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(fStone);

        const bx = -frontSide * (0.50 + (rand() - 0.5) * 0.12);
        const bStone = makeMesh(`ashlar_rear_${r + 1}`, ashlarGeo, r % 2 === 0 ? matStone : matTrim);
        bStone.position.set(bx, ry, -(L.wallD * 0.5 + 0.009));
        bStone.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(bStone);
    }
    ashlarGeo.dispose();

    // ---- Tier 3: Top Cornice & Structure-Driven Crown (`topTrimStyle`) ----
    const corniceBaseH = topTrimStyle === 'battlement' ? 0.12 : L.corniceH;
    const corniceBaseY = L.dadoH + L.shaftH + corniceBaseH * 0.5;
    const corniceGeo = makeRoundedBox(L.wallW, corniceBaseH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: L.smoothness, flatAxes: ['x'] });
    const corniceBand = markNamedPart(makeMesh('wall_cornice_band', corniceGeo, matTrim));
    corniceBand.position.set(0, corniceBaseY, 0);
    animGroup.add(corniceBand);
    corniceGeo.dispose();

    if (topTrimStyle === 'battlement') {
        const merlonH = L.corniceH - corniceBaseH;
        const merlonY = L.dadoH + L.shaftH + corniceBaseH + merlonH * 0.5;
        const merlonXs = [-0.66, 0.0, 0.66];
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, merlonH - 0.036, L.wallD + 0.052, 0.014, 1, L.smoothness));
        const merlonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50, 0.044, L.wallD + 0.084, 0.012, 1, L.smoothness));

        for (let i = 0; i < merlonXs.length; i++) {
            const mx = merlonXs[i];
            const merlon = markNamedPart(makeMesh(`battlement_merlon_${i + 1}`, merlonGeo, matStone));
            merlon.position.set(mx, merlonY - 0.018, 0);
            animGroup.add(merlon);

            const cap = makeMesh(`battlement_cap_${i + 1}`, merlonCapGeo, matTrim);
            cap.position.set(mx, L.wallH - 0.022, 0);
            animGroup.add(cap);
        }
        merlonGeo.dispose();
        merlonCapGeo.dispose();
    } else if (topTrimStyle === 'corbel_arch') {
        const corbelPts = [[-0.06, 0.11], [0.06, 0.11], [0.05, -0.02], [0.02, -0.11], [-0.02, -0.11], [-0.05, -0.02]];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.12, 0.010, { axis: 'z', cornerRadius: 0.008 }));
        const corbelXs = [-0.80, -0.40, 0.0, 0.40, 0.80];

        for (let i = 0; i < corbelXs.length; i++) {
            const cx = corbelXs[i];
            const corbelFront = makeMesh(`corbel_front_${i + 1}`, corbelGeo, matTrim);
            corbelFront.position.set(cx, L.dadoH + L.shaftH - 0.08, L.wallD * 0.5 + 0.042);
            animGroup.add(corbelFront);

            const corbelRear = makeMesh(`corbel_rear_${i + 1}`, corbelGeo, matTrim);
            corbelRear.position.set(cx, L.dadoH + L.shaftH - 0.08, -(L.wallD * 0.5 + 0.042));
            animGroup.add(corbelRear);
        }
        corbelGeo.dispose();

        const friezeGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.992, 0.068, L.wallD + 0.116, 0.012, 1, L.smoothness));
        const frieze = markNamedPart(makeMesh('corbel_top_frieze', friezeGeo, matStone));
        frieze.position.set(0, L.wallH - 0.034, 0);
        animGroup.add(frieze);
        friezeGeo.dispose();
    } else {
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.992, 0.058, L.wallD + 0.104, 0.014, 1, L.smoothness));
        const coping = markNamedPart(makeMesh('cornice_top_coping', copingGeo, matStone));
        coping.position.set(0, L.wallH - 0.029, 0);
        animGroup.add(coping);
        copingGeo.dispose();

        const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.07, 0.14, 0.010, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const spout = makeMesh(`cornice_spout_${tag}`, spoutGeo, matBrass);
            spout.position.set(sgn * 0.56, L.wallH - 0.12, L.wallD * 0.5 + 0.065);
            animGroup.add(spout);
        }
        spoutGeo.dispose();
    }

    // ---- Structure Knob: Twin Forged Wall Torch Sconces + Asymmetric Shackle ----
    if (hasWallSconce) {
        const sconceY = Math.min(L.wallH - L.corniceH - 0.34, 1.92);
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.24, 0.028, 0.008, 1, 2.7));
        const armGeo = makeTaperedTube([[0, -0.05, 0], [0, 0.02, 0.11], [0, 0.09, 0.15]], [0.016, 0.013, 0.014], 10, 8);
        const cupGeo = makeLatheProfile([
            [0, 0.0],
            [0.028, 0.0],
            [0.048, 0.035],
            [0.066, 0.11],
            [0.056, 0.12],
            [0, 0.12]
        ], 8);
        const torchShaftGeo = new THREE.CylinderGeometry(0.022, 0.016, 0.18, 8);
        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));
        flameGeo.scale(0.86, 1.48, 0.86);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.pilasterX;
            const sz = L.wallD * 0.5 + 0.038;

            const plate = markNamedPart(makeMesh(`sconce_plate_${tag}`, plateGeo, matIron));
            plate.position.set(sx, sconceY, sz);
            animGroup.add(plate);

            const studTop = makeMesh(`sconce_stud_${tag}`, rivetGeo, matBrass);
            studTop.position.set(sx, sconceY + 0.085, sz + 0.016);
            animGroup.add(studTop);

            const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matIron);
            arm.position.set(sx, sconceY, sz + 0.006);
            animGroup.add(arm);

            const cup = markNamedPart(makeMesh(`sconce_brazier_${tag}`, cupGeo, matBrass));
            cup.position.set(sx, sconceY + 0.07, sz + 0.156);
            animGroup.add(cup);

            const handle = makeMesh(`sconce_torch_${tag}`, torchShaftGeo, matWood);
            handle.position.set(sx, sconceY + 0.04, sz + 0.156);
            animGroup.add(handle);

            const flame = markNamedPart(makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false));
            flame.position.set(sx, sconceY + 0.255, sz + 0.156);
            animGroup.add(flame);
        }

        plateGeo.dispose();
        armGeo.dispose();
        cupGeo.dispose();
        torchShaftGeo.dispose();
        flameGeo.dispose();

        // Asymmetric Dungeon Iron Shackle Ring & Chain Links (Hero Storytelling Detail)
        const shacklePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.026, 0.008, 1, 2.7));
        const shacklePlate = markNamedPart(makeMesh('wall_shackle_plate', shacklePlateGeo, matIron));
        shacklePlate.position.set(-0.54, L.dadoH + 0.54, L.wallD * 0.5 + 0.010);
        animGroup.add(shacklePlate);
        shacklePlateGeo.dispose();

        const rRing = 0.056;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.012, 8, 14);
        const shackleRing = markNamedPart(makeMesh('wall_shackle_ring', ringGeo, matIron));
        shackleRing.position.set(-0.54, L.dadoH + 0.49, L.wallD * 0.5 + 0.036);
        shackleRing.rotation.x = 0.22;
        animGroup.add(shackleRing);
        ringGeo.dispose();

        const linkGeo = new THREE.TorusGeometry(0.026, 0.0075, 6, 10);
        for (let k = 0; k < 2; k++) {
            const link = makeMesh(`wall_chain_link_${k + 1}`, linkGeo, matIron);
            link.position.set(-0.54, L.dadoH + 0.415 - k * 0.038, L.wallD * 0.5 + 0.042);
            link.rotation.y = k % 2 === 0 ? 0.18 : Math.PI * 0.5 + 0.12;
            animGroup.add(link);
        }
        linkGeo.dispose();
    }
    rivetGeo.dispose();

    // ---- Mandatory 2.000m Modular Sockets & Analytical Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.alcoveCenterY, L.wallD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small', 'shield'] });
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