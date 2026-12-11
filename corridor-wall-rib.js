// Asset: corridor_wall_rib | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'corridor_wall_rib',
    name: 'Corridor Wall Rib',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'corridor_lighting'],
    sceneTags: ['corridor', 'wall', 'rib', 'modular', 'scifi', 'facility', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clean_facility', options: ['clean_facility', 'industrial_slate', 'hazard_cargo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        ribDepth: { type: 'number', group: 'proportion', default: 0.16, min: 0.10, max: 0.22, step: 0.03 },
        hasConduitPipes: { type: 'boolean', group: 'structure', default: true },
        hasLightStrip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Clean Facility Rib', values: { colorway: 'clean_facility', accentColor: '', wallHeight: 3.0, ribDepth: 0.16, hasConduitPipes: true, hasLightStrip: true, nightMode: false } },
        compact_min: { label: 'Low Bare Bulkhead', values: { colorway: 'clean_facility', accentColor: '', wallHeight: 2.6, ribDepth: 0.10, hasConduitPipes: false, hasLightStrip: false, nightMode: false } },
        grand_max: { label: 'Tall Heavy Rib', values: { colorway: 'industrial_slate', accentColor: '', wallHeight: 3.4, ribDepth: 0.22, hasConduitPipes: true, hasLightStrip: true, nightMode: false } },
        night_or_state: { label: 'Night Ops Corridor', values: { colorway: 'industrial_slate', accentColor: '#00E5FF', wallHeight: 3.0, ribDepth: 0.19, hasConduitPipes: true, hasLightStrip: true, nightMode: true } },
        alt_silhouette: { label: 'Hazard Cargo Bay', values: { colorway: 'hazard_cargo', accentColor: '#FF9E2C', wallHeight: 3.2, ribDepth: 0.13, hasConduitPipes: false, hasLightStrip: true, nightMode: false } }
    },
    relatedAssets: ['corridor_floor_grate', 'corridor_bulkhead_door', 'corridor_corner_junction', 'corridor_ceiling_vent'],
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

    const colorway = pick(options.colorway, ['clean_facility', 'industrial_slate', 'hazard_cargo'], 'clean_facility');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const ribDepth = clamp(options.ribDepth, 0.10, 0.22, 0.16);
    const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
    const hasLightStrip = options.hasLightStrip !== undefined ? Boolean(options.hasLightStrip) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, ribDepth, hasConduitPipes, hasLightStrip, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clean_facility: { primary: '#D8DFE8', rib: '#6A7686', dark: '#38404B', brass: '#D4A24C', glow: '#00E5FF', stripe: '#2F6FD6' },
        industrial_slate: { primary: '#6C7582', rib: '#464E59', dark: '#2C313A', brass: '#C99742', glow: '#00E5FF', stripe: '#E89B2D' },
        hazard_cargo: { primary: '#8A867A', rib: '#4C525C', dark: '#2E3239', brass: '#D4A24C', glow: '#FF9E2C', stripe: '#F2B705' }
    };
    const pal = PALETTES[colorway] || PALETTES.clean_facility;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.42,
        corniceH: 0.24,
        ribX: 0.72,
        ribW: 0.22,
        ribDepth,
        bayW: 1.12,
        centerBayH: Math.min(1.24, wallHeight - 1.38),
        centerBayY: wallHeight * 0.54,
        lowerBayW: 1.06,
        lowerBayH: 0.44,
        lowerBayY: 0.68,
        rPipeUpper: 0.024,
        rPipeLower: 0.018,
        rBolt: 0.016,
        rValve: 0.068
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const matPrimary = makeMat('mat_wall_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.84, metalness: 0.04,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matRib = makeMat('mat_rib_frame', 'secondary_trim', {
        color: pal.rib, roughness: 0.48, metalness: 0.18,
        microTexture: true, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matDark = makeMat('mat_metal_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microTexture: true, microKind: 'metal', aoYRange: [0, L.wallH]
    });
    const matBrass = makeMat('mat_metal_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_glass_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_emissive_strip', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSectorDecal = makeCanvasDecal('mat_sector_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.dark;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            const x0 = 26 + i * 32;
            ctx.beginPath();
            ctx.moveTo(x0, h - 24);
            ctx.lineTo(x0 + 16, h - 24);
            ctx.lineTo(x0 + 28, h - 52);
            ctx.lineTo(x0 + 12, h - 52);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', 28, h * 0.38, w - 160);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 26px monospace';
        ctx.fillText('BULKHEAD RIB', 236, h * 0.72, w - 260);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clean_facility;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wall_primary) matByName.mat_wall_primary.color.set(p.primary);
        if (matByName.mat_rib_frame) matByName.mat_rib_frame.color.set(p.rib);
        if (matByName.mat_metal_dark) matByName.mat_metal_dark.color.set(p.dark);
        if (matByName.mat_metal_brass) matByName.mat_metal_brass.color.set(p.brass);
        if (matByName.mat_emissive_strip) {
            matByName.mat_emissive_strip.color.set(g);
            setDayEmissive(matByName.mat_emissive_strip, g, 0.35);
            setNightEmissive(matByName.mat_emissive_strip, g, 1.55);
        }
    });

    const shaftH = L.wallH - L.dadoH - L.corniceH;
    const zFront = L.wallD * 0.5;
    const zBack = -L.wallD * 0.5;

    // 1. Primary 3-Tier Structural Bulkhead (Exact 2.000m flat X mating faces)
    const wallDado = markNamedPart(makeMesh(
        'wall_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matDark
    ));
    wallDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(wallDado);

    const wallCore = markNamedPart(makeMesh(
        'wall_core',
        makeRoundedBox(L.wallW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matPrimary
    ));
    wallCore.position.set(0, L.dadoH + shaftH * 0.5, 0);
    animGroup.add(wallCore);

    const wallCornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.044, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matRib
    ));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);

    // Top-down detail: recessed tie-down spine & twin anchor caps (inset <= 0.96m)
    const topSpine = makeMesh('wall_top_spine', makeRoundedBox(1.88, 0.032, 0.14, 0.008, 1, smoothVal), matDark);
    topSpine.position.set(0, L.wallH + 0.010, 0);
    animGroup.add(topSpine);

    // 2. Hero Sculpted Corridor Ribs (Left & Right, cantilevered floor-to-ceiling C-profile)
    const zEmbed = zFront - 0.025;
    const ribPts = [
        [zEmbed, 0.02],
        [zFront + L.ribDepth, 0.02],
        [zFront + L.ribDepth, L.dadoH + 0.12],
        [zFront + L.ribDepth * 0.62, L.dadoH + 0.34],
        [zFront + L.ribDepth * 0.62, L.wallH - L.corniceH - 0.36],
        [zFront + L.ribDepth * 1.08, L.wallH - L.corniceH - 0.06],
        [zFront + L.ribDepth * 1.08, L.wallH - 0.02],
        [zEmbed, L.wallH - 0.02]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, L.ribW, 0.014, { axis: 'x', cornerRadius: 0.016, bevelSegments: 2 }));

    const flangeGeo = makeRoundedBox(L.ribW + 0.056, 0.16, L.ribDepth * 0.72, 0.010, 1, smoothVal);
    const gussetPts = [
        [zEmbed, 0],
        [zFront + L.ribDepth * 0.92, 0],
        [zFront + L.ribDepth * 0.56, 0.22],
        [zEmbed, 0.22]
    ];
    const footGussetGeo = makeBeveledExtrude(gussetPts, L.ribW + 0.032, 0.008, { axis: 'x', cornerRadius: 0.010 });
    const topGussetPts = [
        [zEmbed, 0],
        [zFront + L.ribDepth * 0.56, 0],
        [zFront + L.ribDepth * 0.96, 0.24],
        [zEmbed, 0.24]
    ];
    const topGussetGeo = makeBeveledExtrude(topGussetPts, L.ribW + 0.032, 0.008, { axis: 'x', cornerRadius: 0.010 });
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.024, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    const topCapGeo = makeRoundedBox(0.28, 0.04, 0.24, 0.008, 1, smoothVal);

    let boltIdx = 0;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * L.ribX;

        const rib = markNamedPart(makeMesh(`rib_beam_${tag}`, ribGeo, matRib));
        rib.position.set(rx, 0, 0);
        animGroup.add(rib);

        const footGusset = makeMesh(`rib_foot_gusset_${tag}`, footGussetGeo, matDark);
        footGusset.position.set(rx, 0.02, 0);
        animGroup.add(footGusset);

        const topGusset = makeMesh(`rib_top_gusset_${tag}`, topGussetGeo, matDark);
        topGusset.position.set(rx, L.wallH - L.corniceH - 0.26, 0);
        animGroup.add(topGusset);

        const midFlange = makeMesh(`rib_flange_${tag}`, flangeGeo, matDark);
        midFlange.position.set(rx, L.centerBayY, zFront + L.ribDepth * 0.34);
        animGroup.add(midFlange);

        const topCap = makeMesh(`wall_top_cap_${tag}`, topCapGeo, matRib);
        topCap.position.set(rx, L.wallH + 0.014, 0.02);
        animGroup.add(topCap);

        const boltPositions = [
            [rx - 0.065, 0.14, zFront + L.ribDepth + 0.006],
            [rx + 0.065, 0.14, zFront + L.ribDepth + 0.006],
            [rx - 0.065, L.wallH - 0.14, zFront + L.ribDepth * 1.08 + 0.006],
            [rx + 0.065, L.wallH - 0.14, zFront + L.ribDepth * 1.08 + 0.006]
        ];
        for (const bp of boltPositions) {
            boltIdx++;
            const bolt = makeMesh(`rib_bolt_${boltIdx}`, boltGeo, matBrass);
            bolt.position.set(bp[0], bp[1], bp[2]);
            animGroup.add(bolt);
        }
    }
    ribGeo.dispose();
    flangeGeo.dispose();
    footGussetGeo.dispose();
    topGussetGeo.dispose();
    boltGeo.dispose();
    topCapGeo.dispose();

    // 3. Recessed Center Bulkhead Bay & Sector Stencil Plate
    const centerBay = markNamedPart(makeMesh(
        'center_bay_panel',
        makeRecessedPanel(L.bayW, L.centerBayH, 0.072, 0.062, 0.046, 0.009),
        matPrimary
    ));
    centerBay.position.set(0, L.centerBayY, zFront + 0.036);
    animGroup.add(centerBay);

    const bayDivider = makeMesh('center_bay_divider', makeRoundedBox(L.bayW - 0.10, 0.042, 0.044, 0.006, 1, smoothVal), matRib);
    bayDivider.position.set(0, L.centerBayY - 0.14, zFront + 0.042);
    animGroup.add(bayDivider);

    const sectorPlate = markNamedPart(makeMesh('sector_plate', makeRoundedBox(0.56, 0.24, 0.024, 0.006, 1, smoothVal), matDark));
    sectorPlate.position.set(-0.14, L.centerBayY + 0.18, zFront + 0.034);
    animGroup.add(sectorPlate);

    mountSurfaceDecal('sector_decal', sectorPlate, matSectorDecal, [0.50, 0.20], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 4. Lower Recessed Service Access Bay
    const lowerBay = markNamedPart(makeMesh(
        'lower_bay_panel',
        makeRecessedPanel(L.lowerBayW, L.lowerBayH, 0.062, 0.048, 0.038, 0.008),
        matRib
    ));
    lowerBay.position.set(0, L.lowerBayY, zFront + 0.031);
    animGroup.add(lowerBay);

    const lowerHatch = makeMesh('lower_hatch_door', makeRoundedBox(L.lowerBayW - 0.14, L.lowerBayH - 0.12, 0.026, 0.006, 1, smoothVal), matPrimary);
    lowerHatch.position.set(0, L.lowerBayY, zFront + 0.032);
    animGroup.add(lowerHatch);

    const handleGeo = makeRoundedBox(0.11, 0.026, 0.034, 0.006, 1, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const handle = makeMesh(`lower_hatch_handle_${tag}`, handleGeo, matDark);
        handle.position.set(sgn * 0.30, L.lowerBayY, zFront + 0.052);
        animGroup.add(handle);
    }
    handleGeo.dispose();

    // 5. Rear Bulkhead Detail (Back-3/4 Polish)
    const rearRibGeo = makeRoundedBox(0.16, L.wallH - 0.10, 0.09, 0.010, 1, smoothVal);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rRib = makeMesh(`rear_rib_${tag}`, rearRibGeo, matRib);
        rRib.position.set(sgn * L.ribX, L.wallH * 0.5, zBack - 0.035);
        animGroup.add(rRib);
    }
    rearRibGeo.dispose();

    const rearBay = markNamedPart(makeMesh(
        'rear_service_bay',
        makeRecessedPanel(1.10, 1.32, 0.068, 0.058, 0.042, 0.009, { face: '-z' }),
        matPrimary
    ));
    rearBay.position.set(0, L.wallH * 0.52, zBack - 0.034);
    animGroup.add(rearBay);

    const rearCrossGeo = makeRoundedBox(1.26, 0.065, 0.045, 0.008, 1, smoothVal);
    for (const [ci, cy] of [[1, L.wallH * 0.24], [2, L.wallH * 0.80]]) {
        const bar = makeMesh(`rear_crossbar_${ci}`, rearCrossGeo, matDark);
        bar.position.set(0, cy, zBack - 0.032);
        animGroup.add(bar);
    }
    rearCrossGeo.dispose();

    // 6. Optional Utility Conduit Pipes & Asymmetric Pressure Valve
    if (hasConduitPipes) {
        const yPipeUp = L.centerBayY - 0.34;
        const yPipeLo = L.centerBayY - 0.44;
        const zPipe = zFront + 0.056;

        const pipeUp = markNamedPart(makeMesh(
            'conduit_pipe_upper',
            makeTaperedTube([[-0.64, yPipeUp, zPipe], [-0.22, yPipeUp, zPipe], [0.22, yPipeUp, zPipe], [0.64, yPipeUp, zPipe]], L.rPipeUpper, 12, 8),
            matBrass
        ));
        const pipeLo = makeMesh(
            'conduit_pipe_lower',
            makeTaperedTube([[-0.64, yPipeLo, zPipe - 0.004], [0, yPipeLo, zPipe - 0.004], [0.64, yPipeLo, zPipe - 0.004]], L.rPipeLower, 10, 8),
            matDark
        );
        animGroup.add(pipeUp, pipeLo);

        const clampGeo = makeRoundedBox(0.055, 0.165, 0.058, 0.008, 1, smoothVal);
        for (const [ci, cx] of [[1, -0.44], [2, -0.10], [3, 0.24], [4, 0.48]]) {
            const cl = makeMesh(`conduit_clamp_${ci}`, clampGeo, matDark);
            cl.position.set(cx, (yPipeUp + yPipeLo) * 0.5, zPipe - 0.008);
            animGroup.add(cl);
        }
        clampGeo.dispose();

        // Asymmetric right-side shutoff valve wheel + pressure gauge
        const valveX = 0.34;
        const valveY = L.centerBayY + 0.18;
        const stemGeo = new THREE.CylinderGeometry(0.016, 0.020, 0.062, 8);
        stemGeo.rotateX(Math.PI * 0.5);
        const valveStem = makeMesh('valve_stem', stemGeo, matDark);
        valveStem.position.set(valveX, valveY, zFront + 0.048);
        stemGeo.dispose();

        const wheelGeo = new THREE.TorusGeometry(L.rValve, 0.013, 8, 16);
        const valveWheel = markNamedPart(makeMesh('valve_wheel', wheelGeo, matBrass));
        valveWheel.position.set(valveX, valveY, zFront + 0.078);
        wheelGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.85, 0.014, 0.014, 0.003, 1, 2.2);
        const valveSpoke = makeMesh('valve_spoke', spokeGeo, matBrass);
        valveSpoke.position.set(valveX, valveY, zFront + 0.078);
        spokeGeo.dispose();

        animGroup.add(valveStem, valveWheel, valveSpoke);
    }

    // 7. Optional Overhead Bulkhead Light Hood, LED Strip & Kickplate Guide
    if (hasLightStrip) {
        const yLight = L.wallH - L.corniceH - 0.08;
        const hoodPts = [
            [zEmbed, 0.10],
            [zFront + L.ribDepth * 0.88, 0.10],
            [zFront + L.ribDepth * 0.62, -0.06],
            [zEmbed, -0.06]
        ];
        const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 1.24, 0.008, { axis: 'x', cornerRadius: 0.008 }));
        const lightHood = markNamedPart(makeMesh('light_hood', hoodGeo, matDark));
        lightHood.position.set(0, yLight, 0);
        hoodGeo.dispose();

        const lightBar = markNamedPart(makeMesh('light_bar_core', makeRoundedBox(1.12, 0.036, 0.042, 0.006, 1, 2.2), matGlow, false));
        lightBar.position.set(0, yLight - 0.032, zFront + L.ribDepth * 0.44);

        const lightLens = makeMesh('light_lens_cover', makeRoundedBox(1.16, 0.048, 0.056, 0.008, 1, 2.2), matGlass, false);
        lightLens.position.set(0, yLight - 0.034, zFront + L.ribDepth * 0.48);

        const kickBezel = makeMesh('kick_guide_bezel', makeRoundedBox(1.18, 0.058, 0.034, 0.006, 1, smoothVal), matRib);
        kickBezel.position.set(0, 0.18, zFront + 0.022);

        const kickStrip = makeMesh('kick_guide_strip', makeRoundedBox(1.08, 0.024, 0.024, 0.004, 1, 2.2), matGlow, false);
        kickStrip.position.set(0, 0.18, zFront + 0.032);

        const statusHousing = makeMesh('status_pod_housing', makeRoundedBox(0.085, 0.13, 0.048, 0.008, 1, smoothVal), matDark);
        statusHousing.position.set(-L.ribX, L.centerBayY + 0.34, zFront + L.ribDepth * 0.62 + 0.016);

        const statusLed = makeMesh('status_pod_led', makeRoundedBox(0.048, 0.048, 0.024, 0.006, 1, 2.2), matGlow, false);
        statusLed.position.set(-L.ribX, L.centerBayY + 0.34, zFront + L.ribDepth * 0.62 + 0.034);

        animGroup.add(lightHood, lightBar, lightLens, kickBezel, kickStrip, statusHousing, statusLed);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.centerBayY, zFront + 0.048], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_corridor_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}