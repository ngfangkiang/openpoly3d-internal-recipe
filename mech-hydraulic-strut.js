// Asset: mech_hydraulic_strut | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy mech hydraulic shock-absorber strut with telescoping chrome rod, rotary lock-ring gear,
// side pressure-regulator manifold with live gauge & valve wheel, optional nitrogen accumulator & sliding armor shroud.

export const meta = {
    id: 'mech_hydraulic_strut',
    name: 'Mech Hydraulic Strut',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'prismatic_actuator', 'pipe_ports'],
    sceneTags: ['mech', 'hydraulic', 'strut', 'piston', 'actuator', 'machinery', 'industrial', 'factory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'tactical_olive', 'titan_cobalt', 'industrial_steel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        strokeExtension: { type: 'number', group: 'proportion', default: 0.45, min: 0.0, max: 1.0, step: 0.05 },
        hasAccumulator: { type: 'boolean', group: 'structure', default: true },
        hasArmorShroud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Actuator',
            values: { colorway: 'hazard_yellow', accentColor: '', strokeExtension: 0.45, hasAccumulator: true, hasArmorShroud: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Bare Strut',
            values: { colorway: 'industrial_steel', accentColor: '', strokeExtension: 0.10, hasAccumulator: false, hasArmorShroud: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Full-Stroke Heavy Unit',
            values: { colorway: 'tactical_olive', accentColor: '', strokeExtension: 0.90, hasAccumulator: true, hasArmorShroud: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Night Active Titan Strut',
            values: { colorway: 'titan_cobalt', accentColor: '#00E5FF', strokeExtension: 0.60, hasAccumulator: true, hasArmorShroud: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Armored High-Extension',
            values: { colorway: 'industrial_steel', accentColor: '#FF9E2C', strokeExtension: 0.75, hasAccumulator: false, hasArmorShroud: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mech_hip_gyro_actuator', 'mech_hydraulic_pump_manifold', 'mech_servo_knee_joint', 'mech_coolant_radiator_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_olive', 'titan_cobalt', 'industrial_steel'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const strokeExtension = clamp(options.strokeExtension, 0.0, 1.0, 0.45);
    const hasAccumulator = options.hasAccumulator !== undefined ? Boolean(options.hasAccumulator) : true;
    const hasArmorShroud = options.hasArmorShroud !== undefined ? Boolean(options.hasArmorShroud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, strokeExtension, hasAccumulator, hasArmorShroud, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        hazard_yellow: { armor: '#D99B26', frame: '#363D47', chrome: '#D6E0EA', brass: '#D4A24C', valve: '#C93B4B', base: '#252932', glow: '#FF9E2C' },
        tactical_olive: { armor: '#4E6346', frame: '#32383E', chrome: '#CFD9E3', brass: '#C89B4B', valve: '#B84A39', base: '#23282C', glow: '#3FB950' },
        titan_cobalt: { armor: '#2F6FD6', frame: '#2E3646', chrome: '#DCE6F0', brass: '#D4A24C', valve: '#E05A47', base: '#202630', glow: '#00E5FF' },
        industrial_steel: { armor: '#7C8794', frame: '#343B44', chrome: '#E0E8F0', brass: '#C89C4E', valve: '#D97B29', base: '#242930', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.14 * S;
    const lowerClevisH = 0.18 * S;
    const barrelBotY = baseH + lowerClevisH;
    const barrelH = 0.74 * S;
    const barrelTopY = barrelBotY + barrelH;
    const glandH = 0.12 * S;
    const glandTopY = barrelTopY + glandH;
    const gearY = glandTopY + 0.045 * S;
    const maxStroke = 0.42 * S;
    const strokeOffset = strokeExtension * maxStroke;
    const rodBaseY = gearY + 0.04 * S;
    const rodExposedMin = 0.18 * S;

    const L = strictLayout({
        S,
        baseW: 0.74 * S,
        baseH,
        baseD: 0.70 * S,
        lowerClevisH,
        barrelBotY,
        barrelH,
        barrelTopY,
        glandH,
        glandTopY,
        gearY,
        maxStroke,
        strokeOffset,
        rodBaseY,
        rodExposedMin,
        rBarrel: 0.185 * S,
        rFlange: 0.255 * S,
        rGland: 0.155 * S,
        rGear: 0.195 * S,
        rRod: 0.092 * S,
        rTieRing: 0.228 * S,
        rTieRod: 0.015 * S,
        rPin: 0.048 * S,
        rValve: 0.105 * S,
        rAccum: 0.092 * S,
        rHose: 0.018 * S,
        manifoldX: 0.29 * S,
        manifoldY: barrelBotY + barrelH * 0.50,
        manifoldZ: 0.02 * S,
        manifoldW: 0.19 * S,
        manifoldH: 0.30 * S,
        manifoldD: 0.22 * S,
        accumX: -0.32 * S,
        accumY: barrelBotY + barrelH * 0.48,
        accumH: 0.46 * S,
        hasAccumulator,
        hasArmorShroud
    });

    const matArmor = makeMat('mat_strut_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.48,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_strut_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_strut_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrassGear = makeMat('mat_strut_gear_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matValveWheel = makeMat('mat_strut_valve_wheel', 'metal_hardware', {
        color: pal.valve, roughness: 0.26, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_x'
    });
    const matBaseRubber = makeMat('mat_strut_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matHose = makeMat('mat_strut_hose', 'secondary_trim', {
        color: '#2B3038', roughness: 0.72, metalness: 0.10, microKind: 'carbon_weave'
    });
    const matGlow = makeMat('mat_strut_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_strut_armor) matByName.mat_strut_armor.color.set(p.armor);
        if (matByName.mat_strut_frame) matByName.mat_strut_frame.color.set(p.frame);
        if (matByName.mat_strut_chrome) matByName.mat_strut_chrome.color.set(p.chrome);
        if (matByName.mat_strut_gear_brass) matByName.mat_strut_gear_brass.color.set(p.brass);
        if (matByName.mat_strut_valve_wheel) matByName.mat_strut_valve_wheel.color.set(p.valve);
        if (matByName.mat_strut_base) matByName.mat_strut_base.color.set(p.base);
        if (matByName.mat_strut_beacon) {
            matByName.mat_strut_beacon.color.set(g);
            setDayEmissive(matByName.mat_strut_beacon, g, 0.30);
            setNightEmissive(matByName.mat_strut_beacon, g, 1.55);
        }
    });

    const lowerGroup = [];

    // 1. Lower Heavy Plinth, Rubber Damper Pad & Bolted Clevis Yoke
    const rubberPad = makeMesh('strut_base_rubber_pad', makeRoundedBox(L.baseW * 1.03, 0.036 * S, L.baseD * 1.03, 0.012 * S, 2, 2.5), matBaseRubber);
    rubberPad.position.set(0, 0.018 * S, 0);
    animGroup.add(rubberPad);
    lowerGroup.push(rubberPad);

    const basePlinth = markNamedPart(makeMesh('strut_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH - 0.024 * S, L.baseD, 0.026 * S, 2, 2.5)), matFrame));
    basePlinth.position.set(0, 0.024 * S + (L.baseH - 0.024 * S) * 0.5, 0);
    animGroup.add(basePlinth);
    lowerGroup.push(basePlinth);

    const boltGeo = makeLatheProfile([[0, 0], [0.034 * S, 0.028 * S], [0.022 * S, 0.036 * S], [0, 0.036 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`strut_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * L.baseW * 0.39, L.baseH - 0.004 * S, sz * L.baseD * 0.38);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const earProfile = [
        [-0.12 * S, 0], [0.12 * S, 0], [0.105 * S, 0.14 * S],
        [0.065 * S, 0.20 * S], [-0.065 * S, 0.20 * S], [-0.105 * S, 0.14 * S]
    ];
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earProfile, 0.056 * S, 0.010 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const ear = makeMesh(`strut_lower_clevis_${sx > 0 ? 'l' : 'r'}`, earGeo, matFrame);
        ear.position.set(sx * 0.135 * S, L.baseH - 0.012 * S, 0);
        animGroup.add(ear);
    }
    earGeo.dispose();

    const lowerPinGeo = makeLatheProfile([[0, -0.21 * S], [L.rPin, 0.21 * S], [0, 0.21 * S]], 14);
    lowerPinGeo.rotateZ(Math.PI * 0.5);
    const lowerPin = markNamedPart(makeMesh('strut_lower_clevis_pin', lowerPinGeo, matChrome));
    lowerPin.position.set(0, L.baseH + 0.125 * S, 0);
    animGroup.add(lowerPin);
    lowerPinGeo.dispose();

    const capGeo = makeLatheProfile([[0, 0], [L.rPin * 1.28, 0], [L.rPin * 1.28, 0.022 * S], [L.rPin * 0.85, 0.036 * S], [0, 0.036 * S]], 8);
    for (const sx of [-1, 1]) {
        const cap = makeMesh(`strut_lower_pin_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrassGear);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * 0.195 * S, L.baseH + 0.125 * S, 0);
        animGroup.add(cap);
    }
    capGeo.dispose();

    // 2. Main Hydraulic Cylinder Barrel, Flanges, Gland Nut & Tie-Rods
    const lowerFlangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, 0.055 * S], [L.rFlange * 0.92, 0.075 * S],
        [L.rBarrel * 1.04, 0.085 * S], [0, 0.085 * S]
    ], 16);
    const lowerFlange = markNamedPart(makeMesh('strut_lower_flange', lowerFlangeGeo, matFrame));
    lowerFlange.position.set(0, L.barrelBotY - 0.02 * S, 0);
    animGroup.add(lowerFlange);
    lowerGroup.push(lowerFlange);
    lowerFlangeGeo.dispose();

    const barrelGeo = makeLatheProfile([
        [0, 0], [L.rBarrel, 0], [L.rBarrel, L.barrelH * 0.08],
        [L.rBarrel * 0.94, L.barrelH * 0.12], [L.rBarrel * 0.94, L.barrelH * 0.88],
        [L.rBarrel, L.barrelH * 0.92], [L.rBarrel, L.barrelH], [0, L.barrelH]
    ], 18);
    const barrelMesh = markNamedPart(makeMesh('strut_main_barrel', barrelGeo, matArmor));
    barrelMesh.position.set(0, L.barrelBotY, 0);
    animGroup.add(barrelMesh);
    lowerGroup.push(barrelMesh);
    barrelGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, 0], [L.rBarrel * 1.09, 0], [L.rBarrel * 1.12, 0.016 * S],
        [L.rBarrel * 1.12, 0.054 * S], [L.rBarrel * 1.09, 0.070 * S], [0, 0.070 * S]
    ], 18);
    for (const [idx, frac] of [0.28, 0.68].entries()) {
        const band = makeMesh(`strut_barrel_band_${idx + 1}`, bandGeo, matFrame);
        band.position.set(0, L.barrelBotY + L.barrelH * frac, 0);
        animGroup.add(band);
    }
    bandGeo.dispose();

    const upperFlangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, 0.058 * S],
        [L.rGland * 1.16, 0.068 * S], [L.rGland * 1.16, L.glandH],
        [L.rGland, L.glandH + 0.025 * S], [0, L.glandH + 0.025 * S]
    ], 16);
    const upperGland = markNamedPart(makeMesh('strut_upper_gland', upperFlangeGeo, matFrame));
    upperGland.position.set(0, L.barrelTopY - 0.015 * S, 0);
    animGroup.add(upperGland);
    lowerGroup.push(upperGland);
    upperFlangeGeo.dispose();

    const tieNutGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.032 * S], [0, 0.032 * S]], 6);
    const tieAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (const [idx, ang] of tieAngles.entries()) {
        const tx = Math.cos(ang) * L.rTieRing;
        const tz = Math.sin(ang) * L.rTieRing;
        makeStrutBetween(`strut_tie_rod_${idx + 1}`, [tx, L.barrelBotY + 0.02 * S, tz], [tx, L.barrelTopY + 0.04 * S, tz], L.rTieRod, matChrome, {
            embed: 0.015 * S, radialSeg: 8, parent: animGroup
        });
        const nut = makeMesh(`strut_tie_nut_${idx + 1}`, tieNutGeo, matBrassGear);
        nut.position.set(tx, L.barrelTopY + 0.042 * S, tz);
        animGroup.add(nut);
    }
    tieNutGeo.dispose();

    // 3. Concentric Rotary Lock-Ring Gear (gear_pivot on Y-axis, clear above tie-rod nuts)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.gearY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.45), 0.052 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('strut_lock_gear', cogGeo, matBrassGear)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.036 * S], [L.rGland * 0.94, -0.036 * S], [L.rGland * 0.94, 0.036 * S], [0, 0.036 * S]], 14);
    gearPivot.add(makeMesh('strut_lock_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    // 4. Side Hydraulic Manifold Block (+X), Pressure Gauge Decal, Valve Wheel (rotor_pivot) & Hoses
    const manifoldBlock = markNamedPart(makeMesh('strut_manifold_block', bakeConvexEdgeHighlight(makeRoundedBox(L.manifoldW, L.manifoldH, L.manifoldD, 0.022 * S, 2, 2.5)), matFrame));
    manifoldBlock.position.set(L.manifoldX, L.manifoldY, L.manifoldZ);
    animGroup.add(manifoldBlock);
    lowerGroup.push(manifoldBlock);

    const manifoldBridge = makeMesh('strut_manifold_bridge', makeRoundedBox(0.14 * S, 0.16 * S, 0.12 * S, 0.014 * S, 1, 2.5), matFrame);
    manifoldBridge.position.set(L.manifoldX - L.manifoldW * 0.55, L.manifoldY, L.manifoldZ);
    animGroup.add(manifoldBridge);

    const sideRecess = makeMesh('strut_manifold_recess', makeRecessedPanel(0.035 * S, 0.18 * S, 0.14 * S, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+x' }), matArmor);
    sideRecess.position.set(L.manifoldX + L.manifoldW * 0.5 + 0.008 * S, L.manifoldY, L.manifoldZ);
    animGroup.add(sideRecess);

    const matGauge = makeCanvasDecal('mat_strut_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, -Math.PI * 0.15, Math.PI * 0.35); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('strut_pressure_gauge_dial', manifoldBlock, matGauge, [0.135 * S, 0.135 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.025 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.072 * S, 0.011 * S, 8, 16);
    const gaugeRim = makeMesh('strut_pressure_gauge_bezel', gaugeRimGeo, matBrassGear);
    gaugeRim.position.set(L.manifoldX, L.manifoldY + 0.025 * S, L.manifoldZ + L.manifoldD * 0.5 + 0.006 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const valveStemGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.075 * S], [0, 0.075 * S]], 10);
    valveStemGeo.rotateZ(-Math.PI * 0.5);
    const valveStem = makeMesh('strut_valve_stem', valveStemGeo, matChrome);
    valveStem.position.set(L.manifoldX + L.manifoldW * 0.5 - 0.008 * S, L.manifoldY, L.manifoldZ);
    animGroup.add(valveStem);
    valveStemGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.manifoldX + L.manifoldW * 0.5 + 0.068 * S, L.manifoldY, L.manifoldZ], {
        role: 'valve_wheel', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const vRimGeo = new THREE.TorusGeometry(L.rValve, 0.016 * S, 8, 16);
    vRimGeo.rotateY(Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('strut_valve_wheel_rim', vRimGeo, matValveWheel)));
    vRimGeo.dispose();

    const vSpokeGeo = makeRoundedBox(0.018 * S, L.rValve * 1.9, 0.018 * S, 0.004 * S, 1, 2.5);
    const vSpoke1 = makeMesh('strut_valve_spoke_1', vSpokeGeo, matValveWheel);
    const vSpoke2 = makeMesh('strut_valve_spoke_2', vSpokeGeo, matValveWheel);
    vSpoke2.rotation.x = Math.PI * 0.5;
    rotorPivot.add(vSpoke1, vSpoke2);
    vSpokeGeo.dispose();

    const vHubGeo = makeLatheProfile([[0, -0.022 * S], [0.032 * S, -0.022 * S], [0.032 * S, 0.022 * S], [0, 0.022 * S]], 10);
    vHubGeo.rotateZ(Math.PI * 0.5);
    rotorPivot.add(makeMesh('strut_valve_hub', vHubGeo, matChrome));
    vHubGeo.dispose();

    // High-pressure hydraulic hoses bridging manifold to upper & lower cylinder ports
    const upperHoseGeo = makeTaperedTube([
        [L.manifoldX, L.manifoldY + L.manifoldH * 0.48, L.manifoldZ],
        [L.manifoldX + 0.02 * S, L.barrelTopY - 0.04 * S, L.manifoldZ + 0.03 * S],
        [L.rBarrel * 0.92, L.barrelTopY - 0.05 * S, L.manifoldZ]
    ], L.rHose, 14, 8);
    animGroup.add(makeMesh('strut_hose_upper', upperHoseGeo, matHose));
    upperHoseGeo.dispose();

    const lowerHoseGeo = makeTaperedTube([
        [L.manifoldX, L.manifoldY - L.manifoldH * 0.48, L.manifoldZ],
        [L.manifoldX + 0.01 * S, L.barrelBotY + 0.11 * S, L.manifoldZ + 0.03 * S],
        [L.rBarrel * 0.92, L.barrelBotY + 0.11 * S, L.manifoldZ]
    ], L.rHose, 14, 8);
    animGroup.add(makeMesh('strut_hose_lower', lowerHoseGeo, matHose));
    lowerHoseGeo.dispose();

    const portBossGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.055 * S], [0.026 * S, 0.055 * S], [0.026 * S, 0.08 * S], [0, 0.08 * S]], 6);
    const portInlet = makeMesh('strut_port_inlet_boss', portBossGeo, matBrassGear);
    portInlet.rotation.z = -Math.PI * 0.5;
    portInlet.position.set(L.manifoldX + L.manifoldW * 0.46, L.manifoldY - 0.095 * S, L.manifoldZ);
    animGroup.add(portInlet);

    const portReturn = makeMesh('strut_port_return_boss', portBossGeo, matBrassGear);
    portReturn.rotation.z = Math.PI * 0.5;
    portReturn.position.set(-L.rBarrel * 0.95, L.barrelBotY + 0.12 * S, 0);
    animGroup.add(portReturn);
    portBossGeo.dispose();

    // 5. Rear Armored Conduit Spine, Cooling Fins & Spec Stencil (back_34 detail)
    const rearSpine = markNamedPart(makeMesh('strut_rear_spine', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.barrelH * 0.78, 0.095 * S, 0.016 * S, 2, 2.5)), matFrame));
    rearSpine.position.set(0, L.barrelBotY + L.barrelH * 0.50, -L.rBarrel - 0.025 * S);
    animGroup.add(rearSpine);

    const finGeo = makeRoundedBox(0.21 * S, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
        const fin = makeMesh(`strut_rear_cooling_fin_${i + 1}`, finGeo, matArmor);
        fin.position.set(0, L.barrelBotY + 0.18 * S + i * 0.075 * S, -L.rBarrel - 0.068 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const matSpecPlate = makeCanvasDecal('mat_strut_spec_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D99B26';
        for (let x = -h; x < w + h; x += 36) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 18, 0);
            ctx2d.lineTo(x + 18 - 32, 34); ctx2d.lineTo(x - 32, 34);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6EDF3';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HYD-09M', w * 0.5, h * 0.56, w * 0.84);
        ctx2d.fillStyle = '#9BA7B4';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('350 BAR MAX', w * 0.5, h * 0.82, w * 0.84);
    }, { width: 256, height: 160, transparent: false });
    mountSurfaceDecal('strut_rear_spec_decal', rearSpine, matSpecPlate, [0.135 * S, 0.085 * S], {
        face: '-z', offsetUV: [0, 0.14 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 6. Optional Side Nitrogen Accumulator Tank (-X, structure knob)
    if (L.hasAccumulator) {
        const accumGeo = makeLatheProfile([
            [0, -L.accumH * 0.5], [L.rAccum * 0.72, -L.accumH * 0.48], [L.rAccum, -L.accumH * 0.36],
            [L.rAccum, L.accumH * 0.36], [L.rAccum * 0.72, L.accumH * 0.48], [0, L.accumH * 0.5]
        ], 14);
        const accumTank = markNamedPart(makeMesh('strut_nitrogen_accumulator', accumGeo, matArmor));
        accumTank.position.set(L.accumX, L.accumY, -0.02 * S);
        animGroup.add(accumTank);
        lowerGroup.push(accumTank);
        accumGeo.dispose();

        const clampGeo = makeRoundedBox(0.22 * S, 0.044 * S, 0.14 * S, 0.010 * S, 1, 2.5);
        for (const [idx, dy] of [-0.12 * S, 0.12 * S].entries()) {
            const clampMesh = makeMesh(`strut_accum_clamp_${idx + 1}`, clampGeo, matFrame);
            clampMesh.position.set(L.accumX * 0.62, L.accumY + dy, -0.02 * S);
            animGroup.add(clampMesh);
        }
        clampGeo.dispose();

        const accumCapGeo = makeLatheProfile([[0, 0], [0.038 * S, 0], [0.032 * S, 0.045 * S], [0, 0.045 * S]], 8);
        const accumCap = makeMesh('strut_accum_relief_cap', accumCapGeo, matBrassGear);
        accumCap.position.set(L.accumX, L.accumY + L.accumH * 0.48, -0.02 * S);
        animGroup.add(accumCap);
        accumCapGeo.dispose();

        const accumStrip = makeMesh('strut_accum_status_strip', makeRoundedBox(0.024 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.4), matGlow, false);
        accumStrip.position.set(L.accumX, L.accumY, L.rAccum - 0.012 * S);
        animGroup.add(accumStrip);

        const accumHoseGeo = makeTaperedTube([
            [L.accumX, L.accumY - L.accumH * 0.48, -0.02 * S],
            [L.accumX + 0.04 * S, L.barrelBotY + 0.12 * S, -0.02 * S],
            [-L.rBarrel * 0.92, L.barrelBotY + 0.12 * S, 0]
        ], L.rHose * 0.92, 12, 8);
        animGroup.add(makeMesh('strut_accum_feed_hose', accumHoseGeo, matHose));
        accumHoseGeo.dispose();
    }

    // 7. Articulated Telescoping Chrome Piston Rod & Upper Mech Clevis (prismatic_slide on Y)
    const pistonSlidePivot = markNamedPart(mountPivotAtLocal('piston_slide_pivot', animGroup, [0, L.rodBaseY, 0], {
        role: 'prismatic_actuator', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
        slideAxis: [0, 1, 0], limitsMeters: { y: [0, L.maxStroke] }, defaultOpenRatio: strokeExtension
    }));
    const pistonSlideOffset = makeOffsetGroup(pistonSlidePivot, 'piston_slide_offset', [0, 0, 0], [0, L.strokeOffset, 0]);

    const upperGroup = [];
    const rodEmbedDepth = L.maxStroke + 0.14 * S;
    const rodTopLocalY = L.rodExposedMin;
    const rodGeo = makeLatheProfile([
        [0, -rodEmbedDepth], [L.rRod, -rodEmbedDepth],
        [L.rRod, rodTopLocalY], [0, rodTopLocalY]
    ], 16);
    const pistonRod = markNamedPart(makeMesh('strut_piston_rod', rodGeo, matChrome));
    pistonSlideOffset.add(pistonRod);
    upperGroup.push(pistonRod);
    rodGeo.dispose();

    const wiperCollarGeo = makeLatheProfile([
        [0, 0], [L.rRod * 1.48, 0], [L.rRod * 1.48, 0.045 * S],
        [L.rRod * 1.32, 0.068 * S], [0, 0.068 * S]
    ], 14);
    const wiperCollar = makeMesh('strut_rod_upper_collar', wiperCollarGeo, matFrame);
    wiperCollar.position.set(0, rodTopLocalY - 0.02 * S, 0);
    pistonSlideOffset.add(wiperCollar);
    wiperCollarGeo.dispose();

    const upperYokeBase = markNamedPart(makeMesh('strut_upper_yoke_base', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.095 * S, 0.24 * S, 0.020 * S, 2, 2.5)), matFrame));
    upperYokeBase.position.set(0, rodTopLocalY + 0.075 * S, 0);
    pistonSlideOffset.add(upperYokeBase);
    upperGroup.push(upperYokeBase);

    const upperEarProfile = [
        [-0.095 * S, 0], [0.095 * S, 0], [0.085 * S, 0.13 * S],
        [0.055 * S, 0.185 * S], [-0.055 * S, 0.185 * S], [-0.085 * S, 0.13 * S]
    ];
    const upperEarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(upperEarProfile, 0.052 * S, 0.009 * S, { axis: 'x', bevelSegments: 2 }));
    for (const sx of [-1, 1]) {
        const uEar = makeMesh(`strut_upper_clevis_${sx > 0 ? 'l' : 'r'}`, upperEarGeo, matArmor);
        uEar.position.set(sx * 0.115 * S, rodTopLocalY + 0.105 * S, 0);
        pistonSlideOffset.add(uEar);
        upperGroup.push(uEar);
    }
    upperEarGeo.dispose();

    const upperPinGeo = makeLatheProfile([[0, -0.185 * S], [L.rPin * 0.92, -0.185 * S], [L.rPin * 0.92, 0.185 * S], [0, 0.185 * S]], 14);
    upperPinGeo.rotateZ(Math.PI * 0.5);
    const upperPin = markNamedPart(makeMesh('strut_upper_clevis_pin', upperPinGeo, matChrome));
    upperPin.position.set(0, rodTopLocalY + 0.22 * S, 0);
    pistonSlideOffset.add(upperPin);
    upperPinGeo.dispose();

    const upperCapGeo = makeLatheProfile([[0, 0], [L.rPin * 1.15, 0], [L.rPin * 1.15, 0.020 * S], [L.rPin * 0.78, 0.032 * S], [0, 0.032 * S]], 8);
    for (const sx of [-1, 1]) {
        const uCap = makeMesh(`strut_upper_pin_cap_${sx > 0 ? 'l' : 'r'}`, upperCapGeo, matBrassGear);
        uCap.rotation.z = -sx * Math.PI * 0.5;
        uCap.position.set(sx * 0.172 * S, rodTopLocalY + 0.22 * S, 0);
        pistonSlideOffset.add(uCap);
    }
    upperCapGeo.dispose();

    // Status Beacon on Upper Yoke Shoulder
    const beaconBase = makeMesh('strut_beacon_base', makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.022 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]], 10), matFrame);
    beaconBase.position.set(0, rodTopLocalY + 0.115 * S, 0.088 * S);
    pistonSlideOffset.add(beaconBase);

    const beaconDome = makeMesh('strut_status_beacon', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0, rodTopLocalY + 0.155 * S, 0.088 * S);
    pistonSlideOffset.add(beaconDome);

    // 8. Optional Sliding Upper Armor Shroud (structure knob)
    if (L.hasArmorShroud) {
        const shroudBracket = makeMesh('strut_shroud_mount_collar', makeRoundedBox(0.28 * S, 0.055 * S, 0.30 * S, 0.012 * S, 1, 2.5), matFrame);
        shroudBracket.position.set(0, rodTopLocalY + 0.02 * S, 0);
        pistonSlideOffset.add(shroudBracket);

        const plateProfile = [
            [-0.145 * S, 0], [0.145 * S, 0], [0.165 * S, 0.14 * S],
            [0.12 * S, 0.34 * S], [-0.12 * S, 0.34 * S], [-0.165 * S, 0.14 * S]
        ];
        const shroudPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plateProfile, 0.034 * S, 0.008 * S, { axis: 'z', bevelSegments: 2 }));
        const frontShroud = markNamedPart(makeMesh('strut_armor_shroud_front', shroudPlateGeo, matArmor));
        frontShroud.position.set(0, rodTopLocalY - 0.30 * S, 0.155 * S);
        pistonSlideOffset.add(frontShroud);
        upperGroup.push(frontShroud);

        const rearShroud = markNamedPart(makeMesh('strut_armor_shroud_rear', shroudPlateGeo, matArmor));
        rearShroud.position.set(0, rodTopLocalY - 0.30 * S, -0.155 * S);
        pistonSlideOffset.add(rearShroud);
        shroudPlateGeo.dispose();

        const ribGeo = makeRoundedBox(0.22 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5);
        for (const sz of [-1, 1]) {
            const rib = makeMesh(`strut_shroud_rib_${sz > 0 ? 'f' : 'b'}`, ribGeo, matFrame);
            rib.position.set(0, rodTopLocalY - 0.14 * S, sz * 0.178 * S);
            pistonSlideOffset.add(rib);
        }
        ribGeo.dispose();

        const shroudDecalMat = makeCanvasDecal('mat_strut_shroud_hazard', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = '#1E232B';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.fillStyle = '#F2C94C';
            for (let x = -h; x < w + h; x += 44) {
                ctx2d.beginPath();
                ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 22, 0);
                ctx2d.lineTo(x + 22 - h, h); ctx2d.lineTo(x - h, h);
                ctx2d.closePath(); ctx2d.fill();
            }
        }, { width: 256, height: 64, transparent: false });
        mountSurfaceDecal('strut_shroud_hazard_stripe', frontShroud, shroudDecalMat, [0.22 * S, 0.048 * S], {
            face: '+z', offsetUV: [0, -0.095 * S], surfaceOffset: 0.005 * S, parent: pistonSlideOffset
        });
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [L.manifoldX + L.manifoldW * 0.5 + 0.075 * S, L.manifoldY - 0.095 * S, L.manifoldZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.rBarrel - 0.072 * S, L.barrelBotY + 0.12 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', pistonSlideOffset, [0, rodTopLocalY + 0.29 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(lowerGroup, { name: 'col_strut_lower', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(upperGroup, { name: 'col_strut_upper_rod', type: 'capsule', parentNode: pistonSlideOffset, axis: 'y', layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}