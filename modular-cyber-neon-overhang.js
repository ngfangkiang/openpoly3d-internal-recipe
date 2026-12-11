// Asset: modular_cyber_neon_overhang | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m-locked cantilevered cyber street overhang with recessed service bay, neon valance, and optional holosign/conduits.
// Strictly follows modular_2m_kit seamless X-mating, shared aoYRange, and 4-view detail standards.

export const meta = {
    id: 'modular_cyber_neon_overhang',
    name: 'Modular Cyber Neon Overhang',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'overhead_shelter', 'neon_signage'],
    sceneTags: ['cyberpunk', 'neon', 'overhang', 'canopy', 'modular', 'sci_fi', 'building'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_tokyo_cyan', options: ['neo_tokyo_cyan', 'shibuya_magenta', 'corp_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        canopyDepth: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        hasHolosignAndVent: { type: 'boolean', group: 'structure', default: true },
        hasSidePylonConduits: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Neo-Tokyo Arcade',
            values: { colorway: 'neo_tokyo_cyan', accentColor: '', wallHeight: 3.0, canopyDepth: 1.15, hasHolosignAndVent: true, hasSidePylonConduits: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Shelter Bay',
            values: { colorway: 'neo_tokyo_cyan', accentColor: '', wallHeight: 2.6, canopyDepth: 0.85, hasHolosignAndVent: false, hasSidePylonConduits: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Corp Overhang',
            values: { colorway: 'corp_amber', accentColor: '', wallHeight: 3.4, canopyDepth: 1.45, hasHolosignAndVent: true, hasSidePylonConduits: true, nightMode: false }
        },
        night_or_state: {
            label: 'Shibuya Neon Night',
            values: { colorway: 'shibuya_magenta', accentColor: '#FF2E93', wallHeight: 3.0, canopyDepth: 1.30, hasHolosignAndVent: true, hasSidePylonConduits: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Conduit Alley Frame',
            values: { colorway: 'shibuya_magenta', accentColor: '#00E5FF', wallHeight: 3.2, canopyDepth: 1.00, hasHolosignAndVent: false, hasSidePylonConduits: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_cyber_shutter_door',
        'modular_cyber_corner_pylon',
        'cyber_street_vending_kiosk',
        'neon_alley_holo_billboard'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_tokyo_cyan', 'shibuya_magenta', 'corp_amber'], 'neo_tokyo_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const canopyDepth = clamp(options.canopyDepth, 0.85, 1.45, 1.15);
    const hasHolosignAndVent = options.hasHolosignAndVent !== undefined ? Boolean(options.hasHolosignAndVent) : true;
    const hasSidePylonConduits = options.hasSidePylonConduits !== undefined ? Boolean(options.hasSidePylonConduits) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway, accentColor, wallHeight, canopyDepth,
        hasHolosignAndVent, hasSidePylonConduits, nightMode
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neo_tokyo_cyan: {
            wall: '#3E4652',
            concrete: '#4E5561',
            trim: '#252B34',
            alloy: '#8C9AA8',
            neon: '#00E5FF',
            subNeon: '#FF3B6B',
            decalBg: '#161C26'
        },
        shibuya_magenta: {
            wall: '#383A4A',
            concrete: '#494B5C',
            trim: '#222330',
            alloy: '#969CAE',
            neon: '#FF3B6B',
            subNeon: '#00E5FF',
            decalBg: '#191626'
        },
        corp_amber: {
            wall: '#44484E',
            concrete: '#56595F',
            trim: '#26292E',
            alloy: '#B0A48E',
            neon: '#FF9E2C',
            subNeon: '#00E5FF',
            decalBg: '#1D1A16'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_tokyo_cyan;
    const neonHex = resolveHex(accentColor, pal.neon);
    const subNeonHex = pal.subNeon;
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const weatherMode = roleProfile.weatheringPreset === 'worn' ? 'subtle' : (roleProfile.weatheringPreset || 'subtle');

    const canopyYVal = wallHeight - 0.54;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.48,
        corniceH: 0.24,
        canopyY: canopyYVal,
        canopyH: 0.16,
        canopyD: canopyDepth,
        fasciaH: 0.22,
        alcoveW: 1.18,
        alcoveH: Math.min(1.42, canopyYVal - 0.68),
        alcoveD: 0.12,
        hasHolosignAndVent,
        hasSidePylonConduits
    });

    const matConcrete = makeMat('mat_overhang_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'stone',
        weathering: weatherMode,
        aoYRange: [0, L.wallH]
    });
    const matWall = makeMat('mat_overhang_wall', 'primary_surface', {
        color: pal.wall,
        roughness: 0.72,
        metalness: 0.08,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: weatherMode,
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_overhang_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.46,
        metalness: 0.24,
        hdrMetalness: 0.42,
        microTexture: true,
        microKind: 'metal',
        aoYRange: [0, L.wallH]
    });
    const matAlloy = makeMat('mat_overhang_alloy', 'metal_hardware', {
        color: pal.alloy,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.86,
        microTexture: true,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_overhang_lens', 'glass_clear', {
        color: '#BCEEFF',
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.72,
        depthWrite: false
    });
    const matNeon = makeMat('mat_overhang_neon', 'emissive_core', {
        color: neonHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: neonHex,
        emissiveIntensity: nightMode ? 1.75 : 0.48,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.48,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });
    const matSubNeon = makeMat('mat_overhang_sub_neon', 'emissive_core', {
        color: subNeonHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: subNeonHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: subNeonHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: subNeonHex,
        nightEmissiveIntensity: 1.55
    });

    const matBayDecal = makeCanvasDecal('mat_overhang_bay_decal', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
            bgColor: pal.decalBg,
            primaryColor: neonHex,
            accentColor: subNeonHex,
            transparentBg: false
        });
        ctx2d.fillStyle = 'rgba(14, 18, 26, 0.84)';
        ctx2d.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
        ctx2d.strokeStyle = neonHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.08, h * 0.14, w * 0.84, h * 0.72);
        ctx2d.fillStyle = neonHex;
        ctx2d.font = 'bold 58px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SEC-09', w * 0.5, h * 0.42, w * 0.74);
        ctx2d.fillStyle = '#E6F4FA';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('TRANSIT // GRID', w * 0.5, h * 0.66, w * 0.74);
        ctx2d.fillStyle = subNeonHex;
        ctx2d.fillRect(w * 0.16, h * 0.76, w * 0.68, 10);
    }, {
        width: 512,
        height: 512,
        roughness: 0.24,
        metalness: 0.08,
        transparent: false,
        emissive: neonHex,
        emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_overhang_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.decalBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = neonHex;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = subNeonHex;
        ctx2d.fillRect(28, 28, 22, h - 56);
        ctx2d.fillStyle = '#F4FBFF';
        ctx2d.font = 'bold 74px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CYBER-09', w * 0.54, h * 0.42, w * 0.76);
        ctx2d.fillStyle = neonHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('ARCADE OVERHANG', w * 0.54, h * 0.72, w * 0.76);
    }, {
        width: 512,
        height: 256,
        roughness: 0.18,
        metalness: 0.04,
        transparent: false,
        emissive: neonHex,
        emissiveIntensity: nightMode ? 1.25 : 0.38,
        dayEmissive: neonHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: neonHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo_cyan;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_overhang_concrete) matByName.mat_overhang_concrete.color.set(p.concrete);
        if (matByName.mat_overhang_wall) matByName.mat_overhang_wall.color.set(p.wall);
        if (matByName.mat_overhang_trim) matByName.mat_overhang_trim.color.set(p.trim);
        if (matByName.mat_overhang_alloy) matByName.mat_overhang_alloy.color.set(p.alloy);
        if (matByName.mat_overhang_neon) {
            matByName.mat_overhang_neon.color.set(nHex);
            setDayEmissive(matByName.mat_overhang_neon, nHex, 0.48);
            setNightEmissive(matByName.mat_overhang_neon, nHex, 1.75);
        }
        if (matByName.mat_overhang_sub_neon) {
            matByName.mat_overhang_sub_neon.color.set(p.subNeon);
            setDayEmissive(matByName.mat_overhang_sub_neon, p.subNeon, 0.35);
            setNightEmissive(matByName.mat_overhang_sub_neon, p.subNeon, 1.55);
        }
        if (matByName.mat_overhang_bay_decal) {
            setDayEmissive(matByName.mat_overhang_bay_decal, nHex, 0.22);
            setNightEmissive(matByName.mat_overhang_bay_decal, nHex, 0.85);
        }
        if (matByName.mat_overhang_sign_decal) {
            setDayEmissive(matByName.mat_overhang_sign_decal, nHex, 0.38);
            setNightEmissive(matByName.mat_overhang_sign_decal, nHex, 1.25);
        }
    });

    // ---- 1. Primary 3-Tier 2m Modular Back Wall (Flat X Mating Faces) ----
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matConcrete
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const dadoLip = makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.046, L.wallD + 0.068, 0.008, 1, smoothVal)),
        matTrim
    );
    dadoLip.position.set(0, L.dadoH + 0.023, 0);
    animGroup.add(dadoLip);

    const shaftH = L.wallH - L.dadoH - L.corniceH;
    const wallShaft = markNamedPart(makeMesh(
        'wall_main_shaft',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matWall
    ));
    wallShaft.position.set(0, L.dadoH + shaftH * 0.5, 0);
    animGroup.add(wallShaft);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice_coping',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.072, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    const roofParapetStrip = makeMesh(
        'wall_roof_cap_strip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.024, 0.036, L.wallD - 0.04, 0.008, 1, smoothVal)),
        matAlloy
    );
    roofParapetStrip.position.set(0, L.wallH + 0.014, -0.02);
    animGroup.add(roofParapetStrip);

    // ---- 2. Front Recessed Service Alcove & Cyber Display Panel ----
    const alcoveY = L.dadoH + 0.14 + L.alcoveH * 0.5;
    const alcoveMesh = markNamedPart(makeMesh(
        'front_service_alcove',
        makeRecessedPanel(L.alcoveW, L.alcoveH, L.alcoveD, 0.075, 0.078, 0.010, { upAxis: '+z' }),
        matTrim
    ));
    alcoveMesh.position.set(0, alcoveY, L.wallD * 0.5 + L.alcoveD * 0.5 - 0.022);
    animGroup.add(alcoveMesh);

    const hatchW = L.alcoveW - 0.22;
    const hatchH = L.alcoveH - 0.22;
    const serviceHatch = markNamedPart(makeMesh(
        'front_service_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, 0.032, 0.008, 1, smoothVal)),
        matAlloy
    ));
    serviceHatch.position.set(0, alcoveY, L.wallD * 0.5 + 0.022);
    animGroup.add(serviceHatch);

    mountSurfaceDecal('front_sector_decal', serviceHatch, matBayDecal, [hatchW * 0.84, hatchH * 0.78], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const kickPlate = makeMesh(
        'front_kickplate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.alcoveW + 0.16, 0.14, 0.024, 0.006, 1, smoothVal)),
        matAlloy
    );
    kickPlate.position.set(0, 0.14, L.wallD * 0.5 + 0.024);
    animGroup.add(kickPlate);

    // ---- 3. Back-3/4 Rear Architectural Details ----
    const rearAlcove = markNamedPart(makeMesh(
        'rear_service_bay',
        makeRecessedPanel(1.12, 1.18, 0.09, 0.07, 0.055, 0.008, { upAxis: '-z' }),
        matTrim
    ));
    rearAlcove.position.set(0, L.dadoH + 0.76, -L.wallD * 0.5 - 0.028);
    animGroup.add(rearAlcove);

    const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, shaftH - 0.12, 0.068, 0.010, 1, smoothVal));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`rear_buttress_rib_${tag}`, rearRibGeo, matTrim);
        rib.position.set(sgn * 0.76, L.dadoH + shaftH * 0.5, -L.wallD * 0.5 - 0.022);
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const rearUtilityBox = makeMesh(
        'rear_utility_junction',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.44, 0.09, 0.012, 1, smoothVal)),
        matAlloy
    );
    rearUtilityBox.position.set(0.0, L.dadoH + 0.76, -L.wallD * 0.5 - 0.052);
    animGroup.add(rearUtilityBox);

    // ---- 4. Cantilevered Cyber Overhang Canopy (2.000m Flat-X Mating) ----
    const canopyCenterZ = L.wallD * 0.5 + L.canopyD * 0.5 - 0.04;
    const canopyFrontZ = canopyCenterZ + L.canopyD * 0.5;

    const canopyDeck = markNamedPart(makeMesh(
        'canopy_main_deck',
        makeRoundedBox(L.wallW, L.canopyH, L.canopyD, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    canopyDeck.position.set(0, L.canopyY, canopyCenterZ);
    animGroup.add(canopyDeck);

    const fasciaFront = markNamedPart(makeMesh(
        'canopy_front_fascia',
        makeRoundedBox(L.wallW, L.fasciaH, 0.12, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matWall
    ));
    fasciaFront.position.set(0, L.canopyY - 0.01, canopyFrontZ + 0.032);
    animGroup.add(fasciaFront);

    const fasciaTrimCap = makeMesh(
        'canopy_fascia_alloy_lip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.036, 0.148, 0.008, 1, smoothVal)),
        matAlloy
    );
    fasciaTrimCap.position.set(0, L.canopyY + L.fasciaH * 0.5 + 0.006, canopyFrontZ + 0.034);
    animGroup.add(fasciaTrimCap);

    const neonBarMain = markNamedPart(makeMesh(
        'canopy_neon_front_strip',
        makeRoundedBox(L.wallW - 0.024, 0.044, 0.036, 0.012, 2, 2.2),
        matNeon,
        false
    ));
    neonBarMain.position.set(0, L.canopyY - 0.008, canopyFrontZ + 0.098);
    animGroup.add(neonBarMain);

    const neonSubStrip = makeMesh(
        'canopy_neon_lower_accent',
        makeRoundedBox(L.wallW - 0.14, 0.022, 0.024, 0.008, 1, 2.2),
        matSubNeon,
        false
    );
    neonSubStrip.position.set(0, L.canopyY - L.fasciaH * 0.5 + 0.022, canopyFrontZ + 0.092);
    animGroup.add(neonSubStrip);

    // Top-down canopy roof deck ribs & rain channels
    const roofRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.042, L.canopyD - 0.14, 0.008, 1, smoothVal));
    for (const [ri, rx] of [-0.68, 0.0, 0.68].entries()) {
        const rRib = makeMesh(`canopy_roof_rib_${ri + 1}`, roofRibGeo, matAlloy);
        rRib.position.set(rx, L.canopyY + L.canopyH * 0.5 + 0.016, canopyCenterZ - 0.02);
        animGroup.add(rRib);
    }
    roofRibGeo.dispose();

    // Underside soffit louver baffles
    const louverGeo = makeRoundedBox(L.wallW - 0.22, 0.036, 0.08, 0.006, 1, smoothVal);
    for (let li = 0; li < 3; li++) {
        const frac = 0.24 + li * 0.26;
        const louver = makeMesh(`canopy_soffit_louver_${li + 1}`, louverGeo, matAlloy);
        louver.position.set(0, L.canopyY - L.canopyH * 0.5 - 0.012, L.wallD * 0.5 + L.canopyD * frac);
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // Twin recessed soffit downlight pods
    const podHousingGeo = new THREE.CylinderGeometry(0.072, 0.086, 0.044, 12);
    const podLensGeo = new THREE.CylinderGeometry(0.056, 0.056, 0.016, 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * 0.48;
        const pz = canopyCenterZ + L.canopyD * 0.06;
        const pod = makeMesh(`canopy_downlight_pod_${tag}`, podHousingGeo, matTrim);
        pod.position.set(px, L.canopyY - L.canopyH * 0.5 - 0.014, pz);
        const lens = makeMesh(`canopy_downlight_lens_${tag}`, podLensGeo, matGlass, false);
        lens.position.set(px, L.canopyY - L.canopyH * 0.5 - 0.036, pz);
        animGroup.add(pod, lens);
    }
    podHousingGeo.dispose();
    podLensGeo.dispose();

    // ---- 5. Twin Sculpted Cantilever Gusset Brackets + Chunky Bolts ----
    const gussetDepth = Math.min(L.canopyD * 0.74, 0.92);
    const gussetDrop = 0.52;
    const gussetPts = [
        [0.0, 0.0],
        [gussetDepth, 0.0],
        [gussetDepth, -0.09],
        [0.14, -gussetDrop],
        [0.0, -gussetDrop]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.076, 0.010, { axis: 'x', cornerRadius: 0.016 }));
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, gussetDrop + 0.08, 0.038, 0.008, 1, smoothVal));
    const rBolt = 0.018;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.026, 8);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gx = sgn * 0.78;
        const gusset = markNamedPart(makeMesh(`canopy_gusset_${tag}`, gussetGeo, matTrim));
        gusset.position.set(gx, L.canopyY - L.canopyH * 0.5 + 0.02, L.wallD * 0.5 - 0.02);
        animGroup.add(gusset);

        const flange = makeMesh(`gusset_wall_flange_${tag}`, flangeGeo, matAlloy);
        flange.position.set(gx, L.canopyY - L.canopyH * 0.5 - gussetDrop * 0.5 + 0.02, L.wallD * 0.5 + 0.010);
        animGroup.add(flange);

        for (const [bi, by] of [-0.08, -gussetDrop + 0.08].entries()) {
            const bolt = makeMesh(`gusset_bolt_${tag}_${bi + 1}`, boltGeo, matAlloy);
            bolt.position.set(gx, L.canopyY - L.canopyH * 0.5 + by, L.wallD * 0.5 + 0.032);
            animGroup.add(bolt);
        }
    }
    gussetGeo.dispose();
    flangeGeo.dispose();
    boltGeo.dispose();

    // ---- 6. Optional Asymmetric Hanging Cyber Holosign + Rooftop HVAC Condenser ----
    if (L.hasHolosignAndVent) {
        const signX = 0.36;
        const signW = 0.88;
        const signH = 0.34;
        const signZ = canopyFrontZ - 0.14;
        const signY = L.canopyY - L.canopyH * 0.5 - 0.28;

        for (const [ri, rxOff] of [-0.30, 0.30].entries()) {
            const rod = makeStrutBetween(
                `holosign_drop_rod_${ri + 1}`,
                [signX + rxOff, L.canopyY - L.canopyH * 0.5 + 0.02, signZ],
                [signX + rxOff, signY + signH * 0.5 - 0.01, signZ],
                0.016,
                matAlloy,
                { embed: 0.015, radialSeg: 8, parent: animGroup }
            );
            markNamedPart(rod);
        }

        const signFrame = markNamedPart(makeMesh(
            'cyber_holosign_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.068, 0.014, 1, smoothVal)),
            matTrim
        ));
        signFrame.position.set(signX, signY, signZ);
        animGroup.add(signFrame);

        mountSurfaceDecal('holosign_face_front', signFrame, matSignDecal, [signW * 0.88, signH * 0.82], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
        mountSurfaceDecal('holosign_face_back', signFrame, matSignDecal, [signW * 0.88, signH * 0.82], {
            face: '-z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });

        const signNeonEdge = makeMesh(
            'holosign_neon_border',
            makeTaperedTube(
                [
                    [signX - signW * 0.5 - 0.014, signY - signH * 0.5 - 0.012, signZ],
                    [signX + signW * 0.5 + 0.014, signY - signH * 0.5 - 0.012, signZ]
                ],
                0.014,
                8,
                8
            ),
            matSubNeon,
            false
        );
        animGroup.add(signNeonEdge);

        // Asymmetric rooftop HVAC condenser on left side of canopy deck
        const hvacX = -0.44;
        const hvacW = 0.64;
        const hvacH = 0.34;
        const hvacD = Math.min(0.46, L.canopyD * 0.48);
        const hvacY = L.canopyY + L.canopyH * 0.5 + hvacH * 0.5 - 0.01;
        const hvacZ = canopyCenterZ - 0.06;

        const hvacBox = markNamedPart(makeMesh(
            'canopy_hvac_unit',
            makeRecessedPanel(hvacW, hvacH, hvacD, 0.05, 0.045, 0.010, { upAxis: '+z' }),
            matAlloy
        ));
        hvacBox.position.set(hvacX, hvacY, hvacZ);
        animGroup.add(hvacBox);

        const hvacTopGrill = makeMesh(
            'canopy_hvac_top_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(hvacW - 0.06, 0.034, hvacD - 0.06, 0.008, 1, smoothVal)),
            matTrim
        );
        hvacTopGrill.position.set(hvacX, hvacY + hvacH * 0.5 + 0.012, hvacZ);
        animGroup.add(hvacTopGrill);

        const hvacBeacon = makeMesh(
            'canopy_hvac_status_led',
            makeRoundedBox(0.09, 0.028, 0.024, 0.006, 1, 2.2),
            matNeon,
            false
        );
        hvacBeacon.position.set(hvacX + hvacW * 0.32, hvacY + hvacH * 0.32, hvacZ + hvacD * 0.5 + 0.008);
        animGroup.add(hvacBeacon);
    }

    // ---- 7. Optional Side Pylon Conduits, Junction Box & Upper Tension Rods ----
    if (L.hasSidePylonConduits) {
        const jBoxX = -0.78;
        const jBoxY = L.dadoH + 0.58;
        const jBox = markNamedPart(makeMesh(
            'side_power_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.34, 0.12, 0.012, 1, smoothVal)),
            matTrim
        ));
        jBox.position.set(jBoxX, jBoxY, L.wallD * 0.5 + 0.042);
        animGroup.add(jBox);

        const rPipe = 0.022;
        const pipePtsA = [
            [jBoxX - 0.04, jBoxY + 0.14, L.wallD * 0.5 + 0.048],
            [jBoxX - 0.04, L.canopyY - 0.24, L.wallD * 0.5 + 0.048],
            [jBoxX - 0.04, L.canopyY - 0.06, L.wallD * 0.5 + 0.14],
            [jBoxX - 0.04, L.canopyY, L.wallD * 0.5 + 0.26]
        ];
        const pipeA = markNamedPart(makeMesh('side_power_conduit_a', makeTaperedTube(pipePtsA, rPipe, 14, 8), matAlloy));
        animGroup.add(pipeA);

        const pipePtsB = [
            [jBoxX + 0.045, jBoxY + 0.14, L.wallD * 0.5 + 0.048],
            [jBoxX + 0.045, L.canopyY - 0.28, L.wallD * 0.5 + 0.048],
            [jBoxX + 0.045, L.canopyY - 0.08, L.wallD * 0.5 + 0.15],
            [jBoxX + 0.045, L.canopyY, L.wallD * 0.5 + 0.26]
        ];
        const pipeB = makeMesh('side_power_conduit_b', makeTaperedTube(pipePtsB, rPipe * 0.82, 14, 8), matTrim);
        animGroup.add(pipeB);

        const rRod = 0.017;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * 0.80;
            const clevisWall = makeMesh(
                `tension_clevis_wall_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.10, 0.07, 0.008, 1, smoothVal)),
                matAlloy
            );
            clevisWall.position.set(rx, L.wallH - 0.16, L.wallD * 0.5 + 0.026);
            animGroup.add(clevisWall);

            const clevisDeck = makeMesh(
                `tension_clevis_deck_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.07, 0.10, 0.008, 1, smoothVal)),
                matAlloy
            );
            clevisDeck.position.set(rx, L.canopyY + L.canopyH * 0.5 + 0.022, canopyFrontZ - 0.14);
            animGroup.add(clevisDeck);

            makeStrutBetween(
                `canopy_tension_rod_${tag}`,
                [rx, L.wallH - 0.16, L.wallD * 0.5 + 0.04],
                [rx, L.canopyY + L.canopyH * 0.5 + 0.025, canopyFrontZ - 0.14],
                rRod,
                matAlloy,
                { embed: 0.015, radialSeg: 8, parent: animGroup }
            );
        }
    }

    // ---- 8. Standard Sockets & Split Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('front_entry', animGroup, [0, 0, L.wallD * 0.5 + L.canopyD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0, alcoveY, L.wallD * 0.5 + 0.045], [0, 0, 0], { accepts: ['prop_small'] });

    addCollider({
        name: 'col_wall_body',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        halfExtents: [L.wallW * 0.5, L.wallH * 0.5, L.wallD * 0.5 + 0.03],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_overhang_canopy',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.canopyY, canopyCenterZ + 0.03],
        halfExtents: [L.wallW * 0.5, L.fasciaH * 0.5 + 0.04, L.canopyD * 0.5 + 0.06],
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