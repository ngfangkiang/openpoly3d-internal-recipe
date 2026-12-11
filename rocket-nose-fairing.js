// Asset: rocket_nose_fairing | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (clamshell hinges + rotary payload spin-table)
// Features: Hollow tangent-ogive clamshell halves, telescoping separation actuators, rotary satellite core & cryo ports

export const meta = {
    id: 'rocket_nose_fairing',
    name: 'Rocket Nose Fairing',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'clamshell_fairing', 'pipe_ports'],
    sceneTags: ['rocket', 'fairing', 'aerospace', 'space', 'payload', 'machinery', 'orbital', 'launch'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_black', 'deep_space_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fairingHeight: { type: 'number', group: 'proportion', default: 3.4, min: 2.6, max: 4.2, step: 0.2 },
        openAmount: { type: 'number', group: 'state', default: 0.38, min: 0.0, max: 1.0, step: 0.05 },
        hasPayloadCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Fairing',
            values: { colorway: 'orbital_white', accentColor: '', fairingHeight: 3.4, openAmount: 0.38, hasPayloadCore: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Sealed Launch Config',
            values: { colorway: 'titanium_black', accentColor: '', fairingHeight: 2.6, openAmount: 0.0, hasPayloadCore: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Payload Deploy',
            values: { colorway: 'deep_space_gold', accentColor: '', fairingHeight: 4.2, openAmount: 0.72, hasPayloadCore: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Pad Telemetry',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', fairingHeight: 3.4, openAmount: 0.55, hasPayloadCore: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Empty Titanium Clamshell',
            values: { colorway: 'titanium_black', accentColor: '#FF9E2C', fairingHeight: 3.8, openAmount: 0.85, hasPayloadCore: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['orbital_booster_stage', 'launch_umbilical_tower', 'deep_space_comm_satellite', 'cryo_fuel_manifold'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeRecessedPanel, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_black', 'deep_space_gold'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fairingHeight = clamp(options.fairingHeight, 2.6, 4.2, 3.4);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.38);
    const hasPayloadCore = options.hasPayloadCore !== undefined ? Boolean(options.hasPayloadCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fairingHeight, openAmount, hasPayloadCore, nightMode, scale: S });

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
        orbital_white: {
            shell: '#EEF3F8',
            stripe: '#2F6FD6',
            carbon: '#2A303A',
            darkMetal: '#3E4652',
            chrome: '#C4D0DC',
            foil: '#D4A24C',
            pad: '#2A2E36',
            solar: '#1F3B6E',
            glow: '#00E5FF'
        },
        titanium_black: {
            shell: '#353C47',
            stripe: '#D9534F',
            carbon: '#1F232B',
            darkMetal: '#4C5563',
            chrome: '#B8C4D0',
            foil: '#C89B45',
            pad: '#23272F',
            solar: '#1D3358',
            glow: '#FF9E2C'
        },
        deep_space_gold: {
            shell: '#E8E2D5',
            stripe: '#C98A2E',
            carbon: '#2D2B2E',
            darkMetal: '#434A54',
            chrome: '#D0D8E0',
            foil: '#E0B254',
            pad: '#2B2F36',
            solar: '#23447A',
            glow: '#3FB950'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const maxOpenDeg = 46;
    const openRad = (openAmount * maxOpenDeg * Math.PI) / 180;

    const L = strictLayout({
        S,
        rPad: 1.08 * S,
        padH: 0.20 * S,
        rCollar: 0.94 * S,
        collarH: 0.34 * S,
        collarTopY: 0.54 * S,
        rBase: 0.86 * S,
        wallThick: 0.085 * S,
        seamGap: 0.008 * S,
        hingeY: 0.54 * S,
        shellH: (fairingHeight - 0.54) * S,
        rTip: 0.13 * S,
        payloadBaseY: 0.54 * S,
        rRotor: 0.54 * S,
        spinDeckH: 0.14 * S,
        rPayloadBus: 0.34 * S,
        busH: Math.min(1.18 * S, (fairingHeight - 0.54) * 0.44 * S),
        portX: 1.06 * S,
        portY: 0.36 * S,
        openRad,
        hasPayloadCore
    });

    const matPad = makeMat('mat_fairing_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matShell = makeMat('mat_fairing_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matCarbon = makeMat('mat_fairing_carbon', 'secondary_trim', {
        color: pal.carbon, roughness: 0.56, metalness: 0.14, microKind: 'carbon_weave'
    });
    const matDarkMetal = makeMat('mat_fairing_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_fairing_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
    });
    const matSpinMetal = makeMat('mat_fairing_spin_metal', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matGoldFoil = makeMat('mat_fairing_gold_foil', 'metal_hardware', {
        color: pal.foil, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_y', microKind: 'panel_lines'
    });
    const matSolar = makeMat('mat_fairing_solar', 'glass_clear', {
        color: pal.solar, roughness: 0.14, metalness: 0.32, aoAxis: 'radial_y'
    });
    const matGlow = makeMat('mat_fairing_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fairing_shell) matByName.mat_fairing_shell.color.set(p.shell);
        if (matByName.mat_fairing_carbon) matByName.mat_fairing_carbon.color.set(p.carbon);
        if (matByName.mat_fairing_dark_metal) matByName.mat_fairing_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_fairing_chrome) matByName.mat_fairing_chrome.color.set(p.chrome);
        if (matByName.mat_fairing_spin_metal) matByName.mat_fairing_spin_metal.color.set(p.chrome);
        if (matByName.mat_fairing_gold_foil) matByName.mat_fairing_gold_foil.color.set(p.foil);
        if (matByName.mat_fairing_pad) matByName.mat_fairing_pad.color.set(p.pad);
        if (matByName.mat_fairing_solar) matByName.mat_fairing_solar.color.set(p.solar);
        if (matByName.mat_fairing_glow) {
            matByName.mat_fairing_glow.color.set(g);
            setDayEmissive(matByName.mat_fairing_glow, g, 0.32);
            setNightEmissive(matByName.mat_fairing_glow, g, 1.55);
        }
    });

    // ---- 1. Base Launchpad Cradle & Interstage Separation Collar ----
    const baseGroup = markNamedPart(mountPivotAtLocal('base_adapter_pivot', animGroup, [0, 0, 0], {
        role: 'static_base', order: 'XYZ', axes: []
    }));

    const padGeo = makeLatheProfile([
        [0, 0],
        [L.rPad, 0],
        [L.rPad, L.padH * 0.72],
        [L.rPad * 0.94, L.padH],
        [0, L.padH]
    ], lodSeg(24, 16));
    const padMesh = markNamedPart(makeMesh('fairing_launch_pad', padGeo, matPad));
    baseGroup.add(padMesh);
    padGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, L.padH - 0.015 * S],
        [L.rCollar, L.padH - 0.015 * S],
        [L.rCollar, L.padH + L.collarH * 0.55],
        [L.rBase + 0.045 * S, L.padH + L.collarH * 0.78],
        [L.rBase + 0.045 * S, L.collarTopY],
        [0, L.collarTopY]
    ], lodSeg(24, 16));
    const collarMesh = markNamedPart(makeMesh('fairing_interstage_collar', collarGeo, matDarkMetal));
    baseGroup.add(collarMesh);
    collarGeo.dispose();

    const deckRingGeo = makeLatheProfile([
        [0, L.collarTopY - 0.01 * S],
        [L.rBase - 0.14 * S, L.collarTopY - 0.01 * S],
        [L.rBase - 0.14 * S, L.collarTopY + 0.025 * S],
        [0, L.collarTopY + 0.025 * S]
    ], lodSeg(20, 14));
    baseGroup.add(makeMesh('fairing_adapter_deck', deckRingGeo, matCarbon));
    deckRingGeo.dispose();

    // 8 radial hold-down clamps around the base cradle
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.24 * S, 0.18 * S, 0.022 * S, 2, 2.5));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const clampMesh = makeMesh(`fairing_holddown_clamp_${i + 1}`, clampGeo, matChrome);
        clampMesh.position.set(Math.cos(ang) * (L.rCollar + 0.03 * S), L.padH + 0.09 * S, Math.sin(ang) * (L.rCollar + 0.03 * S));
        clampMesh.rotation.y = -ang + Math.PI * 0.5;
        baseGroup.add(clampMesh);
    }
    clampGeo.dispose();

    // Twin Cryo-Umbilical Pipe Ports (-X and +X)
    const flangeGeo = makeLatheProfile([
        [0, 0],
        [0.14 * S, 0],
        [0.14 * S, 0.038 * S],
        [0.105 * S, 0.038 * S],
        [0.105 * S, 0.18 * S],
        [0.075 * S, 0.18 * S],
        [0, 0.18 * S]
    ], lodSeg(14, 10));
    for (const sgn of [-1, 1]) {
        const port = markNamedPart(makeMesh(`fairing_cryo_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matChrome));
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.rCollar - 0.02 * S), L.portY, 0);
        baseGroup.add(port);
    }
    flangeGeo.dispose();

    // Rear Umbilical Junction Box (-Z back_34 detail)
    const rearBoxGeo = makeRecessedPanel(0.44 * S, 0.26 * S, 0.16 * S, 0.035 * S, 0.03 * S, 0.012 * S, { upAxis: '-z' });
    const rearBox = markNamedPart(makeMesh('fairing_rear_umbilical_box', rearBoxGeo, matDarkMetal));
    rearBox.position.set(0, L.padH + 0.15 * S, -(L.rCollar + 0.04 * S));
    baseGroup.add(rearBox);
    rearBoxGeo.dispose();

    // Asymmetric Front-Left Telemetry Console + Circular Pressure Gauge + Status Beacon
    const consoleHost = markNamedPart(makeMesh(
        'fairing_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.34 * S, 0.20 * S, 0.028 * S, 2, 2.55)),
        matDarkMetal
    ));
    consoleHost.position.set(0.46 * S, L.padH + 0.16 * S, L.rCollar - 0.04 * S);
    consoleHost.rotation.y = 0.42;
    baseGroup.add(consoleHost);

    const matGauge = makeCanvasDecal('mat_fairing_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        for (let t = 0; t < 9; t++) {
            const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
            ctx2d.strokeStyle = t >= 7 ? '#FF3B6B' : '#9EB0C2';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
            ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
            ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 11;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.72, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.48);
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('fairing_pressure_gauge', consoleHost, matGauge, [0.16 * S, 0.16 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.03 * S], surfaceOffset: 0.005 * S, parent: consoleHost
    });

    const gaugeRimGeo = new THREE.TorusGeometry(0.084 * S, 0.011 * S, 8, 16);
    const gaugeRim = makeMesh('fairing_gauge_bezel', gaugeRimGeo, matChrome);
    gaugeRim.position.set(0, 0.03 * S, 0.104 * S);
    consoleHost.add(gaugeRim);
    gaugeRimGeo.dispose();

    const beaconStalk = makeMesh('fairing_beacon_stalk', makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.032 * S, 0.07 * S], [0, 0.07 * S]
    ], 10), matChrome);
    beaconStalk.position.set(0, 0.165 * S, 0);
    const beaconDome = makeMesh('fairing_status_beacon', new THREE.SphereGeometry(0.046 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0, 0.245 * S, 0);
    consoleHost.add(beaconStalk, beaconDome);

    // ---- 2. Rotary Payload Spin-Table & Optional Orbital Satellite Core ----
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.payloadBaseY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const spinDeckGeo = makeLatheProfile([
        [0, 0],
        [L.rRotor, 0],
        [L.rRotor, L.spinDeckH * 0.65],
        [L.rRotor * 0.84, L.spinDeckH],
        [0, L.spinDeckH]
    ], lodSeg(20, 14));
    rotorPivot.add(markNamedPart(makeMesh('payload_spin_table', spinDeckGeo, matSpinMetal)));
    spinDeckGeo.dispose();

    const lugGeo = makeRoundedBox(0.08 * S, 0.06 * S, 0.12 * S, 0.012 * S, 1, 2.5);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const lug = makeMesh(`payload_spin_lug_${i + 1}`, lugGeo, matDarkMetal);
        lug.position.set(Math.cos(a) * (L.rRotor * 0.88), L.spinDeckH * 0.75, Math.sin(a) * (L.rRotor * 0.88));
        lug.rotation.y = -a + Math.PI * 0.5;
        rotorPivot.add(lug);
    }
    lugGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(L.rRotor * 0.72, 0.018 * S, 8, 24);
    coreRingGeo.rotateX(Math.PI * 0.5);
    const coreRing = makeMesh('payload_status_ring', coreRingGeo, matGlow, false);
    coreRing.position.set(0, L.spinDeckH + 0.012 * S, 0);
    rotorPivot.add(coreRing);
    coreRingGeo.dispose();

    if (L.hasPayloadCore) {
        const octPts = [];
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            octPts.push([Math.cos(a) * L.rPayloadBus, Math.sin(a) * L.rPayloadBus]);
        }
        const busGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.busH, 0.022 * S, { axis: 'y', bevelSegments: 1 }));
        const busMesh = markNamedPart(makeMesh('payload_satellite_bus', busGeo, matGoldFoil));
        busMesh.position.set(0, L.spinDeckH + L.busH * 0.5, 0);
        rotorPivot.add(busMesh);
        busGeo.dispose();

        const capCollarGeo = makeLatheProfile([
            [0, 0],
            [L.rPayloadBus * 0.82, 0],
            [L.rPayloadBus * 0.72, 0.10 * S],
            [0, 0.10 * S]
        ], lodSeg(16, 12));
        const capCollar = makeMesh('payload_top_collar', capCollarGeo, matSpinMetal);
        capCollar.position.set(0, L.spinDeckH + L.busH - 0.01 * S, 0);
        rotorPivot.add(capCollar);
        capCollarGeo.dispose();

        // High-gain parabolic dish on top of satellite bus
        const dishY = L.spinDeckH + L.busH + 0.10 * S;
        const dishGeo = makeLatheProfile([
            [0, 0],
            [0.09 * S, 0],
            [0.24 * S, 0.04 * S],
            [0.34 * S, 0.13 * S],
            [0.32 * S, 0.15 * S],
            [0.21 * S, 0.065 * S],
            [0.07 * S, 0.035 * S],
            [0, 0.035 * S]
        ], lodSeg(18, 12));
        const dishMesh = markNamedPart(makeMesh('payload_comm_dish', dishGeo, matSpinMetal));
        dishMesh.position.set(0, dishY, 0);
        rotorPivot.add(dishMesh);
        dishGeo.dispose();

        const feedHorn = makeMesh('payload_feed_horn', makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.022 * S, 0.20 * S], [0.048 * S, 0.25 * S], [0, 0.25 * S]
        ], 10), matChrome);
        feedHorn.position.set(0, dishY + 0.02 * S, 0);
        rotorPivot.add(feedHorn);

        const hornTip = makeMesh('payload_beacon_tip', new THREE.SphereGeometry(0.036 * S, 10, 8), matGlow, false);
        hornTip.position.set(0, dishY + 0.28 * S, 0);
        rotorPivot.add(hornTip);

        // 4 folded solar wing arrays tucked cleanly inside closed fairing clearance
        const wingFrameGeo = makeRoundedBox(0.045 * S, L.busH * 0.78, 0.24 * S, 0.008 * S, 1, 2.5);
        const wingCellGeo = makeRoundedBox(0.052 * S, L.busH * 0.70, 0.20 * S, 0.006 * S, 1, 2.5);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
            const wingAnchor = new THREE.Group();
            wingAnchor.rotation.y = a;
            rotorPivot.add(wingAnchor);

            const frame = makeMesh(`payload_solar_frame_${i + 1}`, wingFrameGeo, matDarkMetal);
            frame.position.set(L.rPayloadBus + 0.06 * S, L.spinDeckH + L.busH * 0.52, 0);
            const cell = makeMesh(`payload_solar_cell_${i + 1}`, wingCellGeo, matSolar);
            cell.position.set(L.rPayloadBus + 0.065 * S, L.spinDeckH + L.busH * 0.52, 0);
            const strut = makeStrutBetween(
                `payload_solar_strut_${i + 1}`,
                [L.rPayloadBus - 0.04 * S, L.spinDeckH + L.busH * 0.52, 0],
                [L.rPayloadBus + 0.06 * S, L.spinDeckH + L.busH * 0.52, 0],
                0.022 * S,
                matChrome,
                { parent: wingAnchor }
            );
            wingAnchor.add(frame, cell, strut);
        }
        wingFrameGeo.dispose();
        wingCellGeo.dispose();
    }

    // ---- 3. Hollow Tangent-Ogive Clamshell Fairing Halves + Telescoping Actuators ----
    const evalFairingRadius = (t) => {
        if (t <= 0.42) return L.rBase;
        const u = (t - 0.42) / 0.58;
        const ogive = Math.pow(1 - Math.pow(u, 1.65), 0.72);
        return L.rTip + (L.rBase - L.rTip) * ogive;
    };

    const buildHalfRingProfile = (rOut, rIn, sgn, arcSegs) => {
        const pts = [];
        const xMin = L.seamGap;
        if (sgn > 0) {
            for (let i = 0; i <= arcSegs; i++) {
                const th = Math.PI * 0.5 - (i / arcSegs) * Math.PI;
                const wx = Math.max(xMin, rOut * Math.cos(th));
                const wz = rOut * Math.sin(th);
                pts.push([wz, wx - L.rBase]);
            }
            for (let i = 0; i <= arcSegs; i++) {
                const th = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
                const wx = Math.max(xMin, rIn * Math.cos(th));
                const wz = rIn * Math.sin(th);
                pts.push([wz, wx - L.rBase]);
            }
        } else {
            for (let i = 0; i <= arcSegs; i++) {
                const th = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
                const wx = -Math.max(xMin, rOut * Math.cos(th));
                const wz = rOut * Math.sin(th);
                pts.push([wz, wx + L.rBase]);
            }
            for (let i = 0; i <= arcSegs; i++) {
                const th = Math.PI * 0.5 - (i / arcSegs) * Math.PI;
                const wx = -Math.max(xMin, rIn * Math.cos(th));
                const wz = rIn * Math.sin(th);
                pts.push([wz, wx + L.rBase]);
            }
        }
        return pts;
    };

    const matMissionDecal = makeCanvasDecal('mat_fairing_mission_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(0, h * 0.08, w, h * 0.14);
        ctx2d.fillRect(0, h * 0.78, w, h * 0.10);
        ctx2d.fillStyle = pal.carbon;
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ORBITAL-09', w * 0.5, h * 0.48, w * 0.86);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('PAYLOAD FAIRING // MY-01', w * 0.5, h * 0.66, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.06 });

    const arcSegs = lodSeg(12, 8);
    const bodyTs = [0.0, 0.22, 0.42, 0.58, 0.74, 0.87];
    const tipTs = [0.865, 0.94, 1.0];
    const fairingOffsets = {};

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const fPivot = markNamedPart(mountPivotAtLocal(`fairing_${side}_pivot`, animGroup, [sgn * L.rBase, L.hingeY, 0], {
            role: 'clamshell_hinge',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: side === 'l' ? [-maxOpenDeg, 0] : [0, maxOpenDeg] },
            defaultOpenRatio: openAmount
        }));
        const fOffset = makeOffsetGroup(fPivot, `fairing_${side}_offset`, { rot: [0, 0, -sgn * L.openRad] });
        fairingOffsets[side] = fOffset;

        // Hinge knuckle at base rim
        const knuckleGeo = makeRoundedBox(0.14 * S, 0.14 * S, 0.26 * S, 0.025 * S, 2, 2.5);
        const knuckle = makeMesh(`fairing_hinge_knuckle_${side}`, knuckleGeo, matChrome);
        knuckle.position.set(0, 0, 0);
        fOffset.add(knuckle);
        knuckleGeo.dispose();

        // Main hollow ogive composite shell (t = 0.0 .. 0.87)
        const bodyPath = bodyTs.map((t) => [0, t * L.shellH, 0]);
        const bodyStations = bodyTs.map((t) => {
            const rOut = evalFairingRadius(t);
            const rIn = Math.max(0.05 * S, rOut - L.wallThick);
            return { t: t / 0.87, profile: buildHalfRingProfile(rOut, rIn, sgn, arcSegs) };
        });
        const shellGeo = makeLoftSurface(bodyPath, bodyStations, {
            tubularSeg: lodSeg(18, 12),
            normalHint: [0, 0, 1],
            binormalHint: [1, 0, 0],
            smoothStep: false
        });
        const shellMesh = markNamedPart(makeMesh(`fairing_shell_${side}`, shellGeo, matShell));
        fOffset.add(shellMesh);
        shellGeo.dispose();

        // Thermal carbon-carbon nose cap (t = 0.865 .. 1.0)
        const tipPath = tipTs.map((t) => [0, t * L.shellH, 0]);
        const tipStations = tipTs.map((t, idx) => {
            const rOut = idx === tipTs.length - 1 ? L.rTip * 0.55 : evalFairingRadius(t) + 0.006 * S;
            const rIn = Math.max(0.02 * S, rOut - L.wallThick * 0.75);
            return { t: (t - 0.865) / 0.135, profile: buildHalfRingProfile(rOut, rIn, sgn, arcSegs) };
        });
        const tipGeo = makeLoftSurface(tipPath, tipStations, {
            tubularSeg: lodSeg(8, 6),
            normalHint: [0, 0, 1],
            binormalHint: [1, 0, 0],
            smoothStep: false
        });
        fOffset.add(markNamedPart(makeMesh(`fairing_nose_cap_${side}`, tipGeo, matCarbon)));
        tipGeo.dispose();

        // 3 External aerodynamic circumferential rib rings + 2 Internal acoustic stiffener rings
        for (const [idx, tRib] of [0.16, 0.42, 0.72].entries()) {
            const rRib = evalFairingRadius(tRib) + 0.012 * S;
            const yRib = tRib * L.shellH;
            const ribPts = [];
            for (let k = 0; k <= 10; k++) {
                const th = -Math.PI * 0.46 + (k / 10) * Math.PI * 0.92;
                ribPts.push([sgn * rRib * Math.cos(th) - sgn * L.rBase, yRib, rRib * Math.sin(th)]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.022 * S, 12, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
            fOffset.add(makeMesh(`fairing_ext_rib_${side}_${idx + 1}`, ribGeo, matDarkMetal));
            ribGeo.dispose();
        }

        for (const [idx, tIn] of [0.28, 0.58].entries()) {
            const rInRib = evalFairingRadius(tIn) - L.wallThick - 0.008 * S;
            const yIn = tIn * L.shellH;
            const inPts = [];
            for (let k = 0; k <= 10; k++) {
                const th = -Math.PI * 0.44 + (k / 10) * Math.PI * 0.88;
                inPts.push([sgn * rInRib * Math.cos(th) - sgn * L.rBase, yIn, rInRib * Math.sin(th)]);
            }
            const inGeo = makeTaperedTube(inPts, 0.024 * S, 12, 6, { profile: 'strap', normalHint: [0, 1, 0] });
            fOffset.add(makeMesh(`fairing_inner_frame_${side}_${idx + 1}`, inGeo, matCarbon));
            inGeo.dispose();
        }

        // Front (+Z) and Rear (-Z) vertical separation latch rails + chunky pneumatic clamps
        for (const zSgn of [-1, 1]) {
            const zTag = zSgn > 0 ? 'f' : 'b';
            const railPts = [0.06, 0.24, 0.42, 0.62, 0.80].map((t) => {
                const r = evalFairingRadius(t) + 0.014 * S;
                return [sgn * (L.seamGap + 0.032 * S) - sgn * L.rBase, t * L.shellH, zSgn * (r - 0.01 * S)];
            });
            const railGeo = makeTaperedTube(railPts, 0.024 * S, 10, 6, { profile: 'rect', normalHint: [sgn, 0, 0] });
            fOffset.add(makeMesh(`fairing_latch_rail_${side}_${zTag}`, railGeo, matDarkMetal));
            railGeo.dispose();

            const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.11 * S, 0.065 * S, 0.012 * S, 1, 2.5));
            for (const [lIdx, tL] of [0.18, 0.44, 0.70].entries()) {
                const rL = evalFairingRadius(tL) + 0.022 * S;
                const latch = makeMesh(`fairing_clamp_${side}_${zTag}_${lIdx + 1}`, latchGeo, matChrome);
                latch.position.set(sgn * (L.seamGap + 0.045 * S) - sgn * L.rBase, tL * L.shellH, zSgn * (rL - 0.012 * S));
                fOffset.add(latch);
            }
            latchGeo.dispose();
        }

        // Mission insignia decal wrapped cleanly on the outer cylindrical skirt
        mountSurfaceDecal(`fairing_mission_decal_${side}`, shellMesh, matMissionDecal, [0.84 * S, 0.42 * S], {
            face: side === 'l' ? '+x' : '-x',
            offsetUV: [0, -L.shellH * 0.24],
            surfaceOffset: 0.006 * S,
            conformToSurface: 'auto',
            conformSegX: 10,
            conformSegY: 2,
            parent: fOffset
        });

        // Coupled hydraulic separation piston bridging base collar to inner fairing rib
        buildTelescopingPiston(
            `fairing_sep_piston_${side}`,
            baseGroup,
            [sgn * (L.rBase - 0.26 * S), L.collarTopY - 0.01 * S, 0],
            fOffset,
            [-sgn * 0.12 * S, 0.36 * S, 0],
            [0.036 * S, 0.021 * S],
            { cylinder: matDarkMetal, rod: matChrome },
            { maxStrokeRatio: 1.95 }
        );
    }

    // ---- 4. Standard Sockets & Analytical Colliders ----
    addSocket('port_a', baseGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', baseGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('interior_socket', rotorPivot, [0, L.spinDeckH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(baseGroup, { name: 'col_fairing_base', type: 'box', parentNode: baseGroup, layer: 'mechanism' });
    addAutoCollider(fairingOffsets.l, { name: 'col_fairing_half_l', type: 'box', parentNode: fairingOffsets.l, layer: 'mechanism' });
    addAutoCollider(fairingOffsets.r, { name: 'col_fairing_half_r', type: 'box', parentNode: fairingOffsets.r, layer: 'mechanism' });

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