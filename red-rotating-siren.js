// Asset: red_rotating_siren | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Industrial rotating warning beacon with spinning parabolic reflector, Fresnel dome, guard cage & optional klaxon horn.

export const meta = {
    id: 'red_rotating_siren',
    name: 'Red Rotating Siren',
    pack: 'factory_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'emergency_beacon', 'pipe_ports'],
    sceneTags: ['siren', 'beacon', 'alarm', 'emergency', 'factory', 'warning', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_alert', options: ['crimson_alert', 'hazard_amber', 'cobalt_industrial'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        domeHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.04 },
        cageBars: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 2 },
        hasAlarmHorn: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Alert Beacon', values: { colorway: 'crimson_alert', accentColor: '', domeHeight: 0.44, cageBars: 4, hasAlarmHorn: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Uncaged Siren', values: { colorway: 'crimson_alert', accentColor: '', domeHeight: 0.34, cageBars: 0, hasAlarmHorn: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 6-Bar Hazard Siren', values: { colorway: 'hazard_amber', accentColor: '', domeHeight: 0.56, cageBars: 6, hasAlarmHorn: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Active Lockdown', values: { colorway: 'crimson_alert', accentColor: '#FF2A3C', domeHeight: 0.48, cageBars: 6, hasAlarmHorn: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Cobalt Twin-Bar Beacon', values: { colorway: 'cobalt_industrial', accentColor: '#FF5E3A', domeHeight: 0.48, cageBars: 2, hasAlarmHorn: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['industrial_control_console', 'factory_airlock_door', 'wall_emergency_pull_station', 'warning_hazard_bollard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeRecessedPanel, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_alert', 'hazard_amber', 'cobalt_industrial'], 'crimson_alert');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const domeHeightRaw = clamp(options.domeHeight, 0.34, 0.56, 0.44);
    const cageBars = clampInt(options.cageBars, 0, 6, 4);
    const hasAlarmHorn = options.hasAlarmHorn !== undefined ? Boolean(options.hasAlarmHorn) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, domeHeight: domeHeightRaw, cageBars, hasAlarmHorn, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crimson_alert: { housing: '#363D47', trim: '#C4CCD4', brass: '#D4A24C', dome: '#E52535', glow: '#FF2E43', rubber: '#22262E', accent: '#C93B4B' },
        hazard_amber: { housing: '#3E434C', trim: '#D0D6DC', brass: '#E0A838', dome: '#F29618', glow: '#FFAA2C', rubber: '#23262C', accent: '#E69B24' },
        cobalt_industrial: { housing: '#323B48', trim: '#B8C4D0', brass: '#C8A054', dome: '#2678E8', glow: '#38B6FF', rubber: '#1F242D', accent: '#2F6FD6' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_alert;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        padH: 0.036 * S,
        rPad: 0.33 * S,
        flangeH: 0.068 * S,
        rFlange: 0.315 * S,
        housingH: 0.25 * S,
        rHousing: 0.235 * S,
        collarH: 0.056 * S,
        rCollar: 0.248 * S,
        rDome: 0.205 * S,
        domeH: domeHeightRaw * S,
        rCage: 0.242 * S,
        jBoxW: 0.145 * S,
        jBoxH: 0.175 * S,
        jBoxD: 0.185 * S,
        rHornOpen: 0.105 * S,
        hornLen: 0.24 * S,
        housingBaseY: (0.036 + 0.068 - 0.010) * S,
        housingMidY: (0.036 + 0.068 - 0.010 + 0.125) * S,
        collarBaseY: (0.036 + 0.068 - 0.010 + 0.25 - 0.010) * S,
        domeBaseY: (0.036 + 0.068 - 0.010 + 0.25 + 0.038) * S,
        rotorY: (0.036 + 0.068 - 0.010 + 0.25 + 0.044) * S,
        cageBars,
        hasAlarmHorn
    });

    const matRubber = makeMat('mat_siren_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', weathering: roleProfile.weatheringPreset
    });
    const matHousing = makeMat('mat_siren_housing', 'primary_surface', {
        color: pal.housing, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matSteel = makeMat('mat_siren_steel', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBrass = makeMat('mat_siren_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRotorMetal = makeMat('mat_siren_rotor_chrome', 'metal_hardware', {
        color: '#DCE4EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_y'
    });
    const matRotorBrass = makeMat('mat_siren_rotor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matAccent = makeMat('mat_siren_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.36, metalness: 0.25
    });
    const matDome = makeMat('mat_siren_dome', 'glass_clear', {
        color: pal.dome, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.58 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.58,
        nightUseAccent: true, renderOrder: 6, transparentLayer: 'outer'
    });
    const matBulb = makeMat('mat_siren_bulb', 'emissive_core', {
        color: '#FFF4E0', roughness: 0.10, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.1 : 0.55,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.55, nightEmissive: glowHex, nightEmissiveIntensity: 2.1,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_alert;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_siren_housing) matByName.mat_siren_housing.color.set(p.housing);
        if (matByName.mat_siren_steel) matByName.mat_siren_steel.color.set(p.trim);
        if (matByName.mat_siren_brass) matByName.mat_siren_brass.color.set(p.brass);
        if (matByName.mat_siren_rotor_brass) matByName.mat_siren_rotor_brass.color.set(p.brass);
        if (matByName.mat_siren_accent) matByName.mat_siren_accent.color.set(p.accent);
        if (matByName.mat_siren_dome) {
            matByName.mat_siren_dome.color.set(p.dome);
            setDayEmissive(matByName.mat_siren_dome, g, 0.12);
            setNightEmissive(matByName.mat_siren_dome, g, 0.58);
        }
        if (matByName.mat_siren_bulb) {
            setDayEmissive(matByName.mat_siren_bulb, g, 0.55);
            setNightEmissive(matByName.mat_siren_bulb, g, 2.1);
        }
    });

    // 1. Heavy Rubber Dampening Pad & Cast-Iron Mounting Flange
    const padGeo = makeLatheProfile([
        [0, 0], [L.rPad * 0.96, 0], [L.rPad, L.padH * 0.35],
        [L.rPad * 0.98, L.padH], [0, L.padH]
    ], 20);
    const rubberPad = markNamedPart(makeMesh('siren_rubber_pad', padGeo, matRubber));
    animGroup.add(rubberPad);

    const flangeGeo = makeLatheProfile([
        [0, 0], [L.rFlange, 0], [L.rFlange, L.flangeH * 0.52],
        [L.rFlange * 0.92, L.flangeH * 0.72], [L.rHousing * 1.08, L.flangeH], [0, L.flangeH]
    ], 20);
    const baseFlange = markNamedPart(makeMesh('siren_base_flange', flangeGeo, matHousing));
    baseFlange.position.set(0, L.padH - 0.008 * S, 0);
    animGroup.add(baseFlange);

    const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.6));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rBolt = L.rFlange * 0.84;
        const bolt = makeMesh(`siren_base_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.position.set(Math.cos(ang) * rBolt, L.padH + L.flangeH * 0.56, Math.sin(ang) * rBolt);
        bolt.rotation.y = ang;
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // 2. Stepped Motor Housing, Cooling Ribs & Locking Collar
    const housingGeo = makeLatheProfile([
        [0, 0], [L.rHousing * 1.04, 0], [L.rHousing * 1.04, L.housingH * 0.16],
        [L.rHousing, L.housingH * 0.22], [L.rHousing, L.housingH * 0.84],
        [L.rHousing * 1.05, L.housingH * 0.90], [L.rHousing * 1.05, L.housingH], [0, L.housingH]
    ], 22);
    const motorHousing = markNamedPart(makeMesh('siren_motor_housing', housingGeo, matHousing));
    motorHousing.position.set(0, L.housingBaseY, 0);
    animGroup.add(motorHousing);

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.housingH * 0.72, 0.056 * S, 0.008 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rib = makeMesh(`siren_cooling_rib_${i + 1}`, ribGeo, matHousing);
        rib.position.set(Math.cos(ang) * (L.rHousing + 0.008 * S), L.housingMidY, Math.sin(ang) * (L.rHousing + 0.008 * S));
        rib.rotation.y = -ang + Math.PI * 0.5;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar, 0], [L.rCollar, L.collarH * 0.65],
        [L.rCollar * 0.94, L.collarH], [L.rDome * 0.92, L.collarH], [0, L.collarH]
    ], 22);
    const collarRing = markNamedPart(makeMesh('siren_collar_ring', collarGeo, matSteel));
    collarRing.position.set(0, L.collarBaseY, 0);
    animGroup.add(collarRing);

    // 3. Asymmetric Side Conduit Junction Box (-X), Hazard Nameplate & Voltage Gauge
    const jBoxX = -(L.rHousing + L.jBoxW * 0.5 + 0.032 * S);
    const jBox = markNamedPart(makeMesh('siren_junction_box', bakeConvexEdgeHighlight(makeRoundedBox(L.jBoxW, L.jBoxH, L.jBoxD, 0.016 * S, 2, 2.5)), matHousing));
    jBox.position.set(jBoxX, L.housingMidY, 0);
    animGroup.add(jBox);

    makeStrutBetween('siren_junction_neck', [-L.rHousing * 0.88, L.housingMidY, 0], [jBoxX + L.jBoxW * 0.42, L.housingMidY, 0], 0.042 * S, matSteel, { embed: 0.016 * S, radialSeg: 10, parent: animGroup });

    const matWarnPlate = makeCanvasDecal('mat_siren_warn_plate', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B2028';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A822';
        ctx2d.fillRect(0, 0, w, h * 0.22);
        ctx2d.fillRect(0, h * 0.78, w, h * 0.22);
        ctx2d.fillStyle = '#1B2028';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx2d.beginPath();
            ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 20, 0);
            ctx2d.lineTo(sx + 4, h * 0.22); ctx2d.lineTo(sx - 16, h * 0.22);
            ctx2d.closePath(); ctx2d.fill();
            ctx2d.beginPath();
            ctx2d.moveTo(sx, h * 0.78); ctx2d.lineTo(sx + 20, h * 0.78);
            ctx2d.lineTo(sx + 4, h); ctx2d.lineTo(sx - 16, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CAUTION', w * 0.5, h * 0.42, w * 0.84);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('ALERT 240V', w * 0.5, h * 0.62, w * 0.84);
    }, { width: 256, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });
    mountSurfaceDecal('siren_warning_plate', jBox, matWarnPlate, [L.jBoxW * 0.78, L.jBoxH * 0.74], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rGauge = 0.056 * S;
    const gaugeBezelGeo = new THREE.TorusGeometry(rGauge, 0.009 * S, 8, 16);
    gaugeBezelGeo.rotateY(Math.PI * 0.5);
    const gaugeBezel = makeMesh('siren_gauge_bezel', gaugeBezelGeo, matBrass);
    gaugeBezel.position.set(jBoxX - L.jBoxW * 0.5 - 0.005 * S, L.housingMidY, 0);
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_siren_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141820';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#FF3B4E';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.5, 0.65); ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.76, h * 0.34); ctx2d.stroke();
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true });
    mountSurfaceDecal('siren_gauge_dial', jBox, matGauge, [rGauge * 1.80, rGauge * 1.80], { face: '-x', shape: 'circle', surfaceOffset: 0.0048 * S, parent: animGroup });

    // Conduit Pipe Flanges (port_a on -X under junction box, port_b on +X of housing)
    const pipeFlangeGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.022 * S], [0.036 * S, 0.022 * S],
        [0.036 * S, 0.075 * S], [0.024 * S, 0.075 * S], [0.024 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const portA = markNamedPart(makeMesh('siren_pipe_port_a', pipeFlangeGeo, matSteel));
    portA.rotation.z = Math.PI * 0.5;
    portA.position.set(jBoxX - L.jBoxW * 0.48, L.housingBaseY + 0.045 * S, 0);
    animGroup.add(portA);

    const portB = markNamedPart(makeMesh('siren_pipe_port_b', pipeFlangeGeo, matSteel));
    portB.rotation.z = -Math.PI * 0.5;
    portB.position.set(L.rHousing - 0.006 * S, L.housingBaseY + 0.065 * S, 0);
    animGroup.add(portB);
    pipeFlangeGeo.dispose();

    // 4. Rear (-Z) Recessed Kill-Switch Panel for Back-3/4 Detail
    const rearPanelGeo = makeRecessedPanel(0.16 * S, 0.13 * S, 0.044 * S, 0.020 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
    const rearPanel = markNamedPart(makeMesh('siren_rear_panel', rearPanelGeo, matHousing));
    rearPanel.position.set(0, L.housingMidY, -(L.rHousing + 0.006 * S));
    animGroup.add(rearPanel);

    const switchLever = makeMesh('siren_kill_switch', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.064 * S, 0.036 * S, 0.006 * S, 1, 2.5)), matAccent);
    switchLever.position.set(0, L.housingMidY + 0.006 * S, -(L.rHousing + 0.026 * S));
    switchLever.rotation.x = 0.28;
    animGroup.add(switchLever);

    // 5. Internal Rotating Parabolic Reflector & Halogen Core (rotor_pivot)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 96, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const rRotorPlate = L.rDome * 0.72;
    const rotorPlateGeo = makeLatheProfile([
        [0, 0], [rRotorPlate, 0], [rRotorPlate, 0.022 * S],
        [rRotorPlate * 0.88, 0.032 * S], [0, 0.032 * S]
    ], 18);
    rotorPivot.add(markNamedPart(makeMesh('siren_rotor_plate', rotorPlateGeo, matRotorBrass)));

    const spindleH = L.domeH * 0.42;
    const spindleGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.026 * S, spindleH * 0.75], [0.036 * S, spindleH], [0, spindleH]
    ], 12);
    const rotorSpindle = makeMesh('siren_rotor_spindle', spindleGeo, matRotorMetal);
    rotorSpindle.position.set(0, 0.022 * S, 0);
    rotorPivot.add(rotorSpindle);

    const bulbSocketGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.044 * S, 0.036 * S], [0.034 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const bulbSocket = makeMesh('siren_bulb_socket', bulbSocketGeo, matRotorBrass);
    bulbSocket.position.set(0, spindleH + 0.016 * S, 0);
    rotorPivot.add(bulbSocket);

    const bulbGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0.010 * S], [0.046 * S, 0.048 * S],
        [0.042 * S, 0.092 * S], [0.022 * S, 0.118 * S], [0, 0.126 * S]
    ], 14);
    const halogenBulb = markNamedPart(makeMesh('siren_halogen_bulb', bulbGeo, matBulb, false));
    halogenBulb.position.set(0, spindleH + 0.056 * S, 0);
    rotorPivot.add(halogenBulb);

    // Parabolic reflector dish behind bulb (-Z of rotor, opens toward +Z) + balanced rear counterweight
    const dishH = Math.min(L.domeH * 0.54, 0.24 * S);
    const dishW = L.rDome * 1.12;
    const reflectorGeo = makeCurvedPatch(dishW, dishH, 0.014 * S, 1.35, 0.65, { segX: 12, segY: 10, oval: 0.72 });
    const reflectorDish = markNamedPart(makeMesh('siren_reflector_dish', reflectorGeo, matRotorMetal));
    reflectorDish.position.set(0, spindleH + 0.11 * S, -0.058 * S);
    reflectorDish.rotation.y = Math.PI;
    rotorPivot.add(reflectorDish);

    const counterweightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.054 * S, 0.008 * S, 1, 2.5));
    const counterweight = makeMesh('siren_reflector_counterweight', counterweightGeo, matRotorBrass);
    counterweight.position.set(0, 0.046 * S, 0.068 * S);
    rotorPivot.add(counterweight);

    // 6. Translucent Ribbed Red Fresnel Dome & Top Cap Finial
    const domeProfile = [
        [0, 0],
        [L.rDome, 0],
        [L.rDome, L.domeH * 0.56],
        [L.rDome * 0.96, L.domeH * 0.72],
        [L.rDome * 0.82, L.domeH * 0.86],
        [L.rDome * 0.54, L.domeH * 0.96],
        [L.rDome * 0.24, L.domeH * 0.995],
        [0, L.domeH]
    ];
    const domeGeo = makeLatheProfile(domeProfile, 26);
    const redDome = markNamedPart(makeMesh('siren_red_dome', domeGeo, matDome, false));
    redDome.position.set(0, L.domeBaseY, 0);
    animGroup.add(redDome);

    for (let r = 0; r < 3; r++) {
        const ringY = L.domeBaseY + L.domeH * (0.20 + r * 0.16);
        const fresnelGeo = new THREE.TorusGeometry(L.rDome + 0.005 * S, 0.007 * S, 6, 24);
        fresnelGeo.rotateX(Math.PI * 0.5);
        const fresnelRing = makeMesh(`siren_fresnel_ring_${r + 1}`, fresnelGeo, matDome, false);
        fresnelRing.position.set(0, ringY, 0);
        animGroup.add(fresnelRing);
        fresnelGeo.dispose();
    }

    const capGeo = makeLatheProfile([
        [0, 0], [0.066 * S, 0], [0.062 * S, 0.018 * S], [0.036 * S, 0.034 * S], [0, 0.038 * S]
    ], 14);
    const domeCap = markNamedPart(makeMesh('siren_dome_cap', capGeo, matBrass));
    domeCap.position.set(0, L.domeBaseY + L.domeH - 0.006 * S, 0);
    animGroup.add(domeCap);

    // 7. Optional Protective Steel Wire Guard Cage (structure knob: cageBars)
    if (cageBars > 0) {
        const rTopHalo = L.rDome * 0.52;
        const cageTopY = L.domeBaseY + L.domeH + 0.024 * S;
        const topHaloGeo = new THREE.TorusGeometry(rTopHalo, 0.012 * S, 8, 22);
        topHaloGeo.rotateX(Math.PI * 0.5);
        const topHalo = markNamedPart(makeMesh('siren_cage_top_halo', topHaloGeo, matSteel));
        topHalo.position.set(0, cageTopY, 0);
        animGroup.add(topHalo);
        topHaloGeo.dispose();

        const midRingGeo = new THREE.TorusGeometry(L.rCage, 0.011 * S, 8, 24);
        midRingGeo.rotateX(Math.PI * 0.5);
        const midRing = makeMesh('siren_cage_mid_ring', midRingGeo, matSteel);
        midRing.position.set(0, L.domeBaseY + L.domeH * 0.44, 0);
        animGroup.add(midRing);
        midRingGeo.dispose();

        for (let b = 0; b < cageBars; b++) {
            const ang = (b * Math.PI * 2) / cageBars + Math.PI * 0.25;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const pts = [
                [c * (L.rCollar * 0.94), L.collarBaseY + L.collarH * 0.55, s * (L.rCollar * 0.94)],
                [c * L.rCage, L.domeBaseY + L.domeH * 0.22, s * L.rCage],
                [c * L.rCage, L.domeBaseY + L.domeH * 0.56, s * L.rCage],
                [c * (L.rCage * 0.88), L.domeBaseY + L.domeH * 0.84, s * (L.rCage * 0.88)],
                [c * rTopHalo, cageTopY, s * rTopHalo]
            ];
            const barGeo = makeTaperedTube(pts, 0.012 * S, 12, 8, { capEnds: true });
            const barMesh = makeMesh(`siren_cage_bar_${b + 1}`, barGeo, matSteel);
            animGroup.add(barMesh);
        }
    }

    // 8. Optional Side Acoustic Klaxon Horn (structure knob: hasAlarmHorn)
    if (hasAlarmHorn) {
        const hornX = L.rHousing + 0.145 * S;
        const hornY = L.housingMidY + 0.055 * S;
        makeStrutBetween('siren_horn_bracket', [L.rHousing * 0.90, L.housingMidY + 0.025 * S, 0], [hornX, hornY, -0.02 * S], 0.022 * S, matSteel, { embed: 0.015 * S, radialSeg: 8, parent: animGroup });

        const hornBellGeo = makeLatheProfile([
            [0, 0], [0.052 * S, 0], [0.056 * S, 0.065 * S], [0.036 * S, 0.088 * S],
            [0.054 * S, 0.145 * S], [L.rHornOpen, L.hornLen],
            [L.rHornOpen - 0.012 * S, L.hornLen], [0.042 * S, 0.140 * S],
            [0.024 * S, 0.095 * S], [0, 0.095 * S]
        ], 18);
        hornBellGeo.rotateX(Math.PI * 0.5);
        const hornBell = markNamedPart(makeMesh('siren_klaxon_horn', hornBellGeo, matAccent));
        hornBell.position.set(hornX, hornY, -0.08 * S);
        animGroup.add(hornBell);

        const phasePlugGeo = makeLatheProfile([
            [0, 0], [0.022 * S, 0], [0.018 * S, 0.052 * S], [0, 0.064 * S]
        ], 10);
        phasePlugGeo.rotateX(Math.PI * 0.5);
        const phasePlug = makeMesh('siren_horn_phase_plug', phasePlugGeo, matBrass);
        phasePlug.position.set(hornX, hornY, 0.035 * S);
        animGroup.add(phasePlug);

        const hornRingGeo = new THREE.TorusGeometry(L.rHornOpen - 0.004 * S, 0.009 * S, 8, 18);
        const hornRing = makeMesh('siren_horn_rim', hornRingGeo, matSteel);
        hornRing.position.set(hornX, hornY, L.hornLen - 0.08 * S);
        animGroup.add(hornRing);
        hornRingGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('port_a', animGroup, [jBoxX - L.jBoxW * 0.48 - 0.075 * S, L.housingBaseY + 0.045 * S, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.rHousing + 0.068 * S, L.housingBaseY + 0.065 * S, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
    addSocket('vfx_emitter', animGroup, [0, L.domeBaseY + L.domeH + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider([rubberPad, baseFlange, motorHousing, jBox], { name: 'col_siren_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider([collarRing, redDome, domeCap], { name: 'col_siren_dome', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'mechanism' });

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