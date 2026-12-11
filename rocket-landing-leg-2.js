// Asset: rocket_landing_leg | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Deployable orbital booster landing leg with telescoping hydraulic actuator, cryo-pump rotor, and self-leveling crush-core footpad.

export const meta = {
    id: 'rocket_landing_leg',
    name: 'Rocket Landing Leg',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'hydraulic_actuator', 'pipe_ports'],
    sceneTags: ['rocket', 'landing_leg', 'aerospace', 'hydraulic', 'space_pack', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'carbon_stealth', 'lunar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legLength: { type: 'number', group: 'proportion', default: 1.10, min: 0.95, max: 1.35, step: 0.05 },
        hasHeatShield: { type: 'boolean', group: 'structure', default: true },
        hasAuxTanks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Booster Leg', values: { colorway: 'orbital_white', accentColor: '', legLength: 1.10, hasHeatShield: true, hasAuxTanks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Stripped Strut', values: { colorway: 'carbon_stealth', accentColor: '', legLength: 0.95, hasHeatShield: false, hasAuxTanks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Lunar Lander Leg', values: { colorway: 'lunar_gold', accentColor: '', legLength: 1.35, hasHeatShield: true, hasAuxTanks: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Touchdown Active', values: { colorway: 'orbital_white', accentColor: '#00E5FF', legLength: 1.15, hasHeatShield: true, hasAuxTanks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Exposed Carbon Truss', values: { colorway: 'carbon_stealth', accentColor: '#FF9E2C', legLength: 1.25, hasHeatShield: false, hasAuxTanks: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_booster_engine', 'cryo_fuel_umbilical_tower', 'lunar_cargo_lander', 'launch_pad_blast_deflector'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'carbon_stealth', 'lunar_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legLength = clamp(options.legLength, 0.95, 1.35, 1.10);
    const hasHeatShield = options.hasHeatShield !== undefined ? Boolean(options.hasHeatShield) : true;
    const hasAuxTanks = options.hasAuxTanks !== undefined ? Boolean(options.hasAuxTanks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legLength, hasHeatShield, hasAuxTanks, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E6ECF2', carbon: '#2E343E', titanium: '#9EAAB8', foil: '#D4A24C', rubber: '#22262D', glow: '#00E5FF' },
        carbon_stealth: { hull: '#383F4B', carbon: '#222730', titanium: '#B0BCC8', foil: '#C87D32', rubber: '#1C2026', glow: '#FF9E2C' },
        lunar_gold: { hull: '#D8DDE4', carbon: '#3B3632', titanium: '#C2B49A', foil: '#E0AE42', rubber: '#282522', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const legLenMeters = legLength * S;
    const lowerHingeYMeters = 0.60 * S;
    const footPadHMeters = 0.17 * S;
    const deployPitchRad = Math.asin(clamp((lowerHingeYMeters - footPadHMeters) / legLenMeters, 0.18, 0.82, 0.39));

    const L = strictLayout({
        S,
        baseW: 1.04 * S,
        baseH: 0.14 * S,
        baseD: 0.64 * S,
        bulkheadW: 0.92 * S,
        bulkheadH: 1.76 * S,
        bulkheadD: 0.44 * S,
        bulkheadZ: -0.58 * S,
        lowerHingeY: lowerHingeYMeters,
        lowerHingeZ: -0.34 * S,
        upperClevisY: 1.24 * S,
        upperClevisZ: -0.34 * S,
        legLen: legLenMeters,
        deployPitch: deployPitchRad,
        footPadH: footPadHMeters,
        rFoot: 0.36 * S,
        rRotor: 0.17 * S,
        rTank: 0.11 * S,
        rGauge: 0.105 * S,
        rPiston: 0.058 * S,
        portY: 0.96 * S,
        hasHeatShield,
        hasAuxTanks
    });

    const smooth = roleProfile.smoothness || 2.5;
    const matHull = makeMat('mat_leg_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.36, microKind: 'panel_lines'
    });
    const matCarbon = makeMat('mat_leg_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.54, metalness: 0.28, hdrMetalness: 0.56, microKind: 'carbon_weave'
    });
    const matTitanium = makeMat('mat_leg_titanium', 'metal_hardware', {
        color: pal.titanium, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matChrome = makeMat('mat_leg_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRotor = makeMat('mat_leg_rotor', 'metal_hardware', {
        color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matFoil = makeMat('mat_leg_foil', 'cloth_accent', {
        color: pal.foil, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.80
    });
    const matRubber = makeMat('mat_leg_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matBeacon = makeMat('mat_leg_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_leg_hull) matByName.mat_leg_hull.color.set(p.hull);
        if (matByName.mat_leg_carbon) matByName.mat_leg_carbon.color.set(p.carbon);
        if (matByName.mat_leg_titanium) matByName.mat_leg_titanium.color.set(p.titanium);
        if (matByName.mat_leg_rotor) matByName.mat_leg_rotor.color.set(p.foil);
        if (matByName.mat_leg_foil) matByName.mat_leg_foil.color.set(p.foil);
        if (matByName.mat_leg_rubber) matByName.mat_leg_rubber.color.set(p.rubber);
        if (matByName.mat_leg_beacon) {
            matByName.mat_leg_beacon.color.set(g);
            setDayEmissive(matByName.mat_leg_beacon, g, 0.30);
            setNightEmissive(matByName.mat_leg_beacon, g, 1.55);
        }
    });

    // 1. Grounded Bulkhead Plinth & Orbital Fuselage Mounting Saddle
    const bulkheadGroup = makeGroup('bulkhead_assembly');
    animGroup.add(bulkheadGroup);

    const basePlinth = markNamedPart(makeMesh('leg_bulkhead_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, smooth)), matRubber));
    basePlinth.position.set(0, L.baseH * 0.5, L.bulkheadZ);
    bulkheadGroup.add(basePlinth);

    const boltGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.056 * S, 0.010 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`leg_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTitanium);
            bolt.position.set(sx * L.baseW * 0.42, L.baseH + 0.012 * S, L.bulkheadZ + sz * L.baseD * 0.38);
            bulkheadGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const bulkheadCore = markNamedPart(makeMesh('leg_bulkhead_core', bakeConvexEdgeHighlight(makeRoundedBox(L.bulkheadW, L.bulkheadH - L.baseH, L.bulkheadD, 0.042 * S, 2, smooth)), matHull));
    bulkheadCore.position.set(0, L.baseH + (L.bulkheadH - L.baseH) * 0.5 - 0.01 * S, L.bulkheadZ);
    bulkheadGroup.add(bulkheadCore);

    const ribGeo = makeRoundedBox(L.bulkheadW + 0.06 * S, 0.075 * S, L.bulkheadD + 0.05 * S, 0.018 * S, 1, 2.4);
    for (const [idx, ry] of [0.34 * S, 0.96 * S, 1.68 * S].entries()) {
        const rib = makeMesh(`leg_bulkhead_rib_${idx + 1}`, ribGeo, matCarbon);
        rib.position.set(0, ry, L.bulkheadZ);
        bulkheadGroup.add(rib);
    }
    ribGeo.dispose();

    const manifoldBay = markNamedPart(makeMesh('leg_manifold_bay', makeRecessedPanel(0.58 * S, 0.42 * S, 0.08 * S, 0.045 * S, 0.048 * S, 0.012 * S, { face: '+z' }), matCarbon));
    manifoldBay.position.set(0, 0.92 * S, L.bulkheadZ + L.bulkheadD * 0.5 + 0.032 * S);
    bulkheadGroup.add(manifoldBay);

    const upperPlate = markNamedPart(makeMesh('leg_upper_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.28 * S, 0.08 * S, 0.018 * S, 2, 2.4)), matCarbon));
    upperPlate.position.set(0, 1.50 * S, L.bulkheadZ + L.bulkheadD * 0.5 + 0.032 * S);
    bulkheadGroup.add(upperPlate);

    const matStencil = makeCanvasDecal('mat_leg_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E0AE42';
        for (let i = -2; i < 12; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0);
            ctx2d.lineTo(i * 48 + 24, 0);
            ctx2d.lineTo(i * 48 + 4, 34);
            ctx2d.lineTo(i * 48 - 20, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#E6ECF2';
        ctx2d.font = 'bold 54px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LANDING LEG 04', w * 0.5, h * 0.56, w * 0.88);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('HYD 320 BAR · LOCK', w * 0.5, h * 0.84, w * 0.86);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('leg_aerospace_stencil', upperPlate, matStencil, [0.58 * S, 0.20 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: bulkheadGroup });

    // Side Cryo/Hydraulic Pipe Flanges (port_a, port_b)
    const flangeGeo = makeLatheProfile([[0.055 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S], [0.082 * S, 0.032 * S], [0.082 * S, 0.15 * S], [0.055 * S, 0.15 * S]], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`leg_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matTitanium);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.bulkheadW * 0.5 - 0.02 * S), L.portY, L.bulkheadZ);
        bulkheadGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Circular Hydraulic Pressure Gauge on Front-Right Bulkhead Flank
    const gaugeBodyGeo = makeLatheProfile([[0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.065 * S], [L.rGauge, 0.072 * S], [0, 0.072 * S]], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('leg_gauge_housing', gaugeBodyGeo, matTitanium));
    gaugeHousing.position.set(-0.30 * S, 1.24 * S, L.bulkheadZ + L.bulkheadD * 0.5 - 0.01 * S);
    bulkheadGroup.add(gaugeHousing);
    gaugeBodyGeo.dispose();

    const matGauge = makeCanvasDecal('mat_leg_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#E0AE42';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.78, Math.PI * 1.85); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('leg_pressure_gauge', gaugeHousing, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], { face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: bulkheadGroup });

    // Asymmetric Hero Focal Accent: Left-Flank Telemetry Mast & Umbilical Box
    const telemBox = makeMesh('leg_telemetry_box', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.16 * S, 0.018 * S, 1, 2.4)), matCarbon);
    telemBox.position.set(L.bulkheadW * 0.5 + 0.055 * S, 1.44 * S, L.bulkheadZ + 0.06 * S);
    bulkheadGroup.add(telemBox);
    const antennaMast = makeMesh('leg_telemetry_mast', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.014 * S, 0.36 * S], [0.024 * S, 0.38 * S], [0, 0.40 * S]], 10), matTitanium);
    antennaMast.position.set(L.bulkheadW * 0.5 + 0.06 * S, 1.54 * S, L.bulkheadZ + 0.06 * S);
    bulkheadGroup.add(antennaMast);

    // 2. Rear Cryo-Hydraulic Turbo-Pump Rotor (rotary_mechanism contract, centered at local [0,0,0], aoAxis: 'radial_z')
    const pumpShroudGeo = makeLatheProfile([[L.rRotor + 0.015 * S, 0], [L.rRotor + 0.065 * S, 0], [L.rRotor + 0.065 * S, 0.14 * S], [L.rRotor + 0.015 * S, 0.14 * S]], 20);
    pumpShroudGeo.rotateX(-Math.PI * 0.5);
    const pumpShroud = markNamedPart(makeMesh('leg_pump_shroud', pumpShroudGeo, matCarbon));
    pumpShroud.position.set(0, 0.96 * S, L.bulkheadZ - L.bulkheadD * 0.5 + 0.02 * S);
    bulkheadGroup.add(pumpShroud);
    pumpShroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, 0.96 * S, L.bulkheadZ - L.bulkheadD * 0.5 - 0.055 * S], {
        role: 'cryo_pump_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const hubGeo = makeLatheProfile([[0, -0.055 * S], [0.065 * S, -0.055 * S], [0.065 * S, 0.045 * S], [0.042 * S, 0.065 * S], [0, 0.065 * S]], 14);
    hubGeo.rotateX(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('leg_pump_hub', hubGeo, matRotor)));
    hubGeo.dispose();

    const bladeGeo = makeRoundedBox(0.044 * S, L.rRotor * 0.88, 0.026 * S, 0.008 * S, 1, 2.4);
    for (let b = 0; b < 6; b++) {
        const ang = (b / 6) * Math.PI * 2;
        const bladeHolder = makeGroup(`leg_pump_blade_holder_${b + 1}`);
        bladeHolder.rotation.z = ang;
        const blade = makeMesh(`leg_pump_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rRotor * 0.50, 0);
        blade.rotation.y = 0.34;
        bladeHolder.add(blade);
        rotorPivot.add(bladeHolder);
    }
    bladeGeo.dispose();

    // 3. Upper & Lower Clevis Brackets on Bulkhead
    const clevisEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.16 * S, 0.18 * S, 0.016 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
        const lowEar = makeMesh(`leg_lower_clevis_${sx > 0 ? 'l' : 'r'}`, clevisEarGeo, matTitanium);
        lowEar.position.set(sx * 0.27 * S, L.lowerHingeY, L.lowerHingeZ - 0.03 * S);
        bulkheadGroup.add(lowEar);

        const upEar = makeMesh(`leg_upper_clevis_${sx > 0 ? 'l' : 'r'}`, clevisEarGeo, matTitanium);
        upEar.position.set(sx * 0.11 * S, L.upperClevisY, L.upperClevisZ - 0.03 * S);
        bulkheadGroup.add(upEar);
    }
    clevisEarGeo.dispose();

    const lowPinGeo = makeLatheProfile([[0, -0.32 * S], [0.036 * S, -0.32 * S], [0.036 * S, 0.32 * S], [0, 0.32 * S]], 12);
    lowPinGeo.rotateZ(Math.PI * 0.5);
    const lowPin = makeMesh('leg_lower_clevis_pin', lowPinGeo, matChrome);
    lowPin.position.set(0, L.lowerHingeY, L.lowerHingeZ);
    bulkheadGroup.add(lowPin);
    lowPinGeo.dispose();

    const upPinGeo = makeLatheProfile([[0, -0.16 * S], [0.032 * S, -0.16 * S], [0.032 * S, 0.16 * S], [0, 0.16 * S]], 12);
    upPinGeo.rotateZ(Math.PI * 0.5);
    const upPin = makeMesh('leg_upper_clevis_pin', upPinGeo, matChrome);
    upPin.position.set(0, L.upperClevisY, L.upperClevisZ);
    bulkheadGroup.add(upPin);
    upPinGeo.dispose();

    // 4. Optional Auxiliary Pressurized N2 Accumulator Tanks & Top Strobe Beacon
    if (L.hasAuxTanks) {
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.72, 0.02 * S], [L.rTank, 0.09 * S],
            [L.rTank, 0.64 * S], [L.rTank * 0.72, 0.71 * S], [0.035 * S, 0.74 * S], [0, 0.75 * S]
        ], 16);
        const bandGeo = makeLatheProfile([[L.rTank * 0.96, 0], [L.rTank * 1.12, 0], [L.rTank * 1.12, 0.045 * S], [L.rTank * 0.96, 0.045 * S]], 16);
        for (const sgn of [-1, 1]) {
            const tx = sgn * (L.bulkheadW * 0.5 + L.rTank * 0.92);
            const tz = L.bulkheadZ - 0.08 * S;
            const tank = markNamedPart(makeMesh(`leg_aux_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matFoil));
            tank.position.set(tx, 0.26 * S, tz);
            bulkheadGroup.add(tank);

            for (const [bIdx, by] of [0.42 * S, 0.78 * S].entries()) {
                const band = makeMesh(`leg_tank_band_${sgn > 0 ? 'l' : 'r'}_${bIdx + 1}`, bandGeo, matCarbon);
                band.position.set(tx, by, tz);
                bulkheadGroup.add(band);
                const strap = makeStrutBetween(`leg_tank_mount_${sgn > 0 ? 'l' : 'r'}_${bIdx + 1}`, [sgn * (L.bulkheadW * 0.46), by + 0.02 * S, tz], [tx, by + 0.02 * S, tz], 0.026 * S, matTitanium, { embed: 0.02 * S, parent: bulkheadGroup });
                void strap;
            }

            const feedPipeGeo = makeTaperedTube([
                [tx, 0.99 * S, tz],
                [tx, 1.14 * S, tz],
                [sgn * (L.bulkheadW * 0.42), 1.14 * S, L.bulkheadZ]
            ], 0.022 * S, 10, 8);
            bulkheadGroup.add(makeMesh(`leg_tank_pipe_${sgn > 0 ? 'l' : 'r'}`, feedPipeGeo, matTitanium));
            feedPipeGeo.dispose();
        }
        tankGeo.dispose();
        bandGeo.dispose();

        const topBeaconBase = makeMesh('leg_top_beacon_base', makeLatheProfile([[0, 0], [0.085 * S, 0], [0.085 * S, 0.045 * S], [0.060 * S, 0.075 * S], [0, 0.075 * S]], 12), matTitanium);
        topBeaconBase.position.set(-0.24 * S, L.bulkheadH - 0.02 * S, L.bulkheadZ);
        const topBeacon = makeMesh('leg_top_beacon_lens', new THREE.SphereGeometry(0.062 * S, 12, 10), matBeacon, false);
        topBeacon.position.set(-0.24 * S, L.bulkheadH + 0.065 * S, L.bulkheadZ);
        bulkheadGroup.add(topBeaconBase, topBeacon);
    }

    // 5. Articulated Primary A-Frame Leg Assembly (Nested Parent -> Child Chain)
    const legHingePivot = markNamedPart(mountPivotAtLocal('leg_hinge_pivot', animGroup, [0, L.lowerHingeY, L.lowerHingeZ], {
        role: 'leg_deploy_hinge', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 18] }, defaultOpenRatio: 1
    }));
    const legHingeOffset = makeOffsetGroup(legHingePivot, 'leg_hinge_offset', { rot: [L.deployPitch, 0, 0] });

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, L.legLen - 0.04 * S, 0.022 * S, 2, smooth));
    const centerSpine = markNamedPart(makeMesh('leg_center_spine', spineGeo, matCarbon));
    centerSpine.position.set(0, 0, L.legLen * 0.5);
    legHingeOffset.add(centerSpine);
    spineGeo.dispose();

    for (const sgn of [-1, 1]) {
        const spar = makeStrutBetween(
            `leg_main_spar_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * 0.22 * S, 0, 0.02 * S],
            [sgn * 0.11 * S, 0, L.legLen - 0.02 * S],
            [0.052 * S, 0.042 * S],
            matCarbon,
            { embed: 0.02 * S, radialSeg: 10, parent: legHingeOffset }
        );
        void spar;
    }

    for (const [cIdx, frac] of [0.24, 0.54, 0.80].entries()) {
        const spanW = (0.44 - frac * 0.20) * S;
        const barGeo = makeRoundedBox(spanW, 0.056 * S, 0.065 * S, 0.012 * S, 1, 2.4);
        const bar = makeMesh(`leg_crossbar_${cIdx + 1}`, barGeo, matTitanium);
        bar.position.set(0, 0, L.legLen * frac);
        legHingeOffset.add(bar);
        barGeo.dispose();
    }

    const lugLocalY = 0.095 * S;
    const lugLocalZ = L.legLen * 0.55;
    const lugEarGeo = makeRoundedBox(0.052 * S, 0.13 * S, 0.14 * S, 0.014 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
        const lugEar = makeMesh(`leg_piston_lug_${sx > 0 ? 'l' : 'r'}`, lugEarGeo, matTitanium);
        lugEar.position.set(sx * 0.095 * S, lugLocalY - 0.02 * S, lugLocalZ);
        legHingeOffset.add(lugEar);
    }
    lugEarGeo.dispose();

    const lugPinGeo = makeLatheProfile([[0, -0.14 * S], [0.028 * S, -0.14 * S], [0.028 * S, 0.14 * S], [0, 0.14 * S]], 10);
    lugPinGeo.rotateZ(Math.PI * 0.5);
    const lugPin = makeMesh('leg_piston_lug_pin', lugPinGeo, matChrome);
    lugPin.position.set(0, lugLocalY, lugLocalZ);
    legHingeOffset.add(lugPin);
    lugPinGeo.dispose();

    if (L.hasHeatShield) {
        const shieldPts = [
            [-0.26 * S, 0.05 * S],
            [-0.14 * S, L.legLen - 0.08 * S],
            [0.14 * S, L.legLen - 0.08 * S],
            [0.26 * S, 0.05 * S]
        ];
        const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.065 * S, 0.016 * S, { axis: 'y', bevelSegments: 2 }));
        const heatShield = markNamedPart(makeMesh('leg_thermal_heat_shield', shieldGeo, matHull));
        heatShield.position.set(0, -0.072 * S, 0);
        legHingeOffset.add(heatShield);
        shieldGeo.dispose();

        const keelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.048 * S, L.legLen * 0.78, 0.014 * S, 1, 2.5));
        const shieldKeel = makeMesh('leg_thermal_keel', keelGeo, matCarbon);
        shieldKeel.position.set(0, -0.112 * S, L.legLen * 0.48);
        legHingeOffset.add(shieldKeel);
        keelGeo.dispose();

        const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bulkheadW * 0.94, 0.14 * S, L.bulkheadD * 0.94, 0.032 * S, 2, smooth));
        const topCowl = makeMesh('leg_bulkhead_aero_cowl', cowlGeo, matHull);
        topCowl.position.set(0, L.bulkheadH + 0.035 * S, L.bulkheadZ);
        bulkheadGroup.add(topCowl);
        cowlGeo.dispose();
    }

    // 6. Coupled Telescoping Hydraulic Actuator (look_at_pair across leg_hinge_pivot)
    const pistonRes = buildTelescopingPiston(
        'leg_hydraulic_actuator',
        animGroup, [0, L.upperClevisY, L.upperClevisZ],
        legHingeOffset, [0, lugLocalY, lugLocalZ],
        [L.rPiston, L.rPiston * 0.64],
        { cylinder: matTitanium, rod: matChrome },
        { embed: 0.025 * S, maxStrokeRatio: 1.65 }
    );
    const pistonCollarGeo = makeLatheProfile([[0, 0], [L.rPiston * 1.28, 0], [L.rPiston * 1.28, 0.08 * S], [0, 0.08 * S]], 14);
    pistonCollarGeo.rotateX(Math.PI * 0.5);
    const pistonCollar = makeMesh('leg_actuator_collar', pistonCollarGeo, matFoil);
    pistonCollar.position.set(0, 0, pistonRes.restLengthMeters * 0.44);
    pistonRes.cylPivot.add(pistonCollar);
    pistonCollarGeo.dispose();

    // 7. Nested Ankle Gimbal & Self-Leveling Crush-Core Footpad (bottom rests strictly at y = 0)
    const anklePivot = markNamedPart(mountPivotAtLocal('ankle_pivot', legHingeOffset, [0, 0, L.legLen], {
        role: 'footpad_gimbal', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-35, 35] }
    }));
    const ankleOffset = makeOffsetGroup(anklePivot, 'ankle_offset', { rot: [-L.deployPitch, 0, 0] });

    const gimbalHub = markNamedPart(makeMesh('leg_ankle_gimbal', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.20 * S, 0.024 * S, 2, 2.4)), matTitanium));
    gimbalHub.position.set(0, 0, 0);
    ankleOffset.add(gimbalHub);

    const footCapGeo = makeLatheProfile([
        [0, -L.footPadH + 0.055 * S],
        [L.rFoot * 0.96, -L.footPadH + 0.055 * S],
        [L.rFoot * 0.92, -L.footPadH + 0.115 * S],
        [L.rFoot * 0.52, -0.025 * S],
        [0, -0.025 * S]
    ], 8);
    const footCap = markNamedPart(makeMesh('leg_footpad_cap', footCapGeo, matHull));
    ankleOffset.add(footCap);
    footCapGeo.dispose();

    const footSoleGeo = makeLatheProfile([
        [0, -L.footPadH],
        [L.rFoot * 1.02, -L.footPadH],
        [L.rFoot * 1.04, -L.footPadH + 0.058 * S],
        [0, -L.footPadH + 0.058 * S]
    ], 8);
    const footSole = markNamedPart(makeMesh('leg_footpad_sole', footSoleGeo, matRubber));
    ankleOffset.add(footSole);
    footSoleGeo.dispose();

    const cleatGeo = makeRoundedBox(0.08 * S, 0.065 * S, 0.14 * S, 0.014 * S, 1, 2.4);
    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        const cleat = makeMesh(`leg_footpad_cleat_${k + 1}`, cleatGeo, matCarbon);
        cleat.position.set(Math.sin(ang) * L.rFoot * 0.88, -L.footPadH + 0.065 * S, Math.cos(ang) * L.rFoot * 0.88);
        cleat.rotation.y = ang;
        ankleOffset.add(cleat);
    }
    cleatGeo.dispose();

    for (const sx of [-1, 1]) {
        const led = makeMesh(`leg_footpad_beacon_${sx > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.028 * S, 10, 8), matBeacon, false);
        led.position.set(sx * L.rFoot * 0.72, -L.footPadH + 0.105 * S, L.rFoot * 0.34);
        ankleOffset.add(led);
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.bulkheadW * 0.5 + 0.13 * S), L.portY, L.bulkheadZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.bulkheadW * 0.5 + 0.13 * S, L.portY, L.bulkheadZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(bulkheadGroup, { name: 'col_bulkhead_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(centerSpine, { name: 'col_leg_strut', type: 'box', parentNode: legHingeOffset, layer: 'mechanism' });
    addAutoCollider(footSole, { name: 'col_footpad_base', type: 'box', parentNode: ankleOffset, layer: 'mechanism' });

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