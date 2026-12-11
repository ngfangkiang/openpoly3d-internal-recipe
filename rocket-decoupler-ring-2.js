// Asset: rocket_decoupler_ring | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Stage-separation decoupler ring with Y-axis locking cam rotor, pyrotechnic clamps, and umbilical telemetry pods.

export const meta = {
    id: 'rocket_decoupler_ring',
    name: 'Rocket Decoupler Ring',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'stage_separation'],
    sceneTags: ['rocket', 'decoupler', 'ring', 'space', 'aerospace', 'stage_separator', 'machinery', 'sci_fi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'titanium_charcoal', 'apollo_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        clampCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 12, step: 2 },
        hasUmbilicalPods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orbital White 8-Clamp', values: { colorway: 'orbital_white', accentColor: '', clampCount: 8, hasUmbilicalPods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 6-Clamp Collar', values: { colorway: 'titanium_charcoal', accentColor: '', clampCount: 6, hasUmbilicalPods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 12-Clamp Booster', values: { colorway: 'apollo_amber', accentColor: '', clampCount: 12, hasUmbilicalPods: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Armed Launch', values: { colorway: 'orbital_white', accentColor: '#00E5FF', clampCount: 10, hasUmbilicalPods: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Clean Titanium Ring', values: { colorway: 'titanium_charcoal', accentColor: '#FF9E2C', clampCount: 10, hasUmbilicalPods: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['orbital_fuel_tank', 'rocket_engine_bell', 'launch_umbilical_tower', 'space_docking_collar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'titanium_charcoal', 'apollo_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const clampCount = clampInt(options.clampCount, 6, 12, 8);
    const hasUmbilicalPods = options.hasUmbilicalPods !== undefined ? Boolean(options.hasUmbilicalPods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, clampCount, hasUmbilicalPods, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        orbital_white: { hull: '#E8EDF2', frame: '#3A414A', rotor: '#B8C4D0', foil: '#D4A24C', rubber: '#252930', glow: '#FF9E2C', hazard: '#D97B29' },
        titanium_charcoal: { hull: '#464E59', frame: '#2A3038', rotor: '#CBD5E1', foil: '#C9973E', rubber: '#1D2127', glow: '#00E5FF', hazard: '#E09F3E' },
        apollo_amber: { hull: '#DCE2E8', frame: '#363C45', rotor: '#D4A24C', foil: '#C96A2B', rubber: '#23272E', glow: '#FF3B6B', hazard: '#C93B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rOuter: 0.88 * S,
        rShroud: 0.82 * S,
        rGroove: 0.75 * S,
        rInner: 0.62 * S,
        rBore: 0.59 * S,
        ringH: 0.62 * S,
        flangeH: 0.08 * S,
        midY: 0.31 * S,
        camH: 0.14 * S,
        rCamOut: 0.805 * S,
        rCamIn: 0.755 * S,
        rPortX: 0.96 * S,
        rGauge: 0.082 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matHull = makeMat('mat_decoupler_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.32,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matFrame = makeMat('mat_decoupler_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matRotor = makeMat('mat_decoupler_rotor', 'metal_hardware', {
        color: pal.rotor, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matFoil = makeMat('mat_decoupler_foil', 'cloth_accent', {
        color: pal.foil, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'carbon_weave'
    });
    const matRubber = makeMat('mat_decoupler_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.04,
        microKind: 'rubber'
    });
    const matGlow = makeMat('mat_decoupler_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_decoupler_hull) matByName.mat_decoupler_hull.color.set(p.hull);
        if (matByName.mat_decoupler_frame) matByName.mat_decoupler_frame.color.set(p.frame);
        if (matByName.mat_decoupler_rotor) matByName.mat_decoupler_rotor.color.set(p.rotor);
        if (matByName.mat_decoupler_foil) matByName.mat_decoupler_foil.color.set(p.foil);
        if (matByName.mat_decoupler_rubber) matByName.mat_decoupler_rubber.color.set(p.rubber);
        if (matByName.mat_decoupler_beacon) {
            matByName.mat_decoupler_beacon.color.set(g);
            setDayEmissive(matByName.mat_decoupler_beacon, g, 0.30);
            setNightEmissive(matByName.mat_decoupler_beacon, g, 1.55);
        }
    });

    const ringSeg = lodSeg(36, 20);

    // 1. Primary Structural Rings (Watertight Closed-Loop Lathe Profiles)
    const lowerFlangeGeo = makeLatheProfile([
        [L.rInner, 0.0],
        [L.rOuter, 0.0],
        [L.rOuter, L.flangeH * 0.78],
        [L.rOuter - 0.025 * S, L.flangeH],
        [L.rInner, L.flangeH],
        [L.rInner, 0.0]
    ], ringSeg);
    const lowerFlange = markNamedPart(makeMesh('decoupler_lower_flange', lowerFlangeGeo, matFrame));
    animGroup.add(lowerFlange);

    const shroudGeo = makeLatheProfile([
        [L.rInner + 0.015 * S, L.flangeH - 0.01 * S],
        [L.rShroud, L.flangeH - 0.01 * S],
        [L.rShroud, L.midY - L.camH * 0.58],
        [L.rGroove, L.midY - L.camH * 0.48],
        [L.rGroove, L.midY + L.camH * 0.48],
        [L.rShroud, L.midY + L.camH * 0.58],
        [L.rShroud, L.ringH - L.flangeH + 0.01 * S],
        [L.rInner + 0.015 * S, L.ringH - L.flangeH + 0.01 * S],
        [L.rInner + 0.015 * S, L.flangeH - 0.01 * S]
    ], ringSeg);
    const shroud = markNamedPart(makeMesh('decoupler_outer_shroud', shroudGeo, matHull));
    animGroup.add(shroud);

    const upperFlangeGeo = makeLatheProfile([
        [L.rInner, L.ringH - L.flangeH],
        [L.rOuter - 0.025 * S, L.ringH - L.flangeH],
        [L.rOuter, L.ringH - L.flangeH * 0.78],
        [L.rOuter, L.ringH - 0.012 * S],
        [L.rInner, L.ringH - 0.012 * S],
        [L.rInner, L.ringH - L.flangeH]
    ], ringSeg);
    const upperFlange = markNamedPart(makeMesh('decoupler_upper_flange', upperFlangeGeo, matFrame));
    animGroup.add(upperFlange);

    const upperGasketGeo = makeLatheProfile([
        [L.rInner + 0.03 * S, L.ringH - 0.016 * S],
        [L.rOuter - 0.045 * S, L.ringH - 0.016 * S],
        [L.rOuter - 0.055 * S, L.ringH],
        [L.rInner + 0.04 * S, L.ringH],
        [L.rInner + 0.03 * S, L.ringH - 0.016 * S]
    ], ringSeg);
    const upperGasket = markNamedPart(makeMesh('decoupler_upper_gasket', upperGasketGeo, matRubber));
    animGroup.add(upperGasket);

    const innerLinerGeo = makeLatheProfile([
        [L.rBore, 0.02 * S],
        [L.rInner + 0.018 * S, 0.02 * S],
        [L.rInner + 0.018 * S, L.ringH - 0.03 * S],
        [L.rBore, L.ringH - 0.03 * S],
        [L.rBore + 0.018 * S, L.midY + 0.10 * S],
        [L.rBore, L.midY],
        [L.rBore + 0.018 * S, L.midY - 0.10 * S],
        [L.rBore, 0.02 * S]
    ], ringSeg);
    const innerLiner = markNamedPart(makeMesh('decoupler_inner_liner', innerLinerGeo, matFoil));
    animGroup.add(innerLiner);

    // 2. Concentric Rotary Locking Cam Mechanism (Centered at [0, midY, 0], aoAxis: 'radial_y')
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.midY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const camRingGeo = makeLatheProfile([
        [L.rCamIn, -L.camH * 0.42],
        [L.rCamOut, -L.camH * 0.42],
        [L.rCamOut + 0.012 * S, -L.camH * 0.24],
        [L.rCamOut + 0.012 * S, L.camH * 0.24],
        [L.rCamOut, L.camH * 0.42],
        [L.rCamIn, L.camH * 0.42],
        [L.rCamIn, -L.camH * 0.42]
    ], ringSeg);
    rotorPivot.add(markNamedPart(makeMesh('decoupler_cam_ring', camRingGeo, matRotor)));

    const innerGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        makeCogPoints(clampCount * 2, L.rBore + 0.015 * S, L.rBore - 0.045 * S, 0.46),
        0.055 * S, 0.008 * S,
        { axis: 'y', bevelSegments: 1, holes: [Array.from({ length: 24 }, (_, idx) => {
            const a = (idx / 24) * Math.PI * 2;
            const rHole = L.rBore - 0.095 * S;
            return [Math.cos(a) * rHole, Math.sin(a) * rHole];
        })] }
    ));
    rotorPivot.add(markNamedPart(makeMesh('decoupler_inner_gear', innerGearGeo, matRotor)));

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.048 * S, 0.012 * S, 1, 2.5));
    for (let i = 0; i < clampCount; i++) {
        const ang = (i / clampCount) * Math.PI * 2;
        const lug = makeMesh(`decoupler_cam_lug_${i + 1}`, lugGeo, matRotor);
        lug.position.set(Math.sin(ang) * (L.rCamOut + 0.008 * S), 0, Math.cos(ang) * (L.rCamOut + 0.008 * S));
        lug.rotation.y = ang;
        rotorPivot.add(lug);
    }
    lugGeo.dispose();

    // 3. Radial Pyrotechnic Clamp Ribs & Flange Bolts (Cleared outside rotary cam channel)
    const clampRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.ringH - 0.06 * S, 0.072 * S, 0.014 * S, 2, L.smooth));
    const clampCapGeo = makeRoundedBox(0.096 * S, 0.055 * S, 0.086 * S, 0.012 * S, 1, 2.5);
    const boltGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.028 * S, 0.022 * S], [0.020 * S, 0.030 * S], [0, 0.030 * S]
    ], 6);

    for (let i = 0; i < clampCount; i++) {
        const ang = ((i + 0.5) / clampCount) * Math.PI * 2;
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);

        const rib = makeMesh(`decoupler_clamp_rib_${i + 1}`, clampRibGeo, matFrame);
        rib.position.set(sinA * (L.rOuter - 0.025 * S), L.midY, cosA * (L.rOuter - 0.025 * S));
        rib.rotation.y = ang;
        animGroup.add(rib);

        const cap = makeMesh(`decoupler_clamp_shoe_${i + 1}`, clampCapGeo, matHull);
        cap.position.set(sinA * (L.rOuter - 0.018 * S), L.ringH - L.flangeH - 0.02 * S, cosA * (L.rOuter - 0.018 * S));
        cap.rotation.y = ang;
        animGroup.add(cap);

        const topBolt = makeMesh(`decoupler_top_bolt_${i + 1}`, boltGeo, matRotor);
        topBolt.position.set(sinA * (L.rOuter - 0.052 * S), L.ringH - 0.014 * S, cosA * (L.rOuter - 0.052 * S));
        animGroup.add(topBolt);

        const botBolt = makeMesh(`decoupler_bot_bolt_${i + 1}`, boltGeo, matRotor);
        botBolt.position.set(sinA * (L.rOuter - 0.042 * S), L.flangeH - 0.008 * S, cosA * (L.rOuter - 0.042 * S));
        animGroup.add(botBolt);
    }
    clampRibGeo.dispose();
    clampCapGeo.dispose();
    boltGeo.dispose();

    // 4. Four Cardinal-Ordinal Status Beacons (Localized Emissive <= 10% Surface Area)
    const bezelGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.024 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]], 10);
    const ledGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    const beaconAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    for (let b = 0; b < beaconAngles.length; b++) {
        const ang = beaconAngles[b];
        const sinA = Math.sin(ang);
        const cosA = Math.cos(ang);
        const bezel = makeMesh(`decoupler_beacon_bezel_${b + 1}`, bezelGeo, matFrame);
        bezel.position.set(sinA * (L.rShroud + 0.01 * S), L.ringH - L.flangeH - 0.065 * S, cosA * (L.rShroud + 0.01 * S));
        bezel.rotation.set(Math.PI * 0.5, 0, -ang);
        const led = makeMesh(`decoupler_beacon_led_${b + 1}`, ledGeo, matGlow, false);
        led.position.set(sinA * (L.rShroud + 0.044 * S), L.ringH - L.flangeH - 0.065 * S, cosA * (L.rShroud + 0.044 * S));
        animGroup.add(bezel, led);
    }
    bezelGeo.dispose();
    ledGeo.dispose();

    // 5. Front Telemetry Control Box (+Z Hero Face) & Rear Purge Vent (-Z Back-3/4 Polish)
    const frontBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.36 * S, 0.22 * S, 0.11 * S, 0.028 * S, 0.026 * S, 0.012 * S, { face: '+z' }));
    const frontBox = markNamedPart(makeMesh('decoupler_front_telemetry_box', frontBoxGeo, matFrame));
    frontBox.position.set(0, L.ringH - 0.17 * S, L.rShroud + 0.035 * S);
    animGroup.add(frontBox);

    const matStencil = makeCanvasDecal('mat_decoupler_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = pal.hazard;
        for (let x = -h; x < w + h; x += 48) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, 0); ctx2d.lineTo(x + 22, 0);
            ctx2d.lineTo(x - 10, 44); ctx2d.lineTo(x - 32, 44);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#E8EDF2';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('STG-02 DECOUPLER', w * 0.5, 118, w - 40);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 30px monospace';
        ctx2d.fillText('PYRO ARMED // LOCKED', w * 0.5, 174, w - 40);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(24, 200, w - 48, 28);
        ctx2d.fillRect(32, 208, (w - 64) * 0.78, 12);
    }, {
        width: 512, height: 256, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('decoupler_front_decal', frontBox, matStencil, [0.29 * S, 0.15 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.026 * S, surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearVentGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.34 * S, 0.20 * S, 0.10 * S, 0.026 * S, 0.025 * S, 0.010 * S, { face: '-z' }));
    const rearVent = markNamedPart(makeMesh('decoupler_rear_purge_vent', rearVentGeo, matFrame));
    rearVent.position.set(0, L.ringH - 0.17 * S, -(L.rShroud + 0.032 * S));
    animGroup.add(rearVent);

    const nozzleGeo = makeLatheProfile([[0.018 * S, 0], [0.036 * S, 0], [0.028 * S, 0.075 * S], [0.016 * S, 0.075 * S], [0.018 * S, 0]], 10);
    for (const sx of [-1, 1]) {
        const nozzle = makeMesh(`decoupler_rear_nozzle_${sx > 0 ? 'l' : 'r'}`, nozzleGeo, matFoil);
        nozzle.rotation.x = -Math.PI * 0.5;
        nozzle.position.set(sx * 0.095 * S, L.ringH - 0.17 * S, -(L.rShroud + 0.068 * S));
        animGroup.add(nozzle);
    }
    nozzleGeo.dispose();

    // 6. Standard Side Pipe Flanges (Always present for port_a / port_b sockets)
    const sidePortGeo = makeLatheProfile([
        [0.055 * S, 0], [0.115 * S, 0], [0.115 * S, 0.035 * S],
        [0.088 * S, 0.035 * S], [0.088 * S, 0.13 * S], [0.055 * S, 0.13 * S], [0.055 * S, 0]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`decoupler_pipe_port_${sgn > 0 ? 'b' : 'a'}`, sidePortGeo, matFrame));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rOuter - 0.045 * S), L.midY, 0);
        animGroup.add(portMesh);
    }
    sidePortGeo.dispose();

    // 7. Structure Knob: Asymmetric Side Umbilical Junction Pod (+X) & Pyro Telemetry Pod (-X)
    if (hasUmbilicalPods) {
        const podL = markNamedPart(makeMesh(
            'decoupler_umbilical_pod_l',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.34 * S, 0.28 * S, 0.025 * S, 2, L.smooth)),
            matHull
        ));
        podL.position.set(L.rOuter + 0.045 * S, L.midY + 0.06 * S, 0.24 * S);
        animGroup.add(podL);

        const gaugeBodyGeo = makeLatheProfile([
            [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.032 * S],
            [L.rGauge, 0.044 * S], [0, 0.044 * S]
        ], 16);
        const gaugeBody = makeMesh('decoupler_pressure_gauge_body', gaugeBodyGeo, matFrame);
        gaugeBody.rotation.x = Math.PI * 0.5;
        gaugeBody.position.set(L.rOuter + 0.045 * S, L.midY + 0.11 * S, 0.375 * S);
        animGroup.add(gaugeBody);

        const matDial = makeCanvasDecal('mat_decoupler_gauge_dial', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#12161E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#DCE4EC';
            ctx2d.lineWidth = 10;
            ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 12;
            ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.28); ctx2d.stroke();
            ctx2d.fillStyle = '#E8EDF2';
            ctx2d.font = 'bold 28px monospace';
            ctx2d.textAlign = 'center';
            ctx2d.fillText('BAR', w * 0.5, h * 0.76, w * 0.5);
        }, {
            width: 256, height: 256, clipCircle: true,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.10
        });
        const dialSize = L.rGauge * 1.72;
        mountSurfaceDecal('decoupler_gauge_decal', gaugeBody, matDial, [dialSize, dialSize], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        makeStrutBetween('decoupler_umbilical_conduit_top', [L.rShroud - 0.02 * S, L.ringH - 0.12 * S, 0.22 * S], [L.rOuter + 0.04 * S, L.midY + 0.18 * S, 0.24 * S], 0.022 * S, matFoil, { embed: 0.02 * S, parent: animGroup });
        makeStrutBetween('decoupler_umbilical_conduit_bot', [L.rShroud - 0.02 * S, L.flangeH + 0.06 * S, 0.22 * S], [L.rOuter + 0.04 * S, L.midY - 0.06 * S, 0.24 * S], 0.022 * S, matFoil, { embed: 0.02 * S, parent: animGroup });

        const pyroTankGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.078 * S, 0.03 * S],
            [0.078 * S, 0.27 * S], [0.056 * S, 0.31 * S], [0, 0.31 * S]
        ], 14);
        const pyroTank = markNamedPart(makeMesh('decoupler_pyro_canister_r', pyroTankGeo, matFoil));
        pyroTank.position.set(-(L.rOuter + 0.042 * S), L.flangeH + 0.04 * S, -0.22 * S);
        animGroup.add(pyroTank);

        makeStrutBetween('decoupler_pyro_bracket_top', [-(L.rShroud - 0.02 * S), L.midY + 0.08 * S, -0.22 * S], [-(L.rOuter + 0.04 * S), L.flangeH + 0.26 * S, -0.22 * S], 0.020 * S, matFrame, { embed: 0.02 * S, parent: animGroup });
        makeStrutBetween('decoupler_pyro_bracket_bot', [-(L.rShroud - 0.02 * S), L.flangeH + 0.08 * S, -0.22 * S], [-(L.rOuter + 0.04 * S), L.flangeH + 0.10 * S, -0.22 * S], 0.020 * S, matFrame, { embed: 0.02 * S, parent: animGroup });

        const antennaGeo = makeTaperedTube([
            [-(L.rOuter + 0.042 * S), L.flangeH + 0.30 * S, -0.22 * S],
            [-(L.rOuter + 0.065 * S), L.ringH + 0.06 * S, -0.22 * S],
            [-(L.rOuter + 0.075 * S), L.ringH + 0.26 * S, -0.22 * S]
        ], [0.016 * S, 0.011 * S, 0.006 * S], 8, 8);
        const antenna = markNamedPart(makeMesh('decoupler_telemetry_antenna', antennaGeo, matFrame));
        const antennaTip = makeMesh('decoupler_antenna_beacon', new THREE.SphereGeometry(0.022 * S, 8, 8), matGlow, false);
        antennaTip.position.set(-(L.rOuter + 0.075 * S), L.ringH + 0.265 * S, -0.22 * S);
        animGroup.add(antenna, antennaTip);
    }

    // 8. Standard Hardware Sockets & Analytical Physics Collider
    addSocket('port_a', animGroup, [-L.rPortX, L.midY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rPortX, L.midY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('top_stack', animGroup, [0, L.ringH, 0], [0, 0, 0], { accepts: ['prop_small', 'pipe_port'] });

    addAutoCollider(animGroup, { name: 'col_decoupler_main', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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