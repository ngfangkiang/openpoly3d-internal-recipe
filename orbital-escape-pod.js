// Asset: orbital_escape_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
    id: 'orbital_escape_pod',
    name: 'Orbital Escape Pod',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'openable_hatch', 'pipe_ports', 'thruster_fx'],
    sceneTags: ['space', 'escape_pod', 'capsule', 'orbital', 'scifi', 'machinery', 'rescue'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rescue_ceramic', options: ['rescue_ceramic', 'orbital_titanium', 'deep_void_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        podHeight: { type: 'number', group: 'proportion', default: 2.35, min: 2.0, max: 2.7, step: 0.05 },
        hasLandingLegs: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rescue Ceramic Pod', values: { colorway: 'rescue_ceramic', accentColor: '', podHeight: 2.35, hasLandingLegs: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Cradle Capsule', values: { colorway: 'orbital_titanium', accentColor: '', podHeight: 2.05, hasLandingLegs: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Deep-Space Pod', values: { colorway: 'deep_void_gold', accentColor: '', podHeight: 2.65, hasLandingLegs: true, openAmount: 0.45, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Distress Beacon', values: { colorway: 'rescue_ceramic', accentColor: '#00E5FF', podHeight: 2.40, hasLandingLegs: true, openAmount: 0.35, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Drop-Bay Pod', values: { colorway: 'orbital_titanium', accentColor: '#FF9E2C', podHeight: 2.20, hasLandingLegs: false, openAmount: 0.85, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['orbital_docking_ring', 'lunar_cargo_rover', 'eva_rescue_beacon', 'cryo_stasis_chamber'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeStrutBetween, buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rescue_ceramic', 'orbital_titanium', 'deep_void_gold'], 'rescue_ceramic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const podHeight = clamp(options.podHeight, 2.0, 2.7, 2.35);
    const hasLandingLegs = options.hasLandingLegs !== undefined ? Boolean(options.hasLandingLegs) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, podHeight, hasLandingLegs, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rescue_ceramic: { hull: '#EAEFF5', stripe: '#E05A2B', frame: '#485260', rotor: '#D4A24C', shield: '#2A2E36', rubber: '#22262E', glow: '#FF9E2C', glass: '#8FD3F4' },
        orbital_titanium: { hull: '#B8C4D0', stripe: '#2F6FD6', frame: '#3A414A', rotor: '#DCE4EC', shield: '#232830', rubber: '#1E222A', glow: '#00E5FF', glass: '#7BC8F6' },
        deep_void_gold: { hull: '#3B424E', stripe: '#D4A24C', frame: '#282E38', rotor: '#E6B85C', shield: '#1E2229', rubber: '#1A1D24', glow: '#FF3B6B', glass: '#9CE0FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.rescue_ceramic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hullLift = (hasLandingLegs ? 0.34 : 0.14) * S;
    const bodyH = (podHeight - 0.56) * S;
    const L = strictLayout({
        S,
        hullLift,
        bodyH,
        shieldH: 0.20 * S,
        rBase: 0.94 * S,
        rMid: 0.84 * S,
        rShoulder: 0.62 * S,
        rTop: 0.44 * S,
        rRing: 0.48 * S,
        topCapY: hullLift + 0.20 * S + bodyH,
        hatchW: 0.64 * S,
        hatchH: 0.92 * S,
        hatchD: 0.22 * S,
        hatchCenterY: hullLift + 0.20 * S + bodyH * 0.44,
        hatchCenterZ: 0.78 * S,
        lssW: 0.72 * S,
        lssH: 0.84 * S,
        lssD: 0.30 * S,
        rTank: 0.13 * S,
        rFoot: 0.18 * S,
        legSpanR: 1.24 * S,
        rDish: 0.24 * S,
        rCore: 0.11 * S
    });

    const matHull = makeMat('mat_pod_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.28,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matStripe = makeMat('mat_pod_stripe', 'cloth_accent', {
        color: pal.stripe, roughness: 0.46, metalness: 0.12, microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_pod_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86, microKind: 'metal'
    });
    const matRotor = makeMat('mat_pod_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
    });
    const matShield = makeMat('mat_pod_shield', 'stone_mineral', {
        color: pal.shield, roughness: 0.88, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_pod_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rescue_ceramic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
        if (matByName.mat_pod_stripe) matByName.mat_pod_stripe.color.set(p.stripe);
        if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
        if (matByName.mat_pod_rotor) matByName.mat_pod_rotor.color.set(p.rotor);
        if (matByName.mat_pod_shield) matByName.mat_pod_shield.color.set(p.shield);
        if (matByName.mat_pod_glow) {
            matByName.mat_pod_glow.color.set(g);
            setDayEmissive(matByName.mat_pod_glow, g, 0.32);
            setNightEmissive(matByName.mat_pod_glow, g, 1.65);
        }
    });

    // 1. Primary Ablative Heat Shield & Ventral Retro-Thruster
    const shieldGeo = makeLatheProfile([
        [0, 0],
        [0.34 * S, 0.01 * S],
        [0.72 * S, 0.05 * S],
        [L.rBase + 0.04 * S, 0.14 * S],
        [L.rBase + 0.02 * S, L.shieldH],
        [L.rBase - 0.06 * S, L.shieldH + 0.02 * S],
        [0, L.shieldH + 0.02 * S]
    ], 24);
    const heatShield = markNamedPart(makeMesh('pod_heat_shield', shieldGeo, matShield));
    heatShield.position.set(0, L.hullLift, 0);
    animGroup.add(heatShield);

    const nozzleGeo = makeLatheProfile([
        [0, 0],
        [0.18 * S, 0],
        [0.24 * S, 0.04 * S],
        [0.16 * S, 0.14 * S],
        [0.20 * S, 0.18 * S],
        [0, 0.18 * S]
    ], 16);
    const ventralNozzle = markNamedPart(makeMesh('pod_ventral_thruster', nozzleGeo, matFrame));
    ventralNozzle.position.set(0, L.hullLift - 0.08 * S, 0);
    animGroup.add(ventralNozzle);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.hullLift - 0.05 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const coreMesh = makeMesh('pod_thruster_core', new THREE.SphereGeometry(L.rCore, 12, 10), matGlow, false);
    coreMesh.scale.set(1.0, 0.45, 1.0);
    corePivot.add(coreMesh);

    // 2. Primary Conical-Ovoid Pressure Hull & Accent Waistband
    const hullY0 = L.hullLift + L.shieldH - 0.01 * S;
    const hullGeo = makeLatheProfile([
        [0, 0],
        [L.rBase - 0.02 * S, 0],
        [L.rBase, 0.10 * S],
        [L.rMid, L.bodyH * 0.42],
        [L.rShoulder, L.bodyH * 0.78],
        [L.rTop + 0.04 * S, L.bodyH * 0.94],
        [L.rTop, L.bodyH],
        [0, L.bodyH]
    ], 24);
    const pressureHull = markNamedPart(makeMesh('pod_pressure_hull', hullGeo, matHull));
    pressureHull.position.set(0, hullY0, 0);
    animGroup.add(pressureHull);

    const bandGeo = makeLatheProfile([
        [0, 0],
        [L.rMid + 0.014 * S, 0],
        [L.rMid + 0.018 * S, 0.14 * S],
        [L.rMid - 0.03 * S, 0.14 * S],
        [0, 0.14 * S]
    ], 24);
    const accentBand = markNamedPart(makeMesh('pod_rescue_band', bandGeo, matStripe));
    accentBand.position.set(0, hullY0 + L.bodyH * 0.34, 0);
    animGroup.add(accentBand);

    // 6 peripheral heat-shield retention clamps
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.12 * S, 0.015 * S, 1, 2.5));
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3 + Math.PI / 6;
        const cl = makeMesh(`pod_shield_clamp_${i + 1}`, clampGeo, matFrame);
        cl.position.set(Math.sin(ang) * (L.rBase + 0.01 * S), hullY0 + 0.02 * S, Math.cos(ang) * (L.rBase + 0.01 * S));
        cl.rotation.y = ang;
        animGroup.add(cl);
    }
    clampGeo.dispose();

    // 3. Upper Docking Collar & Concentric Rotating Lock Ring (ring_outer_pivot)
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rTop + 0.02 * S, 0],
        [L.rTop + 0.02 * S, 0.10 * S],
        [L.rTop - 0.06 * S, 0.16 * S],
        [0, 0.16 * S]
    ], 20);
    const dockingCollar = markNamedPart(makeMesh('pod_docking_collar', collarGeo, matFrame));
    dockingCollar.position.set(0, L.topCapY - 0.02 * S, 0);
    animGroup.add(dockingCollar);

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.topCapY + 0.04 * S, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rRing, L.rRing * 0.84, 0.45), 0.055 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }));
    ringOuterPivot.add(markNamedPart(makeMesh('pod_docking_gear_ring', cogGeo, matRotor)));
    cogGeo.dispose();

    // 4. Dorsal Spinning Distress Radar (rotor_pivot)
    const mastBase = makeMesh('pod_mast_pedestal', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.09 * S, 0.12 * S], [0.06 * S, 0.18 * S], [0, 0.18 * S]
    ], 12), matFrame);
    mastBase.position.set(0, L.topCapY + 0.12 * S, -0.06 * S);
    animGroup.add(mastBase);

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.topCapY + 0.32 * S, -0.06 * S], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorHub = makeMesh('pod_radar_hub', makeLatheProfile([
        [0, -0.06 * S], [0.075 * S, -0.06 * S], [0.075 * S, 0.06 * S], [0, 0.06 * S]
    ], 12), matRotor);
    rotorPivot.add(rotorHub);

    const dishBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDish * 2.1, 0.045 * S, 0.065 * S, 0.012 * S, 1, 2.5));
    const dishBar = markNamedPart(makeMesh('pod_radar_crossbar', dishBarGeo, matRotor));
    rotorPivot.add(dishBar);
    dishBarGeo.dispose();

    const wingTipGeo = makeRoundedBox(0.05 * S, 0.14 * S, 0.11 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const fin = makeMesh(`pod_radar_fin_${sgn > 0 ? 'l' : 'r'}`, wingTipGeo, matStripe);
        fin.position.set(sgn * L.rDish, 0.02 * S, 0);
        rotorPivot.add(fin);
    }
    wingTipGeo.dispose();

    const beaconLens = makeMesh('pod_top_strobe', new THREE.SphereGeometry(0.052 * S, 10, 8), matGlow, false);
    beaconLens.position.set(0, 0.09 * S, 0);
    rotorPivot.add(beaconLens);

    // 5. Recessed Front Airlock Vestibule & Articulated Escape Hatch (door_l_pivot)
    const airlockHousing = markNamedPart(makeMesh(
        'pod_airlock_frame',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.hatchW, L.hatchH, L.hatchD, 0.065 * S, 0.16 * S, 0.016 * S, { upAxis: '+z' })),
        matFrame
    ));
    airlockHousing.position.set(0, L.hatchCenterY, L.hatchCenterZ - L.hatchD * 0.5);
    animGroup.add(airlockHousing);

    // Interior recessed cabin seat & telemetry console
    const seatBack = makeMesh('pod_interior_seat', makeRoundedBox(0.38 * S, 0.54 * S, 0.07 * S, 0.02 * S, 1, 2.4), matRubber);
    seatBack.position.set(0, L.hatchCenterY - 0.06 * S, L.hatchCenterZ - 0.15 * S);
    const headrest = makeMesh('pod_interior_headrest', makeRoundedBox(0.24 * S, 0.16 * S, 0.07 * S, 0.02 * S, 1, 2.4), matStripe);
    headrest.position.set(0, L.hatchCenterY + 0.26 * S, L.hatchCenterZ - 0.14 * S);
    animGroup.add(seatBack, headrest);

    const matConsole = makeCanvasDecal('mat_pod_console', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F151E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('O2 98%  OK', 28, 64, w - 56);
        ctx2d.fillStyle = '#3FB950';
        ctx2d.fillRect(28, 92, w * 0.72, 26);
        ctx2d.fillStyle = '#E05A2B';
        ctx2d.fillRect(28, 134, w * 0.54, 26);
        ctx2d.fillStyle = '#8FD3F4';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('ORBITAL SYNC', 28, 206, w - 56);
    }, { width: 512, height: 256, transparent: false, dayEmissive: glowHex, dayEmissiveIntensity: 0.45, nightEmissive: glowHex, nightEmissiveIntensity: 1.4 });
    mountSurfaceDecal('pod_interior_console_decal', seatBack, matConsole, [0.30 * S, 0.15 * S], {
        face: '+z', offsetUV: [0, 0.08 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // Hinged hatch door on +X rim of airlock (opens outward with -Y yaw)
    const openRad = openAmount * (96 * Math.PI / 180);
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hatchW * 0.5 - 0.02 * S, L.hatchCenterY, L.hatchCenterZ + 0.01 * S], {
        role: 'door_hinge', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-105, 0] }, defaultOpenRatio: openAmount
    }));
    const doorHost = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openRad, 0] });

    const doorPanel = markNamedPart(makeMesh(
        'pod_hatch_door',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW - 0.04 * S, L.hatchH - 0.04 * S, 0.075 * S, 0.02 * S, 2, 2.5)),
        matHull
    ));
    doorPanel.position.set(-(L.hatchW * 0.5 - 0.02 * S), 0, 0.032 * S);
    doorHost.add(doorPanel);

    const portFrame = makeMesh('pod_viewport_bezel', makeLatheProfile([
        [0.13 * S, 0], [0.18 * S, 0], [0.18 * S, 0.045 * S], [0.13 * S, 0.045 * S], [0.13 * S, 0]
    ], 16), matFrame);
    portFrame.rotation.x = Math.PI * 0.5;
    portFrame.position.set(-(L.hatchW * 0.5 - 0.02 * S), 0.15 * S, 0.055 * S);
    const portGlass = makeMesh('pod_viewport_glass', makeLatheProfile([
        [0, 0], [0.135 * S, 0], [0.135 * S, 0.02 * S], [0, 0.038 * S]
    ], 16), matGlass, false);
    portGlass.rotation.x = Math.PI * 0.5;
    portGlass.position.set(-(L.hatchW * 0.5 - 0.02 * S), 0.15 * S, 0.068 * S);
    doorHost.add(portFrame, portGlass);

    const doorHandle = makeMesh('pod_hatch_handle', makeRoundedBox(0.18 * S, 0.04 * S, 0.055 * S, 0.01 * S, 1, 2.4), matStripe);
    doorHandle.position.set(-(L.hatchW - 0.16 * S), -0.06 * S, 0.08 * S);
    doorHost.add(doorHandle);

    const matLivery = makeCanvasDecal('mat_pod_livery', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.fillRect(16, 16, w - 32, 54);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 38px sans-serif';
        ctx2d.fillText('RESCUE-07', 42, 56, w - 84);
        ctx2d.strokeStyle = '#2A2E36';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(20, 86, w - 40, 140);
        ctx2d.fillStyle = '#2A2E36';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.fillText('ESCAPE POD', 42, 162, w - 84);
        ctx2d.fillStyle = pal.stripe;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('STAND CLEAR - HATCH', 42, 208, w - 84);
    }, { width: 512, height: 256, roughness: 0.45 });
    mountSurfaceDecal('pod_hatch_livery', doorPanel, matLivery, [0.42 * S, 0.21 * S], {
        face: '+z', offsetUV: [0, -0.22 * S], surfaceOffset: 0.005 * S, parent: doorHost
    });

    // Coupled pneumatic hatch actuator (buildTelescopingPiston)
    buildTelescopingPiston(
        'hatch_actuator',
        animGroup, [L.hatchW * 0.5 + 0.08 * S, L.hatchCenterY - 0.34 * S, L.hatchCenterZ - 0.06 * S],
        doorHost, [-0.14 * S, -0.34 * S, 0.06 * S],
        [0.022 * S, 0.013 * S],
        { cylinder: matFrame, rod: matRotor },
        { maxStrokeRatio: 2.3 }
    );

    // 6. 4x Attitude-Control RCS Thruster Quads
    const rcsBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.16 * S, 0.025 * S, 1, 2.5));
    const rcsNozGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.022 * S, 0.06 * S], [0, 0.06 * S]], 10);
    const rcsAngles = [Math.PI * 0.28, -Math.PI * 0.28, Math.PI * 0.75, -Math.PI * 0.75];
    for (let i = 0; i < rcsAngles.length; i++) {
        const ang = rcsAngles[i];
        const rcsY = hullY0 + L.bodyH * 0.70;
        const rcsR = L.rShoulder + 0.06 * S;
        const rcs = makeMesh(`pod_rcs_housing_${i + 1}`, rcsBodyGeo, matFrame);
        rcs.position.set(Math.sin(ang) * rcsR, rcsY, Math.cos(ang) * rcsR);
        rcs.rotation.y = ang;
        animGroup.add(rcs);

        const noz = makeMesh(`pod_rcs_nozzle_${i + 1}`, rcsNozGeo, matShield);
        noz.position.set(Math.sin(ang) * (rcsR + 0.06 * S), rcsY - 0.11 * S, Math.cos(ang) * (rcsR + 0.06 * S));
        animGroup.add(noz);
    }
    rcsBodyGeo.dispose();
    rcsNozGeo.dispose();

    // 7. Back-3/4 Polish: Rear Life-Support Pack, Twin O2 Tanks, Radiator Fins & Umbilical Ports
    const lssY = L.hatchCenterY + 0.04 * S;
    const lssZ = -(L.rMid - 0.04 * S);
    const lssPack = markNamedPart(makeMesh(
        'pod_rear_lss_pack',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lssW, L.lssH, L.lssD, 0.035 * S, 2, 2.5)),
        matFrame
    ));
    lssPack.position.set(0, lssY, lssZ);
    animGroup.add(lssPack);

    const tankGeo = makeLatheProfile([
        [0, 0], [L.rTank * 0.75, 0.02 * S], [L.rTank, 0.10 * S],
        [L.rTank, 0.56 * S], [L.rTank * 0.75, 0.64 * S], [0, 0.66 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const tank = makeMesh(`pod_o2_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matHull);
        tank.position.set(sgn * 0.21 * S, lssY - 0.33 * S, lssZ - L.lssD * 0.45);
        animGroup.add(tank);
    }
    tankGeo.dispose();

    const radFinGeo = makeRoundedBox(0.56 * S, 0.026 * S, 0.08 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`pod_radiator_fin_${f + 1}`, radFinGeo, matShield);
        fin.position.set(0, lssY - 0.22 * S + f * 0.14 * S, lssZ - L.lssD * 0.58);
        animGroup.add(fin);
    }
    radFinGeo.dispose();

    // Twin side umbilical pipe flanges (port_a / port_b)
    const flangeGeo = makeLatheProfile([
        [0, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S],
        [0.095 * S, 0.035 * S], [0.095 * S, 0.15 * S], [0, 0.15 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`pod_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matRotor);
        port.rotation.z = -sgn * Math.PI * 0.5;
        port.position.set(sgn * (L.lssW * 0.5 - 0.01 * S), lssY, lssZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // Circular pressure gauge on rear LSS housing
    const gaugeCap = makeMesh('pod_lss_gauge_cap', makeLatheProfile([
        [0, 0], [0.11 * S, 0], [0.11 * S, 0.03 * S], [0, 0.03 * S]
    ], 16), matRotor);
    gaugeCap.rotation.x = -Math.PI * 0.5;
    gaugeCap.position.set(0, lssY + 0.28 * S, lssZ - L.lssD * 0.5 - 0.01 * S);
    animGroup.add(gaugeCap);

    const matGauge = makeCanvasDecal('mat_pod_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.3, nightEmissive: glowHex, nightEmissiveIntensity: 1.35 });
    mountSurfaceDecal('pod_lss_gauge_face', gaugeCap, matGauge, [0.18 * S, 0.18 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 8. Hero Asymmetry: -X Shoulder EVA Grab Ladder & Side Strobe Pod
    const sideStrobeBase = makeMesh('pod_side_strobe_housing', makeRoundedBox(0.14 * S, 0.16 * S, 0.16 * S, 0.02 * S, 1, 2.5), matFrame);
    sideStrobeBase.position.set(-(L.rShoulder + 0.05 * S), hullY0 + L.bodyH * 0.72, 0.08 * S);
    const sideStrobeLens = makeMesh('pod_side_strobe_lens', new THREE.SphereGeometry(0.05 * S, 10, 8), matGlow, false);
    sideStrobeLens.position.set(-(L.rShoulder + 0.12 * S), hullY0 + L.bodyH * 0.72, 0.08 * S);
    animGroup.add(sideStrobeBase, sideStrobeLens);

    for (let r = 0; r < 3; r++) {
        const rungY = hullY0 + 0.24 * S + r * 0.24 * S;
        const rung = makeMesh(`pod_eva_rung_${r + 1}`, makeRoundedBox(0.04 * S, 0.03 * S, 0.26 * S, 0.008 * S, 1, 2.4), matStripe);
        rung.position.set(-(L.rMid + 0.07 * S - r * 0.05 * S), rungY, 0.05 * S);
        animGroup.add(rung);
    }

    // 9. Structure Knob: 3x Deployed Landing Legs vs. Compact Launch Cradle Ring
    if (hasLandingLegs) {
        const footGeo = makeLatheProfile([
            [0, 0], [L.rFoot, 0], [L.rFoot, 0.04 * S], [L.rFoot * 0.65, 0.08 * S], [0, 0.08 * S]
        ], 14);
        const legAngles = [Math.PI / 3, Math.PI, -Math.PI / 3];
        for (let i = 0; i < legAngles.length; i++) {
            const ang = legAngles[i];
            const sx = Math.sin(ang);
            const sz = Math.cos(ang);
            const hipPt = [sx * (L.rMid - 0.04 * S), hullY0 + 0.28 * S, sz * (L.rMid - 0.04 * S)];
            const lowerPt = [sx * (L.rBase - 0.08 * S), L.hullLift + 0.06 * S, sz * (L.rBase - 0.08 * S)];
            const footPt = [sx * L.legSpanR, 0.05 * S, sz * L.legSpanR];

            const foot = markNamedPart(makeMesh(`pod_landing_foot_${i + 1}`, footGeo, matRubber));
            foot.position.set(footPt[0], 0, footPt[2]);
            animGroup.add(foot);

            makeStrutBetween(`pod_leg_main_${i + 1}`, hipPt, footPt, [0.045 * S, 0.034 * S], matFrame, { embed: 0.025 * S, parent: animGroup });
            makeStrutBetween(`pod_leg_brace_${i + 1}`, lowerPt, footPt, [0.028 * S, 0.024 * S], matRotor, { embed: 0.02 * S, parent: animGroup });
        }
        footGeo.dispose();
    } else {
        const cradleGeo = makeLatheProfile([
            [0, 0], [L.rBase * 0.92, 0], [L.rBase * 0.96, 0.06 * S],
            [L.rBase * 0.88, L.hullLift + 0.04 * S], [0, L.hullLift + 0.04 * S]
        ], 18);
        const cradle = markNamedPart(makeMesh('pod_launch_cradle', cradleGeo, matFrame));
        cradle.position.set(0, 0, 0);
        animGroup.add(cradle);
    }

    // 10. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.lssW * 0.5 + 0.14 * S), lssY, lssZ], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.lssW * 0.5 + 0.14 * S, lssY, lssZ], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('thruster_fx_1', animGroup, [0, L.hullLift - 0.08 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster'] });
    addSocket('interior_socket', animGroup, [0, L.hatchCenterY - 0.22 * S, L.hatchCenterZ - 0.10 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_pod_hull', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(doorHost, { name: 'col_pod_hatch', type: 'box', parentNode: doorHost, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading,
        alignMode: 'bottom-only', rigMetrics: {}
    });
}