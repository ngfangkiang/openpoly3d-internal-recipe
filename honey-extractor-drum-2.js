// Asset: honey_extractor_drum | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'honey_extractor_drum',
    name: 'Honey Extractor Drum',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'honey_extraction'],
    sceneTags: ['honey', 'extractor', 'drum', 'beekeeping', 'apiary', 'machinery', 'factory', 'centrifuge'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'apiary_steel', options: ['apiary_steel', 'heritage_brass', 'meadow_enamel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        frameCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasElectricMotor: { type: 'boolean', group: 'structure', default: false },
        hasCatchBucket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Manual 4-Frame Extractor',
            values: { colorway: 'apiary_steel', accentColor: '', frameCount: 4, hasElectricMotor: false, hasCatchBucket: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 3-Frame Hobby',
            values: { colorway: 'meadow_enamel', accentColor: '', frameCount: 3, hasElectricMotor: false, hasCatchBucket: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Commercial 6-Frame Motor',
            values: { colorway: 'heritage_brass', accentColor: '', frameCount: 6, hasElectricMotor: true, hasCatchBucket: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Apiary Shift',
            values: { colorway: 'apiary_steel', accentColor: '#FF9E2C', frameCount: 5, hasElectricMotor: true, hasCatchBucket: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Motorized Brass Drum',
            values: { colorway: 'heritage_brass', accentColor: '#00E5FF', frameCount: 4, hasElectricMotor: true, hasCatchBucket: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['beekeeping_uncapping_tank', 'honey_bottling_filler', 'apiary_wax_melter_kettle', 'farm_cream_separator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['apiary_steel', 'heritage_brass', 'meadow_enamel'], 'apiary_steel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const frameCount = clampInt(options.frameCount, 3, 6, 4);
    const hasElectricMotor = options.hasElectricMotor !== undefined ? Boolean(options.hasElectricMotor) : false;
    const hasCatchBucket = options.hasCatchBucket !== undefined ? Boolean(options.hasCatchBucket) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, frameCount, hasElectricMotor, hasCatchBucket, nightMode, scale: S });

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
        apiary_steel: { drum: '#D2DCE6', trim: '#3A414A', hardware: '#D4A24C', bucket: '#F4EFE4', glow: '#FF9E2C' },
        heritage_brass: { drum: '#C99A49', trim: '#46382E', hardware: '#E4C178', bucket: '#EFE5D0', glow: '#FFB84D' },
        meadow_enamel: { drum: '#3B8C5A', trim: '#2E363E', hardware: '#D4A24C', bucket: '#F5F2E8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.apiary_steel;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        frameCount,
        rDrum: 0.33 * S,
        drumWall: 0.024 * S,
        legH: 0.36 * S,
        drumBotY: 0.36 * S,
        drumH: 0.68 * S,
        drumTopY: 1.04 * S,
        crossbarY: 1.095 * S,
        rRotor: 0.255 * S,
        rFoot: 0.415 * S,
        rBucket: 0.155 * S,
        bucketH: 0.26 * S,
        bucketZ: 0.49 * S,
        rGear: 0.085 * S,
        rGauge: 0.072 * S
    });

    const matDrum = makeMat('mat_extractor_drum', 'primary_surface', {
        color: pal.drum,
        roughness: colorway === 'meadow_enamel' ? 0.30 : 0.24,
        metalness: colorway === 'meadow_enamel' ? 0.18 : 0.54,
        hdrMetalness: colorway === 'meadow_enamel' ? 0.24 : 0.88,
        microKind: 'metal',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_extractor_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.44,
        metalness: 0.46,
        hdrMetalness: 0.80,
        microKind: 'panel_lines'
    });
    const matHardware = makeMat('mat_extractor_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92
    });
    const matRotorMetal = makeMat('mat_extractor_rotor', 'metal_hardware', {
        color: '#C8D3DE',
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matGearX = makeMat('mat_extractor_gear_x', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.22,
        metalness: 0.56,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matWood = makeMat('mat_extractor_wood', 'wood_natural', {
        color: '#9C6B3F',
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood'
    });
    const matWoodRotor = makeMat('mat_extractor_wood_rotor', 'wood_natural', {
        color: '#B5824B',
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood',
        aoAxis: 'radial_y'
    });
    const matHoneycomb = makeMat('mat_extractor_comb', 'organic_skin', {
        color: '#E6A229',
        roughness: 0.38,
        metalness: 0.04,
        aoAxis: 'radial_y'
    });
    const matHoneyLiquid = makeMat('mat_extractor_honey', 'cloth_accent', {
        color: '#E59418',
        roughness: 0.12,
        metalness: 0.04
    });
    const matBucket = makeMat('mat_extractor_bucket', 'primary_surface', {
        color: pal.bucket,
        roughness: 0.46,
        metalness: 0.02
    });
    const matRubber = makeMat('mat_extractor_rubber', 'stone_mineral', {
        color: '#252932',
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlass = makeMat('mat_extractor_lid_glass', 'glass_clear', {
        color: '#B5E4FA',
        roughness: 0.10,
        metalness: 0.10,
        transparent: true,
        opacity: 0.42,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matBeacon = makeMat('mat_extractor_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.apiary_steel;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_extractor_drum) matByName.mat_extractor_drum.color.set(p.drum);
        if (matByName.mat_extractor_trim) matByName.mat_extractor_trim.color.set(p.trim);
        if (matByName.mat_extractor_hardware) matByName.mat_extractor_hardware.color.set(p.hardware);
        if (matByName.mat_extractor_gear_x) matByName.mat_extractor_gear_x.color.set(p.hardware);
        if (matByName.mat_extractor_bucket) matByName.mat_extractor_bucket.color.set(p.bucket);
        if (matByName.mat_extractor_beacon) {
            matByName.mat_extractor_beacon.color.set(g);
            setDayEmissive(matByName.mat_extractor_beacon, g, 0.30);
            setNightEmissive(matByName.mat_extractor_beacon, g, 1.55);
        }
    });

    // 1. Hollow Watertight Stainless Drum Body
    const rIn = L.rDrum - L.drumWall;
    const drumProfile = [
        [0, L.drumBotY - 0.035 * S],
        [L.rDrum * 0.48, L.drumBotY - 0.015 * S],
        [L.rDrum, L.drumBotY + 0.025 * S],
        [L.rDrum, L.drumTopY - 0.01 * S],
        [L.rDrum + 0.018 * S, L.drumTopY + 0.012 * S],
        [L.rDrum + 0.010 * S, L.drumTopY + 0.032 * S],
        [rIn + 0.004 * S, L.drumTopY + 0.030 * S],
        [rIn, L.drumTopY + 0.010 * S],
        [rIn, L.drumBotY + 0.048 * S],
        [L.rDrum * 0.42, L.drumBotY + 0.012 * S],
        [0, L.drumBotY + 0.004 * S]
    ];
    const drumMesh = markNamedPart(makeMesh('extractor_drum_body', makeLatheProfile(drumProfile, 32), matDrum));
    animGroup.add(drumMesh);

    const beadGeo = new THREE.TorusGeometry(L.rDrum + 0.006 * S, 0.010 * S, 8, 32);
    beadGeo.rotateX(Math.PI * 0.5);
    for (const [idx, yFrac] of [0.26, 0.74].entries()) {
        const bead = makeMesh(`extractor_drum_bead_${idx + 1}`, beadGeo, matHardware);
        bead.position.set(0, L.drumBotY + L.drumH * yFrac, 0);
        animGroup.add(bead);
    }
    beadGeo.dispose();

    const poolGeo = makeLatheProfile([
        [0, L.drumBotY + 0.006 * S],
        [rIn - 0.004 * S, L.drumBotY + 0.050 * S],
        [rIn - 0.004 * S, L.drumBotY + 0.072 * S],
        [0, L.drumBotY + 0.072 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('extractor_inner_honey_pool', poolGeo, matHoneyLiquid)));

    // 2. Tripod Support Stand (60 deg, 180 deg, 300 deg — front +Z open for catch bucket)
    const legAngles = [Math.PI / 3, Math.PI, -Math.PI / 3];
    const footGeo = makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.048 * S, 0.022 * S],
        [0.032 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 14);
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.14 * S, 0.072 * S, 0.010 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 6);
    const legMidPts = [];

    for (let i = 0; i < legAngles.length; i++) {
        const ang = legAngles[i];
        const sx = Math.sin(ang);
        const cz = Math.cos(ang);
        const topPt = [sx * (L.rDrum + 0.012 * S), L.drumBotY + 0.24 * S, cz * (L.rDrum + 0.012 * S)];
        const botPt = [sx * L.rFoot, 0.028 * S, cz * L.rFoot];
        legMidPts.push([
            sx * (L.rDrum + 0.065 * S),
            0.16 * S,
            cz * (L.rDrum + 0.065 * S)
        ]);

        const leg = makeStrutBetween(`extractor_tripod_leg_${i + 1}`, topPt, botPt, [0.022 * S, 0.024 * S], matTrim, { embedA: 0.02 * S, embedB: 0.015 * S, radialSeg: 10 });
        animGroup.add(markNamedPart(leg));

        const foot = makeMesh(`extractor_leg_foot_${i + 1}`, footGeo, matRubber);
        foot.position.set(sx * L.rFoot, 0, cz * L.rFoot);
        animGroup.add(foot);

        const gusset = makeMesh(`extractor_leg_gusset_${i + 1}`, gussetGeo, matTrim);
        gusset.position.set(sx * (L.rDrum + 0.008 * S), L.drumBotY + 0.20 * S, cz * (L.rDrum + 0.008 * S));
        gusset.rotation.y = ang;
        animGroup.add(gusset);

        for (const dy of [-0.036 * S, 0.036 * S]) {
            const bolt = makeMesh(`extractor_gusset_bolt_${i + 1}_${dy > 0 ? 't' : 'b'}`, boltGeo, matHardware);
            bolt.rotation.x = Math.PI * 0.5;
            bolt.rotation.z = -ang;
            bolt.position.set(sx * (L.rDrum + 0.038 * S), L.drumBotY + 0.20 * S + dy, cz * (L.rDrum + 0.038 * S));
            animGroup.add(bolt);
        }
    }
    footGeo.dispose();
    gussetGeo.dispose();
    boltGeo.dispose();

    // Rear V-braces between rear leg (idx 1) and the two side-front legs (idx 0, 2)
    animGroup.add(makeStrutBetween('extractor_brace_l', legMidPts[1], legMidPts[0], 0.014 * S, matTrim, { embed: 0.018 * S, radialSeg: 8 }));
    animGroup.add(makeStrutBetween('extractor_brace_r', legMidPts[1], legMidPts[2], 0.014 * S, matTrim, { embed: 0.018 * S, radialSeg: 8 }));

    // 3. Top Crossbar Bridge, Rim Clamps & Status Beacon
    const crossbarW = L.rDrum * 2 + 0.11 * S;
    const crossbar = markNamedPart(makeMesh('extractor_top_crossbar', bakeConvexEdgeHighlight(makeRoundedBox(crossbarW, 0.068 * S, 0.125 * S, 0.014 * S, 2, 2.5)), matTrim));
    crossbar.position.set(0, L.crossbarY, 0);
    animGroup.add(crossbar);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.095 * S, 0.11 * S, 0.010 * S, 2, 2.5));
    const thumbKnobGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.014 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]], 10);
    for (const sgn of [-1, 1]) {
        const endClamp = makeMesh(`extractor_rim_clamp_${sgn > 0 ? 'l' : 'r'}`, clampGeo, matTrim);
        endClamp.position.set(sgn * (L.rDrum + 0.022 * S), L.drumTopY + 0.022 * S, 0);
        animGroup.add(endClamp);

        const knob = makeMesh(`extractor_clamp_knob_${sgn > 0 ? 'l' : 'r'}`, thumbKnobGeo, matHardware);
        knob.position.set(sgn * (L.rDrum + 0.022 * S), L.crossbarY + 0.032 * S, 0);
        animGroup.add(knob);
    }
    clampGeo.dispose();
    thumbKnobGeo.dispose();

    // Central Gearbox Housing
    const gearBox = markNamedPart(makeMesh('extractor_gearbox', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.145 * S, 0.018 * S, 2, 2.45)), matTrim));
    gearBox.position.set(0, L.crossbarY + 0.075 * S, 0);
    animGroup.add(gearBox);

    // 4. Drive Mechanism: Electric Motor vs Manual Hand Crank
    if (hasElectricMotor) {
        const motorHousing = markNamedPart(makeMesh('extractor_motor_housing', makeLatheProfile([
            [0, 0],
            [0.082 * S, 0],
            [0.088 * S, 0.02 * S],
            [0.088 * S, 0.21 * S],
            [0.072 * S, 0.24 * S],
            [0, 0.245 * S]
        ], 20), matTrim));
        motorHousing.position.set(0, L.crossbarY + 0.13 * S, 0);
        animGroup.add(motorHousing);

        const finGeo = makeRoundedBox(0.012 * S, 0.17 * S, 0.026 * S, 0.003 * S, 1, 2.5);
        for (let f = 0; f < 8; f++) {
            const a = (f / 8) * Math.PI * 2;
            const fin = makeMesh(`extractor_motor_fin_${f + 1}`, finGeo, matHardware);
            fin.position.set(Math.sin(a) * 0.092 * S, L.crossbarY + 0.245 * S, Math.cos(a) * 0.092 * S);
            fin.rotation.y = a;
            animGroup.add(fin);
        }
        finGeo.dispose();

        const jBox = makeMesh('extractor_motor_jbox', makeRoundedBox(0.075 * S, 0.082 * S, 0.062 * S, 0.010 * S, 1, 2.5), matTrim);
        jBox.position.set(-0.105 * S, L.crossbarY + 0.23 * S, 0);
        animGroup.add(jBox);

        const conduitPts = [
            [-0.135 * S, L.crossbarY + 0.23 * S, 0],
            [-0.24 * S, L.crossbarY + 0.20 * S, -0.05 * S],
            [-(L.rDrum + 0.032 * S), L.drumTopY - 0.06 * S, -0.09 * S],
            [-(L.rDrum + 0.028 * S), L.drumBotY + 0.34 * S, -0.10 * S]
        ];
        const conduit = makeMesh('extractor_power_conduit', makeTaperedTube(conduitPts, 0.012 * S, 16, 8), matRubber);
        animGroup.add(conduit);

        const ctrlBox = markNamedPart(makeMesh('extractor_speed_controller', bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.14 * S, 0.11 * S, 0.012 * S, 2, 2.5)), matTrim));
        ctrlBox.position.set(-(L.rDrum + 0.025 * S), L.drumBotY + 0.28 * S, -0.10 * S);
        animGroup.add(ctrlBox);

        const beaconBase = makeMesh('extractor_beacon_base', makeLatheProfile([[0.036 * S, 0], [0.036 * S, 0.022 * S], [0.026 * S, 0.032 * S], [0, 0.032 * S]], 12), matHardware);
        beaconBase.position.set(0, L.crossbarY + 0.37 * S, 0);
        const beacon = markNamedPart(makeMesh('extractor_status_beacon', new THREE.SphereGeometry(0.030 * S, 12, 10), matBeacon, false));
        beacon.position.set(0, L.crossbarY + 0.405 * S, 0);
        animGroup.add(beaconBase, beacon);
    } else {
        // Manual side bevel gear + crank arm + turned wooden grip
        const crankPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.16 * S, L.crossbarY + 0.08 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 36, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const shaftGeo = makeLatheProfile([[0, -0.10 * S], [0.018 * S, -0.10 * S], [0.018 * S, 0.24 * S], [0, 0.24 * S]], 12);
        shaftGeo.rotateZ(-Math.PI * 0.5);
        crankPivot.add(makeMesh('extractor_crank_shaft', shaftGeo, matHardware));
        shaftGeo.dispose();

        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.036 * S, 0.006 * S, { axis: 'x', bevelSegments: 1 }));
        crankPivot.add(markNamedPart(makeMesh('extractor_bevel_gear', cogGeo, matGearX)));
        cogGeo.dispose();

        const crankArm = makeMesh('extractor_crank_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.21 * S, 0.036 * S, 0.008 * S, 2, 2.5)), matTrim);
        crankArm.position.set(0.23 * S, 0.095 * S, 0);
        crankPivot.add(crankArm);

        const gripGeo = makeLatheProfile([
            [0, 0],
            [0.016 * S, 0],
            [0.025 * S, 0.035 * S],
            [0.028 * S, 0.085 * S],
            [0.020 * S, 0.125 * S],
            [0, 0.132 * S]
        ], 14);
        gripGeo.rotateZ(-Math.PI * 0.5);
        const grip = markNamedPart(makeMesh('extractor_crank_handle', gripGeo, matWood));
        grip.position.set(0.235 * S, 0.185 * S, 0);
        crankPivot.add(grip);
        gripGeo.dispose();

        // Compact status indicator on top of manual gearbox
        const capBeacon = makeMesh('extractor_gearbox_indicator', new THREE.SphereGeometry(0.022 * S, 10, 8), matBeacon, false);
        capBeacon.position.set(0, L.crossbarY + 0.145 * S, 0);
        animGroup.add(capBeacon);
    }

    // 5. Spinning Centrifugal Rotor Basket & Honeycomb Frames (rotor_pivot, Y-axis)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.drumBotY + 0.055 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: hasElectricMotor ? 64 : 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spindleH = L.drumH + 0.08 * S;
    const spindle = makeMesh('extractor_rotor_spindle', makeLatheProfile([
        [0, 0],
        [0.028 * S, 0],
        [0.022 * S, 0.04 * S],
        [0.018 * S, spindleH],
        [0, spindleH]
    ], 14), matRotorMetal);
    rotorPivot.add(spindle);

    const ringGeo = new THREE.TorusGeometry(L.rRotor, 0.011 * S, 8, 28);
    ringGeo.rotateX(Math.PI * 0.5);
    const spokeGeo = makeRoundedBox(L.rRotor * 2 - 0.01 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    for (const [rIdx, yOff] of [0.10 * S, 0.54 * S].entries()) {
        const ring = makeMesh(`extractor_basket_ring_${rIdx + 1}`, ringGeo, matRotorMetal);
        ring.position.set(0, yOff, 0);
        rotorPivot.add(ring);

        for (let sp = 0; sp < 2; sp++) {
            const spoke = makeMesh(`extractor_basket_spoke_${rIdx + 1}_${sp + 1}`, spokeGeo, matRotorMetal);
            spoke.position.set(0, yOff, 0);
            spoke.rotation.y = sp * Math.PI * 0.5;
            rotorPivot.add(spoke);
        }
    }
    ringGeo.dispose();
    spokeGeo.dispose();

    // Radial Honeycomb Frame Cassettes (frameCount = 3..6)
    const frameW = Math.min(0.18 * S, (L.rRotor * 1.45) / Math.max(1, frameCount * 0.36));
    const frameH = 0.42 * S;
    const frameRadialPos = L.rRotor * 0.62;
    const combGeo = makeRoundedBox(frameW - 0.024 * S, frameH - 0.032 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    const topBarGeo = makeRoundedBox(frameW + 0.022 * S, 0.022 * S, 0.032 * S, 0.004 * S, 1, 2.5);
    const sideBarGeo = makeRoundedBox(0.018 * S, frameH, 0.030 * S, 0.004 * S, 1, 2.5);

    for (let f = 0; f < frameCount; f++) {
        const a = (f / frameCount) * Math.PI * 2;
        const cassette = makeGroup(`extractor_frame_cassette_${f + 1}`);
        cassette.position.set(Math.sin(a) * frameRadialPos, 0.32 * S, Math.cos(a) * frameRadialPos);
        cassette.rotation.y = a;

        cassette.add(makeMesh(`extractor_honeycomb_${f + 1}`, combGeo, matHoneycomb));

        const topBar = makeMesh(`extractor_frame_top_${f + 1}`, topBarGeo, matWoodRotor);
        topBar.position.set(0, frameH * 0.5 - 0.006 * S, 0);
        cassette.add(topBar);

        const botBar = makeMesh(`extractor_frame_bot_${f + 1}`, topBarGeo, matWoodRotor);
        botBar.position.set(0, -(frameH * 0.5 - 0.006 * S), 0);
        cassette.add(botBar);

        for (const sx of [-1, 1]) {
            const sideBar = makeMesh(`extractor_frame_side_${f + 1}_${sx > 0 ? 'l' : 'r'}`, sideBarGeo, matWoodRotor);
            sideBar.position.set(sx * (frameW * 0.5 - 0.008 * S), 0, 0);
            cassette.add(sideBar);
        }

        rotorPivot.add(cassette);
    }
    combGeo.dispose();
    topBarGeo.dispose();
    sideBarGeo.dispose();

    // 6. Clear Acrylic Half-Lids (Rear Fixed + Front Hinged lid_pivot)
    const buildHalfDiscPts = (radius, zStart, zSign, steps) => {
        const pts = [];
        for (let i = 0; i <= steps; i++) {
            const theta = (i / steps) * Math.PI;
            const px = Math.cos(theta) * radius;
            const pz = zStart + zSign * Math.sin(theta) * radius;
            pts.push([px, pz]);
        }
        return pts;
    };

    const rearLidGeo = makeBeveledExtrude(buildHalfDiscPts(L.rDrum - 0.018 * S, 0.042 * S, 1, 18), 0.012 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 });
    const rearLid = makeMesh('extractor_rear_acrylic_lid', rearLidGeo, matGlass, false);
    rearLid.position.set(0, L.drumTopY + 0.036 * S, 0);
    animGroup.add(rearLid);
    rearLidGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.drumTopY + 0.038 * S, 0.068 * S], {
        role: 'lid_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-85, 0] }
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_offset', [-0.22, 0, 0]);
    const frontLidGeo = makeBeveledExtrude(buildHalfDiscPts(L.rDrum - 0.022 * S, 0, -1, 18), 0.012 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 });
    const frontLid = markNamedPart(makeMesh('extractor_front_acrylic_lid', frontLidGeo, matGlass, false));
    lidOffset.add(frontLid);
    frontLidGeo.dispose();

    const lidHandle = makeMesh('extractor_lid_handle', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.020 * S, 0.022 * S], [0.016 * S, 0.034 * S], [0, 0.036 * S]], 12), matHardware);
    lidHandle.position.set(0, 0.008 * S, L.rDrum * 0.56);
    lidOffset.add(lidHandle);

    // 7. Front +Z Honey Gate Valve & Spout
    const gateY = L.drumBotY + 0.08 * S;
    const spoutGeo = makeLatheProfile([
        [0.032 * S, 0],
        [0.052 * S, 0],
        [0.052 * S, 0.024 * S],
        [0.042 * S, 0.028 * S],
        [0.042 * S, 0.115 * S],
        [0.032 * S, 0.115 * S]
    ], 16);
    spoutGeo.rotateX(Math.PI * 0.5);
    const honeyGate = markNamedPart(makeMesh('extractor_honey_gate', spoutGeo, matHardware));
    honeyGate.position.set(0, gateY, L.rDrum - 0.012 * S);
    animGroup.add(honeyGate);
    spoutGeo.dispose();

    const gatePlate = makeMesh('extractor_gate_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matTrim);
    gatePlate.position.set(0, gateY + 0.008 * S, L.rDrum + 0.092 * S);
    animGroup.add(gatePlate);

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0.034 * S, gateY + 0.042 * S, L.rDrum + 0.104 * S], {
        role: 'gate_lever', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-45, 45] }
    }));
    const leverArm = makeMesh('extractor_valve_lever', makeRoundedBox(0.072 * S, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5), matHardware);
    leverArm.position.set(-0.036 * S, 0.018 * S, 0);
    valvePivot.add(leverArm);

    // Rear washout / drain port flange (-Z)
    const rearPortGeo = makeLatheProfile([[0.024 * S, 0], [0.046 * S, 0], [0.046 * S, 0.018 * S], [0.032 * S, 0.018 * S], [0.032 * S, 0.068 * S], [0.024 * S, 0.068 * S]], 14);
    rearPortGeo.rotateX(-Math.PI * 0.5);
    const rearPort = makeMesh('extractor_rear_drain_port', rearPortGeo, matHardware);
    rearPort.position.set(0, L.drumBotY + 0.14 * S, -(L.rDrum - 0.010 * S));
    animGroup.add(rearPort);
    rearPortGeo.dispose();

    // Rear Carry Handle (-Z) for Back-3/4 silhouette detail
    const handlePts = [
        [-0.09 * S, L.drumTopY - 0.10 * S, -(L.rDrum - 0.01 * S)],
        [-0.085 * S, L.drumTopY - 0.10 * S, -(L.rDrum + 0.055 * S)],
        [0.085 * S, L.drumTopY - 0.10 * S, -(L.rDrum + 0.055 * S)],
        [0.09 * S, L.drumTopY - 0.10 * S, -(L.rDrum - 0.01 * S)]
    ];
    animGroup.add(makeMesh('extractor_rear_handle', makeTaperedTube(handlePts, 0.013 * S, 16, 8), matTrim));

    // 8. Optional Honey Catch Bucket, Strainer & Golden Honey Stream
    let bucketGroup = null;
    if (hasCatchBucket) {
        bucketGroup = makeGroup('extractor_catch_bucket_group');
        bucketGroup.position.set(0, 0, L.bucketZ);
        animGroup.add(bucketGroup);

        const pailProfile = [
            [0, 0],
            [L.rBucket * 0.86, 0],
            [L.rBucket, L.bucketH],
            [L.rBucket + 0.012 * S, L.bucketH + 0.010 * S],
            [L.rBucket - 0.014 * S, L.bucketH + 0.010 * S],
            [L.rBucket - 0.016 * S, L.bucketH - 0.008 * S],
            [L.rBucket * 0.80, 0.020 * S],
            [0, 0.020 * S]
        ];
        bucketGroup.add(markNamedPart(makeMesh('extractor_honey_bucket', makeLatheProfile(pailProfile, 24), matBucket)));

        const bucketHoneyGeo = makeLatheProfile([
            [0, 0.022 * S],
            [L.rBucket * 0.90, 0.022 * S],
            [L.rBucket * 0.92, L.bucketH * 0.68],
            [0, L.bucketH * 0.68]
        ], 20);
        bucketGroup.add(makeMesh('extractor_bucket_honey', bucketHoneyGeo, matHoneyLiquid));

        const strainerRimGeo = new THREE.TorusGeometry(L.rBucket * 0.96, 0.010 * S, 8, 24);
        strainerRimGeo.rotateX(Math.PI * 0.5);
        const strainerRim = makeMesh('extractor_mesh_strainer_rim', strainerRimGeo, matHardware);
        strainerRim.position.set(0, L.bucketH + 0.014 * S, 0);
        bucketGroup.add(strainerRim);
        strainerRimGeo.dispose();

        const strainerBowl = makeMesh('extractor_mesh_strainer_bowl', makeLatheProfile([
            [0, L.bucketH - 0.045 * S],
            [L.rBucket * 0.65, L.bucketH - 0.036 * S],
            [L.rBucket * 0.92, L.bucketH + 0.010 * S],
            [L.rBucket * 0.86, L.bucketH + 0.010 * S],
            [L.rBucket * 0.60, L.bucketH - 0.028 * S],
            [0, L.bucketH - 0.036 * S]
        ], 20), matRotorMetal);
        bucketGroup.add(strainerBowl);

        const streamPts = [
            [0, gateY - 0.010 * S, L.rDrum + 0.088 * S],
            [0, gateY - 0.065 * S, L.bucketZ - 0.032 * S],
            [0, L.bucketH - 0.015 * S, L.bucketZ]
        ];
        animGroup.add(makeMesh('extractor_honey_stream', makeTaperedTube(streamPts, [0.015 * S, 0.011 * S, 0.009 * S], 12, 8), matHoneyLiquid));
    }

    // 9. Circular RPM / Temp Dial Gauge (clipCircle + shape: 'circle') & Apiary Crest Decal
    const gaugeStem = makeStrutBetween(
        'extractor_gauge_stem',
        [-0.20 * S, L.crossbarY + 0.02 * S, 0.05 * S],
        [-0.22 * S, L.crossbarY + 0.11 * S, 0.09 * S],
        0.014 * S,
        matHardware,
        { embed: 0.015 * S, radialSeg: 8 }
    );
    animGroup.add(gaugeStem);

    const gaugeCaseGeo = makeLatheProfile([
        [0, -0.024 * S],
        [L.rGauge, -0.024 * S],
        [L.rGauge * 1.06, 0],
        [L.rGauge, 0.024 * S],
        [0, 0.024 * S]
    ], 20);
    gaugeCaseGeo.rotateX(Math.PI * 0.5);
    const gaugeCase = markNamedPart(makeMesh('extractor_rpm_gauge_case', gaugeCaseGeo, matHardware));
    gaugeCase.position.set(-0.22 * S, L.crossbarY + 0.14 * S, 0.105 * S);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matDial = makeCanvasDecal('mat_extractor_rpm_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E4C178';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 5;
        for (let t = 0; t <= 8; t++) {
            const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#F4EFE4';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.76, w * 0.44);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });
    mountSurfaceDecal('extractor_rpm_dial', gaugeCase, matDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const matCrest = makeCanvasDecal('mat_extractor_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#2B241E';
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI / 6;
            const px = w * 0.5 + Math.cos(a) * w * 0.42;
            const py = h * 0.5 + Math.sin(a) * h * 0.42;
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFB84D';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('APIARY', w * 0.5, h * 0.46, w * 0.62);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('NO. 04', w * 0.5, h * 0.66, w * 0.54);
    }, { width: 256, height: 256 });
    mountSurfaceDecal('extractor_front_crest', drumMesh, matCrest, [0.22 * S, 0.22 * S], {
        face: '+z',
        offsetUV: [0, 0.10 * S],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    const matSerial = makeCanvasDecal('mat_extractor_serial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FOOD GRADE 304', w * 0.5, h * 0.46, w - 36);
        ctx2d.fillStyle = '#FFB84D';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('MAX 320 RPM', w * 0.5, h * 0.74, w - 36);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('extractor_rear_plate', drumMesh, matSerial, [0.22 * S, 0.11 * S], {
        face: '-z',
        offsetUV: [0, 0.08 * S],
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 10. Standard Sockets & Colliders
    addSocket('port_a', animGroup, [0, gateY, L.rDrum + 0.115 * S], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.drumBotY + 0.14 * S, -(L.rDrum + 0.068 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider(drumMesh, { name: 'col_extractor_drum', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    if (bucketGroup) {
        addAutoCollider(bucketGroup, { name: 'col_catch_bucket', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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