// Asset: modular_vine_wall_panel | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked modular architectural wall panel with recessed botanical trellis, climbing vines, and customizable top trim.
export const meta = {
    id: 'modular_vine_wall_panel',
    name: 'Modular Vine Wall Panel',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'botanical_facade'],
    sceneTags: ['modular', 'wall', 'vine', 'ivy', 'garden', 'ruin', 'courtyard', 'botanical'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'mossy_limestone', options: ['mossy_limestone', 'terracotta_courtyard', 'moonlit_basalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        vineDensity: { type: 'select', group: 'structure', default: 'lush', options: ['light', 'lush', 'overgrown'] },
        topTrimStyle: { type: 'select', group: 'structure', default: 'planter_trough', options: ['planter_trough', 'coping_slab', 'crenellated'] },
        hasLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Lush Limestone Wall', values: { colorway: 'mossy_limestone', accentColor: '', wallHeight: 3.0, vineDensity: 'lush', topTrimStyle: 'planter_trough', hasLantern: true, nightMode: false } },
        compact_min: { label: 'Low Bare Coping Wall', values: { colorway: 'mossy_limestone', accentColor: '', wallHeight: 2.6, vineDensity: 'light', topTrimStyle: 'coping_slab', hasLantern: false, nightMode: false } },
        grand_max: { label: 'Tall Overgrown Courtyard', values: { colorway: 'terracotta_courtyard', accentColor: '', wallHeight: 3.4, vineDensity: 'overgrown', topTrimStyle: 'planter_trough', hasLantern: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Glow Vines', values: { colorway: 'moonlit_basalt', accentColor: '#00E5FF', wallHeight: 3.0, vineDensity: 'overgrown', topTrimStyle: 'crenellated', hasLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Crenellated Terracotta', values: { colorway: 'terracotta_courtyard', accentColor: '#FF9E2C', wallHeight: 3.2, vineDensity: 'lush', topTrimStyle: 'crenellated', hasLantern: false, nightMode: false } }
    },
    relatedAssets: ['modular_stone_arch_gate', 'modular_mossy_floor_tile', 'modular_ivy_corner_pillar', 'overgrown_garden_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['mossy_limestone', 'terracotta_courtyard', 'moonlit_basalt'], 'mossy_limestone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const vineDensity = pick(options.vineDensity, ['light', 'lush', 'overgrown'], 'lush');
    const topTrimStyle = pick(options.topTrimStyle, ['planter_trough', 'coping_slab', 'crenellated'], 'planter_trough');
    const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, vineDensity, topTrimStyle, hasLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        mossy_limestone: {
            stone: '#9EA49B', trim: '#788076', soil: '#4B3A2C', wood: '#7D5635',
            stem: '#4E6B38', leafMain: '#478F42', leafTip: '#76B947',
            iron: '#3A414A', brass: '#D4A24C', glass: '#B5E6F7', glow: '#FF9E2C'
        },
        terracotta_courtyard: {
            stone: '#C68E6B', trim: '#9A6547', soil: '#563D2D', wood: '#6E4726',
            stem: '#526B34', leafMain: '#3D8249', leafTip: '#84B84A',
            iron: '#3E393B', brass: '#DCA84E', glass: '#D7EEF5', glow: '#FF9E2C'
        },
        moonlit_basalt: {
            stone: '#56606E', trim: '#3D4552', soil: '#32343B', wood: '#4D3D35',
            stem: '#2D584B', leafMain: '#2E7D6B', leafTip: '#54B59E',
            iron: '#2B313A', brass: '#9FB2C6', glass: '#8FD3F4', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.mossy_limestone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.44;
    const corniceH = 0.22;
    const shaftH = wallHeight - dadoH - corniceH;
    const nicheH = Math.max(1.26, shaftH - 0.34);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH,
        dadoCapH: 0.055,
        corniceH,
        shaftH,
        pilasterX: 0.83,
        pilasterW: 0.18,
        nicheW: 1.24,
        nicheH,
        nicheCenterY: dadoH + 0.055 + shaftH * 0.50,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_vine_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH], microKind: 'stone'
    });
    const matTrim = makeMat('mat_vine_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04, aoYRange: [0, L.wallH], microKind: 'stone'
    });
    const matSoil = makeMat('mat_vine_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone'
    });
    const matWood = makeMat('mat_vine_trellis', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.03, microKind: 'bark'
    });
    const matStem = makeMat('mat_vine_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.68, metalness: 0.02, microKind: 'bark'
    });
    const matLeafMain = makeMat('mat_vine_leaf_main', 'primary_surface', {
        color: pal.leafMain, roughness: 0.48, metalness: 0.03
    });
    const matLeafTip = makeMat('mat_vine_leaf_tip', 'secondary_trim', {
        color: pal.leafTip, roughness: 0.42, metalness: 0.04
    });
    const matIron = makeMat('mat_vine_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_vine_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_vine_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.44, depthWrite: false
    });
    const matGlow = makeMat('mat_vine_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('mat_vine_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(42, 48, 42, 0.72)';
        ctx.fillStyle = 'rgba(66, 98, 62, 0.58)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2 - Math.PI * 0.5;
            ctx.save();
            ctx.translate(w * 0.5 + Math.cos(ang) * w * 0.17, h * 0.5 + Math.sin(ang) * h * 0.17);
            ctx.rotate(ang + Math.PI * 0.5);
            ctx.beginPath();
            ctx.ellipse(0, 0, w * 0.075, h * 0.15, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
        ctx.fillStyle = 'rgba(212, 162, 76, 0.85)';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.76, metalness: 0.06 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.mossy_limestone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vine_stone) matByName.mat_vine_stone.color.set(p.stone);
        if (matByName.mat_vine_trim) matByName.mat_vine_trim.color.set(p.trim);
        if (matByName.mat_vine_soil) matByName.mat_vine_soil.color.set(p.soil);
        if (matByName.mat_vine_trellis) matByName.mat_vine_trellis.color.set(p.wood);
        if (matByName.mat_vine_stem) matByName.mat_vine_stem.color.set(p.stem);
        if (matByName.mat_vine_leaf_main) matByName.mat_vine_leaf_main.color.set(p.leafMain);
        if (matByName.mat_vine_leaf_tip) matByName.mat_vine_leaf_tip.color.set(p.leafTip);
        if (matByName.mat_vine_iron) matByName.mat_vine_iron.color.set(p.iron);
        if (matByName.mat_vine_brass) matByName.mat_vine_brass.color.set(p.brass);
        if (matByName.mat_vine_glass) matByName.mat_vine_glass.color.set(p.glass);
        if (matByName.mat_vine_glow) {
            matByName.mat_vine_glow.color.set(g);
            setDayEmissive(matByName.mat_vine_glow, g, 0.22);
            setNightEmissive(matByName.mat_vine_glow, g, 1.55);
        }
    });

    // 1. Primary 2.000m Grid-Locked Masonry Core (Flat-X Mating Faces)
    const dadoBaseGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoBase = markNamedPart(makeMesh('wall_dado_base', dadoBaseGeo, matTrim));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);
    dadoBaseGeo.dispose();

    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.03, L.dadoCapH, L.wallD + 0.072, 0.014, 1, L.smooth));
    const dadoCap = markNamedPart(makeMesh('wall_dado_cap', dadoCapGeo, matTrim));
    dadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoCap);
    dadoCapGeo.dispose();

    const shaftGeo = makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const shaftMesh = markNamedPart(makeMesh('wall_main_shaft', shaftGeo, matStone));
    shaftMesh.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const corniceMesh = markNamedPart(makeMesh('wall_cornice_core', corniceGeo, matTrim));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);
    corniceGeo.dispose();

    // 2. Flanking Pilasters (Strictly Inboard of |x| <= 0.96m)
    const pilasterH = L.shaftH - L.dadoCapH;
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.wallD + 0.056, 0.014, 1, L.smooth));
    const pilasterFootGeo = makeRoundedBox(L.pilasterW + 0.036, 0.08, L.wallD + 0.084, 0.012, 1, L.smooth);
    const pilasterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.044, 0.09, L.wallD + 0.092, 0.014, 1, L.smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pilasterX;
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(px, L.dadoH + L.dadoCapH + pilasterH * 0.5, 0);
        animGroup.add(pil);

        const foot = makeMesh(`wall_pilaster_foot_${tag}`, pilasterFootGeo, matStone);
        foot.position.set(px, L.dadoH + L.dadoCapH + 0.04, 0);
        animGroup.add(foot);

        const cap = makeMesh(`wall_pilaster_cap_${tag}`, pilasterCapGeo, matStone);
        cap.position.set(px, L.wallH - L.corniceH - 0.045, 0);
        animGroup.add(cap);
    }
    pilasterGeo.dispose();
    pilasterFootGeo.dispose();
    pilasterCapGeo.dispose();

    // 3. Front Recessed Botanical Niche & Rear Architectural Relief (4-View Polish)
    const frontNicheGeo = makeRecessedPanel(L.nicheW, L.nicheH, 0.09, 0.075, 0.060, 0.012, { face: '+z' });
    const frontNiche = markNamedPart(makeMesh('wall_front_niche', frontNicheGeo, matTrim));
    frontNiche.position.set(0, L.nicheCenterY, L.wallD * 0.5 + 0.035);
    animGroup.add(frontNiche);
    frontNicheGeo.dispose();

    const rearNicheGeo = makeRecessedPanel(L.nicheW - 0.06, L.nicheH - 0.12, 0.07, 0.068, 0.044, 0.010, { face: '-z' });
    const rearNiche = markNamedPart(makeMesh('wall_rear_relief', rearNicheGeo, matTrim));
    rearNiche.position.set(0, L.nicheCenterY, -(L.wallD * 0.5 + 0.025));
    animGroup.add(rearNiche);
    rearNicheGeo.dispose();

    const rearRibGeo = makeRoundedBox(0.08, L.nicheH - 0.28, 0.048, 0.010, 1, L.smooth);
    for (const [idx, rx] of [-0.26, 0.26].entries()) {
        const rib = makeMesh(`wall_rear_rib_${idx + 1}`, rearRibGeo, matStone);
        rib.position.set(rx, L.nicheCenterY, -(L.wallD * 0.5 + 0.032));
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    // Keystone + Carved Botanical Medallion Decal
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.14, 0.12], [0.14, 0.12], [0.10, -0.11], [-0.10, -0.11]],
        0.072, 0.012, { axis: 'z', cornerRadius: 0.012 }
    ));
    const keystone = markNamedPart(makeMesh('wall_niche_keystone', keystoneGeo, matStone));
    keystone.position.set(0, L.nicheCenterY + L.nicheH * 0.5 - 0.01, L.wallD * 0.5 + 0.076);
    animGroup.add(keystone);
    keystoneGeo.dispose();

    mountSurfaceDecal('wall_botanical_crest', keystone, decalCrest, [0.15, 0.15], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Anti-Tiling Ashlar Stone Relief Blocks (Front & Back, strictly inside |x| <= 0.88m)
    const ashlarSpecs = [
        [-0.84, L.dadoH + 0.42, L.wallD * 0.5 + 0.032, 0.14, 0.10],
        [0.83, L.dadoH + 0.96, L.wallD * 0.5 + 0.032, 0.15, 0.11],
        [-0.82, L.wallH - L.corniceH - 0.42, L.wallD * 0.5 + 0.032, 0.14, 0.10],
        [0.84, L.dadoH + 0.54, -(L.wallD * 0.5 + 0.032), 0.15, 0.10],
        [-0.83, L.dadoH + 1.18, -(L.wallD * 0.5 + 0.032), 0.14, 0.11],
        [0.0, L.dadoH * 0.5, L.wallD * 0.5 + 0.024, 0.34, 0.16]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.022, 0.006, 1, 2.4);
        const aMesh = makeMesh(`wall_ashlar_${i + 1}`, aGeo, matStone);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // 4. Timber & Iron Botanical Lattice Trellis inside Front Niche
    const innerW = L.nicheW - 0.18;
    const innerH = L.nicheH - 0.18;
    const vBarGeo = makeRoundedBox(0.028, innerH, 0.022, 0.006, 1, 2.4);
    const vCount = 4;
    for (let i = 0; i < vCount; i++) {
        const u = (i / (vCount - 1)) - 0.5;
        const vx = u * (innerW - 0.14);
        const vBar = makeMesh(`trellis_vbar_${i + 1}`, vBarGeo, matWood);
        vBar.position.set(vx, L.nicheCenterY, L.wallD * 0.5 + 0.036);
        animGroup.add(vBar);
    }
    vBarGeo.dispose();

    const hBarGeo = makeRoundedBox(innerW, 0.026, 0.020, 0.006, 1, 2.4);
    const hCount = wallHeight >= 3.2 ? 4 : 3;
    for (let j = 0; j < hCount; j++) {
        const v = (j / (hCount - 1)) - 0.5;
        const hy = L.nicheCenterY + v * (innerH - 0.24);
        const hBar = makeMesh(`trellis_hbar_${j + 1}`, hBarGeo, matWood);
        hBar.position.set(0, hy, L.wallD * 0.5 + 0.056);
        animGroup.add(hBar);
    }
    hBarGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.042, 0.042, 0.008, 1, 2.5));
    for (const [ci, cx] of [-innerW * 0.44, innerW * 0.44].entries()) {
        for (const [cj, cy] of [L.nicheCenterY - innerH * 0.36, L.nicheCenterY + innerH * 0.36].entries()) {
            const brk = makeMesh(`trellis_bracket_${ci * 2 + cj + 1}`, clampGeo, matIron);
            brk.position.set(cx, cy, L.wallD * 0.5 + 0.052);
            animGroup.add(brk);
        }
    }
    clampGeo.dispose();

    // 5. Configurable Top Trim Architecture (Top-Down Polish, Strictly |x| <= 0.985m)
    if (topTrimStyle === 'planter_trough') {
        const troughGeo = makeRecessedPanel(1.94, 0.18, L.wallD + 0.09, 0.075, 0.11, 0.012, { face: '+y' });
        const trough = markNamedPart(makeMesh('top_planter_trough', troughGeo, matTrim));
        trough.position.set(0, L.wallH + 0.085, 0);
        animGroup.add(trough);
        troughGeo.dispose();

        const soilGeo = makeRoundedBox(1.76, 0.07, L.wallD - 0.07, 0.018, 2, 2.4);
        const soil = markNamedPart(makeMesh('top_planter_soil', soilGeo, matSoil));
        soil.position.set(0, L.wallH + 0.10, 0);
        animGroup.add(soil);
        soilGeo.dispose();
    } else if (topTrimStyle === 'crenellated') {
        const copingGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.05, L.wallD + 0.085, 0.012, 1, L.smooth));
        const coping = markNamedPart(makeMesh('top_coping_base', copingGeo, matStone));
        coping.position.set(0, L.wallH + 0.022, 0);
        animGroup.add(coping);
        copingGeo.dispose();

        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.24, L.wallD + 0.04, 0.016, 1, L.smooth));
        for (const [mi, mx] of [-0.66, 0.0, 0.66].entries()) {
            const merlon = makeMesh(`top_merlon_${mi + 1}`, merlonGeo, matTrim);
            merlon.position.set(mx, L.wallH + 0.155, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
    } else {
        const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.075, L.wallD + 0.095, 0.016, 1, L.smooth));
        const slab = markNamedPart(makeMesh('top_coping_slab', slabGeo, matStone));
        slab.position.set(0, L.wallH + 0.034, 0);
        animGroup.add(slab);
        slabGeo.dispose();
    }

    // 6. Sculpted Climbing Vines, Tendrils, Leaf Clusters & Glow Buds (Strictly |x| <= 0.90m)
    const zF = L.wallD * 0.5 + 0.072;
    const zB = -(L.wallD * 0.5 + 0.056);
    const yTop = topTrimStyle === 'planter_trough' ? L.wallH + 0.14 : L.wallH + 0.045;

    const stemPaths = [
        [
            [-0.56, 0.04, zF + 0.01], [-0.46, L.dadoH + 0.24, zF + 0.01], [-0.52, L.nicheCenterY - 0.18, zF + 0.016],
            [-0.30, L.nicheCenterY + 0.28, zF + 0.016], [-0.44, L.wallH - 0.30, zF + 0.022],
            [-0.36, yTop, 0.04], [-0.32, L.wallH - 0.32, zB], [-0.42, L.nicheCenterY + 0.18, zB]
        ],
        [
            [0.58, 0.04, zF + 0.01], [0.48, L.dadoH + 0.36, zF + 0.014], [0.56, L.nicheCenterY + 0.06, zF + 0.018],
            [0.34, L.nicheCenterY + 0.44, zF + 0.016], [0.42, L.wallH - 0.24, zF + 0.024],
            [0.38, yTop, -0.02], [0.44, L.wallH - 0.46, zB]
        ]
    ];
    if (vineDensity === 'lush' || vineDensity === 'overgrown') {
        stemPaths.push([
            [-0.18, L.dadoH + 0.06, zF + 0.014], [-0.04, L.nicheCenterY - 0.26, zF + 0.016],
            [0.14, L.nicheCenterY + 0.14, zF + 0.018], [-0.08, L.wallH - 0.38, zF + 0.022],
            [0.06, yTop, 0.0], [0.12, L.wallH - 0.56, zB]
        ]);
    }
    if (vineDensity === 'overgrown') {
        stemPaths.push([
            [-0.82, 0.04, zF + 0.016], [-0.76, L.dadoH + 0.62, zF + 0.022],
            [-0.84, L.nicheCenterY + 0.36, zF + 0.022], [-0.72, yTop - 0.02, 0.02],
            [-0.74, L.wallH - 0.64, zB]
        ]);
        stemPaths.push([
            [0.80, L.dadoH + 0.12, zB], [0.74, L.nicheCenterY - 0.10, zB - 0.008],
            [0.82, L.wallH - 0.52, zB - 0.006], [0.68, yTop - 0.02, 0.02],
            [0.64, L.wallH - 0.34, zF + 0.022]
        ]);
    }

    const rStemBase = vineDensity === 'overgrown' ? 0.032 : 0.026;
    const leafSpots = [];
    for (let s = 0; s < stemPaths.length; s++) {
        const pts = stemPaths[s];
        const radii = pts.map((_, idx) => {
            const t = idx / Math.max(1, pts.length - 1);
            return rStemBase * (1.0 - 0.55 * t);
        });
        const stemGeo = makeTaperedTube(pts, radii, 16, 6);
        const stemMesh = markNamedPart(makeMesh(`vine_stem_${s + 1}`, stemGeo, matStem));
        animGroup.add(stemMesh);
        stemGeo.dispose();

        for (let k = 1; k < pts.length; k++) {
            const p0 = pts[k - 1];
            const p1 = pts[k];
            leafSpots.push([
                (p0[0] + p1[0]) * 0.5,
                (p0[1] + p1[1]) * 0.5,
                (p0[2] + p1[2]) * 0.5
            ]);
            if (vineDensity !== 'light') {
                leafSpots.push([p1[0], p1[1], p1[2]]);
            }
        }
    }

    // Root Moss Mounds grounding primary front vines to floor/dado
    const rootMoundGeo = makeSmoothBlob(0.11, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.2, scaleX: 1.35, scaleY: 0.55, scaleZ: 0.9, seed: 11 });
    for (const [ri, rx] of [-0.56, 0.58].entries()) {
        const mound = makeMesh(`vine_root_moss_${ri + 1}`, rootMoundGeo, matLeafMain);
        mound.position.set(rx, 0.05, zF - 0.01);
        animGroup.add(mound);
    }
    rootMoundGeo.dispose();

    // Sculpted Stylized Vinyl Leaf Clusters & Optional Glowing Dew-Buds
    const leafGeoA = makeSmoothBlob(0.088, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.4, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.68, seed: 23 });
    const leafGeoB = makeSmoothBlob(0.072, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.72, seed: 47 });
    const budGeo = makeFaceted(new THREE.OctahedronGeometry(0.026, 0));

    const maxLeaves = vineDensity === 'light' ? 12 : (vineDensity === 'lush' ? 22 : 32);
    const step = Math.max(1, Math.floor(leafSpots.length / maxLeaves));
    let leafCount = 0;
    let budCount = 0;
    for (let i = 0; i < leafSpots.length && leafCount < maxLeaves; i += step) {
        const pt = leafSpots[i];
        const useTip = leafCount % 3 === 1;
        const cl = makeMesh(`vine_leaf_cluster_${leafCount + 1}`, useTip ? leafGeoB : leafGeoA, useTip ? matLeafTip : matLeafMain);
        const clampedX = clamp(pt[0] + (rand() - 0.5) * 0.06, -0.88, 0.88, pt[0]);
        const zOut = pt[2] >= 0 ? 0.014 : -0.014;
        cl.position.set(clampedX, pt[1] + (rand() - 0.5) * 0.04, pt[2] + zOut);
        cl.rotation.set((rand() - 0.5) * 0.35, (rand() - 0.5) * 0.45, (rand() - 0.5) * 0.45);
        animGroup.add(cl);
        leafCount++;

        if (leafCount % 5 === 0 && budCount < 5) {
            const bud = makeMesh(`vine_glow_bud_${budCount + 1}`, budGeo, matGlow, false);
            bud.position.set(clampedX, pt[1] + 0.02, pt[2] + zOut * 2.4);
            animGroup.add(bud);
            budCount++;
        }
    }
    leafGeoA.dispose();
    leafGeoB.dispose();
    budGeo.dispose();

    // 7. Optional Wrought-Iron Botanical Wall Lantern (Mounted on Left Pilaster)
    if (hasLantern) {
        const lx = -L.pilasterX;
        const ly = Math.min(L.wallH - 0.68, 2.08);
        const lzWall = L.wallD * 0.5 + 0.028;

        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.22, 0.028, 0.010, 1, 2.6));
        const backplate = markNamedPart(makeMesh('lantern_backplate', backplateGeo, matIron));
        backplate.position.set(lx, ly, lzWall + 0.012);
        animGroup.add(backplate);
        backplateGeo.dispose();

        const armPts = [[lx, ly + 0.05, lzWall + 0.01], [lx, ly + 0.11, lzWall + 0.12], [lx, ly + 0.06, lzWall + 0.21]];
        const armGeo = makeTaperedTube(armPts, [0.018, 0.015, 0.013], 10, 6);
        const armMesh = makeMesh('lantern_scroll_arm', armGeo, matIron);
        animGroup.add(armMesh);
        armGeo.dispose();

        const lzBody = lzWall + 0.21;
        const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.055, 0.16, 0.014, { segments: 1, smoothness: 2.4, taper: 0.48 }));
        const hood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matBrass));
        hood.position.set(lx, ly + 0.03, lzBody);
        animGroup.add(hood);
        hoodGeo.dispose();

        const cageGeo = makeRoundedBox(0.128, 0.16, 0.128, 0.012, 1, 2.4);
        const glassMesh = markNamedPart(makeMesh('lantern_glass', cageGeo, matGlass, false));
        glassMesh.position.set(lx, ly - 0.07, lzBody);
        animGroup.add(glassMesh);
        cageGeo.dispose();

        const baseCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.045, 0.145, 0.012, { segments: 1, smoothness: 2.4, taper: 1.25 }));
        const baseCap = makeMesh('lantern_base_cap', baseCapGeo, matBrass);
        baseCap.position.set(lx, ly - 0.165, lzBody);
        animGroup.add(baseCap);
        baseCapGeo.dispose();

        const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.042, 0));
        const coreMesh = markNamedPart(makeMesh('lantern_glow_core', coreGeo, matGlow, false));
        coreMesh.position.set(lx, ly - 0.07, lzBody);
        animGroup.add(coreMesh);
        coreGeo.dispose();
    }

    // 8. Modular 2m Snap Sockets & Analytical Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.nicheCenterY, L.wallD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_vine_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}