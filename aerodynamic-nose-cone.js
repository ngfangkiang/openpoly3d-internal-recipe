// Asset: aerodynamic_nose_cone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Aerodynamic launch-vehicle nose cone fairing with rotary telemetry collar, umbilical raceway, and configurable strakes.

export const meta = {
    id: 'aerodynamic_nose_cone',
    name: 'Aerodynamic Nose Cone',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.75,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_fairing'],
    sceneTags: ['aerospace', 'rocket', 'nose_cone', 'fairing', 'space', 'machinery', 'telemetry'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'orbital_white', options: ['orbital_white', 'stealth_carbon', 'mission_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        noseProfile: { type: 'select', group: 'proportion', default: 'ogive', options: ['ogive', 'von_karman', 'conical'] },
        finCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        hasTelemetryProbe: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Orbital Ogive Fairing',
            values: { colorway: 'orbital_white', accentColor: '', noseProfile: 'ogive', finCount: 4, hasTelemetryProbe: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Stealth Cone',
            values: { colorway: 'stealth_carbon', accentColor: '', noseProfile: 'conical', finCount: 0, hasTelemetryProbe: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Von Karman 6-Fin',
            values: { colorway: 'mission_amber', accentColor: '', noseProfile: 'von_karman', finCount: 6, hasTelemetryProbe: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Night Telemetry Active',
            values: { colorway: 'orbital_white', accentColor: '#00E5FF', noseProfile: 'von_karman', finCount: 4, hasTelemetryProbe: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Twin-Strake Conical',
            values: { colorway: 'stealth_carbon', accentColor: '#FF9E2C', noseProfile: 'conical', finCount: 2, hasTelemetryProbe: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cryo_booster_stage', 'orbital_docking_ring', 'rcs_thruster_cluster', 'launch_umbilical_tower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeRecessedPanel, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['orbital_white', 'stealth_carbon', 'mission_amber'], 'orbital_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const noseProfile = pick(options.noseProfile, ['ogive', 'von_karman', 'conical'], 'ogive');
    const finCount = clampInt(options.finCount, 0, 6, 4);
    const hasTelemetryProbe = options.hasTelemetryProbe !== undefined ? Boolean(options.hasTelemetryProbe) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, noseProfile, finCount, hasTelemetryProbe, nightMode, scale: S });

    const PALETTES = {
        orbital_white: { shell: '#E8EEF4', thermal: '#262B34', flange: '#9EABB8', trim: '#38414E', rotor: '#D4A24C', glow: '#00E5FF' },
        stealth_carbon: { shell: '#3C434F', thermal: '#1C2028', flange: '#7A8594', trim: '#2A303A', rotor: '#B8C4D0', glow: '#FF9E2C' },
        mission_amber: { shell: '#E69F38', thermal: '#282B30', flange: '#B4BEC8', trim: '#363D48', rotor: '#DCE4EC', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.orbital_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const profileHeightFactor = noseProfile === 'von_karman' ? 1.52 : (noseProfile === 'conical' ? 1.32 : 1.42);
    const L = strictLayout({
        S,
        rBase: 0.54 * S,
        rFlange: 0.51 * S,
        rBody: 0.45 * S,
        rCap: 0.135 * S,
        baseH: 0.22 * S,
        portY: 0.115 * S,
        bodyBotY: 0.205 * S,
        bodyH: profileHeightFactor * S,
        capH: 0.21 * S,
        probeH: 0.30 * S,
        rotorFrac: 0.62,
        bayY: 0.42 * S,
        rGauge: 0.068 * S
    });

    const bodyTopY = L.bodyBotY + L.bodyH;
    const rotorY = L.bodyBotY + L.bodyH * L.rotorFrac;

    const evalConeRadius = (yVal) => {
        const t = clamp((yVal - L.bodyBotY) / L.bodyH, 0, 1, 0);
        if (noseProfile === 'von_karman') {
            const u = 1 - t;
            const theta = Math.acos(clamp(1 - 2 * u, -1, 1, 0));
            const haack = Math.sqrt(Math.max(0, (theta - 0.5 * Math.sin(2 * theta)) / Math.PI));
            return L.rCap + (L.rBody - L.rCap) * haack;
        }
        if (noseProfile === 'conical') {
            const shoulder = t < 0.14 ? 1 - 0.08 * (t / 0.14) : 0.92 * (1 - (t - 0.14) / 0.86);
            return L.rCap + (L.rBody - L.rCap) * Math.max(0, shoulder);
        }
        const ogive = Math.pow(Math.max(0, 1 - Math.pow(t, 1.55)), 0.72);
        return L.rCap + (L.rBody - L.rCap) * ogive;
    };

    const matShell = makeMat('mat_cone_shell', 'primary_surface', {
        color: pal.shell,
        roughness: 0.34,
        metalness: 0.08,
        hdrClearcoat: 0.45,
        hdrClearcoatRoughness: 0.22,
        microKind: 'panel_lines',
        aoAxis: 'radial_y'
    });
    const matThermal = makeMat('mat_cone_thermal', 'stone_mineral', {
        color: pal.thermal,
        roughness: 0.88,
        metalness: 0.04,
        microKind: 'carbon_weave',
        aoAxis: 'radial_y'
    });
    const matFlange = makeMat('mat_cone_flange', 'metal_hardware', {
        color: pal.flange,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matTrim = makeMat('mat_cone_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.42,
        metalness: 0.44,
        hdrMetalness: 0.78
    });
    const matRotor = makeMat('mat_cone_rotor', 'metal_hardware', {
        color: pal.rotor,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matGlass = makeMat('mat_cone_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.12,
        transparent: true,
        opacity: 0.76,
        depthWrite: false
    });
    const matGlow = makeMat('mat_cone_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cone_shell) matByName.mat_cone_shell.color.set(p.shell);
        if (matByName.mat_cone_thermal) matByName.mat_cone_thermal.color.set(p.thermal);
        if (matByName.mat_cone_flange) matByName.mat_cone_flange.color.set(p.flange);
        if (matByName.mat_cone_trim) matByName.mat_cone_trim.color.set(p.trim);
        if (matByName.mat_cone_rotor) matByName.mat_cone_rotor.color.set(p.rotor);
        if (matByName.mat_cone_glow) {
            matByName.mat_cone_glow.color.set(g);
            setDayEmissive(matByName.mat_cone_glow, g, 0.30);
            setNightEmissive(matByName.mat_cone_glow, g, 1.55);
        }
    });

    // 1. Interstage Base Gasket & Machined Adapter Flange
    const baseGasketGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase, 0.036 * S],
        [L.rFlange + 0.014 * S, 0.052 * S],
        [0, 0.052 * S]
    ], 24);
    const baseGasket = markNamedPart(makeMesh('cone_base_gasket', baseGasketGeo, matThermal));
    animGroup.add(baseGasket);
    baseGasketGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0, 0.044 * S],
        [L.rFlange, 0.044 * S],
        [L.rFlange, 0.145 * S],
        [L.rBody + 0.036 * S, 0.165 * S],
        [L.rBody + 0.036 * S, 0.195 * S],
        [0, 0.195 * S]
    ], 24);
    const baseFlange = markNamedPart(makeMesh('cone_interstage_flange', flangeGeo, matFlange));
    animGroup.add(baseFlange);
    flangeGeo.dispose();

    const clampRingGeo = makeLatheProfile([
        [0, 0.175 * S],
        [L.rBody + 0.024 * S, 0.175 * S],
        [L.rBody + 0.024 * S, L.baseH],
        [L.rBody - 0.01 * S, L.baseH + 0.012 * S],
        [0, L.baseH + 0.012 * S]
    ], 24);
    const clampRing = markNamedPart(makeMesh('cone_separation_clamp', clampRingGeo, matTrim));
    animGroup.add(clampRing);
    clampRingGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.095 * S, 0.072 * S, 0.012 * S, 2, roleProfile.smoothness));
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const lug = makeMesh(`cone_clamp_lug_${i + 1}`, lugGeo, matTrim);
        lug.position.set(Math.sin(ang) * (L.rFlange - 0.01 * S), 0.098 * S, Math.cos(ang) * (L.rFlange - 0.01 * S));
        lug.rotation.y = ang;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // Twin Cryo / Umbilical Purge Pipe Ports (+/-X on Base Flange)
    const portGeo = makeLatheProfile([
        [0, 0],
        [0.076 * S, 0],
        [0.076 * S, 0.026 * S],
        [0.056 * S, 0.026 * S],
        [0.056 * S, 0.095 * S],
        [0.072 * S, 0.095 * S],
        [0.072 * S, 0.118 * S],
        [0, 0.118 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const portMesh = markNamedPart(makeMesh(`cone_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matFlange));
        portMesh.rotation.z = -sgn * Math.PI * 0.5;
        portMesh.position.set(sgn * (L.rFlange - 0.045 * S), L.portY, 0);
        animGroup.add(portMesh);
    }
    portGeo.dispose();

    // 2. Primary Aerodynamic Nose Cone Fairing Body
    const conePairs = [[0, 0]];
    const coneSteps = 18;
    for (let i = 0; i <= coneSteps; i++) {
        const frac = i / coneSteps;
        const yLocal = frac * L.bodyH;
        const rad = evalConeRadius(L.bodyBotY + yLocal);
        conePairs.push([rad, yLocal]);
    }
    conePairs.push([0, L.bodyH]);
    const coneBodyGeo = makeLatheProfile(conePairs, 28);
    const coneBody = markNamedPart(makeMesh('cone_fairing_body', coneBodyGeo, matShell));
    coneBody.position.set(0, L.bodyBotY, 0);
    animGroup.add(coneBody);
    coneBodyGeo.dispose();

    // Mid-Body Structural Rib Collar (Below Rotary Zone)
    const ribY = L.bodyBotY + L.bodyH * 0.34;
    const rRib = evalConeRadius(ribY);
    const ribGeo = makeLatheProfile([
        [0, -0.026 * S],
        [rRib + 0.014 * S, -0.026 * S],
        [rRib + 0.018 * S, 0],
        [rRib + 0.012 * S, 0.026 * S],
        [0, 0.026 * S]
    ], 24);
    const midRib = markNamedPart(makeMesh('cone_mid_rib_ring', ribGeo, matTrim));
    midRib.position.set(0, ribY, 0);
    animGroup.add(midRib);
    ribGeo.dispose();

    // 3. Ablative Carbon-Phenolic Thermal Nose Cap
    const capBotY = bodyTopY - 0.022 * S;
    const capGeo = makeLatheProfile([
        [0, 0],
        [L.rCap + 0.012 * S, 0],
        [L.rCap + 0.014 * S, 0.028 * S],
        [L.rCap * 0.86, L.capH * 0.42],
        [L.rCap * 0.56, L.capH * 0.78],
        [L.rCap * 0.24, L.capH * 0.95],
        [0, L.capH]
    ], 22);
    const noseCap = markNamedPart(makeMesh('cone_thermal_cap', capGeo, matThermal));
    noseCap.position.set(0, capBotY, 0);
    animGroup.add(noseCap);
    capGeo.dispose();

    // 4. Continuous Rotary Telemetry Scanner Collar (Zeroed Rest Pose, Unobstructed 360 Sweep)
    const rRotorInner = evalConeRadius(rotorY);
    const rRotorOuter = rRotorInner + 0.032 * S;
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, rotorY, 0], {
        role: 'vfx_spinner',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const rotorRingGeo = makeLatheProfile([
        [0, -0.044 * S],
        [rRotorOuter - 0.008 * S, -0.044 * S],
        [rRotorOuter, -0.026 * S],
        [rRotorOuter, 0.026 * S],
        [rRotorOuter - 0.010 * S, 0.044 * S],
        [0, 0.044 * S]
    ], 24);
    rotorPivot.add(markNamedPart(makeMesh('cone_telemetry_collar', rotorRingGeo, matRotor)));
    rotorRingGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.058 * S, 0.010 * S, 2, roleProfile.smoothness));
    const lensGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const ledGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const podDist = rRotorOuter + 0.014 * S;
        const pod = makeMesh(`cone_sensor_pod_${i + 1}`, podGeo, matTrim);
        pod.position.set(Math.sin(ang) * podDist, 0, Math.cos(ang) * podDist);
        pod.rotation.y = ang;
        rotorPivot.add(pod);

        const lensDist = podDist + 0.022 * S;
        const lens = makeMesh(`cone_sensor_lens_${i + 1}`, lensGeo, matGlass, false);
        lens.position.set(Math.sin(ang) * lensDist, 0.006 * S, Math.cos(ang) * lensDist);
        rotorPivot.add(lens);

        const led = makeMesh(`cone_sensor_led_${i + 1}`, ledGeo, matGlow, false);
        led.position.set(Math.sin(ang) * (podDist + 0.026 * S), -0.016 * S, Math.cos(ang) * (podDist + 0.026 * S));
        rotorPivot.add(led);
    }
    podGeo.dispose();
    lensGeo.dispose();
    ledGeo.dispose();

    // 5. Front (+Z) Avionics Access Hatch & Aerospace Mission Stencil Decal
    const rBay = evalConeRadius(L.bayY);
    const baySlope = Math.atan2(evalConeRadius(L.bayY - 0.12 * S) - evalConeRadius(L.bayY + 0.12 * S), 0.24 * S);
    const bayPanelGeo = makeRecessedPanel(0.24 * S, 0.20 * S, 0.048 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' });
    const bayPanel = markNamedPart(makeMesh('cone_avionics_bay', bayPanelGeo, matFlange));
    bayPanel.position.set(0, L.bayY, rBay - 0.014 * S);
    bayPanel.rotation.x = -baySlope;
    animGroup.add(bayPanel);
    bayPanelGeo.dispose();

    const matStencil = makeCanvasDecal('mat_cone_stencil_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#F5B82E';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0);
            ctx2d.lineTo(sx + 22, 0);
            ctx2d.lineTo(sx - 18, 42);
            ctx2d.lineTo(sx - 40, 42);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(16, 56, w - 32, h - 72);
        ctx2d.fillStyle = '#F0F5FA';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('AERO-09', w * 0.5, 138, w - 64);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px monospace';
        ctx2d.fillText('FAIRING // PRESSURIZED', w * 0.5, 192, w - 64);
    }, {
        width: 512,
        height: 256,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('cone_mission_stencil', bayPanel, matStencil, [0.18 * S, 0.14 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.020 * S,
        surfaceOffset: 0.004 * S,
        parent: animGroup
    });

    // 6. Rear (-Z) Umbilical Telemetry Raceway Conduit & Circular Pressure Gauge (Hero Asymmetry)
    const conduitTopY = rotorY - 0.14 * S;
    const conduitPts = [];
    for (let i = 0; i <= 6; i++) {
        const yP = L.baseH - 0.01 * S + (i / 6) * (conduitTopY - L.baseH + 0.01 * S);
        const rP = evalConeRadius(yP) + 0.016 * S;
        conduitPts.push([0, yP, -rP]);
    }
    const conduitGeo = makeTaperedTube(conduitPts, [0.036 * S, 0.032 * S, 0.028 * S, 0.024 * S], 14, 8, {
        profile: 'd_trim',
        aspect: 0.72,
        normalHint: [0, 0, -1],
        capEnds: true
    });
    const conduitMesh = markNamedPart(makeMesh('cone_rear_umbilical_raceway', conduitGeo, matTrim));
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    const jBoxY = L.bayY - 0.04 * S;
    const rJBox = evalConeRadius(jBoxY);
    const jBox = markNamedPart(makeMesh('cone_pressure_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.16 * S, 0.08 * S, 0.016 * S, 2, roleProfile.smoothness)), matFlange));
    jBox.position.set(0.06 * S, jBoxY, -(rJBox + 0.012 * S));
    animGroup.add(jBox);

    const gaugeCapGeo = makeLatheProfile([
        [0, 0],
        [L.rGauge, 0],
        [L.rGauge, 0.024 * S],
        [L.rGauge * 0.88, 0.028 * S],
        [0, 0.028 * S]
    ], 16);
    gaugeCapGeo.rotateX(-Math.PI * 0.5);
    const gaugeBody = markNamedPart(makeMesh('cone_pressure_gauge_body', gaugeCapGeo, matRotor));
    gaugeBody.position.set(0.06 * S, jBoxY, -(rJBox + 0.044 * S));
    animGroup.add(gaugeBody);
    gaugeCapGeo.dispose();

    const matGauge = makeCanvasDecal('mat_cone_pressure_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B6B';
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.4, 0.7);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 28px monospace';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
    }, {
        width: 256,
        height: 256,
        clipCircle: true,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    const gaugeDialDiam = L.rGauge * 1.72;
    mountSurfaceDecal('cone_pressure_gauge_dial', gaugeBody, matGauge, [gaugeDialDiam, gaugeDialDiam], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
    });

    // Asymmetric RCS Attitude Control Thruster Pod (Side-Rear -X/-Z)
    const rcsY = L.bodyBotY + L.bodyH * 0.46;
    const rRcs = evalConeRadius(rcsY);
    const rcsPod = markNamedPart(makeMesh('cone_rcs_thruster_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.125 * S, 0.076 * S, 0.016 * S, 2, roleProfile.smoothness)), matTrim));
    rcsPod.position.set(-(rRcs + 0.012 * S), rcsY, -0.02 * S);
    animGroup.add(rcsPod);

    const rcsNozzleGeo = makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.028 * S, 0.042 * S],
        [0.020 * S, 0.042 * S],
        [0, 0.010 * S]
    ], 12);
    for (const dirY of [-1, 1]) {
        const noz = makeMesh(`cone_rcs_nozzle_${dirY > 0 ? 'up' : 'dn'}`, rcsNozzleGeo, matFlange);
        noz.position.set(-(rRcs + 0.024 * S), rcsY + dirY * 0.056 * S, -0.02 * S);
        if (dirY < 0) noz.rotation.z = Math.PI;
        animGroup.add(noz);
    }
    rcsNozzleGeo.dispose();

    // 7. Configurable Aerodynamic Stabilizer Strake Fins (0, 2, 4, or 6)
    if (finCount > 0) {
        const finAnglesDeg = finCount === 2
            ? [90, 270]
            : (finCount === 4 ? [45, 135, 225, 315] : [30, 90, 150, 210, 270, 330]);
        const finY0 = L.bodyBotY + 0.05 * S;
        const finH = 0.46 * S;
        const finSpan = 0.21 * S;
        const finPts = [
            [0, 0],
            [finSpan, 0.03 * S],
            [finSpan * 0.84, finH * 0.34],
            [0.025 * S, finH],
            [-0.04 * S, finH],
            [-0.04 * S, 0]
        ];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.026 * S, 0.008 * S, { axis: 'x', bevelSegments: 2 }));
        const finBracketGeo = makeRoundedBox(0.056 * S, 0.14 * S, 0.068 * S, 0.010 * S, 2, roleProfile.smoothness);
        const tipLedGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

        for (let i = 0; i < finAnglesDeg.length; i++) {
            const rad = (finAnglesDeg[i] * Math.PI) / 180;
            const rRoot = evalConeRadius(finY0 + finH * 0.35) - 0.022 * S;
            const fin = markNamedPart(makeMesh(`cone_aero_fin_${i + 1}`, finGeo, matTrim));
            fin.position.set(Math.sin(rad) * rRoot, finY0, Math.cos(rad) * rRoot);
            fin.rotation.y = rad;
            animGroup.add(fin);

            const rBrk = evalConeRadius(finY0 + 0.08 * S);
            const brk = makeMesh(`cone_fin_root_bracket_${i + 1}`, finBracketGeo, matFlange);
            brk.position.set(Math.sin(rad) * rBrk, finY0 + 0.08 * S, Math.cos(rad) * rBrk);
            brk.rotation.y = rad;
            animGroup.add(brk);

            const rTip = rRoot + finSpan * 0.94;
            const tipLed = makeMesh(`cone_fin_beacon_${i + 1}`, tipLedGeo, matGlow, false);
            tipLed.position.set(Math.sin(rad) * rTip, finY0 + finH * 0.20, Math.cos(rad) * rTip);
            animGroup.add(tipLed);
        }
        finGeo.dispose();
        finBracketGeo.dispose();
        tipLedGeo.dispose();
    }

    // 8. Configurable Pitot-Static Telemetry Nose Probe
    let apexY = capBotY + L.capH;
    if (hasTelemetryProbe) {
        const probeBaseY = capBotY + L.capH - 0.024 * S;
        const probeGeo = makeLatheProfile([
            [0, 0],
            [0.038 * S, 0],
            [0.032 * S, 0.055 * S],
            [0.018 * S, 0.065 * S],
            [0.014 * S, L.probeH * 0.68],
            [0.008 * S, L.probeH * 0.94],
            [0, L.probeH]
        ], 14);
        const probeMesh = markNamedPart(makeMesh('cone_telemetry_probe', probeGeo, matFlange));
        probeMesh.position.set(0, probeBaseY, 0);
        animGroup.add(probeMesh);
        probeGeo.dispose();

        const alphaVaneGeo = makeBeveledExtrude([
            [0, 0],
            [0.044 * S, 0.006 * S],
            [0.032 * S, 0.036 * S],
            [-0.008 * S, 0.048 * S],
            [-0.008 * S, 0]
        ], 0.008 * S, 0.002 * S, { axis: 'x', bevelSegments: 1 });
        for (let v = 0; v < 3; v++) {
            const ang = (v / 3) * Math.PI * 2;
            const vane = makeMesh(`cone_probe_vane_${v + 1}`, alphaVaneGeo, matRotor);
            vane.position.set(Math.sin(ang) * 0.012 * S, probeBaseY + L.probeH * 0.44, Math.cos(ang) * 0.012 * S);
            vane.rotation.y = ang;
            animGroup.add(vane);
        }
        alphaVaneGeo.dispose();

        const apexBeacon = makeMesh('cone_probe_apex_beacon', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false);
        apexBeacon.position.set(0, probeBaseY + L.probeH + 0.008 * S, 0);
        animGroup.add(apexBeacon);
        apexY = probeBaseY + L.probeH + 0.026 * S;
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [-(L.rFlange + 0.075 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rFlange + 0.075 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('nose_tip_fx', animGroup, [0, apexY, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_nose_cone_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(baseFlange, { name: 'col_nose_cone_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });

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