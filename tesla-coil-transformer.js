// Asset: tesla_coil_transformer | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (rotor_pivot + gear_pivot + core_pivot)
// High-voltage Tesla coil transformer with helical primary winding, ceramic insulators, side capacitor bank, and rotary discharge toroid.

export const meta = {
    id: 'tesla_coil_transformer',
    name: 'Tesla Coil Transformer',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'high_voltage_emitter'],
    sceneTags: ['tesla_coil', 'transformer', 'electrical', 'generator', 'machinery', 'factory', 'steampunk'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'copper_lab', options: ['copper_lab', 'industrial_steel', 'hazard_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilTiers: { type: 'number', group: 'proportion', default: 5, min: 3, max: 7, step: 1 },
        hasCapacitorBank: { type: 'boolean', group: 'structure', default: true },
        hasSparkArrestor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Copper Lab Transformer',
            values: { colorway: 'copper_lab', accentColor: '', coilTiers: 5, hasCapacitorBank: true, hasSparkArrestor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bench Coil',
            values: { colorway: 'industrial_steel', accentColor: '', coilTiers: 3, hasCapacitorBank: false, hasSparkArrestor: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 7-Tier Array',
            values: { colorway: 'hazard_brass', accentColor: '', coilTiers: 7, hasCapacitorBank: true, hasSparkArrestor: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night High-Voltage Discharge',
            values: { colorway: 'copper_lab', accentColor: '#00E5FF', coilTiers: 6, hasCapacitorBank: true, hasSparkArrestor: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Clean Steel Discharge Tower',
            values: { colorway: 'industrial_steel', accentColor: '#FF9E2C', coilTiers: 4, hasCapacitorBank: false, hasSparkArrestor: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'high_voltage_capacitor_rack',
        'arc_furnace_generator',
        'rotary_switchgear_console',
        'steam_dynamo_turbine'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeLightningBoltGeo, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['copper_lab', 'industrial_steel', 'hazard_brass'], 'copper_lab');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilTiers = clampInt(options.coilTiers, 3, 7, 5);
    const hasCapacitorBank = options.hasCapacitorBank !== undefined ? Boolean(options.hasCapacitorBank) : true;
    const hasSparkArrestor = options.hasSparkArrestor !== undefined ? Boolean(options.hasSparkArrestor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilTiers, hasCapacitorBank, hasSparkArrestor, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        copper_lab: {
            tank: '#343D48',
            copper: '#C8753D',
            brass: '#D4A24C',
            toroid: '#C6D2DE',
            ceramic: '#E8E2D5',
            base: '#242932',
            glow: '#00E5FF'
        },
        industrial_steel: {
            tank: '#454E5B',
            copper: '#A86E44',
            brass: '#B8C4D0',
            toroid: '#DCE4EC',
            ceramic: '#CFD7E0',
            base: '#1F242C',
            glow: '#38BDF8'
        },
        hazard_brass: {
            tank: '#2F363D',
            copper: '#D48A3B',
            brass: '#E2B44B',
            toroid: '#D8C088',
            ceramic: '#F0E6D2',
            base: '#22262B',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.copper_lab;
    const glowHex = resolveHex(accentColor, pal.glow);

    const towerH = (0.78 + coilTiers * 0.11) * S;
    const L = strictLayout({
        S,
        coilTiers,
        baseW: 1.50 * S,
        baseH: 0.20 * S,
        baseD: 1.22 * S,
        tankW: 1.08 * S,
        tankH: 0.56 * S,
        tankD: 0.86 * S,
        deckTopY: (0.20 + 0.56 - 0.015) * S,
        towerH,
        rCoilCore: 0.155 * S,
        rPrimaryBase: 0.34 * S,
        rPrimaryTop: 0.25 * S,
        rToroidMajor: 0.33 * S,
        rToroidTube: 0.105 * S,
        toroidY: (0.20 + 0.56 - 0.015) * S + towerH + 0.09 * S,
        toroidCapTopY: 0.145 * S,
        portY: (0.20 + 0.29) * S,
        portOutX: (0.54 + 0.16) * S,
        rGauge: 0.105 * S,
        rSparkGear: 0.135 * S,
        rCapJar: 0.072 * S,
        capBankX: -0.66 * S
    });

    const matBase = makeMat('mat_tesla_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matTank = makeMat('mat_tesla_tank', 'primary_surface', {
        color: pal.tank, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
    });
    const matCopper = makeMat('mat_tesla_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, microKind: 'knurled_grip'
    });
    const matCeramic = makeMat('mat_tesla_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.36, metalness: 0.06
    });
    const matBrass = makeMat('mat_tesla_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matToroid = makeMat('mat_tesla_toroid', 'metal_hardware', {
        color: pal.toroid, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotorBrass = makeMat('mat_tesla_rotor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matSparkGear = makeMat('mat_tesla_spark_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_tesla_glass', 'glass_clear', {
        color: '#9FDDF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_tesla_arc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.copper_lab;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tesla_base) matByName.mat_tesla_base.color.set(p.base);
        if (matByName.mat_tesla_tank) matByName.mat_tesla_tank.color.set(p.tank);
        if (matByName.mat_tesla_copper) matByName.mat_tesla_copper.color.set(p.copper);
        if (matByName.mat_tesla_ceramic) matByName.mat_tesla_ceramic.color.set(p.ceramic);
        if (matByName.mat_tesla_brass) matByName.mat_tesla_brass.color.set(p.brass);
        if (matByName.mat_tesla_toroid) matByName.mat_tesla_toroid.color.set(p.toroid);
        if (matByName.mat_tesla_rotor_brass) matByName.mat_tesla_rotor_brass.color.set(p.brass);
        if (matByName.mat_tesla_spark_gear) matByName.mat_tesla_spark_gear.color.set(p.brass);
        if (matByName.mat_tesla_arc_glow) {
            matByName.mat_tesla_arc_glow.color.set(g);
            setDayEmissive(matByName.mat_tesla_arc_glow, g, 0.35);
            setNightEmissive(matByName.mat_tesla_arc_glow, g, 1.65);
        }
    });

    // 1. Heavy Concrete & Cast-Iron Base Plinth
    const baseSlab = markNamedPart(makeMesh(
        'tesla_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(baseSlab);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.022 * S], [0.028 * S, 0.022 * S], [0.028 * S, 0.042 * S], [0, 0.042 * S]
    ], 8);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`tesla_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.43), L.baseH - 0.006 * S, sz * (L.baseD * 0.41));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Step-Up Transformer Main Tank Housing
    const tank = markNamedPart(makeMesh(
        'tesla_transformer_tank',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tankW, L.tankH, L.tankD, 0.04 * S, 2, 2.55)),
        matTank
    ));
    tank.position.set(0, L.baseH + L.tankH * 0.5 - 0.015 * S, 0);
    animGroup.add(tank);

    const tankCrown = makeMesh(
        'tesla_tank_crown_collar',
        makeRoundedBox(L.tankW + 0.04 * S, 0.048 * S, L.tankD + 0.04 * S, 0.014 * S, 2, 2.5),
        matTank
    );
    tankCrown.position.set(0, L.deckTopY - 0.018 * S, 0);
    animGroup.add(tankCrown);

    // Rear (-Z) Cast-Iron Radiator Cooling Fins & Maintenance Hatch
    const finGeo = makeRoundedBox(0.036 * S, L.tankH * 0.72, 0.095 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 5; f++) {
        const fin = makeMesh(`tesla_rear_radiator_fin_${f + 1}`, finGeo, matTank);
        fin.position.set((-0.34 + f * 0.17) * S, L.baseH + L.tankH * 0.46, -L.tankD * 0.5 - 0.032 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const rearHatch = makeMesh(
        'tesla_rear_service_hatch',
        makeRoundedBox(0.28 * S, 0.22 * S, 0.032 * S, 0.008 * S, 1, 2.5),
        matBrass
    );
    rearHatch.position.set(0, L.baseH + L.tankH * 0.46, -L.tankD * 0.5 - 0.072 * S);
    animGroup.add(rearHatch);

    // 3. Front (+Z) Recessed Control Console, Kilovoltmeter Gauge & HV Nameplate
    const frontRecess = markNamedPart(makeMesh(
        'tesla_control_console_bay',
        makeRecessedPanel(0.46 * S, 0.38 * S, 0.065 * S, 0.032 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }),
        matTank
    ));
    frontRecess.position.set(-0.22 * S, L.baseH + L.tankH * 0.50, L.tankD * 0.5 + 0.012 * S);
    animGroup.add(frontRecess);

    const gaugeBackingGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [0, 0.036 * S]
    ], 18);
    gaugeBackingGeo.rotateX(Math.PI * 0.5);
    const gaugeBacking = makeMesh('tesla_kv_gauge_housing', gaugeBackingGeo, matBrass);
    gaugeBacking.position.set(-0.30 * S, L.baseH + L.tankH * 0.56, L.tankD * 0.5 + 0.020 * S);
    animGroup.add(gaugeBacking);
    gaugeBackingGeo.dispose();

    const matKvGauge = makeCanvasDecal('mat_tesla_kv_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.78, Math.PI * 2.22);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.82, Math.PI * 2.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E8F1F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kV', w * 0.5, h * 0.78, w * 0.5);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('tesla_kv_gauge_face', gaugeBacking, matKvGauge, [L.rGauge * 1.80, L.rGauge * 1.80], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeRim = makeMesh('tesla_kv_gauge_bezel', new THREE.TorusGeometry(L.rGauge * 0.98, 0.012 * S, 8, 20), matBrass);
    gaugeRim.position.set(-0.30 * S, L.baseH + L.tankH * 0.56, L.tankD * 0.5 + 0.056 * S);
    animGroup.add(gaugeRim);

    const switchBlock = makeMesh('tesla_knife_switch_base', makeRoundedBox(0.11 * S, 0.16 * S, 0.04 * S, 0.008 * S, 1, 2.5), matCeramic);
    switchBlock.position.set(-0.09 * S, L.baseH + L.tankH * 0.56, L.tankD * 0.5 + 0.028 * S);
    animGroup.add(switchBlock);

    const switchBlade = makeMesh('tesla_knife_switch_handle', makeRoundedBox(0.026 * S, 0.12 * S, 0.048 * S, 0.006 * S, 1, 2.5), matCopper);
    switchBlade.position.set(-0.09 * S, L.baseH + L.tankH * 0.58, L.tankD * 0.5 + 0.060 * S);
    switchBlade.rotation.x = -0.35;
    animGroup.add(switchBlade);

    const matHazardPlate = makeCanvasDecal('mat_tesla_hv_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EAB308';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = '#EAB308';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        ctx2d.fillStyle = '#FACC15';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.46, w - 44);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('250 kV · TESLA COIL', w * 0.5, h * 0.78, w - 44);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.18 });
    mountSurfaceDecal('tesla_hv_nameplate', tank, matHazardPlate, [0.34 * S, 0.14 * S], {
        face: '+z', offsetUV: [-0.22 * S, -0.17 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 4. Synchronous Rotary Spark-Gap Wheel (gear_pivot, Z-axis spin, radial_z AO)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.27 * S, L.baseH + L.tankH * 0.52, L.tankD * 0.5 + 0.055 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sparkWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rSparkGear, L.rSparkGear * 0.78, 0.42),
        0.044 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('tesla_spark_gap_wheel', sparkWheelGeo, matSparkGear)));
    sparkWheelGeo.dispose();

    const sparkHubGeo = makeLatheProfile([
        [0, -0.055 * S], [0.052 * S, -0.055 * S], [0.052 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    sparkHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('tesla_spark_gap_hub', sparkHubGeo, matTank));
    sparkHubGeo.dispose();

    const sparkGuard = makeMesh(
        'tesla_spark_guard_dome',
        new THREE.SphereGeometry(L.rSparkGear * 1.18, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
        matGlass,
        false
    );
    sparkGuard.rotation.x = Math.PI * 0.5;
    sparkGuard.position.set(0.27 * S, L.baseH + L.tankH * 0.52, L.tankD * 0.5 + 0.015 * S);
    animGroup.add(sparkGuard);

    const sparkRim = makeMesh('tesla_spark_guard_flange', new THREE.TorusGeometry(L.rSparkGear * 1.18, 0.014 * S, 8, 20), matTank);
    sparkRim.position.set(0.27 * S, L.baseH + L.tankH * 0.52, L.tankD * 0.5 + 0.018 * S);
    animGroup.add(sparkRim);

    // Status Beacon on Front-Right Deck Corner
    const beaconBase = makeMesh(
        'tesla_status_beacon_base',
        makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.035 * S], [0.046 * S, 0.052 * S], [0, 0.052 * S]], 12),
        matBrass
    );
    beaconBase.position.set(0.42 * S, L.deckTopY - 0.008 * S, 0.30 * S);
    const beaconLamp = makeMesh('tesla_status_beacon_lamp', new THREE.SphereGeometry(0.048 * S, 12, 8), matGlow, false);
    beaconLamp.position.set(0.42 * S, L.deckTopY + 0.052 * S, 0.30 * S);
    animGroup.add(beaconBase, beaconLamp);

    // 5. Left & Right Flanged High-Voltage Conduit Ports (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.038 * S], [0.098 * S, 0.038 * S], [0.098 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`tesla_hv_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTank);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.tankW * 0.5 - 0.015 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 6. Central Secondary Winding Tower & Ceramic Insulator Sheds
    const towerBaseCollar = makeMesh(
        'tesla_tower_base_collar',
        makeLatheProfile([
            [0, 0], [L.rCoilCore * 1.48, 0], [L.rCoilCore * 1.48, 0.055 * S],
            [L.rCoilCore * 1.24, 0.085 * S], [L.rCoilCore * 1.12, 0.12 * S], [0, 0.12 * S]
        ], 18),
        matCeramic
    );
    towerBaseCollar.position.set(0, L.deckTopY - 0.012 * S, 0);
    animGroup.add(towerBaseCollar);

    const secondaryTower = markNamedPart(makeMesh(
        'tesla_secondary_winding_coil',
        makeLatheProfile([
            [0, 0], [L.rCoilCore, 0], [L.rCoilCore, L.towerH], [L.rCoilCore * 0.86, L.towerH + 0.06 * S], [0, L.towerH + 0.06 * S]
        ], 20),
        matCopper
    ));
    secondaryTower.position.set(0, L.deckTopY + 0.04 * S, 0);
    animGroup.add(secondaryTower);

    const ringGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rCoilCore * 1.30, -0.022 * S], [L.rCoilCore * 1.38, 0],
        [L.rCoilCore * 1.30, 0.022 * S], [0, 0.022 * S]
    ], 18);
    for (let t = 0; t < coilTiers; t++) {
        const frac = (t + 0.65) / (coilTiers + 0.3);
        const tierRing = makeMesh(`tesla_insulator_shed_${t + 1}`, ringGeo, matCeramic);
        tierRing.position.set(0, L.deckTopY + 0.08 * S + frac * (L.towerH - 0.10 * S), 0);
        animGroup.add(tierRing);
    }
    ringGeo.dispose();

    // 7. Helical Primary Copper Coil & 4 Porcelain Support Pillars
    const primaryH = Math.min(0.42 * S, L.towerH * 0.44);
    const primaryCoilGeo = wrapRibbonOnSurface(
        (_y, t) => L.rPrimaryBase + (L.rPrimaryTop - L.rPrimaryBase) * t,
        L.deckTopY + 0.07 * S,
        L.deckTopY + 0.07 * S + primaryH,
        { turns: 3.5, samples: 68, thickness: 0.024 * S, width: 0.036 * S, embed: 0, startDeg: 25, profile: 'round' }
    );
    const primaryCoil = markNamedPart(makeMesh('tesla_primary_helical_coil', primaryCoilGeo, matCopper));
    animGroup.add(primaryCoil);

    const postGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.038 * S, 0.04 * S], [0.028 * S, 0.06 * S],
        [0.036 * S, 0.14 * S], [0.026 * S, 0.22 * S], [0.036 * S, 0.30 * S],
        [0.028 * S, primaryH + 0.05 * S], [0, primaryH + 0.05 * S]
    ], 12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rPost = (L.rPrimaryBase + L.rPrimaryTop) * 0.5;
        const px = Math.cos(ang) * rPost;
        const pz = Math.sin(ang) * rPost;
        const post = makeMesh(`tesla_primary_support_post_${i + 1}`, postGeo, matCeramic);
        post.position.set(px, L.deckTopY - 0.01 * S, pz);
        animGroup.add(post);

        makeStrutBetween(
            `tesla_guy_insulator_strut_${i + 1}`,
            [Math.cos(ang) * 0.44 * S, L.deckTopY - 0.01 * S, Math.sin(ang) * 0.36 * S],
            [Math.cos(ang) * L.rCoilCore * 0.92, L.deckTopY + primaryH + 0.14 * S, Math.sin(ang) * L.rCoilCore * 0.92],
            [0.018 * S, 0.015 * S],
            matBrass,
            { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
    }
    postGeo.dispose();

    // 8. Optional Side-Mounted High-Voltage Capacitor Bank (-X Asymmetric Hero Mass)
    if (hasCapacitorBank) {
        const rackBase = markNamedPart(makeMesh(
            'tesla_capacitor_rack_frame',
            makeRoundedBox(0.24 * S, 0.048 * S, 0.62 * S, 0.010 * S, 1, 2.5),
            matTank
        ));
        rackBase.position.set(L.capBankX, L.baseH + 0.018 * S, 0);
        animGroup.add(rackBase);

        const jarGeo = makeLatheProfile([
            [0, 0], [L.rCapJar, 0], [L.rCapJar, 0.34 * S], [L.rCapJar * 0.78, 0.37 * S], [0, 0.37 * S]
        ], 14);
        const capTopGeo = makeLatheProfile([
            [0, 0], [L.rCapJar * 0.64, 0], [L.rCapJar * 0.64, 0.04 * S], [0.022 * S, 0.075 * S], [0, 0.075 * S]
        ], 12);
        for (let c = 0; c < 3; c++) {
            const cz = (-0.20 + c * 0.20) * S;
            const jar = makeMesh(`tesla_capacitor_cell_${c + 1}`, jarGeo, matGlass, false);
            jar.position.set(L.capBankX, L.baseH + 0.036 * S, cz);
            animGroup.add(jar);

            const innerCore = makeMesh(`tesla_capacitor_foil_${c + 1}`, makeLatheProfile([
                [0, 0], [L.rCapJar * 0.72, 0], [L.rCapJar * 0.72, 0.28 * S], [0, 0.28 * S]
            ], 12), matCopper);
            innerCore.position.set(L.capBankX, L.baseH + 0.048 * S, cz);
            animGroup.add(innerCore);

            const capTop = makeMesh(`tesla_capacitor_insulator_${c + 1}`, capTopGeo, matCeramic);
            capTop.position.set(L.capBankX, L.baseH + 0.39 * S, cz);
            animGroup.add(capTop);
        }
        jarGeo.dispose();
        capTopGeo.dispose();

        // Copper Busbar Rail + Tank Jumper Bridge
        makeStrutBetween(
            'tesla_capacitor_busbar_rail',
            [L.capBankX, L.baseH + 0.465 * S, -0.22 * S],
            [L.capBankX, L.baseH + 0.465 * S, 0.22 * S],
            0.016 * S,
            matCopper,
            { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            'tesla_capacitor_busbar_jumper',
            [L.capBankX, L.baseH + 0.465 * S, 0],
            [-L.tankW * 0.46, L.deckTopY - 0.03 * S, 0],
            0.016 * S,
            matCopper,
            { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
        );
    }

    // 9. Rotary High-Voltage Discharge Toroid (rotor_pivot, Y-axis spin, radial_y AO)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.toroidY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const neckCollar = makeMesh(
        'tesla_toroid_slip_collar',
        makeLatheProfile([
            [0, -0.10 * S], [L.rCoilCore * 1.16, -0.10 * S], [L.rCoilCore * 1.16, -0.02 * S],
            [L.rToroidMajor * 0.78, 0.02 * S], [L.rToroidMajor * 0.78, 0.06 * S], [0, 0.06 * S]
        ], 18),
        matRotorBrass
    );
    rotorPivot.add(neckCollar);

    const toroidGeo = new THREE.TorusGeometry(L.rToroidMajor, L.rToroidTube, 14, 28);
    toroidGeo.rotateX(Math.PI * 0.5);
    const toroidMesh = markNamedPart(makeMesh('tesla_discharge_toroid', toroidGeo, matToroid));
    rotorPivot.add(toroidMesh);
    toroidGeo.dispose();

    const domeCap = makeMesh(
        'tesla_toroid_crown_dome',
        makeLatheProfile([
            [0, -0.02 * S], [L.rToroidMajor * 0.74, -0.02 * S], [L.rToroidMajor * 0.62, 0.08 * S],
            [0.11 * S, 0.135 * S], [0.065 * S, L.toroidCapTopY], [0, L.toroidCapTopY]
        ], 18),
        matRotorBrass
    );
    rotorPivot.add(domeCap);

    // Energy Core Apex Node (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, L.toroidCapTopY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const coronaSphere = markNamedPart(makeMesh(
        'tesla_corona_apex_core',
        new THREE.SphereGeometry(0.062 * S, 14, 10),
        matGlow,
        false
    ));
    coronaSphere.position.set(0, 0.042 * S, 0);
    corePivot.add(coronaSphere);

    // 10. Optional Rotary Spark-Arrestor Electrodes & Plasma Discharge Arcs
    if (hasSparkArrestor) {
        const tipSphereGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
        const beadGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
        for (let k = 0; k < 3; k++) {
            const ang = k * ((Math.PI * 2) / 3);
            const rInner = L.rToroidMajor + L.rToroidTube * 0.55;
            const rOuter = L.rToroidMajor + L.rToroidTube + 0.14 * S;
            const pA = [Math.cos(ang) * rInner, 0.02 * S, Math.sin(ang) * rInner];
            const pB = [Math.cos(ang) * rOuter, 0.085 * S, Math.sin(ang) * rOuter];

            makeStrutBetween(
                `tesla_spark_electrode_arm_${k + 1}`,
                pA, pB, [0.016 * S, 0.012 * S], matRotorBrass,
                { embed: 0.02 * S, radialSeg: 8, parent: rotorPivot }
            );

            const bead = makeMesh(`tesla_electrode_bead_${k + 1}`, beadGeo, matCeramic);
            bead.position.set((pA[0] + pB[0]) * 0.5, (pA[1] + pB[1]) * 0.5, (pA[2] + pB[2]) * 0.5);
            rotorPivot.add(bead);

            const tip = makeMesh(`tesla_electrode_tip_${k + 1}`, tipSphereGeo, matToroid);
            tip.position.set(pB[0], pB[1], pB[2]);
            rotorPivot.add(tip);

            const arcGeo = makeLightningBoltGeo(
                [pB[0], pB[1], pB[2]],
                [0, L.toroidCapTopY + 0.042 * S, 0],
                { segments: 9, jaggedness: 0.055 * S, radius: 0.011 * S, branches: 1, seed: 101 + k * 37 }
            );
            const arcMesh = makeMesh(`tesla_plasma_discharge_arc_${k + 1}`, arcGeo, matGlow, false);
            rotorPivot.add(arcMesh);
        }
        tipSphereGeo.dispose();
        beadGeo.dispose();
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portOutX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portOutX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', corePivot, [0, 0.08 * S, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_status'] });

    addAutoCollider([baseSlab, tank], { name: 'col_tesla_base_tank', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([secondaryTower], { name: 'col_tesla_coil_tower', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([rotorPivot], { name: 'col_tesla_toroid', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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