// Asset: modular_metal_hangar_wall | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid-locked 2.000m seamless hangar bay wall
export const meta = {
    id: 'modular_metal_hangar_wall',
    name: 'Modular Metal Hangar Wall',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'industrial_bulkhead'],
    sceneTags: ['hangar', 'metal', 'wall', 'modular', 'industrial', 'warehouse', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'military_olive', 'safety_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'beam_cap', options: ['beam_cap', 'vent_hood', 'catwalk_rail'] },
        hasConduitPipes: { type: 'boolean', group: 'structure', default: true },
        hasBulkheadLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Hangar Bay',
            values: { colorway: 'orbital_slate', accentColor: '', wallHeight: 3.0, topTrimStyle: 'beam_cap', hasConduitPipes: true, hasBulkheadLight: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Bulkhead',
            values: { colorway: 'orbital_slate', accentColor: '', wallHeight: 2.6, topTrimStyle: 'beam_cap', hasConduitPipes: false, hasBulkheadLight: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Catwalk Hangar',
            values: { colorway: 'military_olive', accentColor: '', wallHeight: 3.4, topTrimStyle: 'catwalk_rail', hasConduitPipes: true, hasBulkheadLight: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Hangar',
            values: { colorway: 'orbital_slate', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'vent_hood', hasConduitPipes: true, hasBulkheadLight: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Ochre Vent Bulkhead',
            values: { colorway: 'safety_ochre', accentColor: '#00E5FF', wallHeight: 3.2, topTrimStyle: 'vent_hood', hasConduitPipes: false, hasBulkheadLight: true, nightMode: false }
        }
    },
    relatedAssets: ['industrial_hangar_blast_door', 'modular_hangar_corner_pillar', 'warehouse_pallet_rack_2m', 'hangar_overhead_gantry_crane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'military_olive', 'safety_ochre'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['beam_cap', 'vent_hood', 'catwalk_rail'], 'beam_cap');
    const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
    const hasBulkheadLight = options.hasBulkheadLight !== undefined ? Boolean(options.hasBulkheadLight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasConduitPipes, hasBulkheadLight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_slate: {
            panel: '#6E7A88',
            frame: '#3A424D',
            dado: '#545B64',
            hazard: '#E0A028',
            steel: '#B2BECB',
            glow: '#FF9E2C'
        },
        military_olive: {
            panel: '#63705B',
            frame: '#394036',
            dado: '#4F544B',
            hazard: '#D49B35',
            steel: '#A8B2AA',
            glow: '#FFB347'
        },
        safety_ochre: {
            panel: '#B8843B',
            frame: '#3E434B',
            dado: '#585E66',
            hazard: '#2E333B',
            steel: '#BAC4CE',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = roleProfile.smoothness || 2.45;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.48,
        corniceH: 0.24,
        midBeltY: 1.44,
        midBeltH: 0.11,
        stanchionX: 0.85,
        stanchionW: 0.16,
        stanchionD: 0.364,
        louverBayY: wallHeight - 0.78,
        louverBayW: 1.08,
        louverBayH: 0.68,
        rearBayY: 1.32,
        rearBayW: 0.94,
        rearBayH: 0.82,
        rPipe: 0.026,
        rRivet: 0.015,
        rLamp: 0.068
    });

    const matPanel = makeMat('mat_hangar_panel', 'primary_surface', {
        color: pal.panel,
        roughness: 0.70,
        metalness: 0.18,
        hdrMetalness: 0.36,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_hangar_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.54,
        metalness: 0.38,
        hdrMetalness: 0.74,
        microTexture: true,
        microKind: 'metal',
        aoYRange: [0, L.wallH]
    });
    const matDado = makeMat('mat_hangar_dado', 'stone_mineral', {
        color: pal.dado,
        roughness: 0.86,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        aoYRange: [0, L.wallH]
    });
    const matHazard = makeMat('mat_hangar_hazard', 'cloth_accent', {
        color: pal.hazard,
        roughness: 0.46,
        metalness: 0.12
    });
    const matSteel = makeMat('mat_hangar_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_hangar_glass', 'glass_clear', {
        color: '#C8E6F5',
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.42,
        depthWrite: false
    });
    const matGlow = makeMat('mat_hangar_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const frontDecalMat = makeCanvasDecal('decal_hangar_bay', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B313A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E0A028';
        ctx.fillRect(0, 0, w, 34);
        ctx.fillStyle = '#232830';
        for (let x = -40; x < w + 40; x += 44) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + 22, 0);
            ctx.lineTo(x + 4, 34);
            ctx.lineTo(x - 18, 34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#9AA6B4';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 42, w - 16, h - 50);
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BAY 04', w * 0.5, h * 0.50, w - 40);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('HANGAR SECTOR // 2M', w * 0.5, h * 0.78, w - 40);
    }, { width: 512, height: 256, roughness: 0.52, metalness: 0.12 });

    const rearDecalMat = makeCanvasDecal('decal_hangar_service', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#323842';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E0A028';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E0A028';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HIGH VOLTAGE', w * 0.5, h * 0.38, w - 48);
        ctx.fillStyle = '#D8E0E8';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('SERVICE ACCESS PANEL', w * 0.5, h * 0.68, w - 48);
    }, { width: 512, height: 256, roughness: 0.55, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hangar_panel) matByName.mat_hangar_panel.color.set(p.panel);
        if (matByName.mat_hangar_frame) matByName.mat_hangar_frame.color.set(p.frame);
        if (matByName.mat_hangar_dado) matByName.mat_hangar_dado.color.set(p.dado);
        if (matByName.mat_hangar_hazard) matByName.mat_hangar_hazard.color.set(p.hazard);
        if (matByName.mat_hangar_steel) matByName.mat_hangar_steel.color.set(p.steel);
        if (matByName.mat_hangar_glow) {
            matByName.mat_hangar_glow.color.set(g);
            setDayEmissive(matByName.mat_hangar_glow, g, 0.28);
            setNightEmissive(matByName.mat_hangar_glow, g, 1.55);
        }
    });

    const coreH = L.wallH - L.corniceH;
    const wallCore = markNamedPart(makeMesh(
        'wall_core',
        makeRoundedBox(L.wallW, coreH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matPanel
    ));
    wallCore.position.set(0, coreH * 0.5, 0);
    animGroup.add(wallCore);

    const wallCornice = markNamedPart(makeMesh(
        'wall_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.044, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] })),
        matFrame
    ));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);

    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(1.992, L.dadoH, L.wallD + 0.048, 0.014, { segments: 1, smoothness: smoothVal }),
        matDado
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.984, 0.068, 0.028, 0.010, { segments: 1, smoothness: 2.5 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const bumper = makeMesh(`dado_bumper_${tag}`, bumperGeo, matHazard);
        bumper.position.set(0, L.dadoH - 0.06, sgn * (L.wallD * 0.5 + 0.032));
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const stanchionH = coreH - L.dadoH;
    const stanchionY = L.dadoH + stanchionH * 0.5;
    const webGeo = makeRoundedBox(0.064, stanchionH, L.stanchionD - 0.036, 0.008, { segments: 1, smoothness: 2.5 });
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stanchionW, stanchionH, 0.034, 0.008, { segments: 1, smoothness: 2.5 }));
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.22, 0], [0, -0.24]],
        0.052,
        0.006,
        { axis: 'z', cornerRadius: 0.008 }
    ));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.stanchionX;
        const web = markNamedPart(makeMesh(`stanchion_web_${tag}`, webGeo, matFrame));
        web.position.set(sx, stanchionY, 0);
        animGroup.add(web);

        const flFront = makeMesh(`stanchion_flange_front_${tag}`, flangeGeo, matFrame);
        flFront.position.set(sx, stanchionY, L.stanchionD * 0.5 - 0.017);
        const flBack = makeMesh(`stanchion_flange_back_${tag}`, flangeGeo, matFrame);
        flBack.position.set(sx, stanchionY, -(L.stanchionD * 0.5 - 0.017));
        animGroup.add(flFront, flBack);

        const gusset = makeMesh(`stanchion_gusset_${tag}`, gussetGeo, matFrame);
        gusset.position.set(sx - sgn * (L.stanchionW * 0.5 - 0.01), coreH - 0.004, L.wallD * 0.5 + 0.014);
        if (sgn > 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);
    }
    webGeo.dispose();
    flangeGeo.dispose();
    gussetGeo.dispose();

    const midBeltW = (L.stanchionX - L.stanchionW * 0.5) * 2 + 0.02;
    const midBeltGeo = bakeConvexEdgeHighlight(makeRoundedBox(midBeltW, L.midBeltH, 0.036, 0.008, { segments: 1, smoothness: 2.5 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const belt = markNamedPart(makeMesh(`wall_mid_belt_${tag}`, midBeltGeo, matFrame));
        belt.position.set(0, L.midBeltY, sgn * (L.wallD * 0.5 + 0.010));
        animGroup.add(belt);
    }
    midBeltGeo.dispose();

    const lowerRibH = L.midBeltY - L.midBeltH * 0.5 - L.dadoH - 0.02;
    const lowerRibY = L.dadoH + 0.01 + lowerRibH * 0.5;
    const upperRibH = coreH - (L.midBeltY + L.midBeltH * 0.5) - 0.02;
    const upperRibY = L.midBeltY + L.midBeltH * 0.5 + 0.01 + upperRibH * 0.5;

    const lowerRibGeo = makeRoundedBox(0.068, lowerRibH, 0.030, 0.008, { segments: 1, smoothness: 2.4 });
    const upperRibGeo = makeRoundedBox(0.062, upperRibH, 0.028, 0.008, { segments: 1, smoothness: 2.4 });
    const ribXs = [-0.62, -0.31, 0.0, 0.31, 0.62];

    for (let i = 0; i < ribXs.length; i++) {
        const rx = ribXs[i];
        const ribF = makeMesh(`cladding_rib_front_${i + 1}`, lowerRibGeo, matPanel);
        ribF.position.set(rx, lowerRibY, L.wallD * 0.5 + 0.009);
        animGroup.add(ribF);

        const ribB = makeMesh(`cladding_rib_back_${i + 1}`, upperRibGeo, matPanel);
        ribB.position.set(rx, upperRibY, -(L.wallD * 0.5 + 0.008));
        animGroup.add(ribB);
    }
    lowerRibGeo.dispose();
    upperRibGeo.dispose();

    const louverBay = markNamedPart(makeMesh(
        'upper_louver_bay',
        makeRecessedPanel(L.louverBayW, L.louverBayH, 0.080, 0.065, 0.048, 0.010, { upAxis: '+z' }),
        matFrame
    ));
    louverBay.position.set(0, L.louverBayY, L.wallD * 0.5 + 0.028);
    animGroup.add(louverBay);

    const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.louverBayW - 0.16, 0.054, 0.026, 0.006, { segments: 1, smoothness: 2.4 }));
    for (let s = 0; s < 3; s++) {
        const sy = L.louverBayY + (1 - s) * 0.145;
        const slat = makeMesh(`louver_slat_${s + 1}`, slatGeo, matSteel);
        slat.position.set(0, sy, L.wallD * 0.5 + 0.044);
        slat.rotation.x = 0.34;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    const stencilPlate = markNamedPart(makeMesh(
        'stencil_plate_front',
        bakeConvexEdgeHighlight(makeRoundedBox(0.76, 0.38, 0.026, 0.006, { segments: 1, smoothness: 2.4 })),
        matFrame
    ));
    stencilPlate.position.set(0, lowerRibY, L.wallD * 0.5 + 0.022);
    animGroup.add(stencilPlate);

    mountSurfaceDecal('decal_bay_stencil', stencilPlate, frontDecalMat, [0.70, 0.34], {
        face: '+z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const rearBay = markNamedPart(makeMesh(
        'rear_utility_bay',
        makeRecessedPanel(L.rearBayW, L.rearBayH, 0.076, 0.060, 0.044, 0.010, { upAxis: '-z' }),
        matFrame
    ));
    rearBay.position.set(0, L.rearBayY, -(L.wallD * 0.5 + 0.026));
    animGroup.add(rearBay);

    const rearHatch = markNamedPart(makeMesh(
        'rear_access_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(L.rearBayW - 0.18, L.rearBayH - 0.18, 0.032, 0.008, { segments: 1, smoothness: 2.5 })),
        matPanel
    ));
    rearHatch.position.set(0, L.rearBayY, -(L.wallD * 0.5 + 0.032));
    animGroup.add(rearHatch);

    const hatchHandle = makeMesh(
        'rear_hatch_handle',
        makeRoundedBox(0.036, 0.18, 0.038, 0.008, { segments: 1, smoothness: 2.4 }),
        matSteel
    );
    hatchHandle.position.set(0.28, L.rearBayY, -(L.wallD * 0.5 + 0.056));
    animGroup.add(hatchHandle);

    mountSurfaceDecal('decal_rear_warning', rearHatch, rearDecalMat, [0.52, 0.26], {
        face: '-z',
        shape: 'rect',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.15, 0.018, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetYs = [L.dadoH + 0.16, L.midBeltY, coreH - 0.16];
    let rIdx = 1;
    for (const sgn of [-1, 1]) {
        for (const ry of rivetYs) {
            const rv = makeMesh(`stanchion_rivet_${rIdx++}`, rivetGeo, matSteel);
            rv.position.set(sgn * L.stanchionX, ry, L.stanchionD * 0.5 + 0.004);
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[-0.07, 0], [0.07, 0], [0.048, 0.11], [-0.048, 0.11]],
        0.046,
        0.008,
        { axis: 'z', cornerRadius: 0.010, holes: [[[-0.022, 0.042], [0.022, 0.042], [0.022, 0.080], [-0.022, 0.080]]] }
    ));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`roof_lifting_lug_${tag}`, lugGeo, matSteel);
        lug.position.set(sgn * 0.72, L.wallH - 0.012, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    if (topTrimStyle === 'vent_hood') {
        const hoodBase = markNamedPart(makeMesh(
            'top_vent_hood_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(1.16, 0.26, L.wallD + 0.08, 0.016, { segments: 1, smoothness: smoothVal })),
            matFrame
        ));
        hoodBase.position.set(0, L.wallH + 0.11, 0.02);
        animGroup.add(hoodBase);

        const hoodCap = makeMesh(
            'top_vent_hood_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(1.24, 0.056, L.wallD + 0.13, 0.012, { segments: 1, smoothness: smoothVal })),
            matHazard
        );
        hoodCap.position.set(0, L.wallH + 0.25, 0.03);
        animGroup.add(hoodCap);

        const ventFinGeo = makeRoundedBox(0.96, 0.028, 0.030, 0.006, { segments: 1, smoothness: 2.4 });
        for (let f = 0; f < 3; f++) {
            const vf = makeMesh(`top_vent_fin_${f + 1}`, ventFinGeo, matSteel);
            vf.position.set(0, L.wallH + 0.06 + f * 0.055, L.wallD * 0.5 + 0.062);
            vf.rotation.x = 0.28;
            animGroup.add(vf);
        }
        ventFinGeo.dispose();
    } else if (topTrimStyle === 'catwalk_rail') {
        const postGeo = makeRoundedBox(0.044, 0.42, 0.044, 0.008, { segments: 1, smoothness: 2.4 });
        const postXs = [-0.88, -0.30, 0.30, 0.88];
        for (let p = 0; p < postXs.length; p++) {
            const post = makeMesh(`catwalk_post_${p + 1}`, postGeo, matFrame);
            post.position.set(postXs[p], L.wallH + 0.19, L.wallD * 0.5 - 0.02);
            animGroup.add(post);
        }
        postGeo.dispose();

        const railGeo = makeRoundedBox(1.94, 0.036, 0.036, 0.008, { segments: 1, smoothness: 2.4 });
        const topRail = markNamedPart(makeMesh('catwalk_rail_top', railGeo, matHazard));
        topRail.position.set(0, L.wallH + 0.39, L.wallD * 0.5 - 0.02);
        const midRail = makeMesh('catwalk_rail_mid', railGeo, matSteel);
        midRail.position.set(0, L.wallH + 0.21, L.wallD * 0.5 - 0.02);
        animGroup.add(topRail, midRail);
        railGeo.dispose();
    }

    if (hasConduitPipes) {
        const pipeZ = L.wallD * 0.5 + 0.042;
        const pipePointsL = [
            [-0.66, L.dadoH - 0.02, pipeZ],
            [-0.66, L.midBeltY + 0.22, pipeZ],
            [-0.66, coreH - 0.18, pipeZ],
            [-0.66, coreH - 0.18, L.wallD * 0.5 - 0.03]
        ];
        const pipePointsR = [
            [0.66, L.dadoH - 0.02, pipeZ],
            [0.66, L.midBeltY + 0.22, pipeZ],
            [0.66, coreH - 0.18, pipeZ],
            [0.66, coreH - 0.18, L.wallD * 0.5 - 0.03]
        ];
        const pipeL = markNamedPart(makeMesh('conduit_pipe_l', makeTaperedTube(pipePointsL, L.rPipe, 14, 8), matSteel));
        const pipeR = markNamedPart(makeMesh('conduit_pipe_r', makeTaperedTube(pipePointsR, L.rPipe, 14, 8), matSteel));
        animGroup.add(pipeL, pipeR);

        const clampGeo = makeRoundedBox(0.088, 0.042, 0.072, 0.008, { segments: 1, smoothness: 2.4 });
        const clampYs = [0.88, L.midBeltY, coreH - 0.34];
        let cIdx = 1;
        for (const sgn of [-1, 1]) {
            for (const cy of clampYs) {
                const cl = makeMesh(`conduit_clamp_${cIdx++}`, clampGeo, matFrame);
                cl.position.set(sgn * 0.66, cy, pipeZ - 0.010);
                animGroup.add(cl);
            }
        }
        clampGeo.dispose();

        const valveWheel = markNamedPart(makeMesh('conduit_valve_wheel', new THREE.TorusGeometry(0.068, 0.014, 6, 12), matHazard));
        valveWheel.position.set(-0.66, 1.12, pipeZ + 0.036);
        const valveStem = makeMesh('conduit_valve_stem', new THREE.CylinderGeometry(0.014, 0.016, 0.048, 6), matSteel);
        valveStem.rotation.x = Math.PI * 0.5;
        valveStem.position.set(-0.66, 1.12, pipeZ + 0.016);
        animGroup.add(valveWheel, valveStem);
    }

    if (hasBulkheadLight) {
        const lampY = L.wallH - L.corniceH * 0.5;
        const lampZ = L.wallD * 0.5 + 0.026;
        const lampHousing = markNamedPart(makeMesh(
            'bulkhead_light_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.13, 0.076, 0.014, { segments: 1, smoothness: 2.4 })),
            matFrame
        ));
        lampHousing.position.set(0, lampY, lampZ + 0.020);

        const lampCore = markNamedPart(makeMesh(
            'bulkhead_light_core',
            makeRoundedBox(0.20, 0.068, 0.048, 0.012, { segments: 1, smoothness: 2.4 }),
            matGlow,
            false
        ));
        lampCore.position.set(0, lampY, lampZ + 0.046);

        const lampLens = makeMesh(
            'bulkhead_light_lens',
            makeRoundedBox(0.22, 0.088, 0.062, 0.014, { segments: 1, smoothness: 2.4 }),
            matGlass,
            false
        );
        lampLens.position.set(0, lampY, lampZ + 0.052);

        const guardBarGeo = makeRoundedBox(0.014, 0.11, 0.016, 0.004, { segments: 1, smoothness: 2.2 });
        for (const gx of [-0.06, 0.0, 0.06]) {
            const bar = makeMesh(`bulkhead_guard_${gx === 0 ? 'c' : gx < 0 ? 'r' : 'l'}`, guardBarGeo, matSteel);
            bar.position.set(gx, lampY, lampZ + 0.084);
            animGroup.add(bar);
        }
        guardBarGeo.dispose();

        animGroup.add(lampHousing, lampCore, lampLens);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.midBeltY, L.wallD * 0.5 + 0.028], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_hangar_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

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