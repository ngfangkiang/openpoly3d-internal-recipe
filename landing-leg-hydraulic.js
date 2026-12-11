// Asset: landing_leg_hydraulic | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only

export const meta = {
    id: 'landing_leg_hydraulic',
    name: 'Hydraulic Landing Leg',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hydraulic_actuator'],
    sceneTags: ['space', 'lander', 'hydraulic', 'landing_leg', 'actuator', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_yellow', 'gunmetal_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deployAngle: { type: 'number', group: 'proportion', default: 18, min: 6, max: 32, step: 2 },
        hasAccumulatorPod: { type: 'boolean', group: 'structure', default: true },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Deployed Leg',
            values: { colorway: 'orbital_white', accentColor: '', deployAngle: 18, hasAccumulatorPod: true, hasArmorShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stowed Strut',
            values: { colorway: 'gunmetal_titanium', accentColor: '', deployAngle: 8, hasAccumulatorPod: false, hasArmorShroud: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Wide-Stance Lander',
            values: { colorway: 'hazard_yellow', accentColor: '', deployAngle: 30, hasAccumulatorPod: true, hasArmorShroud: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', deployAngle: 20, hasAccumulatorPod: true, hasArmorShroud: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed Hydraulic Frame',
            values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', deployAngle: 14, hasAccumulatorPod: true, hasArmorShroud: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['lunar_lander_module', 'orbital_docking_clamp', 'cryo_fuel_tank_array', 'rover_suspension_bogie'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        buildTelescopingPiston, inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_yellow', 'gunmetal_titanium'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deployAngle = clamp(options.deployAngle, 6, 32, 18);
    const hasAccumulatorPod = options.hasAccumulatorPod !== undefined ? Boolean(options.hasAccumulatorPod) : true;
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, deployAngle, hasAccumulatorPod, hasArmorShroud, nightMode, scale: S });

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
        orbital_white: { housing: '#DCE4EC', frame: '#3A414A', chrome: '#C8D4E0', gear: '#D4A24C', rubber: '#262B33', glow: '#00E5FF' },
        hazard_yellow: { housing: '#E0A82E', frame: '#323842', chrome: '#C4D0DC', gear: '#B8C4D0', rubber: '#22262E', glow: '#FF9E2C' },
        gunmetal_titanium: { housing: '#525B68', frame: '#2E343E', chrome: '#CFD8E3', gear: '#D4A24C', rubber: '#1F232A', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deployRad = (deployAngle * Math.PI) / 180;
    const L = strictLayout({
        S,
        deployRad,
        bulkW: 0.72 * S,
        bulkH: 0.68 * S,
        bulkD: 0.44 * S,
        bulkY: 1.38 * S,
        bulkZ: -0.24 * S,
        trunnionY: 1.44 * S,
        trunnionZ: -0.04 * S,
        legLen: 1.34 * S,
        rUpperBarrel: 0.115 * S,
        rLowerRod: 0.068 * S,
        rGear: 0.165 * S,
        rFoot: 0.34 * S,
        footH: 0.105 * S,
        rTank: 0.088 * S,
        tankH: 0.44 * S,
        rValve: 0.105 * S
    });

    const matHousing = makeMat('mat_leg_housing', 'primary_surface', {
        color: pal.housing,
        roughness: Math.max(0.42, roleProfile.roughnessLadder.armorOrPaint),
        metalness: 0.16,
        hdrMetalness: 0.36,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_leg_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.50,
        hdrMetalness: 0.82,
        microKind: 'metal'
    });
    const matChrome = makeMat('mat_leg_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.20,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matBrassGear = makeMat('mat_leg_gear', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matValve = makeMat('mat_leg_valve', 'metal_hardware', {
        color: pal.gear,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_leg_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_leg_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_leg_housing) matByName.mat_leg_housing.color.set(p.housing);
        if (matByName.mat_leg_frame) matByName.mat_leg_frame.color.set(p.frame);
        if (matByName.mat_leg_chrome) matByName.mat_leg_chrome.color.set(p.chrome);
        if (matByName.mat_leg_gear) matByName.mat_leg_gear.color.set(p.gear);
        if (matByName.mat_leg_valve) matByName.mat_leg_valve.color.set(p.gear);
        if (matByName.mat_leg_rubber) matByName.mat_leg_rubber.color.set(p.rubber);
        if (matByName.mat_leg_beacon) {
            matByName.mat_leg_beacon.color.set(g);
            setDayEmissive(matByName.mat_leg_beacon, g, 0.28);
            setNightEmissive(matByName.mat_leg_beacon, g, 1.55);
        }
    });

    // ---- 1. Upper Hull Bulkhead & Hydraulic Manifold Assembly ----
    const bulkheadGroup = makeGroup('leg_bulkhead_assembly');
    animGroup.add(bulkheadGroup);

    const bulkCore = markNamedPart(makeMesh(
        'leg_hull_bulkhead',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bulkW, L.bulkH, L.bulkD, 0.036 * S, 2, 2.5)),
        matHousing
    ));
    bulkCore.position.set(0, L.bulkY, L.bulkZ);
    bulkheadGroup.add(bulkCore);

    const rearPlate = markNamedPart(makeMesh(
        'leg_hull_mount_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bulkW + 0.12 * S, L.bulkH + 0.08 * S, 0.07 * S, 0.022 * S, 2, 2.55)),
        matFrame
    ));
    rearPlate.position.set(0, L.bulkY, L.bulkZ - L.bulkD * 0.5 - 0.025 * S);
    bulkheadGroup.add(rearPlate);

    const frontBay = makeMesh(
        'leg_manifold_recess',
        makeRecessedPanel(0.46 * S, 0.24 * S, 0.06 * S, 0.038 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' }),
        matFrame
    );
    frontBay.position.set(0, L.bulkY - 0.16 * S, L.bulkZ + L.bulkD * 0.5 + 0.022 * S);
    bulkheadGroup.add(frontBay);

    const finGeo = makeRoundedBox(0.54 * S, 0.028 * S, 0.075 * S, 0.007 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`leg_rear_cooling_fin_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, L.bulkY - 0.19 * S + i * 0.125 * S, L.bulkZ - L.bulkD * 0.5 - 0.075 * S);
        bulkheadGroup.add(fin);
    }
    finGeo.dispose();

    const mountBoltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.032 * S], [0, 0.032 * S]], 6);
    mountBoltGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const bolt = makeMesh(`leg_hull_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, mountBoltGeo, matChrome);
            bolt.position.set(sx * (L.bulkW * 0.5 + 0.015 * S), L.bulkY + sy * (L.bulkH * 0.42), L.bulkZ - L.bulkD * 0.5 - 0.062 * S);
            bulkheadGroup.add(bolt);
        }
    }
    mountBoltGeo.dispose();

    // Hydraulic feed ports (port_a / port_b) on left/right of bulkhead
    const portGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.034 * S],
        [0.068 * S, 0.034 * S], [0.068 * S, 0.125 * S], [0, 0.125 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`leg_hydraulic_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matFrame);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.bulkW * 0.5 - 0.015 * S), L.bulkY - 0.16 * S, L.bulkZ - 0.02 * S);
        bulkheadGroup.add(portMesh);
    }
    portGeo.dispose();

    // Upper Trunnion Yoke Ears & Axle Pin
    const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.24 * S, 0.26 * S, 0.02 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`leg_trunnion_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matFrame);
        ear.position.set(sgn * 0.165 * S, L.trunnionY, L.trunnionZ - 0.06 * S);
        bulkheadGroup.add(ear);
    }
    earGeo.dispose();

    const pinGeo = makeLatheProfile([[0, -0.24 * S], [0.052 * S, -0.24 * S], [0.052 * S, 0.24 * S], [0, 0.24 * S]], lodSeg(12, 8));
    pinGeo.rotateZ(Math.PI * 0.5);
    const trunnionPin = makeMesh('leg_trunnion_pin', pinGeo, matChrome);
    trunnionPin.position.set(0, L.trunnionY, L.trunnionZ);
    bulkheadGroup.add(trunnionPin);
    pinGeo.dispose();

    // Lower bulkhead clevis brackets for twin telescoping actuators
    const clevisGeo = makeRoundedBox(0.09 * S, 0.13 * S, 0.14 * S, 0.016 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const clevis = makeMesh(`leg_bulkhead_clevis_${sgn > 0 ? 'l' : 'r'}`, clevisGeo, matFrame);
        clevis.position.set(sgn * 0.25 * S, L.bulkY - 0.26 * S, L.bulkZ + L.bulkD * 0.5 + 0.02 * S);
        bulkheadGroup.add(clevis);
    }
    clevisGeo.dispose();

    // ---- 2. Rotary Deployment Drive Gear (Mandatory rotary_mechanism pivot) ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-0.20 * S, L.bulkY + 0.14 * S, L.bulkZ + L.bulkD * 0.5 + 0.06 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46),
        0.065 * S,
        0.009 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('leg_drive_gear', cogGeo, matBrassGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.058 * S, -0.055 * S], [0.058 * S, 0.055 * S], [0, 0.055 * S]], lodSeg(12, 8));
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('leg_drive_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    const gearShaftGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.08 * S], [0, 0.08 * S]], 10);
    gearShaftGeo.rotateX(Math.PI * 0.5);
    const gearShaft = makeMesh('leg_drive_gear_collar', gearShaftGeo, matFrame);
    gearShaft.position.set(-0.20 * S, L.bulkY + 0.14 * S, L.bulkZ + L.bulkD * 0.5 - 0.015 * S);
    bulkheadGroup.add(gearShaft);
    gearShaftGeo.dispose();

    // ---- 3. Hero Asymmetry: Right Status Beacon Mast & Telemetry Nameplate ----
    const beaconBase = makeMesh(
        'leg_beacon_base',
        makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.04 * S], [0.048 * S, 0.065 * S], [0, 0.065 * S]], 10),
        matFrame
    );
    beaconBase.position.set(-0.24 * S, L.bulkY + L.bulkH * 0.5 - 0.01 * S, L.bulkZ - 0.04 * S);
    const beaconDome = markNamedPart(makeMesh('leg_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false));
    beaconDome.position.set(-0.24 * S, L.bulkY + L.bulkH * 0.5 + 0.062 * S, L.bulkZ - 0.04 * S);
    bulkheadGroup.add(beaconBase, beaconDome);

    const matStencil = makeCanvasDecal('mat_leg_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0A82E';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 42, 0);
            ctx2d.lineTo(i * 42 + 20, 0);
            ctx2d.lineTo(i * 42 - 10, 36);
            ctx2d.lineTo(i * 42 - 30, 36);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6EDF5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('HYD-04', 24, 118, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('4200 PSI MAX', 24, 174, w - 48);
    }, { width: 256, height: 224, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('leg_bulkhead_stencil', bulkCore, matStencil, [0.28 * S, 0.22 * S], {
        face: '-x',
        offsetUV: [0, 0.08 * S],
        surfaceOffset: 0.005 * S,
        parent: bulkheadGroup
    });

    // ---- 4. Optional Left Hydraulic Accumulator Pod + Pressure Gauge + Valve Wheel ----
    if (hasAccumulatorPod) {
        const tankX = L.bulkW * 0.5 + L.rTank + 0.045 * S;
        const tankZ = L.bulkZ + 0.02 * S;
        const tankGeo = makeLatheProfile([
            [0, -L.tankH * 0.5],
            [L.rTank * 0.72, -L.tankH * 0.48],
            [L.rTank, -L.tankH * 0.36],
            [L.rTank, L.tankH * 0.36],
            [L.rTank * 0.72, L.tankH * 0.48],
            [0, L.tankH * 0.5]
        ], lodSeg(14, 10));
        const tankMesh = markNamedPart(makeMesh('leg_accumulator_tank', tankGeo, matHousing));
        tankMesh.position.set(tankX, L.bulkY + 0.04 * S, tankZ);
        bulkheadGroup.add(tankMesh);
        tankGeo.dispose();

        const strapGeo = makeRoundedBox(0.18 * S, 0.042 * S, 0.16 * S, 0.010 * S, 1, 2.5);
        for (const sy of [-0.11, 0.11]) {
            const strap = makeMesh(`leg_tank_strap_${sy > 0 ? 'top' : 'bot'}`, strapGeo, matFrame);
            strap.position.set(L.bulkW * 0.5 + 0.06 * S, L.bulkY + 0.04 * S + sy * S, tankZ);
            bulkheadGroup.add(strap);
        }
        strapGeo.dispose();

        const hoseGeo = makeTaperedTube([
            [tankX, L.bulkY - L.tankH * 0.44 + 0.04 * S, tankZ],
            [tankX + 0.03 * S, L.bulkY - 0.24 * S, tankZ + 0.05 * S],
            [L.bulkW * 0.5 + 0.04 * S, L.bulkY - 0.18 * S, L.bulkZ + 0.06 * S],
            [L.bulkW * 0.5 - 0.02 * S, L.bulkY - 0.16 * S, L.bulkZ + 0.02 * S]
        ], 0.022 * S, lodSeg(14, 10), 8);
        bulkheadGroup.add(makeMesh('leg_accumulator_hose', hoseGeo, matRubber));
        hoseGeo.dispose();

        // Circular Pressure Gauge Dial on front of accumulator housing
        const gaugeHousing = makeMesh(
            'leg_gauge_housing',
            makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.042 * S], [0, 0.042 * S]], 14),
            matFrame
        );
        gaugeHousing.rotation.x = Math.PI * 0.5;
        gaugeHousing.position.set(0.20 * S, L.bulkY + 0.15 * S, L.bulkZ + L.bulkD * 0.5 - 0.005 * S);
        bulkheadGroup.add(gaugeHousing);

        const matGauge = makeCanvasDecal('mat_leg_pressure_gauge', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141920';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 12;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#FF9E2C';
            ctx2d.lineWidth = 14;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, -Math.PI * 0.25, Math.PI * 0.20);
            ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.76, h * 0.30);
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.2 });
        mountSurfaceDecal('leg_pressure_dial', gaugeHousing, matGauge, [0.125 * S, 0.125 * S], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0045 * S,
            parent: bulkheadGroup
        });

        // Manual Pressure Relief Valve Handwheel (rotor_pivot, Y-axis)
        const valveStem = makeMesh(
            'leg_valve_stem',
            makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.09 * S], [0, 0.09 * S]], 10),
            matFrame
        );
        valveStem.position.set(0.18 * S, L.bulkY + L.bulkH * 0.5 - 0.015 * S, L.bulkZ - 0.02 * S);
        bulkheadGroup.add(valveStem);

        const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0.18 * S, L.bulkY + L.bulkH * 0.5 + 0.08 * S, L.bulkZ - 0.02 * S], {
            role: 'valve_wheel',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] }
        }));
        const rimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 8, 16);
        rimGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('leg_valve_rim', rimGeo, matValve));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValve * 1.9, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('leg_valve_spoke_1', spokeGeo, matFrame);
        const sp2 = makeMesh('leg_valve_spoke_2', spokeGeo, matFrame);
        sp2.rotation.y = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // ---- 5. Articulated Hydraulic Leg Strut Assembly ----
    const legDeployPivot = markNamedPart(mountPivotAtLocal('leg_deploy_pivot', animGroup, [0, L.trunnionY, L.trunnionZ], {
        role: 'leg_deploy',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-40, 18] }
    }));
    const legDeployOffset = makeOffsetGroup(legDeployPivot, 'leg_deploy_offset', { rot: [-L.deployRad, 0, 0] });

    const upperHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.22 * S, 0.03 * S, 2, 2.5));
    const upperHead = markNamedPart(makeMesh('leg_trunnion_head', upperHeadGeo, matFrame));
    upperHead.position.set(0, -0.02 * S, 0);
    legDeployOffset.add(upperHead);
    upperHeadGeo.dispose();

    const upperBarrelLen = L.legLen * 0.56;
    const upperBarrelGeo = makeLatheProfile([
        [0, 0],
        [L.rUpperBarrel * 0.92, 0],
        [L.rUpperBarrel * 1.08, -0.04 * S],
        [L.rUpperBarrel * 1.08, -0.10 * S],
        [L.rUpperBarrel, -0.12 * S],
        [L.rUpperBarrel, -upperBarrelLen + 0.08 * S],
        [L.rUpperBarrel * 1.15, -upperBarrelLen + 0.06 * S],
        [L.rUpperBarrel * 1.15, -upperBarrelLen],
        [0, -upperBarrelLen]
    ], lodSeg(16, 12));
    const upperBarrel = markNamedPart(makeMesh('leg_oleo_barrel', upperBarrelGeo, matHousing));
    upperBarrel.position.set(0, -0.08 * S, 0);
    legDeployOffset.add(upperBarrel);
    upperBarrelGeo.dispose();

    const wiperGeo = makeLatheProfile([
        [0, 0], [L.rLowerRod * 1.38, 0], [L.rLowerRod * 1.44, -0.025 * S],
        [L.rLowerRod * 1.25, -0.075 * S], [0, -0.075 * S]
    ], lodSeg(14, 10));
    const wiperSeal = makeMesh('leg_wiper_seal', wiperGeo, matRubber);
    wiperSeal.position.set(0, -0.08 * S - upperBarrelLen + 0.01 * S, 0);
    legDeployOffset.add(wiperSeal);
    wiperGeo.dispose();

    // Mid-Strut Actuator Clevis Collar
    const midCollarY = -L.legLen * 0.54;
    const midCollar = markNamedPart(makeMesh(
        'leg_mid_clevis_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.14 * S, 0.25 * S, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    midCollar.position.set(0, midCollarY, -0.015 * S);
    legDeployOffset.add(midCollar);

    // Lower Chrome Telescoping Piston Rod
    const lowerRodTopY = -0.08 * S - upperBarrelLen + 0.03 * S;
    const lowerRodLen = L.legLen + lowerRodTopY;
    const lowerRodGeo = makeLatheProfile([
        [0, 0],
        [L.rLowerRod, 0],
        [L.rLowerRod, -lowerRodLen + 0.12 * S],
        [L.rLowerRod * 1.28, -lowerRodLen + 0.10 * S],
        [L.rLowerRod * 1.28, -lowerRodLen],
        [0, -lowerRodLen]
    ], lodSeg(16, 12));
    const lowerRod = markNamedPart(makeMesh('leg_piston_rod', lowerRodGeo, matChrome));
    lowerRod.position.set(0, lowerRodTopY, 0);
    legDeployOffset.add(lowerRod);
    lowerRodGeo.dispose();

    // Front Scissor Torque Links (anti-rotation linkage between barrel and lower rod)
    const linkTopPt = [0, midCollarY - 0.04 * S, 0.11 * S];
    const linkKneePt = [0, -L.legLen * 0.74, 0.24 * S];
    const linkBotPt = [0, -L.legLen + 0.11 * S, 0.08 * S];
    makeStrutBetween('leg_torque_link_upper', linkTopPt, linkKneePt, [0.026 * S, 0.022 * S], matChrome, { embed: 0.018 * S, parent: legDeployOffset });
    makeStrutBetween('leg_torque_link_lower', linkKneePt, linkBotPt, [0.022 * S, 0.026 * S], matChrome, { embed: 0.018 * S, parent: legDeployOffset });

    const kneePinGeo = makeLatheProfile([[0, -0.048 * S], [0.032 * S, -0.048 * S], [0.032 * S, 0.048 * S], [0, 0.048 * S]], 10);
    kneePinGeo.rotateZ(Math.PI * 0.5);
    const kneePin = makeMesh('leg_torque_link_pin', kneePinGeo, matBrassGear);
    kneePin.position.set(linkKneePt[0], linkKneePt[1], linkKneePt[2]);
    legDeployOffset.add(kneePin);
    kneePinGeo.dispose();

    // Optional Outer Thermal / Micrometeoroid Armor Shroud
    if (hasArmorShroud) {
        const shroudPts = [
            [-0.145 * S, 0.24 * S],
            [0.145 * S, 0.24 * S],
            [0.175 * S, 0.06 * S],
            [0.135 * S, -0.24 * S],
            [-0.135 * S, -0.24 * S],
            [-0.175 * S, 0.06 * S]
        ];
        const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, 0.055 * S, 0.014 * S, { axis: 'z', bevelSegments: 2 }));
        const shroudMesh = markNamedPart(makeMesh('leg_armor_shroud', shroudGeo, matHousing));
        shroudMesh.position.set(0, -L.legLen * 0.30, L.rUpperBarrel + 0.035 * S);
        legDeployOffset.add(shroudMesh);
        shroudGeo.dispose();

        const bracketGeo = makeRoundedBox(0.22 * S, 0.045 * S, 0.09 * S, 0.008 * S, 1, 2.5);
        for (const by of [-L.legLen * 0.16, -L.legLen * 0.44]) {
            const br = makeMesh(`leg_shroud_bracket_${by > -L.legLen * 0.3 ? 'top' : 'bot'}`, bracketGeo, matFrame);
            br.position.set(0, by, L.rUpperBarrel * 0.88);
            legDeployOffset.add(br);
        }
        bracketGeo.dispose();

        const ledStrip = makeMesh('leg_lock_indicator_strip', makeRoundedBox(0.14 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(0, -L.legLen * 0.17, L.rUpperBarrel + 0.068 * S);
        legDeployOffset.add(ledStrip);

        const matShroudMark = makeCanvasDecal('mat_leg_shroud_mark', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#252B34';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#E0A82E';
            ctx2d.fillRect(0, 0, w, 34);
            ctx2d.fillRect(0, h - 34, w, 34);
            ctx2d.fillStyle = '#F2F6FA';
            ctx2d.font = 'bold 52px sans-serif';
            ctx2d.fillText('L-01', 56, 118, w - 64);
        }, { width: 256, height: 192 });
        mountSurfaceDecal('leg_shroud_decal', shroudMesh, matShroudMark, [0.18 * S, 0.13 * S], {
            face: '+z',
            offsetUV: [0, -0.06 * S],
            surfaceOffset: 0.005 * S,
            parent: legDeployOffset
        });
    }

    // ---- 6. Twin Coupled Telescoping Hydraulic Actuators (look_at_pair) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `leg_hyd_actuator_${tag}`,
            animGroup,
            [sgn * 0.25 * S, L.bulkY - 0.26 * S, L.bulkZ + L.bulkD * 0.5 + 0.06 * S],
            legDeployOffset,
            [sgn * 0.16 * S, midCollarY, -0.05 * S],
            [0.044 * S, 0.026 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.022 * S, maxStrokeRatio: 0.48 }
        );
    }

    // ---- 7. Articulated Ankle Gimbal & Octagonal Landing Footpad ----
    const footGimbalPivot = markNamedPart(mountPivotAtLocal('foot_gimbal_pivot', legDeployOffset, [0, -L.legLen, 0], {
        role: 'ankle_gimbal',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-24, 24], z: [-18, 18] }
    }));
    const footGimbalOffset = makeOffsetGroup(footGimbalPivot, 'foot_gimbal_offset', { rot: [L.deployRad, 0, 0] });

    const ballJoint = makeMesh('leg_ankle_ball', new THREE.SphereGeometry(0.088 * S, lodSeg(14, 10), lodSeg(10, 8)), matChrome);
    ballJoint.position.set(0, 0, 0);
    footGimbalOffset.add(ballJoint);

    const gimbalCupGeo = makeLatheProfile([
        [0, -0.075 * S],
        [0.145 * S, -0.075 * S],
        [0.145 * S, -0.015 * S],
        [0.118 * S, 0.032 * S],
        [0, 0.032 * S]
    ], lodSeg(14, 10));
    const gimbalCup = markNamedPart(makeMesh('leg_gimbal_cup', gimbalCupGeo, matFrame));
    gimbalCup.position.set(0, -0.01 * S, 0);
    footGimbalOffset.add(gimbalCup);
    gimbalCupGeo.dispose();

    // Octagonal beveled footpad chassis
    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(ang) * L.rFoot, Math.sin(ang) * L.rFoot]);
    }
    const footChassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.footH, 0.018 * S, { axis: 'y', bevelSegments: 2 }));
    const footChassis = markNamedPart(makeMesh('leg_footpad_chassis', footChassisGeo, matHousing));
    footChassis.position.set(0, -0.075 * S - L.footH * 0.5, 0);
    footGimbalOffset.add(footChassis);
    footChassisGeo.dispose();

    // Rubberized anti-slip underside sole (stepped inset to prevent coplanar Z-fighting)
    const solePts = octPts.map(([px, pz]) => [px * 0.94, pz * 0.94]);
    const footSoleGeo = makeBeveledExtrude(solePts, 0.038 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 });
    const footSole = markNamedPart(makeMesh('leg_footpad_sole', footSoleGeo, matRubber));
    footSole.position.set(0, -0.075 * S - L.footH - 0.014 * S, 0);
    footGimbalOffset.add(footSole);
    footSoleGeo.dispose();

    // 4 Radial Crush-Core Bumper Ribs + Corner Leveling Bolts
    const ribGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.18 * S, 0.012 * S, 1, 2.5);
    const cleatGeo = makeRoundedBox(0.072 * S, 0.032 * S, 0.072 * S, 0.010 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const rib = makeMesh(`leg_foot_rib_${i + 1}`, ribGeo, matFrame);
        rib.position.set(Math.sin(ang) * 0.19 * S, -0.065 * S, Math.cos(ang) * 0.19 * S);
        rib.rotation.y = ang;
        footGimbalOffset.add(rib);

        const cleat = makeMesh(`leg_foot_cleat_${i + 1}`, cleatGeo, matBrassGear);
        cleat.position.set(Math.sin(ang) * 0.28 * S, -0.078 * S, Math.cos(ang) * 0.28 * S);
        cleat.rotation.y = ang;
        footGimbalOffset.add(cleat);
    }
    ribGeo.dispose();
    cleatGeo.dispose();

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.bulkW * 0.5 - 0.11 * S, L.bulkY - 0.16 * S, L.bulkZ - 0.02 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bulkW * 0.5 + 0.11 * S, L.bulkY - 0.16 * S, L.bulkZ - 0.02 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(bulkheadGroup, { name: 'col_leg_bulkhead', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(legDeployOffset, { name: 'col_leg_strut', type: 'capsule', axis: 'y', parentNode: legDeployOffset, layer: 'mechanism' });
    addAutoCollider(footGimbalOffset, { name: 'col_leg_footpad', type: 'box', parentNode: footGimbalOffset, layer: 'mechanism' });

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