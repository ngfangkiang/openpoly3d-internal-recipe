// Asset: mech_rocket_nozzle | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// De Laval vectored mech thruster nozzle with spinning turbopump impeller, cam ring & cooling manifold.

export const meta = {
    id: 'mech_rocket_nozzle',
    name: 'Mech Rocket Nozzle',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['mech', 'rocket', 'nozzle', 'thruster', 'engine', 'space', 'sci-fi', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'hazard_foundry', 'vanguard_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        petalCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasCoolingManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Titanium', values: { colorway: 'orbital_titanium', accentColor: '', petalCount: 8, hasCoolingManifold: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 6-Petal Unit', values: { colorway: 'hazard_foundry', accentColor: '', petalCount: 6, hasCoolingManifold: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 12-Petal Thruster', values: { colorway: 'vanguard_cobalt', accentColor: '', petalCount: 12, hasCoolingManifold: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Afterburner Ignition', values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', petalCount: 10, hasCoolingManifold: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stripped Core Bell', values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', petalCount: 8, hasCoolingManifold: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mech_backpack_booster', 'mech_reactor_core', 'orbital_fuel_manifold', 'mech_articulated_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'hazard_foundry', 'vanguard_cobalt'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const petalCount = clampInt(options.petalCount, 6, 12, 8);
    const hasCoolingManifold = options.hasCoolingManifold !== undefined ? Boolean(options.hasCoolingManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, petalCount, hasCoolingManifold, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_titanium: { housing: '#525B68', bell: '#353C46', trim: '#D4A24C', rotor: '#C4D0DC', base: '#252A32', glow: '#00E5FF' },
        hazard_foundry: { housing: '#4A5058', bell: '#2E323A', trim: '#E0922C', rotor: '#D4A24C', base: '#22262C', glow: '#FF9E2C' },
        vanguard_cobalt: { housing: '#2F5FA8', bell: '#333C4A', trim: '#DCE4EC', rotor: '#B8C4D0', base: '#212630', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.26 * S,
        baseH: 0.16 * S,
        baseD: 1.08 * S,
        baseZ: -0.06 * S,
        axleY: 0.72 * S,
        housingW: 0.82 * S,
        housingH: 0.68 * S,
        housingD: 0.56 * S,
        housingZ: -0.24 * S,
        bellStartZ: 0.02 * S,
        bellLen: 0.68 * S,
        exitZ: 0.70 * S,
        throatZ: 0.21 * S,
        camZ: 0.14 * S,
        rThroat: 0.18 * S,
        rCamOuter: 0.315 * S,
        rCamInner: 0.225 * S,
        rExitOuter: 0.435 * S,
        rGauge: 0.088 * S
    });

    const matHousing = makeMat('mat_nozzle_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBell = makeMat('mat_nozzle_bell', 'secondary_trim', {
        color: pal.bell, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matTrim = makeMat('mat_nozzle_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matRotor = makeMat('mat_nozzle_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_nozzle_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_nozzle_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_nozzle_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, Math.PI * 1.85, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.48);
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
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

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nozzle_housing) matByName.mat_nozzle_housing.color.set(p.housing);
        if (matByName.mat_nozzle_bell) matByName.mat_nozzle_bell.color.set(p.bell);
        if (matByName.mat_nozzle_trim) matByName.mat_nozzle_trim.color.set(p.trim);
        if (matByName.mat_nozzle_rotor) matByName.mat_nozzle_rotor.color.set(p.rotor);
        if (matByName.mat_nozzle_base) matByName.mat_nozzle_base.color.set(p.base);
        if (matByName.mat_nozzle_plasma) {
            matByName.mat_nozzle_plasma.color.set(g);
            setDayEmissive(matByName.mat_nozzle_plasma, g, 0.35);
            setNightEmissive(matByName.mat_nozzle_plasma, g, 1.65);
        }
    });

    const smooth = roleProfile.smoothness || 2.45;
    const latheSeg = lodSeg(24, 14);

    // 1. Industrial Mounting Cradle Base
    const baseSlab = markNamedPart(makeMesh(
        'nozzle_cradle_base',
        makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, smooth),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, L.baseZ);
    animGroup.add(baseSlab);

    const boltGeo = makeRoundedBox(0.056 * S, 0.034 * S, 0.056 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`nozzle_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, L.baseZ + sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.44 * S, 0.42 * S, 0.024 * S, 2, 2.4));
    for (const sx of [-1, 1]) {
        const stanchion = markNamedPart(makeMesh(`nozzle_cradle_stanchion_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matBell));
        stanchion.position.set(sx * 0.28 * S, L.baseH + 0.19 * S, L.housingZ);
        animGroup.add(stanchion);
    }
    cradleGeo.dispose();

    // 2. Main Combustion Chamber Housing & Rear Bulkhead
    const housing = markNamedPart(makeMesh(
        'nozzle_combustion_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.045 * S, 2, smooth)),
        matHousing
    ));
    housing.position.set(0, L.axleY, L.housingZ);
    animGroup.add(housing);

    const rearRecess = makeMesh(
        'nozzle_rear_vent_bay',
        makeRecessedPanel(0.56 * S, 0.42 * S, 0.08 * S, 0.055 * S, 0.045 * S, 0.012 * S, { face: '-z' }),
        matBell
    );
    rearRecess.position.set(0, L.axleY, L.housingZ - L.housingD * 0.5 - 0.024 * S);
    animGroup.add(rearRecess);

    const rearLugGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.08 * S, 0.016 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const lug = makeMesh(`nozzle_rear_lug_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rearLugGeo, matTrim);
            lug.position.set(sx * 0.31 * S, L.axleY + sy * 0.23 * S, L.housingZ - L.housingD * 0.5 - 0.026 * S);
            animGroup.add(lug);
        }
    }
    rearLugGeo.dispose();

    // Side Flanged Fuel/Oxidizer Ports
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.036 * S],
        [0.115 * S, 0.036 * S], [0.115 * S, 0.155 * S], [0.145 * S, 0.155 * S],
        [0.145 * S, 0.185 * S], [0, 0.185 * S]
    ], lodSeg(16, 10));
    for (const sx of [-1, 1]) {
        const port = markNamedPart(makeMesh(`nozzle_fuel_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matTrim));
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * (L.housingW * 0.5 - 0.02 * S), L.axleY, L.housingZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Circular Pressure Gauge (Unobstructed upper-left front bezel)
    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.14, 0], [L.rGauge * 1.14, 0.045 * S],
        [L.rGauge * 1.02, 0.062 * S], [0, 0.062 * S]
    ], lodSeg(16, 10));
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('nozzle_pressure_gauge_bezel', gaugeBezelGeo, matTrim);
    gaugeBezel.position.set(-0.29 * S, L.axleY + 0.22 * S, L.housingZ + L.housingD * 0.5 - 0.012 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    mountSurfaceDecal('nozzle_pressure_gauge_dial', gaugeBezel, matGauge, [L.rGauge * 1.82, L.rGauge * 1.82], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Asymmetric Hero Telemetry Beacon & Antenna (Upper-right, aft of rotary sweep)
    const beaconBase = makeMesh(
        'nozzle_beacon_base',
        makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.036 * S], [0.052 * S, 0.056 * S], [0, 0.056 * S]], 12),
        matBell
    );
    beaconBase.position.set(0.28 * S, L.axleY + L.housingH * 0.5 - 0.015 * S, L.housingZ - 0.08 * S);
    const beaconDome = makeMesh('nozzle_status_beacon', new THREE.SphereGeometry(0.054 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.28 * S, L.axleY + L.housingH * 0.5 + 0.052 * S, L.housingZ - 0.08 * S);
    const antennaMast = makeStrutBetween(
        'nozzle_telemetry_antenna',
        [0.36 * S, L.axleY + L.housingH * 0.5 - 0.01 * S, L.housingZ - 0.18 * S],
        [0.40 * S, L.axleY + L.housingH * 0.5 + 0.28 * S, L.housingZ - 0.22 * S],
        [0.016 * S, 0.006 * S],
        matTrim,
        { embed: 0.02 * S, parent: animGroup }
    );
    animGroup.add(beaconBase, beaconDome);

    // 3. Watertight De Laval Rocket Nozzle Bell (+Z Axis)
    const bellProfile = [
        [0, 0],
        [0.31 * S, 0],
        [0.29 * S, 0.08 * S],
        [0.23 * S, 0.16 * S],
        [0.30 * S, 0.30 * S],
        [0.385 * S, 0.48 * S],
        [0.428 * S, 0.63 * S],
        [L.rExitOuter, L.bellLen],
        [0.402 * S, L.bellLen],
        [0.352 * S, 0.49 * S],
        [0.245 * S, 0.30 * S],
        [L.rThroat, 0.16 * S],
        [0, 0.14 * S]
    ];
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellProfile, latheSeg));
    bellGeo.rotateX(Math.PI * 0.5);
    const nozzleBell = markNamedPart(makeMesh('nozzle_de_laval_bell', bellGeo, matBell));
    nozzleBell.position.set(0, L.axleY, L.bellStartZ);
    animGroup.add(nozzleBell);
    bellGeo.dispose();

    const hoopMidGeo = new THREE.TorusGeometry(0.312 * S, 0.024 * S, 8, latheSeg);
    const hoopMid = makeMesh('nozzle_stiffener_ring_mid', hoopMidGeo, matTrim);
    hoopMid.position.set(0, L.axleY, L.bellStartZ + 0.31 * S);
    const hoopExitGeo = new THREE.TorusGeometry(0.398 * S, 0.022 * S, 8, latheSeg);
    const hoopExit = makeMesh('nozzle_stiffener_ring_exit', hoopExitGeo, matHousing);
    hoopExit.position.set(0, L.axleY, L.bellStartZ + 0.51 * S);
    animGroup.add(hoopMid, hoopExit);
    hoopMidGeo.dispose();
    hoopExitGeo.dispose();

    const throatRingGeo = new THREE.TorusGeometry(0.184 * S, 0.018 * S, 8, latheSeg);
    const throatRing = makeMesh('nozzle_plasma_throat_ring', throatRingGeo, matGlow, false);
    throatRing.position.set(0, L.axleY, L.throatZ);
    animGroup.add(throatRing);
    throatRingGeo.dispose();

    // 4. Rotary Turbopump Swirl Impeller (rotor_pivot, centered [0,0,0], aoAxis: 'radial_z')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.throatZ + 0.03 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.06 * S], [0.062 * S, -0.06 * S], [0.065 * S, 0.01 * S],
        [0.042 * S, 0.065 * S], [0, 0.085 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('nozzle_impeller_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const coreCap = makeMesh('nozzle_plasma_core_cap', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
    coreCap.position.set(0, 0, 0.068 * S);
    rotorPivot.add(coreCap);

    const bladeGeo = makeRoundedBox(0.112 * S, 0.036 * S, 0.014 * S, 0.004 * S, 1, 2.5);
    for (let i = 0; i < petalCount; i++) {
        const ang = (i / petalCount) * Math.PI * 2;
        const blade = makeMesh(`nozzle_impeller_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * 0.102 * S, Math.sin(ang) * 0.102 * S, 0);
        blade.rotation.set(0.42, 0, ang);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 5. Rotating Actuator Cam Ring (ring_outer_pivot, centered [0,0,0], aoAxis: 'radial_z')
    const camPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.axleY, L.camZ], {
        role: 'actuator_ring', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const holePts = [];
    const holeSeg = lodSeg(20, 12);
    for (let i = 0; i < holeSeg; i++) {
        const a = (i / holeSeg) * Math.PI * 2;
        holePts.push([Math.cos(a) * L.rCamInner, Math.sin(a) * L.rCamInner]);
    }
    const camGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(petalCount * 2, L.rCamOuter, L.rCamOuter * 0.87, 0.44),
        0.056 * S, 0.008 * S, { axis: 'z', bevelSegments: 1, holes: [holePts] }
    ));
    camPivot.add(markNamedPart(makeMesh('nozzle_actuator_cam_ring', camGeo, matRotor)));
    camGeo.dispose();

    // 6. Thrust-Vectoring Nozzle Petals & Hinge Knuckles
    const petalArcW = (2 * Math.PI * 0.415 * S) / petalCount * 0.78;
    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(petalArcW, 0.036 * S, 0.24 * S, 0.009 * S, 1, 2.5));
    const knuckleGeo = makeRoundedBox(petalArcW * 0.46, 0.048 * S, 0.056 * S, 0.010 * S, 1, 2.4);
    for (let i = 0; i < petalCount; i++) {
        const ang = (i / petalCount) * Math.PI * 2;
        const c = Math.cos(ang);
        const sn = Math.sin(ang);
        const petalHolder = new THREE.Group();
        petalHolder.position.set(c * 0.412 * S, L.axleY + sn * 0.412 * S, L.bellStartZ + 0.56 * S);
        petalHolder.rotation.z = ang - Math.PI * 0.5;
        const petalMesh = makeMesh(`nozzle_vector_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matHousing : matBell);
        petalMesh.rotation.x = -0.22;
        const knuckleMesh = makeMesh(`nozzle_petal_knuckle_${i + 1}`, knuckleGeo, matTrim);
        knuckleMesh.position.set(0, -0.018 * S, -0.08 * S);
        petalHolder.add(petalMesh, knuckleMesh);
        animGroup.add(petalHolder);
    }
    petalGeo.dispose();
    knuckleGeo.dispose();

    // 7. Four Hydraulic Gimbal Struts (Housing -> Mid Stiffener Ring)
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const c = Math.cos(ang);
        const sn = Math.sin(ang);
        makeStrutBetween(
            `nozzle_gimbal_strut_${i + 1}`,
            [c * 0.34 * S, L.axleY + sn * 0.30 * S, L.bellStartZ - 0.01 * S],
            [c * 0.315 * S, L.axleY + sn * 0.315 * S, L.bellStartZ + 0.31 * S],
            [0.024 * S, 0.018 * S],
            matTrim,
            { embed: 0.026 * S, parent: animGroup }
        );
    }

    // 8. Optional Regenerative Cooling Manifold, Dorsal Cowling & Side Turbopump
    if (hasCoolingManifold) {
        const cowl = markNamedPart(makeMesh(
            'nozzle_dorsal_heatshield',
            bakeConvexEdgeHighlight(makeRoundedBox(0.66 * S, 0.14 * S, 0.52 * S, 0.032 * S, 2, 2.4, 0.86)),
            matHousing
        ));
        cowl.position.set(0, L.axleY + L.housingH * 0.5 + 0.045 * S, L.housingZ + 0.02 * S);
        animGroup.add(cowl);

        for (const sx of [-1, 1]) {
            const tubePts = [
                [sx * 0.24 * S, L.axleY + 0.28 * S, L.housingZ + 0.06 * S],
                [sx * 0.34 * S, L.axleY + 0.32 * S, L.bellStartZ + 0.08 * S],
                [sx * 0.35 * S, L.axleY + 0.24 * S, L.bellStartZ + 0.22 * S],
                [sx * 0.31 * S, L.axleY + 0.14 * S, L.bellStartZ + 0.31 * S]
            ];
            const tubeGeo = makeTaperedTube(tubePts, [0.028 * S, 0.026 * S, 0.024 * S, 0.024 * S], 14, 10, { capEnds: true });
            const pipe = markNamedPart(makeMesh(`nozzle_cooling_tube_${sx > 0 ? 'l' : 'r'}`, tubeGeo, matTrim));
            animGroup.add(pipe);
            tubeGeo.dispose();
        }

        const pumpGeo = makeLatheProfile([
            [0, -0.15 * S], [0.095 * S, -0.15 * S], [0.115 * S, -0.11 * S],
            [0.115 * S, 0.11 * S], [0.095 * S, 0.15 * S], [0, 0.15 * S]
        ], 14);
        pumpGeo.rotateX(Math.PI * 0.5);
        const turboPump = markNamedPart(makeMesh('nozzle_side_turbopump', pumpGeo, matBell));
        turboPump.position.set(-0.48 * S, L.axleY - 0.16 * S, L.housingZ + 0.02 * S);
        animGroup.add(turboPump);
        pumpGeo.dispose();

        makeStrutBetween(
            'nozzle_turbopump_bracket',
            [-0.38 * S, L.axleY - 0.16 * S, L.housingZ + 0.02 * S],
            [-0.48 * S, L.axleY - 0.16 * S, L.housingZ + 0.02 * S],
            0.036 * S,
            matTrim,
            { embed: 0.03 * S, parent: animGroup }
        );
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.housingW * 0.5 - 0.165 * S, L.axleY, L.housingZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.165 * S, L.axleY, L.housingZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.axleY, L.exitZ], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(baseSlab, { name: 'col_nozzle_cradle', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([housing, nozzleBell], { name: 'col_nozzle_assembly', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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