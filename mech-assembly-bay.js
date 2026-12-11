// Asset: mech_assembly_bay | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Blueprint: Heavy industrial mech assembly bay with rotating floor turntable, twin gantry towers, nested hydraulic robotic arms, overhead hoist, coolant tank, and diagnostics console.

export const meta = {
    id: 'mech_assembly_bay',
    name: 'Mech Assembly Bay',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'mech_dock'],
    sceneTags: ['mech', 'assembly', 'bay', 'gantry', 'factory', 'machinery', 'industrial', 'robotic_arm', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_amber', options: ['industrial_amber', 'tactical_slate', 'orbital_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gantryHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.8, max: 5.2, step: 0.2 },
        armPose: { type: 'number', group: 'structure', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasOverheadHoist: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amber Gantry Bay', values: { colorway: 'industrial_amber', accentColor: '', gantryHeight: 4.4, armPose: 0.35, hasOverheadHoist: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Low-Bay', values: { colorway: 'tactical_slate', accentColor: '', gantryHeight: 3.8, armPose: 0.1, hasOverheadHoist: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Orbital Titan Bay', values: { colorway: 'orbital_white', accentColor: '', gantryHeight: 5.2, armPose: 0.65, hasOverheadHoist: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Active', values: { colorway: 'industrial_amber', accentColor: '#00E5FF', gantryHeight: 4.4, armPose: 0.45, hasOverheadHoist: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Top Service Bay', values: { colorway: 'tactical_slate', accentColor: '#FF3B6B', gantryHeight: 4.6, armPose: 0.85, hasOverheadHoist: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_combat_mech', 'industrial_gantry_crane', 'mech_power_conduit', 'factory_diagnostic_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_amber', 'tactical_slate', 'orbital_white'], 'industrial_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gantryHeight = clamp(options.gantryHeight, 3.8, 5.2, 4.4);
    const armPose = clamp(options.armPose, 0.0, 1.0, 0.35);
    const hasOverheadHoist = options.hasOverheadHoist !== undefined ? Boolean(options.hasOverheadHoist) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gantryHeight, armPose, hasOverheadHoist, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: '16C_precision_machinery',
        rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_amber: { frame: '#D68A28', dark: '#2E343E', chrome: '#C8D2DC', concrete: '#393F4A', glow: '#FF9E2C', tank: '#3B6E5C' },
        tactical_slate: { frame: '#4C586A', dark: '#252A33', chrome: '#D4A24C', concrete: '#323741', glow: '#00E5FF', tank: '#525C68' },
        orbital_white: { frame: '#DCE4EC', dark: '#2D3440', chrome: '#B8C4D0', concrete: '#434A56', glow: '#00E5FF', tank: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gantryH: gantryHeight * S,
        baseW: 4.60 * S,
        baseD: 4.20 * S,
        baseH: 0.24 * S,
        rTurntable: 1.44 * S,
        turntableH: 0.11 * S,
        pillarX: 1.88 * S,
        pillarZ: -0.48 * S,
        pillarW: 0.44 * S,
        pillarD: 0.58 * S,
        bridgeY: (gantryHeight - 0.38) * S,
        bridgeH: 0.44 * S,
        bridgeD: 0.56 * S,
        rearWallZ: -1.66 * S,
        rearWallW: 3.36 * S,
        rearWallH: 2.35 * S,
        armBaseY: Math.min(2.15 * S, gantryHeight * 0.49 * S),
        upperArmLen: 0.90 * S,
        forearmLen: 0.76 * S,
        consoleX: 1.76 * S,
        consoleZ: 1.42 * S,
        tankX: -1.78 * S,
        tankZ: -1.42 * S,
        rTank: 0.32 * S,
        rWinch: 0.19 * S,
        rPipe: 0.125 * S,
        rBeacon: 0.085 * S,
        armPose,
        hasOverheadHoist
    });

    const matConcrete = makeMat('mat_bay_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_bay_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.44, metalness: 0.30, hdrMetalness: 0.60, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDarkSteel = makeMat('mat_bay_dark_steel', 'secondary_trim', {
        color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_bay_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTurntable = makeMat('mat_bay_turntable', 'metal_hardware', {
        color: '#3B4350', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_y'
    });
    const matWinch = makeMat('mat_bay_winch', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matTank = makeMat('mat_bay_tank', 'cloth_accent', {
        color: pal.tank, roughness: 0.46, metalness: 0.26, hdrMetalness: 0.55
    });
    const matRubber = makeMat('mat_bay_rubber', 'secondary_trim', {
        color: '#22262E', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_bay_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matEmissive = makeMat('mat_bay_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDockDecal = makeCanvasDecal('mat_bay_dock_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#2B313B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#525C6A';
        ctx2d.lineWidth = 6;
        ctx2d.setLineDash([22, 14]);
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.32, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.setLineDash([]);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(cx - w * 0.22, cy); ctx2d.lineTo(cx + w * 0.22, cy);
        ctx2d.moveTo(cx, cy - h * 0.22); ctx2d.lineTo(cx, cy + h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MECH BAY 04', cx, cy + h * 0.26, w * 0.55);
    }, { width: 512, height: 512, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true });

    const matSignDecal = makeCanvasDecal('mat_bay_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D68A28';
        for (let i = -2; i < 16; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h);
            ctx2d.lineTo(i * 44 + 22, h);
            ctx2d.lineTo(i * 44 + 42, h - 28);
            ctx2d.lineTo(i * 44 + 20, h - 28);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAY 04 // MECH ASSEMBLY', w * 0.5, h * 0.52, w * 0.88);
    }, { width: 512, height: 128, transparent: false, dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true });

    const matHudDecal = makeCanvasDecal('mat_bay_hud_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('DIAGNOSTICS OK', 38, 68, w - 76);
        for (let b = 0; b < 4; b++) {
            ctx2d.fillStyle = '#223244';
            ctx2d.fillRect(38, 102 + b * 46, 220, 26);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(38, 102 + b * 46, 120 + ((b * 37) % 90), 26);
        }
        ctx2d.strokeStyle = '#8FD3F4';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(300, 100, 160, 180);
        ctx2d.beginPath();
        ctx2d.arc(380, 148, 28, 0, Math.PI * 2);
        ctx2d.moveTo(380, 176); ctx2d.lineTo(380, 236);
        ctx2d.moveTo(336, 198); ctx2d.lineTo(424, 198);
        ctx2d.stroke();
    }, { width: 512, height: 320, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.42, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true });

    const matGaugeDecal = makeCanvasDecal('mat_bay_gauge_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6ECF2';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.25, cy - h * 0.20); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bay_frame) matByName.mat_bay_frame.color.set(p.frame);
        if (matByName.mat_bay_dark_steel) matByName.mat_bay_dark_steel.color.set(p.dark);
        if (matByName.mat_bay_chrome) matByName.mat_bay_chrome.color.set(p.chrome);
        if (matByName.mat_bay_winch) matByName.mat_bay_winch.color.set(p.chrome);
        if (matByName.mat_bay_concrete) matByName.mat_bay_concrete.color.set(p.concrete);
        if (matByName.mat_bay_tank) matByName.mat_bay_tank.color.set(p.tank);
        if (matByName.mat_bay_emissive) {
            matByName.mat_bay_emissive.color.set(g);
            setDayEmissive(matByName.mat_bay_emissive, g, 0.35);
            setNightEmissive(matByName.mat_bay_emissive, g, 1.65);
        }
        if (matByName.mat_bay_hud_decal) {
            setDayEmissive(matByName.mat_bay_hud_decal, g, 0.42);
            setNightEmissive(matByName.mat_bay_hud_decal, g, 1.40);
        }
    });

    const baseSlab = markNamedPart(makeMesh('bay_concrete_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.5)), matConcrete));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const deckTrim = makeMesh('bay_deck_steel_rim', makeRoundedBox(L.baseW - 0.18 * S, 0.05 * S, L.baseD - 0.18 * S, 0.018 * S, 2, 2.5), matDarkSteel);
    deckTrim.position.set(0, L.baseH + 0.015 * S, 0);
    animGroup.add(deckTrim);

    const rampPts = [[0, 0], [0.58 * S, 0], [0.58 * S, L.baseH], [0.06 * S, 0.04 * S]];
    const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, 2.10 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    const entryRamp = markNamedPart(makeMesh('bay_front_ramp', rampGeo, matDarkSteel));
    entryRamp.rotation.y = Math.PI;
    entryRamp.position.set(0, 0, L.baseD * 0.5 + 0.56 * S);
    animGroup.add(entryRamp);
    rampGeo.dispose();

    const bollardGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.08 * S], [0.085 * S, 0.10 * S], [0.085 * S, 0.44 * S], [0.065 * S, 0.48 * S], [0, 0.48 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bollard = makeMesh(`bay_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matFrame);
            bollard.position.set(sx * (L.baseW * 0.46), L.baseH + 0.02 * S, sz * (L.baseD * 0.45));
            animGroup.add(bollard);
        }
    }
    bollardGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.baseH + 0.03 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const platterGeo = makeLatheProfile([
        [0, 0], [L.rTurntable, 0], [L.rTurntable, L.turntableH * 0.72],
        [L.rTurntable - 0.04 * S, L.turntableH], [0, L.turntableH]
    ], 24);
    const turntablePlatter = markNamedPart(makeMesh('bay_turntable_platter', platterGeo, matTurntable));
    rotorPivot.add(turntablePlatter);
    platterGeo.dispose();

    const slewGearGeo = makeBeveledExtrude(makeCogPoints(28, L.rTurntable + 0.06 * S, L.rTurntable - 0.02 * S, 0.45), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 });
    const slewRing = makeMesh('bay_turntable_slew_ring', slewGearGeo, matTurntable);
    slewRing.position.set(0, 0.028 * S, 0);
    rotorPivot.add(slewRing);
    slewGearGeo.dispose();

    mountSurfaceDecal('bay_dock_alignment_decal', turntablePlatter, matDockDecal, [L.rTurntable * 1.62, L.rTurntable * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: rotorPivot
    });

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.22 * S, 0.02 * S, 2, 2.5));
    const clampAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let c = 0; c < clampAngles.length; c++) {
        const ang = clampAngles[c];
        const pad = makeMesh(`bay_foot_clamp_${c + 1}`, clampGeo, matFrame);
        pad.position.set(Math.cos(ang) * (L.rTurntable * 0.72), L.turntableH + 0.055 * S, Math.sin(ang) * (L.rTurntable * 0.72));
        pad.rotation.y = -ang + Math.PI * 0.5;
        rotorPivot.add(pad);
    }
    clampGeo.dispose();

    const rearBulkhead = markNamedPart(makeGroup('bay_rear_bulkhead'));
    animGroup.add(rearBulkhead);
    const rearWall = makeMesh('bay_rear_wall_core', bakeConvexEdgeHighlight(makeRoundedBox(L.rearWallW, L.rearWallH, 0.36 * S, 0.035 * S, 2, 2.5)), matDarkSteel);
    rearWall.position.set(0, L.baseH + L.rearWallH * 0.5, L.rearWallZ);
    rearBulkhead.add(rearWall);

    const rearRecess = makeMesh('bay_rear_power_bay', makeRecessedPanel(1.90 * S, 1.35 * S, 0.12 * S, 0.10 * S, 0.07 * S, 0.015 * S, { upAxis: '+z' }), matFrame);
    rearRecess.position.set(0, L.baseH + 1.22 * S, L.rearWallZ + 0.21 * S);
    rearBulkhead.add(rearRecess);

    const radFinGeo = makeRoundedBox(1.56 * S, 0.045 * S, 0.08 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 6; f++) {
        const fin = makeMesh(`bay_rear_radiator_fin_${f + 1}`, radFinGeo, matChrome);
        fin.position.set(0, L.baseH + 0.78 * S + f * 0.16 * S, L.rearWallZ + 0.22 * S);
        rearBulkhead.add(fin);
    }
    radFinGeo.dispose();

    const rearBackFinGeo = makeRoundedBox(2.40 * S, 0.055 * S, 0.10 * S, 0.010 * S, 1, 2.5);
    for (let b = 0; b < 5; b++) {
        const bFin = makeMesh(`bay_rear_exhaust_louver_${b + 1}`, rearBackFinGeo, matFrame);
        bFin.position.set(0, L.baseH + 0.55 * S + b * 0.34 * S, L.rearWallZ - 0.21 * S);
        rearBulkhead.add(bFin);
    }
    rearBackFinGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.085 * S, 0], [0.16 * S, 0], [0.16 * S, 0.045 * S],
        [L.rPipe, 0.045 * S], [L.rPipe, 0.20 * S], [0.085 * S, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const portMesh = makeMesh(`bay_pipe_flange_${sideTag}`, flangeGeo, matChrome);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rearWallW * 0.5 - 0.02 * S), L.baseH + 0.82 * S, L.rearWallZ);
        rearBulkhead.add(portMesh);
    }
    flangeGeo.dispose();

    const towerLGroup = markNamedPart(makeGroup('bay_gantry_tower_l'));
    const towerRGroup = markNamedPart(makeGroup('bay_gantry_tower_r'));
    animGroup.add(towerLGroup, towerRGroup);

    const towerH = L.bridgeY - L.baseH + 0.08 * S;
    const towerFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.18 * S, 0.34 * S, L.pillarD + 0.24 * S, 0.03 * S, 2, 2.5));
    const towerColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, towerH, L.pillarD, 0.035 * S, 2, 2.55, 0.88));
    const sideRecessGeoL = makeRecessedPanel(0.10 * S, towerH * 0.62, L.pillarD * 0.64, 0.07 * S, 0.055 * S, 0.012 * S, { upAxis: '+x' });
    const sideRecessGeoR = makeRecessedPanel(0.10 * S, towerH * 0.62, L.pillarD * 0.64, 0.07 * S, 0.055 * S, 0.012 * S, { upAxis: '-x' });

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const tGroup = sgn > 0 ? towerLGroup : towerRGroup;
        const foot = makeMesh(`bay_tower_foot_${sideTag}`, towerFootGeo, matDarkSteel);
        foot.position.set(sgn * L.pillarX, L.baseH + 0.16 * S, L.pillarZ);
        const col = makeMesh(`bay_tower_column_${sideTag}`, towerColGeo, matFrame);
        col.position.set(sgn * L.pillarX, L.baseH + towerH * 0.5 + 0.04 * S, L.pillarZ);
        const sidePanel = makeMesh(`bay_tower_panel_${sideTag}`, sgn > 0 ? sideRecessGeoL : sideRecessGeoR, matDarkSteel);
        sidePanel.position.set(sgn * (L.pillarX + L.pillarW * 0.48), L.baseH + towerH * 0.52, L.pillarZ);
        tGroup.add(foot, col, sidePanel);

        makeStrutBetween(
            `bay_tower_buttress_${sideTag}`,
            [sgn * L.pillarX, L.baseH + 0.22 * S, L.rearWallZ + 0.06 * S],
            [sgn * L.pillarX, L.baseH + towerH * 0.58, L.pillarZ - L.pillarD * 0.35],
            [0.065 * S, 0.055 * S], matDarkSteel, { embed: 0.03 * S, parent: tGroup }
        );

        const cablePts = [
            [sgn * (L.rearWallW * 0.36), L.baseH + 1.65 * S, L.rearWallZ + 0.04 * S],
            [sgn * (L.pillarX - 0.16 * S), L.baseH + 1.92 * S, L.rearWallZ + 0.42 * S],
            [sgn * (L.pillarX - 0.12 * S), L.armBaseY + 0.22 * S, L.pillarZ - 0.10 * S]
        ];
        const cableGeo = makeTaperedTube(cablePts, [0.055 * S, 0.048 * S, 0.045 * S], 12, 8);
        tGroup.add(makeMesh(`bay_power_conduit_${sideTag}`, cableGeo, matRubber));
        cableGeo.dispose();
    }
    towerFootGeo.dispose();
    towerColGeo.dispose();
    sideRecessGeoL.dispose();
    sideRecessGeoR.dispose();

    const rungGeo = makeRoundedBox(0.32 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.5);
    const ladderRailX = -L.pillarX - L.pillarW * 0.54;
    for (const sz of [-0.14 * S, 0.14 * S]) {
        makeStrutBetween(
            `bay_ladder_rail_${sz > 0 ? 'f' : 'b'}`,
            [ladderRailX, L.baseH + 0.08 * S, L.pillarZ + sz],
            [ladderRailX, L.bridgeY + 0.15 * S, L.pillarZ + sz],
            0.018 * S, matChrome, { embed: 0.02 * S, parent: towerRGroup }
        );
    }
    const rungCount = Math.max(7, Math.round((L.bridgeY - L.baseH) / (0.38 * S)));
    for (let r = 0; r < rungCount; r++) {
        const rung = makeMesh(`bay_ladder_rung_${r + 1}`, rungGeo, matChrome);
        rung.rotation.y = Math.PI * 0.5;
        rung.position.set(ladderRailX, L.baseH + 0.32 * S + r * ((L.bridgeY - L.baseH - 0.36 * S) / Math.max(1, rungCount - 1)), L.pillarZ);
        towerRGroup.add(rung);
    }
    rungGeo.dispose();

    const bridgeGroup = markNamedPart(makeGroup('bay_overhead_bridge'));
    animGroup.add(bridgeGroup);
    const bridgeSpan = L.pillarX * 2 + L.pillarW + 0.28 * S;
    const bridgeBeam = markNamedPart(makeMesh('bay_bridge_girder', bakeConvexEdgeHighlight(makeRoundedBox(bridgeSpan, L.bridgeH, L.bridgeD, 0.035 * S, 2, 2.55)), matFrame));
    bridgeBeam.position.set(0, L.bridgeY, L.pillarZ);
    bridgeGroup.add(bridgeBeam);

    const bridgeSignBoard = makeMesh('bay_bridge_sign_board', makeRoundedBox(2.20 * S, 0.30 * S, 0.06 * S, 0.014 * S, 2, 2.5), matDarkSteel);
    bridgeSignBoard.position.set(0, L.bridgeY, L.pillarZ + L.bridgeD * 0.5 + 0.025 * S);
    bridgeGroup.add(bridgeSignBoard);
    mountSurfaceDecal('bay_bridge_sign_decal', bridgeSignBoard, matSignDecal, [2.06 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: bridgeGroup
    });

    const railGeo = makeRoundedBox(bridgeSpan - 0.24 * S, 0.065 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (const sz of [-0.18 * S, 0.18 * S]) {
        const rail = makeMesh(`bay_bridge_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matChrome);
        rail.position.set(0, L.bridgeY + L.bridgeH * 0.5 + 0.025 * S, L.pillarZ + sz);
        bridgeGroup.add(rail);
    }
    railGeo.dispose();

    const floodHousingGeo = makeRoundedBox(0.32 * S, 0.14 * S, 0.18 * S, 0.02 * S, 2, 2.5);
    const floodLensGeo = makeRoundedBox(0.24 * S, 0.035 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const fTag = sx > 0 ? 'l' : 'r';
        const fPod = makeMesh(`bay_floodlight_pod_${fTag}`, floodHousingGeo, matDarkSteel);
        fPod.position.set(sx * 1.15 * S, L.bridgeY - L.bridgeH * 0.5 - 0.05 * S, L.pillarZ + 0.14 * S);
        fPod.rotation.x = 0.26;
        const fLens = makeMesh(`bay_floodlight_lens_${fTag}`, floodLensGeo, matEmissive, false);
        fLens.position.set(sx * 1.15 * S, L.bridgeY - L.bridgeH * 0.5 - 0.115 * S, L.pillarZ + 0.16 * S);
        fLens.rotation.x = 0.26;
        bridgeGroup.add(fPod, fLens);
    }
    floodHousingGeo.dispose();
    floodLensGeo.dispose();

    const catwalkDeck = makeMesh('bay_rear_catwalk', makeRoundedBox(bridgeSpan - 0.50 * S, 0.06 * S, 0.42 * S, 0.014 * S, 2, 2.5), matDarkSteel);
    catwalkDeck.position.set(0, L.bridgeY - 0.10 * S, L.pillarZ - L.bridgeD * 0.5 - 0.20 * S);
    bridgeGroup.add(catwalkDeck);
    for (const px of [-1.45 * S, -0.48 * S, 0.48 * S, 1.45 * S]) {
        makeStrutBetween(
            `bay_catwalk_post_${px > 0 ? 'p' : 'n'}_${Math.round(Math.abs(px) * 100)}`,
            [px, L.bridgeY - 0.08 * S, L.pillarZ - L.bridgeD * 0.5 - 0.37 * S],
            [px, L.bridgeY + 0.42 * S, L.pillarZ - L.bridgeD * 0.5 - 0.37 * S],
            0.018 * S, matFrame, { embed: 0.02 * S, parent: bridgeGroup }
        );
    }
    makeStrutBetween(
        'bay_catwalk_handrail',
        [-1.48 * S, L.bridgeY + 0.40 * S, L.pillarZ - L.bridgeD * 0.5 - 0.37 * S],
        [1.48 * S, L.bridgeY + 0.40 * S, L.pillarZ - L.bridgeD * 0.5 - 0.37 * S],
        0.022 * S, matFrame, { embed: 0.02 * S, parent: bridgeGroup }
    );

    const antennaMast = makeMesh('bay_comms_mast', makeLatheProfile([[0, 0], [0.075 * S, 0], [0.055 * S, 0.18 * S], [0.025 * S, 0.82 * S], [0.016 * S, 0.86 * S], [0, 0.86 * S]], 10), matChrome);
    antennaMast.position.set(L.pillarX - 0.06 * S, L.bridgeY + L.bridgeH * 0.5 - 0.02 * S, L.pillarZ - 0.10 * S);
    const beaconBase = makeMesh('bay_top_beacon_base', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.10 * S, 0.07 * S], [0.08 * S, 0.10 * S], [0, 0.10 * S]], 12), matDarkSteel);
    beaconBase.position.set(L.pillarX + 0.10 * S, L.bridgeY + L.bridgeH * 0.5 - 0.01 * S, L.pillarZ + 0.10 * S);
    const topBeacon = makeMesh('bay_top_beacon_globe', new THREE.SphereGeometry(L.rBeacon, 12, 10), matEmissive, false);
    topBeacon.position.set(L.pillarX + 0.10 * S, L.bridgeY + L.bridgeH * 0.5 + 0.15 * S, L.pillarZ + 0.10 * S);
    bridgeGroup.add(antennaMast, beaconBase, topBeacon);

    const wristPivots = {};
    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const shoulderMountPos = [sgn * (L.pillarX - L.pillarW * 0.48), L.armBaseY, L.pillarZ + 0.22 * S];
        const shoulderBracket = makeMesh(`bay_arm_bracket_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.36 * S, 0.34 * S, 0.025 * S, 2, 2.5)), matDarkSteel);
        shoulderBracket.position.set(shoulderMountPos[0] + sgn * 0.04 * S, shoulderMountPos[1], shoulderMountPos[2]);
        animGroup.add(shoulderBracket);

        const shPivot = markNamedPart(mountPivotAtLocal(`arm_${sideTag}_shoulder_pivot`, animGroup, shoulderMountPos, {
            role: 'robotic_shoulder', order: 'YXZ', axes: ['y', 'x'],
            limitsDeg: { y: [-45, 45], x: [-35, 35] }
        }));
        const shYaw = -sgn * (0.42 + armPose * 0.28);
        const shPitch = -0.14 + armPose * 0.24;
        const shOff = makeOffsetGroup(shPivot, `arm_${sideTag}_shoulder_offset`, { rot: [shPitch, shYaw, 0] });

        const shHubGeo = makeLatheProfile([[0, -0.12 * S], [0.14 * S, -0.12 * S], [0.14 * S, 0.12 * S], [0, 0.12 * S]], 12);
        shHubGeo.rotateZ(Math.PI * 0.5);
        shOff.add(makeMesh(`bay_arm_sh_hub_${sideTag}`, shHubGeo, matChrome));
        shHubGeo.dispose();

        const upperBoom = makeMesh(`bay_arm_upper_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, L.upperArmLen, 0.024 * S, 2, 2.5)), matFrame);
        upperBoom.position.set(0, 0, L.upperArmLen * 0.5);
        shOff.add(upperBoom);

        const elPivot = markNamedPart(mountPivotAtLocal(`arm_${sideTag}_elbow_pivot`, shOff, [0, 0, L.upperArmLen], {
            role: 'robotic_elbow', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-85, 25] }
        }));
        const elPitch = 0.28 - armPose * 0.42;
        const elOff = makeOffsetGroup(elPivot, `arm_${sideTag}_elbow_offset`, { rot: [elPitch, 0, 0] });

        const elHubGeo = makeLatheProfile([[0, -0.10 * S], [0.115 * S, -0.10 * S], [0.115 * S, 0.10 * S], [0, 0.10 * S]], 12);
        elHubGeo.rotateZ(Math.PI * 0.5);
        elOff.add(makeMesh(`bay_arm_el_hub_${sideTag}`, elHubGeo, matChrome));
        elHubGeo.dispose();

        const foreBoom = makeMesh(`bay_arm_forearm_${sideTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, L.forearmLen, 0.02 * S, 2, 2.5)), matDarkSteel);
        foreBoom.position.set(0, 0, L.forearmLen * 0.5);
        elOff.add(foreBoom);

        buildTelescopingPiston(
            `arm_${sideTag}_hydraulic`,
            shOff, [0, 0.14 * S, L.upperArmLen * 0.34],
            elOff, [0, 0.12 * S, L.forearmLen * 0.34],
            [0.044 * S, 0.024 * S],
            { cylinder: matDarkSteel, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.85 }
        );

        const wrPivot = markNamedPart(mountPivotAtLocal(`arm_${sideTag}_wrist_pivot`, elOff, [0, 0, L.forearmLen], {
            role: 'robotic_wrist', order: 'XYZ', axes: ['z', 'x'],
            limitsDeg: { z: [-180, 180], x: [-45, 45] }
        }));
        wristPivots[sideTag] = wrPivot;

        const wristCollar = makeMesh(`bay_arm_wrist_collar_${sideTag}`, makeRoundedBox(0.15 * S, 0.15 * S, 0.12 * S, 0.02 * S, 2, 2.5), matChrome);
        wristCollar.position.set(0, 0, 0.05 * S);
        wrPivot.add(wristCollar);

        if (sgn > 0) {
            const jawGeo = makeRoundedBox(0.05 * S, 0.09 * S, 0.24 * S, 0.012 * S, 1, 2.5);
            for (const js of [-1, 1]) {
                const jaw = makeMesh(`bay_arm_clamp_jaw_${js > 0 ? 'a' : 'b'}`, jawGeo, matFrame);
                jaw.position.set(js * (0.075 * S + armPose * 0.025 * S), 0, 0.20 * S);
                jaw.rotation.y = -js * 0.14;
                wrPivot.add(jaw);
            }
            jawGeo.dispose();
        } else {
            const torchBody = makeMesh('bay_arm_welder_nozzle', makeLatheProfile([[0, 0], [0.065 * S, 0], [0.052 * S, 0.16 * S], [0.028 * S, 0.25 * S], [0, 0.25 * S]], 12), matFrame);
            torchBody.rotation.x = Math.PI * 0.5;
            torchBody.position.set(0, 0, 0.08 * S);
            const torchTip = makeMesh('bay_arm_welder_arc', new THREE.SphereGeometry(0.032 * S, 10, 8), matEmissive, false);
            torchTip.position.set(0, 0, 0.33 * S);
            wrPivot.add(torchBody, torchTip);
        }
    }

    if (hasOverheadHoist) {
        const trolleyGroup = markNamedPart(makeGroup('bay_overhead_hoist'));
        trolleyGroup.position.set(0, L.bridgeY + L.bridgeH * 0.5 + 0.16 * S, L.pillarZ);
        bridgeGroup.add(trolleyGroup);

        const trolleyChassis = makeMesh('bay_hoist_trolley', bakeConvexEdgeHighlight(makeRoundedBox(0.86 * S, 0.26 * S, 0.66 * S, 0.03 * S, 2, 2.5)), matDarkSteel);
        trolleyGroup.add(trolleyChassis);

        const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', trolleyGroup, [0, 0.04 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 6, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const drumGeo = makeLatheProfile([[0, -0.26 * S], [L.rWinch, -0.26 * S], [L.rWinch, 0.26 * S], [0, 0.26 * S]], 16);
        drumGeo.rotateZ(Math.PI * 0.5);
        gearPivot.add(makeMesh('bay_hoist_winch_drum', drumGeo, matWinch));
        drumGeo.dispose();

        const hoistGearGeo = makeBeveledExtrude(makeCogPoints(12, L.rWinch + 0.055 * S, L.rWinch - 0.01 * S, 0.46), 0.06 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 });
        const hoistGear = makeMesh('bay_hoist_spur_gear', hoistGearGeo, matWinch);
        hoistGear.position.set(0.32 * S, 0, 0);
        gearPivot.add(hoistGear);
        hoistGearGeo.dispose();

        const spreaderY = -(L.bridgeH + 0.96 * S);
        for (const sx of [-0.20 * S, 0.20 * S]) {
            makeStrutBetween(
                `bay_hoist_cable_${sx > 0 ? 'l' : 'r'}`,
                [sx, -0.08 * S, 0],
                [sx, spreaderY + 0.08 * S, 0],
                0.016 * S, matChrome, { embed: 0.02 * S, parent: trolleyGroup }
            );
        }
        const spreader = makeMesh('bay_hoist_spreader_bar', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.14 * S, 0.22 * S, 0.02 * S, 2, 2.5)), matFrame);
        spreader.position.set(0, spreaderY, 0);
        trolleyGroup.add(spreader);

        const hookPts = [[0, spreaderY - 0.04 * S, 0], [0, spreaderY - 0.22 * S, 0], [0.09 * S, spreaderY - 0.34 * S, 0], [0, spreaderY - 0.44 * S, 0], [-0.11 * S, spreaderY - 0.36 * S, 0]];
        const hookGeo = makeTaperedTube(hookPts, [0.036 * S, 0.034 * S, 0.030 * S, 0.026 * S, 0.016 * S], 14, 8);
        trolleyGroup.add(makeMesh('bay_hoist_hook', hookGeo, matChrome));
        hookGeo.dispose();
    }

    const consoleGroup = markNamedPart(makeGroup('bay_telemetry_console'));
    consoleGroup.position.set(L.consoleX, L.baseH + 0.03 * S, L.consoleZ);
    consoleGroup.rotation.y = -0.52;
    animGroup.add(consoleGroup);

    const consolePedestal = makeMesh('bay_console_pedestal', bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.96 * S, 0.44 * S, 0.03 * S, 2, 2.5, 0.86)), matDarkSteel);
    consolePedestal.position.set(0, 0.48 * S, 0);
    consoleGroup.add(consolePedestal);

    const consoleHead = makeMesh('bay_console_screen_frame', makeRecessedPanel(0.76 * S, 0.48 * S, 0.14 * S, 0.055 * S, 0.045 * S, 0.014 * S, { upAxis: '+z' }), matFrame);
    consoleHead.position.set(0, 1.14 * S, -0.02 * S);
    consoleHead.rotation.x = -0.34;
    consoleGroup.add(consoleHead);

    mountSurfaceDecal('bay_console_hud_screen', consoleHead, matHudDecal, [0.62 * S, 0.35 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.04 * S, surfaceOffset: 0.004 * S, parent: consoleGroup
    });

    const screenGlass = makeMesh('bay_console_glass', makeRoundedBox(0.64 * S, 0.36 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(0, 1.14 * S, 0.042 * S);
    screenGlass.rotation.x = -0.34;
    consoleGroup.add(screenGlass);

    const tankGroup = markNamedPart(makeGroup('bay_coolant_tank_unit'));
    tankGroup.position.set(L.tankX, L.baseH + 0.03 * S, L.tankZ);
    animGroup.add(tankGroup);

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank, 0], [L.rTank, 1.24 * S],
        [L.rTank * 0.82, 1.44 * S], [L.rTank * 0.35, 1.54 * S], [0, 1.54 * S]
    ], 16);
    const tankBody = makeMesh('bay_coolant_vessel', tankGeo, matTank);
    tankGroup.add(tankBody);
    tankGeo.dispose();

    const dialGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0, 0.05 * S]], 14);
    dialGeo.rotateX(Math.PI * 0.5);
    const tankDial = makeMesh('bay_tank_pressure_dial', dialGeo, matChrome);
    tankDial.position.set(0, 0.92 * S, L.rTank + 0.01 * S);
    tankGroup.add(tankDial);
    dialGeo.dispose();

    mountSurfaceDecal('bay_tank_pressure_gauge', tankDial, matGaugeDecal, [0.18 * S, 0.18 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: tankGroup
    });

    const tankPipePts = [
        [0, 1.48 * S, 0],
        [0.18 * S, 1.62 * S, -0.06 * S],
        [0.42 * S, 1.28 * S, -0.20 * S]
    ];
    const tankPipeGeo = makeTaperedTube(tankPipePts, [0.042 * S, 0.042 * S, 0.042 * S], 10, 8);
    tankGroup.add(makeMesh('bay_coolant_feed_pipe', tankPipeGeo, matChrome));
    tankPipeGeo.dispose();

    addSocket('port_a', animGroup, [-(L.rearWallW * 0.5 + 0.18 * S), L.baseH + 0.82 * S, L.rearWallZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rearWallW * 0.5 + 0.18 * S, L.baseH + 0.82 * S, L.rearWallZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', wristPivots.l, [0, 0, 0.30 * S], [0, 0, 0], { accepts: ['tool', 'vfx_muzzle'] });
    addSocket('claw_tip_r', wristPivots.r, [0, 0, 0.34 * S], [0, 0, 0], { accepts: ['tool', 'vfx_muzzle'] });
    addSocket('vfx_origin', rotorPivot, [0, L.turntableH + 0.02 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(baseSlab, { name: 'col_bay_deck', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerLGroup, { name: 'col_tower_l', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(towerRGroup, { name: 'col_tower_r', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(bridgeGroup, { name: 'col_bridge_top', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rearBulkhead, { name: 'col_rear_bulkhead', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(consoleGroup, { name: 'col_console', type: 'box', parentNode: animGroup, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}