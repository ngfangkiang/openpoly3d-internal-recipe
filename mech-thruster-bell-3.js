// Asset: mech_thruster_bell | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'mech_thruster_bell',
    name: 'Mech Thruster Bell',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'vfx_thruster'],
    sceneTags: ['mech', 'thruster', 'nozzle', 'bell', 'propulsion', 'space', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_titan', options: ['orbital_titan', 'hazard_foundry', 'valkyrie_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        petalCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasCoolingManifold: { type: 'boolean', group: 'structure', default: true },
        hasGimbalFrame: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Titan Bell',
            values: { colorway: 'orbital_titan', accentColor: '', petalCount: 8, hasCoolingManifold: true, hasGimbalFrame: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stripped Compact Nozzle',
            values: { colorway: 'hazard_foundry', accentColor: '', petalCount: 6, hasCoolingManifold: false, hasGimbalFrame: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 12-Petal Booster',
            values: { colorway: 'valkyrie_cobalt', accentColor: '', petalCount: 12, hasCoolingManifold: true, hasGimbalFrame: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Afterburner Ignition',
            values: { colorway: 'orbital_titan', accentColor: '#00E5FF', petalCount: 10, hasCoolingManifold: true, hasGimbalFrame: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Foundry Open Bell',
            values: { colorway: 'hazard_foundry', accentColor: '#FF9E2C', petalCount: 8, hasCoolingManifold: true, hasGimbalFrame: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_reactor_core', 'mech_hydraulic_arm', 'space_cryo_fuel_tank', 'mech_maintenance_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_titan', 'hazard_foundry', 'valkyrie_cobalt'], 'orbital_titan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const petalCount = clampInt(options.petalCount, 6, 12, 8);
    const hasCoolingManifold = options.hasCoolingManifold !== undefined ? Boolean(options.hasCoolingManifold) : true;
    const hasGimbalFrame = options.hasGimbalFrame !== undefined ? Boolean(options.hasGimbalFrame) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, petalCount, hasCoolingManifold, hasGimbalFrame, nightMode, scale: S });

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
        orbital_titan: { housing: '#525B68', bell: '#39414C', frame: '#2E343D', brass: '#D4A24C', steel: '#B8C4D0', plinth: '#252932', glow: '#00E5FF' },
        hazard_foundry: { housing: '#C96A2B', bell: '#3B3F46', frame: '#2A2E35', brass: '#D4A24C', steel: '#AEB9C6', plinth: '#22262C', glow: '#FF9E2C' },
        valkyrie_cobalt: { housing: '#2F5FA8', bell: '#333C4B', frame: '#262C36', brass: '#DEC07A', steel: '#C8D3E0', plinth: '#232830', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_titan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        baseW: 1.32 * S,
        baseH: 0.16 * S,
        baseD: 1.18 * S,
        axleY: 0.74 * S,
        housingW: 0.88 * S,
        housingH: 0.68 * S,
        housingD: 0.56 * S,
        housingZ: -0.30 * S,
        bellRearZ: -0.10 * S,
        bellLen: 0.84 * S,
        bellFrontZ: 0.74 * S,
        rBellThroat: 0.24 * S,
        rBellExit: 0.44 * S,
        rRotor: 0.182 * S,
        rGear: 0.34 * S,
        rGaugeCap: 0.088 * S,
        petalCount,
        hasCoolingManifold: hasCoolingManifold ? 1 : 0,
        hasGimbalFrame: hasGimbalFrame ? 1 : 0
    });

    const matPlinth = makeMat('mat_thruster_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_thruster_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matBell = makeMat('mat_thruster_bell', 'secondary_trim', {
        color: pal.bell, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, microKind: 'carbon_weave', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_thruster_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80, weathering: roleProfile.weatheringPreset
    });
    const matRotor = makeMat('mat_thruster_rotor', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBrass = makeMat('mat_thruster_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_thruster_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_thruster_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(16, 24, w - 32, h - 48);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(22, 30, w - 44, h - 60);
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('THR-09', w * 0.5, h * 0.45, w - 72);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('VECTOR BELL', w * 0.5, h * 0.68, w - 72);
    }, { width: 256, height: 256, roughness: 0.45, metalness: 0.15 });

    const matGauge = makeCanvasDecal('mat_thruster_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const a = -Math.PI * 0.8 + (i / 7) * Math.PI * 1.6;
            ctx2d.strokeStyle = i >= 6 ? '#FF5252' : '#9AA6B8';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.32);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8EEF5';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_titan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_thruster_housing) matByName.mat_thruster_housing.color.set(p.housing);
        if (matByName.mat_thruster_bell) matByName.mat_thruster_bell.color.set(p.bell);
        if (matByName.mat_thruster_frame) matByName.mat_thruster_frame.color.set(p.frame);
        if (matByName.mat_thruster_brass) matByName.mat_thruster_brass.color.set(p.brass);
        if (matByName.mat_thruster_rotor) matByName.mat_thruster_rotor.color.set(p.steel);
        if (matByName.mat_thruster_plinth) matByName.mat_thruster_plinth.color.set(p.plinth);
        if (matByName.mat_thruster_beacon) {
            matByName.mat_thruster_beacon.color.set(g);
            setDayEmissive(matByName.mat_thruster_beacon, g, 0.30);
            setNightEmissive(matByName.mat_thruster_beacon, g, 1.55);
        }
        if (matByName.mat_thruster_gauge) {
            setDayEmissive(matByName.mat_thruster_gauge, g, 0.25);
            setNightEmissive(matByName.mat_thruster_gauge, g, 1.25);
        }
    });

    // 1. Mounting Plinth, Corner Bolts & Vibration Pads
    const plinth = markNamedPart(makeMesh('thruster_base_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.45), matPlinth));
    plinth.position.set(0, L.baseH * 0.5, -0.04 * S);
    animGroup.add(plinth);

    const boltGeo = makeRoundedBox(0.06 * S, 0.036 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`thruster_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, -0.04 * S + sz * (L.baseD * 0.40));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const padGeo = makeRoundedBox(0.20 * S, 0.05 * S, 0.72 * S, 0.014 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const pad = makeMesh(`thruster_dampener_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matFrame);
        pad.position.set(sx * 0.42 * S, L.baseH + 0.02 * S, -0.24 * S);
        animGroup.add(pad);
    }
    padGeo.dispose();

    // 2. Rear Turbopump Bulkhead, Docking Flange, Cooling Fins & Side Pipe Ports
    const housing = markNamedPart(makeMesh(
        'thruster_bulkhead_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.045 * S, 2, 2.45)),
        matHousing
    ));
    housing.position.set(0, L.baseH + L.housingH * 0.5 + 0.02 * S, L.housingZ);
    animGroup.add(housing);

    mountSurfaceDecal('thruster_top_stencil', housing, matStencil, [0.46 * S, 0.34 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dockFlangeGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.28 * S, 0.05 * S], [0.22 * S, 0.05 * S],
        [0.22 * S, 0.14 * S], [0.16 * S, 0.14 * S], [0, 0.14 * S]
    ], 18);
    dockFlangeGeo.rotateX(-Math.PI * 0.5);
    const dockFlange = markNamedPart(makeMesh('thruster_rear_dock_flange', dockFlangeGeo, matFrame));
    dockFlange.position.set(0, L.axleY, L.housingZ - L.housingD * 0.5 + 0.02 * S);
    animGroup.add(dockFlange);

    const finGeo = makeRoundedBox(0.68 * S, 0.032 * S, 0.075 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`thruster_rear_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.baseH + 0.14 * S + f * 0.12 * S, L.housingZ - L.housingD * 0.5 - 0.018 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const portFlangeGeo = makeLatheProfile([
        [0.06 * S, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S],
        [0.095 * S, 0.035 * S], [0.095 * S, 0.16 * S], [0.06 * S, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`thruster_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.housingW * 0.5 - 0.02 * S), L.axleY, L.housingZ);
        animGroup.add(port);
    }
    portFlangeGeo.dispose();

    // Support pedestal saddle bridging plinth to bell throat
    const saddle = makeMesh('thruster_throat_saddle', makeRoundedBox(0.42 * S, 0.42 * S, 0.24 * S, 0.025 * S, 2, 2.4), matFrame);
    saddle.position.set(0, L.baseH + 0.21 * S, 0.12 * S);
    animGroup.add(saddle);

    // 3. Hero Double-Walled Parabolic Thruster Bell (Watertight Closed Lathe)
    const bellPairs = [
        [0, 0],
        [0.34 * S, 0],
        [0.36 * S, 0.06 * S],
        [0.32 * S, 0.14 * S],
        [L.rBellThroat, 0.24 * S],
        [L.rBellThroat * 1.10, 0.34 * S],
        [L.rBellExit * 0.78, 0.50 * S],
        [L.rBellExit * 0.93, 0.68 * S],
        [L.rBellExit, L.bellLen - 0.03 * S],
        [L.rBellExit * 0.98, L.bellLen],
        [L.rBellExit * 0.90, L.bellLen],
        [L.rBellExit * 0.83, 0.68 * S],
        [L.rBellExit * 0.67, 0.48 * S],
        [L.rBellThroat * 0.82, 0.26 * S],
        [0.20 * S, 0.16 * S],
        [0, 0.16 * S]
    ];
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellPairs, 28));
    bellGeo.rotateX(Math.PI * 0.5);
    const bellMesh = markNamedPart(makeMesh('thruster_bell_shell', bellGeo, matBell));
    bellMesh.position.set(0, L.axleY, L.bellRearZ);
    animGroup.add(bellMesh);

    // 4. Vectoring Nozzle Petals & Actuator Struts
    const petalW = (2 * Math.PI * L.rBellExit * 0.74) / L.petalCount;
    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(petalW, 0.042 * S, 0.40 * S, 0.012 * S, 1, 2.4, 0.86));
    for (let i = 0; i < L.petalCount; i++) {
        const ang = (i / L.petalCount) * Math.PI * 2;
        const rMid = L.rBellExit * 0.88;
        const px = Math.cos(ang) * rMid;
        const py = L.axleY + Math.sin(ang) * rMid;
        const pz = L.bellRearZ + 0.60 * S;
        const petal = makeMesh(`thruster_petal_${i + 1}`, petalGeo, matHousing);
        petal.position.set(px, py, pz);
        petal.rotation.order = 'ZYX';
        petal.rotation.z = ang - Math.PI * 0.5;
        petal.rotation.x = -0.34;
        animGroup.add(petal);

        const rCollar = L.rGear * 0.92;
        const pA = [Math.cos(ang) * rCollar, L.axleY + Math.sin(ang) * rCollar, L.bellRearZ + 0.34 * S];
        const pB = [Math.cos(ang) * (rMid * 0.96), L.axleY + Math.sin(ang) * (rMid * 0.96), L.bellRearZ + 0.56 * S];
        makeStrutBetween(`thruster_petal_strut_${i + 1}`, pA, pB, 0.014 * S, matBrass, { embed: 0.016 * S, radialSeg: 8, parent: animGroup });
    }
    petalGeo.dispose();

    // 5. Continuous Rotary Pivots (Zeroed Rest Pose + radial_z AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.bellRearZ + 0.26 * S], {
        role: 'turbine_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([
        [0, -0.07 * S], [0.072 * S, -0.07 * S], [0.068 * S, 0.04 * S], [0.025 * S, 0.11 * S], [0, 0.12 * S]
    ], 14);
    hubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('thruster_rotor_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.042 * S, L.rRotor * 0.72, 0.016 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < L.petalCount; i++) {
        const ang = (i / L.petalCount) * Math.PI * 2;
        const blade = makeMesh(`thruster_rotor_blade_${i + 1}`, bladeGeo, matRotor);
        const rBlade = L.rRotor * 0.56;
        blade.position.set(Math.cos(ang) * rBlade, Math.sin(ang) * rBlade, 0);
        blade.rotation.order = 'ZYX';
        blade.rotation.z = ang - Math.PI * 0.5;
        blade.rotation.y = 0.42;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.axleY, L.bellRearZ + 0.30 * S], {
        role: 'actuator_ring', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gearRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rGear, L.rGear * 0.86, 0.44),
        0.065 * S, 0.010 * S,
        { axis: 'z', bevelSegments: 1, holes: [makeCogPoints(16, L.rBellThroat * 1.06, L.rBellThroat * 1.06, 0.5)] }
    ));
    ringOuterPivot.add(markNamedPart(makeMesh('thruster_actuator_gear', gearRingGeo, matBrass)));
    gearRingGeo.dispose();

    const lugGeo = makeRoundedBox(0.05 * S, 0.05 * S, 0.085 * S, 0.01 * S, 1, 2.4);
    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        const lug = makeMesh(`thruster_gear_lug_${k + 1}`, lugGeo, matRotor);
        lug.position.set(Math.cos(ang) * (L.rGear * 0.86), Math.sin(ang) * (L.rGear * 0.86), 0);
        lug.rotation.z = ang;
        ringOuterPivot.add(lug);
    }
    lugGeo.dispose();

    // 6. Standard Energy Core Pivot (Localized Plasma Glow <= 10% Area)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.axleY, L.bellRearZ + 0.38 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const plasmaRingGeo = new THREE.TorusGeometry(0.205 * S, 0.016 * S, 10, 24);
    corePivot.add(markNamedPart(makeMesh('thruster_plasma_ring', plasmaRingGeo, matGlow, false)));
    plasmaRingGeo.dispose();

    const coreCapGeo = makeLatheProfile([[0, -0.02 * S], [0.055 * S, -0.02 * S], [0.032 * S, 0.03 * S], [0, 0.04 * S]], 12);
    coreCapGeo.rotateX(Math.PI * 0.5);
    const coreCap = makeMesh('thruster_plasma_core_tip', coreCapGeo, matGlow, false);
    coreCap.position.set(0, 0, -0.03 * S);
    corePivot.add(coreCap);
    coreCapGeo.dispose();

    // 7. Asymmetric Hero Focal Accents (Telemetry Box, Status Beacon & Antenna Mast)
    const teleBox = markNamedPart(makeMesh('thruster_telemetry_box', makeRoundedBox(0.18 * S, 0.26 * S, 0.24 * S, 0.018 * S, 2, 2.4), matFrame));
    teleBox.position.set(L.housingW * 0.5 + 0.06 * S, L.baseH + 0.26 * S, L.housingZ + 0.08 * S);
    animGroup.add(teleBox);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.065 * S, 0], [0.065 * S, 0.035 * S], [0.048 * S, 0.055 * S], [0, 0.055 * S]], 12);
    const beaconBase = makeMesh('thruster_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(0.28 * S, L.baseH + L.housingH + 0.01 * S, L.housingZ - 0.10 * S);
    const beacon = makeMesh('thruster_status_beacon', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false);
    beacon.position.set(0.28 * S, L.baseH + L.housingH + 0.075 * S, L.housingZ - 0.10 * S);
    animGroup.add(beaconBase, beacon);
    beaconBaseGeo.dispose();

    const antGeo = makeTaperedTube([[0, 0, 0], [0.02 * S, 0.28 * S, -0.04 * S]], [0.016 * S, 0.006 * S], 6, 8);
    const antenna = makeMesh('thruster_sensor_antenna', antGeo, matRotor);
    antenna.position.set(-0.32 * S, L.baseH + L.housingH + 0.01 * S, L.housingZ - 0.14 * S);
    animGroup.add(antenna);
    antGeo.dispose();

    // 8. Optional Regenerative Cryo-Cooling Manifold & Pressure Gauge
    if (hasCoolingManifold) {
        const ringForeGeo = new THREE.TorusGeometry(L.rBellExit * 0.90, 0.024 * S, 10, 28);
        const ringFore = markNamedPart(makeMesh('thruster_cooling_ring_fore', ringForeGeo, matBrass));
        ringFore.position.set(0, L.axleY, L.bellRearZ + 0.56 * S);
        animGroup.add(ringFore);
        ringForeGeo.dispose();

        const ringAftGeo = new THREE.TorusGeometry(L.rBellThroat * 1.18, 0.022 * S, 10, 24);
        const ringAft = makeMesh('thruster_cooling_ring_aft', ringAftGeo, matBrass);
        ringAft.position.set(0, L.axleY, L.bellRearZ + 0.18 * S);
        animGroup.add(ringAft);
        ringAftGeo.dispose();

        for (const sgn of [-1, 1]) {
            const pipePts = [
                [sgn * (L.housingW * 0.46), L.axleY, L.housingZ],
                [sgn * (L.housingW * 0.56), L.axleY + 0.08 * S, L.bellRearZ + 0.06 * S],
                [sgn * (L.rBellThroat * 1.24), L.axleY + 0.06 * S, L.bellRearZ + 0.20 * S],
                [sgn * (L.rBellExit * 0.90), L.axleY, L.bellRearZ + 0.56 * S]
            ];
            const pipeGeo = makeTaperedTube(pipePts, 0.026 * S, 16, 10);
            animGroup.add(makeMesh(`thruster_cryo_pipe_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matRotor));
            pipeGeo.dispose();
        }

        // Right-side brass-rimmed circular pressure gauge with clipped circular dial decal
        const gaugeHostGeo = makeLatheProfile([
            [0, -0.05 * S], [L.rGaugeCap, -0.05 * S], [L.rGaugeCap, 0.04 * S],
            [L.rGaugeCap * 0.94, 0.05 * S], [0, 0.05 * S]
        ], 18);
        gaugeHostGeo.rotateX(Math.PI * 0.5);
        const gaugeHost = markNamedPart(makeMesh('thruster_pressure_gauge_body', gaugeHostGeo, matBrass));
        gaugeHost.position.set(-L.housingW * 0.5 - 0.04 * S, L.axleY + 0.14 * S, L.housingZ + 0.18 * S);
        animGroup.add(gaugeHost);
        gaugeHostGeo.dispose();

        const gaugeSize = L.rGaugeCap * 2 * 0.84;
        mountSurfaceDecal('thruster_pressure_gauge_dial', gaugeHost, matGauge, [gaugeSize, gaugeSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // 9. Optional Heavy Armored Gimbal Yoke & Louvered Side Heat Shields
    if (hasGimbalFrame) {
        const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.72 * S, 0.24 * S, 0.02 * S, 2, 2.4));
        const shieldGeo = makeRecessedPanel(0.065 * S, 0.34 * S, 0.38 * S, 0.032 * S, 0.028 * S, 0.01 * S, { upAxis: '+x' });
        const shieldGeoR = makeRecessedPanel(0.065 * S, 0.34 * S, 0.38 * S, 0.032 * S, 0.028 * S, 0.01 * S, { upAxis: '-x' });

        for (const sgn of [-1, 1]) {
            const xYoke = sgn * 0.54 * S;
            const stanchion = markNamedPart(makeMesh(`thruster_gimbal_yoke_${sgn > 0 ? 'l' : 'r'}`, stanchionGeo, matFrame));
            stanchion.position.set(xYoke, L.baseH + 0.35 * S, 0.14 * S);
            animGroup.add(stanchion);

            const capGeo = makeLatheProfile([[0, -0.04 * S], [0.095 * S, -0.04 * S], [0.095 * S, 0.04 * S], [0, 0.04 * S]], 14);
            capGeo.rotateZ(Math.PI * 0.5);
            const cap = makeMesh(`thruster_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
            cap.position.set(xYoke + sgn * 0.045 * S, L.axleY, 0.14 * S);
            animGroup.add(cap);
            capGeo.dispose();

            const shield = makeMesh(`thruster_heat_shield_${sgn > 0 ? 'l' : 'r'}`, sgn > 0 ? shieldGeo : shieldGeoR, matHousing);
            shield.position.set(xYoke + sgn * 0.055 * S, L.baseH + 0.38 * S, 0.14 * S);
            animGroup.add(shield);

            makeStrutBetween(
                `thruster_yoke_brace_${sgn > 0 ? 'l' : 'r'}`,
                [xYoke, L.baseH + 0.14 * S, 0.14 * S],
                [sgn * (L.housingW * 0.44), L.baseH + 0.54 * S, L.housingZ + 0.18 * S],
                0.024 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
            );
        }
        stanchionGeo.dispose();
        shieldGeo.dispose();
        shieldGeoR.dispose();

        const archPts = [
            [-0.54 * S, L.axleY + 0.14 * S, 0.14 * S],
            [-0.44 * S, L.axleY + 0.46 * S, 0.14 * S],
            [0, L.axleY + 0.54 * S, 0.14 * S],
            [0.44 * S, L.axleY + 0.46 * S, 0.14 * S],
            [0.54 * S, L.axleY + 0.14 * S, 0.14 * S]
        ];
        const archGeo = makeTaperedTube(archPts, 0.036 * S, 16, 10);
        animGroup.add(markNamedPart(makeMesh('thruster_gimbal_arch', archGeo, matFrame)));
        archGeo.dispose();
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.housingW * 0.5 - 0.14 * S, L.axleY, L.housingZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.14 * S, L.axleY, L.housingZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx', animGroup, [0, L.axleY, L.bellFrontZ], [0, 0, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(animGroup, { name: 'col_thruster_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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