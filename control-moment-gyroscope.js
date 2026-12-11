// Asset: control_moment_gyroscope | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Dual-gimbal orbital Control Moment Gyroscope (CMG) with concentric X/Y/Z rotary kinematics.

export const meta = {
    id: 'control_moment_gyroscope',
    name: 'Control Moment Gyroscope',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'attitude_control'],
    sceneTags: ['gyroscope', 'cmg', 'space_station', 'aerospace', 'orbital', 'machinery', 'gimbal', 'flywheel'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_slate', 'gold_foil_flight'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        spokeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasThermalShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White CMG', values: { colorway: 'orbital_white', accentColor: '', spokeCount: 6, hasThermalShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 4-Spoke Core', values: { colorway: 'titanium_slate', accentColor: '', spokeCount: 4, hasThermalShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 8-Spoke Flight Unit', values: { colorway: 'gold_foil_flight', accentColor: '', spokeCount: 8, hasThermalShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Active Telemetry', values: { colorway: 'orbital_white', accentColor: '#00E5FF', spokeCount: 6, hasThermalShield: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Exposed Gimbal Bench', values: { colorway: 'titanium_slate', accentColor: '#FF9E2C', spokeCount: 6, hasThermalShield: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_reaction_wheel', 'space_station_truss_node', 'satellite_telemetry_array', 'thermal_radiator_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_slate', 'gold_foil_flight'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const spokeCount = clampInt(options.spokeCount, 4, 8, 6);
    const hasThermalShield = options.hasThermalShield !== undefined ? Boolean(options.hasThermalShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, spokeCount, hasThermalShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { frame: '#DDE4EC', dark: '#363E49', outer: '#B8C4D0', inner: '#D4A24C', rotor: '#8FA0B2', base: '#242931', glow: '#00E5FF' },
        titanium_slate: { frame: '#55606E', dark: '#2C323B', outer: '#A6B2C0', inner: '#C48A3B', rotor: '#DCE4EC', base: '#1E232A', glow: '#FF9E2C' },
        gold_foil_flight: { frame: '#D9A74A', dark: '#343A44', outer: '#E2E8F0', inner: '#C78A2E', rotor: '#9AA8B8', base: '#252A33', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.62 * S,
        baseH: 0.16 * S,
        baseD: 1.48 * S,
        gimbalY: 0.90 * S,
        yokeX: 0.72 * S,
        rOuterRing: 0.56 * S,
        rOuterTube: 0.042 * S,
        rInnerRing: 0.43 * S,
        rInnerTube: 0.036 * S,
        rRotor: 0.33 * S,
        rHub: 0.11 * S,
        avionicsZ: -0.86 * S,
        avionicsW: 1.12 * S,
        avionicsH: 0.66 * S,
        avionicsD: 0.34 * S,
        rGuard: 0.72 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_cmg_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_cmg_frame', 'primary_surface', {
        color: pal.frame, roughness: 0.42, metalness: 0.42, hdrMetalness: 0.76, microKind: 'panel_lines'
    });
    const matDark = makeMat('mat_cmg_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.52, metalness: 0.34, hdrMetalness: 0.68, microKind: 'carbon_weave'
    });
    const matOuterRing = makeMat('mat_cmg_outer_ring', 'metal_hardware', {
        color: pal.outer, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matInnerRing = makeMat('mat_cmg_inner_ring', 'metal_hardware', {
        color: pal.inner, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotor = makeMat('mat_cmg_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_cmg_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cmg_frame) matByName.mat_cmg_frame.color.set(p.frame);
        if (matByName.mat_cmg_dark) matByName.mat_cmg_dark.color.set(p.dark);
        if (matByName.mat_cmg_outer_ring) matByName.mat_cmg_outer_ring.color.set(p.outer);
        if (matByName.mat_cmg_inner_ring) matByName.mat_cmg_inner_ring.color.set(p.inner);
        if (matByName.mat_cmg_rotor) matByName.mat_cmg_rotor.color.set(p.rotor);
        if (matByName.mat_cmg_base) matByName.mat_cmg_base.color.set(p.base);
        if (matByName.mat_cmg_glow) {
            matByName.mat_cmg_glow.color.set(g);
            setDayEmissive(matByName.mat_cmg_glow, g, 0.35);
            setNightEmissive(matByName.mat_cmg_glow, g, 1.55);
        }
    });

    // ---- Base Mounting Deck & Vibration Isolators ----
    const baseDeck = markNamedPart(makeMesh(
        'cmg_base_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smooth)),
        matBase
    ));
    baseDeck.position.set(0, L.baseH * 0.5, -0.14 * S);
    animGroup.add(baseDeck);

    const upperPlinth = makeMesh(
        'cmg_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.05 * S, L.baseD - 0.14 * S, 0.016 * S, 2, L.smooth)),
        matDark
    );
    upperPlinth.position.set(0, L.baseH + 0.02 * S, -0.14 * S);
    animGroup.add(upperPlinth);

    const isoGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.105 * S, 0.025 * S], [0.08 * S, 0.045 * S], [0.08 * S, 0.07 * S], [0, 0.07 * S]
    ], 12);
    const boltGeo = makeRoundedBox(0.046 * S, 0.032 * S, 0.046 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const iso = makeMesh(`cmg_iso_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, isoGeo, matDark);
            iso.position.set(sx * (L.baseW * 0.43), L.baseH - 0.008 * S, -0.14 * S + sz * (L.baseD * 0.41));
            animGroup.add(iso);
            const bolt = makeMesh(`cmg_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matOuterRing);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.068 * S, -0.14 * S + sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    isoGeo.dispose();
    boltGeo.dispose();

    const matPlate = makeCanvasDecal('mat_cmg_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181E27';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CMG-04 ATTITUDE CTRL', w * 0.5, h * 0.46, w - 40);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('6600 RPM · DUAL GIMBAL', w * 0.5, h * 0.78, w - 40);
    }, { width: 512, height: 128, roughness: 0.32, metalness: 0.15 });
    mountSurfaceDecal('cmg_serial_plate', baseDeck, matPlate, [0.46 * S, 0.11 * S], {
        face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- Twin Gimbal Support Yoke Stanchions ----
    const yokeH = L.gimbalY - L.baseH;
    const bearingGeo = makeLatheProfile([
        [0, -0.095 * S], [0.135 * S, -0.095 * S], [0.15 * S, -0.065 * S],
        [0.15 * S, 0.065 * S], [0.135 * S, 0.095 * S], [0, 0.095 * S]
    ], 16);
    bearingGeo.rotateZ(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(
            `cmg_yoke_post_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, yokeH, 0.28 * S, 0.024 * S, 2, L.smooth, 0.82)),
            matFrame
        ));
        post.position.set(sx * L.yokeX, L.baseH + yokeH * 0.5 + 0.01 * S, 0);
        animGroup.add(post);

        const gusset = makeMesh(
            `cmg_yoke_gusset_${tag}`,
            makeRoundedBox(0.21 * S, 0.14 * S, 0.36 * S, 0.02 * S, 2, L.smooth),
            matDark
        );
        gusset.position.set(sx * L.yokeX, L.baseH + 0.08 * S, 0);
        animGroup.add(gusset);

        const bearing = markNamedPart(makeMesh(`cmg_trunnion_housing_${tag}`, bearingGeo, matDark));
        bearing.position.set(sx * L.yokeX, L.gimbalY, 0);
        animGroup.add(bearing);

        const braceRear = makeStrutBetween(
            `cmg_yoke_brace_${tag}`,
            [sx * L.yokeX, L.gimbalY - 0.12 * S, -0.08 * S],
            [sx * (L.yokeX - 0.12 * S), L.baseH + 0.04 * S, -0.58 * S],
            [0.032 * S, 0.036 * S],
            matDark,
            { embed: 0.02 * S, parent: animGroup }
        );
        void braceRear;
    }
    bearingGeo.dispose();

    // Hero Asymmetry: Left-side Torque Motor & Umbilical Conduit
    const motorHousing = markNamedPart(makeMesh(
        'cmg_torque_motor_l',
        makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.115 * S, 0.04 * S], [0.105 * S, 0.19 * S], [0.08 * S, 0.22 * S], [0, 0.22 * S]
        ], 14),
        matFrame
    ));
    motorHousing.rotation.z = -Math.PI * 0.5;
    motorHousing.position.set(L.yokeX + 0.07 * S, L.gimbalY, 0);
    animGroup.add(motorHousing);

    const cablePts = [
        [L.yokeX + 0.16 * S, L.gimbalY - 0.06 * S, -0.02 * S],
        [L.yokeX + 0.18 * S, L.gimbalY - 0.28 * S, -0.18 * S],
        [L.yokeX + 0.04 * S, L.baseH + 0.34 * S, -0.46 * S],
        [L.avionicsW * 0.42, L.baseH + 0.34 * S, L.avionicsZ + 0.12 * S]
    ];
    const conduit = makeMesh('cmg_power_conduit_l', makeTaperedTube(cablePts, 0.024 * S, 16, 8), matDark);
    animGroup.add(conduit);

    // ---- Rear Avionics Cabinet (Strictly Outside 360-deg Gimbal Sweep) ----
    const avionicsBox = markNamedPart(makeMesh(
        'cmg_avionics_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.avionicsW, L.avionicsH, L.avionicsD, 0.03 * S, 2, L.smooth)),
        matFrame
    ));
    avionicsBox.position.set(0, L.baseH + L.avionicsH * 0.5 + 0.02 * S, L.avionicsZ);
    animGroup.add(avionicsBox);

    const rearBay = makeMesh(
        'cmg_avionics_recess_back',
        makeRecessedPanel(L.avionicsW * 0.72, L.avionicsH * 0.62, 0.05 * S, 0.03 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }),
        matDark
    );
    rearBay.position.set(0, L.baseH + L.avionicsH * 0.52 + 0.02 * S, L.avionicsZ - L.avionicsD * 0.5 - 0.014 * S);
    animGroup.add(rearBay);

    const finGeo = makeRoundedBox(L.avionicsW * 0.62, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`cmg_radiator_fin_${i + 1}`, finGeo, matOuterRing);
        fin.position.set(0, L.baseH + 0.22 * S + i * 0.095 * S, L.avionicsZ - L.avionicsD * 0.5 - 0.024 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Circular Telemetry Dial Gauge on Front-Right Pedestal Pod
    const dialBezelGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.045 * S], [0.102 * S, 0.058 * S], [0, 0.058 * S]
    ], 18);
    dialBezelGeo.rotateX(Math.PI * 0.5);
    const dialPod = markNamedPart(makeMesh('cmg_telemetry_dial_pod', dialBezelGeo, matDark));
    dialPod.position.set(-L.yokeX, L.baseH + 0.24 * S, 0.145 * S);
    animGroup.add(dialPod);
    dialBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_cmg_rpm_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121821';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.77, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8F0F8';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RPM', w * 0.5, h * 0.80, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('cmg_rpm_dial_face', dialPod, matGauge, [0.18 * S, 0.18 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Right-Side Status Beacon on Avionics Roof
    const beaconBase = makeMesh(
        'cmg_beacon_base',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.05 * S, 0.056 * S], [0, 0.056 * S]], 12),
        matDark
    );
    beaconBase.position.set(-0.38 * S, L.baseH + L.avionicsH + 0.015 * S, L.avionicsZ);
    const beaconLamp = makeMesh('cmg_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 8), matGlow, false);
    beaconLamp.position.set(-0.38 * S, L.baseH + L.avionicsH + 0.088 * S, L.avionicsZ);
    animGroup.add(beaconBase, beaconLamp);

    // Side Umbilical Pipe Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S], [0.095 * S, 0.035 * S], [0.095 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`cmg_umbilical_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matDark);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.avionicsW * 0.5 - 0.01 * S), L.baseH + 0.24 * S, L.avionicsZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- Outer Gimbal Ring (X-Axis Continuous Pivot) ----
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.gimbalY, 0], {
        role: 'gimbal_outer', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 4, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, L.rOuterTube, 12, 32);
    ringOuterPivot.add(markNamedPart(makeMesh('cmg_outer_gimbal_ring', outerRingGeo, matOuterRing)));
    outerRingGeo.dispose();

    const trunnionPinGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`cmg_outer_trunnion_${sx > 0 ? 'l' : 'r'}`, trunnionPinGeo, matOuterRing);
        pin.rotation.z = -sx * Math.PI * 0.5;
        pin.position.set(sx * (L.rOuterRing - 0.01 * S), 0, 0);
        ringOuterPivot.add(pin);
    }
    trunnionPinGeo.dispose();

    const collarGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.11 * S, 0.02 * S, 2, L.smooth);
    for (const sy of [-1, 1]) {
        const boss = makeMesh(`cmg_outer_y_boss_${sy > 0 ? 'top' : 'bot'}`, collarGeo, matDark);
        boss.position.set(0, sy * L.rOuterRing, 0);
        ringOuterPivot.add(boss);
    }
    collarGeo.dispose();

    // ---- Inner Gimbal Ring (Y-Axis Continuous Pivot, Nested in Outer) ----
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', ringOuterPivot, [0, 0, 0], {
        role: 'gimbal_inner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, L.rInnerTube, 12, 28);
    ringInnerPivot.add(markNamedPart(makeMesh('cmg_inner_gimbal_ring', innerRingGeo, matInnerRing)));
    innerRingGeo.dispose();

    const innerPinGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.038 * S, 0.145 * S], [0, 0.145 * S]
    ], 10);
    for (const sy of [-1, 1]) {
        const pin = makeMesh(`cmg_inner_trunnion_${sy > 0 ? 'top' : 'bot'}`, innerPinGeo, matInnerRing);
        if (sy < 0) pin.rotation.z = Math.PI;
        pin.position.set(0, sy * (L.rInnerRing - 0.01 * S), 0);
        ringInnerPivot.add(pin);
    }
    innerPinGeo.dispose();

    // Stator Cross-Bridge Holding Flywheel Z-Axle
    const statorBridge = makeMesh(
        'cmg_stator_bridge',
        makeRoundedBox(L.rInnerRing * 1.94, 0.068 * S, 0.09 * S, 0.016 * S, 2, L.smooth),
        matDark
    );
    ringInnerPivot.add(statorBridge);

    const statorCapGeo = makeLatheProfile([
        [0, -0.115 * S], [0.085 * S, -0.115 * S], [0.095 * S, -0.08 * S],
        [0.095 * S, 0.08 * S], [0.085 * S, 0.115 * S], [0, 0.115 * S]
    ], 14);
    statorCapGeo.rotateX(Math.PI * 0.5);
    ringInnerPivot.add(makeMesh('cmg_spin_motor_stator', statorCapGeo, matInnerRing));
    statorCapGeo.dispose();

    // ---- High-Speed Momentum Flywheel Rotor (Z-Axis Continuous Pivot) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', ringInnerPivot, [0, 0, 0], {
        role: 'flywheel_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const flywheelRimGeo = new THREE.TorusGeometry(L.rRotor, 0.048 * S, 12, 28);
    rotorPivot.add(markNamedPart(makeMesh('cmg_flywheel_rim', flywheelRimGeo, matRotor)));
    flywheelRimGeo.dispose();

    const tachRingGeo = new THREE.TorusGeometry(L.rRotor * 0.78, 0.012 * S, 8, 24);
    rotorPivot.add(makeMesh('cmg_tachometer_ring', tachRingGeo, matGlow, false));
    tachRingGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.075 * S], [L.rHub, -0.075 * S], [L.rHub * 1.12, -0.045 * S],
        [L.rHub * 1.12, 0.045 * S], [L.rHub, 0.075 * S], [0, 0.075 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('cmg_flywheel_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const spokeLen = L.rRotor - L.rHub + 0.03 * S;
    const spokeGeo = makeRoundedBox(0.042 * S, spokeLen, 0.038 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < spokeCount; i++) {
        const ang = (i / spokeCount) * Math.PI * 2;
        const spoke = makeMesh(`cmg_flywheel_spoke_${i + 1}`, spokeGeo, matRotor);
        const rMid = (L.rHub + L.rRotor) * 0.5;
        spoke.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
        spoke.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(spoke);
    }
    spokeGeo.dispose();

    // ---- Optional Protective Thermal & Micrometeoroid Shield Cage ----
    if (hasThermalShield) {
        const archPts = [];
        const archSteps = 12;
        for (let i = 0; i <= archSteps; i++) {
            const a = (i / archSteps) * Math.PI;
            archPts.push([Math.cos(a) * L.yokeX, L.gimbalY + Math.sin(a) * L.rGuard, 0]);
        }
        const guardArch = markNamedPart(makeMesh(
            'cmg_thermal_guard_arch',
            makeTaperedTube(archPts, 0.026 * S, 20, 8),
            matFrame
        ));
        animGroup.add(guardArch);

        const shieldCap = makeMesh(
            'cmg_top_sensor_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.09 * S, 0.18 * S, 0.018 * S, 2, L.smooth)),
            matDark
        );
        shieldCap.position.set(0, L.gimbalY + L.rGuard + 0.035 * S, 0);
        animGroup.add(shieldCap);

        const sensorStrip = makeMesh(
            'cmg_top_sensor_led',
            makeRoundedBox(0.16 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.4),
            matGlow,
            false
        );
        sensorStrip.position.set(0, L.gimbalY + L.rGuard + 0.035 * S, 0.092 * S);
        animGroup.add(sensorStrip);

        for (const sx of [-1, 1]) {
            const baffle = makeMesh(
                `cmg_mli_side_baffle_${sx > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.34 * S, 0.42 * S, 0.012 * S, 2, L.smooth)),
                matInnerRing
            );
            baffle.position.set(sx * (L.yokeX + 0.11 * S), L.baseH + 0.34 * S, -0.18 * S);
            animGroup.add(baffle);
        }
    }

    // ---- Standard Pipe Ports & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.avionicsW * 0.5 + 0.13 * S), L.baseH + 0.24 * S, L.avionicsZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.avionicsW * 0.5 + 0.13 * S, L.baseH + 0.24 * S, L.avionicsZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([baseDeck, upperPlinth], { name: 'col_cmg_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(avionicsBox, { name: 'col_cmg_avionics', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(ringOuterPivot, { name: 'col_cmg_gimbal', type: 'sphere', parentNode: ringOuterPivot, layer: 'mechanism' });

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