// Asset: rusty_chain_hoist | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'rusty_chain_hoist',
    name: 'Rusty Chain Hoist',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'load_lifting'],
    sceneTags: ['hoist', 'chain', 'pulley', 'rusty', 'factory', 'machinery', 'industrial', 'winch'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oxidized_rust', options: ['oxidized_rust', 'weathered_hazard', 'salvage_iron'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 8, max: 16, step: 2 },
        chainLinks: { type: 'number', group: 'proportion', default: 9, min: 6, max: 12, step: 1 },
        hasTrolleyClamp: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oxidized Trolley Hoist', values: { colorway: 'oxidized_rust', accentColor: '', teethCount: 12, chainLinks: 9, hasTrolleyClamp: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Hook Block', values: { colorway: 'salvage_iron', accentColor: '', teethCount: 8, chainLinks: 6, hasTrolleyClamp: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 2-Ton Rig', values: { colorway: 'weathered_hazard', accentColor: '', teethCount: 16, chainLinks: 12, hasTrolleyClamp: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Hoist', values: { colorway: 'oxidized_rust', accentColor: '#FF9E2C', teethCount: 12, chainLinks: 10, hasTrolleyClamp: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Weathered Hazard Hook', values: { colorway: 'weathered_hazard', accentColor: '#00E5FF', teethCount: 14, chainLinks: 8, hasTrolleyClamp: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rusty_gantry_crane', 'industrial_chain_winch', 'weathered_cargo_crate', 'factory_steel_ibeam'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oxidized_rust', 'weathered_hazard', 'salvage_iron'], 'oxidized_rust');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 8, 16, 12);
    const chainLinks = clampInt(options.chainLinks, 6, 12, 9);
    const hasTrolleyClamp = options.hasTrolleyClamp !== undefined ? Boolean(options.hasTrolleyClamp) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, chainLinks, hasTrolleyClamp, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oxidized_rust: { body: '#8C4327', iron: '#3A3634', steel: '#A8B2BC', brass: '#C68F3C', rubber: '#282625', glow: '#FF9E2C' },
        weathered_hazard: { body: '#B57B24', iron: '#34383E', steel: '#B4BEC8', brass: '#D4A24C', rubber: '#25282C', glow: '#FF5A2C' },
        salvage_iron: { body: '#5A4A42', iron: '#2F3339', steel: '#9AA6B2', brass: '#B68A45', rubber: '#222428', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.oxidized_rust;
    const glowHex = resolveHex(accentColor, pal.glow);

    const linkStepVal = 0.068 * S;
    const hookSwivelYVal = 0.23 * S;
    const lowerBlockYVal = hookSwivelYVal + 0.11 * S;
    const chainBotYVal = lowerBlockYVal + 0.07 * S;
    const chainTopYVal = chainBotYVal + (chainLinks - 1) * linkStepVal;
    const axleYVal = chainTopYVal + 0.16 * S;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.35,
        teethCount,
        chainLinks,
        hasTrolleyClamp,
        linkStep: linkStepVal,
        hookSwivelY: hookSwivelYVal,
        lowerBlockY: lowerBlockYVal,
        chainBotY: chainBotYVal,
        chainTopY: chainTopYVal,
        axleY: axleYVal,
        rDrum: 0.205 * S,
        rGear: 0.162 * S,
        rWheel: 0.172 * S,
        rRoller: 0.056 * S,
        rGauge: 0.068 * S,
        rBeacon: 0.046 * S,
        bodyW: 0.44 * S,
        bodyH: 0.46 * S,
        plateZ: 0.115 * S,
        topYokeY: axleYVal + 0.28 * S
    });

    const matRustBody = makeMat('mat_hoist_rust_body', 'primary_surface', {
        color: pal.body, roughness: 0.84, metalness: 0.08, hdrMetalness: 0.28,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matCastIron = makeMat('mat_hoist_cast_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.78,
        microKind: 'metal', weathering: 'subtle'
    });
    const matIronRadialZ = makeMat('mat_hoist_iron_radial_z', 'secondary_trim', {
        color: pal.iron, roughness: 0.54, metalness: 0.46, hdrMetalness: 0.80,
        aoAxis: 'radial_z', weathering: 'subtle'
    });
    const matGearSteel = makeMat('mat_hoist_gear_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_z'
    });
    const matSteelStatic = makeMat('mat_hoist_steel_static', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrassTrim = makeMat('mat_hoist_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
    });
    const matBrassRadialZ = makeMat('mat_hoist_brass_radial_z', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_hoist_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.90, metalness: 0.02, microKind: 'rubber'
    });
    const matBeaconGlass = makeMat('mat_hoist_beacon_glass', 'glass_clear', {
        color: '#DCECF5', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_hoist_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oxidized_rust;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hoist_rust_body) matByName.mat_hoist_rust_body.color.set(p.body);
        if (matByName.mat_hoist_cast_iron) matByName.mat_hoist_cast_iron.color.set(p.iron);
        if (matByName.mat_hoist_iron_radial_z) matByName.mat_hoist_iron_radial_z.color.set(p.iron);
        if (matByName.mat_hoist_gear_steel) matByName.mat_hoist_gear_steel.color.set(p.steel);
        if (matByName.mat_hoist_steel_static) matByName.mat_hoist_steel_static.color.set(p.steel);
        if (matByName.mat_hoist_brass_trim) matByName.mat_hoist_brass_trim.color.set(p.brass);
        if (matByName.mat_hoist_brass_radial_z) matByName.mat_hoist_brass_radial_z.color.set(p.brass);
        if (matByName.mat_hoist_beacon_glow) {
            matByName.mat_hoist_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_hoist_beacon_glow, g, 0.28);
            setNightEmissive(matByName.mat_hoist_beacon_glow, g, 1.55);
        }
    });

    // ---- 1. Main Hoist Housing & Cast-Iron Drum ----
    const housingGroup = animGroup;
    const drumGeo = makeLatheProfile([
        [0, -0.145 * S], [L.rDrum * 0.88, -0.145 * S], [L.rDrum, -0.115 * S],
        [L.rDrum, 0.115 * S], [L.rDrum * 0.88, 0.145 * S], [0, 0.145 * S]
    ], 18);
    drumGeo.rotateX(Math.PI * 0.5);
    const drumMesh = markNamedPart(makeMesh('hoist_drum_core', bakeConvexEdgeHighlight(drumGeo), matRustBody));
    drumMesh.position.set(0, L.axleY, 0);
    housingGroup.add(drumMesh);
    drumGeo.dispose();

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, 0.044 * S, 0.024 * S, 2, L.smooth));
    const frontPlate = markNamedPart(makeMesh('hoist_front_plate', plateGeo, matRustBody));
    frontPlate.position.set(0, L.axleY + 0.02 * S, L.plateZ);
    const rearPlate = markNamedPart(makeMesh('hoist_rear_plate', plateGeo, matRustBody));
    rearPlate.position.set(0, L.axleY + 0.02 * S, -L.plateZ);
    housingGroup.add(frontPlate, rearPlate);
    plateGeo.dispose();

    // Upper front nameplate header & rear stencil shroud (unobstructed above gears)
    const crownHeader = markNamedPart(makeMesh('hoist_front_header', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.115 * S, 0.07 * S, 0.014 * S, 2, L.smooth)), matCastIron));
    crownHeader.position.set(0, L.axleY + 0.215 * S, L.plateZ + 0.024 * S);
    housingGroup.add(crownHeader);

    const rearShroud = markNamedPart(makeMesh('hoist_rear_shroud', bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.125 * S, 0.095 * S, 0.016 * S, 2, L.smooth)), matRustBody));
    rearShroud.position.set(0, L.axleY + 0.21 * S, -L.plateZ - 0.036 * S);
    housingGroup.add(rearShroud);

    // Bottom load-chain entry chute collar
    const chuteMesh = markNamedPart(makeMesh('hoist_chain_chute', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.095 * S, 0.13 * S, 0.016 * S, 2, L.smooth)), matCastIron));
    chuteMesh.position.set(0, L.axleY - 0.195 * S, 0);
    housingGroup.add(chuteMesh);

    // 4 heavy horizontal tie-rods & brass hex nuts bridging front & rear plates
    const nutGeo = makeLatheProfile([[0, -0.014 * S], [0.022 * S, -0.014 * S], [0.022 * S, 0.014 * S], [0, 0.014 * S]], 6);
    nutGeo.rotateX(Math.PI * 0.5);
    const tieCoords = [
        [-0.175 * S, L.axleY + 0.185 * S], [0.175 * S, L.axleY + 0.185 * S],
        [-0.175 * S, L.axleY - 0.145 * S], [0.175 * S, L.axleY - 0.145 * S]
    ];
    for (let i = 0; i < tieCoords.length; i++) {
        const [tx, ty] = tieCoords[i];
        makeStrutBetween(`hoist_tierod_${i + 1}`, [tx, ty, -L.plateZ - 0.03 * S], [tx, ty, L.plateZ + 0.03 * S], 0.014 * S, matSteelStatic, { embed: 0.01 * S, radialSeg: 8, parent: housingGroup });
        const nutF = makeMesh(`hoist_tierod_nut_f_${i + 1}`, nutGeo, matBrassTrim);
        nutF.position.set(tx, ty, L.plateZ + 0.032 * S);
        const nutR = makeMesh(`hoist_tierod_nut_r_${i + 1}`, nutGeo, matBrassTrim);
        nutR.position.set(tx, ty, -L.plateZ - 0.032 * S);
        housingGroup.add(nutF, nutR);
    }
    nutGeo.dispose();

    // ---- 2. Rotary Pivots: Front Drive Gear & Rear Hand-Chain Sheave ----
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.axleY, L.plateZ + 0.068 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(L.teethCount, L.rGear, L.rGear * 0.77, 0.46), 0.056 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('hoist_drive_gear', cogGeo, matGearSteel)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.052 * S], [0.062 * S, -0.052 * S], [0.062 * S, 0.038 * S], [0.044 * S, 0.052 * S], [0, 0.052 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('hoist_gear_hub', gearHubGeo, matIronRadialZ));
    gearHubGeo.dispose();

    const bossGeo = makeLatheProfile([[0, -0.032 * S], [0.018 * S, -0.032 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 6);
    bossGeo.rotateX(Math.PI * 0.5);
    for (let b = 0; b < 4; b++) {
        const ang = (b * Math.PI) * 0.5 + Math.PI * 0.25;
        const boss = makeMesh(`hoist_gear_bolt_${b + 1}`, bossGeo, matBrassRadialZ);
        boss.position.set(Math.cos(ang) * L.rGear * 0.54, Math.sin(ang) * L.rGear * 0.54, 0.012 * S);
        gearPivot.add(boss);
    }
    bossGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, -L.plateZ - 0.072 * S], {
        role: 'hand_chain_sheave', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: -18, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sheaveRimGeo = new THREE.TorusGeometry(L.rWheel * 0.88, 0.026 * S, 8, 18);
    rotorPivot.add(markNamedPart(makeMesh('hoist_hand_sheave_rim', sheaveRimGeo, matIronRadialZ)));
    sheaveRimGeo.dispose();

    const sheaveWebGeo = makeLatheProfile([[0, -0.024 * S], [L.rWheel * 0.72, -0.024 * S], [L.rWheel * 0.72, 0.024 * S], [0, 0.024 * S]], 14);
    sheaveWebGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('hoist_hand_sheave_web', sheaveWebGeo, matGearSteel));
    sheaveWebGeo.dispose();

    const spokeGeo = makeRoundedBox(L.rWheel * 1.62, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.5);
    const spA = makeMesh('hoist_sheave_spoke_a', spokeGeo, matIronRadialZ);
    const spB = makeMesh('hoist_sheave_spoke_b', spokeGeo, matIronRadialZ);
    spB.rotation.z = Math.PI * 0.5;
    rotorPivot.add(spA, spB);
    spokeGeo.dispose();

    const rearHubGeo = makeLatheProfile([[0, -0.048 * S], [0.052 * S, -0.048 * S], [0.052 * S, 0.048 * S], [0, 0.048 * S]], 10);
    rearHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('hoist_sheave_hub', rearHubGeo, matBrassRadialZ));
    rearHubGeo.dispose();

    // ---- 3. Asymmetric Industrial Details: Brake Box, Tension Gauge & Caged Beacon ----
    const brakeBox = markNamedPart(makeMesh('hoist_brake_box', bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.22 * S, 0.19 * S, 0.018 * S, 2, L.smooth)), matCastIron));
    brakeBox.position.set(L.bodyW * 0.5 + 0.038 * S, L.axleY - 0.01 * S, 0);
    housingGroup.add(brakeBox);

    const oilerGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.016 * S, 0.026 * S], [0.030 * S, 0.034 * S],
        [0.030 * S, 0.064 * S], [0.022 * S, 0.072 * S], [0, 0.072 * S]
    ], 10);
    const oilerMesh = makeMesh('hoist_brass_oiler', oilerGeo, matBrassTrim);
    oilerMesh.position.set(L.bodyW * 0.5 + 0.042 * S, L.axleY + 0.095 * S, -0.035 * S);
    housingGroup.add(oilerMesh);
    oilerGeo.dispose();

    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 0.85, 0], [L.rGauge, 0.012 * S],
        [L.rGauge, 0.038 * S], [L.rGauge * 0.92, 0.042 * S], [0, 0.042 * S]
    ], 16);
    gaugeGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('hoist_tension_gauge', gaugeGeo, matBrassTrim));
    gaugeBody.position.set(L.bodyW * 0.5 + 0.088 * S, L.axleY + 0.01 * S, 0.02 * S);
    housingGroup.add(gaugeBody);
    gaugeGeo.dispose();

    // Side -X mounting bracket, oil port & caged warning beacon
    const sideBracket = markNamedPart(makeMesh('hoist_beacon_bracket', bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.055 * S, 0.135 * S, 0.012 * S, 2, L.smooth)), matCastIron));
    sideBracket.position.set(-L.bodyW * 0.5 - 0.048 * S, L.axleY + 0.09 * S, 0);
    housingGroup.add(sideBracket);

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.054 * S, 0], [0.054 * S, 0.032 * S], [0.042 * S, 0.042 * S], [0, 0.042 * S]], 12);
    const beaconBase = makeMesh('hoist_beacon_base', beaconBaseGeo, matCastIron);
    beaconBase.position.set(-L.bodyW * 0.5 - 0.068 * S, L.axleY + 0.112 * S, 0);
    housingGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCore = makeMesh('hoist_beacon_core', new THREE.SphereGeometry(L.rBeacon * 0.62, 10, 8), matGlow, false);
    beaconCore.position.set(-L.bodyW * 0.5 - 0.068 * S, L.axleY + 0.172 * S, 0);
    housingGroup.add(beaconCore);

    const beaconDomeGeo = makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.048 * S], [L.rBeacon * 0.85, 0.072 * S],
        [L.rBeacon * 0.45, 0.088 * S], [0, 0.092 * S]
    ], 12);
    const beaconDome = makeMesh('hoist_beacon_dome', beaconDomeGeo, matBeaconGlass, false);
    beaconDome.position.set(-L.bodyW * 0.5 - 0.068 * S, L.axleY + 0.145 * S, 0);
    housingGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const bx = -L.bodyW * 0.5 - 0.068 * S;
    const by = L.axleY + 0.145 * S;
    for (let c = 0; c < 4; c++) {
        const ang = (c * Math.PI) * 0.5 + Math.PI * 0.25;
        const dx = Math.cos(ang) * (L.rBeacon + 0.008 * S);
        const dz = Math.sin(ang) * (L.rBeacon + 0.008 * S);
        makeStrutBetween(`hoist_beacon_cage_${c + 1}`, [bx + dx, by - 0.005 * S, dz], [bx + dx * 0.5, by + 0.098 * S, dz * 0.5], 0.0055 * S, matSteelStatic, { embed: 0.006 * S, radialSeg: 6, parent: housingGroup });
    }

    const sidePortGeo = makeLatheProfile([[0.032 * S, 0], [0.056 * S, 0], [0.056 * S, 0.02 * S], [0.044 * S, 0.02 * S], [0.044 * S, 0.075 * S], [0.032 * S, 0.075 * S]], 12);
    const sidePort = makeMesh('hoist_side_port', sidePortGeo, matCastIron);
    sidePort.rotation.z = Math.PI * 0.5;
    sidePort.position.set(-L.bodyW * 0.5 - 0.01 * S, L.axleY - 0.06 * S, 0);
    housingGroup.add(sidePort);
    sidePortGeo.dispose();

    // ---- 4. Decals: Front Capacity Plate, Side Tension Gauge & Rear Stencil ----
    const matPlateDecal = makeCanvasDecal('mat_hoist_capacity_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A231E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C68F3C';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#D99B26';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 28, 0);
            ctx2d.lineTo(i * 64 - 8, 34);
            ctx2d.lineTo(i * 64 - 36, 34);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EFE6D5';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('2 TON SWL', w * 0.5, h * 0.64, w - 44);
        ctx2d.fillStyle = '#C98A4B';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('CHAIN HOIST MK-IV', w * 0.5, h * 0.86, w - 44);
    }, { width: 512, height: 192, roughness: 0.58, metalness: 0.25 });
    mountSurfaceDecal('hoist_capacity_decal', crownHeader, matPlateDecal, [0.27 * S, 0.095 * S], {
        face: '+z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: housingGroup
    });

    const matGaugeDecal = makeCanvasDecal('mat_hoist_gauge_face', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#EFE4C8';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A322A';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t <= 8; t++) {
            const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
            ctx2d.strokeStyle = t >= 6 ? '#C93B2B' : '#2C2824';
            ctx2d.lineWidth = 8;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.31, h * 0.5 + Math.sin(a) * h * 0.31);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#2C2824';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('LOAD', w * 0.5, h * 0.76, w * 0.55);
        ctx2d.strokeStyle = '#C93B2B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#2A2520';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.08 });
    mountSurfaceDecal('hoist_gauge_decal', gaugeBody, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: housingGroup
    });

    const matRearStencil = makeCanvasDecal('mat_hoist_rear_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#23201E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D99B26';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#E0A82E';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION', w * 0.5, h * 0.50, w - 40);
        ctx2d.fillStyle = '#D2C8B8';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.fillText('KEEP CLEAR OF CHAIN', w * 0.5, h * 0.80, w - 40);
    }, { width: 512, height: 192, roughness: 0.76, metalness: 0.06 });
    mountSurfaceDecal('hoist_rear_stencil_decal', rearShroud, matRearStencil, [0.28 * S, 0.095 * S], {
        face: '-z', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: housingGroup
    });

    // ---- 5. Heavy Interlocking Load Chain & Rear Hand Chain Loop ----
    const loadLinkGeo = new THREE.TorusGeometry(0.036 * S, 0.0155 * S, 6, 12);
    loadLinkGeo.scale(0.76, 1.38, 1.0);
    for (let i = 0; i < L.chainLinks; i++) {
        const link = makeMesh(`hoist_load_link_${i + 1}`, loadLinkGeo, i % 2 === 0 ? matCastIron : matRustBody);
        link.position.set(0, L.chainBotY + i * L.linkStep, 0);
        link.rotation.y = (i % 2) * (Math.PI * 0.5);
        housingGroup.add(link);
    }
    loadLinkGeo.dispose();

    // Hand chain loop hanging off the rear hand-chain wheel
    const handLinkGeo = new THREE.TorusGeometry(0.026 * S, 0.0105 * S, 6, 10);
    handLinkGeo.scale(0.76, 1.35, 1.0);
    const handStep = 0.052 * S;
    const handCount = Math.max(4, Math.min(8, L.chainLinks - 2));
    const handZ = -L.plateZ - 0.072 * S;
    const handHalfX = L.rWheel * 0.84;
    const handTopY = L.axleY - 0.03 * S;
    for (const sgn of [-1, 1]) {
        for (let h = 0; h < handCount; h++) {
            const hl = makeMesh(`hoist_hand_link_${sgn > 0 ? 'l' : 'r'}_${h + 1}`, handLinkGeo, matCastIron);
            hl.position.set(sgn * handHalfX, handTopY - h * handStep, handZ);
            hl.rotation.y = (h % 2) * (Math.PI * 0.5);
            housingGroup.add(hl);
        }
    }
    const loopCenterY = handTopY - (handCount - 1) * handStep;
    const arcCount = 7;
    for (let a = 1; a < arcCount; a++) {
        const t = a / arcCount;
        const ang = Math.PI + t * Math.PI;
        const lx = Math.cos(ang) * handHalfX;
        const ly = loopCenterY + Math.sin(ang) * handHalfX * 0.85;
        const hl = makeMesh(`hoist_hand_arc_${a}`, handLinkGeo, matCastIron);
        hl.position.set(lx, ly, handZ);
        hl.rotation.z = ang + Math.PI * 0.5;
        hl.rotation.y = (a % 2) * (Math.PI * 0.5);
        housingGroup.add(hl);
    }
    handLinkGeo.dispose();

    // ---- 6. Lower Sheave Block & Swiveling Forged Load Hook ----
    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.195 * S, 0.028 * S, 0.016 * S, 2, L.smooth));
    const cheekF = markNamedPart(makeMesh('hoist_lower_cheek_f', cheekGeo, matRustBody));
    cheekF.position.set(0, L.lowerBlockY, 0.044 * S);
    const cheekR = makeMesh('hoist_lower_cheek_r', cheekGeo, matRustBody);
    cheekR.position.set(0, L.lowerBlockY, -0.044 * S);
    housingGroup.add(cheekF, cheekR);
    cheekGeo.dispose();

    const lowerSheaveGeo = makeLatheProfile([[0, -0.028 * S], [0.068 * S, -0.028 * S], [0.068 * S, 0.028 * S], [0, 0.028 * S]], 14);
    lowerSheaveGeo.rotateX(Math.PI * 0.5);
    const lowerSheave = makeMesh('hoist_lower_sheave', lowerSheaveGeo, matSteelStatic);
    lowerSheave.position.set(0, L.lowerBlockY + 0.015 * S, 0);
    housingGroup.add(lowerSheave);
    lowerSheaveGeo.dispose();

    makeStrutBetween('hoist_lower_pin', [0, L.lowerBlockY + 0.015 * S, -0.068 * S], [0, L.lowerBlockY + 0.015 * S, 0.068 * S], 0.020 * S, matBrassTrim, { embed: 0.006 * S, radialSeg: 10, parent: housingGroup });

    const swivelCollarGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.042 * S], [0.036 * S, 0.055 * S], [0, 0.055 * S]], 12);
    const swivelCollar = makeMesh('hoist_swivel_collar', swivelCollarGeo, matCastIron);
    swivelCollar.position.set(0, L.hookSwivelY - 0.01 * S, 0);
    housingGroup.add(swivelCollar);
    swivelCollarGeo.dispose();

    const hookSwivelPivot = markNamedPart(mountPivotAtLocal('hook_swivel_pivot', animGroup, [0, L.hookSwivelY, 0], {
        role: 'load_hook_swivel', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));

    const hookPts = [
        [0, 0.025 * S, 0],
        [0, -0.055 * S, 0],
        [-0.032 * S, -0.115 * S, 0],
        [-0.022 * S, -0.175 * S, 0],
        [0.022 * S, -0.206 * S, 0],
        [0.078 * S, -0.186 * S, 0],
        [0.105 * S, -0.132 * S, 0],
        [0.098 * S, -0.088 * S, 0]
    ];
    const hookRadii = [0.022 * S, 0.024 * S, 0.026 * S, 0.029 * S, 0.032 * S, 0.026 * S, 0.020 * S, 0.014 * S];
    const hookGeo = makeTaperedTube(hookPts, hookRadii, 20, 10, { capEnds: true });
    hookSwivelPivot.add(markNamedPart(makeMesh('hoist_load_hook', hookGeo, matCastIron)));
    hookGeo.dispose();

    makeStrutBetween('hoist_load_latch', [0.014 * S, -0.045 * S, 0], [0.092 * S, -0.096 * S, 0], 0.0085 * S, matBrassTrim, { embed: 0.008 * S, radialSeg: 8, parent: hookSwivelPivot });

    // ---- 7. Top Suspension Yoke + Conditional Trolley Clamp or Forged Top Hook ----
    const topYoke = markNamedPart(makeMesh('hoist_top_yoke', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.15 * S, 0.018 * S, 2, L.smooth)), matCastIron));
    topYoke.position.set(0, L.topYokeY, 0);
    housingGroup.add(topYoke);

    makeStrutBetween('hoist_top_pin', [0, L.topYokeY + 0.02 * S, -0.105 * S], [0, L.topYokeY + 0.02 * S, 0.105 * S], 0.022 * S, matBrassTrim, { embed: 0.006 * S, radialSeg: 10, parent: housingGroup });

    const trolleyGroupNodes = [];
    if (L.hasTrolleyClamp) {
        const trolleyPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.165 * S, 0.032 * S, 0.016 * S, 2, L.smooth));
        for (const sz of [-1, 1]) {
            const tp = markNamedPart(makeMesh(`hoist_trolley_plate_${sz > 0 ? 'f' : 'r'}`, trolleyPlateGeo, matRustBody));
            tp.position.set(0, L.topYokeY + 0.115 * S, sz * 0.118 * S);
            housingGroup.add(tp);
            trolleyGroupNodes.push(tp);
        }
        trolleyPlateGeo.dispose();

        const rollerGeo = makeLatheProfile([
            [0, -0.024 * S], [L.rRoller * 1.18, -0.024 * S], [L.rRoller * 1.18, -0.012 * S],
            [L.rRoller, -0.012 * S], [L.rRoller, 0.024 * S], [0, 0.024 * S]
        ], 14);
        rollerGeo.rotateX(Math.PI * 0.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const roller = makeMesh(`hoist_trolley_roller_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matSteelStatic);
                roller.position.set(sx * 0.115 * S, L.topYokeY + 0.135 * S, sz * 0.088 * S);
                if (sz < 0) roller.rotation.y = Math.PI;
                housingGroup.add(roller);
                trolleyGroupNodes.push(roller);
            }
            makeStrutBetween(`hoist_trolley_axle_${sx > 0 ? 'l' : 'r'}`, [sx * 0.115 * S, L.topYokeY + 0.135 * S, -0.145 * S], [sx * 0.115 * S, L.topYokeY + 0.135 * S, 0.145 * S], 0.016 * S, matBrassTrim, { embed: 0.006 * S, radialSeg: 8, parent: housingGroup });
        }
        rollerGeo.dispose();

        const bumperGeo = makeRoundedBox(0.036 * S, 0.075 * S, 0.25 * S, 0.012 * S, 1, 2.5);
        for (const sx of [-1, 1]) {
            const bumper = makeMesh(`hoist_trolley_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
            bumper.position.set(sx * 0.188 * S, L.topYokeY + 0.115 * S, 0);
            housingGroup.add(bumper);
            trolleyGroupNodes.push(bumper);
        }
        bumperGeo.dispose();

        const topBridge = makeMesh('hoist_trolley_bridge', makeRoundedBox(0.18 * S, 0.045 * S, 0.24 * S, 0.012 * S, 1, 2.5), matCastIron);
        topBridge.position.set(0, L.topYokeY + 0.055 * S, 0);
        housingGroup.add(topBridge);
        trolleyGroupNodes.push(topBridge);
    } else {
        const topHookPts = [
            [0, L.topYokeY + 0.04 * S, 0],
            [0, L.topYokeY + 0.11 * S, 0],
            [-0.032 * S, L.topYokeY + 0.165 * S, 0],
            [-0.016 * S, L.topYokeY + 0.225 * S, 0],
            [0.032 * S, L.topYokeY + 0.248 * S, 0],
            [0.086 * S, L.topYokeY + 0.222 * S, 0],
            [0.104 * S, L.topYokeY + 0.168 * S, 0],
            [0.092 * S, L.topYokeY + 0.132 * S, 0]
        ];
        const topHookRadii = [0.022 * S, 0.023 * S, 0.025 * S, 0.028 * S, 0.030 * S, 0.024 * S, 0.019 * S, 0.014 * S];
        const topHookGeo = makeTaperedTube(topHookPts, topHookRadii, 18, 10, { capEnds: true });
        housingGroup.add(markNamedPart(makeMesh('hoist_top_hook', topHookGeo, matCastIron)));
        topHookGeo.dispose();

        makeStrutBetween('hoist_top_latch', [0.012 * S, L.topYokeY + 0.098 * S, 0], [0.086 * S, L.topYokeY + 0.138 * S, 0], 0.008 * S, matBrassTrim, { embed: 0.008 * S, radialSeg: 8, parent: housingGroup });
    }

    // ---- 8. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [0, L.topYokeY + (L.hasTrolleyClamp ? 0.20 * S : 0.24 * S), 0], [0, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [-L.bodyW * 0.5 - 0.085 * S, L.axleY - 0.06 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('custom_load_hook', hookSwivelPivot, [0.022 * S, -0.165 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([drumMesh, frontPlate, rearPlate, brakeBox], { name: 'col_hoist_body', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([cheekF, swivelCollar, hookSwivelPivot], { name: 'col_hoist_hook_assembly', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
    if (L.hasTrolleyClamp && trolleyGroupNodes.length > 0) {
        addAutoCollider(trolleyGroupNodes, { name: 'col_hoist_trolley', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}