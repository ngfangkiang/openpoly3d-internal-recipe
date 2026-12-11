// Asset: modular_rusted_spaceship_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked rusted spaceship bulkhead wall with recessed conduit bay, hinged hatch, pipes & beacon.
export const meta = {
    id: 'modular_rusted_spaceship_wall',
    name: 'Modular Rusted Spaceship Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_hatch', 'tiling_wall', 'scifi_bulkhead'],
    sceneTags: ['spaceship', 'scifi', 'rusted', 'industrial', 'wall', 'modular', 'bulkhead', 'derelict'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxide_derelict', options: ['oxide_derelict', 'salvage_ochre', 'cryo_corroded'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasConduitPipes: { type: 'boolean', group: 'structure', default: true },
        hasWarningBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Derelict Hull Bulkhead', values: { colorway: 'oxide_derelict', accentColor: '', wallHeight: 3.0, hasConduitPipes: true, hasWarningBeacon: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Bulkhead', values: { colorway: 'oxide_derelict', accentColor: '', wallHeight: 2.6, hasConduitPipes: false, hasWarningBeacon: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Open Salvage Wall', values: { colorway: 'salvage_ochre', accentColor: '', wallHeight: 3.4, hasConduitPipes: true, hasWarningBeacon: true, openAmount: 0.7, nightMode: false } },
        night_or_state: { label: 'Emergency Alert Night', values: { colorway: 'oxide_derelict', accentColor: '#FF6A2A', wallHeight: 3.2, hasConduitPipes: true, hasWarningBeacon: true, openAmount: 0.5, nightMode: true } },
        alt_silhouette: { label: 'Cryo Corroded Hull', values: { colorway: 'cryo_corroded', accentColor: '#00E5FF', wallHeight: 2.8, hasConduitPipes: false, hasWarningBeacon: true, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['modular_spaceship_airlock_door', 'modular_rusted_hull_corner', 'modular_grated_catwalk_floor', 'rusted_coolant_pipe_junction'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxide_derelict', 'salvage_ochre', 'cryo_corroded'], 'oxide_derelict');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
    const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasConduitPipes, hasWarningBeacon, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxide_derelict: { hull: '#58626E', rust: '#8E4A2B', frame: '#363C45', pipe: '#A66A3C', interior: '#262B33', glow: '#FF8C2A', stencil: '#E6B43C' },
        salvage_ochre: { hull: '#7A6C56', rust: '#9B4828', frame: '#3C3A38', pipe: '#B58344', interior: '#2A2724', glow: '#FFB02E', stencil: '#F0C84B' },
        cryo_corroded: { hull: '#526A78', rust: '#7D4E3B', frame: '#2E3A44', pipe: '#7E909C', interior: '#1E2830', glow: '#00E5FF', stencil: '#9BE4F5' }
    };
    const pal = PALETTES[colorway] || PALETTES.oxide_derelict;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bayW = 0.78;
    const bayCenterX = -0.14;
    const bayLeftX = bayCenterX - bayW * 0.5;
    const bayRightX = bayCenterX + bayW * 0.5;
    const dadoH = 0.44;
    const corniceH = 0.28;
    const bayBotY = dadoH + 0.24;
    const bayH = 1.18;
    const bayTopY = bayBotY + bayH;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        rearSpineD: 0.11,
        frontShaftD: 0.23,
        dadoH,
        corniceH,
        shaftH: wallHeight - dadoH - corniceH,
        bayW,
        bayH,
        bayCenterX,
        bayLeftX,
        bayRightX,
        bayBotY,
        bayTopY,
        rPipeMain: 0.032,
        rPipeSub: 0.021,
        rWheel: 0.095,
        rGauge: 0.056,
        rBeacon: 0.058
    });

    const matHull = makeMat('mat_hull_plate', 'primary_surface', {
        color: pal.hull, roughness: 0.68, metalness: 0.34, hdrMetalness: 0.62,
        microKind: 'panel_lines', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matRust = makeMat('mat_oxide_rust', 'secondary_trim', {
        color: pal.rust, roughness: 0.88, metalness: 0.08,
        microKind: 'stone', weathering: 'subtle', aoYRange: [0, L.wallH]
    });
    const matFrame = makeMat('mat_bulkhead_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.56, hdrMetalness: 0.86,
        microKind: 'metal', aoYRange: [0, L.wallH]
    });
    const matPipe = makeMat('mat_conduit_pipe', 'metal_hardware', {
        color: pal.pipe, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matInterior = makeMat('mat_bay_interior', 'secondary_trim', {
        color: pal.interior, roughness: 0.82, metalness: 0.14,
        microKind: 'panel_lines'
    });
    const matGlass = makeMat('mat_beacon_lens', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.56, depthWrite: false
    });
    const matEmissive = makeMat('mat_status_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalHatch = makeCanvasDecal('mat_decal_hatch_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#23272E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.stencil;
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x + stripeW, 0);
            ctx.lineTo(x + stripeW - 44, 52);
            ctx.lineTo(x - 44, 52);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#6E3820';
        ctx.globalAlpha = 0.38;
        ctx.fillRect(14, 18, 84, 24);
        ctx.fillRect(w - 92, h - 48, 76, 34);
        ctx.globalAlpha = 1.0;
        ctx.fillStyle = '#DCE2E8';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-07', w * 0.5, h * 0.56, w - 40);
        ctx.fillStyle = pal.stencil;
        ctx.font = 'bold 22px monospace';
        ctx.fillText('CONDUIT ACCESS', w * 0.5, h * 0.80, w - 40);
    }, { width: 384, height: 192, roughness: 0.72, metalness: 0.12 });

    const matDecalGauge = makeCanvasDecal('mat_decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.46;
        ctx.fillStyle = '#E8DFC8';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#333840';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.strokeStyle = '#C93B2B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.25);
        ctx.stroke();
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx.strokeStyle = '#22262C';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * rad * 0.64, cy + Math.sin(ang) * rad * 0.64);
            ctx.lineTo(cx + Math.cos(ang) * rad * 0.86, cy + Math.sin(ang) * rad * 0.86);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B2B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.58, cy - rad * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#22262C';
        ctx.beginPath();
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = 'bold 20px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.52, w * 0.5);
    }, { size: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxide_derelict;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hull_plate) matByName.mat_hull_plate.color.set(p.hull);
        if (matByName.mat_oxide_rust) matByName.mat_oxide_rust.color.set(p.rust);
        if (matByName.mat_bulkhead_frame) matByName.mat_bulkhead_frame.color.set(p.frame);
        if (matByName.mat_conduit_pipe) matByName.mat_conduit_pipe.color.set(p.pipe);
        if (matByName.mat_bay_interior) matByName.mat_bay_interior.color.set(p.interior);
        if (matByName.mat_status_glow) {
            matByName.mat_status_glow.color.set(g);
            setDayEmissive(matByName.mat_status_glow, g, 0.35);
            setNightEmissive(matByName.mat_status_glow, g, 1.55);
        }
    });

    const smoothVal = roleProfile.smoothness || 2.5;
    const zFront = L.wallD * 0.5;
    const zBack = -L.wallD * 0.5;

    // 1. Lower Dado Base (2.000m flat-mating X)
    const dadoCore = markNamedPart(makeMesh('wall_dado_core', makeRoundedBox(L.wallW, L.dadoH, L.wallD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matFrame));
    dadoCore.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoCore);

    const kickFront = makeMesh('dado_rust_kickplate_f', makeRoundedBox(1.84, L.dadoH - 0.08, 0.024, 0.008, 1, smoothVal), matRust);
    kickFront.position.set(0, L.dadoH * 0.5, zFront + 0.008);
    const kickBack = makeMesh('dado_rust_kickplate_b', makeRoundedBox(1.84, L.dadoH - 0.08, 0.024, 0.008, 1, smoothVal), matRust);
    kickBack.position.set(0, L.dadoH * 0.5, zBack - 0.008);
    animGroup.add(kickFront, kickBack);

    const floorStripFrame = makeMesh('dado_guide_bezel', makeRoundedBox(1.16, 0.068, 0.018, 0.006, 1, 2.6), matFrame);
    floorStripFrame.position.set(0, 0.16, zFront + 0.024);
    const floorStripGlow = makeMesh('dado_guide_emissive', makeRoundedBox(1.06, 0.026, 0.014, 0.004, 1, 2.6), matEmissive, false);
    floorStripGlow.position.set(0, 0.16, zFront + 0.032);
    animGroup.add(floorStripFrame, floorStripGlow);

    // 2. Main Bulkhead Shaft (Split cleanly around recessed conduit bay with zero overlap)
    const rearSpineZ = zBack + L.rearSpineD * 0.5;
    const frontShaftZ = zBack + L.rearSpineD + L.frontShaftD * 0.5;
    const shaftMidY = L.dadoH + L.shaftH * 0.5;

    const rearSpine = markNamedPart(makeMesh('wall_rear_spine', makeRoundedBox(L.wallW, L.shaftH, L.rearSpineD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matHull));
    rearSpine.position.set(0, shaftMidY, rearSpineZ);
    animGroup.add(rearSpine);

    const leftPierW = L.bayLeftX - (-L.wallW * 0.5);
    const leftPier = markNamedPart(makeMesh('wall_pier_l', makeRoundedBox(leftPierW, L.shaftH, L.frontShaftD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matHull));
    leftPier.position.set(-L.wallW * 0.5 + leftPierW * 0.5, shaftMidY, frontShaftZ);
    animGroup.add(leftPier);

    const rightPierW = L.wallW * 0.5 - L.bayRightX;
    const rightPier = markNamedPart(makeMesh('wall_pier_r', makeRoundedBox(rightPierW, L.shaftH, L.frontShaftD, 0.010, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matHull));
    rightPier.position.set(L.wallW * 0.5 - rightPierW * 0.5, shaftMidY, frontShaftZ);
    animGroup.add(rightPier);

    const sillH = L.bayBotY - L.dadoH;
    const baySill = makeMesh('wall_bay_sill', makeRoundedBox(L.bayW, sillH, L.frontShaftD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matHull);
    baySill.position.set(L.bayCenterX, L.dadoH + sillH * 0.5, frontShaftZ);
    animGroup.add(baySill);

    const lintelH = (L.wallH - L.corniceH) - L.bayTopY;
    const bayLintel = makeMesh('wall_bay_lintel', makeRoundedBox(L.bayW, lintelH, L.frontShaftD, 0.008, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matHull);
    bayLintel.position.set(L.bayCenterX, L.bayTopY + lintelH * 0.5, frontShaftZ);
    animGroup.add(bayLintel);

    // 3. Recessed Conduit Bay & Internal Relay Machinery
    const bayMidY = L.bayBotY + L.bayH * 0.5;
    const bayLiner = markNamedPart(makeMesh('conduit_bay_recess', makeRecessedPanel(L.bayW - 0.014, L.bayH - 0.014, 0.21, 0.042, 0.18, 0.008), matInterior));
    bayLiner.position.set(L.bayCenterX, bayMidY, frontShaftZ);
    bayLiner.userData.aoOccluder = false;
    animGroup.add(bayLiner);

    const busbarGeo = makeTaperedTube([[0, -L.bayH * 0.44, 0], [0, L.bayH * 0.44, 0]], 0.022, 6, 8);
    for (const [bi, bx] of [[1, -0.19], [2, -0.07]]) {
        const bus = makeMesh(`bay_busbar_${bi}`, busbarGeo, matPipe);
        bus.position.set(L.bayCenterX + bx, bayMidY, 0.018);
        animGroup.add(bus);
    }
    busbarGeo.dispose();

    const relayBox = makeMesh('bay_relay_unit', makeRoundedBox(0.28, 0.42, 0.09, 0.010, 1, 2.5), matFrame);
    relayBox.position.set(L.bayCenterX + 0.14, bayMidY + 0.08, 0.032);
    animGroup.add(relayBox);

    for (const [ri, ry] of [[1, 0.18], [2, -0.02]]) {
        const core = makeMesh(`bay_relay_core_${ri}`, makeRoundedBox(0.16, 0.055, 0.028, 0.006, 1, 2.5), matEmissive, false);
        core.position.set(L.bayCenterX + 0.14, bayMidY + ry, 0.078);
        animGroup.add(core);
    }

    // 4. Hinged Bulkhead Maintenance Hatch (door_l_pivot -> door_open_offset)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.bayLeftX + 0.03, L.bayBotY + 0.02, zFront + 0.012], {
        role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.55, 0] });

    const hatchW = L.bayW - 0.05;
    const hatchH = L.bayH - 0.05;
    const cham = 0.075;
    const hatchPts = [
        [cham, 0], [hatchW - cham, 0], [hatchW, cham], [hatchW, hatchH - cham],
        [hatchW - cham, hatchH], [cham, hatchH], [0, hatchH - cham], [0, cham]
    ];
    const hatchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hatchPts, 0.048, 0.009, { axis: 'z', cornerRadius: 0.012 }));
    const hatchPanel = markNamedPart(makeMesh('hatch_door_panel', hatchGeo, matHull));
    hatchPanel.position.set(0, 0, 0.008);
    doorOff.add(hatchPanel);
    hatchGeo.dispose();

    const hatchRust = makeMesh('hatch_rust_patch', makeRoundedBox(hatchW * 0.46, hatchH * 0.30, 0.016, 0.006, 1, 2.5), matRust);
    hatchRust.position.set(hatchW * 0.28, hatchH * 0.22, 0.036);
    doorOff.add(hatchRust);

    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW * 0.84, 0.068, 0.022, 0.007, 1, 2.6));
    for (const [si, sy] of [[1, 0.20], [2, hatchH - 0.20]]) {
        const brace = makeMesh(`hatch_brace_${si}`, braceGeo, matFrame);
        brace.position.set(hatchW * 0.5, sy, 0.038);
        doorOff.add(brace);
    }
    braceGeo.dispose();

    const hingeGeo = makeRoundedBox(0.056, 0.12, 0.052, 0.008, 1, 2.5);
    for (const [hi, hy] of [[1, 0.24], [2, hatchH - 0.24]]) {
        const knuckle = makeMesh(`hatch_hinge_${hi}`, hingeGeo, matFrame);
        knuckle.position.set(0.01, hy, 0.014);
        doorOff.add(knuckle);
    }
    hingeGeo.dispose();

    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.014, 8, 16);
    const wheelRim = markNamedPart(makeMesh('hatch_lock_wheel', wheelRimGeo, matPipe));
    wheelRim.position.set(hatchW * 0.74, hatchH * 0.50, 0.068);
    doorOff.add(wheelRim);
    wheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rWheel * 1.88, 0.016, 0.016, 0.004, 1, 2.5);
    const spokeH = makeMesh('hatch_wheel_spoke_h', spokeGeo, matPipe);
    spokeH.position.set(hatchW * 0.74, hatchH * 0.50, 0.068);
    const spokeV = makeMesh('hatch_wheel_spoke_v', spokeGeo, matPipe);
    spokeV.position.set(hatchW * 0.74, hatchH * 0.50, 0.068);
    spokeV.rotation.z = Math.PI * 0.5;
    doorOff.add(spokeH, spokeV);
    spokeGeo.dispose();

    const wheelHub = makeMesh('hatch_wheel_hub', makeLatheProfile([[0, 0], [0.028, 0], [0.026, 0.054], [0, 0.058]], 10), matFrame);
    wheelHub.rotation.x = Math.PI * 0.5;
    wheelHub.position.set(hatchW * 0.74, hatchH * 0.50, 0.024);
    doorOff.add(wheelHub);

    mountSurfaceDecal('hatch_hazard_decal', hatchPanel, matDecalHatch, [hatchW * 0.54, 0.22], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [-hatchW * 0.14, hatchH * 0.16], parent: doorOff
    });

    // 5. Upper Bulkhead Cornice & Top-Down Detail (flat-mating X at ±1.000m)
    const cornice = markNamedPart(makeMesh('wall_cornice_core', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.04, 0.014, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] }), matFrame));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const topTray = makeMesh('wall_top_cable_tray', makeRecessedPanel(1.76, 0.056, 0.22, 0.036, 0.032, 0.006, { upAxis: '+y' }), matRust);
    topTray.position.set(0, L.wallH - 0.022, 0);
    animGroup.add(topTray);

    const topPlateGeo = makeRoundedBox(0.32, 0.018, 0.14, 0.005, 1, 2.5);
    for (const [ti, tx] of [[1, -0.54], [2, 0.54]]) {
        const tp = makeMesh(`wall_top_flange_${ti}`, topPlateGeo, matHull);
        tp.position.set(tx, L.wallH + 0.006, 0);
        animGroup.add(tp);
    }
    topPlateGeo.dispose();

    // 6. Structural Pilaster Ribs, Gussets, Repair Patch & Back-3/4 Details (strictly |x| <= 0.96)
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, L.shaftH, L.wallD + 0.072, 0.012, 1, 2.6));
    const gussetGeo = makeBeveledExtrude([[0, 0], [0.14, 0], [0, 0.18]], 0.048, 0.006, { axis: 'x', cornerRadius: 0.008 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const rib = markNamedPart(makeMesh(`bulkhead_rib_${tag}`, ribGeo, matFrame));
        rib.position.set(sgn * 0.86, shaftMidY, 0);
        animGroup.add(rib);

        const gussetTop = makeMesh(`bulkhead_gusset_top_${tag}`, gussetGeo, matRust);
        gussetTop.position.set(sgn * 0.86, L.wallH - L.corniceH - 0.18, zFront + 0.012);
        gussetTop.rotation.x = Math.PI;
        gussetTop.position.y = L.wallH - L.corniceH;
        animGroup.add(gussetTop);

        const gussetBot = makeMesh(`bulkhead_gusset_bot_${tag}`, gussetGeo, matRust);
        gussetBot.position.set(sgn * 0.86, L.dadoH, zFront + 0.012);
        animGroup.add(gussetBot);
    }
    ribGeo.dispose();
    gussetGeo.dispose();

    const repairPlate = markNamedPart(makeMesh('hull_repair_plate', makeRoundedBox(0.42, 0.48, 0.022, 0.007, 1, 2.5), matRust));
    repairPlate.position.set(0.56, 1.52, zFront + 0.012);
    repairPlate.rotation.z = -0.04;
    animGroup.add(repairPlate);

    const boltGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.016, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltCoords = [[0.39, 1.70], [0.73, 1.70], [0.39, 1.34], [0.73, 1.34]];
    for (let i = 0; i < boltCoords.length; i++) {
        const b = makeMesh(`repair_bolt_${i + 1}`, boltGeo, matFrame);
        b.position.set(boltCoords[i][0], boltCoords[i][1], zFront + 0.024);
        animGroup.add(b);
    }
    boltGeo.dispose();

    // Back-3/4 Facade Detail (-Z)
    const rearVent = markNamedPart(makeMesh('rear_exhaust_vent', makeRecessedPanel(0.76, 0.52, 0.064, 0.044, 0.048, 0.008, { upAxis: '-z' }), matFrame));
    rearVent.position.set(0.12, shaftMidY + 0.26, zBack - 0.022);
    animGroup.add(rearVent);

    const louvreGeo = makeRoundedBox(0.64, 0.028, 0.036, 0.004, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const lvr = makeMesh(`rear_vent_louvre_${i + 1}`, louvreGeo, matRust);
        lvr.position.set(0.12, shaftMidY + 0.12 + i * 0.095, zBack - 0.026);
        lvr.rotation.x = 0.35;
        animGroup.add(lvr);
    }
    louvreGeo.dispose();

    const rearCrossBar = makeMesh('rear_cross_brace', makeRoundedBox(1.58, 0.095, 0.042, 0.008, 1, 2.5), matFrame);
    rearCrossBar.position.set(0, L.dadoH + 0.56, zBack - 0.018);
    animGroup.add(rearCrossBar);

    const rearRustPlate = makeMesh('rear_rust_patch', makeRoundedBox(0.58, 0.36, 0.020, 0.006, 1, 2.5), matRust);
    rearRustPlate.position.set(-0.42, L.dadoH + 0.28, zBack - 0.010);
    animGroup.add(rearRustPlate);

    // 7. Optional External Rusted Coolant Conduit Pipes & Pressure Gauge
    if (hasConduitPipes) {
        const pipeBotY = L.dadoH + 0.04;
        const pipeTopY = L.wallH - L.corniceH - 0.04;
        const pZ = zFront + 0.068;

        const mainPipePts = [
            [0.44, pipeBotY, zFront - 0.01], [0.44, pipeBotY + 0.08, pZ],
            [0.44, pipeTopY - 0.08, pZ], [0.44, pipeTopY, zFront - 0.01]
        ];
        const mainPipe = markNamedPart(makeMesh('conduit_pipe_main', makeTaperedTube(mainPipePts, L.rPipeMain, 16, 10), matPipe));
        animGroup.add(mainPipe);

        const subPipePts = [
            [0.64, pipeBotY, zFront - 0.01], [0.64, pipeBotY + 0.08, pZ - 0.012],
            [0.64, pipeTopY - 0.08, pZ - 0.012], [0.64, pipeTopY, zFront - 0.01]
        ];
        const subPipe = makeMesh('conduit_pipe_sub', makeTaperedTube(subPipePts, L.rPipeSub, 16, 8), matRust);
        animGroup.add(subPipe);

        const clampGeo = makeRoundedBox(0.32, 0.046, 0.092, 0.007, 1, 2.5);
        for (const [ci, cy] of [[1, L.dadoH + 0.42], [2, shaftMidY + 0.04], [3, L.wallH - L.corniceH - 0.36]]) {
            const clmp = makeMesh(`conduit_clamp_${ci}`, clampGeo, matFrame);
            clmp.position.set(0.54, cy, zFront + 0.042);
            animGroup.add(clmp);
        }
        clampGeo.dispose();

        const gaugeBody = markNamedPart(makeMesh('conduit_pressure_gauge', makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.044], [L.rGauge * 0.88, 0.048], [0, 0.048]], 14), matFrame));
        gaugeBody.rotation.x = Math.PI * 0.5;
        gaugeBody.position.set(0.44, shaftMidY + 0.32, pZ + 0.012);
        animGroup.add(gaugeBody);

        mountSurfaceDecal('conduit_gauge_dial', gaugeBody, matDecalGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
        });
    }

    // 8. Optional Upper Bulkhead Hazard Warning Beacon
    if (hasWarningBeacon) {
        const bx = -0.14;
        const by = L.wallH - L.corniceH - 0.16;
        const bz = zFront + 0.044;

        const beaconBase = markNamedPart(makeMesh('warning_beacon_base', makeRoundedBox(0.20, 0.12, 0.072, 0.010, 1, 2.6), matFrame));
        beaconBase.position.set(bx, by, bz);
        animGroup.add(beaconBase);

        const beaconCore = makeMesh('warning_beacon_core', makeLatheProfile([[0, 0], [L.rBeacon * 0.58, 0], [L.rBeacon * 0.52, 0.062], [0, 0.074]], 10), matEmissive, false);
        beaconCore.rotation.x = Math.PI * 0.5;
        beaconCore.position.set(bx, by, bz + 0.022);
        animGroup.add(beaconCore);

        const beaconLens = makeMesh('warning_beacon_lens', makeLatheProfile([[0, 0], [L.rBeacon, 0], [L.rBeacon * 0.94, 0.068], [L.rBeacon * 0.54, 0.102], [0, 0.112]], 14), matGlass, false);
        beaconLens.rotation.x = Math.PI * 0.5;
        beaconLens.position.set(bx, by, bz + 0.020);
        animGroup.add(beaconLens);

        const cageRingGeo = new THREE.TorusGeometry(L.rBeacon + 0.012, 0.007, 6, 14);
        const cageRing = makeMesh('warning_beacon_cage', cageRingGeo, matFrame);
        cageRing.position.set(bx, by, bz + 0.068);
        animGroup.add(cageRing);
        cageRingGeo.dispose();
    }

    // 9. Sockets & Analytical Physics Collider
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.56, 1.52, zFront + 0.025], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [L.bayCenterX, L.bayBotY + 0.18, 0.02], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}