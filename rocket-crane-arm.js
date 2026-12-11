// Asset: rocket_crane_arm | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (nested turret -> boom -> jib -> wrist -> claw)
// Features: Coupled telescoping hydraulic pistons, radial-Y slew gear & radar, optional umbilical manifold & counterweight pod

export const meta = {
    id: 'rocket_crane_arm',
    name: 'Rocket Launch Crane Arm',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'articulated_arm', 'pipe_ports'],
    sceneTags: ['rocket', 'crane', 'gantry', 'space', 'launch_pad', 'machinery', 'robotic_arm'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nasa_white', options: ['nasa_white', 'orbital_amber', 'stealth_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boomLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasUmbilicalModule: { type: 'boolean', group: 'structure', default: true },
        hasCounterweightPod: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Launch Pad Gantry Arm',
            values: { colorway: 'nasa_white', accentColor: '', boomLength: 1.0, hasUmbilicalModule: true, hasCounterweightPod: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Deck Hoist',
            values: { colorway: 'orbital_amber', accentColor: '', boomLength: 0.8, hasUmbilicalModule: false, hasCounterweightPod: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Orbital Gantry',
            values: { colorway: 'nasa_white', accentColor: '', boomLength: 1.25, hasUmbilicalModule: true, hasCounterweightPod: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Launch Standby',
            values: { colorway: 'stealth_slate', accentColor: '#00E5FF', boomLength: 1.05, hasUmbilicalModule: true, hasCounterweightPod: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stripped Cargo Crane',
            values: { colorway: 'orbital_amber', accentColor: '#FF9E2C', boomLength: 1.1, hasUmbilicalModule: false, hasCounterweightPod: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_rocket_pad', 'cryo_fuel_tank_skid', 'launch_control_console', 'gantry_service_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeTaperedTube,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nasa_white', 'orbital_amber', 'stealth_slate'], 'nasa_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boomLength = clamp(options.boomLength, 0.8, 1.25, 1.0);
    const hasUmbilicalModule = options.hasUmbilicalModule !== undefined ? Boolean(options.hasUmbilicalModule) : true;
    const hasCounterweightPod = options.hasCounterweightPod !== undefined ? Boolean(options.hasCounterweightPod) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boomLength, hasUmbilicalModule, hasCounterweightPod, nightMode, scale: S });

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
        nasa_white: { armor: '#E6ECF2', frame: '#343C47', stripe: '#D94B38', base: '#2B3038', glow: '#FF9E2C' },
        orbital_amber: { armor: '#E08C2C', frame: '#2E3540', stripe: '#252A33', base: '#272C34', glow: '#00E5FF' },
        stealth_slate: { armor: '#465060', frame: '#272D36', stripe: '#2F6FD6', base: '#1E232B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.nasa_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boomLength,
        hasUmbilicalModule,
        hasCounterweightPod,
        baseW: 1.38 * S,
        baseH: 0.24 * S,
        baseD: 1.38 * S,
        pedestalH: 0.14 * S,
        slewY: 0.38 * S,
        rSlew: 0.48 * S,
        turretW: 0.86 * S,
        turretH: 0.50 * S,
        turretD: 0.96 * S,
        shoulderYLocal: 0.44 * S,
        shoulderZLocal: 0.22 * S,
        earX: 0.22 * S,
        upperLen: 1.38 * boomLength * S,
        jibLen: 1.12 * boomLength * S,
        boomRestPitch: 0.42,
        jibRestPitch: 0.85,
        wristRestPitch: 0.30,
        rPin: 0.085 * S,
        rDish: 0.20 * S,
        rGauge: 0.105 * S
    });

    const matArmor = makeMat('mat_crane_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.42,
        metalness: 0.18,
        hdrMetalness: 0.36,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_crane_frame', 'secondary_trim', {
        color: pal.frame,
        roughness: 0.38,
        metalness: 0.52,
        hdrMetalness: 0.84,
        microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_crane_stripe', 'cloth_accent', {
        color: pal.stripe,
        roughness: 0.46,
        metalness: 0.14,
        hdrMetalness: 0.28
    });
    const matChrome = makeMat('mat_crane_chrome', 'metal_hardware', {
        color: '#C8D4E0',
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matSlewGear = makeMat('mat_crane_slew_gear', 'metal_hardware', {
        color: '#B4C0CE',
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRadar = makeMat('mat_crane_radar', 'metal_hardware', {
        color: '#DCE4EC',
        roughness: 0.24,
        metalness: 0.52,
        hdrMetalness: 0.86,
        aoAxis: 'radial_y'
    });
    const matBase = makeMat('mat_crane_base', 'stone_mineral', {
        color: pal.base,
        roughness: 0.88,
        metalness: 0.04
    });
    const matRubber = makeMat('mat_crane_rubber', 'secondary_trim', {
        color: '#232830',
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_crane_beacon', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nasa_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_crane_armor) matByName.mat_crane_armor.color.set(p.armor);
        if (matByName.mat_crane_frame) matByName.mat_crane_frame.color.set(p.frame);
        if (matByName.mat_crane_stripe) matByName.mat_crane_stripe.color.set(p.stripe);
        if (matByName.mat_crane_base) matByName.mat_crane_base.color.set(p.base);
        if (matByName.mat_crane_beacon) {
            matByName.mat_crane_beacon.color.set(g);
            setDayEmissive(matByName.mat_crane_beacon, g, 0.35);
            setNightEmissive(matByName.mat_crane_beacon, g, 1.60);
        }
    });

    // ---- 1. Grounded Launch Pad Plinth & Stationary Pipe Ports ----
    const basePlinth = markNamedPart(makeMesh(
        'crane_pad_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.5, 0.94)),
        matBase
    ));
    basePlinth.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const footPadGeo = makeRoundedBox(0.28 * S, 0.08 * S, 0.28 * S, 0.018 * S, 2, 2.5);
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.038 * S], [0.022 * S, 0.046 * S], [0, 0.046 * S]], 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const pad = makeMesh(`crane_anchor_pad_${tag}`, footPadGeo, matFrame);
            pad.position.set(sx * (L.baseW * 0.45), 0.04 * S, sz * (L.baseD * 0.45));
            const bolt = makeMesh(`crane_anchor_bolt_${tag}`, boltGeo, matChrome);
            bolt.position.set(sx * (L.baseW * 0.45), 0.078 * S, sz * (L.baseD * 0.45));
            animGroup.add(pad, bolt);
        }
    }
    footPadGeo.dispose();
    boltGeo.dispose();

    const pedestalCollar = markNamedPart(makeMesh(
        'crane_slew_pedestal',
        makeLatheProfile([
            [0, 0],
            [L.rSlew * 1.18, 0],
            [L.rSlew * 1.14, L.pedestalH * 0.55],
            [L.rSlew * 1.02, L.pedestalH],
            [0, L.pedestalH]
        ], 20),
        matFrame
    ));
    pedestalCollar.position.set(0, L.baseH - 0.01 * S, 0);
    animGroup.add(pedestalCollar);

    const flangeGeo = makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.035 * S], [0.085 * S, 0.035 * S],
        [0.085 * S, 0.16 * S], [0.115 * S, 0.16 * S], [0.115 * S, 0.195 * S], [0, 0.195 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`crane_fuel_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.baseW * 0.46), L.baseH * 0.52, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // ---- 2. Rotary Turret Yaw Pivot (360 deg Slew Ring) ----
    const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
        role: 'turret_yaw',
        order: 'YXZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    }));

    const slewGearGeo = bakeConvexEdgeHighlight(
        makeBeveledExtrude(makeCogPoints(20, L.rSlew, L.rSlew * 0.86, 0.48), 0.085 * S, 0.012 * S, { axis: 'y', bevelSegments: 1 })
    );
    const slewGear = markNamedPart(makeMesh('crane_slew_gear', slewGearGeo, matSlewGear));
    slewGear.position.set(0, 0.042 * S, 0);
    turretYawPivot.add(slewGear);
    slewGearGeo.dispose();

    const turretDeck = markNamedPart(makeMesh(
        'crane_turret_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.turretW, L.turretH, L.turretD, 0.05 * S, 2, 2.5, 0.92)),
        matArmor
    ));
    turretDeck.position.set(0, 0.08 * S + L.turretH * 0.5, -0.06 * S);
    turretYawPivot.add(turretDeck);

    const turretBand = makeMesh(
        'crane_turret_accent_band',
        makeRoundedBox(L.turretW + 0.024 * S, 0.095 * S, L.turretD + 0.024 * S, 0.02 * S, 2, 2.5),
        matStripe
    );
    turretBand.position.set(0, 0.08 * S + L.turretH * 0.24, -0.06 * S);
    turretYawPivot.add(turretBand);

    const serviceHatch = makeMesh(
        'crane_top_service_hatch',
        makeRecessedPanel(0.46 * S, 0.055 * S, 0.42 * S, 0.055 * S, 0.028 * S, 0.01 * S, { upAxis: '+y' }),
        matFrame
    );
    serviceHatch.position.set(0, 0.08 * S + L.turretH + 0.022 * S, -0.22 * S);
    turretYawPivot.add(serviceHatch);

    // Side control console (asymmetric -X) with recessed telemetry screen + circular pressure gauge
    const consoleBox = markNamedPart(makeMesh(
        'crane_side_console',
        makeRecessedPanel(0.11 * S, 0.30 * S, 0.42 * S, 0.04 * S, 0.032 * S, 0.012 * S, { upAxis: '-x' }),
        matFrame
    ));
    consoleBox.position.set(-L.turretW * 0.5 - 0.04 * S, 0.08 * S + L.turretH * 0.54, -0.08 * S);
    turretYawPivot.add(consoleBox);

    const matScreen = makeCanvasDecal('mat_crane_telemetry_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D141F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#3A4A60';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('HYD OK', 24, 52, w - 48);
        const bars = [0.78, 0.62, 0.90, 0.54];
        for (let i = 0; i < bars.length; i++) {
            ctx2d.fillStyle = '#1E2A3B';
            ctx2d.fillRect(24, 80 + i * 38, w - 48, 22);
            ctx2d.fillStyle = i === 2 ? '#3FB950' : glowHex;
            ctx2d.fillRect(24, 80 + i * 38, (w - 48) * bars[i], 22);
        }
    }, {
        width: 256,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    mountSurfaceDecal('crane_telemetry_display', consoleBox, matScreen, [0.28 * S, 0.19 * S], {
        face: '-x',
        insideRecess: true,
        recessDepth: 0.028 * S,
        surfaceOffset: 0.0045 * S,
        parent: turretYawPivot
    });

    // Circular pressure gauge dial housing on +X side of turret
    const gaugePod = makeMesh(
        'crane_gauge_housing',
        makeLatheProfile([[0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.055 * S], [L.rGauge * 0.98, 0.068 * S], [0, 0.068 * S]], 16),
        matFrame
    );
    gaugePod.rotation.z = -Math.PI * 0.5;
    gaugePod.position.set(L.turretW * 0.5 - 0.01 * S, 0.08 * S + L.turretH * 0.58, -0.04 * S);
    turretYawPivot.add(gaugePod);

    const matGauge = makeCanvasDecal('mat_crane_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF5252';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.6, 0.4);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.76, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('crane_pressure_dial', gaugePod, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+x',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: turretYawPivot
    });

    // Asymmetric warning beacon on +X rear corner
    const beaconMount = makeMesh(
        'crane_beacon_mast',
        makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.09 * S], [0.048 * S, 0.11 * S], [0, 0.11 * S]], 12),
        matFrame
    );
    beaconMount.position.set(L.turretW * 0.36, 0.08 * S + L.turretH - 0.01 * S, -0.36 * S);
    const beaconLamp = markNamedPart(makeMesh(
        'crane_status_beacon',
        makeLatheProfile([[0, 0], [0.052 * S, 0], [0.056 * S, 0.045 * S], [0.042 * S, 0.085 * S], [0, 0.098 * S]], 12),
        matGlow,
        false
    ));
    beaconLamp.position.set(L.turretW * 0.36, 0.08 * S + L.turretH + 0.095 * S, -0.36 * S);
    turretYawPivot.add(beaconMount, beaconLamp);

    // Optional Rear Counterweight Pod + Spinning Telemetry Radar Dish
    if (L.hasCounterweightPod) {
        const cwPod = markNamedPart(makeMesh(
            'crane_counterweight_pod',
            bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.38 * S, 0.42 * S, 0.045 * S, 2, 2.5, 0.90)),
            matFrame
        ));
        cwPod.position.set(0, 0.08 * S + L.turretH * 0.44, -L.turretD * 0.5 - 0.18 * S);
        turretYawPivot.add(cwPod);

        const cwCap = makeMesh(
            'crane_counterweight_cap',
            makeRoundedBox(0.68 * S, 0.08 * S, 0.34 * S, 0.02 * S, 2, 2.5),
            matStripe
        );
        cwCap.position.set(0, 0.08 * S + L.turretH * 0.44 + 0.18 * S, -L.turretD * 0.5 - 0.18 * S);
        turretYawPivot.add(cwCap);

        const finGeo = makeRoundedBox(0.05 * S, 0.28 * S, 0.14 * S, 0.01 * S, 1, 2.5);
        for (let i = -1; i <= 1; i++) {
            const fin = makeMesh(`crane_cw_fin_${i + 2}`, finGeo, matChrome);
            fin.position.set(i * 0.18 * S, 0.08 * S + L.turretH * 0.44, -L.turretD * 0.5 - 0.38 * S);
            turretYawPivot.add(fin);
        }
        finGeo.dispose();

        // Spinning radar dish on -X rear corner (rotor_pivot with radial_y AO)
        const radarMast = makeMesh(
            'crane_radar_mast',
            makeLatheProfile([[0, 0], [0.055 * S, 0], [0.042 * S, 0.24 * S], [0, 0.24 * S]], 10),
            matFrame
        );
        radarMast.position.set(-0.26 * S, 0.08 * S + L.turretH * 0.44 + 0.19 * S, -L.turretD * 0.5 - 0.16 * S);
        turretYawPivot.add(radarMast);

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', turretYawPivot, [
            -0.26 * S,
            0.08 * S + L.turretH * 0.44 + 0.43 * S,
            -L.turretD * 0.5 - 0.16 * S
        ], {
            role: 'radar_spinner',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const dishGeo = makeLatheProfile([
            [0, 0],
            [L.rDish * 0.45, 0.015 * S],
            [L.rDish, 0.085 * S],
            [L.rDish * 0.94, 0.098 * S],
            [L.rDish * 0.40, 0.032 * S],
            [0, 0.022 * S]
        ], 16);
        const dishMesh = markNamedPart(makeMesh('crane_telemetry_dish', dishGeo, matRadar));
        dishMesh.rotation.x = 0.52;
        const feedHorn = makeMesh('crane_radar_feed', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.015 * S, 0.11 * S], [0, 0.11 * S]], 8), matChrome);
        feedHorn.rotation.x = 0.52;
        rotorPivot.add(dishMesh, feedHorn);
        dishGeo.dispose();
    }

    // Twin Shoulder Trunnion Ears on Turret
    const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.18 * S, -0.16 * S],
        [0.18 * S, -0.16 * S],
        [0.14 * S, 0.14 * S],
        [0.0, 0.22 * S],
        [-0.14 * S, 0.14 * S]
    ], 0.075 * S, 0.014 * S, { axis: 'x', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
        const ear = makeMesh(`crane_shoulder_ear_${sgn > 0 ? 'l' : 'r'}`, earGeo, matFrame);
        ear.position.set(sgn * L.earX, L.shoulderYLocal - 0.04 * S, L.shoulderZLocal);
        turretYawPivot.add(ear);
    }
    earGeo.dispose();

    const shoulderPin = makeMesh(
        'crane_shoulder_axle',
        makeLatheProfile([[0, -0.28 * S], [L.rPin, -0.28 * S], [L.rPin, 0.28 * S], [0, 0.28 * S]], 14),
        matChrome
    );
    shoulderPin.rotation.z = Math.PI * 0.5;
    shoulderPin.position.set(0, L.shoulderYLocal, L.shoulderZLocal);
    turretYawPivot.add(shoulderPin);

    // ---- 3. Nested Articulated Boom Chain: boom_pivot -> jib_pivot -> wrist_pivot -> claw_l/r_pivot ----
    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', turretYawPivot, [0, L.shoulderYLocal, L.shoulderZLocal], {
        role: 'crane_boom',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-40, 28] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomRestPitch, 0, 0] });

    // Primary Upper Boom Box Spar + Twin Side Armor Plates + Truss Bracing
    const boomCore = markNamedPart(makeMesh(
        'crane_upper_boom_spar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.upperLen, 0.24 * S, 0.032 * S, 2, 2.5, 0.86)),
        matArmor
    ));
    boomCore.position.set(0, L.upperLen * 0.5, 0);
    boomOffset.add(boomCore);

    const sideRibGeo = makeRoundedBox(0.045 * S, L.upperLen * 0.78, 0.14 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rib = makeMesh(`crane_boom_rib_${sgn > 0 ? 'l' : 'r'}`, sideRibGeo, matFrame);
        rib.position.set(sgn * 0.145 * S, L.upperLen * 0.48, 0);
        boomOffset.add(rib);
    }
    sideRibGeo.dispose();

    // Boom Aerospace Stencil Decal on both outer faces
    const matStencil = makeCanvasDecal('mat_crane_boom_stencil', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#1A2028';
        ctx2d.fillRect(0, h * 0.72, w, h * 0.24);
        ctx2d.fillStyle = '#F2B705';
        for (let x = -40; x < w + 40; x += 56) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h * 0.96);
            ctx2d.lineTo(x + 26, h * 0.96);
            ctx2d.lineTo(x + 44, h * 0.72);
            ctx2d.lineTo(x + 18, h * 0.72);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E2530';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.fillText('GANTRY-04', 24, h * 0.56, w - 48);
    }, { width: 512, height: 192 });
    mountSurfaceDecal('crane_boom_stencil_l', boomCore, matStencil, [0.16 * S, 0.48 * S], {
        face: '+x',
        rollDeg: 90,
        offsetUV: [0, 0.08 * S],
        surfaceOffset: 0.005 * S,
        parent: boomOffset
    });
    mountSurfaceDecal('crane_boom_stencil_r', boomCore, matStencil, [0.16 * S, 0.48 * S], {
        face: '-x',
        rollDeg: -90,
        offsetUV: [0, 0.08 * S],
        surfaceOffset: 0.005 * S,
        parent: boomOffset
    });

    // Elbow Clevis Joint Pin at top of Upper Boom
    const elbowPin = makeMesh(
        'crane_elbow_axle',
        makeLatheProfile([[0, -0.21 * S], [L.rPin * 0.85, -0.21 * S], [L.rPin * 0.85, 0.21 * S], [0, 0.21 * S]], 14),
        matChrome
    );
    elbowPin.rotation.z = Math.PI * 0.5;
    elbowPin.position.set(0, L.upperLen, 0);
    boomOffset.add(elbowPin);

    // Coupled Twin Boom Lift Hydraulic Pistons (turretYawPivot -> boomOffset)
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `boom_piston_${side}`,
            turretYawPivot,
            [sgn * 0.23 * S, 0.28 * S, 0.44 * S],
            boomOffset,
            [sgn * 0.23 * S, L.upperLen * 0.44, 0.12 * S],
            [0.054 * S, 0.032 * S],
            { cylinder: matStripe, rod: matChrome },
            { embed: 0.018 * S, maxStrokeRatio: 0.48 }
        );
    }

    // ---- 4. Articulated Forearm Jib Pivot (Nested Child of boomOffset) ----
    const jibPivot = markNamedPart(mountPivotAtLocal('jib_pivot', boomOffset, [0, L.upperLen, 0], {
        role: 'crane_jib',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-48, 35] }
    }));
    const jibOffset = makeOffsetGroup(jibPivot, 'jib_offset', { rot: [L.jibRestPitch, 0, 0] });

    const jibSpar = markNamedPart(makeMesh(
        'crane_jib_spar',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.jibLen, 0.19 * S, 0.028 * S, 2, 2.5, 0.84)),
        matArmor
    ));
    jibSpar.position.set(0, L.jibLen * 0.5, 0);
    jibOffset.add(jibSpar);

    const jibCollar = makeMesh(
        'crane_jib_stripe_collar',
        makeRoundedBox(0.245 * S, 0.16 * S, 0.215 * S, 0.018 * S, 2, 2.5),
        matStripe
    );
    jibCollar.position.set(0, L.jibLen * 0.72, 0);
    jibOffset.add(jibCollar);

    // Intra-link diagonal truss rails along jib sides
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(
            `crane_jib_truss_${side}`,
            [sgn * 0.115 * S, 0.12 * S, -0.07 * S],
            [sgn * 0.105 * S, L.jibLen * 0.85, 0.06 * S],
            0.018 * S,
            matFrame,
            { embed: 0.015 * S, radialSeg: 8, parent: jibOffset }
        );
    }

    // Coupled Jib Hydraulic Actuator Piston (boomOffset -> jibOffset)
    const boomLug = makeMesh('crane_boom_piston_lug', makeRoundedBox(0.11 * S, 0.11 * S, 0.12 * S, 0.018 * S, 1, 2.5), matFrame);
    boomLug.position.set(0, L.upperLen * 0.56, -0.14 * S);
    boomOffset.add(boomLug);

    const jibLug = makeMesh('crane_jib_piston_lug', makeRoundedBox(0.10 * S, 0.10 * S, 0.12 * S, 0.018 * S, 1, 2.5), matFrame);
    jibLug.position.set(0, L.jibLen * 0.28, -0.12 * S);
    jibOffset.add(jibLug);

    buildTelescopingPiston(
        'jib_piston',
        boomOffset,
        [0, L.upperLen * 0.56, -0.16 * S],
        jibOffset,
        [0, L.jibLen * 0.28, -0.14 * S],
        [0.044 * S, 0.026 * S],
        { cylinder: matStripe, rod: matChrome },
        { embed: 0.015 * S, maxStrokeRatio: 0.50 }
    );

    // Optional Cryogenic Umbilical Fuel Conduit & Flexible Hose Loops
    if (L.hasUmbilicalModule) {
        const boomConduit = markNamedPart(makeMesh(
            'crane_umbilical_boom_pipe',
            makeTaperedTube([
                [0.15 * S, 0.10 * S, -0.08 * S],
                [0.19 * S, L.upperLen * 0.35, -0.11 * S],
                [0.19 * S, L.upperLen * 0.78, -0.10 * S],
                [0.14 * S, L.upperLen - 0.06 * S, -0.06 * S]
            ], [0.036 * S, 0.036 * S, 0.036 * S, 0.032 * S], 18, 10),
            matRubber
        ));
        boomOffset.add(boomConduit);

        const clampGeo = makeRoundedBox(0.09 * S, 0.055 * S, 0.09 * S, 0.012 * S, 1, 2.5);
        for (const frac of [0.28, 0.68]) {
            const cl = makeMesh(`crane_umbilical_clamp_${frac > 0.5 ? '2' : '1'}`, clampGeo, matChrome);
            cl.position.set(0.16 * S, L.upperLen * frac, -0.09 * S);
            boomOffset.add(cl);
        }
        clampGeo.dispose();

        const jibHose = markNamedPart(makeMesh(
            'crane_umbilical_jib_hose',
            makeTaperedTube([
                [0.12 * S, 0.06 * S, -0.06 * S],
                [0.16 * S, L.jibLen * 0.38, -0.10 * S],
                [0.14 * S, L.jibLen * 0.78, -0.08 * S],
                [0.09 * S, L.jibLen - 0.04 * S, -0.03 * S]
            ], [0.030 * S, 0.030 * S, 0.028 * S, 0.026 * S], 16, 10),
            matRubber
        ));
        jibOffset.add(jibHose);

        const qdManifold = makeMesh(
            'crane_qd_manifold_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.22 * S, 0.14 * S, 0.022 * S, 2, 2.5)),
            matFrame
        );
        qdManifold.position.set(0.12 * S, L.jibLen * 0.86, -0.02 * S);
        jibOffset.add(qdManifold);
    }

    // ---- 5. Articulated Wrist & Dual Rocket-Grapple Claws (Nested Child of jibOffset) ----
    const wristPivot = markNamedPart(mountPivotAtLocal('wrist_pivot', jibOffset, [0, L.jibLen, 0], {
        role: 'crane_wrist',
        order: 'XYZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-45, 45], y: [-90, 90] }
    }));
    const wristOffset = makeOffsetGroup(wristPivot, 'wrist_offset', { rot: [L.wristRestPitch, 0, 0] });

    const wristCollar = markNamedPart(makeMesh(
        'crane_wrist_collar',
        makeLatheProfile([
            [0, -0.04 * S],
            [0.12 * S, -0.04 * S],
            [0.135 * S, 0.04 * S],
            [0.115 * S, 0.14 * S],
            [0, 0.14 * S]
        ], 14),
        matFrame
    ));
    wristOffset.add(wristCollar);

    const grappleYoke = markNamedPart(makeMesh(
        'crane_grapple_yoke',
        bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.11 * S, 0.16 * S, 0.024 * S, 2, 2.5)),
        matArmor
    ));
    grappleYoke.position.set(0, 0.16 * S, 0);
    wristOffset.add(grappleYoke);

    const alignOptic = makeMesh(
        'crane_alignment_laser_eye',
        makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.042 * S], [0, 0.048 * S]], 10),
        matGlow,
        false
    );
    alignOptic.position.set(0, 0.21 * S, 0);
    wristOffset.add(alignOptic);

    const jawArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.042 * S, -0.02 * S],
        [0.042 * S, -0.02 * S],
        [0.068 * S, 0.18 * S],
        [0.012 * S, 0.36 * S],
        [-0.046 * S, 0.34 * S],
        [-0.015 * S, 0.17 * S]
    ], 0.085 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }));
    const jawPadGeo = makeRoundedBox(0.036 * S, 0.15 * S, 0.092 * S, 0.008 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const clawPivot = markNamedPart(mountPivotAtLocal(`claw_${side}_pivot`, wristOffset, [sgn * 0.21 * S, 0.18 * S, 0], {
            role: 'grapple_jaw',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-28, 18] : [-18, 28] }
        }));
        const jawMesh = markNamedPart(makeMesh(`crane_grapple_jaw_${side}`, jawArmGeo, matFrame));
        if (sgn < 0) jawMesh.rotation.y = Math.PI;
        const padMesh = makeMesh(`crane_jaw_bumper_${side}`, jawPadGeo, matRubber);
        padMesh.position.set(-sgn * 0.022 * S, 0.24 * S, 0);
        clawPivot.add(jawMesh, padMesh);
    }
    jawArmGeo.dispose();
    jawPadGeo.dispose();

    // ---- 6. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', animGroup, [-L.baseW * 0.46 - 0.195 * S, L.baseH * 0.52, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.baseW * 0.46 + 0.195 * S, L.baseH * 0.52, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('claw_tip', wristOffset, [0, 0.36 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([basePlinth, pedestalCollar, turretDeck], { name: 'col_crane_base_turret', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
    addAutoCollider([boomCore], { name: 'col_crane_upper_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });
    addAutoCollider([jibSpar, grappleYoke], { name: 'col_crane_jib_claw', type: 'box', parentNode: jibOffset, layer: 'mechanism' });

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