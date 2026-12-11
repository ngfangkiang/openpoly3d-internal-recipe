// Asset: rocket_capsule_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism

export const meta = {
    id: 'rocket_capsule_pod',
    name: 'Rocket Capsule Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'crew_hatch', 'space_capsule'],
    sceneTags: ['rocket', 'capsule', 'pod', 'spacecraft', 'space', 'scifi', 'orbital', 'reentry'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'vanguard_orange', 'deep_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capsuleHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        thrusterPods: { type: 'number', group: 'structure', default: 4, min: 2, max: 4, step: 2 },
        hasCommsArray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital White Hero',
            values: { colorway: 'orbital_white', accentColor: '', capsuleHeight: 1.0, thrusterPods: 4, hasCommsArray: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Escape Pod',
            values: { colorway: 'vanguard_orange', accentColor: '', capsuleHeight: 0.85, thrusterPods: 2, hasCommsArray: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deep-Space Command Pod',
            values: { colorway: 'deep_cobalt', accentColor: '', capsuleHeight: 1.15, thrusterPods: 4, hasCommsArray: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Orbital Beacon',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', capsuleHeight: 1.05, thrusterPods: 4, hasCommsArray: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vanguard Recon Pod',
            values: { colorway: 'vanguard_orange', accentColor: '#FF9E2C', capsuleHeight: 0.95, thrusterPods: 2, hasCommsArray: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['orbital_launch_gantry', 'lunar_rover_buggy', 'modular_airlock_corridor', 'satellite_relay_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, sat, strictLayout,
        makeGroup, makeOffsetGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'vanguard_orange', 'deep_cobalt'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capsuleHeight = clamp(options.capsuleHeight, 0.85, 1.18, 1.0);
    const thrusterPods = clampInt(options.thrusterPods, 2, 4, 4);
    const hasCommsArray = options.hasCommsArray !== undefined ? Boolean(options.hasCommsArray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, capsuleHeight, thrusterPods, hasCommsArray, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#EDF2F7', trim: '#3A4352', shield: '#282D36', metal: '#C4CFD9', brass: '#D4A24C', stripe: '#D94B38', glow: '#00E5FF', cabin: '#FFAE42' },
        vanguard_orange: { hull: '#E0682E', trim: '#2E3642', shield: '#242830', metal: '#B8C4D0', brass: '#E2B45A', stripe: '#F4F7FA', glow: '#FF9E2C', cabin: '#FFD078' },
        deep_cobalt: { hull: '#2B5B9E', trim: '#262E3B', shield: '#22262E', metal: '#CFD8E2', brass: '#D4A24C', stripe: '#F0A830', glow: '#38E8FF', cabin: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hullHVal = 1.48 * S * capsuleHeight;
    const shieldTopYVal = 0.46 * S;
    const topShoulderYVal = shieldTopYVal + hullHVal;
    const dockCollarHVal = 0.34 * S;
    const dockTopYVal = topShoulderYVal + dockCollarHVal;
    const rBaseVal = 0.98 * S;
    const rTopVal = 0.48 * S;

    const L = strictLayout({
        S,
        H: capsuleHeight,
        rBase: rBaseVal,
        rTop: rTopVal,
        rDockCollar: 0.42 * S,
        rDockRing: 0.44 * S,
        rPorthole: 0.135 * S,
        rDish: 0.17 * S,
        rTank: 0.085 * S,
        shieldBotY: 0.24 * S,
        shieldTopY: shieldTopYVal,
        hullH: hullHVal,
        topShoulderY: topShoulderYVal,
        dockCollarH: dockCollarHVal,
        dockTopY: dockTopYVal,
        dockRingY: dockTopYVal + 0.03 * S,
        coneTilt: Math.atan2(rBaseVal - rTopVal, hullHVal),
        padH: 0.07 * S,
        rFoot: rBaseVal + 0.24 * S,
        hatchY: shieldTopYVal + hullHVal * 0.40,
        plaqueY: shieldTopYVal + hullHVal * 0.78,
        umbilicalY: shieldTopYVal + hullHVal * 0.44,
        commsY: topShoulderYVal - 0.14 * S,
        thrusterY: shieldTopYVal + hullHVal * 0.36
    });

    const evalHullRadiusAtY = (y) => {
        const t = sat((y - L.shieldTopY) / L.hullH);
        return L.rBase + (L.rTop - L.rBase) * t;
    };

    const matHull = makeMat('mat_pod_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.38, metalness: 0.08, hdrClearcoat: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matShield = makeMat('mat_pod_heatshield', 'stone_mineral', {
        color: pal.shield, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_pod_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matStripe = makeMat('mat_pod_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.44, metalness: 0.06
    });
    const matDockRing = makeMat('mat_pod_dock_ring', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matRotor = makeMat('mat_pod_comms_rotor', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.56, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pod_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matCabinGlow = makeMat('mat_pod_cabin_glow', 'emissive_core', {
        color: pal.cabin, roughness: 0.18, metalness: 0.05,
        emissive: pal.cabin, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: pal.cabin, dayEmissiveIntensity: 0.25,
        nightEmissive: pal.cabin, nightEmissiveIntensity: 1.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
        if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
        if (matByName.mat_pod_heatshield) matByName.mat_pod_heatshield.color.set(p.shield);
        if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
        if (matByName.mat_pod_dock_ring) matByName.mat_pod_dock_ring.color.set(p.metal);
        if (matByName.mat_pod_brass) matByName.mat_pod_brass.color.set(p.brass);
        if (matByName.mat_pod_comms_rotor) matByName.mat_pod_comms_rotor.color.set(p.brass);
        if (matByName.mat_pod_stripe) matByName.mat_pod_stripe.color.set(p.stripe);
        if (matByName.mat_pod_beacon) {
            matByName.mat_pod_beacon.color.set(g);
            setDayEmissive(matByName.mat_pod_beacon, g, 0.30);
            setNightEmissive(matByName.mat_pod_beacon, g, 1.65);
        }
        if (matByName.mat_pod_cabin_glow) {
            matByName.mat_pod_cabin_glow.color.set(p.cabin);
            setDayEmissive(matByName.mat_pod_cabin_glow, p.cabin, 0.25);
            setNightEmissive(matByName.mat_pod_cabin_glow, p.cabin, 1.35);
        }
    });

    // 1. Primary Mass: Ablative Heat Shield, Pressurized Conical Hull & Docking Collar
    const shieldProfile = [
        [0, L.shieldBotY],
        [0.42 * S, L.shieldBotY + 0.03 * S],
        [0.82 * S, L.shieldBotY + 0.10 * S],
        [L.rBase + 0.035 * S, L.shieldTopY - 0.04 * S],
        [L.rBase + 0.035 * S, L.shieldTopY + 0.015 * S],
        [L.rBase - 0.04 * S, L.shieldTopY + 0.025 * S],
        [0, L.shieldTopY + 0.025 * S]
    ];
    const heatShield = markNamedPart(makeMesh('pod_heat_shield', makeLatheProfile(shieldProfile, 28, null, 38), matShield));
    animGroup.add(heatShield);

    const hullProfile = [
        [0, L.shieldTopY - 0.01 * S],
        [L.rBase, L.shieldTopY - 0.01 * S],
        [L.rBase * 0.99, L.shieldTopY + 0.09 * S],
        [evalHullRadiusAtY(L.shieldTopY + L.hullH * 0.35), L.shieldTopY + L.hullH * 0.35],
        [evalHullRadiusAtY(L.shieldTopY + L.hullH * 0.72), L.shieldTopY + L.hullH * 0.72],
        [L.rTop + 0.035 * S, L.topShoulderY - 0.06 * S],
        [L.rTop, L.topShoulderY],
        [0, L.topShoulderY]
    ];
    const pressureHull = markNamedPart(makeMesh('pod_pressure_hull', makeLatheProfile(hullProfile, 28, null, 42), matHull));
    animGroup.add(pressureHull);

    // Mid-hull equatorial accent band (stepped +10mm proud of hull cone)
    const bandY0 = L.shieldTopY + L.hullH * 0.14;
    const bandY1 = L.shieldTopY + L.hullH * 0.22;
    const bandProfile = [
        [0, bandY0],
        [evalHullRadiusAtY(bandY0) + 0.012 * S, bandY0],
        [evalHullRadiusAtY(bandY1) + 0.012 * S, bandY1],
        [0, bandY1]
    ];
    animGroup.add(makeMesh('pod_equator_stripe', makeLatheProfile(bandProfile, 28, null, 35), matStripe));

    // Upper parachute & docking collar
    const collarProfile = [
        [0, L.topShoulderY - 0.03 * S],
        [L.rTop + 0.015 * S, L.topShoulderY - 0.03 * S],
        [L.rDockCollar + 0.04 * S, L.topShoulderY + 0.04 * S],
        [L.rDockCollar, L.topShoulderY + 0.10 * S],
        [L.rDockCollar, L.dockTopY - 0.04 * S],
        [L.rDockCollar + 0.025 * S, L.dockTopY - 0.02 * S],
        [L.rDockCollar + 0.025 * S, L.dockTopY],
        [0, L.dockTopY]
    ];
    const dockingCollar = markNamedPart(makeMesh('pod_docking_collar', makeLatheProfile(collarProfile, 24, null, 36), matTrim));
    animGroup.add(dockingCollar);

    // Top docking hatch lid & alignment LED ring
    const topLidGeo = makeLatheProfile([[0, 0], [0.27 * S, 0], [0.29 * S, 0.035 * S], [0.24 * S, 0.055 * S], [0, 0.055 * S]], 20, null, 32);
    const topLid = makeMesh('pod_top_dock_hatch', topLidGeo, matMetal);
    topLid.position.set(0, L.dockTopY - 0.005 * S, 0);
    animGroup.add(topLid);
    topLidGeo.dispose();

    const ledRingGeo = new THREE.TorusGeometry(0.32 * S, 0.016 * S, 8, 24);
    ledRingGeo.rotateX(Math.PI * 0.5);
    const ledRing = makeMesh('pod_dock_led_ring', ledRingGeo, matGlow, false);
    ledRing.position.set(0, L.dockTopY + 0.015 * S, 0);
    animGroup.add(ledRing);
    ledRingGeo.dispose();

    // 2. Mandatory Rotary Mechanism: Spinning Orbital Docking Capture Ring (ring_outer_pivot)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.dockRingY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const captureRingGeo = new THREE.TorusGeometry(L.rDockRing - 0.03 * S, 0.028 * S, 10, 28);
    captureRingGeo.rotateX(Math.PI * 0.5);
    ringPivot.add(markNamedPart(makeMesh('pod_capture_ring', captureRingGeo, matDockRing)));
    captureRingGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.085 * S, 0.012 * S, 2, 2.5));
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const latch = makeMesh(`pod_dock_latch_${i + 1}`, latchGeo, matDockRing);
        latch.position.set(Math.sin(ang) * (L.rDockRing - 0.03 * S), 0.03 * S, Math.cos(ang) * (L.rDockRing - 0.03 * S));
        latch.rotation.y = ang;
        ringPivot.add(latch);
    }
    latchGeo.dispose();

    // 3. Heat-Shield Thermal Tile Retention Lugs (8 radial lugs around skirt)
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.09 * S, 0.014 * S, 2, 2.5));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const lug = makeMesh(`pod_shield_lug_${i + 1}`, lugGeo, matTrim);
        lug.position.set(Math.sin(ang) * (L.rBase + 0.02 * S), L.shieldTopY - 0.005 * S, Math.cos(ang) * (L.rBase + 0.02 * S));
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 4. Four Triangulated Landing Legs & Grounded Footpads
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.padH, 0.28 * S, 0.024 * S, 2, 2.4));
    const clevisGeo = makeRoundedBox(0.14 * S, 0.12 * S, 0.14 * S, 0.016 * S, 2, 2.5);
    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let i = 0; i < 4; i++) {
        const ang = legAngles[i];
        const sx = Math.sin(ang);
        const sz = Math.cos(ang);
        const padX = sx * L.rFoot;
        const padZ = sz * L.rFoot;

        const pad = makeMesh(`pod_landing_pad_${i + 1}`, padGeo, matTrim);
        pad.position.set(padX, L.padH * 0.5, padZ);
        pad.rotation.y = ang;
        animGroup.add(pad);

        const clevisY = L.shieldTopY + 0.24 * S;
        const rClevis = evalHullRadiusAtY(clevisY) - 0.02 * S;
        const pTop = [sx * rClevis, clevisY, sz * rClevis];
        const pBot = [padX, L.padH * 0.72, padZ];

        const clevis = makeMesh(`pod_leg_clevis_${i + 1}`, clevisGeo, matMetal);
        clevis.position.set(pTop[0], pTop[1], pTop[2]);
        clevis.rotation.y = ang;
        animGroup.add(clevis);

        animGroup.add(makeStrutBetween(`pod_leg_strut_${i + 1}`, pTop, pBot, [0.044 * S, 0.036 * S], matMetal, { embed: 0.025 * S, radialSeg: 10 }));

        const knuckle = [
            pTop[0] + (pBot[0] - pTop[0]) * 0.62,
            pTop[1] + (pBot[1] - pTop[1]) * 0.62,
            pTop[2] + (pBot[2] - pTop[2]) * 0.62
        ];
        for (const sideSgn of [-1, 1]) {
            const braceAng = ang + sideSgn * 0.24;
            const pHull = [Math.sin(braceAng) * (L.rBase - 0.03 * S), L.shieldTopY - 0.03 * S, Math.cos(braceAng) * (L.rBase - 0.03 * S)];
            animGroup.add(makeStrutBetween(`pod_leg_brace_${i + 1}_${sideSgn > 0 ? 'l' : 'r'}`, pHull, knuckle, [0.022 * S, 0.020 * S], matTrim, { embed: 0.02 * S, radialSeg: 8 }));
        }
    }
    padGeo.dispose();
    clevisGeo.dispose();

    // 5. Front (+Z) Recessed Crew Access Hatch, Articulated Hatch Pivot & Porthole Viewport
    const rAtHatch = evalHullRadiusAtY(L.hatchY);
    const hatchFrameGroup = makeGroup('pod_hatch_frame_grp');
    hatchFrameGroup.position.set(0, L.hatchY, rAtHatch - 0.055 * S);
    hatchFrameGroup.rotation.x = -L.coneTilt;
    animGroup.add(hatchFrameGroup);

    const hatchFrameGeo = makeRecessedPanel(0.56 * S, 0.66 * S * L.H, 0.20 * S, 0.065 * S, 0.11 * S, 0.016 * S, { upAxis: '+z' });
    const hatchFrameMesh = markNamedPart(makeMesh('pod_hatch_frame', hatchFrameGeo, matTrim));
    hatchFrameMesh.userData.aoOccluder = false;
    hatchFrameGroup.add(hatchFrameMesh);

    const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', hatchFrameGroup, [0.22 * S, 0, 0.095 * S], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 85] }
    }));
    const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_door_offset', { rot: [0, 0, 0], pos: [-0.22 * S, 0, 0.018 * S] });

    const hatchDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.52 * S * L.H, 0.055 * S, 0.018 * S, 2, 2.4));
    hatchOffset.add(markNamedPart(makeMesh('pod_crew_hatch_door', hatchDoorGeo, matHull)));

    // Circular porthole bezel + warm cabin interior + glossy curved dome glass
    const bezelGeo = new THREE.TorusGeometry(L.rPorthole, 0.026 * S, 10, 24);
    const bezelMesh = makeMesh('pod_porthole_bezel', bezelGeo, matMetal);
    bezelMesh.position.set(0, 0.06 * S * L.H, 0.032 * S);
    hatchOffset.add(bezelMesh);
    bezelGeo.dispose();

    const cabinBackGeo = new THREE.CylinderGeometry(L.rPorthole * 0.92, L.rPorthole * 0.92, 0.02 * S, 20);
    cabinBackGeo.rotateX(Math.PI * 0.5);
    const cabinBack = makeMesh('pod_porthole_cabin_glow', cabinBackGeo, matCabinGlow, false);
    cabinBack.position.set(0, 0.06 * S * L.H, 0.022 * S);
    hatchOffset.add(cabinBack);
    cabinBackGeo.dispose();

    const glassDomeGeo = new THREE.SphereGeometry(L.rPorthole * 0.94, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.42);
    glassDomeGeo.rotateX(Math.PI * 0.5);
    const glassDome = makeMesh('pod_porthole_glass', glassDomeGeo, matGlass, false);
    glassDome.position.set(0, 0.06 * S * L.H, 0.012 * S);
    hatchOffset.add(glassDome);
    glassDomeGeo.dispose();

    // Chunky EVA hatch grab handle
    const handlePts = [
        [-0.14 * S, -0.17 * S * L.H, 0.02 * S],
        [-0.14 * S, -0.17 * S * L.H, 0.065 * S],
        [0.02 * S, -0.17 * S * L.H, 0.065 * S],
        [0.02 * S, -0.17 * S * L.H, 0.02 * S]
    ];
    hatchOffset.add(makeMesh('pod_hatch_handle', makeTaperedTube(handlePts, 0.015 * S, 12, 8), matBrass));

    // Hatch status indicator LED
    const statusLed = makeMesh('pod_hatch_status_led', new THREE.SphereGeometry(0.022 * S, 10, 8), matGlow, false);
    statusLed.position.set(0.14 * S, -0.17 * S * L.H, 0.034 * S);
    hatchOffset.add(statusLed);

    // 6. Upper Front (+Z) Mission Plaque & 512px Livery Decal
    const rAtPlaque = evalHullRadiusAtY(L.plaqueY);
    const plaqueGroup = makeGroup('pod_mission_plaque_grp');
    const plaqueMesh = makeMesh('pod_mission_plaque', bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.21 * S, 0.06 * S, 0.012 * S, 2, 2.5)), matTrim);
    plaqueGroup.add(plaqueMesh);

    const matMissionDecal = makeCanvasDecal('mat_pod_mission_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(28, 30, 18, h - 60);
        ctx2d.fillStyle = '#EDF2F7';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ORION-07', 66, h * 0.42, w - 160);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px monospace';
        ctx2d.fillText('ORBITAL CREW POD', 66, h * 0.72, w - 160);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.arc(w - 72, h * 0.5, 34, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 224, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('pod_mission_decal', plaqueMesh, matMissionDecal, [0.44 * S, 0.17 * S], {
        face: '+z', surfaceOffset: 0.005 * S, parent: plaqueGroup
    });
    plaqueGroup.position.set(0, L.plaqueY, rAtPlaque - 0.012 * S);
    plaqueGroup.rotation.x = -L.coneTilt;
    animGroup.add(plaqueGroup);

    // 7. Back (-Z) Umbilical Service Bay, Flanged Port & Thermal Radiator Fins (Back-3/4 Polish)
    const rAtUmbilical = evalHullRadiusAtY(L.umbilicalY);
    const umbilicalGrp = makeGroup('pod_umbilical_grp');
    umbilicalGrp.position.set(0, L.umbilicalY, -(rAtUmbilical - 0.05 * S));
    umbilicalGrp.rotation.set(L.coneTilt, Math.PI, 0);
    animGroup.add(umbilicalGrp);

    const umbilicalBayGeo = makeRecessedPanel(0.48 * S, 0.54 * S * L.H, 0.18 * S, 0.055 * S, 0.09 * S, 0.014 * S, { upAxis: '+z' });
    const umbilicalBay = markNamedPart(makeMesh('pod_umbilical_bay', umbilicalBayGeo, matTrim));
    umbilicalBay.userData.aoOccluder = false;
    umbilicalGrp.add(umbilicalBay);

    const flangeGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.03 * S], [0.08 * S, 0.03 * S], [0.08 * S, 0.11 * S], [0, 0.11 * S]], 14);
    flangeGeo.rotateX(Math.PI * 0.5);
    const umbilicalPort = makeMesh('pod_umbilical_port', flangeGeo, matMetal);
    umbilicalPort.position.set(0, -0.04 * S * L.H, 0.02 * S);
    umbilicalGrp.add(umbilicalPort);
    flangeGeo.dispose();

    const radFinGeo = makeRoundedBox(0.34 * S, 0.024 * S, 0.065 * S, 0.006 * S, 1, 2.5);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`pod_radiator_fin_${f + 1}`, radFinGeo, matMetal);
        fin.position.set(0, 0.10 * S * L.H + f * 0.042 * S, 0.045 * S);
        umbilicalGrp.add(fin);
    }
    radFinGeo.dispose();

    // 8. RCS Thruster Pods (2 or 4 via structure knob) + Indexed vfx_thruster Sockets
    const thrusterAngles = thrusterPods >= 4
        ? [Math.PI * 0.5, -Math.PI * 0.5, Math.PI * 0.78, -Math.PI * 0.78]
        : [Math.PI * 0.5, -Math.PI * 0.5];
    const rAtThruster = evalHullRadiusAtY(L.thrusterY);
    const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.30 * S, 0.22 * S, 0.028 * S, 2, 2.4, 0.84));
    const nozzleGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.036 * S, -0.04 * S], [0.068 * S, -0.14 * S], [0.056 * S, -0.14 * S], [0, -0.06 * S]
    ], 14, null, 34);
    const nozzleGlowGeo = new THREE.TorusGeometry(0.046 * S, 0.010 * S, 8, 14);
    nozzleGlowGeo.rotateX(Math.PI * 0.5);

    for (let i = 0; i < thrusterAngles.length; i++) {
        const ang = thrusterAngles[i];
        const podGrp = makeGroup(`pod_rcs_pod_${i + 1}`);
        podGrp.position.set(Math.sin(ang) * (rAtThruster + 0.04 * S), L.thrusterY, Math.cos(ang) * (rAtThruster + 0.04 * S));
        podGrp.rotation.y = ang;
        animGroup.add(podGrp);

        podGrp.add(markNamedPart(makeMesh(`pod_rcs_housing_${i + 1}`, podHousingGeo, matTrim)));

        const nozzle = makeMesh(`pod_rcs_nozzle_${i + 1}`, nozzleGeo, matMetal);
        nozzle.position.set(0, -0.13 * S, 0.02 * S);
        podGrp.add(nozzle);

        const nozzleGlow = makeMesh(`pod_rcs_glow_${i + 1}`, nozzleGlowGeo, matGlow, false);
        nozzleGlow.position.set(0, -0.255 * S, 0.02 * S);
        podGrp.add(nozzleGlow);

        const sockWorldX = Math.sin(ang) * (rAtThruster + 0.06 * S);
        const sockWorldZ = Math.cos(ang) * (rAtThruster + 0.06 * S);
        addSocket(`thruster_fx_${i + 1}`, animGroup, [sockWorldX, L.thrusterY - 0.27 * S, sockWorldZ], [Math.PI * 0.5, 0, 0], { accepts: ['vfx_thruster'] });
    }
    podHousingGeo.dispose();
    nozzleGeo.dispose();
    nozzleGlowGeo.dispose();

    // 9. Hero Asymmetry A (-X Flank): External Pressurized O2 Tank, EVA Grab Rail & Circular Pressure Gauge
    const tankY = L.shieldTopY + L.hullH * 0.68;
    const rAtTank = evalHullRadiusAtY(tankY);
    const tankGrp = makeGroup('pod_eva_o2_pack');
    tankGrp.position.set(-(rAtTank + 0.05 * S), tankY, 0.16 * S);
    tankGrp.rotation.z = L.coneTilt;
    animGroup.add(tankGrp);

    const tankGeo = makeLatheProfile([
        [0, -0.22 * S], [L.rTank * 0.72, -0.20 * S], [L.rTank, -0.14 * S],
        [L.rTank, 0.14 * S], [L.rTank * 0.72, 0.20 * S], [0.032 * S, 0.23 * S], [0.032 * S, 0.27 * S], [0, 0.27 * S]
    ], 16, null, 38);
    tankGrp.add(markNamedPart(makeMesh('pod_o2_cylinder', tankGeo, matStripe)));
    tankGeo.dispose();

    const clampGeo = new THREE.TorusGeometry(L.rTank + 0.008 * S, 0.016 * S, 8, 16);
    clampGeo.rotateX(Math.PI * 0.5);
    for (const cy of [-0.10 * S, 0.10 * S]) {
        const clampRing = makeMesh(`pod_o2_clamp_${cy > 0 ? 'top' : 'bot'}`, clampGeo, matBrass);
        clampRing.position.set(0, cy, 0);
        tankGrp.add(clampRing);
    }
    clampGeo.dispose();

    // Circular dial gauge on the O2 tank top housing
    const dialHousing = makeMesh('pod_o2_gauge_body', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.032 * S], [0, 0.032 * S]], 16), matMetal);
    dialHousing.rotation.z = Math.PI * 0.5;
    dialHousing.position.set(-L.rTank - 0.012 * S, 0.02 * S, 0);
    tankGrp.add(dialHousing);

    const matDialDecal = makeCanvasDecal('mat_pod_o2_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#18202B';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.78, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('pod_o2_dial_face', dialHousing, matDialDecal, [0.11 * S, 0.11 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: tankGrp
    });

    // 10. Hero Asymmetry B (+X, -Z Upper Shoulder): Rotary Comms Radar Dish (rotor_pivot, clear of ring_outer_pivot sweep)
    if (hasCommsArray) {
        const mastBaseX = 0.56 * S;
        const mastBaseZ = -0.34 * S;
        const mastBaseY = L.commsY;
        const mastMount = makeMesh('pod_comms_pedestal', makeRoundedBox(0.16 * S, 0.14 * S, 0.16 * S, 0.02 * S, 2, 2.5), matTrim);
        mastMount.position.set(mastBaseX - 0.04 * S, mastBaseY - 0.02 * S, mastBaseZ + 0.03 * S);
        animGroup.add(mastMount);

        const mastTopY = L.dockTopY + 0.14 * S;
        animGroup.add(makeStrutBetween('pod_comms_mast', [mastBaseX, mastBaseY, mastBaseZ], [mastBaseX + 0.06 * S, mastTopY, mastBaseZ - 0.04 * S], [0.026 * S, 0.020 * S], matMetal, { embed: 0.025 * S, radialSeg: 10 }));

        const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [mastBaseX + 0.06 * S, mastTopY, mastBaseZ - 0.04 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));

        const dishProfile = [
            [0, -0.02 * S], [0.05 * S, -0.02 * S], [L.rDish * 0.65, 0.01 * S],
            [L.rDish, 0.065 * S], [L.rDish * 0.90, 0.072 * S], [0.03 * S, 0.015 * S], [0, 0.015 * S]
        ];
        const dishMesh = markNamedPart(makeMesh('pod_comms_dish', makeLatheProfile(dishProfile, 18, null, 34), matRotor));
        dishMesh.rotation.x = Math.PI * 0.34;
        dishMesh.position.set(0, 0.04 * S, 0.02 * S);
        rotorPivot.add(dishMesh);

        const feedHorn = makeMesh('pod_comms_feed_horn', new THREE.SphereGeometry(0.032 * S, 10, 8), matGlow, false);
        feedHorn.position.set(0, 0.11 * S, 0.09 * S);
        rotorPivot.add(feedHorn);
    }

    // 11. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [0, L.dockTopY + 0.05 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [0, L.umbilicalY, -(rAtUmbilical + 0.09 * S)], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addAutoCollider(animGroup, { name: 'col_capsule_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addCollider({
        name: 'col_docking_collar', type: 'capsule', parentNode: animGroup,
        center: [0, L.topShoulderY + L.dockCollarH * 0.5, 0],
        radius: L.rDockRing, height: L.dockCollarH + 0.12 * S, axis: 'y', layer: 'mechanism'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}