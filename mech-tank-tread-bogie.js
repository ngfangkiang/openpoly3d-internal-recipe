// Asset: mech_tank_tread_bogie | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_tank_tread_bogie',
    name: 'Mech Tank Tread Bogie',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'tracked_undercarriage', 'pipe_ports'],
    sceneTags: ['mech', 'tank', 'tread', 'bogie', 'track', 'machinery', 'industrial', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_armor', options: ['olive_armor', 'hazard_yellow', 'arctic_titan', 'gunmetal_ops'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        roadWheelCount: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasArmorSkirt: { type: 'boolean', group: 'structure', default: true },
        hasHydraulicPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tactical Olive 3-Wheel',
            values: { colorway: 'olive_armor', accentColor: '', roadWheelCount: 3, hasArmorSkirt: true, hasHydraulicPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Light 2-Wheel',
            values: { colorway: 'hazard_yellow', accentColor: '', roadWheelCount: 2, hasArmorSkirt: false, hasHydraulicPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Arctic 4-Wheel',
            values: { colorway: 'arctic_titan', accentColor: '', roadWheelCount: 4, hasArmorSkirt: true, hasHydraulicPod: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Bogie',
            values: { colorway: 'gunmetal_ops', accentColor: '#00E5FF', roadWheelCount: 3, hasArmorSkirt: false, hasHydraulicPod: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Industrial Open 4-Wheel',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', roadWheelCount: 4, hasArmorSkirt: false, hasHydraulicPod: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_heavy_chassis_torso', 'mech_hydraulic_ankle_actuator', 'factory_track_repair_gantry', 'industrial_hydraulic_power_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        buildTrackAssembly, inferHeroMechVehicleRoleProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_armor', 'hazard_yellow', 'arctic_titan', 'gunmetal_ops'], 'olive_armor');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const roadWheelCount = clampInt(options.roadWheelCount, 2, 4, 3);
    const hasArmorSkirt = options.hasArmorSkirt !== undefined ? Boolean(options.hasArmorSkirt) : true;
    const hasHydraulicPod = options.hasHydraulicPod !== undefined ? Boolean(options.hasHydraulicPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, roadWheelCount, hasArmorSkirt, hasHydraulicPod, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_armor: { armor: '#4F5D46', frame: '#343B42', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#262A30', glow: '#FF9E2C' },
        hazard_yellow: { armor: '#D69A2B', frame: '#2F353D', steel: '#C2CCD6', brass: '#E2B44F', rubber: '#23272D', glow: '#00E5FF' },
        arctic_titan: { armor: '#CFD8E0', frame: '#3C4652', steel: '#AEB9C4', brass: '#D4A24C', rubber: '#252A32', glow: '#00E5FF' },
        gunmetal_ops: { armor: '#424A56', frame: '#272C34', steel: '#9AA6B4', brass: '#C8923E', rubber: '#1F2329', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_armor;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanHalfZ = (0.58 + (roadWheelCount - 2) * 0.24) * S;
    const rWheel = 0.28 * S;
    const rRoadWheel = 0.185 * S;
    const rReturn = 0.092 * S;
    const beltW = 0.56 * S;
    const beltThick = 0.052 * S;
    const yCenter = rWheel + beltThick;
    const yTopOuter = yCenter + rWheel + beltThick;
    const yBridgeBot = yTopOuter + 0.036 * S;
    const bridgeH = 0.18 * S;
    const yBridgeTop = yBridgeBot + bridgeH;
    const cheekX = beltW * 0.5 + 0.068 * S;

    const L = strictLayout({
        S,
        roadWheelCount,
        spanHalfZ,
        zFront: spanHalfZ,
        zRear: -spanHalfZ,
        rWheel,
        rRoadWheel,
        rReturn,
        beltW,
        beltThick,
        yCenter,
        yRoadWheel: yCenter - rWheel + rRoadWheel + 0.008 * S,
        yReturn: yCenter + rWheel - rReturn - 0.008 * S,
        yTopOuter,
        yBridgeBot,
        bridgeH,
        yBridgeTop,
        bridgeW: beltW + 0.24 * S,
        bridgeLen: spanHalfZ * 2 + 0.34 * S,
        cheekX,
        cheekThick: 0.062 * S,
        grouserCount: 16 + roadWheelCount * 4
    });

    const matArmor = makeMat('mat_bogie_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_bogie_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.44, hdrMetalness: 0.74, microKind: 'metal'
    });
    const matSteel = makeMat('mat_bogie_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matSpinMetal = makeMat('mat_bogie_spin_metal', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matSpinFrame = makeMat('mat_bogie_spin_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78, aoAxis: 'radial_x'
    });
    const matBrass = makeMat('mat_bogie_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_bogie_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matRubberSpin = makeMat('mat_bogie_rubber_spin', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.03, microKind: 'rubber', aoAxis: 'radial_x'
    });
    const matGlow = makeMat('mat_bogie_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_armor;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bogie_armor) matByName.mat_bogie_armor.color.set(p.armor);
        if (matByName.mat_bogie_frame) matByName.mat_bogie_frame.color.set(p.frame);
        if (matByName.mat_bogie_spin_frame) matByName.mat_bogie_spin_frame.color.set(p.frame);
        if (matByName.mat_bogie_steel) matByName.mat_bogie_steel.color.set(p.steel);
        if (matByName.mat_bogie_spin_metal) matByName.mat_bogie_spin_metal.color.set(p.steel);
        if (matByName.mat_bogie_brass) matByName.mat_bogie_brass.color.set(p.brass);
        if (matByName.mat_bogie_beacon) {
            matByName.mat_bogie_beacon.color.set(g);
            setDayEmissive(matByName.mat_bogie_beacon, g, 0.30);
            setNightEmissive(matByName.mat_bogie_beacon, g, 1.55);
        }
    });

    // 1. Primary Track Assembly (belt + grouser pads)
    const trackGroup = markNamedPart(buildTrackAssembly(
        'bogie_track_loop', animGroup, L.zFront, L.zRear, L.yCenter,
        L.rWheel, L.beltW, L.beltThick, L.grouserCount, matRubber, matFrame
    ));
    trackGroup.position.set(0, 0, 0);

    // 2. Central Internal Bogie Girder Spine (inside track loop)
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.beltW * 0.62, L.rWheel * 1.12, L.spanHalfZ * 1.62, 0.025 * S, 2, roleProfile.smoothness
    ));
    const innerSpine = markNamedPart(makeMesh('bogie_inner_spine', spineGeo, matFrame));
    innerSpine.position.set(0, L.yCenter + 0.04 * S, 0);
    animGroup.add(innerSpine);
    spineGeo.dispose();

    // 3. Front Drive Sprocket (gear_pivot, continuous X spin)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.yCenter, L.zFront], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sprocketCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rWheel * 0.99, L.rWheel * 0.80, 0.44),
        0.065 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`bogie_sprocket_ring_${sx > 0 ? 'l' : 'r'}`, sprocketCogGeo, matSpinMetal);
        ring.position.set(sx * (L.beltW * 0.36), 0, 0);
        gearPivot.add(ring);
    }
    sprocketCogGeo.dispose();

    const drumGeo = makeLatheProfile([
        [0, -L.beltW * 0.46], [L.rWheel * 0.68, -L.beltW * 0.46],
        [L.rWheel * 0.74, -L.beltW * 0.32], [L.rWheel * 0.64, 0],
        [L.rWheel * 0.74, L.beltW * 0.32], [L.rWheel * 0.68, L.beltW * 0.46],
        [0, L.beltW * 0.46]
    ], 18);
    drumGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('bogie_sprocket_drum', drumGeo, matSpinFrame)));
    drumGeo.dispose();

    const hubCapGeo = makeLatheProfile([
        [0, -L.cheekX - 0.02 * S], [0.11 * S, -L.cheekX - 0.02 * S],
        [0.13 * S, -L.cheekX + 0.03 * S], [0.13 * S, L.cheekX - 0.03 * S],
        [0.11 * S, L.cheekX + 0.02 * S], [0, L.cheekX + 0.02 * S]
    ], 14);
    hubCapGeo.rotateZ(Math.PI * 0.5);
    gearPivot.add(makeMesh('bogie_sprocket_axle_hub', hubCapGeo, matSpinMetal));
    hubCapGeo.dispose();

    // 4. Rear Idler Tension Wheel (rotor_pivot, continuous X spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.yCenter, L.zRear], {
        role: 'wheel_roll', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const idlerTireGeo = makeLatheProfile([
        [0, -L.beltW * 0.44], [L.rWheel * 0.90, -L.beltW * 0.44],
        [L.rWheel * 0.95, -L.beltW * 0.34], [L.rWheel * 0.95, L.beltW * 0.34],
        [L.rWheel * 0.90, L.beltW * 0.44], [0, L.beltW * 0.44]
    ], 20);
    idlerTireGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('bogie_idler_wheel', idlerTireGeo, matRubberSpin)));
    idlerTireGeo.dispose();

    const idlerRimGeo = makeLatheProfile([
        [0, -L.beltW * 0.47], [L.rWheel * 0.64, -L.beltW * 0.47],
        [L.rWheel * 0.70, -L.beltW * 0.40], [L.rWheel * 0.70, L.beltW * 0.40],
        [L.rWheel * 0.64, L.beltW * 0.47], [0, L.beltW * 0.47]
    ], 16);
    idlerRimGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(makeMesh('bogie_idler_rim', idlerRimGeo, matSpinMetal));
    idlerRimGeo.dispose();

    const idlerAxleGeo = makeLatheProfile([
        [0, -L.cheekX - 0.015 * S], [0.095 * S, -L.cheekX - 0.015 * S],
        [0.095 * S, L.cheekX + 0.015 * S], [0, L.cheekX + 0.015 * S]
    ], 12);
    idlerAxleGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(makeMesh('bogie_idler_axle', idlerAxleGeo, matSpinFrame));
    idlerAxleGeo.dispose();

    // 5. Lower Road Wheels + Suspension Rocker Arms & Shock Dampers
    const roadTireGeo = makeLatheProfile([
        [0, -L.beltW * 0.42], [L.rRoadWheel * 0.92, -L.beltW * 0.42],
        [L.rRoadWheel, -L.beltW * 0.30], [L.rRoadWheel, L.beltW * 0.30],
        [L.rRoadWheel * 0.92, L.beltW * 0.42], [0, L.beltW * 0.42]
    ], 18);
    roadTireGeo.rotateZ(Math.PI * 0.5);

    const roadRimGeo = makeLatheProfile([
        [0, -L.beltW * 0.45], [L.rRoadWheel * 0.64, -L.beltW * 0.45],
        [L.rRoadWheel * 0.68, -L.beltW * 0.36], [L.rRoadWheel * 0.68, L.beltW * 0.36],
        [L.rRoadWheel * 0.64, L.beltW * 0.45], [0, L.beltW * 0.45]
    ], 14);
    roadRimGeo.rotateZ(Math.PI * 0.5);

    const roadAxleGeo = makeLatheProfile([
        [0, -L.cheekX + 0.01 * S], [0.055 * S, -L.cheekX + 0.01 * S],
        [0.055 * S, L.cheekX - 0.01 * S], [0, L.cheekX - 0.01 * S]
    ], 10);
    roadAxleGeo.rotateZ(Math.PI * 0.5);

    const roadStartZ = L.zRear + L.rWheel + L.rRoadWheel * 0.72;
    const roadEndZ = L.zFront - L.rWheel - L.rRoadWheel * 0.72;
    for (let i = 0; i < L.roadWheelCount; i++) {
        const u = L.roadWheelCount === 1 ? 0.5 : i / (L.roadWheelCount - 1);
        const zPos = roadStartZ + (roadEndZ - roadStartZ) * u;
        const rwPivot = mountPivotAtLocal(`wheel_road_${i + 1}_pivot`, animGroup, [0, L.yRoadWheel, zPos], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        });
        rwPivot.add(makeMesh(`bogie_road_tire_${i + 1}`, roadTireGeo, matRubberSpin));
        rwPivot.add(makeMesh(`bogie_road_rim_${i + 1}`, roadRimGeo, matSpinMetal));
        rwPivot.add(makeMesh(`bogie_road_axle_${i + 1}`, roadAxleGeo, matSpinFrame));

        // Rocker arm + shock strut bridging road wheel axle to inner spine & outer cheeks
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `bogie_rocker_${i + 1}_${sideTag}`,
                [sx * (L.cheekX - 0.015 * S), L.yRoadWheel, zPos],
                [sx * (L.cheekX - 0.015 * S), L.yCenter + 0.14 * S, zPos - 0.11 * S],
                [0.036 * S, 0.042 * S], matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
            makeStrutBetween(
                `bogie_damper_${i + 1}_${sideTag}`,
                [sx * (L.beltW * 0.24), L.yRoadWheel + 0.06 * S, zPos],
                [sx * (L.beltW * 0.24), L.yCenter + 0.20 * S, zPos + 0.05 * S],
                [0.030 * S, 0.022 * S], matSteel, { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    roadTireGeo.dispose();
    roadRimGeo.dispose();
    roadAxleGeo.dispose();

    // 6. Upper Return Rollers
    const returnGeo = makeLatheProfile([
        [0, -L.beltW * 0.38], [L.rReturn, -L.beltW * 0.38],
        [L.rReturn, L.beltW * 0.38], [0, L.beltW * 0.38]
    ], 14);
    returnGeo.rotateZ(Math.PI * 0.5);
    const returnZs = [-L.spanHalfZ * 0.42, L.spanHalfZ * 0.42];
    for (const [idx, rz] of returnZs.entries()) {
        const roller = makeMesh(`bogie_return_roller_${idx + 1}`, returnGeo, matSpinFrame);
        roller.position.set(0, L.yReturn, rz);
        animGroup.add(roller);
        makeStrutBetween(
            `bogie_return_mount_${idx + 1}`,
            [0, L.yCenter + 0.10 * S, rz],
            [0, L.yReturn, rz],
            [0.048 * S, 0.040 * S], matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }
    returnGeo.dispose();

    // 7. Outer Armored Suspension Cheeks (Left +X & Right -X)
    const cheekPts = [
        [-L.spanHalfZ - 0.08 * S, L.yCenter - 0.12 * S],
        [L.spanHalfZ + 0.08 * S, L.yCenter - 0.12 * S],
        [L.spanHalfZ + 0.12 * S, L.yCenter + 0.10 * S],
        [L.spanHalfZ - 0.06 * S, L.yBridgeBot + 0.045 * S],
        [-L.spanHalfZ + 0.06 * S, L.yBridgeBot + 0.045 * S],
        [-L.spanHalfZ - 0.12 * S, L.yCenter + 0.10 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.012 * S, {
        axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2
    }));
    const pocketGeo = makeRecessedPanel(
        0.028 * S, 0.18 * S, L.spanHalfZ * 1.05, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' }
    );
    const pocketGeoR = makeRecessedPanel(
        0.028 * S, 0.18 * S, L.spanHalfZ * 1.05, 0.026 * S, 0.016 * S, 0.006 * S, { upAxis: '-x' }
    );
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`bogie_side_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sx * L.cheekX, 0, 0);
        animGroup.add(cheek);

        const pocket = makeMesh(`bogie_cheek_recess_${tag}`, sx > 0 ? pocketGeo : pocketGeoR, matFrame);
        pocket.position.set(sx * (L.cheekX + L.cheekThick * 0.5 + 0.006 * S), L.yCenter + 0.15 * S, 0);
        animGroup.add(pocket);
    }
    cheekGeo.dispose();
    pocketGeo.dispose();
    pocketGeoR.dispose();

    // 8. Upper Armored Bridge Deck & End Caps
    const bridgeDeck = markNamedPart(makeMesh(
        'bogie_bridge_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeLen, 0.032 * S, 2, roleProfile.smoothness)),
        matArmor
    ));
    bridgeDeck.position.set(0, L.yBridgeBot + L.bridgeH * 0.5, 0);
    animGroup.add(bridgeDeck);

    // Top deck cooling louvers (front & rear of slew ring, clear of sweep)
    const louverGeo = makeRoundedBox(L.bridgeW * 0.56, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        for (let k = 0; k < 2; k++) {
            const louver = makeMesh(`bogie_deck_louver_${sz > 0 ? 'f' : 'b'}_${k + 1}`, louverGeo, matFrame);
            louver.position.set(0, L.yBridgeTop + 0.008 * S, sz * (L.spanHalfZ * 0.62 + k * 0.08 * S));
            animGroup.add(louver);
        }
    }
    louverGeo.dispose();

    // Front & rear armored end-bumper plates with tow shackles
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW * 0.86, 0.12 * S, 0.11 * S, 0.02 * S, 2, 2.4));
    const shackleGeo = new THREE.TorusGeometry(0.045 * S, 0.014 * S, 8, 14);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const bumper = makeMesh(`bogie_bumper_${tag}`, bumperGeo, matFrame);
        bumper.position.set(0, L.yBridgeBot + 0.05 * S, sz * (L.bridgeLen * 0.5 + 0.03 * S));
        animGroup.add(bumper);
        for (const sx of [-1, 1]) {
            const shackle = makeMesh(`bogie_tow_shackle_${tag}_${sx > 0 ? 'l' : 'r'}`, shackleGeo, matSteel);
            shackle.position.set(sx * L.bridgeW * 0.28, L.yBridgeBot + 0.04 * S, sz * (L.bridgeLen * 0.5 + 0.085 * S));
            shackle.rotation.y = Math.PI * 0.5;
            animGroup.add(shackle);
        }
    }
    bumperGeo.dispose();
    shackleGeo.dispose();

    // Rear serial plate decal on -Z bridge deck face (back-3/4 polish)
    const matRearPlate = makeCanvasDecal('mat_bogie_rear_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E2A42B';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 22, 0);
            ctx2d.lineTo(x - 18, h); ctx2d.lineTo(x - 40, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C22';
        ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HV-BOGIE 04', w * 0.5, h * 0.5, w * 0.62);
    }, { width: 512, height: 160, roughness: 0.45, metalness: 0.15 });
    mountSurfaceDecal('bogie_rear_plate_decal', bridgeDeck, matRearPlate, [0.42 * S, 0.12 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 9. Top Mech Ankle Slew-Ring Pedestal & Articulated Clevis Yoke (turret_yaw_pivot)
    const slewBaseGeo = makeLatheProfile([
        [0, 0], [0.27 * S, 0], [0.27 * S, 0.045 * S], [0.23 * S, 0.065 * S], [0, 0.065 * S]
    ], 22);
    const slewBase = markNamedPart(makeMesh('bogie_slew_base', slewBaseGeo, matFrame));
    slewBase.position.set(0, L.yBridgeTop - 0.01 * S, 0);
    animGroup.add(slewBase);
    slewBaseGeo.dispose();

    const flangeBoltGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.036 * S, 0.007 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const bolt = makeMesh(`bogie_slew_bolt_${b + 1}`, flangeBoltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * 0.245 * S, L.yBridgeTop + 0.042 * S, Math.sin(ang) * 0.245 * S);
        animGroup.add(bolt);
    }
    flangeBoltGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.yBridgeTop + 0.055 * S, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-45, 45] }
    }));
    const slewPlateGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.045 * S], [0.19 * S, 0.06 * S], [0, 0.06 * S]
    ], 20);
    turretYawPivot.add(markNamedPart(makeMesh('bogie_ankle_slew_plate', slewPlateGeo, matSteel)));
    slewPlateGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.20 * S, 0.18 * S, 0.016 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`bogie_ankle_clevis_${sx > 0 ? 'l' : 'r'}`, earGeo, matArmor);
        ear.position.set(sx * 0.125 * S, 0.13 * S, 0);
        turretYawPivot.add(ear);
    }
    earGeo.dispose();

    const pinGeo = makeLatheProfile([
        [0, -0.185 * S], [0.048 * S, -0.185 * S], [0.048 * S, 0.185 * S], [0, 0.185 * S]
    ], 14);
    pinGeo.rotateZ(Math.PI * 0.5);
    const anklePin = markNamedPart(makeMesh('bogie_ankle_cross_pin', pinGeo, matBrass));
    anklePin.position.set(0, 0.165 * S, 0);
    turretYawPivot.add(anklePin);
    pinGeo.dispose();

    // 10. Optional Ballistic Side Armor Skirts (structure toggle)
    if (hasArmorSkirt) {
        const skirtPts = [
            [-L.spanHalfZ - 0.22 * S, L.yCenter + 0.04 * S],
            [L.spanHalfZ + 0.22 * S, L.yCenter + 0.04 * S],
            [L.spanHalfZ + 0.28 * S, L.yCenter + 0.20 * S],
            [L.spanHalfZ + 0.16 * S, L.yBridgeBot + 0.14 * S],
            [-L.spanHalfZ - 0.16 * S, L.yBridgeBot + 0.14 * S],
            [-L.spanHalfZ - 0.28 * S, L.yCenter + 0.20 * S]
        ];
        const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skirtPts, 0.044 * S, 0.010 * S, {
            axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2
        }));
        const hingeGeo = makeRoundedBox(0.055 * S, 0.065 * S, 0.095 * S, 0.010 * S, 1, 2.5);

        const matStencil = makeCanvasDecal('mat_bogie_skirt_stencil', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 76px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('M-04', 28, h * 0.44, w * 0.55);
            ctx2d.fillStyle = '#E2A42B';
            ctx2d.fillRect(28, h * 0.72, w * 0.82, 16);
            ctx2d.fillStyle = '#DCE4EC';
            ctx2d.font = 'bold 34px monospace';
            ctx2d.textAlign = 'right';
            ctx2d.fillText('TREAD UNIT', w - 28, h * 0.46, w * 0.42);
        }, { width: 512, height: 160, roughness: 0.55, metalness: 0.10 });

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const skirt = markNamedPart(makeMesh(`bogie_armor_skirt_${tag}`, skirtGeo, matArmor));
            skirt.position.set(sx * (L.cheekX + L.cheekThick * 0.5 + 0.042 * S), 0, 0);
            animGroup.add(skirt);

            for (const hz of [-L.spanHalfZ * 0.55, L.spanHalfZ * 0.55]) {
                const hinge = makeMesh(`bogie_skirt_hinge_${tag}_${hz > 0 ? 'f' : 'b'}`, hingeGeo, matFrame);
                hinge.position.set(sx * (L.bridgeW * 0.5 - 0.01 * S), L.yBridgeBot + 0.11 * S, hz);
                animGroup.add(hinge);
            }

            mountSurfaceDecal(`bogie_skirt_decal_${tag}`, skirt, matStencil, [0.68 * S, 0.19 * S], {
                face: sx > 0 ? '+x' : '-x',
                offsetUV: [0, 0.04 * S],
                surfaceOffset: 0.0045 * S,
                conformToSurface: 'auto',
                parent: animGroup
            });
        }
        skirtGeo.dispose();
        hingeGeo.dispose();
    }

    // 11. Optional Asymmetric Left Hydraulic Accumulator & Telemetry Pod (Hero Asymmetry)
    if (hasHydraulicPod) {
        const podX = L.bridgeW * 0.5 + 0.068 * S;
        const podY = L.yBridgeBot + L.bridgeH * 0.58;
        const podZ = -L.spanHalfZ * 0.46;

        const podBox = markNamedPart(makeMesh(
            'bogie_hydraulic_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.34 * S, 0.022 * S, 2, 2.4)),
            matFrame
        ));
        podBox.position.set(podX, podY, podZ);
        animGroup.add(podBox);

        const canisterGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0], [0.052 * S, 0.02 * S],
            [0.052 * S, 0.21 * S], [0.032 * S, 0.25 * S], [0, 0.25 * S]
        ], 12);
        for (const [idx, dz] of [-0.075 * S, 0.075 * S].entries()) {
            const can = makeMesh(`bogie_accumulator_${idx + 1}`, canisterGeo, matBrass);
            can.position.set(podX + 0.025 * S, podY + 0.08 * S, podZ + dz);
            animGroup.add(can);
        }
        canisterGeo.dispose();

        // Circular pressure gauge on outer +X face of pod
        const matGauge = makeCanvasDecal('mat_bogie_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#181C24';
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.26); ctx2d.stroke();
            ctx2d.fillStyle = '#EEF5FB';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.5);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25
        });
        mountSurfaceDecal('bogie_pressure_gauge_decal', podBox, matGauge, [0.14 * S, 0.14 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
        });

        const gaugeRimGeo = new THREE.TorusGeometry(0.072 * S, 0.011 * S, 8, 16);
        const gaugeRim = makeMesh('bogie_gauge_bezel', gaugeRimGeo, matBrass);
        gaugeRim.rotation.y = Math.PI * 0.5;
        gaugeRim.position.set(podX + 0.092 * S, podY, podZ);
        animGroup.add(gaugeRim);
        gaugeRimGeo.dispose();

        // Status telemetry beacon on rear-left corner (outside slew sweep)
        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.03 * S], [0.038 * S, 0.045 * S], [0, 0.045 * S]], 10);
        const beaconBase = makeMesh('bogie_beacon_base', beaconBaseGeo, matFrame);
        beaconBase.position.set(podX - 0.03 * S, podY + 0.105 * S, podZ - 0.12 * S);
        const beaconDome = makeMesh('bogie_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
        beaconDome.position.set(podX - 0.03 * S, podY + 0.165 * S, podZ - 0.12 * S);
        animGroup.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();

        // Hydraulic flex hose routing from pod into main bridge deck
        const hoseGeo = makeTaperedTube([
            [podX - 0.04 * S, podY - 0.04 * S, podZ + 0.14 * S],
            [podX + 0.02 * S, podY - 0.08 * S, podZ + 0.28 * S],
            [L.bridgeW * 0.44, L.yBridgeBot + 0.07 * S, podZ + 0.36 * S]
        ], 0.022 * S, 12, 8);
        animGroup.add(makeMesh('bogie_hydraulic_hose', hoseGeo, matRubber));
        hoseGeo.dispose();
    }

    // 12. Rear Hydraulic Quick-Connect Ports & Top Ankle Socket
    const portGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.03 * S], [0.052 * S, 0.03 * S], [0.052 * S, 0.09 * S], [0, 0.09 * S]
    ], 12);
    portGeo.rotateX(-Math.PI * 0.5);
    for (const [idx, sx] of [-1, 1].entries()) {
        const portMesh = makeMesh(`bogie_hyd_port_${idx === 0 ? 'r' : 'l'}`, portGeo, matSteel);
        portMesh.position.set(sx * 0.22 * S, L.yBridgeBot + 0.09 * S, -L.bridgeLen * 0.5 + 0.01 * S);
        animGroup.add(portMesh);
    }
    portGeo.dispose();

    addSocket('port_a', animGroup, [-0.22 * S, L.yBridgeBot + 0.09 * S, -L.bridgeLen * 0.5 - 0.08 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.22 * S, L.yBridgeBot + 0.09 * S, -L.bridgeLen * 0.5 - 0.08 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', turretYawPivot, [0, 0.165 * S, 0], [0, 0, 0], { accepts: ['pipe_port', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_bogie_undercarriage', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_bogie_ankle_yoke', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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