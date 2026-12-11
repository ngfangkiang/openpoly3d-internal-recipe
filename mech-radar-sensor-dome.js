// Asset: mech_radar_sensor_dome | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (turret_yaw -> barrel_pitch -> rotor)
// Features: Conformal radome, cyclops optics, telescoping pitch jack, parametric sensor pods & comms mast

export const meta = {
    id: 'mech_radar_sensor_dome',
    name: 'Mech Radar Sensor Dome',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_scanner', 'pipe_ports'],
    sceneTags: ['mech', 'radar', 'sensor', 'dome', 'turret', 'scifi', 'machinery', 'comms'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_white', options: ['vanguard_white', 'tactical_olive', 'obsidian_stealth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        sensorCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasCommsArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Vanguard AWACS Dome',
            values: { colorway: 'vanguard_white', accentColor: '', domeRatio: 1.0, sensorCount: 4, hasCommsArray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stealth Recon Pod',
            values: { colorway: 'obsidian_stealth', accentColor: '', domeRatio: 0.85, sensorCount: 2, hasCommsArray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Command Array',
            values: { colorway: 'tactical_olive', accentColor: '', domeRatio: 1.18, sensorCount: 6, hasCommsArray: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Sweep',
            values: { colorway: 'vanguard_white', accentColor: '#00E5FF', domeRatio: 1.05, sensorCount: 4, hasCommsArray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Low-Profile Sector Dish',
            values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', domeRatio: 0.92, sensorCount: 6, hasCommsArray: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_shoulder_missile_pod', 'orbital_comms_relay_mast', 'tactical_sensor_drone_bay', 'heavy_mech_power_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_white', 'tactical_olive', 'obsidian_stealth'], 'vanguard_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeRatio = clamp(options.domeRatio, 0.85, 1.2, 1.0);
    const sensorCount = clampInt(options.sensorCount, 2, 6, 4);
    const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, domeRatio, sensorCount, hasCommsArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_white: { armor: '#DCE3EB', frame: '#343C47', metal: '#D4A24C', rubber: '#22262E', glass: '#7BD8F8', glow: '#00E5FF' },
        tactical_olive: { armor: '#4F614D', frame: '#2E343B', metal: '#C99B48', rubber: '#202428', glass: '#8CD1E8', glow: '#FF9E2C' },
        obsidian_stealth: { armor: '#323944', frame: '#1F242D', metal: '#B0BECB', rubber: '#181B20', glass: '#68B4E0', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, domeRatio, sensorCount, hasCommsArray,
        plinthH: 0.18 * S,
        rPlinth: 0.74 * S,
        drumH: 0.40 * S,
        rDrum: 0.48 * S,
        slewY: 0.58 * S,
        rSlew: 0.49 * S,
        deckH: 0.13 * S,
        trunnionLocalY: 0.24 * S,
        trunnionHalfX: 0.37 * S,
        rDome: 0.52 * S * domeRatio,
        domeBaseY: 0.14 * S,
        domeTopY: 0.54 * S,
        rOptic: 0.115 * S,
        rotorLocalY: 0.56 * S,
        portY: 0.36 * S
    });

    const matBaseArmor = makeMat('mat_radar_base_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.34,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matDomeArmor = makeMat('mat_radar_dome_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.18, hdrMetalness: 0.38,
        microKind: 'panel_lines', aoAxis: 'radial_y', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_radar_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84,
        microKind: 'carbon_weave', aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_radar_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_radar_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_radar_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.24,
        transparent: true, opacity: 0.72, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_radar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_radar_base_armor) matByName.mat_radar_base_armor.color.set(p.armor);
        if (matByName.mat_radar_dome_armor) matByName.mat_radar_dome_armor.color.set(p.armor);
        if (matByName.mat_radar_frame) matByName.mat_radar_frame.color.set(p.frame);
        if (matByName.mat_radar_metal) matByName.mat_radar_metal.color.set(p.metal);
        if (matByName.mat_radar_rubber) matByName.mat_radar_rubber.color.set(p.rubber);
        if (matByName.mat_radar_glass) matByName.mat_radar_glass.color.set(p.glass);
        if (matByName.mat_radar_glow) {
            matByName.mat_radar_glow.color.set(g);
            setDayEmissive(matByName.mat_radar_glow, g, 0.32);
            setNightEmissive(matByName.mat_radar_glow, g, 1.55);
        }
    });

    // ---- 1. Static Pedestal Base (animGroup) ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinth, 0], [L.rPlinth, 0.05 * S],
        [L.rPlinth * 0.90, 0.09 * S], [L.rPlinth * 0.86, L.plinthH - 0.02 * S],
        [L.rPlinth * 0.80, L.plinthH], [0, L.plinthH]
    ], 16));
    const basePlinth = markNamedPart(makeMesh('radar_base_plinth', plinthGeo, matRubber));
    animGroup.add(basePlinth);
    plinthGeo.dispose();

    const footArmorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.34 * S, 0.024 * S, 2, 2.5));
    const footPadGeo = makeRoundedBox(0.26 * S, 0.045 * S, 0.36 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fx = Math.sin(ang) * (L.rPlinth * 0.82);
        const fz = Math.cos(ang) * (L.rPlinth * 0.82);
        const pad = makeMesh(`radar_foot_pad_${i + 1}`, footPadGeo, matRubber);
        pad.position.set(fx, 0.022 * S, fz);
        pad.rotation.y = ang;
        const foot = makeMesh(`radar_foot_armor_${i + 1}`, footArmorGeo, matBaseArmor);
        foot.position.set(fx * 0.96, 0.10 * S, fz * 0.96);
        foot.rotation.y = ang;
        const bolt = makeMesh(`radar_foot_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(fx * 1.04, 0.165 * S, fz * 1.04);
        animGroup.add(pad, foot, bolt);
    }
    footArmorGeo.dispose();
    footPadGeo.dispose();
    boltGeo.dispose();

    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthH - 0.02 * S], [L.rDrum * 1.06, L.plinthH - 0.02 * S],
        [L.rDrum * 1.06, L.plinthH + 0.06 * S], [L.rDrum, L.plinthH + 0.10 * S],
        [L.rDrum * 0.96, L.slewY - 0.04 * S], [L.rDrum * 1.02, L.slewY], [0, L.slewY]
    ], 18));
    const pedestalDrum = markNamedPart(makeMesh('radar_pedestal_drum', drumGeo, matFrame));
    animGroup.add(pedestalDrum);
    drumGeo.dispose();

    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.36 * S, 0.14 * S, 0.018 * S, 2, 2.4));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const b = makeMesh(`radar_buttress_${i + 1}`, buttressGeo, matBaseArmor);
        b.position.set(Math.sin(ang) * (L.rDrum * 0.96), L.plinthH + 0.18 * S, Math.cos(ang) * (L.rDrum * 0.96));
        b.rotation.y = ang;
        animGroup.add(b);
    }
    buttressGeo.dispose();

    const diagBayGeo = makeRecessedPanel(0.36 * S, 0.26 * S, 0.08 * S, 0.032 * S, 0.026 * S, 0.010 * S, { upAxis: '+z' });
    const diagBay = markNamedPart(makeMesh('radar_diag_bay', diagBayGeo, matBaseArmor));
    diagBay.position.set(0, L.portY, L.rDrum * 0.96);
    animGroup.add(diagBay);
    diagBayGeo.dispose();

    const matDiagScreen = makeCanvasDecal('mat_radar_diag_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0E151F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath(); ctx2d.arc(w * 0.38, h * 0.52, h * 0.32, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.arc(w * 0.38, h * 0.52, h * 0.16, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.38, h * 0.52); ctx2d.lineTo(w * 0.62, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('SCAN', w * 0.68, h * 0.36, w * 0.28);
        ctx2d.fillStyle = '#DCE3EB';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('MK-IV', w * 0.68, h * 0.60, w * 0.28);
        ctx2d.fillRect(w * 0.68, h * 0.72, w * 0.22, h * 0.08);
    }, {
        width: 256, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('radar_diag_screen', diagBay, matDiagScreen, [0.27 * S, 0.18 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const rearFinGeo = makeRoundedBox(0.32 * S, 0.028 * S, 0.09 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`radar_rear_louver_${f + 1}`, rearFinGeo, matFrame);
        fin.position.set(0, L.plinthH + 0.09 * S + f * 0.068 * S, -(L.rDrum * 0.96));
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S], [0.095 * S, 0.035 * S],
        [0.095 * S, 0.14 * S], [0.115 * S, 0.14 * S], [0.115 * S, 0.17 * S], [0, 0.17 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`radar_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rDrum * 0.88), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.88, 0.48), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('radar_slew_ring', slewGearGeo, matMetal));
    slewGear.position.set(0, L.slewY - 0.015 * S, 0);
    animGroup.add(slewGear);
    slewGearGeo.dispose();

    // ---- 2. Rotating Azimuth Turret (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSlew * 0.96, 0], [L.rSlew * 0.96, 0.04 * S],
        [L.rSlew * 0.90, L.deckH], [0, L.deckH]
    ], 18));
    const turretDeck = markNamedPart(makeMesh('radar_turret_deck', deckGeo, matDomeArmor));
    turretYaw.add(turretDeck);
    deckGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.28 * S, 0.28 * S, 0.024 * S, 2, 2.4));
    const capGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.04 * S], [0.055 * S, 0.055 * S], [0, 0.055 * S]], 12);
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`radar_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * L.trunnionHalfX, L.trunnionLocalY - 0.02 * S, 0);
        const cap = makeMesh(`radar_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matMetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionHalfX + 0.045 * S), L.trunnionLocalY, 0);
        turretYaw.add(cheek, cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.20 * S, 0.22 * S, 0.028 * S, 2, 2.45));
    const bustle = markNamedPart(makeMesh('radar_turret_bustle', bustleGeo, matDomeArmor));
    bustle.position.set(0, 0.16 * S, -0.34 * S);
    turretYaw.add(bustle);
    bustleGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(0.068 * S, 0.011 * S, 8, 16);
    const gaugeRim = makeMesh('radar_bustle_gauge_rim', gaugeRimGeo, matMetal);
    gaugeRim.position.set(-0.11 * S, 0.16 * S, -0.452 * S);
    turretYaw.add(gaugeRim);
    gaugeRimGeo.dispose();

    const matBustleGauge = makeCanvasDecal('mat_radar_bustle_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE3EB';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('radar_bustle_gauge', bustle, matBustleGauge, [0.122 * S, 0.122 * S], {
        face: '-z', shape: 'circle', offsetUV: [-0.11 * S, 0], surfaceOffset: 0.005 * S, parent: turretYaw
    });

    const bVentGeo = makeRoundedBox(0.14 * S, 0.022 * S, 0.03 * S, 0.005 * S, 1, 2.4);
    for (let v = 0; v < 3; v++) {
        const vent = makeMesh(`radar_bustle_vent_${v + 1}`, bVentGeo, matFrame);
        vent.position.set(0.10 * S, 0.11 * S + v * 0.048 * S, -0.45 * S);
        turretYaw.add(vent);
    }
    bVentGeo.dispose();

    if (hasCommsArray) {
        const mastBracket = makeMesh('radar_comms_bracket', makeRoundedBox(0.12 * S, 0.12 * S, 0.14 * S, 0.018 * S, 1, 2.5), matFrame);
        mastBracket.position.set(L.trunnionHalfX + 0.08 * S, 0.16 * S, -0.14 * S);
        const mastGeo = makeLatheProfile([
            [0, 0], [0.034 * S, 0], [0.028 * S, 0.28 * S], [0.016 * S, 0.66 * S], [0, 0.68 * S]
        ], 10);
        const mast = markNamedPart(makeMesh('radar_comms_mast', mastGeo, matMetal));
        mast.position.set(L.trunnionHalfX + 0.11 * S, 0.18 * S, -0.14 * S);
        mastGeo.dispose();

        const dipoleGeo = makeRoundedBox(0.22 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.5);
        const dip1 = makeMesh('radar_comms_dipole_1', dipoleGeo, matDomeArmor);
        dip1.position.set(L.trunnionHalfX + 0.11 * S, 0.62 * S, -0.14 * S);
        const dip2 = makeMesh('radar_comms_dipole_2', dipoleGeo, matDomeArmor);
        dip2.position.set(L.trunnionHalfX + 0.11 * S, 0.74 * S, -0.14 * S);
        dip2.rotation.y = Math.PI * 0.5;
        dipoleGeo.dispose();

        const beacon = makeMesh('radar_comms_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        beacon.position.set(L.trunnionHalfX + 0.11 * S, 0.87 * S, -0.14 * S);
        turretYaw.add(mastBracket, mast, dip1, dip2, beacon);
    }

    // ---- 3. Elevating Sensor Head & Hero Radome (barrel_pitch_pivot) ----
    const pitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-28, 12] }
    }));

    const gimbalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.42 * S, 0.032 * S, 2, 2.4));
    const gimbalBlock = markNamedPart(makeMesh('radar_gimbal_block', gimbalGeo, matFrame));
    pitchPivot.add(gimbalBlock);
    gimbalGeo.dispose();

    buildTelescopingPiston(
        'radar_elev_piston',
        turretYaw, [0, 0.07 * S, 0.34 * S],
        pitchPivot, [0, -0.09 * S, 0.15 * S],
        [0.032 * S, 0.020 * S],
        { cylinder: matFrame, rod: matMetal },
        { embed: 0.02 * S, maxStrokeRatio: 0.55 }
    );

    const collarGeo = makeLatheProfile([
        [0, 0.07 * S], [L.rDome * 0.72, 0.07 * S],
        [L.rDome * 0.94, L.domeBaseY], [L.rDome * 0.98, L.domeBaseY + 0.05 * S],
        [0, L.domeBaseY + 0.05 * S]
    ], 20);
    const domeCollar = markNamedPart(makeMesh('radar_dome_collar', collarGeo, matFrame));
    pitchPivot.add(domeCollar);
    collarGeo.dispose();

    const radomeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.domeBaseY + 0.03 * S],
        [L.rDome, L.domeBaseY + 0.03 * S],
        [L.rDome * 1.03, L.domeBaseY + 0.11 * S],
        [L.rDome * 0.95, L.domeBaseY + 0.22 * S],
        [L.rDome * 0.76, L.domeBaseY + 0.31 * S],
        [L.rDome * 0.46, L.domeTopY - 0.03 * S],
        [L.rDome * 0.26, L.domeTopY],
        [0, L.domeTopY]
    ], 24));
    const radomeCap = markNamedPart(makeMesh('radar_radome_cap', radomeGeo, matDomeArmor));
    pitchPivot.add(radomeCap);
    radomeGeo.dispose();

    // Front Cyclops Main Optical Sensor Assembly (+Z)
    const opticZ = L.rDome * 0.92;
    const opticY = L.domeBaseY + 0.13 * S;
    const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.18 * S, 0.030 * S, 2, 2.35));
    const opticShroud = markNamedPart(makeMesh('radar_optic_shroud', shroudGeo, matDomeArmor));
    opticShroud.position.set(0, opticY, opticZ - 0.03 * S);
    pitchPivot.add(opticShroud);
    shroudGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rOptic * 1.12, -0.05 * S],
        [L.rOptic * 1.12, 0.07 * S], [L.rOptic * 0.96, 0.095 * S], [0, 0.095 * S]
    ], 16);
    barrelGeo.rotateX(Math.PI * 0.5);
    const opticBarrel = makeMesh('radar_optic_barrel', barrelGeo, matMetal);
    opticBarrel.position.set(0, opticY, opticZ + 0.02 * S);
    pitchPivot.add(opticBarrel);
    barrelGeo.dispose();

    const opticCore = makeMesh('radar_optic_core', new THREE.SphereGeometry(L.rOptic * 0.72, 12, 10), matGlow, false);
    opticCore.scale.set(1, 1, 0.42);
    opticCore.position.set(0, opticY, opticZ + 0.095 * S);
    const opticLens = makeMesh('radar_optic_lens', new THREE.SphereGeometry(L.rOptic * 0.88, 14, 10), matGlass, false);
    opticLens.scale.set(1, 1, 0.48);
    opticLens.position.set(0, opticY, opticZ + 0.112 * S);
    pitchPivot.add(opticCore, opticLens);

    const auxGeo = makeLatheProfile([[0, -0.03 * S], [0.042 * S, -0.03 * S], [0.042 * S, 0.04 * S], [0, 0.04 * S]], 10);
    auxGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const aux = makeMesh(`radar_aux_optic_${sgn > 0 ? 'l' : 'r'}`, auxGeo, matFrame);
        aux.position.set(sgn * 0.19 * S, opticY - 0.02 * S, opticZ - 0.04 * S);
        const auxPip = makeMesh(`radar_aux_pip_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.026 * S, 8, 8), matGlow, false);
        auxPip.position.set(sgn * 0.19 * S, opticY - 0.02 * S, opticZ + 0.002 * S);
        pitchPivot.add(aux, auxPip);
    }
    auxGeo.dispose();

    // Parametric Perimeter Lidar Pods & Radial Dome Seam Ribs
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.09 * S, 0.12 * S, 0.018 * S, 1, 2.4));
    const ribGeo = makeRoundedBox(0.042 * S, 0.040 * S, L.rDome * 0.62, 0.010 * S, 1, 2.4);
    for (let i = 0; i < sensorCount; i++) {
        const ang = ((i + 0.5) / sensorCount) * Math.PI * 2;
        const px = Math.sin(ang) * (L.rDome * 0.96);
        const pz = Math.cos(ang) * (L.rDome * 0.96);
        const pod = makeMesh(`radar_sensor_pod_${i + 1}`, podGeo, matFrame);
        pod.position.set(px, L.domeBaseY + 0.12 * S, pz);
        pod.rotation.y = ang;
        const pip = makeMesh(`radar_sensor_pip_${i + 1}`, new THREE.SphereGeometry(0.024 * S, 8, 6), matGlow, false);
        pip.position.set(Math.sin(ang) * (L.rDome * 1.04), L.domeBaseY + 0.12 * S, Math.cos(ang) * (L.rDome * 1.04));
        const rib = makeMesh(`radar_dome_rib_${i + 1}`, ribGeo, matMetal);
        rib.position.set(Math.sin(ang) * (L.rDome * 0.56), L.domeBaseY + 0.27 * S, Math.cos(ang) * (L.rDome * 0.56));
        rib.rotation.order = 'YXZ';
        rib.rotation.y = ang;
        rib.rotation.x = 0.44;
        pitchPivot.add(pod, pip, rib);
    }
    podGeo.dispose();
    ribGeo.dispose();

    // ---- 4. Top Spinning Phased-Array Radar Bar (rotor_pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', pitchPivot, [0, L.rotorLocalY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.04 * S], [0.11 * S, -0.04 * S], [0.11 * S, 0.04 * S],
        [0.08 * S, 0.09 * S], [0, 0.09 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('radar_scanner_hub', hubGeo, matMetal)));
    hubGeo.dispose();

    const barW = 0.64 * S * domeRatio;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.085 * S, 0.115 * S, 0.020 * S, 2, 2.4));
    const scannerBar = markNamedPart(makeMesh('radar_scanner_bar', barGeo, matDomeArmor));
    scannerBar.position.set(0, 0.065 * S, 0);
    rotorPivot.add(scannerBar);
    barGeo.dispose();

    const stripGeo = makeRoundedBox(barW * 0.78, 0.024 * S, 0.020 * S, 0.005 * S, 1, 2.4);
    const scannerStrip = makeMesh('radar_scanner_strip', stripGeo, matGlow, false);
    scannerStrip.position.set(0, 0.065 * S, 0.056 * S);
    rotorPivot.add(scannerStrip);
    stripGeo.dispose();

    const wingletGeo = makeRoundedBox(0.036 * S, 0.125 * S, 0.145 * S, 0.009 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const winglet = makeMesh(`radar_scanner_winglet_${sgn > 0 ? 'l' : 'r'}`, wingletGeo, matFrame);
        winglet.position.set(sgn * (barW * 0.50), 0.075 * S, 0);
        rotorPivot.add(winglet);
    }
    wingletGeo.dispose();

    // ---- 5. Standard Sockets & Colliders ----
    addSocket('port_a', animGroup, [-(L.rDrum * 0.88 + 0.17 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [(L.rDrum * 0.88 + 0.17 * S), L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', pitchPivot, [0, opticY, opticZ + 0.14 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([basePlinth, pedestalDrum], { name: 'col_radar_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, bustle], { name: 'col_radar_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([radomeCap, opticShroud, scannerBar], { name: 'col_radar_dome', type: 'sphere', parentNode: pitchPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}