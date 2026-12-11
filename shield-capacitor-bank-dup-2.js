// Asset: shield_capacitor_bank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only

export const meta = {
    id: 'shield_capacitor_bank',
    name: 'Shield Capacitor Bank',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'energy_core'],
    sceneTags: ['shield', 'capacitor', 'bank', 'space', 'sci-fi', 'power', 'generator', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'tactical_slate', 'hazard_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cellCount: { type: 'number', group: 'proportion', default: 4, min: 2, max: 6, step: 2 },
        hasEmitterCoil: { type: 'boolean', group: 'structure', default: true },
        hasSideConduit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital 4-Cell Bank',
            values: { colorway: 'orbital_white', accentColor: '', cellCount: 4, hasEmitterCoil: true, hasSideConduit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Cell Module',
            values: { colorway: 'tactical_slate', accentColor: '', cellCount: 2, hasEmitterCoil: false, hasSideConduit: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Cell Overdrive',
            values: { colorway: 'hazard_amber', accentColor: '', cellCount: 6, hasEmitterCoil: true, hasSideConduit: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Active Shield Grid',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', cellCount: 4, hasEmitterCoil: true, hasSideConduit: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile 6-Cell Rack',
            values: { colorway: 'tactical_slate', accentColor: '#FF9E2C', cellCount: 6, hasEmitterCoil: false, hasSideConduit: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['plasma_reactor_core', 'orbital_sensor_array', 'cryo_coolant_manifold', 'airlock_power_relay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'hazard_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cellCount = clampInt(options.cellCount, 2, 6, 4);
    const hasEmitterCoil = options.hasEmitterCoil !== undefined ? Boolean(options.hasEmitterCoil) : true;
    const hasSideConduit = options.hasSideConduit !== undefined ? Boolean(options.hasSideConduit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, cellCount, hasEmitterCoil, hasSideConduit, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { primary: '#DCE4EC', frame: '#343C47', metal: '#D4A24C', steel: '#B8C4D0', base: '#242933', hazard: '#E5A93B', glow: '#00E5FF' },
        tactical_slate: { primary: '#4D5866', frame: '#252B34', metal: '#B8C4D0', steel: '#8B98A8', base: '#1D2129', hazard: '#D9534F', glow: '#3FB950' },
        hazard_amber: { primary: '#D89428', frame: '#2E343E', metal: '#D4A24C', steel: '#B8C4D0', base: '#20242C', hazard: '#2B3038', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const cellPitch = 0.34 * S;
    const bankInnerW = cellCount * cellPitch + 0.16 * S;
    const baseH = 0.18 * S;
    const chassisH = 0.36 * S;
    const cellBaseY = baseH + chassisH;
    const cellH = 0.74 * S;
    const topDeckY = cellBaseY + cellH;
    const topDeckH = 0.14 * S;

    const L = strictLayout({
        S,
        cellCount,
        cellPitch,
        bankInnerW,
        baseW: bankInnerW + 0.38 * S,
        baseH,
        baseD: 1.04 * S,
        chassisW: bankInnerW + 0.16 * S,
        chassisH,
        chassisD: 0.82 * S,
        cellBaseY,
        cellH,
        rCell: 0.112 * S,
        topDeckY,
        topDeckH,
        topDeckD: 0.64 * S,
        axleY: baseH + chassisH * 0.50,
        portZ: -0.14 * S,
        rFlywheel: 0.125 * S,
        rGauge: 0.085 * S,
        rotorY: topDeckY + topDeckH + 0.20 * S,
        rRotor: 0.34 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matArmor = makeMat('mat_cap_armor', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.08, hdrMetalness: 0.20,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_cap_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBusbar = makeMat('mat_cap_busbar', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_cap_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matFlywheel = makeMat('mat_cap_flywheel', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matRotor = makeMat('mat_cap_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_cap_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matHazard = makeMat('mat_cap_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.52, metalness: 0.10
    });
    const matGlass = makeMat('mat_cap_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide, transparentLayer: 'outer'
    });
    const matCoreGlow = makeMat('mat_cap_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cap_armor) matByName.mat_cap_armor.color.set(p.primary);
        if (matByName.mat_cap_frame) matByName.mat_cap_frame.color.set(p.frame);
        if (matByName.mat_cap_busbar) matByName.mat_cap_busbar.color.set(p.metal);
        if (matByName.mat_cap_steel) matByName.mat_cap_steel.color.set(p.steel);
        if (matByName.mat_cap_flywheel) matByName.mat_cap_flywheel.color.set(p.metal);
        if (matByName.mat_cap_rotor) matByName.mat_cap_rotor.color.set(p.metal);
        if (matByName.mat_cap_base) matByName.mat_cap_base.color.set(p.base);
        if (matByName.mat_cap_hazard) matByName.mat_cap_hazard.color.set(p.hazard);
        if (matByName.mat_cap_core) {
            matByName.mat_cap_core.color.set(g);
            setDayEmissive(matByName.mat_cap_core, g, 0.42);
            setNightEmissive(matByName.mat_cap_core, g, 1.65);
        }
    });

    // 1. Grounded Heavy Industrial Plinth
    const baseSlab = markNamedPart(makeMesh(
        'cap_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, L.smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const bumperGeo = makeRoundedBox(L.baseW * 0.78, 0.055 * S, 0.045 * S, 0.012 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const bumper = makeMesh(`cap_plinth_bumper_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matHazard);
        bumper.position.set(0, L.baseH * 0.52, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(bumper);
    }
    bumperGeo.dispose();

    const anchorPadGeo = makeRoundedBox(0.16 * S, 0.036 * S, 0.16 * S, 0.012 * S, 1, 2.5);
    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.026 * S], [0.024 * S, 0.034 * S], [0, 0.034 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ax = sx * (L.baseW * 0.5 - 0.10 * S);
            const az = sz * (L.baseD * 0.5 - 0.10 * S);
            const pad = makeMesh(`cap_anchor_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorPadGeo, matFrame);
            pad.position.set(ax, L.baseH + 0.014 * S, az);
            const bolt = makeMesh(`cap_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSteel);
            bolt.position.set(ax, L.baseH + 0.028 * S, az);
            animGroup.add(pad, bolt);
        }
    }
    anchorPadGeo.dispose();
    anchorBoltGeo.dispose();

    // 2. Lower Armored Power Chassis & Front/Back Instrumentation
    const chassis = markNamedPart(makeMesh(
        'cap_main_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.038 * S, 2, L.smooth, 0.96)),
        matArmor
    ));
    chassis.position.set(0, L.baseH + L.chassisH * 0.5 - 0.01 * S, 0);
    animGroup.add(chassis);

    const chassisBelt = makeMesh(
        'cap_chassis_waist_band',
        makeRoundedBox(L.chassisW + 0.024 * S, 0.055 * S, L.chassisD + 0.024 * S, 0.014 * S, 1, 2.5),
        matFrame
    );
    chassisBelt.position.set(0, L.baseH + 0.05 * S, 0);
    animGroup.add(chassisBelt);

    const consoleW = Math.min(0.46 * S, L.chassisW * 0.44);
    const consoleFrame = markNamedPart(makeMesh(
        'cap_telemetry_bay',
        makeRecessedPanel(consoleW, 0.22 * S, 0.055 * S, 0.026 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    ));
    consoleFrame.position.set(0, L.axleY + 0.01 * S, L.chassisD * 0.5 + 0.018 * S);
    animGroup.add(consoleFrame);

    const matScreen = makeCanvasDecal('mat_cap_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E3A54';
        ctx2d.lineWidth = 3;
        for (let gx = 40; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        for (let i = 0; i <= 24; i++) {
            const x = 24 + (i / 24) * (w - 48);
            const y = h * 0.56 + Math.sin(i * 0.85) * 34 * Math.sin((i / 24) * Math.PI);
            if (i === 0) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SHIELD BANK // 98.4%', 26, 52, w - 52);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('FLUX NOMINAL', 26, h - 26, w - 52);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('cap_screen_decal', consoleFrame, matScreen, [consoleW - 0.06 * S, 0.16 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Left Front: Analog Kilovolt Dial Gauge (circular clipCircle decal on lathe bezel)
    const gaugeX = -(L.chassisW * 0.5 - 0.16 * S);
    const gaugeHousingGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.048 * S], [L.rGauge * 0.88, 0.056 * S], [0, 0.056 * S]], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = makeMesh('cap_kv_gauge_housing', gaugeHousingGeo, matFrame);
    gaugeHousing.position.set(gaugeX, L.axleY + 0.01 * S, L.chassisD * 0.5 - 0.01 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matDial = makeCanvasDecal('mat_cap_kv_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 2.1); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', w * 0.5, h * 0.80, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('cap_kv_dial_decal', gaugeHousing, matDial, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Right Front: Active Z-Axis Induction Cooling Flywheel (always active rotary pivot)
    const flywheelX = L.chassisW * 0.5 - 0.18 * S;
    const shroudGeo = new THREE.TorusGeometry(L.rFlywheel + 0.018 * S, 0.022 * S, 8, 18);
    const shroud = makeMesh('cap_flywheel_shroud', shroudGeo, matFrame);
    shroud.position.set(flywheelX, L.axleY + 0.01 * S, L.chassisD * 0.5 + 0.022 * S);
    animGroup.add(shroud);
    shroudGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [flywheelX, L.axleY + 0.01 * S, L.chassisD * 0.5 + 0.036 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rFlywheel, L.rFlywheel * 0.74, 0.48), 0.048 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('cap_induction_flywheel', cogGeo, matFlywheel)));
    cogGeo.dispose();
    const flyHubGeo = makeLatheProfile([[0, -0.036 * S], [0.048 * S, -0.036 * S], [0.048 * S, 0.036 * S], [0, 0.036 * S]], 12);
    flyHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('cap_flywheel_hub', flyHubGeo, matSteel));
    flyHubGeo.dispose();

    // Back-3/4 Polish: Twin Radiator Heatsink Stacks + Rear Service Hatch Decal
    const finGeo = makeRoundedBox(Math.min(0.28 * S, L.chassisW * 0.24), 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const fx = sx * (L.chassisW * 0.5 - 0.20 * S);
        for (let f = 0; f < 4; f++) {
            const fin = makeMesh(`cap_rear_fin_${sx > 0 ? 'l' : 'r'}_${f + 1}`, finGeo, matFrame);
            fin.position.set(fx, L.baseH + 0.09 * S + f * 0.062 * S, -(L.chassisD * 0.5 + 0.02 * S));
            animGroup.add(fin);
        }
    }
    finGeo.dispose();

    const rearHatch = makeMesh('cap_rear_hatch', makeRoundedBox(0.32 * S, 0.22 * S, 0.036 * S, 0.01 * S, 1, 2.5), matFrame);
    rearHatch.position.set(0, L.axleY + 0.01 * S, -(L.chassisD * 0.5 + 0.012 * S));
    animGroup.add(rearHatch);

    const matHazardDecal = makeCanvasDecal('mat_cap_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242A34';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i + 20 - 36, 36); ctx2d.lineTo(i - 36, 36);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HV-400kV', w * 0.5, h * 0.62, w - 40);
        ctx2d.fillStyle = '#E5A93B';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('DISCHARGE BEFORE SERVICE', w * 0.5, h * 0.84, w - 32);
    }, { width: 512, height: 256, transparent: false });
    mountSurfaceDecal('cap_rear_warning_decal', rearHatch, matHazardDecal, [0.26 * S, 0.14 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side Flanged Pipe Ports (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0.036 * S], [0.095 * S, 0.036 * S],
        [0.095 * S, 0.13 * S], [0.118 * S, 0.13 * S], [0.118 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`cap_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.chassisW * 0.5 - 0.02 * S), L.axleY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 3. High-Voltage Capacitor Cell Bank (2 / 4 / 6 cells) + Energy Core Pivot
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cellBaseY + L.cellH * 0.5, 0.02 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const capBotGeo = makeLatheProfile([
        [0, 0], [L.rCell * 1.12, 0], [L.rCell * 1.12, 0.055 * S], [L.rCell * 0.96, 0.08 * S],
        [L.rCell * 0.96, 0.11 * S], [0, 0.11 * S]
    ], 16);
    const coreGeo = makeLatheProfile([
        [0, -L.cellH * 0.38], [L.rCell * 0.46, -L.cellH * 0.38], [L.rCell * 0.54, -L.cellH * 0.18],
        [L.rCell * 0.42, 0], [L.rCell * 0.54, L.cellH * 0.18], [L.rCell * 0.46, L.cellH * 0.38], [0, L.cellH * 0.38]
    ], 14);
    const glassGeo = makeLatheProfile([
        [0, 0.08 * S], [L.rCell * 0.86, 0.08 * S], [L.rCell * 0.88, L.cellH * 0.5],
        [L.rCell * 0.86, L.cellH - 0.08 * S], [0, L.cellH - 0.08 * S]
    ], 16);
    const ringGeo = new THREE.TorusGeometry(L.rCell * 0.94, 0.016 * S, 8, 18);
    ringGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < L.cellCount; i++) {
        const cx = (i - (L.cellCount - 1) * 0.5) * L.cellPitch;
        const cz = 0.02 * S;

        const botCap = makeMesh(`cap_cell_bot_${i + 1}`, capBotGeo, matBusbar);
        botCap.position.set(cx, L.cellBaseY - 0.02 * S, cz);
        const topCap = makeMesh(`cap_cell_top_${i + 1}`, capBotGeo, matBusbar);
        topCap.rotation.x = Math.PI;
        topCap.position.set(cx, L.topDeckY + 0.02 * S, cz);

        const core = makeMesh(`cap_cell_core_${i + 1}`, coreGeo, matCoreGlow, false);
        core.position.set(cx, 0, 0);
        corePivot.add(core);

        const glass = makeMesh(`cap_cell_glass_${i + 1}`, glassGeo, matGlass, false);
        glass.position.set(cx, L.cellBaseY, cz);

        const ringLo = makeMesh(`cap_cell_ring_lo_${i + 1}`, ringGeo, matSteel);
        ringLo.position.set(cx, L.cellBaseY + L.cellH * 0.34, cz);
        const ringHi = makeMesh(`cap_cell_ring_hi_${i + 1}`, ringGeo, matSteel);
        ringHi.position.set(cx, L.cellBaseY + L.cellH * 0.66, cz);

        animGroup.add(botCap, topCap, glass, ringLo, ringHi);
    }
    capBotGeo.dispose();
    coreGeo.dispose();
    glassGeo.dispose();
    ringGeo.dispose();

    // Structural End Pylons & Cross-Braces (left/right frames anchoring top deck)
    const pylonX = L.bankInnerW * 0.5 + 0.01 * S;
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.cellH + 0.08 * S, 0.54 * S, 0.022 * S, 2, L.smooth));
    for (const sgn of [-1, 1]) {
        const px = sgn * pylonX;
        const pylon = markNamedPart(makeMesh(`cap_end_pylon_${sgn > 0 ? 'l' : 'r'}`, pylonGeo, matFrame));
        pylon.position.set(px, L.cellBaseY + L.cellH * 0.5, 0.02 * S);
        animGroup.add(pylon);

        makeStrutBetween(
            `cap_pylon_brace_f_${sgn > 0 ? 'l' : 'r'}`,
            [px - sgn * 0.04 * S, L.cellBaseY - 0.01 * S, 0.24 * S],
            [px - sgn * 0.04 * S, L.topDeckY + 0.01 * S, -0.20 * S],
            0.022 * S, matSteel, { embed: 0.02 * S, parent: animGroup }
        );
    }
    pylonGeo.dispose();

    // 4. Upper High-Voltage Collector Bridge & Top-Down Busbar Detail
    const topDeck = markNamedPart(makeMesh(
        'cap_top_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bankInnerW + 0.14 * S, L.topDeckH, L.topDeckD, 0.03 * S, 2, L.smooth)),
        matArmor
    ));
    topDeck.position.set(0, L.topDeckY + L.topDeckH * 0.5, 0.02 * S);
    animGroup.add(topDeck);

    const railGeo = makeRoundedBox(L.bankInnerW - 0.04 * S, 0.036 * S, 0.044 * S, 0.01 * S, 1, 2.5);
    const collarGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.068 * S, 0.01 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rz = 0.02 * S + sz * 0.18 * S;
        const rail = makeMesh(`cap_top_busbar_${sz > 0 ? 'f' : 'b'}`, railGeo, matBusbar);
        rail.position.set(0, L.topDeckY + L.topDeckH + 0.016 * S, rz);
        animGroup.add(rail);
        for (const cx of [-(L.bankInnerW * 0.36), 0, L.bankInnerW * 0.36]) {
            const collar = makeMesh(`cap_busbar_collar_${sz > 0 ? 'f' : 'b'}_${cx >= 0 ? (cx === 0 ? 'c' : 'l') : 'r'}`, collarGeo, matFrame);
            collar.position.set(cx, L.topDeckY + L.topDeckH + 0.02 * S, rz);
            animGroup.add(collar);
        }
    }
    railGeo.dispose();
    collarGeo.dispose();

    const lugGeo = new THREE.TorusGeometry(0.046 * S, 0.014 * S, 8, 14, Math.PI);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const lug = makeMesh(`cap_lift_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lugGeo, matSteel);
            lug.position.set(sx * (L.bankInnerW * 0.5 + 0.01 * S), L.topDeckY + L.topDeckH - 0.006 * S, 0.02 * S + sz * 0.22 * S);
            animGroup.add(lug);
        }
    }
    lugGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.046 * S, 0.036 * S], [0, 0.036 * S]], 10);
    const beaconBase = makeMesh('cap_status_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(L.bankInnerW * 0.38, L.topDeckY + L.topDeckH - 0.008 * S, 0.22 * S);
    const beaconDome = makeMesh('cap_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matCoreGlow, false);
    beaconDome.position.set(L.bankInnerW * 0.38, L.topDeckY + L.topDeckH + 0.04 * S, 0.22 * S);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // 5. Optional Rotary Shield Harmonizer Coil (structure knob: hasEmitterCoil)
    let rotorPivot = null;
    if (hasEmitterCoil) {
        const statorGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.20 * S, 0.05 * S], [0.14 * S, 0.09 * S],
            [0.12 * S, 0.19 * S], [0, 0.19 * S]
        ], 16);
        const stator = markNamedPart(makeMesh('cap_harmonizer_stator', statorGeo, matFrame));
        stator.position.set(0, L.topDeckY + L.topDeckH - 0.01 * S, 0.02 * S);
        animGroup.add(stator);
        statorGeo.dispose();

        rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0.02 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const hubGeo = makeLatheProfile([
            [0, -0.05 * S], [0.13 * S, -0.05 * S], [0.15 * S, 0], [0.12 * S, 0.07 * S],
            [0.075 * S, 0.11 * S], [0.055 * S, 0.22 * S], [0.08 * S, 0.27 * S], [0.055 * S, 0.32 * S], [0, 0.34 * S]
        ], 16);
        rotorPivot.add(markNamedPart(makeMesh('cap_harmonizer_hub', hubGeo, matRotor)));
        hubGeo.dispose();

        const haloRingGeo = new THREE.TorusGeometry(L.rRotor, 0.026 * S, 10, 24);
        haloRingGeo.rotateX(Math.PI * 0.5);
        rotorPivot.add(markNamedPart(makeMesh('cap_harmonizer_ring', haloRingGeo, matRotor)));
        haloRingGeo.dispose();

        const shoeGeo = makeRoundedBox(0.085 * S, 0.072 * S, 0.11 * S, 0.016 * S, 1, 2.5);
        const emitterTipGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2;
            const sx = Math.cos(ang) * L.rRotor;
            const sz = Math.sin(ang) * L.rRotor;
            makeStrutBetween(
                `cap_rotor_spoke_${k + 1}`,
                [0, 0, 0],
                [sx, 0, sz],
                0.024 * S, matSteel, { embed: 0.02 * S, parent: rotorPivot }
            );
            const shoe = makeMesh(`cap_rotor_shoe_${k + 1}`, shoeGeo, matFrame);
            shoe.position.set(sx, 0, sz);
            shoe.rotation.y = -ang;
            const tip = makeMesh(`cap_rotor_tip_${k + 1}`, emitterTipGeo, matCoreGlow, false);
            tip.position.set(Math.cos(ang) * (L.rRotor + 0.048 * S), 0, Math.sin(ang) * (L.rRotor + 0.048 * S));
            rotorPivot.add(shoe, tip);
        }
        shoeGeo.dispose();
        emitterTipGeo.dispose();

        const finial = makeMesh('cap_spire_finial', new THREE.SphereGeometry(0.052 * S, 12, 10), matCoreGlow, false);
        finial.position.set(0, 0.36 * S, 0);
        rotorPivot.add(finial);
    }

    // 6. Asymmetric Macro Focal Accent: Side Breaker Box & Curved HV Conduit (structure knob: hasSideConduit)
    if (hasSideConduit) {
        const bx = -(L.chassisW * 0.5 + 0.075 * S);
        const bz = 0.16 * S;
        const breakerBox = markNamedPart(makeMesh(
            'cap_side_breaker_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, 0.22 * S, 0.022 * S, 2, L.smooth)),
            matFrame
        ));
        breakerBox.position.set(bx, L.baseH + 0.24 * S, bz);
        animGroup.add(breakerBox);

        makeStrutBetween(
            'cap_breaker_lever_arm',
            [bx - 0.06 * S, L.baseH + 0.24 * S, bz + 0.02 * S],
            [bx - 0.14 * S, L.baseH + 0.34 * S, bz + 0.08 * S],
            0.014 * S, matSteel, { embed: 0.015 * S, parent: animGroup }
        );
        const handleGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.095 * S, 0.01 * S, 1, 2.5);
        const handle = makeMesh('cap_breaker_handle', handleGeo, matHazard);
        handle.position.set(bx - 0.14 * S, L.baseH + 0.34 * S, bz + 0.08 * S);
        animGroup.add(handle);
        handleGeo.dispose();

        const conduitPts = [
            [bx, L.baseH + 0.36 * S, bz],
            [bx - 0.08 * S, L.cellBaseY + L.cellH * 0.28, bz - 0.02 * S],
            [bx - 0.07 * S, L.cellBaseY + L.cellH * 0.72, 0.08 * S],
            [-(pylonX + 0.02 * S), L.topDeckY + L.topDeckH * 0.5, 0.04 * S]
        ];
        const conduitGeo = makeTaperedTube(conduitPts, [0.034 * S, 0.032 * S, 0.032 * S, 0.034 * S], 18, 10, { capEnds: true });
        animGroup.add(markNamedPart(makeMesh('cap_hv_conduit_hose', conduitGeo, matBase)));
        conduitGeo.dispose();
    }

    // 7. Standard Sockets & Colliders
    addSocket('port_a', animGroup, [-(L.chassisW * 0.5 + 0.14 * S), L.axleY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.chassisW * 0.5 + 0.14 * S, L.axleY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', rotorPivot || animGroup, rotorPivot ? [0, 0.40 * S, 0] : [0, L.topDeckY + L.topDeckH + 0.06 * S, 0.02 * S], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_capacitor_bank_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    if (rotorPivot) {
        addAutoCollider(rotorPivot, { name: 'col_harmonizer_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });
    }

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