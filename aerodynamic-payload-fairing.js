// Asset: aerodynamic_payload_fairing | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (clamshell + spin-table)

export const meta = {
    id: 'aerodynamic_payload_fairing',
    name: 'Aerodynamic Payload Fairing',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'openable_fairing', 'pipe_ports'],
    sceneTags: ['rocket', 'fairing', 'payload', 'aerospace', 'spacecraft', 'launch', 'machinery'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'carbon_stealth', 'lunar_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        openAmount: { type: 'number', group: 'state', default: 0.28, min: 0.0, max: 1.0, step: 0.05 },
        latchCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 2 },
        hasPayloadSat: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital Launch Ready', values: { colorway: 'orbital_white', accentColor: '', openAmount: 0.28, latchCount: 4, hasPayloadSat: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Flight Ogive', values: { colorway: 'carbon_stealth', accentColor: '', openAmount: 0.0, latchCount: 2, hasPayloadSat: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full Deployment Bay', values: { colorway: 'lunar_gold', accentColor: '', openAmount: 0.72, latchCount: 6, hasPayloadSat: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Pad Telemetry', values: { colorway: 'orbital_white', accentColor: '#00E5FF', openAmount: 0.45, latchCount: 4, hasPayloadSat: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Stealth Empty Bay', values: { colorway: 'carbon_stealth', accentColor: '#FF9E2C', openAmount: 0.65, latchCount: 6, hasPayloadSat: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_booster_stage', 'cryogenic_umbilical_tower', 'deep_space_comm_dish', 'lunar_lander_module'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'carbon_stealth', 'lunar_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.28);
    const latchCount = clampInt(options.latchCount, 2, 6, 4);
    const hasPayloadSat = options.hasPayloadSat !== undefined ? Boolean(options.hasPayloadSat) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, openAmount, latchCount, hasPayloadSat, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { shell: '#EAEFF5', frame: '#363E4A', liner: '#4B5563', hardware: '#D4A24C', plinth: '#262B34', stripe: '#C93B4B', glow: '#00E5FF' },
        carbon_stealth: { shell: '#3C434F', frame: '#232830', liner: '#545D6B', hardware: '#B8C4D0', plinth: '#1C2028', stripe: '#FF9E2C', glow: '#FF9E2C' },
        lunar_gold: { shell: '#DDE4EC', frame: '#2E3540', liner: '#63533C', hardware: '#E0B24C', plinth: '#252932', stripe: '#2F6FD6', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBase: 0.90 * S,
        baseH: 0.22 * S,
        portY: 0.12 * S,
        pafBaseY: 0.21 * S,
        pafTopY: 0.66 * S,
        rPafBot: 0.68 * S,
        rPafTop: 0.44 * S,
        rShell: 0.72 * S,
        shellWall: 0.075 * S,
        fairingH: 2.28 * S,
        hingeX: 0.74 * S,
        hingeY: 0.25 * S,
        openRad: openAmount * (48 * Math.PI / 180),
        rSpin: 0.42 * S,
        satMountY: 0.14 * S,
        seamGap: 0.008 * S,
        latchCount
    });

    const matPlinth = makeMat('mat_fairing_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matShell = makeMat('mat_fairing_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.08, hdrMetalness: 0.18,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_fairing_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'carbon_weave'
    });
    const matLiner = makeMat('mat_fairing_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHardware = makeMat('mat_fairing_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSpinRing = makeMat('mat_fairing_spin', 'metal_hardware', {
        color: pal.hardware, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matSolar = makeMat('mat_fairing_solar', 'glass_clear', {
        color: '#1E3A5F', roughness: 0.14, metalness: 0.42, hdrMetalness: 0.72, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_fairing_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fairing_shell) matByName.mat_fairing_shell.color.set(p.shell);
        if (matByName.mat_fairing_frame) matByName.mat_fairing_frame.color.set(p.frame);
        if (matByName.mat_fairing_liner) matByName.mat_fairing_liner.color.set(p.liner);
        if (matByName.mat_fairing_hardware) matByName.mat_fairing_hardware.color.set(p.hardware);
        if (matByName.mat_fairing_spin) matByName.mat_fairing_spin.color.set(p.hardware);
        if (matByName.mat_fairing_beacon) {
            matByName.mat_fairing_beacon.color.set(g);
            setDayEmissive(matByName.mat_fairing_beacon, g, 0.28);
            setNightEmissive(matByName.mat_fairing_beacon, g, 1.55);
        }
    });

    // 1. Primary Base Launch Adapter Ring & Plinth
    const baseGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, L.baseH * 0.62],
        [L.rBase * 0.94, L.baseH],
        [L.rPafBot * 1.04, L.baseH],
        [L.rPafBot * 0.96, L.baseH * 0.86],
        [0, L.baseH * 0.86]
    ], 24);
    const baseRing = markNamedPart(makeMesh('fairing_base_ring', baseGeo, matPlinth));
    animGroup.add(baseRing);
    baseGeo.dispose();

    const collarGeo = makeLatheProfile([
        [L.rBase * 0.88, L.baseH * 0.86],
        [L.rBase * 0.95, L.baseH * 0.86],
        [L.rBase * 0.95, L.baseH + 0.035 * S],
        [L.rPafBot * 1.02, L.baseH + 0.035 * S],
        [L.rPafBot * 1.02, L.baseH * 0.86]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('fairing_separation_collar', collarGeo, matFrame)));
    collarGeo.dispose();

    // Base anchor pads (4 diagonal hold-down clamps)
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.20 * S, 0.02 * S, 2, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const clampMesh = makeMesh(`fairing_holddown_${i + 1}`, clampGeo, matFrame);
        clampMesh.position.set(Math.cos(ang) * (L.rBase * 0.92), L.baseH * 0.45, Math.sin(ang) * (L.rBase * 0.92));
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // Twin side umbilical pipe flanges (below clamshell hinge sweep)
    const flangeGeo = makeLatheProfile([
        [0.055 * S, 0],
        [0.105 * S, 0],
        [0.105 * S, 0.03 * S],
        [0.082 * S, 0.03 * S],
        [0.082 * S, 0.14 * S],
        [0.055 * S, 0.14 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`fairing_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matHardware);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rBase - 0.04 * S), L.portY, 0);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Asymmetric front (+Z) telemetry console, circular gauge decal & beacon
    const consoleBox = markNamedPart(makeMesh(
        'fairing_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.24 * S, 0.18 * S, 0.024 * S, 2, 2.5)),
        matFrame
    ));
    consoleBox.position.set(0.24 * S, L.baseH * 0.58, L.rBase * 0.88);
    consoleBox.rotation.y = 0.24;
    animGroup.add(consoleBox);

    const matGauge = makeCanvasDecal('mat_fairing_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121822';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, -Math.PI * 0.8, Math.PI * 0.2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('101 kPa', w * 0.5, h * 0.62, w * 0.62);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('fairing_pressure_gauge', consoleBox, matGauge, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: consoleBox
    });

    const beaconBase = makeMesh('fairing_beacon_base', makeLatheProfile([[0.045 * S, 0], [0.045 * S, 0.03 * S], [0.032 * S, 0.045 * S], [0, 0.045 * S]], 10), matHardware);
    beaconBase.position.set(0.09 * S, 0.115 * S, 0);
    const beaconDome = makeMesh('fairing_status_beacon', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.09 * S, 0.165 * S, 0);
    consoleBox.add(beaconBase, beaconDome);

    // Asymmetric front-left telemetry whip antenna (outside fairing swing)
    const antMast = makeStrutBetween('fairing_telemetry_antenna', [-0.36 * S, L.baseH * 0.72, L.rBase * 0.88], [-0.42 * S, L.baseH + 0.34 * S, L.rBase * 0.94], [0.018 * S, 0.008 * S], matHardware, { embed: 0.02 * S, parent: animGroup });
    const antTip = makeMesh('fairing_antenna_tip', new THREE.SphereGeometry(0.02 * S, 8, 6), matGlow, false);
    antTip.position.set(-0.42 * S, L.baseH + 0.35 * S, L.rBase * 0.94);
    animGroup.add(antTip);
    void antMast;

    // Rear (-Z) cryogenic acoustic-vent manifold & louvers (back-3/4 detail)
    const ventBox = markNamedPart(makeMesh(
        'fairing_rear_vent_manifold',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.22 * S, 0.16 * S, 0.02 * S, 2, 2.5)),
        matFrame
    ));
    ventBox.position.set(0, L.baseH * 0.56, -L.rBase * 0.90);
    animGroup.add(ventBox);

    const louverGeo = makeRoundedBox(0.36 * S, 0.024 * S, 0.04 * S, 0.006 * S, 1, 2.6);
    for (let i = 0; i < 3; i++) {
        const lv = makeMesh(`fairing_vent_louver_${i + 1}`, louverGeo, matHardware);
        lv.position.set(0, -0.05 * S + i * 0.05 * S, -0.08 * S);
        ventBox.add(lv);
    }
    louverGeo.dispose();

    // 2. Payload Adapter Frame (PAF) Tapered Frustum & Ribs
    const pafGeo = makeLatheProfile([
        [0, L.pafBaseY],
        [L.rPafBot, L.pafBaseY],
        [L.rPafTop, L.pafTopY],
        [0, L.pafTopY]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('fairing_payload_adapter', pafGeo, matFrame)));
    pafGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        makeStrutBetween(
            `fairing_paf_rib_${i + 1}`,
            [Math.cos(ang) * (L.rPafBot * 0.96), L.pafBaseY + 0.02 * S, Math.sin(ang) * (L.rPafBot * 0.96)],
            [Math.cos(ang) * (L.rPafTop * 0.98), L.pafTopY - 0.02 * S, Math.sin(ang) * (L.rPafTop * 0.98)],
            [0.024 * S, 0.018 * S], matHardware, { embed: 0.018 * S, parent: animGroup }
        );
    }

    // 3. Rotary Payload Spin-Table (rotor_pivot) + Optional Orbital Satellite
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.pafTopY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spinTableGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rSpin, -0.02 * S],
        [L.rSpin, 0.06 * S],
        [L.rSpin * 0.86, 0.11 * S],
        [0, 0.11 * S]
    ], 20);
    rotorPivot.add(markNamedPart(makeMesh('fairing_spin_table', spinTableGeo, matSpinRing)));
    spinTableGeo.dispose();

    const pinGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.055 * S], [0.012 * S, 0.075 * S], [0, 0.075 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const pin = makeMesh(`fairing_clamp_pin_${i + 1}`, pinGeo, matSpinRing);
        pin.position.set(Math.cos(ang) * (L.rSpin * 0.72), 0.095 * S, Math.sin(ang) * (L.rSpin * 0.72));
        rotorPivot.add(pin);
    }
    pinGeo.dispose();

    if (hasPayloadSat) {
        const satBus = markNamedPart(makeMesh(
            'payload_sat_bus',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.56 * S, 0.42 * S, 0.036 * S, 2, 2.5)),
            matSpinRing
        ));
        satBus.position.set(0, 0.10 * S + 0.28 * S, 0);
        rotorPivot.add(satBus);

        const satCollar = makeMesh('payload_sat_collar', makeLatheProfile([[0, 0], [0.22 * S, 0], [0.18 * S, 0.08 * S], [0, 0.08 * S]], 16), matFrame);
        satCollar.position.set(0, 0.65 * S, 0);
        rotorPivot.add(satCollar);

        const dishGeo = makeLatheProfile([
            [0, 0.02 * S], [0.05 * S, 0.02 * S], [0.16 * S, 0.06 * S], [0.24 * S, 0.14 * S],
            [0.23 * S, 0.155 * S], [0.14 * S, 0.08 * S], [0.04 * S, 0.045 * S], [0, 0.045 * S]
        ], 18);
        const dishMesh = markNamedPart(makeMesh('payload_sat_dish', dishGeo, matShell));
        dishMesh.position.set(0, 0.71 * S, 0);
        rotorPivot.add(dishMesh);
        dishGeo.dispose();

        const feedHorn = makeStrutBetween('payload_sat_feed', [0, 0.73 * S, 0], [0, 0.92 * S, 0], [0.016 * S, 0.010 * S], matSpinRing, { embed: 0.015 * S, parent: rotorPivot });
        const feedTip = makeMesh('payload_sat_beacon', new THREE.SphereGeometry(0.024 * S, 10, 8), matGlow, false);
        feedTip.position.set(0, 0.93 * S, 0);
        rotorPivot.add(feedTip);
        void feedHorn;

        const wingGeo = makeRoundedBox(0.035 * S, 0.48 * S, 0.34 * S, 0.008 * S, 1, 2.6);
        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`payload_solar_wing_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matSolar);
            wing.position.set(sgn * 0.235 * S, 0.38 * S, 0);
            rotorPivot.add(wing);
        }
        wingGeo.dispose();

        const opticRim = makeMesh('payload_star_tracker_rim', new THREE.TorusGeometry(0.065 * S, 0.014 * S, 8, 16), matFrame);
        opticRim.position.set(0, 0.44 * S, 0.215 * S);
        const opticLens = makeMesh('payload_star_tracker_lens', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
        opticLens.scale.set(1, 1, 0.45);
        opticLens.position.set(0, 0.44 * S, 0.212 * S);
        rotorPivot.add(opticRim, opticLens);
    }

    // 4. Twin Articulated Clamshell Fairing Halves (Hollow Ogive Loft + Interior Ribs + Latches)
    const buildCRingProfile = (rOut, rIn, gapX, segs = 12) => {
        const pts = [];
        for (let i = 0; i <= segs; i++) {
            const ang = -Math.PI * 0.5 + (i / segs) * Math.PI;
            pts.push([Math.max(gapX, Math.cos(ang) * rOut), Math.sin(ang) * rOut]);
        }
        for (let i = segs; i >= 0; i--) {
            const ang = -Math.PI * 0.5 + (i / segs) * Math.PI;
            pts.push([Math.max(gapX, Math.cos(ang) * rIn), Math.sin(ang) * rIn]);
        }
        return pts;
    };

    const shellPath = [
        [0, 0, 0],
        [0, L.fairingH * 0.44, 0],
        [0, L.fairingH * 0.78, 0],
        [0, L.fairingH, 0]
    ];
    const outerProfile = buildCRingProfile(L.rShell, L.rShell - L.shellWall, L.seamGap, 12);
    const shellStations = [
        { t: 0.00, profile: outerProfile, scale: 0.96 },
        { t: 0.06, profile: outerProfile, scale: 1.00 },
        { t: 0.44, profile: outerProfile, scale: 1.00 },
        { t: 0.60, profile: outerProfile, scale: 0.92 },
        { t: 0.76, profile: outerProfile, scale: 0.74 },
        { t: 0.90, profile: outerProfile, scale: 0.44 },
        { t: 1.00, profile: outerProfile, scale: 0.16 }
    ];
    const halfShellGeo = makeLoftSurface(shellPath, shellStations, {
        tubularSeg: 20, radialSeg: outerProfile.length,
        normalHint: [1, 0, 0], binormalHint: [0, 0, 1],
        smoothStep: true, smoothCapNormals: true
    });

    const tipProfile = buildCRingProfile(L.rShell * 0.18, L.rShell * 0.06, L.seamGap, 10);
    const noseCapGeo = makeLoftSurface(
        [[0, 0, 0], [0, 0.09 * S, 0], [0, 0.17 * S, 0]],
        [
            { t: 0.0, profile: tipProfile, scale: 1.0 },
            { t: 0.55, profile: tipProfile, scale: 0.74 },
            { t: 1.0, profile: tipProfile, scale: 0.22 }
        ],
        { tubularSeg: 8, radialSeg: tipProfile.length, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: true }
    );

    const ribProfile = buildCRingProfile(L.rShell - L.shellWall * 0.85, L.rShell - L.shellWall * 1.65, L.seamGap + 0.01 * S, 10);
    const ribGeo = makeLoftSurface(
        [[0, 0, 0], [0, 0.045 * S, 0]],
        [{ t: 0, profile: ribProfile, scale: 1.0 }, { t: 1, profile: ribProfile, scale: 1.0 }],
        { tubularSeg: 2, radialSeg: ribProfile.length, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] }
    );

    const matHullDecal = makeCanvasDecal('mat_fairing_insignia', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, h * 0.08, w, h * 0.18);
        ctx2d.fillStyle = '#1E242E';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('OP3D-01', w * 0.5, h * 0.58, w * 0.84);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('PAYLOAD BAY', w * 0.5, h * 0.82, w * 0.82);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.05 });

    const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.10 * S, 0.018 * S, 2, 2.5));
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.11 * S, 0.075 * S, 0.012 * S, 1, 2.5));
    const fairingOffsets = {};
    const fairingPivots = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fPivot = markNamedPart(mountPivotAtLocal(`fairing_${side}_pivot`, animGroup, [sgn * L.hingeX, L.hingeY, 0], {
            role: 'clamshell_hinge', order: 'XYZ', axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-55, 0] } : { z: [0, 55] },
            defaultOpenRatio: openAmount
        }));
        const fOffset = makeOffsetGroup(fPivot, `fairing_${side}_offset`, { rot: [0, 0, -sgn * L.openRad] });
        fairingPivots[side] = fPivot;
        fairingOffsets[side] = fOffset;

        // Hinge bridge knuckles connecting base ring to clamshell skirt
        for (const sz of [-1, 1]) {
            const baseKnuckle = makeMesh(`fairing_hinge_base_${side}_${sz > 0 ? 'f' : 'b'}`, hingeKnuckleGeo, matFrame);
            baseKnuckle.position.set(sgn * (L.hingeX - 0.03 * S), L.hingeY - 0.02 * S, sz * 0.18 * S);
            animGroup.add(baseKnuckle);

            const doorKnuckle = makeMesh(`fairing_hinge_arm_${side}_${sz > 0 ? 'f' : 'b'}`, hingeKnuckleGeo, matHardware);
            doorKnuckle.position.set(-sgn * 0.02 * S, 0.04 * S, sz * 0.18 * S);
            fOffset.add(doorKnuckle);
        }

        // Clamshell ogive body (rotated 180 deg around Y for right half to preserve outward normals)
        const shellMesh = markNamedPart(makeMesh(`fairing_shell_${side}`, halfShellGeo, matShell));
        shellMesh.position.set(-sgn * L.hingeX, 0, 0);
        if (side === 'r') shellMesh.rotation.y = Math.PI;
        fOffset.add(shellMesh);

        // Thermal nose tip cap
        const noseCap = makeMesh(`fairing_nose_cap_${side}`, noseCapGeo, matFrame);
        noseCap.position.set(-sgn * L.hingeX, L.fairingH - 0.015 * S, 0);
        if (side === 'r') noseCap.rotation.y = Math.PI;
        fOffset.add(noseCap);

        // Interior acoustic stiffening bulkheads (visible when clamshell opens)
        const ribHeights = [
            { y: L.fairingH * 0.16, sc: 0.99 },
            { y: L.fairingH * 0.42, sc: 0.99 },
            { y: L.fairingH * 0.66, sc: 0.84 }
        ];
        for (let r = 0; r < ribHeights.length; r++) {
            const rib = makeMesh(`fairing_inner_rib_${side}_${r + 1}`, ribGeo, matLiner);
            rib.position.set(-sgn * L.hingeX, ribHeights[r].y, 0);
            rib.scale.set(ribHeights[r].sc, 1, ribHeights[r].sc);
            if (side === 'r') rib.rotation.y = Math.PI;
            fOffset.add(rib);
        }

        // Separation latches along front (+Z) & rear (-Z) split seams
        const latchPairs = Math.floor(L.latchCount / 2);
        for (let k = 0; k < latchPairs; k++) {
            const frac = latchPairs === 1 ? 0.28 : 0.12 + (k / (latchPairs - 1)) * 0.46;
            const ly = L.fairingH * frac;
            const rAtY = frac <= 0.44 ? L.rShell : L.rShell * (1.0 - (frac - 0.44) * 0.55);
            for (const sz of [-1, 1]) {
                const latch = makeMesh(`fairing_latch_${side}_${k + 1}_${sz > 0 ? 'f' : 'b'}`, latchGeo, matHardware);
                latch.position.set(-sgn * (L.hingeX - 0.036 * S), ly, sz * (rAtY - 0.01 * S));
                fOffset.add(latch);
            }
        }

        // Conformal aerospace insignia decal on each outer flank
        mountSurfaceDecal(`fairing_insignia_${side}`, shellMesh, matHullDecal, [0.46 * S, 0.23 * S], {
            face: '+x', offsetUV: [0, -0.34 * S], surfaceOffset: 0.005 * S,
            conformToSurface: 'auto', parent: fOffset
        });
    }

    halfShellGeo.dispose();
    noseCapGeo.dispose();
    ribGeo.dispose();
    hingeKnuckleGeo.dispose();
    latchGeo.dispose();

    // 5. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-L.rBase - 0.10 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rBase + 0.10 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('payload_mount', rotorPivot, [0, L.satMountY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseRing, { name: 'col_fairing_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(fairingOffsets.l, { name: 'col_fairing_l', type: 'box', parentNode: fairingPivots.l, layer: 'mechanism' });
    addAutoCollider(fairingOffsets.r, { name: 'col_fairing_r', type: 'box', parentNode: fairingPivots.r, layer: 'mechanism' });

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