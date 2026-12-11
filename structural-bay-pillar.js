// Asset: structural_bay_pillar | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.000m Grid-Locked Structural Bay Pillar (3-Tier Plinth-Shaft-Girder · Knobs · Conduit Rig)
// Strictly adheres to OpenPoly3D V1.0 Modular 2m Kit & Static Diorama Contracts

export const meta = {
    id: 'structural_bay_pillar',
    name: 'Structural Bay Pillar',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'structural_column', 'tiling_bay'],
    sceneTags: ['pillar', 'bay', 'structural', 'modular', 'industrial', 'hangar'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hangar_slate', options: ['hangar_slate', 'hazard_amber', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.6, step: 0.2 },
        pillarWidth: { type: 'number', group: 'proportion', default: 0.58, min: 0.46, max: 0.72, step: 0.02 },
        braceStyle: { type: 'select', group: 'structure', default: 'knee_strut', options: ['knee_strut', 'gusset_plate', 'open_clean'] },
        hasConduitRig: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Hangar Bay Pillar',
            values: { colorway: 'hangar_slate', accentColor: '', wallHeight: 3.0, pillarWidth: 0.58, braceStyle: 'knee_strut', hasConduitRig: true, nightMode: false }
        },
        compact_min: {
            label: 'Compact Bare Column',
            values: { colorway: 'hangar_slate', accentColor: '', wallHeight: 2.6, pillarWidth: 0.46, braceStyle: 'open_clean', hasConduitRig: false, nightMode: false }
        },
        grand_max: {
            label: 'Heavy Gusset Bay',
            values: { colorway: 'hazard_amber', accentColor: '', wallHeight: 3.6, pillarWidth: 0.72, braceStyle: 'gusset_plate', hasConduitRig: true, nightMode: false }
        },
        night_or_state: {
            label: 'Night Shift Bay',
            values: { colorway: 'hangar_slate', accentColor: '#00E5FF', wallHeight: 3.2, pillarWidth: 0.60, braceStyle: 'knee_strut', hasConduitRig: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Orbital Clean Bay',
            values: { colorway: 'orbital_white', accentColor: '#2F6FD6', wallHeight: 3.4, pillarWidth: 0.52, braceStyle: 'gusset_plate', hasConduitRig: false, nightMode: false }
        }
    },
    relatedAssets: ['industrial_bay_bulkhead', 'modular_catwalk_span', 'overhead_gantry_beam', 'bay_access_airlock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hangar_slate', 'hazard_amber', 'orbital_white'], 'hangar_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.6, 3.0);
    const pillarWidth = clamp(options.pillarWidth, 0.46, 0.72, 0.58);
    const braceStyle = pick(options.braceStyle, ['knee_strut', 'gusset_plate', 'open_clean'], 'knee_strut');
    const hasConduitRig = options.hasConduitRig !== undefined ? Boolean(options.hasConduitRig) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, pillarWidth, braceStyle, hasConduitRig, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        hangar_slate: {
            primary: '#5C6673',
            trim: '#3D444F',
            concrete: '#767E8A',
            metal: '#A6B3C2',
            accent: '#E6A82E',
            glow: '#00E5FF',
            bayCode: 'BAY-04'
        },
        hazard_amber: {
            primary: '#4E555E',
            trim: '#32373E',
            concrete: '#6E737B',
            metal: '#98A4B2',
            accent: '#F0A422',
            glow: '#FF9E2C',
            bayCode: 'SEC-09'
        },
        orbital_white: {
            primary: '#D6DEE6',
            trim: '#4A5566',
            concrete: '#8F9AA8',
            metal: '#B8C4D0',
            accent: '#2F6FD6',
            glow: '#00E5FF',
            bayCode: 'DOCK-2'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.hangar_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.18;
    const dadoH = 0.44;
    const railPadH = 0.026;
    const headerH = 0.28;
    const capH = 0.18;
    const headerBotY = wallHeight - railPadH - headerH;
    const capBotY = headerBotY - capH;
    const shaftBotY = plinthH + dadoH - 0.02;
    const shaftTopY = capBotY + 0.02;
    const shaftH = shaftTopY - shaftBotY;
    const collarY = plinthH + dadoH + 0.26;
    const bayBotY = collarY + 0.16;
    const bayTopY = capBotY - 0.14;
    const bayH = Math.max(0.56, bayTopY - bayBotY);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        plinthH,
        plinthD: 0.56,
        dadoH,
        baseW: pillarWidth + 0.16,
        baseD: 0.64,
        shaftW: pillarWidth,
        shaftD: 0.46,
        shaftBotY,
        shaftTopY,
        shaftH,
        flangeW: 0.088,
        flangeD: 0.54,
        collarY,
        collarH: 0.15,
        bayW: Math.max(0.24, pillarWidth - 0.16),
        bayH,
        bayCenterY: (bayBotY + bayTopY) * 0.5,
        capW: pillarWidth + 0.24,
        capH,
        capD: 0.62,
        capBotY,
        headerH,
        headerD: 0.56,
        headerBotY,
        railPadH,
        braceBotY: Math.max(collarY + 0.34, capBotY - 0.62),
        rBolt: 0.022,
        rRivet: 0.015,
        rPipe: 0.024
    });

    const matPrimary = makeMat('mat_pillar_primary', 'primary_surface', {
        color: pal.primary,
        roughness: 0.56,
        metalness: 0.18,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_pillar_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.46,
        metalness: 0.34,
        aoYRange: [0, L.wallH]
    });
    const matConcrete = makeMat('mat_pillar_concrete', 'stone_mineral', {
        color: pal.concrete,
        roughness: 0.88,
        metalness: 0.02,
        aoYRange: [0, L.wallH]
    });
    const matMetal = makeMat('mat_pillar_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_pillar_accent', 'secondary_trim', {
        color: pal.accent,
        roughness: 0.42,
        metalness: 0.12
    });
    const matGlow = makeMat('mat_pillar_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.6 : 0.3,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.3,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const decalBaySign = makeCanvasDecal('decal_bay_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242930';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        const stripeW = 28;
        for (let sx = -h; sx < w + h; sx += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + stripeW, 0);
            ctx.lineTo(sx + stripeW - 44, 44);
            ctx.lineTo(sx - 44, 44);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(sx, h - 44);
            ctx.lineTo(sx + stripeW, h - 44);
            ctx.lineTo(sx + stripeW - 44, h);
            ctx.lineTo(sx - 44, h);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#9BA7B4';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 54, w - 20, h - 108);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.bayCode, w * 0.5, h * 0.5, w - 44);
    }, { width: 256, height: 192, roughness: 0.52, metalness: 0.08, transparent: false });

    const decalGauge = makeCanvasDecal('decal_conduit_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8C4D0';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, Math.PI * 0.8, Math.PI * 1.9);
        ctx.stroke();
        ctx.strokeStyle = '#FF5A36';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, Math.PI * 1.9, Math.PI * 2.2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hangar_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_primary) matByName.mat_pillar_primary.color.set(p.primary);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_concrete) matByName.mat_pillar_concrete.color.set(p.concrete);
        if (matByName.mat_pillar_metal) matByName.mat_pillar_metal.color.set(p.metal);
        if (matByName.mat_pillar_accent) matByName.mat_pillar_accent.color.set(p.accent);
        if (matByName.mat_pillar_glow) {
            matByName.mat_pillar_glow.color.set(g);
            setDayEmissive(matByName.mat_pillar_glow, g, 0.3);
            setNightEmissive(matByName.mat_pillar_glow, g, 1.6);
        }
    });

    // --- Tier 1: 2.000m Mating Plinth Beam, Pedestal & Bumper Guards ---
    const plinthBeam = markNamedPart(makeMesh(
        'bay_plinth_beam',
        makeRoundedBox(L.wallW, L.plinthH, L.plinthD, 0.012, { segments: 2, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    plinthBeam.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBeam);

    const plinthBase = markNamedPart(makeMesh(
        'bay_plinth_base',
        makeRoundedBox(L.baseW, L.dadoH, L.baseD, 0.018, { segments: 2, smoothness: 2.4, taper: 0.94 }),
        matTrim
    ));
    plinthBase.position.set(0, L.plinthH + L.dadoH * 0.5 - 0.01, 0);
    animGroup.add(plinthBase);

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.dadoH - 0.05, L.baseD + 0.044, 0.014, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bumper = markNamedPart(makeMesh(`bumper_guard_${tag}`, bumperGeo, matAccent));
        bumper.position.set(sgn * (L.baseW * 0.5 - 0.018), L.plinthH + (L.dadoH - 0.05) * 0.5 - 0.006, 0);
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.036, 6);
    const boltCoords = [
        [-0.78, L.plinthH + 0.01, 0.19],
        [0.78, L.plinthH + 0.01, 0.19],
        [-0.78, L.plinthH + 0.01, -0.19],
        [0.78, L.plinthH + 0.01, -0.19]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const bolt = makeMesh(`anchor_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(boltCoords[i][0], boltCoords[i][1], boltCoords[i][2]);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    mountSurfaceDecal('decal_bay_sign_front', plinthBase, decalBaySign, [L.baseW * 0.62, L.dadoH * 0.68], {
        face: '+z', surfaceOffset: 0.005, conformToSurface: 'auto'
    });
    mountSurfaceDecal('decal_bay_sign_back', plinthBase, decalBaySign, [L.baseW * 0.62, L.dadoH * 0.68], {
        face: '-z', surfaceOffset: 0.005, conformToSurface: 'auto'
    });

    // --- Tier 2: Structural Column Shaft, Side Flanges, Collar & Recessed Service Bays ---
    const coreShaft = markNamedPart(makeMesh(
        'pillar_core_shaft',
        makeRoundedBox(L.shaftW, L.shaftH, L.shaftD, 0.016, { segments: 2, smoothness: 2.5 }),
        matPrimary
    ));
    coreShaft.position.set(0, L.shaftBotY + L.shaftH * 0.5, 0);
    animGroup.add(coreShaft);

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.shaftH + 0.016, L.flangeD, 0.014, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const flange = markNamedPart(makeMesh(`pillar_flange_${tag}`, flangeGeo, matTrim));
        flange.position.set(sgn * (L.shaftW * 0.5 + 0.018), L.shaftBotY + L.shaftH * 0.5, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    const spliceCollar = markNamedPart(makeMesh(
        'splice_collar_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.shaftW + 0.20, L.collarH, L.flangeD + 0.048, 0.014, 2, 2.6)),
        matMetal
    ));
    spliceCollar.position.set(0, L.collarY, 0);
    animGroup.add(spliceCollar);

    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.024, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetXs = [-L.shaftW * 0.34, L.shaftW * 0.34];
    const rivetZs = [L.flangeD * 0.5 + 0.026, -(L.flangeD * 0.5 + 0.026)];
    let rivetIdx = 0;
    for (const rz of rivetZs) {
        for (const rx of rivetXs) {
            rivetIdx += 1;
            const rv = makeMesh(`collar_rivet_${rivetIdx}`, rivetGeo, matTrim);
            rv.position.set(rx, L.collarY, rz);
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    const bayPanelD = 0.08;
    const bayRecessD = 0.042;
    const bayZPos = L.shaftD * 0.5 + 0.012;
    const statusBarGeo = makeRoundedBox(L.bayW * 0.42, 0.042, 0.022, 0.008, 1, 2.4);
    for (const [sgn, tag, face] of [[1, 'front', '+z'], [-1, 'back', '-z']]) {
        const bayMesh = markNamedPart(makeMesh(
            `service_bay_${tag}`,
            makeRecessedPanel(L.bayW, L.bayH, bayPanelD, 0.036, bayRecessD, 0.008, { upAxis: face }),
            matTrim
        ));
        bayMesh.position.set(0, L.bayCenterY, sgn * bayZPos);
        animGroup.add(bayMesh);

        const statusBar = markNamedPart(makeMesh(`bay_status_bar_${tag}`, statusBarGeo, matGlow, false));
        statusBar.position.set(0, L.bayCenterY + L.bayH * 0.32, sgn * (L.shaftD * 0.5 + 0.020));
        animGroup.add(statusBar);
    }
    statusBarGeo.dispose();

    // --- Tier 3: Corbel Capital, 2.000m Overhead Girder & Top-Down Crane-Rail Pads ---
    const capitalCorbel = markNamedPart(makeMesh(
        'pillar_capital_corbel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capD, 0.016, { segments: 2, smoothness: 2.5, taper: 1.08 })),
        matTrim
    ));
    capitalCorbel.position.set(0, L.capBotY + L.capH * 0.5 + 0.008, 0);
    animGroup.add(capitalCorbel);

    const headerGirder = markNamedPart(makeMesh(
        'bay_header_girder',
        makeRoundedBox(L.wallW, L.headerH, L.headerD, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] }),
        matPrimary
    ));
    headerGirder.position.set(0, L.headerBotY + L.headerH * 0.5, 0);
    animGroup.add(headerGirder);

    for (const [sgn, tag, face] of [[1, 'front', '+z'], [-1, 'back', '-z']]) {
        const webPanel = markNamedPart(makeMesh(
            `girder_web_${tag}`,
            makeRecessedPanel(1.88, L.headerH - 0.072, 0.06, 0.028, 0.032, 0.007, { upAxis: face }),
            matTrim
        ));
        webPanel.position.set(0, L.headerBotY + L.headerH * 0.5, sgn * (L.headerD * 0.5 + 0.008));
        animGroup.add(webPanel);
    }

    const railPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38, L.railPadH + 0.012, L.headerD - 0.08, 0.008, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pad = markNamedPart(makeMesh(`rail_pad_${tag}`, railPadGeo, matMetal));
        pad.position.set(sgn * 0.56, L.wallH - L.railPadH * 0.5 - 0.006, 0);
        animGroup.add(pad);
    }
    railPadGeo.dispose();

    // --- Structure Knob 1: Brace Style (Knee Struts vs Gusset Plates vs Open Clean) ---
    if (braceStyle === 'knee_strut') {
        const clevisGeo = makeRoundedBox(0.11, 0.11, 0.16, 0.012, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const pA = [sgn * (L.shaftW * 0.5 + 0.045), L.braceBotY, 0];
            const pB = [sgn * 0.84, L.headerBotY + 0.03, 0];
            const strut = markNamedPart(makeStrutBetween(
                `knee_strut_${tag}`, pA, pB, [0.044, 0.044], matMetal,
                { embed: 0.032, radialSeg: 8, parent: animGroup }
            ));
            strut.userData.partRole = 'brace';

            const clevisBot = makeMesh(`strut_clevis_bot_${tag}`, clevisGeo, matTrim);
            clevisBot.position.set(pA[0], pA[1], 0);
            const clevisTop = makeMesh(`strut_clevis_top_${tag}`, clevisGeo, matTrim);
            clevisTop.position.set(pB[0], L.headerBotY - 0.02, 0);
            animGroup.add(clevisBot, clevisTop);
        }
        clevisGeo.dispose();
    } else if (braceStyle === 'gusset_plate') {
        const spanX = 0.86 - (L.shaftW * 0.5 + 0.02);
        const spanY = L.headerBotY - L.braceBotY;
        const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0], [spanX, spanY], [spanX, spanY + 0.04], [0, spanY + 0.04]],
            0.18, 0.012, { axis: 'z', cornerRadius: 0.014 }
        ));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gusset = markNamedPart(makeMesh(`gusset_plate_${tag}`, gussetGeo, matAccent));
            gusset.position.set(sgn * (L.shaftW * 0.5 + 0.02), L.braceBotY, 0);
            if (sgn < 0) gusset.rotation.y = Math.PI;
            animGroup.add(gusset);
        }
        gussetGeo.dispose();
    }

    // --- Structure Knob 2: Side Utility Conduit Rig & Overhead Bay Work Lights ---
    if (hasConduitRig) {
        const jboxX = L.shaftW * 0.5 + L.flangeW * 0.5 + 0.046;
        const jboxY = L.collarY + 0.44;
        const jbox = markNamedPart(makeMesh(
            'utility_junction_box',
            makeRecessedPanel(0.11, 0.30, 0.24, 0.024, 0.028, 0.008, { upAxis: '+x' }),
            matTrim
        ));
        jbox.position.set(jboxX, jboxY, 0);
        animGroup.add(jbox);

        mountSurfaceDecal('decal_pressure_gauge', jbox, decalGauge, [0.11, 0.11], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto'
        });

        const pipeX = L.shaftW * 0.5 + L.flangeW * 0.5 + 0.042;
        const lowerPipePts = [
            [pipeX + 0.05, L.plinthH - 0.02, 0.055],
            [pipeX + 0.05, L.plinthH + 0.18, 0.055],
            [pipeX, L.collarY, 0.055],
            [pipeX, jboxY - 0.12, 0.055]
        ];
        const lowerPipe = markNamedPart(makeMesh(
            'conduit_pipe_lower',
            makeTaperedTube(lowerPipePts, L.rPipe, 14, 8),
            matMetal
        ));
        animGroup.add(lowerPipe);

        const upperPipePts = [
            [pipeX, jboxY + 0.12, -0.055],
            [pipeX, L.capBotY - 0.14, -0.055],
            [pipeX + 0.04, L.headerBotY + 0.03, -0.055]
        ];
        const upperPipe = markNamedPart(makeMesh(
            'conduit_pipe_upper',
            makeTaperedTube(upperPipePts, L.rPipe, 12, 8),
            matMetal
        ));
        animGroup.add(upperPipe);

        const clampGeo = makeRoundedBox(0.068, 0.042, 0.072, 0.008, 1, 2.5);
        for (const [ci, cy, cz] of [[1, L.collarY + 0.08, 0.055], [2, jboxY + 0.28, -0.055]]) {
            const cl = makeMesh(`conduit_clamp_${ci}`, clampGeo, matAccent);
            cl.position.set(pipeX - 0.01, cy, cz);
            animGroup.add(cl);
        }
        clampGeo.dispose();

        const lampHousingGeo = makeRoundedBox(0.24, 0.055, 0.14, 0.010, 1, 2.5);
        const lampLensGeo = makeRoundedBox(0.18, 0.022, 0.088, 0.006, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lx = sgn * 0.64;
            const lampHost = markNamedPart(makeMesh(`bay_worklight_housing_${tag}`, lampHousingGeo, matTrim));
            lampHost.position.set(lx, L.headerBotY - 0.018, 0);
            const lampLens = markNamedPart(makeMesh(`bay_worklight_lens_${tag}`, lampLensGeo, matGlow, false));
            lampLens.position.set(lx, L.headerBotY - 0.042, 0);
            animGroup.add(lampHost, lampLens);
        }
        lampHousingGeo.dispose();
        lampLensGeo.dispose();
    }

    // --- Hardware Sockets & Analytical Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.bayCenterY, L.shaftD * 0.5 + 0.052], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinthBeam, plinthBase], { name: 'col_bay_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([coreShaft, spliceCollar, capitalCorbel], { name: 'col_pillar_shaft', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(headerGirder, { name: 'col_bay_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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