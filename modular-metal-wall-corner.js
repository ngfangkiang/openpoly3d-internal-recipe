// Asset: modular_metal_wall_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | RigClass: static_diorama | 2.000m Grid-Locked 90° L-Corner

export const meta = {
    id: 'modular_metal_wall_corner',
    name: 'Modular Metal Wall Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'corner_bulkhead'],
    sceneTags: ['modular', 'metal', 'wall', 'corner', 'industrial', 'scifi', 'bulkhead'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_steel', options: ['factory_steel', 'orbital_white', 'bunker_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'cornice', options: ['cornice', 'conduit_rack', 'parapet'] },
        hasCornerConduit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Factory Steel Corner', values: { colorway: 'factory_steel', accentColor: '', wallHeight: 3.0, topTrimStyle: 'cornice', hasCornerConduit: true, nightMode: false } },
        compact_min: { label: 'Low Bare Bulkhead', values: { colorway: 'factory_steel', accentColor: '', wallHeight: 2.6, topTrimStyle: 'cornice', hasCornerConduit: false, nightMode: false } },
        grand_max: { label: 'Tall Orbital Conduit', values: { colorway: 'orbital_white', accentColor: '#00E5FF', wallHeight: 3.4, topTrimStyle: 'conduit_rack', hasCornerConduit: true, nightMode: false } },
        night_or_state: { label: 'Night Shift Beacon', values: { colorway: 'factory_steel', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'conduit_rack', hasCornerConduit: true, nightMode: true } },
        alt_silhouette: { label: 'Bunker Parapet Corner', values: { colorway: 'bunker_olive', accentColor: '#FF5A36', wallHeight: 3.2, topTrimStyle: 'parapet', hasCornerConduit: false, nightMode: false } }
    },
    relatedAssets: ['modular_metal_wall_straight', 'modular_metal_blast_door', 'modular_metal_floor_grate', 'modular_metal_pillar_column'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_steel', 'orbital_white', 'bunker_olive'], 'factory_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['cornice', 'conduit_rack', 'parapet'], 'cornice');
    const hasCornerConduit = options.hasCornerConduit !== undefined ? Boolean(options.hasCornerConduit) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasCornerConduit, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        factory_steel: { plate: '#6B7785', frame: '#3C444F', hardware: '#B8C4D0', rubber: '#262B31', accent: '#FF9E2C', valve: '#C93B4B', stencilBg: '#343C46' },
        orbital_white: { plate: '#CFD7E0', frame: '#4C5664', hardware: '#C4D0DC', rubber: '#2B313A', accent: '#00E5FF', valve: '#2F6FD6', stencilBg: '#3D4856' },
        bunker_olive: { plate: '#5C6654', frame: '#383F36', hardware: '#9CA496', rubber: '#252924', accent: '#FF5A36', valve: '#D4A24C', stencilBg: '#31372F' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_steel;
    const glowHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        gridW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        colSize: 0.36,
        colCenter: -0.82,
        wingLen: 1.64,
        wingCenter: 0.18,
        dadoH: 0.44,
        corniceH: 0.22,
        innerFaceCoord: -0.66,
        outerFaceCoord: -0.98,
        rPipeMain: 0.036,
        rPipeAux: 0.022,
        rValve: 0.095
    });

    const mainShaftH = L.wallH - L.corniceH;

    const matPlate = makeMat('mat_metal_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.56, metalness: 0.28, hdrMetalness: 0.52,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_metal_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.70, metalness: 0.36, hdrMetalness: 0.64,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.wallH],
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matHardware = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04,
        microTexture: true, microKind: 'rubber', aoYRange: [0, L.wallH]
    });
    const matValve = makeMat('mat_valve_paint', 'metal_hardware', {
        color: pal.valve, roughness: 0.36, metalness: 0.42, hdrMetalness: 0.65
    });
    const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
        color: '#A8DCFA', roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.54, depthWrite: false
    });
    const matEmissive = makeMat('mat_status_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecalHazard = makeCanvasDecal('decal_hazard_stripe', (ctx, w, h) => {
        ctx.fillStyle = '#D89B28';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#20242A';
        const step = w / 7;
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * step, h);
            ctx.lineTo(i * step + step * 0.52, h);
            ctx.lineTo(i * step + step * 0.52 + h * 0.72, 0);
            ctx.lineTo(i * step + h * 0.72, 0);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(255,255,255,0.16)';
        ctx.lineWidth = 4;
        ctx.strokeRect(2, 2, w - 4, h - 4);
    }, { width: 512, height: 96, roughness: 0.74, metalness: 0.08, transparent: false });

    const matDecalStencil = makeCanvasDecal('decal_sector_stencil', (ctx, w, h) => {
        ctx.fillStyle = pal.stencilBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E6ECF2';
        ctx.font = 'bold 52px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, h * 0.38, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('BULKHEAD // L-90', w * 0.5, h * 0.72, w - 48);
    }, { width: 512, height: 192, roughness: 0.62, metalness: 0.14, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_steel;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_metal_plate) matByName.mat_metal_plate.color.set(p.plate);
        if (matByName.mat_metal_frame) matByName.mat_metal_frame.color.set(p.frame);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.hardware);
        if (matByName.mat_bumper_rubber) matByName.mat_bumper_rubber.color.set(p.rubber);
        if (matByName.mat_valve_paint) matByName.mat_valve_paint.color.set(p.valve);
        if (matByName.mat_status_glow) {
            matByName.mat_status_glow.color.set(g);
            setDayEmissive(matByName.mat_status_glow, g, 0.35);
            setNightEmissive(matByName.mat_status_glow, g, 1.65);
        }
    });

    // 1. PRIMARY STRUCTURAL MASSING (Exact 2.000m x 2.000m L-Corner)
    const cornerCol = markNamedPart(makeMesh(
        'corner_column_core',
        bakeConvexEdgeHighlight(makeRoundedBox(L.colSize, mainShaftH, L.colSize, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['x', 'z'] })),
        matFrame
    ));
    cornerCol.position.set(L.colCenter, mainShaftH * 0.5, L.colCenter);
    animGroup.add(cornerCol);

    const cornerPlinth = markNamedPart(makeMesh(
        'corner_column_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(0.386, L.dadoH + 0.04, 0.386, 0.014, 2, 2.5)),
        matFrame
    ));
    cornerPlinth.position.set(-0.803, (L.dadoH + 0.04) * 0.5, -0.803);
    animGroup.add(cornerPlinth);

    const wingACore = markNamedPart(makeMesh(
        'wall_wing_a_core',
        makeRoundedBox(L.wingLen, mainShaftH, L.wallD, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matPlate
    ));
    wingACore.position.set(L.wingCenter, mainShaftH * 0.5, L.colCenter);
    animGroup.add(wingACore);

    const wingBCore = markNamedPart(makeMesh(
        'wall_wing_b_core',
        makeRoundedBox(L.wallD, mainShaftH, L.wingLen, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }),
        matPlate
    ));
    wingBCore.position.set(L.colCenter, mainShaftH * 0.5, L.wingCenter);
    animGroup.add(wingBCore);

    // 2. DADO KICKPLATES & RUBBER IMPACT BUMPERS (Inset 4mm from mating seams)
    const dadoLen = L.wingLen - 0.012;
    const dadoA = markNamedPart(makeMesh(
        'wing_a_dado_in',
        bakeConvexEdgeHighlight(makeRoundedBox(dadoLen, L.dadoH, 0.044, 0.010, 1, 2.5)),
        matFrame
    ));
    dadoA.position.set(L.wingCenter - 0.004, L.dadoH * 0.5, L.innerFaceCoord + 0.014);
    animGroup.add(dadoA);

    const dadoB = markNamedPart(makeMesh(
        'wing_b_dado_in',
        bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.dadoH, dadoLen, 0.010, 1, 2.5)),
        matFrame
    ));
    dadoB.position.set(L.innerFaceCoord + 0.014, L.dadoH * 0.5, L.wingCenter - 0.004);
    animGroup.add(dadoB);

    const bumperA = makeMesh('wing_a_bumper', makeRoundedBox(dadoLen - 0.04, 0.072, 0.028, 0.008, 1, 2.4), matRubber);
    bumperA.position.set(L.wingCenter - 0.004, 0.14, L.innerFaceCoord + 0.036);
    animGroup.add(bumperA);

    const bumperB = makeMesh('wing_b_bumper', makeRoundedBox(0.028, 0.072, dadoLen - 0.04, 0.008, 1, 2.4), matRubber);
    bumperB.position.set(L.innerFaceCoord + 0.036, 0.14, L.wingCenter - 0.004);
    animGroup.add(bumperB);

    const dadoOutA = makeMesh('wing_a_dado_out', makeRoundedBox(dadoLen, L.dadoH * 0.85, 0.032, 0.008, 1, 2.5), matFrame);
    dadoOutA.position.set(L.wingCenter - 0.004, L.dadoH * 0.425, L.outerFaceCoord - 0.008);
    animGroup.add(dadoOutA);

    const dadoOutB = makeMesh('wing_b_dado_out', makeRoundedBox(0.032, L.dadoH * 0.85, dadoLen, 0.008, 1, 2.5), matFrame);
    dadoOutB.position.set(L.outerFaceCoord - 0.008, L.dadoH * 0.425, L.wingCenter - 0.004);
    animGroup.add(dadoOutB);

    // 3. RECESSED ARMORED BULKHEAD BAYS (Interior & Exterior 4-View Polish)
    const bayH = mainShaftH - L.dadoH - 0.28;
    const bayY = L.dadoH + 0.14 + bayH * 0.5;
    const bayW = 1.18;

    const recessInA = markNamedPart(makeMesh(
        'wing_a_recess_in',
        makeRecessedPanel(bayW, bayH, 0.056, 0.085, 0.032, 0.010, { upAxis: '+z' }),
        matPlate
    ));
    recessInA.position.set(0.24, bayY, L.innerFaceCoord + 0.022);
    animGroup.add(recessInA);

    const recessInB = markNamedPart(makeMesh(
        'wing_b_recess_in',
        makeRecessedPanel(0.056, bayH, bayW, 0.085, 0.032, 0.010, { upAxis: '+x' }),
        matPlate
    ));
    recessInB.position.set(L.innerFaceCoord + 0.022, bayY, 0.24);
    animGroup.add(recessInB);

    const recessOutA = markNamedPart(makeMesh(
        'wing_a_recess_out',
        makeRecessedPanel(bayW, bayH, 0.048, 0.085, 0.026, 0.009, { upAxis: '-z' }),
        matPlate
    ));
    recessOutA.position.set(0.24, bayY, L.outerFaceCoord - 0.016);
    animGroup.add(recessOutA);

    const recessOutB = markNamedPart(makeMesh(
        'wing_b_recess_out',
        makeRecessedPanel(0.048, bayH, bayW, 0.085, 0.026, 0.009, { upAxis: '-x' }),
        matPlate
    ));
    recessOutB.position.set(L.outerFaceCoord - 0.016, bayY, 0.24);
    animGroup.add(recessOutB);

    // 4. STRUCTURAL STIFFENING RIBS, EXTERIOR LOUVERS & BOLTED GUSSETS
    const ribH = mainShaftH - L.dadoH - 0.06;
    const ribY = L.dadoH + 0.03 + ribH * 0.5;
    const ribGeoA = bakeConvexEdgeHighlight(makeRoundedBox(0.11, ribH, L.wallD + 0.068, 0.010, 1, 2.5));
    const ribGeoB = bakeConvexEdgeHighlight(makeRoundedBox(L.wallD + 0.068, ribH, 0.11, 0.010, 1, 2.5));
    for (const [idx, coord] of [-0.46, 0.90].entries()) {
        const rA = makeMesh(`wing_a_rib_${idx + 1}`, ribGeoA, matFrame);
        rA.position.set(coord, ribY, L.colCenter);
        animGroup.add(rA);

        const rB = makeMesh(`wing_b_rib_${idx + 1}`, ribGeoB, matFrame);
        rB.position.set(L.colCenter, ribY, coord);
        animGroup.add(rB);
    }
    ribGeoA.dispose();
    ribGeoB.dispose();

    const louverGeoA = makeRoundedBox(0.62, 0.042, 0.026, 0.006, 1, 2.4);
    const louverGeoB = makeRoundedBox(0.026, 0.042, 0.62, 0.006, 1, 2.4);
    for (let i = 0; i < 3; i++) {
        const ly = L.dadoH + 0.34 + i * 0.095;
        const lA = makeMesh(`wing_a_louver_${i + 1}`, louverGeoA, matFrame);
        lA.position.set(0.24, ly, L.outerFaceCoord - 0.022);
        lA.rotation.x = 0.28;
        animGroup.add(lA);

        const lB = makeMesh(`wing_b_louver_${i + 1}`, louverGeoB, matFrame);
        lB.position.set(L.outerFaceCoord - 0.022, ly, 0.24);
        lB.rotation.z = -0.28;
        animGroup.add(lB);
    }
    louverGeoA.dispose();
    louverGeoB.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.22, 0], [0.22, 0.06], [0.06, 0.22], [0, 0.22]],
        0.056, 0.008, { axis: 'z', cornerRadius: 0.008 }
    ));
    const gussetTop = markNamedPart(makeMesh('corner_gusset_top', gussetGeo, matHardware));
    gussetTop.position.set(-0.65, mainShaftH - 0.04, -0.65);
    gussetTop.rotation.x = Math.PI * 0.5;
    animGroup.add(gussetTop);

    const gussetMid = makeMesh('corner_gusset_mid', gussetGeo, matHardware);
    gussetMid.position.set(-0.65, L.dadoH + 0.04, -0.65);
    gussetMid.rotation.x = Math.PI * 0.5;
    animGroup.add(gussetMid);
    gussetGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.018, 0.018, 0.026, 6);
    const boltCoords = [
        [-0.46, L.dadoH + 0.18, L.innerFaceCoord + 0.036, 'x'],
        [-0.46, mainShaftH - 0.18, L.innerFaceCoord + 0.036, 'x'],
        [0.90, L.dadoH + 0.18, L.innerFaceCoord + 0.036, 'x'],
        [0.90, mainShaftH - 0.18, L.innerFaceCoord + 0.036, 'x'],
        [L.innerFaceCoord + 0.036, L.dadoH + 0.18, -0.46, 'z'],
        [L.innerFaceCoord + 0.036, mainShaftH - 0.18, -0.46, 'z'],
        [L.innerFaceCoord + 0.036, L.dadoH + 0.18, 0.90, 'z'],
        [L.innerFaceCoord + 0.036, mainShaftH - 0.18, 0.90, 'z']
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const [bx, by, bz, axis] = boltCoords[i];
        const bolt = makeMesh(`rib_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(bx, by, bz);
        if (axis === 'x') bolt.rotation.x = Math.PI * 0.5;
        else bolt.rotation.z = Math.PI * 0.5;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 5. TOP TRIM VARIATIONS (Structure Knob: cornice | conduit_rack | parapet)
    const corniceY = L.wallH - L.corniceH * 0.5;
    const cornerCap = markNamedPart(makeMesh(
        'corner_cornice_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.396, L.corniceH, 0.396, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] })),
        matFrame
    ));
    cornerCap.position.set(-0.802, corniceY, -0.802);
    animGroup.add(cornerCap);

    const corniceA = markNamedPart(makeMesh(
        'wing_a_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wingLen, L.corniceH, L.wallD + 0.064, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })),
        matFrame
    ));
    corniceA.position.set(L.wingCenter, corniceY, L.colCenter + 0.012);
    animGroup.add(corniceA);

    const corniceB = markNamedPart(makeMesh(
        'wing_b_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallD + 0.064, L.corniceH, L.wingLen, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['z'] })),
        matFrame
    ));
    corniceB.position.set(L.colCenter + 0.012, corniceY, L.wingCenter);
    animGroup.add(corniceB);

    const roofHatch = makeMesh('roof_junction_plate', makeRoundedBox(0.24, 0.036, 0.24, 0.008, 1, 2.4), matHardware);
    roofHatch.position.set(-0.80, L.wallH + 0.008, -0.80);
    animGroup.add(roofHatch);

    if (topTrimStyle === 'conduit_rack') {
        const trayY = L.wallH - 0.08;
        const railGeoA = makeRoundedBox(1.56, 0.045, 0.036, 0.006, 1, 2.4);
        const railGeoB = makeRoundedBox(0.036, 0.045, 1.56, 0.006, 1, 2.4);
        for (const [idx, off] of [0.10, 0.24].entries()) {
            const trA = makeMesh(`conduit_tray_a_${idx + 1}`, railGeoA, matHardware);
            trA.position.set(0.20, trayY, L.innerFaceCoord + off);
            animGroup.add(trA);

            const trB = makeMesh(`conduit_tray_b_${idx + 1}`, railGeoB, matHardware);
            trB.position.set(L.innerFaceCoord + off, trayY, 0.20);
            animGroup.add(trB);
        }
        railGeoA.dispose();
        railGeoB.dispose();

        const overheadPipeGeo = makeTaperedTube(
            [[0.96, trayY + 0.05, -0.49], [-0.49, trayY + 0.05, -0.49], [-0.49, trayY + 0.05, 0.96]],
            0.032, 18, 8
        );
        const overheadPipe = markNamedPart(makeMesh('overhead_power_conduit', overheadPipeGeo, matHardware));
        animGroup.add(overheadPipe);
        overheadPipeGeo.dispose();

        const bracketGeoA = makeRoundedBox(0.05, 0.14, 0.26, 0.008, 1, 2.4);
        const bracketGeoB = makeRoundedBox(0.26, 0.14, 0.05, 0.008, 1, 2.4);
        for (const [idx, pos] of [-0.20, 0.56].entries()) {
            const brA = makeMesh(`tray_bracket_a_${idx + 1}`, bracketGeoA, matFrame);
            brA.position.set(pos, trayY - 0.04, L.innerFaceCoord + 0.12);
            animGroup.add(brA);

            const brB = makeMesh(`tray_bracket_b_${idx + 1}`, bracketGeoB, matFrame);
            brB.position.set(L.innerFaceCoord + 0.12, trayY - 0.04, pos);
            animGroup.add(brB);
        }
        bracketGeoA.dispose();
        bracketGeoB.dispose();
    } else if (topTrimStyle === 'parapet') {
        const parapetH = 0.28;
        const parY = L.wallH + parapetH * 0.5 - 0.02;
        const parCorner = markNamedPart(makeMesh(
            'parapet_corner_merlon',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36, parapetH + 0.06, 0.36, 0.014, 2, 2.5)),
            matPlate
        ));
        parCorner.position.set(-0.81, parY + 0.03, -0.81);
        animGroup.add(parCorner);

        const merlonGeoA = bakeConvexEdgeHighlight(makeRoundedBox(0.58, parapetH, 0.18, 0.012, 1, 2.5));
        const merlonGeoB = bakeConvexEdgeHighlight(makeRoundedBox(0.18, parapetH, 0.58, 0.012, 1, 2.5));
        for (const [idx, c] of [-0.16, 0.62].entries()) {
            const mA = makeMesh(`parapet_merlon_a_${idx + 1}`, merlonGeoA, matPlate);
            mA.position.set(c, parY, -0.89);
            animGroup.add(mA);

            const mB = makeMesh(`parapet_merlon_b_${idx + 1}`, merlonGeoB, matPlate);
            mB.position.set(-0.89, parY, c);
            animGroup.add(mB);
        }
        merlonGeoA.dispose();
        merlonGeoB.dispose();
    }

    // 6. INTERIOR CORNER CONDUIT, VALVE WHEEL & STATUS BEACON (Structure Knob)
    if (hasCornerConduit) {
        const pipeTopY = mainShaftH - 0.14;
        const pipeMainGeo = makeTaperedTube(
            [[-0.55, 0.04, -0.55], [-0.55, pipeTopY - 0.12, -0.55], [-0.55, pipeTopY, -0.60], [-0.55, pipeTopY, -0.76]],
            L.rPipeMain, 18, 10
        );
        const pipeMain = markNamedPart(makeMesh('corner_pipe_main', pipeMainGeo, matHardware));
        animGroup.add(pipeMain);
        pipeMainGeo.dispose();

        const pipeAuxGeo = makeTaperedTube(
            [[-0.45, 0.04, -0.58], [-0.45, pipeTopY - 0.18, -0.58], [-0.45, pipeTopY - 0.08, -0.74]],
            L.rPipeAux, 14, 8
        );
        const pipeAux = makeMesh('corner_pipe_aux', pipeAuxGeo, matHardware);
        animGroup.add(pipeAux);
        pipeAuxGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.068, 0.16, 0.010, 1, 2.4));
        for (let i = 0; i < 3; i++) {
            const cy = 0.68 + i * ((pipeTopY - 0.96) * 0.5);
            const cl = makeMesh(`corner_pipe_clamp_${i + 1}`, clampGeo, matFrame);
            cl.position.set(-0.56, cy, -0.60);
            animGroup.add(cl);
        }
        clampGeo.dispose();

        const valveY = 1.24;
        const valveStem = makeMesh('corner_valve_stem', makeRoundedBox(0.05, 0.05, 0.11, 0.008, 1, 2.4), matHardware);
        valveStem.position.set(-0.51, valveY, -0.51);
        valveStem.rotation.y = Math.PI * 0.25;
        animGroup.add(valveStem);

        const valveRingGeo = new THREE.TorusGeometry(L.rValve, 0.018, 8, 16);
        const valveWheel = markNamedPart(makeMesh('corner_valve_wheel', valveRingGeo, matValve));
        valveWheel.position.set(-0.47, valveY, -0.47);
        valveWheel.rotation.y = Math.PI * 0.25;
        animGroup.add(valveWheel);
        valveRingGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.85, 0.018, 0.018, 0.004, 1, 2.4);
        const spoke1 = makeMesh('corner_valve_spoke_1', spokeGeo, matValve);
        spoke1.position.set(-0.47, valveY, -0.47);
        spoke1.rotation.y = Math.PI * 0.25;
        const spoke2 = makeMesh('corner_valve_spoke_2', spokeGeo, matValve);
        spoke2.position.set(-0.47, valveY, -0.47);
        spoke2.rotation.set(0, Math.PI * 0.25, Math.PI * 0.5);
        animGroup.add(spoke1, spoke2);
        spokeGeo.dispose();

        const jBox = markNamedPart(makeMesh(
            'corner_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.36, 0.11, 0.012, 2, 2.5)),
            matFrame
        ));
        jBox.position.set(-0.18, 1.46, L.innerFaceCoord + 0.055);
        animGroup.add(jBox);

        const statusBar = markNamedPart(makeMesh(
            'corner_status_bar',
            makeRoundedBox(0.20, 0.052, 0.024, 0.006, 1, 2.4),
            matEmissive, false
        ));
        statusBar.position.set(-0.18, 1.56, L.innerFaceCoord + 0.105);
        animGroup.add(statusBar);

        const statusLens = makeMesh(
            'corner_status_lens',
            makeRoundedBox(0.22, 0.070, 0.028, 0.008, 1, 2.4),
            matGlass, false
        );
        statusLens.position.set(-0.18, 1.56, L.innerFaceCoord + 0.112);
        animGroup.add(statusLens);
    } else {
        const statusStrip = markNamedPart(makeMesh(
            'wall_minimal_status',
            makeRoundedBox(0.32, 0.044, 0.024, 0.006, 1, 2.4),
            matEmissive, false
        ));
        statusStrip.position.set(0.24, mainShaftH - 0.16, L.innerFaceCoord + 0.024);
        animGroup.add(statusStrip);
    }

    // 7. SURFACE DECALS (Mounted strictly on unobstructed outer faces)
    mountSurfaceDecal('decal_hazard_a', dadoA, matDecalHazard, [1.12, 0.12], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.06, 0.08]
    });
    mountSurfaceDecal('decal_hazard_b', dadoB, matDecalHazard, [1.12, 0.12], {
        face: '+x', surfaceOffset: 0.0045, offsetUV: [-0.06, 0.08]
    });
    mountSurfaceDecal('decal_sector_sign', recessInA, matDecalStencil, [0.56, 0.21], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0.22, 0.26]
    });

    // 8. SOCKETS & L-SHAPED ANALYTICAL COLLIDERS
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.24, 1.55, L.innerFaceCoord + 0.05], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_wall_wing_a',
        type: 'box',
        parentNode: animGroup,
        center: [0.0, L.wallH * 0.5, -0.81],
        halfExtents: [1.0, L.wallH * 0.5, 0.19],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_wall_wing_b',
        type: 'box',
        parentNode: animGroup,
        center: [-0.81, L.wallH * 0.5, 0.19],
        halfExtents: [0.19, L.wallH * 0.5, 0.81],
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