// Asset: kinetic_propulsion_cannon | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (yaw -> pitch -> recoil + core_pivot)
// Proportions: Grounded 4-outrigger pedestal, 360-deg slewing turret, twin hydraulic pitch pistons, modular coil rails

export const meta = {
    id: 'kinetic_propulsion_cannon',
    name: 'Kinetic Propulsion Cannon',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'pipe_ports', 'recoil_action'],
    sceneTags: ['cannon', 'kinetic', 'railgun', 'turret', 'propulsion', 'space', 'machinery', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_slate', options: ['orbital_slate', 'vanguard_sand', 'hazard_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coilCount: { type: 'number', group: 'proportion', default: 4, min: 2, max: 6, step: 1 },
        hasBlastShield: { type: 'boolean', group: 'structure', default: true },
        hasSensorArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Slate 4-Coil',
            values: { colorway: 'orbital_slate', accentColor: '', coilCount: 4, hasBlastShield: true, hasSensorArray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Coil Emplacement',
            values: { colorway: 'vanguard_sand', accentColor: '', coilCount: 2, hasBlastShield: false, hasSensorArray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 6-Coil Mass Driver',
            values: { colorway: 'hazard_forge', accentColor: '', coilCount: 6, hasBlastShield: true, hasSensorArray: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Charged 5-Coil',
            values: { colorway: 'orbital_slate', accentColor: '#00E5FF', coilCount: 5, hasBlastShield: true, hasSensorArray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Breech Vanguard Array',
            values: { colorway: 'vanguard_sand', accentColor: '#FF9E2C', coilCount: 4, hasBlastShield: false, hasSensorArray: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_capacitor_bank', 'kinetic_ammo_loader', 'plasma_cooling_manifold', 'tactical_radar_array'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, buildTelescopingPiston,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_slate', 'vanguard_sand', 'hazard_forge'], 'orbital_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coilCount = clampInt(options.coilCount, 2, 6, 4);
    const hasBlastShield = options.hasBlastShield !== undefined ? Boolean(options.hasBlastShield) : true;
    const hasSensorArray = options.hasSensorArray !== undefined ? Boolean(options.hasSensorArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coilCount, hasBlastShield, hasSensorArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_slate: { armor: '#4B5768', frame: '#2B313B', steel: '#B8C4D0', brass: '#D4A24C', base: '#252A33', glow: '#00E5FF' },
        vanguard_sand: { armor: '#C4A982', frame: '#3A3E46', steel: '#C2CBD4', brass: '#C98A3A', base: '#2B2D32', glow: '#FF9E2C' },
        hazard_forge: { armor: '#3D444E', frame: '#23272E', steel: '#AAB6C2', brass: '#E09F3E', base: '#1E2229', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const barrelSpan = (0.72 + coilCount * 0.21) * S;
    const L = strictLayout({
        S,
        coilCount,
        hasBlastShield,
        hasSensorArray,
        smooth: roleProfile.smoothness || 2.45,
        baseH: 0.16 * S,
        rPedestal: 0.62 * S,
        collarH: 0.34 * S,
        rCollar: 0.44 * S,
        turretY: 0.50 * S,
        rSlewGear: 0.48 * S,
        turntableH: 0.12 * S,
        trunnionX: 0.31 * S,
        trunnionLocalY: 0.44 * S,
        breechW: 0.44 * S,
        breechH: 0.36 * S,
        breechD: 0.72 * S,
        barrelLen: barrelSpan,
        recoilStroke: 0.22 * S,
        muzzleZ: 0.34 * S + barrelSpan + 0.16 * S,
        portX: 0.52 * S,
        portY: 0.31 * S,
        rCore: 0.15 * S,
        coreLocalY: 0.34 * S,
        coreLocalZ: -0.46 * S,
        pistonX: 0.20 * S,
        pistonBaseY: 0.12 * S,
        pistonBaseZ: 0.24 * S,
        pistonTopLocalY: -0.15 * S,
        pistonTopLocalZ: 0.30 * S,
        rGauge: 0.095 * S,
        rCoil: 0.165 * S
    });

    const matArmor = makeMat('mat_cannon_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.62, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_cannon_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.72, microKind: 'metal'
    });
    const matSteel = makeMat('mat_cannon_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_cannon_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_cannon_slew_gear', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matCoreRotor = makeMat('mat_cannon_core_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matBase = makeMat('mat_cannon_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_cannon_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_cannon_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cannon_armor) matByName.mat_cannon_armor.color.set(p.armor);
        if (matByName.mat_cannon_frame) matByName.mat_cannon_frame.color.set(p.frame);
        if (matByName.mat_cannon_steel) matByName.mat_cannon_steel.color.set(p.steel);
        if (matByName.mat_cannon_slew_gear) matByName.mat_cannon_slew_gear.color.set(p.steel);
        if (matByName.mat_cannon_brass) matByName.mat_cannon_brass.color.set(p.brass);
        if (matByName.mat_cannon_core_rotor) matByName.mat_cannon_core_rotor.color.set(p.brass);
        if (matByName.mat_cannon_base) matByName.mat_cannon_base.color.set(p.base);
        if (matByName.mat_cannon_emissive) {
            matByName.mat_cannon_emissive.color.set(g);
            setDayEmissive(matByName.mat_cannon_emissive, g, 0.35);
            setNightEmissive(matByName.mat_cannon_emissive, g, 1.65);
        }
    });

    // ---- 1. Static Ground Pedestal, Outriggers & Fluid/Power Ports (Strictly below L.turretY) ----
    const pedestalGeo = makeLatheProfile([
        [0, 0], [L.rPedestal, 0], [L.rPedestal, L.baseH * 0.65],
        [L.rPedestal * 0.88, L.baseH], [0, L.baseH]
    ], 16);
    const pedestalMesh = markNamedPart(makeMesh('cannon_pedestal_base', bakeConvexEdgeHighlight(pedestalGeo), matBase));
    animGroup.add(pedestalMesh);
    pedestalGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.08, 0], [L.rCollar * 1.04, L.collarH * 0.18],
        [L.rCollar * 0.94, L.collarH * 0.22], [L.rCollar * 0.94, L.collarH * 0.86],
        [L.rCollar * 1.02, L.collarH], [0, L.collarH]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('cannon_slew_collar', bakeConvexEdgeHighlight(collarGeo), matFrame));
    collarMesh.position.set(0, L.baseH - 0.015 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.13 * S, 0.44 * S, 0.022 * S, 2, L.smooth));
    const padGeo = makeRoundedBox(0.24 * S, 0.07 * S, 0.24 * S, 0.018 * S, 2, L.smooth);
    const boltGeo = makeRoundedBox(0.048 * S, 0.036 * S, 0.048 * S, 0.008 * S, 1, 2.5);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const cx = Math.sin(ang);
        const cz = Math.cos(ang);
        const leg = makeMesh(`cannon_outrigger_${i + 1}`, outriggerGeo, matArmor);
        leg.position.set(cx * 0.66 * S, L.baseH * 0.72, cz * 0.66 * S);
        leg.rotation.y = ang;
        animGroup.add(leg);

        const pad = makeMesh(`cannon_footpad_${i + 1}`, padGeo, matBase);
        pad.position.set(cx * 0.88 * S, 0.035 * S, cz * 0.88 * S);
        pad.rotation.y = ang;
        animGroup.add(pad);

        const bolt = makeMesh(`cannon_anchor_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(cx * 0.88 * S, 0.082 * S, cz * 0.88 * S);
        bolt.rotation.y = ang;
        animGroup.add(bolt);
    }
    outriggerGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.105 * S, 0], [0.105 * S, 0.035 * S], [0.072 * S, 0.035 * S],
        [0.072 * S, 0.14 * S], [0.095 * S, 0.14 * S], [0.095 * S, 0.165 * S], [0, 0.165 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`cannon_pipe_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rCollar * 0.86), L.portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    const serviceBayGeo = makeRecessedPanel(0.32 * S, 0.22 * S, 0.07 * S, 0.028 * S, 0.025 * S, 0.008 * S, { upAxis: '-z' });
    const serviceBay = makeMesh('cannon_base_service_bay', serviceBayGeo, matArmor);
    serviceBay.position.set(0, L.portY, -(L.rCollar * 0.90));
    animGroup.add(serviceBay);
    serviceBayGeo.dispose();

    // ---- 2. 360-Degree Slewing Turret Yaw Pivot ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(20, L.rSlewGear, L.rSlewGear * 0.88, 0.45), 0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }));
    const slewGearMesh = markNamedPart(makeMesh('cannon_slew_ring_gear', slewGearGeo, matSlewGear));
    slewGearMesh.position.set(0, 0.032 * S, 0);
    turretYaw.add(slewGearMesh);
    slewGearGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0], [L.rSlewGear * 0.92, 0], [L.rSlewGear * 0.92, L.turntableH * 0.72],
        [L.rSlewGear * 0.82, L.turntableH], [0, L.turntableH]
    ], 16);
    const deckMesh = markNamedPart(makeMesh('cannon_turntable_deck', bakeConvexEdgeHighlight(deckGeo), matArmor));
    deckMesh.position.set(0, 0.055 * S, 0);
    turretYaw.add(deckMesh);
    deckGeo.dispose();

    const cheekPts = [
        [-0.24 * S, 0], [0.24 * S, 0], [0.16 * S, 0.44 * S],
        [0.06 * S, 0.50 * S], [-0.08 * S, 0.50 * S], [-0.20 * S, 0.40 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.11 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    const capGeo = makeLatheProfile([[0, 0], [0.105 * S, 0], [0.105 * S, 0.042 * S], [0.075 * S, 0.062 * S], [0, 0.062 * S]], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`cannon_trunnion_cheek_${tag}`, cheekGeo, matArmor));
        cheek.position.set(sgn * L.trunnionX, L.turntableH - 0.02 * S, 0);
        turretYaw.add(cheek);

        const cap = makeMesh(`cannon_trunnion_cap_${tag}`, capGeo, matBrass);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.trunnionX + 0.045 * S), L.trunnionLocalY, 0);
        turretYaw.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    const rearCapBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.36 * S, 0.38 * S, 0.036 * S, 2, L.smooth));
    const rearCapBox = markNamedPart(makeMesh('cannon_rear_capacitor', rearCapBoxGeo, matFrame));
    rearCapBox.position.set(0, L.turntableH + 0.17 * S, -0.34 * S);
    turretYaw.add(rearCapBox);
    rearCapBoxGeo.dispose();

    const rearFinGeo = makeRoundedBox(0.42 * S, 0.026 * S, 0.055 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`cannon_rear_cooling_fin_${f + 1}`, rearFinGeo, matSteel);
        fin.position.set(0, L.turntableH + 0.07 * S + f * 0.065 * S, -0.54 * S);
        turretYaw.add(fin);
    }
    rearFinGeo.dispose();

    // Standard Energy Core Node (`core_pivot`) on dorsal rear capacitor bay
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', turretYaw, [0, L.coreLocalY, L.coreLocalZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rCore, L.rCore * 0.74, 0.44), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    corePivot.add(markNamedPart(makeMesh('cannon_kinetic_flywheel', coreCogGeo, matCoreRotor)));
    coreCogGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rCore * 0.56, 0.024 * S, 8, 16);
    corePivot.add(makeMesh('cannon_core_glow_ring', coreRingGeo, matGlow, false));
    coreRingGeo.dispose();

    const coreDomeGeo = makeLatheProfile([
        [0, 0], [L.rCore * 1.12, 0], [L.rCore * 1.10, 0.06 * S], [L.rCore * 0.82, 0.10 * S], [0, 0.11 * S]
    ], 14);
    coreDomeGeo.rotateX(-Math.PI * 0.5);
    const coreDome = makeMesh('cannon_core_glass_shroud', coreDomeGeo, matGlass, false);
    coreDome.position.set(0, L.coreLocalY, L.coreLocalZ - 0.015 * S);
    turretYaw.add(coreDome);
    coreDomeGeo.dispose();

    // Status beacon on right rear shoulder (asymmetric detail)
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.03 * S], [0.038 * S, 0.05 * S], [0, 0.05 * S]], 10);
    const beaconBase = makeMesh('cannon_beacon_base', beaconBaseGeo, matSteel);
    beaconBase.position.set(-0.22 * S, L.turntableH + 0.34 * S, -0.34 * S);
    const beaconDome = makeMesh('cannon_status_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-0.22 * S, L.turntableH + 0.40 * S, -0.34 * S);
    turretYaw.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    if (hasSensorArray) {
        const mast = makeStrutBetween('cannon_sensor_mast', [L.trunnionX + 0.04 * S, L.trunnionLocalY + 0.04 * S, -0.06 * S], [L.trunnionX + 0.11 * S, L.trunnionLocalY + 0.36 * S, -0.10 * S], [0.026 * S, 0.020 * S], matFrame, { parent: turretYaw });
        markNamedPart(mast);
        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.14 * S, 0.22 * S, 0.024 * S, 2, L.smooth));
        const sensorPod = markNamedPart(makeMesh('cannon_targeting_pod', podGeo, matArmor));
        sensorPod.position.set(L.trunnionX + 0.11 * S, L.trunnionLocalY + 0.38 * S, -0.08 * S);
        turretYaw.add(sensorPod);
        podGeo.dispose();

        const lensGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.046 * S, 0.028 * S], [0.036 * S, 0.040 * S], [0, 0.040 * S]], 12);
        lensGeo.rotateX(Math.PI * 0.5);
        const sensorLens = makeMesh('cannon_targeting_lens', lensGeo, matGlow, false);
        sensorLens.position.set(L.trunnionX + 0.11 * S, L.trunnionLocalY + 0.38 * S, 0.025 * S);
        turretYaw.add(sensorLens);
        lensGeo.dispose();
    }

    // ---- 3. Barrel Pitch Pivot & Breech Cradle ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 8] }
    }));

    const breechGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.breechW, L.breechH, L.breechD, 0.036 * S, 2, L.smooth));
    const breechMesh = markNamedPart(makeMesh('cannon_breech_cradle', breechGeo, matArmor));
    breechMesh.position.set(0, 0, 0.04 * S);
    barrelPitch.add(breechMesh);
    breechGeo.dispose();

    const sightRailGeo = makeRoundedBox(0.14 * S, 0.048 * S, 0.56 * S, 0.010 * S, 2, L.smooth);
    const sightRail = makeMesh('cannon_optic_rail_bar', sightRailGeo, matFrame);
    sightRail.position.set(0, L.breechH * 0.5 + 0.018 * S, 0.06 * S);
    barrelPitch.add(sightRail);
    sightRailGeo.dispose();

    // Recessed telemetry bay on left (+X) side of breech
    const telemetryGeo = makeRecessedPanel(0.055 * S, 0.20 * S, 0.34 * S, 0.024 * S, 0.022 * S, 0.007 * S, { upAxis: '+x' });
    const telemetryBay = makeMesh('cannon_side_telemetry_bay', telemetryGeo, matFrame);
    telemetryBay.position.set(L.breechW * 0.5 + 0.018 * S, 0.01 * S, 0.04 * S);
    barrelPitch.add(telemetryBay);
    telemetryGeo.dispose();

    // Circular charge pressure dial on right (-X) side of breech
    const gaugeHousingGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [L.rGauge * 0.88, 0.044 * S], [0, 0.044 * S]], 14);
    gaugeHousingGeo.rotateZ(Math.PI * 0.5);
    const gaugeHousing = makeMesh('cannon_charge_gauge_bezel', gaugeHousingGeo, matBrass);
    gaugeHousing.position.set(-(L.breechW * 0.5 - 0.008 * S), 0.01 * S, 0.08 * S);
    barrelPitch.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_cannon_gauge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.75, Math.PI * 2.05); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('cannon_charge_gauge_face', gaugeHousing, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: barrelPitch
    });

    const matStencil = makeCanvasDecal('mat_cannon_stencil_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1C222D';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E09F3E';
        ctx2d.fillRect(0, 0, w, 26);
        ctx2d.fillRect(0, h - 26, w, 26);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('KINETIC-09', w * 0.5, h * 0.42, w - 36);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('HV MASS DRIVER', w * 0.5, h * 0.68, w - 36);
    }, { width: 512, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.95 });
    mountSurfaceDecal('cannon_breech_stencil', breechMesh, matStencil, [0.30 * S, 0.15 * S], {
        face: '-z', shape: 'rect', surfaceOffset: 0.005 * S, parent: barrelPitch
    });

    // Twin Coupled Hydraulic Elevation Actuators (`look_at_pair`)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `elev_piston_${tag}`,
            turretYaw, [sgn * L.pistonX, L.pistonBaseY, L.pistonBaseZ],
            barrelPitch, [sgn * L.pistonX, L.pistonTopLocalY, L.pistonTopLocalZ],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matSteel },
            { embed: 0.02 * S, maxStrokeRatio: 0.45 }
        );
    }

    if (hasBlastShield) {
        const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.46 * S, 0.055 * S, 0.018 * S, 2, L.smooth));
        const blastShield = markNamedPart(makeMesh('cannon_blast_shield_main', shieldGeo, matArmor));
        blastShield.position.set(0, 0.04 * S, 0.41 * S);
        blastShield.rotation.x = -0.14;
        barrelPitch.add(blastShield);
        shieldGeo.dispose();

        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.36 * S, 0.045 * S, 0.014 * S, 2, L.smooth));
        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`cannon_blast_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matFrame);
            wing.position.set(sgn * 0.38 * S, 0.02 * S, 0.35 * S);
            wing.rotation.set(-0.12, -sgn * 0.42, 0);
            barrelPitch.add(wing);
        }
        wingGeo.dispose();
    }

    // ---- 4. Recoil Slide Pivot, Propulsion Rails, Induction Coils & Muzzle Brake ----
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], slideAxis: [0, 0, -1],
        limitsMeters: { z: [-L.recoilStroke, 0] }
    }));

    const railStartZ = 0.34 * S;
    const railMidZ = railStartZ + L.barrelLen * 0.5;
    const mainRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, L.barrelLen + 0.08 * S, 0.016 * S, 2, L.smooth));
    for (const sgn of [-1, 1]) {
        const rail = markNamedPart(makeMesh(`cannon_propulsion_rail_${sgn > 0 ? 'upper' : 'lower'}`, mainRailGeo, matSteel));
        rail.position.set(0, sgn * 0.095 * S, railMidZ);
        recoilPivot.add(rail);
    }
    mainRailGeo.dispose();

    const guideBarGeo = makeRoundedBox(0.048 * S, 0.056 * S, L.barrelLen * 0.92, 0.010 * S, 2, L.smooth);
    for (const sgn of [-1, 1]) {
        const bar = makeMesh(`cannon_side_guide_${sgn > 0 ? 'l' : 'r'}`, guideBarGeo, matFrame);
        bar.position.set(sgn * 0.115 * S, 0, railMidZ - 0.02 * S);
        recoilPivot.add(bar);
    }
    guideBarGeo.dispose();

    const boreGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.068 * S, L.barrelLen], [0.058 * S, L.barrelLen], [0, L.barrelLen]
    ], 14);
    boreGeo.rotateX(Math.PI * 0.5);
    const boreMesh = makeMesh('cannon_accelerator_bore', boreGeo, matFrame);
    boreMesh.position.set(0, 0, railStartZ);
    recoilPivot.add(boreMesh);
    boreGeo.dispose();

    const glowStripGeo = makeRoundedBox(0.018 * S, 0.026 * S, L.barrelLen * 0.86, 0.005 * S, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const strip = makeMesh(`cannon_plasma_strip_${sgn > 0 ? 'l' : 'r'}`, glowStripGeo, matGlow, false);
        strip.position.set(sgn * 0.072 * S, 0, railMidZ);
        recoilPivot.add(strip);
    }
    glowStripGeo.dispose();

    const coilRingGeo = makeLatheProfile([
        [L.rCoil * 0.72, -0.038 * S], [L.rCoil, -0.038 * S], [L.rCoil * 1.06, -0.018 * S],
        [L.rCoil * 1.06, 0.018 * S], [L.rCoil, 0.038 * S], [L.rCoil * 0.72, 0.038 * S],
        [L.rCoil * 0.72, -0.038 * S]
    ], 14);
    coilRingGeo.rotateX(Math.PI * 0.5);
    const clampGeo = makeRoundedBox(0.045 * S, 0.09 * S, 0.078 * S, 0.010 * S, 1, 2.5);
    const coilStep = (L.barrelLen - 0.24 * S) / Math.max(1, coilCount);
    for (let c = 0; c < coilCount; c++) {
        const cz = railStartZ + 0.16 * S + c * coilStep;
        const coil = makeMesh(`cannon_induction_coil_${c + 1}`, coilRingGeo, matBrass);
        coil.position.set(0, 0, cz);
        recoilPivot.add(coil);
        for (const sgn of [-1, 1]) {
            const clp = makeMesh(`cannon_coil_clamp_${c + 1}_${sgn > 0 ? 'l' : 'r'}`, clampGeo, matArmor);
            clp.position.set(sgn * (L.rCoil * 0.96), 0, cz);
            recoilPivot.add(clp);
        }
    }
    coilRingGeo.dispose();
    clampGeo.dispose();

    // Sculpted Kinetic Muzzle Brake / Collimator
    const muzzleZBase = railStartZ + L.barrelLen;
    const muzzleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.20 * S, 0.026 * S, 2, L.smooth));
    const muzzleMesh = markNamedPart(makeMesh('cannon_muzzle_brake', muzzleGeo, matArmor));
    muzzleMesh.position.set(0, 0, muzzleZBase + 0.06 * S);
    recoilPivot.add(muzzleMesh);
    muzzleGeo.dispose();

    const baffleGeo = makeRoundedBox(0.042 * S, 0.20 * S, 0.14 * S, 0.010 * S, 2, L.smooth);
    for (const sgn of [-1, 1]) {
        const baffle = makeMesh(`cannon_muzzle_baffle_${sgn > 0 ? 'l' : 'r'}`, baffleGeo, matSteel);
        baffle.position.set(sgn * 0.135 * S, 0, muzzleZBase + 0.08 * S);
        recoilPivot.add(baffle);
    }
    baffleGeo.dispose();

    // ---- 5. Standard Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('optic_rail', barrelPitch, [0, L.breechH * 0.5 + 0.045 * S, 0.06 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([pedestalMesh, collarMesh], { name: 'col_cannon_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckMesh, rearCapBox], { name: 'col_cannon_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([breechMesh, muzzleMesh], { name: 'col_cannon_barrel', type: 'box', parentNode: recoilPivot, layer: 'mechanism' });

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