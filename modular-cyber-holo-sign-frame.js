// Asset: modular_cyber_holo_sign_frame | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid, flat X mating faces, shared aoYRange)
// Rig: static_diorama + core_pivot energy node | 5 presets, 4-view cyber signage detail

export const meta = {
    id: 'modular_cyber_holo_sign_frame',
    name: 'Modular Cyber Holo Sign Frame',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'holographic_signage', 'tiling_wall'],
    sceneTags: ['cyberpunk', 'sci-fi', 'modular', 'hologram', 'sign', 'neon', 'frame', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_tokyo_slate', options: ['neo_tokyo_slate', 'corp_ceramic_white', 'industrial_oxide'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        signStyle: { type: 'select', group: 'structure', default: 'wide_holo', options: ['wide_holo', 'dual_vertical', 'frame_only'] },
        hasOverheadGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Neo-Tokyo Wide Holo',
            values: { colorway: 'neo_tokyo_slate', accentColor: '', wallHeight: 3.0, signStyle: 'wide_holo', hasOverheadGantry: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Frame',
            values: { colorway: 'neo_tokyo_slate', accentColor: '', wallHeight: 2.6, signStyle: 'frame_only', hasOverheadGantry: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Corp Dual Holo',
            values: { colorway: 'corp_ceramic_white', accentColor: '', wallHeight: 3.4, signStyle: 'dual_vertical', hasOverheadGantry: true, nightMode: false }
        },
        night_or_state: {
            label: 'Neon District Night',
            values: { colorway: 'neo_tokyo_slate', accentColor: '#00E5FF', wallHeight: 3.0, signStyle: 'wide_holo', hasOverheadGantry: false, nightMode: true }
        },
        alt_silhouette: {
            label: 'Oxide Industrial Frame',
            values: { colorway: 'industrial_oxide', accentColor: '#FF9E2C', wallHeight: 3.2, signStyle: 'dual_vertical', hasOverheadGantry: false, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_cyber_airlock_wall',
        'modular_cyber_conduit_pillar',
        'cyber_street_vending_kiosk',
        'cyber_holo_billboard_tower'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_tokyo_slate', 'corp_ceramic_white', 'industrial_oxide'], 'neo_tokyo_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const signStyle = pick(options.signStyle, ['wide_holo', 'dual_vertical', 'frame_only'], 'wide_holo');
    const hasOverheadGantry = options.hasOverheadGantry !== undefined ? Boolean(options.hasOverheadGantry) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, signStyle, hasOverheadGantry, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neo_tokyo_slate: {
            primary: '#3B4350',
            trim: '#252B35',
            metal: '#8391A1',
            accent: '#00E5FF',
            subAccent: '#FF3B6B',
            glass: '#8FD3F4'
        },
        corp_ceramic_white: {
            primary: '#DCE3EC',
            trim: '#4A5568',
            metal: '#B8C4D0',
            accent: '#00E5FF',
            subAccent: '#2F6FD6',
            glass: '#A8E1FF'
        },
        industrial_oxide: {
            primary: '#4E4742',
            trim: '#6E3B2B',
            metal: '#8E8880',
            accent: '#FF9E2C',
            subAccent: '#FF3B6B',
            glass: '#F5C487'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_tokyo_slate;
    const glowHex = resolveHex(accentColor, pal.accent);

    const dadoH = 0.46;
    const corniceH = 0.24;
    const pierW = 0.28;
    const bayW = 2.0 - pierW * 2;
    const bayH = wallHeight - dadoH - corniceH;
    const bayMidY = dadoH + bayH * 0.5;
    const holoH = Math.min(bayH - 0.34, 1.72);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH,
        corniceH,
        pierW,
        bayW,
        bayH,
        bayMidY,
        holoW: 1.24,
        holoH,
        holoZ: 0.235,
        rConduit: 0.026,
        rLens: 0.032,
        rCable: 0.016
    });

    const matPrimary = makeMat('mat_cyber_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.84,
        metalness: 0.04,
        microTexture: true,
        microKind: roleProfile.primaryMicroKind || 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_cyber_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.62,
        metalness: 0.16,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_cyber_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_cyber_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.12,
        metalness: 0.14,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cyber_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matSubGlow = makeMat('mat_cyber_subglow', 'emissive_core', {
        color: pal.subAccent,
        roughness: 0.16,
        metalness: 0.08,
        emissive: pal.subAccent,
        emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: pal.subAccent,
        dayEmissiveIntensity: 0.35,
        nightEmissive: pal.subAccent,
        nightEmissiveIntensity: 1.35
    });

    const matHoloWideDecal = makeCanvasDecal('mat_holo_wide_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_neon_grid', {
            bgColor: '#071422',
            primaryColor: glowHex,
            accentColor: pal.subAccent,
            transparentBg: true
        });
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = 'rgba(0, 229, 255, 0.14)';
        ctx.fillRect(26, 26, w - 52, h - 52);
        ctx.strokeStyle = pal.subAccent;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(42, h * 0.68);
        ctx.lineTo(w - 42, h * 0.68);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('CYBER // HUB', w * 0.5, h * 0.48, w - 96);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SECTOR 09 · LINK ACTIVE', w * 0.5, h * 0.82, w - 96);
    }, {
        width: 512,
        height: 256,
        roughness: 0.14,
        metalness: 0.06,
        transparent: true,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.5,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.5,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHoloVertDecal = makeCanvasDecal('mat_holo_vert_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_hex', {
            bgColor: '#091624',
            primaryColor: glowHex,
            accentColor: pal.subAccent,
            transparentBg: true
        });
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('NEO', w * 0.5, h * 0.28, w - 48);
        ctx.fillText('NET', w * 0.5, h * 0.48, w - 48);
        ctx.fillStyle = pal.subAccent;
        ctx.font = 'bold 34px monospace';
        ctx.fillText('>> 09', w * 0.5, h * 0.72, w - 48);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 22px monospace';
        ctx.fillText('ONLINE', w * 0.5, h * 0.88, w - 48);
    }, {
        width: 256,
        height: 512,
        roughness: 0.14,
        metalness: 0.06,
        transparent: true,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.5,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.5,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matHazardDecal = makeCanvasDecal('mat_cyber_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E232B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#EAB308';
        for (let x = -h; x < w + h; x += 48) {
            ctx.beginPath();
            ctx.moveTo(x, h);
            ctx.lineTo(x + 22, h);
            ctx.lineTo(x + 22 + h * 0.65, 0);
            ctx.lineTo(x + h * 0.65, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#14181F';
        ctx.fillRect(w * 0.26, 10, w * 0.48, h - 20);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('HIGH-V HOLO', w * 0.5, h * 0.64, w * 0.44);
    }, {
        width: 512,
        height: 96,
        roughness: 0.58,
        metalness: 0.12,
        transparent: false
    });

    const matRearLabelDecal = makeCanvasDecal('mat_cyber_rear_label', (ctx, w, h) => {
        ctx.fillStyle = '#1B212A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#94A3B8';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F59E0B';
        ctx.fillRect(24, 24, w - 48, 44);
        ctx.fillStyle = '#111827';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('HV-BUS // SERVICE', w * 0.5, 55, w - 64);
        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('MOD-2M · 480V DC', w * 0.5, 118, w - 64);
        ctx.fillText('LOCKOUT BEFORE OPEN', w * 0.5, 158, w - 64);
    }, {
        width: 384,
        height: 192,
        roughness: 0.62,
        metalness: 0.1,
        transparent: false
    });

    registerMaterialEffect(matHoloWideDecal, { pulseHz: 0.45, pulseAmpRange: [0.88, 1.0] });
    registerMaterialEffect(matHoloVertDecal, { pulseHz: 0.55, pulseAmpRange: [0.88, 1.0] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo_slate;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_cyber_primary) matByName.mat_cyber_primary.color.set(p.primary);
        if (matByName.mat_cyber_trim) matByName.mat_cyber_trim.color.set(p.trim);
        if (matByName.mat_cyber_metal) matByName.mat_cyber_metal.color.set(p.metal);
        if (matByName.mat_cyber_glass) matByName.mat_cyber_glass.color.set(p.glass);
        if (matByName.mat_cyber_glow) {
            matByName.mat_cyber_glow.color.set(g);
            setDayEmissive(matByName.mat_cyber_glow, g, 0.45);
            setNightEmissive(matByName.mat_cyber_glow, g, 1.65);
        }
        if (matByName.mat_cyber_subglow) {
            matByName.mat_cyber_subglow.color.set(p.subAccent);
            setDayEmissive(matByName.mat_cyber_subglow, p.subAccent, 0.35);
            setNightEmissive(matByName.mat_cyber_subglow, p.subAccent, 1.35);
        }
        if (matByName.mat_holo_wide_decal) {
            setDayEmissive(matByName.mat_holo_wide_decal, g, 0.5);
            setNightEmissive(matByName.mat_holo_wide_decal, g, 1.45);
        }
        if (matByName.mat_holo_vert_decal) {
            setDayEmissive(matByName.mat_holo_vert_decal, g, 0.5);
            setNightEmissive(matByName.mat_holo_vert_decal, g, 1.45);
        }
    });

    // Primary 2.000m locked structural shell (flat X mating faces, zero overlap)
    const basePlinth = markNamedPart(makeMesh(
        'wall_base_plinth',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.048, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    basePlinth.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(basePlinth);

    const topCornice = markNamedPart(makeMesh(
        'wall_top_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.056, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    topCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(topCornice);

    const pierGeo = makeRoundedBox(L.pierW, L.bayH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matPrimary));
        pier.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5), L.bayMidY, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const signBay = markNamedPart(makeMesh(
        'sign_recess_bay',
        makeRecessedPanel(L.bayW, L.bayH, L.wallD - 0.02, 0.075, 0.12, 0.010),
        matPrimary
    ));
    signBay.position.set(0, L.bayMidY, 0);
    animGroup.add(signBay);

    // Secondary cyber frame rails, stiles, and corner clamp brackets (strictly inset within |x| <= 0.96m)
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.24, 0.095, 0.078, 0.012, 1, 2.6));
    const botRail = markNamedPart(makeMesh('frame_rail_bot', railGeo, matMetal));
    botRail.position.set(0, L.dadoH + 0.075, L.wallD * 0.5 + 0.025);
    const topRail = markNamedPart(makeMesh('frame_rail_top', railGeo, matMetal));
    topRail.position.set(0, L.wallH - L.corniceH - 0.075, L.wallD * 0.5 + 0.025);
    animGroup.add(botRail, topRail);
    railGeo.dispose();

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.bayH - 0.06, 0.074, 0.012, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stile = markNamedPart(makeMesh(`frame_stile_${tag}`, stileGeo, matMetal));
        stile.position.set(sgn * (L.bayW * 0.5 + 0.075), L.bayMidY, L.wallD * 0.5 + 0.024);
        animGroup.add(stile);

        const strip = makeMesh(`pier_accent_strip_${tag}`, makeRoundedBox(0.022, L.bayH * 0.56, 0.018, 0.004, 1, 2.4), matSubGlow, false);
        strip.position.set(sgn * (L.wallW * 0.5 - 0.08), L.bayMidY, L.wallD * 0.5 + 0.008);
        animGroup.add(strip);
    }
    stileGeo.dispose();

    const bracketPts = [[-0.085, -0.085], [0.085, -0.085], [0.085, -0.015], [-0.015, -0.015], [-0.015, 0.085], [-0.085, 0.085]];
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.064, 0.008, { axis: 'z', cornerRadius: 0.008 }));
    const corners = [
        ['bl', -1, L.dadoH + 0.11, 0],
        ['br', 1, L.dadoH + 0.11, Math.PI * 0.5],
        ['tr', 1, L.wallH - L.corniceH - 0.11, Math.PI],
        ['tl', -1, L.wallH - L.corniceH - 0.11, -Math.PI * 0.5]
    ];
    for (const [ctag, sgn, cy, rotZ] of corners) {
        const br = makeMesh(`frame_corner_bracket_${ctag}`, bracketGeo, matTrim);
        br.position.set(sgn * (L.bayW * 0.5 + 0.065), cy, L.wallD * 0.5 + 0.056);
        br.rotation.z = rotZ;
        animGroup.add(br);
    }
    bracketGeo.dispose();

    // Holo emitter lens bar & optical nozzles
    const emitterBar = markNamedPart(makeMesh(
        'emitter_bar_bot',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bayW - 0.18, 0.068, 0.11, 0.012, 1, 2.5)),
        matTrim
    ));
    emitterBar.position.set(0, L.dadoH + 0.145, L.wallD * 0.5 + 0.045);
    animGroup.add(emitterBar);

    const lensGeo = new THREE.CylinderGeometry(L.rLens, L.rLens * 1.15, 0.036, 12);
    for (const [idx, lx] of [-0.42, 0.0, 0.42].entries()) {
        const lens = makeMesh(`emitter_lens_${idx + 1}`, lensGeo, matGlow, false);
        lens.position.set(lx, L.dadoH + 0.185, L.wallD * 0.5 + 0.055);
        animGroup.add(lens);
    }
    lensGeo.dispose();

    // Lower dado cooling intakes & hazard stencil decal
    const ventGeo = makeRecessedPanel(0.32, 0.22, 0.044, 0.028, 0.024, 0.006);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const vent = makeMesh(`dado_intake_${tag}`, ventGeo, matMetal);
        vent.position.set(sgn * 0.66, L.dadoH * 0.5, L.wallD * 0.5 + 0.032);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    mountSurfaceDecal('dado_hazard_decal', basePlinth, matHazardDecal, [0.84, 0.16], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: false
    });

    // Back-3/4 & top-down industrial detailing (strictly inside |x| <= 0.94m)
    const rearBox = markNamedPart(makeMesh(
        'rear_power_junction',
        makeRecessedPanel(0.76, 0.58, 0.14, 0.05, 0.05, 0.012, { upAxis: '-z' }),
        matTrim
    ));
    rearBox.position.set(0, L.bayMidY - 0.16, -(L.wallD * 0.5 + 0.045));
    animGroup.add(rearBox);

    mountSurfaceDecal('rear_service_decal', rearBox, matRearLabelDecal, [0.54, 0.27], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: false
    });

    const finGeo = makeRoundedBox(0.024, 0.52, 0.068, 0.005, 1, 2.4);
    for (const [fi, fx] of [-0.18, 0.0, 0.18].entries()) {
        const fin = makeMesh(`rear_heatsink_fin_${fi + 1}`, finGeo, matMetal);
        fin.position.set(fx, L.bayMidY + 0.42, -(L.wallD * 0.5 + 0.025));
        animGroup.add(fin);
    }
    finGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const conduitPts = [
            [sgn * 0.34, L.bayMidY - 0.24, -(L.wallD * 0.5 + 0.06)],
            [sgn * 0.54, L.bayMidY - 0.32, -(L.wallD * 0.5 + 0.08)],
            [sgn * 0.58, L.dadoH + 0.16, -(L.wallD * 0.5 + 0.07)],
            [sgn * 0.58, L.dadoH - 0.08, -(L.wallD * 0.5 + 0.01)]
        ];
        const conduit = makeMesh(`rear_power_conduit_${tag}`, makeTaperedTube(conduitPts, L.rConduit, 10, 8), matMetal);
        animGroup.add(conduit);
    }

    const topTray = markNamedPart(makeMesh(
        'top_cable_tray',
        makeRecessedPanel(1.52, 0.065, 0.18, 0.032, 0.036, 0.006, { upAxis: '+y' }),
        matMetal
    ));
    topTray.position.set(0, L.wallH + 0.024, -0.02);
    animGroup.add(topTray);

    const roofCapGeo = makeRoundedBox(0.18, 0.052, 0.18, 0.010, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cap = makeMesh(`top_junction_cap_${tag}`, roofCapGeo, matTrim);
        cap.position.set(sgn * 0.84, L.wallH + 0.018, 0.0);
        animGroup.add(cap);
    }
    roofCapGeo.dispose();

    // Holographic projection core node (zeroed rest pose, floating holo glass + decals)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayMidY, L.holoZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-15, 15] },
        idleMotion: { bobAmpMeters: 0.014, bobHz: 0.6 }
    }));

    if (signStyle === 'wide_holo') {
        const holoScreen = markNamedPart(makeMesh(
            'holo_wide_panel',
            makeRoundedBox(L.holoW, L.holoH, 0.016, 0.004, 1, 2.4),
            matGlass,
            false
        ));
        holoScreen.userData.allowFloat = true;
        corePivot.add(holoScreen);

        const wideDecal = mountSurfaceDecal('holo_wide_decal', holoScreen, matHoloWideDecal, [L.holoW - 0.06, L.holoH - 0.08], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: false,
            parent: corePivot
        });
        if (wideDecal) wideDecal.userData.allowFloat = true;

        const barGeo = makeRoundedBox(L.holoW + 0.04, 0.022, 0.024, 0.005, 1, 2.4);
        for (const [btag, by] of [['top', L.holoH * 0.5 + 0.016], ['bot', -(L.holoH * 0.5 + 0.016)]]) {
            const hBar = makeMesh(`holo_edge_bar_${btag}`, barGeo, matGlow, false);
            hBar.position.set(0, by, 0);
            hBar.userData.allowFloat = true;
            corePivot.add(hBar);
        }
        barGeo.dispose();
    } else if (signStyle === 'dual_vertical') {
        const subW = 0.52;
        const subH = L.holoH;
        const subGeo = makeRoundedBox(subW, subH, 0.016, 0.004, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const panel = markNamedPart(makeMesh(`holo_vert_panel_${tag}`, subGeo, matGlass, false));
            panel.position.set(sgn * 0.34, 0, 0);
            panel.userData.allowFloat = true;
            corePivot.add(panel);

            const vDecal = mountSurfaceDecal(`holo_vert_decal_${tag}`, panel, matHoloVertDecal, [subW - 0.05, subH - 0.08], {
                face: '+z',
                surfaceOffset: 0.0045,
                conformToSurface: false,
                parent: corePivot
            });
            if (vDecal) vDecal.userData.allowFloat = true;
        }
        subGeo.dispose();

        const spine = makeMesh('holo_center_spine', makeRoundedBox(0.026, subH + 0.06, 0.026, 0.006, 1, 2.4), matGlow, false);
        spine.userData.allowFloat = true;
        corePivot.add(spine);
    }

    // Optional cantilevered overhead holographic projector gantry
    if (hasOverheadGantry) {
        const gantryY = L.wallH - L.corniceH * 0.5;
        const gantryZ = L.wallD * 0.5 + 0.36;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const armX = sgn * 0.72;
            makeStrutBetween(
                `gantry_arm_${tag}`,
                [armX, gantryY, L.wallD * 0.5 + 0.01],
                [armX, gantryY + 0.03, gantryZ],
                [0.034, 0.026],
                matMetal,
                { embedA: 0.04, embedB: 0.02, parent: animGroup }
            );
            makeStrutBetween(
                `gantry_brace_${tag}`,
                [armX, gantryY - 0.24, L.wallD * 0.5 + 0.01],
                [armX, gantryY + 0.01, gantryZ - 0.08],
                0.018,
                matTrim,
                { embedA: 0.04, embedB: 0.02, parent: animGroup }
            );

            const pod = markNamedPart(makeMesh(
                `gantry_projector_pod_${tag}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.11, 0.16, 0.016, 1, 2.5)),
                matTrim
            ));
            pod.position.set(sgn * 0.44, gantryY - 0.035, gantryZ);
            pod.rotation.x = 0.26;
            animGroup.add(pod);

            const podLens = makeMesh(
                `gantry_projector_lens_${tag}`,
                new THREE.CylinderGeometry(0.038, 0.044, 0.026, 12),
                matGlow,
                false
            );
            podLens.position.set(sgn * 0.44, gantryY - 0.088, gantryZ - 0.016);
            podLens.rotation.x = 0.26;
            animGroup.add(podLens);

            const cablePts = [
                [sgn * 0.56, L.wallH + 0.01, 0.02],
                [sgn * 0.52, gantryY + 0.12, L.wallD * 0.5 + 0.16],
                [sgn * 0.44, gantryY + 0.01, gantryZ - 0.04]
            ];
            const cable = makeMesh(`gantry_power_cable_${tag}`, makeTaperedTube(cablePts, L.rCable, 10, 6), matTrim);
            animGroup.add(cable);
        }

        const crossbar = markNamedPart(makeMesh(
            'gantry_crossbar',
            bakeConvexEdgeHighlight(makeRoundedBox(1.56, 0.056, 0.064, 0.010, 1, 2.5)),
            matMetal
        ));
        crossbar.position.set(0, gantryY + 0.03, gantryZ);
        animGroup.add(crossbar);
    }

    // Standard 2m modular snap sockets + facade wall mount + analytical collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.bayMidY, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_holo_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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