// Asset: mech_ankle_joint | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Dual-axis mech ankle gimbal with concentric harmonic spur gear, twin Achilles telescoping pistons, and removable armor shroud.

export const meta = {
    id: 'mech_ankle_joint',
    name: 'Mech Ankle Joint',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hydraulic_actuator'],
    sceneTags: ['mech', 'ankle', 'joint', 'actuator', 'hydraulic', 'gear', 'factory', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titan_industrial', options: ['titan_industrial', 'ace_white_cobalt', 'olive_tactical'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gearTeeth: { type: 'number', group: 'proportion', default: 14, min: 10, max: 18, step: 2 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        hasToeClaws: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titan Heavy Gimbal', values: { colorway: 'titan_industrial', accentColor: '', gearTeeth: 14, hasArmorShroud: true, hasToeClaws: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Frame', values: { colorway: 'olive_tactical', accentColor: '', gearTeeth: 10, hasArmorShroud: false, hasToeClaws: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ace Actuator', values: { colorway: 'ace_white_cobalt', accentColor: '', gearTeeth: 18, hasArmorShroud: true, hasToeClaws: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Telemetry Active', values: { colorway: 'titan_industrial', accentColor: '#00E5FF', gearTeeth: 12, hasArmorShroud: true, hasToeClaws: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Exposed Inner Frame', values: { colorway: 'ace_white_cobalt', accentColor: '#FF9E2C', gearTeeth: 16, hasArmorShroud: false, hasToeClaws: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_knee_actuator', 'mech_hydraulic_hip', 'mech_servomotor_core', 'mech_armor_foot_pad'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, attachCenteredSpinMesh,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, bakeConvexEdgeHighlight,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titan_industrial', 'ace_white_cobalt', 'olive_tactical'], 'titan_industrial');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gearTeeth = clampInt(options.gearTeeth, 10, 18, 14);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const hasToeClaws = options.hasToeClaws !== undefined ? Boolean(options.hasToeClaws) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gearTeeth, hasArmorShroud, hasToeClaws, nightMode, scale: S });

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
        titan_industrial: { armor: '#D88C28', frame: '#3A414A', gear: '#D4A24C', chrome: '#DCE4EC', rubber: '#23272E', hose: '#49525E', glow: '#FF9E2C' },
        ace_white_cobalt: { armor: '#E6ECF2', frame: '#2E3642', gear: '#B8C4D0', chrome: '#EEF4FA', rubber: '#22262E', hose: '#2F6FD6', glow: '#00E5FF' },
        olive_tactical: { armor: '#556347', frame: '#333940', gear: '#C69A4B', chrome: '#CFD8E2', rubber: '#202429', hose: '#4A4338', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.titan_industrial;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        soleH: 0.09 * S,
        baseW: 0.86 * S,
        baseH: 0.24 * S,
        baseD: 1.06 * S,
        yokeX: 0.34 * S,
        yokeW: 0.14 * S,
        ankleY: 0.60 * S,
        rAxle: 0.125 * S,
        rGear: 0.27 * S,
        rGauge: 0.11 * S,
        rollOffsetY: 0.24 * S,
        shinCollarTopY: 0.56 * S,
        rCollar: 0.24 * S,
        rHose: 0.024 * S
    });

    const matArmor = makeMat('mat_ankle_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.44,
        metalness: 0.26,
        hdrMetalness: 0.56,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_ankle_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.50,
        hdrMetalness: 0.84,
        microKind: 'metal'
    });
    const matGear = makeMat('mat_ankle_gear', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_ankle_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_ankle_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matHose = makeMat('mat_ankle_hose', 'secondary_trim', {
        color: pal.hose,
        roughness: 0.68,
        metalness: 0.08,
        microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_ankle_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titan_industrial;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ankle_armor) matByName.mat_ankle_armor.color.set(p.armor);
        if (matByName.mat_ankle_frame) matByName.mat_ankle_frame.color.set(p.frame);
        if (matByName.mat_ankle_gear) matByName.mat_ankle_gear.color.set(p.gear);
        if (matByName.mat_ankle_chrome) matByName.mat_ankle_chrome.color.set(p.chrome);
        if (matByName.mat_ankle_hose) matByName.mat_ankle_hose.color.set(p.hose);
        if (matByName.mat_ankle_beacon) {
            matByName.mat_ankle_beacon.color.set(g);
            setDayEmissive(matByName.mat_ankle_beacon, g, 0.32);
            setNightEmissive(matByName.mat_ankle_beacon, g, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'base_chassis', order: 'XYZ', axes: []
    }));

    const footBaseGroup = makeGroup('ankle_foot_base_grp');
    chassisPivot.add(footBaseGroup);

    const frontSole = markNamedPart(makeMesh('ankle_front_sole', makeRoundedBox(L.baseW * 0.94, L.soleH, 0.50 * S, 0.022 * S, 2, L.smooth), matRubber));
    frontSole.position.set(0, L.soleH * 0.5, 0.24 * S);
    const rearSole = markNamedPart(makeMesh('ankle_rear_sole', makeRoundedBox(L.baseW * 0.84, L.soleH, 0.42 * S, 0.022 * S, 2, L.smooth), matRubber));
    rearSole.position.set(0, L.soleH * 0.5, -0.30 * S);
    footBaseGroup.add(frontSole, rearSole);

    const soleBridge = makeMesh('ankle_sole_bridge', makeRoundedBox(0.54 * S, 0.07 * S, 0.24 * S, 0.015 * S, 2, L.smooth), matFrame);
    soleBridge.position.set(0, L.soleH * 0.72, -0.04 * S);
    footBaseGroup.add(soleBridge);

    const treadGeo = makeRoundedBox(L.baseW * 0.86, 0.024 * S, 0.06 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const tr = makeMesh(`ankle_tread_rib_${i + 1}`, treadGeo, matFrame);
        tr.position.set(0, L.soleH + 0.006 * S, 0.09 * S + i * 0.14 * S);
        footBaseGroup.add(tr);
    }
    treadGeo.dispose();

    const carriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.88, L.baseH, L.baseD * 0.76, 0.036 * S, 2, L.smooth));
    const carriage = markNamedPart(makeMesh('ankle_lower_carriage', carriageGeo, matFrame));
    carriage.position.set(0, L.soleH + L.baseH * 0.5 - 0.01 * S, -0.02 * S);
    footBaseGroup.add(carriage);
    carriageGeo.dispose();

    const matHazard = makeCanvasDecal('mat_ankle_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EAB308';
        for (let x = -h; x < w + h; x += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0);
            ctx2d.lineTo(x + 28, 0);
            ctx2d.lineTo(x - 16, h);
            ctx2d.lineTo(x - 44, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(28, 34, w - 56, h - 68);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('TORQUE 480 kN', w * 0.5, h * 0.5, w - 80);
    }, { width: 512, height: 160, transparent: false, roughness: 0.45, metalness: 0.12 });
    mountSurfaceDecal('ankle_carriage_hazard', carriage, matHazard, [0.46 * S, 0.14 * S], {
        face: '+y', offsetUV: [0, -0.26 * S], surfaceOffset: 0.005 * S, parent: footBaseGroup
    });

    const heelSpur = markNamedPart(makeMesh('ankle_heel_spur', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.16 * S, 0.24 * S, 0.028 * S, 2, L.smooth)), matArmor));
    heelSpur.position.set(0, L.soleH + 0.09 * S, -0.44 * S);
    footBaseGroup.add(heelSpur);

    const bayGeoL = makeRecessedPanel(0.06 * S, 0.14 * S, 0.44 * S, 0.026 * S, 0.025 * S, 0.008 * S, { upAxis: '+x' });
    const bayL = makeMesh('ankle_side_bay_l', bayGeoL, matArmor);
    bayL.position.set(L.baseW * 0.44 + 0.015 * S, L.soleH + L.baseH * 0.48, -0.02 * S);
    const bayGeoR = makeRecessedPanel(0.06 * S, 0.14 * S, 0.44 * S, 0.026 * S, 0.025 * S, 0.008 * S, { upAxis: '-x' });
    const bayR = makeMesh('ankle_side_bay_r', bayGeoR, matArmor);
    bayR.position.set(-(L.baseW * 0.44 + 0.015 * S), L.soleH + L.baseH * 0.48, -0.02 * S);
    footBaseGroup.add(bayL, bayR);
    bayGeoL.dispose();
    bayGeoR.dispose();

    const yokeProfile = [
        [-0.22 * S, 0],
        [0.22 * S, 0],
        [0.16 * S, 0.34 * S],
        [0.11 * S, 0.45 * S],
        [-0.11 * S, 0.45 * S],
        [-0.16 * S, 0.34 * S]
    ];
    const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeProfile, L.yokeW, 0.016 * S, { axis: 'x', cornerRadius: 0.024 * S, bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const yoke = markNamedPart(makeMesh(`ankle_clevis_yoke_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matFrame));
        yoke.position.set(sgn * L.yokeX, L.soleH + L.baseH * 0.78, 0);
        footBaseGroup.add(yoke);
    }
    yokeGeo.dispose();

    const boltGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ankle_carriage_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * 0.31 * S, L.soleH + L.baseH - 0.006 * S, sz * 0.28 * S);
            footBaseGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    if (hasToeClaws) {
        const clawProfile = [
            [0, 0],
            [0.34 * S, 0],
            [0.38 * S, 0.05 * S],
            [0.24 * S, 0.14 * S],
            [0, 0.16 * S]
        ];
        const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawProfile, 0.20 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2 }));
        const clawPadGeo = makeRoundedBox(0.18 * S, 0.055 * S, 0.22 * S, 0.014 * S, 2, L.smooth);
        for (const sgn of [-1, 1]) {
            const claw = markNamedPart(makeMesh(`ankle_toe_claw_${sgn > 0 ? 'l' : 'r'}`, clawGeo, matArmor));
            claw.position.set(sgn * 0.24 * S, L.soleH * 0.42, 0.34 * S);
            const pad = makeMesh(`ankle_toe_pad_${sgn > 0 ? 'l' : 'r'}`, clawPadGeo, matRubber);
            pad.position.set(sgn * 0.24 * S, 0.03 * S, 0.56 * S);
            footBaseGroup.add(claw, pad);
        }
        clawGeo.dispose();
        clawPadGeo.dispose();
    }

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', chassisPivot, [L.yokeX + L.yokeW * 0.5 + 0.065 * S, L.ankleY, 0], {
        role: 'harmonic_gear', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(gearTeeth, L.rGear, L.rGear * 0.80, 0.46), 0.095 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }));
    const gearMesh = markNamedPart(makeMesh('ankle_harmonic_gear', cogGeo, matGear));
    attachCenteredSpinMesh(gearPivot, gearMesh, 'x', { autoRecenter: true });
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.075 * S], [0.11 * S, -0.075 * S], [0.13 * S, -0.05 * S],
        [0.13 * S, 0.05 * S], [0.095 * S, 0.08 * S], [0, 0.08 * S]
    ], 14);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('ankle_gear_hub_cap', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    const gearRingGeo = new THREE.TorusGeometry(L.rGear * 0.54, 0.018 * S, 8, 18);
    gearRingGeo.rotateY(Math.PI * 0.5);
    const gearRing = makeMesh('ankle_gear_inner_ring', gearRingGeo, matChrome);
    gearRing.position.set(0.052 * S, 0, 0);
    gearPivot.add(gearRing);
    gearRingGeo.dispose();

    const manifoldPod = markNamedPart(makeMesh('ankle_telemetry_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, 0.30 * S, 0.024 * S, 2, L.smooth)), matFrame));
    manifoldPod.position.set(-(L.yokeX + L.yokeW * 0.5 + 0.07 * S), L.ankleY - 0.02 * S, 0);
    footBaseGroup.add(manifoldPod);

    const dialHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.036 * S],
        [L.rGauge * 0.98, 0.048 * S], [0, 0.048 * S]
    ], 18);
    dialHousingGeo.rotateZ(Math.PI * 0.5);
    const dialHousing = makeMesh('ankle_pressure_dial_bezel', dialHousingGeo, matChrome);
    dialHousing.position.set(-(L.yokeX + L.yokeW * 0.5 + 0.145 * S), L.ankleY + 0.02 * S, 0.02 * S);
    footBaseGroup.add(dialHousing);
    dialHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_ankle_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let a = -210; a <= 30; a += 30) {
            const rad = (a * Math.PI) / 180;
            ctx2d.strokeStyle = a >= -30 ? '#EF4444' : '#94A3B8';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(rad) * w * 0.30, h * 0.5 + Math.sin(rad) * w * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(rad) * w * 0.39, h * 0.5 + Math.sin(rad) * w * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E2E8F0';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.74, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('ankle_pressure_gauge_face', dialHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: footBaseGroup
    });

    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.09 * S, 0.03 * S], [0.068 * S, 0.03 * S], [0.068 * S, 0.12 * S], [0, 0.12 * S]
    ], 12);
    portFlangeGeo.rotateX(-Math.PI * 0.5);
    const rearPortMesh = makeMesh('ankle_rear_hydraulic_port', portFlangeGeo, matChrome);
    rearPortMesh.position.set(-0.24 * S, L.soleH + 0.18 * S, -0.44 * S);
    footBaseGroup.add(rearPortMesh);
    portFlangeGeo.dispose();

    const anklePitchPivot = markNamedPart(mountPivotAtLocal('ankle_pitch_pivot', chassisPivot, [0, L.ankleY, 0], {
        role: 'ankle_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const anklePitchOffset = makeOffsetGroup(anklePitchPivot, 'ankle_pitch_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const axleGeo = makeLatheProfile([
        [0, -(L.yokeX + 0.06 * S)], [L.rAxle, -(L.yokeX + 0.06 * S)],
        [L.rAxle * 1.18, -0.22 * S], [L.rAxle * 1.18, 0.22 * S],
        [L.rAxle, L.yokeX + 0.06 * S], [0, L.yokeX + 0.06 * S]
    ], 18);
    axleGeo.rotateZ(-Math.PI * 0.5);
    anklePitchOffset.add(markNamedPart(makeMesh('ankle_main_axle_drum', axleGeo, matChrome)));
    axleGeo.dispose();

    const drumSleeve = markNamedPart(makeMesh('ankle_drum_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.28 * S, 0.34 * S, 0.04 * S, 2, L.smooth)), matFrame));
    drumSleeve.position.set(0, 0.04 * S, 0);
    anklePitchOffset.add(drumSleeve);

    const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.07 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`ankle_rear_heatsink_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, -0.05 * S + f * 0.052 * S, -0.18 * S);
        anklePitchOffset.add(fin);
    }
    finGeo.dispose();

    const ankleRollPivot = markNamedPart(mountPivotAtLocal('ankle_roll_pivot', anklePitchOffset, [0, L.rollOffsetY, 0], {
        role: 'ankle_roll', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-22, 22] }
    }));
    const ankleRollOffset = makeOffsetGroup(ankleRollPivot, 'ankle_roll_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const rollPinGeo = makeLatheProfile([[0, -0.18 * S], [0.075 * S, -0.18 * S], [0.075 * S, 0.18 * S], [0, 0.18 * S]], 14);
    rollPinGeo.rotateX(Math.PI * 0.5);
    ankleRollOffset.add(markNamedPart(makeMesh('ankle_roll_trunnion_pin', rollPinGeo, matChrome)));
    rollPinGeo.dispose();

    const shinYoke = markNamedPart(makeMesh('ankle_upper_shin_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.44 * S, 0.042 * S, 2, L.smooth)), matFrame));
    shinYoke.position.set(0, 0.22 * S, 0);
    ankleRollOffset.add(shinYoke);

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.18, 0], [L.rCollar * 1.18, 0.065 * S],
        [L.rCollar * 0.96, 0.075 * S], [L.rCollar * 0.96, 0.18 * S],
        [L.rCollar * 0.68, 0.18 * S], [L.rCollar * 0.68, 0.12 * S], [0, 0.12 * S]
    ], 20);
    const shinCollar = markNamedPart(makeMesh('ankle_shin_mount_collar', collarGeo, matChrome));
    shinCollar.position.set(0, 0.38 * S, 0);
    ankleRollOffset.add(shinCollar);
    collarGeo.dispose();

    const collarBoltGeo = makeRoundedBox(0.036 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const cb = makeMesh(`ankle_collar_bolt_${i + 1}`, collarBoltGeo, matGear);
        cb.position.set(Math.cos(ang) * L.rCollar * 1.04, 0.45 * S, Math.sin(ang) * L.rCollar * 1.04);
        ankleRollOffset.add(cb);
    }
    collarBoltGeo.dispose();

    const ledStripGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    const ledFront = makeMesh('ankle_status_led_front', ledStripGeo, matGlow, false);
    ledFront.position.set(0, 0.32 * S, 0.225 * S);
    const ledRear = makeMesh('ankle_status_led_rear', ledStripGeo, matGlow, false);
    ledRear.position.set(0, 0.32 * S, -0.225 * S);
    ankleRollOffset.add(ledFront, ledRear);
    ledStripGeo.dispose();

    const clevisGeo = makeRoundedBox(0.09 * S, 0.09 * S, 0.11 * S, 0.016 * S, 2, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ptA = [sgn * 0.21 * S, L.soleH + L.baseH * 0.72, -0.37 * S];
        const ptB = [sgn * 0.20 * S, 0.30 * S, -0.23 * S];

        const botClevis = makeMesh(`ankle_piston_clevis_bot_${tag}`, clevisGeo, matFrame);
        botClevis.position.set(ptA[0], ptA[1], ptA[2]);
        footBaseGroup.add(botClevis);

        const topClevis = makeMesh(`ankle_piston_clevis_top_${tag}`, clevisGeo, matFrame);
        topClevis.position.set(ptB[0], ptB[1], ptB[2]);
        ankleRollOffset.add(topClevis);

        buildTelescopingPiston(
            `achilles_piston_${tag}`,
            chassisPivot, ptA,
            ankleRollOffset, ptB,
            [0.044 * S, 0.025 * S],
            { cylinder: matArmor, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.45 }
        );
    }
    clevisGeo.dispose();

    const hosePtsL = [
        [0.24 * S, 0.20 * S, 0.16 * S],
        [0.34 * S, 0.10 * S, 0.24 * S],
        [0.36 * S, -0.06 * S, 0.20 * S],
        [0.26 * S, -0.18 * S, 0.12 * S]
    ];
    const hosePtsR = [
        [-0.24 * S, 0.20 * S, -0.14 * S],
        [-0.36 * S, 0.10 * S, -0.20 * S],
        [-0.38 * S, -0.06 * S, -0.16 * S],
        [-0.26 * S, -0.18 * S, -0.10 * S]
    ];
    const hoseGeoL = makeTaperedTube(hosePtsL, L.rHose, 16, 10);
    const hoseGeoR = makeTaperedTube(hosePtsR, L.rHose, 16, 10);
    ankleRollOffset.add(
        makeMesh('ankle_hydraulic_hose_l', hoseGeoL, matHose),
        makeMesh('ankle_hydraulic_hose_r', hoseGeoR, matHose)
    );
    hoseGeoL.dispose();
    hoseGeoR.dispose();

    makeStrutBetween('ankle_front_brace_l', [0.28 * S, L.soleH + L.baseH * 0.65, 0.24 * S], [L.yokeX, L.ankleY - 0.10 * S, 0.08 * S], 0.028 * S, matChrome, { embed: 0.02 * S, parent: footBaseGroup });
    makeStrutBetween('ankle_front_brace_r', [-0.28 * S, L.soleH + L.baseH * 0.65, 0.24 * S], [-L.yokeX, L.ankleY - 0.10 * S, 0.08 * S], 0.028 * S, matChrome, { embed: 0.02 * S, parent: footBaseGroup });

    if (hasArmorShroud) {
        const greaveGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.44 * S, 0.11 * S, 0.026 * S, 2, L.smooth, 0.86));
        const greave = markNamedPart(makeMesh('ankle_front_shin_greave', greaveGeo, matArmor));
        greave.position.set(0, 0.16 * S, 0.27 * S);
        greave.rotation.x = -0.16;
        ankleRollOffset.add(greave);
        greaveGeo.dispose();

        const matUnitStencil = makeCanvasDecal('mat_ankle_unit_stencil', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#1E242E';
            ctx2d.fillRect(16, 20, w - 32, 46);
            ctx2d.fillStyle = '#F8FAFC';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('UNIT-07 // MK-IV', w * 0.5, 43, w - 48);
            ctx2d.strokeStyle = '#1E242E';
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(20, 82, w - 40, h - 102);
            ctx2d.fillStyle = '#1E242E';
            ctx2d.font = 'bold 48px sans-serif';
            ctx2d.fillText('AJ-16C', w * 0.5, 146, w - 60);
        }, { width: 256, height: 220, roughness: 0.42, metalness: 0.10 });
        mountSurfaceDecal('ankle_greave_stencil', greave, matUnitStencil, [0.30 * S, 0.26 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: ankleRollOffset
        });

        const sideShieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.28 * S, 0.34 * S, 0.022 * S, 2, L.smooth));
        for (const sgn of [-1, 1]) {
            const shield = markNamedPart(makeMesh(`ankle_side_armor_${sgn > 0 ? 'l' : 'r'}`, sideShieldGeo, matArmor));
            shield.position.set(sgn * 0.31 * S, 0.22 * S, 0.02 * S);
            shield.rotation.z = -sgn * 0.12;
            ankleRollOffset.add(shield);
        }
        sideShieldGeo.dispose();
    }

    addSocket('port_a', ankleRollOffset, [0, L.shinCollarTopY, 0], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [-0.24 * S, L.soleH + 0.18 * S, -0.56 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(footBaseGroup, { name: 'col_ankle_foot_base', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(ankleRollOffset, { name: 'col_ankle_shin_yoke', type: 'box', parentNode: ankleRollPivot, layer: 'mechanism' });
    addAutoCollider(gearPivot, { name: 'col_ankle_gear_drive', type: 'box', parentNode: gearPivot, layer: 'mechanism' });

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