// Asset: modular_scifi_angled_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Canted 2.0m sci-fi bulkhead wall with angled dado/soffit armor, buttress ribs, and swappable center tech bay.
// Grid-locked 2.000m width (flat X mating faces, shared aoYRange, zero Z-fighting, 4-view detail).

export const meta = {
    id: 'modular_scifi_angled_wall',
    name: 'Modular Sci-Fi Angled Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'scifi_bulkhead'],
    sceneTags: ['scifi', 'modular', 'wall', 'angled', 'bulkhead', 'corridor', 'clean_facility'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_slate', 'industrial_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        angleProfile: { type: 'select', group: 'proportion', default: 'standard_45', options: ['standard_45', 'steep_bulkhead', 'wide_cant'] },
        bayModule: { type: 'select', group: 'structure', default: 'diagnostic_console', options: ['diagnostic_console', 'armored_viewport', 'conduit_manifold'] },
        hasUpperConduits: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Console Bulkhead',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, angleProfile: 'standard_45', bayModule: 'diagnostic_console', hasUpperConduits: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Conduit Wall',
            values: { colorway: 'tactical_slate', accentColor: '', wallHeight: 2.6, angleProfile: 'steep_bulkhead', bayModule: 'conduit_manifold', hasUpperConduits: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Wide-Cant Viewport',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.4, angleProfile: 'wide_cant', bayModule: 'armored_viewport', hasUpperConduits: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Viewport',
            values: { colorway: 'tactical_slate', accentColor: '#00E5FF', wallHeight: 3.0, angleProfile: 'steep_bulkhead', bayModule: 'armored_viewport', hasUpperConduits: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Industrial Reactor Bulkhead',
            values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', wallHeight: 3.2, angleProfile: 'wide_cant', bayModule: 'conduit_manifold', hasUpperConduits: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_scifi_blast_door',
        'modular_scifi_floor_grate',
        'modular_scifi_corner_pillar',
        'scifi_corridor_ceiling_panel'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'industrial_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const angleProfile = pick(options.angleProfile, ['standard_45', 'steep_bulkhead', 'wide_cant'], 'standard_45');
    const bayModule = pick(options.bayModule, ['diagnostic_console', 'armored_viewport', 'conduit_manifold'], 'diagnostic_console');
    const hasUpperConduits = options.hasUpperConduits !== undefined ? Boolean(options.hasUpperConduits) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, angleProfile, bayModule, hasUpperConduits, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: {
            primary: '#DCE3EC',
            secondary: '#8F9CAA',
            frame: '#3A424E',
            metal: '#B6C2CE',
            glass: '#7CCBF0',
            emissive: '#00E5FF',
            hazard: '#E5A22E'
        },
        tactical_slate: {
            primary: '#5C6776',
            secondary: '#434C59',
            frame: '#29303A',
            metal: '#9CA8B6',
            glass: '#69B5DC',
            emissive: '#00E5FF',
            hazard: '#E07A2F'
        },
        industrial_amber: {
            primary: '#C49A52',
            secondary: '#6B727C',
            frame: '#32373F',
            metal: '#A9B2BC',
            glass: '#89D0E8',
            emissive: '#FF9E2C',
            hazard: '#E0B038'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const emissiveHex = resolveHex(accentColor, pal.emissive);

    const cantDepthVal = angleProfile === 'wide_cant' ? 0.19 : (angleProfile === 'steep_bulkhead' ? 0.11 : 0.15);
    const cantHVal = angleProfile === 'wide_cant' ? 0.44 : (angleProfile === 'steep_bulkhead' ? 0.30 : 0.36);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        wallHalfD: 0.16,
        dadoH: 0.36,
        corniceH: 0.24,
        shaftH: wallHeight - 0.36 - 0.24,
        cantDepth: cantDepthVal,
        cantH: cantHVal,
        ribX: 0.76,
        ribW: 0.15,
        bayW: 1.18,
        bayH: Math.min(1.38, wallHeight - 1.24),
        bayCenterY: 0.36 + (wallHeight - 0.36 - 0.24) * 0.5,
        rPipe: 0.032,
        rBolt: 0.017
    });

    const matPrimary = makeMat('mat_hull_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.58,
        metalness: 0.10,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset,
        aoYRange: [0, L.wallH]
    });
    const matSecondary = makeMat('mat_hull_secondary', 'secondary_trim', {
        color: pal.secondary,
        roughness: 0.68,
        metalness: 0.14,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_frame_dark', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.84,
        metalness: 0.06,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_metal_trim', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        aoYRange: [0, L.wallH]
    });
    const matGlass = makeMat('mat_glass_viewport', 'glass_clear', {
        color: pal.glass,
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_emissive_strip', 'emissive_core', {
        color: emissiveHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: emissiveHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: emissiveHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: emissiveHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matHeaderDecal = makeCanvasDecal('mat_bulkhead_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.frame;
        ctx.fillRect(10, 12, w - 20, h - 24);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 16, w - 28, h - 32);
        ctx.fillStyle = pal.hazard;
        for (let i = 0; i < 6; i++) {
            const x0 = 26 + i * 26;
            ctx.beginPath();
            ctx.moveTo(x0, h - 28);
            ctx.lineTo(x0 + 14, h - 28);
            ctx.lineTo(x0 + 22, h - 46);
            ctx.lineTo(x0 + 8, h - 46);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // BHD', 26, h * 0.38, w - 60);
        ctx.fillStyle = emissiveHex;
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('MOD-200', w - 26, h * 0.72, 160);
    }, { width: 512, height: 160, roughness: 0.45, transparent: true });

    const matRearDecal = makeCanvasDecal('mat_rear_service_label', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#252B34';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.hazard;
        ctx.lineWidth = 5;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SERVICE ACCESS', w * 0.5, h * 0.38, w - 40);
        ctx.fillStyle = '#DCE3EC';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('HIGH VOLTAGE BUS', w * 0.5, h * 0.70, w - 40);
    }, { width: 384, height: 160, roughness: 0.50, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const em = rHex(applied.accentColor, p.emissive);
        if (matByName.mat_hull_primary) matByName.mat_hull_primary.color.set(p.primary);
        if (matByName.mat_hull_secondary) matByName.mat_hull_secondary.color.set(p.secondary);
        if (matByName.mat_frame_dark) matByName.mat_frame_dark.color.set(p.frame);
        if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.metal);
        if (matByName.mat_glass_viewport) matByName.mat_glass_viewport.color.set(p.glass);
        if (matByName.mat_emissive_strip) {
            matByName.mat_emissive_strip.color.set(em);
            setDayEmissive(matByName.mat_emissive_strip, em, 0.35);
            setNightEmissive(matByName.mat_emissive_strip, em, 1.55);
        }
    });

    // ---- 1. Primary 2.000m Grid-Locked Structural Core (Flat X Mating Faces) ----
    const basePlinth = markNamedPart(makeMesh(
        'wall_base_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matFrame
    ));
    basePlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(basePlinth);

    const coreShaft = markNamedPart(makeMesh(
        'wall_core_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matPrimary
    ));
    coreShaft.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    const topCornice = markNamedPart(makeMesh(
        'wall_top_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matSecondary
    ));
    topCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(topCornice);

    // ---- 2. Canted Sci-Fi Angled Bulkhead Slopes (Inset Strictly Inside |x| <= 0.992m) ----
    const slopeSpanX = 1.968;
    const dadoTopY = L.dadoH + L.cantH;
    const dadoFrontPts = [
        [L.wallHalfD - 0.02, 0.02],
        [L.wallHalfD + L.cantDepth, 0.02],
        [L.wallHalfD + L.cantDepth, L.dadoH * 0.58],
        [L.wallHalfD + 0.014, dadoTopY],
        [L.wallHalfD - 0.02, dadoTopY]
    ];
    const dadoBackPts = [
        [-(L.wallHalfD - 0.02), dadoTopY],
        [-(L.wallHalfD + 0.014), dadoTopY],
        [-(L.wallHalfD + L.cantDepth * 0.85), L.dadoH * 0.58],
        [-(L.wallHalfD + L.cantDepth * 0.85), 0.02],
        [-(L.wallHalfD - 0.02), 0.02]
    ];
    const angleDadoFront = markNamedPart(makeMesh(
        'angle_dado_front',
        bakeConvexEdgeHighlight(makeBeveledExtrude(dadoFrontPts, slopeSpanX, 0.008, { axis: 'x', cornerRadius: 0.014 })),
        matSecondary
    ));
    const angleDadoBack = markNamedPart(makeMesh(
        'angle_dado_back',
        bakeConvexEdgeHighlight(makeBeveledExtrude(dadoBackPts, slopeSpanX, 0.008, { axis: 'x', cornerRadius: 0.014 })),
        matSecondary
    ));
    animGroup.add(angleDadoFront, angleDadoBack);

    const soffitBotY = L.wallH - L.corniceH - L.cantH;
    const soffitTopY = L.wallH - 0.02;
    const soffitFrontPts = [
        [L.wallHalfD - 0.02, soffitBotY],
        [L.wallHalfD + 0.014, soffitBotY],
        [L.wallHalfD + L.cantDepth * 0.92, L.wallH - L.corniceH * 0.52],
        [L.wallHalfD + L.cantDepth * 0.92, soffitTopY],
        [L.wallHalfD - 0.02, soffitTopY]
    ];
    const soffitBackPts = [
        [-(L.wallHalfD - 0.02), soffitTopY],
        [-(L.wallHalfD + L.cantDepth * 0.78), soffitTopY],
        [-(L.wallHalfD + L.cantDepth * 0.78), L.wallH - L.corniceH * 0.52],
        [-(L.wallHalfD + 0.014), soffitBotY],
        [-(L.wallHalfD - 0.02), soffitBotY]
    ];
    const angleSoffitFront = markNamedPart(makeMesh(
        'angle_soffit_front',
        bakeConvexEdgeHighlight(makeBeveledExtrude(soffitFrontPts, slopeSpanX, 0.008, { axis: 'x', cornerRadius: 0.014 })),
        matPrimary
    ));
    const angleSoffitBack = markNamedPart(makeMesh(
        'angle_soffit_back',
        bakeConvexEdgeHighlight(makeBeveledExtrude(soffitBackPts, slopeSpanX, 0.008, { axis: 'x', cornerRadius: 0.014 })),
        matPrimary
    ));
    animGroup.add(angleSoffitFront, angleSoffitBack);

    // ---- 3. Twin Angled Structural Buttress Ribs & Upper Chamfer Plates ----
    const ribOutF = L.wallHalfD + L.cantDepth + 0.032;
    const ribOutB = -(L.wallHalfD + L.cantDepth * 0.85 + 0.028);
    const ribMidF = L.wallHalfD + 0.048;
    const ribMidB = -(L.wallHalfD + 0.042);
    const ribPts = [
        [ribOutB, 0.01],
        [ribOutF, 0.01],
        [ribOutF, L.dadoH * 0.62],
        [ribMidF, dadoTopY + 0.04],
        [ribMidF, soffitBotY - 0.04],
        [ribOutF - 0.012, L.wallH - L.corniceH * 0.5],
        [ribOutF - 0.012, L.wallH - 0.01],
        [ribOutB + 0.012, L.wallH - 0.01],
        [ribOutB + 0.012, L.wallH - L.corniceH * 0.5],
        [ribMidB, soffitBotY - 0.04],
        [ribMidB, dadoTopY + 0.04],
        [ribOutB, L.dadoH * 0.62]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, L.ribW, 0.010, { axis: 'x', cornerRadius: 0.016 }));
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = markNamedPart(makeMesh(`angled_buttress_${tag}`, ribGeo, matFrame));
        rib.position.set(sgn * L.ribX, 0, 0);
        animGroup.add(rib);

        // Brushed metal accent collar on each rib
        const ribCollar = makeMesh(`rib_metal_collar_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(L.ribW + 0.022, 0.16, ribMidF * 2 + 0.018, 0.010, 1, 2.5)), matMetal);
        ribCollar.position.set(sgn * L.ribX, L.bayCenterY, 0);
        animGroup.add(ribCollar);

        // Recessed corridor light strip mounted along each buttress flank
        const stripHousing = makeMesh(`light_housing_${tag}`, makeRoundedBox(0.052, L.bayH * 0.72, 0.028, 0.006, 1, 2.4), matFrame);
        stripHousing.position.set(sgn * (L.ribX - 0.115), L.bayCenterY, L.wallHalfD + 0.016);
        animGroup.add(stripHousing);

        const lightStrip = markNamedPart(makeMesh(`corridor_light_${tag}`, makeRoundedBox(0.024, L.bayH * 0.64, 0.018, 0.004, 1, 2.2), matEmissive, false));
        lightStrip.position.set(sgn * (L.ribX - 0.115), L.bayCenterY, L.wallHalfD + 0.028);
        animGroup.add(lightStrip);

        // Chunky hex bolts on front and back buttress flanges
        for (const [bi, by] of [[1, dadoTopY + 0.12], [2, soffitBotY - 0.12]]) {
            const boltF = makeMesh(`rib_bolt_f_${tag}_${bi}`, boltGeo, matMetal);
            boltF.position.set(sgn * L.ribX, by, ribMidF + 0.006);
            const boltB = makeMesh(`rib_bolt_b_${tag}_${bi}`, boltGeo, matMetal);
            boltB.position.set(sgn * L.ribX, by, ribMidB - 0.006);
            animGroup.add(boltF, boltB);
        }
    }
    ribGeo.dispose();
    boltGeo.dispose();

    // ---- 4. Upper Front Header Stencil Plate & Accent Bar ----
    const headerPlate = markNamedPart(makeMesh(
        'front_header_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.88, L.corniceH * 0.68, 0.026, 0.008, 1, 2.5)),
        matFrame
    ));
    headerPlate.position.set(0, L.wallH - L.corniceH * 0.52, L.wallHalfD + L.cantDepth * 0.92 + 0.010);
    animGroup.add(headerPlate);

    mountSurfaceDecal('decal_bulkhead_id', headerPlate, matHeaderDecal, [L.bayW * 0.74, L.corniceH * 0.54], {
        face: '+z',
        surfaceOffset: 0.0045
    });

    const topAccentStrip = markNamedPart(makeMesh(
        'top_status_strip',
        makeRoundedBox(L.bayW * 0.72, 0.024, 0.020, 0.005, 1, 2.2),
        matEmissive,
        false
    ));
    topAccentStrip.position.set(0, soffitBotY + 0.032, L.wallHalfD + 0.024);
    animGroup.add(topAccentStrip);

    // ---- 5. Front Recessed Center Tech Bay (Swappable Structure Knob: bayModule) ----
    const frontBay = markNamedPart(makeMesh(
        'front_tech_bay',
        makeRecessedPanel(L.bayW, L.bayH, 0.11, 0.072, 0.068, 0.012, { upAxis: '+z' }),
        matSecondary
    ));
    frontBay.position.set(0, L.bayCenterY, L.wallHalfD + 0.042);
    animGroup.add(frontBay);

    const bayBackZ = L.wallHalfD + 0.042 + 0.055 - 0.068; // Strictly proud of wall_core_shaft

    if (bayModule === 'diagnostic_console') {
        const consoleBody = markNamedPart(makeMesh(
            'console_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.74, L.bayH * 0.62, 0.076, 0.014, 2, 2.5)),
            matFrame
        ));
        consoleBody.position.set(0, L.bayCenterY + 0.05, bayBackZ + 0.032);
        animGroup.add(consoleBody);

        const matScreenDecal = makeCanvasDecal('mat_console_screen', (ctx, w, h) => {
            ctx.fillStyle = '#0B1622';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = emissiveHex;
            ctx.lineWidth = 4;
            ctx.strokeRect(10, 10, w - 20, h - 20);
            ctx.strokeStyle = 'rgba(0, 229, 255, 0.25)';
            ctx.lineWidth = 2;
            for (let gx = 48; gx < w - 20; gx += 48) {
                ctx.beginPath(); ctx.moveTo(gx, 16); ctx.lineTo(gx, h - 16); ctx.stroke();
            }
            ctx.strokeStyle = emissiveHex;
            ctx.lineWidth = 5;
            ctx.beginPath();
            ctx.moveTo(28, h * 0.62);
            ctx.lineTo(110, h * 0.48);
            ctx.lineTo(175, h * 0.68);
            ctx.lineTo(250, h * 0.32);
            ctx.lineTo(340, h * 0.50);
            ctx.lineTo(w - 28, h * 0.42);
            ctx.stroke();
            ctx.fillStyle = '#EEF5FB';
            ctx.font = 'bold 30px monospace';
            ctx.textAlign = 'left';
            ctx.fillText('ATMOS PRESSURE: 101.3 kPa', 26, 48, w - 52);
            ctx.fillStyle = emissiveHex;
            ctx.font = 'bold 24px monospace';
            ctx.fillText('BULKHEAD SEAL: NOMINAL', 26, h - 30, w - 52);
        }, {
            width: 512, height: 288, roughness: 0.14, transparent: false,
            emissive: emissiveHex, emissiveIntensity: nightMode ? 0.95 : 0.35,
            dayEmissive: emissiveHex, dayEmissiveIntensity: 0.35,
            nightEmissive: emissiveHex, nightEmissiveIntensity: 0.95
        });

        mountSurfaceDecal('decal_console_screen', consoleBody, matScreenDecal, [L.bayW * 0.64, L.bayH * 0.48], {
            face: '+z',
            surfaceOffset: 0.0045
        });

        const screenGlass = makeMesh('console_screen_glass', makeRoundedBox(L.bayW * 0.66, L.bayH * 0.50, 0.012, 0.004, 1, 2.4), matGlass, false);
        screenGlass.position.set(0, L.bayCenterY + 0.05, bayBackZ + 0.078);
        animGroup.add(screenGlass);

        // Angled lower tactile keypad deck
        const keypadDeck = markNamedPart(makeMesh(
            'console_keypad_deck',
            bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.70, 0.054, 0.14, 0.010, 1, 2.5)),
            matMetal
        ));
        keypadDeck.position.set(0, L.bayCenterY - L.bayH * 0.34, bayBackZ + 0.072);
        keypadDeck.rotation.x = 0.38;
        animGroup.add(keypadDeck);

        for (const [ki, kx] of [[1, -0.22], [2, 0.0], [3, 0.22]]) {
            const keyPad = makeMesh(`console_key_${ki}`, makeRoundedBox(0.14, 0.020, 0.068, 0.004, 1, 2.4), ki === 2 ? matEmissive : matFrame, ki !== 2);
            keyPad.position.set(kx, L.bayCenterY - L.bayH * 0.315, bayBackZ + 0.095);
            keyPad.rotation.x = 0.38;
            animGroup.add(keyPad);
        }
    } else if (bayModule === 'armored_viewport') {
        const vpW = L.bayW * 0.78;
        const vpH = L.bayH * 0.68;
        const vpBacking = makeMesh('viewport_backing', makeRoundedBox(vpW, vpH, 0.024, 0.006, 1, 2.4), matFrame);
        vpBacking.position.set(0, L.bayCenterY, bayBackZ + 0.012);
        animGroup.add(vpBacking);

        const vpHorizon = makeMesh('viewport_horizon_glow', makeRoundedBox(vpW * 0.86, 0.036, 0.014, 0.004, 1, 2.2), matEmissive, false);
        vpHorizon.position.set(0, L.bayCenterY - vpH * 0.14, bayBackZ + 0.028);
        animGroup.add(vpHorizon);

        const vpGlass = markNamedPart(makeMesh('viewport_armored_glass', makeRoundedBox(vpW * 0.94, vpH * 0.90, 0.018, 0.005, 1, 2.4), matGlass, false));
        vpGlass.position.set(0, L.bayCenterY, bayBackZ + 0.056);
        animGroup.add(vpGlass);

        // Angled blast mullions across the viewport
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const mullion = markNamedPart(makeMesh(`viewport_mullion_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.056, vpH + 0.02, 0.044, 0.008, 1, 2.5)), matMetal));
            mullion.position.set(sgn * vpW * 0.24, L.bayCenterY, bayBackZ + 0.068);
            animGroup.add(mullion);
        }
        const vpSill = makeMesh('viewport_lower_sill', bakeConvexEdgeHighlight(makeRoundedBox(vpW + 0.06, 0.064, 0.082, 0.010, 1, 2.5)), matMetal);
        vpSill.position.set(0, L.bayCenterY - vpH * 0.5 - 0.02, bayBackZ + 0.058);
        animGroup.add(vpSill);
    } else {
        // conduit_manifold: pressurized vertical pipes, manifold clamps, valve wheel & pressure gauge
        const pipeH = L.bayH * 0.80;
        for (const [pi, px] of [[1, -0.30], [2, 0.0], [3, 0.30]]) {
            const pipeGeo = makeTaperedTube(
                [[px, L.bayCenterY - pipeH * 0.5, bayBackZ + 0.044], [px, L.bayCenterY + pipeH * 0.5, bayBackZ + 0.044]],
                L.rPipe * (pi === 2 ? 1.25 : 0.92),
                6, 10, { capEnds: true }
            );
            const pipeMesh = markNamedPart(makeMesh(`manifold_pipe_${pi}`, pipeGeo, pi === 2 ? matMetal : matSecondary));
            animGroup.add(pipeMesh);
        }
        for (const [ci, cy] of [[1, L.bayCenterY - pipeH * 0.28], [2, L.bayCenterY + pipeH * 0.28]]) {
            const clampBar = makeMesh(`manifold_clamp_${ci}`, bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.78, 0.068, 0.084, 0.010, 1, 2.5)), matFrame);
            clampBar.position.set(0, cy, bayBackZ + 0.042);
            animGroup.add(clampBar);
        }
        const gaugeHousing = markNamedPart(makeMesh(
            'manifold_pressure_gauge',
            makeLatheProfile([[0, 0], [0.095, 0], [0.098, 0.018], [0.092, 0.046], [0, 0.046]], 16),
            matMetal
        ));
        gaugeHousing.rotation.x = Math.PI * 0.5;
        gaugeHousing.position.set(0, L.bayCenterY, bayBackZ + 0.058);
        animGroup.add(gaugeHousing);

        const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_face', (ctx, w, h) => {
            const cx = w * 0.5;
            const cy = h * 0.5;
            const r = w * 0.44;
            ctx.fillStyle = '#121820';
            ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#DCE3EC';
            ctx.lineWidth = 6;
            ctx.beginPath(); ctx.arc(cx, cy, r - 6, Math.PI * 0.75, Math.PI * 2.25); ctx.stroke();
            ctx.strokeStyle = pal.hazard;
            ctx.lineWidth = 10;
            ctx.beginPath(); ctx.arc(cx, cy, r - 18, Math.PI * 1.85, Math.PI * 2.25); ctx.stroke();
            ctx.strokeStyle = emissiveHex;
            ctx.lineWidth = 7;
            ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.58, cy - r * 0.42); ctx.stroke();
            ctx.fillStyle = '#EEF5FB';
            ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
            ctx.font = 'bold 26px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('BAR', cx, cy + r * 0.55, r * 1.2);
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.16 });

        mountSurfaceDecal('decal_pressure_gauge', gaugeHousing, matGaugeDecal, [0.165, 0.165], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045
        });
    }

    // ---- 6. Optional Upper Overhead Conduits & Louver Vents (hasUpperConduits) ----
    if (hasUpperConduits) {
        const pipeY = soffitBotY + L.cantH * 0.46;
        const pipeZ = L.wallHalfD + L.cantDepth * 0.48 + 0.028;
        const upperPipeGeo = makeTaperedTube(
            [[-0.94, pipeY, pipeZ], [0.94, pipeY, pipeZ]],
            L.rPipe * 0.85, 8, 10, { capEnds: true }
        );
        const upperPipe = markNamedPart(makeMesh('upper_coolant_conduit', upperPipeGeo, matMetal));
        animGroup.add(upperPipe);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pipeClamp = makeMesh(`upper_pipe_clamp_${tag}`, makeRoundedBox(0.064, 0.092, 0.092, 0.008, 1, 2.4), matFrame);
            pipeClamp.position.set(sgn * 0.48, pipeY, pipeZ - 0.012);
            animGroup.add(pipeClamp);

            const ventFrame = markNamedPart(makeMesh(`upper_vent_${tag}`, makeRecessedPanel(0.28, 0.14, 0.048, 0.024, 0.028, 0.006, { upAxis: '+z' }), matFrame));
            ventFrame.position.set(sgn * 0.44, dadoTopY - 0.14, L.wallHalfD + L.cantDepth * 0.56 + 0.016);
            ventFrame.rotation.x = -0.34;
            animGroup.add(ventFrame);
        }
    }

    // ---- 7. Back-3/4 Polish (-Z Rear Service Bay, Hatches & Busbar) ----
    const rearBay = markNamedPart(makeMesh(
        'rear_service_bay',
        makeRecessedPanel(L.bayW, L.bayH, 0.096, 0.068, 0.056, 0.010, { upAxis: '-z' }),
        matSecondary
    ));
    rearBay.position.set(0, L.bayCenterY, -(L.wallHalfD + 0.036));
    animGroup.add(rearBay);

    const rearBackZ = -(L.wallHalfD + 0.036 + 0.048 - 0.056);
    const rearHatchUpper = markNamedPart(makeMesh('rear_hatch_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.78, L.bayH * 0.38, 0.038, 0.008, 1, 2.5)), matPrimary));
    rearHatchUpper.position.set(0, L.bayCenterY + L.bayH * 0.22, rearBackZ - 0.022);
    animGroup.add(rearHatchUpper);

    mountSurfaceDecal('decal_rear_service', rearHatchUpper, matRearDecal, [L.bayW * 0.56, L.bayH * 0.24], {
        face: '-z',
        surfaceOffset: 0.0045
    });

    const rearHatchLower = markNamedPart(makeMesh('rear_hatch_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.78, L.bayH * 0.36, 0.038, 0.008, 1, 2.5)), matFrame));
    rearHatchLower.position.set(0, L.bayCenterY - L.bayH * 0.22, rearBackZ - 0.022);
    animGroup.add(rearHatchLower);

    const rearBusbar = makeMesh(
        'rear_power_busbar',
        makeTaperedTube([[-0.52, L.bayCenterY, rearBackZ - 0.028], [0.52, L.bayCenterY, rearBackZ - 0.028]], 0.024, 6, 8, { capEnds: true }),
        matMetal
    );
    animGroup.add(rearBusbar);

    // ---- 8. Top-Down Polish (+Y Roof Utility Channel & Junction Cap) ----
    const topTray = markNamedPart(makeMesh(
        'top_utility_tray',
        makeRecessedPanel(1.36, 0.052, L.wallD - 0.06, 0.042, 0.030, 0.006, { upAxis: '+y' }),
        matFrame
    ));
    topTray.position.set(0, L.wallH - 0.020, 0);
    animGroup.add(topTray);

    const topJunction = makeMesh('top_junction_cap', bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.044, 0.16, 0.008, 1, 2.5)), matMetal);
    topJunction.position.set(0, L.wallH - 0.012, 0);
    animGroup.add(topJunction);

    // ---- 9. Modular Snap Sockets & Analytical Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.bayCenterY, L.wallHalfD + 0.11], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.wallH, 0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });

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