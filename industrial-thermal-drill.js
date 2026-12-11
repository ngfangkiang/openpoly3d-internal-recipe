// Asset: industrial_thermal_drill | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Floor-mounted industrial thermal bore drill with spinning helical auger, side pinion drive, coolant rig & roll cage.

export const meta = {
    id: 'industrial_thermal_drill',
    name: 'Industrial Thermal Drill',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.98, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'thermal_drill'],
    sceneTags: ['drill', 'thermal', 'industrial', 'factory', 'machinery', 'mining', 'breach', 'rotary'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_yellow', options: ['hazard_yellow', 'foundry_crimson', 'arctic_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        drillFlutes: { type: 'number', group: 'proportion', default: 3, min: 2, max: 4, step: 1 },
        hasCoolantTank: { type: 'boolean', group: 'structure', default: true },
        hasShieldCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Hazard Yellow Rig',
            values: { colorway: 'hazard_yellow', accentColor: '', drillFlutes: 3, hasCoolantTank: true, hasShieldCage: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 2-Flute Core',
            values: { colorway: 'arctic_cobalt', accentColor: '', drillFlutes: 2, hasCoolantTank: false, hasShieldCage: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 4-Flute Breacher',
            values: { colorway: 'foundry_crimson', accentColor: '', drillFlutes: 4, hasCoolantTank: true, hasShieldCage: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Superheated Bore',
            values: { colorway: 'hazard_yellow', accentColor: '#FF5A1F', drillFlutes: 3, hasCoolantTank: true, hasShieldCage: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Caged Foundry Lance',
            values: { colorway: 'foundry_crimson', accentColor: '#00E5FF', drillFlutes: 4, hasCoolantTank: false, hasShieldCage: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['hydraulic_press_station', 'coolant_manifold_unit', 'industrial_power_generator', 'heavy_welding_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_yellow', 'foundry_crimson', 'arctic_cobalt'], 'hazard_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const drillFlutes = clampInt(options.drillFlutes, 2, 4, 3);
    const hasCoolantTank = options.hasCoolantTank !== undefined ? Boolean(options.hasCoolantTank) : true;
    const hasShieldCage = options.hasShieldCage !== undefined ? Boolean(options.hasShieldCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, drillFlutes, hasCoolantTank, hasShieldCage, nightMode, scale: S });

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
        hazard_yellow: { primary: '#E0A122', trim: '#2E343D', iron: '#3C434E', steel: '#BCC6D1', brass: '#D4A24C', rubber: '#22262C', glow: '#FF6B1A', tank: '#2F6F64' },
        foundry_crimson: { primary: '#B83834', trim: '#2A2D34', iron: '#3A3E48', steel: '#C2CBD4', brass: '#CFA052', rubber: '#1F2329', glow: '#FF8C1A', tank: '#3B4A5A' },
        arctic_cobalt: { primary: '#2F68B5', trim: '#28303B', iron: '#3B4452', steel: '#C8D3DF', brass: '#D4A858', rubber: '#20252C', glow: '#00E5FF', tank: '#365878' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        drillFlutes,
        hasCoolantTank,
        hasShieldCage,
        padH: 0.045 * S,
        sledW: 0.72 * S,
        sledH: 0.12 * S,
        sledD: 1.04 * S,
        sledY: 0.14 * S,
        footSpanX: 0.56 * S,
        footSpanZ: 0.62 * S,
        housingW: 0.62 * S,
        housingH: 0.52 * S,
        housingD: 0.84 * S,
        housingZ: -0.14 * S,
        axleY: 0.58 * S,
        chuckZ: 0.36 * S,
        rGear: 0.21 * S,
        rPinion: 0.095 * S,
        rChuck: 0.175 * S,
        rAugerBase: 0.118 * S,
        augerLen: 0.78 * S,
        rTank: 0.115 * S,
        tankH: 0.44 * S,
        rGauge: 0.068 * S,
        rBeacon: 0.056 * S
    });

    const smoothVal = roleProfile.smoothness || 2.45;
    const matPrimary = makeMat('mat_drill_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.44, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_drill_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.78, microKind: 'metal'
    });
    const matTrimDark = makeMat('mat_drill_trim_dark', 'secondary_trim', {
        color: pal.trim, roughness: 0.52, metalness: 0.38, hdrMetalness: 0.68
    });
    const matRubber = makeMat('mat_drill_rubber', 'stone_mineral', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matBrass = makeMat('mat_drill_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTank = makeMat('mat_drill_tank', 'cloth_accent', {
        color: pal.tank, roughness: 0.38, metalness: 0.30, hdrMetalness: 0.56
    });
    const matSteelSpin = makeMat('mat_drill_steel_spin', 'metal_hardware', {
        color: pal.steel, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matDarkSpin = makeMat('mat_drill_dark_spin', 'metal_hardware', {
        color: '#2B313A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, aoAxis: 'radial_z'
    });
    const matGlow = makeMat('mat_drill_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    const matThermalSpin = makeMat('mat_drill_thermal_spin', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.12, aoAxis: 'radial_z',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.48,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_drill_primary) matByName.mat_drill_primary.color.set(p.primary);
        if (matByName.mat_drill_iron) matByName.mat_drill_iron.color.set(p.iron);
        if (matByName.mat_drill_trim_dark) matByName.mat_drill_trim_dark.color.set(p.trim);
        if (matByName.mat_drill_tank) matByName.mat_drill_tank.color.set(p.tank);
        if (matByName.mat_drill_steel_spin) matByName.mat_drill_steel_spin.color.set(p.steel);
        if (matByName.mat_drill_brass) matByName.mat_drill_brass.color.set(p.brass);
        if (matByName.mat_drill_beacon) {
            matByName.mat_drill_beacon.color.set(g);
            setDayEmissive(matByName.mat_drill_beacon, g, 0.32);
            setNightEmissive(matByName.mat_drill_beacon, g, 1.65);
        }
        if (matByName.mat_drill_thermal_spin) {
            matByName.mat_drill_thermal_spin.color.set(g);
            setDayEmissive(matByName.mat_drill_thermal_spin, g, 0.48);
            setNightEmissive(matByName.mat_drill_thermal_spin, g, 1.85);
        }
    });

    // 1. Anchored Outrigger Base & Sled Frame
    const sledMesh = markNamedPart(makeMesh(
        'drill_base_sled',
        bakeConvexEdgeHighlight(makeRoundedBox(L.sledW, L.sledH, L.sledD, 0.026 * S, 2, smoothVal)),
        matIron
    ));
    sledMesh.position.set(0, L.sledY, -0.06 * S);
    animGroup.add(sledMesh);

    const padGeo = makeRoundedBox(0.20 * S, L.padH, 0.22 * S, 0.012 * S, 2, 2.4);
    const padCapGeo = makeRoundedBox(0.14 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.022 * S], [0, 0.022 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * L.footSpanX;
            const fz = -0.06 * S + sz * L.footSpanZ;
            const pad = makeMesh(`drill_foot_pad_${tag}`, padGeo, matRubber);
            pad.position.set(fx, L.padH * 0.5, fz);
            animGroup.add(pad);

            const cap = makeMesh(`drill_foot_cap_${tag}`, padCapGeo, matTrimDark);
            cap.position.set(fx, L.padH + 0.008 * S, fz);
            animGroup.add(cap);

            const bolt = makeMesh(`drill_foot_bolt_${tag}`, boltGeo, matBrass);
            bolt.position.set(fx, L.padH + 0.018 * S, fz);
            animGroup.add(bolt);

            makeStrutBetween(
                `drill_outrigger_leg_${tag}`,
                [sx * (L.sledW * 0.42), L.sledY, -0.06 * S + sz * (L.sledD * 0.36)],
                [fx, L.padH + 0.01 * S, fz],
                [0.042 * S, 0.036 * S],
                matIron,
                { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
            );
        }
    }
    padGeo.dispose();
    padCapGeo.dispose();
    boltGeo.dispose();

    // Twin Vertical Cradle Stanchions + Rear Stabilizer
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.34 * S, 0.24 * S, 0.018 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
        const stanchion = makeMesh(`drill_cradle_stanchion_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matTrimDark);
        stanchion.position.set(sx * 0.22 * S, L.sledY + 0.19 * S, L.housingZ);
        animGroup.add(stanchion);
    }
    stanchionGeo.dispose();

    const frontCradle = makeMesh(
        'drill_front_cradle',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.28 * S, 0.14 * S, 0.02 * S, 2, 2.5)),
        matIron
    );
    frontCradle.position.set(0, L.sledY + 0.22 * S, L.chuckZ - 0.10 * S);
    animGroup.add(frontCradle);

    makeStrutBetween(
        'drill_rear_brace',
        [0, L.sledY + 0.03 * S, -0.52 * S],
        [0, L.axleY - 0.14 * S, L.housingZ - L.housingD * 0.42],
        0.032 * S,
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    // 2. Armored Thermal Motor Housing & Recessed Side Radiators
    const housing = markNamedPart(makeMesh(
        'drill_motor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.042 * S, 2, smoothVal)),
        matPrimary
    ));
    housing.position.set(0, L.axleY, L.housingZ);
    animGroup.add(housing);

    const radBayL = makeMesh(
        'drill_radiator_bay_l',
        makeRecessedPanel(0.065 * S, 0.24 * S, 0.48 * S, 0.032 * S, 0.028 * S, 0.008 * S, { upAxis: '+x' }),
        matTrimDark
    );
    radBayL.position.set(L.housingW * 0.5 + 0.015 * S, L.axleY, L.housingZ - 0.02 * S);
    animGroup.add(radBayL);

    const radBayR = makeMesh(
        'drill_radiator_bay_r',
        makeRecessedPanel(0.065 * S, 0.24 * S, 0.48 * S, 0.032 * S, 0.028 * S, 0.008 * S, { upAxis: '-x' }),
        matTrimDark
    );
    radBayR.position.set(-L.housingW * 0.5 - 0.015 * S, L.axleY, L.housingZ - 0.02 * S);
    animGroup.add(radBayR);

    // Rear Cast-Iron End-Bell & Flanged Pipe Ports (Back-3/4 Polish)
    const endBellGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.22 * S, 0.06 * S], [0.18 * S, 0.14 * S],
        [0.13 * S, 0.16 * S], [0.13 * S, 0.19 * S], [0, 0.19 * S]
    ], lodSeg(16, 10));
    endBellGeo.rotateX(-Math.PI * 0.5);
    const endBell = markNamedPart(makeMesh('drill_rear_endbell', endBellGeo, matIron));
    endBell.position.set(0, L.axleY, L.housingZ - L.housingD * 0.48);
    animGroup.add(endBell);
    endBellGeo.dispose();

    const rearIntakeCap = makeMesh(
        'drill_rear_intake_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.04 * S, 0.014 * S, 1, 2.5)),
        matBrass
    );
    rearIntakeCap.position.set(0, L.axleY, L.housingZ - L.housingD * 0.48 - 0.18 * S);
    animGroup.add(rearIntakeCap);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.026 * S], [0.068 * S, 0.026 * S],
        [0.068 * S, 0.11 * S], [0.092 * S, 0.11 * S], [0.092 * S, 0.135 * S], [0, 0.135 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
        const portMesh = makeMesh(`drill_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        portMesh.rotation.x = -Math.PI * 0.5;
        portMesh.position.set(sx * 0.18 * S, L.axleY - 0.12 * S, L.housingZ - L.housingD * 0.47);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Twin Heavy Linear Feed Guide Rails & Front Collar
    const railGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.026 * S, 0.56 * S], [0, 0.56 * S]
    ], 10);
    railGeo.rotateX(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`drill_guide_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matBrass);
        rail.position.set(sx * 0.24 * S, L.axleY - 0.19 * S, L.housingZ + 0.02 * S);
        animGroup.add(rail);
    }
    railGeo.dispose();

    const frontCollarGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.235 * S, 0.03 * S], [0.235 * S, 0.09 * S], [0.20 * S, 0.12 * S], [0, 0.12 * S]
    ], lodSeg(16, 10));
    frontCollarGeo.rotateX(Math.PI * 0.5);
    const frontCollar = markNamedPart(makeMesh('drill_front_guide_collar', frontCollarGeo, matTrimDark));
    frontCollar.position.set(0, L.axleY, L.housingZ + L.housingD * 0.45);
    animGroup.add(frontCollar);
    frontCollarGeo.dispose();

    // Top Telemetry Deck, Screen Decal & Status Beacon
    const consoleBox = markNamedPart(makeMesh(
        'drill_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.11 * S, 0.28 * S, 0.018 * S, 2, 2.5)),
        matTrimDark
    ));
    consoleBox.position.set(-0.08 * S, L.axleY + L.housingH * 0.5 + 0.04 * S, L.housingZ - 0.06 * S);
    animGroup.add(consoleBox);

    const matScreen = makeCanvasDecal('mat_drill_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('THERM 940C', 28, 72, w - 56);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('RPM 480 · OK', 28, 122, w - 56);
        for (let b = 0; b < 6; b++) {
            ctx2d.fillStyle = b < 4 ? glowHex : '#2D3947';
            ctx2d.fillRect(28 + b * 74, 156, 58, 56);
        }
    }, {
        width: 512, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('drill_telemetry_screen', consoleBox, matScreen, [0.27 * S, 0.17 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBase = makeMesh(
        'drill_beacon_base',
        makeLatheProfile([[0, 0], [0.072 * S, 0], [0.068 * S, 0.036 * S], [0.052 * S, 0.052 * S], [0, 0.052 * S]], 12),
        matIron
    );
    beaconBase.position.set(0.18 * S, L.axleY + L.housingH * 0.5 - 0.008 * S, L.housingZ - 0.22 * S);
    const beaconDome = markNamedPart(makeMesh(
        'drill_status_beacon',
        new THREE.SphereGeometry(L.rBeacon, 12, 10),
        matGlow,
        false
    ));
    beaconDome.position.set(0.18 * S, L.axleY + L.housingH * 0.5 + 0.056 * S, L.housingZ - 0.22 * S);
    animGroup.add(beaconBase, beaconDome);

    // Right-Side Junction Box & Hazard Stencil
    const jbox = makeMesh(
        'drill_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.22 * S, 0.24 * S, 0.016 * S, 2, 2.5)),
        matIron
    );
    jbox.position.set(-L.housingW * 0.5 - 0.04 * S, L.axleY + 0.02 * S, L.housingZ - 0.26 * S);
    animGroup.add(jbox);

    const matHazard = makeCanvasDecal('mat_drill_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1F26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        for (let i = -2; i < 8; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 64, 0);
            ctx2d.lineTo(i * 64 + 32, 0);
            ctx2d.lineTo(i * 64 - 32, h);
            ctx2d.lineTo(i * 64 - 64, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#14171D';
        ctx2d.fillRect(28, 36, w - 56, h - 72);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('HOT BORE', w * 0.5, h * 0.62, w - 80);
    }, { width: 512, height: 192 });
    mountSurfaceDecal('drill_hazard_stencil', housing, matHazard, [0.34 * S, 0.11 * S], {
        face: '-x', offsetUV: [0.16 * S, 0.16 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Rotating Thermal Chuck & Helical Auger Assembly (rotor_pivot around +Z)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.chuckZ], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const driveCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(16, L.rGear, L.rGear * 0.84, 0.48),
        0.075 * S,
        0.010 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    const driveCog = markNamedPart(makeMesh('drill_drive_ring_gear', driveCogGeo, matDarkSpin));
    driveCog.position.set(0, 0, -0.02 * S);
    rotorPivot.add(driveCog);
    driveCogGeo.dispose();

    const chuckGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rChuck, -0.04 * S], [L.rChuck, 0.09 * S],
        [L.rChuck * 0.82, 0.15 * S], [L.rAugerBase * 1.12, 0.17 * S], [0, 0.17 * S]
    ], lodSeg(16, 10));
    chuckGeo.rotateX(Math.PI * 0.5);
    const chuckMesh = markNamedPart(makeMesh('drill_heavy_chuck', chuckGeo, matSteelSpin));
    rotorPivot.add(chuckMesh);
    chuckGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.085 * S, 0.13 * S, 0.010 * S, 1, 2.5));
    for (let j = 0; j < L.drillFlutes; j++) {
        const ang = (j / L.drillFlutes) * Math.PI * 2;
        const jaw = makeMesh(`drill_chuck_jaw_${j + 1}`, jawGeo, matDarkSpin);
        const rJaw = L.rChuck * 0.86;
        jaw.position.set(Math.cos(ang) * rJaw, Math.sin(ang) * rJaw, 0.09 * S);
        jaw.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(jaw);
    }
    jawGeo.dispose();

    // Solid Tapered Auger Core along +Z
    const coreGeo = makeLatheProfile([
        [0, 0.13 * S],
        [L.rAugerBase, 0.13 * S],
        [L.rAugerBase * 0.94, 0.34 * S],
        [L.rAugerBase * 0.72, 0.58 * S],
        [L.rAugerBase * 0.38, 0.72 * S],
        [0.014 * S, L.augerLen],
        [0, L.augerLen]
    ], lodSeg(16, 10));
    coreGeo.rotateX(Math.PI * 0.5);
    const augerCore = markNamedPart(makeMesh('drill_auger_core', coreGeo, matSteelSpin));
    rotorPivot.add(augerCore);
    coreGeo.dispose();

    // Helical Cutting Flutes spiraling along +Z
    const fluteSegs = lodSeg(16, 10);
    for (let f = 0; f < L.drillFlutes; f++) {
        const phase = (f / L.drillFlutes) * Math.PI * 2;
        const pts = [];
        const rads = [];
        const steps = 11;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const z = (0.16 + t * (L.augerLen - 0.21)) * S;
            const rSpiral = L.rAugerBase * (1.06 - t * 0.68);
            const theta = phase + t * Math.PI * 2.15;
            pts.push([Math.cos(theta) * rSpiral, Math.sin(theta) * rSpiral, z]);
            rads.push((0.028 - t * 0.016) * S);
        }
        const fluteGeo = makeTaperedTube(pts, rads, fluteSegs, 6, { profile: 'd_trim', aspect: 1.25 });
        rotorPivot.add(makeMesh(`drill_auger_flute_${f + 1}`, fluteGeo, matDarkSpin));
    }

    // Localized Superheated Thermal Induction Bands + Glowing Bore Tip (<= 10% emissive area)
    for (let b = 0; b < 2; b++) {
        const zBand = (0.36 + b * 0.21) * S;
        const rBand = L.rAugerBase * (0.95 - b * 0.24);
        const bandGeo = new THREE.TorusGeometry(rBand, 0.014 * S, 8, lodSeg(16, 10));
        const band = makeMesh(`drill_thermal_coil_${b + 1}`, bandGeo, matThermalSpin, false);
        band.position.set(0, 0, zBand);
        rotorPivot.add(band);
        bandGeo.dispose();
    }

    const tipGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.036 * S, 0.045 * S], [0.012 * S, 0.095 * S], [0, 0.105 * S]
    ], 10);
    tipGeo.rotateX(Math.PI * 0.5);
    const thermalTip = markNamedPart(makeMesh('drill_thermal_tip', tipGeo, matThermalSpin, false));
    thermalTip.position.set(0, 0, L.augerLen - 0.065 * S);
    rotorPivot.add(thermalTip);
    tipGeo.dispose();

    // 4. Secondary Meshing Pinion Gear (gear_pivot on right side -X, counter-rotating)
    const pinionX = -(L.rGear + L.rPinion - 0.016 * S);
    const pinionY = L.axleY - 0.04 * S;
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [pinionX, pinionY, L.chuckZ - 0.02 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: -96, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(8, L.rPinion, L.rPinion * 0.74, 0.46),
        0.072 * S,
        0.008 * S,
        { axis: 'z', bevelSegments: 1 }
    ));
    gearPivot.add(markNamedPart(makeMesh('drill_drive_pinion', pinionGeo, matSteelSpin)));
    pinionGeo.dispose();

    const pinionHubGeo = makeLatheProfile([[0, -0.055 * S], [0.044 * S, -0.055 * S], [0.044 * S, 0.055 * S], [0, 0.055 * S]], 10);
    pinionHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('drill_pinion_hub', pinionHubGeo, matDarkSpin));
    pinionHubGeo.dispose();

    // Pinion shaft connecting to housing
    makeStrutBetween(
        'drill_pinion_drive_shaft',
        [pinionX, pinionY, L.chuckZ - 0.05 * S],
        [pinionX, pinionY, L.housingZ + 0.16 * S],
        0.030 * S,
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    // 5. Optional Asymmetric Left-Side Pressurized Coolant Tank & Circular Gauge (hasCoolantTank)
    if (L.hasCoolantTank) {
        const tankX = L.housingW * 0.5 + L.rTank + 0.045 * S;
        const tankBaseY = L.sledY + 0.14 * S;
        const tankZ = L.housingZ - 0.04 * S;

        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.04 * S],
            [L.rTank, L.tankH - 0.06 * S], [L.rTank * 0.78, L.tankH],
            [0.042 * S, L.tankH + 0.02 * S], [0.042 * S, L.tankH + 0.065 * S], [0, L.tankH + 0.065 * S]
        ], lodSeg(16, 10));
        const tankMesh = markNamedPart(makeMesh('drill_coolant_tank', tankGeo, matTank));
        tankMesh.position.set(tankX, tankBaseY, tankZ);
        animGroup.add(tankMesh);
        tankGeo.dispose();

        const strapGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.012 * S, 8, 16);
        strapGeo.rotateX(Math.PI * 0.5);
        for (let st = 0; st < 2; st++) {
            const sy = tankBaseY + (0.11 + st * 0.22) * S;
            const strap = makeMesh(`drill_tank_strap_${st + 1}`, strapGeo, matIron);
            strap.position.set(tankX, sy, tankZ);
            animGroup.add(strap);
            makeStrutBetween(
                `drill_tank_bracket_${st + 1}`,
                [L.housingW * 0.46, sy, tankZ],
                [tankX - L.rTank * 0.85, sy, tankZ],
                0.020 * S,
                matIron,
                { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
            );
        }
        strapGeo.dispose();

        // Circular Pressure Gauge Dial (front-facing +Z cap)
        const gaugeCaseGeo = makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [0, 0.036 * S]
        ], 16);
        gaugeCaseGeo.rotateX(Math.PI * 0.5);
        const gaugeCase = markNamedPart(makeMesh('drill_pressure_gauge_case', gaugeCaseGeo, matBrass));
        gaugeCase.position.set(tankX, tankBaseY + L.tankH + 0.035 * S, tankZ + 0.045 * S);
        animGroup.add(gaugeCase);
        gaugeCaseGeo.dispose();

        const matGaugeDial = makeCanvasDecal('mat_drill_pressure_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#F6F1E6';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#242933';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#D93829';
            ctx2d.lineWidth = 16;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.2, Math.PI * 0.25);
            ctx2d.stroke();
            ctx2d.strokeStyle = '#181C24';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.5);
            ctx2d.lineTo(w * 0.76, h * 0.32);
            ctx2d.stroke();
            ctx2d.fillStyle = '#181C24';
            ctx2d.font = 'bold 30px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
        }, { width: 256, height: 256, clipCircle: true });
        const dialSize = L.rGauge * 1.76;
        mountSurfaceDecal('drill_pressure_dial', gaugeCase, matGaugeDial, [dialSize, dialSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Curved Insulated Coolant Hose into Motor Housing
        const hosePts = [
            [tankX, tankBaseY + L.tankH + 0.04 * S, tankZ - 0.01 * S],
            [tankX - 0.02 * S, tankBaseY + L.tankH + 0.14 * S, tankZ - 0.08 * S],
            [L.housingW * 0.42, L.axleY + 0.22 * S, tankZ - 0.12 * S],
            [L.housingW * 0.34, L.axleY + 0.14 * S, tankZ - 0.12 * S]
        ];
        const hoseGeo = makeTaperedTube(hosePts, 0.022 * S, 12, 8);
        animGroup.add(makeMesh('drill_coolant_hose', hoseGeo, matRubber));
    }

    // 6. Optional Overhead Protective Roll-Cage & Front Slag Deflector (hasShieldCage)
    if (L.hasShieldCage) {
        const cageTopY = L.axleY + L.housingH * 0.5 + 0.22 * S;
        const cageFrontZ = L.housingZ + L.housingD * 0.46;
        const cageRearZ = L.housingZ - L.housingD * 0.46;
        for (const sx of [-1, 1]) {
            const cx = sx * (L.housingW * 0.5 + 0.045 * S);
            const railPts = [
                [cx, L.sledY + 0.02 * S, cageRearZ],
                [cx, cageTopY - 0.06 * S, cageRearZ - 0.04 * S],
                [cx, cageTopY, cageRearZ + 0.06 * S],
                [cx, cageTopY, cageFrontZ - 0.04 * S],
                [cx, cageTopY - 0.07 * S, cageFrontZ + 0.04 * S],
                [cx, L.sledY + 0.02 * S, cageFrontZ]
            ];
            const cageRailGeo = makeTaperedTube(railPts, 0.024 * S, 16, 8);
            animGroup.add(makeMesh(`drill_rollcage_rail_${sx > 0 ? 'l' : 'r'}`, cageRailGeo, matIron));
        }

        for (let cb = 0; cb < 2; cb++) {
            const cz = cb === 0 ? cageRearZ + 0.12 * S : cageFrontZ - 0.10 * S;
            makeStrutBetween(
                `drill_rollcage_crossbar_${cb + 1}`,
                [-(L.housingW * 0.5 + 0.045 * S), cageTopY, cz],
                [L.housingW * 0.5 + 0.045 * S, cageTopY, cz],
                0.022 * S,
                matIron,
                { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
            );
        }

        // Top Crane Lifting Eye
        const bailGeo = new THREE.TorusGeometry(0.068 * S, 0.016 * S, 8, 14, Math.PI);
        const bail = markNamedPart(makeMesh('drill_lifting_bail', bailGeo, matBrass));
        bail.position.set(0, cageTopY, L.housingZ);
        animGroup.add(bail);
        bailGeo.dispose();

        // Sloped Front Slag Deflector Hood (strictly outside rotor sweep cylinder)
        const deflector = markNamedPart(makeMesh(
            'drill_slag_deflector',
            bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.032 * S, 0.24 * S, 0.010 * S, 1, 2.5)),
            matPrimary
        ));
        deflector.position.set(0, L.axleY + L.rGear + 0.10 * S, L.chuckZ + 0.06 * S);
        deflector.rotation.x = 0.28;
        animGroup.add(deflector);
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('turret_muzzle', rotorPivot, [0, 0, L.augerLen + 0.02 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-0.18 * S, L.axleY - 0.12 * S, L.housingZ - L.housingD * 0.47 - 0.14 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.18 * S, L.axleY - 0.12 * S, L.housingZ - L.housingD * 0.47 - 0.14 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([sledMesh, frontCradle], { name: 'col_drill_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([housing, endBell, consoleBox], { name: 'col_drill_housing', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([rotorPivot], { name: 'col_drill_auger', type: 'capsule', axis: 'z', parentNode: rotorPivot, layer: 'mechanism' });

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