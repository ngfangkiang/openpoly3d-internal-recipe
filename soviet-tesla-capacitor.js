// Asset: soviet_tesla_capacitor | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Soviet High-Voltage Tesla Capacitor Tower

export const meta = {
    id: 'soviet_tesla_capacitor',
    name: 'Soviet Tesla Capacitor',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'high_voltage_emitter'],
    sceneTags: ['soviet', 'tesla', 'capacitor', 'coil', 'generator', 'factory', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soviet_olive', options: ['soviet_olive', 'red_vanguard', 'cobalt_dynamo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilRings: { type: 'number', group: 'proportion', default: 4, min: 3, max: 6, step: 1 },
        hasArcCondensers: { type: 'boolean', group: 'structure', default: true },
        hasSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Soviet Olive Capacitor',
            values: { colorway: 'soviet_olive', accentColor: '', coilRings: 4, hasArcCondensers: true, hasSafetyCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Coil',
            values: { colorway: 'cobalt_dynamo', accentColor: '', coilRings: 3, hasArcCondensers: false, hasSafetyCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Tier Vanguard',
            values: { colorway: 'red_vanguard', accentColor: '', coilRings: 6, hasArcCondensers: true, hasSafetyCage: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night High-Voltage Surge',
            values: { colorway: 'soviet_olive', accentColor: '#00E5FF', coilRings: 5, hasArcCondensers: true, hasSafetyCage: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Caged Red Core',
            values: { colorway: 'red_vanguard', accentColor: '#FF9E2C', coilRings: 4, hasArcCondensers: false, hasSafetyCage: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['soviet_arc_transformer', 'soviet_dynamo_turbine', 'soviet_breaker_console', 'soviet_insulated_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeLightningBoltGeo,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soviet_olive', 'red_vanguard', 'cobalt_dynamo'], 'soviet_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilRings = clampInt(options.coilRings, 3, 6, 4);
    const hasArcCondensers = options.hasArcCondensers !== undefined ? Boolean(options.hasArcCondensers) : true;
    const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilRings, hasArcCondensers, hasSafetyCage, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        soviet_olive: {
            chassis: '#4A5B47', iron: '#353C44', copper: '#C97B42', brass: '#D4A24C',
            ceramic: '#7B4631', concrete: '#5E646D', hazard: '#D9A436', glow: '#00E5FF'
        },
        red_vanguard: {
            chassis: '#8E3232', iron: '#30353D', copper: '#D18345', brass: '#DEB156',
            ceramic: '#E8DFD1', concrete: '#555B64', hazard: '#E0AC38', glow: '#FF9E2C'
        },
        cobalt_dynamo: {
            chassis: '#3B5872', iron: '#2F3640', copper: '#C87D4B', brass: '#B8C4D0',
            ceramic: '#6E4B3A', concrete: '#596069', hazard: '#E5B23E', glow: '#38E8FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.soviet_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseW = (hasArcCondensers ? 1.88 : 1.38) * S;
    const baseH = 0.16 * S;
    const baseD = 1.18 * S;
    const subH = 0.08 * S;
    const chassisW = 1.08 * S;
    const chassisH = 0.68 * S;
    const chassisD = 0.80 * S;
    const chassisBotY = baseH + subH;
    const chassisTopY = chassisBotY + chassisH;
    const collarH = 0.14 * S;
    const ringStep = 0.175 * S;
    const towerBotY = chassisTopY + collarH;
    const towerH = coilRings * ringStep + 0.14 * S;
    const rotorY = towerBotY + towerH + 0.10 * S;
    const crownY = rotorY + 0.24 * S;

    const L = strictLayout({
        S, coilRings, hasArcCondensers, hasSafetyCage,
        baseW, baseH, baseD, subH,
        chassisW, chassisH, chassisD, chassisBotY, chassisTopY,
        chassisMidY: chassisBotY + chassisH * 0.5,
        collarH, ringStep, towerBotY, towerH, rotorY, crownY,
        rTower: 0.23 * S,
        rRotor: 0.36 * S,
        rCrown: 0.34 * S,
        rGear: 0.14 * S,
        rTank: 0.17 * S,
        rGauge: 0.115 * S,
        tankX: 0.72 * S,
        tankH: 0.64 * S,
        portY: chassisBotY + 0.34 * S
    });

    const matConcrete = makeMat('mat_tesla_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matChassis = makeMat('mat_tesla_chassis', 'primary_surface', {
        color: pal.chassis, roughness: 0.46, metalness: 0.34, hdrMetalness: 0.54, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_tesla_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.80
    });
    const matCopper = makeMat('mat_tesla_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_tesla_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRotorCopper = makeMat('mat_tesla_rotor_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotorSteel = makeMat('mat_tesla_rotor_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGearBrass = makeMat('mat_tesla_gear_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matCeramic = makeMat('mat_tesla_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.06, surfaceFinish: 'glossy'
    });
    const matHazard = makeMat('mat_tesla_hazard', 'cloth_accent', {
        color: pal.hazard, roughness: 0.52, metalness: 0.12
    });
    const matGlass = makeMat('mat_tesla_glass', 'glass_clear', {
        color: '#A9E8FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_tesla_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soviet_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tesla_chassis) matByName.mat_tesla_chassis.color.set(p.chassis);
        if (matByName.mat_tesla_iron) matByName.mat_tesla_iron.color.set(p.iron);
        if (matByName.mat_tesla_copper) matByName.mat_tesla_copper.color.set(p.copper);
        if (matByName.mat_tesla_rotor_copper) matByName.mat_tesla_rotor_copper.color.set(p.copper);
        if (matByName.mat_tesla_brass) matByName.mat_tesla_brass.color.set(p.brass);
        if (matByName.mat_tesla_gear_brass) matByName.mat_tesla_gear_brass.color.set(p.brass);
        if (matByName.mat_tesla_ceramic) matByName.mat_tesla_ceramic.color.set(p.ceramic);
        if (matByName.mat_tesla_concrete) matByName.mat_tesla_concrete.color.set(p.concrete);
        if (matByName.mat_tesla_hazard) matByName.mat_tesla_hazard.color.set(p.hazard);
        if (matByName.mat_tesla_glow) {
            matByName.mat_tesla_glow.color.set(g);
            setDayEmissive(matByName.mat_tesla_glow, g, 0.40);
            setNightEmissive(matByName.mat_tesla_glow, g, 1.75);
        }
    });

    // 1. Concrete Plinth & Stepped Steel Subframe
    const baseSlab = markNamedPart(makeMesh('tesla_concrete_plinth', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, 2.5), matConcrete));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const subFrame = markNamedPart(makeMesh('tesla_steel_subframe', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, L.subH + 0.015 * S, L.baseD - 0.14 * S, 0.02 * S, 2, 2.5)), matIron));
    subFrame.position.set(0, L.baseH + L.subH * 0.5 - 0.005 * S, 0);
    animGroup.add(subFrame);

    const anchorBoltGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.032 * S], [0.028 * S, 0.046 * S], [0, 0.046 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`tesla_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.44), L.baseH - 0.008 * S, sz * (L.baseD * 0.42));
            animGroup.add(bolt);
        }
    }
    anchorBoltGeo.dispose();

    // 2. Armored Soviet Transformer Chassis
    const chassis = markNamedPart(makeMesh('tesla_main_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH + 0.02 * S, L.chassisD, 0.045 * S, 2, 2.55)), matChassis));
    chassis.position.set(0, L.chassisMidY - 0.005 * S, 0);
    animGroup.add(chassis);

    const topPlate = makeMesh('tesla_chassis_top_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.10 * S, 0.055 * S, L.chassisD - 0.10 * S, 0.018 * S, 2, 2.5)), matIron);
    topPlate.position.set(0, L.chassisTopY + 0.015 * S, 0);
    animGroup.add(topPlate);

    // Front Recessed Telemetry Bay (+Z)
    const frontBay = markNamedPart(makeMesh('tesla_front_bay', makeRecessedPanel(0.84 * S, 0.44 * S, 0.09 * S, 0.055 * S, 0.045 * S, 0.012 * S, { face: '+z' }), matIron));
    frontBay.position.set(0, L.chassisMidY + 0.02 * S, L.chassisD * 0.5 + 0.025 * S);
    animGroup.add(frontBay);

    // Circular Analog Kilovolt Gauge (mounted proud on recessed bay)
    const gaugeHousingGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.15, 0], [L.rGauge * 1.15, 0.05 * S],
        [L.rGauge * 0.98, 0.065 * S], [0, 0.065 * S]
    ], 16);
    gaugeHousingGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('tesla_kv_gauge_housing', gaugeHousingGeo, matBrass));
    gaugeHousing.position.set(-0.04 * S, L.chassisMidY + 0.06 * S, L.chassisD * 0.5 + 0.018 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_tesla_kv_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EFE6D1';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#242930';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 18;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.35, Math.PI * 0.12); ctx2d.stroke();
        ctx2d.strokeStyle = '#1E2329';
        ctx2d.lineWidth = 6;
        for (let i = 0; i <= 8; i++) {
            const ang = Math.PI * 0.8 + (i / 8) * Math.PI * 1.3;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.27, h * 0.5 + Math.sin(ang) * w * 0.27);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.38, h * 0.5 + Math.sin(ang) * w * 0.38);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#1E2329';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', w * 0.5, h * 0.78, w * 0.5);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#242930';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: '#FFF4D8', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('tesla_kv_gauge_face', gaugeHousing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Front Lower Hazard Stencil Decal
    const matStencil = makeCanvasDecal('mat_tesla_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#22262D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0); ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 + 8, 42); ctx2d.lineTo(i * 64 - 24, 42);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2EAD8';
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('T-42 // HV 800kV', w * 0.5, h * 0.80, w * 0.88);
    }, { width: 512, height: 128 });
    mountSurfaceDecal('tesla_front_stencil', chassis, matStencil, [0.58 * S, 0.12 * S], {
        face: '+z', offsetUV: [0, -0.24 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Front-Right Rotary Timing Gear (Z-axis radial AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.27 * S, L.chassisMidY + 0.02 * S, L.chassisD * 0.5 + 0.068 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.78, 0.45), 0.045 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('tesla_timing_gear', cogGeo, matGearBrass)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.038 * S], [0.052 * S, -0.038 * S], [0.052 * S, 0.038 * S], [0, 0.038 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('tesla_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // Front-Left Asymmetric Knife-Switch Breaker Lever
    const switchPivot = markNamedPart(mountPivotAtLocal('switch_pivot', animGroup, [-0.29 * S, L.chassisMidY - 0.02 * S, L.chassisD * 0.5 + 0.048 * S], {
        role: 'breaker_lever', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-45, 45] }
    }));
    const switchOffset = makeOffsetGroup(switchPivot, 'switch_lever_offset', { rot: [nightMode ? -0.45 : 0.45, 0, 0] });
    const leverArm = makeMesh('tesla_breaker_arm', makeRoundedBox(0.032 * S, 0.032 * S, 0.14 * S, 0.008 * S, 1, 2.5), matIron);
    leverArm.position.set(0, 0, 0.06 * S);
    const leverHandle = makeMesh('tesla_breaker_handle', makeRoundedBox(0.11 * S, 0.042 * S, 0.042 * S, 0.012 * S, 1, 2.5), matHazard);
    leverHandle.position.set(0, 0, 0.135 * S);
    switchOffset.add(leverArm, leverHandle);

    // Rear Cooling Radiator Fins & Inspection Hatch (-Z, back_34 polish)
    const finGeo = makeRoundedBox(0.84 * S, 0.034 * S, 0.08 * S, 0.009 * S, 1, 2.5);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`tesla_rear_fin_${f + 1}`, finGeo, matIron);
        fin.position.set(0, L.chassisBotY + 0.12 * S + f * 0.11 * S, -L.chassisD * 0.5 - 0.022 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // Asymmetric Rear-Left Auxiliary Pressure Bottle (strictly outside rotor sweep)
    const auxBottleGeo = makeLatheProfile([
        [0, 0], [0.085 * S, 0], [0.095 * S, 0.04 * S], [0.095 * S, 0.36 * S],
        [0.065 * S, 0.42 * S], [0.035 * S, 0.42 * S], [0.035 * S, 0.47 * S], [0, 0.47 * S]
    ], 12);
    const auxBottle = makeMesh('tesla_aux_accumulator', auxBottleGeo, matHazard);
    auxBottle.position.set(-0.42 * S, L.chassisBotY + 0.04 * S, -L.chassisD * 0.5 - 0.08 * S);
    animGroup.add(auxBottle);
    auxBottleGeo.dispose();
    const auxStrap = makeMesh('tesla_aux_strap', makeRoundedBox(0.21 * S, 0.04 * S, 0.18 * S, 0.008 * S, 1, 2.5), matIron);
    auxStrap.position.set(-0.42 * S, L.chassisBotY + 0.24 * S, -L.chassisD * 0.5 - 0.04 * S);
    animGroup.add(auxStrap);

    // Side Flanged Pipe Ports (-X / +X)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.038 * S],
        [0.12 * S, 0.038 * S], [0.12 * S, 0.15 * S], [0, 0.15 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`tesla_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.chassisW * 0.5 - 0.02 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 3. Central Tesla Capacitor Column (Ceramic Insulator Core + Copper Coils)
    const collarGeo = makeLatheProfile([
        [0, 0], [0.34 * S, 0], [0.34 * S, 0.05 * S], [0.28 * S, 0.09 * S],
        [0.26 * S, L.collarH + 0.02 * S], [0, L.collarH + 0.02 * S]
    ], 16);
    const collar = markNamedPart(makeMesh('tesla_tower_collar', collarGeo, matIron));
    collar.position.set(0, L.chassisTopY - 0.01 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    const coreGeo = makeLatheProfile([
        [0, 0], [0.18 * S, 0], [0.17 * S, L.towerH * 0.5], [0.15 * S, L.towerH + 0.16 * S], [0, L.towerH + 0.16 * S]
    ], 16);
    const coreColumn = markNamedPart(makeMesh('tesla_insulator_core', coreGeo, matCeramic));
    coreColumn.position.set(0, L.towerBotY - 0.02 * S, 0);
    animGroup.add(coreColumn);
    coreGeo.dispose();

    const skirtGeo = makeLatheProfile([
        [0, 0], [0.27 * S, 0], [0.31 * S, 0.032 * S], [0.25 * S, 0.068 * S], [0, 0.068 * S]
    ], 16);
    const coilGeo = new THREE.TorusGeometry(0.24 * S, 0.026 * S, 8, 20);
    coilGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < L.coilRings; i++) {
        const yRing = L.towerBotY + 0.05 * S + i * L.ringStep;
        const skirt = makeMesh(`tesla_ceramic_skirt_${i + 1}`, skirtGeo, matCeramic);
        skirt.position.set(0, yRing, 0);
        animGroup.add(skirt);

        const winding = makeMesh(`tesla_copper_coil_${i + 1}`, coilGeo, matCopper);
        winding.position.set(0, yRing + 0.092 * S, 0);
        animGroup.add(winding);
    }
    skirtGeo.dispose();
    coilGeo.dispose();

    // 4. Rotary Commutator & Corona Vanes (Y-axis centered, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHubGeo = makeLatheProfile([
        [0, -0.06 * S], [0.18 * S, -0.06 * S], [0.21 * S, 0], [0.18 * S, 0.06 * S], [0, 0.06 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('tesla_rotor_hub', rotorHubGeo, matRotorSteel)));
    rotorHubGeo.dispose();

    const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.028 * S, 8, 22);
    rotorRingGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('tesla_rotor_ring', rotorRingGeo, matRotorCopper));
    rotorRingGeo.dispose();

    const vaneGeo = makeRoundedBox(L.rRotor * 0.96, 0.042 * S, 0.055 * S, 0.01 * S, 1, 2.5);
    const tipOrbGeo = new THREE.SphereGeometry(0.048 * S, 10, 8);
    for (let v = 0; v < 3; v++) {
        const ang = (v / 3) * Math.PI * 2;
        const vane = makeMesh(`tesla_rotor_vane_${v + 1}`, vaneGeo, matRotorSteel);
        vane.rotation.y = ang;
        vane.position.set(Math.cos(ang) * L.rRotor * 0.52, 0, -Math.sin(ang) * L.rRotor * 0.52);
        rotorPivot.add(vane);

        const tip = makeMesh(`tesla_rotor_node_${v + 1}`, tipOrbGeo, matRotorCopper);
        tip.position.set(Math.cos(ang) * (L.rRotor + 0.025 * S), 0, -Math.sin(ang) * (L.rRotor + 0.025 * S));
        rotorPivot.add(tip);
    }
    vaneGeo.dispose();
    tipOrbGeo.dispose();

    // 5. Toroidal Corona Emitter Crown & Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const neckStemGeo = makeLatheProfile([[0, -0.18 * S], [0.11 * S, -0.18 * S], [0.13 * S, -0.02 * S], [0, -0.02 * S]], 14);
    corePivot.add(makeMesh('tesla_crown_stem', neckStemGeo, matIron));
    neckStemGeo.dispose();

    const crownTorusGeo = new THREE.TorusGeometry(L.rCrown, 0.088 * S, 12, 24);
    crownTorusGeo.rotateX(Math.PI * 0.5);
    corePivot.add(markNamedPart(makeMesh('tesla_corona_torus', crownTorusGeo, matRotorSteel)));
    crownTorusGeo.dispose();

    const plasmaOrb = markNamedPart(makeMesh('tesla_plasma_core', new THREE.SphereGeometry(0.115 * S, 14, 10), matGlow, false));
    plasmaOrb.position.set(0, 0.08 * S, 0);
    corePivot.add(plasmaOrb);

    const glassDome = makeMesh('tesla_core_glass_dome', new THREE.SphereGeometry(0.155 * S, 14, 10), matGlass, false);
    glassDome.position.set(0, 0.08 * S, 0);
    corePivot.add(glassDome);

    const spireGeo = makeLatheProfile([
        [0, 0.16 * S], [0.055 * S, 0.16 * S], [0.032 * S, 0.34 * S], [0.052 * S, 0.39 * S], [0, 0.43 * S]
    ], 12);
    corePivot.add(markNamedPart(makeMesh('tesla_discharge_spire', spireGeo, matBrass)));
    spireGeo.dispose();

    const noduleGeo = new THREE.SphereGeometry(0.055 * S, 10, 8);
    for (let n = 0; n < 4; n++) {
        const ang = (n / 4) * Math.PI * 2 + Math.PI * 0.25;
        const nx = Math.cos(ang) * (L.rCrown + 0.06 * S);
        const nz = Math.sin(ang) * (L.rCrown + 0.06 * S);
        const nod = makeMesh(`tesla_crown_nodule_${n + 1}`, noduleGeo, matCopper);
        nod.position.set(nx, 0.02 * S, nz);
        corePivot.add(nod);

        if (n < 3) {
            const arcGeo = makeLightningBoltGeo([nx * 0.88, 0.04 * S, nz * 0.88], [0, 0.34 * S, 0], {
                segments: 7, jaggedness: 0.045 * S, radius: (nightMode ? 0.014 : 0.009) * S, seed: 101 + n * 17
            });
            corePivot.add(makeMesh(`tesla_corona_arc_${n + 1}`, arcGeo, matGlow, false));
            arcGeo.dispose();
        }
    }
    noduleGeo.dispose();

    // 6. Optional Twin Flanking Oil-Filled Capacitor Banks (hasArcCondensers)
    const condenserMeshes = [];
    if (L.hasArcCondensers) {
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank, 0], [L.rTank * 1.06, 0.04 * S], [L.rTank * 1.06, L.tankH - 0.05 * S],
            [L.rTank * 0.92, L.tankH], [0, L.tankH]
        ], 14);
        const bushingGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0], [0.095 * S, 0.04 * S], [0.065 * S, 0.08 * S],
            [0.09 * S, 0.12 * S], [0.055 * S, 0.17 * S], [0, 0.17 * S]
        ], 12);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const tx = sgn * L.tankX;
            const tank = markNamedPart(makeMesh(`tesla_condenser_tank_${tag}`, tankGeo, matChassis));
            tank.position.set(tx, L.chassisBotY - 0.01 * S, -0.04 * S);
            animGroup.add(tank);
            condenserMeshes.push(tank);

            const capBand = makeMesh(`tesla_condenser_band_${tag}`, makeLatheProfile([[0, 0], [L.rTank * 1.12, 0], [L.rTank * 1.12, 0.06 * S], [0, 0.06 * S]], 14), matIron);
            capBand.position.set(tx, L.chassisBotY + L.tankH * 0.45, -0.04 * S);
            animGroup.add(capBand);

            const bush = makeMesh(`tesla_condenser_bushing_${tag}`, bushingGeo, matCeramic);
            bush.position.set(tx, L.chassisBotY + L.tankH - 0.01 * S, -0.04 * S);
            animGroup.add(bush);
            condenserMeshes.push(bush);

            // Curved Copper Busbar bridging Condenser Bushing -> Lower Tower Collar (strictly below rotorY)
            const busGeo = makeTaperedTube([
                [tx, L.chassisBotY + L.tankH + 0.14 * S, -0.04 * S],
                [tx * 0.92, L.chassisBotY + L.tankH + 0.25 * S, -0.04 * S],
                [sgn * 0.42 * S, L.towerBotY + 0.10 * S, -0.04 * S],
                [sgn * 0.18 * S, L.towerBotY + 0.06 * S, -0.04 * S]
            ], 0.026 * S, 12, 8);
            const busbar = makeMesh(`tesla_copper_busbar_${tag}`, busGeo, matCopper);
            animGroup.add(busbar);
            busGeo.dispose();
        }
        tankGeo.dispose();
        bushingGeo.dispose();
    }

    // 7. Optional Heavy Industrial Safety Guard Rail & Warning Beacon (hasSafetyCage)
    if (L.hasSafetyCage) {
        const railH = 0.56 * S;
        const railX = L.baseW * 0.44;
        const railZ = L.baseD * 0.42;
        const posts = [
            [-railX, L.chassisBotY - 0.01 * S, -railZ],
            [railX, L.chassisBotY - 0.01 * S, -railZ],
            [-railX, L.chassisBotY - 0.01 * S, railZ * 0.45],
            [railX, L.chassisBotY - 0.01 * S, railZ * 0.45]
        ];
        posts.forEach((p, idx) => {
            makeStrutBetween(`tesla_cage_post_${idx + 1}`, p, [p[0], p[1] + railH, p[2]], 0.024 * S, matHazard, { embed: 0.015 * S, parent: animGroup });
        });
        const topY = L.chassisBotY + railH - 0.02 * S;
        makeStrutBetween('tesla_cage_rail_back', [-railX, topY, -railZ], [railX, topY, -railZ], 0.022 * S, matHazard, { embed: 0.02 * S, parent: animGroup });
        makeStrutBetween('tesla_cage_rail_l', [railX, topY, -railZ], [railX, topY, railZ * 0.45], 0.022 * S, matHazard, { embed: 0.02 * S, parent: animGroup });
        makeStrutBetween('tesla_cage_rail_r', [-railX, topY, -railZ], [-railX, topY, railZ * 0.45], 0.022 * S, matHazard, { embed: 0.02 * S, parent: animGroup });

        // Asymmetric Top-Right Strobe Warning Beacon (on rear-right stanchion)
        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.04 * S], [0.048 * S, 0.06 * S], [0, 0.06 * S]], 10);
        const beaconBase = makeMesh('tesla_beacon_base', beaconBaseGeo, matIron);
        beaconBase.position.set(railX, topY + 0.01 * S, -railZ);
        const beaconDome = makeMesh('tesla_warning_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matGlow, false);
        beaconDome.position.set(railX, topY + 0.095 * S, -railZ);
        animGroup.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.chassisW * 0.5 + 0.13 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.chassisW * 0.5 + 0.13 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', corePivot, [0, 0.43 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider([baseSlab, subFrame, chassis], { name: 'col_tesla_base_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([collar, coreColumn, rotorPivot, corePivot], { name: 'col_tesla_tower', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    if (condenserMeshes.length > 0) {
        addAutoCollider(condenserMeshes, { name: 'col_tesla_condensers', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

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