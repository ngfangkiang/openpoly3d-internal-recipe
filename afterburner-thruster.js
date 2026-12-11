// Asset: afterburner_thruster | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'afterburner_thruster',
    name: 'Afterburner Thruster',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['thruster', 'afterburner', 'turbine', 'jet_engine', 'space', 'propulsion', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aerospace_titanium', options: ['aerospace_titanium', 'orbital_white', 'stealth_carbon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 10, min: 6, max: 14, step: 2 },
        nozzleExpansion: { type: 'number', group: 'proportion', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasCoolingManifold: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Aerospace Titanium',
            values: { colorway: 'aerospace_titanium', accentColor: '', bladeCount: 10, nozzleExpansion: 0.35, hasCoolingManifold: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stealth Core',
            values: { colorway: 'stealth_carbon', accentColor: '', bladeCount: 6, nozzleExpansion: 0.1, hasCoolingManifold: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Orbital Booster',
            values: { colorway: 'orbital_white', accentColor: '', bladeCount: 14, nozzleExpansion: 0.85, hasCoolingManifold: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Full Afterburner Ignition',
            values: { colorway: 'aerospace_titanium', accentColor: '#00E5FF', bladeCount: 10, nozzleExpansion: 0.75, hasCoolingManifold: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Test Rig',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', bladeCount: 12, nozzleExpansion: 0.55, hasCoolingManifold: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cryo_fuel_tank', 'orbital_radar_array', 'launch_gantry_crane', 'ion_reactor_core'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aerospace_titanium', 'orbital_white', 'stealth_carbon'], 'aerospace_titanium');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 6, 14, 10);
    const nozzleExpansion = clamp(options.nozzleExpansion, 0.0, 1.0, 0.35);
    const hasCoolingManifold = options.hasCoolingManifold !== undefined ? Boolean(options.hasCoolingManifold) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, nozzleExpansion, hasCoolingManifold, nightMode, scale: S });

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
        aerospace_titanium: { casing: '#8A96A6', trim: '#38404B', hardware: '#C8D2DC', nozzle: '#5C5460', base: '#262A32', glow: '#FF9E2C' },
        orbital_white: { casing: '#DCE4EC', trim: '#3E4958', hardware: '#D4A24C', nozzle: '#4E5664', base: '#282E36', glow: '#00E5FF' },
        stealth_carbon: { casing: '#3B424D', trim: '#232830', hardware: '#9AA6B4', nozzle: '#4A434C', base: '#1E2228', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.aerospace_titanium;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.26 * S,
        baseH: 0.16 * S,
        baseD: 1.18 * S,
        axisY: 0.78 * S,
        rIntake: 0.42 * S,
        rCore: 0.44 * S,
        rNozzle: 0.36 * S,
        rSpinner: 0.115 * S,
        rHub: 0.145 * S,
        rPipe: 0.042 * S,
        fanZ: 0.40 * S,
        flameZ: -0.46 * S,
        nozzleCollarZ: -0.56 * S,
        petalLen: 0.38 * S,
        exhaustTipZ: -0.94 * S,
        portX: 0.56 * S,
        portY: 0.78 * S,
        portZ: 0.04 * S
    });

    const matCasing = makeMat('mat_thruster_casing', 'primary_surface', {
        color: pal.casing, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_thruster_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.20, hdrMetalness: 0.42,
        microKind: 'carbon_weave'
    });
    const matHardware = makeMat('mat_thruster_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_thruster_rotor', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matNozzle = makeMat('mat_thruster_nozzle', 'metal_hardware', {
        color: pal.nozzle, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBase = makeMat('mat_thruster_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matGlow = makeMat('mat_thruster_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_z',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aerospace_titanium;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_thruster_casing) matByName.mat_thruster_casing.color.set(p.casing);
        if (matByName.mat_thruster_trim) matByName.mat_thruster_trim.color.set(p.trim);
        if (matByName.mat_thruster_hardware) matByName.mat_thruster_hardware.color.set(p.hardware);
        if (matByName.mat_thruster_rotor) matByName.mat_thruster_rotor.color.set(p.hardware);
        if (matByName.mat_thruster_nozzle) matByName.mat_thruster_nozzle.color.set(p.nozzle);
        if (matByName.mat_thruster_base) matByName.mat_thruster_base.color.set(p.base);
        if (matByName.mat_thruster_core_glow) {
            matByName.mat_thruster_core_glow.color.set(g);
            setDayEmissive(matByName.mat_thruster_core_glow, g, 0.32);
            setNightEmissive(matByName.mat_thruster_core_glow, g, 1.65);
        }
    });

    // ---- 1. Test-Stand Plinth & Heavy Structural Cradle ----
    const standNodes = [];
    const basePlinth = markNamedPart(makeMesh('thruster_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, -0.04 * S);
    animGroup.add(basePlinth);
    standNodes.push(basePlinth);

    const deckPlate = makeMesh('thruster_deck_plate', makeRoundedBox(L.baseW - 0.14 * S, 0.032 * S, L.baseD - 0.14 * S, 0.012 * S, 1, 2.5), matTrim);
    deckPlate.position.set(0, L.baseH + 0.012 * S, -0.04 * S);
    animGroup.add(deckPlate);
    standNodes.push(deckPlate);

    const boltGeo = makeRoundedBox(0.062 * S, 0.038 * S, 0.062 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`thruster_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.016 * S, -0.04 * S + sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const cradleSaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.18 * S, 0.16 * S, 0.025 * S, 2, 2.5));
    for (const [idx, zPos] of [0.24 * S, -0.28 * S].entries()) {
        const saddle = markNamedPart(makeMesh(`thruster_cradle_saddle_${idx + 1}`, cradleSaddleGeo, matTrim));
        saddle.position.set(0, L.axisY - L.rCore + 0.03 * S, zPos);
        animGroup.add(saddle);
        standNodes.push(saddle);
        for (const sx of [-1, 1]) {
            const strut = makeStrutBetween(
                `thruster_cradle_strut_${idx + 1}_${sx > 0 ? 'l' : 'r'}`,
                [sx * 0.42 * S, L.baseH, zPos + (idx === 0 ? 0.08 * S : -0.08 * S)],
                [sx * 0.26 * S, L.axisY - L.rCore + 0.06 * S, zPos],
                [0.042 * S, 0.036 * S],
                matTrim,
                { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
            );
            standNodes.push(strut);
        }
    }
    cradleSaddleGeo.dispose();

    // ---- 2. Main Double-Walled Aerospace Nacelle & Bulkhead ----
    const nacelleNodes = [];
    const nacelleGeo = makeLatheProfile([
        [L.rIntake * 0.88, 0.62 * S],
        [L.rIntake * 0.99, 0.56 * S],
        [L.rCore * 1.03, 0.28 * S],
        [L.rCore * 1.01, -0.22 * S],
        [L.rCore * 0.95, -0.52 * S],
        [L.rNozzle * 0.96, -0.57 * S],
        [L.rNozzle * 0.78, -0.57 * S],
        [L.rCore * 0.76, -0.44 * S],
        [L.rCore * 0.76, 0.34 * S],
        [L.rIntake * 0.78, 0.56 * S],
        [L.rIntake * 0.84, 0.62 * S],
        [L.rIntake * 0.88, 0.62 * S]
    ], 22);
    nacelleGeo.rotateX(Math.PI * 0.5);
    const nacelleMesh = markNamedPart(makeMesh('thruster_nacelle_shell', bakeConvexEdgeHighlight(nacelleGeo), matCasing));
    nacelleMesh.position.set(0, L.axisY, 0);
    animGroup.add(nacelleMesh);
    nacelleNodes.push(nacelleMesh);
    nacelleGeo.dispose();

    const lipGeo = makeLatheProfile([
        [L.rIntake * 0.79, 0.58 * S],
        [L.rIntake * 0.88, 0.65 * S],
        [L.rIntake * 0.97, 0.63 * S],
        [L.rIntake * 1.01, 0.56 * S],
        [L.rIntake * 0.94, 0.53 * S],
        [L.rIntake * 0.79, 0.54 * S],
        [L.rIntake * 0.79, 0.58 * S]
    ], 22);
    lipGeo.rotateX(Math.PI * 0.5);
    const intakeLip = markNamedPart(makeMesh('thruster_intake_lip', lipGeo, matHardware));
    intakeLip.position.set(0, L.axisY, 0);
    animGroup.add(intakeLip);
    nacelleNodes.push(intakeLip);
    lipGeo.dispose();

    const bulkheadGeo = makeLatheProfile([
        [0, -0.28 * S],
        [L.rCore * 0.80, -0.28 * S],
        [L.rCore * 0.80, 0.24 * S],
        [0, 0.24 * S]
    ], 16);
    bulkheadGeo.rotateX(Math.PI * 0.5);
    const bulkhead = makeMesh('thruster_core_bulkhead', bulkheadGeo, matTrim);
    bulkhead.position.set(0, L.axisY, 0);
    animGroup.add(bulkhead);
    bulkheadGeo.dispose();

    const ribGeo = makeLatheProfile([
        [L.rCore * 0.99, -0.045 * S],
        [L.rCore * 1.07, -0.032 * S],
        [L.rCore * 1.07, 0.032 * S],
        [L.rCore * 0.99, 0.045 * S],
        [L.rCore * 0.99, -0.045 * S]
    ], 22);
    ribGeo.rotateX(Math.PI * 0.5);
    for (const [idx, zRib] of [0.30 * S, -0.02 * S, -0.34 * S].entries()) {
        const rib = makeMesh(`thruster_hull_rib_${idx + 1}`, ribGeo, matTrim);
        rib.position.set(0, L.axisY, zRib);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // ---- 3. Side Fuel Feed Flanges (port_a, port_b) ----
    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.035 * S],
        [0.095 * S, 0.035 * S],
        [0.095 * S, 0.16 * S],
        [0.065 * S, 0.16 * S],
        [0.065 * S, 0]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`thruster_fuel_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rCore - 0.04 * S), L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 4. Asymmetric Telemetry ECU (+X) & Hazard Stencil Plate (-X) ----
    const ecuBox = markNamedPart(makeMesh('thruster_ecu_box', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.34 * S, 0.022 * S, 2, 2.5)), matTrim));
    ecuBox.position.set(0.46 * S, L.baseH + 0.16 * S, 0.14 * S);
    animGroup.add(ecuBox);
    standNodes.push(ecuBox);

    const bezelGeo = makeLatheProfile([
        [0, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.026 * S],
        [0.088 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 18);
    bezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('thruster_gauge_bezel', bezelGeo, matHardware);
    gaugeBezel.position.set(0.46 * S, L.baseH + 0.17 * S, 0.305 * S);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_thruster_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.80, Math.PI * 2.25);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.78, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.60);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('thruster_pressure_gauge', gaugeBezel, matGauge, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    const stencilPlate = makeMesh('thruster_stencil_plate', makeRoundedBox(0.036 * S, 0.16 * S, 0.42 * S, 0.008 * S, 1, 2.5), matTrim);
    stencilPlate.position.set(-L.rCore - 0.005 * S, L.axisY - 0.02 * S, -0.18 * S);
    animGroup.add(stencilPlate);

    const matStencil = makeCanvasDecal('mat_thruster_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        for (let i = 0; i < 6; i++) {
            ctx2d.fillRect(16 + i * 82, 12, 42, 24);
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 72px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AB-09', w * 0.5, h * 0.68, w * 0.86);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.font = 'bold 32px sans-serif';
        ctx2d.fillText('HOT EXHAUST', w * 0.5, h * 0.90, w * 0.86);
    }, { width: 512, height: 192, transparent: false });
    mountSurfaceDecal('thruster_hazard_stencil', stencilPlate, matStencil, [0.36 * S, 0.13 * S], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 5. Front Compressor Fan Assembly (rotor_pivot, Z-Spin, radial_z AO) ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axisY, L.fanZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 110, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spinnerGeo = makeLatheProfile([
        [0, -0.10 * S],
        [L.rSpinner, -0.10 * S],
        [L.rSpinner * 0.96, 0.04 * S],
        [L.rSpinner * 0.62, 0.14 * S],
        [0, 0.22 * S]
    ], 16);
    spinnerGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('thruster_rotor_spinner', spinnerGeo, matRotor)));
    spinnerGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.12 * S],
        [L.rHub, -0.12 * S],
        [L.rHub, 0.04 * S],
        [0, 0.04 * S]
    ], 16);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('thruster_rotor_hub', hubGeo, matRotor));
    hubGeo.dispose();

    const bladeSpan = L.rIntake * 0.72 - L.rSpinner * 0.70;
    const bladeGeo = makeRoundedBox(0.085 * S, bladeSpan, 0.022 * S, 0.006 * S, 1, 2.4);
    for (let i = 0; i < bladeCount; i++) {
        const ang = (i / bladeCount) * Math.PI * 2;
        const bladeHolder = new THREE.Group();
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`thruster_fan_blade_${i + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rSpinner * 0.72 + bladeSpan * 0.48, -0.02 * S);
        blade.rotation.y = 0.42;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // ---- 6. Afterburner Flameholder & Energy Core (core_pivot) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axisY, L.flameZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const flameRingGeo = new THREE.TorusGeometry(L.rNozzle * 0.56, 0.032 * S, 8, 20);
    corePivot.add(markNamedPart(makeMesh('thruster_flameholder_ring', flameRingGeo, matGlow, false)));
    flameRingGeo.dispose();

    const plasmaGeo = makeLatheProfile([
        [0, 0.14 * S],
        [L.rNozzle * 0.40, 0.08 * S],
        [L.rNozzle * 0.28, -0.10 * S],
        [0, -0.22 * S]
    ], 14);
    plasmaGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('thruster_plasma_core', plasmaGeo, matGlow, false));
    plasmaGeo.dispose();

    const spokeGeo = makeRoundedBox(0.026 * S, L.rNozzle * 1.12, 0.026 * S, 0.005 * S, 1, 2.5);
    for (let k = 0; k < 3; k++) {
        const sp = makeMesh(`thruster_igniter_spoke_${k + 1}`, spokeGeo, matRotor);
        sp.rotation.z = (k * Math.PI) / 3;
        sp.position.set(0, 0, 0.03 * S);
        corePivot.add(sp);
    }
    spokeGeo.dispose();

    // ---- 7. Variable-Geometry Afterburner Nozzle Petals & Actuators ----
    const collarGeo = makeLatheProfile([
        [L.rNozzle * 0.84, -0.06 * S],
        [L.rNozzle * 1.12, -0.05 * S],
        [L.rNozzle * 1.14, 0.06 * S],
        [L.rNozzle * 0.84, 0.06 * S],
        [L.rNozzle * 0.84, -0.06 * S]
    ], 20);
    collarGeo.rotateX(Math.PI * 0.5);
    const nozzleCollar = markNamedPart(makeMesh('thruster_nozzle_collar', collarGeo, matTrim));
    nozzleCollar.position.set(0, L.axisY, L.nozzleCollarZ);
    animGroup.add(nozzleCollar);
    nacelleNodes.push(nozzleCollar);
    collarGeo.dispose();

    const petalPitchRad = -0.22 + nozzleExpansion * 0.42;
    const petalW = (2 * Math.PI * L.rNozzle) / bladeCount * 0.88;
    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(petalW, 0.034 * S, L.petalLen, 0.008 * S, 1, 2.4, 0.78));
    const actGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.22 * S, 0.006 * S, 1, 2.5);

    for (let p = 0; p < bladeCount; p++) {
        const ang = (p / bladeCount) * Math.PI * 2;
        const ringHolder = new THREE.Group();
        ringHolder.position.set(0, L.axisY, L.nozzleCollarZ);
        ringHolder.rotation.z = ang;

        const petalHinge = new THREE.Group();
        petalHinge.position.set(0, L.rNozzle * 0.98, 0);
        petalHinge.rotation.x = petalPitchRad;

        const petal = makeMesh(`thruster_nozzle_petal_${p + 1}`, petalGeo, matNozzle);
        petal.position.set(0, 0, -L.petalLen * 0.46);
        petalHinge.add(petal);
        ringHolder.add(petalHinge);

        const act = makeMesh(`thruster_nozzle_actuator_${p + 1}`, actGeo, matHardware);
        act.position.set(0, L.rNozzle * 1.10, -0.06 * S);
        act.rotation.x = petalPitchRad * 0.55;
        ringHolder.add(act);

        animGroup.add(ringHolder);
    }
    petalGeo.dispose();
    actGeo.dispose();

    // ---- 8. Optional Dorsal Cryo-Cooling Manifold & Telemetry Beacon ----
    if (hasCoolingManifold) {
        const dorsalSpine = markNamedPart(makeMesh('thruster_dorsal_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.12 * S, 0.78 * S, 0.022 * S, 2, 2.5)), matTrim));
        dorsalSpine.position.set(0, L.axisY + L.rCore + 0.03 * S, -0.06 * S);
        animGroup.add(dorsalSpine);
        nacelleNodes.push(dorsalSpine);

        const finGeo = makeRoundedBox(0.28 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5);
        for (let f = 0; f < 4; f++) {
            const fin = makeMesh(`thruster_heat_fin_${f + 1}`, finGeo, matHardware);
            fin.position.set(0, L.axisY + L.rCore + 0.09 * S, 0.16 * S - f * 0.15 * S);
            animGroup.add(fin);
        }
        finGeo.dispose();

        for (const sgn of [-1, 1]) {
            const pipeGeo = makeTaperedTube([
                [sgn * 0.10 * S, L.axisY + L.rCore + 0.04 * S, 0.24 * S],
                [sgn * 0.34 * S, L.axisY + L.rCore * 0.72, 0.18 * S],
                [sgn * 0.44 * S, L.axisY + 0.08 * S, 0.04 * S]
            ], [L.rPipe, L.rPipe * 0.92, L.rPipe], 14, 10);
            animGroup.add(makeMesh(`thruster_cryo_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matHardware));
            pipeGeo.dispose();
        }

        const beaconBaseGeo = makeLatheProfile([[0.062 * S, 0], [0.062 * S, 0.035 * S], [0.046 * S, 0.052 * S], [0, 0.052 * S]], 12);
        const beaconBase = makeMesh('thruster_beacon_base', beaconBaseGeo, matTrim);
        beaconBase.position.set(0.08 * S, L.axisY + L.rCore + 0.085 * S, 0.26 * S);
        const beaconOrb = makeMesh('thruster_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false);
        beaconOrb.position.set(0.08 * S, L.axisY + L.rCore + 0.15 * S, 0.26 * S);
        animGroup.add(beaconBase, beaconOrb);
        beaconBaseGeo.dispose();
    }

    // ---- 9. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.axisY, L.exhaustTipZ], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(standNodes, { name: 'col_thruster_stand', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(nacelleNodes, { name: 'col_thruster_nacelle', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'mechanism' });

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