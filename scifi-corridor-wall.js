// Asset: scifi_corridor_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular sci-fi corridor bulkhead wall with telemetry bay & hinged service hatch.

export const meta = {
    id: 'scifi_corridor_wall',
    name: 'Sci-Fi Corridor Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_wall', 'wall_telemetry'],
    sceneTags: ['scifi', 'corridor', 'wall', 'modular', 'bulkhead', 'spaceship', 'facility'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_slate', 'cargo_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasUpperConduit: { type: 'boolean', group: 'structure', default: true },
        hasWallWashLights: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Orbital Corridor',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 3.0, hasUpperConduit: true, hasWallWashLights: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Bulkhead',
            values: { colorway: 'orbital_white', accentColor: '', wallHeight: 2.6, hasUpperConduit: false, hasWallWashLights: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Service Bay',
            values: { colorway: 'titanium_slate', accentColor: '', wallHeight: 3.4, hasUpperConduit: true, hasWallWashLights: true, openAmount: 0.8, nightMode: false }
        },
        night_or_state: {
            label: 'Night Watch Corridor',
            values: { colorway: 'titanium_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasUpperConduit: true, hasWallWashLights: false, openAmount: 0.4, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cargo Deck Bulkhead',
            values: { colorway: 'cargo_ochre', accentColor: '#FF9E2C', wallHeight: 3.2, hasUpperConduit: false, hasWallWashLights: true, openAmount: 0.6, nightMode: false }
        }
    },
    relatedAssets: ['scifi_corridor_floor', 'scifi_airlock_door', 'scifi_corridor_corner', 'scifi_diagnostic_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeBeveledExtrude, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_slate', 'cargo_ochre'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasUpperConduit = options.hasUpperConduit !== undefined ? Boolean(options.hasUpperConduit) : true;
    const hasWallWashLights = options.hasWallWashLights !== undefined ? Boolean(options.hasWallWashLights) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasUpperConduit, hasWallWashLights, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        orbital_white: { primary: '#D8DFE8', trim: '#525C6B', alloy: '#9BA7B6', rubber: '#2B3038', glow: '#00E5FF', stripe: '#E89B2D' },
        titanium_slate: { primary: '#5A6474', trim: '#353C47', alloy: '#AEB9C7', rubber: '#232830', glow: '#00E5FF', stripe: '#3FA7D6' },
        cargo_ochre: { primary: '#C99648', trim: '#464C54', alloy: '#8F99A6', rubber: '#262A30', glow: '#FF9E2C', stripe: '#D94E3B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.44,
        corniceH: 0.24,
        bayW: 1.14,
        bayH: 1.02,
        bayBotY: 0.44,
        bayTopY: 1.46,
        pierW: 0.43,
        hatchW: 1.00,
        hatchH: 0.90,
        hatchD: 0.052,
        teleW: 1.08,
        teleH: Math.min(0.84, Math.max(0.58, wallHeight - 2.02)),
        rPipe: 0.028,
        rConduit: 0.024
    });

    const smooth = roleProfile.smoothness || 2.4;

    const matPrimary = makeMat('mat_scifi_hull', 'primary_surface', {
        color: pal.primary,
        roughness: 0.56,
        metalness: 0.08,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_scifi_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.72,
        metalness: 0.14,
        microTexture: true,
        microKind: 'panel_lines',
        aoYRange: [0, L.wallH]
    });
    const matAlloy = makeMat('mat_scifi_alloy', 'metal_hardware', {
        color: pal.alloy,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal'
    });
    const matRubber = makeMat('mat_scifi_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microTexture: true,
        microKind: 'rubber',
        aoYRange: [0, L.wallH]
    });
    const matGlass = makeMat('mat_scifi_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.34,
        depthWrite: false,
        side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_scifi_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalTelemetry = makeCanvasDecal('decal_scifi_telemetry', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.22)';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx.beginPath();
            ctx.moveTo(gx, 16);
            ctx.lineTo(gx, h - 16);
            ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 40) {
            ctx.beginPath();
            ctx.moveTo(16, gy);
            ctx.lineTo(w - 16, gy);
            ctx.stroke();
        }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('SECTOR 04 // DECK B', 30, 56, w - 60);
        ctx.fillStyle = '#7CEEFF';
        ctx.font = '18px monospace';
        ctx.fillText('ATMOS: 101.3 kPa   O2: 21.0%   NOMINAL', 30, 92, w - 60);
        const bars = [0.84, 0.68, 0.92, 0.76, 0.88];
        for (let i = 0; i < bars.length; i++) {
            const bx = 32 + i * 88;
            const bh = Math.round(92 * bars[i]);
            ctx.fillStyle = 'rgba(0, 229, 255, 0.25)';
            ctx.fillRect(bx, 122, 64, 96);
            ctx.fillStyle = i === 2 ? '#FF9E2C' : '#00E5FF';
            ctx.fillRect(bx, 218 - bh, 64, bh);
        }
    }, {
        width: 512,
        height: 256,
        transparent: false,
        roughness: 0.22,
        metalness: 0.04,
        emissive: '#00B8D4',
        emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#00B8D4',
        dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF',
        nightEmissiveIntensity: 0.95
    });

    const decalHatch = makeCanvasDecal('decal_hatch_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E89B2D';
        ctx.fillRect(10, 14, w - 20, 26);
        ctx.fillStyle = '#1E232A';
        for (let sx = -20; sx < w + 20; sx += 28) {
            ctx.beginPath();
            ctx.moveTo(sx, 14);
            ctx.lineTo(sx + 14, 14);
            ctx.lineTo(sx + 2, 40);
            ctx.lineTo(sx - 12, 40);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#D8E0EA';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('SERVICE BAY 04', 18, 80, w - 36);
        ctx.fillStyle = '#E89B2D';
        ctx.font = 'bold 16px monospace';
        ctx.fillText('CAUTION: HIGH VOLTAGE', 18, 108, w - 36);
    }, {
        width: 256,
        height: 128,
        transparent: true,
        roughness: 0.65,
        metalness: 0.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scifi_hull) matByName.mat_scifi_hull.color.set(p.primary);
        if (matByName.mat_scifi_trim) matByName.mat_scifi_trim.color.set(p.trim);
        if (matByName.mat_scifi_alloy) matByName.mat_scifi_alloy.color.set(p.alloy);
        if (matByName.mat_scifi_rubber) matByName.mat_scifi_rubber.color.set(p.rubber);
        if (matByName.mat_scifi_glow) {
            matByName.mat_scifi_glow.color.set(g);
            setDayEmissive(matByName.mat_scifi_glow, g, 0.35);
            setNightEmissive(matByName.mat_scifi_glow, g, 1.55);
        }
    });

    // 1. Primary 2.000m grid-locked wall shell (flat X mating faces)
    const dadoMesh = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.014, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);

    const midH = L.wallH - L.corniceH - L.dadoH;
    const pierGeo = makeRoundedBox(L.pierW, midH, L.wallD, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matPrimary));
        pier.position.set(sgn * (L.wallW * 0.5 - L.pierW * 0.5), L.dadoH + midH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const upperCenterH = L.wallH - L.corniceH - L.bayTopY;
    const upperCenter = markNamedPart(makeMesh(
        'wall_upper_center',
        makeRoundedBox(L.bayW, upperCenterH, L.wallD - 0.016, 0.012, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matPrimary
    ));
    upperCenter.position.set(0, L.bayTopY + upperCenterH * 0.5, 0);
    animGroup.add(upperCenter);

    const corniceMesh = markNamedPart(makeMesh(
        'wall_cornice_beam',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.016, { segments: 2, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceMesh);

    // 2. Secondary front bulkhead ribs, gussets, bumpers & floor guidance strip (strictly |x| <= 0.96)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, midH + 0.04, 0.064, 0.012, 2, smooth));
    const gussetPts = [[-0.07, 0], [0.07, 0], [0.05, 0.22], [-0.05, 0.22]];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.085, 0.010, { axis: 'z', cornerRadius: 0.010 }));
    const bumperGeo = makeRoundedBox(0.28, 0.14, 0.048, 0.012, 2, smooth);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rx = sgn * 0.78;
        const rib = markNamedPart(makeMesh(`hull_rib_${tag}`, ribGeo, matTrim));
        rib.position.set(rx, L.dadoH + midH * 0.5, L.wallD * 0.5 + 0.022);
        animGroup.add(rib);

        const gBot = makeMesh(`rib_gusset_bot_${tag}`, gussetGeo, matAlloy);
        gBot.position.set(rx, L.dadoH - 0.02, L.wallD * 0.5 + 0.048);
        animGroup.add(gBot);

        const gTop = makeMesh(`rib_gusset_top_${tag}`, gussetGeo, matAlloy);
        gTop.rotation.z = Math.PI;
        gTop.position.set(rx, L.wallH - L.corniceH + 0.02, L.wallD * 0.5 + 0.048);
        animGroup.add(gTop);

        const bumper = makeMesh(`dado_bumper_${tag}`, bumperGeo, matRubber);
        bumper.position.set(rx, 0.20, L.wallD * 0.5 + 0.036);
        animGroup.add(bumper);
    }
    ribGeo.dispose();
    gussetGeo.dispose();
    bumperGeo.dispose();

    const floorStripBezel = makeMesh('dado_strip_bezel', makeRoundedBox(1.18, 0.068, 0.026, 0.008, 1, 2.5), matRubber);
    floorStripBezel.position.set(0, 0.16, L.wallD * 0.5 + 0.026);
    animGroup.add(floorStripBezel);

    const floorStripGlow = markNamedPart(makeMesh('dado_strip_glow', makeRoundedBox(1.10, 0.028, 0.016, 0.004, 1, 2.5), matGlow, false));
    floorStripGlow.position.set(0, 0.16, L.wallD * 0.5 + 0.036);
    animGroup.add(floorStripGlow);

    // 3. Upper recessed telemetry bay + 512px canvas display + glass cover
    const teleCenterY = L.bayTopY + upperCenterH * 0.52;
    const teleFrame = markNamedPart(makeMesh(
        'telemetry_bay_frame',
        makeRecessedPanel(L.teleW, L.teleH, 0.072, 0.075, 0.052, 0.010),
        matTrim
    ));
    teleFrame.position.set(0, teleCenterY, (L.wallD - 0.016) * 0.5 + 0.036);
    animGroup.add(teleFrame);

    const screenBack = makeMesh('telemetry_screen_backing', makeRoundedBox(L.teleW - 0.16, L.teleH - 0.16, 0.016, 0.004, 1, 2.4), matRubber);
    screenBack.position.set(0, teleCenterY, (L.wallD - 0.016) * 0.5 + 0.028);
    animGroup.add(screenBack);

    mountSurfaceDecal('telemetry_screen_decal', screenBack, decalTelemetry, [L.teleW - 0.18, L.teleH - 0.18], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const teleGlass = markNamedPart(makeMesh(
        'telemetry_glass_pane',
        makeRoundedBox(L.teleW - 0.15, L.teleH - 0.15, 0.010, 0.004, 1, 2.4),
        matGlass,
        false
    ));
    teleGlass.position.set(0, teleCenterY, (L.wallD - 0.016) * 0.5 + 0.058);
    animGroup.add(teleGlass);

    const bayLightGeo = makeRoundedBox(0.024, L.teleH - 0.16, 0.018, 0.004, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bl = makeMesh(`telemetry_accent_${tag}`, bayLightGeo, matGlow, false);
        bl.position.set(sgn * (L.teleW * 0.5 - 0.038), teleCenterY, (L.wallD - 0.016) * 0.5 + 0.068);
        animGroup.add(bl);
    }
    bayLightGeo.dispose();

    // 4. Lower recessed engineering service bay + internal conduits + hinged hatch (door_l_pivot)
    const serviceBay = markNamedPart(makeMesh(
        'service_bay_vestibule',
        makeRecessedPanel(L.bayW, L.bayH, 0.30, 0.07, 0.22, 0.012),
        matTrim
    ));
    serviceBay.position.set(0, L.bayBotY + L.bayH * 0.5, -0.01);
    serviceBay.userData.aoOccluder = false;
    animGroup.add(serviceBay);

    const pipeGeo = new THREE.CylinderGeometry(L.rPipe, L.rPipe, L.bayH - 0.14, 10);
    for (const [idx, px] of [[-0.36], [-0.24], [0.32]].entries()) {
        const pipe = makeMesh(`bay_coolant_pipe_${idx + 1}`, pipeGeo, matAlloy);
        pipe.position.set(px[0], L.bayBotY + L.bayH * 0.5, -0.04);
        animGroup.add(pipe);
    }
    pipeGeo.dispose();

    const relayBox = markNamedPart(makeMesh('bay_relay_unit', makeRoundedBox(0.32, 0.36, 0.10, 0.014, 2, smooth), matRubber));
    relayBox.position.set(0.04, L.bayBotY + L.bayH * 0.52, -0.04);
    animGroup.add(relayBox);

    const relayLed = makeMesh('bay_relay_led', makeRoundedBox(0.18, 0.045, 0.020, 0.005, 1, 2.4), matGlow, false);
    relayLed.position.set(0.04, L.bayBotY + L.bayH * 0.60, 0.012);
    animGroup.add(relayLed);

    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.hatchW * 0.5, L.bayBotY + 0.06, 0.145], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-105, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.45, 0] });

    const hatchLeaf = markNamedPart(makeMesh(
        'service_hatch_leaf',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, L.hatchD, 0.014, 2, smooth)),
        matPrimary
    ));
    hatchLeaf.position.set(L.hatchW * 0.5, L.hatchH * 0.5, 0);
    doorOff.add(hatchLeaf);

    const hatchFrameTrim = makeMesh('hatch_border_trim', makeRoundedBox(L.hatchW - 0.08, 0.055, L.hatchD + 0.016, 0.008, 1, 2.5), matTrim);
    hatchFrameTrim.position.set(L.hatchW * 0.5, 0.10, 0);
    doorOff.add(hatchFrameTrim);

    const latchPlate = makeMesh('hatch_latch_plate', makeRoundedBox(0.085, 0.24, 0.026, 0.008, 1, 2.5), matTrim);
    latchPlate.position.set(L.hatchW - 0.10, L.hatchH * 0.5, L.hatchD * 0.5 + 0.008);
    doorOff.add(latchPlate);

    const handleGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.18, 8);
    const hatchHandle = makeMesh('hatch_grip_handle', handleGeo, matAlloy);
    hatchHandle.position.set(L.hatchW - 0.10, L.hatchH * 0.5, L.hatchD * 0.5 + 0.036);
    doorOff.add(hatchHandle);
    handleGeo.dispose();

    const hingeGeo = new THREE.CylinderGeometry(0.020, 0.020, 0.10, 8);
    for (const [hi, hy] of [[1, 0.18], [2, L.hatchH - 0.18]]) {
        const knuckle = makeMesh(`hatch_hinge_${hi}`, hingeGeo, matAlloy);
        knuckle.position.set(0.012, hy, L.hatchD * 0.5 + 0.004);
        doorOff.add(knuckle);
    }
    hingeGeo.dispose();

    mountSurfaceDecal('hatch_stencil_decal', hatchLeaf, decalHatch, [0.56, 0.28], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [-0.04, 0.14],
        conformToSurface: 'auto',
        parent: doorOff
    });

    // 5. Optional Structure Knob 1: Overhead coolant conduit manifold (strictly |x| <= 0.990)
    if (hasUpperConduit) {
        const conduitLen = 1.97;
        const conduitGeo = new THREE.CylinderGeometry(L.rConduit, L.rConduit, conduitLen, 10);
        const upperPipe = markNamedPart(makeMesh('conduit_pipe_upper', conduitGeo, matAlloy));
        upperPipe.rotation.z = Math.PI * 0.5;
        upperPipe.position.set(0, L.wallH - 0.085, L.wallD * 0.5 + 0.056);
        animGroup.add(upperPipe);

        const lowerPipe = makeMesh('conduit_pipe_lower', conduitGeo, matAlloy);
        lowerPipe.rotation.z = Math.PI * 0.5;
        lowerPipe.position.set(0, L.wallH - 0.165, L.wallD * 0.5 + 0.056);
        animGroup.add(lowerPipe);
        conduitGeo.dispose();

        const clampGeo = makeRoundedBox(0.065, 0.15, 0.082, 0.010, 1, 2.5);
        for (const [ci, cx] of [[1, -0.78], [2, 0.0], [3, 0.78]]) {
            const cMesh = makeMesh(`conduit_clamp_${ci}`, clampGeo, matRubber);
            cMesh.position.set(cx, L.wallH - 0.125, L.wallD * 0.5 + 0.042);
            animGroup.add(cMesh);
        }
        clampGeo.dispose();

        const jBox = markNamedPart(makeMesh('conduit_junction_box', makeRoundedBox(0.24, 0.18, 0.095, 0.012, 2, smooth), matTrim));
        jBox.position.set(0.38, L.wallH - 0.125, L.wallD * 0.5 + 0.054);
        animGroup.add(jBox);
    }

    // 6. Optional Structure Knob 2: Twin pier wall-wash light bollards (clear of hatch sweep)
    if (hasWallWashLights) {
        const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.54, 0.058, 0.012, 2, smooth));
        const lensGeo = makeRoundedBox(0.044, 0.42, 0.022, 0.006, 1, 2.4);
        const capGeo = makeRoundedBox(0.125, 0.045, 0.072, 0.008, 1, 2.5);
        const sconceY = Math.min(L.wallH - 0.62, Math.max(1.88, teleCenterY));

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * 0.78;
            const housing = markNamedPart(makeMesh(`wall_sconce_housing_${tag}`, housingGeo, matAlloy));
            housing.position.set(sx, sconceY, L.wallD * 0.5 + 0.068);
            const lens = makeMesh(`wall_sconce_lens_${tag}`, lensGeo, matGlow, false);
            lens.position.set(sx, sconceY, L.wallD * 0.5 + 0.092);
            const topCap = makeMesh(`wall_sconce_cap_${tag}`, capGeo, matTrim);
            topCap.position.set(sx, sconceY + 0.28, L.wallD * 0.5 + 0.070);
            animGroup.add(housing, lens, topCap);
        }
        housingGeo.dispose();
        lensGeo.dispose();
        capGeo.dispose();
    }

    // 7. Back-3/4 (-Z) industrial bulkhead bracing & Top-Down (+Y) alignment hardware
    const rearBraceGeo = makeRoundedBox(0.14, midH + 0.02, 0.046, 0.010, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const brace = makeMesh(`rear_bulkhead_brace_${tag}`, rearBraceGeo, matTrim);
        brace.position.set(sgn * 0.72, L.dadoH + midH * 0.5, -L.wallD * 0.5 - 0.015);
        animGroup.add(brace);
    }
    rearBraceGeo.dispose();

    const rearAccess = markNamedPart(makeMesh('rear_inspection_plate', makeRoundedBox(0.96, 0.72, 0.036, 0.012, 2, smooth), matAlloy));
    rearAccess.position.set(0, L.bayTopY + upperCenterH * 0.48, -(L.wallD - 0.016) * 0.5 - 0.012);
    animGroup.add(rearAccess);

    const rearSpineGeo = new THREE.CylinderGeometry(0.026, 0.026, L.wallH - 0.36, 8);
    const rearSpine = makeMesh('rear_conduit_spine', rearSpineGeo, matRubber);
    rearSpine.position.set(-0.56, L.wallH * 0.5, -L.wallD * 0.5 - 0.026);
    animGroup.add(rearSpine);
    rearSpineGeo.dispose();

    const cleatGeo = makeRoundedBox(0.22, 0.048, 0.16, 0.010, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cleat = makeMesh(`top_lock_cleat_${tag}`, cleatGeo, matAlloy);
        cleat.position.set(sgn * 0.64, L.wallH + 0.014, 0);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    const topGrommet = makeMesh('top_cable_grommet', makeRoundedBox(0.46, 0.032, 0.14, 0.008, 1, 2.5), matRubber);
    topGrommet.position.set(0, L.wallH + 0.010, 0);
    animGroup.add(topGrommet);

    // 8. Standard modular sockets & architecture collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0, L.bayTopY + 0.02, L.wallD * 0.5 + 0.015], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.bayBotY + 0.14, -0.02], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_scifi_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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