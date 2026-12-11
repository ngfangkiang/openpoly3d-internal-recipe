// Asset: mechanical_grabber_claw | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center
// Articulated 360-deg turret, hydraulic dual-piston robotic boom, rotary wrist & multi-prong grabber claw.

export const meta = {
    id: 'mechanical_grabber_claw',
    name: 'Mechanical Grabber Claw',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'robotic_arm', 'grabber_claw', 'pipe_ports'],
    sceneTags: ['claw', 'grabber', 'robotic_arm', 'factory', 'machinery', 'industrial', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_amber', options: ['safety_amber', 'factory_steel', 'hazard_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        jawCount: { type: 'select', group: 'structure', default: '3_prong', options: ['2_prong', '3_prong', '4_prong'] },
        jawOpen: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Safety Amber 3-Prong',
            values: { colorway: 'safety_amber', accentColor: '', jawCount: '3_prong', jawOpen: 0.35, hasSafetyCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Prong Pincer',
            values: { colorway: 'factory_steel', accentColor: '', jawCount: '2_prong', jawOpen: 0.15, hasSafetyCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4-Prong Grapple',
            values: { colorway: 'hazard_crimson', accentColor: '', jawCount: '4_prong', jawOpen: 0.65, hasSafetyCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active Claw',
            values: { colorway: 'safety_amber', accentColor: '#00E5FF', jawCount: '3_prong', jawOpen: 0.45, hasSafetyCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Frame 4-Prong Steel',
            values: { colorway: 'factory_steel', accentColor: '#FF9E2C', jawCount: '4_prong', jawOpen: 0.25, hasSafetyCage: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'hydraulic_conveyor_sorter',
        'overhead_gantry_winch',
        'industrial_welding_arm',
        'factory_control_console'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_amber', 'factory_steel', 'hazard_crimson'], 'safety_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const jawCount = pick(options.jawCount, ['2_prong', '3_prong', '4_prong'], '3_prong');
    const jawOpen = clamp(options.jawOpen, 0.0, 1.0, 0.35);
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const prongCount = jawCount === '2_prong' ? 2 : jawCount === '4_prong' ? 4 : 3;

    setAppliedOptions({ colorway, accentColor, jawCount, jawOpen, hasSafetyCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        safety_amber: { paint: '#E59A24', frame: '#323842', brass: '#D4A24C', glow: '#FF9E2C' },
        factory_steel: { paint: '#5C7085', frame: '#2E343E', brass: '#C8A45D', glow: '#00E5FF' },
        hazard_crimson: { paint: '#C93B4B', frame: '#2C313A', brass: '#D4A24C', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boomTilt = -0.28;
    const elbowTilt = 1.52;
    const wristTilt = -(boomTilt + elbowTilt);

    const L = strictLayout({
        S,
        prongCount,
        baseW: 1.18 * S,
        baseH: 0.14 * S,
        baseD: 1.18 * S,
        rPedestal: 0.38 * S,
        slewY: 0.32 * S,
        rSlew: 0.34 * S,
        turretW: 0.56 * S,
        turretH: 0.24 * S,
        turretD: 0.68 * S,
        shoulderLocalY: 0.34 * S,
        shoulderLocalZ: -0.05 * S,
        boomLen: 0.84 * S,
        boomW: 0.20 * S,
        boomD: 0.18 * S,
        forearmLen: 0.88 * S,
        forearmW: 0.17 * S,
        forearmD: 0.16 * S,
        rPalm: 0.15 * S,
        rKnuckle: 0.13 * S,
        rGauge: 0.085 * S,
        boomTilt,
        elbowTilt,
        wristTilt
    });

    const matPaint = makeMat('mat_claw_paint', 'primary_surface', {
        color: pal.paint,
        roughness: Math.max(0.36, roleProfile.roughnessLadder.armorOrPaint || 0.38),
        metalness: 0.22,
        hdrMetalness: 0.36,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_claw_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.46,
        metalness: 0.46,
        hdrMetalness: 0.80,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_claw_chrome', 'metal_hardware', {
        color: '#C6D0DA',
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_claw_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_claw_rubber', 'secondary_trim', {
        color: '#252930',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matBase = makeMat('mat_claw_base', 'stone_mineral', {
        color: '#464C54',
        roughness: 0.90,
        metalness: 0.04
    });
    const matGlow = makeMat('mat_claw_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_claw_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.15, Math.PI * 0.22);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });

    const matHazard = makeCanvasDecal('mat_claw_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#22262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E8A825';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h);
            ctx2d.lineTo(i * 44 + 22, h);
            ctx2d.lineTo(i * 44 + 54, 0);
            ctx2d.lineTo(i * 44 + 32, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.14, h * 0.26, w * 0.72, h * 0.48);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CLAW-09', w * 0.5, h * 0.52, w * 0.64);
    }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_claw_paint) matByName.mat_claw_paint.color.set(p.paint);
        if (matByName.mat_claw_frame) matByName.mat_claw_frame.color.set(p.frame);
        if (matByName.mat_claw_brass) matByName.mat_claw_brass.color.set(p.brass);
        if (matByName.mat_claw_beacon) {
            matByName.mat_claw_beacon.color.set(g);
            setDayEmissive(matByName.mat_claw_beacon, g, 0.30);
            setNightEmissive(matByName.mat_claw_beacon, g, 1.55);
        }
    });

    // 1. Static Plinth Base & Hydraulic Intake Ports
    const baseSlab = markNamedPart(makeMesh(
        'claw_anchor_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const anchorPlateGeo = makeRoundedBox(0.96 * S, 0.04 * S, 0.96 * S, 0.014 * S, 2, 2.5);
    const anchorPlate = makeMesh('claw_steel_subplate', anchorPlateGeo, matFrame);
    anchorPlate.position.set(0, L.baseH + 0.014 * S, 0);
    animGroup.add(anchorPlate);
    anchorPlateGeo.dispose();

    const boltGeo = makeRoundedBox(0.06 * S, 0.042 * S, 0.06 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`claw_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * 0.44 * S, L.baseH + 0.03 * S, sz * 0.44 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, 0],
        [L.rPedestal * 1.12, 0],
        [L.rPedestal * 1.12, 0.05 * S],
        [L.rPedestal, 0.07 * S],
        [L.rPedestal * 0.92, 0.20 * S],
        [L.rSlew * 1.04, 0.22 * S],
        [0, 0.22 * S]
    ], 18);
    const pedestalMesh = markNamedPart(makeMesh('claw_slew_pedestal', pedestalGeo, matFrame));
    pedestalMesh.position.set(0, L.baseH + 0.02 * S, 0);
    animGroup.add(pedestalMesh);
    pedestalGeo.dispose();

    const flangeBoltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.03 * S, 8);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const fBolt = makeMesh(`claw_pedestal_bolt_${i + 1}`, flangeBoltGeo, matChrome);
        fBolt.position.set(Math.cos(ang) * L.rPedestal * 1.02, L.baseH + 0.075 * S, Math.sin(ang) * L.rPedestal * 1.02);
        animGroup.add(fBolt);
    }
    flangeBoltGeo.dispose();

    const pipeFlangeGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.16 * S],
        [0.125 * S, 0.16 * S],
        [0.125 * S, 0.20 * S],
        [0, 0.20 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`claw_hydraulic_port_${sgn > 0 ? 'l' : 'r'}`, pipeFlangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestal * 0.86), L.baseH + 0.12 * S, 0);
        animGroup.add(port);
    }
    pipeFlangeGeo.dispose();

    // 2. 360-Deg Turret Carriage (turret_yaw_pivot)
    const turretPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewCollarGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rSlew, -0.02 * S],
        [L.rSlew * 1.05, 0.02 * S],
        [L.rSlew * 1.05, 0.07 * S],
        [L.rSlew * 0.96, 0.09 * S],
        [0, 0.09 * S]
    ], 18);
    turretPivot.add(makeMesh('claw_slew_ring', slewCollarGeo, matBrass));
    slewCollarGeo.dispose();

    const turretDeck = markNamedPart(makeMesh(
        'claw_turret_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.036 * S, 2, 2.55)),
        matPaint
    ));
    turretDeck.position.set(0, 0.17 * S, -0.04 * S);
    turretPivot.add(turretDeck);

    mountSurfaceDecal('claw_hazard_l', turretDeck, matHazard, [0.34 * S, 0.14 * S], {
        face: '+x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: turretPivot
    });
    mountSurfaceDecal('claw_hazard_r', turretDeck, matHazard, [0.34 * S, 0.14 * S], {
        face: '-x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: turretPivot
    });

    const cheekPts = [
        [-0.18 * S, 0],
        [0.18 * S, 0],
        [0.12 * S, 0.28 * S],
        [-0.14 * S, 0.28 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.068 * S, 0.012 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`claw_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * 0.145 * S, 0.17 * S, L.shoulderLocalZ);
        turretPivot.add(cheek);
    }
    cheekGeo.dispose();

    const counterWeight = markNamedPart(makeMesh(
        'claw_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.28 * S, 0.26 * S, 0.032 * S, 2, 2.5)),
        matFrame
    ));
    counterWeight.position.set(0, 0.23 * S, -0.44 * S);
    turretPivot.add(counterWeight);

    const finGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.05 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`claw_rear_fin_${f + 1}`, finGeo, matPaint);
        fin.position.set(0, 0.14 * S + f * 0.058 * S, -0.57 * S);
        turretPivot.add(fin);
    }
    finGeo.dispose();

    const gaugeBezelGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.16, 0],
        [L.rGauge * 1.16, 0.045 * S],
        [L.rGauge, 0.055 * S],
        [0, 0.055 * S]
    ], 16);
    gaugeBezelGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBezel = makeMesh('claw_pressure_bezel', gaugeBezelGeo, matChrome);
    gaugeBezel.position.set(0.235 * S, 0.26 * S, -0.43 * S);
    turretPivot.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('claw_pressure_gauge', gaugeBezel, matGauge, [L.rGauge * 1.80, L.rGauge * 1.80], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretPivot
    });

    if (hasSafetyCage) {
        const cageBarGeo = makeTaperedTube([
            [-0.25 * S, 0.26 * S, -0.28 * S],
            [-0.25 * S, 0.54 * S, -0.32 * S],
            [-0.22 * S, 0.56 * S, -0.54 * S],
            [0.22 * S, 0.56 * S, -0.54 * S],
            [0.25 * S, 0.54 * S, -0.32 * S],
            [0.25 * S, 0.26 * S, -0.28 * S]
        ], 0.022 * S, 20, 8);
        turretPivot.add(markNamedPart(makeMesh('claw_safety_cage', cageBarGeo, matPaint)));
        cageBarGeo.dispose();

        const beaconMast = makeMesh(
            'claw_beacon_mast',
            makeLatheProfile([[0, 0], [0.048 * S, 0], [0.042 * S, 0.05 * S], [0.026 * S, 0.14 * S], [0, 0.14 * S]], 10),
            matFrame
        );
        beaconMast.position.set(0.18 * S, 0.36 * S, -0.45 * S);
        const beaconLens = makeMesh('claw_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false);
        beaconLens.position.set(0.18 * S, 0.52 * S, -0.45 * S);
        turretPivot.add(beaconMast, beaconLens);
    }

    // 3. Articulated Lower Boom (boom_pitch_pivot -> boom_pitch_offset)
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pitch_pivot', turretPivot, [0, L.shoulderLocalY, L.shoulderLocalZ], {
        role: 'arm_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-40, 35] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_pitch_offset', { rot: [L.boomTilt, 0, 0] });

    const pinGeo = makeLatheProfile([
        [0, -0.20 * S],
        [0.068 * S, -0.20 * S],
        [0.068 * S, 0.20 * S],
        [0, 0.20 * S]
    ], 14);
    pinGeo.rotateZ(Math.PI * 0.5);
    boomOffset.add(makeMesh('claw_shoulder_pin', pinGeo, matChrome));
    pinGeo.dispose();

    const boomMain = markNamedPart(makeMesh(
        'claw_lower_boom',
        bakeConvexEdgeHighlight(makeRoundedBox(L.boomW, L.boomLen, L.boomD, 0.028 * S, 2, 2.55, 0.88)),
        matPaint
    ));
    boomMain.position.set(0, L.boomLen * 0.5, 0);
    boomOffset.add(boomMain);

    for (const sgn of [-1, 1]) {
        const rib = makeMesh(
            `claw_boom_rib_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.026 * S, L.boomLen * 0.72, 0.09 * S, 0.008 * S, 1, 2.5),
            matFrame
        );
        rib.position.set(sgn * (L.boomW * 0.49), L.boomLen * 0.50, 0);
        boomOffset.add(rib);

        buildTelescopingPiston(
            `boom_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretPivot,
            [sgn * 0.16 * S, 0.24 * S, 0.20 * S],
            boomOffset,
            [sgn * 0.135 * S, L.boomLen * 0.52, 0.075 * S],
            [0.036 * S, 0.020 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 0.42 }
        );
    }

    // 4. Articulated Forearm (elbow_pitch_pivot -> elbow_pitch_offset)
    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pitch_pivot', boomOffset, [0, L.boomLen, 0], {
        role: 'elbow_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-35, 75] }
    }));
    const forearmOffset = makeOffsetGroup(elbowPivot, 'elbow_pitch_offset', { rot: [L.elbowTilt, 0, 0] });

    const elbowDrumGeo = makeLatheProfile([
        [0, -0.145 * S],
        [0.092 * S, -0.145 * S],
        [0.092 * S, 0.145 * S],
        [0, 0.145 * S]
    ], 16);
    elbowDrumGeo.rotateZ(Math.PI * 0.5);
    forearmOffset.add(makeMesh('claw_elbow_drum', elbowDrumGeo, matFrame));
    elbowDrumGeo.dispose();

    const forearmMain = markNamedPart(makeMesh(
        'claw_forearm_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.forearmW, L.forearmLen, L.forearmD, 0.026 * S, 2, 2.55, 0.84)),
        matPaint
    ));
    forearmMain.position.set(0, L.forearmLen * 0.5, 0);
    forearmOffset.add(forearmMain);

    for (const sgn of [-1, 1]) {
        const panelFace = sgn > 0 ? '+x' : '-x';
        const sideRecess = makeMesh(
            `claw_forearm_panel_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.032 * S, L.forearmLen * 0.56, 0.10 * S, 0.018 * S, 0.016 * S, 0.005 * S, { upAxis: panelFace }),
            matFrame
        );
        sideRecess.position.set(sgn * (L.forearmW * 0.46), L.forearmLen * 0.48, 0);
        forearmOffset.add(sideRecess);
    }

    const hoseGeo = makeTaperedTube([
        [0.072 * S, L.forearmLen * 0.10, -0.072 * S],
        [0.095 * S, L.forearmLen * 0.48, -0.115 * S],
        [0.068 * S, L.forearmLen * 0.86, -0.068 * S]
    ], 0.018 * S, 14, 8);
    forearmOffset.add(makeMesh('claw_hydraulic_hose', hoseGeo, matRubber));
    hoseGeo.dispose();

    buildTelescopingPiston(
        'elbow_piston',
        boomOffset,
        [0, L.boomLen * 0.46, -0.095 * S],
        forearmOffset,
        [0, 0.25 * S, -0.088 * S],
        [0.038 * S, 0.022 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 0.44 }
    );

    // 5. Wrist Gimbal & Continuous Rotary Claw Head (wrist_pitch_pivot -> rotor_pivot)
    const wristPivot = markNamedPart(mountPivotAtLocal('wrist_pitch_pivot', forearmOffset, [0, L.forearmLen, 0], {
        role: 'wrist_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-75, 75] }
    }));
    const wristOffset = makeOffsetGroup(wristPivot, 'wrist_pitch_offset', { rot: [L.wristTilt, 0, 0] });

    const wristClevis = makeMesh(
        'claw_wrist_clevis',
        makeRoundedBox(0.18 * S, 0.12 * S, 0.18 * S, 0.024 * S, 2, 2.5),
        matFrame
    );
    wristClevis.position.set(0, 0, 0);
    wristOffset.add(wristClevis);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', wristOffset, [0, -0.065 * S, 0], {
        role: 'claw_rotor',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const collarGeo = makeLatheProfile([
        [0, 0.01 * S],
        [0.105 * S, 0.01 * S],
        [0.125 * S, -0.02 * S],
        [0.125 * S, -0.075 * S],
        [0.105 * S, -0.09 * S],
        [0, -0.09 * S]
    ], 16);
    rotorPivot.add(makeMesh('claw_rotary_collar', collarGeo, matBrass));
    collarGeo.dispose();

    const palmGeo = makeLatheProfile([
        [0, -0.08 * S],
        [L.rPalm, -0.08 * S],
        [L.rPalm * 1.12, -0.11 * S],
        [L.rPalm * 1.06, -0.17 * S],
        [L.rPalm * 0.72, -0.20 * S],
        [0, -0.20 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('claw_palm_hub', palmGeo, matFrame)));
    palmGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, -0.20 * S, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] }
    }));
    const sensorLens = makeMesh('claw_optical_sensor', new THREE.SphereGeometry(0.048 * S, 12, 8), matGlow, false);
    sensorLens.scale.set(1, 0.55, 1);
    corePivot.add(sensorLens);

    // 6. Articulated Multi-Prong Mechanical Grabber Jaws
    const jawProfilePts = [
        [-0.030 * S, 0.028 * S],
        [0.044 * S, 0.020 * S],
        [0.125 * S, -0.155 * S],
        [0.115 * S, -0.220 * S],
        [0.010 * S, -0.425 * S],
        [-0.030 * S, -0.440 * S],
        [-0.042 * S, -0.400 * S],
        [0.042 * S, -0.205 * S],
        [0.052 * S, -0.150 * S],
        [-0.022 * S, -0.026 * S]
    ];
    const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(jawProfilePts, 0.052 * S, 0.009 * S, { axis: 'x', bevelSegments: 2 }));
    const knucklePinGeo = makeLatheProfile([
        [0, -0.042 * S],
        [0.026 * S, -0.042 * S],
        [0.026 * S, 0.042 * S],
        [0, 0.042 * S]
    ], 10);
    knucklePinGeo.rotateZ(Math.PI * 0.5);
    const padGeo = makeRoundedBox(0.048 * S, 0.135 * S, 0.026 * S, 0.006 * S, 1, 2.5);

    const openAngleRad = -(0.10 + jawOpen * 0.56);
    const startAng = prongCount === 2 ? Math.PI * 0.5 : 0;

    for (let i = 0; i < prongCount; i++) {
        const ang = startAng + (i / prongCount) * Math.PI * 2;
        const jawMount = makeGroup(`claw_jaw_mount_${i + 1}`);
        jawMount.position.set(0, -0.145 * S, 0);
        jawMount.rotation.y = ang;
        rotorPivot.add(jawMount);

        const lug = makeMesh(
            `claw_palm_lug_${i + 1}`,
            makeRoundedBox(0.088 * S, 0.068 * S, 0.085 * S, 0.012 * S, 1, 2.5),
            matFrame
        );
        lug.position.set(0, 0, L.rKnuckle * 0.85);
        jawMount.add(lug);

        const jawPivot = markNamedPart(mountPivotAtLocal(`claw_jaw_${i + 1}_pivot`, jawMount, [0, 0, L.rKnuckle], {
            role: 'claw_jaw',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-55, 18] }
        }));
        const jawOffset = makeOffsetGroup(jawPivot, `claw_jaw_${i + 1}_offset`, { rot: [openAngleRad, 0, 0] });

        jawOffset.add(makeMesh(`claw_jaw_pin_${i + 1}`, knucklePinGeo, matBrass));
        jawOffset.add(makeMesh(`claw_jaw_blade_${i + 1}`, jawGeo, matPaint));

        const gripPad = makeMesh(`claw_jaw_pad_${i + 1}`, padGeo, matRubber);
        gripPad.position.set(0, -0.320 * S, -0.006 * S);
        gripPad.rotation.x = 0.42;
        jawOffset.add(gripPad);

        makeStrutBetween(
            `claw_jaw_brace_${i + 1}`,
            [0, -0.03 * S, 0.036 * S],
            [0, -0.185 * S, 0.112 * S],
            0.014 * S,
            matChrome,
            { embed: 0.012 * S, radialSeg: 8, parent: jawOffset }
        );
    }
    jawGeo.dispose();
    knucklePinGeo.dispose();
    padGeo.dispose();

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.52 * S, L.baseH + 0.12 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.52 * S, L.baseH + 0.12 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', rotorPivot, [0, -0.44 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([baseSlab, pedestalMesh, turretDeck, counterWeight], {
        name: 'col_claw_base', type: 'box', parentNode: animGroup, layer: 'mechanism'
    });
    addAutoCollider([boomMain, forearmMain], {
        name: 'col_claw_arm', type: 'capsule', parentNode: boomOffset, layer: 'mechanism'
    });
    addAutoCollider(rotorPivot, {
        name: 'col_claw_head', type: 'box', parentNode: rotorPivot, layer: 'mechanism'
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