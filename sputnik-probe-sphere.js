// Asset: sputnik_probe_sphere | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'sputnik_probe_sphere',
    name: 'Sputnik Probe Sphere',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'telemetry_beacon'],
    sceneTags: ['sputnik', 'satellite', 'probe', 'space', 'retro_aerospace', 'telemetry', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'soviet_chrome', options: ['soviet_chrome', 'orbital_gold', 'deep_space_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        antennaCount: { type: 'number', group: 'proportion', default: 4, min: 4, max: 8, step: 2 },
        hasSensorRing: { type: 'boolean', group: 'structure', default: true },
        hasRelayDish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sputnik Chrome Probe',
            values: { colorway: 'soviet_chrome', accentColor: '', antennaCount: 4, hasSensorRing: true, hasRelayDish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Classic 4-Whip Core',
            values: { colorway: 'soviet_chrome', accentColor: '', antennaCount: 4, hasSensorRing: false, hasRelayDish: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Gold 8-Whip Relay',
            values: { colorway: 'orbital_gold', accentColor: '', antennaCount: 8, hasSensorRing: true, hasRelayDish: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Orbital Beacon',
            values: { colorway: 'deep_space_cobalt', accentColor: '#00E5FF', antennaCount: 6, hasSensorRing: true, hasRelayDish: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Gold Dish Telemetry',
            values: { colorway: 'orbital_gold', accentColor: '#FF9E2C', antennaCount: 6, hasSensorRing: false, hasRelayDish: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_solar_relay', 'retro_lunar_lander', 'deep_space_radar_dish', 'cryo_fuel_umbilical_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeGroup, makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['soviet_chrome', 'orbital_gold', 'deep_space_cobalt'], 'soviet_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const antennaCount = clampInt(options.antennaCount, 4, 8, 4);
    const hasSensorRing = options.hasSensorRing !== undefined ? Boolean(options.hasSensorRing) : true;
    const hasRelayDish = options.hasRelayDish !== undefined ? Boolean(options.hasRelayDish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, antennaCount, hasSensorRing, hasRelayDish, nightMode, scale: S });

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
        soviet_chrome: { shell: '#DCE4EC', brass: '#D4A24C', frame: '#3A414A', base: '#2B303A', glow: '#FF9E2C', lens: '#8FD3F4' },
        orbital_gold: { shell: '#E2B857', brass: '#C8CFD8', frame: '#333942', base: '#252932', glow: '#00E5FF', lens: '#A8E6CF' },
        deep_space_cobalt: { shell: '#4E7AC7', brass: '#D4A24C', frame: '#2E3440', base: '#21252E', glow: '#00E5FF', lens: '#8FD3F4' }
    };
    const pal = PALETTES[colorway] || PALETTES.soviet_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        antennaCount,
        hasSensorRing,
        hasRelayDish,
        baseH: 0.20 * S,
        rBase: 0.66 * S,
        cradleY: 0.54 * S,
        rCradle: 0.34 * S,
        sphereY: 0.94 * S,
        rSphere: 0.42 * S,
        rFlange: 0.455 * S,
        rRing: 0.61 * S,
        rDish: 0.16 * S,
        rGauge: 0.056 * S,
        consoleY: 0.33 * S,
        consoleZ: 0.42 * S,
        smoothness: roleProfile.smoothness || 2.4
    });

    const matShell = makeMat('mat_probe_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_probe_brass', 'secondary_trim', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matRotorDark = makeMat('mat_probe_rotor_dark', 'metal_hardware', {
        color: pal.frame, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78,
        aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_probe_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'panel_lines'
    });
    const matBase = makeMat('mat_probe_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
    });
    const matLens = makeMat('mat_probe_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.22,
        transparent: true, opacity: 0.78, depthWrite: false, aoAxis: 'radial_y'
    });
    const matBeacon = makeMat('mat_probe_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.soviet_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_probe_shell) matByName.mat_probe_shell.color.set(p.shell);
        if (matByName.mat_probe_brass) matByName.mat_probe_brass.color.set(p.brass);
        if (matByName.mat_probe_rotor_dark) matByName.mat_probe_rotor_dark.color.set(p.frame);
        if (matByName.mat_probe_frame) matByName.mat_probe_frame.color.set(p.frame);
        if (matByName.mat_probe_base) matByName.mat_probe_base.color.set(p.base);
        if (matByName.mat_probe_lens) matByName.mat_probe_lens.color.set(p.lens);
        if (matByName.mat_probe_beacon) {
            matByName.mat_probe_beacon.color.set(g);
            setDayEmissive(matByName.mat_probe_beacon, g, 0.30);
            setNightEmissive(matByName.mat_probe_beacon, g, 1.55);
        }
    });

    // --- Static Launch Checkout Pedestal ---
    const pedestalGroup = makeGroup('sputnik_pedestal_group');
    animGroup.add(pedestalGroup);

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.06 * S],
        [L.rBase * 0.92, 0.11 * S],
        [L.rBase * 0.84, 0.13 * S],
        [L.rBase * 0.80, L.baseH],
        [0, L.baseH]
    ], 24));
    const plinth = markNamedPart(makeMesh('sputnik_base_plinth', plinthGeo, matBase));
    pedestalGroup.add(plinth);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.14 * S, 0.065 * S, 0.14 * S, 0.016 * S, 2, L.smoothness);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const foot = makeMesh(`sputnik_foot_${i + 1}`, footGeo, matFrame);
        foot.position.set(Math.cos(ang) * (L.rBase * 0.88), 0.033 * S, Math.sin(ang) * (L.rBase * 0.88));
        foot.rotation.y = -ang;
        pedestalGroup.add(foot);
    }
    footGeo.dispose();

    const spindleGeo = makeLatheProfile([
        [0, L.baseH - 0.02 * S],
        [0.14 * S, L.baseH - 0.02 * S],
        [0.14 * S, L.baseH + 0.05 * S],
        [0.095 * S, L.baseH + 0.08 * S],
        [0.095 * S, L.sphereY - L.rSphere + 0.06 * S],
        [0, L.sphereY - L.rSphere + 0.06 * S]
    ], 16);
    const spindle = markNamedPart(makeMesh('sputnik_drive_spindle', spindleGeo, matFrame));
    pedestalGroup.add(spindle);
    spindleGeo.dispose();

    const cradleRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.24 * S, L.cradleY - 0.045 * S],
        [L.rCradle + 0.04 * S, L.cradleY - 0.045 * S],
        [L.rCradle + 0.05 * S, L.cradleY + 0.01 * S],
        [L.rCradle + 0.02 * S, L.cradleY + 0.055 * S],
        [0.27 * S, L.cradleY + 0.055 * S],
        [0.24 * S, L.cradleY - 0.045 * S]
    ], 24));
    const cradleRing = markNamedPart(makeMesh('sputnik_cradle_ring', cradleRingGeo, matFrame));
    pedestalGroup.add(cradleRing);
    cradleRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const pBot = [Math.cos(ang) * 0.44 * S, L.baseH - 0.015 * S, Math.sin(ang) * 0.44 * S];
        const pTop = [Math.cos(ang) * (L.rCradle - 0.01 * S), L.cradleY, Math.sin(ang) * (L.rCradle - 0.01 * S)];
        makeStrutBetween(`sputnik_cradle_strut_${i + 1}`, pBot, pTop, [0.036 * S, 0.028 * S], matBrass, {
            embed: 0.02 * S, radialSeg: 10, parent: pedestalGroup
        });
    }

    // Pipe / Umbilical Ports on Base Flanks
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.095 * S, 0.03 * S],
        [0.07 * S, 0.03 * S],
        [0.07 * S, 0.11 * S],
        [0.088 * S, 0.11 * S],
        [0.088 * S, 0.135 * S],
        [0, 0.135 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`sputnik_port_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rBase * 0.80), L.baseH * 0.58, 0);
        pedestalGroup.add(port);
    }
    flangeGeo.dispose();

    // Front Telemetry Console + Circular Pressure Gauge + Readout Screen
    const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.23 * S, 0.20 * S, 0.024 * S, 2, L.smoothness));
    const consoleBox = markNamedPart(makeMesh('sputnik_telemetry_console', consoleGeo, matFrame));
    consoleBox.position.set(0, L.consoleY, L.consoleZ);
    pedestalGroup.add(consoleBox);
    consoleGeo.dispose();

    const matScreen = makeCanvasDecal('mat_sputnik_screen', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#111822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px monospace';
        ctx2d.fillText('PS-1 TELEMETRY', 28, 62, w - 56);
        ctx2d.strokeStyle = '#8FD3F4';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let x = 28; x <= w - 28; x += 12) {
            const t = (x - 28) / (w - 56);
            const y = h * 0.62 + Math.sin(t * Math.PI * 6) * 32;
            if (x === 28) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('20.005 MHz  LOCK', 28, h - 28, w - 56);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('sputnik_screen_decal', consoleBox, matScreen, [0.24 * S, 0.13 * S], {
        face: '+z', offsetUV: [0.075 * S, 0], surfaceOffset: 0.0045 * S, parent: pedestalGroup
    });

    const gaugeBossGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge * 1.15, 0],
        [L.rGauge * 1.15, 0.025 * S],
        [L.rGauge, 0.042 * S],
        [0, 0.042 * S]
    ], 16);
    gaugeBossGeo.rotateX(Math.PI * 0.5);
    const gaugeBoss = makeMesh('sputnik_gauge_boss', gaugeBossGeo, matBrass);
    gaugeBoss.position.set(-0.145 * S, L.consoleY, L.consoleZ + 0.095 * S);
    pedestalGroup.add(gaugeBoss);
    gaugeBossGeo.dispose();

    const matGauge = makeCanvasDecal('mat_sputnik_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#181D26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        for (let k = 0; k < 9; k++) {
            const a = Math.PI * 0.75 + (k / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = k >= 7 ? '#FF3B6B' : '#DCE4EC';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('sputnik_gauge_decal', gaugeBoss, matGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: pedestalGroup
    });

    // Asymmetric Side Umbilical Junction Box (Below Sweep Envelope)
    const umbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.17 * S, 0.22 * S, 0.02 * S, 2, L.smoothness));
    const umbBox = markNamedPart(makeMesh('sputnik_umbilical_box', umbGeo, matFrame));
    umbBox.position.set(0.50 * S, L.baseH + 0.075 * S, -0.22 * S);
    umbBox.rotation.y = 0.38;
    pedestalGroup.add(umbBox);
    umbGeo.dispose();

    const umbCableGeo = makeTaperedTube([
        [0.44 * S, L.baseH + 0.08 * S, -0.18 * S],
        [0.34 * S, L.baseH + 0.14 * S, -0.10 * S],
        [0.10 * S, L.baseH + 0.18 * S, -0.04 * S]
    ], [0.022 * S, 0.020 * S, 0.018 * S], 10, 8);
    pedestalGroup.add(makeMesh('sputnik_umbilical_cable', umbCableGeo, matBrass));
    umbCableGeo.dispose();

    // Optional Auxiliary Ground Relay Dish (Asymmetric, Strictly Outside Rotor Sweep)
    if (L.hasRelayDish) {
        const dishMastBase = [-0.54 * S, L.baseH - 0.015 * S, -0.24 * S];
        const dishPivotPos = [-0.66 * S, 0.44 * S, -0.28 * S];
        makeStrutBetween('sputnik_dish_mast', dishMastBase, dishPivotPos, [0.032 * S, 0.024 * S], matFrame, {
            embed: 0.02 * S, radialSeg: 10, parent: pedestalGroup
        });
        const dishGroup = makeGroup('sputnik_relay_dish_group');
        dishGroup.position.set(dishPivotPos[0], dishPivotPos[1], dishPivotPos[2]);
        dishGroup.rotation.set(-0.42, -0.65, 0.18);
        pedestalGroup.add(dishGroup);

        const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.02 * S],
            [0.05 * S, -0.02 * S],
            [0.11 * S, 0.015 * S],
            [L.rDish, 0.065 * S],
            [L.rDish * 0.94, 0.075 * S],
            [0.08 * S, 0.025 * S],
            [0, 0.008 * S]
        ], 18));
        dishGeo.rotateX(Math.PI * 0.5);
        dishGroup.add(markNamedPart(makeMesh('sputnik_relay_dish', dishGeo, matShell)));
        dishGeo.dispose();

        const feedGeo = makeLatheProfile([
            [0, 0],
            [0.016 * S, 0],
            [0.012 * S, 0.095 * S],
            [0.028 * S, 0.11 * S],
            [0, 0.125 * S]
        ], 10);
        feedGeo.rotateX(Math.PI * 0.5);
        dishGroup.add(makeMesh('sputnik_dish_feedhorn', feedGeo, matBrass));
        feedGeo.dispose();
    }

    // --- Concentric Rotary Probe Sphere Assembly ---
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.sphereY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const upperPts = [[0, 0.016 * S]];
    for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * (Math.PI * 0.5);
        upperPts.push([Math.cos(a) * L.rSphere, Math.max(0.016 * S, Math.sin(a) * L.rSphere)]);
    }
    upperPts.push([0, L.rSphere]);
    const upperHullGeo = makeLatheProfile(upperPts, 26);
    rotorPivot.add(markNamedPart(makeMesh('sputnik_hull_upper', upperHullGeo, matShell)));
    upperHullGeo.dispose();

    const lowerPts = [[0, -L.rSphere]];
    for (let i = 0; i <= 10; i++) {
        const a = -Math.PI * 0.5 + (i / 10) * (Math.PI * 0.5);
        lowerPts.push([Math.cos(a) * L.rSphere, Math.min(-0.016 * S, Math.sin(a) * L.rSphere)]);
    }
    lowerPts.push([0, -0.016 * S]);
    const lowerHullGeo = makeLatheProfile(lowerPts, 26);
    rotorPivot.add(markNamedPart(makeMesh('sputnik_hull_lower', lowerHullGeo, matShell)));
    lowerHullGeo.dispose();

    const eqFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.032 * S],
        [L.rFlange, -0.032 * S],
        [L.rFlange + 0.012 * S, -0.014 * S],
        [L.rFlange + 0.012 * S, 0.014 * S],
        [L.rFlange, 0.032 * S],
        [0, 0.032 * S]
    ], 26));
    rotorPivot.add(markNamedPart(makeMesh('sputnik_equator_flange', eqFlangeGeo, matBrass)));
    eqFlangeGeo.dispose();

    const eqBoltGeo = makeRoundedBox(0.034 * S, 0.038 * S, 0.034 * S, 0.008 * S, 1, 2.5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const bolt = makeMesh(`sputnik_eq_bolt_${i + 1}`, eqBoltGeo, matRotorDark);
        bolt.position.set(Math.cos(ang) * (L.rFlange + 0.004 * S), 0, Math.sin(ang) * (L.rFlange + 0.004 * S));
        bolt.rotation.y = -ang;
        rotorPivot.add(bolt);
    }
    eqBoltGeo.dispose();

    // Top-Down Polar Hatch Cap + Energy Core Beacon
    const polarCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.rSphere - 0.03 * S],
        [0.16 * S, L.rSphere - 0.03 * S],
        [0.16 * S, L.rSphere + 0.015 * S],
        [0.125 * S, L.rSphere + 0.038 * S],
        [0, L.rSphere + 0.038 * S]
    ], 18));
    rotorPivot.add(markNamedPart(makeMesh('sputnik_polar_cap', polarCapGeo, matBrass)));
    polarCapGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, L.rSphere + 0.042 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const beaconBaseGeo = makeLatheProfile([
        [0, -0.01 * S],
        [0.068 * S, -0.01 * S],
        [0.056 * S, 0.025 * S],
        [0, 0.025 * S]
    ], 12);
    corePivot.add(makeMesh('sputnik_beacon_base', beaconBaseGeo, matRotorDark));
    beaconBaseGeo.dispose();
    const beaconDomeGeo = new THREE.SphereGeometry(0.052 * S, 12, 10);
    const beaconDome = markNamedPart(makeMesh('sputnik_beacon_dome', beaconDomeGeo, matBeacon, false));
    beaconDome.position.set(0, 0.038 * S, 0);
    corePivot.add(beaconDome);
    beaconDomeGeo.dispose();

    // Front Optical Star-Tracker Viewport (+Z)
    const trackerBezelGeo = makeLatheProfile([
        [0, -0.03 * S],
        [0.115 * S, -0.03 * S],
        [0.115 * S, 0.028 * S],
        [0.092 * S, 0.052 * S],
        [0, 0.052 * S]
    ], 16);
    trackerBezelGeo.rotateX(Math.PI * 0.5);
    const trackerBezel = markNamedPart(makeMesh('sputnik_star_tracker_bezel', trackerBezelGeo, matRotorDark));
    trackerBezel.position.set(0, 0.14 * S, L.rSphere * 0.91);
    trackerBezel.rotation.x = -0.32;
    rotorPivot.add(trackerBezel);
    trackerBezelGeo.dispose();

    const trackerLensGeo = new THREE.SphereGeometry(0.074 * S, 12, 10);
    trackerLensGeo.scale(1, 1, 0.55);
    const trackerLens = makeMesh('sputnik_star_tracker_lens', trackerLensGeo, matLens, false);
    trackerLens.position.set(0, 0.155 * S, L.rSphere * 0.99);
    trackerLens.rotation.x = -0.32;
    rotorPivot.add(trackerLens);
    trackerLensGeo.dispose();

    // Rear Thermal Vent & Pressure Valve (-Z Back-3/4 Detail)
    const ventGeo = makeRecessedPanel(0.18 * S, 0.15 * S, 0.06 * S, 0.025 * S, 0.026 * S, 0.01 * S, { upAxis: '-z' });
    const ventPanel = markNamedPart(makeMesh('sputnik_rear_vent_panel', ventGeo, matRotorDark));
    ventPanel.position.set(0, 0.12 * S, -L.rSphere * 0.94);
    ventPanel.rotation.x = 0.28;
    rotorPivot.add(ventPanel);
    ventGeo.dispose();

    const valveGeo = makeLatheProfile([
        [0, -0.02 * S],
        [0.058 * S, -0.02 * S],
        [0.044 * S, 0.038 * S],
        [0, 0.045 * S]
    ], 12);
    valveGeo.rotateX(-Math.PI * 0.5);
    const rearValve = makeMesh('sputnik_rear_pressure_valve', valveGeo, matBrass);
    rearValve.position.set(0, -0.15 * S, -L.rSphere * 0.92);
    rearValve.rotation.x = -0.34;
    rotorPivot.add(rearValve);
    valveGeo.dispose();

    // Swept Sputnik Whip Antennas (4 to 8)
    const rootConeGeo = makeLatheProfile([
        [0, -0.03 * S],
        [0.054 * S, -0.03 * S],
        [0.042 * S, 0.045 * S],
        [0.024 * S, 0.088 * S],
        [0, 0.095 * S]
    ], 12);
    const tipBallGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);

    for (let i = 0; i < L.antennaCount; i++) {
        const ang = (i / L.antennaCount) * Math.PI * 2 + Math.PI * 0.25;
        const cs = Math.cos(ang);
        const sn = Math.sin(ang);
        const elevRad = 0.42;
        const rRoot = L.rSphere * Math.cos(elevRad);
        const yRoot = L.rSphere * Math.sin(elevRad);

        const antMount = makeGroup(`sputnik_antenna_mount_${i + 1}`);
        antMount.rotation.y = -ang;
        rotorPivot.add(antMount);

        const fairing = makeMesh(`sputnik_antenna_root_${i + 1}`, rootConeGeo, matBrass);
        fairing.position.set(rRoot * 0.96, yRoot * 0.96, 0);
        fairing.rotation.z = -(Math.PI * 0.5 - elevRad);
        antMount.add(fairing);

        const p0 = [rRoot * 0.98, yRoot * 0.98, 0];
        const p1 = [rRoot + 0.22 * S, yRoot + 0.16 * S, 0];
        const p2 = [rRoot + 0.44 * S, yRoot + 0.36 * S, 0];
        const p3 = [rRoot + 0.62 * S, yRoot + 0.56 * S, 0];
        const whipGeo = makeTaperedTube([p0, p1, p2, p3], [0.018 * S, 0.013 * S, 0.009 * S, 0.006 * S], 12, 6);
        antMount.add(makeMesh(`sputnik_antenna_whip_${i + 1}`, whipGeo, matShell));
        whipGeo.dispose();

        const tip = makeMesh(`sputnik_antenna_tip_${i + 1}`, tipBallGeo, i % 2 === 0 ? matBeacon : matBrass, false);
        tip.position.set(p3[0], p3[1], 0);
        antMount.add(tip);
        void cs;
        void sn;
    }
    rootConeGeo.dispose();
    tipBallGeo.dispose();

    // Optional Counter-Rotating Orbital Telemetry Ring
    if (L.hasSensorRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.sphereY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: -16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.026 * S, 10, 32);
        ringGeo.rotateX(Math.PI * 0.5);
        ringPivot.add(markNamedPart(makeMesh('sputnik_sensor_ring', ringGeo, matBrass)));
        ringGeo.dispose();

        const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.072 * S, 0.11 * S, 0.016 * S, 2, L.smoothness));
        const podGlowGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const cs = Math.cos(ang);
            const sn = Math.sin(ang);

            const pod = makeMesh(`sputnik_ring_pod_${i + 1}`, podGeo, matRotorDark);
            pod.position.set(cs * L.rRing, 0, sn * L.rRing);
            pod.rotation.y = -ang;
            ringPivot.add(pod);

            const podGlow = makeMesh(`sputnik_ring_beacon_${i + 1}`, podGlowGeo, matBeacon, false);
            podGlow.position.set(cs * (L.rRing + 0.048 * S), 0, sn * (L.rRing + 0.048 * S));
            ringPivot.add(podGlow);

            const yokeGeo = makeTaperedTube([
                [cs * 0.12 * S, -L.rSphere + 0.02 * S, sn * 0.12 * S],
                [cs * 0.42 * S, -L.rSphere * 0.72, sn * 0.42 * S],
                [cs * L.rRing, -0.16 * S, sn * L.rRing],
                [cs * L.rRing, 0, sn * L.rRing]
            ], [0.020 * S, 0.017 * S, 0.016 * S, 0.016 * S], 12, 8);
            ringPivot.add(makeMesh(`sputnik_ring_yoke_${i + 1}`, yokeGeo, matRotorDark));
            yokeGeo.dispose();
        }
        podGeo.dispose();
        podGlowGeo.dispose();
    }

    addSocket('port_a', animGroup, [-L.rBase * 0.80 - 0.135 * S, L.baseH * 0.58, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rBase * 0.80 + 0.135 * S, L.baseH * 0.58, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_beacon', corePivot, [0, 0.06 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(pedestalGroup, { name: 'col_probe_pedestal', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_probe_sphere', type: 'sphere', parentNode: rotorPivot, layer: 'mechanism' });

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