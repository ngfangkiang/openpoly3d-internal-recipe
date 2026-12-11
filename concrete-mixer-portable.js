// Asset: concrete_mixer_portable | Pack: construction | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'concrete_mixer_portable',
    name: 'Portable Concrete Mixer',
    pack: 'construction',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['concrete', 'mixer', 'construction', 'machinery', 'industrial', 'portable', 'drum'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_orange', options: ['safety_orange', 'caterpillar_yellow', 'industrial_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drumSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasConcreteBatch: { type: 'boolean', group: 'structure', default: true },
        hasTiltWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Safety Orange Site Mixer', values: { colorway: 'safety_orange', accentColor: '', drumSize: 1.0, hasConcreteBatch: true, hasTiltWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Utility Mixer', values: { colorway: 'industrial_teal', accentColor: '', drumSize: 0.85, hasConcreteBatch: false, hasTiltWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Duty 1.2x Drum', values: { colorway: 'caterpillar_yellow', accentColor: '', drumSize: 1.2, hasConcreteBatch: true, hasTiltWheel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Work Beacon', values: { colorway: 'safety_orange', accentColor: '#FF9E2C', drumSize: 1.05, hasConcreteBatch: true, hasTiltWheel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Empty Pour Rig', values: { colorway: 'caterpillar_yellow', accentColor: '#00E5FF', drumSize: 1.1, hasConcreteBatch: false, hasTiltWheel: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['construction_wheelbarrow_steel', 'construction_plate_compactor', 'construction_portable_generator', 'construction_scaffolding_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeSmoothBlob, makeFaceted, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_orange', 'caterpillar_yellow', 'industrial_teal'], 'safety_orange');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drumSize = clamp(options.drumSize, 0.85, 1.2, 1.0);
    const hasConcreteBatch = options.hasConcreteBatch !== undefined ? Boolean(options.hasConcreteBatch) : true;
    const hasTiltWheel = options.hasTiltWheel !== undefined ? Boolean(options.hasTiltWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drumSize, hasConcreteBatch, hasTiltWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_orange: { drum: '#E85D22', frame: '#323842', motor: '#2C313A', trim: '#D4A24C', glow: '#FF9E2C' },
        caterpillar_yellow: { drum: '#E5A81B', frame: '#2E333B', motor: '#242830', trim: '#B8C4D0', glow: '#FF9E2C' },
        industrial_teal: { drum: '#2A7F8A', frame: '#363D47', motor: '#282E36', trim: '#D4A24C', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_orange;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDrumVal = 0.34 * S * drumSize;
    const L = strictLayout({
        S,
        drumSize,
        rWheel: 0.21 * S,
        tireW: 0.085 * S,
        axleZ: -0.34 * S,
        wheelHalfX: 0.46 * S,
        frameY: 0.23 * S,
        frameHalfW: 0.34 * S,
        frameFrontZ: 0.44 * S,
        frameRearZ: -0.58 * S,
        motorZ: -0.50 * S,
        motorW: 0.46 * S,
        motorH: 0.40 * S,
        motorD: 0.32 * S,
        rDrum: rDrumVal,
        drumH: 0.78 * S * drumSize,
        drumZ: 0.08 * S,
        trunnionY: 0.88 * S,
        yokeHalfW: Math.max(0.45 * S, rDrumVal + 0.105 * S),
        rTube: 0.026 * S,
        rHandwheel: 0.21 * S,
        tiltRad: 0.78
    });

    const matDrum = makeMat('mat_mixer_drum', 'primary_surface', {
        color: pal.drum, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.76,
        aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mixer_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.72,
        microKind: 'metal'
    });
    const matMotor = makeMat('mat_mixer_motor', 'secondary_trim', {
        color: pal.motor, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.78,
        microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_mixer_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRingGear = makeMat('mat_mixer_ring_gear', 'metal_hardware', {
        color: '#48505C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matTrim = makeMat('mat_mixer_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matRubber = makeMat('mat_mixer_rubber', 'stone_mineral', {
        color: '#23262D', roughness: 0.88, metalness: 0.02,
        aoAxis: 'radial_y', microKind: 'rubber'
    });
    const matRubberGrip = makeMat('mat_mixer_grip', 'stone_mineral', {
        color: '#252932', roughness: 0.86, metalness: 0.03, microKind: 'knurled_grip'
    });
    const matConcrete = makeMat('mat_mixer_concrete', 'stone_mineral', {
        color: '#8E949A', roughness: 0.84, metalness: 0.02,
        aoAxis: 'radial_y', microKind: 'stone'
    });
    const matStopRed = makeMat('mat_mixer_estop', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.36, metalness: 0.08
    });
    const matBeacon = makeMat('mat_mixer_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_mixer_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E85D22';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.25, Math.PI * 0.15);
        ctx2d.stroke();
        for (let i = 0; i < 9; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = '#B8C4D0';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.27, h * 0.5 + Math.sin(a) * w * 0.27);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.37, h * 0.5 + Math.sin(a) * w * 0.37);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });

    const matHazardPlate = makeCanvasDecal('mat_mixer_hazard_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E5A81B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#1E222A';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0);
            ctx2d.lineTo(i + 20, 0);
            ctx2d.lineTo(i + 20 - h * 0.35, h);
            ctx2d.lineTo(i - h * 0.35, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(w * 0.14, h * 0.24, w * 0.72, h * 0.52);
        ctx2d.strokeStyle = '#E5A81B';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.14, h * 0.24, w * 0.72, h * 0.52);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MIX-350', w * 0.5, h * 0.5, w * 0.64);
    }, { width: 512, height: 256, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mixer_drum) matByName.mat_mixer_drum.color.set(p.drum);
        if (matByName.mat_mixer_frame) matByName.mat_mixer_frame.color.set(p.frame);
        if (matByName.mat_mixer_motor) matByName.mat_mixer_motor.color.set(p.motor);
        if (matByName.mat_mixer_trim) matByName.mat_mixer_trim.color.set(p.trim);
        if (matByName.mat_mixer_beacon) {
            matByName.mat_mixer_beacon.color.set(g);
            setDayEmissive(matByName.mat_mixer_beacon, g, 0.28);
            setNightEmissive(matByName.mat_mixer_beacon, g, 1.6);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis_root', order: 'XYZ', axes: []
    }));

    // ---- 1. Tubular Steel Wheeled Chassis & Front Support Stand ----
    const chassisMeshes = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const rail = makeStrutBetween(
            `mixer_frame_rail_${tag}`,
            [sgn * L.frameHalfW, L.frameY, L.frameRearZ],
            [sgn * L.frameHalfW, L.frameY, L.frameFrontZ],
            L.rTube, matFrame, { embed: 0.015 * S, parent: chassisPivot }
        );
        chassisMeshes.push(rail);

        const pushHandle = makeStrutBetween(
            `mixer_push_handle_${tag}`,
            [sgn * L.frameHalfW, L.frameY, L.frameFrontZ - 0.02 * S],
            [sgn * (L.frameHalfW * 0.84), L.frameY + 0.14 * S, L.frameFrontZ + 0.36 * S],
            L.rTube * 0.82, matFrame, { embed: 0.015 * S, parent: chassisPivot }
        );
        chassisMeshes.push(pushHandle);

        const gripGeo = makeLatheProfile([
            [0, -0.08 * S], [0.028 * S, -0.08 * S], [0.032 * S, -0.06 * S],
            [0.030 * S, 0.05 * S], [0.036 * S, 0.075 * S], [0, 0.085 * S]
        ], 12);
        gripGeo.rotateX(Math.PI * 0.5);
        const grip = makeMesh(`mixer_handle_grip_${tag}`, gripGeo, matRubberGrip);
        grip.position.set(sgn * (L.frameHalfW * 0.84), L.frameY + 0.14 * S, L.frameFrontZ + 0.36 * S);
        grip.rotation.x = -0.34;
        chassisPivot.add(grip);
        gripGeo.dispose();
    }

    const crossFront = makeStrutBetween('mixer_cross_front', [-L.frameHalfW, L.frameY, L.frameFrontZ - 0.04 * S], [L.frameHalfW, L.frameY, L.frameFrontZ - 0.04 * S], L.rTube, matFrame, { embed: 0.015 * S, parent: chassisPivot });
    const crossMid = makeStrutBetween('mixer_cross_mid', [-L.frameHalfW, L.frameY, L.drumZ], [L.frameHalfW, L.frameY, L.drumZ], L.rTube, matFrame, { embed: 0.015 * S, parent: chassisPivot });
    const crossRear = makeStrutBetween('mixer_cross_rear', [-L.frameHalfW, L.frameY, L.frameRearZ + 0.04 * S], [L.frameHalfW, L.frameY, L.frameRearZ + 0.04 * S], L.rTube, matFrame, { embed: 0.015 * S, parent: chassisPivot });
    chassisMeshes.push(crossFront, crossMid, crossRear);

    // Front T-foot stabilizer stand grounded cleanly at y = 0
    const standLeg = makeStrutBetween('mixer_front_stand_leg', [0, L.frameY, L.frameFrontZ - 0.04 * S], [0, 0.038 * S, L.frameFrontZ - 0.04 * S], L.rTube * 1.15, matFrame, { embed: 0.015 * S, parent: chassisPivot });
    const standFootBar = makeStrutBetween('mixer_front_foot_bar', [-0.24 * S, 0.038 * S, L.frameFrontZ - 0.04 * S], [0.24 * S, 0.038 * S, L.frameFrontZ - 0.04 * S], L.rTube, matFrame, { embed: 0.012 * S, parent: chassisPivot });
    const footPadGeo = makeRoundedBox(0.095 * S, 0.044 * S, 0.11 * S, 0.012 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const pad = makeMesh(`mixer_front_foot_pad_${sgn > 0 ? 'l' : 'r'}`, footPadGeo, matRubberGrip);
        pad.position.set(sgn * 0.22 * S, 0.022 * S, L.frameFrontZ - 0.04 * S);
        chassisPivot.add(pad);
        chassisMeshes.push(pad);
    }
    footPadGeo.dispose();
    chassisMeshes.push(standLeg, standFootBar);

    // Rear wheel axle shaft & 2 pneumatic wheels
    const axleShaft = makeStrutBetween('mixer_rear_axle', [-L.wheelHalfX, L.rWheel, L.axleZ], [L.wheelHalfX, L.rWheel, L.axleZ], 0.024 * S, matSteel, { embed: 0.03 * S, parent: chassisPivot });
    chassisMeshes.push(axleShaft);

    const tireGeo = makeLatheProfile([
        [0, -L.tireW * 0.34], [L.rWheel * 0.52, -L.tireW * 0.34],
        [L.rWheel * 0.62, -L.tireW * 0.50], [L.rWheel * 0.90, -L.tireW * 0.50],
        [L.rWheel, -L.tireW * 0.32], [L.rWheel, L.tireW * 0.32],
        [L.rWheel * 0.90, L.tireW * 0.50], [L.rWheel * 0.62, L.tireW * 0.50],
        [L.rWheel * 0.52, L.tireW * 0.34], [0, L.tireW * 0.34]
    ], 20);
    tireGeo.rotateZ(Math.PI * 0.5);

    const rimGeo = makeLatheProfile([
        [0, -L.tireW * 0.38], [L.rWheel * 0.52, -L.tireW * 0.38],
        [L.rWheel * 0.56, -L.tireW * 0.28], [L.rWheel * 0.56, L.tireW * 0.28],
        [L.rWheel * 0.52, L.tireW * 0.38], [0, L.tireW * 0.38]
    ], 16);
    rimGeo.rotateZ(Math.PI * 0.5);

    const hubCapGeo = makeLatheProfile([
        [0, -L.tireW * 0.48], [L.rWheel * 0.22, -L.tireW * 0.48],
        [L.rWheel * 0.22, L.tireW * 0.48], [0, L.tireW * 0.48]
    ], 12);
    hubCapGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, chassisPivot, [sgn * L.wheelHalfX, L.rWheel, L.axleZ], {
            role: 'wheel_roll', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        wPivot.add(makeMesh(`mixer_tire_${tag}`, tireGeo, matRubber));
        wPivot.add(makeMesh(`mixer_rim_${tag}`, rimGeo, matTrim));
        wPivot.add(makeMesh(`mixer_hub_${tag}`, hubCapGeo, matSteel));
        const treadGeo = makeRoundedBox(L.tireW * 0.72, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.5);
        for (let t = 0; t < 10; t++) {
            const ang = (t / 10) * Math.PI * 2;
            const lug = makeMesh(`mixer_tread_${tag}_${t + 1}`, treadGeo, matRubber);
            lug.position.set(0, Math.cos(ang) * (L.rWheel - 0.002 * S), Math.sin(ang) * (L.rWheel - 0.002 * S));
            lug.rotation.x = ang;
            wPivot.add(lug);
        }
        treadGeo.dispose();
    }
    tireGeo.dispose();
    rimGeo.dispose();
    hubCapGeo.dispose();

    // ---- 2. A-Frame Trunnion Stanchions ----
    const bearingGeo = makeRoundedBox(0.08 * S, 0.11 * S, 0.12 * S, 0.018 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frontLeg = makeStrutBetween(
            `mixer_aframe_front_${tag}`,
            [sgn * L.frameHalfW, L.frameY, L.frameFrontZ - 0.08 * S],
            [sgn * L.yokeHalfW, L.trunnionY, L.drumZ],
            L.rTube * 0.96, matFrame, { embed: 0.02 * S, parent: chassisPivot }
        );
        const rearLeg = makeStrutBetween(
            `mixer_aframe_rear_${tag}`,
            [sgn * L.frameHalfW, L.frameY, L.axleZ + 0.04 * S],
            [sgn * L.yokeHalfW, L.trunnionY, L.drumZ],
            L.rTube * 0.96, matFrame, { embed: 0.02 * S, parent: chassisPivot }
        );
        const bearing = makeMesh(`mixer_trunnion_bearing_${tag}`, bearingGeo, matMotor);
        bearing.position.set(sgn * L.yokeHalfW, L.trunnionY, L.drumZ);
        chassisPivot.add(bearing);
        chassisMeshes.push(frontLeg, rearLeg, bearing);
    }
    bearingGeo.dispose();

    // ---- 3. Rear Electric Motor Housing, Cooling Fins, Control Panel, Gauge & Work Beacon ----
    const motorCenterY = L.frameY + L.motorH * 0.5 + 0.01 * S;
    const motorBox = markNamedPart(makeMesh(
        'mixer_motor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.motorW, L.motorH, L.motorD, 0.036 * S, 2, roleProfile.smoothness)),
        matMotor
    ));
    motorBox.position.set(0, motorCenterY, L.motorZ);
    chassisPivot.add(motorBox);

    const motorSkid = makeMesh('mixer_motor_mount_plate', makeRoundedBox(L.motorW + 0.08 * S, 0.036 * S, L.motorD + 0.06 * S, 0.010 * S, 1, 2.5), matFrame);
    motorSkid.position.set(0, L.frameY + 0.014 * S, L.motorZ);
    chassisPivot.add(motorSkid);

    // Back-3/4 cooling fins + hazard nameplate
    const finGeo = makeRoundedBox(L.motorW * 0.78, 0.022 * S, 0.042 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`mixer_motor_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, motorCenterY - 0.11 * S + f * 0.055 * S, L.motorZ - L.motorD * 0.5 - 0.014 * S);
        chassisPivot.add(fin);
    }
    finGeo.dispose();

    mountSurfaceDecal('mixer_hazard_decal', motorBox, matHazardPlate, [0.24 * S, 0.11 * S], {
        face: '-z', offsetUV: [0, 0.11 * S], surfaceOffset: 0.005 * S, parent: chassisPivot
    });

    // Side recessed switch box + E-stop + circular pressure/amp gauge (+X side)
    const switchBay = makeMesh('mixer_switch_bay', makeRecessedPanel(0.05 * S, 0.22 * S, 0.18 * S, 0.022 * S, 0.024 * S, 0.006 * S, { upAxis: '+x' }), matFrame);
    switchBay.position.set(L.motorW * 0.5 + 0.018 * S, motorCenterY, L.motorZ);
    chassisPivot.add(switchBay);

    const estopStem = makeMesh('mixer_estop_stem', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.026 * S], [0.036 * S, 0.030 * S], [0.036 * S, 0.050 * S], [0, 0.054 * S]], 12), matStopRed);
    estopStem.rotation.z = -Math.PI * 0.5;
    estopStem.position.set(L.motorW * 0.5 + 0.016 * S, motorCenterY + 0.042 * S, L.motorZ + 0.03 * S);
    chassisPivot.add(estopStem);

    const gaugeBezelGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.028 * S], [0.052 * S, 0.032 * S], [0, 0.032 * S]], 16);
    gaugeBezelGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBezel = makeMesh('mixer_amp_gauge_bezel', gaugeBezelGeo, matTrim);
    gaugeBezel.position.set(L.motorW * 0.5 + 0.018 * S, motorCenterY - 0.044 * S, L.motorZ - 0.02 * S);
    chassisPivot.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('mixer_amp_gauge_face', gaugeBezel, matGauge, [0.092 * S, 0.092 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.004 * S, parent: chassisPivot
    });

    // Asymmetric power cable conduit & enclosed belt-drive guard (+X side motor -> left trunnion)
    const beltGuard = makeStrutBetween(
        'mixer_belt_drive_guard',
        [L.motorW * 0.42, motorCenterY + 0.06 * S, L.motorZ + 0.08 * S],
        [L.yokeHalfW + 0.02 * S, L.trunnionY - 0.02 * S, L.drumZ - 0.02 * S],
        [0.048 * S, 0.042 * S], matFrame, { embed: 0.02 * S, parent: chassisPivot }
    );
    const pinionCapGeo = makeLatheProfile([[0, -0.045 * S], [0.068 * S, -0.045 * S], [0.068 * S, 0.045 * S], [0, 0.045 * S]], 14);
    pinionCapGeo.rotateZ(Math.PI * 0.5);
    const pinionCap = makeMesh('mixer_pinion_guard', pinionCapGeo, matMotor);
    pinionCap.position.set(L.yokeHalfW + 0.04 * S, L.trunnionY, L.drumZ);
    chassisPivot.add(pinionCap);
    pinionCapGeo.dispose();

    // Coiled power cord accent on -X side of motor box
    const cordPts = [
        [-L.motorW * 0.48, motorCenterY - 0.04 * S, L.motorZ + 0.04 * S],
        [-L.motorW * 0.58, motorCenterY - 0.08 * S, L.motorZ + 0.08 * S],
        [-L.motorW * 0.56, motorCenterY - 0.14 * S, L.motorZ - 0.04 * S],
        [-L.motorW * 0.58, motorCenterY - 0.04 * S, L.motorZ - 0.09 * S],
        [-L.motorW * 0.50, motorCenterY + 0.02 * S, L.motorZ - 0.04 * S]
    ];
    const powerCord = makeMesh('mixer_power_cord_coil', makeTaperedTube(cordPts, 0.014 * S, 16, 8), matRubberGrip);
    chassisPivot.add(powerCord);

    // Top-mounted amber safety work beacon
    const beaconPedestal = makeMesh('mixer_beacon_pedestal', makeLatheProfile([[0, 0], [0.056 * S, 0], [0.052 * S, 0.032 * S], [0.042 * S, 0.048 * S], [0, 0.048 * S]], 12), matFrame);
    beaconPedestal.position.set(0.12 * S, motorCenterY + L.motorH * 0.5 - 0.006 * S, L.motorZ);
    const beaconDome = makeMesh('mixer_status_beacon', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.044 * S, 0.044 * S], [0.032 * S, 0.072 * S], [0, 0.082 * S]], 12), matBeacon, false);
    beaconDome.position.set(0.12 * S, motorCenterY + L.motorH * 0.5 + 0.036 * S, L.motorZ);
    chassisPivot.add(beaconPedestal, beaconDome);

    // ---- 4. Articulated Drum Tilt Cradle & Continuous Rotary Mixing Drum ----
    const drumTiltPivot = markNamedPart(mountPivotAtLocal('drum_tilt_pivot', chassisPivot, [0, L.trunnionY, L.drumZ], {
        role: 'drum_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 60] }
    }));
    const drumTiltOffset = makeOffsetGroup(drumTiltPivot, 'drum_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    // U-shaped cradle yoke supporting the bottom drive spindle of the drum
    const yCradleBot = -L.drumH * 0.50 - 0.06 * S;
    const yokeArmL = makeStrutBetween('mixer_yoke_arm_l', [L.yokeHalfW, 0, 0], [L.yokeHalfW * 0.88, yCradleBot, 0], L.rTube * 0.95, matFrame, { embed: 0.02 * S, parent: drumTiltOffset });
    const yokeArmR = makeStrutBetween('mixer_yoke_arm_r', [-L.yokeHalfW, 0, 0], [-L.yokeHalfW * 0.88, yCradleBot, 0], L.rTube * 0.95, matFrame, { embed: 0.02 * S, parent: drumTiltOffset });
    const yokeBottom = makeStrutBetween('mixer_yoke_bottom', [-L.yokeHalfW * 0.88, yCradleBot, 0], [L.yokeHalfW * 0.88, yCradleBot, 0], L.rTube * 1.1, matFrame, { embed: 0.02 * S, parent: drumTiltOffset });
    const spindleHub = makeMesh('mixer_spindle_hub', makeLatheProfile([[0, -0.05 * S], [0.082 * S, -0.05 * S], [0.082 * S, 0.08 * S], [0, 0.08 * S]], 14), matSteel);
    spindleHub.position.set(0, yCradleBot + 0.02 * S, 0);
    drumTiltOffset.add(spindleHub);

    // Continuous rotary drum pivot centered strictly at [0, 0, 0] inside drumTiltOffset
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', drumTiltOffset, [0, 0, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const yBot = -L.drumH * 0.44;
    const yBelly = -L.drumH * 0.14;
    const yWaist = L.drumH * 0.04;
    const yMouth = L.drumH * 0.52;
    const rBase = L.rDrum * 0.68;
    const rMouth = L.rDrum * 0.54;
    const wallT = 0.026 * S;

    const drumGeo = makeLatheProfile([
        [0, yBot],
        [rBase * 0.92, yBot],
        [rBase, yBot + 0.03 * S],
        [L.rDrum * 0.98, yBelly],
        [L.rDrum, yWaist],
        [L.rDrum * 0.84, L.drumH * 0.28],
        [rMouth + 0.024 * S, yMouth - 0.028 * S],
        [rMouth + 0.034 * S, yMouth - 0.010 * S],
        [rMouth + 0.018 * S, yMouth + 0.012 * S],
        [rMouth - 0.004 * S, yMouth + 0.008 * S],
        [rMouth - wallT * 0.6, yMouth - 0.024 * S],
        [L.rDrum - wallT, yWaist],
        [L.rDrum - wallT * 1.1, yBelly],
        [rBase - wallT, yBot + 0.045 * S],
        [0, yBot + 0.045 * S]
    ], 24);
    const drumMesh = markNamedPart(makeMesh('mixer_drum_body', drumGeo, matDrum));
    rotorPivot.add(drumMesh);
    drumGeo.dispose();

    // External cast-iron ring gear wrapping the drum belly
    const ringGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rDrum + 0.034 * S, L.rDrum + 0.006 * S, 0.48),
        0.068 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }
    ));
    ringGearGeo.rotateX(Math.PI * 0.5);
    const ringGear = markNamedPart(makeMesh('mixer_ring_gear', ringGearGeo, matRingGear));
    ringGear.position.set(0, yBelly + 0.04 * S, 0);
    rotorPivot.add(ringGear);
    ringGearGeo.dispose();

    // Reinforced mid-drum bolted flange collar
    const seamBandGeo = makeLatheProfile([
        [L.rDrum - 0.005 * S, yWaist - 0.022 * S],
        [L.rDrum + 0.022 * S, yWaist - 0.018 * S],
        [L.rDrum + 0.022 * S, yWaist + 0.018 * S],
        [L.rDrum - 0.005 * S, yWaist + 0.022 * S]
    ], 24);
    rotorPivot.add(makeMesh('mixer_drum_seam_band', seamBandGeo, matTrim));
    seamBandGeo.dispose();

    // 3 Internal angled steel mixing paddles (visible through open drum mouth)
    const paddleGeo = makeRoundedBox(0.024 * S, L.drumH * 0.44, 0.11 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const paddle = makeMesh(`mixer_drum_paddle_${i + 1}`, paddleGeo, matSteel);
        const rPad = L.rDrum * 0.66;
        paddle.position.set(Math.cos(ang) * rPad, yWaist + 0.04 * S, Math.sin(ang) * rPad);
        paddle.rotation.set(0.18, -ang, 0.24);
        rotorPivot.add(paddle);
    }
    paddleGeo.dispose();

    // Optional wet concrete batch + aggregate stones inside drum (structure knob)
    if (hasConcreteBatch) {
        const batchGeo = makeSmoothBlob(L.rDrum * 0.74, {
            wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2,
            scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 42
        });
        const batchMesh = markNamedPart(makeMesh('mixer_concrete_batch', batchGeo, matConcrete));
        batchMesh.position.set(0, yBelly + 0.02 * S, 0);
        rotorPivot.add(batchMesh);
        batchGeo.dispose();

        const stoneGeo = makeFaceted(makeSmoothBlob(0.042 * S, { wSeg: 6, hSeg: 5, amp: 0.18, freq: 2.8, seed: 17 }));
        for (let k = 0; k < 5; k++) {
            const ang = (k / 5) * Math.PI * 2 + rand() * 0.4;
            const rPos = L.rDrum * (0.24 + (k % 2) * 0.22);
            const stone = makeMesh(`mixer_aggregate_chunk_${k + 1}`, stoneGeo, matFrame);
            stone.position.set(Math.cos(ang) * rPos, yBelly + 0.095 * S, Math.sin(ang) * rPos);
            stone.rotation.set(rand() * 2, rand() * 2, rand() * 2);
            rotorPivot.add(stone);
        }
        stoneGeo.dispose();
    }

    // ---- 5. Side Cast-Iron Tilt Handwheel & Locking Quadrant (structure knob, -X side) ----
    if (hasTiltWheel) {
        const quadGeo = makeBeveledExtrude(
            makeCogPoints(12, 0.125 * S, 0.098 * S, 0.45),
            0.024 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 }
        );
        const quadrant = makeMesh('mixer_tilt_lock_quadrant', quadGeo, matSteel);
        quadrant.position.set(-L.yokeHalfW - 0.05 * S, L.trunnionY, L.drumZ);
        chassisPivot.add(quadrant);
        quadGeo.dispose();

        const tiltWheelPivot = markNamedPart(mountPivotAtLocal('tilt_wheel_pivot', chassisPivot, [-L.yokeHalfW - 0.12 * S, L.trunnionY, L.drumZ], {
            role: 'valve_wheel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
        }));
        const wheelShaft = makeStrutBetween('mixer_tilt_wheel_shaft', [0.08 * S, 0, 0], [-0.01 * S, 0, 0], 0.022 * S, matSteel, { embed: 0.01 * S, parent: tiltWheelPivot });
        const rimTorus = new THREE.TorusGeometry(L.rHandwheel, 0.022 * S, 8, 20);
        rimTorus.rotateY(Math.PI * 0.5);
        tiltWheelPivot.add(markNamedPart(makeMesh('mixer_tilt_wheel_rim', rimTorus, matTrim)));
        rimTorus.dispose();

        const spokeGeo = makeRoundedBox(0.022 * S, L.rHandwheel * 1.94, 0.024 * S, 0.005 * S, 1, 2.5);
        for (let s = 0; s < 3; s++) {
            const sp = makeMesh(`mixer_tilt_wheel_spoke_${s + 1}`, spokeGeo, matFrame);
            sp.rotation.x = (s / 3) * Math.PI;
            tiltWheelPivot.add(sp);
        }
        spokeGeo.dispose();

        const knobHandle = makeMesh('mixer_tilt_wheel_knob', makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.075 * S], [0, 0.082 * S]], 10), matRubberGrip);
        knobHandle.rotation.z = Math.PI * 0.5;
        knobHandle.position.set(-0.016 * S, L.rHandwheel, 0);
        tiltWheelPivot.add(knobHandle);
        chassisMeshes.push(wheelShaft);
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', chassisPivot, [0, motorCenterY - 0.06 * S, L.motorZ - L.motorD * 0.5 - 0.04 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', drumTiltOffset, [0, yMouth + 0.02 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });

    addAutoCollider(chassisMeshes, { name: 'col_mixer_chassis', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(motorBox, { name: 'col_mixer_motor', type: 'box', parentNode: chassisPivot, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_mixer_drum', type: 'capsule', axis: 'y', parentNode: rotorPivot, layer: 'mechanism' });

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