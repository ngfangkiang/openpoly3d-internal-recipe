// Asset: rocket_dish_antenna | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot + core_pivot)
// Elevating parabolic rocket-tracking dish with telescoping hydraulic actuator, rocket-fin stabilizers, and RF feed nosecone.

export const meta = {
    id: 'rocket_dish_antenna',
    name: 'Rocket Dish Antenna',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'radar_tracking', 'pipe_ports'],
    sceneTags: ['rocket', 'dish', 'antenna', 'radar', 'telemetry', 'space', 'launchpad', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'launch_white', options: ['launch_white', 'deep_space_gold', 'orbital_navy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        dishDiameter: { type: 'number', group: 'proportion', default: 1.56, min: 1.24, max: 1.92, step: 0.08 },
        hasTelemetryPod: { type: 'boolean', group: 'structure', default: true },
        hasSubReflector: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Launchpad White Array',
            values: { colorway: 'launch_white', accentColor: '', dishDiameter: 1.56, hasTelemetryPod: true, hasSubReflector: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Orbital Relay',
            values: { colorway: 'orbital_navy', accentColor: '', dishDiameter: 1.24, hasTelemetryPod: false, hasSubReflector: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space Gold Dish',
            values: { colorway: 'deep_space_gold', accentColor: '', dishDiameter: 1.92, hasTelemetryPod: true, hasSubReflector: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Uplink',
            values: { colorway: 'launch_white', accentColor: '#00E5FF', dishDiameter: 1.64, hasTelemetryPod: true, hasSubReflector: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Navy Cassegrain Dish',
            values: { colorway: 'orbital_navy', accentColor: '#FF9E2C', dishDiameter: 1.48, hasTelemetryPod: false, hasSubReflector: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rocket_launch_gantry', 'orbital_telemetry_console', 'cryo_fuel_tank_skid', 'lunar_rover_drone'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['launch_white', 'deep_space_gold', 'orbital_navy'], 'launch_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const dishDiameter = clamp(options.dishDiameter, 1.24, 1.92, 1.56);
    const hasTelemetryPod = options.hasTelemetryPod !== undefined ? Boolean(options.hasTelemetryPod) : true;
    const hasSubReflector = options.hasSubReflector !== undefined ? Boolean(options.hasSubReflector) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, dishDiameter, hasTelemetryPod, hasSubReflector, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        launch_white: { shell: '#EAEFF5', frame: '#3A414A', metal: '#B8C4D0', accent: '#E66328', base: '#343A44', glow: '#00E5FF' },
        deep_space_gold: { shell: '#DCE2EA', frame: '#2E343E', metal: '#D4A24C', accent: '#C93B4B', base: '#272C34', glow: '#FF9E2C' },
        orbital_navy: { shell: '#2F5E9E', frame: '#2A313C', metal: '#C2CDD8', accent: '#E8A838', base: '#242932', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.launch_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rDish = dishDiameter * 0.5 * S;
    const dishDepth = rDish * 0.40;
    const baseW = 1.48 * S;
    const baseH = 0.20 * S;
    const baseD = 1.48 * S;
    const pedH = 0.66 * S;
    const slewY = baseH + pedH;
    const rPed = 0.34 * S;
    const rSlew = 0.42 * S;
    const yokeHalfW = 0.30 * S;
    const trunnionRelY = rDish * 0.82 + 0.08 * S;
    const dishBackZ = 0.14 * S;
    const feedTipZ = dishBackZ + dishDepth + rDish * 0.48;
    const rGauge = 0.11 * S;
    const pipeY = baseH + pedH * 0.46;
    const pipeX = rPed + 0.19 * S;

    const L = strictLayout({
        S, rDish, dishDepth, baseW, baseH, baseD, pedH, slewY, rPed, rSlew,
        yokeHalfW, trunnionRelY, dishBackZ, feedTipZ, rGauge, pipeY, pipeX,
        smooth: roleProfile.smoothness || 2.45
    });

    const matBase = makeMat('mat_ant_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matShell = makeMat('mat_ant_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.34, metalness: 0.16, hdrMetalness: 0.28,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matFrame = makeMat('mat_ant_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.80,
        microKind: 'panel_lines', aoAxis: 'radial_y'
    });
    const matMetal = makeMat('mat_ant_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matChrome = makeMat('mat_ant_chrome', 'metal_hardware', {
        color: '#DCE5EE', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94,
        aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_ant_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.38, metalness: 0.14, hdrMetalness: 0.25,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_ant_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_ant_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.launch_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ant_base) matByName.mat_ant_base.color.set(p.base);
        if (matByName.mat_ant_shell) matByName.mat_ant_shell.color.set(p.shell);
        if (matByName.mat_ant_frame) matByName.mat_ant_frame.color.set(p.frame);
        if (matByName.mat_ant_metal) matByName.mat_ant_metal.color.set(p.metal);
        if (matByName.mat_ant_accent) matByName.mat_ant_accent.color.set(p.accent);
        if (matByName.mat_ant_glow) {
            matByName.mat_ant_glow.color.set(g);
            setDayEmissive(matByName.mat_ant_glow, g, 0.32);
            setNightEmissive(matByName.mat_ant_glow, g, 1.55);
        }
    });

    // ---- 1. Static Launchpad Plinth & Pedestal (strictly below L.slewY) ----
    const baseGroup = makeGroup('ant_base_assembly');
    animGroup.add(baseGroup);

    const plinth = markNamedPart(makeMesh(
        'ant_concrete_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, L.smooth)),
        matBase
    ));
    plinth.position.set(0, L.baseH * 0.5, 0);
    baseGroup.add(plinth);

    const plinthCollarGeo = makeLatheProfile([
        [0, 0], [L.rPed * 1.48, 0], [L.rPed * 1.44, 0.07 * S],
        [L.rPed * 1.18, 0.11 * S], [0, 0.11 * S]
    ], lodSeg(20, 12));
    const plinthCollar = makeMesh('ant_plinth_collar', plinthCollarGeo, matFrame);
    plinthCollar.position.set(0, L.baseH - 0.01 * S, 0);
    baseGroup.add(plinthCollar);
    plinthCollarGeo.dispose();

    // 4 Corner Anchor Bolts + Rocket-Fin Outrigger Buttresses
    const boltGeo = makeLatheProfile([
        [0, 0], [0.055 * S, 0], [0.055 * S, 0.04 * S], [0.04 * S, 0.055 * S], [0, 0.055 * S]
    ], 8);
    const finPts = [
        [0, 0], [0.28 * S, 0], [0.24 * S, 0.12 * S], [0.07 * S, 0.38 * S], [0, 0.38 * S]
    ];
    const outriggerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.065 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
        const cx = Math.cos(ang);
        const cz = Math.sin(ang);
        const bolt = makeMesh(`ant_anchor_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(cx * L.baseW * 0.54, L.baseH - 0.008 * S, cz * L.baseD * 0.54);
        baseGroup.add(bolt);

        const fin = makeMesh(`ant_outrigger_fin_${i + 1}`, outriggerGeo, matAccent);
        fin.position.set(cx * L.rPed * 0.92, L.baseH - 0.01 * S, cz * L.rPed * 0.92);
        fin.rotation.y = -ang;
        baseGroup.add(fin);
    }
    boltGeo.dispose();
    outriggerGeo.dispose();

    // Pedestal Column
    const pedGeo = makeLatheProfile([
        [0, 0], [L.rPed * 1.12, 0], [L.rPed * 1.06, L.pedH * 0.22],
        [L.rPed, L.pedH * 0.30], [L.rPed * 0.96, L.pedH * 0.84],
        [L.rSlew * 0.98, L.pedH * 0.92], [L.rSlew * 0.98, L.pedH + 0.02 * S], [0, L.pedH + 0.02 * S]
    ], lodSeg(24, 14));
    const pedestal = markNamedPart(makeMesh('ant_pedestal_column', pedGeo, matFrame));
    pedestal.position.set(0, L.baseH - 0.01 * S, 0);
    baseGroup.add(pedestal);
    pedGeo.dispose();

    // Front Recessed Service Bay + Azimuth Pressure Dial Gauge
    const bayGeo = makeRecessedPanel(0.36 * S, 0.32 * S, 0.14 * S, 0.036 * S, 0.045 * S, 0.01 * S, { face: '+z' });
    const serviceBay = markNamedPart(makeMesh('ant_service_bay', bayGeo, matFrame));
    serviceBay.position.set(0, L.baseH + L.pedH * 0.48, L.rPed * 0.88);
    baseGroup.add(serviceBay);
    bayGeo.dispose();

    const matStencil = makeCanvasDecal('mat_ant_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#19202A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.accent;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#EAEFF5';
        ctx2d.font = 'bold 42px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('DSC-09', w * 0.5, h * 0.44, w * 0.82);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('RF UPLINK', w * 0.5, h * 0.72, w * 0.82);
    }, {
        width: 256, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('ant_callsign_plate', serviceBay, matStencil, [0.25 * S, 0.21 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.045 * S, surfaceOffset: 0.005 * S, parent: baseGroup
    });

    // Rear Circular Azimuth Dial Gauge (back_34 detail)
    const gaugeCapGeo = makeLatheProfile([
        [0, 0], [L.rGauge * 1.15, 0], [L.rGauge * 1.15, 0.06 * S],
        [L.rGauge, 0.085 * S], [0, 0.085 * S]
    ], lodSeg(16, 10));
    gaugeCapGeo.rotateX(-Math.PI * 0.5);
    const gaugeHousing = makeMesh('ant_azimuth_gauge_housing', gaugeCapGeo, matMetal);
    gaugeHousing.position.set(0, L.baseH + L.pedH * 0.54, -L.rPed * 0.94);
    baseGroup.add(gaugeHousing);
    gaugeCapGeo.dispose();

    const matDial = makeCanvasDecal('mat_ant_azimuth_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.24); ctx2d.stroke();
        ctx2d.fillStyle = pal.accent;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('ant_azimuth_dial_decal', gaugeHousing, matDial, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: baseGroup
    });

    // Flanged Side Power / Telemetry Conduit Ports (port_a, port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.125 * S, 0], [0.125 * S, 0.14 * S], [0.155 * S, 0.14 * S],
        [0.155 * S, 0.19 * S], [0, 0.19 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`ant_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rPed - 0.02 * S), L.pipeY, 0);
        baseGroup.add(port);
    }
    flangeGeo.dispose();

    // Optional Ground Telemetry Cabinet (asymmetric macro focal, strictly below L.slewY)
    if (hasTelemetryPod) {
        const cabW = 0.34 * S;
        const cabH = 0.48 * S;
        const cabD = 0.28 * S;
        const cab = markNamedPart(makeMesh(
            'ant_telemetry_cabinet',
            bakeConvexEdgeHighlight(makeRoundedBox(cabW, cabH, cabD, 0.024 * S, 2, L.smooth)),
            matShell
        ));
        cab.position.set(L.baseW * 0.36, L.baseH + cabH * 0.5 - 0.01 * S, L.baseD * 0.30);
        baseGroup.add(cab);

        const cabCap = makeMesh('ant_telemetry_cap', makeRoundedBox(cabW * 0.90, 0.04 * S, cabD * 0.90, 0.01 * S, 1, 2.5), matAccent);
        cabCap.position.set(cab.position.x, L.baseH + cabH + 0.006 * S, cab.position.z);
        baseGroup.add(cabCap);

        const matScreen = makeCanvasDecal('mat_ant_telemetry_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(20, h * 0.65); ctx2d.lineTo(76, h * 0.42); ctx2d.lineTo(132, h * 0.58);
            ctx2d.lineTo(188, h * 0.26); ctx2d.lineTo(236, h * 0.36);
            ctx2d.stroke();
            ctx2d.fillStyle = '#EAEFF5';
            ctx2d.font = 'bold 26px monospace';
            ctx2d.textAlign = 'left';
            ctx2d.fillText('LOCK 99.4%', 22, h * 0.86, w - 44);
        }, {
            width: 256, height: 256, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.45
        });
        mountSurfaceDecal('ant_telemetry_screen', cab, matScreen, [cabW * 0.72, cabH * 0.44], {
            face: '+z', offsetUV: [0, 0.06 * S], surfaceOffset: 0.005 * S, parent: baseGroup
        });

        // Armored conduit bridging cabinet to pedestal
        makeStrutBetween(
            'ant_telemetry_conduit',
            [cab.position.x - cabW * 0.42, L.baseH + 0.14 * S, cab.position.z - cabD * 0.35],
            [L.rPed * 0.65, L.baseH + 0.18 * S, L.rPed * 0.45],
            0.032 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: baseGroup }
        );
    }

    // ---- 2. Azimuth Turret Pivot (turret_yaw_pivot) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 3.5, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    // Toothed Slew Ring Gear (centered at [0, 0, 0], horizontal XZ)
    const slewGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(18, L.rSlew * 1.06, L.rSlew * 0.90, 0.46),
        0.075 * S, 0.01 * S, { axis: 'z', bevelSegments: 1 }
    ));
    slewGearGeo.rotateX(Math.PI * 0.5);
    const slewGear = markNamedPart(makeMesh('ant_slew_ring_gear', slewGearGeo, matMetal));
    slewGear.position.set(0, 0.038 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    // Turntable Deck
    const deckGeo = makeLatheProfile([
        [0, 0], [L.rSlew * 0.96, 0], [L.rSlew * 0.96, 0.08 * S],
        [L.rSlew * 0.86, 0.13 * S], [0, 0.13 * S]
    ], lodSeg(20, 12));
    const deck = markNamedPart(makeMesh('ant_turntable_deck', deckGeo, matShell));
    deck.position.set(0, 0.065 * S, 0);
    turretYawPivot.add(deck);
    deckGeo.dispose();

    // Twin Rocket-Styled Elevation Yoke Cheeks
    const cheekPts = [
        [-0.22 * S, 0], [0.22 * S, 0], [0.16 * S, L.trunnionRelY + 0.08 * S],
        [-0.14 * S, L.trunnionRelY + 0.08 * S]
    ];
    const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.09 * S, 0.016 * S, { axis: 'x', bevelSegments: 2 }));
    const capGeo = makeLatheProfile([
        [0, 0], [0.115 * S, 0], [0.115 * S, 0.055 * S], [0.085 * S, 0.08 * S], [0, 0.08 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cheek = markNamedPart(makeMesh(`ant_yoke_cheek_${tag}`, cheekGeo, matFrame));
        cheek.position.set(sgn * L.yokeHalfW, 0.10 * S, 0);
        turretYawPivot.add(cheek);

        const cap = makeMesh(`ant_trunnion_cap_${tag}`, capGeo, matMetal);
        cap.rotation.z = -sgn * Math.PI * 0.5;
        cap.position.set(sgn * (L.yokeHalfW + 0.035 * S), L.trunnionRelY, 0);
        turretYawPivot.add(cap);
    }
    cheekGeo.dispose();
    capGeo.dispose();

    // Rear Counterweight Ballast Pod + Twin Rocket Booster Nozzle Accents (back_34 focal)
    const ballast = markNamedPart(makeMesh(
        'ant_counterweight_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 1.82, 0.24 * S, 0.30 * S, 0.03 * S, 2, L.smooth)),
        matShell
    ));
    ballast.position.set(0, 0.26 * S, -0.26 * S);
    turretYawPivot.add(ballast);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.055 * S, 0.06 * S], [0.088 * S, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(14, 10));
    nozzleGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const nozzle = makeMesh(`ant_booster_nozzle_${sgn > 0 ? 'l' : 'r'}`, nozzleGeo, matMetal);
        nozzle.position.set(sgn * 0.14 * S, 0.25 * S, -0.39 * S);
        turretYawPivot.add(nozzle);
    }
    nozzleGeo.dispose();

    // Optional Side Optical Star-Tracker Pod on Yoke (+X cheek, rotates with turret)
    if (hasTelemetryPod) {
        const pod = markNamedPart(makeMesh(
            'ant_optical_tracker_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.24 * S, 0.022 * S, 2, L.smooth)),
            matAccent
        ));
        pod.position.set(L.yokeHalfW + 0.11 * S, L.trunnionRelY * 0.62, 0.04 * S);
        turretYawPivot.add(pod);

        const lensRimGeo = makeLatheProfile([
            [0, 0], [0.055 * S, 0], [0.055 * S, 0.045 * S], [0, 0.045 * S]
        ], 12);
        lensRimGeo.rotateX(Math.PI * 0.5);
        const lens = makeMesh('ant_tracker_lens', lensRimGeo, matGlass, false);
        lens.position.set(pod.position.x, pod.position.y, pod.position.z + 0.115 * S);
        turretYawPivot.add(lens);
        lensRimGeo.dispose();

        const beacon = makeMesh('ant_yoke_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        beacon.position.set(pod.position.x, pod.position.y + 0.095 * S, pod.position.z - 0.04 * S);
        turretYawPivot.add(beacon);
    }

    // ---- 3. Elevation Pitch Pivot (barrel_pitch_pivot -> dish_pitch_offset) ----
    const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionRelY, 0], {
        role: 'dish_elevation', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-48, 12] }
    }));
    const dishPitchOffset = makeOffsetGroup(barrelPitchPivot, 'dish_pitch_offset', { rot: [-0.46, 0, 0] });

    // Central Dish Backing Hub & Trunnion Axle Shaft
    const axleGeo = makeLatheProfile([
        [0, -L.yokeHalfW * 1.06], [0.068 * S, -L.yokeHalfW * 1.06],
        [0.068 * S, L.yokeHalfW * 1.06], [0, L.yokeHalfW * 1.06]
    ], lodSeg(12, 8));
    axleGeo.rotateZ(Math.PI * 0.5);
    dishPitchOffset.add(makeMesh('ant_trunnion_axle', axleGeo, matMetal));
    axleGeo.dispose();

    const hubGeo = makeLatheProfile([
        [0, -0.14 * S], [0.22 * S, -0.14 * S], [0.26 * S, -0.05 * S],
        [0.24 * S, L.dishBackZ + 0.04 * S], [0, L.dishBackZ + 0.04 * S]
    ], lodSeg(18, 12));
    hubGeo.rotateX(Math.PI * 0.5);
    dishPitchOffset.add(markNamedPart(makeMesh('ant_dish_back_hub', hubGeo, matFrame)));
    hubGeo.dispose();

    // Watertight Double-Walled Parabolic Dish Reflector (concave opening faces +Z)
    const wallT = 0.042 * S;
    const dishPts = [[0, L.dishBackZ - wallT]];
    const steps = 10;
    for (let i = 1; i <= steps; i++) {
        const u = i / steps;
        const rr = u * L.rDish;
        const yy = L.dishBackZ + (u * u) * L.dishDepth - wallT * (1 - 0.35 * u);
        dishPts.push([rr, yy]);
    }
    dishPts.push([L.rDish + 0.025 * S, L.dishBackZ + L.dishDepth + 0.015 * S]);
    dishPts.push([L.rDish - 0.01 * S, L.dishBackZ + L.dishDepth + 0.032 * S]);
    for (let i = steps - 1; i >= 1; i--) {
        const u = i / steps;
        const rr = u * (L.rDish - 0.015 * S);
        const yy = L.dishBackZ + (u * u) * L.dishDepth + 0.008 * S;
        dishPts.push([rr, yy]);
    }
    dishPts.push([0, L.dishBackZ + 0.008 * S]);
    const dishGeo = makeLatheProfile(dishPts, lodSeg(28, 18), null, 38);
    dishGeo.rotateX(Math.PI * 0.5);
    dishPitchOffset.add(markNamedPart(makeMesh('ant_parabolic_dish', dishGeo, matShell)));
    dishGeo.dispose();

    // 6 Radial Structural Backing Ribs + 4 Rocket-Style Outer Rim Stabilizer Fins
    for (let i = 0; i < 6; i++) {
        const ang = i * (Math.PI / 3);
        const pA = [Math.cos(ang) * 0.18 * S, Math.sin(ang) * 0.18 * S, L.dishBackZ - 0.05 * S];
        const pB = [Math.cos(ang) * (L.rDish * 0.88), Math.sin(ang) * (L.rDish * 0.88), L.dishBackZ + L.dishDepth * 0.72 - 0.03 * S];
        makeStrutBetween(`ant_dish_back_rib_${i + 1}`, pA, pB, 0.028 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: dishPitchOffset });
    }

    const rimFinPts = [
        [0, 0], [0.16 * S, 0.02 * S], [0.13 * S, 0.14 * S], [0.02 * S, 0.18 * S], [0, 0.12 * S]
    ];
    const rimFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimFinPts, 0.032 * S, 0.007 * S, { axis: 'z', bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
        const ang = i * (Math.PI * 0.5);
        const rFin = makeMesh(`ant_dish_rocket_fin_${i + 1}`, rimFinGeo, matAccent);
        rFin.position.set(
            Math.cos(ang) * (L.rDish - 0.02 * S),
            Math.sin(ang) * (L.rDish - 0.02 * S),
            L.dishBackZ + L.dishDepth - 0.07 * S
        );
        rFin.rotation.z = ang;
        dishPitchOffset.add(rFin);
    }
    rimFinGeo.dispose();

    // Rocket-Nosecone Feed Horn Assembly
    const feedBaseZ = L.dishBackZ + 0.02 * S;
    const feedLen = L.feedTipZ - feedBaseZ;
    const feedGeo = makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.125 * S, feedLen * 0.18],
        [0.068 * S, feedLen * 0.36], [0.068 * S, feedLen * 0.68],
        [0.105 * S, feedLen * 0.74], [0.095 * S, feedLen * 0.84],
        [0.045 * S, feedLen], [0, feedLen]
    ], lodSeg(18, 12));
    feedGeo.rotateX(Math.PI * 0.5);
    const feedHorn = markNamedPart(makeMesh('ant_rocket_feed_horn', feedGeo, matMetal));
    feedHorn.position.set(0, 0, feedBaseZ);
    dishPitchOffset.add(feedHorn);
    feedGeo.dispose();

    // 3 or 4 Feed-Horn Support Struts
    const strutCount = hasSubReflector ? 4 : 3;
    for (let i = 0; i < strutCount; i++) {
        const ang = (hasSubReflector ? Math.PI * 0.25 : Math.PI * 0.5) + i * ((Math.PI * 2) / strutCount);
        const pRim = [
            Math.cos(ang) * (L.rDish * 0.86),
            Math.sin(ang) * (L.rDish * 0.86),
            L.dishBackZ + L.dishDepth * 0.76
        ];
        const pCollar = [
            Math.cos(ang) * 0.075 * S,
            Math.sin(ang) * 0.075 * S,
            feedBaseZ + feedLen * 0.78
        ];
        makeStrutBetween(`ant_feed_strut_${i + 1}`, pRim, pCollar, 0.022 * S, matChrome, { embed: 0.02 * S, radialSeg: 8, parent: dishPitchOffset });
    }

    // Optional Cassegrain Sub-Reflector & Outer Calibration Ring
    if (hasSubReflector) {
        const subGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.18 * S, 0.045 * S], [0.09 * S, 0.11 * S], [0, 0.13 * S]
        ], lodSeg(18, 12));
        subGeo.rotateX(Math.PI * 0.5);
        const subReflector = markNamedPart(makeMesh('ant_cassegrain_subreflector', subGeo, matAccent));
        subReflector.position.set(0, 0, L.feedTipZ - 0.09 * S);
        dishPitchOffset.add(subReflector);
        subGeo.dispose();

        const outerRingGeo = new THREE.TorusGeometry(L.rDish + 0.015 * S, 0.022 * S, 8, lodSeg(28, 18));
        const outerRing = makeMesh('ant_dish_rim_bezel', outerRingGeo, matMetal);
        outerRing.position.set(0, 0, L.dishBackZ + L.dishDepth + 0.018 * S);
        dishPitchOffset.add(outerRing);
        outerRingGeo.dispose();
    }

    // ---- 4. Energy Core Pivot (core_pivot at Feed-Horn Tip) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', dishPitchOffset, [0, 0, L.feedTipZ + (hasSubReflector ? 0.035 * S : 0.01 * S)], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(markNamedPart(makeMesh('ant_rf_core_emitter', new THREE.SphereGeometry(0.052 * S, 12, 10), matGlow, false)));
    const phaseRingGeo = new THREE.TorusGeometry(0.088 * S, 0.013 * S, 8, 16);
    corePivot.add(makeMesh('ant_rf_phase_ring', phaseRingGeo, matChrome));
    phaseRingGeo.dispose();

    // ---- 5. Coupled Telescoping Elevation Hydraulic Piston (look_at_pair) ----
    buildTelescopingPiston(
        'dish_elev_piston',
        turretYawPivot, [0, 0.12 * S, 0.25 * S],
        dishPitchOffset, [0, -0.22 * S, 0.14 * S],
        [0.044 * S, 0.026 * S],
        { cylinder: matAccent, rod: matChrome },
        { embed: 0.02 * S, maxStrokeRatio: 1.45 }
    );

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('turret_muzzle', dishPitchOffset, [0, 0, L.feedTipZ + 0.10 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('port_a', animGroup, [-L.pipeX, L.pipeY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.pipeX, L.pipeY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

    addAutoCollider(baseGroup, { name: 'col_pedestal_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(turretYawPivot, { name: 'col_turret_yoke', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider(dishPitchOffset, { name: 'col_parabolic_dish', type: 'box', parentNode: dishPitchOffset, layer: 'mechanism' });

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