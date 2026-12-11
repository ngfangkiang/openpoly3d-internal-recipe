// Asset: modular_brutalist_concrete_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked brutalist concrete wall module with 3-tier dado-shaft-cornice massing, cantilevered brise-soleil fins, rear service niche, and optional conduit/bulkhead sconce.

export const meta = {
    id: 'modular_brutalist_concrete_wall',
    name: 'Modular Brutalist Concrete Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'architectural_cover'],
    sceneTags: ['brutalist', 'concrete', 'wall', 'modular', 'architecture', 'bunker', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'raw_beton', options: ['raw_beton', 'weathered_bunker', 'warm_travertine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        ribColumns: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasConduitAndLight: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Raw Beton Module',
            values: { colorway: 'raw_beton', accentColor: '', wallHeight: 3.0, ribColumns: 3, hasConduitAndLight: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Concrete',
            values: { colorway: 'raw_beton', accentColor: '', wallHeight: 2.6, ribColumns: 2, hasConduitAndLight: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Travertine Baffle',
            values: { colorway: 'warm_travertine', accentColor: '', wallHeight: 3.4, ribColumns: 4, hasConduitAndLight: true, nightMode: false }
        },
        night_or_state: {
            label: 'Bunker Night Patrol',
            values: { colorway: 'weathered_bunker', accentColor: '#FF9E2C', wallHeight: 3.2, ribColumns: 3, hasConduitAndLight: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Heavy 4-Fin Bunker',
            values: { colorway: 'weathered_bunker', accentColor: '#00E5FF', wallHeight: 3.2, ribColumns: 4, hasConduitAndLight: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_brutalist_corner_pillar',
        'modular_brutalist_blast_door',
        'modular_brutalist_balcony_slab',
        'modular_brutalist_stair_core'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['raw_beton', 'weathered_bunker', 'warm_travertine'], 'raw_beton');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const ribColumns = clampInt(options.ribColumns, 2, 4, 3);
    const hasConduitAndLight = options.hasConduitAndLight !== undefined ? Boolean(options.hasConduitAndLight) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, ribColumns, hasConduitAndLight, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        raw_beton: {
            concrete: '#8B9096',
            trim: '#636972',
            shadowTrim: '#4B5058',
            steel: '#373D45',
            brass: '#B89352',
            glass: '#A8D8EE',
            glow: '#FF9E2C',
            stencil: '#272C33'
        },
        weathered_bunker: {
            concrete: '#6F777E',
            trim: '#4E565E',
            shadowTrim: '#394047',
            steel: '#2E343B',
            brass: '#9E7848',
            glass: '#89C4DF',
            glow: '#00E5FF',
            stencil: '#1E2329'
        },
        warm_travertine: {
            concrete: '#B7A995',
            trim: '#8E7F6B',
            shadowTrim: '#6E6150',
            steel: '#403B36',
            brass: '#C99B4E',
            glass: '#B8D8E6',
            glow: '#FF9E2C',
            stencil: '#332C24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.raw_beton;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.46;
    const corniceH = 0.30;
    const shaftH = wallHeight - dadoH - corniceH;
    const bayH = shaftH - 0.24;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        coreD: 0.24,
        dadoH,
        dadoD: 0.38,
        corniceH,
        corniceD: 0.42,
        shaftH,
        shaftCenterY: dadoH + shaftH * 0.5,
        bayW: 1.46,
        bayH,
        bayD: 0.14,
        bayCenterZ: 0.18,
        rearNicheW: 1.38,
        rearNicheH: bayH * 0.80,
        rearNicheD: 0.10,
        rearNicheCenterZ: -0.16,
        pilasterW: 0.22,
        pilasterX: 0.86,
        pilasterD: 0.34,
        ribColumns,
        hasConduitAndLight: hasConduitAndLight ? 1 : 0,
        smoothness: Math.min(2.65, Math.max(2.15, roleProfile.smoothness || 2.35)),
        rCone: 0.024,
        rPipe: 0.022,
        rLug: 0.042
    });

    const matConcrete = makeMat('mat_brutal_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.45,
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_brutal_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: 'stone',
        normalScale: 0.38,
        weathering: 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matShadowTrim = makeMat('mat_brutal_shadow_trim', 'secondary_trim', {
        color: pal.shadowTrim,
        roughness: 0.82,
        metalness: 0.05,
        aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_brutal_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.30,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_brutal_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_brutal_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.52,
        depthWrite: false
    });
    const matEmissive = makeMat('mat_brutal_emissive', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    const matStencilDecal = makeCanvasDecal('mat_brutal_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stencil;
        ctx.fillStyle = pal.stencil;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillRect(14, 14, 24, h - 28);
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // B2', 58, h * 0.38, w - 82);
        ctx.font = 'bold 28px monospace';
        ctx.fillText('MOD-200M PRECAST', 58, h * 0.72, w - 82);
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(w - 92 + i * 18, h * 0.60, 10, 34);
        }
    }, {
        width: 512,
        height: 192,
        roughness: 0.86,
        metalness: 0.02,
        transparent: true,
        alphaTest: 0.12
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.raw_beton;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brutal_concrete) matByName.mat_brutal_concrete.color.set(p.concrete);
        if (matByName.mat_brutal_trim) matByName.mat_brutal_trim.color.set(p.trim);
        if (matByName.mat_brutal_shadow_trim) matByName.mat_brutal_shadow_trim.color.set(p.shadowTrim);
        if (matByName.mat_brutal_steel) matByName.mat_brutal_steel.color.set(p.steel);
        if (matByName.mat_brutal_brass) matByName.mat_brutal_brass.color.set(p.brass);
        if (matByName.mat_brutal_glass) matByName.mat_brutal_glass.color.set(p.glass);
        if (matByName.mat_brutal_emissive) {
            matByName.mat_brutal_emissive.color.set(g);
            setDayEmissive(matByName.mat_brutal_emissive, g, 0.25);
            setNightEmissive(matByName.mat_brutal_emissive, g, 1.60);
        }
    });

    // ---- Tier 1: Heavy Brutalist Dado Plinth (flush 2.000m on X) ----
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.014, {
        segments: 2,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });
    const dadoPlinth = markNamedPart(makeMesh('wall_dado_plinth', dadoGeo, matTrim));
    dadoPlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoPlinth);
    dadoGeo.dispose();

    const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.055, 0.026, 0.006, 1, 2.4));
    const kickFront = markNamedPart(makeMesh('wall_dado_kick_front', kickGeo, matSteel));
    kickFront.position.set(0, 0.036, L.dadoD * 0.5 + 0.006);
    const kickBack = makeMesh('wall_dado_kick_back', kickGeo, matSteel);
    kickBack.position.set(0, 0.036, -(L.dadoD * 0.5 + 0.006));
    animGroup.add(kickFront, kickBack);
    kickGeo.dispose();

    const stencilMesh = mountSurfaceDecal('dado_sector_stencil', dadoPlinth, matStencilDecal, [0.56, 0.21], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0.52, 0.03],
        conformToSurface: 'auto'
    });
    if (stencilMesh) markNamedPart(stencilMesh);

    // ---- Tier 2: Main Structural Core & Flanking Brutalist Pilasters ----
    const coreGeo = makeRoundedBox(L.wallW, L.shaftH, L.coreD, 0.010, {
        segments: 1,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });
    const wallCore = markNamedPart(makeMesh('wall_core_main', coreGeo, matConcrete));
    wallCore.position.set(0, L.shaftCenterY, 0);
    animGroup.add(wallCore);
    coreGeo.dispose();

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH - 0.016, L.pilasterD, 0.016, 2, L.smoothness));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pilaster = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * L.pilasterX, L.shaftCenterY, 0);
        animGroup.add(pilaster);
    }
    pilasterGeo.dispose();

    // ---- Front Recessed Brutalist Coffer Bay & Cantilevered Brise-Soleil Fins ----
    const cofferGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.095, 0.090, 0.012, { upAxis: '+z' });
    const cofferBay = markNamedPart(makeMesh('wall_coffer_bay', cofferGeo, matConcrete));
    cofferBay.position.set(0, L.shaftCenterY, L.bayCenterZ);
    animGroup.add(cofferBay);
    cofferGeo.dispose();

    const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.04, 0.075, 0.14, 0.010, 2, 2.4));
    const cofferLintel = markNamedPart(makeMesh('coffer_lintel_beam', lintelGeo, matShadowTrim));
    cofferLintel.position.set(0, L.shaftCenterY + L.bayH * 0.5 - 0.032, L.bayCenterZ + 0.045);
    const cofferSill = markNamedPart(makeMesh('coffer_sill_ledge', lintelGeo, matShadowTrim));
    cofferSill.position.set(0, L.shaftCenterY - L.bayH * 0.5 + 0.032, L.bayCenterZ + 0.045);
    animGroup.add(cofferLintel, cofferSill);
    lintelGeo.dispose();

    const finH = L.bayH - 0.16;
    const finPts = [
        [-0.075, -finH * 0.5],
        [0.068, -finH * 0.5 + 0.06],
        [0.088, finH * 0.5 - 0.04],
        [-0.075, finH * 0.5]
    ];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.076, 0.010, {
        axis: 'x',
        cornerRadius: 0.010,
        bevelSegments: 2
    }));
    const finSpanW = L.bayW - 0.34;
    for (let i = 0; i < L.ribColumns; i++) {
        const t = L.ribColumns === 1 ? 0.5 : i / (L.ribColumns - 1);
        const fx = -finSpanW * 0.5 + t * finSpanW;
        const fin = markNamedPart(makeMesh(`brutal_fin_${i + 1}`, finGeo, matTrim));
        fin.position.set(fx, L.shaftCenterY, L.bayCenterZ + 0.025);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // ---- Rear Service Niche & Structural Buttress Ribs (Back-3/4 Polish) ----
    const rearNicheGeo = makeRecessedPanel(L.rearNicheW, L.rearNicheH, L.rearNicheD, 0.085, 0.058, 0.010, { upAxis: '-z' });
    const rearNiche = markNamedPart(makeMesh('wall_rear_niche', rearNicheGeo, matTrim));
    rearNiche.position.set(0, L.shaftCenterY, L.rearNicheCenterZ);
    animGroup.add(rearNiche);
    rearNicheGeo.dispose();

    const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, L.rearNicheH - 0.16, 0.070, 0.008, 1, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rRib = makeMesh(`rear_buttress_rib_${tag}`, rearRibGeo, matShadowTrim);
        rRib.position.set(sgn * 0.32, L.shaftCenterY, L.rearNicheCenterZ - 0.015);
        animGroup.add(rRib);
    }
    rearRibGeo.dispose();

    const rearVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.24, 0.036, 0.006, 1, 2.4));
    const rearVent = markNamedPart(makeMesh('rear_vent_grille', rearVentGeo, matSteel));
    rearVent.position.set(0, L.shaftCenterY - L.rearNicheH * 0.24, L.rearNicheCenterZ - 0.012);
    animGroup.add(rearVent);
    rearVentGeo.dispose();

    // ---- Concrete Formwork Tie-Rod Cone Plugs & Anti-Tiling Board-Form Relief ----
    const coneProfile = [
        [0, 0],
        [L.rCone, 0],
        [L.rCone * 0.78, 0.018],
        [L.rCone * 0.42, 0.024],
        [0, 0.024]
    ];
    const coneGeo = makeLatheProfile(coneProfile, 10);
    const tieCoords = [
        [-L.pilasterX, L.dadoH + L.shaftH * 0.22, L.pilasterD * 0.5 - 0.006, 1],
        [-L.pilasterX, L.dadoH + L.shaftH * 0.78, L.pilasterD * 0.5 - 0.006, 1],
        [L.pilasterX, L.dadoH + L.shaftH * 0.22, L.pilasterD * 0.5 - 0.006, 1],
        [L.pilasterX, L.dadoH + L.shaftH * 0.78, L.pilasterD * 0.5 - 0.006, 1],
        [-L.pilasterX, L.shaftCenterY, -(L.pilasterD * 0.5 - 0.006), -1],
        [L.pilasterX, L.shaftCenterY, -(L.pilasterD * 0.5 - 0.006), -1]
    ];
    for (let i = 0; i < tieCoords.length; i++) {
        const [cx, cy, cz, dir] = tieCoords[i];
        const cone = makeMesh(`tie_cone_${i + 1}`, coneGeo, matBrass);
        cone.position.set(cx, cy, cz);
        cone.rotation.x = dir > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        animGroup.add(cone);
    }
    coneGeo.dispose();

    const reliefSpecs = [
        [-0.44, L.dadoH + 0.06, L.coreD * 0.5 + 0.005, 0.36, 0.09],
        [0.42, L.wallH - L.corniceH - 0.06, L.coreD * 0.5 + 0.005, 0.40, 0.08],
        [-0.36, L.wallH - L.corniceH - 0.07, -(L.coreD * 0.5 + 0.005), 0.46, 0.09]
    ];
    for (let i = 0; i < reliefSpecs.length; i++) {
        const [rx, ry, rz, rw, rh] = reliefSpecs[i];
        const tilt = (rand() - 0.5) * 0.018;
        const rGeo = makeRoundedBox(rw, rh, 0.018, 0.004, 1, 2.4);
        const rPanel = makeMesh(`board_form_panel_${i + 1}`, rGeo, matShadowTrim);
        rPanel.position.set(rx, ry, rz);
        rPanel.rotation.z = tilt;
        animGroup.add(rPanel);
        rGeo.dispose();
    }

    // ---- Tier 3: Cantilevered Brutalist Cornice Crown & Top-Down Parapet Detail ----
    const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.corniceD, 0.016, {
        segments: 2,
        smoothness: L.smoothness,
        flatAxes: ['x']
    });
    const wallCornice = markNamedPart(makeMesh('wall_cornice_main', corniceGeo, matTrim));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);
    corniceGeo.dispose();

    const dripGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.94, 0.044, 0.032, 0.006, 1, 2.5));
    const dripFront = makeMesh('cornice_drip_front', dripGeo, matShadowTrim);
    dripFront.position.set(0, L.wallH - L.corniceH + 0.032, L.corniceD * 0.5 + 0.006);
    const dripBack = makeMesh('cornice_drip_back', dripGeo, matShadowTrim);
    dripBack.position.set(0, L.wallH - L.corniceH + 0.032, -(L.corniceD * 0.5 + 0.006));
    animGroup.add(dripFront, dripBack);
    dripGeo.dispose();

    const parapetGeo = makeRoundedBox(1.92, 0.042, 0.072, 0.008, 1, 2.5);
    const parapetFront = makeMesh('roof_parapet_rail_f', parapetGeo, matConcrete);
    parapetFront.position.set(0, L.wallH + 0.012, L.corniceD * 0.5 - 0.048);
    const parapetBack = makeMesh('roof_parapet_rail_b', parapetGeo, matConcrete);
    parapetBack.position.set(0, L.wallH + 0.012, -(L.corniceD * 0.5 - 0.048));
    animGroup.add(parapetFront, parapetBack);
    parapetGeo.dispose();

    const lugPlateGeo = makeRoundedBox(0.14, 0.022, 0.10, 0.005, 1, 2.4);
    const lugRingGeo = new THREE.TorusGeometry(L.rLug, 0.012, 6, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const plate = makeMesh(`roof_lug_plate_${tag}`, lugPlateGeo, matSteel);
        plate.position.set(sgn * 0.62, L.wallH + 0.004, 0);
        const ring = makeMesh(`roof_lift_lug_${tag}`, lugRingGeo, matSteel);
        ring.position.set(sgn * 0.62, L.wallH + 0.028, 0);
        animGroup.add(plate, ring);
    }
    lugPlateGeo.dispose();
    lugRingGeo.dispose();

    // ---- Optional Conduit Pipe & Asymmetric Brutalist Bulkhead Sconce ----
    if (hasConduitAndLight) {
        const pipeX = -L.pilasterX + 0.02;
        const pipeZ = L.pilasterD * 0.5 + 0.032;
        const pipePts = [
            [pipeX, L.dadoH - 0.02, pipeZ],
            [pipeX, L.shaftCenterY, pipeZ],
            [pipeX, L.wallH - L.corniceH - 0.14, pipeZ],
            [pipeX + 0.06, L.wallH - L.corniceH - 0.08, pipeZ - 0.02]
        ];
        const conduitGeo = makeTaperedTube(pipePts, L.rPipe, 14, 8, { capEnds: true });
        const conduitPipe = markNamedPart(makeMesh('steel_conduit_pipe', conduitGeo, matSteel));
        animGroup.add(conduitPipe);
        conduitGeo.dispose();

        const clampGeo = makeRoundedBox(0.072, 0.032, 0.056, 0.006, 1, 2.4);
        for (const [ci, frac] of [[1, 0.20], [2, 0.52], [3, 0.80]]) {
            const cMesh = makeMesh(`conduit_clamp_${ci}`, clampGeo, matBrass);
            cMesh.position.set(pipeX, L.dadoH + L.shaftH * frac, pipeZ - 0.014);
            animGroup.add(cMesh);
        }
        clampGeo.dispose();

        const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.14, 0.075, 0.008, 1, 2.4));
        const jBox = markNamedPart(makeMesh('conduit_junction_box', jBoxGeo, matSteel));
        jBox.position.set(pipeX, L.dadoH + L.shaftH * 0.36, pipeZ - 0.008);
        animGroup.add(jBox);
        jBoxGeo.dispose();

        const lampX = L.pilasterX;
        const lampY = L.dadoH + L.shaftH * 0.66;
        const lampZ = L.pilasterD * 0.5 + 0.042;

        const hoodGeo = makeRecessedPanel(0.15, 0.24, 0.095, 0.024, 0.055, 0.008, { upAxis: '+z' });
        const lampHood = markNamedPart(makeMesh('bulkhead_lamp_hood', hoodGeo, matSteel));
        lampHood.position.set(lampX, lampY, lampZ);
        animGroup.add(lampHood);
        hoodGeo.dispose();

        const emitterGeo = makeRoundedBox(0.082, 0.165, 0.024, 0.006, 1, 2.4);
        const lampEmitter = markNamedPart(makeMesh('bulkhead_lamp_emitter', emitterGeo, matEmissive, false));
        lampEmitter.position.set(lampX, lampY, lampZ + 0.006);
        animGroup.add(lampEmitter);
        emitterGeo.dispose();

        const lensGeo = makeRoundedBox(0.096, 0.184, 0.018, 0.005, 1, 2.4);
        const lampLens = makeMesh('bulkhead_lamp_lens', lensGeo, matGlass, false);
        lampLens.position.set(lampX, lampY, lampZ + 0.028);
        animGroup.add(lampLens);
        lensGeo.dispose();

        const guardGeo = makeRoundedBox(0.13, 0.014, 0.022, 0.004, 1, 2.4);
        for (const [gi, gy] of [[1, -0.045], [2, 0.045]]) {
            const bar = makeMesh(`bulkhead_guard_bar_${gi}`, guardGeo, matSteel);
            bar.position.set(lampX, lampY + gy, lampZ + 0.042);
            animGroup.add(bar);
        }
        guardGeo.dispose();
    }

    // ---- Modular 2m Snap Sockets & Architecture Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['modular_wall'],
        provides: 'modular_wall'
    });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], {
        accepts: ['modular_wall'],
        provides: 'modular_wall'
    });
    addSocket('wall_mount', animGroup, [0, L.shaftCenterY, L.bayCenterZ + L.bayD * 0.5 + 0.04], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(animGroup, {
        name: 'col_wall_main',
        type: 'box',
        parentNode: animGroup,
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