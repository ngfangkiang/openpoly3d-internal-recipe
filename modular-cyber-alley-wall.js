// Asset: modular_cyber_alley_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m locked grid) | Rig: hinge_mechanism (service bay hatch)
// Palette: 60% brutalist concrete, 30% dark steel/pipes, 10% neon & brass focal accents

export const meta = {
    id: 'modular_cyber_alley_wall',
    name: 'Modular Cyber Alley Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_service_hatch', 'tiling_wall'],
    sceneTags: ['cyberpunk', 'alley', 'wall', 'modular', 'scifi', 'neon', 'urban', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'neo_kowloon', options: ['neo_kowloon', 'corp_slate', 'rust_undercity'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasConduitPipes: { type: 'boolean', group: 'structure', default: true },
        hasNeonSign: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Neo-Kowloon Alley', values: { colorway: 'neo_kowloon', accentColor: '', wallHeight: 3.0, hasConduitPipes: true, hasNeonSign: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Bare Corp Corridor', values: { colorway: 'corp_slate', accentColor: '', wallHeight: 2.6, hasConduitPipes: false, hasNeonSign: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Service Alley', values: { colorway: 'neo_kowloon', accentColor: '#FF3B6B', wallHeight: 3.4, hasConduitPipes: true, hasNeonSign: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Midnight Neon Alley', values: { colorway: 'neo_kowloon', accentColor: '#00E5FF', wallHeight: 3.2, hasConduitPipes: true, hasNeonSign: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Rust Undercity Conduit', values: { colorway: 'rust_undercity', accentColor: '#FF9E2C', wallHeight: 2.8, hasConduitPipes: true, hasNeonSign: false, openAmount: 0.5, nightMode: false } }
    },
    relatedAssets: ['modular_cyber_alley_corner', 'cyber_vending_kiosk', 'cyber_alley_neon_arch', 'cyber_street_dumpster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['neo_kowloon', 'corp_slate', 'rust_undercity'], 'neo_kowloon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
    const hasNeonSign = options.hasNeonSign !== undefined ? Boolean(options.hasNeonSign) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasConduitPipes, hasNeonSign, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        neo_kowloon: {
            concrete: '#545B66', trim: '#343A44', steel: '#8E9AA8', pipe: '#2E5B78',
            brass: '#C89444', neon: '#00E5FF', led: '#FF3B6B', signBg: '#18202C'
        },
        corp_slate: {
            concrete: '#666E7A', trim: '#3C4450', steel: '#B0BCC8', pipe: '#475568',
            brass: '#D4A24C', neon: '#00E5FF', led: '#FF9E2C', signBg: '#1B2430'
        },
        rust_undercity: {
            concrete: '#5D554F', trim: '#3D3531', steel: '#7D746D', pipe: '#8C4B32',
            brass: '#C48A3B', neon: '#FF9E2C', led: '#3FB950', signBg: '#231C18'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.neo_kowloon;
    const neonHex = resolveHex(accentColor, pal.neon);

    const dadoH = 0.44;
    const corniceH = 0.20;
    const wallD = 0.34;
    const bayD = 0.22;
    const bayRecessD = 0.185;
    const bayCenterZ = wallD * 0.5 + 0.085;
    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD,
        dadoH,
        corniceH,
        shaftH: wallHeight - dadoH - corniceH,
        frontZ: wallD * 0.5,
        backZ: -wallD * 0.5,
        bayX: -0.34,
        bayY: 1.24,
        bayW: 0.60,
        bayH: 0.86,
        bayD,
        bayRecessD,
        bayCenterZ,
        bayFrontZ: bayCenterZ + bayD * 0.5,
        bayRecessZ: bayCenterZ + bayD * 0.5 - bayRecessD,
        ventX: 0.38,
        ventY: 1.06,
        ventW: 0.48,
        ventH: 0.44,
        ventD: 0.12,
        signY: wallHeight - 0.66,
        rPipeMain: 0.036,
        rPipeSub: 0.022
    });

    const smoothVal = roleProfile.smoothness || 2.4;
    const matConcrete = makeMat('mat_alley_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_alley_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.78, metalness: 0.14, microKind: 'panel_lines', aoYRange: [0, L.wallH]
    });
    const matSteel = makeMat('mat_alley_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matPipe = makeMat('mat_alley_pipe', 'primary_surface', {
        color: pal.pipe, roughness: 0.46, metalness: 0.24
    });
    const matBrass = makeMat('mat_alley_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matNeon = makeMat('mat_alley_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.05,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.35,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matLed = makeMat('mat_alley_led', 'emissive_core', {
        color: pal.led, roughness: 0.14, metalness: 0.05,
        emissive: pal.led, emissiveIntensity: nightMode ? 1.40 : 0.30,
        dayEmissive: pal.led, dayEmissiveIntensity: 0.30,
        nightEmissive: pal.led, nightEmissiveIntensity: 1.40
    });

    const decalHazard = makeCanvasDecal('mat_decal_hatch_hazard', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#E6A82E';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#181C22';
        for (let i = -2; i < 10; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 40, 0);
            ctx.lineTo(i * 40 + 20, 0);
            ctx.lineTo(i * 40 + 4, 46);
            ctx.lineTo(i * 40 - 16, 46);
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#687688';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 56, w - 20, h - 68);
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('HV-04 RELAY', w * 0.5, 118, w - 36);
        ctx.fillStyle = '#E6A82E';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('AUTHORIZED TECH ONLY', w * 0.5, 158, w - 36);
        ctx.fillStyle = '#8FA0B4';
        ctx.font = '18px monospace';
        ctx.fillText('GRID // 480V DC BUS', w * 0.5, 206, w - 36);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.12 });

    const decalSector = makeCanvasDecal('mat_decal_back_sector', (ctx, w, h) => {
        ctx.fillStyle = '#2A303A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9AA6B4';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E6EEF6';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SEC-09B', w * 0.5, 92, w - 32);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('UTILITY BACKPLANE', w * 0.5, 134, w - 32);
    }, { width: 256, height: 160, roughness: 0.62, metalness: 0.10 });

    const decalNeonSign = makeCanvasDecal('mat_decal_neon_sign', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'cyber_neon_grid', {
            bgColor: pal.signBg,
            primaryColor: neonHex,
            accentColor: pal.led,
            transparentBg: false
        });
        ctx.fillStyle = 'rgba(12, 16, 24, 0.72)';
        ctx.fillRect(26, 46, w - 52, h - 92);
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(26, 46, w - 52, h - 92);
        ctx.fillStyle = '#F4FCFF';
        ctx.font = 'bold 62px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('NEO-ALLEY 09', w * 0.5, 138, w - 76);
        ctx.fillStyle = pal.led;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('CYBERNETICS // 24H', w * 0.5, 186, w - 76);
    }, {
        width: 512, height: 256, roughness: 0.22, metalness: 0.08,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.25,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.neo_kowloon;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_alley_concrete) matByName.mat_alley_concrete.color.set(p.concrete);
        if (matByName.mat_alley_trim) matByName.mat_alley_trim.color.set(p.trim);
        if (matByName.mat_alley_steel) matByName.mat_alley_steel.color.set(p.steel);
        if (matByName.mat_alley_pipe) matByName.mat_alley_pipe.color.set(p.pipe);
        if (matByName.mat_alley_brass) matByName.mat_alley_brass.color.set(p.brass);
        if (matByName.mat_alley_neon) {
            matByName.mat_alley_neon.color.set(nHex);
            setDayEmissive(matByName.mat_alley_neon, nHex, 0.35);
            setNightEmissive(matByName.mat_alley_neon, nHex, 1.65);
        }
        if (matByName.mat_alley_led) {
            matByName.mat_alley_led.color.set(p.led);
            setDayEmissive(matByName.mat_alley_led, p.led, 0.30);
            setNightEmissive(matByName.mat_alley_led, p.led, 1.40);
        }
        if (matByName.mat_decal_neon_sign) {
            setDayEmissive(matByName.mat_decal_neon_sign, nHex, 0.25);
            setNightEmissive(matByName.mat_decal_neon_sign, nHex, 1.15);
        }
    });

    // 1. Primary 3-Tier Seamless 2.000m Concrete Wall (flatAxes: ['x'] for zero V-groove seams)
    const wallDado = markNamedPart(makeMesh(
        'wall_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    wallDado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(wallDado);

    const wallShaft = markNamedPart(makeMesh(
        'wall_shaft',
        makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matConcrete
    ));
    wallShaft.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(wallShaft);

    const wallCornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.016, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }),
        matTrim
    ));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);

    // Armored flanking pilasters strictly inset inside |x| <= 0.96m
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.shaftH - 0.02, L.wallD + 0.055, 0.014, 1, smoothVal));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pil = markNamedPart(makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim));
        pil.position.set(sgn * 0.89, L.dadoH + L.shaftH * 0.5, 0);
        animGroup.add(pil);
    }
    pilasterGeo.dispose();

    // Protruding concrete relief panels for anti-tiling rhythm (front & back)
    const panelSpecs = [
        ['wall_panel_front_1', -0.34, L.wallH - 0.64, L.frontZ + 0.010, 0.68, 0.44],
        ['wall_panel_front_2', 0.36, 0.62, L.frontZ + 0.010, 0.56, 0.24],
        ['wall_panel_back_1', -0.36, L.dadoH + L.shaftH * 0.66, L.backZ - 0.010, 0.72, 0.54],
        ['wall_panel_back_2', 0.38, L.dadoH + L.shaftH * 0.36, L.backZ - 0.010, 0.68, 0.52]
    ];
    for (const [pName, px, py, pz, pw, ph] of panelSpecs) {
        const pMesh = makeMesh(pName, makeRoundedBox(pw, ph, 0.028, 0.008, 1, 2.4), matConcrete);
        pMesh.position.set(px, py, pz);
        animGroup.add(pMesh);
    }

    // 2. Recessed Utility Service Bay & Articulated Hinged Hatch (BLIND_SEALED_DOOR safe)
    const utilityBay = markNamedPart(makeMesh(
        'utility_bay_frame',
        makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.044, L.bayRecessD, 0.010),
        matTrim
    ));
    utilityBay.position.set(L.bayX, L.bayY, L.bayCenterZ);
    utilityBay.userData.aoOccluder = false;
    animGroup.add(utilityBay);

    // Interior breaker switches, copper busbars & glowing status relays inside recessed bay
    const breakerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.24, 0.075, 0.010, 1, 2.5));
    for (const [bi, bx, by] of [[1, L.bayX - 0.11, L.bayY + 0.14], [2, L.bayX + 0.11, L.bayY + 0.14]]) {
        const brk = makeMesh(`breaker_block_${bi}`, breakerGeo, matSteel);
        brk.position.set(bx, by, L.bayRecessZ + 0.042);
        animGroup.add(brk);
    }
    breakerGeo.dispose();

    const busbarGeo = makeRoundedBox(0.028, 0.58, 0.026, 0.005, 1, 2.4);
    for (const [tag, bx] of [['l', L.bayX - 0.18], ['r', L.bayX + 0.18]]) {
        const bar = makeMesh(`busbar_${tag}`, busbarGeo, matBrass);
        bar.position.set(bx, L.bayY - 0.04, L.bayRecessZ + 0.022);
        animGroup.add(bar);
    }
    busbarGeo.dispose();

    const ledGeo = makeRoundedBox(0.14, 0.028, 0.024, 0.006, 1, 2.4);
    const relayLed1 = makeMesh('relay_led_1', ledGeo, matNeon, false);
    relayLed1.position.set(L.bayX - 0.09, L.bayY - 0.22, L.bayRecessZ + 0.024);
    const relayLed2 = makeMesh('relay_led_2', ledGeo, matLed, false);
    relayLed2.position.set(L.bayX + 0.09, L.bayY - 0.22, L.bayRecessZ + 0.024);
    animGroup.add(relayLed1, relayLed2);
    ledGeo.dispose();

    // Hinged Hatch Door Pivot (zeroed rest pose; openAmount sunk into door_open_offset)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
        L.bayX - L.bayW * 0.5 + 0.022,
        L.bayY,
        L.bayFrontZ + 0.018
    ], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

    const leafW = L.bayW - 0.044;
    const leafH = L.bayH - 0.044;
    const doorLeaf = markNamedPart(makeMesh(
        'hatch_door_leaf',
        bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, 0.036, 0.009, 1, 2.5)),
        matPipe
    ));
    doorLeaf.position.set(leafW * 0.5, 0, 0);
    doorOff.add(doorLeaf);

    const louverGeo = makeRoundedBox(leafW * 0.68, 0.024, 0.022, 0.004, 1, 2.4);
    for (let li = 0; li < 3; li++) {
        const luv = makeMesh(`hatch_louver_${li + 1}`, louverGeo, matTrim);
        luv.position.set(leafW * 0.5, -leafH * 0.24 - li * 0.055, 0.022);
        doorOff.add(luv);
    }
    louverGeo.dispose();

    const hatchHandle = makeMesh('hatch_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.16, 0.042, 0.008, 1, 2.6)), matSteel);
    hatchHandle.position.set(leafW * 0.86, 0.02, 0.032);
    doorOff.add(hatchHandle);

    const hingeGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.068, 8);
    for (const [hi, hy] of [[1, leafH * 0.34], [2, -leafH * 0.34]]) {
        const knk = makeMesh(`hatch_hinge_${hi}`, hingeGeo, matSteel);
        knk.position.set(0.006, hy, 0.012);
        doorOff.add(knk);
    }
    hingeGeo.dispose();

    mountSurfaceDecal('hatch_hazard_decal', doorLeaf, decalHazard, [leafW * 0.64, leafW * 0.64], {
        face: '+z',
        offsetUV: [-0.02, 0.12],
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: doorOff
    });

    // 3. Recessed Alley Exhaust Vent Assembly (Right Side)
    const ventCenterZ = L.frontZ + 0.052;
    const ventHousing = markNamedPart(makeMesh(
        'vent_housing',
        makeRecessedPanel(L.ventW, L.ventH, L.ventD, 0.036, 0.085, 0.008),
        matSteel
    ));
    ventHousing.position.set(L.ventX, L.ventY, ventCenterZ);
    animGroup.add(ventHousing);

    const slatGeo = makeRoundedBox(L.ventW - 0.08, 0.024, 0.046, 0.004, 1, 2.4);
    for (let si = 0; si < 4; si++) {
        const slat = makeMesh(`vent_slat_${si + 1}`, slatGeo, matTrim);
        slat.position.set(L.ventX, L.ventY + 0.11 - si * 0.072, ventCenterZ + 0.018);
        slat.rotation.x = 0.42;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // 4. Optional Structure Knob 1: Alley Coolant Conduit Pipes & Valve
    if (hasConduitPipes) {
        const pipeZ = L.frontZ + 0.048;
        const pipeTopY = L.wallH - L.corniceH - 0.14;
        const mainPipePts = [
            [0.72, L.dadoH - 0.04, pipeZ],
            [0.72, pipeTopY, pipeZ],
            [0.64, pipeTopY + 0.06, pipeZ],
            [-0.86, pipeTopY + 0.06, pipeZ]
        ];
        const mainPipe = markNamedPart(makeMesh(
            'conduit_pipe_main',
            makeTaperedTube(mainPipePts, L.rPipeMain, 18, 10),
            matPipe
        ));
        animGroup.add(mainPipe);

        const subPipePts = [
            [0.62, L.dadoH - 0.04, pipeZ - 0.006],
            [0.62, L.ventY + 0.48, pipeZ - 0.006],
            [0.54, L.ventY + 0.56, pipeZ - 0.006],
            [0.14, L.ventY + 0.56, pipeZ - 0.006],
            [0.06, L.ventY + 0.56, L.frontZ - 0.02]
        ];
        const subPipe = makeMesh(
            'conduit_pipe_sub',
            makeTaperedTube(subPipePts, L.rPipeSub, 16, 8),
            matSteel
        );
        animGroup.add(subPipe);

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.052, 0.092, 0.008, 1, 2.5));
        for (const [ci, cx, cy] of [[1, 0.72, 0.88], [2, 0.72, 1.88], [3, -0.34, pipeTopY + 0.06], [4, 0.24, pipeTopY + 0.06]]) {
            const clp = makeMesh(`pipe_clamp_${ci}`, clampGeo, matTrim);
            clp.position.set(cx, cy, pipeZ - 0.016);
            animGroup.add(clp);
        }
        clampGeo.dispose();

        const valveStem = makeMesh('pipe_valve_stem', new THREE.CylinderGeometry(0.012, 0.014, 0.065, 8), matBrass);
        valveStem.rotation.x = Math.PI * 0.5;
        valveStem.position.set(0.72, 1.42, pipeZ + 0.036);
        const valveWheel = markNamedPart(makeMesh('pipe_valve_wheel', new THREE.TorusGeometry(0.056, 0.012, 6, 12), matBrass));
        valveWheel.position.set(0.72, 1.42, pipeZ + 0.072);
        animGroup.add(valveStem, valveWheel);

        const backPipePts = [
            [-0.68, L.dadoH - 0.04, L.backZ - 0.042],
            [-0.68, pipeTopY, L.backZ - 0.042],
            [0.68, pipeTopY, L.backZ - 0.042]
        ];
        const backPipe = makeMesh('back_conduit_pipe', makeTaperedTube(backPipePts, 0.026, 14, 8), matPipe);
        animGroup.add(backPipe);
    }

    // 5. Optional Structure Knob 2: Cantilevered Neon Alley Sign & Security Sensor
    if (hasNeonSign) {
        const signX = 0.26;
        const signW = 0.84;
        const signH = 0.42;
        const signD = 0.095;
        const signZ = L.frontZ + 0.125;

        const signFrame = markNamedPart(makeMesh(
            'neon_sign_frame',
            bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.014, 1, 2.5)),
            matTrim
        ));
        signFrame.position.set(signX, L.signY, signZ);
        animGroup.add(signFrame);

        makeStrutBetween('sign_bracket_l', [signX - 0.28, L.signY, L.frontZ - 0.02], [signX - 0.28, L.signY, signZ], 0.018, matSteel, { parent: animGroup });
        makeStrutBetween('sign_bracket_r', [signX + 0.28, L.signY, L.frontZ - 0.02], [signX + 0.28, L.signY, signZ], 0.018, matSteel, { parent: animGroup });

        mountSurfaceDecal('neon_sign_decal', signFrame, decalNeonSign, [signW - 0.06, signH - 0.06], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });

        const tubeGeo = new THREE.CylinderGeometry(0.011, 0.011, signW - 0.06, 8);
        tubeGeo.rotateZ(Math.PI * 0.5);
        const tubeTop = markNamedPart(makeMesh('neon_tube_top', tubeGeo, matNeon, false));
        tubeTop.position.set(signX, L.signY + signH * 0.5 + 0.018, signZ + 0.016);
        const tubeBot = makeMesh('neon_tube_bot', tubeGeo, matLed, false);
        tubeBot.position.set(signX, L.signY - signH * 0.5 - 0.018, signZ + 0.016);
        animGroup.add(tubeTop, tubeBot);
        tubeGeo.dispose();

        const sensorMount = makeMesh('alley_sensor_mount', makeRoundedBox(0.08, 0.08, 0.14, 0.010, 1, 2.4), matSteel);
        sensorMount.position.set(-0.62, L.wallH - L.corniceH - 0.12, L.frontZ + 0.055);
        const sensorPod = makeMesh('alley_sensor_pod', makeRoundedBox(0.11, 0.085, 0.13, 0.014, 1, 2.5), matTrim);
        sensorPod.position.set(-0.62, L.wallH - L.corniceH - 0.18, L.frontZ + 0.135);
        sensorPod.rotation.x = 0.28;
        const sensorLens = makeMesh('alley_sensor_lens', new THREE.CylinderGeometry(0.022, 0.022, 0.024, 10), matLed, false);
        sensorLens.rotation.x = Math.PI * 0.5 + 0.28;
        sensorLens.position.set(-0.62, L.wallH - L.corniceH - 0.195, L.frontZ + 0.200);
        animGroup.add(sensorMount, sensorPod, sensorLens);
    }

    // 6. Back-3/4 & Top-Down Detail (Always Present for 4-View Polish)
    const ribGeo = makeRoundedBox(0.11, L.shaftH - 0.08, 0.068, 0.010, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rib = makeMesh(`back_rib_${tag}`, ribGeo, matTrim);
        rib.position.set(sgn * 0.44, L.dadoH + L.shaftH * 0.5, L.backZ - 0.024);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const backBox = markNamedPart(makeMesh('back_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.46, 0.32, 0.11, 0.012, 1, 2.5)), matSteel));
    backBox.position.set(0.0, 1.38, L.backZ - 0.045);
    animGroup.add(backBox);

    mountSurfaceDecal('back_sector_decal', backBox, decalSector, [0.38, 0.24], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const roofStrip = makeMesh('roof_cap_strip', makeRoundedBox(1.88, 0.024, 0.16, 0.008, 1, 2.5), matSteel);
    roofStrip.position.set(0, L.wallH + 0.006, 0);
    animGroup.add(roofStrip);

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.048, 0.10, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const lug = makeMesh(`roof_lug_${tag}`, lugGeo, matBrass);
        lug.position.set(sgn * 0.68, L.wallH + 0.022, 0);
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 7. Standard Modular Snap Sockets & Analytical Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.34, L.wallH - 0.66, L.frontZ + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [L.bayX, L.bayY - 0.14, L.bayRecessZ + 0.06], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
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