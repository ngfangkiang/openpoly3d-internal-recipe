// Asset: solar_panel_wing | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Orbital Deployable Solar Panel Wing — Dual-Axis Sun-Tracking Array (16C_precision_machinery)
// Rig: rotary_mechanism (turret_yaw_pivot [Y] -> rotor_pivot [X] -> wing_pitch_offset)

export const meta = {
    id: 'solar_panel_wing',
    name: 'Orbital Solar Panel Wing',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['space', 'solar', 'panel', 'wing', 'satellite', 'orbital', 'energy', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_gold', options: ['orbital_gold', 'lunar_white', 'deep_space_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        panelCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        tiltDeg: { type: 'number', group: 'proportion', default: 20, min: -30, max: 45, step: 5 },
        hasBackboneTruss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Gold 3-Bay Array',
            values: { colorway: 'orbital_gold', accentColor: '', panelCount: 3, tiltDeg: 20, hasBackboneTruss: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Bay Satellite Wing',
            values: { colorway: 'lunar_white', accentColor: '', panelCount: 2, tiltDeg: 0, hasBackboneTruss: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4-Bay Deep Space Array',
            values: { colorway: 'deep_space_titanium', accentColor: '', panelCount: 4, tiltDeg: 30, hasBackboneTruss: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Eclipse Night Telemetry Mode',
            values: { colorway: 'orbital_gold', accentColor: '#00E5FF', panelCount: 3, tiltDeg: 15, hasBackboneTruss: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Lunar 4-Bay Reverse Tilt',
            values: { colorway: 'lunar_white', accentColor: '#FF9E2C', panelCount: 4, tiltDeg: -20, hasBackboneTruss: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_comm_dish', 'space_habitat_pod', 'lunar_rover_mk2', 'plasma_thruster_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_gold', 'lunar_white', 'deep_space_titanium'], 'orbital_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const panelCount = clampInt(options.panelCount, 2, 4, 3);
    const tiltDeg = clamp(options.tiltDeg, -30, 45, 20);
    const hasBackboneTruss = options.hasBackboneTruss !== undefined ? Boolean(options.hasBackboneTruss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, panelCount, tiltDeg, hasBackboneTruss, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_gold: {
            housing: '#DCE3EC', frame: '#3A414A', foil: '#D4A24C',
            cell: '#1B3A7A', base: '#2B3038', glow: '#00E5FF'
        },
        lunar_white: {
            housing: '#EDF2F7', frame: '#4C5664', foil: '#B8C4D0',
            cell: '#1E468C', base: '#343A44', glow: '#FF9E2C'
        },
        deep_space_titanium: {
            housing: '#6E7A8A', frame: '#2E343E', foil: '#C9953B',
            cell: '#142C5E', base: '#23272F', glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        panelCount,
        hasBackboneTruss,
        tiltRad: (tiltDeg * Math.PI) / 180,
        baseW: 1.18 * S,
        baseH: 0.16 * S,
        baseD: 1.04 * S,
        rDrum: 0.34 * S,
        portY: 0.42 * S,
        slewY: 0.68 * S,
        rSlew: 0.36 * S,
        yokeH: 0.62 * S,
        yokeHalfX: 0.25 * S,
        rRotorDrum: 0.16 * S,
        rShaft: 0.068 * S,
        wingStartX: 0.44 * S,
        panelW: 0.58 * S,
        panelH: 0.76 * S,
        panelD: 0.048 * S,
        panelGap: 0.046 * S,
        rDial: 0.095 * S,
        rBeacon: 0.045 * S
    });

    const matBase = makeMat('mat_solar_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_solar_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.56, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_solar_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'carbon_weave'
    });
    const matFoil = makeMat('mat_solar_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRingY = makeMat('mat_solar_ring_y', 'metal_hardware', {
        color: pal.foil, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotorX = makeMat('mat_solar_rotor_x', 'metal_hardware', {
        color: pal.housing, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matCell = makeMat('mat_solar_cell', 'glass_clear', {
        color: pal.cell, roughness: 0.12, metalness: 0.38, hdrMetalness: 0.68
    });
    const matGlow = makeMat('mat_solar_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matSolarGrid = makeCanvasDecal('mat_solar_grid_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.cell;
        ctx2d.fillRect(0, 0, w, h);
        const cols = 4;
        const rows = 6;
        const pad = 12;
        const cellW = (w - pad * 2) / cols;
        const cellH = (h - pad * 2) / rows;
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const x = pad + c * cellW + 4;
                const y = pad + r * cellH + 4;
                const cw = cellW - 8;
                const ch = cellH - 8;
                ctx2d.fillStyle = (r + c) % 2 === 0 ? '#163574' : '#1D448E';
                ctx2d.fillRect(x, y, cw, ch);
                ctx2d.strokeStyle = '#6FA8FF';
                ctx2d.lineWidth = 2;
                ctx2d.strokeRect(x, y, cw, ch);
                ctx2d.strokeStyle = 'rgba(210, 232, 255, 0.45)';
                ctx2d.lineWidth = 1.5;
                for (let k = 1; k <= 3; k++) {
                    const gy = y + (ch * k) / 4;
                    ctx2d.beginPath();
                    ctx2d.moveTo(x + 2, gy);
                    ctx2d.lineTo(x + cw - 2, gy);
                    ctx2d.stroke();
                }
            }
        }
        ctx2d.strokeStyle = '#E5B85B';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, pad);
        ctx2d.lineTo(w * 0.5, h - pad);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#C8D6E8';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(4, 4, w - 8, h - 8);
    }, { width: 512, height: 512, roughness: 0.14, metalness: 0.36, transparent: false });

    const matDial = makeCanvasDecal('mat_solar_telemetry_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.75, Math.PI * 1.92);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E6EEF8';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('98 kW', w * 0.5, h * 0.78, w * 0.52);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_solar_base) matByName.mat_solar_base.color.set(p.base);
        if (matByName.mat_solar_housing) matByName.mat_solar_housing.color.set(p.housing);
        if (matByName.mat_solar_frame) matByName.mat_solar_frame.color.set(p.frame);
        if (matByName.mat_solar_foil) matByName.mat_solar_foil.color.set(p.foil);
        if (matByName.mat_solar_ring_y) matByName.mat_solar_ring_y.color.set(p.foil);
        if (matByName.mat_solar_rotor_x) matByName.mat_solar_rotor_x.color.set(p.housing);
        if (matByName.mat_solar_cell) matByName.mat_solar_cell.color.set(p.cell);
        if (matByName.mat_solar_beacon) {
            matByName.mat_solar_beacon.color.set(g);
            setDayEmissive(matByName.mat_solar_beacon, g, 0.28);
            setNightEmissive(matByName.mat_solar_beacon, g, 1.55);
        }
        if (matByName.mat_solar_telemetry_dial) {
            setDayEmissive(matByName.mat_solar_telemetry_dial, g, 0.25);
            setNightEmissive(matByName.mat_solar_telemetry_dial, g, 1.35);
        }
    });

    // ---- 1. Static Docking Pedestal & Power Bus (animGroup) ----
    const baseDeck = markNamedPart(makeMesh(
        'solar_docking_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, 2.5)),
        matBase
    ));
    baseDeck.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseDeck);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.07 * S, 0.16 * S, 0.015 * S, 1, 2.55));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cMesh = makeMesh(`solar_anchor_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matFrame);
            cMesh.position.set(sx * (L.baseW * 0.40), L.baseH + 0.025 * S, sz * (L.baseD * 0.38));
            animGroup.add(cMesh);
        }
    }
    clampGeo.dispose();

    const drumGeo = makeLatheProfile([
        [0, 0],
        [L.rDrum * 1.12, 0],
        [L.rDrum * 1.12, 0.07 * S],
        [L.rDrum, 0.12 * S],
        [L.rDrum, 0.44 * S],
        [L.rDrum * 1.06, 0.47 * S],
        [L.rDrum * 1.06, 0.54 * S],
        [0, 0.54 * S]
    ], 18);
    const powerDrum = markNamedPart(makeMesh('solar_power_bus_drum', drumGeo, matHousing));
    powerDrum.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(powerDrum);
    drumGeo.dispose();

    // Foil thermal collar around power bus
    const collarGeo = makeLatheProfile([
        [L.rDrum * 0.99, 0],
        [L.rDrum * 1.05, 0.015 * S],
        [L.rDrum * 1.05, 0.14 * S],
        [L.rDrum * 0.99, 0.155 * S]
    ], 18);
    const thermalCollar = makeMesh('solar_thermal_collar', collarGeo, matFoil);
    thermalCollar.position.set(0, L.baseH + 0.18 * S, 0);
    animGroup.add(thermalCollar);
    collarGeo.dispose();

    // Side flanged umbilical ports (port_a on -X, port_b on +X)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.12 * S, 0],
        [0.12 * S, 0.14 * S],
        [0.165 * S, 0.14 * S],
        [0.165 * S, 0.19 * S],
        [0.105 * S, 0.19 * S],
        [0.105 * S, 0.24 * S],
        [0, 0.24 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`solar_umbilical_port_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rDrum - 0.03 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Rear thermal radiator fins on -Z for back_34 richness
    const finGeo = makeRoundedBox(0.38 * S, 0.026 * S, 0.08 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`solar_rear_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.11 * S + f * 0.085 * S, -(L.rDrum + 0.025 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Asymmetric front-right telemetry console on pedestal (strictly below slewY sweep!)
    const telemBox = markNamedPart(makeMesh(
        'solar_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.30 * S, 0.24 * S, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    telemBox.position.set(-0.34 * S, L.baseH + 0.14 * S, 0.28 * S);
    animGroup.add(telemBox);

    // Circular dial bezel & telemetry gauge on console front (+Z)
    const dialBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rDial * 1.12, 0],
        [L.rDial * 1.12, 0.028 * S],
        [L.rDial * 0.96, 0.036 * S],
        [0, 0.036 * S]
    ], 16);
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('solar_telemetry_bezel', dialBezelGeo, matFoil);
    dialBezel.position.set(-0.34 * S, L.baseH + 0.16 * S, 0.28 * S + 0.115 * S);
    animGroup.add(dialBezel);
    dialBezelGeo.dispose();

    mountSurfaceDecal('solar_telemetry_gauge', dialBezel, matDial, [L.rDial * 1.72, L.rDial * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Conduit bridging telemetry console into power drum
    makeStrutBetween(
        'solar_telemetry_conduit',
        [-0.24 * S, L.baseH + 0.16 * S, 0.22 * S],
        [-0.18 * S, L.baseH + 0.24 * S, 0.08 * S],
        [0.032 * S, 0.032 * S],
        matFoil,
        { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );

    // Status beacon on opposite front-left pedestal shoulder (below slewY)
    const beaconPod = makeMesh(
        'solar_status_beacon_base',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.045 * S], [0.052 * S, 0.065 * S], [0, 0.065 * S]], 12),
        matFrame
    );
    beaconPod.position.set(0.36 * S, L.baseH - 0.005 * S, 0.28 * S);
    const beaconDome = makeMesh('solar_status_beacon_dome', new THREE.SphereGeometry(L.rBeacon, 12, 10), matGlow, false);
    beaconDome.position.set(0.36 * S, L.baseH + 0.065 * S, 0.28 * S);
    animGroup.add(beaconPod, beaconDome);

    // ---- 2. Azimuth Sun-Tracking Slew Ring (turret_yaw_pivot [Y]) ----
    const yawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'sun_tracker_yaw',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 1.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(18, L.rSlew, L.rSlew * 0.86, 0.48), 0.085 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewGear = markNamedPart(makeMesh('solar_azimuth_slew_gear', slewGearGeo, matRingY));
    yawPivot.add(slewGear);
    slewGearGeo.dispose();

    const turntableGeo = makeLatheProfile([
        [0, 0.035 * S],
        [L.rSlew * 0.84, 0.035 * S],
        [L.rSlew * 0.84, 0.11 * S],
        [L.rSlew * 0.72, 0.145 * S],
        [0, 0.145 * S]
    ], 18);
    yawPivot.add(markNamedPart(makeMesh('solar_yoke_turntable', turntableGeo, matHousing)));
    turntableGeo.dispose();

    // Twin structural yoke arms rising to the horizontal pitch axle
    const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.yokeH + 0.04 * S, 0.20 * S, 0.022 * S, 2, 2.45));
    const bearingCapGeo = makeLatheProfile([
        [0, -0.075 * S],
        [0.125 * S, -0.075 * S],
        [0.125 * S, 0.075 * S],
        [0, 0.075 * S]
    ], 14);
    bearingCapGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`solar_yoke_arm_${tag}`, yokeArmGeo, matFrame));
        arm.position.set(sgn * L.yokeHalfX, L.yokeH * 0.5 + 0.06 * S, 0);
        yawPivot.add(arm);

        const cap = makeMesh(`solar_yoke_bearing_${tag}`, bearingCapGeo, matFoil);
        cap.position.set(sgn * L.yokeHalfX, L.yokeH, 0);
        yawPivot.add(cap);
    }
    yokeArmGeo.dispose();
    bearingCapGeo.dispose();

    // ---- 3. Pitch Tracking Drive & Deployable Solar Wings (rotor_pivot [X]) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', yawPivot, [0, L.yokeH, 0], {
        role: 'solar_pitch_drive',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-75, 75] }
    }));

    const wingPitchOffset = makeOffsetGroup(rotorPivot, 'wing_pitch_offset', { rot: [L.tiltRad, 0, 0] });

    // Central horizontal pitch gearbox drum (centered at [0,0,0], radial_x AO)
    const pitchDrumGeo = makeLatheProfile([
        [0, -0.22 * S],
        [L.rRotorDrum * 0.88, -0.22 * S],
        [L.rRotorDrum, -0.18 * S],
        [L.rRotorDrum, 0.18 * S],
        [L.rRotorDrum * 0.88, 0.22 * S],
        [0, 0.22 * S]
    ], 16);
    pitchDrumGeo.rotateZ(Math.PI * 0.5);
    wingPitchOffset.add(markNamedPart(makeMesh('solar_pitch_gearbox', pitchDrumGeo, matRotorX)));
    pitchDrumGeo.dispose();

    // Central sun-sensor pod atop pitch gearbox (+Y)
    const sensorPod = makeMesh(
        'solar_sun_sensor_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 0.12 * S, 0.016 * S, 1, 2.5)),
        matFrame
    );
    sensorPod.position.set(0, L.rRotorDrum + 0.025 * S, 0.02 * S);
    const sensorEye = makeMesh('solar_sun_sensor_eye', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    sensorEye.position.set(0, L.rRotorDrum + 0.032 * S, 0.082 * S);
    wingPitchOffset.add(sensorPod, sensorEye);

    // Reusable panel geometries
    const panelFrameGeo = bakeConvexEdgeHighlight(
        makeRecessedPanel(L.panelW, L.panelH, L.panelD, 0.036 * S, 0.015 * S, 0.008 * S, { upAxis: '+z' })
    );
    const cellBackingGeo = makeRoundedBox(L.panelW - 0.078 * S, L.panelH - 0.078 * S, 0.014 * S, 0.004 * S, 1, 2.6);
    const backRibGeo = makeRoundedBox(L.panelW - 0.08 * S, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.6);
    const hingeGeo = makeRoundedBox(0.068 * S, 0.055 * S, 0.056 * S, 0.010 * S, 1, 2.5);
    const tipFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.42 * S, 0.028 * S, 0.008 * S, 1, 2.5));

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';

        // Inner drive boom bridging gearbox drum through yoke bearing into first panel
        makeStrutBetween(
            `solar_wing_root_shaft_${sideTag}`,
            [sgn * 0.18 * S, 0, 0],
            [sgn * (L.wingStartX + 0.03 * S), 0, 0],
            [L.rShaft, L.rShaft * 0.86],
            matFoil,
            { embed: 0.025 * S, radialSeg: 12, parent: wingPitchOffset }
        );

        // Twin spreader struts from root shaft to first panel top/bottom corners
        for (const sy of [-1, 1]) {
            makeStrutBetween(
                `solar_root_spreader_${sideTag}_${sy > 0 ? 't' : 'b'}`,
                [sgn * (L.wingStartX - 0.08 * S), 0, -0.01 * S],
                [sgn * (L.wingStartX + 0.03 * S), sy * (L.panelH * 0.34), -0.01 * S],
                [0.024 * S, 0.024 * S],
                matFrame,
                { embed: 0.018 * S, radialSeg: 8, parent: wingPitchOffset }
            );
        }

        const totalWingEndX = L.wingStartX + L.panelCount * L.panelW + (L.panelCount - 1) * L.panelGap;

        for (let i = 0; i < L.panelCount; i++) {
            const pCenterX = sgn * (L.wingStartX + i * (L.panelW + L.panelGap) + L.panelW * 0.5);

            const frameMesh = markNamedPart(makeMesh(`solar_panel_frame_${sideTag}_${i + 1}`, panelFrameGeo, matFrame));
            frameMesh.position.set(pCenterX, 0, 0);
            wingPitchOffset.add(frameMesh);

            const cellMesh = makeMesh(`solar_panel_cell_${sideTag}_${i + 1}`, cellBackingGeo, matCell);
            cellMesh.position.set(pCenterX, 0, L.panelD * 0.5 - 0.016 * S);
            wingPitchOffset.add(cellMesh);

            mountSurfaceDecal(
                `solar_panel_grid_${sideTag}_${i + 1}`,
                cellMesh,
                matSolarGrid,
                [L.panelW - 0.092 * S, L.panelH - 0.092 * S],
                { face: '+z', surfaceOffset: 0.0045 * S, parent: wingPitchOffset }
            );

            // Back-face thermal stiffening ribs (-Z) for back_34 detail
            for (const sy of [-1, 0, 1]) {
                const rib = makeMesh(`solar_panel_backrib_${sideTag}_${i + 1}_${sy + 2}`, backRibGeo, matHousing);
                rib.position.set(pCenterX, sy * (L.panelH * 0.28), -(L.panelD * 0.5 + 0.006 * S));
                wingPitchOffset.add(rib);
            }

            // Articulated accordion hinge knuckles connecting panel i to panel i+1
            if (i < L.panelCount - 1) {
                const gapX = sgn * (L.wingStartX + (i + 1) * L.panelW + i * L.panelGap + L.panelGap * 0.5);
                for (const sy of [-1, 1]) {
                    const hinge = makeMesh(`solar_panel_hinge_${sideTag}_${i + 1}_${sy > 0 ? 't' : 'b'}`, hingeGeo, matFoil);
                    hinge.position.set(gapX, sy * (L.panelH * 0.30), 0);
                    wingPitchOffset.add(hinge);
                }
            }
        }

        // Optional structural rear backbone truss + wingtip stabilizer & navigation strobe
        if (L.hasBackboneTruss) {
            const trussZ = -(L.panelD * 0.5 + 0.095 * S);
            makeStrutBetween(
                `solar_backbone_chord_${sideTag}`,
                [sgn * (L.wingStartX - 0.08 * S), 0, trussZ],
                [sgn * (totalWingEndX + 0.04 * S), 0, trussZ],
                [0.026 * S, 0.020 * S],
                matHousing,
                { embed: 0.02 * S, radialSeg: 10, parent: wingPitchOffset }
            );

            for (let i = 0; i < L.panelCount; i++) {
                const pCenterX = sgn * (L.wingStartX + i * (L.panelW + L.panelGap) + L.panelW * 0.5);
                for (const sy of [-1, 1]) {
                    makeStrutBetween(
                        `solar_truss_brace_${sideTag}_${i + 1}_${sy > 0 ? 't' : 'b'}`,
                        [pCenterX, 0, trussZ],
                        [pCenterX, sy * (L.panelH * 0.28), -(L.panelD * 0.5)],
                        [0.016 * S, 0.016 * S],
                        matFoil,
                        { embed: 0.014 * S, radialSeg: 8, parent: wingPitchOffset }
                    );
                }
            }

            const tipFin = markNamedPart(makeMesh(`solar_wingtip_fin_${sideTag}`, tipFinGeo, matHousing));
            tipFin.position.set(sgn * (totalWingEndX + 0.045 * S), 0, 0);
            wingPitchOffset.add(tipFin);

            const tipBeacon = makeMesh(`solar_wingtip_strobe_${sideTag}`, new THREE.SphereGeometry(L.rBeacon * 0.78, 10, 8), matGlow, false);
            tipBeacon.position.set(sgn * (totalWingEndX + 0.105 * S), 0, 0);
            wingPitchOffset.add(tipBeacon);
        }
    }

    panelFrameGeo.dispose();
    cellBackingGeo.dispose();
    backRibGeo.dispose();
    hingeGeo.dispose();
    tipFinGeo.dispose();

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rDrum + 0.21 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rDrum + 0.21 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseDeck, powerDrum, telemBox], {
        name: 'col_solar_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider(wingPitchOffset, {
        name: 'col_solar_wing_array', type: 'box', parentNode: wingPitchOffset, layer: 'mechanism'
    });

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