// Asset: mech_foot_pad | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_foot_pad',
    name: 'Mech Foot Pad',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['mech', 'foot_pad', 'hydraulic', 'actuator', 'mecha', 'industrial', 'stabilizer'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titan_olive', options: ['titan_olive', 'hazard_amber', 'arctic_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        padWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        toeClawDeploy: { type: 'number', group: 'structure', default: 0.2, min: 0.0, max: 1.0, step: 0.1 },
        hasArmorSkirt: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titan Olive Stabilizer', values: { colorway: 'titan_olive', accentColor: '', padWidth: 1.0, toeClawDeploy: 0.2, hasArmorSkirt: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Arctic Recon', values: { colorway: 'arctic_white', accentColor: '', padWidth: 0.85, toeClawDeploy: 0.0, hasArmorSkirt: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Wide-Pad', values: { colorway: 'hazard_amber', accentColor: '', padWidth: 1.25, toeClawDeploy: 0.8, hasArmorSkirt: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ground-Lock Active', values: { colorway: 'titan_olive', accentColor: '#00E5FF', padWidth: 1.05, toeClawDeploy: 0.5, hasArmorSkirt: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Claws Deployed', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', padWidth: 1.15, toeClawDeploy: 1.0, hasArmorSkirt: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_hydraulic_knee_joint', 'mech_hangar_gantry_crane', 'mech_shoulder_missile_pod', 'mech_reactor_core_unit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeCogPoints,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titan_olive', 'hazard_amber', 'arctic_white'], 'titan_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const padWidth = clamp(options.padWidth, 0.85, 1.25, 1.0);
    const toeClawDeploy = clamp(options.toeClawDeploy, 0.0, 1.0, 0.2);
    const hasArmorSkirt = options.hasArmorSkirt !== undefined ? Boolean(options.hasArmorSkirt) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, padWidth, toeClawDeploy, hasArmorSkirt, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        titan_olive: { armor: '#4E5D4B', frame: '#3A414A', chrome: '#C8D2DC', brass: '#D4A24C', rubber: '#252930', glow: '#00E5FF', stripe: '#E5A93B' },
        hazard_amber: { armor: '#D68C28', frame: '#333842', chrome: '#B8C4D0', brass: '#C9963E', rubber: '#22262C', glow: '#FF9E2C', stripe: '#22262C' },
        arctic_white: { armor: '#DCE4EC', frame: '#444C58', chrome: '#CFD9E2', brass: '#C69C4E', rubber: '#2A2F38', glow: '#FF3B6B', stripe: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.titan_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const W = S * padWidth;
    const L = strictLayout({
        S, W, padWidth, toeClawDeploy, hasArmorSkirt,
        treadH: 0.06 * S,
        soleW: 0.96 * W, soleH: 0.12 * S, soleD: 0.96 * S,
        instepW: 0.78 * W, instepH: 0.24 * S, instepD: 0.72 * S,
        soleTopY: 0.17 * S,
        instepTopY: 0.395 * S,
        ankleZ: -0.04 * S,
        ankleRingY: 0.46 * S,
        rRing: 0.24 * S,
        rAnkle: 0.155 * S,
        ankleCollarH: 0.32 * S,
        toePivotX: 0.25 * W,
        toePivotY: 0.13 * S,
        toePivotZ: 0.44 * S,
        heelPivotY: 0.13 * S,
        heelPivotZ: -0.44 * S,
        toePitchRad: -toeClawDeploy * 0.26,
        heelPitchRad: toeClawDeploy * 0.22
    });

    const matArmor = makeMat('mat_foot_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_foot_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matChrome = makeMat('mat_foot_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorRing = makeMat('mat_foot_rotor_ring', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matBrass = makeMat('mat_foot_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_foot_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_foot_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_foot_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.15, Math.PI * 0.22); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });

    const matHazard = makeCanvasDecal('mat_foot_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E222A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 - 10, h * 0.38);
            ctx2d.lineTo(i * 48 - 34, h * 0.38);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MECH-04 LOCK', w * 0.5, h * 0.76, w * 0.80);
    }, { width: 256, height: 128, roughness: 0.55 });

    const matSerial = makeCanvasDecal('mat_foot_serial_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = 'rgba(20, 24, 32, 0.88)';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E5A93B';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PAD-04A', w * 0.5, h * 0.65, w * 0.82);
    }, { width: 256, height: 128, roughness: 0.50 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titan_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_foot_armor) matByName.mat_foot_armor.color.set(p.armor);
        if (matByName.mat_foot_frame) matByName.mat_foot_frame.color.set(p.frame);
        if (matByName.mat_foot_chrome) matByName.mat_foot_chrome.color.set(p.chrome);
        if (matByName.mat_foot_rotor_ring) matByName.mat_foot_rotor_ring.color.set(p.chrome);
        if (matByName.mat_foot_brass) matByName.mat_foot_brass.color.set(p.brass);
        if (matByName.mat_foot_rubber) matByName.mat_foot_rubber.color.set(p.rubber);
        if (matByName.mat_foot_beacon) {
            matByName.mat_foot_beacon.color.set(g);
            setDayEmissive(matByName.mat_foot_beacon, g, 0.30);
            setNightEmissive(matByName.mat_foot_beacon, g, 1.55);
        }
        if (matByName.mat_foot_gauge) {
            setDayEmissive(matByName.mat_foot_gauge, g, 0.22);
            setNightEmissive(matByName.mat_foot_gauge, g, 1.25);
        }
    });

    // 1. Primary Footplate Base & Rubber Grip Treads
    const treadGeo = makeRoundedBox(0.38 * W, L.treadH, 0.36 * S, 0.014 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tread = makeMesh(`foot_rubber_tread_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, treadGeo, matRubber);
            tread.position.set(sx * 0.25 * W, L.treadH * 0.5, sz * 0.24 * S);
            animGroup.add(tread);
        }
    }
    treadGeo.dispose();

    const soleBase = markNamedPart(makeMesh(
        'foot_sole_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.soleW, L.soleH, L.soleD, 0.03 * S, 2, 2.45, 0.94)),
        matFrame
    ));
    soleBase.position.set(0, L.treadH + L.soleH * 0.5 - 0.01 * S, 0);
    animGroup.add(soleBase);

    const instepHousing = markNamedPart(makeMesh(
        'foot_instep_carapace',
        bakeConvexEdgeHighlight(makeRoundedBox(L.instepW, L.instepH, L.instepD, 0.04 * S, 2, 2.4, 0.88)),
        matArmor
    ));
    instepHousing.position.set(0, L.soleTopY + L.instepH * 0.5 - 0.015 * S, -0.02 * S);
    animGroup.add(instepHousing);

    mountSurfaceDecal('foot_front_serial', instepHousing, matSerial, [0.26 * S, 0.12 * S], {
        face: '+z', offsetUV: [0, 0.01 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const deckRecess = markNamedPart(makeMesh(
        'foot_top_recess_deck',
        makeRecessedPanel(L.instepW * 0.82, 0.055 * S, L.instepD * 0.82, 0.055 * S, 0.028 * S, 0.010 * S, { upAxis: '+y' }),
        matFrame
    ));
    deckRecess.position.set(0, L.instepTopY + 0.012 * S, -0.02 * S);
    animGroup.add(deckRecess);

    const pedestalGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.28 * S, 0.04 * S], [0.25 * S, 0.09 * S], [0, 0.09 * S]
    ], 18);
    const anklePedestal = markNamedPart(makeMesh('foot_ankle_pedestal', pedestalGeo, matFrame));
    anklePedestal.position.set(0, L.instepTopY - 0.01 * S, L.ankleZ);
    animGroup.add(anklePedestal);
    pedestalGeo.dispose();

    // 2. Rotary Ankle Slew-Bearing Turntable & Clevis Mount (rotary_mechanism)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.ankleRingY, L.ankleZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rRing, L.rRing * 0.84, 0.45), 0.08 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGear = markNamedPart(makeMesh('ankle_slew_bearing_ring', slewGearGeo, matRotorRing));
    slewGear.position.set(0, 0.04 * S, 0);
    rotorPivot.add(slewGear);
    slewGearGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0.05 * S], [0.18 * S, 0.05 * S], [0.18 * S, 0.12 * S],
        [L.rAnkle, 0.14 * S], [L.rAnkle, 0.28 * S], [0.13 * S, L.ankleCollarH], [0, L.ankleCollarH]
    ], 18);
    const ankleCollar = markNamedPart(makeMesh('ankle_gimbal_collar', collarGeo, matFrame));
    rotorPivot.add(ankleCollar);
    collarGeo.dispose();

    const glowRingGeo = new THREE.TorusGeometry(0.168 * S, 0.016 * S, 8, 20);
    glowRingGeo.rotateX(Math.PI * 0.5);
    const glowRing = makeMesh('ankle_telemetry_ring', glowRingGeo, matGlow, false);
    glowRing.position.set(0, 0.125 * S, 0);
    rotorPivot.add(glowRing);
    glowRingGeo.dispose();

    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.16 * S, 0.18 * S, 0.016 * S, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`ankle_clevis_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matArmor);
        ear.position.set(sgn * 0.135 * S, 0.27 * S, 0);
        rotorPivot.add(ear);
    }
    earGeo.dispose();

    const pinGeo = makeLatheProfile([[0, -0.19 * S], [0.042 * S, -0.19 * S], [0.042 * S, 0.19 * S], [0, 0.19 * S]], 12);
    pinGeo.rotateZ(Math.PI * 0.5);
    const clevisPin = makeMesh('ankle_clevis_pin', pinGeo, matChrome);
    clevisPin.position.set(0, 0.30 * S, 0);
    rotorPivot.add(clevisPin);
    pinGeo.dispose();

    // 3. Articulated Front Stabilizer Toes + Telescoping Hydraulic Dampers
    const toeProfile = [
        [-0.04 * S, -0.08 * S], [0.34 * S, -0.09 * S], [0.38 * S, -0.03 * S],
        [0.24 * S, 0.06 * S], [0.02 * S, 0.085 * S], [-0.04 * S, 0.05 * S]
    ];
    const toeBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toeProfile, 0.24 * W, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    const toePadGeo = makeRoundedBox(0.22 * W, 0.045 * S, 0.28 * S, 0.010 * S, 2, 2.4);
    const toeSpikeGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.012 * S, 0.09 * S], [0, 0.09 * S]], 8);
    const knuckleGeo = makeLatheProfile([[0, -0.14 * W], [0.055 * S, -0.14 * W], [0.055 * S, 0.14 * W], [0, 0.14 * W]], 12);
    knuckleGeo.rotateZ(Math.PI * 0.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const toePivot = markNamedPart(mountPivotAtLocal(`toe_${tag}_pivot`, animGroup, [sgn * L.toePivotX, L.toePivotY, L.toePivotZ], {
            role: 'stabilizer_toe', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-26, 12] }
        }));
        const toeOffset = makeOffsetGroup(toePivot, `toe_${tag}_offset`, { rot: [L.toePitchRad, 0, 0] });

        toeOffset.add(makeMesh(`toe_knuckle_${tag}`, knuckleGeo, matChrome));
        const blade = markNamedPart(makeMesh(`toe_armor_blade_${tag}`, toeBladeGeo, matArmor));
        toeOffset.add(blade);

        const pad = makeMesh(`toe_rubber_pad_${tag}`, toePadGeo, matRubber);
        pad.position.set(0, -0.105 * S, 0.16 * S);
        toeOffset.add(pad);

        const spike = makeMesh(`toe_ground_spike_${tag}`, toeSpikeGeo, matChrome);
        spike.rotation.x = Math.PI * 0.5;
        spike.position.set(0, -0.05 * S, 0.35 * S);
        toeOffset.add(spike);

        buildTelescopingPiston(
            `toe_damper_${tag}`,
            animGroup, [sgn * L.toePivotX, L.instepTopY - 0.06 * S, 0.26 * S],
            toeOffset, [0, 0.05 * S, 0.20 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 0.45 }
        );
    }
    toeBladeGeo.dispose();
    toePadGeo.dispose();
    toeSpikeGeo.dispose();

    // 4. Articulated Rear Heel Stabilizer Spur + Rear Hydraulic Damper
    const heelProfile = [
        [0.04 * S, -0.08 * S], [0.04 * S, 0.055 * S], [-0.04 * S, 0.085 * S],
        [-0.26 * S, 0.05 * S], [-0.36 * S, -0.03 * S], [-0.32 * S, -0.09 * S]
    ];
    const heelPivot = markNamedPart(mountPivotAtLocal('heel_spur_pivot', animGroup, [0, L.heelPivotY, L.heelPivotZ], {
        role: 'stabilizer_heel', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-12, 26] }
    }));
    const heelOffset = makeOffsetGroup(heelPivot, 'heel_spur_offset', { rot: [L.heelPitchRad, 0, 0] });

    heelOffset.add(makeMesh('heel_knuckle', knuckleGeo, matChrome));
    const heelBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heelProfile, 0.36 * W, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    heelOffset.add(markNamedPart(makeMesh('heel_armor_spur', heelBladeGeo, matArmor)));
    heelBladeGeo.dispose();
    knuckleGeo.dispose();

    const heelPad = makeMesh('heel_rubber_pad', makeRoundedBox(0.32 * W, 0.045 * S, 0.26 * S, 0.010 * S, 2, 2.4), matRubber);
    heelPad.position.set(0, -0.105 * S, -0.15 * S);
    heelOffset.add(heelPad);

    buildTelescopingPiston(
        'heel_damper',
        animGroup, [0, L.instepTopY - 0.06 * S, -0.26 * S],
        heelOffset, [0, 0.05 * S, -0.18 * S],
        [0.040 * S, 0.024 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 0.45 }
    );

    // 5. Hero Asymmetry: Left Hydraulic Manifold + Gauge (+X) & Right Telemetry Pod + Port (-X)
    const manifoldBox = markNamedPart(makeMesh(
        'foot_hydraulic_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.20 * S, 0.34 * S, 0.020 * S, 2, 2.45)),
        matFrame
    ));
    manifoldBox.position.set(L.instepW * 0.5 + 0.055 * S, L.soleTopY + 0.095 * S, -0.05 * S);
    animGroup.add(manifoldBox);

    mountSurfaceDecal('foot_pressure_gauge', manifoldBox, matGauge, [0.13 * S, 0.13 * S], {
        face: '+x', shape: 'circle', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeBezelGeo = new THREE.TorusGeometry(0.068 * S, 0.011 * S, 8, 16);
    gaugeBezelGeo.rotateY(Math.PI * 0.5);
    const gaugeBezel = makeMesh('foot_gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeBezel.position.set(L.instepW * 0.5 + 0.138 * S, L.soleTopY + 0.095 * S, -0.05 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const valveCapGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.045 * S], [0.024 * S, 0.055 * S], [0, 0.055 * S]], 10);
    for (const dz of [-0.10 * S, 0.10 * S]) {
        const cap = makeMesh(`foot_valve_cap_${dz > 0 ? 'f' : 'b'}`, valveCapGeo, matBrass);
        cap.position.set(L.instepW * 0.5 + 0.055 * S, L.soleTopY + 0.19 * S, -0.05 * S + dz);
        animGroup.add(cap);
    }
    valveCapGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [L.instepW * 0.5 + 0.055 * S, L.soleTopY + 0.14 * S, -0.20 * S],
        [L.instepW * 0.5 + 0.08 * S, L.soleTopY + 0.16 * S, -0.34 * S],
        [L.instepW * 0.34, L.soleTopY + 0.16 * S, -0.36 * S]
    ], 0.022 * S, 12, 8);
    animGroup.add(makeMesh('foot_hydraulic_conduit', conduitGeo, matRubber));
    conduitGeo.dispose();

    const telemetryBox = markNamedPart(makeMesh(
        'foot_telemetry_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.18 * S, 0.32 * S, 0.020 * S, 2, 2.45)),
        matFrame
    ));
    telemetryBox.position.set(-L.instepW * 0.5 - 0.05 * S, L.soleTopY + 0.085 * S, -0.05 * S);
    animGroup.add(telemetryBox);

    mountSurfaceDecal('foot_hazard_stencil', telemetryBox, matHazard, [0.24 * S, 0.11 * S], {
        face: '-x', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const beaconBase = makeMesh('foot_beacon_base', makeLatheProfile([[0, 0], [0.048 * S, 0], [0.042 * S, 0.03 * S], [0, 0.03 * S]], 10), matBrass);
    beaconBase.position.set(-L.instepW * 0.5 - 0.05 * S, L.soleTopY + 0.17 * S, 0.04 * S);
    const beaconDome = makeMesh('foot_lock_beacon', new THREE.SphereGeometry(0.038 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-L.instepW * 0.5 - 0.05 * S, L.soleTopY + 0.21 * S, 0.04 * S);
    animGroup.add(beaconBase, beaconDome);

    const sideFlangeGeo = makeLatheProfile([
        [0.042 * S, 0], [0.072 * S, 0], [0.072 * S, 0.026 * S],
        [0.056 * S, 0.026 * S], [0.056 * S, 0.095 * S], [0.042 * S, 0.095 * S]
    ], 12);
    const sidePort = markNamedPart(makeMesh('foot_hydraulic_port', sideFlangeGeo, matChrome));
    sidePort.rotation.z = Math.PI * 0.5;
    sidePort.position.set(-L.instepW * 0.5 - 0.11 * S, L.soleTopY + 0.085 * S, -0.14 * S);
    animGroup.add(sidePort);
    sideFlangeGeo.dispose();

    // 6. Tertiary Back-3/4 Polish, Bolts & Optional Reactive Armor Skirt
    const finGeo = makeRoundedBox(0.38 * W, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`foot_rear_cooling_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, L.soleTopY + 0.06 * S + i * 0.06 * S, -L.instepD * 0.5 - 0.035 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearGlowBar = makeMesh('foot_rear_lock_strip', makeRoundedBox(0.28 * W, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.4), matGlow, false);
    rearGlowBar.position.set(0, L.soleTopY + 0.21 * S, -L.instepD * 0.5 - 0.02 * S);
    animGroup.add(rearGlowBar);

    const boltGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.044 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`foot_chassis_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.soleW * 0.43), L.soleTopY + 0.008 * S, sz * (L.soleD * 0.36));
            animGroup.add(bolt);
        }
    }

    if (hasArmorSkirt) {
        const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.14 * S, 0.46 * S, 0.016 * S, 2, 2.45));
        for (const sgn of [-1, 1]) {
            const skirt = markNamedPart(makeMesh(`foot_armor_skirt_${sgn > 0 ? 'l' : 'r'}`, skirtGeo, matArmor));
            skirt.position.set(sgn * (L.soleW * 0.50 + 0.015 * S), L.soleTopY - 0.01 * S, 0.04 * S);
            skirt.rotation.z = -sgn * 0.16;
            animGroup.add(skirt);

            for (const dz of [-0.14 * S, 0.14 * S]) {
                const sBolt = makeMesh(`foot_skirt_bolt_${sgn > 0 ? 'l' : 'r'}_${dz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
                sBolt.position.set(sgn * (L.soleW * 0.50 + 0.046 * S), L.soleTopY - 0.005 * S, 0.04 * S + dz);
                sBolt.rotation.z = Math.PI * 0.5;
                animGroup.add(sBolt);
            }
        }
        skirtGeo.dispose();

        const bumperGeo = makeTaperedTube([
            [-L.instepW * 0.42, L.soleTopY + 0.05 * S, L.instepD * 0.5 - 0.02 * S],
            [-L.instepW * 0.36, L.soleTopY + 0.06 * S, L.instepD * 0.5 + 0.08 * S],
            [L.instepW * 0.36, L.soleTopY + 0.06 * S, L.instepD * 0.5 + 0.08 * S],
            [L.instepW * 0.42, L.soleTopY + 0.05 * S, L.instepD * 0.5 - 0.02 * S]
        ], 0.024 * S, 16, 8);
        animGroup.add(markNamedPart(makeMesh('foot_front_bumper_guard', bumperGeo, matChrome)));
        bumperGeo.dispose();
    }
    boltGeo.dispose();

    // 7. Standard Sockets & Colliders
    addSocket('port_a', rotorPivot, [0, L.ankleCollarH, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.instepW * 0.5 - 0.205 * S, L.soleTopY + 0.085 * S, -0.14 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_mech_foot_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_mech_ankle_collar', type: 'capsule', parentNode: rotorPivot, axis: 'y', layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}