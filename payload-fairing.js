// Asset: payload_fairing | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Orbital Bi-Valve Payload Fairing with Rotary Payload Adapter, Acoustic Liner & Satellite Core

export const meta = {
    id: 'payload_fairing',
    name: 'Orbital Payload Fairing',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'hinged_clamshell'],
    sceneTags: ['space', 'rocket', 'payload_fairing', 'aerospace', 'satellite', 'machinery', 'orbital'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'carbon_stealth', 'mission_orange'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fairingHeight: { type: 'number', group: 'proportion', default: 2.6, min: 2.1, max: 3.1, step: 0.25 },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0, max: 1, step: 0.05 },
        hasPayloadCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White Deploy', values: { colorway: 'orbital_white', accentColor: '', fairingHeight: 2.6, openAmount: 0.25, hasPayloadCore: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Stealth Shroud', values: { colorway: 'carbon_stealth', accentColor: '', fairingHeight: 2.1, openAmount: 0.0, hasPayloadCore: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Launch Tall', values: { colorway: 'mission_orange', accentColor: '', fairingHeight: 3.1, openAmount: 0.35, hasPayloadCore: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Pad Telemetry', values: { colorway: 'orbital_white', accentColor: '#00E5FF', fairingHeight: 2.6, openAmount: 0.45, hasPayloadCore: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Full Clamshell Separation', values: { colorway: 'carbon_stealth', accentColor: '#FF9E2C', fairingHeight: 2.85, openAmount: 0.85, hasPayloadCore: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['orbital_rocket_stage', 'satellite_comm_array', 'lunar_rover_mk4', 'launch_gantry_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRecessedPanel, makeFaceted, bakeConvexEdgeHighlight,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'carbon_stealth', 'mission_orange'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fairingHeight = clamp(options.fairingHeight, 2.1, 3.1, 2.6);
    const openAmount = clamp(options.openAmount, 0, 1, 0.25);
    const hasPayloadCore = options.hasPayloadCore !== undefined ? Boolean(options.hasPayloadCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fairingHeight, openAmount, hasPayloadCore, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { shell: '#EEF2F6', nose: '#3A414A', frame: '#454E5A', metal: '#B8C4D0', brass: '#D4A24C', liner: '#4B5563', base: '#282D36', stripe: '#2F6FD6', glow: '#00E5FF' },
        carbon_stealth: { shell: '#363D47', nose: '#20252D', frame: '#2B313B', metal: '#A6B4C2', brass: '#D4A24C', liner: '#3E4652', base: '#1E222A', stripe: '#FF9E2C', glow: '#FF9E2C' },
        mission_orange: { shell: '#D9642A', nose: '#343A44', frame: '#434B57', metal: '#C6D1DC', brass: '#E2B45A', liner: '#5A4A42', base: '#262B34', stripe: '#EEF2F6', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        fairingH: fairingHeight * S,
        rBase: 0.86 * S,
        baseH: 0.22 * S,
        interstageH: 0.34 * S,
        rOuter: 0.68 * S,
        wallThick: 0.085 * S,
        hingeY: 0.56 * S,
        pafTopY: 0.94 * S,
        rPafBot: 0.44 * S,
        rPafTop: 0.26 * S,
        rRotor: 0.28 * S,
        openRad: openAmount * (46 * Math.PI / 180),
        hasPayloadCore
    });

    const matShell = makeMat('mat_fairing_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.06,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matNose = makeMat('mat_fairing_nose', 'secondary_trim', {
        color: pal.nose, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.78,
        microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_fairing_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
        microKind: 'panel_lines'
    });
    const matMetal = makeMat('mat_fairing_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotor = makeMat('mat_fairing_rotor', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matFoil = makeMat('mat_fairing_foil', 'metal_hardware', {
        color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matSolar = makeMat('mat_fairing_solar', 'glass_clear', {
        color: '#1E3F7A', roughness: 0.14, metalness: 0.42, hdrMetalness: 0.68
    });
    const matLiner = makeMat('mat_fairing_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBase = makeMat('mat_fairing_base', 'stone_mineral', {
        color: pal.base, roughness: 0.88, metalness: 0.04
    });
    const matGlow = makeMat('mat_fairing_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMissionDecal = makeCanvasDecal('mat_fairing_mission_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E242E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(16, 16, w - 32, 42);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('ORBITAL PAYLOAD', w * 0.5, 47, w - 48);
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 48px monospace';
        ctx2d.fillText('OP3D-07', w * 0.5, 134, w - 48);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 22px monospace';
        ctx2d.fillText('FAIRING STAGE II', w * 0.5, 198, w - 48);
    }, { width: 512, height: 256, transparent: false, roughness: 0.36 });

    const matHazardDecal = makeCanvasDecal('mat_fairing_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#22262E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E5A024';
        for (let i = -h; i < w + h; i += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 22, 0);
            ctx2d.lineTo(i - 26, 48); ctx2d.lineTo(i - 48, 48);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(i, h - 48); ctx2d.lineTo(i + 22, h - 48);
            ctx2d.lineTo(i - 26, h); ctx2d.lineTo(i - 48, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION', w * 0.5, 114, w - 48);
        ctx2d.fillStyle = '#E5A024';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('PYRO SEAM LINE', w * 0.5, 168, w - 48);
    }, { width: 512, height: 256, transparent: false, roughness: 0.40 });

    const matGaugeDecal = makeCanvasDecal('mat_fairing_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
        ctx2d.fillStyle = '#DCE4EC';
        ctx2d.font = 'bold 26px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('PSI', w * 0.5, h * 0.78, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.30 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fairing_shell) matByName.mat_fairing_shell.color.set(p.shell);
        if (matByName.mat_fairing_nose) matByName.mat_fairing_nose.color.set(p.nose);
        if (matByName.mat_fairing_frame) matByName.mat_fairing_frame.color.set(p.frame);
        if (matByName.mat_fairing_metal) matByName.mat_fairing_metal.color.set(p.metal);
        if (matByName.mat_fairing_rotor) matByName.mat_fairing_rotor.color.set(p.metal);
        if (matByName.mat_fairing_foil) matByName.mat_fairing_foil.color.set(p.brass);
        if (matByName.mat_fairing_liner) matByName.mat_fairing_liner.color.set(p.liner);
        if (matByName.mat_fairing_base) matByName.mat_fairing_base.color.set(p.base);
        if (matByName.mat_fairing_beacon) {
            matByName.mat_fairing_beacon.color.set(g);
            setDayEmissive(matByName.mat_fairing_beacon, g, 0.32);
            setNightEmissive(matByName.mat_fairing_beacon, g, 1.55);
        }
        if (matByName.mat_fairing_gauge) {
            setDayEmissive(matByName.mat_fairing_gauge, g, 0.25);
            setNightEmissive(matByName.mat_fairing_gauge, g, 1.30);
        }
    });

    // 1. Grounded Launch Transport Cradle & Interstage Separation Ring
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase, L.baseH * 0.72],
        [L.rBase * 0.92, L.baseH], [0, L.baseH]
    ], 16);
    const plinthMesh = markNamedPart(makeMesh('fairing_cradle_plinth', plinthGeo, matBase));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.28 * S, 0.025 * S, 2, 2.5));
    const boltGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.028 * S], [0.022 * S, 0.04 * S], [0, 0.04 * S]], 8);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const fx = Math.cos(ang) * (L.rBase * 0.88);
        const fz = Math.sin(ang) * (L.rBase * 0.88);
        const foot = makeMesh(`fairing_holddown_foot_${i + 1}`, footGeo, matFrame);
        foot.position.set(fx, 0.08 * S, fz);
        foot.rotation.y = -ang;
        animGroup.add(foot);
        const bolt = makeMesh(`fairing_holddown_bolt_${i + 1}`, boltGeo, matMetal);
        bolt.position.set(Math.cos(ang) * (L.rBase * 0.93), 0.155 * S, Math.sin(ang) * (L.rBase * 0.93));
        animGroup.add(bolt);
    }
    footGeo.dispose();
    boltGeo.dispose();

    const interstageGeo = makeLatheProfile([
        [0, L.baseH - 0.015 * S],
        [L.rOuter + 0.06 * S, L.baseH - 0.015 * S],
        [L.rOuter + 0.06 * S, L.baseH + 0.08 * S],
        [L.rOuter + 0.015 * S, L.baseH + 0.12 * S],
        [L.rOuter + 0.015 * S, L.hingeY - 0.05 * S],
        [L.rOuter + 0.045 * S, L.hingeY - 0.02 * S],
        [L.rOuter + 0.045 * S, L.hingeY + 0.01 * S],
        [L.rPafBot + 0.04 * S, L.hingeY + 0.01 * S],
        [0, L.hingeY + 0.01 * S]
    ], 24);
    const interstageMesh = markNamedPart(makeMesh('fairing_interstage_ring', interstageGeo, matFrame));
    animGroup.add(interstageMesh);
    interstageGeo.dispose();

    // Umbilical Pipe Flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0.065 * S, 0], [0.135 * S, 0], [0.135 * S, 0.038 * S],
        [0.102 * S, 0.038 * S], [0.102 * S, 0.16 * S], [0.065 * S, 0.16 * S]
    ], 14);
    const portY = L.baseH + L.interstageH * 0.50;
    for (const sgn of [-1, 1]) {
        const portMesh = makeMesh(`fairing_umbilical_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rOuter - 0.01 * S), portY, 0);
        animGroup.add(portMesh);
    }
    flangeGeo.dispose();

    // Asymmetric Ground Telemetry Console & Umbilical Conduit (Hero Asymmetry)
    const consoleHost = markNamedPart(makeMesh(
        'fairing_telemetry_console',
        bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.34 * S, 0.22 * S, 0.028 * S, 2, 2.5)),
        matFrame
    ));
    consoleHost.position.set(-0.56 * S, L.baseH + 0.16 * S, 0.64 * S);
    consoleHost.rotation.y = -0.34;
    animGroup.add(consoleHost);

    const gaugeRimGeo = new THREE.TorusGeometry(0.092 * S, 0.012 * S, 8, 16);
    const gaugeRim = makeMesh('fairing_gauge_bezel', gaugeRimGeo, matMetal);
    gaugeRim.position.set(0, 0.03 * S, 0.112 * S);
    consoleHost.add(gaugeRim);
    gaugeRimGeo.dispose();

    mountSurfaceDecal('fairing_pressure_gauge_face', consoleHost, matGaugeDecal, [0.165 * S, 0.165 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0.03 * S], surfaceOffset: 0.005 * S, parent: consoleHost
    });

    const beaconBase = makeMesh('fairing_beacon_pedestal', makeLatheProfile([[0.05 * S, 0], [0.05 * S, 0.032 * S], [0.036 * S, 0.048 * S], [0, 0.048 * S]], 10), matMetal);
    beaconBase.position.set(0.08 * S, 0.165 * S, 0);
    const beaconDome = makeMesh('fairing_status_beacon', new THREE.SphereGeometry(0.042 * S, 10, 8), matGlow, false);
    beaconDome.position.set(0.08 * S, 0.225 * S, 0);
    consoleHost.add(beaconBase, beaconDome);

    const conduitGeo = makeTaperedTube([
        [-0.64 * S, L.baseH + 0.18 * S, 0.54 * S],
        [-0.78 * S, L.baseH + 0.20 * S, 0.34 * S],
        [-0.82 * S, portY, 0.16 * S],
        [-0.74 * S, portY, 0.02 * S]
    ], 0.024 * S, 12, 8);
    animGroup.add(makeMesh('fairing_umbilical_conduit', conduitGeo, matNose));
    conduitGeo.dispose();

    // 2. Payload Attach Fitting (PAF) Cone & Rotary Spin-Table (rotor_pivot)
    const pafGeo = makeLatheProfile([
        [0, L.hingeY - 0.02 * S],
        [L.rPafBot, L.hingeY - 0.02 * S],
        [L.rPafBot, L.hingeY + 0.05 * S],
        [L.rPafTop + 0.02 * S, L.pafTopY - 0.04 * S],
        [L.rPafTop + 0.02 * S, L.pafTopY],
        [0, L.pafTopY]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('fairing_paf_cone', pafGeo, matFrame)));
    pafGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.pafTopY, 0], {
        role: 'payload_spintable', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const clampRingGeo = makeLatheProfile([
        [0, -0.015 * S], [L.rRotor, -0.015 * S], [L.rRotor + 0.025 * S, 0.025 * S],
        [L.rRotor, 0.075 * S], [0, 0.075 * S]
    ], 20);
    rotorPivot.add(markNamedPart(makeMesh('fairing_clampband_ring', clampRingGeo, matRotor)));
    clampRingGeo.dispose();

    const lugGeo = makeRoundedBox(0.055 * S, 0.05 * S, 0.06 * S, 0.01 * S, 1, 2.5);
    for (let k = 0; k < 6; k++) {
        const a = (k / 6) * Math.PI * 2;
        const lug = makeMesh(`fairing_clamp_lug_${k + 1}`, lugGeo, matFoil);
        lug.position.set(Math.cos(a) * L.rRotor, 0.03 * S, Math.sin(a) * L.rRotor);
        lug.rotation.y = -a;
        rotorPivot.add(lug);
    }
    lugGeo.dispose();

    // Optional Internal Orbital Satellite Payload (structure knob)
    if (L.hasPayloadCore) {
        const satBusH = clamp(L.fairingH * 0.34, 0.62 * S, 0.96 * S, 0.78 * S);
        const satBusW = 0.42 * S;
        const satBusGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(satBusW, satBusH, satBusW, 0.04 * S, 1, 2.4)));
        const satBus = markNamedPart(makeMesh('fairing_sat_bus', satBusGeo, matFoil));
        satBus.position.set(0, 0.06 * S + satBusH * 0.5, 0);
        rotorPivot.add(satBus);

        const capGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.19 * S, 0.06 * S], [0, 0.06 * S]], 12);
        const satCap = makeMesh('fairing_sat_deck', capGeo, matRotor);
        satCap.position.set(0, 0.05 * S + satBusH, 0);
        rotorPivot.add(satCap);
        capGeo.dispose();

        // Stowed Dual Solar Array Wings
        const wingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, satBusH * 0.84, 0.32 * S, 0.008 * S, 1, 2.6));
        for (const sgn of [-1, 1]) {
            const wing = makeMesh(`fairing_sat_solar_${sgn > 0 ? 'l' : 'r'}`, wingGeo, matSolar);
            wing.position.set(sgn * (satBusW * 0.5 + 0.042 * S), 0.06 * S + satBusH * 0.5, 0);
            rotorPivot.add(wing);
            const hinge = makeStrutBetween(
                `fairing_sat_wing_hinge_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * (satBusW * 0.46), 0.06 * S + satBusH * 0.5, 0],
                [sgn * (satBusW * 0.5 + 0.042 * S), 0.06 * S + satBusH * 0.5, 0],
                0.018 * S, matRotor, { embed: 0.01 * S, parent: rotorPivot }
            );
            void hinge;
        }
        wingGeo.dispose();

        // High-Gain Parabolic Dish & Star Tracker Beacon
        const dishY = 0.06 * S + satBusH + 0.18 * S;
        const dishGeo = makeLatheProfile([
            [0, 0], [0.05 * S, 0.005 * S], [0.14 * S, 0.035 * S],
            [0.21 * S, 0.095 * S], [0.22 * S, 0.09 * S], [0.13 * S, 0.022 * S], [0, -0.015 * S]
        ], 16);
        const satDish = markNamedPart(makeMesh('fairing_sat_dish', dishGeo, matRotor));
        satDish.position.set(0, dishY, 0.04 * S);
        satDish.rotation.x = 0.28;
        rotorPivot.add(satDish);
        dishGeo.dispose();

        makeStrutBetween('fairing_sat_dish_mast', [0, 0.05 * S + satBusH, 0], [0, dishY, 0.04 * S], 0.024 * S, matFrame, { embed: 0.015 * S, parent: rotorPivot });

        const feedHorn = makeMesh('fairing_sat_feed_beacon', new THREE.SphereGeometry(0.034 * S, 10, 8), matGlow, false);
        feedHorn.position.set(0, dishY + 0.11 * S, 0.07 * S);
        rotorPivot.add(feedHorn);
    }

    // 3. Bi-Valve Ogive Clamshell Halves (fairing_l_pivot / fairing_r_pivot)
    const buildHalfProfile = (rOutFrac, rInFrac, seamGapFrac, arcSegs) => {
        const pts = [];
        for (let i = 0; i <= arcSegs; i++) {
            const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
            pts.push([Math.max(seamGapFrac, Math.cos(a) * rOutFrac), Math.sin(a) * rOutFrac]);
        }
        for (let i = arcSegs; i >= 0; i--) {
            const a = -Math.PI * 0.5 + (i / arcSegs) * Math.PI;
            pts.push([Math.max(seamGapFrac, Math.cos(a) * rInFrac), Math.sin(a) * rInFrac]);
        }
        return pts;
    };

    const ogiveRadius = (t) => {
        if (t <= 0.44) return 1.0;
        const u = (t - 0.44) / 0.56;
        return Math.max(0.065, Math.pow(Math.cos(u * Math.PI * 0.48), 0.78));
    };

    const shellProfile = buildHalfProfile(1.0, 1.0 - (L.wallThick / L.rOuter), 0.008, 12);
    const shellSteps = [0.0, 0.18, 0.44, 0.56, 0.68, 0.79, 0.88, 0.94, 0.985, 1.0];
    const shellPath = shellSteps.map((t) => [0, t * L.fairingH, 0]);
    const shellStations = shellSteps.map((t) => {
        const rf = ogiveRadius(t) * L.rOuter;
        return { t, profile: shellProfile, scaleX: rf, scaleY: rf };
    });
    const halfShellGeo = makeLoftSurface(shellPath, shellStations, {
        tubularSeg: 18, radialSeg: shellProfile.length, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });

    const linerProfile = buildHalfProfile(1.0 - (L.wallThick / L.rOuter) - 0.006, 1.0 - (L.wallThick / L.rOuter) - 0.048, 0.035, 10);
    const linerSteps = [0.05, 0.25, 0.44, 0.62, 0.76];
    const linerPath = linerSteps.map((t) => [0, t * L.fairingH, 0]);
    const linerStations = linerSteps.map((t) => {
        const rf = ogiveRadius(t) * L.rOuter;
        return { t, profile: linerProfile, scaleX: rf, scaleY: rf };
    });
    const halfLinerGeo = makeLoftSurface(linerPath, linerStations, {
        tubularSeg: 10, radialSeg: linerProfile.length, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });

    const noseCapSteps = [0.89, 0.94, 0.985, 1.0];
    const noseCapPath = noseCapSteps.map((t) => [0, t * L.fairingH, 0]);
    const noseCapStations = noseCapSteps.map((t) => {
        const rf = ogiveRadius(t) * (L.rOuter + 0.008 * S);
        return { t: (t - 0.89) / 0.11, profile: shellProfile, scaleX: rf, scaleY: rf };
    });
    const noseCapGeo = makeLoftSurface(noseCapPath, noseCapStations, {
        tubularSeg: 6, radialSeg: shellProfile.length, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.11 * S, 0.075 * S, 0.012 * S, 1, 2.5));
    const ventGeo = makeRecessedPanel(0.05 * S, 0.22 * S, 0.18 * S, 0.025 * S, 0.022 * S, 0.008 * S, { upAxis: '+x' });
    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.18 * S, 0.11 * S, 0.022 * S, 2, 2.4));
    const plateGeo = makeRoundedBox(0.022 * S, 0.26 * S, 0.48 * S, 0.006 * S, 1, 2.5);
    const hingeLugGeo = makeRoundedBox(0.11 * S, 0.11 * S, 0.16 * S, 0.018 * S, 1, 2.5);

    const fairingOffsets = [];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pivot = markNamedPart(mountPivotAtLocal(`fairing_${side}_pivot`, animGroup, [sgn * L.rOuter, L.hingeY, 0], {
            role: 'clamshell_hinge', order: 'XYZ', axes: ['z'],
            limitsDeg: side === 'l' ? { z: [-55, 0] } : { z: [0, 55] }
        }));
        const offset = makeOffsetGroup(pivot, `fairing_${side}_offset`, { rot: [0, 0, -sgn * L.openRad] });
        fairingOffsets.push({ side, sgn, pivot, offset });

        const shell = markNamedPart(makeMesh(`fairing_shell_${side}`, halfShellGeo, matShell));
        shell.position.set(-sgn * L.rOuter, 0, 0);
        if (side === 'r') shell.rotation.y = Math.PI;
        offset.add(shell);

        const liner = makeMesh(`fairing_acoustic_liner_${side}`, halfLinerGeo, matLiner);
        liner.position.set(-sgn * L.rOuter, 0, 0);
        if (side === 'r') liner.rotation.y = Math.PI;
        offset.add(liner);

        const noseCap = makeMesh(`fairing_nose_cap_${side}`, noseCapGeo, matNose);
        noseCap.position.set(-sgn * L.rOuter, 0, 0);
        if (side === 'r') noseCap.rotation.y = Math.PI;
        offset.add(noseCap);

        // Hinge Knuckle Bracket
        const hLug = makeMesh(`fairing_hinge_knuckle_${side}`, hingeLugGeo, matFrame);
        hLug.position.set(sgn * 0.01 * S, 0.01 * S, 0);
        offset.add(hLug);

        // Front (+Z) & Back (-Z) Separation Seam Latches
        const latchHeights = [0.14, 0.34, 0.56];
        for (let idx = 0; idx < latchHeights.length; idx++) {
            const ly = latchHeights[idx] * L.fairingH;
            const rAtY = ogiveRadius(latchHeights[idx]) * L.rOuter;
            for (const sz of [-1, 1]) {
                const latch = makeMesh(`fairing_latch_${side}_${sz > 0 ? 'f' : 'b'}_${idx + 1}`, latchGeo, matMetal);
                latch.position.set(-sgn * (L.rOuter - 0.036 * S), ly, sz * (rAtY - 0.008 * S));
                offset.add(latch);
            }
        }

        // Recessed Pressure Equalization Vent Louver on Outer Barrel
        const vent = makeMesh(`fairing_vent_panel_${side}`, ventGeo, matFrame);
        vent.position.set(sgn * 0.008 * S, L.fairingH * 0.36, 0);
        if (side === 'r') vent.rotation.y = Math.PI;
        offset.add(vent);

        // Cold-Gas Recovery Thruster Pod on Upper Shoulder
        const podT = 0.62;
        const rPod = ogiveRadius(podT) * L.rOuter;
        const pod = makeMesh(`fairing_rcs_pod_${side}`, podGeo, matNose);
        pod.position.set(-sgn * (L.rOuter - rPod - 0.012 * S), podT * L.fairingH, 0);
        pod.rotation.z = sgn * 0.24;
        offset.add(pod);

        // Exterior Mission & Hazard Nameplates with Decals
        const plate = makeMesh(`fairing_emblem_plate_${side}`, plateGeo, matFrame);
        plate.position.set(sgn * 0.004 * S, L.fairingH * 0.20, 0);
        offset.add(plate);
        mountSurfaceDecal(
            `fairing_decal_${side}`,
            plate,
            side === 'l' ? matMissionDecal : matHazardDecal,
            [0.44 * S, 0.22 * S],
            { face: side === 'l' ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: offset }
        );

        // Coupled Hydraulic Separation Pusher Piston (look_at_pair)
        const baseClevis = makeMesh(`fairing_piston_clevis_${side}`, lugGeo, matFrame);
        baseClevis.position.set(sgn * (L.rOuter + 0.13 * S), L.baseH + 0.12 * S, 0);
        animGroup.add(baseClevis);
        buildTelescopingPiston(
            `fairing_piston_${side}`,
            animGroup,
            [sgn * (L.rOuter + 0.13 * S), L.baseH + 0.14 * S, 0],
            offset,
            [sgn * 0.032 * S, 0.34 * S, 0],
            [0.034 * S, 0.020 * S],
            { cylinder: matFrame, rod: matMetal },
            { embed: 0.014 * S, maxStrokeRatio: 1.85 }
        );
    }

    halfShellGeo.dispose();
    halfLinerGeo.dispose();
    noseCapGeo.dispose();
    latchGeo.dispose();
    ventGeo.dispose();
    podGeo.dispose();
    plateGeo.dispose();
    hingeLugGeo.dispose();

    // 4. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rOuter + 0.15 * S), portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [(L.rOuter + 0.15 * S), portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', rotorPivot, [0, 0.08 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinthMesh, interstageMesh], { name: 'col_fairing_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    for (const item of fairingOffsets) {
        addCollider({
            name: `col_fairing_half_${item.side}`,
            type: 'box',
            parentNode: item.offset,
            center: [-item.sgn * (L.rOuter * 0.48), L.fairingH * 0.48, 0],
            halfExtents: [L.rOuter * 0.50, L.fairingH * 0.48, L.rOuter * 0.92],
            layer: 'mechanism'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}