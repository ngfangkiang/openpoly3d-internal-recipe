// Asset: mech_crane_arm | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Multi-link hydraulic crane arm with 360-deg slew ring, look_at_pair pistons & pincer claw

export const meta = {
    id: 'mech_crane_arm',
    name: 'Mech Crane Arm',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'robotic_arm', 'pipe_ports'],
    sceneTags: ['mech', 'crane', 'robotic_arm', 'hydraulic', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'titan_cobalt', 'olive_ordnance'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        jawOpenRatio: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasCounterweightCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Amber Loader',
            values: { colorway: 'hazard_amber', accentColor: '', boomReach: 1.0, jawOpenRatio: 0.35, hasCounterweightCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bay Arm',
            values: { colorway: 'olive_ordnance', accentColor: '', boomReach: 0.8, jawOpenRatio: 0.1, hasCounterweightCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Titan Reach',
            values: { colorway: 'titan_cobalt', accentColor: '', boomReach: 1.25, jawOpenRatio: 0.75, hasCounterweightCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'hazard_amber', accentColor: '#00E5FF', boomReach: 1.05, jawOpenRatio: 0.5, hasCounterweightCage: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Frame Gripper',
            values: { colorway: 'titan_cobalt', accentColor: '#FF9E2C', boomReach: 1.15, jawOpenRatio: 0.9, hasCounterweightCage: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['mech_welding_gantry', 'factory_conveyor_loader', 'hydraulic_press_rig', 'heavy_cargo_winch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'titan_cobalt', 'olive_ordnance'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomReach = clamp(options.boomReach, 0.8, 1.25, 1.0);
    const jawOpenRatio = clamp(options.jawOpenRatio, 0.0, 1.0, 0.35);
    const hasCounterweightCage = options.hasCounterweightCage !== undefined ? Boolean(options.hasCounterweightCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomReach, jawOpenRatio, hasCounterweightCage, nightMode, scale: S });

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
        hazard_amber: { armor: '#E29828', frame: '#363D47', base: '#252932', slew: '#C8A24A', glow: '#FF9E2C' },
        titan_cobalt: { armor: '#2F6FD6', frame: '#343B46', base: '#22262E', slew: '#B8C4D0', glow: '#00E5FF' },
        olive_ordnance: { armor: '#4E6B47', frame: '#3A3E42', base: '#26282B', slew: '#C29B48', glow: '#FF5E3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boomReach,
        jawOpenRatio,
        hasCounterweightCage,
        baseW: 1.32 * S,
        baseH: 0.16 * S,
        baseD: 1.32 * S,
        pedestalH: 0.38 * S,
        rPedestal: 0.50 * S,
        slewY: 0.54 * S,
        rSlew: 0.44 * S,
        deckH: 0.14 * S,
        shoulderLocalY: 0.42 * S,
        shoulderLocalZ: 0.10 * S,
        cheekHalfX: 0.24 * S,
        upperBoomLen: 1.32 * S * boomReach,
        forearmLen: 1.08 * S * boomReach,
        rShoulder: 0.16 * S,
        rElbow: 0.13 * S,
        rWrist: 0.11 * S,
        rGauge: 0.095 * S,
        pipeY: 0.31 * S,
        jawHalfX: 0.115 * S
    });

    const sm = roleProfile.smoothness || 2.4;
    const matBase = makeMat('mat_crane_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_crane_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.26, hdrMetalness: 0.46, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_crane_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.48, hdrMetalness: 0.76, microKind: 'metal'
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_crane_slew_gear', 'metal_hardware', {
        color: pal.slew, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_crane_rubber', 'secondary_trim', {
        color: '#20242A', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_crane_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 52, 0);
            ctx2d.lineTo(i * 52 + 26, 0);
            ctx2d.lineTo(i * 52 - 14, h * 0.34);
            ctx2d.lineTo(i * 52 - 40, h * 0.34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('UNIT-04 // 12T', w * 0.5, h * 0.68, w * 0.88);
    }, { width: 512, height: 256, roughness: 0.45, metalness: 0.1 });

    const matGauge = makeCanvasDecal('mat_crane_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 7 ? '#FF3B6B' : '#9EB0C2';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.29, h * 0.5 + Math.sin(a) * h * 0.29);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_armor) matByName.mat_crane_armor.color.set(p.armor);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.frame);
        if (matByName.mat_crane_slew_gear) matByName.mat_crane_slew_gear.color.set(p.slew);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.32);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.55);
        }
        if (matByName.mat_crane_gauge) {
            setDayEmissive(matByName.mat_crane_gauge, g, 0.25);
            setNightEmissive(matByName.mat_crane_gauge, g, 1.15);
        }
    });

    // ---- 1. Static Anchored Pedestal & Hydraulic Pipe Ports (Below Slew Sweep) ----
    const baseSlab = markNamedPart(makeMesh('crane_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, sm), matBase));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const pedGeo = makeLatheProfile([
        [0, 0], [L.rPedestal * 1.12, 0], [L.rPedestal * 1.12, 0.06 * S],
        [L.rPedestal * 0.96, 0.12 * S], [L.rPedestal * 0.90, L.pedestalH - 0.06 * S],
        [L.rPedestal * 0.98, L.pedestalH], [0, L.pedestalH]
    ], 16);
    const pedestal = markNamedPart(makeMesh('crane_pedestal_drum', bakeConvexEdgeHighlight(pedGeo), matFrame));
    pedestal.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(pedestal);

    const anchorBoltGeo = makeRoundedBox(0.08 * S, 0.055 * S, 0.08 * S, 0.014 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`crane_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.02 * S, sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.12 * S],
        [0.145 * S, 0.12 * S], [0.145 * S, 0.16 * S], [0.095 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const flange = makeMesh(`crane_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        flange.rotation.z = -sgn * Math.PI * 0.5;
        flange.position.set(sgn * (L.rPedestal * 0.86), L.pipeY, 0);
        animGroup.add(flange);
    }
    flangeGeo.dispose();

    // ---- 2. 360-Deg Rotary Turntable (`turret_yaw_pivot`) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.85, 0.48), 0.09 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    slewCogGeo.rotateX(Math.PI * 0.5);
    const slewRing = markNamedPart(makeMesh('crane_slew_gear', slewCogGeo, matSlewGear));
    slewRing.position.set(0, 0.03 * S, 0);
    turretYaw.add(slewRing);

    const deck = markNamedPart(makeMesh('crane_turntable_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, L.deckH, 1.06 * S, 0.03 * S, 2, sm)), matFrame));
    deck.position.set(0, 0.12 * S, -0.06 * S);
    turretYaw.add(deck);

    // Twin U-shaped trunnion cheek plates
    const cheekPts = [
        [-0.24 * S, 0], [0.30 * S, 0], [0.24 * S, 0.36 * S],
        [0.08 * S, 0.44 * S], [-0.14 * S, 0.42 * S], [-0.26 * S, 0.24 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.085 * S, 0.014 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`crane_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matArmor);
        cheek.position.set(sgn * L.cheekHalfX, 0.14 * S, 0.04 * S);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    // Rear counterweight core block
    const cwBlock = markNamedPart(makeMesh('crane_counterweight_block', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.36 * S, 0.42 * S, 0.035 * S, 2, sm)), matArmor));
    cwBlock.position.set(0, 0.34 * S, -0.44 * S);
    turretYaw.add(cwBlock);

    const lugGeo = makeRoundedBox(0.06 * S, 0.09 * S, 0.09 * S, 0.015 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const lug = makeMesh(`crane_lift_lug_${sgn > 0 ? 'l' : 'r'}`, lugGeo, matChrome);
        lug.position.set(sgn * 0.24 * S, 0.54 * S, -0.46 * S);
        turretYaw.add(lug);
    }
    lugGeo.dispose();

    // Left-side asymmetric hydraulic telemetry console + circular pressure gauge
    const consoleBox = markNamedPart(makeMesh('crane_side_console', makeRecessedPanel(0.14 * S, 0.28 * S, 0.34 * S, 0.025 * S, 0.02 * S, 0.01 * S, { upAxis: '+x' }), matFrame));
    consoleBox.position.set(0.46 * S, 0.28 * S, -0.08 * S);
    turretYaw.add(consoleBox);

    const dialGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.036 * S], [L.rGauge * 0.96, 0.042 * S], [0, 0.042 * S]], 16);
    const dialHousing = makeMesh('crane_gauge_bezel', dialGeo, matChrome);
    dialHousing.rotation.z = -Math.PI * 0.5;
    dialHousing.position.set(0.51 * S, 0.31 * S, -0.08 * S);
    turretYaw.add(dialHousing);
    dialGeo.dispose();

    mountSurfaceDecal('crane_pressure_gauge', dialHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: dialHousing
    });

    // Optional counterweight protective cage, rear cooling louvers & right-side warning beacon mast
    if (L.hasCounterweightCage) {
        const finGeo = makeRoundedBox(0.58 * S, 0.028 * S, 0.055 * S, 0.008 * S, 1, 2.6);
        for (let i = 0; i < 4; i++) {
            const fin = makeMesh(`crane_rear_louver_${i + 1}`, finGeo, matFrame);
            fin.position.set(0, 0.23 * S + i * 0.072 * S, -0.66 * S);
            turretYaw.add(fin);
        }
        finGeo.dispose();

        const cageBarPoints = [
            [-0.41 * S, 0.18 * S, -0.68 * S], [-0.41 * S, 0.58 * S, -0.68 * S],
            [0.41 * S, 0.58 * S, -0.68 * S], [0.41 * S, 0.18 * S, -0.68 * S]
        ];
        const cageRail = makeMesh('crane_cw_cage_rail', makeTaperedTube(cageBarPoints, 0.022 * S, 16, 8), matChrome);
        turretYaw.add(cageRail);

        const mast = makeMesh('crane_beacon_mast', makeStrutBetween('crane_beacon_mast_geo', [-0.36 * S, 0.50 * S, -0.34 * S], [-0.36 * S, 0.80 * S, -0.34 * S], 0.022 * S, matFrame).geometry, matFrame);
        turretYaw.add(mast);
        const beaconBase = makeMesh('crane_beacon_collar', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.045 * S], [0, 0.045 * S]], 12), matFrame);
        beaconBase.position.set(-0.36 * S, 0.78 * S, -0.34 * S);
        const beaconCore = makeMesh('crane_beacon_core', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false);
        beaconCore.position.set(-0.36 * S, 0.855 * S, -0.34 * S);
        const beaconDome = makeMesh('crane_beacon_dome', new THREE.SphereGeometry(0.068 * S, 12, 10), matGlass, false);
        beaconDome.position.set(-0.36 * S, 0.855 * S, -0.34 * S);
        turretYaw.add(beaconBase, beaconCore, beaconDome);
    }

    // ---- 3. Nested Articulated Upper Boom (`boom_pivot` -> `boom_offset`) ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYaw, [0, L.shoulderLocalY, L.shoulderLocalZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 22] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [0.54, 0, 0] });

    const shoulderAxleGeo = makeLatheProfile([
        [0, -0.31 * S], [L.rShoulder * 0.68, -0.31 * S], [L.rShoulder * 0.68, -0.26 * S],
        [L.rShoulder, -0.26 * S], [L.rShoulder, 0.26 * S],
        [L.rShoulder * 0.68, 0.26 * S], [L.rShoulder * 0.68, 0.31 * S], [0, 0.31 * S]
    ], 16);
    shoulderAxleGeo.rotateZ(Math.PI * 0.5);
    boomOffset.add(makeMesh('crane_shoulder_drum', shoulderAxleGeo, matFrame));
    shoulderAxleGeo.dispose();

    const upperCore = markNamedPart(makeMesh('crane_upper_boom_core', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.upperBoomLen, 0.28 * S, 0.032 * S, 2, sm, 0.84)), matArmor));
    upperCore.position.set(0, L.upperBoomLen * 0.5, 0);
    boomOffset.add(upperCore);

    // Side armor cheeks & hazard stencils on upper boom
    const boomCheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.05 * S, L.upperBoomLen * 0.72, 0.22 * S, 0.014 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const bCheek = makeMesh(`crane_upper_boom_plate_${sgn > 0 ? 'l' : 'r'}`, boomCheekGeo, matFrame);
        bCheek.position.set(sgn * 0.145 * S, L.upperBoomLen * 0.48, 0);
        boomOffset.add(bCheek);
        mountSurfaceDecal(`crane_boom_stencil_${sgn > 0 ? 'l' : 'r'}`, bCheek, matStencil, [0.16 * S, 0.34 * S], {
            face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.005 * S, rollDeg: sgn > 0 ? 90 : -90, parent: boomOffset
        });
    }
    boomCheekGeo.dispose();

    // Top-of-boom cable carrier rail (for top_down & back_34 polish)
    const carrierRail = makeMesh('crane_cable_rail', makeRoundedBox(0.11 * S, L.upperBoomLen * 0.78, 0.065 * S, 0.012 * S, 1, 2.5), matRubber);
    carrierRail.position.set(0, L.upperBoomLen * 0.52, -0.155 * S);
    boomOffset.add(carrierRail);

    // Twin main boom hydraulic lift pistons (`look_at_pair`, never static struts!)
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `boom_lift_piston_${sgn > 0 ? 'l' : 'r'}`,
            turretYaw, [sgn * 0.16 * S, 0.20 * S, 0.32 * S],
            boomOffset, [sgn * 0.16 * S, L.upperBoomLen * 0.46, 0.13 * S],
            [0.048 * S, 0.028 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 1.65 }
        );
    }

    // ---- 4. Nested Articulated Forearm (`elbow_pivot` -> `elbow_offset`) ----
    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', boomOffset, [0, L.upperBoomLen, 0], {
        role: 'elbow_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 72] }
    }));
    const elbowOffset = makeOffsetGroup(elbowPivot, 'elbow_offset', { rot: [0.96, 0, 0] });

    const elbowDrumGeo = makeLatheProfile([
        [0, -0.20 * S], [L.rElbow * 0.75, -0.20 * S], [L.rElbow, -0.16 * S],
        [L.rElbow, 0.16 * S], [L.rElbow * 0.75, 0.20 * S], [0, 0.20 * S]
    ], 14);
    elbowDrumGeo.rotateZ(Math.PI * 0.5);
    elbowOffset.add(makeMesh('crane_elbow_drum', elbowDrumGeo, matFrame));
    elbowDrumGeo.dispose();

    const forearmCore = markNamedPart(makeMesh('crane_forearm_core', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.forearmLen, 0.22 * S, 0.028 * S, 2, sm, 0.80)), matArmor));
    forearmCore.position.set(0, L.forearmLen * 0.5, 0);
    elbowOffset.add(forearmCore);

    const ribGeo = makeRoundedBox(0.25 * S, 0.065 * S, 0.25 * S, 0.012 * S, 1, 2.5);
    for (const frac of [0.28, 0.62]) {
        const rib = makeMesh(`crane_forearm_collar_${Math.round(frac * 100)}`, ribGeo, matFrame);
        rib.position.set(0, L.forearmLen * frac, 0);
        elbowOffset.add(rib);
    }
    ribGeo.dispose();

    // Dorsal crowd hydraulic piston bridging upper boom -> forearm (`look_at_pair`)
    buildTelescopingPiston(
        'forearm_crowd_piston',
        boomOffset, [0, L.upperBoomLen * 0.60, -0.17 * S],
        elbowOffset, [0, L.forearmLen * 0.26, -0.14 * S],
        [0.044 * S, 0.026 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.70 }
    );

    // Flexible side hydraulic hoses running along forearm
    for (const sgn of [-1, 1]) {
        const hosePts = [
            [sgn * 0.13 * S, 0.06 * S, -0.05 * S],
            [sgn * 0.155 * S, L.forearmLen * 0.38, -0.09 * S],
            [sgn * 0.14 * S, L.forearmLen * 0.72, -0.07 * S],
            [sgn * 0.10 * S, L.forearmLen * 0.94, -0.02 * S]
        ];
        elbowOffset.add(makeMesh(`crane_forearm_hose_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hosePts, 0.017 * S, 14, 8), matRubber));
    }

    // ---- 5. Rotary Wrist & Articulated Twin Industrial Pincer Jaws ----
    const wristPivot = markNamedPart(mountPivotAtLocal('wrist_pivot', elbowOffset, [0, L.forearmLen, 0], {
        role: 'wrist_roll', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const wristCollarGeo = makeLatheProfile([
        [0, -0.03 * S], [L.rWrist * 1.15, -0.03 * S], [L.rWrist * 1.15, 0.08 * S],
        [L.rWrist * 0.95, 0.12 * S], [0, 0.12 * S]
    ], 14);
    wristPivot.add(markNamedPart(makeMesh('crane_wrist_collar', wristCollarGeo, matFrame)));
    wristCollarGeo.dispose();

    const yoke = markNamedPart(makeMesh('crane_claw_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.10 * S, 0.17 * S, 0.022 * S, 2, sm)), matArmor));
    yoke.position.set(0, 0.14 * S, 0);
    wristPivot.add(yoke);

    const sensorPod = makeMesh('crane_claw_sensor', makeRoundedBox(0.10 * S, 0.055 * S, 0.055 * S, 0.012 * S, 1, 2.5), matFrame);
    sensorPod.position.set(0, 0.195 * S, 0);
    const sensorLens = makeMesh('crane_claw_sensor_lens', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
    sensorLens.position.set(0, 0.22 * S, 0);
    wristPivot.add(sensorPod, sensorLens);

    const jawAngle = 0.10 + L.jawOpenRatio * 0.44;
    const jawPts = [
        [0, 0], [0.068 * S, 0.02 * S], [0.088 * S, 0.18 * S],
        [0.042 * S, 0.34 * S], [-0.026 * S, 0.38 * S], [-0.042 * S, 0.32 * S],
        [0.016 * S, 0.18 * S], [-0.012 * S, 0.03 * S]
    ];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jawPivot = markNamedPart(mountPivotAtLocal(`jaw_${tag}_pivot`, wristPivot, [sgn * L.jawHalfX, 0.18 * S, 0], {
            role: 'claw_jaw', order: 'XYZ', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-38, 22] } : { z: [-22, 38] }
        }));
        const jawOffset = makeOffsetGroup(jawPivot, `jaw_${tag}_offset`, { rot: [0, 0, -sgn * jawAngle] });

        const mirroredPts = sgn > 0 ? jawPts : jawPts.map(([px, py]) => [-px, py]);
        const jawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mirroredPts, 0.11 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
        jawOffset.add(makeMesh(`crane_jaw_blade_${tag}`, jawGeo, matFrame));
        jawGeo.dispose();

        const pad = makeMesh(`crane_jaw_pad_${tag}`, makeRoundedBox(0.028 * S, 0.14 * S, 0.092 * S, 0.008 * S, 1, 2.5), matRubber);
        pad.position.set(sgn * 0.008 * S, 0.24 * S, 0);
        pad.rotation.z = sgn * 0.26;
        jawOffset.add(pad);

        const tip = makeMesh(`crane_jaw_tip_${tag}`, makeRoundedBox(0.042 * S, 0.065 * S, 0.086 * S, 0.010 * S, 1, 2.5), matChrome);
        tip.position.set(-sgn * 0.018 * S, 0.345 * S, 0);
        tip.rotation.z = sgn * 0.42;
        jawOffset.add(tip);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rPedestal * 0.86 + 0.16 * S), L.pipeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedestal * 0.86 + 0.16 * S, L.pipeY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', wristPivot, [0, 0.38 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([baseSlab, pedestal], { name: 'col_pedestal_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deck, cwBlock], { name: 'col_turret_body', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(upperCore, { name: 'col_upper_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });
    addAutoCollider([forearmCore, yoke], { name: 'col_forearm_claw', type: 'box', parentNode: elbowOffset, layer: 'mechanism' });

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