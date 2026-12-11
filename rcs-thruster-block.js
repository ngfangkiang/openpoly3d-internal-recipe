// Asset: rcs_thruster_block | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rcs_thruster_block',
    name: 'RCS Thruster Block',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'thruster_array'],
    sceneTags: ['rcs', 'thruster', 'spacecraft', 'propulsion', 'space', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_stealth', 'gold_mli'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nozzleCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasHeatShield: { type: 'boolean', group: 'structure', default: true },
        hasSensorMast: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Quad RCS', values: { colorway: 'orbital_white', accentColor: '', nozzleCount: 4, hasHeatShield: true, hasSensorMast: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Triad Pod', values: { colorway: 'titanium_stealth', accentColor: '', nozzleCount: 3, hasHeatShield: false, hasSensorMast: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Pentad MLI', values: { colorway: 'gold_mli', accentColor: '', nozzleCount: 5, hasHeatShield: true, hasSensorMast: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Active Orbital Burn', values: { colorway: 'orbital_white', accentColor: '#00E5FF', nozzleCount: 4, hasHeatShield: true, hasSensorMast: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Stealth Stripped Quad', values: { colorway: 'titanium_stealth', accentColor: '#FF9E2C', nozzleCount: 4, hasHeatShield: false, hasSensorMast: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_solar_array', 'space_docking_collar', 'cryo_propellant_tank', 'comms_dish_assembly'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_stealth', 'gold_mli'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nozzleCount = clampInt(options.nozzleCount, 3, 5, 4);
    const hasHeatShield = options.hasHeatShield !== undefined ? Boolean(options.hasHeatShield) : true;
    const hasSensorMast = options.hasSensorMast !== undefined ? Boolean(options.hasSensorMast) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, nozzleCount, hasHeatShield, hasSensorMast, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', nozzle: '#9AA6B4', foil: '#D4A24C', gasket: '#252932', glow: '#00E5FF' },
        titanium_stealth: { armor: '#464F5C', frame: '#282E36', nozzle: '#84909E', foil: '#B87A3D', gasket: '#1D2128', glow: '#FF9E2C' },
        gold_mli: { armor: '#C8CED6', frame: '#323842', nozzle: '#B4C0CC', foil: '#E0AA3E', gasket: '#23272F', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gasketW: 1.06 * S, gasketH: 0.045 * S, gasketD: 1.06 * S,
        plinthW: 0.98 * S, plinthH: 0.14 * S, plinthD: 0.98 * S,
        housingW: 0.78 * S, housingH: 0.56 * S, housingD: 0.78 * S,
        housingBotY: 0.16 * S,
        portY: 0.44 * S,
        slewY: 0.78 * S,
        rGear: 0.34 * S,
        rPlenum: 0.27 * S,
        nozzleLocalY: 0.15 * S,
        rNozzleThroat: 0.046 * S,
        rNozzleLip: 0.112 * S,
        nozzleLen: 0.25 * S,
        rShroud: 0.19 * S,
        rGauge: 0.078 * S,
        smooth: roleProfile.smoothness || 2.5
    });

    const matGasket = makeMat('mat_rcs_gasket', 'stone_mineral', {
        color: pal.gasket, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_rcs_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_rcs_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82, microKind: 'carbon_weave'
    });
    const matNozzle = makeMat('mat_rcs_nozzle', 'metal_hardware', {
        color: pal.nozzle, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matFoil = makeMat('mat_rcs_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_rcs_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_rcs_armor) matByName.mat_rcs_armor.color.set(p.armor);
        if (matByName.mat_rcs_frame) matByName.mat_rcs_frame.color.set(p.frame);
        if (matByName.mat_rcs_nozzle) matByName.mat_rcs_nozzle.color.set(p.nozzle);
        if (matByName.mat_rcs_foil) matByName.mat_rcs_foil.color.set(p.foil);
        if (matByName.mat_rcs_gasket) matByName.mat_rcs_gasket.color.set(p.gasket);
        if (matByName.mat_rcs_emissive) {
            matByName.mat_rcs_emissive.color.set(g);
            setDayEmissive(matByName.mat_rcs_emissive, g, 0.28);
            setNightEmissive(matByName.mat_rcs_emissive, g, 1.55);
        }
    });

    // --- 1. Base Thermal Gasket, Mounting Plinth & Corner Anchor Clamps ---
    const gasket = markNamedPart(makeMesh('rcs_thermal_gasket', makeRoundedBox(L.gasketW, L.gasketH, L.gasketD, 0.02 * S, 2, 2.4), matGasket));
    gasket.position.set(0, L.gasketH * 0.5, 0);
    animGroup.add(gasket);

    const plinth = markNamedPart(makeMesh('rcs_mount_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.03 * S, 2, L.smooth, 0.94)), matFrame));
    plinth.position.set(0, L.gasketH + L.plinthH * 0.5 - 0.01 * S, 0);
    animGroup.add(plinth);

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.09 * S, 0.14 * S, 0.016 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.032 * S], [0.018 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cl = makeMesh(`rcs_anchor_clamp_${tag}`, clampGeo, matArmor);
            cl.position.set(sx * 0.42 * S, L.gasketH + L.plinthH * 0.55, sz * 0.42 * S);
            const bt = makeMesh(`rcs_anchor_bolt_${tag}`, boltGeo, matNozzle);
            bt.position.set(sx * 0.42 * S, L.gasketH + L.plinthH * 0.55 + 0.036 * S, sz * 0.42 * S);
            animGroup.add(cl, bt);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    // --- 2. Main Armored Manifold Housing & Front/Rear Recessed Bays ---
    const housing = markNamedPart(makeMesh('rcs_lower_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.045 * S, 2, L.smooth, 0.93)), matArmor));
    housing.position.set(0, L.housingBotY + L.housingH * 0.5, 0);
    animGroup.add(housing);

    const frontBay = markNamedPart(makeMesh('rcs_front_panel_recess', makeRecessedPanel(0.42 * S, 0.24 * S, 0.06 * S, 0.032 * S, 0.03 * S, 0.008 * S, { upAxis: '+z' }), matFrame));
    frontBay.position.set(0.08 * S, L.housingBotY + 0.30 * S, L.housingD * 0.5 - 0.005 * S);
    animGroup.add(frontBay);

    const matTelemetry = makeCanvasDecal('mat_rcs_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A4658';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(24, 24, w - 48, 34);
        ctx2d.fillStyle = '#141923';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('RCS-04 // N2H4 PROPELLANT', w * 0.5, 49, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('PRESS: 24.8 BAR', 30, 108, w - 60);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = '22px monospace';
        ctx2d.fillText('VALVE BUS: NOMINAL', 30, 148, w - 60);
        for (let b = 0; b < 5; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : '#334155';
            ctx2d.fillRect(30 + b * 86, 176, 70, 44);
        }
    }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('rcs_front_telemetry_decal', frontBay, matTelemetry, [0.34 * S, 0.17 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.03 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Circular pressure gauge on front-left lower housing
    const gaugeBezelGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.032 * S], [L.rGauge * 0.86, 0.042 * S], [0, 0.042 * S]], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = makeMesh('rcs_pressure_gauge_bezel', gaugeBezelGeo, matNozzle);
    gaugeBezel.position.set(-0.24 * S, L.housingBotY + 0.30 * S, L.housingD * 0.5 - 0.008 * S);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_rcs_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#12161E';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 0.75, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, Math.PI * 1.85, Math.PI * 2.25); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.1 });
    mountSurfaceDecal('rcs_pressure_gauge_dial', gaugeBezel, matGauge, [L.rGauge * 1.56, L.rGauge * 1.56], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear (-Z) recessed service hatch + cooling radiator fins (back_34 polish)
    const rearHatch = markNamedPart(makeMesh('rcs_rear_hatch_recess', makeRecessedPanel(0.48 * S, 0.20 * S, 0.05 * S, 0.03 * S, 0.025 * S, 0.008 * S, { upAxis: '-z' }), matFrame));
    rearHatch.position.set(0, L.housingBotY + 0.16 * S, -L.housingD * 0.5 + 0.005 * S);
    animGroup.add(rearHatch);

    const finGeo = makeRoundedBox(0.56 * S, 0.024 * S, 0.075 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`rcs_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.housingBotY + 0.32 * S + f * 0.058 * S, -L.housingD * 0.5 - 0.022 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    // --- 3. Side Propellant Ports (port_a / port_b) & Curved Feed Tubes ---
    const flangeGeo = makeLatheProfile([
        [0.068 * S, 0], [0.132 * S, 0], [0.132 * S, 0.038 * S],
        [0.098 * S, 0.038 * S], [0.098 * S, 0.16 * S], [0.068 * S, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const port = makeMesh(`rcs_pipe_flange_${tag}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.housingW * 0.5 - 0.015 * S), L.portY, 0);
        animGroup.add(port);

        const tubeGeo = makeTaperedTube([
            [sgn * (L.housingW * 0.5 + 0.06 * S), L.portY + 0.02 * S, 0],
            [sgn * (L.housingW * 0.5 + 0.08 * S), L.portY + 0.16 * S, -0.05 * S],
            [sgn * (L.housingW * 0.5 - 0.06 * S), L.housingBotY + L.housingH - 0.04 * S, -0.04 * S]
        ], [0.026 * S, 0.024 * S, 0.026 * S], 12, 8);
        animGroup.add(makeMesh(`rcs_feed_tube_${tag}`, tubeGeo, matFoil));
        tubeGeo.dispose();
    }
    flangeGeo.dispose();

    // Asymmetric -X propellant regulator manifold (strictly below slewY for zero TURRET_SWEEP_CLIP)
    const regBox = markNamedPart(makeMesh('rcs_bypass_manifold', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.20 * S, 0.02 * S, 2, 2.5)), matFrame));
    regBox.position.set(-L.housingW * 0.5 - 0.055 * S, L.housingBotY + 0.18 * S, -0.20 * S);
    animGroup.add(regBox);
    const regValveGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.06 * S], [0.024 * S, 0.075 * S], [0, 0.075 * S]], 10);
    const regValve = makeMesh('rcs_bypass_valve', regValveGeo, matFoil);
    regValve.position.set(-L.housingW * 0.5 - 0.055 * S, L.housingBotY + 0.29 * S, -0.20 * S);
    animGroup.add(regValve);
    regValveGeo.dispose();

    // Optional asymmetric +X telemetry sensor & status beacon pod (strictly below slewY)
    if (hasSensorMast) {
        const sensorPod = markNamedPart(makeMesh('rcs_sensor_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.28 * S, 0.16 * S, 0.02 * S, 2, 2.5)), matArmor));
        sensorPod.position.set(L.housingW * 0.5 + 0.045 * S, L.housingBotY + 0.22 * S, -0.22 * S);
        animGroup.add(sensorPod);

        const beaconBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.046 * S, 0.045 * S], [0, 0.045 * S]], 10);
        const beaconBase = makeMesh('rcs_beacon_collar', beaconBaseGeo, matFrame);
        beaconBase.position.set(L.housingW * 0.5 + 0.045 * S, L.housingBotY + 0.355 * S, -0.22 * S);
        const beaconDome = makeMesh('rcs_status_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false);
        beaconDome.position.set(L.housingW * 0.5 + 0.045 * S, L.housingBotY + 0.42 * S, -0.22 * S);
        animGroup.add(beaconBase, beaconDome);
        beaconBaseGeo.dispose();

        const dishGeo = makeLatheProfile([[0, 0], [0.065 * S, 0.018 * S], [0.058 * S, 0.024 * S], [0, 0.008 * S]], 12);
        dishGeo.rotateZ(-Math.PI * 0.5);
        const dish = makeMesh('rcs_transponder_dish', dishGeo, matNozzle);
        dish.position.set(L.housingW * 0.5 + 0.105 * S, L.housingBotY + 0.22 * S, -0.22 * S);
        animGroup.add(dish);
        dishGeo.dispose();
    }

    // Optional lower MLI gold thermal flank shields
    if (hasHeatShield) {
        const flankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.34 * S, 0.36 * S, 0.01 * S, 2, 2.5));
        for (const sgn of [-1, 1]) {
            const shield = makeMesh(`rcs_mli_shield_${sgn > 0 ? 'l' : 'r'}`, flankGeo, matFoil);
            shield.position.set(sgn * (L.housingW * 0.5 + 0.012 * S), L.housingBotY + 0.30 * S, 0.14 * S);
            animGroup.add(shield);
        }
        flankGeo.dispose();
    }

    // --- 4. Fixed Slew Bearing Collar -> Rotating Gimbal Turret (turret_yaw_pivot) ---
    const slewCollarGeo = makeLatheProfile([
        [0, 0], [L.rGear * 1.02, 0], [L.rGear * 1.02, 0.055 * S], [L.rGear * 0.90, 0.08 * S], [0, 0.08 * S]
    ], 20);
    const slewCollar = markNamedPart(makeMesh('rcs_slew_collar', slewCollarGeo, matFrame));
    slewCollar.position.set(0, L.housingBotY + L.housingH - 0.02 * S, 0);
    animGroup.add(slewCollar);
    slewCollarGeo.dispose();

    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    // Slew drive cog ring (centered at [0, 0, 0], radial_y AO)
    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(16, L.rGear, L.rGear * 0.84, 0.45), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    turretYawPivot.add(markNamedPart(makeMesh('rcs_slew_gear_ring', slewGearGeo, matNozzle)));
    slewGearGeo.dispose();

    // Central pressurized propellant plenum dome
    const plenumGeo = makeLatheProfile([
        [0, -0.02 * S], [L.rPlenum, -0.02 * S], [L.rPlenum * 1.04, 0.12 * S],
        [L.rPlenum * 0.96, 0.25 * S], [L.rShroud * 1.08, 0.33 * S], [0, 0.33 * S]
    ], 20);
    turretYawPivot.add(markNamedPart(makeMesh('rcs_plenum_core', plenumGeo, matArmor)));
    plenumGeo.dispose();

    // Sculpted De Laval thruster bells (watertight double-walled profile)
    const bellGeo = makeLatheProfile([
        [0, 0], [L.rNozzleThroat * 1.35, 0], [L.rNozzleThroat, 0.045 * S],
        [L.rNozzleLip * 0.72, 0.13 * S], [L.rNozzleLip, L.nozzleLen],
        [L.rNozzleLip * 0.88, L.nozzleLen], [L.rNozzleLip * 0.58, 0.13 * S],
        [L.rNozzleThroat * 0.72, 0.05 * S], [0, 0.045 * S]
    ], 18);
    const collarGeo = makeLatheProfile([
        [0, -0.03 * S], [0.088 * S, -0.03 * S], [0.095 * S, 0.035 * S],
        [0.072 * S, 0.065 * S], [0, 0.065 * S]
    ], 14);
    const igniterGeo = new THREE.TorusGeometry(L.rNozzleThroat * 0.78, 0.012 * S, 8, 14);
    igniterGeo.rotateY(Math.PI * 0.5);
    const guardRingGeo = new THREE.TorusGeometry(L.rNozzleLip * 1.08, 0.013 * S, 8, 16);
    guardRingGeo.rotateY(Math.PI * 0.5);

    const startAng = nozzleCount === 4 ? Math.PI * 0.25 : 0;
    for (let i = 0; i < nozzleCount; i++) {
        const ang = startAng + (i / nozzleCount) * Math.PI * 2;
        const nozzleGrp = makeGroup(`rcs_nozzle_unit_${i + 1}`);
        nozzleGrp.position.set(0, L.nozzleLocalY, 0);
        nozzleGrp.rotation.y = ang;
        turretYawPivot.add(nozzleGrp);

        const collar = makeMesh(`rcs_nozzle_collar_${i + 1}`, collarGeo, matFrame);
        collar.rotation.z = -Math.PI * 0.5;
        collar.position.set(L.rPlenum * 0.86, 0, 0);
        nozzleGrp.add(collar);

        const bell = markNamedPart(makeMesh(`rcs_nozzle_bell_${i + 1}`, bellGeo, matNozzle));
        bell.rotation.z = -Math.PI * 0.5;
        bell.position.set(L.rPlenum * 0.86 + 0.04 * S, 0, 0);
        nozzleGrp.add(bell);

        const igniter = makeMesh(`rcs_nozzle_igniter_${i + 1}`, igniterGeo, matGlow, false);
        igniter.position.set(L.rPlenum * 0.86 + 0.11 * S, 0, 0);
        nozzleGrp.add(igniter);

        if (hasHeatShield) {
            const guardRing = makeMesh(`rcs_nozzle_guard_${i + 1}`, guardRingGeo, matFoil);
            guardRing.position.set(L.rPlenum * 0.86 + 0.22 * S, 0, 0);
            nozzleGrp.add(guardRing);
            for (const sy of [-1, 1]) {
                makeStrutBetween(
                    `rcs_guard_strut_${i + 1}_${sy > 0 ? 't' : 'b'}`,
                    [L.rPlenum * 0.84, sy * 0.072 * S, 0],
                    [L.rPlenum * 0.86 + 0.22 * S, sy * L.rNozzleLip * 1.06, 0],
                    0.011 * S, matFrame, { embed: 0.012 * S, radialSeg: 6, parent: nozzleGrp }
                );
            }
        }

        const rExhaust = L.rPlenum * 0.86 + 0.04 * S + L.nozzleLen + 0.01 * S;
        addSocket(
            `thruster_fx_${i + 1}`, turretYawPivot,
            [Math.cos(ang) * rExhaust, L.nozzleLocalY, -Math.sin(ang) * rExhaust],
            [0, Math.PI * 0.5 + ang, 0],
            { accepts: ['vfx_thruster'] }
        );
    }
    bellGeo.dispose();
    collarGeo.dispose();
    igniterGeo.dispose();
    guardRingGeo.dispose();

    // --- 5. Top Cryogenic Turbo-Pump Impeller (rotor_pivot inside turret_yaw_pivot) ---
    const shroudGeo = makeLatheProfile([
        [L.rShroud * 0.84, 0], [L.rShroud * 1.04, 0], [L.rShroud * 1.04, 0.085 * S],
        [L.rShroud * 0.88, 0.085 * S], [L.rShroud * 0.84, 0.015 * S], [L.rShroud * 0.84, 0]
    ], 20);
    const shroud = markNamedPart(makeMesh('rcs_impeller_shroud', shroudGeo, hasHeatShield ? matFoil : matFrame));
    shroud.position.set(0, 0.31 * S, 0);
    turretYawPivot.add(shroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [0, 0.35 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([[0, -0.03 * S], [0.065 * S, -0.03 * S], [0.055 * S, 0.035 * S], [0.025 * S, 0.055 * S], [0, 0.055 * S]], 12);
    rotorPivot.add(markNamedPart(makeMesh('rcs_impeller_hub', hubGeo, matNozzle)));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.115 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.5);
    for (let b = 0; b < 6; b++) {
        const bAng = (b / 6) * Math.PI * 2;
        const bGrp = makeGroup(`rcs_impeller_blade_grp_${b + 1}`);
        bGrp.rotation.y = bAng;
        const blade = makeMesh(`rcs_impeller_blade_${b + 1}`, bladeGeo, matNozzle);
        blade.position.set(0.088 * S, 0, 0);
        blade.rotation.x = 0.42;
        bGrp.add(blade);
        rotorPivot.add(bGrp);
    }
    bladeGeo.dispose();

    // --- 6. Standard Pipe Sockets & Analytical Colliders ---
    addSocket('port_a', animGroup, [-(L.housingW * 0.5 + 0.145 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.145 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider([gasket, plinth, housing], { name: 'col_rcs_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_rcs_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}