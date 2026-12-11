// Asset: modular_crystal_wall | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m seamless modular basalt & faceted crystal geode wall tile (Dado-Shaft-Cornice).
// Rig: static_diorama with zeroed core_pivot energy node, snap_left/snap_right sockets, 4-view detail.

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
    affordances: ['modular_2m_snap', 'tiling_wall', 'emissive_crystal_vein'],
    sceneTags: ['crystal', 'wall', 'modular', 'dungeon', 'cavern', 'geode', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_geode', options: ['amethyst_geode', 'aether_cyan', 'ember_quartz'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        crystalDensity: { type: 'select', group: 'structure', default: 'clustered', options: ['sparse', 'clustered', 'overgrown'] },
        hasRunicBrackets: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Amethyst Geode Wall', values: { colorway: 'amethyst_geode', accentColor: '', wallHeight: 3.0, crystalDensity: 'clustered', hasRunicBrackets: true, nightMode: false } },
        compact_min: { label: 'Low Bare Basalt Vein', values: { colorway: 'amethyst_geode', accentColor: '', wallHeight: 2.6, crystalDensity: 'sparse', hasRunicBrackets: false, nightMode: false } },
        grand_max: { label: 'Tall Overgrown Aether Wall', values: { colorway: 'aether_cyan', accentColor: '', wallHeight: 3.4, crystalDensity: 'overgrown', hasRunicBrackets: true, nightMode: false } },
        night_or_state: { label: 'Glowing Cavern Night', values: { colorway: 'amethyst_geode', accentColor: '#00E5FF', wallHeight: 3.0, crystalDensity: 'overgrown', hasRunicBrackets: true, nightMode: true } },
        alt_silhouette: { label: 'Ember Quartz Bastion', values: { colorway: 'ember_quartz', accentColor: '#FF9E2C', wallHeight: 3.2, crystalDensity: 'clustered', hasRunicBrackets: false, nightMode: false } }
    },
    relatedAssets: ['modular_crystal_corner_pillar', 'crystal_cavern_floor_tile', 'arcane_crystal_brazier', 'runic_crystal_arch_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_geode', 'aether_cyan', 'ember_quartz'], 'amethyst_geode');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const crystalDensity = pick(options.crystalDensity, ['sparse', 'clustered', 'overgrown'], 'clustered');
    const hasRunicBrackets = options.hasRunicBrackets !== undefined ? Boolean(options.hasRunicBrackets) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, crystalDensity, hasRunicBrackets, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        amethyst_geode: { stone: '#575E6E', trim: '#3E4452', matrix: '#2F3242', brass: '#D4A24C', crystal: '#9B5DE5', core: '#E07BFF' },
        aether_cyan: { stone: '#52616B', trim: '#3A464F', matrix: '#283640', brass: '#C8A862', crystal: '#2EC4E6', core: '#00E5FF' },
        ember_quartz: { stone: '#615654', trim: '#473E3C', matrix: '#382B29', brass: '#D49B4B', crystal: '#E85D4A', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_geode;
    const coreHex = resolveHex(accentColor, pal.core);

    const dadoH = 0.46;
    const corniceH = 0.24;
    const shaftH = wallHeight - dadoH - corniceH;
    const alcoveH = Math.min(1.66, shaftH - 0.34);
    const alcoveCenterY = dadoH + shaftH * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        dadoD: 0.39,
        corniceH,
        corniceD: 0.40,
        shaftH,
        alcoveW: 1.08,
        alcoveH,
        alcoveCenterY,
        pilasterX: 0.77,
        pilasterW: 0.22,
        pilasterD: 0.42
    });

    const matStone = makeMat('mat_basalt_wall', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.03,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matTrim = makeMat('mat_carved_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matMatrix = makeMat('mat_geode_matrix', 'stone_mineral', {
        color: pal.matrix, roughness: 0.72, metalness: 0.08,
        aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_brass_bracket', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_crystal_body', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.22,
        clearcoat: 0.68, clearcoatRoughness: 0.09,
        emissive: pal.crystal, emissiveIntensity: nightMode ? 0.38 : 0.10,
        dayEmissive: pal.crystal, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.crystal, nightEmissiveIntensity: 0.38
    });
    const matCore = makeMat('mat_crystal_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.14,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.36,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.36,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_rune_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 6;
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.beginPath();
        ctx.moveTo(cx, 32);
        ctx.lineTo(cx + 42, cy);
        ctx.lineTo(cx, h - 32);
        ctx.lineTo(cx - 42, cy);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - 82, cy);
        ctx.lineTo(cx - 48, cy);
        ctx.moveTo(cx + 48, cy);
        ctx.lineTo(cx + 82, cy);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 128, roughness: 0.34, metalness: 0.25,
        transparent: true, alphaTest: 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_geode;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_basalt_wall) matByName.mat_basalt_wall.color.set(p.stone);
        if (matByName.mat_carved_trim) matByName.mat_carved_trim.color.set(p.trim);
        if (matByName.mat_geode_matrix) matByName.mat_geode_matrix.color.set(p.matrix);
        if (matByName.mat_brass_bracket) matByName.mat_brass_bracket.color.set(p.brass);
        if (matByName.mat_crystal_body) {
            matByName.mat_crystal_body.color.set(p.crystal);
            setDayEmissive(matByName.mat_crystal_body, p.crystal, 0.10);
            setNightEmissive(matByName.mat_crystal_body, p.crystal, 0.38);
        }
        if (matByName.mat_crystal_core) {
            matByName.mat_crystal_core.color.set(cHex);
            setDayEmissive(matByName.mat_crystal_core, cHex, 0.36);
            setNightEmissive(matByName.mat_crystal_core, cHex, 1.55);
        }
        if (matByName.mat_rune_plaque_decal) {
            setDayEmissive(matByName.mat_rune_plaque_decal, cHex, 0.18);
            setNightEmissive(matByName.mat_rune_plaque_decal, cHex, 1.35);
        }
    });

    const smooth = roleProfile ? roleProfile.smoothness : 2.5;
    const makeCrystalSpireGeo = (rBase, h, sides = 6) => {
        const raw = makeLatheProfile([
            [0, 0],
            [rBase, 0.008],
            [rBase * 0.92, h * 0.68],
            [rBase * 0.56, h * 0.86],
            [0, h]
        ], sides);
        const faceted = makeFaceted(raw);
        return bakeConvexEdgeHighlight(faceted, 0.18, 0.32);
    };

    const addCrystalSpire = (name, parent, pos, rot, rBase, h, mat, sides = 6) => {
        const geo = makeCrystalSpireGeo(rBase, h, sides);
        const mesh = makeMesh(name, geo, mat);
        mesh.position.set(pos[0], pos[1], pos[2]);
        mesh.rotation.set(rot[0], rot[1], rot[2]);
        parent.add(mesh);
        geo.dispose();
        return mesh;
    };

    // 1. Primary 3-Tier Seamless 2.000m Wall Structure (flatAxes: ['x'] locks x = ±1.000m)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_base_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const shaftMesh = markNamedPart(makeMesh(
        'wall_core_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matStone
    ));
    shaftMesh.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_top_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.016, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // Non-coplanar beveled dado ledges inboard of |x| <= 0.96m
    const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.90, 0.06, 0.05, 0.010, 1, smooth));
    const dadoLedgeFront = makeMesh('dado_ledge_front', ledgeGeo, matTrim);
    dadoLedgeFront.position.set(0, L.dadoH + 0.02, L.dadoD * 0.5 + 0.014);
    const dadoLedgeBack = makeMesh('dado_ledge_back', ledgeGeo, matTrim);
    dadoLedgeBack.position.set(0, L.dadoH + 0.02, -(L.dadoD * 0.5 + 0.014));
    animGroup.add(dadoLedgeFront, dadoLedgeBack);
    ledgeGeo.dispose();

    // 2. Flanking Pilasters + Stepped Capitals (strictly inside |x| <= 0.89m)
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH - 0.04, L.pilasterD, 0.014, 1, smooth));
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.04, 0.09, L.pilasterD + 0.03, 0.012, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(sgn * L.pilasterX, L.dadoH + L.shaftH * 0.5, 0);
        const cap = makeMesh(`pilaster_cap_${tag}`, capGeo, matTrim);
        cap.position.set(sgn * L.pilasterX, L.wallH - L.corniceH - 0.055, 0);
        animGroup.add(pil, cap);
    }
    pilasterGeo.dispose();
    capGeo.dispose();

    // 3. Front Recessed Crystal Geode Alcove & Back-3/4 Masonry Relief Panel
    const alcoveFrame = markNamedPart(makeMesh(
        'crystal_alcove_frame',
        makeRecessedPanel(L.alcoveW, L.alcoveH, 0.09, 0.09, 0.065, 0.012, { face: '+z' }),
        matTrim
    ));
    alcoveFrame.position.set(0, L.alcoveCenterY, L.wallD * 0.5 + 0.034);
    animGroup.add(alcoveFrame);

    const backFrame = markNamedPart(makeMesh(
        'back_masonry_frame',
        makeRecessedPanel(1.12, L.alcoveH * 0.82, 0.075, 0.085, 0.048, 0.010, { face: '-z' }),
        matTrim
    ));
    backFrame.position.set(0, L.alcoveCenterY, -(L.wallD * 0.5 + 0.028));
    animGroup.add(backFrame);

    // 4. Anti-Tiling Chiseled Ashlar Relief Blocks (Front & Back, inboard |x| <= 0.86m)
    const ashlarSpecs = [
        [-0.46, L.dadoH + 0.24, L.wallD * 0.5 + 0.008, 0.28, 0.13],
        [0.44, L.wallH - L.corniceH - 0.22, L.wallD * 0.5 + 0.008, 0.26, 0.12],
        [-0.42, L.dadoH + 0.30, -(L.wallD * 0.5 + 0.008), 0.30, 0.14],
        [0.48, L.alcoveCenterY + 0.12, -(L.wallD * 0.5 + 0.008), 0.26, 0.13],
        [0.02, L.wallH - L.corniceH - 0.18, -(L.wallD * 0.5 + 0.008), 0.34, 0.12]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.028, 0.008, 1, 2.4);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, matTrim);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // 5. Top-Down Stepped Coping Stones (inboard |x| <= 0.88m)
    const copingSpecs = [[-0.58, 0.52], [0.0, 0.56], [0.58, 0.52]];
    for (let i = 0; i < copingSpecs.length; i++) {
        const [cx, cw] = copingSpecs[i];
        const cGeo = bakeConvexEdgeHighlight(makeRoundedBox(cw, 0.07, L.corniceD - 0.07, 0.012, 1, smooth));
        const cMesh = makeMesh(`top_coping_${i + 1}`, cGeo, matStone);
        cMesh.position.set(cx, L.wallH + 0.02, 0);
        animGroup.add(cMesh);
        cGeo.dispose();
    }

    // 6. Core Crystal Geode Cluster under zeroed core_pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.alcoveCenterY, L.wallD * 0.5 + 0.025], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-15, 15] }
    }));

    const bedGeo = makeFaceted(makeSmoothBlob(0.32, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.2, scaleX: 1.25, scaleY: 1.55, scaleZ: 0.34, seed: 41 }));
    const matrixBed = markNamedPart(makeMesh('crystal_matrix_bed', bedGeo, matMatrix));
    matrixBed.position.set(0, -0.02, 0.0);
    corePivot.add(matrixBed);
    bedGeo.dispose();

    // Central glowing heart spire + 4 primary faceted crystal spires
    markNamedPart(addCrystalSpire('crystal_core_heart', corePivot, [0.0, -0.18, 0.04], [0.22, 0.18, -0.08], 0.115, 0.68, matCore, 6));
    addCrystalSpire('crystal_alcove_1', corePivot, [-0.16, -0.26, 0.02], [0.34, -0.25, 0.42], 0.095, 0.58, matCrystal, 6);
    addCrystalSpire('crystal_alcove_2', corePivot, [0.18, -0.22, 0.03], [0.28, 0.32, -0.38], 0.088, 0.54, matCrystal, 6);
    addCrystalSpire('crystal_alcove_3', corePivot, [-0.08, 0.12, 0.02], [0.46, 0.14, 0.24], 0.072, 0.42, matCrystal, 5);
    addCrystalSpire('crystal_alcove_4', corePivot, [0.11, 0.18, 0.02], [0.42, -0.28, -0.26], 0.068, 0.38, matCrystal, 5);

    // Back-face secondary crystal breakthrough (ensures back_34 richness)
    addCrystalSpire('crystal_back_1', animGroup, [-0.14, L.alcoveCenterY - 0.16, -(L.wallD * 0.5 + 0.015)], [-0.48, 0.22, 0.28], 0.078, 0.44, matCrystal, 6);
    addCrystalSpire('crystal_back_2', animGroup, [0.12, L.alcoveCenterY - 0.08, -(L.wallD * 0.5 + 0.015)], [-0.36, -0.30, -0.34], 0.062, 0.34, matCore, 5);

    // 7. Structure Knob: crystalDensity ('clustered' | 'overgrown')
    if (crystalDensity === 'clustered' || crystalDensity === 'overgrown') {
        addCrystalSpire('crystal_cluster_base_l', animGroup, [-0.62, L.dadoH - 0.04, L.dadoD * 0.5 - 0.02], [0.42, -0.20, 0.32], 0.082, 0.46, matCrystal, 6);
        addCrystalSpire('crystal_cluster_base_l2', animGroup, [-0.50, L.dadoH - 0.06, L.dadoD * 0.5 - 0.01], [0.56, 0.15, 0.14], 0.056, 0.30, matCore, 5);
        addCrystalSpire('crystal_cluster_upper_r', animGroup, [0.58, L.wallH - L.corniceH - 0.26, L.wallD * 0.5 - 0.01], [0.38, 0.24, -0.44], 0.076, 0.44, matCrystal, 6);
        addCrystalSpire('crystal_cluster_back_l', animGroup, [-0.56, L.dadoH + 0.18, -(L.wallD * 0.5 - 0.01)], [-0.44, -0.18, 0.36], 0.068, 0.38, matCrystal, 6);
    }
    if (crystalDensity === 'overgrown') {
        addCrystalSpire('crystal_overgrown_crown_l', animGroup, [-0.34, L.wallH - 0.04, 0.02], [0.14, 0.25, 0.28], 0.090, 0.52, matCrystal, 6);
        addCrystalSpire('crystal_overgrown_crown_r', animGroup, [0.38, L.wallH - 0.04, -0.02], [-0.18, -0.20, -0.32], 0.082, 0.46, matCore, 6);
        addCrystalSpire('crystal_overgrown_pilaster_r', animGroup, [0.72, L.dadoH + 0.36, L.pilasterD * 0.5 - 0.02], [0.52, 0.18, -0.24], 0.074, 0.42, matCrystal, 6);
        addCrystalSpire('crystal_overgrown_pilaster_l', animGroup, [-0.72, L.alcoveCenterY + 0.32, L.pilasterD * 0.5 - 0.02], [0.44, -0.22, 0.26], 0.070, 0.40, matCrystal, 6);
        addCrystalSpire('crystal_overgrown_back_top', animGroup, [0.46, L.wallH - L.corniceH - 0.18, -(L.wallD * 0.5 - 0.01)], [-0.50, 0.16, -0.30], 0.072, 0.40, matCrystal, 5);
    }

    // 8. Structure Knob: hasRunicBrackets (brass containment clamps, rivets & runic decal)
    if (hasRunicBrackets) {
        const clampPts = [[-0.09, -0.06], [0.09, -0.06], [0.09, 0.02], [0.02, 0.02], [0.02, 0.09], [-0.09, 0.09]];
        const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.07, 0.008, { axis: 'z', cornerRadius: 0.010 }));
        const rivetGeo = new THREE.CylinderGeometry(0.018, 0.020, 0.024, 6);
        const corners = [
            [-L.alcoveW * 0.48, L.alcoveCenterY - L.alcoveH * 0.46, 0, 'bl'],
            [L.alcoveW * 0.48, L.alcoveCenterY - L.alcoveH * 0.46, Math.PI * 0.5, 'br'],
            [L.alcoveW * 0.48, L.alcoveCenterY + L.alcoveH * 0.46, Math.PI, 'tr'],
            [-L.alcoveW * 0.48, L.alcoveCenterY + L.alcoveH * 0.46, -Math.PI * 0.5, 'tl']
        ];
        for (const [bx, by, rotZ, tag] of corners) {
            const br = makeMesh(`runic_bracket_${tag}`, clampGeo, matBrass);
            br.position.set(bx, by, L.wallD * 0.5 + 0.065);
            br.rotation.z = rotZ;
            animGroup.add(br);

            const rv = makeMesh(`runic_rivet_${tag}`, rivetGeo, matBrass);
            rv.position.set(bx, by, L.wallD * 0.5 + 0.102);
            rv.rotation.x = Math.PI * 0.5;
            animGroup.add(rv);
        }
        clampGeo.dispose();
        rivetGeo.dispose();

        mountSurfaceDecal('runic_cornice_seal', corniceMesh, matRuneDecal, [0.46, 0.19], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    // 9. Standard 2m Modular Sockets & Analytical Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.wallH - L.corniceH * 0.5, L.corniceD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_crystal_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}