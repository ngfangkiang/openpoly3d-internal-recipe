// Asset: barcode_scanner | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Description: Handheld ergonomic 3D barcode scanner with scanning laser aperture, high-contrast trigger, and back status LCD.

export const meta = {
    id: 'barcode_scanner',
    name: 'Industrial Barcode Scanner',
    pack: 'retail_shop',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor_or_table', clearanceRadius: 0.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['inspectable', 'interactive_trigger', 'light_source'],
    sceneTags: ['scanner', 'electronics', 'hardware', 'shop', 'warehouse', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_gray', options: ['industrial_gray', 'hazard_yellow', 'clinical_white'] },
        laserIntensity: { type: 'number', group: 'proportion', default: 1.0, min: 0.0, max: 2.0, step: 0.2 },
        hasRubberBumper: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        triggered: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Retail Slate Gray', values: { colorway: 'industrial_gray', laserIntensity: 1.0, hasRubberBumper: true, nightMode: false, triggered: false, scale: 1.0 } },
        compact_min: { label: 'Handy Mini Scanner', values: { colorway: 'clinical_white', laserIntensity: 0.0, hasRubberBumper: false, nightMode: false, triggered: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Warehouse Gun', values: { colorway: 'hazard_yellow', laserIntensity: 1.5, hasRubberBumper: true, nightMode: false, triggered: true, scale: 1.15 } },
        night_or_state: { label: 'Active Night Scan', values: { colorway: 'industrial_gray', laserIntensity: 1.8, hasRubberBumper: true, nightMode: true, triggered: true, scale: 1.0 } },
        alt_silhouette: { label: 'Eco Logistics Orange', values: { colorway: 'hazard_yellow', laserIntensity: 1.0, hasRubberBumper: false, nightMode: false, triggered: false, scale: 1.0 } }
    },
    relatedAssets: ['point_of_sale_terminal', 'electronic_cash_register', 'warehouse_pallet_jack', 'heavy_duty_storage_rack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        inferSpatialPropRoleProfile, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    // 1. Parameter Parsing & Sanitization
    const colorway = pick(options.colorway, ['industrial_gray', 'hazard_yellow', 'clinical_white'], 'industrial_gray');
    const laserIntensity = clamp(options.laserIntensity, 0.0, 2.0, 1.0);
    const hasRubberBumper = options.hasRubberBumper !== undefined ? Boolean(options.hasRubberBumper) : true;
    const nightMode = Boolean(options.nightMode);
    const triggered = Boolean(options.triggered);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, laserIntensity, hasRubberBumper, nightMode, triggered, scale: S });

    // 2. Spatial Prop Role Profile Inference
    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'interactive_prop',
        colorway
    });

    // 3. Color Palettes Configuration
    const PALETTES = {
        industrial_gray: { body: '#4A525D', grip: '#25282D', accent: '#F1B735', glass: '#1B1E22' },
        hazard_yellow: { body: '#E5A922', grip: '#1A1C1E', accent: '#3F444C', glass: '#111316' },
        clinical_white: { body: '#EAEFF2', grip: '#6A727C', accent: '#2F6FD6', glass: '#2C353F' }
    };
    const activePal = PALETTES[colorway] || PALETTES.industrial_gray;
    const laserColor = '#FF3B6B'; // High-vis scanning red laser

    // 4. Dimensional Layout Config
    const L = strictLayout({
        S,
        totalH: 0.18 * S,
        headL: 0.14 * S,
        headW: 0.076 * S,
        headH: 0.062 * S,
        handleH: 0.115 * S,
        handleW: 0.038 * S,
        handleD: 0.044 * S,
        baseW: 0.056 * S,
        baseH: 0.024 * S
    });

    // 5. Materials Synthesis
    const matBody = makeMat('mat_scan_body', 'primary_surface', { color: activePal.body, roughness: 0.44, metalness: 0.06 });
    const matGrip = makeMat('mat_scan_grip', 'secondary_trim', { color: activePal.grip, roughness: 0.72, metalness: 0.02, microKind: 'rubber' });
    const matAccent = makeMat('mat_scan_accent', 'cloth_accent', { color: activePal.accent, roughness: 0.35, metalness: 0.05 });
    const matHardware = makeMat('mat_scan_hardware', 'metal_hardware', { color: '#B8C4D0', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88 });
    const matGlass = makeMat('mat_scan_glass', 'glass_clear', { color: activePal.glass, roughness: 0.08, metalness: 0.45, transparent: true, opacity: 0.5 });
    
    // Laser and status indicators (Decoupled Day/Night and Trigger State logic)
    const activeLaserIntensity = (triggered || nightMode) ? 1.5 * laserIntensity : 0.0;
    const matLaser = makeMat('mat_scan_laser', 'emissive_core', {
        color: laserColor, roughness: 0.15, metalness: 0.10,
        emissive: laserColor, emissiveIntensity: activeLaserIntensity,
        dayEmissive: laserColor, dayEmissiveIntensity: activeLaserIntensity,
        nightEmissive: laserColor, nightEmissiveIntensity: 1.8 * laserIntensity,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const pal = PALETTES[applied.colorway] || PALETTES.industrial_gray;
        if (matByName.mat_scan_body) matByName.mat_scan_body.color.set(pal.body);
        if (matByName.mat_scan_grip) matByName.mat_scan_grip.color.set(pal.grip);
        if (matByName.mat_scan_accent) matByName.mat_scan_accent.color.set(pal.accent);
        
        const currentIntensity = (applied.triggered || applied.nightMode) ? 1.5 * applied.laserIntensity : 0.0;
        if (matByName.mat_scan_laser) {
            setDayEmissive(matByName.mat_scan_laser, laserColor, currentIntensity);
            setNightEmissive(matByName.mat_scan_laser, laserColor, 1.8 * applied.laserIntensity);
        }
    });

    // 6. Sculpting Gun Handle Base and Grip Stack
    // Tapered ergonomic handle with rubber base plinth
    const handleYCenter = L.handleH * 0.5;
    const handleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.baseW * 0.46, 0.01 * S],
        [L.baseW * 0.50, L.baseH],
        [L.handleW * 0.50, L.baseH + 0.015 * S],
        [L.handleW * 0.44, L.handleH * 0.45],
        [L.handleW * 0.48, L.handleH * 0.80],
        [L.handleW * 0.54, L.handleH]
    ], 16));
    const handleMesh = markNamedPart(makeMesh('scanner_handle', handleGeo, matBody));
    handleMesh.position.set(0, 0, 0);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // Secondary rubber grip overlay on front-rear sides of the gun handle
    const frontGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 0.85, L.handleH * 0.72, L.handleD * 0.35, 0.012 * S, 2, 2.5));
    const frontGrip = markNamedPart(makeMesh('handle_front_grip', frontGripGeo, matGrip));
    frontGrip.position.set(0, L.handleH * 0.48, L.handleD * 0.36);
    animGroup.add(frontGrip);
    frontGripGeo.dispose();

    const rearGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW * 0.82, L.handleH * 0.65, L.handleD * 0.28, 0.010 * S, 2, 2.5));
    const rearGrip = markNamedPart(makeMesh('handle_rear_grip', rearGripGeo, matGrip));
    rearGrip.position.set(0, L.handleH * 0.45, -L.handleD * 0.38);
    animGroup.add(rearGrip);
    rearGripGeo.dispose();

    // Heel Charging Contacts (Chunky brass contacts at base floor)
    const contactGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.004 * S, 8);
    for (const sx of [-1, 1]) {
        const contact = makeMesh(`heel_contact_${sx > 0 ? 'l' : 'r'}`, contactGeo, matHardware);
        contact.position.set(sx * 0.012 * S, 0.001 * S, -0.006 * S);
        contact.rotation.x = Math.PI * 0.5;
        animGroup.add(contact);
    }
    contactGeo.dispose();

    // 7. Sculpting Scanner Head & Housing
    const headY = L.handleH;
    const headPivot = markNamedPart(makeOffsetGroup(animGroup, 'scanner_head_group', { pos: [0, headY, -0.012 * S] }));

    // Scanner main shell (Chunky, forward-tapering wedge chassis)
    const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headL, 0.015 * S, 2, { segments: 2, smoothness: 2.4, taper: 0.86, taperAnchor: 'bottom' }));
    const headMesh = markNamedPart(makeMesh('scanner_head_shell', headGeo, matBody));
    headMesh.position.set(0, L.headH * 0.35, 0.016 * S);
    headMesh.rotation.x = 0.12; // Ergonomic forward tilt angle
    headPivot.add(headMesh);
    headGeo.dispose();

    // Protective rubber outer bumper ring around scanner snout
    if (hasRubberBumper) {
        const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 1.06, L.headH * 1.08, 0.018 * S, 0.012 * S, 2, 2.5));
        const bumper = markNamedPart(makeMesh('snout_bumper', bumperGeo, matGrip));
        bumper.position.set(0, L.headH * 0.35 + 0.008 * S, L.headL * 0.5 + 0.014 * S);
        bumper.rotation.x = 0.12;
        headPivot.add(bumper);
        bumperGeo.dispose();
    }

    // 8. Trigger Guard & Trigger Button Assembly
    const triggerPivot = markNamedPart(mountPivotAtLocal('trigger_pivot', animGroup, [0, headY - 0.015 * S, 0.02 * S], {
        role: 'interactive_trigger', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [triggered ? -12 : 0, triggered ? -12 : 0] }
    }));
    
    // Physical spring-back Trigger Button (Hazard Accent Color)
    const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.034 * S, 0.022 * S, 0.006 * S, 2, 2.3));
    const triggerMesh = markNamedPart(makeMesh('scanner_trigger', triggerGeo, matAccent));
    triggerMesh.position.set(0, -0.012 * S, 0.004 * S);
    triggerPivot.add(triggerMesh);
    triggerGeo.dispose();

    // Ergonomic protective knuckle/trigger loop guard
    const guardPoints = [
        [0, headY - 0.004 * S, 0.046 * S],
        [0, headY - 0.045 * S, 0.042 * S],
        [0, headY - 0.052 * S, 0.018 * S]
    ].map(p => new THREE.Vector3(...p));
    const loopGeo = makeBeveledExtrude([
        [-0.006 * S, 0.024 * S],
        [0.006 * S, 0.024 * S],
        [0.006 * S, -0.024 * S],
        [-0.006 * S, -0.024 * S]
    ], 0.02 * S, 0.004 * S, { axis: 'x' });
    const loopMesh = markNamedPart(makeMesh('trigger_guard_loop', loopGeo, matBody));
    loopMesh.position.set(0, headY - 0.035 * S, 0.028 * S);
    animGroup.add(loopMesh);
    loopGeo.dispose();

    // 9. Recessed Optic Bay & Target Laser Emitting Diode
    // Recessed optic mouth panel (pointing forward +Z)
    const aperturePanelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.headW * 0.82, L.headH * 0.80, 0.015 * S, 0.005 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' }));
    const aperturePanel = markNamedPart(makeMesh('optic_bay_housing', aperturePanelGeo, matGrip));
    aperturePanel.position.set(0, L.headH * 0.35 + 0.008 * S, L.headL * 0.5 + 0.016 * S);
    aperturePanel.rotation.x = 0.12;
    headPivot.add(aperturePanel);
    aperturePanelGeo.dispose();

    // Inner protective glass lens cover
    const lensGeo = new THREE.BoxGeometry(L.headW * 0.68, L.headH * 0.65, 0.002 * S);
    const lensMesh = makeMesh('optic_protective_glass', lensGeo, matGlass);
    lensMesh.position.set(0, 0, 0.002 * S);
    aperturePanel.add(lensMesh);
    lensGeo.dispose();

    // Concentrated inner red scan-laser diode core
    const diodeGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 8);
    const diodeMesh = makeMesh('laser_diode_glow', diodeGeo, matLaser);
    diodeMesh.position.set(0, 0, -0.004 * S);
    diodeMesh.rotation.x = Math.PI * 0.5;
    aperturePanel.add(diodeMesh);
    diodeGeo.dispose();

    // Projected active fan-laser guide beam (rendered ONLY when scanner is triggered/actively scanning)
    if (triggered || nightMode) {
        const laserBeamGeo = new THREE.ConeGeometry(0.045 * S, 0.28 * S, 8, 1, true);
        const laserBeam = makeMesh('projected_laser_beam', laserBeamGeo, matLaser, false);
        laserBeam.position.set(0, 0, 0.14 * S);
        laserBeam.rotation.x = Math.PI * 0.5;
        aperturePanel.add(laserBeam);
        laserBeamGeo.dispose();
    }

    // 10. Digital Back Console, LED Signifiers & Decal
    // Status LCD screen decal drawn on back-facing housing frame
    const screenMat = makeCanvasDecal('mat_scanner_lcd', (ctx2d, w, h) => {
        // Screen background
        ctx2d.fillStyle = nightMode ? '#003A47' : '#10151A';
        ctx2d.fillRect(0, 0, w, h);
        
        // LCD border line
        ctx2d.strokeStyle = nightMode ? '#00E5FF' : '#56A846';
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(15, 15, w - 30, h - 30);

        // Render system messages with guaranteed boundary clipping safety
        ctx2d.font = 'bold 36px monospace';
        ctx2d.fillStyle = nightMode ? '#00E5FF' : '#56A846';
        ctx2d.fillText('SYS OK', 45, 80, w - 90);

        ctx2d.font = '24px monospace';
        ctx2d.fillStyle = '#EEF5FB';
        if (triggered) {
            ctx2d.fillStyle = '#FF3B6B';
            ctx2d.fillText('SCANNING...', 45, 150, w - 90);
            ctx2d.font = '18px monospace';
            ctx2d.fillText('UPC: 9780201', 45, 200, w - 90);
        } else {
            ctx2d.fillText('READY TO SCAN', 45, 150, w - 90);
            ctx2d.fillText('BAT: 98%', 45, 200, w - 90);
        }
    }, { width: 256, height: 256, roughness: 0.15, metalness: 0.15 });

    // Placement of the screen on the angled rear head panel of the scanner gun
    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.72, L.headH * 0.72, 0.008 * S, 0.004 * S, 2, 2.5));
    const rearPlate = markNamedPart(makeMesh('back_console_screen', rearPlateGeo, matBody));
    rearPlate.position.set(0, L.headH * 0.42, -L.headL * 0.42);
    rearPlate.rotation.x = -0.46; // Angled back toward scanning operator
    headPivot.add(rearPlate);
    rearPlateGeo.dispose();

    mountSurfaceDecal('scanner_status_lcd', rearPlate, screenMat, [0.038 * S, 0.038 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: headPivot });

    // Round warning system decal on side wall of scanner head shell
    const hazardDecalMat = makeCanvasDecal('mat_laser_warning_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F1B735';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.1);
        ctx2d.lineTo(w * 0.9, h * 0.82);
        ctx2d.lineTo(w * 0.1, h * 0.82);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.fillStyle = '#1A1C1E';
        ctx2d.fillRect(w * 0.46, h * 0.35, w * 0.08, h * 0.26);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.70, w * 0.05, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 128, height: 128, roughness: 0.35, metalness: 0.05 });
    mountSurfaceDecal('laser_warning_symbol', headMesh, hazardDecalMat, [0.024 * S, 0.024 * S], { face: '+x', offsetUV: [0.02 * S, 0.004 * S], surfaceOffset: 0.0045 * S, parent: headPivot });

    // Small physical warning indicator LEDs on top crown
    const ledGeo = new THREE.SphereGeometry(0.0035 * S, 8, 6);
    const matLedGreen = makeMat('mat_led_green', 'emissive_core', {
        color: '#39FF14', roughness: 0.10, metalness: 0.10,
        emissive: '#39FF14', emissiveIntensity: nightMode ? 1.2 : 0.4,
        dayEmissive: '#39FF14', dayEmissiveIntensity: 0.4, nightEmissive: '#39FF14', nightEmissiveIntensity: 1.2
    });
    const indicatorLed = makeMesh('status_indicator_led', ledGeo, matLedGreen);
    indicatorLed.position.set(-0.01 * S, L.headH * 0.88, -0.012 * S);
    headPivot.add(indicatorLed);
    ledGeo.dispose();

    // 11. Sockets & Rigid Colliders
    addSocket('hand_grip_main', animGroup, [0, L.handleH * 0.55, 0.004 * S], [0.12, 0, 0], { provides: 'prop_held' });
    addSocket('scan_laser_beam', headPivot, [0, L.headH * 0.35 + 0.008 * S, L.headL * 0.5 + 0.018 * S], [0.12, 0, 0], { accepts: ['vfx_beam', 'vfx_laser_plane'] });
    addAutoCollider(animGroup, { name: 'col_scanner_total', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}