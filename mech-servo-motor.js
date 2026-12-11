// Asset: mech_servo_motor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (dual Z-axis rotors)
// Spec: v1.0 | Three.js r187+ WebGL2 & WebGPU-safe

export const meta = {
    id: 'mech_servo_motor',
    name: 'Mech Servo Motor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['servo', 'motor', 'mech', 'actuator', 'factory', 'machinery', 'industrial', 'robotics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_amber', options: ['titanium_amber', 'hazard_yellow', 'cobalt_spec'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasCoolingShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titanium Spec Servo', values: { colorway: 'titanium_amber', accentColor: '', finCount: 6, teethCount: 12, hasCoolingShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bare Actuator', values: { colorway: 'cobalt_spec', accentColor: '', finCount: 4, teethCount: 8, hasCoolingShroud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Hazard Drive', values: { colorway: 'hazard_yellow', accentColor: '', finCount: 8, teethCount: 16, hasCoolingShroud: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Overdrive Night Telemetry', values: { colorway: 'titanium_amber', accentColor: '#00E5FF', finCount: 6, teethCount: 14, hasCoolingShroud: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Exposed Finned Core', values: { colorway: 'hazard_yellow', accentColor: '#FF3B6B', finCount: 8, teethCount: 10, hasCoolingShroud: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_hydraulic_piston', 'mech_power_core', 'factory_conveyor_drive', 'mech_diagnostic_console'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_amber', 'hazard_yellow', 'cobalt_spec'], 'titanium_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 4, 8, 6);
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasCoolingShroud = options.hasCoolingShroud !== undefined ? Boolean(options.hasCoolingShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, teethCount, hasCoolingShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        titanium_amber: { armor: '#6E7A88', frame: '#363D47', copper: '#D48A46', rotor: '#C4D0DC', base: '#252932', glow: '#FF9E2C' },
        hazard_yellow: { armor: '#D9A226', frame: '#323740', copper: '#C97B38', rotor: '#B8C4D0', base: '#22262E', glow: '#FF3B6B' },
        cobalt_spec: { armor: '#2F6FD6', frame: '#2E3644', copper: '#D4A24C', rotor: '#DCE4EC', base: '#20252E', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.24 * S,
        baseH: 0.16 * S,
        baseD: 1.12 * S,
        axleY: 0.66 * S,
        statorZ: -0.04 * S,
        statorLen: 0.76 * S,
        rStator: 0.34 * S,
        rBell: 0.37 * S,
        rGear: 0.28 * S,
        rShaft: 0.105 * S,
        rFan: 0.23 * S,
        rPort: 0.105 * S,
        rGauge: 0.10 * S,
        gearZ: 0.44 * S,
        fanZ: -0.49 * S,
        finCount,
        teethCount,
        hasCoolingShroud
    });

    const matBase = makeMat('mat_servo_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_servo_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.56,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_servo_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
    });
    const matCopper = makeMat('mat_servo_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_servo_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matFan = makeMat('mat_servo_fan', 'metal_hardware', {
        color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_servo_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_servo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_servo_armor) matByName.mat_servo_armor.color.set(p.armor);
        if (matByName.mat_servo_frame) matByName.mat_servo_frame.color.set(p.frame);
        if (matByName.mat_servo_copper) matByName.mat_servo_copper.color.set(p.copper);
        if (matByName.mat_servo_rotor) matByName.mat_servo_rotor.color.set(p.rotor);
        if (matByName.mat_servo_fan) matByName.mat_servo_fan.color.set(p.copper);
        if (matByName.mat_servo_glow) {
            matByName.mat_servo_glow.color.set(g);
            setDayEmissive(matByName.mat_servo_glow, g, 0.30);
            setNightEmissive(matByName.mat_servo_glow, g, 1.55);
        }
    });

    const baseSlab = markNamedPart(makeMesh(
        'servo_mount_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.45)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, L.statorZ);
    animGroup.add(baseSlab);

    const subPlate = makeMesh(
        'servo_bed_plate',
        makeRoundedBox(L.baseW * 0.84, 0.045 * S, L.baseD * 0.80, 0.014 * S, 2, 2.5),
        matFrame
    );
    subPlate.position.set(0, L.baseH + 0.018 * S, L.statorZ);
    animGroup.add(subPlate);

    const boltGeo = makeRoundedBox(0.065 * S, 0.038 * S, 0.065 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`servo_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matCopper);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.016 * S, L.statorZ + sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const cradlePts = [
        [-0.44 * S, 0],
        [0.44 * S, 0],
        [0.37 * S, 0.42 * S],
        [0.24 * S, 0.42 * S],
        [0.16 * S, 0.25 * S],
        [-0.16 * S, 0.25 * S],
        [-0.24 * S, 0.42 * S],
        [-0.37 * S, 0.42 * S]
    ];
    const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.13 * S, 0.014 * S, { axis: 'z', bevelSegments: 2 }));
    for (const [idx, zOff] of [-0.24 * S, 0.22 * S].entries()) {
        const cradle = markNamedPart(makeMesh(`servo_cradle_${idx === 0 ? 'rear' : 'front'}`, cradleGeo, matFrame));
        cradle.position.set(0, L.baseH + 0.02 * S, L.statorZ + zOff);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const halfLen = L.statorLen * 0.5;
    const statorGeo = makeLatheProfile([
        [0, -halfLen],
        [L.rStator * 0.88, -halfLen],
        [L.rBell, -halfLen + 0.04 * S],
        [L.rBell, -halfLen + 0.11 * S],
        [L.rStator, -halfLen + 0.13 * S],
        [L.rStator, halfLen - 0.13 * S],
        [L.rBell, halfLen - 0.11 * S],
        [L.rBell, halfLen - 0.04 * S],
        [L.rStator * 0.88, halfLen],
        [0, halfLen]
    ], 20);
    statorGeo.rotateX(Math.PI * 0.5);
    const statorBarrel = markNamedPart(makeMesh('servo_stator_barrel', bakeConvexEdgeHighlight(statorGeo), matArmor));
    statorBarrel.position.set(0, L.axleY, L.statorZ);
    animGroup.add(statorBarrel);
    statorGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, -0.055 * S],
        [0.21 * S, -0.055 * S],
        [0.23 * S, -0.03 * S],
        [0.23 * S, 0.03 * S],
        [0.19 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 16);
    collarGeo.rotateX(Math.PI * 0.5);
    const frontCollar = markNamedPart(makeMesh('servo_front_bearing', collarGeo, matFrame));
    frontCollar.position.set(0, L.axleY, L.statorZ + halfLen + 0.025 * S);
    const rearCollar = markNamedPart(makeMesh('servo_rear_bearing', collarGeo, matFrame));
    rearCollar.position.set(0, L.axleY, L.statorZ - halfLen - 0.025 * S);
    animGroup.add(frontCollar, rearCollar);
    collarGeo.dispose();

    const finGeo = makeRoundedBox(0.038 * S, 0.095 * S, L.statorLen * 0.62, 0.008 * S, 1, 2.5);
    const finSpreadDeg = 210;
    for (let i = 0; i < L.finCount; i++) {
        const t = L.finCount > 1 ? i / (L.finCount - 1) : 0.5;
        const angRad = ((-finSpreadDeg * 0.5 + t * finSpreadDeg) * Math.PI) / 180;
        const fin = makeMesh(`servo_cooling_fin_${i + 1}`, finGeo, matFrame);
        const rPlace = L.rStator + 0.025 * S;
        fin.position.set(Math.sin(angRad) * rPlace, L.axleY + Math.cos(angRad) * rPlace, L.statorZ);
        fin.rotation.z = -angRad;
        animGroup.add(fin);
    }
    finGeo.dispose();

    const coilGeo = makeRoundedBox(0.08 * S, 0.14 * S, L.statorLen * 0.52, 0.018 * S, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const coil = makeMesh(`servo_copper_coil_${sgn > 0 ? 'l' : 'r'}`, coilGeo, matCopper);
        coil.position.set(sgn * (L.rStator - 0.01 * S), L.axleY - 0.12 * S, L.statorZ);
        coil.rotation.z = sgn * 0.34;
        animGroup.add(coil);
    }
    coilGeo.dispose();

    const jBoxNeck = makeMesh('servo_jbox_neck', makeRoundedBox(0.14 * S, 0.18 * S, 0.24 * S, 0.015 * S, 1, 2.5), matFrame);
    jBoxNeck.position.set(L.rStator + 0.02 * S, L.axleY + 0.02 * S, L.statorZ + 0.06 * S);
    animGroup.add(jBoxNeck);

    const jBox = markNamedPart(makeMesh(
        'servo_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.34 * S, 0.36 * S, 0.028 * S, 2, 2.45)),
        matArmor
    ));
    jBox.position.set(L.rStator + 0.14 * S, L.axleY + 0.03 * S, L.statorZ + 0.06 * S);
    animGroup.add(jBox);

    const dialPodGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.12, 0],
        [L.rGauge * 1.12, 0.045 * S],
        [L.rGauge * 0.96, 0.06 * S],
        [0, 0.06 * S]
    ], 16);
    dialPodGeo.rotateX(Math.PI * 0.5);
    const dialPod = markNamedPart(makeMesh('servo_torque_dial_housing', dialPodGeo, matFrame));
    dialPod.position.set(L.rStator + 0.14 * S, L.axleY + 0.06 * S, L.statorZ + 0.23 * S);
    animGroup.add(dialPod);
    dialPodGeo.dispose();

    const matTorqueGauge = makeCanvasDecal('mat_servo_torque_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.65, Math.PI * 2.20);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('NM-90', w * 0.5, h * 0.80, w * 0.58);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    const dialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('servo_torque_gauge_face', dialPod, matTorqueGauge, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.90, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.35);
    lensGeo.rotateX(Math.PI * 0.5);
    const dialLens = makeMesh('servo_gauge_lens', lensGeo, matGlass, false);
    dialLens.position.set(L.rStator + 0.14 * S, L.axleY + 0.06 * S, L.statorZ + 0.275 * S);
    animGroup.add(dialLens);
    lensGeo.dispose();

    const cablePts = [
        [L.rStator + 0.14 * S, L.axleY - 0.12 * S, L.statorZ + 0.06 * S],
        [L.rStator + 0.19 * S, L.axleY - 0.28 * S, L.statorZ + 0.12 * S],
        [L.rStator + 0.15 * S, L.baseH + 0.12 * S, L.statorZ + 0.18 * S],
        [L.rStator + 0.06 * S, L.baseH + 0.01 * S, L.statorZ + 0.18 * S]
    ];
    const powerCable = markNamedPart(makeMesh(
        'servo_power_cable',
        makeTaperedTube(cablePts, [0.036 * S, 0.034 * S, 0.034 * S, 0.038 * S], 14, 8),
        matBase
    ));
    animGroup.add(powerCable);

    const matPlateDecal = makeCanvasDecal('mat_servo_serial_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D9A226';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#D9A226';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MK-IV SERVO', w * 0.5, h * 0.48, w - 32);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('HIGH TORQUE', w * 0.5, h * 0.80, w - 32);
    }, { width: 256, height: 128, transparent: false, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('servo_serial_plate', baseSlab, matPlateDecal, [0.34 * S, 0.11 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const portGeo = makeLatheProfile([
        [0, 0],
        [L.rPort * 1.38, 0],
        [L.rPort * 1.38, 0.035 * S],
        [L.rPort * 1.05, 0.035 * S],
        [L.rPort * 1.05, 0.15 * S],
        [L.rPort * 1.28, 0.15 * S],
        [L.rPort * 1.28, 0.185 * S],
        [L.rPort * 0.78, 0.185 * S],
        [0, 0.185 * S]
    ], 14);
    const portLeft = markNamedPart(makeMesh('servo_pipe_port_a', portGeo, matFrame));
    portLeft.rotation.z = Math.PI * 0.5;
    portLeft.position.set(-L.rStator - 0.02 * S, L.baseH + 0.28 * S, L.statorZ);
    const portRight = markNamedPart(makeMesh('servo_pipe_port_b', portGeo, matFrame));
    portRight.rotation.z = -Math.PI * 0.5;
    portRight.position.set(L.rStator + 0.02 * S, L.baseH + 0.28 * S, L.statorZ - 0.18 * S);
    animGroup.add(portLeft, portRight);
    portGeo.dispose();

    const beaconBase = makeMesh(
        'servo_beacon_socket',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.035 * S], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 10),
        matFrame
    );
    beaconBase.position.set(L.rStator + 0.14 * S, L.axleY + 0.195 * S, L.statorZ + 0.06 * S);
    const beaconBulb = markNamedPart(makeMesh('servo_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false));
    beaconBulb.position.set(L.rStator + 0.14 * S, L.axleY + 0.26 * S, L.statorZ + 0.06 * S);
    animGroup.add(beaconBase, beaconBulb);

    if (L.hasCoolingShroud) {
        const shroudPts = [
            [-0.41 * S, 0],
            [-0.35 * S, 0.18 * S],
            [-0.22 * S, 0.26 * S],
            [0.22 * S, 0.26 * S],
            [0.35 * S, 0.18 * S],
            [0.41 * S, 0],
            [0.32 * S, 0],
            [0.26 * S, 0.14 * S],
            [0.16 * S, 0.19 * S],
            [-0.16 * S, 0.19 * S],
            [-0.26 * S, 0.14 * S],
            [-0.32 * S, 0]
        ];
        const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, L.statorLen * 0.86, 0.014 * S, { axis: 'z', bevelSegments: 2 }));
        const topShroud = markNamedPart(makeMesh('servo_cooling_shroud', shroudGeo, matArmor));
        topShroud.position.set(0, L.axleY + 0.23 * S, L.statorZ);
        animGroup.add(topShroud);
        shroudGeo.dispose();

        const ventBay = markNamedPart(makeMesh(
            'servo_top_vent_bay',
            makeRecessedPanel(0.32 * S, 0.045 * S, 0.44 * S, 0.04 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }),
            matFrame
        ));
        ventBay.position.set(0, L.axleY + 0.485 * S, L.statorZ);
        animGroup.add(ventBay);

        const barMesh = makeMesh('servo_status_led_strip', makeRoundedBox(0.20 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.5), matGlow, false);
        barMesh.position.set(0, L.axleY + 0.495 * S, L.statorZ + 0.25 * S);
        animGroup.add(barMesh);

        const lugGeo = new THREE.TorusGeometry(0.055 * S, 0.016 * S, 8, 12);
        for (const [idx, zLug] of [-0.26 * S, 0.20 * S].entries()) {
            const lug = makeMesh(`servo_lift_lug_${idx === 0 ? 'rear' : 'front'}`, lugGeo, matCopper);
            lug.position.set(-0.24 * S, L.axleY + 0.47 * S, L.statorZ + zLug);
            lug.rotation.y = Math.PI * 0.5;
            animGroup.add(lug);
        }
        lugGeo.dispose();

        const fanGuardGeo = new THREE.TorusGeometry(L.rFan + 0.045 * S, 0.022 * S, 8, 18);
        const fanGuard = markNamedPart(makeMesh('servo_rear_fan_guard', fanGuardGeo, matFrame));
        fanGuard.position.set(0, L.axleY, L.fanZ);
        animGroup.add(fanGuard);
        fanGuardGeo.dispose();
    } else {
        const busbar = markNamedPart(makeMesh(
            'servo_exposed_busbar',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.065 * S, L.statorLen * 0.72, 0.014 * S, 2, 2.5)),
            matCopper
        ));
        busbar.position.set(0, L.axleY + L.rStator + 0.055 * S, L.statorZ);
        animGroup.add(busbar);
    }

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(L.teethCount, L.rGear, L.rGear * 0.78, 0.46),
        0.105 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('servo_drive_gear', cogGeo, matRotor)));
    cogGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, -0.10 * S],
        [L.rShaft * 1.35, -0.10 * S],
        [L.rShaft * 1.35, 0.06 * S],
        [L.rShaft, 0.08 * S],
        [L.rShaft, 0.20 * S],
        [L.rShaft * 0.74, 0.23 * S],
        [0, 0.23 * S]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(markNamedPart(makeMesh('servo_output_shaft', shaftGeo, matRotor)));
    shaftGeo.dispose();

    const capNutGeo = makeLatheProfile([
        [0, 0.21 * S],
        [L.rShaft * 0.62, 0.21 * S],
        [L.rShaft * 0.62, 0.255 * S],
        [L.rShaft * 0.42, 0.27 * S],
        [0, 0.27 * S]
    ], 6);
    capNutGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('servo_shaft_nut', capNutGeo, matFan));
    capNutGeo.dispose();

    const hubBoltGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.038 * S, 0.007 * S, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI) * 0.5 + Math.PI * 0.25;
        const hb = makeMesh(`servo_hub_bolt_${b + 1}`, hubBoltGeo, matFan);
        hb.position.set(Math.cos(ang) * (L.rGear * 0.56), Math.sin(ang) * (L.rGear * 0.56), 0.055 * S);
        gearPivot.add(hb);
    }
    hubBoltGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.fanZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rearHubGeo = makeLatheProfile([
        [0, -0.06 * S],
        [0.09 * S, -0.06 * S],
        [0.105 * S, -0.02 * S],
        [0.105 * S, 0.05 * S],
        [0, 0.05 * S]
    ], 12);
    rearHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('servo_rear_hub', rearHubGeo, matRotor)));
    rearHubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.048 * S, L.rFan * 0.72, 0.018 * S, 0.005 * S, 1, 2.4);
    for (let k = 0; k < 6; k++) {
        const ang = (k * Math.PI * 2) / 6;
        const blade = makeMesh(`servo_fan_blade_${k + 1}`, bladeGeo, matFan);
        const rMid = L.rFan * 0.58;
        blade.position.set(Math.sin(ang) * rMid, Math.cos(ang) * rMid, -0.01 * S);
        blade.rotation.set(0.32, 0, -ang);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    addSocket('port_a', animGroup, [-L.rStator - 0.205 * S, L.baseH + 0.28 * S, L.statorZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rStator + 0.205 * S, L.baseH + 0.28 * S, L.statorZ - 0.18 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseSlab, { name: 'col_servo_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([statorBarrel, jBox], { name: 'col_servo_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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