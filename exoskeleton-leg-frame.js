// Asset: exoskeleton_leg_frame | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Powered Lower-Body Exoskeleton Frame

export const meta = {
    id: 'exoskeleton_leg_frame',
    name: 'Powered Exoskeleton Leg Frame',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'powered_exoskeleton'],
    sceneTags: ['exoskeleton', 'leg_frame', 'hydraulic', 'factory', 'industrial', 'scifi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_yellow', options: ['industrial_yellow', 'tactical_slate', 'medical_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stanceWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.16, step: 0.04 },
        hasAuxiliaryBattery: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Industrial Yellow Rig', values: { colorway: 'industrial_yellow', accentColor: '', stanceWidth: 1.0, hasAuxiliaryBattery: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Rehab Frame', values: { colorway: 'medical_white', accentColor: '', stanceWidth: 0.88, hasAuxiliaryBattery: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Load Exosuit', values: { colorway: 'tactical_slate', accentColor: '', stanceWidth: 1.16, hasAuxiliaryBattery: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Telemetry', values: { colorway: 'tactical_slate', accentColor: '#00E5FF', stanceWidth: 1.04, hasAuxiliaryBattery: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Lightweight Stripped Rig', values: { colorway: 'industrial_yellow', accentColor: '#FF3B6B', stanceWidth: 1.12, hasAuxiliaryBattery: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['exoskeleton_arm_rig', 'hydraulic_battery_charger', 'industrial_servo_crate', 'factory_gantry_harness'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_yellow', 'tactical_slate', 'medical_white'], 'industrial_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stanceWidth = clamp(options.stanceWidth, 0.88, 1.16, 1.0);
    const hasAuxiliaryBattery = options.hasAuxiliaryBattery !== undefined ? Boolean(options.hasAuxiliaryBattery) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.18, 1.0);

    setAppliedOptions({ colorway, accentColor, stanceWidth, hasAuxiliaryBattery, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        industrial_yellow: { armor: '#E2A829', frame: '#323842', chrome: '#C4CFD9', rotor: '#D4A24C', strap: '#2D323A', rubber: '#22262C', glow: '#FF9E2C' },
        tactical_slate: { armor: '#4A5462', frame: '#262B34', chrome: '#B8C4D0', rotor: '#9AA8B8', strap: '#282C32', rubber: '#1E2228', glow: '#00E5FF' },
        medical_white: { armor: '#E4EAEF', frame: '#4C5664', chrome: '#D4DEE8', rotor: '#3B8C5A', strap: '#34404E', rubber: '#283038', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 0.84 * S,
        thighLen: 0.39 * S,
        shinLen: 0.35 * S,
        ankleH: 0.10 * S,
        legX: 0.155 * S * stanceWidth,
        railX: 0.095 * S,
        lumbarW: 0.34 * S,
        lumbarH: 0.23 * S,
        lumbarD: 0.145 * S,
        lumbarZ: -0.155 * S,
        rHipDrum: 0.068 * S,
        rKneeDrum: 0.058 * S,
        rAnkleDrum: 0.046 * S,
        rRotor: 0.072 * S,
        rPistonCyl: 0.022 * S,
        rPistonRod: 0.012 * S,
        rGauge: 0.044 * S,
        portX: 0.215 * S
    });

    const matArmor = makeMat('mat_exo_armor', 'primary_surface', {
        color: pal.armor,
        roughness: roleProfile.roughnessLadder?.armorOrPaint ?? 0.28,
        metalness: 0.18,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_exo_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: roleProfile.roughnessLadder?.innerFrame ?? 0.42,
        metalness: 0.52,
        hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_exo_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: roleProfile.roughnessLadder?.chromePiston ?? 0.18,
        metalness: 0.58,
        hdrMetalness: 0.94
    });
    const matRotor = makeMat('mat_exo_rotor', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matStrap = makeMat('mat_exo_strap', 'cloth_accent', {
        color: pal.strap,
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matRubber = makeMat('mat_exo_rubber', 'secondary_trim', {
        color: pal.rubber,
        roughness: roleProfile.roughnessLadder?.rubberTire ?? 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_exo_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_exo_armor) matByName.mat_exo_armor.color.set(p.armor);
        if (matByName.mat_exo_frame) matByName.mat_exo_frame.color.set(p.frame);
        if (matByName.mat_exo_chrome) matByName.mat_exo_chrome.color.set(p.chrome);
        if (matByName.mat_exo_rotor) matByName.mat_exo_rotor.color.set(p.rotor);
        if (matByName.mat_exo_strap) matByName.mat_exo_strap.color.set(p.strap);
        if (matByName.mat_exo_rubber) matByName.mat_exo_rubber.color.set(p.rubber);
        if (matByName.mat_exo_glow) {
            matByName.mat_exo_glow.color.set(g);
            setDayEmissive(matByName.mat_exo_glow, g, 0.30);
            setNightEmissive(matByName.mat_exo_glow, g, 1.50);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'exo_pelvis', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-20, 20], z: [-12, 12] }
    }));

    const lumbarCore = markNamedPart(makeMesh(
        'exo_lumbar_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lumbarW, L.lumbarH, L.lumbarD, 0.022 * S, 2, 2.55)),
        matFrame
    ));
    lumbarCore.position.set(0, 0.075 * S, L.lumbarZ);
    chassisPivot.add(lumbarCore);

    const lumbarArmor = markNamedPart(makeMesh(
        'exo_lumbar_armor',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lumbarW + 0.024 * S, L.lumbarH * 0.62, L.lumbarD * 0.72, 0.018 * S, 2, 2.55)),
        matArmor
    ));
    lumbarArmor.position.set(0, 0.115 * S, L.lumbarZ - 0.028 * S);
    chassisPivot.add(lumbarArmor);

    const rotorBay = makeMesh(
        'exo_rotor_bay',
        makeRecessedPanel(0.18 * S, 0.16 * S, 0.048 * S, 0.018 * S, 0.028 * S, 0.006 * S, { face: '-z' }),
        matFrame
    );
    rotorBay.position.set(0, 0.055 * S, L.lumbarZ - L.lumbarD * 0.5 - 0.018 * S);
    chassisPivot.add(rotorBay);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0, 0.055 * S, L.lumbarZ - L.lumbarD * 0.5 - 0.044 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rRotor, L.rRotor * 0.76, 0.48), 0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('exo_cooling_rotor', cogGeo, matRotor)));
    cogGeo.dispose();

    const rotorHubGeo = makeLatheProfile([[0, -0.020 * S], [0.028 * S, -0.020 * S], [0.028 * S, 0.022 * S], [0, 0.022 * S]], 12);
    rotorHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('exo_rotor_hub', rotorHubGeo, matChrome));
    rotorHubGeo.dispose();

    const matStencil = makeCanvasDecal('mat_exo_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1A1E24';
        ctx2d.fillRect(8, 12, w - 16, h - 24);
        ctx2d.fillStyle = '#F2C12E';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h - 12);
            ctx2d.lineTo(i * 44 + 22, h - 12);
            ctx2d.lineTo(i * 44 + 42, h - 42);
            ctx2d.lineTo(i * 44 + 20, h - 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('EXO-04', w * 0.5, h * 0.36, w - 36);
    }, { width: 256, height: 128, transparent: true });
    mountSurfaceDecal('exo_lumbar_stencil', lumbarArmor, matStencil, [0.16 * S, 0.075 * S], {
        face: '-z', offsetUV: [-0.065 * S, 0.015 * S], surfaceOffset: 0.0045 * S, parent: chassisPivot
    });

    const gaugeCapGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.024 * S], [L.rGauge * 0.84, 0.028 * S], [0, 0.028 * S]], 14);
    gaugeCapGeo.rotateX(-Math.PI * 0.5);
    const gaugeBody = makeMesh('exo_pressure_gauge_housing', gaugeCapGeo, matChrome);
    gaugeBody.position.set(0.115 * S, 0.132 * S, L.lumbarZ - L.lumbarD * 0.5 - 0.012 * S);
    chassisPivot.add(gaugeBody);
    gaugeCapGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_exo_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('exo_pressure_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '-z', shape: 'circle', surfaceOffset: 0.004 * S, parent: chassisPivot
    });

    const portFlangeGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.014 * S], [0.026 * S, 0.014 * S], [0.026 * S, 0.056 * S], [0, 0.056 * S]], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`exo_hydraulic_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matChrome);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.lumbarW * 0.5 - 0.010 * S), 0.065 * S, L.lumbarZ);
        chassisPivot.add(port);

        const yokePts = [
            [sgn * (L.lumbarW * 0.42), 0.05 * S, L.lumbarZ + 0.015 * S],
            [sgn * (L.legX + L.railX * 0.82), 0.042 * S, -0.105 * S],
            [sgn * (L.legX + L.railX), 0.022 * S, -0.028 * S],
            [sgn * (L.legX + L.railX), 0.0, 0.0]
        ];
        const yoke = makeMesh(
            `exo_pelvic_yoke_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeTaperedTube(yokePts, [0.028 * S, 0.026 * S, 0.026 * S, 0.028 * S], 12, 8, { profile: 'rect', aspect: 1.35 })),
            matFrame
        );
        chassisPivot.add(yoke);
    }
    portFlangeGeo.dispose();

    const beltPts = [];
    const beltHalfW = L.legX + 0.032 * S;
    for (let i = 0; i <= 14; i++) {
        const ang = -Math.PI * 0.78 + (i / 14) * (Math.PI * 1.56);
        beltPts.push([Math.sin(ang) * beltHalfW, 0.065 * S, Math.cos(ang) * 0.135 * S - 0.012 * S]);
    }
    const waistBelt = markNamedPart(makeMesh(
        'exo_waist_harness_belt',
        makeTaperedTube(beltPts, 0.024 * S, 18, 8, { profile: 'strap', aspect: 2.3, normalHint: [0, 1, 0] }),
        matStrap
    ));
    chassisPivot.add(waistBelt);

    const waistBuckle = makeMesh('exo_waist_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.058 * S, 0.028 * S, 0.008 * S, 2, 2.55)), matChrome);
    waistBuckle.position.set(0, 0.065 * S, 0.128 * S);
    chassisPivot.add(waistBuckle);

    const waistLed = makeMesh('exo_waist_status_led', makeRoundedBox(0.036 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
    waistLed.position.set(0, 0.065 * S, 0.141 * S);
    chassisPivot.add(waistLed);

    const asymCablePts = [
        [0.14 * S, 0.12 * S, L.lumbarZ + 0.02 * S],
        [L.legX + 0.04 * S, 0.095 * S, -0.095 * S],
        [L.legX + L.railX * 0.72, 0.055 * S, -0.045 * S]
    ];
    chassisPivot.add(makeMesh('exo_left_telemetry_conduit', makeTaperedTube(asymCablePts, 0.011 * S, 10, 8), matRubber));

    if (hasAuxiliaryBattery) {
        const battTray = markNamedPart(makeMesh(
            'exo_aux_battery_tray',
            bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.042 * S, 0.12 * S, 0.010 * S, 2, 2.5)),
            matFrame
        ));
        battTray.position.set(0, 0.20 * S, L.lumbarZ);
        chassisPivot.add(battTray);

        const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.145 * S, 0.092 * S, 0.014 * S, 2, 2.55));
        for (const sgn of [-1, 1]) {
            const cell = makeMesh(`exo_aux_battery_cell_${sgn > 0 ? 'l' : 'r'}`, cellGeo, matArmor);
            cell.position.set(sgn * 0.072 * S, 0.285 * S, L.lumbarZ);
            chassisPivot.add(cell);
        }
        cellGeo.dispose();

        const cagePts = [
            [-0.135 * S, 0.20 * S, L.lumbarZ],
            [-0.135 * S, 0.375 * S, L.lumbarZ - 0.012 * S],
            [0.135 * S, 0.375 * S, L.lumbarZ - 0.012 * S],
            [0.135 * S, 0.20 * S, L.lumbarZ]
        ];
        chassisPivot.add(makeMesh('exo_battery_roll_bar', makeTaperedTube(cagePts, 0.012 * S, 12, 8), matChrome));

        const battLed = makeMesh('exo_battery_charge_bar', makeRoundedBox(0.11 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
        battLed.position.set(0, 0.285 * S, L.lumbarZ - 0.048 * S);
        chassisPivot.add(battLed);
    }

    const hipDrumGeo = makeLatheProfile([
        [0, -0.036 * S], [L.rHipDrum, -0.036 * S], [L.rHipDrum, 0.028 * S],
        [L.rHipDrum * 0.78, 0.042 * S], [0, 0.042 * S]
    ], 16);
    const kneeDrumGeo = makeLatheProfile([
        [0, -0.032 * S], [L.rKneeDrum, -0.032 * S], [L.rKneeDrum, 0.026 * S],
        [L.rKneeDrum * 0.76, 0.038 * S], [0, 0.038 * S]
    ], 16);
    const ankleDrumGeo = makeLatheProfile([
        [0, -0.026 * S], [L.rAnkleDrum, -0.026 * S], [L.rAnkleDrum, 0.024 * S],
        [L.rAnkleDrum * 0.75, 0.032 * S], [0, 0.032 * S]
    ], 14);

    let legRPivot = null;
    let legLPivot = null;

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, chassisPivot, [sgn * L.legX, 0, 0], {
            role: `exo_hip_${side}`, order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-95, 35], z: sgn > 0 ? [-10, 35] : [-35, 10] }
        }));
        if (side === 'l') legLPivot = legPivot;
        else legRPivot = legPivot;

        const hipDrum = makeMesh(`exo_hip_servo_${side}`, hipDrumGeo, matFrame);
        hipDrum.rotation.z = -sgn * Math.PI * 0.5;
        hipDrum.position.set(sgn * L.railX, 0, 0);
        legPivot.add(hipDrum);

        const hipCap = makeMesh(`exo_hip_cap_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.095 * S, 0.095 * S, 0.010 * S, 2, 2.55)), matArmor);
        hipCap.position.set(sgn * (L.railX + 0.032 * S), 0, 0);
        legPivot.add(hipCap);

        makeStrutBetween(`exo_thigh_rail_f_${side}`, [sgn * L.railX, -0.015 * S, 0.026 * S], [sgn * L.railX, -L.thighLen + 0.015 * S, 0.022 * S], [0.018 * S, 0.016 * S], matFrame, { parent: legPivot });
        makeStrutBetween(`exo_thigh_rail_b_${side}`, [sgn * L.railX, -0.015 * S, -0.026 * S], [sgn * L.railX, -L.thighLen + 0.015 * S, -0.022 * S], [0.018 * S, 0.016 * S], matFrame, { parent: legPivot });

        const thighArmor = makeMesh(
            `exo_thigh_armor_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.thighLen * 0.64, 0.096 * S, 0.012 * S, 2, 2.55)),
            matArmor
        );
        thighArmor.position.set(sgn * (L.railX + 0.016 * S), -L.thighLen * 0.48, 0.008 * S);
        legPivot.add(thighArmor);

        const thighCuffPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = (sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5) - sgn * (i / 10) * Math.PI * 0.96;
            thighCuffPts.push([Math.sin(ang) * (L.railX - 0.004 * S), -L.thighLen * 0.52, Math.cos(ang) * 0.088 * S]);
        }
        legPivot.add(makeMesh(`exo_thigh_cuff_${side}`, makeTaperedTube(thighCuffPts, 0.018 * S, 12, 8, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] }), matStrap));

        const thighBuckle = makeMesh(`exo_thigh_buckle_${side}`, makeRoundedBox(0.044 * S, 0.032 * S, 0.018 * S, 0.005 * S, 1, 2.5), matChrome);
        thighBuckle.position.set(0, -L.thighLen * 0.52, 0.094 * S);
        legPivot.add(thighBuckle);

        if (side === 'l') {
            const sensorPod = makeMesh('exo_thigh_telemetry_pod_l', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.095 * S, 0.068 * S, 0.009 * S, 2, 2.5)), matFrame);
            sensorPod.position.set(L.railX + 0.042 * S, -L.thighLen * 0.36, 0.025 * S);
            const sensorLed = makeMesh('exo_thigh_telemetry_led_l', makeRoundedBox(0.012 * S, 0.042 * S, 0.016 * S, 0.003 * S, 1, 2.5), matGlow, false);
            sensorLed.position.set(L.railX + 0.060 * S, -L.thighLen * 0.36, 0.025 * S);
            legPivot.add(sensorPod, sensorLed);
        }

        const shinPivot = markNamedPart(mountPivotAtLocal(`shin_${side}_pivot`, legPivot, [0, -L.thighLen, 0], {
            role: `exo_knee_${side}`, order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [0, 125] }
        }));

        const kneeDrum = makeMesh(`exo_knee_servo_${side}`, kneeDrumGeo, matFrame);
        kneeDrum.rotation.z = -sgn * Math.PI * 0.5;
        kneeDrum.position.set(sgn * L.railX, 0, 0);
        shinPivot.add(kneeDrum);

        const kneeGlow = makeMesh(`exo_knee_status_${side}`, new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.014 * S, 10), matGlow, false);
        kneeGlow.rotation.z = Math.PI * 0.5;
        kneeGlow.position.set(sgn * (L.railX + 0.038 * S), 0, 0);
        shinPivot.add(kneeGlow);

        const kneeGuard = makeMesh(
            `exo_knee_guard_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.092 * S, 0.042 * S, 0.014 * S, 2, 2.55)),
            matArmor
        );
        kneeGuard.position.set(sgn * 0.022 * S, 0.012 * S, 0.088 * S);
        shinPivot.add(kneeGuard);
        makeStrutBetween(`exo_knee_guard_arm_${side}`, [sgn * L.railX, 0, 0.02 * S], [sgn * 0.038 * S, 0.012 * S, 0.080 * S], 0.013 * S, matFrame, { parent: shinPivot });

        makeStrutBetween(`exo_shin_rail_f_${side}`, [sgn * L.railX, -0.012 * S, 0.022 * S], [sgn * L.railX, -L.shinLen + 0.012 * S, 0.018 * S], [0.016 * S, 0.014 * S], matFrame, { parent: shinPivot });
        makeStrutBetween(`exo_shin_rail_b_${side}`, [sgn * L.railX, -0.012 * S, -0.022 * S], [sgn * L.railX, -L.shinLen + 0.012 * S, -0.018 * S], [0.016 * S, 0.014 * S], matFrame, { parent: shinPivot });

        const shinArmor = makeMesh(
            `exo_shin_armor_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.shinLen * 0.58, 0.082 * S, 0.010 * S, 2, 2.55)),
            matArmor
        );
        shinArmor.position.set(sgn * (L.railX + 0.014 * S), -L.shinLen * 0.48, 0.004 * S);
        shinPivot.add(shinArmor);

        const calfCuffPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = (sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5) + sgn * (i / 10) * Math.PI * 0.94;
            calfCuffPts.push([Math.sin(ang) * (L.railX - 0.008 * S), -L.shinLen * 0.46, Math.cos(ang) * 0.074 * S]);
        }
        shinPivot.add(makeMesh(`exo_calf_cuff_${side}`, makeTaperedTube(calfCuffPts, 0.016 * S, 12, 8, { profile: 'strap', aspect: 2.1, normalHint: [0, 1, 0] }), matStrap));

        const kneeClevisTop = makeMesh(`exo_knee_clevis_top_${side}`, makeRoundedBox(0.028 * S, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.5), matFrame);
        kneeClevisTop.position.set(sgn * (L.railX + 0.006 * S), -L.thighLen * 0.36, -0.044 * S);
        legPivot.add(kneeClevisTop);

        const kneeClevisBot = makeMesh(`exo_knee_clevis_bot_${side}`, makeRoundedBox(0.028 * S, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.5), matFrame);
        kneeClevisBot.position.set(sgn * (L.railX + 0.006 * S), -L.shinLen * 0.36, -0.042 * S);
        shinPivot.add(kneeClevisBot);

        buildTelescopingPiston(
            `knee_piston_${side}`,
            legPivot, [sgn * (L.railX + 0.010 * S), -L.thighLen * 0.36, -0.056 * S],
            shinPivot, [sgn * (L.railX + 0.010 * S), -L.shinLen * 0.36, -0.054 * S],
            [L.rPistonCyl, L.rPistonRod],
            { cylinder: matFrame, rod: matChrome }
        );

        const anklePivot = markNamedPart(mountPivotAtLocal(`ankle_${side}_pivot`, shinPivot, [0, -L.shinLen, 0], {
            role: `exo_ankle_${side}`, order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-35, 45], z: [-15, 15] }
        }));

        const ankleDrum = makeMesh(`exo_ankle_servo_${side}`, ankleDrumGeo, matFrame);
        ankleDrum.rotation.z = -sgn * Math.PI * 0.5;
        ankleDrum.position.set(sgn * L.railX, 0, 0);
        anklePivot.add(ankleDrum);

        makeStrutBetween(`exo_ankle_stirrup_v_${side}`, [sgn * L.railX, 0, 0], [sgn * L.railX, -0.068 * S, 0.012 * S], 0.017 * S, matFrame, { parent: anklePivot });
        makeStrutBetween(`exo_ankle_stirrup_h_${side}`, [sgn * L.railX, -0.068 * S, 0.012 * S], [0, -0.068 * S, 0.012 * S], 0.017 * S, matFrame, { parent: anklePivot });

        const footPlate = markNamedPart(makeMesh(
            `exo_footplate_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.032 * S, 0.275 * S, 0.008 * S, 2, 2.55)),
            matFrame
        ));
        footPlate.position.set(0, -0.064 * S, 0.048 * S);
        anklePivot.add(footPlate);

        const footSole = makeMesh(
            `exo_foot_sole_${side}`,
            makeRoundedBox(0.142 * S, 0.024 * S, 0.285 * S, 0.007 * S, 2, 2.5),
            matRubber
        );
        footSole.position.set(0, -L.ankleH + 0.012 * S, 0.048 * S);
        anklePivot.add(footSole);

        const toeBumper = makeMesh(
            `exo_toe_bumper_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.046 * S, 0.068 * S, 0.012 * S, 2, 2.55)),
            matArmor
        );
        toeBumper.position.set(0, -0.046 * S, 0.162 * S);
        anklePivot.add(toeBumper);

        const heelCounter = makeMesh(
            `exo_heel_counter_${side}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.114 * S, 0.064 * S, 0.044 * S, 0.010 * S, 2, 2.5)),
            matArmor
        );
        heelCounter.position.set(0, -0.036 * S, -0.072 * S);
        anklePivot.add(heelCounter);

        const instepPts = [
            [-0.062 * S, -0.056 * S, 0.062 * S],
            [-0.055 * S, -0.006 * S, 0.082 * S],
            [0, 0.008 * S, 0.088 * S],
            [0.055 * S, -0.006 * S, 0.082 * S],
            [0.062 * S, -0.056 * S, 0.062 * S]
        ];
        anklePivot.add(makeMesh(`exo_instep_strap_${side}`, makeTaperedTube(instepPts, 0.013 * S, 10, 8, { profile: 'strap', aspect: 2.0, normalHint: [0, 0, 1] }), matStrap));

        buildTelescopingPiston(
            `ankle_piston_${side}`,
            shinPivot, [sgn * (L.railX + 0.006 * S), -L.shinLen * 0.45, 0.042 * S],
            anklePivot, [sgn * (L.railX - 0.012 * S), -0.052 * S, 0.105 * S],
            [L.rPistonCyl * 0.78, L.rPistonRod * 0.78],
            { cylinder: matFrame, rod: matChrome }
        );
    }

    hipDrumGeo.dispose();
    kneeDrumGeo.dispose();
    ankleDrumGeo.dispose();

    addSocket('port_a', animGroup, [-L.portX, L.hipY + 0.065 * S, L.lumbarZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.hipY + 0.065 * S, L.lumbarZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('belt_pouch_l', chassisPivot, [L.lumbarW * 0.5 + 0.015 * S, 0.065 * S, -0.04 * S], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    if (legRPivot) {
        addSocket('hip_holster_r', legRPivot, [-(L.railX + 0.035 * S), -L.thighLen * 0.42, 0.01 * S], [0, -Math.PI * 0.5, 0], { accepts: ['tool', 'weapon_ranged'] });
    }

    addAutoCollider(chassisPivot, { name: 'col_exo_pelvis', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    if (legLPivot) addAutoCollider(legLPivot, { name: 'col_exo_leg_l', type: 'capsule', parentNode: legLPivot, layer: 'mechanism' });
    if (legRPivot) addAutoCollider(legRPivot, { name: 'col_exo_leg_r', type: 'capsule', parentNode: legRPivot, layer: 'mechanism' });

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