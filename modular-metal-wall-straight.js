// Asset: modular_metal_wall_straight | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Straight 2.000m grid-locked modular industrial metal wall with 3-tier bulkhead relief,
// dual-sided recessed bays, optional conduit runs, and swappable crown trims.

export const meta = {
    id: 'modular_metal_wall_straight',
    name: 'Modular Metal Wall Straight',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'industrial_bulkhead'],
    sceneTags: ['modular', 'metal', 'wall', 'straight', 'industrial', 'scifi', 'bulkhead'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_steel', options: ['industrial_steel', 'hazard_yellow', 'gunmetal_bunker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'beam_cap', options: ['beam_cap', 'conduit_crown', 'ribbed_parapet'] },
        hasConduitPipes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Steel Bulkhead Wall', values: { colorway: 'industrial_steel', accentColor: '', wallHeight: 3.0, topTrimStyle: 'beam_cap', hasConduitPipes: true, nightMode: false } },
        compact_min: { label: 'Low Bare Metal Wall', values: { colorway: 'industrial_steel', accentColor: '', wallHeight: 2.6, topTrimStyle: 'beam_cap', hasConduitPipes: false, nightMode: false } },
        grand_max: { label: 'Tall Conduit Wall', values: { colorway: 'hazard_yellow', accentColor: '', wallHeight: 3.4, topTrimStyle: 'conduit_crown', hasConduitPipes: true, nightMode: false } },
        night_or_state: { label: 'Bunker Night Strip', values: { colorway: 'gunmetal_bunker', accentColor: '#00E5FF', wallHeight: 3.0, topTrimStyle: 'ribbed_parapet', hasConduitPipes: true, nightMode: true } },
        alt_silhouette: { label: 'Hazard Ribbed Wall', values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', wallHeight: 3.2, topTrimStyle: 'ribbed_parapet', hasConduitPipes: false, nightMode: false } }
    },
    relatedAssets: ['modular_metal_wall_corner', 'modular_metal_door_frame', 'modular_metal_floor_2m', 'modular_metal_pillar_2m'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_steel', 'hazard_yellow', 'gunmetal_bunker'], 'industrial_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['beam_cap', 'conduit_crown', 'ribbed_parapet'], 'beam_cap');
    const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasConduitPipes, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_steel: { plate: '#8B98A6', frame: '#48515D', hardware: '#B8C4D0', rubber: '#2C3138', stripe: '#D4A24C', glow: '#00E5FF' },
        hazard_yellow: { plate: '#7E8791', frame: '#3C434D', hardware: '#C4CDD6', rubber: '#262A30', stripe: '#E0A82E', glow: '#FF9E2C' },
        gunmetal_bunker: { plate: '#5A636E', frame: '#333942', hardware: '#9AA6B4', rubber: '#23272D', stripe: '#C95B3B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.44;
    const corniceH = 0.24;
    const shaftH = wallHeight - dadoH - corniceH;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.28,
        trimD: 0.34,
        dadoH,
        corniceH,
        shaftH,
        pilasterX: 0.85,
        pilasterW: 0.14,
        rPipe: 0.022,
        rRivet: 0.016,
        smooth: roleProfile.smoothness || 2.4
    });

    const matPlate = makeMat('mat_wall_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.48, metalness: 0.38, hdrMetalness: 0.72,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_wall_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.68, metalness: 0.22, hdrMetalness: 0.55,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.wallH]
    });
    const matHardware = makeMat('mat_wall_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.wallH]
    });
    const matRubber = makeMat('mat_wall_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02,
        microTexture: true, microKind: 'rubber', aoYRange: [0, L.wallH]
    });
    const matStripe = makeMat('mat_wall_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.44, metalness: 0.12,
        aoYRange: [0, L.wallH]
    });
    const matGlow = makeMat('mat_wall_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_wall_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B3038';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.stripe;
        for (let sx = 24; sx < 120; sx += 26) {
            ctx.beginPath();
            ctx.moveTo(sx, h - 20);
            ctx.lineTo(sx + 14, h - 20);
            ctx.lineTo(sx + 24, 20);
            ctx.lineTo(sx + 10, 20);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E6EDF5';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04 // BULKHEAD', 148, h * 0.5, w - 172);
    }, { width: 512, height: 128, roughness: 0.56, metalness: 0.08, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wall_plate) matByName.mat_wall_plate.color.set(p.plate);
        if (matByName.mat_wall_frame) matByName.mat_wall_frame.color.set(p.frame);
        if (matByName.mat_wall_hardware) matByName.mat_wall_hardware.color.set(p.hardware);
        if (matByName.mat_wall_rubber) matByName.mat_wall_rubber.color.set(p.rubber);
        if (matByName.mat_wall_stripe) matByName.mat_wall_stripe.color.set(p.stripe);
        if (matByName.mat_wall_glow) {
            matByName.mat_wall_glow.color.set(g);
            setDayEmissive(matByName.mat_wall_glow, g, 0.35);
            setNightEmissive(matByName.mat_wall_glow, g, 1.55);
        }
    });

    // Primary 3-tier 2.000m flush mating structure (flatAxes: ['x'] for zero V-groove seams)
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.trimD, 0.012, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matFrame
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const baseGasket = makeMesh(
        'wall_base_gasket',
        makeRoundedBox(L.wallW - 0.04, 0.055, L.trimD + 0.022, 0.010, 1, L.smooth),
        matRubber
    );
    baseGasket.position.set(0, 0.0275, 0);
    animGroup.add(baseGasket);

    const shaftCore = markNamedPart(makeMesh(
        'wall_shaft_core',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlate
    ));
    shaftCore.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(shaftCore);

    const corniceBeam = markNamedPart(makeMesh(
        'wall_cornice_beam',
        makeRoundedBox(L.wallW, L.corniceH, L.trimD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matFrame
    ));
    corniceBeam.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceBeam);

    // Secondary: Dual-sided structural pilasters (inboard of x = ±0.92m for zero Z-fighting)
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, L.shaftH - 0.016, 0.052, 0.012, 2, L.smooth));
    const flangeGeo = makeRoundedBox(L.pilasterW + 0.04, 0.055, 0.068, 0.008, 1, L.smooth);
    for (const sgnX of [-1, 1]) {
        const tagX = sgnX > 0 ? 'l' : 'r';
        for (const sgnZ of [-1, 1]) {
            const tagZ = sgnZ > 0 ? 'front' : 'back';
            const pil = markNamedPart(makeMesh(`wall_pilaster_${tagZ}_${tagX}`, pilasterGeo, matFrame));
            pil.position.set(sgnX * L.pilasterX, L.dadoH + L.shaftH * 0.5, sgnZ * (L.wallD * 0.5 + 0.016));
            animGroup.add(pil);

            const capBot = makeMesh(`wall_pilaster_foot_${tagZ}_${tagX}`, flangeGeo, matHardware);
            capBot.position.set(sgnX * L.pilasterX, L.dadoH + 0.036, sgnZ * (L.wallD * 0.5 + 0.018));
            animGroup.add(capBot);
        }
    }
    pilasterGeo.dispose();
    flangeGeo.dispose();

    // Front recessed armor bay (recess floor strictly proud of wallD*0.5 by 0.014m)
    const frontBayW = 1.32;
    const frontBayH = L.shaftH * 0.66;
    const frontBayY = L.dadoH + L.shaftH * 0.50;
    const frontRecess = markNamedPart(makeMesh(
        'wall_recess_front',
        makeRecessedPanel(frontBayW, frontBayH, 0.052, 0.065, 0.028, 0.009, { upAxis: '+z' }),
        matPlate
    ));
    frontRecess.position.set(0, frontBayY, L.wallD * 0.5 + 0.016);
    animGroup.add(frontRecess);

    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontBayW - 0.18, 0.075, 0.026, 0.008, 1, L.smooth));
    for (let i = 0; i < 3; i++) {
        const ly = frontBayY - frontBayH * 0.24 + i * (frontBayH * 0.24);
        const louver = makeMesh(`wall_front_louver_${i + 1}`, louverGeo, matFrame);
        louver.position.set(0, ly, L.wallD * 0.5 + 0.026);
        louver.rotation.x = 0.22;
        animGroup.add(louver);
    }
    louverGeo.dispose();

    // Localized status light bar above front bay
    const statusY = L.wallH - L.corniceH - 0.11;
    const statusHousing = markNamedPart(makeMesh(
        'wall_status_housing',
        makeRoundedBox(0.76, 0.088, 0.044, 0.010, 1, L.smooth),
        matFrame
    ));
    statusHousing.position.set(0, statusY, L.wallD * 0.5 + 0.014);
    animGroup.add(statusHousing);

    const statusStrip = markNamedPart(makeMesh(
        'wall_status_strip',
        makeRoundedBox(0.64, 0.032, 0.022, 0.006, 1, 2.2),
        matGlow,
        false
    ));
    statusStrip.position.set(0, statusY, L.wallD * 0.5 + 0.032);
    animGroup.add(statusStrip);

    // Back-3/4 detail: Rear recessed maintenance bay + reinforcement ribs + handle
    const backBayW = 1.18;
    const backBayH = L.shaftH * 0.58;
    const backBayY = L.dadoH + L.shaftH * 0.48;
    const backRecess = markNamedPart(makeMesh(
        'wall_recess_back',
        makeRecessedPanel(backBayW, backBayH, 0.052, 0.060, 0.026, 0.009, { upAxis: '-z' }),
        matPlate
    ));
    backRecess.position.set(0, backBayY, -(L.wallD * 0.5 + 0.016));
    animGroup.add(backRecess);

    const rearRibGeo = makeRoundedBox(backBayW - 0.16, 0.056, 0.028, 0.008, 1, L.smooth);
    for (const [ri, ryOff] of [[1, -0.22], [2, 0.22]]) {
        const rib = makeMesh(`wall_rear_rib_${ri}`, rearRibGeo, matHardware);
        rib.position.set(0, backBayY + backBayH * ryOff, -(L.wallD * 0.5 + 0.024));
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const rearHandle = makeMesh(
        'wall_rear_handle',
        makeRoundedBox(0.18, 0.036, 0.048, 0.008, 1, L.smooth),
        matHardware
    );
    rearHandle.position.set(0.32, backBayY, -(L.wallD * 0.5 + 0.028));
    animGroup.add(rearHandle);

    // Accent hazard trim bands on dado (strictly inboard of x = ±0.94m)
    const bandGeo = makeRoundedBox(1.84, 0.042, 0.018, 0.005, 1, L.smooth);
    for (const [tag, sgnZ] of [['front', 1], ['back', -1]]) {
        const band = makeMesh(`wall_hazard_band_${tag}`, bandGeo, matStripe);
        band.position.set(0, L.dadoH - 0.055, sgnZ * (L.trimD * 0.5 + 0.004));
        animGroup.add(band);
    }
    bandGeo.dispose();

    // Industrial bulkhead stencil decal mounted cleanly on unobstructed front dado face
    const stencilMesh = mountSurfaceDecal('wall_stencil_decal', dadoBase, matStencil, [0.72, 0.18], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0.0, -0.04]
    });
    if (stencilMesh) animGroup.add(stencilMesh);

    // Tertiary: Chunky 1.6x bolt/rivet heads along front & back pilasters
    const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.12, 0.018, 6);
    rivetGeo.rotateX(Math.PI * 0.5);
    const rivetYs = [L.dadoH + 0.28, L.dadoH + L.shaftH * 0.5, L.wallH - L.corniceH - 0.22];
    let rivetIdx = 0;
    for (const sgnX of [-1, 1]) {
        for (const ry of rivetYs) {
            rivetIdx += 1;
            const rFront = makeMesh(`wall_rivet_f_${rivetIdx}`, rivetGeo, matHardware);
            rFront.position.set(sgnX * L.pilasterX, ry, L.wallD * 0.5 + 0.044);
            animGroup.add(rFront);
        }
    }
    rivetGeo.dispose();

    // Structure Knob 1: Swappable top crown trim (strictly within x ∈ [-0.96, +0.96])
    if (topTrimStyle === 'beam_cap') {
        const capPlate = markNamedPart(makeMesh(
            'wall_top_cap_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(1.92, 0.046, L.trimD - 0.06, 0.010, 1, L.smooth)),
            matHardware
        ));
        capPlate.position.set(0, L.wallH + 0.018, 0);
        animGroup.add(capPlate);

        const lugGeo = makeBeveledExtrude([[-0.045, 0], [0.045, 0], [0.028, 0.075], [-0.028, 0.075]], 0.048, 0.007, { axis: 'z', cornerRadius: 0.008 });
        for (const [li, lx] of [[1, -0.76], [2, -0.26], [3, 0.26], [4, 0.76]]) {
            const lug = makeMesh(`wall_top_lug_${li}`, lugGeo, matFrame);
            lug.position.set(lx, L.wallH + 0.036, 0);
            animGroup.add(lug);
        }
        lugGeo.dispose();
    } else if (topTrimStyle === 'conduit_crown') {
        for (const [ci, cz] of [[1, -0.065], [2, 0.065]]) {
            const crownPipe = markNamedPart(makeMesh(
                `wall_crown_pipe_${ci}`,
                makeTaperedTube([[-0.94, L.wallH + 0.055, cz], [0, L.wallH + 0.055, cz], [0.94, L.wallH + 0.055, cz]], L.rPipe * 1.25, 10, 8),
                matHardware
            ));
            animGroup.add(crownPipe);
        }
        const clampGeo = makeRoundedBox(0.065, 0.085, 0.22, 0.008, 1, L.smooth);
        for (const [si, sx] of [[1, -0.72], [2, 0], [3, 0.72]]) {
            const saddle = makeMesh(`wall_crown_clamp_${si}`, clampGeo, matFrame);
            saddle.position.set(sx, L.wallH + 0.038, 0);
            animGroup.add(saddle);
        }
        clampGeo.dispose();
    } else {
        const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.11, L.trimD - 0.08, 0.012, 1, L.smooth));
        for (const [fi, fx] of [[1, -0.76], [2, -0.38], [3, 0], [4, 0.38], [5, 0.76]]) {
            const fin = makeMesh(`wall_parapet_fin_${fi}`, finGeo, matFrame);
            fin.position.set(fx, L.wallH + 0.048, 0);
            animGroup.add(fin);
        }
        finGeo.dispose();

        const crownRail = markNamedPart(makeMesh(
            'wall_parapet_rail',
            makeRoundedBox(1.86, 0.038, 0.09, 0.008, 1, L.smooth),
            matStripe
        ));
        crownRail.position.set(0, L.wallH + 0.095, 0);
        animGroup.add(crownRail);
    }

    // Structure Knob 2: Optional asymmetric industrial conduit run & junction box
    if (hasConduitPipes) {
        const pipeZ = L.wallD * 0.5 + 0.042;
        const pipeA = markNamedPart(makeMesh(
            'wall_conduit_pipe_a',
            makeTaperedTube([
                [-0.68, L.dadoH + 0.04, pipeZ],
                [-0.68, L.wallH - L.corniceH - 0.14, pipeZ],
                [-0.58, L.wallH - L.corniceH - 0.06, pipeZ],
                [-0.58, L.wallH - L.corniceH + 0.04, pipeZ]
            ], L.rPipe, 14, 8),
            matHardware
        ));
        animGroup.add(pipeA);

        const pipeB = makeMesh(
            'wall_conduit_pipe_b',
            makeTaperedTube([
                [-0.61, L.dadoH + 0.04, pipeZ],
                [-0.61, L.dadoH + L.shaftH * 0.58, pipeZ],
                [-0.54, L.dadoH + L.shaftH * 0.64, pipeZ],
                [-0.54, L.wallH - L.corniceH + 0.04, pipeZ]
            ], L.rPipe * 0.82, 14, 8),
            matHardware
        );
        animGroup.add(pipeB);

        const jBoxY = L.dadoH + L.shaftH * 0.34;
        const junctionBox = markNamedPart(makeMesh(
            'wall_junction_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, 0.078, 0.012, 2, L.smooth)),
            matFrame
        ));
        junctionBox.position.set(-0.64, jBoxY, L.wallD * 0.5 + 0.032);
        animGroup.add(junctionBox);

        const jLed = makeMesh(
            'wall_junction_led',
            makeRoundedBox(0.042, 0.022, 0.014, 0.004, 1, 2.2),
            matGlow,
            false
        );
        jLed.position.set(-0.64, jBoxY + 0.072, L.wallD * 0.5 + 0.072);
        animGroup.add(jLed);

        const clampCollarGeo = makeRoundedBox(0.14, 0.032, 0.056, 0.006, 1, L.smooth);
        for (const [ci, cy] of [[1, L.dadoH + 0.16], [2, L.wallH - L.corniceH - 0.24]]) {
            const clampMesh = makeMesh(`wall_pipe_clamp_${ci}`, clampCollarGeo, matRubber);
            clampMesh.position.set(-0.64, cy, L.wallD * 0.5 + 0.034);
            animGroup.add(clampMesh);
        }
        clampCollarGeo.dispose();

        const rearPipe = makeMesh(
            'wall_rear_conduit_bar',
            makeTaperedTube([
                [-0.78, L.dadoH + 0.14, -(L.wallD * 0.5 + 0.036)],
                [0.0, L.dadoH + 0.14, -(L.wallD * 0.5 + 0.036)],
                [0.78, L.dadoH + 0.14, -(L.wallD * 0.5 + 0.036)]
            ], L.rPipe * 0.9, 10, 8),
            matHardware
        );
        animGroup.add(rearPipe);

        makeStrutBetween(
            'wall_rear_pipe_brace_l',
            [-0.58, L.dadoH + 0.14, -(L.wallD * 0.5 + 0.036)],
            [-0.58, L.dadoH + 0.14, -(L.wallD * 0.5 - 0.01)],
            0.014,
            matFrame,
            { parent: animGroup }
        );
        makeStrutBetween(
            'wall_rear_pipe_brace_r',
            [0.58, L.dadoH + 0.14, -(L.wallD * 0.5 + 0.036)],
            [0.58, L.dadoH + 0.14, -(L.wallD * 0.5 - 0.01)],
            0.014,
            matFrame,
            { parent: animGroup }
        );
    }

    // Standard 2.000m snap sockets & wall fixture mount
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, frontBayY, L.wallD * 0.5 + 0.048], [0, 0, 0], { accepts: ['prop_small'] });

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