// Asset: hand_crank_generator | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Blueprint: Portable kinetic hand-crank dynamo with concentric spur gear, counterweighted flywheel crank, analog voltmeter, optional battery pack & roll cage.

export const meta = {
    id: 'hand_crank_generator',
    name: 'Hand Crank Generator',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hand_crank_power'],
    sceneTags: ['generator', 'hand_crank', 'dynamo', 'green_energy', 'machinery', 'emergency_power'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_teal', options: ['rescue_teal', 'industrial_amber', 'brass_dynamo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        hasBatteryPack: { type: 'boolean', group: 'structure', default: true },
        hasRollCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Rescue Teal Dynamo',
            values: { colorway: 'rescue_teal', accentColor: '', teethCount: 12, hasBatteryPack: true, hasRollCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Crank',
            values: { colorway: 'industrial_amber', accentColor: '', teethCount: 8, hasBatteryPack: false, hasRollCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Brass Dynamo',
            values: { colorway: 'brass_dynamo', accentColor: '', teethCount: 16, hasBatteryPack: true, hasRollCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Emergency Power',
            values: { colorway: 'rescue_teal', accentColor: '#00E5FF', teethCount: 12, hasBatteryPack: true, hasRollCage: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Caged Amber Generator',
            values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', teethCount: 14, hasBatteryPack: false, hasRollCage: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['portable_solar_panel_array', 'micro_wind_turbine_mast', 'industrial_battery_bank', 'emergency_floodlight_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_teal', 'industrial_amber', 'brass_dynamo'], 'rescue_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const hasBatteryPack = options.hasBatteryPack !== undefined ? Boolean(options.hasBatteryPack) : true;
    const hasRollCage = options.hasRollCage !== undefined ? Boolean(options.hasRollCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasBatteryPack, hasRollCage, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rescue_teal: { housing: '#2B6E6C', iron: '#38404A', brass: '#D4A24C', copper: '#C46D3B', base: '#242930', wood: '#8F5B34', glow: '#3FB950' },
        industrial_amber: { housing: '#D4872A', iron: '#353C46', brass: '#B8C4D0', copper: '#B85D32', base: '#23272E', wood: '#784A28', glow: '#FF9E2C' },
        brass_dynamo: { housing: '#3F5243', iron: '#2F363E', brass: '#D8A64A', copper: '#C8723E', base: '#262422', wood: '#6E4223', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        teethCount,
        hasBatteryPack,
        hasRollCage,
        baseW: 1.18 * S,
        baseH: 0.14 * S,
        baseD: 0.78 * S,
        footH: 0.045 * S,
        axleY: 0.54 * S,
        drumZ: -0.04 * S,
        drumLen: 0.68 * S,
        rDrum: 0.24 * S,
        rGear: 0.24 * S,
        gearX: 0.12 * S,
        gearZ: 0.30 * S,
        rFlywheel: 0.27 * S,
        crankX: 0.54 * S,
        rCrank: 0.19 * S,
        rGauge: 0.105 * S,
        rCoil: 0.068 * S
    });

    const matBase = makeMat('mat_gen_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matHousing = makeMat('mat_gen_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.32, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_gen_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'metal'
    });
    const matBrass = makeMat('mat_gen_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matGear = makeMat('mat_gen_gear', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matFlywheel = makeMat('mat_gen_flywheel', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
    });
    const matCrankBrass = makeMat('mat_gen_crank_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
    });
    const matCopper = makeMat('mat_gen_copper', 'metal_hardware', {
        color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_gen_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoAxis: 'radial_x'
    });
    const matGrip = makeMat('mat_gen_grip', 'secondary_trim', {
        color: '#2A2F38', roughness: 0.84, metalness: 0.05, microKind: 'knurled_grip'
    });
    const matTermRed = makeMat('mat_gen_term_red', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.38, metalness: 0.08
    });
    const matGlass = makeMat('mat_gen_glass', 'glass_clear', {
        color: '#B8E8FA', roughness: 0.09, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
    });
    const matGlow = makeMat('mat_gen_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gen_housing) matByName.mat_gen_housing.color.set(p.housing);
        if (matByName.mat_gen_iron) matByName.mat_gen_iron.color.set(p.iron);
        if (matByName.mat_gen_brass) matByName.mat_gen_brass.color.set(p.brass);
        if (matByName.mat_gen_gear) matByName.mat_gen_gear.color.set(p.brass);
        if (matByName.mat_gen_flywheel) matByName.mat_gen_flywheel.color.set(p.iron);
        if (matByName.mat_gen_crank_brass) matByName.mat_gen_crank_brass.color.set(p.brass);
        if (matByName.mat_gen_copper) matByName.mat_gen_copper.color.set(p.copper);
        if (matByName.mat_gen_base) matByName.mat_gen_base.color.set(p.base);
        if (matByName.mat_gen_wood) matByName.mat_gen_wood.color.set(p.wood);
        if (matByName.mat_gen_beacon) {
            matByName.mat_gen_beacon.color.set(g);
            setDayEmissive(matByName.mat_gen_beacon, g, 0.28);
            setNightEmissive(matByName.mat_gen_beacon, g, 1.55);
        }
    });

    const smooth = roleProfile.smoothness || 2.45;

    // 1. Primary Base Skid & Anti-Vibration Feet
    const footGeo = makeRoundedBox(0.16 * S, L.footH, 0.16 * S, 0.015 * S, 2, smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`gen_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBase);
            foot.position.set(sx * (L.baseW * 0.40), L.footH * 0.5, sz * (L.baseD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const skidY = L.footH * 0.65 + L.baseH * 0.5;
    const skidTopY = skidY + L.baseH * 0.5;
    const skidBase = markNamedPart(makeMesh('gen_skid_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, smooth)), matBase));
    skidBase.position.set(0, skidY, 0);
    animGroup.add(skidBase);

    const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.034 * S, 0.022 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`gen_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * (L.baseW * 0.42), skidTopY - 0.008 * S, sz * (L.baseD * 0.37));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Stator Cradles & Cylindrical Dynamo Drum (X-Axis)
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 0.42 * S, 0.022 * S, 2, smooth, 0.88));
    for (const sx of [-1, 1]) {
        const cradle = markNamedPart(makeMesh(`gen_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matIron));
        cradle.position.set(sx * 0.24 * S, skidTopY + 0.12 * S, L.drumZ);
        animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const drumHalf = L.drumLen * 0.5;
    const drumGeo = makeLatheProfile([
        [0, -drumHalf],
        [L.rDrum * 0.68, -drumHalf],
        [L.rDrum * 0.82, -drumHalf + 0.04 * S],
        [L.rDrum * 0.94, -drumHalf + 0.06 * S],
        [L.rDrum, -drumHalf + 0.10 * S],
        [L.rDrum, drumHalf - 0.10 * S],
        [L.rDrum * 0.94, drumHalf - 0.06 * S],
        [L.rDrum * 0.82, drumHalf - 0.04 * S],
        [L.rDrum * 0.68, drumHalf],
        [0, drumHalf]
    ], 18);
    drumGeo.rotateZ(-Math.PI * 0.5);
    const statorDrum = markNamedPart(makeMesh('gen_stator_drum', bakeConvexEdgeHighlight(drumGeo), matHousing));
    statorDrum.position.set(0.02 * S, L.axleY, L.drumZ);
    animGroup.add(statorDrum);
    drumGeo.dispose();

    const ribGeo = makeLatheProfile([
        [0, -0.018 * S],
        [L.rDrum + 0.026 * S, -0.018 * S],
        [L.rDrum + 0.032 * S, -0.010 * S],
        [L.rDrum + 0.032 * S, 0.010 * S],
        [L.rDrum + 0.026 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 16);
    ribGeo.rotateZ(-Math.PI * 0.5);
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`gen_stator_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(-0.18 * S + i * 0.13 * S, L.axleY, L.drumZ);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // 3. Exposed Copper Winding Inspection Bay (Top-Back & Front Interest)
    const coilBay = markNamedPart(makeMesh('gen_coil_bay', makeRecessedPanel(0.38 * S, 0.14 * S, 0.24 * S, 0.035 * S, 0.045 * S, 0.012 * S, { face: '+y' }), matIron));
    coilBay.position.set(0.06 * S, L.axleY + L.rDrum - 0.03 * S, L.drumZ);
    animGroup.add(coilBay);

    const coilGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rCoil, -0.055 * S], [L.rCoil, 0.055 * S], [0, 0.055 * S]
    ], 12);
    coilGeo.rotateZ(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const coil = makeMesh(`gen_copper_coil_${sx > 0 ? 'l' : 'r'}`, coilGeo, matCopper);
        coil.position.set(0.06 * S + sx * 0.085 * S, L.axleY + L.rDrum + 0.015 * S, L.drumZ);
        animGroup.add(coil);
    }
    coilGeo.dispose();

    // 4. Front Gearbox Housing & Concentric Z-Axis Step-Up Spur Gear (`gear_pivot`)
    const gearbox = markNamedPart(makeMesh('gen_gearbox_case', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.34 * S, 0.20 * S, 0.028 * S, 2, smooth)), matIron));
    gearbox.position.set(L.gearX, L.axleY - 0.02 * S, 0.14 * S);
    animGroup.add(gearbox);

    const gearAxleGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.16 * S], [0, 0.16 * S]], 12);
    gearAxleGeo.rotateX(Math.PI * 0.5);
    const gearAxle = makeMesh('gen_gear_axle', gearAxleGeo, matIron);
    gearAxle.position.set(L.gearX, L.axleY, 0.16 * S);
    animGroup.add(gearAxle);
    gearAxleGeo.dispose();

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.axleY, L.gearZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.teethCount, L.rGear, L.rGear * 0.78, 0.46), 0.075 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('gen_primary_gear', cogGeo, matGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.058 * S], [0.085 * S, -0.058 * S], [0.085 * S, 0.058 * S], [0, 0.058 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('gen_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // 5. Side X-Axis Counterweighted Flywheel & Hand Crank (`rotor_pivot`)
    const crankShaftGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.24 * S], [0, 0.24 * S]], 12);
    crankShaftGeo.rotateZ(-Math.PI * 0.5);
    const crankShaft = makeMesh('gen_crank_shaft', crankShaftGeo, matBrass);
    crankShaft.position.set(0.33 * S, L.axleY, L.drumZ);
    animGroup.add(crankShaft);
    crankShaftGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.crankX, L.axleY, L.drumZ], {
        role: 'hand_crank', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 30, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rimGeo = new THREE.TorusGeometry(L.rFlywheel, 0.036 * S, 10, 20);
    rimGeo.rotateY(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('gen_flywheel_rim', rimGeo, matFlywheel)));
    rimGeo.dispose();

    const spokeGeo = makeRoundedBox(0.036 * S, L.rFlywheel * 1.92, 0.044 * S, 0.008 * S, 1, 2.5);
    for (let k = 0; k < 3; k++) {
        const sp = makeMesh(`gen_flywheel_spoke_${k + 1}`, spokeGeo, matFlywheel);
        sp.rotation.x = (k * Math.PI) / 3;
        rotorPivot.add(sp);
    }
    spokeGeo.dispose();

    const fwHubGeo = makeLatheProfile([[0, -0.055 * S], [0.075 * S, -0.055 * S], [0.075 * S, 0.055 * S], [0, 0.055 * S]], 12);
    fwHubGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('gen_flywheel_hub', fwHubGeo, matCrankBrass));
    fwHubGeo.dispose();

    // Balanced crank arm + turned wood grip (+Y) + brass counterweight (-Y) keeps rotorPivot centroid near [0,0,0]
    const crankArm = makeMesh('gen_crank_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.rCrank * 1.85, 0.068 * S, 0.010 * S, 1, 2.5)), matCrankBrass);
    crankArm.position.set(0.045 * S, 0, 0);
    rotorPivot.add(crankArm);

    const handleGeo = makeLatheProfile([
        [0, 0],
        [0.022 * S, 0],
        [0.022 * S, 0.025 * S],
        [0.036 * S, 0.035 * S],
        [0.042 * S, 0.095 * S],
        [0.035 * S, 0.165 * S],
        [0.024 * S, 0.185 * S],
        [0, 0.185 * S]
    ], 12);
    handleGeo.rotateZ(-Math.PI * 0.5);
    const crankHandle = markNamedPart(makeMesh('gen_crank_handle', handleGeo, matWood));
    crankHandle.position.set(0.045 * S, L.rCrank, 0);
    rotorPivot.add(crankHandle);
    handleGeo.dispose();

    const counterGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.052 * S, 0.055 * S], [0, 0.055 * S]], 10);
    counterGeo.rotateZ(-Math.PI * 0.5);
    const counterweight = makeMesh('gen_crank_counterweight', counterGeo, matCrankBrass);
    counterweight.position.set(0.045 * S, -L.rCrank * 0.85, 0);
    rotorPivot.add(counterweight);
    counterGeo.dispose();

    // 6. Asymmetric Left-Shoulder Control Console, Analog Voltmeter & Terminals
    const ctrlBox = markNamedPart(makeMesh('gen_control_box', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.36 * S, 0.30 * S, 0.026 * S, 2, smooth)), matHousing));
    ctrlBox.position.set(-0.28 * S, L.axleY + 0.16 * S, 0.06 * S);
    animGroup.add(ctrlBox);

    const gaugeGeo = makeLatheProfile([
        [0, -0.03 * S], [L.rGauge, -0.03 * S], [L.rGauge, 0.035 * S], [0, 0.035 * S]
    ], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('gen_gauge_body', gaugeGeo, matIron));
    gaugeBody.position.set(-0.28 * S, L.axleY + 0.20 * S, 0.215 * S);
    animGroup.add(gaugeBody);
    gaugeGeo.dispose();

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.98, 0.015 * S, 8, 18);
    const gaugeBezel = makeMesh('gen_gauge_bezel', gaugeRimGeo, matBrass);
    gaugeBezel.position.set(-0.28 * S, L.axleY + 0.20 * S, 0.252 * S);
    animGroup.add(gaugeBezel);
    gaugeRimGeo.dispose();

    const matVoltDial = makeCanvasDecal('mat_gen_volt_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5F0E4';
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.54;
        ctx2d.lineWidth = 14;
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.36, Math.PI * 1.1, Math.PI * 1.65); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.36, Math.PI * 1.65, Math.PI * 1.85); ctx2d.stroke();
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.36, Math.PI * 1.85, Math.PI * 2.02); ctx2d.stroke();
        ctx2d.fillStyle = '#1E242C';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('VOLTS', cx, h * 0.78, w * 0.60);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.24, cy - h * 0.24); ctx2d.stroke();
        ctx2d.fillStyle = '#1E242C';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95
    });
    const dialDiam = L.rGauge * 1.78;
    mountSurfaceDecal('gen_gauge_decal', gaugeBody, matVoltDial, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
    });

    const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.92, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.38);
    lensGeo.rotateX(Math.PI * 0.5);
    const gaugeGlass = makeMesh('gen_gauge_glass', lensGeo, matGlass, false);
    gaugeGlass.position.set(-0.28 * S, L.axleY + 0.20 * S, 0.228 * S);
    animGroup.add(gaugeGlass);
    lensGeo.dispose();

    const termGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.048 * S], [0.018 * S, 0.056 * S], [0, 0.056 * S]], 10);
    termGeo.rotateX(Math.PI * 0.5);
    const termPos = makeMesh('gen_terminal_pos', termGeo, matTermRed);
    termPos.position.set(-0.36 * S, L.axleY + 0.04 * S, 0.205 * S);
    const termNeg = makeMesh('gen_terminal_neg', termGeo, matGrip);
    termNeg.position.set(-0.26 * S, L.axleY + 0.04 * S, 0.205 * S);
    animGroup.add(termPos, termNeg);
    termGeo.dispose();

    const breaker = makeMesh('gen_breaker_switch', makeRoundedBox(0.032 * S, 0.068 * S, 0.045 * S, 0.008 * S, 1, 2.5), matBrass);
    breaker.position.set(-0.17 * S, L.axleY + 0.04 * S, 0.215 * S);
    breaker.rotation.x = -0.35;
    animGroup.add(breaker);

    const beaconBase = makeMesh('gen_beacon_base', makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.032 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]], 10), matIron);
    beaconBase.position.set(-0.28 * S, L.axleY + 0.335 * S, 0.06 * S);
    const beacon = markNamedPart(makeMesh('gen_status_beacon', new THREE.SphereGeometry(0.048 * S, 10, 8), matGlow, false));
    beacon.position.set(-0.28 * S, L.axleY + 0.39 * S, 0.06 * S);
    animGroup.add(beaconBase, beacon);

    // 7. Rear Back-3/4 Cooling Vent, Spec Nameplate & Pipe Ports
    const rearPanel = markNamedPart(makeMesh('gen_rear_vent_panel', makeRecessedPanel(0.42 * S, 0.28 * S, 0.16 * S, 0.032 * S, 0.035 * S, 0.012 * S, { face: '-z' }), matIron));
    rearPanel.position.set(-0.08 * S, L.axleY - 0.02 * S, -0.26 * S);
    animGroup.add(rearPanel);

    const matPlate = makeCanvasDecal('mat_gen_nameplate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242932';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(22, 22, w - 44, 24);
        ctx2d.fillStyle = '#F5F0E4';
        ctx2d.font = 'bold 36px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DYNAMO 24V', w * 0.5, h * 0.62, w * 0.80);
        ctx2d.fillStyle = '#B8C4D0';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('KINETIC POWER', w * 0.5, h * 0.84, w * 0.80);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('gen_rear_nameplate', rearPanel, matPlate, [0.30 * S, 0.15 * S], {
        face: '-z', surfaceOffset: 0.005 * S, insideRecess: true, recessDepth: 0.035 * S, conformToSurface: 'auto', parent: animGroup
    });

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, 0.08 * S], [0.095 * S, 0.08 * S], [0.095 * S, 0.115 * S], [0.052 * S, 0.115 * S], [0.052 * S, 0.02 * S], [0, 0.02 * S]
    ], 12);
    const portFlangeA = makeMesh('gen_port_flange_a', flangeGeo, matBrass);
    portFlangeA.rotation.z = Math.PI * 0.5;
    portFlangeA.position.set(-0.44 * S, L.axleY - 0.12 * S, L.drumZ);
    const portFlangeB = makeMesh('gen_port_flange_b', flangeGeo, matBrass);
    portFlangeB.rotation.x = -Math.PI * 0.5;
    portFlangeB.position.set(0.24 * S, L.axleY - 0.12 * S, -0.27 * S);
    animGroup.add(portFlangeA, portFlangeB);
    flangeGeo.dispose();

    // 8. Optional Structure Knob 1: Reserve Battery Pack (`hasBatteryPack`)
    if (L.hasBatteryPack) {
        const battBody = markNamedPart(makeMesh('gen_battery_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.34 * S, 0.44 * S, 0.026 * S, 2, smooth)), matIron));
        battBody.position.set(-0.46 * S, skidTopY + 0.16 * S, 0.06 * S);
        animGroup.add(battBody);

        const battCap = makeMesh('gen_battery_cap', makeRoundedBox(0.236 * S, 0.055 * S, 0.456 * S, 0.016 * S, 1, smooth), matHousing);
        battCap.position.set(-0.46 * S, skidTopY + 0.32 * S, 0.06 * S);
        animGroup.add(battCap);

        const strapGeo = makeRoundedBox(0.244 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const strap = makeMesh(`gen_battery_strap_${sz > 0 ? 'f' : 'b'}`, strapGeo, matBrass);
            strap.position.set(-0.46 * S, skidTopY + 0.17 * S, 0.06 * S + sz * 0.13 * S);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        const ledBar = makeMesh('gen_battery_led_bar', makeRoundedBox(0.022 * S, 0.14 * S, 0.038 * S, 0.006 * S, 1, 2.5), matGlow, false);
        ledBar.position.set(-0.568 * S, skidTopY + 0.19 * S, 0.16 * S);
        animGroup.add(ledBar);

        const conduitGeo = makeTaperedTube([
            [-0.44 * S, skidTopY + 0.33 * S, 0.10 * S],
            [-0.44 * S, skidTopY + 0.44 * S, 0.12 * S],
            [-0.38 * S, L.axleY + 0.12 * S, 0.10 * S],
            [-0.31 * S, L.axleY + 0.12 * S, 0.08 * S]
        ], 0.020 * S, 14, 8);
        animGroup.add(makeMesh('gen_battery_conduit', conduitGeo, matGrip));
        conduitGeo.dispose();
    }

    // 9. Optional Structure Knob 2: Protective Tubular Roll Cage (`hasRollCage`)
    if (L.hasRollCage) {
        const cageX = 0.42 * S;
        const cageZ = 0.30 * S;
        const cageTopY = skidTopY + 0.84 * S;
        const rTube = 0.024 * S;

        for (const sz of [-1, 1]) {
            const archGeo = makeTaperedTube([
                [-cageX, skidTopY - 0.02 * S, sz * cageZ],
                [-cageX, cageTopY - 0.08 * S, sz * cageZ],
                [-cageX + 0.08 * S, cageTopY, sz * cageZ],
                [cageX - 0.08 * S, cageTopY, sz * cageZ],
                [cageX, cageTopY - 0.08 * S, sz * cageZ],
                [cageX, skidTopY - 0.02 * S, sz * cageZ]
            ], rTube, 22, 8);
            animGroup.add(markNamedPart(makeMesh(`gen_roll_arch_${sz > 0 ? 'f' : 'b'}`, archGeo, matIron)));
            archGeo.dispose();
        }

        for (const sx of [-1, 1]) {
            makeStrutBetween(
                `gen_roll_tie_${sx > 0 ? 'l' : 'r'}`,
                [sx * (cageX - 0.06 * S), cageTopY, -cageZ],
                [sx * (cageX - 0.06 * S), cageTopY, cageZ],
                rTube * 0.92, matIron, { embed: 0.02 * S, parent: animGroup }
            );
        }

        const carryBarGeo = makeLatheProfile([[0, -0.22 * S], [0.036 * S, -0.22 * S], [0.036 * S, 0.22 * S], [0, 0.22 * S]], 10);
        carryBarGeo.rotateZ(-Math.PI * 0.5);
        const carryBar = markNamedPart(makeMesh('gen_carry_grip', carryBarGeo, matGrip));
        carryBar.position.set(0, cageTopY, 0);
        animGroup.add(carryBar);
        carryBarGeo.dispose();

        makeStrutBetween('gen_carry_brace_f', [0, cageTopY, 0], [0, cageTopY, cageZ], rTube * 0.85, matIron, { embed: 0.02 * S, parent: animGroup });
        makeStrutBetween('gen_carry_brace_b', [0, cageTopY, 0], [0, cageTopY, -cageZ], rTube * 0.85, matIron, { embed: 0.02 * S, parent: animGroup });
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-0.555 * S, L.axleY - 0.12 * S, L.drumZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.24 * S, L.axleY - 0.12 * S, -0.385 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_generator_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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