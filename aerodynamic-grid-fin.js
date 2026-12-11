// Asset: aerodynamic_grid_fin | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Reusable orbital booster titanium waffle grid fin with harmonic rotary drive,
// articulated fold/deploy hinge, twin telescoping hydraulic actuators, and telemetry bulkhead.

export const meta = {
    id: 'aerodynamic_grid_fin',
    name: 'Aerodynamic Grid Fin',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'aerodynamic_control'],
    sceneTags: ['rocket', 'grid_fin', 'aerodynamic', 'space', 'machinery', 'titanium', 'actuator'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titanium', options: ['orbital_titanium', 'reentry_charred', 'mars_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gridCells: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        deployRatio: { type: 'number', group: 'state', default: 1.0, min: 0.0, max: 1.0, step: 0.25 },
        hasAeroShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Titanium Deployed', values: { colorway: 'orbital_titanium', accentColor: '', gridCells: 4, deployRatio: 1.0, hasAeroShroud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 3x3 Half-Deploy', values: { colorway: 'reentry_charred', accentColor: '', gridCells: 3, deployRatio: 0.5, hasAeroShroud: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 5x5 Mars Ceramic', values: { colorway: 'mars_ceramic', accentColor: '', gridCells: 5, deployRatio: 1.0, hasAeroShroud: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Re-Entry Telemetry', values: { colorway: 'orbital_titanium', accentColor: '#00E5FF', gridCells: 4, deployRatio: 0.25, hasAeroShroud: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stowed Ascent Profile', values: { colorway: 'reentry_charred', accentColor: '#FF9E2C', gridCells: 5, deployRatio: 0.0, hasAeroShroud: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_landing_leg', 'cryo_fuel_umbilical', 'rcs_thruster_pod', 'rocket_gimbal_nozzle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titanium', 'reentry_charred', 'mars_ceramic'], 'orbital_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gridCells = clampInt(options.gridCells, 3, 5, 4);
    const deployRatio = clamp(options.deployRatio, 0.0, 1.0, 1.0);
    const hasAeroShroud = options.hasAeroShroud !== undefined ? Boolean(options.hasAeroShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, gridCells, deployRatio, hasAeroShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_titanium: {
            housing: '#DCE4EC', titanium: '#8E99A6', chrome: '#C8D3DF',
            trim: '#353C46', base: '#252932', glow: '#00E5FF', stripe: '#FF9E2C'
        },
        reentry_charred: {
            housing: '#454C57', titanium: '#5B5652', chrome: '#AAB5C0',
            trim: '#282C33', base: '#1E2228', glow: '#FF9E2C', stripe: '#E05A3A'
        },
        mars_ceramic: {
            housing: '#E6DDD0', titanium: '#9A8C7D', chrome: '#D4A24C',
            trim: '#3C3532', base: '#2B2523', glow: '#FF3B6B', stripe: '#C94A38'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gridCells,
        deployRatio,
        hasAeroShroud,
        baseW: 1.28 * S,
        baseH: 0.16 * S,
        baseD: 0.86 * S,
        housingW: 0.96 * S,
        housingH: 0.92 * S,
        housingD: 0.50 * S,
        housingZ: -0.10 * S,
        axleY: 0.72 * S,
        gearZ: 0.19 * S,
        rGear: 0.25 * S,
        rotorZ: 0.25 * S,
        hingeLocalZ: 0.21 * S,
        finWidth: 0.94 * S,
        finSpan: 1.06 * S,
        finChord: 0.155 * S,
        frameThick: 0.048 * S,
        vaneThick: 0.022 * S,
        foldRad: (1 - deployRatio) * (76 * Math.PI / 180)
    });

    const smooth = roleProfile.smoothness || 2.55;
    const matBase = makeMat('mat_gridfin_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matHousing = makeMat('mat_gridfin_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.26, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_gridfin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.22, hdrMetalness: 0.35, microKind: 'rubber'
    });
    const matTitanium = makeMat('mat_gridfin_titanium', 'metal_hardware', {
        color: pal.titanium, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_gridfin_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_gridfin_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gridfin_base) matByName.mat_gridfin_base.color.set(p.base);
        if (matByName.mat_gridfin_housing) matByName.mat_gridfin_housing.color.set(p.housing);
        if (matByName.mat_gridfin_trim) matByName.mat_gridfin_trim.color.set(p.trim);
        if (matByName.mat_gridfin_titanium) matByName.mat_gridfin_titanium.color.set(p.titanium);
        if (matByName.mat_gridfin_chrome) matByName.mat_gridfin_chrome.color.set(p.chrome);
        if (matByName.mat_gridfin_beacon) {
            matByName.mat_gridfin_beacon.color.set(g);
            setDayEmissive(matByName.mat_gridfin_beacon, g, 0.30);
            setNightEmissive(matByName.mat_gridfin_beacon, g, 1.55);
        }
    });

    // --- 1. Base Plinth & Fuselage Bulkhead Housing ---
    const baseSlab = markNamedPart(makeMesh(
        'gridfin_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, L.housingZ + 0.04 * S);
    animGroup.add(baseSlab);

    const housingCenterY = L.baseH + L.housingH * 0.5 - 0.015 * S;
    const housing = markNamedPart(makeMesh(
        'gridfin_bulkhead_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.042 * S, 2, smooth, 0.94)),
        matHousing
    ));
    housing.position.set(0, housingCenterY, L.housingZ);
    animGroup.add(housing);

    const topCap = makeMesh(
        'gridfin_bulkhead_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.84, 0.075 * S, L.housingD * 0.84, 0.020 * S, 2, smooth)),
        matTrim
    );
    topCap.position.set(0, L.baseH + L.housingH + 0.01 * S, L.housingZ);
    animGroup.add(topCap);

    // Corner anchor bolts & side gusset feet
    const boltGeo = makeRoundedBox(0.058 * S, 0.036 * S, 0.058 * S, 0.010 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`gridfin_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.014 * S, L.housingZ + 0.04 * S + sz * (L.baseD * 0.37));
            animGroup.add(bolt);
        }
        const footBrace = makeMesh(
            `gridfin_side_brace_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.14 * S, 0.16 * S, 0.30 * S, 0.018 * S, 2, smooth),
            matTrim
        );
        footBrace.position.set(sx * (L.housingW * 0.5 + 0.04 * S), L.baseH + 0.065 * S, L.housingZ);
        animGroup.add(footBrace);
    }
    boltGeo.dispose();

    // Rear service recess & thermal radiator fins (back_34 detail)
    const rearBay = makeMesh(
        'gridfin_rear_service_bay',
        makeRecessedPanel(0.66 * S, 0.54 * S, 0.07 * S, 0.055 * S, 0.045 * S, 0.010 * S, { upAxis: '-z' }),
        matTrim
    );
    rearBay.position.set(0, housingCenterY - 0.04 * S, L.housingZ - L.housingD * 0.5 - 0.02 * S);
    animGroup.add(rearBay);

    const heatFinGeo = makeRoundedBox(0.50 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 4; i++) {
        const hFin = makeMesh(`gridfin_rear_radiator_${i + 1}`, heatFinGeo, matTitanium);
        hFin.position.set(0, L.baseH + 0.22 * S + i * 0.11 * S, L.housingZ - L.housingD * 0.5 - 0.048 * S);
        animGroup.add(hFin);
    }
    heatFinGeo.dispose();

    // Twin hydraulic manifold side ports + braided feed hoses
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.145 * S, 0.038 * S],
        [0.105 * S, 0.038 * S], [0.105 * S, 0.15 * S], [0.078 * S, 0.15 * S], [0, 0.15 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`gridfin_hydraulic_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTrim);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.housingW * 0.48), L.axleY - 0.18 * S, L.housingZ);
        animGroup.add(port);

        const hosePts = [
            [sgn * (L.housingW * 0.52), L.axleY - 0.18 * S, L.housingZ - 0.04 * S],
            [sgn * (L.housingW * 0.56), L.axleY - 0.02 * S, L.housingZ - 0.16 * S],
            [sgn * (L.housingW * 0.44), L.axleY + 0.12 * S, L.housingZ - 0.22 * S]
        ];
        const hose = makeMesh(`gridfin_hyd_hose_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hosePts, 0.024 * S, 10, 8), matTrim);
        animGroup.add(hose);
    }
    flangeGeo.dispose();

    // Circular hydraulic pressure dial + telemetry stencil decal
    const dialGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.038 * S], [0.095 * S, 0.046 * S], [0, 0.046 * S]
    ], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBezel = makeMesh('gridfin_gauge_housing', dialGeo, matChrome);
    dialBezel.position.set(-0.32 * S, L.baseH + 0.72 * S, L.housingZ + L.housingD * 0.5 - 0.008 * S);
    animGroup.add(dialBezel);

    const matGauge = makeCanvasDecal('mat_gridfin_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.18);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('gridfin_pressure_gauge', dialBezel, matGauge, [0.172 * S, 0.172 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matStencil = makeCanvasDecal('mat_gridfin_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(8, 8, w - 16, h - 16);
        ctx2d.strokeStyle = pal.stripe;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('GRID FIN // TI-6AL', w * 0.5, h * 0.44, w - 56);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('HYPERSONIC SERVO', w * 0.5, h * 0.76, w - 56);
    }, { width: 512, height: 192 });
    mountSurfaceDecal('gridfin_housing_stencil', housing, matStencil, [0.46 * S, 0.17 * S], {
        face: '+z', offsetUV: [0.0, -0.26 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Top telemetry status beacon (asymmetric focal accent)
    const beaconBase = makeMesh(
        'gridfin_beacon_base',
        makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.042 * S], [0.052 * S, 0.065 * S], [0, 0.065 * S]], 12),
        matTrim
    );
    beaconBase.position.set(0.28 * S, L.baseH + L.housingH + 0.042 * S, L.housingZ);
    const beaconDome = makeMesh('gridfin_status_beacon', new THREE.SphereGeometry(0.058 * S, 12, 10), matGlow, false);
    beaconDome.position.set(0.28 * S, L.baseH + L.housingH + 0.112 * S, L.housingZ);
    animGroup.add(beaconBase, beaconDome);

    // Optional aerodynamic dorsal cowl & side fairing shroud (structure knob)
    if (L.hasAeroShroud) {
        const dorsalCowl = markNamedPart(makeMesh(
            'gridfin_aero_cowl',
            bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.14 * S, 0.44 * S, 0.036 * S, 2, 2.35, 0.82)),
            matHousing
        ));
        dorsalCowl.position.set(-0.08 * S, L.baseH + L.housingH + 0.095 * S, L.housingZ - 0.02 * S);
        animGroup.add(dorsalCowl);

        for (const sgn of [-1, 1]) {
            const sideFairing = makeMesh(
                `gridfin_side_shroud_${sgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.46 * S, 0.34 * S, 0.022 * S, 2, 2.45)),
                matHousing
            );
            sideFairing.position.set(sgn * (L.housingW * 0.5 + 0.022 * S), housingCenterY + 0.06 * S, L.housingZ + 0.02 * S);
            animGroup.add(sideFairing);
        }
    }

    // --- 2. Concentric Harmonic Drive Ring Gear (gear_pivot, 360° Z-spin) ---
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rGear, L.rGear * 0.84, 0.46),
        0.065 * S, 0.009 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('gridfin_harmonic_gear', cogGeo, matChrome)));
    cogGeo.dispose();

    const drumGeo = makeLatheProfile([
        [0, -0.055 * S], [0.165 * S, -0.055 * S], [0.165 * S, 0.055 * S], [0, 0.055 * S]
    ], 16);
    drumGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gridfin_harmonic_hub', drumGeo, matTrim));
    drumGeo.dispose();

    // --- 3. Rotary Steering Yoke (rotor_pivot, ±35° Z-steer) ---
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
        role: 'aero_fin_steer', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-35, 35] }
    }));

    const shaftGeo = makeLatheProfile([
        [0, -0.06 * S], [0.115 * S, -0.06 * S], [0.115 * S, 0.14 * S], [0.092 * S, 0.17 * S], [0, 0.17 * S]
    ], 16);
    shaftGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gridfin_drive_shaft', shaftGeo, matChrome)));
    shaftGeo.dispose();

    const yokeBlock = makeMesh(
        'gridfin_rotary_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.17 * S, 0.14 * S, 0.024 * S, 2, smooth)),
        matTitanium
    );
    yokeBlock.position.set(0, 0, 0.135 * S);
    rotorPivot.add(yokeBlock);

    const statusRingGeo = new THREE.TorusGeometry(0.122 * S, 0.012 * S, 8, 20);
    const statusRing = makeMesh('gridfin_servo_led_ring', statusRingGeo, matGlow, false);
    statusRing.position.set(0, 0, 0.045 * S);
    rotorPivot.add(statusRing);
    statusRingGeo.dispose();

    // Twin hinge clevis ears on yoke
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(
            `gridfin_hinge_ear_${sgn > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.065 * S, 0.12 * S, 0.12 * S, 0.014 * S, 1, 2.5),
            matTrim
        );
        ear.position.set(sgn * 0.18 * S, 0, L.hingeLocalZ - 0.02 * S);
        rotorPivot.add(ear);
    }

    // --- 4. Hinged Aerodynamic Titanium Grid Fin (deploy_pivot -> deploy_offset) ---
    const deployPivot = markNamedPart(mountPivotAtLocal('deploy_pivot', rotorPivot, [0, 0, L.hingeLocalZ], {
        role: 'fin_deploy_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-82, 0] }
    }));
    const deployOffset = makeOffsetGroup(deployPivot, 'deploy_offset', { rot: [-L.foldRad, 0, 0] });

    const hingePinGeo = makeLatheProfile([
        [0, -0.23 * S], [0.032 * S, -0.23 * S], [0.032 * S, 0.23 * S], [0, 0.23 * S]
    ], 12);
    hingePinGeo.rotateZ(Math.PI * 0.5);
    deployOffset.add(makeMesh('gridfin_hinge_pin', hingePinGeo, matChrome));
    hingePinGeo.dispose();

    // Root transition neck connecting hinge pin to outer waffle frame
    const finStartZ = 0.14 * S;
    const finEndZ = finStartZ + L.finSpan;
    const finMidZ = (finStartZ + finEndZ) * 0.5;
    const halfW = L.finWidth * 0.5;

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `gridfin_root_arm_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.16 * S, 0, 0],
            [sgn * (halfW * 0.62), 0, finStartZ + 0.02 * S],
            [0.038 * S, 0.034 * S],
            matTitanium,
            { embed: 0.02 * S, radialSeg: 10, parent: deployOffset }
        );
    }

    // Outer structural titanium perimeter frame (4 spars + 4 reinforced corner gussets)
    const finCollidables = [];
    const rootSpar = markNamedPart(makeMesh(
        'gridfin_frame_root',
        bakeConvexEdgeHighlight(makeRoundedBox(L.finWidth, L.finChord, L.frameThick, 0.012 * S, 2, 2.6)),
        matTitanium
    ));
    rootSpar.position.set(0, 0, finStartZ);
    deployOffset.add(rootSpar);
    finCollidables.push(rootSpar);

    const tipSpar = markNamedPart(makeMesh(
        'gridfin_frame_tip',
        bakeConvexEdgeHighlight(makeRoundedBox(L.finWidth * 0.96, L.finChord * 0.94, L.frameThick, 0.012 * S, 2, 2.6)),
        matTitanium
    ));
    tipSpar.position.set(0, 0, finEndZ);
    deployOffset.add(tipSpar);
    finCollidables.push(tipSpar);

    for (const sgn of [-1, 1]) {
        const sideSpar = markNamedPart(makeMesh(
            `gridfin_frame_side_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.frameThick, L.finChord, L.finSpan + L.frameThick * 0.4, 0.012 * S, 2, 2.6)),
            matTitanium
        ));
        sideSpar.position.set(sgn * (halfW - L.frameThick * 0.45), 0, finMidZ);
        deployOffset.add(sideSpar);
        finCollidables.push(sideSpar);
    }

    const gussetGeo = makeRoundedBox(0.088 * S, L.finChord + 0.014 * S, 0.088 * S, 0.014 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const [tag, zPos] of [['root', finStartZ], ['tip', finEndZ]]) {
            const gusset = makeMesh(`gridfin_corner_gusset_${sx > 0 ? 'l' : 'r'}_${tag}`, gussetGeo, matChrome);
            gusset.position.set(sx * (halfW - L.frameThick * 0.45), 0, zPos);
            deployOffset.add(gusset);
        }
    }
    gussetGeo.dispose();

    // Inner aerodynamic waffle lattice (stepped Y heights eliminate coplanar Z-fighting at intersections)
    const innerSpanZ = L.finSpan - L.frameThick * 0.6;
    const innerSpanX = L.finWidth - L.frameThick * 1.1;
    const longVaneGeo = makeRoundedBox(L.vaneThick, L.finChord - 0.012 * S, innerSpanZ, 0.005 * S, 1, 2.6);
    for (let ix = 1; ix < L.gridCells; ix++) {
        const frac = ix / L.gridCells - 0.5;
        const vane = makeMesh(`gridfin_vane_long_${ix}`, longVaneGeo, matTitanium);
        vane.position.set(frac * innerSpanX, 0, finMidZ);
        deployOffset.add(vane);
    }
    longVaneGeo.dispose();

    const crossVaneGeo = makeRoundedBox(innerSpanX, L.finChord - 0.026 * S, L.vaneThick, 0.005 * S, 1, 2.6);
    for (let iz = 1; iz < L.gridCells; iz++) {
        const frac = iz / L.gridCells;
        const vane = makeMesh(`gridfin_vane_cross_${iz}`, crossVaneGeo, matTitanium);
        vane.position.set(0, 0, finStartZ + frac * L.finSpan);
        deployOffset.add(vane);
    }
    crossVaneGeo.dispose();

    // Leading-edge hypersonic thermal teeth when aero shroud package is enabled
    if (L.hasAeroShroud) {
        const toothGeo = makeBeveledExtrude(
            [[-0.026 * S, 0], [0.026 * S, 0], [0, 0.044 * S]],
            0.024 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
        );
        for (let t = 0; t < L.gridCells; t++) {
            const xPos = ((t + 0.5) / L.gridCells - 0.5) * innerSpanX;
            const tooth = makeMesh(`gridfin_thermal_tooth_${t + 1}`, toothGeo, matChrome);
            tooth.position.set(xPos, L.finChord * 0.45, finEndZ);
            deployOffset.add(tooth);
        }
        toothGeo.dispose();
    }

    // Twin telescoping hydraulic deployment pistons bridging rotary yoke -> fin root spar
    for (const sgn of [-1, 1]) {
        buildTelescopingPiston(
            `gridfin_deploy_piston_${sgn > 0 ? 'l' : 'r'}`,
            rotorPivot,
            [sgn * 0.16 * S, -0.115 * S, 0.04 * S],
            deployOffset,
            [sgn * 0.16 * S, -0.055 * S, finStartZ + 0.04 * S],
            [0.028 * S, 0.017 * S],
            { cylinder: matTrim, rod: matChrome },
            { embed: 0.015 * S, maxStrokeRatio: 1.9 }
        );
    }

    // --- 5. Standard Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, [-(L.housingW * 0.48 + 0.15 * S), L.axleY - 0.18 * S, L.housingZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.48 + 0.15 * S, L.axleY - 0.18 * S, L.housingZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', deployOffset, [0, 0, finEndZ + 0.04 * S], [0, 0, 0], { accepts: ['vfx_trail'] });

    addAutoCollider([baseSlab, housing, topCap], { name: 'col_gridfin_bulkhead', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(finCollidables, { name: 'col_gridfin_lattice', type: 'box', parentNode: deployOffset, layer: 'mechanism' });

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