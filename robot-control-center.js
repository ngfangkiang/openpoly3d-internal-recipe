// Asset: robot_control_center | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Multi-screen robotics command console with cooling fan rotor, rotating telemetry radar & diagnostic arm

export const meta = {
    id: 'robot_control_center',
    name: 'Robot Control Center',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'interactive_console'],
    sceneTags: ['robot', 'control_center', 'console', 'factory', 'machinery', 'industrial', 'telemetry', 'radar'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_teal', options: ['industrial_teal', 'hazard_amber', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        consoleWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasDiagnosticArm: { type: 'boolean', group: 'structure', default: true },
        hasRadarArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Teal Command', values: { colorway: 'industrial_teal', accentColor: '', consoleWidth: 1.0, hasDiagnosticArm: true, hasRadarArray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Field Terminal', values: { colorway: 'hazard_amber', accentColor: '', consoleWidth: 0.85, hasDiagnosticArm: false, hasRadarArray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Orbital Full Array', values: { colorway: 'orbital_white', accentColor: '', consoleWidth: 1.2, hasDiagnosticArm: true, hasRadarArray: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'industrial_teal', accentColor: '#00E5FF', consoleWidth: 1.05, hasDiagnosticArm: true, hasRadarArray: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Radar Overwatch Desk', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', consoleWidth: 1.1, hasDiagnosticArm: false, hasRadarArray: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['factory_assembly_arm', 'autonomous_drone_dock', 'industrial_power_core', 'factory_conveyor_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_teal', 'hazard_amber', 'orbital_white'], 'industrial_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const consoleWidth = clamp(options.consoleWidth, 0.85, 1.2, 1.0);
    const hasDiagnosticArm = options.hasDiagnosticArm !== undefined ? Boolean(options.hasDiagnosticArm) : true;
    const hasRadarArray = options.hasRadarArray !== undefined ? Boolean(options.hasRadarArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, consoleWidth, hasDiagnosticArm, hasRadarArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_teal: { primary: '#346373', frame: '#363E48', plinth: '#262B33', bright: '#C2CED9', hazard: '#E5A93B', glow: '#00E5FF' },
        hazard_amber: { primary: '#C98A2C', frame: '#323740', plinth: '#23272F', bright: '#BAC5D0', hazard: '#E04F3E', glow: '#FF9E2C' },
        orbital_white: { primary: '#DCE3EA', frame: '#3E4754', plinth: '#2A303A', bright: '#9FB0C4', hazard: '#2F6FD6', glow: '#38BDF8' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = consoleWidth;
    const L = strictLayout({
        S, W,
        plinthW: 2.04 * W * S, plinthH: 0.14 * S, plinthD: 1.24 * S,
        deskW: 1.48 * W * S, deskH: 0.78 * S, deskD: 0.68 * S, deskZ: 0.08 * S,
        deskTopY: 0.92 * S,
        towerW: 1.22 * W * S, towerH: 1.36 * S, towerD: 0.38 * S, towerZ: -0.34 * S,
        towerTopY: 1.50 * S,
        screenW: 0.96 * W * S, screenH: 0.52 * S, screenD: 0.095 * S,
        screenY: 1.32 * S, screenZ: -0.06 * S,
        sideMonW: 0.36 * S, sideMonH: 0.30 * S, sideMonD: 0.065 * S,
        rFan: 0.18 * S, fanY: 0.86 * S, fanZ: -0.545 * S,
        rDish: 0.31 * S, radarY: 1.66 * S, radarZ: -0.34 * S,
        beaconX: -0.46 * W * S, beaconY: 1.50 * S, beaconZ: -0.34 * S,
        armBaseX: 0.84 * W * S, armBaseY: 0.14 * S, armBaseZ: 0.12 * S,
        armUpperLen: 0.48 * S, armLowerLen: 0.42 * S,
        rGauge: 0.082 * S, rPipe: 0.055 * S,
        pipePortY: 0.56 * S, pipePortZ: -0.34 * S
    });

    const smooth = roleProfile.smoothness || 2.45;
    const bevSeg = roleProfile.bevelSegments || 2;

    const matPlinth = makeMat('mat_rcc_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.05, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matPrimary = makeMat('mat_rcc_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.22, hdrMetalness: 0.48, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_rcc_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matBright = makeMat('mat_rcc_bright', 'metal_hardware', {
        color: pal.bright, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFan = makeMat('mat_rcc_fan', 'metal_hardware', {
        color: pal.bright, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matRadar = makeMat('mat_rcc_radar', 'metal_hardware', {
        color: pal.bright, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matHazard = makeMat('mat_rcc_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.46, metalness: 0.14
    });
    const matRubber = makeMat('mat_rcc_rubber', 'secondary_trim', {
        color: '#20242B', roughness: 0.84, metalness: 0.03, microKind: 'rubber'
    });
    const matRedBtn = makeMat('mat_rcc_estop', 'secondary_trim', {
        color: '#D63638', roughness: 0.30, metalness: 0.08
    });
    const matGlass = makeMat('mat_rcc_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_rcc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMainScreen = makeCanvasDecal('mat_rcc_main_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.18)';
        ctx2d.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 32) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
        }
        for (let gy = 32; gy < h; gy += 32) {
            ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.28, h * 0.36, 26, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeRect(w * 0.21, h * 0.50, w * 0.14, h * 0.24);
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.21, h * 0.54); ctx2d.lineTo(w * 0.13, h * 0.68);
        ctx2d.moveTo(w * 0.35, h * 0.54); ctx2d.lineTo(w * 0.43, h * 0.68);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('UNIT-07 ONLINE', w * 0.48, 52, w * 0.44);
        const bars = [0.84, 0.62, 0.92, 0.48, 0.76];
        for (let i = 0; i < bars.length; i++) {
            const by = 82 + i * 28;
            ctx2d.fillStyle = '#183044';
            ctx2d.fillRect(w * 0.48, by, w * 0.42, 16);
            ctx2d.fillStyle = i === 3 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(w * 0.48, by, w * 0.42 * bars[i], 16);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matSideScreen = makeCanvasDecal('mat_rcc_side_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1824';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.52, w * 0.34, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.52, w * 0.18, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.52); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.64, h * 0.40, 7, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 18px monospace';
        ctx2d.fillText('RADAR SYNC', 20, 32, w - 40);
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_rcc_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.9, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 12, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.90
    });

    const matHazardDecal = makeCanvasDecal('mat_rcc_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        for (let sx = -h; sx < w + h; sx += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 18, 0);
            ctx2d.lineTo(sx + 18 - h * 0.45, h * 0.36); ctx2d.lineTo(sx - h * 0.45, h * 0.36);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('CTRL-01 // OPS', 18, h * 0.80, w - 36);
    }, { width: 256, height: 128, transparent: false, roughness: 0.55 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rcc_primary) matByName.mat_rcc_primary.color.set(p.primary);
        if (matByName.mat_rcc_frame) matByName.mat_rcc_frame.color.set(p.frame);
        if (matByName.mat_rcc_plinth) matByName.mat_rcc_plinth.color.set(p.plinth);
        if (matByName.mat_rcc_bright) matByName.mat_rcc_bright.color.set(p.bright);
        if (matByName.mat_rcc_fan) matByName.mat_rcc_fan.color.set(p.bright);
        if (matByName.mat_rcc_radar) matByName.mat_rcc_radar.color.set(p.bright);
        if (matByName.mat_rcc_hazard) matByName.mat_rcc_hazard.color.set(p.hazard);
        if (matByName.mat_rcc_glow) {
            matByName.mat_rcc_glow.color.set(g);
            setDayEmissive(matByName.mat_rcc_glow, g, 0.32);
            setNightEmissive(matByName.mat_rcc_glow, g, 1.55);
        }
        if (matByName.mat_rcc_main_screen) {
            setDayEmissive(matByName.mat_rcc_main_screen, g, 0.35);
            setNightEmissive(matByName.mat_rcc_main_screen, g, 1.15);
        }
        if (matByName.mat_rcc_side_screen) {
            setDayEmissive(matByName.mat_rcc_side_screen, g, 0.30);
            setNightEmissive(matByName.mat_rcc_side_screen, g, 1.05);
        }
    });

    const consoleGroup = makeGroup('rcc_console_assembly');
    animGroup.add(consoleGroup);

    const plinth = markNamedPart(makeMesh('rcc_floor_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, bevSeg, smooth)), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    consoleGroup.add(plinth);

    const bumperGeo = makeRoundedBox(L.plinthW - 0.14 * S, 0.042 * S, 0.046 * S, 0.012 * S, 1, 2.5);
    const frontBumper = makeMesh('rcc_front_hazard_bumper', bumperGeo, matHazard);
    frontBumper.position.set(0, L.plinthH * 0.52, L.plinthD * 0.5 + 0.012 * S);
    consoleGroup.add(frontBumper);
    bumperGeo.dispose();

    const footPadGeo = makeRoundedBox(0.18 * S, 0.048 * S, 0.18 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`rcc_corner_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matFrame);
            pad.position.set(sx * (L.plinthW * 0.44), L.plinthH + 0.012 * S, sz * (L.plinthD * 0.41));
            consoleGroup.add(pad);
        }
    }
    footPadGeo.dispose();

    const deskBody = markNamedPart(makeMesh('rcc_console_body', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.deskH, L.deskD, 0.042 * S, bevSeg, smooth)), matPrimary));
    deskBody.position.set(0, L.plinthH + L.deskH * 0.5 - 0.01 * S, L.deskZ);
    consoleGroup.add(deskBody);

    const deskFrontBay = markNamedPart(makeMesh('rcc_front_service_bay', makeRecessedPanel(L.deskW * 0.62, L.deskH * 0.54, 0.08 * S, 0.048 * S, 0.038 * S, 0.010 * S, { upAxis: '+z' }), matFrame));
    deskFrontBay.position.set(0, L.plinthH + L.deskH * 0.44, L.deskZ + L.deskD * 0.5 + 0.026 * S);
    consoleGroup.add(deskFrontBay);

    mountSurfaceDecal('rcc_front_hazard_plate', deskFrontBay, matHazardDecal, [L.deskW * 0.42, 0.13 * S], {
        face: '+z', offsetUV: [0, -0.05 * S], insideRecess: true, recessDepth: 0.038 * S, surfaceOffset: 0.005 * S, parent: consoleGroup
    });

    const handleGeo = makeRoundedBox(0.18 * S, 0.024 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    const bayHandle = makeMesh('rcc_service_bay_handle', handleGeo, matBright);
    bayHandle.position.set(0, L.plinthH + L.deskH * 0.60, L.deskZ + L.deskD * 0.5 + 0.048 * S);
    consoleGroup.add(bayHandle);
    handleGeo.dispose();

    const deckPlate = markNamedPart(makeMesh('rcc_control_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.06 * S, 0.095 * S, L.deskD + 0.08 * S, 0.028 * S, bevSeg, smooth)), matFrame));
    deckPlate.position.set(0, L.deskTopY + 0.012 * S, L.deskZ + 0.04 * S);
    deckPlate.rotation.x = 0.14;
    consoleGroup.add(deckPlate);

    const sideCheekPts = [
        [0, 0], [0.58 * S, 0], [0.64 * S, 0.14 * S], [0.54 * S, 0.72 * S], [0.06 * S, 0.80 * S], [0, 0.68 * S]
    ];
    const sideCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sideCheekPts, 0.075 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`rcc_desk_side_cheek_${sx > 0 ? 'l' : 'r'}`, sideCheekGeo, matFrame);
        cheek.position.set(sx * (L.deskW * 0.5 + 0.018 * S), L.plinthH - 0.01 * S, L.deskZ - 0.28 * S);
        consoleGroup.add(cheek);
    }
    sideCheekGeo.dispose();

    const towerGroup = makeGroup('rcc_mainframe_tower_group');
    animGroup.add(towerGroup);

    const towerBody = markNamedPart(makeMesh('rcc_mainframe_tower', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.044 * S, bevSeg, smooth)), matPrimary));
    towerBody.position.set(0, L.plinthH + L.towerH * 0.5 - 0.01 * S, L.towerZ);
    towerGroup.add(towerBody);

    const towerCap = makeMesh('rcc_tower_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.05 * S, 0.068 * S, L.towerD + 0.05 * S, 0.022 * S, bevSeg, smooth)), matFrame);
    towerCap.position.set(0, L.towerTopY - 0.01 * S, L.towerZ);
    towerGroup.add(towerCap);

    const rearBay = markNamedPart(makeMesh('rcc_rear_exhaust_bay', makeRecessedPanel(L.towerW * 0.72, L.towerH * 0.62, 0.08 * S, 0.048 * S, 0.036 * S, 0.010 * S, { upAxis: '-z' }), matFrame));
    rearBay.position.set(0, L.plinthH + L.towerH * 0.52, L.towerZ - L.towerD * 0.5 - 0.022 * S);
    towerGroup.add(rearBay);

    const finGeo = makeRoundedBox(L.towerW * 0.56, 0.026 * S, 0.065 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`rcc_rear_heatsink_${i + 1}`, finGeo, matBright);
        fin.position.set(0, L.plinthH + 0.22 * S + i * 0.085 * S, L.towerZ - L.towerD * 0.5 - 0.03 * S);
        towerGroup.add(fin);
    }
    finGeo.dispose();

    const fanShroudGeo = new THREE.TorusGeometry(L.rFan + 0.02 * S, 0.022 * S, 8, 18);
    const fanShroud = makeMesh('rcc_exhaust_fan_shroud', fanShroudGeo, matFrame);
    fanShroud.position.set(0, L.fanY, L.fanZ + 0.01 * S);
    towerGroup.add(fanShroud);
    fanShroudGeo.dispose();

    const fanPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.fanY, L.fanZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanHubGeo = makeLatheProfile([[0, -0.028 * S], [0.052 * S, -0.028 * S], [0.052 * S, 0.028 * S], [0, 0.028 * S]], 12);
    fanHubGeo.rotateX(Math.PI * 0.5);
    fanPivot.add(makeMesh('rcc_cooling_fan_hub', fanHubGeo, matFan));
    fanHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.044 * S, L.rFan * 0.88, 0.014 * S, 0.005 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const bladeHolder = makeGroup(`rcc_fan_blade_holder_${b + 1}`);
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`rcc_cooling_fan_blade_${b + 1}`, bladeGeo, matFan);
        blade.position.set(0, L.rFan * 0.46, 0);
        blade.rotation.y = 0.34;
        bladeHolder.add(blade);
        fanPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S],
        [0.068 * S, 0.032 * S], [0.068 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const flange = makeMesh(`rcc_pipe_flange_${sideTag}`, flangeGeo, matFrame);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.towerW * 0.5 - 0.01 * S), L.pipePortY, L.pipePortZ);
        towerGroup.add(flange);

        const conduitPts = [
            [sgn * (L.towerW * 0.44), L.plinthH + 0.18 * S, L.towerZ - 0.12 * S],
            [sgn * (L.towerW * 0.52), L.plinthH + 0.44 * S, L.towerZ - 0.14 * S],
            [sgn * (L.towerW * 0.52), L.plinthH + 0.96 * S, L.towerZ - 0.10 * S],
            [sgn * (L.towerW * 0.44), L.plinthH + 1.16 * S, L.towerZ - 0.04 * S]
        ];
        const conduit = makeMesh(`rcc_power_conduit_${sideTag}`, makeTaperedTube(conduitPts, 0.026 * S, 12, 8), matRubber);
        towerGroup.add(conduit);
    }
    flangeGeo.dispose();

    const mainMonitor = markNamedPart(makeMesh('rcc_main_telemetry_monitor', makeRecessedPanel(L.screenW, L.screenH, L.screenD, 0.046 * S, 0.042 * S, 0.012 * S, { upAxis: '+z' }), matFrame));
    mainMonitor.position.set(0, L.screenY, L.screenZ);
    mainMonitor.rotation.x = -0.10;
    consoleGroup.add(mainMonitor);

    mountSurfaceDecal('rcc_main_telemetry_screen', mainMonitor, matMainScreen, [L.screenW - 0.105 * S, L.screenH - 0.105 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.042 * S, surfaceOffset: 0.0045 * S, parent: consoleGroup
    });

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const strut = makeStrutBetween(
            `rcc_monitor_stanchion_${sideTag}`,
            [sx * L.screenW * 0.28, L.towerTopY - 0.18 * S, L.towerZ + L.towerD * 0.44],
            [sx * L.screenW * 0.28, L.screenY, L.screenZ - L.screenD * 0.35],
            0.036 * S, matFrame, { embed: 0.025 * S, parent: consoleGroup }
        );
        strut.name = `rcc_monitor_stanchion_${sideTag}`;

        const sideMon = markNamedPart(makeMesh(`rcc_wing_monitor_${sideTag}`, makeRecessedPanel(L.sideMonW, L.sideMonH, L.sideMonD, 0.032 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' }), matFrame));
        const wingX = sx * (L.screenW * 0.5 + L.sideMonW * 0.52);
        const wingZ = L.screenZ + 0.075 * S;
        sideMon.position.set(wingX, L.screenY - 0.03 * S, wingZ);
        sideMon.rotation.y = -sx * 0.38;
        sideMon.rotation.x = -0.08;
        consoleGroup.add(sideMon);

        mountSurfaceDecal(`rcc_wing_screen_${sideTag}`, sideMon, matSideScreen, [L.sideMonW - 0.072 * S, L.sideMonH - 0.072 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.0045 * S, parent: consoleGroup
        });

        makeStrutBetween(
            `rcc_wing_bracket_${sideTag}`,
            [sx * (L.screenW * 0.44), L.screenY - 0.03 * S, L.screenZ - 0.015 * S],
            [wingX - sx * 0.04 * S, L.screenY - 0.03 * S, wingZ - 0.015 * S],
            0.024 * S, matBright, { embed: 0.02 * S, parent: consoleGroup }
        );
    }

    const keypadTray = makeMesh('rcc_tactile_keypad_tray', makeRoundedBox(0.56 * W * S, 0.032 * S, 0.24 * S, 0.010 * S, 1, 2.5), matPlinth);
    keypadTray.position.set(0, L.deskTopY + 0.062 * S, L.deskZ + 0.08 * S);
    keypadTray.rotation.x = 0.14;
    consoleGroup.add(keypadTray);

    const keyGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.4);
    for (let row = 0; row < 2; row++) {
        for (let col = -3; col <= 3; col++) {
            const isGlowKey = (row === 0 && (col === -3 || col === 3));
            const key = makeMesh(`rcc_key_${row}_${col + 3}`, keyGeo, isGlowKey ? matGlow : matBright, !isGlowKey);
            key.position.set(col * 0.068 * S, L.deskTopY + 0.082 * S - row * 0.009 * S, L.deskZ + 0.03 * S + row * 0.065 * S);
            key.rotation.x = 0.14;
            consoleGroup.add(key);
        }
    }
    keyGeo.dispose();

    const joyPivot = markNamedPart(mountPivotAtLocal('joystick_pivot', animGroup, [-0.46 * W * S, L.deskTopY + 0.068 * S, L.deskZ + 0.12 * S], {
        role: 'control_stick', order: 'YXZ', axes: ['x', 'z'],
        limitsDeg: { x: [-22, 22], z: [-22, 22] }
    }));
    const joyBootGeo = makeLatheProfile([[0, -0.015 * S], [0.062 * S, -0.015 * S], [0.046 * S, 0.028 * S], [0.028 * S, 0.048 * S], [0, 0.048 * S]], 12);
    joyPivot.add(makeMesh('rcc_joystick_boot', joyBootGeo, matRubber));
    joyBootGeo.dispose();
    const joyStickGeo = makeLatheProfile([[0, 0.03 * S], [0.018 * S, 0.03 * S], [0.024 * S, 0.14 * S], [0.036 * S, 0.175 * S], [0, 0.19 * S]], 12);
    joyPivot.add(makeMesh('rcc_joystick_handle', joyStickGeo, matFrame));
    joyStickGeo.dispose();
    const joyTip = makeMesh('rcc_joystick_trigger', new THREE.SphereGeometry(0.018 * S, 8, 6), matGlow, false);
    joyTip.position.set(0, 0.185 * S, 0.012 * S);
    joyPivot.add(joyTip);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0.46 * W * S, L.deskTopY + 0.062 * S, L.deskZ + 0.12 * S], {
        role: 'throttle_lever', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-0.24, 0, 0] });
    const leverArm = makeMesh('rcc_throttle_stem', makeRoundedBox(0.024 * S, 0.14 * S, 0.024 * S, 0.006 * S, 1, 2.5), matBright);
    leverArm.position.set(0, 0.065 * S, 0);
    const leverGrip = makeMesh('rcc_throttle_grip', makeRoundedBox(0.11 * S, 0.042 * S, 0.042 * S, 0.014 * S, 1, 2.5), matHazard);
    leverGrip.position.set(0, 0.135 * S, 0);
    leverOffset.add(leverArm, leverGrip);

    const estopCollarGeo = makeLatheProfile([[0, -0.01 * S], [0.052 * S, -0.01 * S], [0.052 * S, 0.022 * S], [0.038 * S, 0.026 * S], [0, 0.026 * S]], 12);
    const estopCollar = makeMesh('rcc_estop_collar', estopCollarGeo, matHazard);
    estopCollar.position.set(0.56 * W * S, L.deskTopY + 0.068 * S, L.deskZ - 0.06 * S);
    estopCollar.rotation.x = 0.14;
    consoleGroup.add(estopCollar);
    estopCollarGeo.dispose();

    const estopBtnGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.032 * S], [0.042 * S, 0.038 * S], [0.036 * S, 0.056 * S], [0, 0.060 * S]], 12);
    const estopBtn = makeMesh('rcc_estop_button', estopBtnGeo, matRedBtn);
    estopBtn.position.set(0.56 * W * S, L.deskTopY + 0.072 * S, L.deskZ - 0.06 * S);
    estopBtn.rotation.x = 0.14;
    consoleGroup.add(estopBtn);
    estopBtnGeo.dispose();

    const gaugePodGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rGauge + 0.014 * S, -0.015 * S],
        [L.rGauge + 0.014 * S, 0.042 * S], [L.rGauge, 0.048 * S], [0, 0.048 * S]
    ], 18);
    const gaugePod = markNamedPart(makeMesh('rcc_analog_gauge_pod', gaugePodGeo, matBright));
    gaugePod.position.set(-0.54 * W * S, L.deskTopY + 0.062 * S, L.deskZ - 0.06 * S);
    gaugePod.rotation.x = 0.24;
    consoleGroup.add(gaugePod);
    gaugePodGeo.dispose();

    const gaugeDia = L.rGauge * 1.80;
    mountSurfaceDecal('rcc_analog_gauge_face', gaugePod, matGaugeDecal, [gaugeDia, gaugeDia], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: consoleGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.beaconX, L.beaconY + 0.02 * S, L.beaconZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const beaconPedGeo = makeLatheProfile([[0, -0.02 * S], [0.078 * S, -0.02 * S], [0.066 * S, 0.048 * S], [0.048 * S, 0.064 * S], [0, 0.064 * S]], 12);
    corePivot.add(makeMesh('rcc_beacon_pedestal', beaconPedGeo, matFrame));
    beaconPedGeo.dispose();
    const beaconCore = makeMesh('rcc_beacon_emitter', new THREE.OctahedronGeometry(0.044 * S, 1), matGlow, false);
    beaconCore.position.set(0, 0.11 * S, 0);
    const beaconDomeGeo = makeLatheProfile([[0, 0.055 * S], [0.062 * S, 0.055 * S], [0.062 * S, 0.135 * S], [0.044 * S, 0.172 * S], [0, 0.185 * S]], 14);
    const beaconDome = makeMesh('rcc_beacon_glass_dome', beaconDomeGeo, matGlass, false);
    corePivot.add(beaconCore, beaconDome);
    beaconDomeGeo.dispose();

    if (hasRadarArray) {
        const mastGeo = makeLatheProfile([[0, -0.02 * S], [0.11 * S, -0.02 * S], [0.082 * S, 0.06 * S], [0.062 * S, 0.16 * S], [0, 0.16 * S]], 14);
        const radarMast = makeMesh('rcc_radar_mast_base', mastGeo, matFrame);
        radarMast.position.set(0, L.towerTopY, L.radarZ);
        towerGroup.add(radarMast);
        mastGeo.dispose();

        const radarPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.radarY, L.radarZ], {
            role: 'radar_scanner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const yoke = makeMesh('rcc_radar_yoke', makeRoundedBox(0.16 * S, 0.14 * S, 0.14 * S, 0.02 * S, 1, 2.5), matFrame);
        yoke.position.set(0, 0.06 * S, 0);
        radarPivot.add(yoke);

        const dishGroup = makeOffsetGroup(radarPivot, 'radar_dish_offset', { rot: [-0.34, 0, 0], pos: [0, 0.18 * S, 0.02 * S] });
        const dishGeo = makeLatheProfile([
            [0, -0.028 * S], [0.06 * S, -0.026 * S], [0.16 * S, -0.012 * S],
            [L.rDish, 0.055 * S], [L.rDish + 0.012 * S, 0.068 * S],
            [L.rDish - 0.010 * S, 0.074 * S], [0.14 * S, 0.012 * S], [0, 0.002 * S]
        ], 20);
        dishGeo.rotateX(Math.PI * 0.5);
        dishGroup.add(markNamedPart(makeMesh('rcc_radar_dish', dishGeo, matRadar)));
        dishGeo.dispose();

        const feedRodGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.012 * S, 0.18 * S], [0.032 * S, 0.21 * S], [0, 0.22 * S]], 10);
        feedRodGeo.rotateX(Math.PI * 0.5);
        dishGroup.add(makeMesh('rcc_radar_feed_horn', feedRodGeo, matBright));
        feedRodGeo.dispose();

        const feedGlow = makeMesh('rcc_radar_feed_tip', new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        feedGlow.position.set(0, 0, 0.22 * S);
        dishGroup.add(feedGlow);
    }

    let armColliderNodes = [];
    if (hasDiagnosticArm) {
        const armPedGeo = makeLatheProfile([[0, -0.015 * S], [0.15 * S, -0.015 * S], [0.135 * S, 0.10 * S], [0.11 * S, 0.22 * S], [0, 0.22 * S]], 14);
        const armPed = markNamedPart(makeMesh('rcc_arm_pedestal', armPedGeo, matFrame));
        armPed.position.set(L.armBaseX, L.armBaseY, L.armBaseZ);
        animGroup.add(armPed);
        armPedGeo.dispose();

        const armYawPivot = markNamedPart(mountPivotAtLocal('arm_yaw_pivot', animGroup, [L.armBaseX, L.armBaseY + 0.22 * S, L.armBaseZ], {
            role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-90, 90] }
        }));
        const turretBlock = makeMesh('rcc_arm_turret_housing', makeRoundedBox(0.18 * S, 0.16 * S, 0.20 * S, 0.028 * S, 2, smooth), matHazard);
        turretBlock.position.set(0, 0.08 * S, 0);
        armYawPivot.add(turretBlock);

        const armShoulderPivot = markNamedPart(mountPivotAtLocal('arm_shoulder_pivot', armYawPivot, [0, 0.15 * S, 0], {
            role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 35] }
        }));
        const shoulderOffset = makeOffsetGroup(armShoulderPivot, 'arm_shoulder_offset', { rot: [-0.26, 0, 0] });

        const shoulderDrumGeo = makeLatheProfile([[0, -0.095 * S], [0.068 * S, -0.095 * S], [0.068 * S, 0.095 * S], [0, 0.095 * S]], 12);
        shoulderDrumGeo.rotateZ(Math.PI * 0.5);
        shoulderOffset.add(makeMesh('rcc_arm_shoulder_drum', shoulderDrumGeo, matBright));
        shoulderDrumGeo.dispose();

        const upperBoom = markNamedPart(makeMesh('rcc_arm_upper_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.armUpperLen, 0.115 * S, 0.022 * S, 2, smooth)), matPrimary));
        upperBoom.position.set(0, L.armUpperLen * 0.5, 0);
        shoulderOffset.add(upperBoom);

        buildTelescopingPiston(
            'rcc_arm_hydraulic',
            armYawPivot, [0, 0.10 * S, -0.095 * S],
            shoulderOffset, [0, L.armUpperLen * 0.58, -0.065 * S],
            [0.026 * S, 0.015 * S],
            { cylinder: matFrame, rod: matBright },
            { embed: 0.016 * S, maxStrokeRatio: 0.45 }
        );

        const armElbowPivot = markNamedPart(mountPivotAtLocal('arm_elbow_pivot', shoulderOffset, [0, L.armUpperLen, 0], {
            role: 'forearm_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 85] }
        }));
        const elbowOffset = makeOffsetGroup(armElbowPivot, 'arm_elbow_offset', { rot: [0.82, 0, 0] });

        const elbowDrumGeo = makeLatheProfile([[0, -0.078 * S], [0.056 * S, -0.078 * S], [0.056 * S, 0.078 * S], [0, 0.078 * S]], 12);
        elbowDrumGeo.rotateZ(Math.PI * 0.5);
        elbowOffset.add(makeMesh('rcc_arm_elbow_drum', elbowDrumGeo, matBright));
        elbowDrumGeo.dispose();

        const foreBoom = markNamedPart(makeMesh('rcc_arm_forearm', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.armLowerLen, 0.088 * S, 0.018 * S, 2, smooth)), matHazard));
        foreBoom.position.set(0, L.armLowerLen * 0.5, 0);
        elbowOffset.add(foreBoom);

        const wristCollarGeo = makeLatheProfile([[0, -0.02 * S], [0.054 * S, -0.02 * S], [0.048 * S, 0.05 * S], [0, 0.05 * S]], 12);
        const wristCollar = makeMesh('rcc_arm_wrist_collar', wristCollarGeo, matFrame);
        wristCollar.position.set(0, L.armLowerLen, 0);
        elbowOffset.add(wristCollar);
        wristCollarGeo.dispose();

        const jawGeo = makeRoundedBox(0.022 * S, 0.11 * S, 0.036 * S, 0.006 * S, 1, 2.4);
        for (const jx of [-1, 1]) {
            const jaw = makeMesh(`rcc_arm_claw_${jx > 0 ? 'l' : 'r'}`, jawGeo, matBright);
            jaw.position.set(jx * 0.036 * S, L.armLowerLen + 0.085 * S, 0);
            jaw.rotation.z = jx * 0.16;
            elbowOffset.add(jaw);
        }
        jawGeo.dispose();

        const scannerTip = makeMesh('rcc_arm_scanner_led', new THREE.SphereGeometry(0.018 * S, 8, 6), matGlow, false);
        scannerTip.position.set(0, L.armLowerLen + 0.052 * S, 0);
        elbowOffset.add(scannerTip);

        addSocket('claw_tip', elbowOffset, [0, L.armLowerLen + 0.12 * S, 0], [0, 0, 0], { accepts: ['tool', 'pickup'] });
        armColliderNodes = [armPed, armYawPivot];
    }

    addSocket('port_a', animGroup, [-(L.towerW * 0.5 + 0.13 * S), L.pipePortY, L.pipePortZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.towerW * 0.5 + 0.13 * S, L.pipePortY, L.pipePortZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('monitor_slot', consoleGroup, [0, L.deskTopY + 0.08 * S, L.deskZ - 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(consoleGroup, { name: 'col_rcc_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerGroup, { name: 'col_rcc_tower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (armColliderNodes.length > 0) {
        addAutoCollider(armColliderNodes, { name: 'col_rcc_diagnostic_arm', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}