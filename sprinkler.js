// Asset: sprinkler | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Rotary Irrigation Sprinkler — Sled Base, Manifold, Pressure Gauge, Optional Shutoff Valve & 2-4 Arm Swivel Rotor
export const meta = {
    id: 'sprinkler',
    name: 'Rotary Irrigation Sprinkler',
    pack: 'green_energy',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'irrigation_spray'],
    sceneTags: ['sprinkler', 'irrigation', 'garden', 'green_energy', 'machinery', 'rotary', 'water'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'meadow_brass', options: ['meadow_brass', 'cobalt_hydro', 'terracotta_copper'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasValveWheel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Meadow Brass 3-Arm', values: { colorway: 'meadow_brass', accentColor: '', armCount: 3, hasValveWheel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 2-Arm Sled', values: { colorway: 'cobalt_hydro', accentColor: '', armCount: 2, hasValveWheel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 4-Arm Irrigator', values: { colorway: 'terracotta_copper', accentColor: '', armCount: 4, hasValveWheel: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Smart-Timer', values: { colorway: 'cobalt_hydro', accentColor: '#00E5FF', armCount: 3, hasValveWheel: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Quad Valveless Copper', values: { colorway: 'terracotta_copper', accentColor: '#FF9E2C', armCount: 4, hasValveWheel: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['hose_reel_cart', 'rainwater_harvest_tank', 'solar_water_pump', 'drip_irrigation_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['meadow_brass', 'cobalt_hydro', 'terracotta_copper'], 'meadow_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armCount = clampInt(options.armCount, 2, 4, 3);
    const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, armCount, hasValveWheel, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        meadow_brass: { body: '#2E6F40', iron: '#3A414A', brass: '#D4A24C', rubber: '#232830', accent: '#3FB950', glow: '#00E5FF' },
        cobalt_hydro: { body: '#2F6FD6', iron: '#363E4A', brass: '#C4D0DC', rubber: '#20252D', accent: '#56B4E9', glow: '#00E5FF' },
        terracotta_copper: { body: '#B8563A', iron: '#3B3634', brass: '#D48A5C', rubber: '#262220', accent: '#E6A23C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.meadow_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padH: 0.022 * S,
        runnerX: 0.34 * S,
        runnerThick: 0.056 * S,
        runnerLen: 0.72 * S,
        runnerH: 0.058 * S,
        plinthW: 0.38 * S,
        plinthH: 0.095 * S,
        plinthD: 0.36 * S,
        manifoldY0: 0.11 * S,
        manifoldH: 0.24 * S,
        rManifold: 0.145 * S,
        portY: 0.22 * S,
        portEndX: 0.34 * S,
        riserTopY: 0.49 * S,
        rotorY: 0.505 * S,
        rRotorHub: 0.095 * S,
        armReach: 0.32 * S,
        armLift: 0.165 * S,
        rGauge: 0.072 * S,
        gaugeY: 0.245 * S,
        gaugeZ: 0.195 * S,
        rValveWheel: 0.088 * S,
        valveY: 0.23 * S
    });

    const smooth = roleProfile ? clamp(roleProfile.smoothness, 2.25, 2.6, 2.45) : 2.45;

    const matBody = makeMat('mat_sprinkler_body', 'primary_surface', {
        color: pal.body, roughness: 0.38, metalness: 0.14, hdrMetalness: 0.24, microKind: 'panel_lines'
    });
    const matIron = makeMat('mat_sprinkler_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
    });
    const matBrass = makeMat('mat_sprinkler_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorBrass = makeMat('mat_sprinkler_rotor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matRotorAccent = makeMat('mat_sprinkler_rotor_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.32, metalness: 0.34, hdrMetalness: 0.56, aoAxis: 'radial_y'
    });
    const matRubber = makeMat('mat_sprinkler_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_sprinkler_glass', 'glass_clear', {
        color: '#C8ECFF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_sprinkler_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.meadow_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sprinkler_body) matByName.mat_sprinkler_body.color.set(p.body);
        if (matByName.mat_sprinkler_iron) matByName.mat_sprinkler_iron.color.set(p.iron);
        if (matByName.mat_sprinkler_brass) matByName.mat_sprinkler_brass.color.set(p.brass);
        if (matByName.mat_sprinkler_rotor_brass) matByName.mat_sprinkler_rotor_brass.color.set(p.brass);
        if (matByName.mat_sprinkler_rotor_accent) matByName.mat_sprinkler_rotor_accent.color.set(p.accent);
        if (matByName.mat_sprinkler_rubber) matByName.mat_sprinkler_rubber.color.set(p.rubber);
        if (matByName.mat_sprinkler_beacon) {
            matByName.mat_sprinkler_beacon.color.set(g);
            setDayEmissive(matByName.mat_sprinkler_beacon, g, 0.28);
            setNightEmissive(matByName.mat_sprinkler_beacon, g, 1.55);
        }
    });

    // 1. Primary Sled Base: Twin Upturned Runners + Rubber Grip Pads + Cross-Ties + Central Plinth
    const halfRL = L.runnerLen * 0.5;
    const rY0 = L.padH * 0.72;
    const runnerPts = [
        [-halfRL, rY0 + 0.072 * S],
        [-halfRL + 0.065 * S, rY0 + 0.008 * S],
        [halfRL - 0.065 * S, rY0 + 0.008 * S],
        [halfRL, rY0 + 0.088 * S],
        [halfRL - 0.032 * S, rY0 + 0.112 * S],
        [halfRL - 0.085 * S, rY0 + L.runnerH],
        [-halfRL + 0.085 * S, rY0 + L.runnerH],
        [-halfRL + 0.032 * S, rY0 + 0.098 * S]
    ];
    const runnerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(runnerPts, L.runnerThick, 0.011 * S, {
        axis: 'x', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 2
    }));
    const padGeo = makeRoundedBox(L.runnerThick * 1.18, L.padH, 0.11 * S, 0.007 * S, 1, 2.4);
    const lugGeo = makeRoundedBox(0.055 * S, 0.026 * S, 0.085 * S, 0.007 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const runner = markNamedPart(makeMesh(`sprinkler_runner_${tag}`, runnerGeo, matBody));
        runner.position.set(sgn * L.runnerX, 0, 0);
        animGroup.add(runner);

        for (const sz of [-1, 1]) {
            const pad = makeMesh(`sprinkler_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
            pad.position.set(sgn * L.runnerX, L.padH * 0.5, sz * (halfRL * 0.56));
            animGroup.add(pad);
        }

        const lug = makeMesh(`sprinkler_stake_lug_${tag}`, lugGeo, matIron);
        lug.position.set(sgn * (L.runnerX + L.runnerThick * 0.5 + 0.018 * S), rY0 + L.runnerH * 0.52, 0);
        animGroup.add(lug);
    }
    runnerGeo.dispose();
    padGeo.dispose();
    lugGeo.dispose();

    const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerX * 2.0, 0.044 * S, 0.068 * S, 0.012 * S, 2, smooth));
    for (const sz of [-1, 1]) {
        const tie = makeMesh(`sprinkler_cross_tie_${sz > 0 ? 'f' : 'b'}`, tieGeo, matIron);
        tie.position.set(0, rY0 + L.runnerH * 0.62, sz * 0.155 * S);
        animGroup.add(tie);
    }
    tieGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'sprinkler_center_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.93)),
        matBody
    ));
    plinth.position.set(0, rY0 + 0.022 * S + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const boltGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.016 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]
    ], 6);
    const plinthTopY = rY0 + 0.022 * S + L.plinthH;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bolt = makeMesh(`sprinkler_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
            bolt.position.set(sx * L.plinthW * 0.36, plinthTopY - 0.004 * S, sz * L.plinthD * 0.36);
            animGroup.add(bolt);
        }
    }
    boltGeo.dispose();

    // 2. Central Cast Manifold, Riser Column & Thrust Collar
    const segLathe = lodSeg(18, 12);
    const manifoldGeo = makeLatheProfile([
        [0, 0],
        [L.rManifold * 1.06, 0],
        [L.rManifold * 1.08, 0.032 * S],
        [L.rManifold * 0.96, 0.055 * S],
        [L.rManifold, 0.11 * S],
        [L.rManifold, 0.185 * S],
        [L.rManifold * 0.84, L.manifoldH - 0.018 * S],
        [L.rManifold * 0.68, L.manifoldH],
        [0, L.manifoldH]
    ], segLathe);
    const manifold = markNamedPart(makeMesh('sprinkler_manifold_body', manifoldGeo, matBody));
    manifold.position.set(0, L.manifoldY0, 0);
    animGroup.add(manifold);
    manifoldGeo.dispose();

    const riserH = L.riserTopY - (L.manifoldY0 + L.manifoldH - 0.02 * S);
    const riserGeo = makeLatheProfile([
        [0, 0],
        [0.088 * S, 0],
        [0.088 * S, 0.028 * S],
        [0.068 * S, 0.042 * S],
        [0.064 * S, riserH * 0.52],
        [0.076 * S, riserH * 0.62],
        [0.076 * S, riserH * 0.72],
        [0.062 * S, riserH * 0.80],
        [0.062 * S, riserH],
        [0, riserH]
    ], segLathe);
    const riser = markNamedPart(makeMesh('sprinkler_riser_column', riserGeo, matIron));
    riser.position.set(0, L.manifoldY0 + L.manifoldH - 0.02 * S, 0);
    animGroup.add(riser);
    riserGeo.dispose();

    const glandGeo = makeLatheProfile([
        [0, 0], [0.084 * S, 0], [0.084 * S, 0.024 * S], [0.072 * S, 0.038 * S], [0, 0.038 * S]
    ], 12);
    const gland = makeMesh('sprinkler_bearing_gland', glandGeo, matBrass);
    gland.position.set(0, L.riserTopY - 0.018 * S, 0);
    animGroup.add(gland);
    glandGeo.dispose();

    // 3. Left (-X) Hose Inlet & Right (+X) Pass-Through Outlet Couplings
    const stubGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.064 * S, 0.03 * S], [0.052 * S, 0.04 * S],
        [0.052 * S, 0.14 * S], [0.068 * S, 0.15 * S], [0.068 * S, 0.195 * S],
        [0.056 * S, 0.215 * S], [0, 0.215 * S]
    ], 14);
    const gasketGeo = new THREE.TorusGeometry(0.058 * S, 0.011 * S, 8, 16);
    const hexNutGeo = makeLatheProfile([
        [0, 0], [0.074 * S, 0], [0.074 * S, 0.036 * S], [0, 0.036 * S]
    ], 6);

    for (const sgn of [-1, 1]) {
        const side = sgn < 0 ? 'inlet' : 'outlet';
        const stub = markNamedPart(makeMesh(`sprinkler_hose_${side}`, stubGeo, matBrass));
        stub.rotation.z = -sgn * Math.PI * 0.5;
        stub.position.set(sgn * (L.rManifold - 0.02 * S), L.portY, 0);
        animGroup.add(stub);

        const gasket = makeMesh(`sprinkler_gasket_${side}`, gasketGeo, matRubber);
        gasket.rotation.y = Math.PI * 0.5;
        gasket.position.set(sgn * (L.rManifold + 0.095 * S), L.portY, 0);
        animGroup.add(gasket);

        const nut = makeMesh(`sprinkler_locknut_${side}`, hexNutGeo, matIron);
        nut.rotation.z = -sgn * Math.PI * 0.5;
        nut.position.set(sgn * (L.rManifold + 0.025 * S), L.portY, 0);
        animGroup.add(nut);
    }
    stubGeo.dispose();
    gasketGeo.dispose();
    hexNutGeo.dispose();

    // 4. Front (+Z) Pressure Gauge with Circular 256px PSI Dial Decal & Clear Lens
    const gaugeBossGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.042 * S, 0.065 * S], [0, 0.065 * S]
    ], 12);
    const gaugeBoss = makeMesh('sprinkler_gauge_boss', gaugeBossGeo, matIron);
    gaugeBoss.rotation.x = Math.PI * 0.5;
    gaugeBoss.position.set(0, L.gaugeY, L.rManifold - 0.022 * S);
    animGroup.add(gaugeBoss);
    gaugeBossGeo.dispose();

    const gaugeBodyGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.046 * S], [L.rGauge * 0.92, 0.052 * S], [0, 0.052 * S]
    ], 18);
    gaugeBodyGeo.rotateX(Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('sprinkler_pressure_gauge', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(0, L.gaugeY, L.gaugeZ - 0.026 * S);
    animGroup.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_sprinkler_gauge_dial', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.45;
        ctx2d.fillStyle = '#F7F4EA';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();

        ctx2d.lineWidth = 14;
        ctx2d.strokeStyle = '#3FB950';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.78, Math.PI * 1.65);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#D94343';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.65, Math.PI * 2.22);
        ctx2d.stroke();

        ctx2d.strokeStyle = '#1F2630';
        ctx2d.lineWidth = 5;
        for (let i = 0; i <= 8; i++) {
            const a = Math.PI * (0.78 + (i / 8) * 1.44);
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rad * 0.62, cy + Math.sin(a) * rad * 0.62);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#1F2630';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', cx, cy + rad * 0.56, w * 0.46);

        ctx2d.strokeStyle = '#D94343';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, cy);
        ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.34);
        ctx2d.stroke();

        ctx2d.fillStyle = '#252B34';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFF4D6', nightEmissiveIntensity: 0.72
    });

    const dialDiam = L.rGauge * 1.66;
    mountSurfaceDecal('sprinkler_gauge_dial', gaugeBody, matGaugeDecal, [dialDiam, dialDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.011 * S, 8, 20);
    const gaugeRim = makeMesh('sprinkler_gauge_bezel', gaugeRimGeo, matBrass);
    gaugeRim.position.set(0, L.gaugeY, L.gaugeZ + 0.025 * S);
    animGroup.add(gaugeRim);
    gaugeRimGeo.dispose();

    const glassGeo = new THREE.SphereGeometry(L.rGauge * 0.88, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
    glassGeo.scale(1, 0.28, 1);
    glassGeo.rotateX(Math.PI * 0.5);
    const gaugeGlass = makeMesh('sprinkler_gauge_glass', glassGeo, matGlass, false);
    gaugeGlass.position.set(0, L.gaugeY, L.gaugeZ + 0.029 * S);
    animGroup.add(gaugeGlass);
    glassGeo.dispose();

    // 5. Rear (-Z) Smart-Timer Control Box, Cooling Fins & Low-Profile Status Beacon (Below Rotor Sweep)
    const ctrlW = 0.19 * S;
    const ctrlH = 0.16 * S;
    const ctrlD = 0.082 * S;
    const ctrlBox = markNamedPart(makeMesh(
        'sprinkler_timer_box',
        makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.018 * S, 0.018 * S, 0.008 * S, { face: '-z' }),
        matIron
    ));
    ctrlBox.position.set(0, L.manifoldY0 + 0.125 * S, -(L.rManifold + ctrlD * 0.5 - 0.022 * S));
    animGroup.add(ctrlBox);

    const matTimerDecal = makeCanvasDecal('mat_sprinkler_timer_ui', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 46px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AUTO 15M', w * 0.5, h * 0.48, w - 44);
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('FLOW OK', w * 0.5, h * 0.78, w - 44);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('sprinkler_timer_screen', ctrlBox, matTimerDecal, [ctrlW * 0.74, ctrlH * 0.68], {
        face: '-z', insideRecess: true, surfaceOffset: 0.004 * S, parent: animGroup
    });

    const finGeo = makeRoundedBox(ctrlW * 0.84, 0.014 * S, 0.028 * S, 0.004 * S, 1, 2.5);
    for (let f = 0; f < 3; f++) {
        const fin = makeMesh(`sprinkler_rear_fin_${f + 1}`, finGeo, matBody);
        fin.position.set(0, L.manifoldY0 + 0.045 * S + f * 0.022 * S, -(L.rManifold + 0.014 * S));
        animGroup.add(fin);
    }
    finGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.036 * S, 0.018 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const beaconBase = makeMesh('sprinkler_beacon_base', beaconBaseGeo, matBrass);
    beaconBase.position.set(0, L.manifoldY0 + 0.20 * S, -(L.rManifold + ctrlD * 0.36));
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.028 * S, 12, 8);
    const beacon = markNamedPart(makeMesh('sprinkler_status_beacon', beaconGeo, matGlow, false));
    beacon.position.set(0, L.manifoldY0 + 0.244 * S, -(L.rManifold + ctrlD * 0.36));
    animGroup.add(beacon);
    beaconGeo.dispose();

    // 6. Optional Side Shutoff Valve Wheel (Structure Knob, Strictly Below Rotor Sweep)
    if (hasValveWheel) {
        const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0.165 * S, L.valveY, 0.145 * S], {
            role: 'valve_wheel', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
        }));
        const stemGeo = makeLatheProfile([
            [0, -0.095 * S], [0.026 * S, -0.095 * S], [0.026 * S, -0.045 * S],
            [0.018 * S, -0.04 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
        ], 10);
        stemGeo.rotateX(Math.PI * 0.5);
        valvePivot.add(makeMesh('sprinkler_valve_stem', stemGeo, matBrass));
        stemGeo.dispose();

        const rimGeo = new THREE.TorusGeometry(L.rValveWheel, 0.016 * S, 8, 18);
        valvePivot.add(markNamedPart(makeMesh('sprinkler_valve_rim', rimGeo, matRotorAccent)));
        rimGeo.dispose();

        const spokeGeo = makeRoundedBox(L.rValveWheel * 1.9, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5);
        const sp1 = makeMesh('sprinkler_valve_spoke_1', spokeGeo, matIron);
        const sp2 = makeMesh('sprinkler_valve_spoke_2', spokeGeo, matIron);
        sp2.rotation.z = Math.PI * 0.5;
        valvePivot.add(sp1, sp2);
        spokeGeo.dispose();
    }

    // 7. Rotating Sprinkler Head (rotor_pivot at [0, L.rotorY, 0], Zeroed Rest Pose, Continuous Y Spin)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 36, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const hubGeo = makeLatheProfile([
        [0, -0.012 * S],
        [L.rRotorHub * 0.84, -0.012 * S],
        [L.rRotorHub, 0.018 * S],
        [L.rRotorHub, 0.072 * S],
        [L.rRotorHub * 0.82, 0.112 * S],
        [L.rRotorHub * 0.52, 0.132 * S],
        [0, 0.138 * S]
    ], segLathe);
    rotorPivot.add(markNamedPart(makeMesh('sprinkler_rotor_hub', hubGeo, matRotorBrass)));
    hubGeo.dispose();

    const capGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.018 * S], [0.032 * S, 0.032 * S], [0, 0.034 * S]
    ], 6);
    const rotorCap = makeMesh('sprinkler_rotor_cap', capGeo, matRotorAccent);
    rotorCap.position.set(0, 0.128 * S, 0);
    rotorPivot.add(rotorCap);
    capGeo.dispose();

    const flowRingGeo = new THREE.TorusGeometry(L.rRotorHub * 0.94, 0.010 * S, 8, 20);
    flowRingGeo.rotateX(Math.PI * 0.5);
    const flowRing = makeMesh('sprinkler_flow_ring', flowRingGeo, matGlow, false);
    flowRing.position.set(0, 0.088 * S, 0);
    rotorPivot.add(flowRing);
    flowRingGeo.dispose();

    const armCollarGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]
    ], 10);
    armCollarGeo.rotateZ(-Math.PI * 0.5);

    const sleeveGeo = makeLatheProfile([
        [0, -0.024 * S], [0.025 * S, -0.024 * S], [0.025 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    sleeveGeo.rotateZ(-Math.PI * 0.5);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.032 * S, 0.018 * S], [0.028 * S, 0.042 * S],
        [0.020 * S, 0.068 * S], [0.014 * S, 0.072 * S], [0, 0.072 * S]
    ], 12);
    nozzleGeo.rotateZ(-Math.PI * 0.5);

    const armPts = [
        [L.rRotorHub * 0.72, 0.045 * S, 0],
        [L.armReach * 0.42, 0.068 * S, 0.012 * S],
        [L.armReach * 0.78, L.armLift * 0.78, 0.034 * S],
        [L.armReach, L.armLift, 0.052 * S]
    ];
    const armRadii = [0.022 * S, 0.019 * S, 0.017 * S, 0.015 * S];
    const armTubeGeo = makeTaperedTube(armPts, armRadii, 14, 10, { profile: 'round', capEnds: true });

    let primaryMuzzlePos = [L.armReach + 0.06 * S, L.armLift + 0.045 * S, 0.07 * S];
    for (let i = 0; i < armCount; i++) {
        const yaw = (i * Math.PI * 2) / armCount;
        const armGroup = new THREE.Group();
        armGroup.name = `sprinkler_arm_group_${i + 1}`;
        armGroup.rotation.y = yaw;

        const collar = makeMesh(`sprinkler_arm_collar_${i + 1}`, armCollarGeo, matRotorAccent);
        collar.position.set(L.rRotorHub * 0.82, 0.045 * S, 0);
        armGroup.add(collar);

        const tube = markNamedPart(makeMesh(`sprinkler_spray_arm_${i + 1}`, armTubeGeo, matRotorBrass));
        armGroup.add(tube);

        const sleeve = makeMesh(`sprinkler_arm_sleeve_${i + 1}`, sleeveGeo, matRotorAccent);
        sleeve.position.set(L.armReach * 0.58, L.armLift * 0.54, 0.022 * S);
        sleeve.rotation.z = 0.42;
        sleeve.rotation.y = -0.14;
        armGroup.add(sleeve);

        const nozzle = markNamedPart(makeMesh(`sprinkler_nozzle_${i + 1}`, nozzleGeo, matRotorBrass));
        nozzle.position.set(L.armReach - 0.008 * S, L.armLift - 0.004 * S, 0.050 * S);
        nozzle.rotation.z = 0.46;
        nozzle.rotation.y = -0.26;
        armGroup.add(nozzle);

        rotorPivot.add(armGroup);

        if (i === 0) {
            primaryMuzzlePos = [L.armReach + 0.056 * S, L.armLift + 0.028 * S, 0.068 * S];
        }
    }
    armCollarGeo.dispose();
    sleeveGeo.dispose();
    nozzleGeo.dispose();
    armTubeGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.portEndX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portEndX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('turret_muzzle', rotorPivot, primaryMuzzlePos, [0, Math.PI * 0.5 - 0.26, 0], { accepts: ['vfx_muzzle'] });

    addAutoCollider([plinth, manifold, riser], { name: 'col_sprinkler_core', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_sprinkler_rotor', type: 'box', parentNode: rotorPivot, layer: 'mechanism' });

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