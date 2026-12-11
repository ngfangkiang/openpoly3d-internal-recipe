// Asset: interlocking_cog_gear | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Precision interlocking multi-cog drive assembly on cast-iron gearbox frame with pitch-matched meshing, radial-Z AO, pressure dial & optional idler/flywheel.

export const meta = {
    id: 'interlocking_cog_gear',
    name: 'Interlocking Cog Gear',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports'],
    sceneTags: ['cog', 'gear', 'interlocking', 'clockwork', 'factory', 'steampunk', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_brass', options: ['factory_brass', 'cast_iron_steel', 'clockwork_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        teethCount: { type: 'number', group: 'proportion', default: 12, min: 10, max: 16, step: 2 },
        hasThirdCog: { type: 'boolean', group: 'structure', default: true },
        hasFlywheelCrank: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Brass Triple-Cog Drive',
            values: { colorway: 'factory_brass', accentColor: '', teethCount: 12, hasThirdCog: true, hasFlywheelCrank: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Twin-Cog Unit',
            values: { colorway: 'cast_iron_steel', accentColor: '', teethCount: 10, hasThirdCog: false, hasFlywheelCrank: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 16-Tooth Copper Train',
            values: { colorway: 'clockwork_copper', accentColor: '', teethCount: 16, hasThirdCog: true, hasFlywheelCrank: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Gearbox',
            values: { colorway: 'factory_brass', accentColor: '#00E5FF', teethCount: 12, hasThirdCog: true, hasFlywheelCrank: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Steel Cranked Twin Drive',
            values: { colorway: 'cast_iron_steel', accentColor: '#FF9E2C', teethCount: 14, hasThirdCog: false, hasFlywheelCrank: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: [
        'steam_pressure_valve_manifold',
        'brass_clockwork_escapement',
        'factory_conveyor_drive_unit',
        'pneumatic_piston_press'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_brass', 'cast_iron_steel', 'clockwork_copper'], 'factory_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const teethCount = clampInt(options.teethCount, 10, 16, 12);
    const hasThirdCog = options.hasThirdCog !== undefined ? Boolean(options.hasThirdCog) : true;
    const hasFlywheelCrank = options.hasFlywheelCrank !== undefined ? Boolean(options.hasFlywheelCrank) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, teethCount, hasThirdCog, hasFlywheelCrank, nightMode, scale: S });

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
        factory_brass: { frame: '#3A414A', gear1: '#D4A24C', gear2: '#B8C4D0', trim: '#C9923B', base: '#262B33', glow: '#FF9E2C' },
        cast_iron_steel: { frame: '#2E343D', gear1: '#C2CDD8', gear2: '#8B97A6', trim: '#D4A24C', base: '#20242B', glow: '#FF3B6B' },
        clockwork_copper: { frame: '#37302E', gear1: '#C8784A', gear2: '#DFB15B', trim: '#A9B6C4', base: '#262324', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const z1 = teethCount;
    const z2 = Math.max(6, teethCount - 4);
    const z3 = 8;
    const rPitch1 = 0.34 * S;
    const gearModule = (2 * rPitch1) / z1;
    const rOuter1 = rPitch1 + 0.52 * gearModule;
    const rInner1 = rPitch1 - 0.62 * gearModule;
    const rPitch2 = (gearModule * z2) * 0.5;
    const rOuter2 = rPitch2 + 0.52 * gearModule;
    const rInner2 = rPitch2 - 0.62 * gearModule;
    const rPitch3 = (gearModule * z3) * 0.5;
    const rOuter3 = rPitch3 + 0.52 * gearModule;
    const rInner3 = rPitch3 - 0.62 * gearModule;

    const baseH = 0.16 * S;
    const g1X = -0.14 * S;
    const g1Y = baseH + 0.46 * S;
    const ang12 = -0.20;
    const dist12 = rPitch1 + rPitch2 + 0.008 * S;
    const g2X = g1X + Math.cos(ang12) * dist12;
    const g2Y = g1Y + Math.sin(ang12) * dist12;
    const phase2 = ang12 * (1 + z1 / z2) + Math.PI * (1 - 1 / z2);

    const ang13 = 2.26;
    const dist13 = rPitch1 + rPitch3 + 0.008 * S;
    const g3X = g1X + Math.cos(ang13) * dist13;
    const g3Y = g1Y + Math.sin(ang13) * dist13;
    const phase3 = ang13 * (1 + z1 / z3) + Math.PI * (1 - 1 / z3);

    const L = strictLayout({
        S,
        z1, z2, z3,
        hasThirdCog, hasFlywheelCrank,
        baseW: 1.56 * S, baseH, baseD: 0.88 * S,
        frameW: 1.32 * S, frameH: 0.94 * S, frameD: 0.34 * S, frameZ: -0.14 * S,
        frameFrontZ: 0.03 * S, frameBackZ: -0.31 * S,
        gearZ: 0.21 * S, gearThick: 0.105 * S,
        rPitch1, rOuter1, rInner1, rHub1: 0.105 * S,
        rPitch2, rOuter2, rInner2, rHub2: 0.082 * S,
        rPitch3, rOuter3, rInner3, rHub3: 0.072 * S,
        g1X, g1Y, g2X, g2Y, g3X, g3Y,
        phase2, phase3,
        gaugeX: 0.44 * S, gaugeY: baseH + 0.82 * S, rGauge: 0.115 * S, rGaugeFace: 0.095 * S,
        portY: baseH + 0.44 * S,
        flywheelX: 0.78 * S, flywheelY: baseH + 0.48 * S, flywheelZ: -0.14 * S, rFlywheel: 0.24 * S
    });

    const matBase = makeMat('mat_cog_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_cog_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matGear1 = makeMat('mat_cog_primary', 'metal_hardware', {
        color: pal.gear1, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGear2 = makeMat('mat_cog_secondary', 'metal_hardware', {
        color: pal.gear2, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
    });
    const matGearHub = makeMat('mat_cog_hub', 'metal_hardware', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_z'
    });
    const matFlywheel = makeMat('mat_cog_flywheel', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
    });
    const matTrim = makeMat('mat_cog_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_cog_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cog_base) matByName.mat_cog_base.color.set(p.base);
        if (matByName.mat_cog_frame) matByName.mat_cog_frame.color.set(p.frame);
        if (matByName.mat_cog_primary) matByName.mat_cog_primary.color.set(p.gear1);
        if (matByName.mat_cog_secondary) matByName.mat_cog_secondary.color.set(p.gear2);
        if (matByName.mat_cog_hub) matByName.mat_cog_hub.color.set(p.frame);
        if (matByName.mat_cog_flywheel) matByName.mat_cog_flywheel.color.set(p.trim);
        if (matByName.mat_cog_trim) matByName.mat_cog_trim.color.set(p.trim);
        if (matByName.mat_cog_beacon) {
            matByName.mat_cog_beacon.color.set(g);
            setDayEmissive(matByName.mat_cog_beacon, g, 0.30);
            setNightEmissive(matByName.mat_cog_beacon, g, 1.55);
        }
    });

    // 1. Heavy plinth base + rubber feet + anchor bolts
    const basePlinth = markNamedPart(makeMesh('cog_concrete_base', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.5), matBase));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const subBed = makeMesh('cog_steel_bedplate', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.14 * S, 0.042 * S, L.baseD - 0.14 * S, 0.012 * S, 2, 2.5)), matFrame);
    subBed.position.set(0, L.baseH + 0.015 * S, -0.02 * S);
    animGroup.add(subBed);

    const boltGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.009 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`cog_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
            bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, sz * (L.baseD * 0.38));
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Main cast-iron gearbox frame + recessed rear bay + cooling fins + side pipe ports
    const mainFrame = markNamedPart(makeMesh('cog_gearbox_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.frameH, L.frameD, 0.036 * S, 2, 2.55)), matFrame));
    mainFrame.position.set(0, L.baseH + L.frameH * 0.5 - 0.01 * S, L.frameZ);
    animGroup.add(mainFrame);

    const topCap = makeMesh('cog_frame_top_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - 0.10 * S, 0.055 * S, L.frameD + 0.04 * S, 0.016 * S, 2, 2.5)), matFrame);
    topCap.position.set(0, L.baseH + L.frameH + 0.01 * S, L.frameZ);
    animGroup.add(topCap);

    const rearBayGeo = makeRecessedPanel(0.86 * S, 0.56 * S, 0.07 * S, 0.065 * S, 0.042 * S, 0.012 * S, { upAxis: '-z' });
    const rearBay = markNamedPart(makeMesh('cog_rear_inspection_bay', rearBayGeo, matFrame));
    rearBay.position.set(0, L.baseH + 0.48 * S, L.frameBackZ - 0.028 * S);
    animGroup.add(rearBay);
    rearBayGeo.dispose();

    const finGeo = makeRoundedBox(0.68 * S, 0.028 * S, 0.055 * S, 0.007 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`cog_rear_fin_${f + 1}`, finGeo, matTrim);
        fin.position.set(0, L.baseH + 0.30 * S + f * 0.12 * S, L.frameBackZ - 0.032 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const gussetGeo = makeRoundedBox(0.14 * S, 0.26 * S, 0.18 * S, 0.018 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const gusset = makeMesh(`cog_frame_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matFrame);
        gusset.position.set(sx * (L.frameW * 0.5 + 0.04 * S), L.baseH + 0.12 * S, L.frameZ);
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.155 * S, 0], [0.155 * S, 0.036 * S], [0.118 * S, 0.036 * S],
        [0.118 * S, 0.14 * S], [0.088 * S, 0.14 * S], [0, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        if (sgn > 0 && hasFlywheelCrank) continue;
        const portMesh = markNamedPart(makeMesh(`cog_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.frameW * 0.5 - 0.01 * S), L.portY, L.frameZ);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // 3. Helper to build a precision spoked interlocking cog + shaft housing
    const buildSpokedCog = (prefix, pivotNode, hostNode, rOuter, rInner, rHub, teeth, spokeCount, matWheel) => {
        const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(teeth, rOuter, rInner, 0.44), L.gearThick, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
        hostNode.add(markNamedPart(makeMesh(`${prefix}_wheel`, cogGeo, matWheel)));
        cogGeo.dispose();

        const rimRingGeo = new THREE.TorusGeometry(rInner * 0.84, 0.018 * S, 8, 22);
        const rimFront = makeMesh(`${prefix}_rim_f`, rimRingGeo, matWheel);
        rimFront.position.z = L.gearThick * 0.5 + 0.008 * S;
        const rimBack = makeMesh(`${prefix}_rim_b`, rimRingGeo, matWheel);
        rimBack.position.z = -L.gearThick * 0.5 - 0.008 * S;
        hostNode.add(rimFront, rimBack);
        rimRingGeo.dispose();

        const spokeLen = Math.max(0.06 * S, rInner * 0.86 - rHub * 0.85);
        const spokeGeo = makeRoundedBox(spokeLen, 0.034 * S, L.gearThick * 0.72, 0.008 * S, 1, 2.5);
        for (let i = 0; i < spokeCount; i++) {
            const a = (i / spokeCount) * Math.PI * 2;
            const spoke = makeMesh(`${prefix}_spoke_${i + 1}`, spokeGeo, matGearHub);
            const rMid = rHub * 0.82 + spokeLen * 0.5;
            spoke.position.set(Math.cos(a) * rMid, Math.sin(a) * rMid, 0);
            spoke.rotation.z = a;
            hostNode.add(spoke);
        }
        spokeGeo.dispose();

        const hubGeo = makeLatheProfile([
            [0, -L.gearThick * 0.78], [rHub * 1.12, -L.gearThick * 0.78],
            [rHub * 1.12, L.gearThick * 0.55], [rHub * 0.82, L.gearThick * 0.72],
            [rHub * 0.82, L.gearThick * 0.94], [rHub * 0.42, L.gearThick * 1.02], [0, L.gearThick * 1.02]
        ], 14);
        hubGeo.rotateX(Math.PI * 0.5);
        hostNode.add(makeMesh(`${prefix}_hub`, hubGeo, matGearHub));
        hubGeo.dispose();

        const nutGeo = makeRoundedBox(rHub * 0.62, rHub * 0.62, 0.036 * S, 0.008 * S, 1, 2.4);
        const nut = makeMesh(`${prefix}_cap_nut`, nutGeo, matWheel);
        nut.position.z = L.gearThick * 0.98;
        hostNode.add(nut);
        nutGeo.dispose();

        const bossGeo = makeLatheProfile([
            [0, 0], [rHub * 1.38, 0], [rHub * 1.38, 0.055 * S],
            [rHub * 0.95, 0.08 * S], [rHub * 0.95, 0.21 * S], [0, 0.21 * S]
        ], 14);
        bossGeo.rotateX(Math.PI * 0.5);
        const boss = makeMesh(`${prefix}_shaft_boss`, bossGeo, matFrame);
        boss.position.set(pivotNode.position.x, pivotNode.position.y, L.frameFrontZ - 0.02 * S);
        animGroup.add(boss);
        bossGeo.dispose();
    };

    // 4. Primary Driver Cog (gear_pivot)
    const primaryPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.g1X, L.g1Y, L.gearZ], {
        role: 'primary_cog', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    buildSpokedCog('cog_primary', primaryPivot, primaryPivot, L.rOuter1, L.rInner1, L.rHub1, L.z1, 5, matGear1);

    // 5. Secondary Interlocking Driven Cog (gear_secondary_pivot, opposite spin & exact mesh phase)
    const secondaryPivot = markNamedPart(mountPivotAtLocal('gear_secondary_pivot', animGroup, [L.g2X, L.g2Y, L.gearZ], {
        role: 'secondary_cog', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: Number((-16 * (L.z1 / L.z2)).toFixed(2)), spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const secondaryOffset = makeOffsetGroup(secondaryPivot, 'gear_secondary_offset', { rot: [0, 0, L.phase2] });
    buildSpokedCog('cog_secondary', secondaryPivot, secondaryOffset, L.rOuter2, L.rInner2, L.rHub2, L.z2, 4, matGear2);

    // 6. Optional Third Interlocking Idler Cog (rotor_pivot) + upper bearing turret + oil cup
    if (L.hasThirdCog) {
        const turretStrut = makeStrutBetween('cog_idler_mount_arm', [L.g1X - 0.28 * S, L.baseH + 0.86 * S, L.frameZ + 0.08 * S], [L.g3X, L.g3Y, L.frameFrontZ - 0.02 * S], [0.085 * S, 0.072 * S], matFrame, { embed: 0.03 * S, parent: animGroup });
        markNamedPart(turretStrut);

        const idlerPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.g3X, L.g3Y, L.gearZ], {
            role: 'idler_cog', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: Number((-16 * (L.z1 / L.z3)).toFixed(2)), spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const idlerOffset = makeOffsetGroup(idlerPivot, 'gear_idler_offset', { rot: [0, 0, L.phase3] });
        buildSpokedCog('cog_idler', idlerPivot, idlerOffset, L.rOuter3, L.rInner3, L.rHub3, L.z3, 4, matGear2);

        const oilCupGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.024 * S, 0.04 * S], [0.048 * S, 0.055 * S],
            [0.048 * S, 0.115 * S], [0.056 * S, 0.125 * S], [0, 0.132 * S]
        ], 10);
        const oilCup = makeMesh('cog_idler_oil_cup', oilCupGeo, matTrim);
        oilCup.position.set(L.g3X, L.g3Y + L.rHub3 * 1.25, L.frameFrontZ + 0.05 * S);
        animGroup.add(oilCup);
        oilCupGeo.dispose();
    }

    // 7. Optional Side Flywheel & Hand Crank (asymmetric right-side silhouette)
    if (L.hasFlywheelCrank) {
        const sideBossGeo = makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0.068 * S, 0.045 * S], [0.068 * S, 0.17 * S], [0, 0.17 * S]
        ], 12);
        const sideBoss = makeMesh('cog_flywheel_boss', sideBossGeo, matFrame);
        sideBoss.rotation.z = -Math.PI * 0.5;
        sideBoss.position.set(L.frameW * 0.5 - 0.02 * S, L.flywheelY, L.flywheelZ);
        animGroup.add(sideBoss);
        sideBossGeo.dispose();

        const fwPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [L.flywheelX, L.flywheelY, L.flywheelZ], {
            role: 'flywheel_spinner', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-360, 360] },
            idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
        }));
        const fwRimGeo = new THREE.TorusGeometry(L.rFlywheel, 0.028 * S, 10, 20);
        fwRimGeo.rotateY(Math.PI * 0.5);
        fwPivot.add(markNamedPart(makeMesh('cog_flywheel_rim', fwRimGeo, matFlywheel)));
        fwRimGeo.dispose();

        const fwSpokeGeo = makeRoundedBox(0.028 * S, L.rFlywheel * 1.92, 0.028 * S, 0.007 * S, 1, 2.5);
        const fsp1 = makeMesh('cog_flywheel_spoke_1', fwSpokeGeo, matGearHub);
        const fsp2 = makeMesh('cog_flywheel_spoke_2', fwSpokeGeo, matGearHub);
        fsp2.rotation.x = Math.PI * 0.5;
        fwPivot.add(fsp1, fsp2);
        fwSpokeGeo.dispose();

        const handleGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.032 * S, 0.09 * S], [0.022 * S, 0.125 * S], [0, 0.13 * S]], 10);
        const handle = makeMesh('cog_crank_handle', handleGeo, matFlywheel);
        handle.rotation.z = -Math.PI * 0.5;
        handle.position.set(0.015 * S, L.rFlywheel * 0.82, 0);
        fwPivot.add(handle);
        handleGeo.dispose();
    }

    // 8. Circular Pressure Gauge + Status Beacon + Spec Plate Decal
    const gaugeGeo = makeLatheProfile([
        [0, -0.055 * S], [L.rGauge, -0.055 * S], [L.rGauge, 0.045 * S],
        [L.rGaugeFace, 0.045 * S], [0, 0.045 * S]
    ], 18);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeHousing = markNamedPart(makeMesh('cog_pressure_gauge_housing', gaugeGeo, matTrim));
    gaugeHousing.position.set(L.gaugeX, L.gaugeY, L.frameFrontZ + 0.038 * S);
    animGroup.add(gaugeHousing);
    gaugeGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_cog_gauge_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const ang = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 7 ? '#FF3B6B' : '#B8C4D0';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.06, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    mountSurfaceDecal('cog_pressure_gauge_face', gaugeHousing, matGaugeDial, [L.rGaugeFace * 1.72, L.rGaugeFace * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const matStencil = makeCanvasDecal('mat_cog_hazard_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = -2; i < 10; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 48, 0); ctx2d.lineTo(i * 48 + 22, 0);
            ctx2d.lineTo(i * 48 - 10, h * 0.30); ctx2d.lineTo(i * 48 - 32, h * 0.30);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DRIVE UNIT 16C', w * 0.5, h * 0.74, w * 0.88);
    }, { width: 256, height: 128 });
    mountSurfaceDecal('cog_base_spec_plate', basePlinth, matStencil, [0.42 * S, 0.11 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.036 * S], [0.052 * S, 0.058 * S], [0, 0.058 * S]], 12);
    const beaconBase = makeMesh('cog_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(0.36 * S, L.baseH + L.frameH + 0.032 * S, L.frameZ);
    const beaconDome = markNamedPart(makeMesh('cog_status_beacon', new THREE.SphereGeometry(0.058 * S, 12, 10), matGlow, false));
    beaconDome.position.set(0.36 * S, L.baseH + L.frameH + 0.10 * S, L.frameZ);
    animGroup.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // 9. Standard Machinery Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.frameW * 0.5 + 0.13 * S), L.portY, L.frameZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.frameW * 0.5 + 0.13 * S, L.portY, L.frameZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addAutoCollider([basePlinth, subBed], { name: 'col_cog_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([mainFrame, primaryPivot, secondaryPivot], { name: 'col_cog_drive', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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