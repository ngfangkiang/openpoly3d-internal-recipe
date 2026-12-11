// Asset: mech_repair_crane | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Articulated Mech Hangar Repair Crane
// Articulation: turret_yaw_pivot -> boom_pitch_pivot -> jib_pivot -> hoist_pivot + dual buildTelescopingPiston

export const meta = {
    id: 'mech_repair_crane',
    name: 'Mech Repair Crane',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_crane', 'pipe_ports'],
    sceneTags: ['mech', 'crane', 'repair', 'hangar', 'factory', 'machinery', 'industrial', 'hydraulic'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'hazard_amber', options: ['hazard_amber', 'hangar_cobalt', 'titanium_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        boomElevationDeg: { type: 'number', group: 'proportion', default: 25, min: 10, max: 45, step: 5 },
        hasWeldingPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bay-04 Hazard Amber', values: { colorway: 'hazard_amber', accentColor: '', boomLength: 1.0, boomElevationDeg: 25, hasWeldingPod: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Service Rig', values: { colorway: 'titanium_olive', accentColor: '', boomLength: 0.85, boomElevationDeg: 15, hasWeldingPod: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Titan Gantry', values: { colorway: 'hangar_cobalt', accentColor: '', boomLength: 1.25, boomElevationDeg: 35, hasWeldingPod: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Shift Overhaul', values: { colorway: 'hazard_amber', accentColor: '#00E5FF', boomLength: 1.05, boomElevationDeg: 30, hasWeldingPod: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Reach Cobalt Crane', values: { colorway: 'hangar_cobalt', accentColor: '#FF9E2C', boomLength: 1.15, boomElevationDeg: 40, hasWeldingPod: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mech_diagnostics_console', 'hydraulic_press_station', 'modular_hangar_gantry', 'plasma_welder_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['hazard_amber', 'hangar_cobalt', 'titanium_olive'], 'hazard_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 0.85, 1.25, 1.0);
    const boomElevationDeg = clamp(options.boomElevationDeg, 10, 45, 25);
    const hasWeldingPod = options.hasWeldingPod !== undefined ? Boolean(options.hasWeldingPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, boomElevationDeg, hasWeldingPod, nightMode, scale: S });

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
        hazard_amber: { armor: '#E09A2B', trim: '#2E343E', frame: '#3A414A', brass: '#D4A24C', base: '#282C34', glow: '#00E5FF' },
        hangar_cobalt: { armor: '#2F6FD6', trim: '#252B36', frame: '#3D4654', brass: '#C8D2DC', base: '#242930', glow: '#FF9E2C' },
        titanium_olive: { armor: '#5D6E58', trim: '#2C312D', frame: '#444B46', brass: '#D4A24C', base: '#272A28', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.hazard_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const elevRad = (boomElevationDeg * Math.PI) / 180;
    const L = strictLayout({
        S,
        baseW: 1.48 * S,
        baseH: 0.22 * S,
        baseD: 1.48 * S,
        deckW: 1.12 * S,
        deckH: 0.26 * S,
        deckD: 1.12 * S,
        slewY: 0.56 * S,
        rSlewGear: 0.46 * S,
        turretW: 0.88 * S,
        turretH: 0.54 * S,
        turretD: 0.96 * S,
        trunnionLocalY: 0.50 * S,
        trunnionLocalZ: 0.14 * S,
        boomLen: 1.56 * S * boomLength,
        jibLen: 0.94 * S * (0.85 + 0.15 * boomLength),
        rSheave: 0.13 * S,
        rFan: 0.15 * S,
        rDial: 0.10 * S,
        elevRad,
        hasWeldingPod
    });

    const matBase = makeMat('mat_crane_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_crane_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.42,
        metalness: 0.48,
        hdrMetalness: 0.82,
        microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_crane_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.54,
        metalness: 0.28,
        hdrMetalness: 0.55,
        microKind: 'rubber'
    });
    const matArmor = makeMat('mat_crane_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.36,
        metalness: 0.16,
        hdrMetalness: 0.38,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matGearY = makeMat('mat_crane_slew_gear', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matGearX = makeMat('mat_crane_rotor_gear', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_x'
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: '#DCE4EC',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_armor) matByName.mat_crane_armor.color.set(p.armor);
        if (matByName.mat_crane_trim) matByName.mat_crane_trim.color.set(p.trim);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.frame);
        if (matByName.mat_crane_slew_gear) matByName.mat_crane_slew_gear.color.set(p.brass);
        if (matByName.mat_crane_rotor_gear) matByName.mat_crane_rotor_gear.color.set(p.brass);
        if (matByName.mat_crane_base) matByName.mat_crane_base.color.set(p.base);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.30);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.55);
        }
    });

    // 1. Grounded Foundation Plinth, Stabilizer Outriggers & Base Manifold
    const basePlinth = markNamedPart(makeMesh(
        'crane_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.5)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const baseDeck = markNamedPart(makeMesh(
        'crane_base_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.035 * S, 2, 2.55)),
        matFrame
    ));
    baseDeck.position.set(0, L.baseH + L.deckH * 0.5 - 0.015 * S, 0);
    animGroup.add(baseDeck);

    const outriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.44 * S, 0.025 * S, 2, 2.5));
    const padGeo = makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.16 * S, 0.04 * S], [0.11 * S, 0.08 * S], [0.11 * S, 0.14 * S], [0, 0.14 * S]
    ], 12);
    const boltGeo = makeRoundedBox(0.055 * S, 0.038 * S, 0.055 * S, 0.010 * S, 1, 2.6);
    const cornerAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
    for (let i = 0; i < 4; i++) {
        const ang = cornerAngles[i];
        const cx = Math.sin(ang);
        const cz = Math.cos(ang);
        const leg = makeMesh(`crane_outrigger_${i + 1}`, outriggerGeo, matTrim);
        leg.position.set(cx * 0.72 * S, 0.13 * S, cz * 0.72 * S);
        leg.rotation.y = ang;
        animGroup.add(leg);

        const pad = makeMesh(`crane_stabilizer_pad_${i + 1}`, padGeo, matBase);
        pad.position.set(cx * 0.90 * S, 0.0, cz * 0.90 * S);
        animGroup.add(pad);

        const bolt = makeMesh(`crane_anchor_bolt_${i + 1}`, boltGeo, matChrome);
        bolt.position.set(cx * 0.58 * S, L.baseH + 0.014 * S, cz * 0.58 * S);
        animGroup.add(bolt);
    }
    outriggerGeo.dispose();
    padGeo.dispose();
    boltGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.14 * S, 0.04 * S], [0.105 * S, 0.04 * S], [0.105 * S, 0.16 * S], [0, 0.16 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`crane_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.deckW * 0.5 - 0.02 * S), L.baseH + 0.11 * S, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const junctionBox = makeMesh('crane_base_junction', makeRoundedBox(0.32 * S, 0.20 * S, 0.18 * S, 0.02 * S, 2, 2.5), matTrim);
    junctionBox.position.set(0.30 * S, L.baseH + 0.11 * S, L.deckD * 0.5 + 0.06 * S);
    animGroup.add(junctionBox);

    const dialHousingGeo = makeLatheProfile([
        [0, 0], [L.rDial, 0], [L.rDial, 0.04 * S], [L.rDial * 0.92, 0.045 * S], [0, 0.045 * S]
    ], 16);
    const dialBezel = makeMesh('crane_pressure_dial_bezel', dialHousingGeo, matChrome);
    dialBezel.rotation.x = Math.PI * 0.5;
    dialBezel.position.set(0.30 * S, L.baseH + 0.12 * S, L.deckD * 0.5 + 0.14 * S);
    animGroup.add(dialBezel);
    dialHousingGeo.dispose();

    const matGauge = makeCanvasDecal('mat_crane_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161B22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#E09A2B';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.75, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.5);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('crane_pressure_gauge_face', dialBezel, matGauge, [L.rDial * 1.65, L.rDial * 1.65], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    const matBayStencil = makeCanvasDecal('mat_crane_bay_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E232B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E09A2B';
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + 24, h);
            ctx2d.lineTo(x + 56, h * 0.68);
            ctx2d.lineTo(x + 32, h * 0.68);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAY-04 MECH RIG', w * 0.5, h * 0.48, w * 0.88);
    }, { width: 512, height: 160, roughness: 0.55 });
    mountSurfaceDecal('crane_base_stencil', basePlinth, matBayStencil, [0.92 * S, 0.15 * S], {
        face: '+z',
        surfaceOffset: 0.005 * S,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 2. Rotary Slew Ring & Turret House
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(20, L.rSlewGear, L.rSlewGear * 0.84, 0.45),
        0.11 * S,
        0.012 * S,
        { axis: 'y', bevelSegments: 1 }
    ));
    const slewGear = markNamedPart(makeMesh('crane_slew_gear_ring', slewCogGeo, matGearY));
    slewGear.position.set(0, -0.04 * S, 0);
    turretYaw.add(slewGear);
    slewCogGeo.dispose();

    const turretDeck = makeMesh('crane_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, 0.16 * S, L.turretD, 0.03 * S, 2, 2.55)), matTrim);
    turretDeck.position.set(0, 0.09 * S, -0.04 * S);
    turretYaw.add(turretDeck);

    const turretBody = markNamedPart(makeMesh('crane_turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, L.turretH, 0.78 * S, 0.045 * S, 2, 2.5)), matArmor));
    turretBody.position.set(0, 0.38 * S, -0.10 * S);
    turretYaw.add(turretBody);

    for (const sgn of [-1, 1]) {
        const panel = makeMesh(
            `crane_turret_panel_${sgn > 0 ? 'l' : 'r'}`,
            makeRecessedPanel(0.06 * S, 0.30 * S, 0.44 * S, 0.035 * S, 0.025 * S, 0.01 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        panel.position.set(sgn * 0.39 * S, 0.38 * S, -0.10 * S);
        turretYaw.add(panel);
    }

    const counterweight = markNamedPart(makeMesh('crane_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.42 * S, 0.30 * S, 0.035 * S, 2, 2.45)), matTrim));
    counterweight.position.set(0, 0.34 * S, -0.56 * S);
    turretYaw.add(counterweight);

    const finGeo = makeRoundedBox(0.64 * S, 0.028 * S, 0.06 * S, 0.008 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`crane_rear_louver_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, 0.21 * S + f * 0.085 * S, -0.715 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    const matRearWarn = makeCanvasDecal('mat_crane_rear_warn', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#E09A2B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#E09A2B';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('SWING ZONE', w * 0.5, h * 0.62, w * 0.84);
    }, { width: 320, height: 112, roughness: 0.52 });
    mountSurfaceDecal('crane_rear_warning', counterweight, matRearWarn, [0.52 * S, 0.15 * S], {
        face: '+y',
        offsetUV: [0, 0],
        surfaceOffset: 0.0045 * S,
        parent: turretYaw
    });

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.42 * S, 0.40 * S, 0.025 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`crane_trunnion_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matFrame);
        cheek.position.set(sgn * 0.26 * S, 0.46 * S, L.trunnionLocalZ);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    const pinGeo = makeLatheProfile([[0, -0.34 * S], [0.065 * S, -0.34 * S], [0.065 * S, 0.34 * S], [0, 0.34 * S]], 12);
    pinGeo.rotateZ(Math.PI * 0.5);
    const trunnionPin = makeMesh('crane_trunnion_pin', pinGeo, matChrome);
    trunnionPin.position.set(0, L.trunnionLocalY, L.trunnionLocalZ);
    turretYaw.add(trunnionPin);
    pinGeo.dispose();

    // Asymmetric Sensor Mast & Status Beacon on -X side of Turret
    const mastPost = makeMesh('crane_beacon_mast', makeRoundedBox(0.065 * S, 0.40 * S, 0.065 * S, 0.015 * S, 1, 2.5), matFrame);
    mastPost.position.set(-0.34 * S, 0.78 * S, -0.32 * S);
    const beaconBase = makeMesh('crane_beacon_collar', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.07 * S, 0.04 * S], [0.05 * S, 0.06 * S], [0, 0.06 * S]], 12), matTrim);
    beaconBase.position.set(-0.34 * S, 0.96 * S, -0.32 * S);
    const beaconBulb = makeMesh('crane_status_beacon', new THREE.SphereGeometry(0.058 * S, 12, 10), matGlow, false);
    beaconBulb.position.set(-0.34 * S, 1.04 * S, -0.32 * S);
    turretYaw.add(mastPost, beaconBase, beaconBulb);

    // Rotary Side Drive Gear / Cooling Fan on +X side of Turret (aoAxis: radial_x)
    const sideGearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYaw, [0.44 * S, 0.38 * S, -0.10 * S], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sideCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(10, L.rFan, L.rFan * 0.78, 0.45),
        0.055 * S,
        0.008 * S,
        { axis: 'x', bevelSegments: 1 }
    ));
    sideGearPivot.add(markNamedPart(makeMesh('crane_side_drive_gear', sideCogGeo, matGearX)));
    sideCogGeo.dispose();

    // 3. Nested Multi-Link Articulated Crane Boom -> Jib -> Hoist Grapple
    const boomPitch = markNamedPart(mountPivotAtLocal('boom_pitch_pivot', turretYaw, [0, L.trunnionLocalY, L.trunnionLocalZ], {
        role: 'boom_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-55, 10] }
    }));
    const boomOffset = makeOffsetGroup(boomPitch, 'boom_pitch_offset', { rot: [-L.elevRad, 0, 0] });

    const boomMain = markNamedPart(makeMesh(
        'crane_primary_boom',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, L.boomLen, 0.03 * S, 2, 2.5)),
        matArmor
    ));
    boomMain.position.set(0, 0, L.boomLen * 0.5);
    boomOffset.add(boomMain);

    const ribGeo = makeRoundedBox(0.36 * S, 0.065 * S, 0.075 * S, 0.012 * S, 1, 2.5);
    for (let r = 1; r <= 4; r++) {
        const rib = makeMesh(`crane_boom_rib_${r}`, ribGeo, matTrim);
        rib.position.set(0, 0.13 * S, L.boomLen * (r * 0.20));
        boomOffset.add(rib);
    }
    ribGeo.dispose();

    const hoseGeo = makeTaperedTube([
        [-0.17 * S, 0.06 * S, 0.10 * S],
        [-0.20 * S, 0.14 * S, L.boomLen * 0.35],
        [-0.20 * S, 0.14 * S, L.boomLen * 0.72],
        [-0.17 * S, 0.06 * S, L.boomLen * 0.94]
    ], 0.024 * S, 14, 8);
    boomOffset.add(makeMesh('crane_hydraulic_hose', hoseGeo, matTrim));
    hoseGeo.dispose();

    const matBoomDecal = makeCanvasDecal('mat_crane_boom_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181C24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('MAX LOAD 45T', w * 0.5, h * 0.64, w * 0.88);
    }, { width: 512, height: 112, roughness: 0.48 });
    mountSurfaceDecal('crane_boom_stencil_l', boomMain, matBoomDecal, [0.72 * S, 0.12 * S], {
        face: '+x',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: boomOffset
    });
    mountSurfaceDecal('crane_boom_stencil_r', boomMain, matBoomDecal, [0.72 * S, 0.12 * S], {
        face: '-x',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: boomOffset
    });

    // Coupled Telescoping Hydraulic Lift Piston (turretYaw -> boomOffset)
    buildTelescopingPiston(
        'boom_lift_piston',
        turretYaw,
        [0, 0.18 * S, 0.40 * S],
        boomOffset,
        [0, -0.10 * S, L.boomLen * 0.46],
        [0.058 * S, 0.036 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.65 }
    );

    // Articulated Forearm Jib nested at boom tip
    const jibPivot = markNamedPart(mountPivotAtLocal('jib_pivot', boomOffset, [0, 0, L.boomLen], {
        role: 'jib_pitch',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-20, 75] }
    }));
    const jibDropRad = L.elevRad + 0.36;
    const jibOffset = makeOffsetGroup(jibPivot, 'jib_offset', { rot: [jibDropRad, 0, 0] });

    const knuckleGeo = makeLatheProfile([[0, -0.20 * S], [0.14 * S, -0.20 * S], [0.14 * S, 0.20 * S], [0, 0.20 * S]], 14);
    knuckleGeo.rotateZ(Math.PI * 0.5);
    jibOffset.add(makeMesh('crane_jib_knuckle', knuckleGeo, matFrame));
    knuckleGeo.dispose();

    const jibArm = markNamedPart(makeMesh(
        'crane_jib_arm',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.20 * S, L.jibLen, 0.025 * S, 2, 2.5)),
        matArmor
    ));
    jibArm.position.set(0, 0, L.jibLen * 0.5);
    jibOffset.add(jibArm);

    // Second Coupled Telescoping Piston (boomOffset -> jibOffset)
    buildTelescopingPiston(
        'jib_actuator_piston',
        boomOffset,
        [0, 0.14 * S, L.boomLen * 0.58],
        jibOffset,
        [0, 0.11 * S, L.jibLen * 0.36],
        [0.044 * S, 0.028 * S],
        { cylinder: matFrame, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.6 }
    );

    // Spinning Cable Sheave Pulley on Jib Tip (aoAxis: radial_x)
    const sheavePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', jibOffset, [0, 0.06 * S, L.jibLen - 0.04 * S], {
        role: 'cable_sheave',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const sheaveGeo = makeLatheProfile([
        [0, -0.045 * S], [L.rSheave, -0.045 * S], [L.rSheave, -0.018 * S],
        [L.rSheave * 0.78, 0], [L.rSheave, 0.018 * S], [L.rSheave, 0.045 * S], [0, 0.045 * S]
    ], 16);
    sheaveGeo.rotateZ(Math.PI * 0.5);
    sheavePivot.add(markNamedPart(makeMesh('crane_tip_sheave', sheaveGeo, matGearX)));
    sheaveGeo.dispose();

    // Optional Asymmetric Plasma Welding & Floodlight Pod (Structure Knob)
    if (L.hasWeldingPod) {
        const podMount = makeMesh('crane_welder_bracket', makeRoundedBox(0.14 * S, 0.12 * S, 0.20 * S, 0.015 * S, 1, 2.5), matFrame);
        podMount.position.set(0.16 * S, -0.02 * S, L.jibLen * 0.62);
        const podBody = markNamedPart(makeMesh('crane_welder_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.18 * S, 0.34 * S, 0.025 * S, 2, 2.5)), matTrim));
        podBody.position.set(0.24 * S, -0.02 * S, L.jibLen * 0.64);
        const lampGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.03 * S], [0, 0.03 * S]], 12);
        lampGeo.rotateX(Math.PI * 0.5);
        const floodLamp = makeMesh('crane_work_floodlight', lampGeo, matGlow, false);
        floodLamp.position.set(0.24 * S, 0.02 * S, L.jibLen * 0.64 + 0.16 * S);
        lampGeo.dispose();
        const nozzleGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.022 * S, 0.14 * S], [0, 0.14 * S]], 10);
        nozzleGeo.rotateX(Math.PI * 0.65);
        const plasmaNozzle = makeMesh('crane_plasma_torch', nozzleGeo, matChrome);
        plasmaNozzle.position.set(0.24 * S, -0.07 * S, L.jibLen * 0.64 + 0.14 * S);
        nozzleGeo.dispose();
        jibOffset.add(podMount, podBody, floodLamp, plasmaNozzle);
    }

    // Hoist Winch & 3-Prong Mech Repair Grapple hanging vertically from Jib Tip
    const hoistPivot = markNamedPart(mountPivotAtLocal('hoist_pivot', jibOffset, [0, -0.08 * S, L.jibLen], {
        role: 'hoist_pendulum',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-35, 35], z: [-25, 25] }
    }));
    const hoistOffset = makeOffsetGroup(hoistPivot, 'hoist_offset', { rot: [-0.36, 0, 0] });

    const cableMesh = makeMesh('crane_hoist_cable', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, -0.30 * S], [0, -0.30 * S]], 10), matTrim);
    const grappleHub = markNamedPart(makeMesh(
        'crane_grapple_hub',
        makeLatheProfile([
            [0, -0.28 * S], [0.16 * S, -0.28 * S], [0.19 * S, -0.36 * S],
            [0.19 * S, -0.46 * S], [0.13 * S, -0.52 * S], [0, -0.52 * S]
        ], 14),
        matFrame
    ));
    const magRing = makeMesh('crane_mag_lock_ring', new THREE.TorusGeometry(0.135 * S, 0.018 * S, 8, 18), matGlow, false);
    magRing.rotation.x = Math.PI * 0.5;
    magRing.position.set(0, -0.51 * S, 0);
    hoistOffset.add(cableMesh, grappleHub, magRing);

    const clawProfile = [
        [0, 0], [0.055 * S, 0], [0.095 * S, -0.14 * S], [0.035 * S, -0.28 * S],
        [-0.015 * S, -0.26 * S], [0.032 * S, -0.14 * S], [-0.010 * S, -0.02 * S]
    ];
    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawProfile, 0.042 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    for (let c = 0; c < 3; c++) {
        const ang = (c * Math.PI * 2) / 3;
        const claw = makeMesh(`crane_grapple_prong_${c + 1}`, clawGeo, matArmor);
        claw.position.set(Math.cos(ang) * 0.14 * S, -0.46 * S, Math.sin(ang) * 0.14 * S);
        claw.rotation.y = -ang;
        hoistOffset.add(claw);
    }
    clawGeo.dispose();

    // Sockets & Colliders
    addSocket('port_a', animGroup, [-(L.deckW * 0.5 + 0.14 * S), L.baseH + 0.11 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.deckW * 0.5 + 0.14 * S, L.baseH + 0.11 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', hoistOffset, [0, -0.68 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });

    addAutoCollider([basePlinth, baseDeck], { name: 'col_crane_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, turretBody, counterweight], { name: 'col_crane_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([boomMain], { name: 'col_crane_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });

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