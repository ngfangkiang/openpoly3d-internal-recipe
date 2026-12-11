// Asset: mech_ankle_hydraulic_piston | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_ankle_hydraulic_piston',
    name: 'Mech Ankle Hydraulic Piston',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_actuator', 'pipe_ports'],
    sceneTags: ['mech', 'ankle', 'hydraulic', 'piston', 'actuator', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'titan_cobalt', 'gunmetal_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        hasAccumulator: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Full Rig',
            values: { colorway: 'hazard_yellow', accentColor: '', teethCount: 12, hasArmorShroud: true, hasAccumulator: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stripped Actuator',
            values: { colorway: 'gunmetal_brass', accentColor: '', teethCount: 8, hasArmorShroud: false, hasAccumulator: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Titan 16-Tooth Rig',
            values: { colorway: 'titan_cobalt', accentColor: '', teethCount: 16, hasArmorShroud: true, hasAccumulator: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', teethCount: 12, hasArmorShroud: true, hasAccumulator: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Exposed Piston Service Rig',
            values: { colorway: 'titan_cobalt', accentColor: '#FF9E2C', teethCount: 14, hasArmorShroud: false, hasAccumulator: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: [
        'mech_knee_servo_joint',
        'industrial_hydraulic_press',
        'heavy_mech_foot_assembly',
        'factory_coolant_manifold'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'titan_cobalt', 'gunmetal_brass'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const hasAccumulator = options.hasAccumulator !== undefined ? Boolean(options.hasAccumulator) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasArmorShroud, hasAccumulator, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { armor: '#D99B26', frame: '#3A414A', brass: '#D4A24C', rubber: '#22262E', chrome: '#DCE4EC', hose: '#2B3038', glow: '#FF9E2C' },
        titan_cobalt: { armor: '#2F6FD6', frame: '#343C47', brass: '#C8A45D', rubber: '#1F242C', chrome: '#E2E9F0', hose: '#292F3A', glow: '#00E5FF' },
        gunmetal_brass: { armor: '#525964', frame: '#2E343D', brass: '#D4A24C', rubber: '#1E2229', chrome: '#CFD8E2', hose: '#2A2D33', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padH: 0.045 * S,
        baseW: 1.24 * S,
        baseH: 0.14 * S,
        baseD: 1.12 * S,
        deckY: 0.185 * S,
        axleY: 0.56 * S,
        shinH: 0.78 * S,
        rAxle: 0.095 * S,
        rGear: 0.22 * S,
        rPistonCyl: 0.056 * S,
        rPistonRod: 0.032 * S,
        rRearCyl: 0.068 * S,
        rRearRod: 0.038 * S,
        rAccum: 0.105 * S,
        rValve: 0.105 * S,
        rGauge: 0.088 * S,
        pistonX: 0.265 * S,
        accumX: -0.45 * S,
        accumZ: -0.18 * S,
        gearX: 0.43 * S
    });

    const matArmor = makeMat('mat_ankle_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.34, metalness: 0.30, hdrMetalness: 0.58,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_ankle_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matChrome = makeMat('mat_ankle_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_ankle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_ankle_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matValve = makeMat('mat_ankle_valve', 'metal_hardware', {
        color: pal.armor, roughness: 0.30, metalness: 0.42, hdrMetalness: 0.78, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_ankle_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matHose = makeMat('mat_ankle_hose', 'secondary_trim', {
        color: pal.hose, roughness: 0.74, metalness: 0.08, microKind: 'knurled_grip'
    });
    const matGlow = makeMat('mat_ankle_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ankle_armor) matByName.mat_ankle_armor.color.set(p.armor);
        if (matByName.mat_ankle_frame) matByName.mat_ankle_frame.color.set(p.frame);
        if (matByName.mat_ankle_brass) matByName.mat_ankle_brass.color.set(p.brass);
        if (matByName.mat_ankle_gear) matByName.mat_ankle_gear.color.set(p.brass);
        if (matByName.mat_ankle_valve) matByName.mat_ankle_valve.color.set(p.armor);
        if (matByName.mat_ankle_beacon) {
            matByName.mat_ankle_beacon.color.set(g);
            setDayEmissive(matByName.mat_ankle_beacon, g, 0.30);
            setNightEmissive(matByName.mat_ankle_beacon, g, 1.55);
        }
    });

    // 1. Rubber Vibration Pads & Anchored Foot-Plate Plinth
    const padGeo = makeRoundedBox(0.28 * S, L.padH, 0.24 * S, 0.012 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`ankle_rubber_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * 0.44 * S, L.padH * 0.5, sz * 0.38 * S);
            animGroup.add(pad);
        }
    }
    padGeo.dispose();

    const basePlate = markNamedPart(makeMesh(
        'ankle_base_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.45)),
        matFrame
    ));
    basePlate.position.set(0, L.padH + L.baseH * 0.5 - 0.008 * S, 0);
    animGroup.add(basePlate);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.028 * S], [0.032 * S, 0.038 * S], [0, 0.038 * S]
    ], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`ankle_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * 0.52 * S, L.deckY - 0.012 * S, sz * 0.44 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Central Hydraulic Manifold Block & Twin Clevis Cheeks
    const manifold = markNamedPart(makeMesh(
        'ankle_manifold_block',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.46 * S, 0.34 * S, 0.44 * S, 0.045 * S, 0.035 * S, 0.014 * S, { upAxis: '+z' })),
        matFrame
    ));
    manifold.position.set(0, L.deckY + 0.16 * S, -0.02 * S);
    animGroup.add(manifold);

    const finGeo = makeRoundedBox(0.38 * S, 0.026 * S, 0.055 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`ankle_rear_fin_${i + 1}`, finGeo, matArmor);
        fin.position.set(0, L.deckY + 0.07 * S + i * 0.068 * S, -0.255 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const cheekPts = [
        [-0.19 * S, 0], [0.19 * S, 0], [0.15 * S, 0.28 * S],
        [0.10 * S, 0.44 * S], [-0.10 * S, 0.44 * S], [-0.15 * S, 0.28 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.072 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const cheek = markNamedPart(makeMesh(`ankle_clevis_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matArmor));
        cheek.position.set(sx * 0.165 * S, L.deckY - 0.01 * S, 0);
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, -0.44 * S], [L.rAxle * 0.72, -0.44 * S], [L.rAxle * 0.72, -0.34 * S],
        [L.rAxle, -0.34 * S], [L.rAxle, 0.34 * S],
        [L.rAxle * 0.72, 0.34 * S], [L.rAxle * 0.72, 0.48 * S], [0, 0.48 * S]
    ], 16);
    shaftGeo.rotateZ(-Math.PI * 0.5);
    const axleShaft = markNamedPart(makeMesh('ankle_trunnion_shaft', shaftGeo, matChrome));
    axleShaft.position.set(0, L.axleY, 0);
    animGroup.add(axleShaft);
    shaftGeo.dispose();

    // Lower piston trunnion lug blocks on base plate (front twin + rear center)
    const lugGeo = makeRoundedBox(0.14 * S, 0.13 * S, 0.15 * S, 0.018 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const frontLug = makeMesh(`ankle_front_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matFrame);
        frontLug.position.set(sx * L.pistonX, L.deckY + 0.055 * S, 0.38 * S);
        animGroup.add(frontLug);
    }
    const rearLug = makeMesh('ankle_rear_lug', lugGeo, matFrame);
    rearLug.position.set(0, L.deckY + 0.06 * S, -0.40 * S);
    animGroup.add(rearLug);
    lugGeo.dispose();

    // 3. Pressure Gauge (Circular Dial with clipCircle) + Status Beacon
    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.045 * S],
        [L.rGauge * 0.96, 0.058 * S], [0, 0.058 * S]
    ], 18);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('ankle_gauge_housing', gaugeGeo, matBrass));
    gaugeBody.position.set(0, L.deckY + 0.19 * S, 0.185 * S);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const matGauge = makeCanvasDecal('mat_ankle_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const ang = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 6 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = 7;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const dialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('ankle_gauge_dial', gaugeBody, matGauge, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBase = makeMesh('ankle_beacon_collar', makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.032 * S], [0.042 * S, 0.046 * S], [0, 0.046 * S]
    ], 12), matFrame);
    beaconBase.position.set(0.45 * S, L.deckY - 0.01 * S, -0.34 * S);
    const beaconDome = makeMesh('ankle_status_beacon', new THREE.SphereGeometry(0.046 * S, 12, 10), matGlow, false);
    beaconDome.position.set(0.45 * S, L.deckY + 0.048 * S, -0.34 * S);
    animGroup.add(beaconBase, beaconDome);

    // 4. Pipe Flange Ports (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.125 * S, 0.035 * S], [0.095 * S, 0.035 * S],
        [0.095 * S, 0.14 * S], [0.072 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = markNamedPart(makeMesh(`ankle_pipe_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * 0.22 * S, L.deckY + 0.14 * S, -0.14 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 5. Coaxial Torque-Assist Spur Gear (Mandatory rotary_mechanism gear_pivot, X-axis)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.axleY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(teethCount, L.rGear, L.rGear * 0.78, 0.46),
        0.072 * S, 0.012 * S, { axis: 'x', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('ankle_torque_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([
        [0, -0.052 * S], [0.095 * S, -0.052 * S], [0.095 * S, 0.052 * S], [0, 0.052 * S]
    ], 14);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('ankle_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    // 6. Articulated Upper Shin Yoke (ankle_hinge_pivot -> ankle_hinge_offset)
    const ankleHingePivot = markNamedPart(mountPivotAtLocal('ankle_hinge_pivot', animGroup, [0, L.axleY, 0], {
        role: 'ankle_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-26, 26] }
    }));
    const ankleHingeOffset = makeOffsetGroup(ankleHingePivot, 'ankle_hinge_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

    const bearingGeo = makeLatheProfile([
        [0, -0.115 * S], [0.135 * S, -0.115 * S], [0.145 * S, -0.08 * S],
        [0.145 * S, 0.08 * S], [0.135 * S, 0.115 * S], [0, 0.115 * S]
    ], 16);
    bearingGeo.rotateZ(-Math.PI * 0.5);
    ankleHingeOffset.add(markNamedPart(makeMesh('ankle_bearing_drum', bearingGeo, matFrame)));
    bearingGeo.dispose();

    const shinColumn = markNamedPart(makeMesh(
        'ankle_shin_column',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.shinH * 0.88, 0.28 * S, 0.028 * S, 2, 2.45)),
        matFrame
    ));
    shinColumn.position.set(0, L.shinH * 0.46, 0);
    ankleHingeOffset.add(shinColumn);

    const shinCrossbar = markNamedPart(makeMesh(
        'ankle_shin_crossbar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.16 * S, 0.44 * S, 0.026 * S, 2, 2.45)),
        matArmor
    ));
    shinCrossbar.position.set(0, L.shinH - 0.14 * S, 0);
    ankleHingeOffset.add(shinCrossbar);

    const topCollar = markNamedPart(makeMesh(
        'ankle_shin_top_flange',
        makeLatheProfile([
            [0, 0], [0.22 * S, 0], [0.22 * S, 0.055 * S], [0.16 * S, 0.075 * S],
            [0.16 * S, 0.125 * S], [0, 0.125 * S]
        ], 18),
        matFrame
    ));
    topCollar.position.set(0, L.shinH - 0.07 * S, 0);
    ankleHingeOffset.add(topCollar);

    const statusStrip = makeMesh('ankle_shin_led_strip', makeRoundedBox(0.18 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.5), matGlow, false);
    statusStrip.position.set(0, L.shinH - 0.14 * S, 0.222 * S);
    ankleHingeOffset.add(statusStrip);

    // Hazard Spec Stencil on Upper Shin Crossbar
    const matStencil = makeCanvasDecal('mat_ankle_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A932';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 30, 0);
            ctx2d.lineTo(i * 64 - 10, 44);
            ctx2d.lineTo(i * 64 - 40, 44);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HYD-09 // 420 BAR', w * 0.5, 118, w * 0.90);
    }, { width: 512, height: 160, roughness: 0.45 });
    mountSurfaceDecal('ankle_spec_stencil', shinCrossbar, matStencil, [0.46 * S, 0.11 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, offsetUV: [0, -0.14 * S], parent: ankleHingeOffset
    });

    // Optional Armored Shin Shroud (Structure Knob 1)
    if (hasArmorShroud) {
        const shroudPts = [
            [-0.16 * S, 0], [0.16 * S, 0], [0.13 * S, 0.46 * S], [-0.13 * S, 0.46 * S]
        ];
        const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, 0.065 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 2 }));
        const shinShroud = markNamedPart(makeMesh('ankle_armor_shroud', shroudGeo, matArmor));
        shinShroud.position.set(0, 0.14 * S, 0.175 * S);
        ankleHingeOffset.add(shinShroud);
        shroudGeo.dispose();

        const louverGeo = makeRoundedBox(0.20 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.4);
        for (let k = 0; k < 3; k++) {
            const louver = makeMesh(`ankle_shroud_louver_${k + 1}`, louverGeo, matFrame);
            louver.position.set(0, 0.24 * S + k * 0.085 * S, 0.212 * S);
            ankleHingeOffset.add(louver);
        }
        louverGeo.dispose();
    }

    // 7. Telescoping Hydraulic Pistons (look_at_pair via buildTelescopingPiston)
    const pistonMats = { cylinder: matArmor, rod: matChrome, primary: matArmor, chrome: matChrome };
    for (const sx of [-1, 1]) {
        buildTelescopingPiston(
            `piston_front_${sx > 0 ? 'l' : 'r'}`,
            animGroup, [sx * L.pistonX, L.deckY + 0.075 * S, 0.38 * S],
            ankleHingeOffset, [sx * L.pistonX, L.shinH - 0.15 * S, 0.19 * S],
            [L.rPistonCyl, L.rPistonRod],
            pistonMats,
            { embed: 0.025 * S, maxStrokeRatio: 1.45 }
        );
    }
    buildTelescopingPiston(
        'piston_rear_damper',
        animGroup, [0, L.deckY + 0.08 * S, -0.40 * S],
        ankleHingeOffset, [0, L.shinH - 0.15 * S, -0.20 * S],
        [L.rRearCyl, L.rRearRod],
        { cylinder: matFrame, rod: matChrome, primary: matFrame, chrome: matChrome },
        { embed: 0.025 * S, maxStrokeRatio: 1.45 }
    );

    // 8. Asymmetric Left Hydraulic Accumulator Tank, Hoses & Relief Valve (Structure Knob 2)
    let accumTank = null;
    if (hasAccumulator) {
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rAccum * 0.92, 0], [L.rAccum, 0.04 * S], [L.rAccum, 0.54 * S],
            [L.rAccum * 0.72, 0.61 * S], [0.042 * S, 0.62 * S], [0.042 * S, 0.68 * S], [0, 0.68 * S]
        ], 18);
        accumTank = markNamedPart(makeMesh('ankle_accumulator_tank', tankGeo, matArmor));
        accumTank.position.set(L.accumX, L.deckY - 0.01 * S, L.accumZ);
        animGroup.add(accumTank);
        tankGeo.dispose();

        const bandGeo = makeLatheProfile([
            [0, -0.022 * S], [L.rAccum + 0.014 * S, -0.022 * S],
            [L.rAccum + 0.014 * S, 0.022 * S], [0, 0.022 * S]
        ], 18);
        for (const hFrac of [0.18, 0.44]) {
            const band = makeMesh(`ankle_accum_strap_${hFrac > 0.3 ? 'top' : 'bot'}`, bandGeo, matBrass);
            band.position.set(L.accumX, L.deckY + hFrac * S, L.accumZ);
            animGroup.add(band);
        }
        bandGeo.dispose();

        makeStrutBetween(
            'ankle_accum_brace',
            [L.accumX + L.rAccum * 0.75, L.deckY + 0.24 * S, L.accumZ],
            [-0.21 * S, L.deckY + 0.24 * S, -0.14 * S],
            0.028 * S, matFrame, { embed: 0.02 * S, parent: animGroup }
        );

        const hosePts = [
            [L.accumX, L.deckY + 0.44 * S, L.accumZ + L.rAccum * 0.85],
            [L.accumX + 0.05 * S, L.deckY + 0.46 * S, 0.14 * S],
            [-L.pistonX - 0.04 * S, L.deckY + 0.26 * S, 0.34 * S],
            [-L.pistonX, L.deckY + 0.10 * S, 0.38 * S]
        ];
        const hoseMesh = markNamedPart(makeMesh(
            'ankle_hydraulic_hose',
            makeTaperedTube(hosePts, 0.022 * S, 18, 10),
            matHose
        ));
        animGroup.add(hoseMesh);

        const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.accumX, L.deckY + 0.69 * S, L.accumZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 16);
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('ankle_valve_rim', rimGeo, matValve));
        rimGeo.dispose();
        const spokeGeo = makeRoundedBox(L.rValve * 1.9, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('ankle_valve_spoke_1', spokeGeo, matFrame);
        const sp2 = makeMesh('ankle_valve_spoke_2', spokeGeo, matFrame);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.36 * S, L.deckY + 0.14 * S, -0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.36 * S, L.deckY + 0.14 * S, -0.14 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', ankleHingeOffset, [0, L.shinH + 0.055 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider([basePlate, manifold], { name: 'col_ankle_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([shinColumn, shinCrossbar, topCollar], { name: 'col_shin_yoke', type: 'box', parentNode: ankleHingeOffset, layer: 'mechanism' });
    if (accumTank) {
        addAutoCollider(accumTank, { name: 'col_accumulator', type: 'capsule', parentNode: animGroup, axis: 'y', layer: 'mechanism' });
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