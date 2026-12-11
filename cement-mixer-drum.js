// Asset: cement_mixer_drum | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (Zeroed Tilted Cradle + Pinion Drive)
// Features: Ribbed Double-Cone Drum, Ring/Pinion Gear, Trunnion Rollers, Hinged Chute, Water Tank & Gauges

export const meta = {
    id: 'cement_mixer_drum',
    name: 'Cement Mixer Drum',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'construction_equipment'],
    sceneTags: ['cement', 'mixer', 'drum', 'construction', 'concrete', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'construction_yellow', options: ['construction_yellow', 'safety_orange', 'industrial_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ribCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasDischargeChute: { type: 'boolean', group: 'structure', default: true },
        hasWaterTank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Site Yellow Hero Mixer',
            values: { colorway: 'construction_yellow', accentColor: '', ribCount: 6, hasDischargeChute: true, hasWaterTank: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Utility Drum',
            values: { colorway: 'safety_orange', accentColor: '', ribCount: 4, hasDischargeChute: false, hasWaterTank: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Rib Batcher',
            values: { colorway: 'industrial_teal', accentColor: '', ribCount: 8, hasDischargeChute: true, hasWaterTank: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'construction_yellow', accentColor: '#00E5FF', ribCount: 6, hasDischargeChute: true, hasWaterTank: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Wash-Tank Drum Rig',
            values: { colorway: 'safety_orange', accentColor: '#FF9E2C', ribCount: 8, hasDischargeChute: false, hasWaterTank: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['construction_tower_crane', 'hydraulic_excavator_arm', 'portable_air_compressor', 'vibratory_plate_compactor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['construction_yellow', 'safety_orange', 'industrial_teal'], 'construction_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ribCount = clampInt(options.ribCount, 4, 8, 6);
    const hasDischargeChute = options.hasDischargeChute !== undefined ? Boolean(options.hasDischargeChute) : true;
    const hasWaterTank = options.hasWaterTank !== undefined ? Boolean(options.hasWaterTank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, ribCount, hasDischargeChute, hasWaterTank, nightMode, scale: S });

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
        construction_yellow: { drum: '#E6A817', band: '#F5EFE0', frame: '#323842', motor: '#464E5B', tank: '#DCE4EC', glow: '#FF9E2C' },
        safety_orange: { drum: '#E05A2B', band: '#FFF3E0', frame: '#2C313A', motor: '#3F4652', tank: '#CFD8E3', glow: '#FFB703' },
        industrial_teal: { drum: '#2A7B76', band: '#E8F1F2', frame: '#2E343D', motor: '#414B57', tank: '#D8E2E8', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.construction_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        skidW: 1.24 * S,
        skidH: 0.14 * S,
        skidD: 1.76 * S,
        drumCenterY: 0.86 * S,
        drumCenterZ: 0.14 * S,
        tiltRad: 0.24,
        rDrumBelly: 0.48 * S,
        rDrumMouth: 0.30 * S,
        rRingGear: 0.50 * S,
        rPinion: 0.12 * S,
        ringGearZ: -0.26 * S,
        motorW: 0.62 * S,
        motorH: 0.54 * S,
        motorD: 0.42 * S,
        motorZ: -0.64 * S,
        rRoller: 0.085 * S,
        rTank: 0.15 * S,
        rWheel: 0.17 * S,
        rBeacon: 0.062 * S,
        ribCount,
        hasDischargeChute,
        hasWaterTank
    });

    const matDrum = makeMat('mat_mixer_drum', 'primary_surface', {
        color: pal.drum, roughness: 0.44, metalness: 0.14, hdrClearcoat: 0.35, aoAxis: 'radial_z'
    });
    const matDrumBand = makeMat('mat_mixer_band', 'cloth_accent', {
        color: pal.band, roughness: 0.48, metalness: 0.08, aoAxis: 'radial_z'
    });
    const matFrame = makeMat('mat_mixer_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.54, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
    });
    const matMotor = makeMat('mat_mixer_motor', 'secondary_trim', {
        color: pal.motor, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_mixer_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGear = makeMat('mat_mixer_gear', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matCopper = makeMat('mat_mixer_copper', 'metal_hardware', {
        color: '#C87D4B', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTank = makeMat('mat_mixer_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.38, metalness: 0.22, hdrMetalness: 0.50
    });
    const matRubber = makeMat('mat_mixer_rubber', 'stone_mineral', {
        color: '#252930', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matConcrete = makeMat('mat_mixer_concrete', 'stone_mineral', {
        color: '#889098', roughness: 0.86, metalness: 0.02, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_mixer_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.construction_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mixer_drum) matByName.mat_mixer_drum.color.set(p.drum);
        if (matByName.mat_mixer_band) matByName.mat_mixer_band.color.set(p.band);
        if (matByName.mat_mixer_frame) matByName.mat_mixer_frame.color.set(p.frame);
        if (matByName.mat_mixer_motor) matByName.mat_mixer_motor.color.set(p.motor);
        if (matByName.mat_mixer_tank) matByName.mat_mixer_tank.color.set(p.tank);
        if (matByName.mat_mixer_beacon) {
            matByName.mat_mixer_beacon.color.set(g);
            setDayEmissive(matByName.mat_mixer_beacon, g, 0.32);
            setNightEmissive(matByName.mat_mixer_beacon, g, 1.65);
        }
    });

    // 1. Heavy Steel Skid Base & Vibration Isolation Pads
    const skidBase = markNamedPart(makeMesh(
        'mixer_skid_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.026 * S, 2, L.smooth)),
        matFrame
    ));
    skidBase.position.set(0, L.skidH * 0.5 + 0.025 * S, 0);
    animGroup.add(skidBase);

    const padGeo = makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.008 * S, 1, 2.5);
    const boltGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`mixer_rubber_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * (L.skidW * 0.38), 0.018 * S, sz * (L.skidD * 0.40));
            animGroup.add(pad);

            const bolt = makeMesh(`mixer_skid_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
            bolt.position.set(sx * (L.skidW * 0.42), L.skidH + 0.034 * S, sz * (L.skidD * 0.43));
            animGroup.add(bolt);
        }
    }
    padGeo.dispose();
    boltGeo.dispose();

    const sideRailGeo = makeRoundedBox(0.08 * S, 0.09 * S, L.skidD - 0.14 * S, 0.016 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`mixer_skid_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matMotor);
        rail.position.set(sx * (L.skidW * 0.46), L.skidH + 0.045 * S, 0);
        animGroup.add(rail);
    }
    sideRailGeo.dispose();

    // Front Hazard Bumper Decal on Skid
    const matHazardDecal = makeCanvasDecal('mat_mixer_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        const stripeW = w / 10;
        for (let i = -2; i < 12; i += 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * stripeW, h);
            ctx2d.lineTo((i + 1) * stripeW, h);
            ctx2d.lineTo((i + 2.2) * stripeW, 0);
            ctx2d.lineTo((i + 1.2) * stripeW, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(w * 0.30, h * 0.16, w * 0.40, h * 0.68);
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MIXER-04', w * 0.5, h * 0.52, w * 0.36);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('mixer_hazard_stripe', skidBase, matHazardDecal, [0.92 * S, 0.10 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 2. Rear Drive Motor Housing, Cooling Fins, Pressure Gauge & Status Beacon
    const motorHousing = markNamedPart(makeMesh(
        'mixer_motor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.motorW, L.motorH, L.motorD, 0.036 * S, 2, L.smooth)),
        matMotor
    ));
    motorHousing.position.set(0, L.skidH + 0.025 * S + L.motorH * 0.5 - 0.01 * S, L.motorZ);
    animGroup.add(motorHousing);

    const motorTopCap = makeMesh(
        'mixer_motor_top_cap',
        makeRoundedBox(L.motorW * 0.86, 0.06 * S, L.motorD * 0.86, 0.016 * S, 2, 2.5),
        matFrame
    );
    motorTopCap.position.set(0, L.skidH + 0.025 * S + L.motorH + 0.01 * S, L.motorZ);
    animGroup.add(motorTopCap);

    const finGeo = makeRoundedBox(L.motorW * 0.78, 0.028 * S, 0.06 * S, 0.007 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`mixer_motor_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, L.skidH + 0.14 * S + i * 0.105 * S, L.motorZ - L.motorD * 0.5 - 0.015 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Circular Pressure/RPM Gauge on +X Side of Motor Housing
    const gaugeHousingGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.045 * S], [0.092 * S, 0.055 * S], [0, 0.055 * S]], lodSeg(16, 12));
    gaugeHousingGeo.rotateZ(-Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('mixer_gauge_pod', gaugeHousingGeo, matGear));
    gaugePod.position.set(L.motorW * 0.5 - 0.01 * S, L.skidH + 0.36 * S, L.motorZ);
    animGroup.add(gaugePod);
    gaugeHousingGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_mixer_gauge_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E28';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E6EDF5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5A36';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.2, Math.PI * 0.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.76, w * 0.48);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('mixer_gauge_dial', gaugePod, matGaugeDecal, [0.165 * S, 0.165 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Top Safety Beacon on Motor Housing
    const beaconPedGeo = makeLatheProfile([[0.072 * S, 0], [0.072 * S, 0.045 * S], [0.056 * S, 0.065 * S], [0, 0.065 * S]], lodSeg(12, 8));
    const beaconPed = makeMesh('mixer_beacon_base', beaconPedGeo, matFrame);
    beaconPed.position.set(0.18 * S, L.skidH + 0.025 * S + L.motorH + 0.03 * S, L.motorZ + 0.04 * S);
    const beaconDome = markNamedPart(makeMesh('mixer_status_beacon', new THREE.SphereGeometry(L.rBeacon, lodSeg(12, 8), lodSeg(10, 8)), matGlow, false));
    beaconDome.position.set(0.18 * S, L.skidH + 0.025 * S + L.motorH + 0.115 * S, L.motorZ + 0.04 * S);
    animGroup.add(beaconPed, beaconDome);
    beaconPedGeo.dispose();

    // Pipe Ports on Sides of Motor/Skid Frame
    const flangeGeo = makeLatheProfile([[0.06 * S, 0], [0.125 * S, 0], [0.125 * S, 0.035 * S], [0.095 * S, 0.035 * S], [0.095 * S, 0.14 * S], [0.06 * S, 0.14 * S]], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`mixer_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.motorW * 0.5 - 0.01 * S), L.skidH + 0.19 * S, L.motorZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 3. Tilted Drum Cradle Frame & Trunnion Rollers (Zeroed Rotary Pivots Hosted on Cradle Offset)
    const cradleOffset = makeOffsetGroup(animGroup, 'drum_cradle_offset', {
        rot: [-L.tiltRad, 0, 0],
        pos: [0, L.drumCenterY, L.drumCenterZ]
    });

    // Primary Rotary Mixing Drum Pivot (Zeroed Rest Pose, Continuous Local Z Spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', cradleOffset, [0, 0, 0], {
        role: 'drum_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Watertight Double-Cone Drum Shell (Lathe +Y -> RotateX +90deg -> +Z Mouth)
    const drumGeo = makeLatheProfile([
        [0, -0.56 * S],
        [0.22 * S, -0.55 * S],
        [0.37 * S, -0.46 * S],
        [0.45 * S, -0.26 * S],
        [L.rDrumBelly, 0.02 * S],
        [0.43 * S, 0.28 * S],
        [L.rDrumMouth, 0.54 * S],
        [0.335 * S, 0.58 * S],
        [0.275 * S, 0.585 * S],
        [0.255 * S, 0.51 * S],
        [0.28 * S, 0.36 * S],
        [0, 0.34 * S]
    ], lodSeg(24, 16));
    drumGeo.rotateX(Math.PI * 0.5);
    const drumMesh = markNamedPart(makeMesh('mixer_drum_shell', drumGeo, matDrum));
    rotorPivot.add(drumMesh);
    drumGeo.dispose();

    // Wet Concrete Slurry Plug Inside Open Drum Mouth
    const slurryGeo = makeLatheProfile([
        [0, 0.34 * S],
        [0.255 * S, 0.35 * S],
        [0.235 * S, 0.42 * S],
        [0.14 * S, 0.455 * S],
        [0, 0.44 * S]
    ], lodSeg(18, 12));
    slurryGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('mixer_concrete_slurry', slurryGeo, matConcrete));
    slurryGeo.dispose();

    // Contrast Accent Belly Band & Rolled Trunnion Roller Tracks
    const bandGeo = makeLatheProfile([
        [L.rDrumBelly - 0.004 * S, -0.08 * S],
        [L.rDrumBelly + 0.014 * S, -0.07 * S],
        [L.rDrumBelly + 0.014 * S, 0.11 * S],
        [L.rDrumBelly - 0.004 * S, 0.12 * S]
    ], lodSeg(24, 16));
    bandGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('mixer_drum_stripe_band', bandGeo, matDrumBand));
    bandGeo.dispose();

    const frontTrackGeo = new THREE.TorusGeometry(0.432 * S, 0.028 * S, 8, lodSeg(24, 16));
    const frontTrack = makeMesh('mixer_front_roller_track', frontTrackGeo, matSteel);
    frontTrack.position.set(0, 0, 0.25 * S);
    rotorPivot.add(frontTrack);
    frontTrackGeo.dispose();

    const rearHubGeo = makeLatheProfile([[0, -0.62 * S], [0.13 * S, -0.62 * S], [0.15 * S, -0.54 * S], [0, -0.54 * S]], lodSeg(14, 10));
    rearHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('mixer_drum_rear_hub', rearHubGeo, matSteel));
    rearHubGeo.dispose();

    // External Radial Mixing Ribs & Internal Throat Paddles
    const ribGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.48 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < L.ribCount; i++) {
        const ang = (i / L.ribCount) * Math.PI * 2;
        const rib = makeMesh(`mixer_drum_rib_${i + 1}`, ribGeo, matDrumBand);
        const rRib = L.rDrumBelly - 0.012 * S;
        rib.position.set(Math.cos(ang) * rRib, Math.sin(ang) * rRib, 0.01 * S);
        rib.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(rib);
    }
    ribGeo.dispose();

    // Circumferential Ring Gear on Drum Rear-Belly
    const ringGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rRingGear, L.rRingGear * 0.88, 0.46),
        0.075 * S,
        0.010 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    const ringGearMesh = markNamedPart(makeMesh('mixer_ring_gear', ringGearGeo, matGear));
    ringGearMesh.position.set(0, 0, L.ringGearZ);
    rotorPivot.add(ringGearMesh);
    ringGearGeo.dispose();

    // Counter-Rotating Drive Pinion Gear Pivot
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', cradleOffset, [0, -(L.rRingGear + L.rPinion - 0.022 * S), L.ringGearZ], {
        role: 'pinion_drive',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(8, L.rPinion, L.rPinion * 0.72, 0.46),
        0.085 * S,
        0.008 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('mixer_drive_pinion', pinionGeo, matGear)));
    pinionGeo.dispose();

    const pinionShaftGeo = makeLatheProfile([[0, -0.34 * S], [0.044 * S, -0.34 * S], [0.044 * S, 0.08 * S], [0, 0.08 * S]], lodSeg(10, 8));
    pinionShaftGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('mixer_pinion_shaft', pinionShaftGeo, matSteel));
    pinionShaftGeo.dispose();

    // 4. Sculpted Steel A-Frame Pedestals & Trunnion Guide Rollers (Zero Floating)
    const frontRollerZ = L.drumCenterZ + 0.25 * S * Math.cos(L.tiltRad);
    const frontRollerY = L.drumCenterY + 0.25 * S * Math.sin(L.tiltRad) - 0.44 * S;
    const rollerGeo = makeLatheProfile([[0, -0.055 * S], [L.rRoller, -0.055 * S], [L.rRoller, 0.055 * S], [0, 0.055 * S]], lodSeg(14, 10));
    rollerGeo.rotateX(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const rollerX = sx * 0.34 * S;
        const roller = makeMesh(`mixer_guide_roller_${sideTag}`, rollerGeo, matSteel);
        roller.position.set(rollerX, frontRollerY + 0.06 * S, frontRollerZ);
        roller.rotation.x = -L.tiltRad;
        animGroup.add(roller);

        const frontLeg = makeStrutBetween(
            `mixer_front_strut_${sideTag}`,
            [sx * (L.skidW * 0.42), L.skidH + 0.02 * S, frontRollerZ + 0.16 * S],
            [rollerX, frontRollerY + 0.05 * S, frontRollerZ],
            [0.045 * S, 0.038 * S],
            matFrame,
            { embed: 0.025 * S, parent: animGroup }
        );
        const rearBrace = makeStrutBetween(
            `mixer_mid_strut_${sideTag}`,
            [sx * (L.skidW * 0.42), L.skidH + 0.02 * S, frontRollerZ - 0.34 * S],
            [rollerX, frontRollerY + 0.05 * S, frontRollerZ],
            [0.042 * S, 0.036 * S],
            matFrame,
            { embed: 0.025 * S, parent: animGroup }
        );
        if (frontLeg && rearBrace) {
            const bracket = makeMesh(`mixer_roller_bracket_${sideTag}`, makeRoundedBox(0.11 * S, 0.12 * S, 0.16 * S, 0.015 * S, 1, 2.5), matMotor);
            bracket.position.set(rollerX, frontRollerY + 0.04 * S, frontRollerZ);
            animGroup.add(bracket);
        }
    }
    rollerGeo.dispose();

    // Rear Trunnion Bearing Pedestal & Drive Shaft Bridge
    const rearHubWorldY = L.drumCenterY - 0.58 * S * Math.sin(L.tiltRad);
    const rearHubWorldZ = L.drumCenterZ - 0.58 * S * Math.cos(L.tiltRad);
    const rearBearingBlock = markNamedPart(makeMesh(
        'mixer_rear_bearing_block',
        makeRoundedBox(0.24 * S, 0.24 * S, 0.18 * S, 0.022 * S, 2, 2.5),
        matFrame
    ));
    rearBearingBlock.position.set(0, rearHubWorldY, rearHubWorldZ - 0.04 * S);
    animGroup.add(rearBearingBlock);

    makeStrutBetween(
        'mixer_rear_drive_bridge',
        [0, rearHubWorldY, L.motorZ + L.motorD * 0.45],
        [0, rearHubWorldY, rearHubWorldZ + 0.04 * S],
        0.055 * S,
        matSteel,
        { embed: 0.03 * S, parent: animGroup }
    );
    makeStrutBetween(
        'mixer_rear_pedestal_post',
        [0, L.skidH + 0.02 * S, rearHubWorldZ - 0.04 * S],
        [0, rearHubWorldY - 0.04 * S, rearHubWorldZ - 0.04 * S],
        [0.08 * S, 0.065 * S],
        matFrame,
        { embed: 0.03 * S, parent: animGroup }
    );

    // 5. Asymmetric Side Tilt Handwheel on +X Frame (Hero Asymmetry)
    const wheelMountPost = makeStrutBetween(
        'mixer_wheel_post',
        [L.skidW * 0.44, L.skidH + 0.02 * S, 0.04 * S],
        [L.skidW * 0.48, L.skidH + 0.52 * S, 0.04 * S],
        0.034 * S,
        matFrame,
        { embed: 0.025 * S, parent: animGroup }
    );
    if (wheelMountPost) {
        const wheelHub = makeMesh('mixer_wheel_hub_box', makeRoundedBox(0.11 * S, 0.12 * S, 0.12 * S, 0.016 * S, 1, 2.5), matMotor);
        wheelHub.position.set(L.skidW * 0.48, L.skidH + 0.52 * S, 0.04 * S);
        animGroup.add(wheelHub);

        const wheelPivot = markNamedPart(mountPivotAtLocal('handwheel_pivot', animGroup, [L.skidW * 0.55, L.skidH + 0.52 * S, 0.04 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.020 * S, 8, lodSeg(18, 12));
        rimGeo.rotateY(Math.PI * 0.5);
        wheelPivot.add(makeMesh('mixer_handwheel_rim', rimGeo, matGear));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(0.022 * S, L.rWheel * 1.92, 0.024 * S, 0.005 * S, 1, 2.5);
        const spA = makeMesh('mixer_handwheel_spoke_a', spokeGeo, matSteel);
        const spB = makeMesh('mixer_handwheel_spoke_b', spokeGeo, matSteel);
        spB.rotation.x = Math.PI * 0.5;
        wheelPivot.add(spA, spB);
        spokeGeo.dispose();
    }

    // 6. Optional Hinged Front Discharge Chute (Structure Knob 1)
    if (L.hasDischargeChute) {
        const chutePivot = markNamedPart(mountPivotAtLocal('chute_pivot', animGroup, [0, L.skidH + 0.50 * S, 0.68 * S], {
            role: 'hinge_chute', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 32] }
        }));
        const chuteOffset = makeOffsetGroup(chutePivot, 'chute_tilt_offset', { rot: [0.28, 0, 0] });

        const chuteFloor = markNamedPart(makeMesh(
            'mixer_chute_floor',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.032 * S, 0.48 * S, 0.008 * S, 1, 2.5)),
            matSteel
        ));
        chuteFloor.position.set(0, 0, 0.22 * S);
        chuteOffset.add(chuteFloor);

        const wallGeo = makeRoundedBox(0.032 * S, 0.14 * S, 0.48 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const wall = makeMesh(`mixer_chute_wall_${sx > 0 ? 'l' : 'r'}`, wallGeo, matDrum);
            wall.position.set(sx * 0.205 * S, 0.062 * S, 0.22 * S);
            wall.rotation.z = -sx * 0.18;
            chuteOffset.add(wall);
        }
        wallGeo.dispose();

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `mixer_chute_bracket_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.26 * S, L.skidH + 0.02 * S, 0.72 * S],
                [sx * 0.20 * S, L.skidH + 0.50 * S, 0.68 * S],
                0.026 * S,
                matFrame,
                { embed: 0.025 * S, parent: animGroup }
            );
        }
    }

    // 7. Optional Asymmetric Rear-Left Wash Water Tank & Copper Feed Pipe (Structure Knob 2)
    if (L.hasWaterTank) {
        const tankGroup = makeGroup('mixer_water_tank_group');
        tankGroup.position.set(-L.skidW * 0.36, L.skidH + 0.56 * S, L.motorZ + 0.06 * S);
        animGroup.add(tankGroup);

        const tankGeo = makeLatheProfile([
            [0, -0.22 * S],
            [L.rTank * 0.82, -0.21 * S],
            [L.rTank, -0.15 * S],
            [L.rTank, 0.15 * S],
            [L.rTank * 0.82, 0.21 * S],
            [0, 0.22 * S]
        ], lodSeg(16, 12));
        tankGeo.rotateX(Math.PI * 0.5);
        tankGroup.add(markNamedPart(makeMesh('mixer_water_tank', tankGeo, matTank)));
        tankGeo.dispose();

        const capGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.045 * S], [0, 0.045 * S]], 10);
        const tankCap = makeMesh('mixer_tank_cap', capGeo, matGear);
        tankCap.position.set(0, L.rTank - 0.005 * S, 0);
        tankGroup.add(tankCap);
        capGeo.dispose();

        for (const sz of [-0.11 * S, 0.11 * S]) {
            makeStrutBetween(
                `mixer_tank_stand_${sz > 0 ? 'f' : 'b'}`,
                [-L.skidW * 0.36, L.skidH + 0.02 * S, L.motorZ + 0.06 * S + sz],
                [-L.skidW * 0.36, L.skidH + 0.44 * S, L.motorZ + 0.06 * S + sz],
                0.024 * S,
                matFrame,
                { embed: 0.025 * S, parent: animGroup }
            );
        }

        const feedPipeGeo = makeTaperedTube([
            [-L.skidW * 0.36, L.skidH + 0.56 * S, L.motorZ + 0.24 * S],
            [-L.skidW * 0.36, L.skidH + 0.62 * S, L.motorZ + 0.40 * S],
            [-0.24 * S, L.skidH + 0.60 * S, -0.18 * S],
            [-0.14 * S, L.skidH + 0.54 * S, -0.28 * S]
        ], 0.020 * S, lodSeg(16, 10), lodSeg(8, 6));
        animGroup.add(makeMesh('mixer_water_feed_pipe', feedPipeGeo, matCopper));
        feedPipeGeo.dispose();
    }

    // 8. Standard Machinery Sockets & Colliders
    addSocket('port_a', animGroup, [-(L.motorW * 0.5 + 0.13 * S), L.skidH + 0.19 * S, L.motorZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.motorW * 0.5 + 0.13 * S, L.skidH + 0.19 * S, L.motorZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([skidBase, motorHousing], { name: 'col_mixer_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_mixer_drum', type: 'capsule', axis: 'z', parentNode: rotorPivot, layer: 'mechanism' });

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