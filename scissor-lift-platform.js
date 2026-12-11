// Asset: scissor_lift_platform | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'scissor_lift_platform',
    name: 'Scissor Lift Platform',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'elevating_platform', 'pipe_ports'],
    sceneTags: ['scissor_lift', 'platform', 'hydraulic', 'factory', 'machinery', 'industrial', 'construction'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'safety_amber', options: ['safety_amber', 'cobalt_fleet', 'factory_olive'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        liftHeight: { type: 'number', group: 'proportion', default: 0.45, min: 0.1, max: 1.0, step: 0.15 },
        scissorTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasOutriggers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Safety Amber Mid-Lift', values: { colorway: 'safety_amber', accentColor: '', liftHeight: 0.45, scissorTiers: 2, hasOutriggers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stowed Single-Tier', values: { colorway: 'cobalt_fleet', accentColor: '', liftHeight: 0.1, scissorTiers: 1, hasOutriggers: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full-Height 3-Tier Rig', values: { colorway: 'safety_amber', accentColor: '', liftHeight: 1.0, scissorTiers: 3, hasOutriggers: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Shift Beacon', values: { colorway: 'cobalt_fleet', accentColor: '#FF9E2C', liftHeight: 0.55, scissorTiers: 2, hasOutriggers: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Olive Mobile Fleet', values: { colorway: 'factory_olive', accentColor: '#00E5FF', liftHeight: 0.7, scissorTiers: 2, hasOutriggers: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hydraulic_pallet_jack', 'factory_overhead_crane', 'industrial_compressor_unit', 'modular_safety_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCogPoints, makeBeveledExtrude,
        bakeConvexEdgeHighlight, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['safety_amber', 'cobalt_fleet', 'factory_olive'], 'safety_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const liftHeight = clamp(options.liftHeight, 0.1, 1.0, 0.45);
    const scissorTiers = clampInt(options.scissorTiers, 1, 3, 2);
    const hasOutriggers = options.hasOutriggers !== undefined ? Boolean(options.hasOutriggers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, liftHeight, scissorTiers, hasOutriggers, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        safety_amber: { body: '#E09622', frame: '#2F3640', deck: '#4C5562', chrome: '#D0DAE4', rubber: '#22262C', glow: '#FF9E2C', stop: '#D63838' },
        cobalt_fleet: { body: '#2E6DB4', frame: '#29303A', deck: '#485260', chrome: '#D4DEE8', rubber: '#20242A', glow: '#00E5FF', stop: '#D93B3B' },
        factory_olive: { body: '#52704E', frame: '#2D3238', deck: '#4A5159', chrome: '#C9D2DC', rubber: '#23262B', glow: '#FFB02E', stop: '#CC3A3A' }
    };
    const pal = PALETTES[colorway] || PALETTES.safety_amber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const scissorAngle = 0.28 + liftHeight * (0.80 - 0.28);
    const armLen = 1.16 * S;
    const tierRise = armLen * Math.sin(scissorAngle);
    const tierSpanZ = armLen * Math.cos(scissorAngle);
    const chassisBotY = 0.20 * S;
    const baseH = 0.34 * S;
    const chassisTopY = chassisBotY + baseH;
    const scissorBaseY = chassisTopY + 0.03 * S;
    const platformDeckY = scissorBaseY + scissorTiers * tierRise + 0.05 * S;

    const L = strictLayout({
        S,
        liftHeight,
        scissorTiers,
        hasOutriggers,
        baseW: 1.14 * S,
        baseH,
        baseD: 1.92 * S,
        chassisBotY,
        chassisTopY,
        rWheel: 0.175 * S,
        tireW: 0.125 * S,
        wheelTrackX: 0.51 * S,
        axleFrontZ: 0.65 * S,
        axleRearZ: -0.65 * S,
        scissorAngle,
        armLen,
        tierRise,
        tierSpanZ,
        scissorHalfX: 0.38 * S,
        scissorBaseY,
        platformDeckY,
        platW: 1.12 * S,
        platD: 1.88 * S,
        platH: 0.095 * S,
        kickH: 0.14 * S,
        railH: 0.90 * S,
        rPin: 0.028 * S,
        rFan: 0.115 * S,
        rBeacon: 0.058 * S
    });

    const matBody = makeMat('mat_lift_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.24, hdrMetalness: 0.42,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_lift_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.46, metalness: 0.46, hdrMetalness: 0.74,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matDeck = makeMat('mat_lift_deck', 'metal_hardware', {
        color: pal.deck, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.68,
        microKind: 'knurled_grip'
    });
    const matChrome = makeMat('mat_lift_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matFan = makeMat('mat_lift_fan', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_z'
    });
    const matRubber = makeMat('mat_lift_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matWheelRim = makeMat('mat_lift_wheel_rim', 'primary_surface', {
        color: pal.body, roughness: 0.36, metalness: 0.34, hdrMetalness: 0.52, aoAxis: 'radial_y'
    });
    const matStopBtn = makeMat('mat_lift_estop', 'cloth_accent', {
        color: pal.stop, roughness: 0.34, metalness: 0.08
    });
    const matBeacon = makeMat('mat_lift_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matGlass = makeMat('mat_lift_glass', 'glass_clear', {
        color: '#D8ECFA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.safety_amber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lift_body) matByName.mat_lift_body.color.set(p.body);
        if (matByName.mat_lift_wheel_rim) matByName.mat_lift_wheel_rim.color.set(p.body);
        if (matByName.mat_lift_frame) matByName.mat_lift_frame.color.set(p.frame);
        if (matByName.mat_lift_deck) matByName.mat_lift_deck.color.set(p.deck);
        if (matByName.mat_lift_beacon) {
            matByName.mat_lift_beacon.color.set(g);
            setDayEmissive(matByName.mat_lift_beacon, g, 0.35);
            setNightEmissive(matByName.mat_lift_beacon, g, 1.65);
        }
    });

    const matHazardDecal = makeCanvasDecal('mat_lift_hazard', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F2B705';
        const stripe = w * 0.12;
        for (let x = -h; x < w + h; x += stripe * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripe, h);
            ctx2d.lineTo(x + stripe + h * 0.65, 0);
            ctx2d.lineTo(x + h * 0.65, 0);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1A1E24';
        ctx2d.fillRect(w * 0.24, h * 0.22, w * 0.52, h * 0.56);
        ctx2d.strokeStyle = '#F2B705';
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(w * 0.24, h * 0.22, w * 0.52, h * 0.56);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MAX 450 KG', w * 0.5, h * 0.51, w * 0.46);
    }, { width: 512, height: 128, roughness: 0.45, metalness: 0.05 });

    const matGaugeDecal = makeCanvasDecal('mat_lift_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#161A20';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = i >= 6 ? '#E04848' : '#C8D4E0';
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.45);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });

    const matConsoleDecal = makeCanvasDecal('mat_lift_console_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151A22';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#384658';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#24B47E';
        ctx2d.fillRect(24, 28, w * 0.42, 26);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(24, 68, w * 0.65, 22);
        ctx2d.fillStyle = '#E8EEF4';
        ctx2d.font = 'bold 24px monospace';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('HYD OK 180B', 24, 132, w - 48);
        ctx2d.fillText('LVL 0.0 DEG', 24, 168, w - 48);
    }, {
        width: 256, height: 200, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
        role: 'chassis_root', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const chassisBody = markNamedPart(makeMesh(
        'lift_chassis_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, 2.5)),
        matBody
    ));
    chassisBody.position.set(0, L.chassisBotY + L.baseH * 0.5, 0);
    chassisPivot.add(chassisBody);

    const underSkid = makeMesh(
        'lift_chassis_skid',
        makeRoundedBox(L.baseW * 0.84, 0.06 * S, L.baseD * 0.86, 0.014 * S, 1, 2.5),
        matFrame
    );
    underSkid.position.set(0, L.chassisBotY - 0.015 * S, 0);
    chassisPivot.add(underSkid);

    for (const sz of [-1, 1]) {
        const bumper = markNamedPart(makeMesh(
            `lift_bumper_${sz > 0 ? 'front' : 'rear'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 1.04, 0.14 * S, 0.09 * S, 0.022 * S, 2, 2.5)),
            matFrame
        ));
        bumper.position.set(0, L.chassisBotY + 0.09 * S, sz * (L.baseD * 0.5 + 0.025 * S));
        chassisPivot.add(bumper);
    }

    for (const sx of [-1, 1]) {
        const bayGeo = makeRecessedPanel(0.065 * S, L.baseH * 0.62, 0.72 * S, 0.032 * S, 0.035 * S, 0.008 * S, { upAxis: sx > 0 ? '+x' : '-x' });
        const bay = makeMesh(`lift_service_bay_${sx > 0 ? 'l' : 'r'}`, bayGeo, matFrame);
        bay.position.set(sx * (L.baseW * 0.5 + 0.012 * S), L.chassisBotY + L.baseH * 0.48, 0);
        chassisPivot.add(bay);
        bayGeo.dispose();

        mountSurfaceDecal(
            `lift_hazard_stripe_${sx > 0 ? 'l' : 'r'}`,
            chassisBody, matHazardDecal, [0.58 * S, 0.12 * S],
            { face: sx > 0 ? '+x' : '-x', offsetUV: [0, 0.08 * S], surfaceOffset: 0.005 * S, parent: chassisPivot }
        );
    }

    const tireGeo = makeLatheProfile([
        [0, -L.tireW * 0.5],
        [L.rWheel * 0.72, -L.tireW * 0.5],
        [L.rWheel, -L.tireW * 0.36],
        [L.rWheel, L.tireW * 0.36],
        [L.rWheel * 0.72, L.tireW * 0.5],
        [0, L.tireW * 0.5]
    ], 18);
    const rimGeo = makeLatheProfile([
        [0, -L.tireW * 0.54],
        [L.rWheel * 0.58, -L.tireW * 0.54],
        [L.rWheel * 0.62, -L.tireW * 0.46],
        [L.rWheel * 0.62, L.tireW * 0.46],
        [L.rWheel * 0.58, L.tireW * 0.54],
        [0, L.tireW * 0.54]
    ], 14);
    const hubCapGeo = makeLatheProfile([
        [0, -L.tireW * 0.58],
        [L.rWheel * 0.24, -L.tireW * 0.58],
        [L.rWheel * 0.20, L.tireW * 0.58],
        [0, L.tireW * 0.58]
    ], 10);

    for (const [zi, az] of [L.axleFrontZ, L.axleRearZ].entries()) {
        const zTag = zi === 0 ? 'f' : 'r';
        const axleShaft = makeStrutBetween(
            `lift_axle_${zTag}`,
            [-L.wheelTrackX, L.rWheel, az],
            [L.wheelTrackX, L.rWheel, az],
            0.036 * S, matFrame, { embed: 0.02 * S, radialSeg: 10, parent: chassisPivot }
        );
        chassisPivot.add(axleShaft);

        for (const sx of [-1, 1]) {
            const xTag = sx > 0 ? 'l' : 'r';
            const wGroup = mountPivotAtLocal(`wheel_${zTag}${xTag}_anchor`, chassisPivot, [sx * L.wheelTrackX, L.rWheel, az]);
            const tire = makeMesh(`lift_tire_${zTag}${xTag}`, tireGeo, matRubber);
            tire.rotation.z = Math.PI * 0.5;
            const rim = makeMesh(`lift_rim_${zTag}${xTag}`, rimGeo, matWheelRim);
            rim.rotation.z = Math.PI * 0.5;
            const hub = makeMesh(`lift_hub_${zTag}${xTag}`, hubCapGeo, matChrome);
            hub.rotation.z = Math.PI * 0.5;
            wGroup.add(tire, rim, hub);
        }
    }
    tireGeo.dispose();
    rimGeo.dispose();
    hubCapGeo.dispose();

    const powerPack = markNamedPart(makeMesh(
        'lift_hydraulic_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.34 * S, 0.26 * S, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    powerPack.position.set(0.22 * S, L.chassisBotY + 0.24 * S, -L.baseD * 0.5 - 0.10 * S);
    chassisPivot.add(powerPack);

    const shroudGeo = makeLatheProfile([
        [L.rFan * 1.18, 0],
        [L.rFan * 1.18, 0.055 * S],
        [L.rFan * 1.04, 0.065 * S],
        [L.rFan * 1.04, 0.015 * S],
        [L.rFan * 1.18, 0]
    ], 16);
    shroudGeo.rotateX(-Math.PI * 0.5);
    const fanShroud = makeMesh('lift_fan_shroud', shroudGeo, matBody);
    fanShroud.position.set(0.22 * S, L.chassisBotY + 0.24 * S, -L.baseD * 0.5 - 0.22 * S);
    chassisPivot.add(fanShroud);
    shroudGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', chassisPivot, [0.22 * S, L.chassisBotY + 0.24 * S, -L.baseD * 0.5 - 0.24 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const fanWheelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, L.rFan, L.rFan * 0.62, 0.42), 0.032 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }));
    rotorPivot.add(markNamedPart(makeMesh('lift_cooling_rotor', fanWheelGeo, matFan)));
    fanWheelGeo.dispose();
    const fanHubGeo = makeLatheProfile([[0, -0.026 * S], [0.038 * S, -0.026 * S], [0.038 * S, 0.026 * S], [0, 0.026 * S]], 12);
    fanHubGeo.rotateX(Math.PI * 0.5);
    rotorPivot.add(makeMesh('lift_cooling_hub', fanHubGeo, matFrame));
    fanHubGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.034 * S, 0], [0.056 * S, 0], [0.056 * S, 0.022 * S],
        [0.044 * S, 0.022 * S], [0.044 * S, 0.065 * S], [0.034 * S, 0.065 * S]
    ], 12);
    for (const [pi, py] of [L.chassisBotY + 0.30 * S, L.chassisBotY + 0.18 * S].entries()) {
        const portMesh = makeMesh(`lift_hyd_port_${pi + 1}`, flangeGeo, matChrome);
        portMesh.rotation.z = -Math.PI * 0.5;
        portMesh.position.set(0.49 * S, py, -L.baseD * 0.5 - 0.10 * S);
        chassisPivot.add(portMesh);
    }
    flangeGeo.dispose();

    const gaugeDialGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.072 * S, 0.032 * S], [0.064 * S, 0.038 * S], [0, 0.038 * S]
    ], 16);
    gaugeDialGeo.rotateZ(Math.PI * 0.5);
    const gaugeBody = makeMesh('lift_pressure_gauge_body', gaugeDialGeo, matChrome);
    gaugeBody.position.set(-L.baseW * 0.5 - 0.01 * S, L.chassisBotY + 0.25 * S, 0.54 * S);
    chassisPivot.add(gaugeBody);
    gaugeDialGeo.dispose();
    mountSurfaceDecal(
        'lift_pressure_gauge_face',
        gaugeBody, matGaugeDecal, [0.115 * S, 0.115 * S],
        { face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chassisPivot }
    );

    const ladderX = -0.32 * S;
    const ladderZ = -L.baseD * 0.5 - 0.08 * S;
    for (const sx of [-1, 1]) {
        const rail = makeStrutBetween(
            `lift_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
            [ladderX + sx * 0.16 * S, 0.10 * S, ladderZ],
            [ladderX + sx * 0.16 * S, L.chassisTopY + 0.02 * S, ladderZ + 0.05 * S],
            0.018 * S, matFrame, { embed: 0.012 * S, radialSeg: 8, parent: chassisPivot }
        );
        chassisPivot.add(rail);
    }
    for (let r = 0; r < 3; r++) {
        const ry = 0.18 * S + r * 0.15 * S;
        const rz = ladderZ + (r / 2) * 0.035 * S;
        const rung = makeStrutBetween(
            `lift_ladder_rung_${r + 1}`,
            [ladderX - 0.16 * S, ry, rz],
            [ladderX + 0.16 * S, ry, rz],
            0.014 * S, matChrome, { embed: 0.01 * S, radialSeg: 8, parent: chassisPivot }
        );
        chassisPivot.add(rung);
    }

    if (L.hasOutriggers) {
        const padGeo = makeRoundedBox(0.18 * S, 0.038 * S, 0.18 * S, 0.008 * S, 1, 2.5);
        const jackGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.26 * S], [0, 0.26 * S]], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
                const ax = sx * (L.baseW * 0.48);
                const az = sz * (L.baseD * 0.44);
                const ox = sx * (L.baseW * 0.72);
                const oz = sz * (L.baseD * 0.56);

                const arm = makeStrutBetween(
                    `lift_outrigger_arm_${tag}`,
                    [ax, L.chassisBotY + 0.16 * S, az],
                    [ox, L.chassisBotY + 0.10 * S, oz],
                    0.042 * S, matBody, { embed: 0.025 * S, radialSeg: 8, parent: chassisPivot }
                );
                chassisPivot.add(arm);

                const jack = makeMesh(`lift_outrigger_jack_${tag}`, jackGeo, matChrome);
                jack.position.set(ox, 0.03 * S, oz);
                chassisPivot.add(jack);

                const pad = makeMesh(`lift_outrigger_pad_${tag}`, padGeo, matRubber);
                pad.position.set(ox, 0.019 * S, oz);
                chassisPivot.add(pad);
            }
        }
        padGeo.dispose();
        jackGeo.dispose();
    }

    const railChannelGeo = makeRoundedBox(0.08 * S, 0.055 * S, L.baseD * 0.76, 0.01 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const lowerRail = makeMesh(`lift_lower_rail_${sx > 0 ? 'l' : 'r'}`, railChannelGeo, matFrame);
        lowerRail.position.set(sx * L.scissorHalfX, L.chassisTopY + 0.02 * S, 0);
        chassisPivot.add(lowerRail);
    }

    const pinGeo = makeLatheProfile([
        [0, -0.048 * S], [L.rPin, -0.048 * S], [L.rPin, 0.048 * S], [0, 0.048 * S]
    ], 10);
    pinGeo.rotateZ(Math.PI * 0.5);

    const halfSpanZ = L.tierSpanZ * 0.5;
    for (let t = 0; t < L.scissorTiers; t++) {
        const yBot = L.scissorBaseY + t * L.tierRise;
        const yTop = yBot + L.tierRise;
        const yMid = (yBot + yTop) * 0.5;

        for (const sx of [-1, 1]) {
            const xBase = sx * L.scissorHalfX;
            const xOuter = xBase + sx * 0.028 * S;
            const xInner = xBase - sx * 0.028 * S;
            const sideTag = sx > 0 ? 'l' : 'r';

            const armA = makeStrutBetween(
                `lift_scissor_t${t + 1}_${sideTag}_a`,
                [xOuter, yBot, -halfSpanZ],
                [xOuter, yTop, halfSpanZ],
                0.036 * S, matFrame, { embed: 0.016 * S, radialSeg: 8, parent: chassisPivot }
            );
            const armB = makeStrutBetween(
                `lift_scissor_t${t + 1}_${sideTag}_b`,
                [xInner, yBot, halfSpanZ],
                [xInner, yTop, -halfSpanZ],
                0.036 * S, matBody, { embed: 0.016 * S, radialSeg: 8, parent: chassisPivot }
            );
            chassisPivot.add(armA, armB);

            const midPin = makeMesh(`lift_scissor_pin_t${t + 1}_${sideTag}`, pinGeo, matChrome);
            midPin.position.set(xBase, yMid, 0);
            chassisPivot.add(midPin);
        }

        const midTie = makeStrutBetween(
            `lift_scissor_tie_t${t + 1}_mid`,
            [-L.scissorHalfX, yMid, 0],
            [L.scissorHalfX, yMid, 0],
            0.024 * S, matFrame, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
        );
        chassisPivot.add(midTie);

        if (t > 0) {
            for (const sz of [-1, 1]) {
                const jointTie = makeStrutBetween(
                    `lift_scissor_tie_t${t + 1}_${sz > 0 ? 'f' : 'b'}`,
                    [-L.scissorHalfX, yBot, sz * halfSpanZ],
                    [L.scissorHalfX, yBot, sz * halfSpanZ],
                    0.022 * S, matChrome, { embed: 0.02 * S, radialSeg: 8, parent: chassisPivot }
                );
                chassisPivot.add(jointTie);
            }
        }
    }
    pinGeo.dispose();

    const platformPivot = markNamedPart(mountPivotAtLocal('platform_pivot', chassisPivot, [0, L.scissorBaseY, 0], {
        role: 'lift_platform', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, 1.8 * S] }, defaultOpenRatio: liftHeight
    }));
    const platformOffset = makeOffsetGroup(platformPivot, 'platform_offset', {
        rot: [0, 0, 0],
        pos: [0, L.platformDeckY - L.scissorBaseY, 0]
    });

    for (const sx of [-1, 1]) {
        const upperRail = makeMesh(`lift_upper_rail_${sx > 0 ? 'l' : 'r'}`, railChannelGeo, matFrame);
        upperRail.position.set(sx * L.scissorHalfX, -0.03 * S, 0);
        platformOffset.add(upperRail);
    }
    railChannelGeo.dispose();

    buildTelescopingPiston(
        'lift_hydraulic_piston',
        chassisPivot, [0, L.chassisTopY - 0.02 * S, -halfSpanZ * 0.45],
        platformOffset, [0, -0.02 * S, halfSpanZ * 0.35],
        [0.052 * S, 0.034 * S],
        { cylinder: matBody, rod: matChrome },
        { maxStrokeRatio: 2.2 }
    );

    const deckFrame = markNamedPart(makeMesh(
        'lift_platform_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.platW, L.platH, L.platD, 0.022 * S, 2, 2.5)),
        matBody
    ));
    deckFrame.position.set(0, L.platH * 0.5, 0);
    platformOffset.add(deckFrame);

    const deckPlate = markNamedPart(makeMesh(
        'lift_platform_deck',
        makeRoundedBox(L.platW - 0.08 * S, 0.026 * S, L.platD - 0.08 * S, 0.006 * S, 1, 2.5),
        matDeck
    ));
    deckPlate.position.set(0, L.platH + 0.008 * S, 0);
    platformOffset.add(deckPlate);

    const kickSideGeo = makeRoundedBox(0.032 * S, L.kickH, L.platD - 0.06 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const kick = makeMesh(`lift_kickplate_${sx > 0 ? 'l' : 'r'}`, kickSideGeo, matBody);
        kick.position.set(sx * (L.platW * 0.5 - 0.024 * S), L.platH + L.kickH * 0.5, 0);
        platformOffset.add(kick);
    }
    kickSideGeo.dispose();

    const kickFront = makeMesh(
        'lift_kickplate_front',
        makeRoundedBox(L.platW - 0.08 * S, L.kickH, 0.032 * S, 0.006 * S, 1, 2.5),
        matBody
    );
    kickFront.position.set(0, L.platH + L.kickH * 0.5, L.platD * 0.5 - 0.024 * S);
    platformOffset.add(kickFront);

    const postX = L.platW * 0.5 - 0.032 * S;
    const postZFront = L.platD * 0.5 - 0.032 * S;
    const postZRear = -L.platD * 0.5 + 0.032 * S;
    const railTopY = L.platH + L.railH;
    const railMidY = L.platH + L.railH * 0.52;

    for (const sx of [-1, 1]) {
        const sTag = sx > 0 ? 'l' : 'r';
        for (const [pi, pz] of [postZFront, 0, postZRear].entries()) {
            const post = makeStrutBetween(
                `lift_stanchion_${sTag}_${pi + 1}`,
                [sx * postX, L.platH - 0.01 * S, pz],
                [sx * postX, railTopY, pz],
                0.022 * S, matBody, { embed: 0.015 * S, radialSeg: 8, parent: platformOffset }
            );
            platformOffset.add(post);
        }
        for (const [ri, ry] of [railMidY, railTopY].entries()) {
            const sideRail = makeStrutBetween(
                `lift_side_rail_${sTag}_${ri === 0 ? 'mid' : 'top'}`,
                [sx * postX, ry, postZRear],
                [sx * postX, ry, postZFront],
                0.020 * S, matBody, { embed: 0.012 * S, radialSeg: 8, parent: platformOffset }
            );
            platformOffset.add(sideRail);
        }
    }

    for (const [ri, ry] of [railMidY, railTopY].entries()) {
        const frontRail = makeStrutBetween(
            `lift_front_rail_${ri === 0 ? 'mid' : 'top'}`,
            [-postX, ry, postZFront],
            [postX, ry, postZFront],
            0.020 * S, matBody, { embed: 0.012 * S, radialSeg: 8, parent: platformOffset }
        );
        platformOffset.add(frontRail);
    }

    const gatePivot = markNamedPart(mountPivotAtLocal('gate_pivot', platformOffset, [postX, L.platH + 0.04 * S, postZRear], {
        role: 'access_gate', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-110, 0] }
    }));
    const gateW = postX * 2 - 0.06 * S;
    const gateTopBar = makeStrutBetween('lift_gate_top', [0, L.railH - 0.04 * S, 0], [-gateW, L.railH - 0.04 * S, 0], 0.018 * S, matFrame, { embed: 0.01 * S, radialSeg: 8, parent: gatePivot });
    const gateMidBar = makeStrutBetween('lift_gate_mid', [0, L.railH * 0.48, 0], [-gateW, L.railH * 0.48, 0], 0.018 * S, matFrame, { embed: 0.01 * S, radialSeg: 8, parent: gatePivot });
    const gateStile = makeStrutBetween('lift_gate_stile', [-gateW, 0.04 * S, 0], [-gateW, L.railH - 0.04 * S, 0], 0.018 * S, matFrame, { embed: 0.01 * S, radialSeg: 8, parent: gatePivot });
    gatePivot.add(gateTopBar, gateMidBar, gateStile);

    const consoleBox = markNamedPart(makeMesh(
        'lift_control_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.22 * S, 0.020 * S, 2, 2.5)),
        matFrame
    ));
    consoleBox.position.set(-postX + 0.16 * S, railTopY + 0.05 * S, postZFront - 0.04 * S);
    consoleBox.rotation.x = 0.26;
    platformOffset.add(consoleBox);

    mountSurfaceDecal(
        'lift_console_screen',
        consoleBox, matConsoleDecal, [0.14 * S, 0.11 * S],
        { face: '+y', offsetUV: [-0.045 * S, 0], surfaceOffset: 0.0045 * S, parent: platformOffset }
    );

    const consoleStem = makeStrutBetween(
        'lift_console_stem',
        [-postX + 0.16 * S, railTopY - 0.02 * S, postZFront],
        [-postX + 0.16 * S, railTopY + 0.04 * S, postZFront - 0.04 * S],
        0.022 * S, matChrome, { embed: 0.015 * S, radialSeg: 8, parent: platformOffset }
    );
    platformOffset.add(consoleStem);

    const joystickShaft = makeStrutBetween(
        'lift_joystick_shaft',
        [-postX + 0.23 * S, railTopY + 0.11 * S, postZFront - 0.05 * S],
        [-postX + 0.23 * S, railTopY + 0.22 * S, postZFront - 0.07 * S],
        0.012 * S, matChrome, { embed: 0.012 * S, radialSeg: 8, parent: platformOffset }
    );
    const joystickKnob = makeMesh('lift_joystick_knob', makeLatheProfile([[0, 0], [0.024 * S, 0.01 * S], [0.028 * S, 0.045 * S], [0, 0.055 * S]], 10), matFrame);
    joystickKnob.position.set(-postX + 0.23 * S, railTopY + 0.21 * S, postZFront - 0.07 * S);
    const estopBtn = makeMesh('lift_estop_button', makeLatheProfile([[0, 0], [0.024 * S, 0], [0.028 * S, 0.024 * S], [0, 0.028 * S]], 10), matStopBtn);
    estopBtn.position.set(-postX + 0.07 * S, railTopY + 0.11 * S, postZFront - 0.01 * S);
    platformOffset.add(joystickShaft, joystickKnob, estopBtn);

    const beaconMast = makeStrutBetween(
        'lift_beacon_mast',
        [postX, railTopY - 0.02 * S, postZFront],
        [postX, railTopY + 0.11 * S, postZFront],
        0.018 * S, matFrame, { embed: 0.015 * S, radialSeg: 8, parent: platformOffset }
    );
    const beaconBase = makeMesh(
        'lift_beacon_base',
        makeLatheProfile([[0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.036 * S], [0, 0.036 * S]], 12),
        matFrame
    );
    beaconBase.position.set(postX, railTopY + 0.10 * S, postZFront);
    platformOffset.add(beaconMast, beaconBase);

    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', platformOffset, [postX, railTopY + 0.175 * S, postZFront], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 48, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const reflectorGeo = makeRoundedBox(L.rBeacon * 0.95, 0.068 * S, L.rBeacon * 0.42, 0.010 * S, 1, 2.5);
    gearPivot.add(markNamedPart(makeMesh('lift_beacon_core', reflectorGeo, matBeacon, false)));
    reflectorGeo.dispose();

    const domeGeo = makeLatheProfile([
        [0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.068 * S],
        [L.rBeacon * 0.65, 0.105 * S], [0, 0.115 * S]
    ], 14);
    const beaconDome = makeMesh('lift_beacon_dome', domeGeo, matGlass, false);
    beaconDome.position.set(postX, railTopY + 0.132 * S, postZFront);
    platformOffset.add(beaconDome);
    domeGeo.dispose();

    addSocket('port_a', chassisPivot, [0.55 * S, L.chassisBotY + 0.30 * S, -L.baseD * 0.5 - 0.10 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', chassisPivot, [0.55 * S, L.chassisBotY + 0.18 * S, -L.baseD * 0.5 - 0.10 * S], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', platformOffset, [0, L.platH + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'character_rider'] });

    addCollider({
        name: 'col_chassis_base', type: 'box', parentNode: chassisPivot,
        center: [0, L.chassisTopY * 0.5, 0],
        halfExtents: [L.baseW * 0.56, L.chassisTopY * 0.5, L.baseD * 0.55],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_scissor_stack', type: 'box', parentNode: chassisPivot,
        center: [0, (L.scissorBaseY + L.platformDeckY) * 0.5, 0],
        halfExtents: [L.scissorHalfX + 0.08 * S, Math.max(0.08 * S, (L.platformDeckY - L.scissorBaseY) * 0.5), halfSpanZ + 0.06 * S],
        layer: 'mechanism'
    });
    addCollider({
        name: 'col_platform_cage', type: 'box', parentNode: platformOffset,
        center: [0, (L.platH + L.railH) * 0.5, 0],
        halfExtents: [L.platW * 0.52, (L.platH + L.railH) * 0.5, L.platD * 0.52],
        layer: 'mechanism'
    });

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