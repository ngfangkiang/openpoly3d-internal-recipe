// Asset: modular_crystal_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | 2.000m Grid-Locked Crystal Wall
// 3-Tier Basalt & Faceted Crystal Geode Facade with Recessed Alcove & Runic Trim

export const meta = {
    id: 'modular_crystal_wall',
    name: 'Modular Crystal Wall',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'arcane_luminescence'],
    sceneTags: ['crystal', 'wall', 'modular', 'dungeon', 'cave', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_geode', options: ['amethyst_geode', 'azure_quartz', 'emerald_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        crystalDensity: { type: 'select', group: 'structure', default: 'abundant', options: ['sparse', 'abundant', 'cathedral'] },
        topTrimStyle: { type: 'select', group: 'structure', default: 'crown_spires', options: ['flat_ledge', 'crown_spires', 'runic_arch'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Amethyst Geode Wall', values: { colorway: 'amethyst_geode', accentColor: '', wallHeight: 3.0, crystalDensity: 'abundant', topTrimStyle: 'crown_spires', nightMode: false } },
        compact_min: { label: 'Low Sparse Ledge', values: { colorway: 'amethyst_geode', accentColor: '', wallHeight: 2.6, crystalDensity: 'sparse', topTrimStyle: 'flat_ledge', nightMode: false } },
        grand_max: { label: 'Tall Azure Cathedral', values: { colorway: 'azure_quartz', accentColor: '', wallHeight: 3.4, crystalDensity: 'cathedral', topTrimStyle: 'runic_arch', nightMode: false } },
        night_or_state: { label: 'Glowing Geode Night', values: { colorway: 'amethyst_geode', accentColor: '#FF3B6B', wallHeight: 3.0, crystalDensity: 'cathedral', topTrimStyle: 'crown_spires', nightMode: true } },
        alt_silhouette: { label: 'Emerald Runic Arch', values: { colorway: 'emerald_citadel', accentColor: '#00E5FF', wallHeight: 3.2, crystalDensity: 'abundant', topTrimStyle: 'runic_arch', nightMode: false } }
    },
    relatedAssets: ['modular_crystal_arch', 'modular_crystal_pillar', 'crystal_energy_conduit', 'arcane_geode_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_geode', 'azure_quartz', 'emerald_citadel'], 'amethyst_geode');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const crystalDensity = pick(options.crystalDensity, ['sparse', 'abundant', 'cathedral'], 'abundant');
    const topTrimStyle = pick(options.topTrimStyle, ['flat_ledge', 'crown_spires', 'runic_arch'], 'crown_spires');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, crystalDensity, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_geode: { stone: '#4E5463', trim: '#393E4B', metal: '#C99A49', crystal: '#7C4DFF', core: '#E040FB', rune: '#D580FF' },
        azure_quartz: { stone: '#546270', trim: '#3A4652', metal: '#B8C4D0', crystal: '#2F80ED', core: '#00E5FF', rune: '#8FD3F4' },
        emerald_citadel: { stone: '#4C5C56', trim: '#34413C', metal: '#D4A24C', crystal: '#27AE60', core: '#00E676', rune: '#76FF03' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_geode;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.52,
        corniceH: 0.24,
        alcoveW: 1.14,
        alcoveH: Math.max(1.42, wallHeight - 1.18),
        alcoveD: 0.14,
        alcoveRecess: 0.10,
        pilasterW: 0.22,
        pilasterX: 0.84,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matStone = makeMat('mat_crystal_wall_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_crystal_wall_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.05,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: 'subtle'
    });
    const matMetal = makeMat('mat_crystal_wall_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal'
    });
    const matCrystal = makeMat('mat_crystal_body', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18,
        clearcoat: 0.65, clearcoatRoughness: 0.10,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.04,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 0.14
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.08,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_crystal_rune_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'elven_filigree', {
            bgColor: '#252933', primaryColor: pal.metal, accentColor: coreHex, transparentBg: true
        });
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.16);
        ctx.lineTo(w * 0.76, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.84);
        ctx.lineTo(w * 0.24, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('AETHER', w * 0.5, h * 0.53, w * 0.42);
    }, {
        size: 512, roughness: 0.36, metalness: 0.22,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_geode;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_crystal_wall_stone) matByName.mat_crystal_wall_stone.color.set(p.stone);
        if (matByName.mat_crystal_wall_trim) matByName.mat_crystal_wall_trim.color.set(p.trim);
        if (matByName.mat_crystal_wall_metal) matByName.mat_crystal_wall_metal.color.set(p.metal);
        if (matByName.mat_crystal_body) {
            matByName.mat_crystal_body.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_body, p.crystal, 0.04);
            setNightEmissive(matByName.mat_crystal_body, p.crystal, 0.14);
        }
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(cHex);
            setDayEmissive(matByName.mat_crystal_core, cHex, 0.32);
            setNightEmissive(matByName.mat_crystal_core, cHex, 1.55);
        }
        if (matByName.mat_crystal_rune_decal) {
            setDayEmissive(matByName.mat_crystal_rune_decal, cHex, 0.18);
            setNightEmissive(matByName.mat_crystal_rune_decal, cHex, 1.15);
        }
    });

    // 1. Primary 3-Tier Seamless 2.000m Wall Body (Flat X Mating Faces)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.05, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const coreH = L.wallH - L.dadoH - L.corniceH;
    const coreMesh = markNamedPart(makeMesh(
        'wall_core_main',
        makeRoundedBox(L.wallW, coreH, L.wallD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    coreMesh.position.set(0, L.dadoH + coreH * 0.5, 0);
    animGroup.add(coreMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice_cap',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.07, 0.016, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // 2. Flanking Pilasters, Caps & Brass Trim Bands (Inset strictly |x| <= 0.99m)
    const pilasterH = coreH - 0.02;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.06, 0.016, 2, L.smooth));
    const pilCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.11, L.wallD + 0.09, 0.014, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(sgn * L.pilasterX, L.dadoH + pilasterH * 0.5 + 0.01, 0);
        animGroup.add(pil);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, pilCapGeo, matMetal);
        cap.position.set(sgn * L.pilasterX, L.wallH - L.corniceH - 0.055, 0);
        animGroup.add(cap);
    }
    pilasterGeo.dispose();
    pilCapGeo.dispose();

    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.042, L.wallD + 0.08, 0.008, 1, 2.5));
    const bandBot = markNamedPart(makeMesh('wall_metal_band_bot', bandGeo, matMetal));
    bandBot.position.set(0, L.dadoH + 0.016, 0);
    const bandTop = markNamedPart(makeMesh('wall_metal_band_top', bandGeo, matMetal));
    bandTop.position.set(0, L.wallH - L.corniceH - 0.016, 0);
    animGroup.add(bandBot, bandTop);
    bandGeo.dispose();

    // 3. Front Recessed Geode Alcove (Back plane strictly proud of core wall outer Z = 0.17m)
    const alcoveCenterY = L.dadoH + coreH * 0.5;
    const alcoveCenterZ = L.wallD * 0.5 + 0.04;
    const alcoveFrame = markNamedPart(makeMesh(
        'wall_alcove_frame',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.085, L.alcoveRecess, 0.012),
        matTrim
    ));
    alcoveFrame.position.set(0, alcoveCenterY, alcoveCenterZ);
    animGroup.add(alcoveFrame);

    const alcoveSill = makeMesh('wall_alcove_sill', bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.10, 0.09, 0.18, 0.014, 1, L.smooth)), matTrim);
    alcoveSill.position.set(0, alcoveCenterY - L.alcoveH * 0.5 - 0.035, alcoveCenterZ + 0.015);
    const alcoveLintel = makeMesh('wall_alcove_lintel', bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.10, 0.10, 0.18, 0.014, 1, L.smooth)), matTrim);
    alcoveLintel.position.set(0, alcoveCenterY + L.alcoveH * 0.5 + 0.04, alcoveCenterZ + 0.015);
    animGroup.add(alcoveSill, alcoveLintel);

    // 4. Front Dado Rune Plaque & Surface Decal
    const plaqueFront = markNamedPart(makeMesh('wall_rune_plaque_front', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.30, 0.045, 0.010, 1, 2.5)), matMetal));
    plaqueFront.position.set(0, L.dadoH * 0.5, L.wallD * 0.5 + 0.038);
    animGroup.add(plaqueFront);
    mountSurfaceDecal('wall_rune_decal_front', plaqueFront, matRuneDecal, [0.36, 0.24], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Back-3/4 Architectural Polish (Stepped Buttresses, Rear Conduit Panel & Ashlar Relief)
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, coreH - 0.06, 0.09, 0.014, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const buttress = markNamedPart(makeMesh(`wall_rear_buttress_${tag}`, buttressGeo, matTrim));
        buttress.position.set(sgn * 0.58, alcoveCenterY, -L.wallD * 0.5 - 0.035);
        animGroup.add(buttress);
    }
    buttressGeo.dispose();

    const rearPanel = markNamedPart(makeMesh(
        'wall_rear_panel',
        makeRecessedPanel(0.92, L.alcoveH * 0.78, 0.10, 0.07, 0.06, 0.010, { upAxis: '-z' }),
        matTrim
    ));
    rearPanel.position.set(0, alcoveCenterY, -L.wallD * 0.5 - 0.025);
    animGroup.add(rearPanel);

    const ashlarSpecs = [
        [-0.66, L.dadoH + coreH * 0.26, L.wallD * 0.5 + 0.012],
        [0.66, L.dadoH + coreH * 0.72, L.wallD * 0.5 + 0.012],
        [-0.78, L.dadoH + coreH * 0.62, -L.wallD * 0.5 - 0.012],
        [0.78, L.dadoH + coreH * 0.34, -L.wallD * 0.5 - 0.012]
    ];
    const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.024, 0.008, 1, 2.4);
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const blk = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
        blk.position.set(ashlarSpecs[i][0], ashlarSpecs[i][1], ashlarSpecs[i][2]);
        blk.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(blk);
    }
    ashlarGeo.dispose();

    const rivetGeo = new THREE.CylinderGeometry(0.020, 0.024, 0.022, 6);
    const rivetCoords = [
        [-0.84, L.dadoH + 0.016, L.wallD * 0.5 + 0.042],
        [0.84, L.dadoH + 0.016, L.wallD * 0.5 + 0.042],
        [-0.84, L.wallH - L.corniceH - 0.016, L.wallD * 0.5 + 0.042],
        [0.84, L.wallH - L.corniceH - 0.016, L.wallD * 0.5 + 0.042]
    ];
    for (let i = 0; i < rivetCoords.length; i++) {
        const riv = makeMesh(`wall_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.rotation.x = Math.PI * 0.5;
        riv.position.set(rivetCoords[i][0], rivetCoords[i][1], rivetCoords[i][2]);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // 6. Faceted Hexagonal Crystal Clusters (Density-Driven Structure Knob)
    const makeCrystalSpire = (rBase, rMid, height) => {
        const raw = makeLatheProfile([[0, 0], [rBase, 0.015], [rMid, height * 0.72], [0, height]], 6);
        return bakeConvexEdgeHighlight(makeFaceted(raw), 0.14);
    };

    const alcoveBackZ = alcoveCenterZ + L.alcoveD * 0.5 - L.alcoveRecess;
    const alcoveBotY = alcoveCenterY - L.alcoveH * 0.5 + 0.06;

    const addCrystalCluster = (prefix, specs, mat) => {
        for (let i = 0; i < specs.length; i++) {
            const [x, y, z, rBase, rMid, h, rx, ry, rz] = specs[i];
            const cGeo = makeCrystalSpire(rBase, rMid, h);
            const cMesh = makeMesh(`${prefix}_${i + 1}`, cGeo, mat);
            cMesh.position.set(x, y, z);
            cMesh.rotation.set(rx, ry, rz);
            animGroup.add(cMesh);
            cGeo.dispose();
        }
    };

    // Base sparse alcove crystals (always present, embedded into alcove sill/back)
    const heroBaseSpecs = [
        [0.0, alcoveBotY - 0.02, alcoveBackZ + 0.03, 0.11, 0.13, 0.72, 0.14, 0.22, 0.02],
        [-0.22, alcoveBotY - 0.02, alcoveBackZ + 0.02, 0.085, 0.095, 0.52, 0.18, -0.35, 0.24],
        [0.24, alcoveBotY - 0.02, alcoveBackZ + 0.02, 0.088, 0.10, 0.56, 0.16, 0.45, -0.22],
        [-0.36, alcoveCenterY + 0.12, alcoveBackZ - 0.01, 0.065, 0.072, 0.38, 0.52, -0.20, 0.34],
        [0.35, alcoveCenterY + 0.20, alcoveBackZ - 0.01, 0.062, 0.070, 0.36, 0.48, 0.30, -0.30]
    ];
    addCrystalCluster('crystal_hero', heroBaseSpecs, matCrystal);

    // Localized Glowing Core Shards (<= 10% surface area emissive budget)
    const coreShardSpecs = [
        [0.0, alcoveBotY + 0.06, alcoveBackZ + 0.09, 0.048, 0.056, 0.42, 0.24, 0.15, -0.06],
        [-0.12, alcoveBotY + 0.02, alcoveBackZ + 0.08, 0.036, 0.042, 0.28, 0.28, -0.40, 0.18]
    ];
    addCrystalCluster('crystal_core', coreShardSpecs, matCore);

    // Rear crystal veins
    const rearBaseSpecs = [
        [-0.22, alcoveCenterY - 0.24, -L.wallD * 0.5 - 0.03, 0.068, 0.078, 0.38, -0.45, 0.20, 0.18],
        [0.24, alcoveCenterY + 0.14, -L.wallD * 0.5 - 0.03, 0.064, 0.074, 0.34, -0.50, -0.25, -0.22]
    ];
    addCrystalCluster('crystal_rear', rearBaseSpecs, matCrystal);

    if (crystalDensity === 'abundant' || crystalDensity === 'cathedral') {
        const abundantFrontSpecs = [
            [-0.14, alcoveCenterY + 0.30, alcoveBackZ + 0.01, 0.072, 0.082, 0.46, 0.34, 0.12, 0.14],
            [0.16, alcoveCenterY + 0.26, alcoveBackZ + 0.01, 0.070, 0.080, 0.44, 0.32, -0.18, -0.16],
            [-0.68, L.dadoH - 0.04, L.wallD * 0.5 + 0.01, 0.072, 0.082, 0.36, 0.36, 0.22, 0.22],
            [0.68, L.dadoH - 0.04, L.wallD * 0.5 + 0.01, 0.070, 0.080, 0.34, 0.34, -0.25, -0.20]
        ];
        addCrystalCluster('crystal_abundant_f', abundantFrontSpecs, matCrystal);

        const abundantRearSpecs = [
            [0.0, alcoveCenterY - 0.06, -L.wallD * 0.5 - 0.02, 0.074, 0.084, 0.42, -0.38, 0.10, 0.05],
            [-0.68, L.dadoH - 0.04, -L.wallD * 0.5 - 0.01, 0.062, 0.070, 0.30, -0.38, -0.20, 0.22]
        ];
        addCrystalCluster('crystal_abundant_r', abundantRearSpecs, matCrystal);
    }

    if (crystalDensity === 'cathedral') {
        const cathedralSpecs = [
            [-0.38, alcoveBotY - 0.02, alcoveBackZ + 0.02, 0.076, 0.088, 0.60, 0.22, -0.25, 0.18],
            [0.38, alcoveBotY - 0.02, alcoveBackZ + 0.02, 0.076, 0.088, 0.62, 0.20, 0.28, -0.18],
            [0.0, alcoveCenterY + 0.42, alcoveBackZ + 0.02, 0.082, 0.092, 0.54, 0.26, 0.08, 0.0],
            [-0.72, L.dadoH + coreH * 0.52, L.wallD * 0.5 + 0.02, 0.066, 0.076, 0.42, 0.42, 0.18, 0.24],
            [0.72, L.dadoH + coreH * 0.56, L.wallD * 0.5 + 0.02, 0.066, 0.076, 0.40, 0.40, -0.22, -0.24]
        ];
        addCrystalCluster('crystal_cathedral', cathedralSpecs, matCrystal);

        const catCoreSpecs = [
            [0.14, alcoveBotY + 0.04, alcoveBackZ + 0.08, 0.036, 0.042, 0.30, 0.26, 0.35, -0.16]
        ];
        addCrystalCluster('crystal_cathedral_core', catCoreSpecs, matCore);
    }

    // 7. Top Trim Style (Structure Knob — all caps strictly inset |x| <= 0.98m)
    const copingMesh = markNamedPart(makeMesh(
        'wall_top_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.07, L.wallD + 0.02, 0.012, 1, L.smooth)),
        matStone
    ));
    copingMesh.position.set(0, L.wallH + 0.025, 0);
    animGroup.add(copingMesh);

    if (topTrimStyle === 'flat_ledge') {
        const topRail = markNamedPart(makeMesh('wall_top_rail', bakeConvexEdgeHighlight(makeRoundedBox(1.86, 0.045, 0.09, 0.008, 1, 2.5)), matMetal));
        topRail.position.set(0, L.wallH + 0.075, 0);
        animGroup.add(topRail);
    } else if (topTrimStyle === 'crown_spires') {
        const crownSocketGeo = makeRoundedBox(0.18, 0.07, 0.18, 0.010, 1, 2.5);
        const crownPositions = [-0.66, 0.0, 0.66];
        for (let i = 0; i < crownPositions.length; i++) {
            const cx = crownPositions[i];
            const sock = makeMesh(`wall_crown_socket_${i + 1}`, crownSocketGeo, matMetal);
            sock.position.set(cx, L.wallH + 0.075, 0);
            animGroup.add(sock);
        }
        crownSocketGeo.dispose();

        const crownSpireSpecs = [
            [0.0, L.wallH + 0.06, 0.0, 0.082, 0.094, 0.46, 0.0, 0.25, 0.0],
            [-0.66, L.wallH + 0.06, 0.0, 0.068, 0.076, 0.34, 0.04, -0.30, 0.12],
            [0.66, L.wallH + 0.06, 0.0, 0.068, 0.076, 0.34, 0.04, 0.30, -0.12]
        ];
        addCrystalCluster('crystal_crown_spire', crownSpireSpecs, matCrystal);
    } else {
        const archPts = [
            [-0.78, 0.0], [-0.78, 0.16], [-0.46, 0.34], [0.0, 0.44],
            [0.46, 0.34], [0.78, 0.16], [0.78, 0.0]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.wallD - 0.04, 0.014, { axis: 'z', cornerRadius: 0.016 }));
        const archCrest = markNamedPart(makeMesh('wall_runic_arch_crest', archGeo, matTrim));
        archCrest.position.set(0, L.wallH + 0.04, 0);
        animGroup.add(archCrest);
        archGeo.dispose();

        const keystone = markNamedPart(makeMesh('wall_runic_keystone', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, L.wallD + 0.02, 0.012, 1, 2.5)), matMetal));
        keystone.position.set(0, L.wallH + 0.34, 0);
        animGroup.add(keystone);

        const finialSpecs = [
            [0.0, L.wallH + 0.40, 0.0, 0.052, 0.060, 0.28, 0.0, 0.15, 0.0],
            [-0.68, L.wallH + 0.16, 0.0, 0.048, 0.056, 0.24, 0.0, -0.20, 0.10],
            [0.68, L.wallH + 0.16, 0.0, 0.048, 0.056, 0.24, 0.0, 0.20, -0.10]
        ];
        addCrystalCluster('crystal_arch_finial', finialSpecs, matCore);
    }

    // 8. Standard 2m Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH * 0.56, L.wallD * 0.5 + 0.12], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_crystal_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}