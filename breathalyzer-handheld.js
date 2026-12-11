// Asset: breathalyzer_handheld | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'breathalyzer_handheld',
    name: 'Rakyat Digital Handheld Breathalyzer',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'usable_tool', 'diagnostic_scanner'],
    sceneTags: ['breathalyzer', 'device', 'scanner', 'detective', 'gadget', 'modern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        condition: { type: 'select', group: 'style', default: 'pristine', options: ['pristine', 'field_worn', 'tactical'] },
        deviceColor: { type: 'color', group: 'style', default: '' },
        displayFillRatio: { type: 'number', group: 'proportion', default: 0.68, min: 0.0, max: 1.0, step: 0.1 },
        hasSanitaryCap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pristine Officer Unit', values: { condition: 'pristine', deviceColor: '', displayFillRatio: 0.68, hasSanitaryCap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Scout Device', values: { condition: 'field_worn', deviceColor: '#4A5568', displayFillRatio: 0.0, hasSanitaryCap: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elite Squad Analyzer', values: { condition: 'tactical', deviceColor: '#1A202C', displayFillRatio: 0.95, hasSanitaryCap: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Active Scan', values: { condition: 'pristine', deviceColor: '#2F6FD6', displayFillRatio: 0.82, hasSanitaryCap: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sanitary Bare Probe', values: { condition: 'tactical', deviceColor: '#2C7A7B', displayFillRatio: 0.45, hasSanitaryCap: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['forensic_fingerprint_powder', 'evidence_camera_retro', 'magnifying_glass_stylized', 'handcuffs_steel_chrome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const condition = pick(options.condition, ['pristine', 'field_worn', 'tactical'], 'pristine');
    const deviceColor = typeof options.deviceColor === 'string' ? options.deviceColor.trim() : '';
    const displayFillRatio = clamp(options.displayFillRatio, 0.0, 1.0, 0.68);
    const hasSanitaryCap = options.hasSanitaryCap !== undefined ? Boolean(options.hasSanitaryCap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ condition, deviceColor, displayFillRatio, hasSanitaryCap, nightMode, scale: S });

    const PALETTES = {
        pristine: { body: '#EEF5FB', accent: '#2F6FD6', grip: '#525964' },
        field_worn: { body: '#B8C4D0', accent: '#D4A24C', grip: '#3A414A' },
        tactical: { body: '#2E333B', accent: '#C93B4B', grip: '#1E2229' }
    };
    const pal = PALETTES[condition] || PALETTES.pristine;
    const bodyHex = resolveHex(deviceColor, pal.body);

    const L = strictLayout({
        S,
        bodyW: 0.12 * S,
        bodyH: 0.24 * S,
        bodyD: 0.07 * S,
        gripR: 0.035 * S,
        tubeL: 0.13 * S,
        tubeR: 0.016 * S,
        beverS: 2.3
    });

    // Master Materials
    const matBody = makeMat('mat_breath_body', 'primary_surface', { color: bodyHex, roughness: 0.44, metalness: 0.06 });
    const matGrip = makeMat('mat_breath_grip', 'secondary_trim', { color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'knurled_grip' });
    const matMetal = makeMat('mat_breath_metal', 'metal_hardware', { color: '#B8C4D0', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matAccent = makeMat('mat_breath_accent', 'cloth_accent', { color: pal.accent, roughness: 0.35, metalness: 0.10 });
    const matGlass = makeMat('mat_breath_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.35, transparent: true, opacity: 0.45, side: THREE.DoubleSide });
    
    // Status Display / Emissive Bars
    const greenHex = '#00FF66';
    const amberHex = '#FF9E2C';
    const redHex = '#FF3B6B';
    const currentStatusColor = displayFillRatio < 0.40 ? greenHex : (displayFillRatio < 0.75 ? amberHex : redHex);
    const finalEmissiveVal = nightMode ? 1.60 : 0.45;
    
    const matDisplayScreen = makeMat('mat_breath_screen', 'primary_surface', { color: '#101419', roughness: 0.18, metalness: 0.20 });
    const matScreenGraph = makeMat('mat_breath_graph', 'emissive_core', {
        color: currentStatusColor, roughness: 0.20, metalness: 0.05,
        emissive: currentStatusColor, emissiveIntensity: finalEmissiveVal,
        dayEmissive: currentStatusColor, dayEmissiveIntensity: 0.45,
        nightEmissive: currentStatusColor, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.condition] || PALETTES.pristine;
        const b = rHex(applied.deviceColor, p.body);
        const colStatus = applied.displayFillRatio < 0.40 ? greenHex : (applied.displayFillRatio < 0.75 ? amberHex : redHex);
        const emissIntensity = applied.nightMode ? 1.60 : 0.45;

        if (matByName.mat_breath_body) matByName.mat_breath_body.color.set(b);
        if (matByName.mat_breath_grip) matByName.mat_breath_grip.color.set(p.grip);
        if (matByName.mat_breath_accent) matByName.mat_breath_accent.color.set(p.accent);
        if (matByName.mat_breath_graph) {
            matByName.mat_breath_graph.color.set(colStatus);
            setDayEmissive(matByName.mat_breath_graph, colStatus, 0.45);
            setNightEmissive(matByName.mat_breath_graph, colStatus, 1.60);
        }
    });

    // 1. Primary Chassis Structure (Handheld Body)
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.016 * S, 4, L.beverS));
    const mainBody = makeMesh('breath_chassis_main', bodyGeo, matBody);
    mainBody.position.set(0, L.bodyH * 0.5, 0);
    animGroup.add(markNamedPart(mainBody));
    bodyGeo.dispose();

    // Secondary Gripping Inserts
    const gripGeoL = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bodyH * 0.65, L.bodyD * 0.82, 0.008 * S, 3, 2.0));
    const leftGrip = makeMesh('breath_grip_left', gripGeoL, matGrip);
    leftGrip.position.set(-L.bodyW * 0.5 + 0.003 * S, L.bodyH * 0.42, 0);
    animGroup.add(leftGrip);

    const rightGrip = makeMesh('breath_grip_right', gripGeoL, matGrip);
    rightGrip.position.set(L.bodyW * 0.5 - 0.003 * S, L.bodyH * 0.42, 0);
    animGroup.add(rightGrip);
    gripGeoL.dispose();

    // 2. Blowtube Interface Assembly (The Metal Port and Acrylic Breath Inlet)
    const portBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.028 * S, 0.014 * S], [0.020 * S, 0.024 * S], [0, 0.024 * S]
    ], 14));
    const portBase = makeMesh('breath_metal_port_base', portBaseGeo, matMetal);
    portBase.position.set(0, L.bodyH, 0);
    animGroup.add(portBase);
    portBaseGeo.dispose();

    // Translucent Sampling Tube
    const tubeGeo = makeLatheProfile([
        [0, 0], [L.tubeR * 0.72, 0], [L.tubeR, 0.014 * S], [L.tubeR, L.tubeL - 0.010 * S],
        [L.tubeR * 0.86, L.tubeL], [0, L.tubeL]
    ], 14);
    const blowTube = makeMesh('breath_sample_tube', tubeGeo, matGlass);
    blowTube.position.set(0, L.bodyH + 0.018 * S, 0);
    animGroup.add(markNamedPart(blowTube));
    tubeGeo.dispose();

    // Outer Sanitary Cap (Optional structure modifier element)
    if (hasSanitaryCap) {
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.tubeR * 1.15, 0], [L.tubeR * 1.25, 0.024 * S], [L.tubeR * 1.10, 0.045 * S], [0, 0.048 * S]
        ], 14));
        const sanitCap = makeMesh('breath_sanitary_cap', capGeo, matAccent);
        sanitCap.position.set(0, L.bodyH + L.tubeL + 0.012 * S, 0);
        animGroup.add(sanitCap);
        capGeo.dispose();
    }

    // 3. UI Display Screen & LED Status Bars
    const screenW = L.bodyW * 0.76;
    const screenH = L.bodyH * 0.32;
    const screenD = 0.008 * S;
    const screenPanelGeo = makeRoundedBox(screenW, screenH, screenD, 0.006 * S, 2, 2.0);
    const screenPanel = makeMesh('breath_display_screen', screenPanelGeo, matDisplayScreen);
    screenPanel.position.set(0, L.bodyH * 0.70, L.bodyD * 0.50 - 0.002 * S);
    animGroup.add(screenPanel);
    screenPanelGeo.dispose();

    // Visual Graph Bar indicating BAC levels (Scales with displayFillRatio)
    const graphW = screenW * 0.16;
    const graphMaxH = screenH * 0.72;
    const graphH = Math.max(0.008 * S, graphMaxH * displayFillRatio);
    const graphGeo = makeRoundedBox(graphW, graphH, 0.005 * S, 0.003 * S, 1, 2.0);
    const graphBar = makeMesh('breath_screen_graph_bar', graphGeo, matScreenGraph);
    graphBar.position.set(-screenW * 0.28, L.bodyH * 0.70 - (graphMaxH - graphH) * 0.5, L.bodyD * 0.50 + 0.001 * S);
    animGroup.add(graphBar);
    graphGeo.dispose();

    // Side Diagnostic Indicator LEDs
    const ledGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (let i = 0; i < 3; i++) {
        const ledY = L.bodyH * 0.78 - (i * 0.028 * S);
        const ledColorHex = i === 0 ? greenHex : (i === 1 ? amberHex : redHex);
        const isActive = (i === 0 && displayFillRatio > 0.0) || (i === 1 && displayFillRatio >= 0.40) || (i === 2 && displayFillRatio >= 0.75);
        
        const ledMat = makeMat(`mat_breath_led_${i}`, 'emissive_core', {
            color: ledColorHex, roughness: 0.1, metalness: 0.1,
            emissive: ledColorHex, emissiveIntensity: isActive ? (nightMode ? 2.0 : 1.0) : 0.0
        });
        const led = makeMesh(`breath_status_led_${i + 1}`, ledGeo, ledMat);
        led.position.set(screenW * 0.32, ledY, L.bodyD * 0.50 + 0.002 * S);
        animGroup.add(led);
    }
    ledGeo.dispose();

    // 4. Interactive Physical Tactile Buttons (Zeroed offset groups for gameplay press simulation)
    const btnMatA = makeMat('mat_btn_a', 'secondary_trim', { color: pal.accent, roughness: 0.55, metalness: 0.10 });
    const btnMatB = makeMat('mat_btn_b', 'metal_hardware', { color: '#D4A24C', roughness: 0.30, metalness: 0.45 });
    
    const btnGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.008 * S, 12);
    btnGeo.rotateX(Math.PI * 0.5);

    // Primary Power / Test Button (Button A)
    const btnAMesh = makeMesh('breath_button_a_mesh', btnGeo, btnMatA);
    btnAMesh.position.set(-0.026 * S, L.bodyH * 0.34, L.bodyD * 0.50 - 0.001 * S);
    animGroup.add(btnAMesh);

    // Mode Toggle Button (Button B)
    const btnBMesh = makeMesh('breath_button_b_mesh', btnGeo, btnMatB);
    btnBMesh.position.set(0.026 * S, L.bodyH * 0.34, L.bodyD * 0.50 - 0.001 * S);
    animGroup.add(btnBMesh);
    btnGeo.dispose();

    // Plinth/Base Rim Detail
    const baseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, 0.012 * S, L.bodyD * 0.88, 0.006 * S, 2, 2.0));
    const baseCollar = makeMesh('breath_chassis_base', baseCollarGeo, matGrip);
    baseCollar.position.set(0, 0.006 * S, 0);
    animGroup.add(baseCollar);
    baseCollarGeo.dispose();

    // Sockets & Physics Colliders
    addSocket('pickup_grip', animGroup, [0, L.bodyH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('air_intake', animGroup, [0, L.bodyH + L.tubeL, 0], [0, 0, 0], { provides: 'vent_nozzle' });
    
    addAutoCollider(animGroup, { name: 'col_breathalyzer_main', type: 'box', size: [L.bodyW, L.bodyH, L.bodyD], parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}