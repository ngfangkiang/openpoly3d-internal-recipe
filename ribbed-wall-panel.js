// Asset: ribbed_wall_panel | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2.000m seamless modular ribbed architectural wall panel (dado + fluted ribs + 3-style cornice + rear service rails)
// Rig: static_diorama | alignMode: locked | snap_left / snap_right / wall_mount

export const meta = {
    id: 'ribbed_wall_panel',
    name: 'Ribbed Wall Panel',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'acoustic_panel'],
    sceneTags: ['modular', 'wall', 'ribbed', 'architectural', 'panel', 'modern'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak_slate', options: ['warm_oak_slate', 'brushed_titanium', 'terracotta_concrete'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        ribCount: { type: 'integer', group: 'structure', default: 10, min: 6, max: 14, step: 2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cove_cornice', options: ['cove_cornice', 'flush_cap', 'industrial_truss'] },
        hasLightStrip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Oak & Slate Cove',
            values: { colorway: 'warm_oak_slate', accentColor: '', wallHeight: 3.0, ribCount: 10, topTrimStyle: 'cove_cornice', hasLightStrip: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Flush Titanium',
            values: { colorway: 'brushed_titanium', accentColor: '', wallHeight: 2.6, ribCount: 6, topTrimStyle: 'flush_cap', hasLightStrip: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Truss Rib Wall',
            values: { colorway: 'warm_oak_slate', accentColor: '#FF9E2C', wallHeight: 3.4, ribCount: 14, topTrimStyle: 'industrial_truss', hasLightStrip: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Corridor Night',
            values: { colorway: 'brushed_titanium', accentColor: '#00E5FF', wallHeight: 3.0, ribCount: 12, topTrimStyle: 'cove_cornice', hasLightStrip: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Terracotta Truss Bay',
            values: { colorway: 'terracotta_concrete', accentColor: '#FF9E2C', wallHeight: 3.2, ribCount: 8, topTrimStyle: 'industrial_truss', hasLightStrip: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_corner_pillar', 'modular_glass_partition', 'modular_corridor_door', 'modular_ceiling_baffle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak_slate', 'brushed_titanium', 'terracotta_concrete'], 'warm_oak_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const ribCount = clampInt(options.ribCount, 6, 14, 10);
    const topTrimStyle = pick(options.topTrimStyle, ['cove_cornice', 'flush_cap', 'industrial_truss'], 'cove_cornice');
    const hasLightStrip = options.hasLightStrip !== undefined ? Boolean(options.hasLightStrip) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, ribCount, topTrimStyle, hasLightStrip, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak_slate: {
            core: '#49505C',
            dado: '#3A404A',
            rib: '#A47144',
            metal: '#B8C4D0',
            darkMetal: '#363D47',
            glow: '#FF9E2C'
        },
        brushed_titanium: {
            core: '#D8DEE6',
            dado: '#5C6573',
            rib: '#8E99A8',
            metal: '#C4CFD9',
            darkMetal: '#323842',
            glow: '#00E5FF'
        },
        terracotta_concrete: {
            core: '#7A808A',
            dado: '#545B66',
            rib: '#B56345',
            metal: '#C9A461',
            darkMetal: '#3B3F46',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const topHVal = topTrimStyle === 'industrial_truss' ? 0.34 : (topTrimStyle === 'cove_cornice' ? 0.24 : 0.14);
    const L = strictLayout({
        wallW: 2.0,
        trimW: 1.992,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.44,
        topH: topHVal,
        ribDepth: 0.056,
        ribSpanW: 1.78,
        rBolt: 0.016,
        smooth: Math.min(2.65, Math.max(2.2, roleProfile.smoothness || 2.4))
    });

    const shaftH = L.wallH - L.dadoH - L.topH;
    const shaftMidY = L.dadoH + shaftH * 0.5;
    const frontZ = L.wallD * 0.5;
    const backZ = -L.wallD * 0.5;

    const matCore = makeMat('mat_panel_core', 'stone_mineral', {
        color: pal.core, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matDado = makeMat('mat_panel_dado', 'secondary_trim', {
        color: pal.dado, roughness: 0.82, metalness: 0.05,
        aoYRange: [0, L.wallH], microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matRib = makeMat('mat_panel_rib', colorway === 'warm_oak_slate' ? 'wood_natural' : 'primary_surface', {
        color: pal.rib,
        roughness: colorway === 'brushed_titanium' ? 0.42 : 0.70,
        metalness: colorway === 'brushed_titanium' ? 0.32 : 0.03,
        aoYRange: [0, L.wallH],
        microKind: colorway === 'warm_oak_slate' ? 'wood' : 'panel_lines'
    });
    const matMetal = makeMat('mat_panel_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        aoYRange: [0, L.wallH]
    });
    const matDarkMetal = makeMat('mat_panel_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
        aoYRange: [0, L.wallH]
    });
    const matGlow = makeMat('mat_panel_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const decalSpec = makeCanvasDecal('mat_panel_spec_decal', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9AA6B4';
        ctx.lineWidth = 4;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(16, 18, w - 32, 10);
        ctx.fillStyle = '#EEF3F8';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('MOD-2M // RIB-01', 18, 64, w - 36);
        ctx.fillStyle = '#9AA6B4';
        ctx.font = '18px monospace';
        ctx.fillText('ACOUSTIC WALL UNIT', 18, 98, w - 36);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_panel_core) matByName.mat_panel_core.color.set(p.core);
        if (matByName.mat_panel_dado) matByName.mat_panel_dado.color.set(p.dado);
        if (matByName.mat_panel_rib) matByName.mat_panel_rib.color.set(p.rib);
        if (matByName.mat_panel_metal) matByName.mat_panel_metal.color.set(p.metal);
        if (matByName.mat_panel_dark_metal) matByName.mat_panel_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_panel_glow) {
            matByName.mat_panel_glow.color.set(g);
            setDayEmissive(matByName.mat_panel_glow, g, 0.28);
            setNightEmissive(matByName.mat_panel_glow, g, 1.65);
        }
    });

    // 1. Primary Structural Core & Dado Plinth (flat x = +-1.000m for seamless 2m tiling)
    const coreGeo = makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const coreMesh = markNamedPart(makeMesh('wall_core_slab', coreGeo, matCore));
    coreMesh.position.set(0, shaftMidY, 0);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoMesh = markNamedPart(makeMesh('wall_dado_plinth', dadoGeo, matDado));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);
    dadoGeo.dispose();

    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trimW, 0.11, 0.018, 0.005, 1, L.smooth));
    const kickFront = markNamedPart(makeMesh('wall_kickplate_front', kickGeo, matMetal));
    kickFront.position.set(0, 0.065, frontZ + 0.022);
    const kickBack = makeMesh('wall_kickplate_back', kickGeo, matDarkMetal);
    kickBack.position.set(0, 0.065, backZ - 0.022);
    animGroup.add(kickFront, kickBack);
    kickGeo.dispose();

    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trimW, 0.036, 0.044, 0.008, 1, L.smooth));
    const dadoCapFront = markNamedPart(makeMesh('wall_dado_cap_front', dadoCapGeo, matMetal));
    dadoCapFront.position.set(0, L.dadoH + 0.012, frontZ + 0.018);
    const dadoCapBack = makeMesh('wall_dado_cap_back', dadoCapGeo, matDarkMetal);
    dadoCapBack.position.set(0, L.dadoH + 0.012, backZ - 0.018);
    animGroup.add(dadoCapFront, dadoCapBack);
    dadoCapGeo.dispose();

    // Vertical end reveal channels (strictly inset inboard of x = +-1.000m)
    const revealGeo = makeRoundedBox(0.042, shaftH - 0.02, 0.032, 0.007, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rev = makeMesh(`wall_side_reveal_${tag}`, revealGeo, matDarkMetal);
        rev.position.set(sgn * 0.968, shaftMidY, frontZ + 0.008);
        animGroup.add(rev);
    }
    revealGeo.dispose();

    // 2. Sculpted Vertical Architectural Ribs (+Z Hero Facade)
    const ribClearH = shaftH - (hasLightStrip ? 0.12 : 0.06);
    const ribMidY = L.dadoH + 0.03 + ribClearH * 0.5;
    const ribPitch = L.ribSpanW / Math.max(1, ribCount - 1);
    const ribBaseW = Math.min(0.095, ribPitch * 0.56);
    const ribFaceW = ribBaseW * 0.72;
    const ribProfile = [
        [-ribBaseW * 0.5, 0],
        [ribBaseW * 0.5, 0],
        [ribFaceW * 0.5, L.ribDepth],
        [-ribFaceW * 0.5, L.ribDepth]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribProfile, ribClearH, 0.008, {
        axis: 'y', cornerRadius: 0.006, bevelSegments: 2
    }));
    for (let i = 0; i < ribCount; i++) {
        const rx = -L.ribSpanW * 0.5 + i * ribPitch;
        const rib = makeMesh(`wall_rib_${i + 1}`, ribGeo, matRib);
        if (i === 0 || i === ribCount - 1) markNamedPart(rib);
        rib.position.set(rx, ribMidY, frontZ - 0.014);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Horizontal anodized rib clamping bars
    const clampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ribSpanW + ribBaseW + 0.04, 0.034, 0.028, 0.006, 1, L.smooth));
    const clampBot = markNamedPart(makeMesh('wall_rib_clamp_bot', clampBarGeo, matDarkMetal));
    clampBot.position.set(0, L.dadoH + 0.16, frontZ + 0.012);
    const clampTop = markNamedPart(makeMesh('wall_rib_clamp_top', clampBarGeo, matDarkMetal));
    clampTop.position.set(0, L.wallH - L.topH - (hasLightStrip ? 0.17 : 0.11), frontZ + 0.012);
    animGroup.add(clampBot, clampTop);
    clampBarGeo.dispose();

    // 3. Top Trim / Cornice Architecture (3 distinct structural silhouettes)
    const topBaseGeo = makeRoundedBox(L.wallW, L.topH, L.wallD + 0.024, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const topBase = markNamedPart(makeMesh('wall_top_header', topBaseGeo, matDado));
    topBase.position.set(0, L.wallH - L.topH * 0.5, 0);
    animGroup.add(topBase);
    topBaseGeo.dispose();

    if (topTrimStyle === 'cove_cornice') {
        const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trimW, 0.088, L.wallD + 0.11, 0.012, 1, L.smooth));
        const crown = markNamedPart(makeMesh('wall_cornice_crown', crownGeo, matMetal));
        crown.position.set(0, L.wallH - 0.048, 0.018);
        animGroup.add(crown);
        crownGeo.dispose();

        const soffitGeo = makeRoundedBox(L.trimW - 0.02, 0.036, 0.068, 0.008, 1, L.smooth);
        const soffit = makeMesh('wall_cornice_soffit', soffitGeo, matDarkMetal);
        soffit.position.set(0, L.wallH - L.topH + 0.024, frontZ + 0.032);
        animGroup.add(soffit);
        soffitGeo.dispose();
    } else if (topTrimStyle === 'flush_cap') {
        const capStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trimW, 0.028, 0.036, 0.006, 1, L.smooth));
        const capFront = markNamedPart(makeMesh('wall_flush_trim_front', capStripGeo, matMetal));
        capFront.position.set(0, L.wallH - 0.036, frontZ + 0.016);
        const capBack = makeMesh('wall_flush_trim_back', capStripGeo, matDarkMetal);
        capBack.position.set(0, L.wallH - 0.036, backZ - 0.016);
        animGroup.add(capFront, capBack);
        capStripGeo.dispose();
    } else {
        const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trimW, 0.044, 0.088, 0.008, 1, L.smooth));
        const flangeTop = markNamedPart(makeMesh('wall_truss_flange_top', flangeGeo, matMetal));
        flangeTop.position.set(0, L.wallH - 0.032, frontZ + 0.032);
        const flangeBot = markNamedPart(makeMesh('wall_truss_flange_bot', flangeGeo, matMetal));
        flangeBot.position.set(0, L.wallH - L.topH + 0.032, frontZ + 0.032);
        animGroup.add(flangeTop, flangeBot);
        flangeGeo.dispose();

        const yTop = L.wallH - 0.038;
        const yBot = L.wallH - L.topH + 0.038;
        const zTruss = frontZ + 0.046;
        const nodesX = [-0.88, -0.44, 0.0, 0.44, 0.88];
        for (let i = 0; i < nodesX.length - 1; i++) {
            const pA = [nodesX[i], i % 2 === 0 ? yBot : yTop, zTruss];
            const pB = [nodesX[i + 1], i % 2 === 0 ? yTop : yBot, zTruss];
            makeStrutBetween(`wall_truss_diag_${i + 1}`, pA, pB, 0.014, matDarkMetal, { embed: 0.012, radialSeg: 6, parent: animGroup });
        }
        const gussetGeo = makeRoundedBox(0.052, L.topH - 0.04, 0.056, 0.006, 1, L.smooth);
        for (const [gi, gx] of [-0.90, 0.0, 0.90].entries()) {
            const gus = makeMesh(`wall_truss_gusset_${gi + 1}`, gussetGeo, matDarkMetal);
            gus.position.set(gx, L.wallH - L.topH * 0.5, frontZ + 0.036);
            animGroup.add(gus);
        }
        gussetGeo.dispose();
    }

    // Top-down alignment lugs (visible from top_down view, inset inboard of x = +-1.0m)
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.032, 0.11, 0.008, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`wall_top_lug_${tag}`, lugGeo, matMetal);
        lug.position.set(sgn * 0.62, L.wallH + 0.008, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 4. Optional Linear Cove Light Strip (<= 10% localized accent emissive)
    if (hasLightStrip) {
        const lightY = L.wallH - L.topH - 0.032;
        const housingGeo = makeRoundedBox(L.ribSpanW + 0.08, 0.048, 0.046, 0.008, 1, L.smooth);
        const housing = markNamedPart(makeMesh('wall_light_housing', housingGeo, matDarkMetal));
        housing.position.set(0, lightY, frontZ + 0.016);
        animGroup.add(housing);
        housingGeo.dispose();

        const diffGeo = makeRoundedBox(L.ribSpanW + 0.02, 0.022, 0.026, 0.005, 1, L.smooth);
        const diffuser = markNamedPart(makeMesh('wall_light_diffuser', diffGeo, matGlow, false));
        diffuser.position.set(0, lightY - 0.006, frontZ + 0.034);
        animGroup.add(diffuser);
        diffGeo.dispose();

        const capGeo = makeRoundedBox(0.034, 0.056, 0.056, 0.006, 1, L.smooth);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const endCap = makeMesh(`wall_light_cap_${tag}`, capGeo, matMetal);
            endCap.position.set(sgn * (L.ribSpanW * 0.5 + 0.045), lightY, frontZ + 0.018);
            animGroup.add(endCap);
        }
        capGeo.dispose();
    }

    // 5. Rear Architectural Detailing (-Z Back-3/4 Polish: recessed service bay, ribs, rails, bolts & stencil decal)
    const rearBayH = shaftH * 0.56;
    const rearBay = markNamedPart(makeMesh('wall_rear_recess_bay', makeRecessedPanel(1.36, rearBayH, 0.054, 0.065, 0.022, 0.008, { face: '-z' }), matDado));
    rearBay.position.set(0, shaftMidY + 0.04, backZ - 0.014);
    animGroup.add(rearBay);

    const rearStrutGeo = makeRoundedBox(0.068, shaftH - 0.08, 0.038, 0.008, 1, L.smooth);
    for (const [si, sx] of [-0.82, 0.0, 0.82].entries()) {
        const strut = makeMesh(`wall_rear_strut_${si + 1}`, rearStrutGeo, matDarkMetal);
        strut.position.set(sx, shaftMidY, backZ - 0.010);
        animGroup.add(strut);
    }
    rearStrutGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.86, 0.056, 0.034, 0.007, 1, L.smooth));
    const railTop = markNamedPart(makeMesh('wall_rear_rail_top', railGeo, matMetal));
    railTop.position.set(0, L.wallH - L.topH - 0.16, backZ - 0.018);
    const railBot = markNamedPart(makeMesh('wall_rear_rail_bot', railGeo, matMetal));
    railBot.position.set(0, L.dadoH + 0.18, backZ - 0.018);
    animGroup.add(railTop, railBot);
    railGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltPositions = [
        [-0.82, L.wallH - L.topH - 0.16],
        [0.82, L.wallH - L.topH - 0.16],
        [-0.82, L.dadoH + 0.18],
        [0.82, L.dadoH + 0.18]
    ];
    for (let i = 0; i < boltPositions.length; i++) {
        const bolt = makeMesh(`wall_rear_bolt_${i + 1}`, boltGeo, matDarkMetal);
        bolt.position.set(boltPositions[i][0], boltPositions[i][1], backZ - 0.032);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    mountSurfaceDecal('wall_rear_spec_decal', dadoMesh, decalSpec, [0.36, 0.18], {
        face: '-z',
        surfaceOffset: 0.0045,
        offsetUV: [0.58, 0.03],
        parent: animGroup
    });

    // 6. Standard Modular 2m Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, shaftMidY, frontZ + L.ribDepth], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_panel', type: 'box', parentNode: animGroup, layer: 'architecture' });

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