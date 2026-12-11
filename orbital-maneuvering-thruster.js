// Asset: orbital_maneuvering_thruster | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Align: bottom-only
// Gimbaled OMS thruster with 2-axis thrust vectoring, dual pistons, turbopump rotor & RCS pods.

export const meta = {
    id: 'orbital_maneuvering_thruster',
    name: 'Orbital Maneuvering Thruster',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'gimbal_thruster'],
    sceneTags: ['space', 'thruster', 'oms', 'rcs', 'rocket', 'machinery', 'orbital', 'propulsion'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'gold_foil_flight', 'deep_space_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nozzleLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        rcsPodCount: { type: 'number', group: 'structure', default: 2, min: 0, max: 4, step: 2 },
        hasHeatShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White OMS',
            values: { colorway: 'orbital_white', accentColor: '', nozzleLength: 1.0, rcsPodCount: 2, hasHeatShield: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Vernier Core',
            values: { colorway: 'deep_space_slate', accentColor: '', nozzleLength: 0.8, rcsPodCount: 0, hasHeatShield: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Deep-Space OMS',
            values: { colorway: 'gold_foil_flight', accentColor: '', nozzleLength: 1.25, rcsPodCount: 4, hasHeatShield: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Active Ignition Burn',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', nozzleLength: 1.05, rcsPodCount: 2, hasHeatShield: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Exposed Quad-RCS Flight',
            values: { colorway: 'gold_foil_flight', accentColor: '#FF9E2C', nozzleLength: 1.15, rcsPodCount: 4, hasHeatShield: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_docking_ring', 'cryo_propellant_tank', 'deep_space_radar_dish', 'eva_thruster_pack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'gold_foil_flight', 'deep_space_slate'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nozzleLength = clamp(options.nozzleLength, 0.78, 1.28, 1.0);
    const rcsPodCount = clampInt(options.rcsPodCount, 0, 4, 2);
    const hasHeatShield = options.hasHeatShield !== undefined ? Boolean(options.hasHeatShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, nozzleLength, rcsPodCount, hasHeatShield, nightMode, scale: S });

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
        orbital_white: {
            hull: '#E4EAF0',
            frame: '#343C48',
            nozzle: '#8C98A6',
            foil: '#D4A24C',
            base: '#232830',
            glow: '#00E5FF'
        },
        gold_foil_flight: {
            hull: '#CFD8E2',
            frame: '#2B323D',
            nozzle: '#9AA4B0',
            foil: '#E0AA3E',
            base: '#20242C',
            glow: '#FF9E2C'
        },
        deep_space_slate: {
            hull: '#4B5565',
            frame: '#262C36',
            nozzle: '#A6B4C4',
            foil: '#C48A3B',
            base: '#1C2027',
            glow: '#38BDF8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        nozzleLength,
        rcsPodCount,
        hasHeatShield,
        baseW: 1.44 * S,
        baseH: 0.16 * S,
        baseD: 1.24 * S,
        baseZ: -0.10 * S,
        housingW: 0.92 * S,
        housingH: 0.78 * S,
        housingD: 0.72 * S,
        housingY: 0.53 * S,
        housingZ: -0.22 * S,
        gimbalY: 0.58 * S,
        gimbalZ: 0.22 * S,
        nozzleLen: 0.68 * S * nozzleLength,
        rNozzleThroat: 0.125 * S,
        rNozzleExit: 0.295 * S * (0.90 + 0.14 * nozzleLength),
        rRotor: 0.23 * S,
        rotorZ: -0.60 * S,
        rTank: 0.145 * S,
        rHelium: 0.125 * S,
        rGauge: 0.105 * S,
        portX: 0.46 * S,
        portY: 0.46 * S,
        portZ: -0.34 * S,
        actBaseX: 0.37 * S,
        actBaseY: 0.71 * S,
        actBaseZ: 0.10 * S,
        actTipX: 0.235 * S,
        actTipY: 0.105 * S,
        actTipZ: 0.28 * S * nozzleLength
    });

    const smooth = roleProfile.smoothness || 2.35;
    const matHull = makeMat('mat_oms_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.12, hdrMetalness: 0.22, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_oms_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.82, microKind: 'carbon_weave'
    });
    const matNozzle = makeMat('mat_oms_nozzle', 'metal_hardware', {
        color: pal.nozzle, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_oms_chrome', 'metal_hardware', {
        color: '#DCE4EE', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matFoil = makeMat('mat_oms_foil', 'cloth_accent', {
        color: pal.foil, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'cloth_fold'
    });
    const matRotor = makeMat('mat_oms_rotor', 'metal_hardware', {
        color: pal.foil, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_oms_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matGlass = makeMat('mat_oms_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.40, depthWrite: false
    });
    const matGlow = makeMat('mat_oms_plasma', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oms_hull) matByName.mat_oms_hull.color.set(p.hull);
        if (matByName.mat_oms_frame) matByName.mat_oms_frame.color.set(p.frame);
        if (matByName.mat_oms_nozzle) matByName.mat_oms_nozzle.color.set(p.nozzle);
        if (matByName.mat_oms_foil) matByName.mat_oms_foil.color.set(p.foil);
        if (matByName.mat_oms_rotor) matByName.mat_oms_rotor.color.set(p.foil);
        if (matByName.mat_oms_base) matByName.mat_oms_base.color.set(p.base);
        if (matByName.mat_oms_plasma) {
            matByName.mat_oms_plasma.color.set(g);
            setDayEmissive(matByName.mat_oms_plasma, g, 0.32);
            setNightEmissive(matByName.mat_oms_plasma, g, 1.65);
        }
    });

    // 1. Structural Docking Plinth & Corner Clamps
    const baseSlab = markNamedPart(makeMesh(
        'oms_docking_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.03 * S, 2, smooth)),
        matBase
    ));
    baseSlab.position.set(0, L.baseH * 0.5, L.baseZ);
    animGroup.add(baseSlab);

    const deckPlate = makeMesh(
        'oms_plinth_deck_plate',
        makeRoundedBox(L.baseW * 0.88, 0.03 * S, L.baseD * 0.86, 0.012 * S, 1, 2.5),
        matFrame
    );
    deckPlate.position.set(0, L.baseH + 0.008 * S, L.baseZ);
    animGroup.add(deckPlate);

    const clampGeo = makeRoundedBox(0.16 * S, 0.075 * S, 0.16 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.028 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], lodSeg(8, 6));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cx = sx * (L.baseW * 0.42);
            const cz = L.baseZ + sz * (L.baseD * 0.40);
            const clampPad = makeMesh(`oms_dock_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matFrame);
            clampPad.position.set(cx, L.baseH + 0.024 * S, cz);
            const bolt = makeMesh(`oms_dock_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(cx, L.baseH + 0.056 * S, cz);
            animGroup.add(clampPad, bolt);
        }
    }
    clampGeo.dispose();
    boltGeo.dispose();

    // 2. Main Bulkhead Housing & Thrust Collar
    const housing = markNamedPart(makeMesh(
        'oms_bulkhead_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.05 * S, 2, smooth)),
        matHull
    ));
    housing.position.set(0, L.housingY, L.housingZ);
    animGroup.add(housing);

    const bulkheadBand = makeMesh(
        'oms_bulkhead_waist_band',
        makeRoundedBox(L.housingW + 0.035 * S, 0.14 * S, L.housingD + 0.035 * S, 0.022 * S, 2, 2.4),
        matFrame
    );
    bulkheadBand.position.set(0, L.baseH + 0.13 * S, L.housingZ);
    animGroup.add(bulkheadBand);

    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.31 * S, 0],
        [0.31 * S, 0.045 * S],
        [0.255 * S, 0.07 * S],
        [0.245 * S, 0.14 * S],
        [0.21 * S, 0.155 * S],
        [0, 0.155 * S]
    ], lodSeg(22, 12));
    collarGeo.rotateX(Math.PI * 0.5);
    const thrustCollar = markNamedPart(makeMesh('oms_thrust_collar', bakeConvexEdgeHighlight(collarGeo), matFrame));
    thrustCollar.position.set(0, L.gimbalY, L.housingZ + L.housingD * 0.5 - 0.04 * S);
    animGroup.add(thrustCollar);

    // 3. Gimbal Assembly (turret_yaw_pivot -> barrel_pitch_pivot -> Bell Nozzle & Core)
    const gimbalYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.gimbalY, L.gimbalZ], {
        role: 'gimbal_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-24, 24] }
    }));

    const yokeRingGeo = new THREE.TorusGeometry(0.205 * S, 0.026 * S, 10, lodSeg(20, 12));
    const yokeRing = markNamedPart(makeMesh('oms_gimbal_yoke_ring', yokeRingGeo, matFoil));
    gimbalYawPivot.add(yokeRing);

    const trunnionPinGeo = makeLatheProfile([
        [0, -0.045 * S], [0.034 * S, -0.045 * S], [0.034 * S, 0.045 * S], [0, 0.045 * S]
    ], lodSeg(10, 8));
    for (const sy of [-1, 1]) {
        const pin = makeMesh(`oms_gimbal_yaw_pin_${sy > 0 ? 'top' : 'bot'}`, trunnionPinGeo, matChrome);
        pin.position.set(0, sy * 0.21 * S, 0);
        gimbalYawPivot.add(pin);
    }
    trunnionPinGeo.dispose();

    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', gimbalYawPivot, [0, 0, 0], {
        role: 'gimbal_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-22, 22] }
    }));

    const pitchPinGeo = makeLatheProfile([
        [0, -0.045 * S], [0.032 * S, -0.045 * S], [0.032 * S, 0.045 * S], [0, 0.045 * S]
    ], lodSeg(10, 8));
    pitchPinGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const pin = makeMesh(`oms_gimbal_pitch_pin_${sx > 0 ? 'l' : 'r'}`, pitchPinGeo, matChrome);
        pin.position.set(sx * 0.195 * S, 0, 0);
        barrelPitchPivot.add(pin);
    }
    pitchPinGeo.dispose();

    // Watertight Double-Walled De Laval Bell Nozzle (+Z axis)
    const rT = L.rNozzleThroat;
    const rE = L.rNozzleExit;
    const nLen = L.nozzleLen;
    const wallT = 0.024 * S;
    const nozzleGeo = makeLatheProfile([
        [0, -0.06 * S],
        [rT * 1.48, -0.06 * S],
        [rT * 1.42, 0.02 * S],
        [rT * 1.12, 0.09 * S],
        [rT * 1.38, nLen * 0.30],
        [rT + (rE - rT) * 0.62, nLen * 0.56],
        [rT + (rE - rT) * 0.88, nLen * 0.80],
        [rE, nLen],
        [rE - wallT, nLen],
        [rT + (rE - rT) * 0.82 - wallT, nLen * 0.78],
        [rT + (rE - rT) * 0.52 - wallT, nLen * 0.50],
        [rT * 0.86, 0.11 * S],
        [0, 0.08 * S]
    ], lodSeg(28, 16));
    nozzleGeo.rotateX(Math.PI * 0.5);
    const bellNozzle = markNamedPart(makeMesh('oms_bell_nozzle', bakeConvexEdgeHighlight(nozzleGeo), matNozzle));
    barrelPitchPivot.add(bellNozzle);

    // Regenerative Cooling Manifold Rings around Nozzle
    const ringStations = [
        { z: nLen * 0.28, r: rT * 1.41, tube: 0.018 * S, mat: matFoil },
        { z: nLen * 0.56, r: rT + (rE - rT) * 0.64, tube: 0.017 * S, mat: matFrame },
        { z: nLen * 0.82, r: rT + (rE - rT) * 0.90, tube: 0.016 * S, mat: matFoil }
    ];
    for (let i = 0; i < ringStations.length; i++) {
        const st = ringStations[i];
        const rGeo = new THREE.TorusGeometry(st.r, st.tube, 8, lodSeg(24, 14));
        const rMesh = makeMesh(`oms_nozzle_cooling_ring_${i + 1}`, rGeo, st.mat);
        rMesh.position.set(0, 0, st.z);
        barrelPitchPivot.add(rMesh);
    }

    // Combustion Throat Core Pivot (Standard Energy Core Node)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitchPivot, [0, 0, 0.105 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const injectorGeo = makeLatheProfile([
        [0, -0.015 * S], [rT * 0.82, -0.015 * S], [rT * 0.74, 0.025 * S], [0, 0.032 * S]
    ], lodSeg(16, 10));
    injectorGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('oms_throat_plasma_core', injectorGeo, matGlow, false));

    // 4. Dual Telescoping Gimbal Actuators (look_at_pair, zero static struts across joints)
    const clevisGeo = makeRoundedBox(0.075 * S, 0.075 * S, 0.08 * S, 0.012 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const baseClevis = makeMesh(`oms_actuator_base_clevis_${tag}`, clevisGeo, matFrame);
        baseClevis.position.set(sx * L.actBaseX, L.actBaseY, L.actBaseZ);
        animGroup.add(baseClevis);

        const tipClevis = makeMesh(`oms_actuator_tip_clevis_${tag}`, clevisGeo, matFrame);
        tipClevis.position.set(sx * L.actTipX, L.actTipY, L.actTipZ);
        barrelPitchPivot.add(tipClevis);

        buildTelescopingPiston(
            `gimbal_piston_${tag}`,
            animGroup,
            [sx * L.actBaseX, L.actBaseY, L.actBaseZ],
            barrelPitchPivot,
            [sx * L.actTipX, L.actTipY, L.actTipZ],
            [0.034 * S, 0.019 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.018 * S, maxStrokeRatio: 0.45 }
        );
    }
    clevisGeo.dispose();

    // 5. Rear Turbopump Impeller Shroud & Spinning Rotor (back_34 hero detail)
    const shroudGeo = makeLatheProfile([
        [0, 0],
        [L.rRotor + 0.06 * S, 0],
        [L.rRotor + 0.06 * S, 0.11 * S],
        [L.rRotor + 0.025 * S, 0.125 * S],
        [L.rRotor + 0.018 * S, 0.03 * S],
        [0, 0.03 * S]
    ], lodSeg(20, 12));
    shroudGeo.rotateX(-Math.PI * 0.5);
    const pumpShroud = markNamedPart(makeMesh('oms_turbopump_shroud', bakeConvexEdgeHighlight(shroudGeo), matFrame));
    pumpShroud.position.set(0, L.gimbalY, L.housingZ - L.housingD * 0.5 + 0.03 * S);
    animGroup.add(pumpShroud);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.gimbalY, L.rotorZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spinnerGeo = makeLatheProfile([
        [0, -0.04 * S], [0.08 * S, -0.04 * S], [0.072 * S, 0.03 * S], [0.025 * S, 0.075 * S], [0, 0.085 * S]
    ], lodSeg(14, 10));
    spinnerGeo.rotateX(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('oms_turbopump_hub', spinnerGeo, matChrome));

    const bladeGeo = makeRoundedBox(0.055 * S, L.rRotor * 0.78, 0.022 * S, 0.006 * S, 1, 2.5);
    const bladeCount = 6;
    for (let b = 0; b < bladeCount; b++) {
        const ang = (b / bladeCount) * Math.PI * 2;
        const bladeHold = makeGroup(`oms_rotor_blade_hold_${b + 1}`);
        bladeHold.rotation.z = ang;
        const blade = makeMesh(`oms_turbopump_blade_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(0, L.rRotor * 0.46, 0);
        blade.rotation.y = 0.38;
        bladeHold.add(blade);
        rotorPivot.add(bladeHold);
    }
    bladeGeo.dispose();

    // 6. Side Propellant Intake Flanges (port_a & port_b) & Curved Feed Conduits
    const portFlangeGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S], [0.095 * S, 0.04 * S], [0.095 * S, 0.14 * S], [0.125 * S, 0.145 * S], [0.125 * S, 0.175 * S], [0, 0.175 * S]
    ], lodSeg(16, 10));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const portMesh = markNamedPart(makeMesh(`oms_propellant_port_${tag}`, portFlangeGeo, matFrame));
        portMesh.rotation.z = -sx * Math.PI * 0.5;
        portMesh.position.set(sx * (L.portX - 0.03 * S), L.portY, L.portZ);
        animGroup.add(portMesh);

        const pipeGeo = makeTaperedTube([
            [sx * (L.portX + 0.06 * S), L.portY + 0.03 * S, L.portZ],
            [sx * (L.portX + 0.10 * S), L.portY + 0.24 * S, L.portZ + 0.10 * S],
            [sx * 0.36 * S, L.housingY + 0.34 * S, L.housingZ + 0.06 * S],
            [sx * 0.24 * S, L.housingY + 0.32 * S, L.housingZ + 0.18 * S]
        ], 0.032 * S, lodSeg(14, 8), lodSeg(10, 6), { capEnds: true });
        animGroup.add(makeMesh(`oms_feed_conduit_${tag}`, pipeGeo, matChrome));
    }
    portFlangeGeo.dispose();

    // 7. Macro Asymmetry: Left Avionics Telemetry Box (+X) & Right Helium Pressurant Tank + Gauge (-X)
    const avionicsBox = markNamedPart(makeMesh(
        'oms_avionics_telemetry_box',
        makeRecessedPanel(0.14 * S, 0.36 * S, 0.40 * S, 0.032 * S, 0.035 * S, 0.014 * S, { upAxis: '+x' }),
        matFrame
    ));
    avionicsBox.position.set(L.housingW * 0.5 + 0.045 * S, L.housingY + 0.06 * S, L.housingZ + 0.08 * S);
    animGroup.add(avionicsBox);

    const matTelemetry = makeCanvasDecal('mat_oms_telemetry_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0B131E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('OMS-04 TVC', 26, 52, w - 52);
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.fillRect(26, 74, w - 52, 8);
        for (let b = 0; b < 5; b++) {
            const barH = 36 + ((b * 23) % 72);
            ctx2d.fillStyle = b === 4 ? '#FF9E2C' : glowHex;
            ctx2d.fillRect(28 + b * 40, h - 32 - barH, 26, barH);
        }
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('oms_telemetry_screen', avionicsBox, matTelemetry, [0.30 * S, 0.26 * S], {
        face: '+x', insideRecess: true, recessDepth: 0.035 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const screenGlass = makeMesh('oms_telemetry_glass', makeRoundedBox(0.014 * S, 0.28 * S, 0.32 * S, 0.004 * S, 1, 2.5), matGlass, false);
    screenGlass.position.set(L.housingW * 0.5 + 0.11 * S, L.housingY + 0.06 * S, L.housingZ + 0.08 * S);
    animGroup.add(screenGlass);

    // Right-Side Pressurant Helium Tank + Circular Pressure Gauge
    const heliumGeo = makeLatheProfile([
        [0, -0.22 * S], [0.06 * S, -0.205 * S], [L.rHelium, -0.14 * S],
        [L.rHelium, 0.14 * S], [0.06 * S, 0.205 * S], [0, 0.22 * S]
    ], lodSeg(16, 10));
    const heliumTank = markNamedPart(makeMesh('oms_pressurant_tank', heliumGeo, matFoil));
    heliumTank.position.set(-L.housingW * 0.5 - 0.14 * S, L.housingY + 0.08 * S, L.housingZ - 0.14 * S);
    animGroup.add(heliumTank);

    for (const by of [-0.09 * S, 0.09 * S]) {
        makeStrutBetween(
            `oms_helium_bracket_${by > 0 ? 'top' : 'bot'}`,
            [-L.housingW * 0.5 + 0.02 * S, L.housingY + 0.08 * S + by, L.housingZ - 0.14 * S],
            [-L.housingW * 0.5 - 0.14 * S, L.housingY + 0.08 * S + by, L.housingZ - 0.14 * S],
            0.024 * S, matFrame, { parent: animGroup }
        );
    }

    const gaugePodGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.06 * S], [L.rGauge * 0.92, 0.072 * S], [0, 0.072 * S]
    ], lodSeg(18, 12));
    gaugePodGeo.rotateZ(Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('oms_pressure_gauge_pod', gaugePodGeo, matFrame));
    gaugePod.position.set(-L.housingW * 0.5 + 0.02 * S, L.housingY + 0.12 * S, L.housingZ + 0.16 * S);
    animGroup.add(gaugePod);

    const matGauge = makeCanvasDecal('mat_oms_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EE';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.9);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('oms_pressure_gauge_dial', gaugePod, matGauge, [L.rGauge * 1.65, L.rGauge * 1.65], {
        face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 8. Dorsal Propellant Accumulator Tanks, Stencil Plate & Status Beacon (top_down polish)
    const topDeckY = L.housingY + L.housingH * 0.5;
    const dorsalTankGeo = makeLatheProfile([
        [0, -0.30 * S], [0.075 * S, -0.285 * S], [L.rTank, -0.21 * S],
        [L.rTank, 0.21 * S], [0.075 * S, 0.285 * S], [0, 0.30 * S]
    ], lodSeg(18, 12));
    dorsalTankGeo.rotateX(Math.PI * 0.5);
    const strapGeo = new THREE.TorusGeometry(L.rTank + 0.009 * S, 0.012 * S, 8, lodSeg(18, 10));
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const tank = markNamedPart(makeMesh(`oms_dorsal_tank_${tag}`, dorsalTankGeo, matHull));
        tank.position.set(sx * 0.23 * S, topDeckY + L.rTank * 0.82, L.housingZ - 0.04 * S);
        animGroup.add(tank);
        for (const sz of [-0.13 * S, 0.13 * S]) {
            const strap = makeMesh(`oms_tank_strap_${tag}_${sz > 0 ? 'f' : 'b'}`, strapGeo, matFoil);
            strap.position.set(sx * 0.23 * S, topDeckY + L.rTank * 0.82, L.housingZ - 0.04 * S + sz);
            animGroup.add(strap);
        }
    }
    dorsalTankGeo.dispose();
    strapGeo.dispose();

    const matStencil = makeCanvasDecal('mat_oms_dorsal_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#252B36';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillRect(0, 0, w, 18);
        ctx2d.fillRect(0, h - 18, w, 18);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('OMS-04 THRUST', 18, 76, w - 36);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('oms_dorsal_stencil', housing, matStencil, [0.42 * S, 0.16 * S], {
        face: '+y', offsetUV: [0, -0.24 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    const beaconMast = makeMesh('oms_beacon_mast', makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.045 * S, 0.09 * S], [0.032 * S, 0.13 * S], [0, 0.13 * S]
    ], lodSeg(10, 8)), matFrame);
    beaconMast.position.set(0.36 * S, topDeckY - 0.02 * S, L.housingZ - 0.26 * S);
    const beaconBulb = makeMesh('oms_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    beaconBulb.position.set(0.36 * S, topDeckY + 0.135 * S, L.housingZ - 0.26 * S);
    animGroup.add(beaconMast, beaconBulb);

    // 9. Conditional Structure A: Thermal Heat-Shield Collar & Protective Bumper Cage
    if (L.hasHeatShield) {
        const shieldArcGeo = makeRoundedBox(0.34 * S, 0.065 * S, 0.14 * S, 0.016 * S, 1, 2.4);
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
            const sh = makeMesh(`oms_thermal_baffle_${i + 1}`, shieldArcGeo, matFoil);
            sh.position.set(Math.cos(ang) * 0.38 * S, L.gimbalY + Math.sin(ang) * 0.34 * S, 0.18 * S);
            sh.rotation.z = ang + Math.PI * 0.5;
            animGroup.add(sh);
            makeStrutBetween(
                `oms_baffle_strut_${i + 1}`,
                [Math.cos(ang) * 0.24 * S, L.gimbalY + Math.sin(ang) * 0.24 * S, 0.10 * S],
                [Math.cos(ang) * 0.36 * S, L.gimbalY + Math.sin(ang) * 0.32 * S, 0.18 * S],
                0.018 * S, matFrame, { parent: animGroup }
            );
        }
        shieldArcGeo.dispose();

        for (const sx of [-1, 1]) {
            const railGeo = makeTaperedTube([
                [sx * 0.44 * S, L.baseH + 0.04 * S, 0.32 * S],
                [sx * 0.54 * S, L.baseH + 0.22 * S, 0.34 * S],
                [sx * 0.54 * S, L.baseH + 0.68 * S, 0.20 * S],
                [sx * 0.42 * S, L.baseH + 0.78 * S, -0.02 * S]
            ], 0.020 * S, lodSeg(14, 8), lodSeg(8, 6), { capEnds: true });
            animGroup.add(makeMesh(`oms_bumper_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matChrome));
        }
    }

    // 10. Conditional Structure B: Auxiliary RCS Vernier Thruster Pods (0 / 2 / 4)
    if (L.rcsPodCount > 0) {
        const podAngles = L.rcsPodCount === 2
            ? [0, Math.PI]
            : [Math.PI * 0.2, Math.PI * 0.8, -Math.PI * 0.2, -Math.PI * 0.8];
        const vernierGeo = makeLatheProfile([
            [0, -0.04 * S], [0.045 * S, -0.04 * S], [0.036 * S, 0.02 * S], [0.068 * S, 0.12 * S], [0.056 * S, 0.12 * S], [0.028 * S, 0.03 * S], [0, 0.02 * S]
        ], lodSeg(12, 8));
        vernierGeo.rotateX(Math.PI * 0.5);
        const podBodyGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.16 * S, 0.02 * S, 1, 2.4);

        for (let i = 0; i < podAngles.length; i++) {
            const ang = podAngles[i];
            const px = Math.cos(ang) * 0.56 * S;
            const py = L.gimbalY + Math.sin(ang) * 0.36 * S;
            const pz = 0.06 * S;

            makeStrutBetween(
                `oms_rcs_pylon_${i + 1}`,
                [Math.cos(ang) * 0.36 * S, L.gimbalY + Math.sin(ang) * 0.24 * S, -0.04 * S],
                [px, py, pz],
                0.026 * S, matFrame, { parent: animGroup }
            );
            const pod = markNamedPart(makeMesh(`oms_rcs_pod_${i + 1}`, podBodyGeo, matHull));
            pod.position.set(px, py, pz);
            const vernier = makeMesh(`oms_rcs_vernier_${i + 1}`, vernierGeo, matNozzle);
            vernier.position.set(px, py, pz + 0.08 * S);
            animGroup.add(pod, vernier);
        }
        vernierGeo.dispose();
        podBodyGeo.dispose();
    }

    // 11. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portX - 0.145 * S, L.portY, L.portZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX + 0.145 * S, L.portY, L.portZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', barrelPitchPivot, [0, 0, L.nozzleLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_thruster'] });

    addAutoCollider([baseSlab, housing], { name: 'col_oms_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(barrelPitchPivot, { name: 'col_oms_nozzle', type: 'capsule', axis: 'z', parentNode: barrelPitchPivot, layer: 'mechanism' });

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