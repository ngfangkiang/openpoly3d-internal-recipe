// Asset: modular_rooftop_ac_unit | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Modular rooftop HVAC condenser unit with top rotary fan, recessed louvers, flanged pipe ports, and optional side duct kit.
// Rig: rotary_mechanism (rotor_pivot + valve_pivot) | Sockets: port_a, port_b (pipe_port).

export const meta = {
    id: 'modular_rooftop_ac_unit',
    name: 'Modular Rooftop AC Unit',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['hvac', 'ac_unit', 'rooftop', 'modular', 'ventilation', 'factory', 'industrial', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_galvanized', options: ['industrial_galvanized', 'urban_slate', 'hazard_ochre'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 1 },
        hasSideDuctKit: { type: 'boolean', group: 'structure', default: true },
        hasTopSafetyCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Galvanized Rooftop Unit',
            values: { colorway: 'industrial_galvanized', accentColor: '', bladeCount: 6, hasSideDuctKit: true, hasTopSafetyCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Condenser',
            values: { colorway: 'urban_slate', accentColor: '', bladeCount: 4, hasSideDuctKit: false, hasTopSafetyCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Blade Chiller',
            values: { colorway: 'hazard_ochre', accentColor: '', bladeCount: 8, hasSideDuctKit: true, hasTopSafetyCage: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Active HVAC',
            values: { colorway: 'urban_slate', accentColor: '#00E5FF', bladeCount: 6, hasSideDuctKit: true, hasTopSafetyCage: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Caged Ductless Module',
            values: { colorway: 'hazard_ochre', accentColor: '#FF9E2C', bladeCount: 5, hasSideDuctKit: false, hasTopSafetyCage: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'rooftop_ventilation_duct_kit',
        'industrial_cooling_tower',
        'rooftop_solar_inverter_box',
        'modular_exhaust_pipe_elbow'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_galvanized', 'urban_slate', 'hazard_ochre'], 'industrial_galvanized');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
    const hasSideDuctKit = options.hasSideDuctKit !== undefined ? Boolean(options.hasSideDuctKit) : true;
    const hasTopSafetyCage = options.hasTopSafetyCage !== undefined ? Boolean(options.hasTopSafetyCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeCount, hasSideDuctKit, hasTopSafetyCage, nightMode, scale: S });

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
        industrial_galvanized: {
            cabinet: '#B6C2CC',
            trim: '#3D4550',
            metal: '#CFD8E0',
            fan: '#4C5866',
            copper: '#C87D4B',
            rubber: '#242830',
            glow: '#3FB950'
        },
        urban_slate: {
            cabinet: '#5A6674',
            trim: '#2E3540',
            metal: '#B8C4D0',
            fan: '#D4A24C',
            copper: '#C98A4E',
            rubber: '#1F232A',
            glow: '#00E5FF'
        },
        hazard_ochre: {
            cabinet: '#D29B38',
            trim: '#363C45',
            metal: '#C4CDD6',
            fan: '#3B424D',
            copper: '#B86E3D',
            rubber: '#22262E',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_galvanized;
    const glowHex = resolveHex(accentColor, pal.glow);

    const padH = 0.055 * S;
    const railH = 0.085 * S;
    const railY = padH - 0.012 * S + railH * 0.5;
    const railTopY = padH - 0.012 * S + railH;
    const panH = 0.075 * S;
    const panY = railTopY - 0.010 * S + panH * 0.5;
    const panTopY = railTopY - 0.010 * S + panH;
    const cabW = 1.44 * S;
    const cabH = 0.86 * S;
    const cabD = 0.96 * S;
    const cabY = panTopY - 0.012 * S + cabH * 0.5;
    const cabTopY = panTopY - 0.012 * S + cabH;
    const collarH = 0.070 * S;
    const collarY = cabTopY - 0.015 * S + collarH * 0.5;
    const collarTopY = cabTopY - 0.015 * S + collarH;
    const shroudH = 0.16 * S;
    const shroudBaseY = collarTopY - 0.015 * S;
    const shroudTopY = shroudBaseY + shroudH;

    const L = strictLayout({
        S,
        smooth: clamp(roleProfile.smoothness, 2.25, 2.55, 2.45),
        padH,
        railH,
        railY,
        railTopY,
        panH,
        panY,
        panTopY,
        cabW,
        cabH,
        cabD,
        cabY,
        cabTopY,
        collarH,
        collarY,
        collarTopY,
        shroudH,
        shroudBaseY,
        shroudTopY,
        fanX: -0.16 * S,
        fanCenterY: shroudBaseY + shroudH * 0.52,
        rFan: 0.32 * S,
        rHub: 0.085 * S,
        rShroudIn: 0.35 * S,
        rShroudOut: 0.42 * S,
        portY: cabY - 0.08 * S,
        rGauge: 0.078 * S
    });

    const matCabinet = makeMat('mat_ac_cabinet', 'primary_surface', {
        color: pal.cabinet,
        roughness: 0.44,
        metalness: 0.34,
        hdrMetalness: 0.64,
        microKind: 'panel_lines',
        weathering: 'subtle'
    });
    const matTrim = makeMat('mat_ac_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microKind: 'metal'
    });
    const matMetal = makeMat('mat_ac_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matFan = makeMat('mat_ac_fan', 'metal_hardware', {
        color: pal.fan,
        roughness: 0.26,
        metalness: 0.54,
        hdrMetalness: 0.88,
        aoAxis: 'radial_y'
    });
    const matCopper = makeMat('mat_ac_copper', 'metal_hardware', {
        color: pal.copper,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_ac_rubber', 'stone_mineral', {
        color: pal.rubber,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_ac_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_galvanized;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ac_cabinet) matByName.mat_ac_cabinet.color.set(p.cabinet);
        if (matByName.mat_ac_trim) matByName.mat_ac_trim.color.set(p.trim);
        if (matByName.mat_ac_metal) matByName.mat_ac_metal.color.set(p.metal);
        if (matByName.mat_ac_fan) matByName.mat_ac_fan.color.set(p.fan);
        if (matByName.mat_ac_copper) matByName.mat_ac_copper.color.set(p.copper);
        if (matByName.mat_ac_rubber) matByName.mat_ac_rubber.color.set(p.rubber);
        if (matByName.mat_ac_beacon) {
            matByName.mat_ac_beacon.color.set(g);
            setDayEmissive(matByName.mat_ac_beacon, g, 0.32);
            setNightEmissive(matByName.mat_ac_beacon, g, 1.65);
        }
    });

    // 1. Grounded Anti-Vibration Pads & Heavy Skid Rails
    const padGeo = makeRoundedBox(0.22 * S, L.padH, 0.22 * S, 0.014 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`ac_isolation_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sx * 0.56 * S, L.padH * 0.5, sz * 0.34 * S);
            animGroup.add(pad);
        }
    }
    padGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, L.railH, 0.14 * S, 0.015 * S, 2, L.smooth));
    for (const sz of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`ac_skid_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matTrim));
        rail.position.set(0, L.railY, sz * 0.34 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const crossGeo = makeRoundedBox(0.11 * S, L.railH * 0.72, 0.62 * S, 0.012 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        const cross = makeMesh(`ac_skid_crossbar_${sx > 0 ? 'l' : 'r'}`, crossGeo, matTrim);
        cross.position.set(sx * 0.42 * S, L.railY, 0);
        animGroup.add(cross);
    }
    crossGeo.dispose();

    // 2. Stepped Drip Pan, Main Galvanized Cabinet & Top Collar
    const dripPan = markNamedPart(makeMesh(
        'ac_drip_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.08 * S, L.panH, L.cabD + 0.08 * S, 0.020 * S, 2, L.smooth)),
        matTrim
    ));
    dripPan.position.set(0, L.panY, 0);
    animGroup.add(dripPan);

    const cabinet = markNamedPart(makeMesh(
        'ac_main_cabinet',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.036 * S, 2, L.smooth)),
        matCabinet
    ));
    cabinet.position.set(0, L.cabY, 0);
    animGroup.add(cabinet);

    const topCollar = markNamedPart(makeMesh(
        'ac_top_collar',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.05 * S, L.collarH, L.cabD + 0.05 * S, 0.022 * S, 2, L.smooth)),
        matTrim
    ));
    topCollar.position.set(0, L.collarY, 0);
    animGroup.add(topCollar);

    // Corner vertical structural stiffener ribs
    const cornerGeo = makeRoundedBox(0.055 * S, L.cabH * 0.92, 0.055 * S, 0.012 * S, 1, L.smooth);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const post = makeMesh(`ac_corner_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matMetal);
            post.position.set(sx * (L.cabW * 0.5 - 0.014 * S), L.cabY, sz * (L.cabD * 0.5 - 0.014 * S));
            animGroup.add(post);
        }
    }
    cornerGeo.dispose();

    // 3. Front Recessed Condenser Louver Bay (+Z)
    const frontBay = markNamedPart(makeMesh(
        'ac_front_louver_bay',
        makeRecessedPanel(0.84 * S, 0.56 * S, 0.08 * S, 0.045 * S, 0.045 * S, 0.010 * S, { face: '+z' }),
        matTrim
    ));
    frontBay.position.set(L.fanX, L.cabY + 0.01 * S, L.cabD * 0.5 + 0.014 * S);
    animGroup.add(frontBay);

    const slatGeo = makeRoundedBox(0.72 * S, 0.022 * S, 0.056 * S, 0.005 * S, 1, L.smooth);
    for (let i = 0; i < 5; i++) {
        const slat = makeMesh(`ac_front_louver_slat_${i + 1}`, slatGeo, matMetal);
        slat.position.set(L.fanX, L.cabY - 0.17 * S + i * 0.09 * S, L.cabD * 0.5 + 0.032 * S);
        slat.rotation.x = 0.36;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // 4. Back Recessed Intake Bay & Service Access Hatch (-Z for Back-3/4 Polish)
    const rearBay = markNamedPart(makeMesh(
        'ac_rear_intake_bay',
        makeRecessedPanel(0.76 * S, 0.54 * S, 0.08 * S, 0.045 * S, 0.045 * S, 0.010 * S, { face: '-z' }),
        matTrim
    ));
    rearBay.position.set(L.fanX, L.cabY + 0.01 * S, -(L.cabD * 0.5 + 0.014 * S));
    animGroup.add(rearBay);

    const rearFinGeo = makeRoundedBox(0.64 * S, 0.022 * S, 0.052 * S, 0.005 * S, 1, L.smooth);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`ac_rear_louver_fin_${i + 1}`, rearFinGeo, matMetal);
        fin.position.set(L.fanX, L.cabY - 0.14 * S + i * 0.10 * S, -(L.cabD * 0.5 + 0.032 * S));
        fin.rotation.x = -0.36;
        animGroup.add(fin);
    }
    rearFinGeo.dispose();

    const rearHatch = markNamedPart(makeMesh(
        'ac_rear_service_hatch',
        bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.52 * S, 0.036 * S, 0.010 * S, 2, L.smooth)),
        matMetal
    ));
    rearHatch.position.set(0.45 * S, L.cabY, -(L.cabD * 0.5 + 0.012 * S));
    animGroup.add(rearHatch);

    const hingeGeo = makeRoundedBox(0.032 * S, 0.065 * S, 0.032 * S, 0.008 * S, 1, L.smooth);
    for (const sy of [-1, 1]) {
        const hinge = makeMesh(`ac_hatch_hinge_${sy > 0 ? 'top' : 'bot'}`, hingeGeo, matTrim);
        hinge.position.set(0.62 * S, L.cabY + sy * 0.16 * S, -(L.cabD * 0.5 + 0.024 * S));
        animGroup.add(hinge);
    }
    hingeGeo.dispose();

    const hatchLatch = makeMesh('ac_hatch_latch', makeRoundedBox(0.034 * S, 0.10 * S, 0.032 * S, 0.008 * S, 1, L.smooth), matTrim);
    hatchLatch.position.set(0.31 * S, L.cabY, -(L.cabD * 0.5 + 0.030 * S));
    animGroup.add(hatchLatch);

    // 5. Top Recessed Circular Fan Shroud & Hero Rotary Condenser Fan (rotor_pivot)
    const shroudGeo = makeLatheProfile([
        [L.rShroudIn, 0],
        [L.rShroudOut, 0],
        [L.rShroudOut, L.shroudH * 0.72],
        [L.rShroudOut - 0.024 * S, L.shroudH],
        [L.rShroudIn + 0.012 * S, L.shroudH],
        [L.rShroudIn, L.shroudH * 0.84],
        [L.rShroudIn, 0]
    ], 20);
    const fanShroud = markNamedPart(makeMesh('ac_fan_shroud', shroudGeo, matTrim));
    fanShroud.position.set(L.fanX, L.shroudBaseY, 0);
    animGroup.add(fanShroud);
    shroudGeo.dispose();

    const plenumGeo = makeLatheProfile([
        [0, 0],
        [L.rShroudIn + 0.012 * S, 0],
        [L.rShroudIn + 0.012 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 18);
    const plenumFloor = makeMesh('ac_plenum_floor', plenumGeo, matRubber);
    plenumFloor.position.set(L.fanX, L.shroudBaseY + 0.006 * S, 0);
    animGroup.add(plenumFloor);
    plenumGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.fanX, L.fanCenterY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 72, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.055 * S],
        [L.rHub, -0.055 * S],
        [L.rHub, 0.028 * S],
        [L.rHub * 0.62, 0.056 * S],
        [0, 0.062 * S]
    ], 14);
    rotorPivot.add(markNamedPart(makeMesh('ac_fan_hub', hubGeo, matFan)));
    hubGeo.dispose();

    const bladeLen = L.rFan - L.rHub + 0.016 * S;
    const rBladeMid = L.rHub + bladeLen * 0.5 - 0.014 * S;
    const bladeGeo = makeRoundedBox(bladeLen, 0.016 * S, 0.095 * S, 0.005 * S, 1, L.smooth);
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const blade = makeMesh(`ac_fan_blade_${b + 1}`, bladeGeo, matFan);
        blade.rotation.order = 'YXZ';
        blade.rotation.y = ang;
        blade.rotation.x = 0.42;
        blade.position.set(Math.cos(ang) * rBladeMid, 0, -Math.sin(ang) * rBladeMid);
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    // 6. Optional Top Protective Safety Cage (hasTopSafetyCage)
    if (hasTopSafetyCage) {
        const cageY = L.shroudTopY + 0.018 * S;
        for (const [idx, rRing] of [0.13 * S, 0.24 * S, 0.35 * S].entries()) {
            const ringGeo = new THREE.TorusGeometry(rRing, 0.0085 * S, 6, 20);
            ringGeo.rotateX(Math.PI * 0.5);
            const ring = makeMesh(`ac_safety_ring_${idx + 1}`, ringGeo, matMetal);
            ring.position.set(L.fanX, cageY, 0);
            animGroup.add(ring);
            ringGeo.dispose();
        }
        const barGeo = makeRoundedBox(L.rShroudOut * 1.88, 0.016 * S, 0.016 * S, 0.004 * S, 1, L.smooth);
        for (let i = 0; i < 2; i++) {
            const bar = makeMesh(`ac_safety_bar_${i + 1}`, barGeo, matMetal);
            bar.position.set(L.fanX, cageY - 0.008 * S, 0);
            bar.rotation.y = i * Math.PI * 0.5;
            animGroup.add(bar);
        }
        barGeo.dispose();
    }

    // 7. Asymmetric Electrical Control Box, Status Beacon & Refrigerant Manifold (+X)
    const ctrlBox = markNamedPart(makeMesh(
        'ac_control_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.44 * S, 0.42 * S, 0.020 * S, 2, L.smooth)),
        matTrim
    ));
    ctrlBox.position.set(L.cabW * 0.5 + 0.09 * S, L.cabY + 0.04 * S, 0.06 * S);
    animGroup.add(ctrlBox);

    const ctrlDoor = makeMesh('ac_control_door', makeRoundedBox(0.024 * S, 0.36 * S, 0.34 * S, 0.008 * S, 1, L.smooth), matMetal);
    ctrlDoor.position.set(L.cabW * 0.5 + 0.205 * S, L.cabY + 0.04 * S, 0.06 * S);
    animGroup.add(ctrlDoor);

    const conduitGeo = makeTaperedTube([
        [L.cabW * 0.5 + 0.09 * S, L.cabY + 0.24 * S, 0.06 * S],
        [L.cabW * 0.5 + 0.09 * S, L.collarTopY + 0.08 * S, 0.06 * S],
        [0.54 * S, L.collarTopY + 0.08 * S, 0.06 * S],
        [0.54 * S, L.collarTopY - 0.02 * S, 0.06 * S]
    ], 0.022 * S, 14, 8);
    animGroup.add(makeMesh('ac_power_conduit', conduitGeo, matMetal));
    conduitGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([
        [0, 0],
        [0.072 * S, 0],
        [0.072 * S, 0.045 * S],
        [0.052 * S, 0.065 * S],
        [0, 0.065 * S]
    ], 12);
    const beaconBase = makeMesh('ac_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(0.50 * S, L.collarTopY - 0.012 * S, 0.24 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('ac_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 10), matGlow, false));
    beaconDome.position.set(0.50 * S, L.collarTopY + 0.072 * S, 0.24 * S);
    animGroup.add(beaconDome);

    // Top-right refrigerant manifold block + copper pipes + rotary shutoff valve
    const manifold = makeMesh('ac_refrigerant_manifold', makeRoundedBox(0.24 * S, 0.11 * S, 0.20 * S, 0.016 * S, 2, L.smooth), matCopper);
    manifold.position.set(0.48 * S, L.collarTopY + 0.042 * S, -0.22 * S);
    animGroup.add(manifold);

    for (const [idx, zOff] of [-0.045 * S, 0.045 * S].entries()) {
        const pipeGeo = makeTaperedTube([
            [0.38 * S, L.collarTopY + 0.045 * S, -0.22 * S + zOff],
            [0.30 * S, L.collarTopY + 0.045 * S, -0.22 * S + zOff],
            [0.30 * S, L.collarTopY - 0.025 * S, -0.22 * S + zOff]
        ], 0.018 * S, 10, 8);
        animGroup.add(makeMesh(`ac_copper_line_${idx + 1}`, pipeGeo, matCopper));
        pipeGeo.dispose();
    }

    const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0.48 * S, L.collarTopY + 0.14 * S, -0.22 * S], {
        role: 'valve_wheel',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));
    const valveStemGeo = makeLatheProfile([[0, -0.055 * S], [0.018 * S, -0.055 * S], [0.018 * S, 0.012 * S], [0, 0.012 * S]], 8);
    valvePivot.add(makeMesh('ac_valve_stem', valveStemGeo, matCopper));
    valveStemGeo.dispose();
    const valveRimGeo = new THREE.TorusGeometry(0.085 * S, 0.013 * S, 6, 14);
    valveRimGeo.rotateX(Math.PI * 0.5);
    valvePivot.add(makeMesh('ac_valve_wheel_rim', valveRimGeo, matCopper));
    valveRimGeo.dispose();
    const valveSpokeGeo = makeRoundedBox(0.16 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, L.smooth);
    const vSpoke1 = makeMesh('ac_valve_spoke_1', valveSpokeGeo, matTrim);
    const vSpoke2 = makeMesh('ac_valve_spoke_2', valveSpokeGeo, matTrim);
    vSpoke2.rotation.y = Math.PI * 0.5;
    valvePivot.add(vSpoke1, vSpoke2);
    valveSpokeGeo.dispose();

    // 8. Front-Right Pressure Gauge & HVAC Stencil Decals
    const gaugeBodyGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.044 * S],
        [L.rGauge * 0.88, 0.050 * S],
        [0, 0.050 * S]
    ], 16);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('ac_pressure_gauge_body', gaugeBodyGeo, matMetal));
    gaugeBody.position.set(0.46 * S, L.cabY + 0.16 * S, L.cabD * 0.5 - 0.012 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_ac_gauge_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141920';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.35, Math.PI * 0.15);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    const gaugeDialSize = L.rGauge * 1.62;
    mountSurfaceDecal('ac_pressure_gauge_dial', gaugeBody, matGaugeDecal, [gaugeDialSize, gaugeDialSize], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const matStencilDecal = makeCanvasDecal('mat_ac_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A93B';
        ctx2d.fillRect(0, 0, w, h * 0.24);
        ctx2d.fillStyle = '#1E242D';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('HVAC-M2', w * 0.5, h * 0.13, w * 0.88);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('400V · 3PH', w * 0.5, h * 0.52, w * 0.88);
        ctx2d.fillStyle = '#8FA0B2';
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('MODULAR UNIT', w * 0.5, h * 0.80, w * 0.88);
    }, { width: 256, height: 192, roughness: 0.52 });
    mountSurfaceDecal('ac_spec_plate_decal', cabinet, matStencilDecal, [0.28 * S, 0.20 * S], {
        face: '+z',
        offsetUV: [0.46 * S, -0.14 * S],
        surfaceOffset: 0.005 * S,
        parent: animGroup
    });

    // 9. Modular Flanged Pipe Ports (port_a, port_b) & Optional Side Duct Kit (hasSideDuctKit)
    const flangeGeo = makeLatheProfile([
        [0.088 * S, 0],
        [0.155 * S, 0],
        [0.155 * S, 0.036 * S],
        [0.125 * S, 0.036 * S],
        [0.125 * S, 0.16 * S],
        [0.088 * S, 0.16 * S],
        [0.088 * S, 0]
    ], 16);

    const portRight = markNamedPart(makeMesh('ac_pipe_flange_r', flangeGeo, matMetal));
    portRight.rotation.z = -Math.PI * 0.5;
    portRight.position.set(L.cabW * 0.5 - 0.015 * S, L.portY, -0.24 * S);
    animGroup.add(portRight);

    const portLeftBase = markNamedPart(makeMesh('ac_pipe_flange_l', flangeGeo, matMetal));
    portLeftBase.rotation.z = Math.PI * 0.5;
    portLeftBase.position.set(-(L.cabW * 0.5 - 0.015 * S), L.portY, 0);
    animGroup.add(portLeftBase);

    let portAPos = [-(L.cabW * 0.5 + 0.145 * S), L.portY, 0];
    if (hasSideDuctKit) {
        const ductXEnd = -(L.cabW * 0.5 + 0.36 * S);
        const ductYEnd = L.portY - 0.10 * S;
        const ductGeo = makeTaperedTube([
            [-(L.cabW * 0.5 + 0.06 * S), L.portY, 0],
            [-(L.cabW * 0.5 + 0.22 * S), L.portY, 0],
            [-(L.cabW * 0.5 + 0.28 * S), ductYEnd, 0],
            [ductXEnd, ductYEnd, 0]
        ], 0.122 * S, 16, 12, { profile: 'rect', aspect: 1.0, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh('ac_side_duct_elbow', ductGeo, matCabinet)));
        ductGeo.dispose();

        const ductMouth = makeMesh('ac_side_duct_flange', flangeGeo, matMetal);
        ductMouth.rotation.z = Math.PI * 0.5;
        ductMouth.position.set(ductXEnd + 0.08 * S, ductYEnd, 0);
        animGroup.add(ductMouth);

        makeStrutBetween(
            'ac_duct_support_strut',
            [-(L.cabW * 0.46), L.railY, 0],
            [ductXEnd + 0.10 * S, ductYEnd - 0.08 * S, 0],
            0.022 * S,
            matTrim,
            { embed: 0.018 * S, parent: animGroup }
        );
        portAPos = [ductXEnd - 0.08 * S, ductYEnd, 0];
    }
    flangeGeo.dispose();

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, portAPos, [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.cabW * 0.5 + 0.145 * S, L.portY, -0.24 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_ac_unit_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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