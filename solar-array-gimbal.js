// Asset: solar_array_gimbal | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Dual-axis precision solar tracking gimbal with slew gear, telescoping elevation actuator, and modular PV array.

export const meta = {
    id: 'solar_array_gimbal',
    name: 'Solar Array Gimbal',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'solar_tracker', 'pipe_ports'],
    sceneTags: ['solar', 'gimbal', 'panel', 'tracker', 'green_energy', 'machinery', 'industrial', 'aerospace'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'solar_clean', options: ['solar_clean', 'orbital_gold', 'industrial_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelCols: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasSensorMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Clean 3-Bay', values: { colorway: 'solar_clean', accentColor: '', panelCols: 3, hasSensorMast: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Bay Tracker', values: { colorway: 'industrial_slate', accentColor: '', panelCols: 2, hasSensorMast: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Orbital 4-Bay Array', values: { colorway: 'orbital_gold', accentColor: '', panelCols: 4, hasSensorMast: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'solar_clean', accentColor: '#00E5FF', panelCols: 3, hasSensorMast: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Low-Profile Wide Array', values: { colorway: 'orbital_gold', accentColor: '#FF9E2C', panelCols: 4, hasSensorMast: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['vertical_wind_turbine', 'battery_storage_bank', 'geothermal_heat_exchanger', 'substation_power_inverter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        buildTelescopingPiston, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['solar_clean', 'orbital_gold', 'industrial_slate'], 'solar_clean');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelCols = clampInt(options.panelCols, 2, 4, 3);
    const hasSensorMast = options.hasSensorMast !== undefined ? Boolean(options.hasSensorMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, panelCols, hasSensorMast, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        solar_clean: { housing: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', gear: '#D4A24C', base: '#4E555E', cell: '#1A3A6E', glow: '#00E5FF' },
        orbital_gold: { housing: '#EEF2F6', frame: '#2E3440', metal: '#D4A24C', gear: '#E0B45A', base: '#3C424B', cell: '#162F5C', glow: '#FF9E2C' },
        industrial_slate: { housing: '#525C68', frame: '#2B313A', metal: '#A8B6C4', gear: '#C89642', base: '#343942', cell: '#1D3557', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.solar_clean;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        panelCols,
        hasSensorMast,
        baseW: 1.28 * S,
        baseH: 0.16 * S,
        baseD: 1.28 * S,
        pedH: 0.72 * S,
        rPedestal: 0.34 * S,
        slewY: 0.90 * S,
        rSlew: 0.38 * S,
        yokeHalfW: 0.44 * S,
        yokeH: 0.64 * S,
        rTrunnion: 0.095 * S,
        arrayW: (0.64 * panelCols + 0.18) * S,
        arrayD: 1.32 * S,
        arrayThick: 0.085 * S,
        rDial: 0.11 * S,
        rDome: 0.075 * S
    });

    const matBase = makeMat('mat_solar_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matHousing = makeMat('mat_solar_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.20, hdrMetalness: 0.44, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_solar_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.44, hdrMetalness: 0.72
    });
    const matMetal = makeMat('mat_solar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_solar_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matCellBacking = makeMat('mat_solar_cell_back', 'secondary_trim', {
        color: pal.cell, roughness: 0.14, metalness: 0.32, clearcoat: 0.75, clearcoatRoughness: 0.12
    });
    const matGlass = makeMat('mat_solar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_solar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_solar_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? glowHex : '#8B949E';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.38, h * 0.5 + Math.sin(ang) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kW', w * 0.5, h * 0.76, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });

    const matCellDecal = makeCanvasDecal('mat_solar_pv_cells', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cell;
        ctx2d.fillRect(0, 0, w, h);
        const rows = 6;
        const cols = 3;
        const pad = 10;
        const cellW = (w - pad * (cols + 1)) / cols;
        const cellH = (h - pad * (rows + 1)) / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x = pad + c * (cellW + pad);
                const y = pad + r * (cellH + pad);
                ctx2d.fillStyle = '#102A54';
                ctx2d.fillRect(x, y, cellW, cellH);
                ctx2d.strokeStyle = '#6AA3E0';
                ctx2d.lineWidth = 2;
                ctx2d.strokeRect(x + 2, y + 2, cellW - 4, cellH - 4);
                ctx2d.fillStyle = '#B8D4F0';
                ctx2d.fillRect(x + cellW * 0.32, y + 2, 2, cellH - 4);
                ctx2d.fillRect(x + cellW * 0.68, y + 2, 2, cellH - 4);
            }
        }
    }, { width: 512, height: 512, roughness: 0.14, metalness: 0.30 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.solar_clean;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_solar_housing) matByName.mat_solar_housing.color.set(p.housing);
        if (matByName.mat_solar_frame) matByName.mat_solar_frame.color.set(p.frame);
        if (matByName.mat_solar_metal) matByName.mat_solar_metal.color.set(p.metal);
        if (matByName.mat_solar_gear) matByName.mat_solar_gear.color.set(p.gear);
        if (matByName.mat_solar_base) matByName.mat_solar_base.color.set(p.base);
        if (matByName.mat_solar_cell_back) matByName.mat_solar_cell_back.color.set(p.cell);
        if (matByName.mat_solar_beacon) {
            matByName.mat_solar_beacon.color.set(g);
            setDayEmissive(matByName.mat_solar_beacon, g, 0.30);
            setNightEmissive(matByName.mat_solar_beacon, g, 1.55);
        }
        if (matByName.mat_solar_gauge) {
            setDayEmissive(matByName.mat_solar_gauge, g, 0.22);
            setNightEmissive(matByName.mat_solar_gauge, g, 1.15);
        }
    });

    // --- 1. Static Foundation Plinth & Pedestal (animGroup) ---
    const basePlinth = markNamedPart(makeMesh(
        'solar_foundation_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.45)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const anchorPadGeo = makeRoundedBox(0.24 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.032 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`solar_anchor_pad_${tag}`, anchorPadGeo, matFrame);
            pad.position.set(sx * L.baseW * 0.38, L.baseH + 0.016 * S, sz * L.baseD * 0.38);
            const bolt = makeMesh(`solar_anchor_bolt_${tag}`, boltGeo, matMetal);
            bolt.position.set(sx * L.baseW * 0.38, L.baseH + 0.032 * S, sz * L.baseD * 0.38);
            animGroup.add(pad, bolt);
        }
    }
    anchorPadGeo.dispose();
    boltGeo.dispose();

    const pedGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.18, 0],
        [L.rPedestal * 1.18, 0.09 * S],
        [L.rPedestal * 0.96, 0.16 * S],
        [L.rPedestal * 0.88, L.pedH - 0.10 * S],
        [L.rPedestal * 1.05, L.pedH - 0.05 * S],
        [L.rPedestal * 1.05, L.pedH],
        [0, L.pedH]
    ], 18);
    const pedestalCol = markNamedPart(makeMesh('solar_pedestal_column', bakeConvexEdgeHighlight(pedGeo), matHousing));
    pedestalCol.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(pedestalCol);
    pedGeo.dispose();

    // Front Telemetry Control Box & Circular Output Gauge (low on pedestal, clear of slew sweep)
    const ctrlBox = markNamedPart(makeMesh(
        'solar_control_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.40 * S, 0.24 * S, 0.022 * S, 2, 2.5)),
        matFrame
    ));
    ctrlBox.position.set(0, L.baseH + 0.28 * S, L.rPedestal * 0.86);
    animGroup.add(ctrlBox);

    const dialHousingGeo = makeLatheProfile([
        [0, 0], [L.rDial * 1.12, 0], [L.rDial * 1.12, 0.036 * S], [L.rDial * 0.98, 0.044 * S], [0, 0.044 * S]
    ], 16);
    dialHousingGeo.rotateX(Math.PI * 0.5);
    const dialHousing = makeMesh('solar_gauge_bezel', dialHousingGeo, matMetal);
    dialHousing.position.set(-0.07 * S, L.baseH + 0.32 * S, L.rPedestal * 0.86 + 0.11 * S);
    animGroup.add(dialHousing);
    dialHousingGeo.dispose();

    mountSurfaceDecal('solar_output_gauge', dialHousing, matGauge, [L.rDial * 1.75, L.rDial * 1.75], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const ledBar = makeMesh('solar_cabinet_led', makeRoundedBox(0.035 * S, 0.14 * S, 0.022 * S, 0.008 * S, 1, 2.4), matGlow, false);
    ledBar.position.set(0.12 * S, L.baseH + 0.32 * S, L.rPedestal * 0.86 + 0.12 * S);
    animGroup.add(ledBar);

    // Rear Pedestal Cooling Fins (back_34 detail)
    const finGeo = makeRoundedBox(0.38 * S, 0.026 * S, 0.12 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`solar_rear_heatsink_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.16 * S + f * 0.095 * S, -L.rPedestal * 0.92);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Side Conduit Flanges for port_a & port_b (low on pedestal)
    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0], [0.125 * S, 0], [0.125 * S, 0.038 * S], [0.095 * S, 0.038 * S], [0.095 * S, 0.16 * S], [0.065 * S, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`solar_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestal * 0.86), L.baseH + 0.24 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // --- 2. Azimuth Rotary Gimbal (turret_yaw_pivot) ---
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'azimuth_gimbal', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.88, 0.46), 0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('solar_azimuth_slew_gear', slewGearGeo, matGear));
    slewGear.position.set(0, 0.015 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const turntableGeo = makeLatheProfile([
        [0, 0.04 * S], [L.rSlew * 0.90, 0.04 * S], [L.rSlew * 0.96, 0.10 * S],
        [L.rSlew * 0.92, 0.18 * S], [0, 0.18 * S]
    ], 18);
    const turntable = markNamedPart(makeMesh('solar_turntable_deck', bakeConvexEdgeHighlight(turntableGeo), matHousing));
    turretYawPivot.add(turntable);
    turntableGeo.dispose();

    // Twin U-Shaped Gimbal Yoke Arms
    const yokeBaseBeam = makeMesh(
        'solar_yoke_crossbeam',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2.16, 0.14 * S, 0.28 * S, 0.024 * S, 2, 2.5)),
        matHousing
    );
    yokeBaseBeam.position.set(0, 0.21 * S, 0);
    turretYawPivot.add(yokeBaseBeam);

    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.yokeH - 0.12 * S, 0.24 * S, 0.024 * S, 2, 2.5, 0.84));
    const trunnionCapGeo = makeLatheProfile([
        [0, 0], [L.rTrunnion * 1.24, 0], [L.rTrunnion * 1.24, 0.06 * S],
        [L.rTrunnion * 0.92, 0.085 * S], [0, 0.085 * S]
    ], 16);

    let yokeArmL;
    let yokeArmR;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`solar_yoke_arm_${tag}`, yokeArmGeo, matHousing));
        arm.position.set(sgn * L.yokeHalfW, 0.18 * S + (L.yokeH - 0.12 * S) * 0.5, 0);
        turretYawPivot.add(arm);
        if (sgn > 0) yokeArmL = arm; else yokeArmR = arm;

        const cap = makeMesh(`solar_trunnion_bearing_${tag}`, trunnionCapGeo, matMetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.04 * S), L.yokeH, 0);
        turretYawPivot.add(cap);
    }
    yokeArmGeo.dispose();
    trunnionCapGeo.dispose();

    // Asymmetric Focal Accent: Side Elevation Drive Motor on +X Yoke Arm
    const motorGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.04 * S], [0.105 * S, 0.19 * S], [0.075 * S, 0.22 * S], [0, 0.22 * S]
    ], 14);
    const driveMotor = markNamedPart(makeMesh('solar_elevation_drive_motor', motorGeo, matFrame));
    driveMotor.rotation.z = -Math.PI * 0.5;
    driveMotor.position.set(L.yokeHalfW + 0.08 * S, L.yokeH, 0);
    turretYawPivot.add(driveMotor);
    motorGeo.dispose();

    // Rear Turntable Clevis Bracket & Status Beacon
    const rearClevis = makeMesh('solar_piston_base_clevis', makeRoundedBox(0.14 * S, 0.12 * S, 0.16 * S, 0.016 * S, 1, 2.4), matFrame);
    rearClevis.position.set(0, 0.16 * S, -0.24 * S);
    turretYawPivot.add(rearClevis);

    const beaconBase = makeMesh('solar_beacon_base', makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.032 * S], [0.042 * S, 0.05 * S], [0, 0.05 * S]], 10), matFrame);
    beaconBase.position.set(-0.24 * S, 0.17 * S, -0.22 * S);
    const beaconDome = makeMesh('solar_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.24 * S, 0.23 * S, -0.22 * S);
    turretYawPivot.add(beaconBase, beaconDome);

    // --- 3. Elevation Pitch Gimbal & Modular Solar Array (barrel_pitch_pivot -> pitch_offset) ---
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.yokeH, 0], {
        role: 'elevation_gimbal', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 55] }
    }));

    const pitchOffset = makeOffsetGroup(pitchPivot, 'pitch_offset', { rot: [-0.46, 0, 0] });

    const torqueShaftGeo = makeLatheProfile([
        [0, -L.yokeHalfW - 0.04 * S],
        [0.068 * S, -L.yokeHalfW - 0.04 * S],
        [0.068 * S, L.yokeHalfW + 0.04 * S],
        [0, L.yokeHalfW + 0.04 * S]
    ], 14);
    torqueShaftGeo.rotateZ(Math.PI * 0.5);
    const torqueShaft = markNamedPart(makeMesh('solar_torque_shaft', torqueShaftGeo, matMetal));
    pitchOffset.add(torqueShaft);
    torqueShaftGeo.dispose();

    const saddleClamp = markNamedPart(makeMesh(
        'solar_array_saddle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.14 * S, 0.44 * S, 0.020 * S, 2, 2.5)),
        matFrame
    ));
    saddleClamp.position.set(0, 0.04 * S, 0);
    pitchOffset.add(saddleClamp);

    const upperClevis = makeMesh('solar_piston_upper_clevis', makeRoundedBox(0.12 * S, 0.10 * S, 0.14 * S, 0.014 * S, 1, 2.4), matFrame);
    upperClevis.position.set(0, -0.02 * S, -0.34 * S);
    pitchOffset.add(upperClevis);

    // Main Solar Array Perimeter Frame (Recessed Bay on +Y)
    const arrayY = 0.135 * S;
    const arrayFrameGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.arrayW, L.arrayThick, L.arrayD, 0.055 * S, 0.024 * S, 0.012 * S, { upAxis: '+y' })
    );
    const arrayFrame = markNamedPart(makeMesh('solar_array_frame', arrayFrameGeo, matMetal));
    arrayFrame.position.set(0, arrayY, 0);
    pitchOffset.add(arrayFrame);
    arrayFrameGeo.dispose();

    // Modular Solar Photovoltaic Cell Bays + Decals
    const innerW = L.arrayW - 0.13 * S;
    const colGap = 0.028 * S;
    const bayW = (innerW - colGap * (panelCols - 1)) / panelCols;
    const bayD = L.arrayD - 0.13 * S;
    const baySlabGeo = makeRoundedBox(bayW, 0.022 * S, bayD, 0.006 * S, 1, 2.5);
    const bayY = arrayY + L.arrayThick * 0.5 - 0.014 * S;

    for (let i = 0; i < panelCols; i++) {
        const cx = -innerW * 0.5 + bayW * 0.5 + i * (bayW + colGap);
        const baySlab = makeMesh(`solar_pv_bay_${i + 1}`, baySlabGeo, matCellBacking);
        baySlab.position.set(cx, bayY, 0);
        pitchOffset.add(baySlab);

        mountSurfaceDecal(`solar_pv_cells_${i + 1}`, baySlab, matCellDecal, [bayW * 0.95, bayD * 0.95], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: pitchOffset
        });
    }
    baySlabGeo.dispose();

    // Rear Structural Backing & Truss Ribs (back_34 polish)
    const arrayBack = markNamedPart(makeMesh(
        'solar_array_backing_plate',
        makeRoundedBox(L.arrayW - 0.10 * S, 0.028 * S, L.arrayD - 0.10 * S, 0.008 * S, 1, 2.5),
        matFrame
    ));
    arrayBack.position.set(0, arrayY - L.arrayThick * 0.5 - 0.008 * S, 0);
    pitchOffset.add(arrayBack);

    const ribGeo = makeRoundedBox(0.045 * S, 0.045 * S, L.arrayD - 0.18 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i <= panelCols; i++) {
        const rx = -innerW * 0.5 + i * (innerW / panelCols);
        const rib = makeMesh(`solar_rear_rib_${i + 1}`, ribGeo, matHousing);
        rib.position.set(rx, arrayY - L.arrayThick * 0.5 - 0.026 * S, 0);
        pitchOffset.add(rib);
    }
    ribGeo.dispose();

    const rearInverter = makeMesh(
        'solar_rear_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.075 * S, 0.24 * S, 0.014 * S, 1, 2.5)),
        matHousing
    );
    rearInverter.position.set(0, arrayY - L.arrayThick * 0.5 - 0.042 * S, 0.34 * S);
    pitchOffset.add(rearInverter);

    const cornerGeo = makeRoundedBox(0.085 * S, L.arrayThick + 0.014 * S, 0.085 * S, 0.012 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bracket = makeMesh(`solar_corner_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matFrame);
            bracket.position.set(sx * (L.arrayW * 0.5 - 0.032 * S), arrayY, sz * (L.arrayD * 0.5 - 0.032 * S));
            pitchOffset.add(bracket);
        }
    }
    cornerGeo.dispose();

    // Telescoping Hydraulic Elevation Actuator (coupled look_at_pair across pitch joint)
    buildTelescopingPiston(
        'elev_piston',
        turretYawPivot, [0, 0.16 * S, -0.24 * S],
        pitchOffset, [0, -0.02 * S, -0.34 * S],
        [0.036 * S, 0.020 * S],
        { cylinder: matFrame, rod: matMetal },
        { maxStrokeRatio: 1.45 }
    );

    // Optional Sun-Tracking Optical Sensor Mast (structure toggle)
    if (hasSensorMast) {
        const mastZ = -L.arrayD * 0.5 + 0.03 * S;
        const mastCol = markNamedPart(makeMesh(
            'solar_sensor_mast',
            makeLatheProfile([[0, 0], [0.042 * S, 0], [0.034 * S, 0.24 * S], [0.056 * S, 0.26 * S], [0.056 * S, 0.29 * S], [0, 0.29 * S]], 12),
            matMetal
        ));
        mastCol.position.set(0, arrayY + L.arrayThick * 0.45, mastZ);
        pitchOffset.add(mastCol);

        const sensorCore = makeMesh('solar_sensor_diode', new THREE.SphereGeometry(L.rDome * 0.46, 10, 8), matGlow, false);
        sensorCore.position.set(0, arrayY + L.arrayThick * 0.45 + 0.30 * S, mastZ);
        pitchOffset.add(sensorCore);

        const sensorDome = markNamedPart(makeMesh('solar_sensor_dome', new THREE.SphereGeometry(L.rDome, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), matGlass, false));
        sensorDome.position.set(0, arrayY + L.arrayThick * 0.45 + 0.285 * S, mastZ);
        pitchOffset.add(sensorDome);

        const vaneGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.055 * S, 0.005 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const vane = makeMesh(`solar_sensor_vane_${sgn > 0 ? 'l' : 'r'}`, vaneGeo, matFrame);
            vane.position.set(sgn * 0.085 * S, arrayY + L.arrayThick * 0.45 + 0.22 * S, mastZ);
            pitchOffset.add(vane);
        }
        vaneGeo.dispose();
    }

    // --- 4. Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, [-(L.rPedestal * 0.86 + 0.16 * S), L.baseH + 0.24 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedestal * 0.86 + 0.16 * S, L.baseH + 0.24 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([basePlinth, pedestalCol], { name: 'col_pedestal_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turntable, yokeArmL, yokeArmR], { name: 'col_gimbal_yoke', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([arrayFrame, arrayBack], { name: 'col_solar_array', type: 'box', parentNode: pitchOffset, layer: 'mechanism' });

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