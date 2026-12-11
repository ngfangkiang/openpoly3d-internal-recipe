// Asset: vehicle_assembly_crane | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (turret_yaw -> boom -> jib -> wrist + coupled hydraulic pistons)
// Features: 360° slew-ring pedestal, concentric servo cog, dual telescoping pistons, chassis spreader / engine claw, telemetry console

export const meta = {
    id: 'vehicle_assembly_crane',
    name: 'Vehicle Assembly Crane',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'crane_grapple'],
    sceneTags: ['crane', 'vehicle', 'assembly', 'factory', 'robotics', 'industrial', 'hydraulic', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'factory_yellow', options: ['factory_yellow', 'kuka_orange', 'ev_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomReach: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        grappleStyle: { type: 'select', group: 'structure', default: 'chassis_spreader', options: ['chassis_spreader', 'engine_claw'] },
        hasControlConsole: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Assembly Line Yellow',
            values: { colorway: 'factory_yellow', accentColor: '', boomReach: 1.0, grappleStyle: 'chassis_spreader', hasControlConsole: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Engine Hoist',
            values: { colorway: 'kuka_orange', accentColor: '', boomReach: 0.85, grappleStyle: 'engine_claw', hasControlConsole: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy EV Gantry Rig',
            values: { colorway: 'ev_cobalt', accentColor: '', boomReach: 1.2, grappleStyle: 'chassis_spreader', hasControlConsole: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Shift Active',
            values: { colorway: 'factory_yellow', accentColor: '#00E5FF', boomReach: 1.05, grappleStyle: 'chassis_spreader', hasControlConsole: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Robotics Claw Bay',
            values: { colorway: 'kuka_orange', accentColor: '#FF9E2C', boomReach: 1.1, grappleStyle: 'engine_claw', hasControlConsole: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['automotive_chassis_jig', 'robotic_spot_welder', 'factory_overhead_conveyor', 'ev_battery_pack_cart'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['factory_yellow', 'kuka_orange', 'ev_cobalt'], 'factory_yellow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomReach = clamp(options.boomReach, 0.85, 1.2, 1.0);
    const grappleStyle = pick(options.grappleStyle, ['chassis_spreader', 'engine_claw'], 'chassis_spreader');
    const hasControlConsole = options.hasControlConsole !== undefined ? Boolean(options.hasControlConsole) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomReach, grappleStyle, hasControlConsole, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        factory_yellow: { body: '#E6A823', iron: '#363D47', plinth: '#2A2F38', gear: '#D4A24C', rubber: '#22262E', glow: '#FF9E2C' },
        kuka_orange: { body: '#E55B24', iron: '#323842', plinth: '#262B33', gear: '#C4CDD6', rubber: '#1F232A', glow: '#00E5FF' },
        ev_cobalt: { body: '#2F6FD6', iron: '#3A424E', plinth: '#272C34', gear: '#DCE4EC', rubber: '#20242C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.factory_yellow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const boomPitch = 0.36;
    const jibPitch = -0.24;

    const L = strictLayout({
        S,
        boomReach,
        plinthW: 1.56 * S,
        plinthH: 0.24 * S,
        plinthD: 1.56 * S,
        pedestalH: 0.72 * S,
        rPedestalBot: 0.44 * S,
        rPedestalTop: 0.36 * S,
        slewY: 0.96 * S,
        rSlew: 0.42 * S,
        turretW: 0.86 * S,
        turretH: 0.56 * S,
        turretD: 1.22 * S,
        boomPivotY: 0.52 * S,
        boomPivotZ: 0.14 * S,
        boomLen: 1.52 * S * boomReach,
        boomW: 0.30 * S,
        boomD: 0.34 * S,
        jibLen: 1.28 * S * boomReach,
        jibW: 0.24 * S,
        jibH: 0.26 * S,
        boomPitch,
        jibPitch,
        rGear: 0.20 * S,
        rGauge: 0.105 * S,
        rGaugeFace: 0.088 * S,
        consoleX: -1.24 * S,
        consoleZ: -0.18 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPlinth = makeMat('mat_crane_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matRubber = makeMat('mat_crane_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.82, metalness: 0.03, microKind: 'rubber'
    });
    const matIron = makeMat('mat_crane_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines'
    });
    const matBody = makeMat('mat_crane_body', 'primary_surface', {
        color: pal.body, roughness: 0.34, metalness: 0.16, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.24, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: '#D2DCE6', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_crane_slew_gear', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGear = makeMat('mat_crane_gear', 'metal_hardware', {
        color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
    });
    const matGlass = makeMat('mat_crane_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.45, depthWrite: false
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matBoomStencil = makeCanvasDecal('mat_crane_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1D222B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A823';
        for (let i = -2; i < 16; i++) {
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, 0);
            ctx2d.lineTo(i * 44 + 20, 0);
            ctx2d.lineTo(i * 44 - 4, 24);
            ctx2d.lineTo(i * 44 - 24, 24);
            ctx2d.closePath();
            ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i * 44, h - 24);
            ctx2d.lineTo(i * 44 + 20, h - 24);
            ctx2d.lineTo(i * 44 - 4, h);
            ctx2d.lineTo(i * 44 - 24, h);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ASSY-04 · MAX 4.5T', w * 0.5, h * 0.52, w * 0.88);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.12 });

    const matGauge = makeCanvasDecal('mat_crane_gauge', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx2d.fillStyle = '#141820';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.88, Math.PI * 0.78, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.88, Math.PI * 1.90, Math.PI * 2.22); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.62, cy - r * 0.42); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', cx, cy + r * 0.55, w * 0.55);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matConsoleScreen = makeCanvasDecal('mat_crane_console_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1622';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B4263';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#00E5FF';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CRANE SYS // OK', 22, 42, w - 44);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(22, 62, (w - 44) * 0.68, 22);
        ctx2d.strokeStyle = '#8FD3F4';
        ctx2d.strokeRect(22, 62, w - 44, 22);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.font = 'bold 20px monospace';
        ctx2d.fillText('LOAD: 2.4T  HYD: 185B', 22, 118, w - 44);
        ctx2d.fillStyle = '#FF9E2C';
        ctx2d.fillText('LOCK: ENGAGED', 22, 154, w - 44);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.22, metalness: 0.05,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.factory_yellow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_body) matByName.mat_crane_body.color.set(p.body);
        if (matByName.mat_crane_iron) matByName.mat_crane_iron.color.set(p.iron);
        if (matByName.mat_crane_gear) matByName.mat_crane_gear.color.set(p.gear);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.32);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.6);
        }
        if (matByName.mat_crane_gauge) {
            setDayEmissive(matByName.mat_crane_gauge, g, 0.22);
            setNightEmissive(matByName.mat_crane_gauge, g, 1.15);
        }
    });

    // ---- 1. Static Plinth, Pedestal Column & Hydraulic Manifold ----
    const plinth = markNamedPart(makeMesh('crane_concrete_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04 * S, 2, L.smooth), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const anchorPlateGeo = makeRoundedBox(1.16 * S, 0.06 * S, 1.16 * S, 0.02 * S, 2, L.smooth);
    const anchorPlate = markNamedPart(makeMesh('crane_anchor_plate', bakeConvexEdgeHighlight(anchorPlateGeo), matIron));
    anchorPlate.position.set(0, L.plinthH + 0.024 * S, 0);
    animGroup.add(anchorPlate);

    const boltGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.038 * S], [0.026 * S, 0.046 * S], [0, 0.046 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`crane_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
            bolt.position.set(sx * 0.46 * S, L.plinthH + 0.05 * S, sz * 0.46 * S);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    const pedestalGeo = makeLatheProfile([
        [0, 0], [L.rPedestalBot, 0], [L.rPedestalBot, 0.10 * S],
        [L.rPedestalTop * 1.06, 0.16 * S], [L.rPedestalTop, L.pedestalH - 0.10 * S],
        [L.rSlew * 0.96, L.pedestalH - 0.06 * S], [L.rSlew * 0.96, L.pedestalH], [0, L.pedestalH]
    ], 16);
    const pedestal = markNamedPart(makeMesh('crane_pedestal_column', pedestalGeo, matIron));
    pedestal.position.set(0, L.plinthH + 0.02 * S, 0);
    animGroup.add(pedestal);

    const gussetGeo = makeBeveledExtrude([[0, 0], [0.22 * S, 0], [0.04 * S, 0.44 * S], [0, 0.44 * S]], 0.05 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const gusset = makeMesh(`crane_pedestal_gusset_${i + 1}`, gussetGeo, matBody);
        gusset.position.set(Math.cos(ang) * 0.34 * S, L.plinthH + 0.04 * S, Math.sin(ang) * 0.34 * S);
        gusset.rotation.y = -ang;
        animGroup.add(gusset);
    }
    gussetGeo.dispose();

    // Slew ring gear (radial_y AO for Y-axis rotation safety)
    const slewRingGeo = makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.88, 0.48), 0.10 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 });
    const slewRing = markNamedPart(makeMesh('crane_slew_ring', bakeConvexEdgeHighlight(slewRingGeo), matSlewGear));
    slewRing.position.set(0, L.slewY - 0.03 * S, 0);
    animGroup.add(slewRing);

    // Low-mounted hydraulic manifold + pipe flanges + circular pressure gauge (strictly below slewY)
    const manifold = markNamedPart(makeMesh('crane_hydraulic_manifold', makeRoundedBox(0.92 * S, 0.26 * S, 0.34 * S, 0.024 * S, 2, L.smooth), matIron));
    manifold.position.set(0, L.plinthH + 0.22 * S, 0.36 * S);
    animGroup.add(manifold);

    const flangeGeo = makeLatheProfile([[0.065 * S, 0], [0.125 * S, 0], [0.125 * S, 0.035 * S], [0.095 * S, 0.035 * S], [0.095 * S, 0.16 * S], [0.065 * S, 0.16 * S]], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`crane_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * 0.44 * S, L.plinthH + 0.22 * S, 0.36 * S);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    const gaugeGeo = makeLatheProfile([
        [0, -0.05 * S], [L.rGauge, -0.05 * S], [L.rGauge, 0.03 * S], [L.rGaugeFace, 0.045 * S], [0, 0.045 * S]
    ], 16);
    gaugeGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('crane_pressure_gauge_body', gaugeGeo, matChrome));
    gaugeBody.position.set(0.24 * S, L.plinthH + 0.24 * S, 0.54 * S);
    animGroup.add(gaugeBody);
    mountSurfaceDecal('crane_pressure_gauge_dial', gaugeBody, matGauge, [L.rGaugeFace * 1.78, L.rGaugeFace * 1.78], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // ---- 2. 360° Rotating Turret Assembly (turret_yaw_pivot) ----
    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretDeck = markNamedPart(makeMesh('crane_turret_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, 0.14 * S, L.turretD, 0.025 * S, 2, L.smooth)), matIron));
    turretDeck.position.set(0, 0.08 * S, -0.14 * S);
    turretYaw.add(turretDeck);

    const turretHousing = markNamedPart(makeMesh('crane_turret_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.44 * S, 0.72 * S, 0.04 * S, 2, L.smooth)), matBody));
    turretHousing.position.set(0, 0.35 * S, -0.06 * S);
    turretYaw.add(turretHousing);

    const counterweight = markNamedPart(makeMesh('crane_counterweight', bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.46 * S, 0.40 * S, 0.045 * S, 2, L.smooth)), matIron));
    counterweight.position.set(0, 0.36 * S, -0.56 * S);
    turretYaw.add(counterweight);

    const finGeo = makeRoundedBox(0.64 * S, 0.028 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`crane_cooling_fin_${f + 1}`, finGeo, matChrome);
        fin.position.set(0, 0.22 * S + f * 0.095 * S, -0.77 * S);
        turretYaw.add(fin);
    }
    finGeo.dispose();

    // Twin shoulder cheek plates supporting boom_pivot
    const cheekGeo = makeBeveledExtrude([
        [-0.24 * S, 0], [0.28 * S, 0], [0.16 * S, 0.56 * S], [-0.14 * S, 0.56 * S]
    ], 0.065 * S, 0.01 * S, { axis: 'x', bevelSegments: 1 });
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`crane_turret_cheek_${sgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(cheekGeo.clone()), matBody);
        cheek.position.set(sgn * 0.22 * S, 0.14 * S, 0.12 * S);
        turretYaw.add(cheek);
    }
    cheekGeo.dispose();

    // Concentric spinning servo drive cog (gear_pivot, aoAxis: radial_z)
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', turretYaw, [0.43 * S, 0.36 * S, -0.10 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.08 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('crane_servo_drive_gear', cogGeo, matGear)));
    cogGeo.dispose();
    const gearHubGeo = makeLatheProfile([[0, -0.06 * S], [0.075 * S, -0.06 * S], [0.075 * S, 0.06 * S], [0, 0.06 * S]], 12);
    gearHubGeo.rotateX(Math.PI * 0.5);
    gearPivot.add(makeMesh('crane_servo_gear_hub', gearHubGeo, matIron));
    gearHubGeo.dispose();

    // Asymmetric focal accent: side warning beacon mast on turret left-rear
    const beaconBase = makeMesh('crane_beacon_base', makeLatheProfile([[0, 0], [0.07 * S, 0], [0.07 * S, 0.05 * S], [0.05 * S, 0.08 * S], [0, 0.08 * S]], 10), matIron);
    beaconBase.position.set(0.30 * S, 0.58 * S, -0.56 * S);
    const beaconCore = makeMesh('crane_status_beacon', new THREE.SphereGeometry(0.058 * S, 10, 8), matGlow, false);
    beaconCore.position.set(0.30 * S, 0.69 * S, -0.56 * S);
    const beaconDome = makeMesh('crane_beacon_dome', makeLatheProfile([[0, 0], [0.072 * S, 0], [0.072 * S, 0.09 * S], [0.048 * S, 0.14 * S], [0, 0.155 * S]], 12), matGlass, false);
    beaconDome.position.set(0.30 * S, 0.63 * S, -0.56 * S);
    turretYaw.add(beaconBase, beaconCore, beaconDome);

    // Front turret clevis bracket for main hydraulic boom piston
    const clevisBase = makeMesh('crane_piston_clevis_base', makeRoundedBox(0.18 * S, 0.16 * S, 0.18 * S, 0.02 * S, 1, 2.5), matIron);
    clevisBase.position.set(0, 0.24 * S, 0.42 * S);
    turretYaw.add(clevisBase);

    // ---- 3. Articulated Multi-Link Robotic Boom -> Jib -> Wrist Hierarchy ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYaw, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'crane_boom', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-48, 22] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomPitch, 0, 0] });

    const boomPinGeo = makeLatheProfile([[0, -0.26 * S], [0.075 * S, -0.26 * S], [0.075 * S, 0.26 * S], [0, 0.26 * S]], 12);
    boomPinGeo.rotateZ(Math.PI * 0.5);
    boomOffset.add(makeMesh('crane_boom_pivot_pin', boomPinGeo, matChrome));
    boomPinGeo.dispose();

    const boomGirder = markNamedPart(makeMesh('crane_boom_girder', bakeConvexEdgeHighlight(makeRoundedBox(L.boomW, L.boomLen, L.boomD, 0.032 * S, 2, L.smooth)), matBody));
    boomGirder.position.set(0, L.boomLen * 0.5, 0);
    boomOffset.add(boomGirder);

    mountSurfaceDecal('crane_boom_stencil_l', boomGirder, matBoomStencil, [0.92 * S, 0.22 * S], {
        face: '+x', rollDeg: 90, surfaceOffset: 0.0045 * S, parent: boomOffset
    });
    mountSurfaceDecal('crane_boom_stencil_r', boomGirder, matBoomStencil, [0.92 * S, 0.22 * S], {
        face: '-x', rollDeg: -90, surfaceOffset: 0.0045 * S, parent: boomOffset
    });

    // Boom underside & dorsal piston lugs + hydraulic hose conduit
    const boomLugBot = makeMesh('crane_boom_piston_lug', makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.02 * S, 1, 2.5), matIron);
    boomLugBot.position.set(0, L.boomLen * 0.46, L.boomD * 0.52);
    const boomLugTop = makeMesh('crane_boom_jib_lug', makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.02 * S, 1, 2.5), matIron);
    boomLugTop.position.set(0, L.boomLen * 0.58, -L.boomD * 0.52);
    boomOffset.add(boomLugBot, boomLugTop);

    const hoseGeo = makeTaperedTube([
        [-L.boomW * 0.54, 0.08 * S, -0.06 * S],
        [-L.boomW * 0.58, L.boomLen * 0.50, -0.08 * S],
        [-L.boomW * 0.54, L.boomLen * 0.94, -0.04 * S]
    ], 0.028 * S, 10, 8);
    boomOffset.add(makeMesh('crane_boom_hydraulic_hose', hoseGeo, matRubber));
    hoseGeo.dispose();

    // Coupled telescoping hydraulic piston bridging turretYaw -> boomOffset
    buildTelescopingPiston(
        'boom_piston',
        turretYaw, [0, 0.24 * S, 0.44 * S],
        boomOffset, [0, L.boomLen * 0.46, L.boomD * 0.54],
        [0.062 * S, 0.036 * S],
        { cylinder: matIron, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.85 }
    );

    // Jib Forearm (jib_pivot)
    const jibPivot = markNamedPart(mountPivotAtLocal('jib_pivot', boomOffset, [0, L.boomLen, 0], {
        role: 'crane_jib', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 75] }
    }));
    const jibOffset = makeOffsetGroup(jibPivot, 'jib_offset', { rot: [L.jibPitch, 0, 0] });

    const elbowHubGeo = makeLatheProfile([[0, -0.22 * S], [0.16 * S, -0.22 * S], [0.16 * S, 0.22 * S], [0, 0.22 * S]], 14);
    elbowHubGeo.rotateZ(Math.PI * 0.5);
    jibOffset.add(markNamedPart(makeMesh('crane_elbow_knuckle', elbowHubGeo, matIron)));
    elbowHubGeo.dispose();

    const jibBeam = markNamedPart(makeMesh('crane_jib_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.jibW, L.jibH, L.jibLen, 0.028 * S, 2, L.smooth)), matBody));
    jibBeam.position.set(0, 0, L.jibLen * 0.5);
    jibOffset.add(jibBeam);

    const jibLug = makeMesh('crane_jib_piston_lug', makeRoundedBox(0.15 * S, 0.16 * S, 0.16 * S, 0.02 * S, 1, 2.5), matIron);
    jibLug.position.set(0, L.jibH * 0.52, L.jibLen * 0.28);
    jibOffset.add(jibLug);

    // Coupled telescoping hydraulic piston bridging boomOffset -> jibOffset
    buildTelescopingPiston(
        'jib_piston',
        boomOffset, [0, L.boomLen * 0.58, -L.boomD * 0.54],
        jibOffset, [0, L.jibH * 0.54, L.jibLen * 0.28],
        [0.052 * S, 0.030 * S],
        { cylinder: matIron, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.85 }
    );

    // Work spotlight under jib tip
    const lampHousing = makeMesh('crane_jib_worklight_housing', makeRoundedBox(0.16 * S, 0.08 * S, 0.10 * S, 0.015 * S, 1, 2.4), matIron);
    lampHousing.position.set(0, -L.jibH * 0.52, L.jibLen * 0.72);
    const lampLens = makeMesh('crane_jib_worklight_lens', makeRoundedBox(0.13 * S, 0.025 * S, 0.08 * S, 0.008 * S, 1, 2.4), matGlow, false);
    lampLens.position.set(0, -L.jibH * 0.56, L.jibLen * 0.72);
    jibOffset.add(lampHousing, lampLens);

    // ---- 4. Plumb-Level Wrist & Vehicle Grapple Assembly (wrist_pivot) ----
    const wristPivot = markNamedPart(mountPivotAtLocal('wrist_pivot', jibOffset, [0, 0, L.jibLen], {
        role: 'crane_wrist', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    }));
    const wristOffset = makeOffsetGroup(wristPivot, 'wrist_offset', { rot: [-(L.boomPitch + L.jibPitch), 0, 0] });

    const wristCapGeo = makeLatheProfile([[0, -0.18 * S], [0.15 * S, -0.18 * S], [0.17 * S, -0.04 * S], [0.13 * S, 0.08 * S], [0, 0.08 * S]], 14);
    wristOffset.add(markNamedPart(makeMesh('crane_wrist_rotator', wristCapGeo, matIron)));
    wristCapGeo.dispose();

    const hoistStem = makeMesh('crane_hoist_stem', makeLatheProfile([[0, -0.34 * S], [0.065 * S, -0.34 * S], [0.065 * S, -0.14 * S], [0, -0.14 * S]], 12), matChrome);
    wristOffset.add(hoistStem);

    if (grappleStyle === 'chassis_spreader') {
        const spreaderBar = markNamedPart(makeMesh('crane_chassis_spreader_bar', bakeConvexEdgeHighlight(makeRoundedBox(1.16 * S, 0.12 * S, 0.24 * S, 0.024 * S, 2, L.smooth)), matBody));
        spreaderBar.position.set(0, -0.38 * S, 0);
        wristOffset.add(spreaderBar);

        const clampArmGeo = makeBeveledExtrude([
            [-0.04 * S, 0], [0.04 * S, 0], [0.06 * S, -0.34 * S], [-0.02 * S, -0.40 * S], [-0.09 * S, -0.36 * S]
        ], 0.14 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 });
        for (const sgn of [-1, 1]) {
            const arm = makeMesh(`crane_spreader_clamp_${sgn > 0 ? 'l' : 'r'}`, clampArmGeo, matIron);
            arm.position.set(sgn * 0.50 * S, -0.40 * S, 0);
            if (sgn < 0) arm.rotation.y = Math.PI;
            wristOffset.add(arm);

            const pad = makeMesh(`crane_mag_pad_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.10 * S, 0.14 * S, 0.22 * S, 0.016 * S, 1, 2.4), matRubber);
            pad.position.set(sgn * 0.44 * S, -0.70 * S, 0);
            wristOffset.add(pad);
        }
        clampArmGeo.dispose();
    } else {
        const clawHub = markNamedPart(makeMesh('crane_claw_actuator_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.18 * S, 0.36 * S, 0.03 * S, 2, L.smooth)), matBody));
        clawHub.position.set(0, -0.40 * S, 0);
        wristOffset.add(clawHub);

        const fingerGeo = makeBeveledExtrude([
            [0, 0], [0.09 * S, -0.02 * S], [0.16 * S, -0.22 * S], [0.05 * S, -0.42 * S], [-0.03 * S, -0.38 * S], [0.06 * S, -0.20 * S]
        ], 0.07 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 });
        for (let i = 0; i < 3; i++) {
            const ang = (i * Math.PI * 2) / 3;
            const finger = makeMesh(`crane_engine_claw_jaw_${i + 1}`, fingerGeo, matIron);
            finger.position.set(Math.cos(ang) * 0.14 * S, -0.46 * S, Math.sin(ang) * 0.14 * S);
            finger.rotation.y = -ang;
            wristOffset.add(finger);
        }
        fingerGeo.dispose();
    }

    // ---- 5. Optional Operator Telemetry Console (Outside 360° Turret Sweep Cylinder) ----
    if (hasControlConsole) {
        const consoleGroup = makeGroup('crane_control_console_group');
        consoleGroup.position.set(L.consoleX, 0, L.consoleZ);
        consoleGroup.rotation.y = 0.42;
        animGroup.add(consoleGroup);

        const cBase = makeMesh('crane_console_base', makeRoundedBox(0.46 * S, 0.08 * S, 0.42 * S, 0.018 * S, 2, L.smooth), matPlinth);
        cBase.position.set(0, 0.04 * S, 0);
        const cPost = makeMesh('crane_console_pedestal', makeRoundedBox(0.20 * S, 0.78 * S, 0.18 * S, 0.022 * S, 2, L.smooth), matIron);
        cPost.position.set(0, 0.44 * S, 0);
        const cHead = markNamedPart(makeMesh('crane_console_head', makeRecessedPanel(0.48 * S, 0.34 * S, 0.22 * S, 0.045 * S, 0.035 * S, 0.014 * S, { upAxis: '+z' }), matBody));
        cHead.position.set(0, 0.94 * S, 0.02 * S);
        cHead.rotation.x = -0.35;
        consoleGroup.add(cBase, cPost, cHead);

        mountSurfaceDecal('crane_console_telemetry_ui', cHead, matConsoleScreen, [0.36 * S, 0.23 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.0045 * S, parent: consoleGroup
        });

        const eStop = makeMesh('crane_console_estop', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.038 * S, 0.035 * S], [0.028 * S, 0.045 * S], [0, 0.045 * S]], 10), matGlow, false);
        eStop.position.set(0.16 * S, 0.80 * S, 0.12 * S);
        consoleGroup.add(eStop);

        // Floor cable duct connecting console to plinth
        makeStrutBetween('crane_console_cable_duct', [L.consoleX + 0.18 * S, 0.045 * S, L.consoleZ + 0.04 * S], [-L.plinthW * 0.48, 0.045 * S, -0.06 * S], 0.042 * S, matRubber, { embed: 0.03 * S, parent: animGroup });
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-0.60 * S, L.plinthH + 0.22 * S, 0.36 * S], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0.60 * S, L.plinthH + 0.22 * S, 0.36 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', wristOffset, [0, -0.74 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, pedestal, manifold], { name: 'col_crane_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([turretDeck, turretHousing, counterweight], { name: 'col_crane_turret', type: 'box', parentNode: turretYaw, layer: 'mechanism' });
    addAutoCollider([boomGirder], { name: 'col_crane_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });
    addAutoCollider([jibBeam], { name: 'col_crane_jib', type: 'box', parentNode: jibOffset, layer: 'mechanism' });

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