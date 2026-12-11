// Asset: reaction_control_thruster | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (gimbal + turbopump rotor)
// Features: Gimbaled De Laval bell nozzles, Kapton thermal shield, propellant tank, pressure gauge & stencil decals

export const meta = {
    id: 'reaction_control_thruster',
    name: 'Reaction Control Thruster',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'thruster_gimbal'],
    sceneTags: ['thruster', 'rcs', 'spacecraft', 'orbital', 'aerospace', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'deep_space_slate', 'solar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nozzleCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 4, step: 1 },
        hasThermalShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Quad RCS Pod', values: { colorway: 'orbital_white', accentColor: '', nozzleCount: 4, hasThermalShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Dual Thruster', values: { colorway: 'deep_space_slate', accentColor: '', nozzleCount: 2, hasThermalShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Solar Quad Pod', values: { colorway: 'solar_gold', accentColor: '', nozzleCount: 4, hasThermalShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Burn Active', values: { colorway: 'deep_space_slate', accentColor: '#00E5FF', nozzleCount: 3, hasThermalShield: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stripped Tri-Vernier', values: { colorway: 'orbital_white', accentColor: '#FF9E2C', nozzleCount: 3, hasThermalShield: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_solar_array', 'docking_ring_collar', 'ion_drive_thruster', 'satellite_comm_dish'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'deep_space_slate', 'solar_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nozzleCount = clampInt(options.nozzleCount, 2, 4, 4);
    const hasThermalShield = options.hasThermalShield !== undefined ? Boolean(options.hasThermalShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, nozzleCount, hasThermalShield, nightMode, scale: S });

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
        orbital_white: { hull: '#DDE4EC', frame: '#3A414A', nozzle: '#7C8794', rotor: '#D4A24C', kapton: '#C8963E', base: '#252932', glow: '#00E5FF' },
        deep_space_slate: { hull: '#46505E', frame: '#2B313B', nozzle: '#98A4B2', rotor: '#D4A24C', kapton: '#B87A38', base: '#1E222A', glow: '#FF9E2C' },
        solar_gold: { hull: '#D2A64B', frame: '#353C46', nozzle: '#B8C4D0', rotor: '#E2C06B', kapton: '#E0A838', base: '#242830', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        nozzleCount,
        hasThermalShield,
        baseW: 1.32 * S,
        baseH: 0.16 * S,
        baseD: 0.96 * S,
        housingW: 0.86 * S,
        housingH: 0.56 * S,
        housingD: 0.72 * S,
        housingY: 0.43 * S,
        portY: 0.42 * S,
        rotorX: 0.17 * S,
        rotorY: 0.43 * S,
        rotorZ: 0.39 * S,
        rRotor: 0.11 * S,
        slewY: 0.84 * S,
        trunnionH: 0.21 * S,
        rSlew: 0.245 * S,
        rTank: 0.155 * S,
        rBellThroat: 0.068 * S,
        rBellExit: 0.138 * S,
        bellLen: 0.28 * S,
        rVernierThroat: 0.044 * S,
        rVernierExit: 0.088 * S,
        vernierLen: 0.18 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matHull = makeMat('mat_rcs_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.10, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_rcs_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'metal', weathering: 'subtle'
    });
    const matNozzle = makeMat('mat_rcs_nozzle', 'metal_hardware', {
        color: pal.nozzle, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRotor = makeMat('mat_rcs_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matKapton = makeMat('mat_rcs_kapton', 'cloth_accent', {
        color: pal.kapton, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'carbon_weave'
    });
    const matBase = makeMat('mat_rcs_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_rcs_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rcs_hull) matByName.mat_rcs_hull.color.set(p.hull);
        if (matByName.mat_rcs_frame) matByName.mat_rcs_frame.color.set(p.frame);
        if (matByName.mat_rcs_nozzle) matByName.mat_rcs_nozzle.color.set(p.nozzle);
        if (matByName.mat_rcs_rotor) matByName.mat_rcs_rotor.color.set(p.rotor);
        if (matByName.mat_rcs_kapton) matByName.mat_rcs_kapton.color.set(p.kapton);
        if (matByName.mat_rcs_base) matByName.mat_rcs_base.color.set(p.base);
        if (matByName.mat_rcs_glow) {
            matByName.mat_rcs_glow.color.set(g);
            setDayEmissive(matByName.mat_rcs_glow, g, 0.32);
            setNightEmissive(matByName.mat_rcs_glow, g, 1.55);
        }
    });

    // 1. Primary Base & Hold-Down Hardware
    const baseSlab = markNamedPart(makeMesh(
        'rcs_mount_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, L.smoothness)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const boltGeo = makeRoundedBox(0.062 * S, 0.040 * S, 0.062 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`rcs_mount_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matRotor);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, sz * (L.baseD * 0.39));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const braceGeo = makeRoundedBox(0.18 * S, 0.048 * S, 0.24 * S, 0.012 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const brace = makeMesh(`rcs_umbilical_brace_${sx > 0 ? 'l' : 'r'}`, braceGeo, matFrame);
        brace.position.set(sx * 0.48 * S, L.baseH + 0.018 * S, 0);
        animGroup.add(brace);
    }
    braceGeo.dispose();

    // 2. Main Propellant Manifold Housing & Flanged Feed Ports
    const housing = markNamedPart(makeMesh(
        'rcs_manifold_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.042 * S, 2, L.smoothness)),
        matHull
    ));
    housing.position.set(0, L.housingY, 0);
    animGroup.add(housing);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.145 * S, 0], [0.145 * S, 0.038 * S], [0.112 * S, 0.038 * S],
        [0.112 * S, 0.165 * S], [0.135 * S, 0.165 * S], [0.135 * S, 0.195 * S], [0, 0.195 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`rcs_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.housingW * 0.5 - 0.02 * S), L.portY, 0.06 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 3. Front Telemetry Gauge, Recessed Turbopump Bay & Rear Radiator / Stencil
    const frontBay = markNamedPart(makeMesh(
        'rcs_front_recess_bay',
        makeRecessedPanel(0.32 * S, 0.30 * S, 0.042 * S, 0.028 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' }),
        matFrame
    ));
    frontBay.position.set(L.rotorX, L.rotorY, L.housingD * 0.5 + 0.012 * S);
    animGroup.add(frontBay);

    const matGauge = makeCanvasDecal('mat_rcs_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.9);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.48);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('rcs_pressure_gauge', housing, matGauge, [0.185 * S, 0.185 * S], {
        face: '+z', shape: 'circle', offsetUV: [-0.21 * S, 0.05 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const bezelGeo = new THREE.TorusGeometry(0.098 * S, 0.013 * S, 8, 18);
    const gaugeBezel = makeMesh('rcs_gauge_bezel', bezelGeo, matRotor);
    gaugeBezel.position.set(-0.21 * S, L.housingY + 0.05 * S, L.housingD * 0.5 + 0.006 * S);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const matStencil = makeCanvasDecal('mat_rcs_rear_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1C222C';
        ctx2d.fillRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 52px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RCS-04 // THRUST', w * 0.5, h * 0.56, w - 72);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CAUTION HIGH-PRESSURE N2H4', w * 0.5, h * 0.80, w - 72);
    }, { width: 512, height: 192 });
    mountSurfaceDecal('rcs_rear_stencil', housing, matStencil, [0.46 * S, 0.16 * S], {
        face: '-z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(0.62 * S, 0.028 * S, 0.068 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`rcs_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.10 * S + f * 0.092 * S, -(L.housingD * 0.5 + 0.022 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    // 4. Concentric Turbopump Impeller Rotor (Z-Axis Continuous Spin, Zero Eccentricity)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.rotorX, L.rotorY, L.rotorZ], {
        role: 'turbopump_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 26, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const impellerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rRotor, L.rRotor * 0.74, 0.44), 0.044 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('rcs_turbopump_impeller', impellerGeo, matRotor)));
    impellerGeo.dispose();

    const hubGeo = makeLatheProfile([[0, -0.032 * S], [0.048 * S, -0.032 * S], [0.048 * S, 0.038 * S], [0, 0.038 * S]], 12);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('rcs_turbopump_hub', hubGeo, matFrame));
    hubGeo.dispose();

    // 5. Asymmetric Hero Accents (Strictly Below Slew Plane — Zero Sweep Clip)
    const tankGeo = makeLatheProfile([
        [0, -0.18 * S], [0.095 * S, -0.172 * S], [L.rTank, -0.10 * S],
        [L.rTank, 0.10 * S], [0.095 * S, 0.172 * S], [0, 0.18 * S]
    ], 16);
    const propTank = markNamedPart(makeMesh('rcs_propellant_tank', tankGeo, matKapton));
    propTank.position.set(-0.54 * S, 0.42 * S, -0.22 * S);
    animGroup.add(propTank);
    tankGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rTank + 0.006 * S, 0.012 * S, 8, 18);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const dy of [-0.075 * S, 0.075 * S]) {
        const band = makeMesh(`rcs_tank_band_${dy > 0 ? 'top' : 'bot'}`, bandGeo, matFrame);
        band.position.set(-0.54 * S, 0.42 * S + dy, -0.22 * S);
        animGroup.add(band);
    }
    bandGeo.dispose();

    makeStrutBetween('rcs_tank_strut_top', [-0.40 * S, 0.50 * S, -0.22 * S], [-0.50 * S, 0.50 * S, -0.22 * S], 0.022 * S, matFrame, { embed: 0.025 * S, parent: animGroup });
    makeStrutBetween('rcs_tank_strut_bot', [-0.40 * S, 0.34 * S, -0.22 * S], [-0.50 * S, 0.34 * S, -0.22 * S], 0.022 * S, matFrame, { embed: 0.025 * S, parent: animGroup });

    const feedTubeGeo = makeTaperedTube([
        [-0.54 * S, 0.58 * S, -0.22 * S],
        [-0.52 * S, 0.67 * S, -0.16 * S],
        [-0.41 * S, 0.67 * S, -0.08 * S],
        [-0.36 * S, 0.61 * S, -0.04 * S]
    ], 0.022 * S, 12, 8);
    animGroup.add(makeMesh('rcs_tank_feed_pipe', feedTubeGeo, matRotor));
    feedTubeGeo.dispose();

    const beaconBase = makeMesh('rcs_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]], 10), matFrame);
    beaconBase.position.set(0.32 * S, L.housingY + L.housingH * 0.5 - 0.01 * S, -0.24 * S);
    const beaconDome = markNamedPart(makeMesh('rcs_status_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false));
    beaconDome.position.set(0.32 * S, L.housingY + L.housingH * 0.5 + 0.054 * S, -0.24 * S);
    animGroup.add(beaconBase, beaconDome);

    // 6. Optional Kapton MLI Thermal Shield & Bumper Rails (Structure Knob)
    if (hasThermalShield) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.34 * S, 0.44 * S, 0.012 * S, 1, 2.4));
        const shieldRight = markNamedPart(makeMesh('rcs_thermal_shield_r', shieldGeo, matKapton));
        shieldRight.position.set(L.housingW * 0.5 + 0.024 * S, L.housingY + 0.04 * S, -0.12 * S);
        animGroup.add(shieldRight);
        shieldGeo.dispose();

        const frontBumper = makeMesh('rcs_front_thermal_apron', makeRoundedBox(0.76 * S, 0.085 * S, 0.055 * S, 0.014 * S, 1, 2.4), matKapton);
        frontBumper.position.set(0, L.baseH + 0.05 * S, L.housingD * 0.5 + 0.02 * S);
        animGroup.add(frontBumper);

        const railGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.64 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const rail = makeMesh(`rcs_bumper_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matRotor);
            rail.position.set(sx * (L.baseW * 0.45), L.baseH + 0.14 * S, 0);
            animGroup.add(rail);
            makeStrutBetween(`rcs_bumper_post_${sx > 0 ? 'l' : 'r'}_f`, [sx * (L.baseW * 0.45), L.baseH, 0.24 * S], [sx * (L.baseW * 0.45), L.baseH + 0.14 * S, 0.24 * S], 0.016 * S, matFrame, { embed: 0.018 * S, parent: animGroup });
            makeStrutBetween(`rcs_bumper_post_${sx > 0 ? 'l' : 'r'}_b`, [sx * (L.baseW * 0.45), L.baseH, -0.24 * S], [sx * (L.baseW * 0.45), L.baseH + 0.14 * S, -0.24 * S], 0.016 * S, matFrame, { embed: 0.018 * S, parent: animGroup });
        }
        railGeo.dispose();
    }

    // 7. Slew Pedestal & Rotary Gimbal Turret (`turret_yaw_pivot` -> `barrel_pitch_pivot` -> `core_pivot`)
    const pedestalGeo = makeLatheProfile([
        [0, 0], [0.29 * S, 0], [0.29 * S, 0.05 * S],
        [0.24 * S, 0.13 * S], [0.24 * S, 0.16 * S], [0, 0.16 * S]
    ], 18);
    const pedestal = markNamedPart(makeMesh('rcs_slew_pedestal', pedestalGeo, matFrame));
    pedestal.position.set(0, L.housingY + L.housingH * 0.5 - 0.02 * S, 0);
    animGroup.add(pedestal);
    pedestalGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewRingGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rSlew, -0.02 * S], [L.rSlew + 0.018 * S, 0.02 * S],
        [L.rSlew, 0.06 * S], [0, 0.06 * S]
    ], 18);
    turretYawPivot.add(markNamedPart(makeMesh('rcs_slew_ring', slewRingGeo, matNozzle)));
    slewRingGeo.dispose();

    const yokeBase = makeMesh('rcs_gimbal_yoke_base', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S, 0.062 * S, 0.24 * S, 0.016 * S, 1, 2.4)), matFrame);
    yokeBase.position.set(0, 0.072 * S, 0);
    turretYawPivot.add(yokeBase);

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.22 * S, 0.18 * S, 0.016 * S, 1, 2.4));
    const capGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.032 * S], [0.035 * S, 0.048 * S], [0, 0.048 * S]], 12);
    for (const sx of [-1, 1]) {
        const cheek = makeMesh(`rcs_gimbal_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sx * 0.19 * S, 0.175 * S, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`rcs_trunnion_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matRotor);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * 0.215 * S, L.trunnionH, 0);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionH, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }
    }));

    const chamberCore = markNamedPart(makeMesh(
        'rcs_chamber_core',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.24 * S, 0.032 * S, 2, L.smoothness)),
        matHull
    ));
    barrelPitchPivot.add(chamberCore);

    // Watertight De Laval Main Thruster Bell (+Z)
    const mainBellGeo = makeLatheProfile([
        [0, 0], [L.rBellThroat * 1.25, 0], [L.rBellThroat * 1.25, 0.032 * S],
        [L.rBellThroat * 0.86, 0.065 * S], [L.rBellExit * 0.78, 0.16 * S],
        [L.rBellExit, L.bellLen], [L.rBellExit - 0.015 * S, L.bellLen],
        [L.rBellExit * 0.68, 0.15 * S], [L.rBellThroat * 0.64, 0.068 * S], [0, 0.068 * S]
    ], 18);
    mainBellGeo.rotateX(Math.PI * 0.5);
    const mainBell = markNamedPart(makeMesh('rcs_main_bell', mainBellGeo, matNozzle));
    mainBell.position.set(0, 0, 0.10 * S);
    barrelPitchPivot.add(mainBell);
    mainBellGeo.dispose();

    const mainCollarGeo = new THREE.TorusGeometry(L.rBellThroat * 1.18, 0.016 * S, 8, 16);
    const mainCollar = makeMesh('rcs_main_collar', mainCollarGeo, matFrame);
    mainCollar.position.set(0, 0, 0.125 * S);
    barrelPitchPivot.add(mainCollar);
    mainCollarGeo.dispose();

    // Rear Counterbalance Pressure Dome (-Z)
    const rearDomeGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.065 * S],
        [0.088 * S, 0.125 * S], [0.048 * S, 0.16 * S], [0, 0.168 * S]
    ], 16);
    rearDomeGeo.rotateX(-Math.PI * 0.5);
    const rearDome = markNamedPart(makeMesh('rcs_rear_dome', rearDomeGeo, matFrame));
    rearDome.position.set(0, 0, -0.10 * S);
    barrelPitchPivot.add(rearDome);
    rearDomeGeo.dispose();

    // Energy / Plasma Ignition Core Node
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitchPivot, [0, 0, 0.172 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const plasmaGeo = new THREE.TorusGeometry(L.rBellThroat * 0.58, 0.016 * S, 8, 14);
    corePivot.add(markNamedPart(makeMesh('rcs_plasma_core', plasmaGeo, matGlow, false)));
    plasmaGeo.dispose();

    // Vernier Thruster Bells (Structure Knob: nozzleCount 3..4)
    if (nozzleCount >= 3) {
        const vernierGeo = makeLatheProfile([
            [0, 0], [L.rVernierThroat * 1.25, 0], [L.rVernierThroat * 0.85, 0.045 * S],
            [L.rVernierExit, L.vernierLen], [L.rVernierExit - 0.011 * S, L.vernierLen],
            [L.rVernierThroat * 0.62, 0.05 * S], [0, 0.05 * S]
        ], 14);
        const vCoreGeo = new THREE.TorusGeometry(L.rVernierThroat * 0.55, 0.011 * S, 6, 12);
        for (const sx of [-1, 1]) {
            const vBell = markNamedPart(makeMesh(`rcs_vernier_bell_${sx > 0 ? 'l' : 'r'}`, vernierGeo, matNozzle));
            vBell.rotation.z = -sx * Math.PI * 0.5;
            vBell.position.set(sx * 0.11 * S, 0, 0.01 * S);
            barrelPitchPivot.add(vBell);

            const vCore = makeMesh(`rcs_vernier_glow_${sx > 0 ? 'l' : 'r'}`, vCoreGeo, matGlow, false);
            vCore.rotation.y = Math.PI * 0.5;
            vCore.position.set(sx * 0.165 * S, 0, 0.01 * S);
            barrelPitchPivot.add(vCore);
        }
        if (nozzleCount >= 4) {
            const topBell = markNamedPart(makeMesh('rcs_vernier_bell_top', vernierGeo, matNozzle));
            topBell.position.set(0, 0.095 * S, 0);
            barrelPitchPivot.add(topBell);

            const topCore = makeMesh('rcs_vernier_glow_top', vCoreGeo, matGlow, false);
            topCore.rotation.x = Math.PI * 0.5;
            topCore.position.set(0, 0.15 * S, 0);
            barrelPitchPivot.add(topCore);
        }
        vernierGeo.dispose();
        vCoreGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.housingW * 0.5 + 0.175 * S), L.portY, 0.06 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [+(L.housingW * 0.5 + 0.175 * S), L.portY, 0.06 * S], [0, +Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, 0.10 * S + L.bellLen], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_thruster'] });
    addSocket('thruster_fx', barrelPitchPivot, [0, 0, 0.10 * S + L.bellLen], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider([baseSlab, housing, propTank], { name: 'col_rcs_manifold', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_rcs_gimbal', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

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