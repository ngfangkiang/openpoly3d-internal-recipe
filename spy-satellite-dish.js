// Asset: spy_satellite_dish | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Motorized SIGINT parabolic spy satellite dish on armored azimuth slew pedestal with telescoping elevation actuator, spinning waveguide polarizer, and asymmetric interceptor mast.

export const meta = {
    id: 'spy_satellite_dish',
    name: 'Spy Satellite Dish',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_tracking', 'signal_uplink', 'pipe_ports'],
    sceneTags: ['satellite', 'dish', 'radar', 'spy', 'surveillance', 'uplink', 'space', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'stealth_graphite', options: ['stealth_graphite', 'orbital_white', 'tactical_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishRadius: { type: 'number', group: 'proportion', default: 1.05, min: 0.85, max: 1.30, step: 0.05 },
        elevationDeg: { type: 'number', group: 'proportion', default: 34, min: 15, max: 60, step: 5 },
        hasSideInterceptor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Stealth SIGINT Array',
            values: { colorway: 'stealth_graphite', accentColor: '', dishRadius: 1.05, elevationDeg: 34, hasSideInterceptor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Field Dish',
            values: { colorway: 'tactical_olive', accentColor: '', dishRadius: 0.85, elevationDeg: 20, hasSideInterceptor: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space Orbital Array',
            values: { colorway: 'orbital_white', accentColor: '', dishRadius: 1.28, elevationDeg: 45, hasSideInterceptor: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Active Uplink',
            values: { colorway: 'stealth_graphite', accentColor: '#00E5FF', dishRadius: 1.05, elevationDeg: 38, hasSideInterceptor: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'High-Angle Clean Dish',
            values: { colorway: 'orbital_white', accentColor: '#FF9E2C', dishRadius: 1.15, elevationDeg: 55, hasSideInterceptor: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbit_comm_relay', 'encrypted_telemetry_console', 'mobile_radar_van', 'solar_power_generator'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude,
        makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        buildTelescopingPiston, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['stealth_graphite', 'orbital_white', 'tactical_olive'], 'stealth_graphite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishRadius = clamp(options.dishRadius, 0.85, 1.30, 1.05);
    const elevationDeg = clamp(options.elevationDeg, 15, 60, 34);
    const hasSideInterceptor = options.hasSideInterceptor !== undefined ? Boolean(options.hasSideInterceptor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishRadius, elevationDeg, hasSideInterceptor, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        stealth_graphite: { armor: '#3A424E', dishFace: '#525C6B', frame: '#262C36', metal: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF' },
        orbital_white: { armor: '#DCE4EC', dishFace: '#EEF3F8', frame: '#3C4654', metal: '#B8C4D0', brass: '#D4A24C', glow: '#FF9E2C' },
        tactical_olive: { armor: '#465442', dishFace: '#687362', frame: '#2B312B', metal: '#A6B0B8', brass: '#C99A44', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.stealth_graphite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDishVal = dishRadius * S;
    const elevRadVal = (elevationDeg * Math.PI) / 180;
    const plinthHVal = 0.22 * S;
    const pedestalHVal = 0.64 * S;
    const slewYVal = plinthHVal + pedestalHVal;
    const trunnionLocalYVal = Math.max(1.10 * rDishVal, 1.02 * S) + 0.16 * S;

    const L = strictLayout({
        S,
        rDish: rDishVal,
        dishDepth: 0.30 * rDishVal,
        dishThick: 0.055 * S,
        elevRad: elevRadVal,
        plinthH: plinthHVal,
        rPlinth: 0.96 * S,
        pedestalH: pedestalHVal,
        rPedestalBot: 0.64 * S,
        rPedestalTop: 0.50 * S,
        slewY: slewYVal,
        rSlew: 0.54 * S,
        deckH: 0.14 * S,
        yokeHalfX: 0.44 * S,
        trunnionLocalY: trunnionLocalYVal,
        rHub: 0.24 * S,
        feedZ: 0.92 * rDishVal,
        rFeed: 0.115 * S,
        hasSideInterceptor
    });

    const matConcrete = makeMat('mat_sat_concrete', 'stone_mineral', {
        color: '#2C313A', roughness: 0.88, metalness: 0.04
    });
    const matRubber = makeMat('mat_sat_rubber', 'secondary_trim', {
        color: '#1E222A', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matArmor = makeMat('mat_sat_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.34, hdrMetalness: 0.64, microKind: 'panel_lines'
    });
    const matDishFace = makeMat('mat_sat_dish_face', 'primary_surface', {
        color: pal.dishFace, roughness: 0.34, metalness: 0.44, hdrMetalness: 0.74, aoAxis: 'radial_z', microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_sat_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matMachined = makeMat('mat_sat_machined', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotor = makeMat('mat_sat_rotor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_sat_lens', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_sat_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_sat_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#101822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#284058';
        ctx2d.lineWidth = 4;
        for (let i = 1; i < 6; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(20, (h / 6) * i);
            ctx2d.lineTo(w - 20, (h / 6) * i);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(26, h * 0.62);
        ctx2d.lineTo(w * 0.28, h * 0.42);
        ctx2d.lineTo(w * 0.44, h * 0.68);
        ctx2d.lineTo(w * 0.62, h * 0.28);
        ctx2d.lineTo(w * 0.80, h * 0.52);
        ctx2d.lineTo(w - 26, h * 0.34);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE8F4';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('SIGINT-09 LOCK', 26, 44, w - 52);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('KA-BAND 34.8 GHZ', 26, h - 24, w - 52);
    }, {
        width: 384, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matDialDecal = makeCanvasDecal('mat_sat_azimuth_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#B8C4D0';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let a = 0; a < 12; a++) {
            const ang = (a / 12) * Math.PI * 2;
            ctx2d.strokeStyle = a % 3 === 0 ? glowHex : '#7E8C9E';
            ctx2d.lineWidth = a % 3 === 0 ? 7 : 4;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(ang) * w * 0.30, h * 0.5 + Math.sin(ang) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(ang) * w * 0.39, h * 0.5 + Math.sin(ang) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.stealth_graphite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sat_armor) matByName.mat_sat_armor.color.set(p.armor);
        if (matByName.mat_sat_dish_face) matByName.mat_sat_dish_face.color.set(p.dishFace);
        if (matByName.mat_sat_frame) matByName.mat_sat_frame.color.set(p.frame);
        if (matByName.mat_sat_machined) matByName.mat_sat_machined.color.set(p.metal);
        if (matByName.mat_sat_rotor_brass) matByName.mat_sat_rotor_brass.color.set(p.brass);
        if (matByName.mat_sat_emissive) {
            matByName.mat_sat_emissive.color.set(g);
            setDayEmissive(matByName.mat_sat_emissive, g, 0.30);
            setNightEmissive(matByName.mat_sat_emissive, g, 1.55);
        }
    });

    // ---- 1. Static Foundation Plinth & Pedestal (animGroup) ----
    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPlinth, 0],
        [L.rPlinth, L.plinthH * 0.72],
        [L.rPlinth * 0.92, L.plinthH],
        [0, L.plinthH]
    ], 8));
    const plinthMesh = markNamedPart(makeMesh('sat_concrete_plinth', plinthGeo, matConcrete));
    plinthMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthMesh);

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.38 * S, 0.025 * S, 2, 2.5));
    const shockPadGeo = makeRoundedBox(0.28 * S, 0.05 * S, 0.28 * S, 0.014 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.04 * S], [0, 0.04 * S]], 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) / 2 + Math.PI / 4;
        const cx = Math.sin(ang) * (L.rPlinth * 0.90);
        const cz = Math.cos(ang) * (L.rPlinth * 0.90);
        const leg = makeMesh(`sat_outrigger_${i + 1}`, outriggerGeo, matFrame);
        leg.position.set(cx, 0.11 * S, cz);
        leg.rotation.y = ang;
        animGroup.add(leg);

        const pad = makeMesh(`sat_shock_pad_${i + 1}`, shockPadGeo, matRubber);
        pad.position.set(Math.sin(ang) * (L.rPlinth * 1.04), 0.025 * S, Math.cos(ang) * (L.rPlinth * 1.04));
        pad.rotation.y = ang;
        animGroup.add(pad);

        const bolt = makeMesh(`sat_anchor_bolt_${i + 1}`, boltGeo, matMachined);
        bolt.position.set(Math.sin(ang) * (L.rPlinth * 0.98), 0.18 * S, Math.cos(ang) * (L.rPlinth * 0.98));
        animGroup.add(bolt);
    }
    outriggerGeo.dispose();
    shockPadGeo.dispose();
    boltGeo.dispose();

    const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPedestalBot, 0],
        [L.rPedestalBot, 0.08 * S],
        [L.rPedestalBot * 0.92, 0.14 * S],
        [L.rPedestalTop, L.pedestalH - 0.06 * S],
        [L.rPedestalTop * 1.06, L.pedestalH - 0.06 * S],
        [L.rPedestalTop * 1.06, L.pedestalH],
        [0, L.pedestalH]
    ], lodSeg(16, 12)));
    const pedestalMesh = markNamedPart(makeMesh('sat_pedestal_housing', pedestalGeo, matArmor));
    pedestalMesh.position.set(0, L.plinthH - 0.015 * S, 0);
    animGroup.add(pedestalMesh);

    const consoleBox = markNamedPart(makeMesh(
        'sat_service_bay',
        makeRecessedPanel(0.46 * S, 0.34 * S, 0.18 * S, 0.036 * S, 0.04 * S, 0.012 * S, { upAxis: '+z' }),
        matFrame
    ));
    consoleBox.position.set(0, L.plinthH + 0.31 * S, L.rPedestalTop + 0.03 * S);
    animGroup.add(consoleBox);
    mountSurfaceDecal('sat_telemetry_display', consoleBox, matScreenDecal, [0.36 * S, 0.24 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.04 * S, surfaceOffset: 0.005 * S, parent: animGroup
    });

    const rearJunction = makeMesh(
        'sat_rear_junction_box',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.30 * S, 0.16 * S, 0.02 * S, 2, 2.5)),
        matFrame
    );
    rearJunction.position.set(0, L.plinthH + 0.28 * S, -(L.rPedestalTop + 0.04 * S));
    animGroup.add(rearJunction);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.035 * S], [0.105 * S, 0.035 * S],
        [0.105 * S, 0.18 * S], [0.125 * S, 0.18 * S], [0.125 * S, 0.21 * S], [0, 0.21 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`sat_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMachined);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPedestalBot * 0.82), L.plinthH + 0.24 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(24, L.rSlew, L.rSlew * 0.89, 0.48),
        0.09 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('sat_azimuth_slew_ring', slewGearGeo, matMachined));
    slewGear.position.set(0, L.slewY - 0.04 * S, 0);
    animGroup.add(slewGear);

    // ---- 2. Azimuth Turret & U-Yoke (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.02 * S],
        [L.rSlew * 1.04, -0.02 * S],
        [L.rSlew * 1.04, L.deckH * 0.72],
        [L.rSlew * 0.96, L.deckH],
        [0, L.deckH]
    ], lodSeg(18, 12)));
    const deckMesh = markNamedPart(makeMesh('sat_turntable_deck', deckGeo, matArmor));
    turretYaw.add(deckMesh);

    const yokeProfile = [
        [-0.26 * S, 0],
        [0.24 * S, 0],
        [0.14 * S, L.trunnionLocalY + 0.08 * S],
        [-0.14 * S, L.trunnionLocalY + 0.08 * S]
    ];
    const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokeProfile, 0.13 * S, 0.018 * S, {
        axis: 'x', cornerRadius: 0.03 * S, bevelSegments: 2
    }));
    const trunnionCapGeo = makeLatheProfile([
        [0, -0.06 * S], [0.13 * S, -0.06 * S], [0.13 * S, 0.04 * S],
        [0.095 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);

    for (const sgn of [-1, 1]) {
        const arm = markNamedPart(makeMesh(`sat_yoke_arm_${sgn > 0 ? 'l' : 'r'}`, yokeArmGeo, matArmor));
        arm.position.set(sgn * L.yokeHalfX, L.deckH - 0.02 * S, 0);
        turretYaw.add(arm);

        const cap = makeMesh(`sat_trunnion_cap_${sgn > 0 ? 'l' : 'r'}`, trunnionCapGeo, matMachined);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfX + 0.075 * S), L.trunnionLocalY, 0);
        turretYaw.add(cap);
    }
    yokeArmGeo.dispose();
    trunnionCapGeo.dispose();

    const rearCounterweight = markNamedPart(makeMesh(
        'sat_counterweight_unit',
        bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.30 * S, 0.34 * S, 0.03 * S, 2, 2.5)),
        matFrame
    ));
    rearCounterweight.position.set(0, L.deckH + 0.14 * S, -0.34 * S);
    turretYaw.add(rearCounterweight);

    const finGeo = makeRoundedBox(0.54 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`sat_heatsink_fin_${f + 1}`, finGeo, matMachined);
        fin.position.set(0, L.deckH + 0.05 * S + f * 0.058 * S, -0.52 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const beaconStalk = makeMesh('sat_beacon_stalk', makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.042 * S, 0.10 * S], [0, 0.10 * S]
    ], 10), matFrame);
    beaconStalk.position.set(0.24 * S, L.deckH + 0.28 * S, -0.36 * S);
    const beaconDome = makeMesh('sat_warning_beacon', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.24 * S, L.deckH + 0.40 * S, -0.36 * S);
    turretYaw.add(beaconStalk, beaconDome);

    const deckClevis = makeMesh(
        'sat_piston_deck_clevis',
        makeRoundedBox(0.14 * S, 0.10 * S, 0.14 * S, 0.015 * S, 1, 2.5),
        matFrame
    );
    deckClevis.position.set(0, L.deckH + 0.035 * S, 0.38 * S);
    turretYaw.add(deckClevis);

    if (L.hasSideInterceptor) {
        const podX = -(L.yokeHalfX + 0.21 * S);
        const podHousing = markNamedPart(makeMesh(
            'sat_sigint_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.36 * S, 0.24 * S, 0.025 * S, 2, 2.5)),
            matFrame
        ));
        podHousing.position.set(podX, L.deckH + 0.22 * S, -0.18 * S);
        turretYaw.add(podHousing);

        makeStrutBetween('sat_sigint_pod_mount', [-(L.yokeHalfX - 0.02 * S), L.deckH + 0.20 * S, -0.14 * S], [podX + 0.06 * S, L.deckH + 0.22 * S, -0.18 * S], 0.04 * S, matMachined, { embed: 0.02 * S, parent: turretYaw });

        const mastPoints = [
            [podX, L.deckH + 0.38 * S, -0.18 * S],
            [podX - 0.03 * S, L.deckH + 0.78 * S, -0.22 * S],
            [podX - 0.05 * S, L.deckH + 1.18 * S, -0.24 * S]
        ];
        const mastMesh = markNamedPart(makeMesh('sat_interceptor_mast', makeTaperedTube(mastPoints, [0.036 * S, 0.024 * S, 0.014 * S], 10, 8), matMachined));
        turretYaw.add(mastMesh);

        const helixGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.065 * S, 0.03 * S], [0.048 * S, 0.04 * S],
            [0.048 * S, 0.16 * S], [0.072 * S, 0.18 * S], [0.072 * S, 0.21 * S], [0, 0.21 * S]
        ], 12);
        const helixTip = makeMesh('sat_interceptor_helix', helixGeo, matRotor);
        helixTip.position.set(podX - 0.05 * S, L.deckH + 1.15 * S, -0.24 * S);
        turretYaw.add(helixTip);

        const podLed = makeMesh('sat_interceptor_led', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
        podLed.position.set(podX - 0.05 * S, L.deckH + 1.38 * S, -0.24 * S);
        turretYaw.add(podLed);
    }

    // ---- 3. Elevation Pitch Assembly & Parabolic Dish (barrel_pitch_pivot) ----
    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, L.trunnionLocalY, 0], {
        role: 'dish_elevation', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-30, 20] }
    }));

    const dishPitchOffset = makeOffsetGroup(barrelPitch, 'dish_pitch_offset', [-L.elevRad, 0, 0]);

    const axleShaft = makeMesh('sat_trunnion_axle', makeLatheProfile([
        [0, -L.yokeHalfX - 0.04 * S], [0.08 * S, -L.yokeHalfX - 0.04 * S],
        [0.08 * S, L.yokeHalfX + 0.04 * S], [0, L.yokeHalfX + 0.04 * S]
    ], 12), matMachined);
    axleShaft.rotation.z = Math.PI * 0.5;
    dishPitchOffset.add(axleShaft);

    const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.24 * S],
        [L.rHub * 0.88, -0.24 * S],
        [L.rHub, -0.18 * S],
        [L.rHub, 0.10 * S],
        [L.rHub * 0.84, 0.14 * S],
        [0, 0.14 * S]
    ], lodSeg(18, 12)));
    hubGeo.rotateX(Math.PI * 0.5);
    const rearHubMesh = markNamedPart(makeMesh('sat_dish_central_hub', hubGeo, matArmor));
    dishPitchOffset.add(rearHubMesh);

    mountSurfaceDecal('sat_rear_hub_dial', rearHubMesh, matDialDecal, [L.rHub * 1.48, L.rHub * 1.48], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: dishPitchOffset
    });

    // Double-walled watertight parabolic dish profile (+Y maps to +Z via rotateX(+PI/2))
    const dishPairs = [];
    const steps = 10;
    const zBase = 0.04 * S;
    dishPairs.push([0, zBase]);
    for (let i = 1; i <= steps; i++) {
        const u = i / steps;
        const r = u * L.rDish;
        const zFront = zBase + L.dishDepth * u * u;
        dishPairs.push([r, zFront]);
    }
    dishPairs.push([L.rDish + 0.025 * S, zBase + L.dishDepth + 0.015 * S]);
    dishPairs.push([L.rDish + 0.025 * S, zBase + L.dishDepth - L.dishThick]);
    for (let i = steps - 1; i >= 1; i--) {
        const u = i / steps;
        const r = u * L.rDish;
        const zBack = zBase + L.dishDepth * u * u - L.dishThick * (1.0 + 0.25 * (1 - u));
        dishPairs.push([r, zBack]);
    }
    dishPairs.push([0, zBase - L.dishThick * 1.25]);

    const dishGeo = makeLatheProfile(dishPairs, lodSeg(28, 18));
    dishGeo.rotateX(Math.PI * 0.5);
    const dishMesh = markNamedPart(makeMesh('sat_parabolic_dish', dishGeo, matDishFace));
    dishPitchOffset.add(dishMesh);

    const rimTorusGeo = new THREE.TorusGeometry(L.rDish + 0.018 * S, 0.026 * S, 8, lodSeg(28, 18));
    const rimMesh = makeMesh('sat_dish_outer_rim', rimTorusGeo, matFrame);
    rimMesh.position.set(0, 0, zBase + L.dishDepth - 0.01 * S);
    dishPitchOffset.add(rimMesh);

    const rearRingGeo = new THREE.TorusGeometry(L.rDish * 0.58, 0.028 * S, 8, lodSeg(20, 14));
    const rearRingMesh = makeMesh('sat_dish_rear_ring', rearRingGeo, matFrame);
    rearRingMesh.position.set(0, 0, zBase + L.dishDepth * 0.34 - L.dishThick * 1.15);
    dishPitchOffset.add(rearRingMesh);

    for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2;
        const pInner = [Math.cos(ang) * (L.rHub * 0.85), Math.sin(ang) * (L.rHub * 0.85), -0.06 * S];
        const pOuter = [
            Math.cos(ang) * (L.rDish * 0.88),
            Math.sin(ang) * (L.rDish * 0.88),
            zBase + L.dishDepth * 0.77 - L.dishThick * 1.05
        ];
        makeStrutBetween(`sat_rear_rib_${k + 1}`, pInner, pOuter, [0.026 * S, 0.018 * S], matFrame, {
            embed: 0.025 * S, radialSeg: 8, parent: dishPitchOffset
        });
    }

    const dishLug = makeMesh(
        'sat_piston_dish_lug',
        makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.015 * S, 1, 2.5),
        matFrame
    );
    const dishLugLocal = [0, -0.34 * L.rDish, 0.02 * S];
    dishLug.position.set(dishLugLocal[0], dishLugLocal[1], dishLugLocal[2]);
    dishPitchOffset.add(dishLug);

    // ---- 4. Quadripod Struts, Feed Horn, Spinning Waveguide Rotor & Core Emitter ----
    for (let q = 0; q < 4; q++) {
        const ang = (q / 4) * Math.PI * 2 + Math.PI / 4;
        const rFoot = L.rDish * 0.64;
        const zFoot = zBase + L.dishDepth * (0.64 * 0.64);
        const pFoot = [Math.cos(ang) * rFoot, Math.sin(ang) * rFoot, zFoot];
        const pTop = [Math.cos(ang) * (L.rFeed * 0.85), Math.sin(ang) * (L.rFeed * 0.85), L.feedZ - 0.04 * S];
        makeStrutBetween(`sat_feed_strut_${q + 1}`, pFoot, pTop, [0.020 * S, 0.014 * S], matMachined, {
            embed: 0.025 * S, radialSeg: 8, parent: dishPitchOffset
        });
    }

    const feedBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.14 * S],
        [L.rFeed * 0.68, -0.14 * S],
        [L.rFeed * 0.92, -0.06 * S],
        [L.rFeed, 0.06 * S],
        [L.rFeed * 0.76, 0.12 * S],
        [0, 0.12 * S]
    ], 16));
    feedBarrelGeo.rotateX(Math.PI * 0.5);
    const feedBarrel = markNamedPart(makeMesh('sat_feed_horn_housing', feedBarrelGeo, matArmor));
    feedBarrel.position.set(0, 0, L.feedZ);
    dishPitchOffset.add(feedBarrel);

    const opticalLens = makeMesh('sat_optical_tracker_lens', new THREE.SphereGeometry(L.rFeed * 0.66, 14, 10), matGlass, false);
    opticalLens.scale.set(1, 1, 0.45);
    opticalLens.position.set(0, 0, L.feedZ - 0.13 * S);
    dishPitchOffset.add(opticalLens);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', dishPitchOffset, [0, 0, L.feedZ + 0.02 * S], {
        role: 'waveguide_rotor', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rotorRingGeo = new THREE.TorusGeometry(L.rFeed * 1.12, 0.022 * S, 8, 18);
    rotorPivot.add(markNamedPart(makeMesh('sat_polarizer_ring', rotorRingGeo, matRotor)));

    const bladeGeo = makeRoundedBox(0.022 * S, 0.11 * S, 0.045 * S, 0.005 * S, 1, 2.5);
    for (let b = 0; b < 4; b++) {
        const ang = (b / 4) * Math.PI * 2;
        const blade = makeMesh(`sat_polarizer_fin_${b + 1}`, bladeGeo, matRotor);
        blade.position.set(Math.cos(ang) * (L.rFeed * 1.18), Math.sin(ang) * (L.rFeed * 1.18), 0);
        blade.rotation.z = ang + Math.PI * 0.5;
        rotorPivot.add(blade);
    }
    bladeGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishPitchOffset, [0, 0, L.feedZ + 0.13 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }
    }));
    const emitterCrystal = markNamedPart(makeMesh('sat_focal_emitter', new THREE.OctahedronGeometry(0.056 * S, 1), matGlow, false));
    corePivot.add(emitterCrystal);

    const shroudGeo = new THREE.TorusGeometry(0.072 * S, 0.012 * S, 8, 14);
    const emitterShroud = makeMesh('sat_emitter_shroud', shroudGeo, matMachined);
    emitterShroud.position.set(0, 0, -0.01 * S);
    corePivot.add(emitterShroud);

    // ---- 5. Coupled Telescoping Hydraulic Elevation Actuator ----
    buildTelescopingPiston(
        'elev_piston',
        turretYaw,
        [0, L.deckH + 0.05 * S, 0.38 * S],
        dishPitchOffset,
        dishLugLocal,
        [0.052 * S, 0.032 * S],
        { cylinder: matFrame, rod: matMachined },
        { embed: 0.02 * S, maxStrokeRatio: 1.45 }
    );

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-(L.rPedestalBot * 0.82 + 0.21 * S), L.plinthH + 0.24 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPedestalBot * 0.82 + 0.21 * S, L.plinthH + 0.24 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', dishPitchOffset, [0, 0, L.feedZ + 0.20 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinthMesh, pedestalMesh], { name: 'col_sat_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([deckMesh, rearCounterweight], { name: 'col_sat_turret_yoke', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([dishMesh, feedBarrel], { name: 'col_sat_dish_array', type: 'box', parentNode: dishPitchOffset, layer: 'mechanism' });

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