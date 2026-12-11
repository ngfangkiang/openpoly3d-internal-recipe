// Asset: laser_beam_emitter | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Hardware: turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot -> rotor_pivot + core_pivot + 2x look_at_pair pistons

export const meta = {
    id: 'laser_beam_emitter',
    name: 'Laser Beam Emitter',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'turret_aim', 'pipe_ports', 'energy_emitter'],
    sceneTags: ['laser', 'emitter', 'beam', 'sci-fi', 'space', 'turret', 'machinery', 'optics'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'hazard_titanium', 'stealth_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        finCount: { type: 'number', group: 'proportion', default: 6, min: 4, max: 8, step: 2 },
        hasCapacitorPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Precision Emitter',
            values: { colorway: 'orbital_white', accentColor: '', finCount: 6, hasCapacitorPods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact 4-Vane Rig',
            values: { colorway: 'hazard_titanium', accentColor: '', finCount: 4, hasCapacitorPods: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy 8-Vane Siege Emitter',
            values: { colorway: 'stealth_obsidian', accentColor: '#FF3B6B', finCount: 8, hasCapacitorPods: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Beam Charge',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', finCount: 6, hasCapacitorPods: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Stripped Titanium Array',
            values: { colorway: 'hazard_titanium', accentColor: '#FF9E2C', finCount: 8, hasCapacitorPods: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['beam_mirror_relay', 'cryo_capacitor_bank', 'orbital_sensor_dish', 'plasma_conduit_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, buildTelescopingPiston,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'hazard_titanium', 'stealth_obsidian'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const finCount = clampInt(options.finCount, 4, 8, 6);
    const hasCapacitorPods = options.hasCapacitorPods !== undefined ? Boolean(options.hasCapacitorPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, finCount, hasCapacitorPods, nightMode, scale: S });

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
        orbital_white: { armor: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', base: '#252A33', glow: '#00E5FF', glass: '#8FD3F4' },
        hazard_titanium: { armor: '#525B68', frame: '#2E343E', metal: '#D4A24C', base: '#22262E', glow: '#FF9E2C', glass: '#A7E0F8' },
        stealth_obsidian: { armor: '#2C333E', frame: '#1F242C', metal: '#92A0B2', base: '#191D24', glow: '#FF3B6B', glass: '#90C8F0' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        finCount,
        hasCapacitorPods: hasCapacitorPods ? 1 : 0,
        smooth: roleProfile.smoothness || 2.55,
        baseW: 1.24 * S,
        baseH: 0.16 * S,
        baseD: 1.24 * S,
        pedestalH: 0.24 * S,
        slewY: 0.40 * S,
        rSlew: 0.44 * S,
        rDeck: 0.40 * S,
        deckH: 0.10 * S,
        yokeHalfX: 0.34 * S,
        yokeW: 0.11 * S,
        yokeD: 0.26 * S,
        trunnionLocalY: 0.48 * S,
        chassisW: 0.48 * S,
        chassisH: 0.38 * S,
        chassisD: 0.82 * S,
        barrelMountZ: 0.40 * S,
        barrelLen: 0.50 * S,
        rBarrel: 0.155 * S,
        rotorLocalZ: 0.42 * S,
        rRotor: 0.195 * S,
        rLens: 0.115 * S,
        muzzleLocalZ: 0.56 * S,
        rCore: 0.085 * S,
        rPod: 0.095 * S,
        podLen: 0.44 * S,
        portX: 0.56 * S,
        portY: 0.24 * S,
        rFlange: 0.125 * S
    });

    const matBase = makeMat('mat_laser_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_laser_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matArmor = makeMat('mat_laser_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.32, metalness: 0.34, hdrMetalness: 0.66, microKind: 'panel_lines'
    });
    const matSlewGear = makeMat('mat_laser_slew_gear', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotor = makeMat('mat_laser_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matChrome = makeMat('mat_laser_chrome', 'secondary_trim', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlass = makeMat('mat_laser_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.42,
        depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_laser_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_laser_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#D4A24C';
        for (let i = 0; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(22 + i * 32, 22);
            ctx2d.lineTo(38 + i * 32, 22);
            ctx2d.lineTo(26 + i * 32, 48);
            ctx2d.lineTo(10 + i * 32, 48);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CLASS-4 LASER', w * 0.5, h * 0.62, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('OPTICAL EMITTER MK-IV', w * 0.5, h * 0.84, w - 48);
    }, {
        width: 512, height: 192, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matGauge = makeCanvasDecal('mat_laser_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.8, Math.PI * 1.9);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MW', w * 0.5, h * 0.76, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_laser_telemetry', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1722';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.strokeStyle = '#2B4058';
        ctx2d.lineWidth = 2;
        for (let g = 1; g <= 3; g++) {
            ctx2d.beginPath();
            ctx2d.moveTo(20, (h * g) / 4);
            ctx2d.lineTo(w - 20, (h * g) / 4);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.moveTo(26, h * 0.62);
        ctx2d.lineTo(w * 0.32, h * 0.38);
        ctx2d.lineTo(w * 0.56, h * 0.55);
        ctx2d.lineTo(w * 0.88, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BEAM LOCK 99.4%', w * 0.5, h * 0.84, w - 44);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_laser_base) matByName.mat_laser_base.color.set(p.base);
        if (matByName.mat_laser_frame) matByName.mat_laser_frame.color.set(p.frame);
        if (matByName.mat_laser_armor) matByName.mat_laser_armor.color.set(p.armor);
        if (matByName.mat_laser_slew_gear) matByName.mat_laser_slew_gear.color.set(p.metal);
        if (matByName.mat_laser_rotor) matByName.mat_laser_rotor.color.set(p.metal);
        if (matByName.mat_laser_glass) matByName.mat_laser_glass.color.set(p.glass);
        if (matByName.mat_laser_emissive) {
            matByName.mat_laser_emissive.color.set(g);
            setDayEmissive(matByName.mat_laser_emissive, g, 0.40);
            setNightEmissive(matByName.mat_laser_emissive, g, 1.65);
        }
        if (matByName.mat_laser_plaque) {
            setDayEmissive(matByName.mat_laser_plaque, g, 0.18);
            setNightEmissive(matByName.mat_laser_plaque, g, 0.95);
        }
        if (matByName.mat_laser_gauge) {
            setDayEmissive(matByName.mat_laser_gauge, g, 0.20);
            setNightEmissive(matByName.mat_laser_gauge, g, 1.15);
        }
        if (matByName.mat_laser_telemetry) {
            setDayEmissive(matByName.mat_laser_telemetry, g, 0.25);
            setNightEmissive(matByName.mat_laser_telemetry, g, 1.25);
        }
    });

    // 1. Static Base Plinth & Power Conduit Manifold
    const baseGroup = makeGroup('laser_base_group');
    animGroup.add(baseGroup);

    const basePlinth = markNamedPart(makeMesh(
        'laser_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.035 * S, 2, L.smooth, 0.94)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(basePlinth);

    const basePedestal = markNamedPart(makeMesh(
        'laser_base_pedestal',
        bakeConvexEdgeHighlight(makeRoundedBox(0.94 * S, L.pedestalH, 0.94 * S, 0.03 * S, 2, L.smooth, 0.90)),
        matFrame
    ));
    basePedestal.position.set(0, L.baseH + L.pedestalH * 0.5 - 0.01 * S, 0);
    baseGroup.add(basePedestal);

    mountSurfaceDecal('laser_front_plaque', basePedestal, matPlaque, [0.46 * S, 0.17 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: baseGroup
    });

    const footGeo = makeRoundedBox(0.22 * S, 0.06 * S, 0.22 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.028 * S], [0.024 * S, 0.042 * S], [0, 0.042 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`laser_anchor_foot_${tag}`, footGeo, matFrame);
            foot.position.set(sx * 0.54 * S, 0.03 * S, sz * 0.54 * S);
            const bolt = makeMesh(`laser_anchor_bolt_${tag}`, boltGeo, matChrome);
            bolt.position.set(sx * 0.54 * S, 0.056 * S, sz * 0.54 * S);
            baseGroup.add(foot, bolt);
        }
    }
    footGeo.dispose();
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.16 * S, 0], [0.16 * S, 0.04 * S],
        [L.rFlange, 0.04 * S], [L.rFlange, 0.16 * S], [0.08 * S, 0.16 * S], [0, 0.14 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const port = makeMesh(`laser_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matSlewGear);
        port.rotation.z = -sx * Math.PI * 0.5;
        port.position.set(sx * 0.42 * S, L.portY, 0);
        baseGroup.add(port);
    }
    flangeGeo.dispose();

    const rearJunction = makeMesh(
        'laser_rear_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.20 * S, 0.18 * S, 0.02 * S, 1, 2.5)),
        matArmor
    );
    rearJunction.position.set(0, L.baseH + 0.09 * S, -0.50 * S);
    baseGroup.add(rearJunction);

    // 2. Turret Yaw Pedestal & Trunnion Yoke (360-deg Rotary Yaw)
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.88, 0.48), 0.065 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewGear = markNamedPart(makeMesh('laser_slew_ring_gear', slewGearGeo, matSlewGear));
    slewGear.position.set(0, 0.025 * S, 0);
    turretYaw.add(slewGear);
    slewGearGeo.dispose();

    const deckGeo = makeLatheProfile([
        [0, 0.05 * S], [L.rDeck, 0.05 * S], [L.rDeck, 0.05 * S + L.deckH * 0.8],
        [L.rDeck * 0.92, 0.05 * S + L.deckH], [0, 0.05 * S + L.deckH]
    ], 18);
    const turntableDeck = markNamedPart(makeMesh('laser_turntable_deck', deckGeo, matArmor));
    turretYaw.add(turntableDeck);
    deckGeo.dispose();

    const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, 0.44 * S, L.yokeD, 0.022 * S, 2, L.smooth, 0.86));
    const trunnionCapGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.095 * S, 0.038 * S], [0.072 * S, 0.052 * S], [0, 0.052 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const yoke = markNamedPart(makeMesh(`laser_yoke_arm_${sideTag}`, yokeGeo, matArmor));
        yoke.position.set(sx * L.yokeHalfX, 0.32 * S, 0);
        const cap = makeMesh(`laser_trunnion_cap_${sideTag}`, trunnionCapGeo, matSlewGear);
        cap.rotation.z = -sx * Math.PI * 0.5;
        cap.position.set(sx * (L.yokeHalfX + L.yokeW * 0.48), L.trunnionLocalY, 0);
        turretYaw.add(yoke, cap);
    }
    yokeGeo.dispose();
    trunnionCapGeo.dispose();

    const rearCounterweight = makeMesh(
        'laser_turret_counterweight',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.22 * S, 0.24 * S, 0.024 * S, 2, L.smooth)),
        matFrame
    );
    rearCounterweight.position.set(0, 0.22 * S, -0.30 * S);
    turretYaw.add(rearCounterweight);

    const rearVent = makeMesh(
        'laser_turret_rear_vent',
        makeRecessedPanel(0.40 * S, 0.14 * S, 0.06 * S, 0.024 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' }),
        matArmor
    );
    rearVent.position.set(0, 0.22 * S, -0.43 * S);
    turretYaw.add(rearVent);

    const gaugeDialGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.088 * S, 0.036 * S], [0.078 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const gaugeHousing = makeMesh('laser_yoke_gauge_dial', gaugeDialGeo, matFrame);
    gaugeHousing.rotation.z = -Math.PI * 0.5;
    gaugeHousing.position.set(L.yokeHalfX + L.yokeW * 0.45, 0.26 * S, 0.06 * S);
    turretYaw.add(gaugeHousing);
    gaugeDialGeo.dispose();

    mountSurfaceDecal('laser_pressure_gauge_face', gaugeHousing, matGauge, [0.135 * S, 0.135 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.005 * S, parent: turretYaw
    });

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.048 * S, 0.035 * S], [0.034 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const beaconBase = makeMesh('laser_beacon_base', beaconBaseGeo, matFrame);
    beaconBase.position.set(-L.yokeHalfX, 0.53 * S, -0.05 * S);
    const beaconDome = makeMesh('laser_status_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-L.yokeHalfX, 0.595 * S, -0.05 * S);
    turretYaw.add(beaconBase, beaconDome);
    beaconBaseGeo.dispose();

    // 3. Pitching Laser Emitter Chassis & Energy Core
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 15] }
    }));

    for (const sx of [-1, 1]) {
        buildTelescopingPiston(
            `laser_elev_piston_${sx > 0 ? 'l' : 'r'}`,
            turretYaw,
            [sx * 0.21 * S, 0.14 * S, 0.24 * S],
            barrelPitch,
            [sx * 0.21 * S, -0.17 * S, 0.28 * S],
            [0.032 * S, 0.018 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.016 * S, maxStrokeRatio: 0.65 }
        );
    }

    const emitterHousing = markNamedPart(makeMesh(
        'laser_emitter_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.038 * S, 2, L.smooth)),
        matArmor
    ));
    emitterHousing.position.set(0, 0, 0.02 * S);
    barrelPitch.add(emitterHousing);

    const topConsole = makeMesh(
        'laser_top_diagnostics_bay',
        makeRecessedPanel(0.28 * S, 0.055 * S, 0.24 * S, 0.022 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }),
        matFrame
    );
    topConsole.position.set(0, L.chassisH * 0.5 + 0.012 * S, -0.18 * S);
    barrelPitch.add(topConsole);

    mountSurfaceDecal('laser_telemetry_screen', topConsole, matScreen, [0.21 * S, 0.17 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, insideRecess: true, recessDepth: 0.022 * S, parent: barrelPitch
    });

    const finGeo = makeRoundedBox(0.38 * S, 0.032 * S, 0.09 * S, 0.008 * S, 1, 2.55);
    for (let i = 0; i < 4; i++) {
        const fin = makeMesh(`laser_rear_heatsink_${i + 1}`, finGeo, matFrame);
        fin.position.set(0, -0.11 * S + i * 0.072 * S, -0.41 * S);
        barrelPitch.add(fin);
    }
    finGeo.dispose();

    const rearExhaustGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.08 * S, 0.09 * S], [0, 0.09 * S]
    ], 14);
    const rearExhaust = makeMesh('laser_rear_thermal_exhaust', rearExhaustGeo, matSlewGear);
    rearExhaust.rotation.x = -Math.PI * 0.5;
    rearExhaust.position.set(0, 0, -0.42 * S);
    barrelPitch.add(rearExhaust);
    rearExhaustGeo.dispose();

    // Standard Energy Core Node (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitch, [0, L.chassisH * 0.5 + 0.065 * S, 0.14 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    crystalGeo.scale(0.85, 0.85, 1.55);
    const coreCrystal = markNamedPart(makeMesh('laser_energy_core_crystal', crystalGeo, matGlow, false));
    corePivot.add(coreCrystal);
    crystalGeo.dispose();

    const coreGlassGeo = new THREE.CylinderGeometry(L.rCore * 1.18, L.rCore * 1.18, 0.26 * S, 14, 1, false);
    coreGlassGeo.rotateX(Math.PI * 0.5);
    const coreGlass = makeMesh('laser_core_containment_tube', coreGlassGeo, matGlass, false);
    coreGlass.position.set(0, L.chassisH * 0.5 + 0.065 * S, 0.14 * S);
    barrelPitch.add(coreGlass);
    coreGlassGeo.dispose();

    const coreCapGeo = makeLatheProfile([[0, 0], [L.rCore * 1.32, 0], [L.rCore * 1.32, 0.045 * S], [L.rCore * 1.10, 0.06 * S], [0, 0.06 * S]], 12);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`laser_core_collar_${sz > 0 ? 'f' : 'b'}`, coreCapGeo, matFrame);
        cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
        cap.position.set(0, L.chassisH * 0.5 + 0.065 * S, 0.14 * S + sz * 0.125 * S);
        barrelPitch.add(cap);
    }
    coreCapGeo.dispose();

    // Optional Side Cryo-Capacitor Pods (Mounted forward of yoke arms for full pitch clearance)
    if (hasCapacitorPods) {
        const podGeo = makeLatheProfile([
            [0, -L.podLen * 0.5], [L.rPod * 0.72, -L.podLen * 0.5], [L.rPod, -L.podLen * 0.36],
            [L.rPod, L.podLen * 0.36], [L.rPod * 0.72, L.podLen * 0.5], [0, L.podLen * 0.5]
        ], 14);
        const podBandGeo = new THREE.TorusGeometry(L.rPod * 1.03, 0.014 * S, 8, 16);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const podX = sx * (L.chassisW * 0.5 + L.rPod + 0.055 * S);
            const podZ = 0.28 * S;
            const pod = markNamedPart(makeMesh(`laser_capacitor_pod_${sideTag}`, podGeo, matArmor));
            pod.rotation.x = Math.PI * 0.5;
            pod.position.set(podX, 0.02 * S, podZ);
            barrelPitch.add(pod);

            const band = makeMesh(`laser_capacitor_ring_${sideTag}`, podBandGeo, matGlow, false);
            band.position.set(podX, 0.02 * S, podZ + 0.08 * S);
            barrelPitch.add(band);

            makeStrutBetween(
                `laser_pod_bracket_f_${sideTag}`,
                [sx * L.chassisW * 0.45, 0.02 * S, podZ + 0.11 * S],
                [podX, 0.02 * S, podZ + 0.11 * S],
                0.026 * S, matFrame, { embed: 0.02 * S, parent: barrelPitch }
            );
            makeStrutBetween(
                `laser_pod_bracket_b_${sideTag}`,
                [sx * L.chassisW * 0.45, 0.02 * S, podZ - 0.11 * S],
                [podX, 0.02 * S, podZ - 0.11 * S],
                0.026 * S, matFrame, { embed: 0.02 * S, parent: barrelPitch }
            );
        }
        podGeo.dispose();
        podBandGeo.dispose();
    }

    // 4. Recoil Slide & Spinning Focusing Aperture Rotor
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, L.barrelMountZ], {
        role: 'recoil_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-0.08 * S, 0] }, slideAxis: [0, 0, 1], defaultOpenRatio: 0
    }));

    const barrelGeo = makeLatheProfile([
        [0, -0.04 * S], [L.rBarrel * 1.18, -0.04 * S], [L.rBarrel * 1.18, 0.08 * S],
        [L.rBarrel, 0.12 * S], [L.rBarrel, L.barrelLen * 0.78],
        [L.rBarrel * 1.10, L.barrelLen * 0.84], [L.rBarrel * 1.10, L.barrelLen],
        [L.rLens * 0.92, L.barrelLen], [L.rLens * 0.92, L.barrelLen - 0.06 * S], [0, L.barrelLen - 0.06 * S]
    ], 18);
    barrelGeo.rotateX(Math.PI * 0.5);
    const barrelShroud = markNamedPart(makeMesh('laser_optical_barrel', barrelGeo, matFrame));
    recoilPivot.add(barrelShroud);
    barrelGeo.dispose();

    const diodeGeo = new THREE.SphereGeometry(L.rLens * 0.62, 12, 10);
    const diodeMesh = makeMesh('laser_emitter_diode', diodeGeo, matGlow, false);
    diodeMesh.position.set(0, 0, L.barrelLen - 0.05 * S);
    recoilPivot.add(diodeMesh);
    diodeGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(L.rLens, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.45);
    lensGeo.rotateX(Math.PI * 0.5);
    const lensMesh = markNamedPart(makeMesh('laser_focusing_lens', lensGeo, matGlass, false));
    lensMesh.position.set(0, 0, L.barrelLen - 0.03 * S);
    recoilPivot.add(lensMesh);
    lensGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', recoilPivot, [0, 0, L.rotorLocalZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const apertureRingGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(finCount * 2, L.rRotor, L.rRotor * 0.84, 0.45), 0.055 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 })
    );
    rotorPivot.add(markNamedPart(makeMesh('laser_aperture_gear_ring', apertureRingGeo, matRotor)));
    apertureRingGeo.dispose();

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.09 * S, 0.16 * S, 0.008 * S, 1, 2.5));
    for (let v = 0; v < finCount; v++) {
        const ang = (v / finCount) * Math.PI * 2;
        const vane = makeMesh(`laser_focus_vane_${v + 1}`, vaneGeo, matRotor);
        const rVane = L.rBarrel + 0.042 * S;
        vane.position.set(Math.cos(ang) * rVane, Math.sin(ang) * rVane, 0.05 * S);
        vane.rotation.z = ang - Math.PI * 0.5;
        rotorPivot.add(vane);
    }
    vaneGeo.dispose();

    // 5. Sockets & Analytical Colliders
    addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLocalZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_emitter_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYaw, { name: 'col_emitter_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider(barrelPitch, { name: 'col_emitter_barrel', type: 'capsule', axis: 'z', parentNode: barrelPitch, layer: 'mechanism' });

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