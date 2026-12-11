// Asset: dungeon_corner_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.0m x 2.0m L-shaped modular dungeon corner wall with bastion pillar, recessed alcoves, iron grates, and optional corner brazier & heraldic crest.
// Strictly grid-locked to x/z in [-1.000, +1.000] with flat mating ends, continuous world-height AO, and L-shaped analytical colliders.

export const meta = {
    id: 'dungeon_corner_wall',
    name: 'Dungeon Corner Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'corner_junction', 'tiling_wall'],
    sceneTags: ['dungeon', 'wall', 'corner', 'modular', 'stone', 'fantasy', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crenellated', options: ['crenellated', 'molded_cornice', 'iron_spiked'] },
        hasBrazier: { type: 'boolean', group: 'structure', default: true },
        hasChainAndCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Crypt Bastion Corner',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 3.0, topTrimStyle: 'crenellated', hasBrazier: true, hasChainAndCrest: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Molded Corner',
            values: { colorway: 'crypt_slate', accentColor: '', wallHeight: 2.6, topTrimStyle: 'molded_cornice', hasBrazier: false, hasChainAndCrest: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Sandstone Keep Corner',
            values: { colorway: 'sandstone_keep', accentColor: '', wallHeight: 3.4, topTrimStyle: 'crenellated', hasBrazier: true, hasChainAndCrest: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Night Corner',
            values: { colorway: 'obsidian_citadel', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'iron_spiked', hasBrazier: true, hasChainAndCrest: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Spiked Ruin Corner',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', wallHeight: 3.2, topTrimStyle: 'iron_spiked', hasBrazier: true, hasChainAndCrest: false, nightMode: false }
        }
    },
    relatedAssets: ['dungeon_straight_wall', 'dungeon_arch_gate', 'dungeon_floor_tile', 'dungeon_pillar_column'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_citadel'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['crenellated', 'molded_cornice', 'iron_spiked'], 'crenellated');
    const hasBrazier = options.hasBrazier !== undefined ? Boolean(options.hasBrazier) : true;
    const hasChainAndCrest = options.hasChainAndCrest !== undefined ? Boolean(options.hasChainAndCrest) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasBrazier, hasChainAndCrest, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', trim: '#4B5360', ashlar: '#7A8390', wood: '#5E3D24', iron: '#323842', brass: '#C89B4B', flame: '#FF9E2C', crestBg: '#3A2329' },
        sandstone_keep: { stone: '#C4A87E', trim: '#8F7655', ashlar: '#D3BA92', wood: '#6E4726', iron: '#3A3E46', brass: '#D4A24C', flame: '#FF9E2C', crestBg: '#6B2832' },
        mossy_ruin: { stone: '#5F6E64', trim: '#435048', ashlar: '#708074', wood: '#4D3828', iron: '#2E343B', brass: '#B29656', flame: '#3FB950', crestBg: '#274234' },
        obsidian_citadel: { stone: '#3E434E', trim: '#2B2F38', ashlar: '#4F5664', wood: '#473022', iron: '#252930', brass: '#C98A3D', flame: '#FF9E2C', crestBg: '#3D1E2E' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const flameHex = resolveHex(accentColor, pal.flame);

    const L = strictLayout({
        gridHalf: 1.0,
        wallH: wallHeight,
        wallD: 0.34,
        pillarW: 0.42,
        pillarCenter: -0.79,
        wingLen: 1.58,
        wingCenter: 0.21,
        dadoH: 0.44,
        corniceH: 0.22,
        bodyH: wallHeight - 0.22,
        alcoveW: 0.84,
        alcoveH: 1.24,
        alcoveY: Math.min(wallHeight - 0.92, 1.48),
        alcoveD: 0.14,
        crenelH: 0.20,
        smooth: roleProfile.smoothness || 2.55
    });

    const matStone = makeMat('mat_corner_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_corner_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH]
    });
    const matAshlar = makeMat('mat_corner_ashlar', 'stone_mineral', {
        color: pal.ashlar, roughness: 0.86, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_corner_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02
    });
    const matIron = makeMat('mat_corner_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_corner_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matFlame = makeMat('mat_corner_flame', 'emissive_core', {
        color: flameHex, roughness: 0.14, metalness: 0.05,
        emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: flameHex, dayEmissiveIntensity: 0.35,
        nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matCrestDecal = makeCanvasDecal('mat_corner_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.brass,
            accentColor: '#FFF6E5',
            transparentBg: false
        });
    }, { size: 256, roughness: 0.48, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const f = rHex(applied.accentColor, p.flame);
        if (matByName.mat_corner_stone) matByName.mat_corner_stone.color.set(p.stone);
        if (matByName.mat_corner_trim) matByName.mat_corner_trim.color.set(p.trim);
        if (matByName.mat_corner_ashlar) matByName.mat_corner_ashlar.color.set(p.ashlar);
        if (matByName.mat_corner_wood) matByName.mat_corner_wood.color.set(p.wood);
        if (matByName.mat_corner_iron) matByName.mat_corner_iron.color.set(p.iron);
        if (matByName.mat_corner_brass) matByName.mat_corner_brass.color.set(p.brass);
        if (matByName.mat_corner_flame) {
            matByName.mat_corner_flame.color.set(f);
            setDayEmissive(matByName.mat_corner_flame, f, 0.35);
            setNightEmissive(matByName.mat_corner_flame, f, 1.65);
        }
    });

    // --- 1. Corner Bastion Pillar (x in [-1.000, -0.580], z in [-1.000, -0.580]) ---
    const pillarShaft = markNamedPart(makeMesh(
        'corner_bastion_shaft',
        makeRoundedBox(L.pillarW, L.bodyH, L.pillarW, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matStone
    ));
    pillarShaft.position.set(L.pillarCenter, L.bodyH * 0.5, L.pillarCenter);
    animGroup.add(pillarShaft);

    const pillarDado = markNamedPart(makeMesh(
        'corner_bastion_dado',
        bakeConvexEdgeHighlight(makeRoundedBox(0.436, L.dadoH, 0.436, 0.014, 1, L.smooth)),
        matTrim
    ));
    pillarDado.position.set(-0.778, L.dadoH * 0.5, -0.778);
    animGroup.add(pillarDado);

    const pillarCornice = markNamedPart(makeMesh(
        'corner_bastion_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(0.456, L.corniceH, 0.456, 0.016, 1, L.smooth)),
        matTrim
    ));
    pillarCornice.position.set(-0.768, L.wallH - L.corniceH * 0.5, -0.768);
    animGroup.add(pillarCornice);

    // Engaged interior corner column with plinth & sculpted capital
    const colGeo = makeLatheProfile([
        [0, 0], [0.115, 0], [0.115, 0.08], [0.095, 0.14],
        [0.082, 0.22], [0.078, L.bodyH - 0.24], [0.092, L.bodyH - 0.14],
        [0.122, L.bodyH - 0.05], [0.122, L.bodyH], [0, L.bodyH]
    ], 12);
    const cornerCol = markNamedPart(makeMesh('corner_engaged_column', colGeo, matTrim));
    cornerCol.position.set(-0.575, 0, -0.575);
    animGroup.add(cornerCol);
    colGeo.dispose();

    const colRingGeo = makeRoundedBox(0.19, 0.065, 0.19, 0.014, 1, L.smooth);
    const colRingMid = makeMesh('corner_column_band', colRingGeo, matIron);
    colRingMid.position.set(-0.575, L.dadoH + (L.bodyH - L.dadoH) * 0.48, -0.575);
    colRingMid.rotation.y = Math.PI * 0.25;
    animGroup.add(colRingMid);
    colRingGeo.dispose();

    // --- 2. Wing A (Back X-Wing: x in [-0.580, +1.000], z centered at -0.79) ---
    const wingAShaft = markNamedPart(makeMesh(
        'wall_wing_a_shaft',
        makeRoundedBox(L.wingLen, L.bodyH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    wingAShaft.position.set(L.wingCenter, L.bodyH * 0.5, L.pillarCenter);
    animGroup.add(wingAShaft);

    const wingADado = markNamedPart(makeMesh(
        'wall_wing_a_dado',
        makeRoundedBox(L.wingLen - 0.008, L.dadoH, L.wallD + 0.044, 0.012, 1, L.smooth),
        matTrim
    ));
    wingADado.position.set(L.wingCenter, L.dadoH * 0.5, L.pillarCenter);
    animGroup.add(wingADado);

    const wingACornice = markNamedPart(makeMesh(
        'wall_wing_a_cornice',
        makeRoundedBox(L.wingLen - 0.008, L.corniceH, L.wallD + 0.068, 0.014, 1, L.smooth),
        matTrim
    ));
    wingACornice.position.set(L.wingCenter, L.wallH - L.corniceH * 0.5, L.pillarCenter);
    animGroup.add(wingACornice);

    // --- 3. Wing B (Left Z-Wing: z in [-0.580, +1.000], x centered at -0.79) ---
    const wingBShaft = markNamedPart(makeMesh(
        'wall_wing_b_shaft',
        makeRoundedBox(L.wallD, L.bodyH, L.wingLen, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['z'] }),
        matStone
    ));
    wingBShaft.position.set(L.pillarCenter, L.bodyH * 0.5, L.wingCenter);
    animGroup.add(wingBShaft);

    const wingBDado = markNamedPart(makeMesh(
        'wall_wing_b_dado',
        makeRoundedBox(L.wallD + 0.044, L.dadoH, L.wingLen - 0.008, 0.012, 1, L.smooth),
        matTrim
    ));
    wingBDado.position.set(L.pillarCenter, L.dadoH * 0.5, L.wingCenter);
    animGroup.add(wingBDado);

    const wingBCornice = markNamedPart(makeMesh(
        'wall_wing_b_cornice',
        makeRoundedBox(L.wallD + 0.068, L.corniceH, L.wingLen - 0.008, 0.014, 1, L.smooth),
        matTrim
    ));
    wingBCornice.position.set(L.pillarCenter, L.wallH - L.corniceH * 0.5, L.wingCenter);
    animGroup.add(wingBCornice);

    // --- 4. Interior Recessed Alcoves, Keystones & Iron Grates on Both Wings ---
    const keystonePts = [[-0.095, 0.11], [0.095, 0.11], [0.065, -0.11], [-0.065, -0.11]];
    const keystoneGeoZ = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.11, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const keystoneGeoX = bakeConvexEdgeHighlight(makeBeveledExtrude(keystonePts, 0.11, 0.010, { axis: 'x', cornerRadius: 0.010 }));

    // Wing A Alcove (+Z interior face of Wing A at z = -0.62)
    const alcoveA = markNamedPart(makeMesh(
        'wing_a_alcove_panel',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.085, 0.095, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    alcoveA.position.set(0.24, L.alcoveY, -0.585);
    animGroup.add(alcoveA);

    const sillA = makeMesh('wing_a_alcove_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.09, 0.075, 0.17, 0.012, 1, L.smooth)), matAshlar);
    sillA.position.set(0.24, L.alcoveY - L.alcoveH * 0.5 - 0.025, -0.565);
    animGroup.add(sillA);

    const keyA = makeMesh('wing_a_alcove_keystone', keystoneGeoZ, matAshlar);
    keyA.position.set(0.24, L.alcoveY + L.alcoveH * 0.5 + 0.03, -0.565);
    animGroup.add(keyA);

    // Wing B Alcove (+X interior face of Wing B at x = -0.62)
    const alcoveB = markNamedPart(makeMesh(
        'wing_b_alcove_panel',
        makeRecessedPanel(L.alcoveD, L.alcoveH, L.alcoveW, 0.085, 0.095, 0.010, { upAxis: '+x' }),
        matTrim
    ));
    alcoveB.position.set(-0.585, L.alcoveY, 0.24);
    animGroup.add(alcoveB);

    const sillB = makeMesh('wing_b_alcove_sill', bakeConvexEdgeHighlight(makeRoundedBox(0.17, 0.075, L.alcoveW + 0.09, 0.012, 1, L.smooth)), matAshlar);
    sillB.position.set(-0.565, L.alcoveY - L.alcoveH * 0.5 - 0.025, 0.24);
    animGroup.add(sillB);

    const keyB = makeMesh('wing_b_alcove_keystone', keystoneGeoX, matAshlar);
    keyB.position.set(-0.565, L.alcoveY + L.alcoveH * 0.5 + 0.03, 0.24);
    animGroup.add(keyB);

    keystoneGeoZ.dispose();
    keystoneGeoX.dispose();

    // Wrought-iron vertical grate bars & horizontal crossbars inside both alcoves
    const barVGeo = new THREE.CylinderGeometry(0.014, 0.014, L.alcoveH - 0.14, 8);
    const barHGeoA = new THREE.CylinderGeometry(0.013, 0.013, L.alcoveW - 0.14, 8);
    for (const [idx, off] of [-0.21, 0, 0.21].entries()) {
        const barA = makeMesh(`wing_a_grate_v_${idx + 1}`, barVGeo, matIron);
        barA.position.set(0.24 + off, L.alcoveY, -0.575);
        animGroup.add(barA);

        const barB = makeMesh(`wing_b_grate_v_${idx + 1}`, barVGeo, matIron);
        barB.position.set(-0.575, L.alcoveY, 0.24 + off);
        animGroup.add(barB);
    }
    for (const [idx, yOff] of [-0.24, 0.24].entries()) {
        const crossA = makeMesh(`wing_a_grate_h_${idx + 1}`, barHGeoA, matIron);
        crossA.rotation.z = Math.PI * 0.5;
        crossA.position.set(0.24, L.alcoveY + yOff, -0.562);
        animGroup.add(crossA);

        const crossB = makeMesh(`wing_b_grate_h_${idx + 1}`, barHGeoA, matIron);
        crossB.rotation.x = Math.PI * 0.5;
        crossB.position.set(-0.562, L.alcoveY + yOff, 0.24);
        animGroup.add(crossB);
    }
    barVGeo.dispose();
    barHGeoA.dispose();

    // --- 5. Anti-Tiling Ashlar Stones & Exterior Corner Quoins (Back-3/4 & Front-3/4 Polish) ---
    const quoinGeoA = makeRoundedBox(0.18, 0.19, 0.026, 0.008, 1, L.smooth);
    const quoinGeoB = makeRoundedBox(0.026, 0.19, 0.18, 0.008, 1, L.smooth);
    const quoinRows = [0.68, 1.12, 1.56, 2.00, 2.40];
    for (let i = 0; i < quoinRows.length; i++) {
        const qy = quoinRows[i];
        if (qy > L.bodyH - 0.16) continue;
        const alt = (i % 2 === 0);
        const qz = makeMesh(`corner_quoin_back_${i + 1}`, quoinGeoA, matAshlar);
        qz.position.set(alt ? -0.88 : -0.82, qy, -0.985);
        qz.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(qz);

        const qx = makeMesh(`corner_quoin_side_${i + 1}`, quoinGeoB, matAshlar);
        qx.position.set(-0.985, qy, alt ? -0.82 : -0.88);
        qx.rotation.x = (rand() - 0.5) * 0.03;
        animGroup.add(qx);
    }
    quoinGeoA.dispose();
    quoinGeoB.dispose();

    // Exterior stepped buttress ribs on back faces (strictly inside x/z >= -0.996)
    const buttressAGeo = makeRoundedBox(0.22, L.bodyH * 0.72, 0.034, 0.010, 1, L.smooth);
    const buttressA = markNamedPart(makeMesh('wing_a_back_buttress', buttressAGeo, matTrim));
    buttressA.position.set(0.24, L.bodyH * 0.36, -0.976);
    animGroup.add(buttressA);
    buttressAGeo.dispose();

    const buttressBGeo = makeRoundedBox(0.034, L.bodyH * 0.72, 0.22, 0.010, 1, L.smooth);
    const buttressB = markNamedPart(makeMesh('wing_b_back_buttress', buttressBGeo, matTrim));
    buttressB.position.set(-0.976, L.bodyH * 0.36, 0.24);
    animGroup.add(buttressB);
    buttressBGeo.dispose();

    // Deterministic protruding ashlar relief blocks (interior & exterior, inboard of mating edges)
    const ashlarGeoX = makeRoundedBox(0.24, 0.13, 0.022, 0.007, 1, L.smooth);
    const ashlarGeoZ = makeRoundedBox(0.022, 0.13, 0.24, 0.007, 1, L.smooth);
    const ashlarSpotsA = [[-0.36, 0.88, -0.616], [0.78, 1.12, -0.616], [0.76, 2.08, -0.616], [-0.30, 1.94, -0.964], [0.72, 1.54, -0.964]];
    const ashlarSpotsB = [[-0.616, 1.02, -0.34], [-0.616, 1.76, 0.78], [-0.616, 0.78, 0.76], [-0.964, 1.88, -0.28], [-0.964, 1.32, 0.74]];
    for (let i = 0; i < ashlarSpotsA.length; i++) {
        const [ax, ay, az] = ashlarSpotsA[i];
        if (ay < L.bodyH - 0.12) {
            const blk = makeMesh(`wing_a_ashlar_${i + 1}`, ashlarGeoX, matAshlar);
            blk.position.set(ax, ay, az);
            blk.rotation.z = (rand() - 0.5) * 0.04;
            animGroup.add(blk);
        }
    }
    for (let i = 0; i < ashlarSpotsB.length; i++) {
        const [bx, by, bz] = ashlarSpotsB[i];
        if (by < L.bodyH - 0.12) {
            const blk = makeMesh(`wing_b_ashlar_${i + 1}`, ashlarGeoZ, matAshlar);
            blk.position.set(bx, by, bz);
            blk.rotation.x = (rand() - 0.5) * 0.04;
            animGroup.add(blk);
        }
    }
    ashlarGeoX.dispose();
    ashlarGeoZ.dispose();

    // --- 6. Top Trim Style (Structure Knob: crenellated | molded_cornice | iron_spiked) ---
    if (topTrimStyle === 'crenellated') {
        const cornerMerlon = markNamedPart(makeMesh(
            'top_corner_merlon',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36, L.crenelH + 0.05, 0.36, 0.016, 1, L.smooth)),
            matAshlar
        ));
        cornerMerlon.position.set(-0.78, L.wallH + (L.crenelH + 0.05) * 0.5, -0.78);
        animGroup.add(cornerMerlon);

        const merlonAGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34, L.crenelH, 0.32, 0.014, 1, L.smooth));
        const merlonBGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32, L.crenelH, 0.34, 0.014, 1, L.smooth));
        for (const [idx, pos] of [-0.14, 0.42, 0.80].entries()) {
            const mA = makeMesh(`top_merlon_a_${idx + 1}`, merlonAGeo, matAshlar);
            mA.position.set(pos, L.wallH + L.crenelH * 0.5, L.pillarCenter);
            animGroup.add(mA);

            const mB = makeMesh(`top_merlon_b_${idx + 1}`, merlonBGeo, matAshlar);
            mB.position.set(L.pillarCenter, L.wallH + L.crenelH * 0.5, pos);
            animGroup.add(mB);
        }
        merlonAGeo.dispose();
        merlonBGeo.dispose();
    } else if (topTrimStyle === 'molded_cornice') {
        const capCorner = markNamedPart(makeMesh(
            'top_molded_corner_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.11, 0.38, 0.018, 1, L.smooth, 0.78)),
            matAshlar
        ));
        capCorner.position.set(-0.77, L.wallH + 0.055, -0.77);
        animGroup.add(capCorner);

        const capA = makeMesh('top_molded_cap_a', makeRoundedBox(1.50, 0.08, 0.34, 0.014, 1, L.smooth, 0.86), matAshlar);
        capA.position.set(0.22, L.wallH + 0.04, L.pillarCenter);
        animGroup.add(capA);

        const capB = makeMesh('top_molded_cap_b', makeRoundedBox(0.34, 0.08, 1.50, 0.014, 1, L.smooth, 0.86), matAshlar);
        capB.position.set(L.pillarCenter, L.wallH + 0.04, 0.22);
        animGroup.add(capB);
    } else if (topTrimStyle === 'iron_spiked') {
        const railA = markNamedPart(makeMesh('top_iron_rail_a', makeRoundedBox(1.54, 0.04, 0.045, 0.008, 1, 2.6), matIron));
        railA.position.set(0.21, L.wallH + 0.06, L.pillarCenter);
        animGroup.add(railA);

        const railB = markNamedPart(makeMesh('top_iron_rail_b', makeRoundedBox(0.045, 0.04, 1.54, 0.008, 1, 2.6), matIron));
        railB.position.set(L.pillarCenter, L.wallH + 0.06, 0.21);
        animGroup.add(railB);

        const finialCorner = makeMesh('top_iron_corner_finial', makeLatheProfile([
            [0, 0], [0.06, 0], [0.048, 0.06], [0.028, 0.14], [0.042, 0.20], [0.0, 0.32]
        ], 8), matIron);
        finialCorner.position.set(L.pillarCenter, L.wallH, L.pillarCenter);
        animGroup.add(finialCorner);

        const spikeGeo = makeLatheProfile([
            [0, 0], [0.022, 0], [0.018, 0.10], [0.028, 0.14], [0.0, 0.24]
        ], 6);
        for (const [idx, sPos] of [-0.36, -0.04, 0.28, 0.60, 0.88].entries()) {
            const spA = makeMesh(`top_iron_spike_a_${idx + 1}`, spikeGeo, matIron);
            spA.position.set(sPos, L.wallH, L.pillarCenter);
            animGroup.add(spA);

            const spB = makeMesh(`top_iron_spike_b_${idx + 1}`, spikeGeo, matIron);
            spB.position.set(L.pillarCenter, L.wallH, sPos);
            animGroup.add(spB);
        }
        spikeGeo.dispose();
    }

    // --- 7. Optional Corner Iron Wall Brazier (Structure Knob: hasBrazier) ---
    if (hasBrazier) {
        const brazierY = Math.min(L.bodyH - 0.68, 1.82);
        const brazierGroup = new THREE.Group();
        brazierGroup.name = 'corner_brazier_assembly';
        brazierGroup.position.set(-0.52, brazierY, -0.52);
        brazierGroup.rotation.y = Math.PI * 0.25;
        animGroup.add(brazierGroup);

        const backplate = markNamedPart(makeMesh('brazier_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.24, 0.036, 0.010, 1, 2.6)), matIron));
        backplate.position.set(0, -0.06, 0.0);
        brazierGroup.add(backplate);

        const armGeo = makeTaperedTube(
            [[0, -0.14, 0.01], [0, -0.08, 0.10], [0, -0.01, 0.17], [0, 0.04, 0.21]],
            [0.020, 0.018, 0.016, 0.018], 10, 6
        );
        const armMesh = makeMesh('brazier_scroll_bracket', armGeo, matIron);
        brazierGroup.add(armMesh);
        armGeo.dispose();

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.055, 0.01], [0.105, 0.07], [0.125, 0.14], [0.110, 0.15], [0.088, 0.08], [0, 0.06]
        ], 10);
        const bowlMesh = markNamedPart(makeMesh('brazier_iron_bowl', bowlGeo, matIron));
        bowlMesh.position.set(0, 0.02, 0.21);
        brazierGroup.add(bowlMesh);
        bowlGeo.dispose();

        const rimRing = makeMesh('brazier_brass_rim', new THREE.TorusGeometry(0.118, 0.012, 6, 12), matBrass);
        rimRing.rotation.x = Math.PI * 0.5;
        rimRing.position.set(0, 0.16, 0.21);
        brazierGroup.add(rimRing);

        const flameMain = markNamedPart(makeMesh('brazier_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.075, 0)), matFlame, false));
        flameMain.scale.set(0.85, 1.55, 0.85);
        flameMain.position.set(0, 0.23, 0.21);
        brazierGroup.add(flameMain);

        const flameSide = makeMesh('brazier_flame_lick', makeFaceted(new THREE.OctahedronGeometry(0.048, 0)), matFlame, false);
        flameSide.scale.set(0.8, 1.4, 0.8);
        flameSide.position.set(0.032, 0.20, 0.22);
        flameSide.rotation.z = -0.25;
        brazierGroup.add(flameSide);
    }

    // --- 8. Optional Heraldic Wall Crest & Hanging Iron Shackle Chain (Structure Knob: hasChainAndCrest) ---
    if (hasChainAndCrest) {
        // Heraldic crest plaque mounted on Wing A upper-right pier
        const crestBoard = markNamedPart(makeMesh(
            'wing_a_crest_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.34, 0.034, 0.012, 1, 2.5)),
            matWood
        ));
        crestBoard.position.set(0.80, Math.min(L.bodyH - 0.58, 1.66), -0.605);
        animGroup.add(crestBoard);

        const crestStudGeo = new THREE.SphereGeometry(0.014, 6, 6);
        for (const [idx, sx, sy] of [[1, -0.10, 0.13], [2, 0.10, 0.13], [3, -0.10, -0.13], [4, 0.10, -0.13]]) {
            const stud = makeMesh(`crest_brass_stud_${idx}`, crestStudGeo, matBrass);
            stud.position.set(0.80 + sx, crestBoard.position.y + sy, -0.586);
            animGroup.add(stud);
        }
        crestStudGeo.dispose();

        mountSurfaceDecal('wing_a_crest_decal', crestBoard, matCrestDecal, [0.22, 0.26], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Forged iron shackle anchor & hanging chain on Wing B pier
        const shacklePlate = markNamedPart(makeMesh('wing_b_shackle_plate', makeRoundedBox(0.032, 0.14, 0.14, 0.010, 1, 2.6), matIron));
        shacklePlate.position.set(-0.606, 1.42, 0.80);
        animGroup.add(shacklePlate);

        const linkGeo = new THREE.TorusGeometry(0.036, 0.010, 6, 10);
        for (let i = 0; i < 5; i++) {
            const link = makeMesh(`wing_b_chain_link_${i + 1}`, linkGeo, matIron);
            link.position.set(-0.575, 1.38 - i * 0.058, 0.80);
            link.rotation.y = (i % 2 === 0) ? 0 : Math.PI * 0.5;
            animGroup.add(link);
        }
        linkGeo.dispose();
    }

    // --- 9. Sockets & L-Shaped Analytical Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.50, Math.min(L.bodyH - 0.65, 1.75), -0.50], [0, Math.PI * 0.25, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_corner_wing_a',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, L.pillarCenter],
        halfExtents: [L.gridHalf, L.wallH * 0.5, L.pillarW * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_corner_wing_b',
        type: 'box',
        parentNode: animGroup,
        center: [L.pillarCenter, L.wallH * 0.5, L.wingCenter],
        halfExtents: [L.pillarW * 0.5, L.wallH * 0.5, L.wingLen * 0.5],
        layer: 'architecture'
    });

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