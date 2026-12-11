// Asset: electric_rail_pantograph | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Single-arm Z-type 25kV electric railway pantograph with nested kinematic linkage, pneumatic telescoping lift, ribbed porcelain insulators, and carbon collector head.
// Rig: rotary_mechanism (gear_pivot + nested lower_arm_pivot -> elbow_pivot -> panhead_pivot) | Sub-Archetype: 16C_precision_machinery.

export const meta = {
    id: 'electric_rail_pantograph',
    name: 'Electric Rail Pantograph',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_linkage', 'pipe_ports', 'high_voltage_collector'],
    sceneTags: ['pantograph', 'rail', 'electric', 'catenary', 'machinery', 'green_energy', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'shinkansen_red', options: ['shinkansen_red', 'metro_steel', 'alpine_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extensionRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.25, max: 1.0, step: 0.05 },
        collectorStrips: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasArcShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'High-Speed 25kV Red',
            values: { colorway: 'shinkansen_red', accentColor: '', extensionRatio: 0.72, collectorStrips: 2, hasArcShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Stowed Metro Unit',
            values: { colorway: 'metro_steel', accentColor: '', extensionRatio: 0.25, collectorStrips: 1, hasArcShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full-Reach Heavy 3-Strip',
            values: { colorway: 'alpine_amber', accentColor: '', extensionRatio: 1.0, collectorStrips: 3, hasArcShield: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Active Catenary',
            values: { colorway: 'shinkansen_red', accentColor: '#00E5FF', extensionRatio: 0.80, collectorStrips: 2, hasArcShield: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Urban 3-Strip Clean',
            values: { colorway: 'metro_steel', accentColor: '#FF9E2C', extensionRatio: 0.55, collectorStrips: 3, hasArcShield: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['catenary_cantilever_mast', 'traction_substation_transformer', 'rail_overhead_insulator_rack', 'high_speed_bogie_drive'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeCogPoints,
        makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['shinkansen_red', 'metro_steel', 'alpine_amber'], 'shinkansen_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extensionRatio = clamp(options.extensionRatio, 0.25, 1.0, 0.72);
    const collectorStrips = clampInt(options.collectorStrips, 1, 3, 2);
    const hasArcShield = options.hasArcShield !== undefined ? Boolean(options.hasArcShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extensionRatio, collectorStrips, hasArcShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        shinkansen_red: { arm: '#C93B4B', housing: '#3A414A', gear: '#D4A24C', ceramic: '#EDF3F8', base: '#252A33', glow: '#FF9E2C' },
        metro_steel: { arm: '#2F6FD6', housing: '#3E4652', gear: '#B8C4D0', ceramic: '#E6EEF5', base: '#22262E', glow: '#00E5FF' },
        alpine_amber: { arm: '#D97724', housing: '#373D47', gear: '#D4A24C', ceramic: '#F2EAD9', base: '#262930', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.shinkansen_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const lowerAng = (14 + 40 * extensionRatio) * (Math.PI / 180);
    const upperWorldAng = lowerAng;

    const L = strictLayout({
        S,
        plinthW: 1.26 * S, plinthH: 0.10 * S, plinthD: 1.18 * S,
        insulatorX: 0.46 * S, insulatorZ: 0.42 * S, insulatorH: 0.24 * S, rInsulator: 0.085 * S,
        frameY: 0.34 * S, frameW: 1.08 * S, frameH: 0.08 * S, frameD: 1.02 * S,
        shoulderY: 0.50 * S, shoulderZ: -0.24 * S,
        lowerLen: 1.08 * S, upperLen: 1.08 * S,
        panW: 1.38 * S, panD: 0.30 * S,
        rGear: 0.16 * S, rGauge: 0.088 * S,
        lowerAng, upperWorldAng,
        collectorStrips, hasArcShield
    });

    const matBase = makeMat('mat_panto_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matHousing = makeMat('mat_panto_housing', 'metal_hardware', {
        color: pal.housing, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
    });
    const matArm = makeMat('mat_panto_arm', 'primary_surface', {
        color: pal.arm, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.52,
        clearcoat: 0.35, clearcoatRoughness: 0.28, weathering: roleProfile.weatheringPreset
    });
    const matCeramic = makeMat('mat_panto_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06, clearcoat: 0.55, clearcoatRoughness: 0.14
    });
    const matChrome = makeMat('mat_panto_chrome', 'metal_hardware', {
        color: '#C8D4E0', roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_panto_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matCopper = makeMat('mat_panto_copper', 'metal_hardware', {
        color: '#C8763C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCarbon = makeMat('mat_panto_carbon', 'stone_mineral', {
        color: '#2B2E36', roughness: 0.86, metalness: 0.08
    });
    const matGlow = makeMat('mat_panto_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.shinkansen_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_panto_arm) matByName.mat_panto_arm.color.set(p.arm);
        if (matByName.mat_panto_housing) matByName.mat_panto_housing.color.set(p.housing);
        if (matByName.mat_panto_gear) matByName.mat_panto_gear.color.set(p.gear);
        if (matByName.mat_panto_ceramic) matByName.mat_panto_ceramic.color.set(p.ceramic);
        if (matByName.mat_panto_base) matByName.mat_panto_base.color.set(p.base);
        if (matByName.mat_panto_beacon) {
            matByName.mat_panto_beacon.color.set(g);
            setDayEmissive(matByName.mat_panto_beacon, g, 0.30);
            setNightEmissive(matByName.mat_panto_beacon, g, 1.60);
        }
    });

    // 1. Roof Mounting Plinth & Anchor Bolts
    const plinth = markNamedPart(makeMesh(
        'panto_roof_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.025 * S, 2, 2.55)),
        matBase
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const boltGeo = makeRoundedBox(0.055 * S, 0.032 * S, 0.055 * S, 0.008 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`panto_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.plinthW * 0.44), L.plinthH + 0.012 * S, sz * (L.plinthD * 0.43));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Four High-Voltage Ribbed Porcelain Shed Insulators
    const insGeo = makeLatheProfile([
        [0, 0], [L.rInsulator * 0.88, 0], [L.rInsulator * 0.88, 0.03 * S],
        [L.rInsulator * 0.56, 0.035 * S], [L.rInsulator, 0.065 * S], [L.rInsulator * 0.52, 0.095 * S],
        [L.rInsulator, 0.125 * S], [L.rInsulator * 0.52, 0.155 * S], [L.rInsulator, 0.185 * S],
        [L.rInsulator * 0.56, 0.21 * S], [L.rInsulator * 0.82, 0.215 * S], [L.rInsulator * 0.82, L.insulatorH + 0.015 * S],
        [0, L.insulatorH + 0.015 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ins = makeMesh(`panto_insulator_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, insGeo, matCeramic);
            ins.position.set(sx * L.insulatorX, L.plinthH - 0.01 * S, sz * L.insulatorZ);
            animGroup.add(ins);
        }
    }
    insGeo.dispose();

    // 3. Insulated Base Chassis H-Frame & Pneumatic Drive Manifold
    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.frameH, L.frameD, 0.018 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`panto_frame_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matHousing);
        rail.position.set(sx * L.insulatorX, L.frameY + L.frameH * 0.5, 0);
        animGroup.add(rail);
    }
    sideRailGeo.dispose();

    const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - 0.06 * S, L.frameH * 0.88, 0.12 * S, 0.016 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const beam = makeMesh(`panto_frame_cross_${sz > 0 ? 'f' : 'b'}`, crossBeamGeo, matHousing);
        beam.position.set(0, L.frameY + L.frameH * 0.46, sz * L.insulatorZ);
        animGroup.add(beam);
    }
    crossBeamGeo.dispose();

    const manifoldBox = markNamedPart(makeMesh(
        'panto_pneumatic_manifold',
        bakeConvexEdgeHighlight(makeRecessedPanel(0.56 * S, 0.24 * S, 0.34 * S, 0.045 * S, 0.03 * S, 0.012 * S, { face: '+z' })),
        matHousing
    ));
    manifoldBox.position.set(0, L.frameY + L.frameH + 0.11 * S, 0.22 * S);
    animGroup.add(manifoldBox);

    // Front High-Voltage Spec Stencil Decal
    const matPlate = makeCanvasDecal('mat_panto_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B824';
        ctx2d.fillRect(14, 14, w - 28, 36);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#14181F';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('25kV AC  HIGH VOLTAGE', w * 0.5, 42, w - 48);
        ctx2d.fillStyle = '#EEF3F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('PANTOGRAPH', w * 0.5, 114, w - 48);
        ctx2d.fillStyle = '#9AA6B8';
        ctx2d.font = '24px monospace';
        ctx2d.fillText('PNEUMATIC DRIVE  7.5 BAR', w * 0.5, 162, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(48, 192, w - 96, 18);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85 });
    mountSurfaceDecal('panto_hv_nameplate', manifoldBox, matPlate, [0.30 * S, 0.15 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.03 * S, surfaceOffset: 0.005 * S,
        offsetUV: [-0.07 * S, 0], parent: animGroup
    });

    // Circular Pneumatic Pressure Gauge Bezel & Dial Decal
    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.036 * S],
        [L.rGauge * 0.96, 0.045 * S], [0, 0.045 * S]
    ], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('panto_pressure_gauge_bezel', gaugeBezelGeo, matChrome);
    gaugeBezel.position.set(0.18 * S, L.frameY + L.frameH + 0.12 * S, 0.385 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_panto_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#E8EEF5';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 1.75); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('panto_pressure_gauge_dial', gaugeBezel, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Side Pipe Flanges for port_a (Air Inlet) & port_b (HV Busbar Outlet)
    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.025 * S], [0.048 * S, 0.025 * S], [0.048 * S, 0.11 * S], [0, 0.11 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const fl = makeMesh(`panto_port_flange_${sgn > 0 ? 'l' : 'r'}`, portFlangeGeo, sgn > 0 ? matCopper : matChrome);
        fl.rotation.z = -sgn * Math.PI * 0.5;
        fl.position.set(sgn * 0.27 * S, L.frameY + L.frameH + 0.11 * S, 0.22 * S);
        animGroup.add(fl);
    }
    portFlangeGeo.dispose();

    // High-Voltage Status Beacon (Asymmetric Focal Accent on +X Front Manifold)
    const beaconBase = makeMesh(
        'panto_beacon_base',
        makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.03 * S], [0.042 * S, 0.048 * S], [0, 0.048 * S]], 12),
        matHousing
    );
    beaconBase.position.set(0.20 * S, L.frameY + L.frameH + 0.22 * S, 0.22 * S);
    const beaconDome = makeMesh('panto_hv_beacon', new THREE.SphereGeometry(0.044 * S, 12, 8), matGlow, false);
    beaconDome.position.set(0.20 * S, L.frameY + L.frameH + 0.275 * S, 0.22 * S);
    animGroup.add(beaconBase, beaconDome);

    // 4. Rotary Drive Reduction Gear (gear_pivot — radial_x AO, centered at local [0,0,0])
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-0.34 * S, L.shoulderY, L.shoulderZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.065 * S, 0.01 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('panto_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.05 * S], [0.068 * S, -0.05 * S], [0.068 * S, 0.05 * S], [0, 0.05 * S]], 12);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('panto_drive_hub', gearHubGeo, matHousing));
    gearHubGeo.dispose();

    // Shoulder Pillow-Block Bearings & Return Spring Barrels
    const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.16 * S, 0.16 * S, 0.018 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const pb = makeMesh(`panto_shoulder_bearing_${sx > 0 ? 'l' : 'r'}`, pillowGeo, matHousing);
        pb.position.set(sx * 0.26 * S, L.frameY + L.frameH + 0.07 * S, L.shoulderZ);
        animGroup.add(pb);
    }
    pillowGeo.dispose();

    const shaftGeo = makeLatheProfile([[0, -0.34 * S], [0.036 * S, -0.34 * S], [0.036 * S, 0.34 * S], [0, 0.34 * S]], 12);
    shaftGeo.rotateZ(-Math.PI * 0.5);
    const mainShaft = makeMesh('panto_shoulder_shaft', shaftGeo, matChrome);
    mainShaft.position.set(0, L.shoulderY, L.shoulderZ);
    animGroup.add(mainShaft);
    shaftGeo.dispose();

    // Asymmetric Curved Copper HV Shunt Cable on +X
    const shuntGeo = makeTaperedTube([
        [0.27 * S, L.frameY + L.frameH + 0.11 * S, 0.22 * S],
        [0.40 * S, L.frameY + L.frameH + 0.14 * S, 0.06 * S],
        [0.36 * S, L.shoulderY + 0.02 * S, L.shoulderZ + 0.04 * S],
        [0.24 * S, L.shoulderY, L.shoulderZ]
    ], 0.018 * S, 16, 8);
    animGroup.add(makeMesh('panto_hv_shunt_cable', shuntGeo, matCopper));
    shuntGeo.dispose();

    // 5. Nested Articulated Pantograph Chain: lower_arm_pivot -> elbow_pivot -> panhead_pivot
    const lowerArmPivot = markNamedPart(mountPivotAtLocal('lower_arm_pivot', animGroup, [0, L.shoulderY, L.shoulderZ], {
        role: 'arm_lower', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 25] }
    }));
    const lowerArmOffset = makeOffsetGroup(lowerArmPivot, 'lower_arm_offset', { rot: [-L.lowerAng, 0, 0] });

    const lowerBoom = markNamedPart(makeMesh(
        'panto_lower_boom',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, L.lowerLen, 0.024 * S, 2, 2.45)),
        matArm
    ));
    lowerBoom.position.set(0, 0, L.lowerLen * 0.5);
    lowerArmOffset.add(lowerBoom);

    // Lower Arm Side Stiffener Flanges & Equalizer Rod
    const lowerRibGeo = makeRoundedBox(0.028 * S, 0.048 * S, L.lowerLen * 0.72, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const rib = makeMesh(`panto_lower_rib_${sx > 0 ? 'l' : 'r'}`, lowerRibGeo, matHousing);
        rib.position.set(sx * 0.062 * S, 0, L.lowerLen * 0.48);
        lowerArmOffset.add(rib);
    }
    lowerRibGeo.dispose();

    makeStrutBetween('panto_equalizer_rod', [0.095 * S, -0.055 * S, 0.06 * S], [0.095 * S, -0.055 * S, L.lowerLen - 0.04 * S], 0.015 * S, matChrome, { embed: 0.02 * S, parent: lowerArmOffset });

    const clevisLug = makeMesh('panto_piston_clevis', makeRoundedBox(0.13 * S, 0.08 * S, 0.10 * S, 0.014 * S, 1, 2.5), matHousing);
    clevisLug.position.set(0, -0.055 * S, L.lowerLen * 0.34);
    lowerArmOffset.add(clevisLug);

    // Coupled Pneumatic Telescoping Lift Cylinder (look_at_pair across lower_arm_pivot)
    buildTelescopingPiston(
        'pneumatic_lift',
        animGroup, [0, L.frameY + L.frameH + 0.14 * S, L.shoulderZ + 0.46 * S],
        lowerArmOffset, [0, -0.065 * S, L.lowerLen * 0.34],
        [0.048 * S, 0.028 * S],
        { cylinder: matHousing, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.85 }
    );

    // Elbow Pivot (Nested Child of lowerArmOffset)
    const elbowPivot = markNamedPart(mountPivotAtLocal('elbow_pivot', lowerArmOffset, [0, 0, L.lowerLen], {
        role: 'arm_elbow', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 115] }
    }));
    const upperArmOffset = makeOffsetGroup(elbowPivot, 'upper_arm_offset', { rot: [L.lowerAng + L.upperWorldAng, 0, 0] });

    const elbowDrumGeo = makeLatheProfile([[0, -0.11 * S], [0.072 * S, -0.11 * S], [0.072 * S, 0.11 * S], [0, 0.11 * S]], 14);
    elbowDrumGeo.rotateZ(-Math.PI * 0.5);
    elbowPivot.add(markNamedPart(makeMesh('panto_elbow_knuckle', elbowDrumGeo, matHousing)));
    elbowDrumGeo.dispose();

    const elbowCapGeo = makeLatheProfile([[0, -0.13 * S], [0.046 * S, -0.13 * S], [0.046 * S, 0.13 * S], [0, 0.13 * S]], 12);
    elbowCapGeo.rotateZ(-Math.PI * 0.5);
    elbowPivot.add(makeMesh('panto_elbow_pin_caps', elbowCapGeo, matGear));
    elbowCapGeo.dispose();

    // Twin V-Frame Upper Arms + Mid Cross-Gusset inside upperArmOffset (extending along -Z)
    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `panto_upper_arm_${sx > 0 ? 'l' : 'r'}`,
            [sx * 0.08 * S, 0, 0],
            [sx * 0.26 * S, 0, -L.upperLen],
            [0.032 * S, 0.024 * S],
            matArm,
            { embed: 0.025 * S, radialSeg: 10, parent: upperArmOffset }
        );
    }
    makeStrutBetween(
        'panto_upper_cross_brace',
        [-0.17 * S, 0, -L.upperLen * 0.52],
        [0.17 * S, 0, -L.upperLen * 0.52],
        0.018 * S,
        matHousing,
        { embed: 0.02 * S, parent: upperArmOffset }
    );
    makeStrutBetween(
        'panto_upper_diag_brace',
        [-0.11 * S, 0, -L.upperLen * 0.22],
        [0.21 * S, 0, -L.upperLen * 0.76],
        0.013 * S,
        matChrome,
        { embed: 0.02 * S, parent: upperArmOffset }
    );

    // Panhead Pivot (Nested Child of upperArmOffset, Counter-Rotated Level)
    const panheadPivot = markNamedPart(mountPivotAtLocal('panhead_pivot', upperArmOffset, [0, 0, -L.upperLen], {
        role: 'collector_head', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
    }));
    const panheadOffset = makeOffsetGroup(panheadPivot, 'panhead_offset', { rot: [-L.upperWorldAng, 0, 0] });

    const yokeBar = markNamedPart(makeMesh(
        'panto_panhead_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.055 * S, 0.11 * S, 0.014 * S, 2, 2.5)),
        matHousing
    ));
    yokeBar.position.set(0, 0.02 * S, 0);
    panheadOffset.add(yokeBar);

    // Twin Coil-Spring Suspension Dampers under Collector Carrier
    const damperGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.02 * S],
        [0.024 * S, 0.028 * S], [0.034 * S, 0.042 * S], [0.024 * S, 0.056 * S],
        [0.034 * S, 0.070 * S], [0.024 * S, 0.084 * S], [0.032 * S, 0.095 * S],
        [0.032 * S, 0.115 * S], [0, 0.115 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const damp = makeMesh(`panto_head_damper_${sx > 0 ? 'l' : 'r'}`, damperGeo, matChrome);
        damp.position.set(sx * 0.25 * S, 0.035 * S, 0);
        panheadOffset.add(damp);
    }
    damperGeo.dispose();

    const carrierBridge = makeMesh(
        'panto_collector_carrier',
        bakeConvexEdgeHighlight(makeRoundedBox(L.panW * 0.76, 0.036 * S, L.panD, 0.01 * S, 2, 2.5)),
        matHousing
    );
    carrierBridge.position.set(0, 0.145 * S, 0);
    panheadOffset.add(carrierBridge);

    // Parametric Carbon Collector Strips (1 to 3 parallel shoes)
    const stripSpanZ = collectorStrips === 1 ? [0] : (collectorStrips === 2 ? [-0.085 * S, 0.085 * S] : [-0.105 * S, 0, 0.105 * S]);
    const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panW * 0.74, 0.034 * S, 0.048 * S, 0.008 * S, 2, 2.5));
    for (let i = 0; i < stripSpanZ.length; i++) {
        const shoe = makeMesh(`panto_carbon_strip_${i + 1}`, shoeGeo, matCarbon);
        shoe.position.set(0, 0.175 * S, stripSpanZ[i]);
        panheadOffset.add(shoe);
    }
    shoeGeo.dispose();

    // Swept Curved Collector Horns on Both Ends (-X & +X)
    for (const sx of [-1, 1]) {
        const hornGeo = makeTaperedTube([
            [sx * (L.panW * 0.36), 0.165 * S, 0],
            [sx * (L.panW * 0.48), 0.150 * S, 0],
            [sx * (L.panW * 0.58), 0.095 * S, 0],
            [sx * (L.panW * 0.64), 0.015 * S, 0]
        ], [0.022 * S, 0.020 * S, 0.016 * S, 0.012 * S], 14, 8);
        panheadOffset.add(makeMesh(`panto_collector_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matChrome));
        hornGeo.dispose();
    }

    // 6. Optional Surge Arrester, Roof Junction Box & Panhead Arc-Shield Deflectors (hasArcShield)
    if (hasArcShield) {
        const arresterGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.068 * S, 0.03 * S],
            [0.044 * S, 0.035 * S], [0.072 * S, 0.065 * S], [0.042 * S, 0.095 * S],
            [0.072 * S, 0.125 * S], [0.042 * S, 0.155 * S], [0.072 * S, 0.185 * S],
            [0.042 * S, 0.215 * S], [0.072 * S, 0.245 * S], [0.046 * S, 0.275 * S],
            [0.060 * S, 0.285 * S], [0.060 * S, 0.32 * S], [0, 0.32 * S]
        ], 14);
        const arrester = markNamedPart(makeMesh('panto_surge_arrester', arresterGeo, matCeramic));
        arrester.position.set(-0.46 * S, L.frameY + L.frameH - 0.01 * S, 0.02 * S);
        animGroup.add(arrester);
        arresterGeo.dispose();

        const arresterCap = makeMesh('panto_arrester_cap', makeLatheProfile([[0, 0], [0.074 * S, 0], [0.074 * S, 0.032 * S], [0.045 * S, 0.055 * S], [0, 0.055 * S]], 12), matCopper);
        arresterCap.position.set(-0.46 * S, L.frameY + L.frameH + 0.305 * S, 0.02 * S);
        animGroup.add(arresterCap);

        const shieldGeo = makeRoundedBox(0.032 * S, 0.065 * S, L.panD + 0.06 * S, 0.008 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const shield = makeMesh(`panto_arc_deflector_${sx > 0 ? 'l' : 'r'}`, shieldGeo, matCopper);
            shield.position.set(sx * (L.panW * 0.385), 0.155 * S, 0);
            panheadOffset.add(shield);
        }
        shieldGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.38 * S, L.frameY + L.frameH + 0.11 * S, 0.22 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.38 * S, L.frameY + L.frameH + 0.11 * S, 0.22 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', panheadOffset, [0, 0.195 * S, 0], [0, 0, 0], { accepts: ['vfx_impact'] });

    addAutoCollider([plinth, manifoldBox], { name: 'col_panto_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(lowerArmOffset, { name: 'col_panto_lower_arm', type: 'box', parentNode: lowerArmOffset, layer: 'mechanism' });
    addAutoCollider(panheadOffset, { name: 'col_panto_panhead', type: 'box', parentNode: panheadOffset, layer: 'mechanism' });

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