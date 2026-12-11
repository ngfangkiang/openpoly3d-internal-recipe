// Asset: modular_metal_wall_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Pivot: bottom-center | Grid: 2.0m Locked
// Features: Flush 2m tiling piers, recessed 0.20m vestibule, hinged bulkhead door, viewport & security module

export const meta = {
    id: 'modular_metal_wall_door',
    name: 'Modular Metal Wall Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_door', 'tiling_wall', 'bulkhead_lock'],
    sceneTags: ['modular', 'metal', 'wall', 'door', 'bulkhead', 'industrial', 'scifi', 'facility'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'industrial_slate', options: ['industrial_slate', 'hazard_steel', 'cleanroom_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasSecurityModule: { type: 'boolean', group: 'structure', default: true },
        hasViewportWindow: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Bulkhead Security Door',
            values: { colorway: 'industrial_slate', accentColor: '', wallHeight: 3.0, hasSecurityModule: true, hasViewportWindow: true, openAmount: 0.0, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Utility Door',
            values: { colorway: 'industrial_slate', accentColor: '', wallHeight: 2.6, hasSecurityModule: false, hasViewportWindow: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Open Hazard Door',
            values: { colorway: 'hazard_steel', accentColor: '', wallHeight: 3.4, hasSecurityModule: true, hasViewportWindow: true, openAmount: 0.7, nightMode: false }
        },
        night_or_state: {
            label: 'Night Lockdown Active',
            values: { colorway: 'industrial_slate', accentColor: '#00E5FF', wallHeight: 3.0, hasSecurityModule: true, hasViewportWindow: false, openAmount: 0.3, nightMode: true }
        },
        alt_silhouette: {
            label: 'Cleanroom Facility Door',
            values: { colorway: 'cleanroom_white', accentColor: '#FF9E2C', wallHeight: 3.2, hasSecurityModule: false, hasViewportWindow: true, openAmount: 0.5, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_metal_wall_solid',
        'modular_metal_wall_window',
        'modular_metal_corner_pillar',
        'modular_metal_floor_grate'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['industrial_slate', 'hazard_steel', 'cleanroom_white'], 'industrial_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasSecurityModule = options.hasSecurityModule !== undefined ? Boolean(options.hasSecurityModule) : true;
    const hasViewportWindow = options.hasViewportWindow !== undefined ? Boolean(options.hasViewportWindow) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({
        colorway, accentColor, wallHeight, hasSecurityModule, hasViewportWindow, openAmount, nightMode
    });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        industrial_slate: {
            wall: '#586370',
            trim: '#353C46',
            door: '#7E8A97',
            hardware: '#B8C4D0',
            stripe: '#D4A24C',
            glow: '#00E5FF'
        },
        hazard_steel: {
            wall: '#4D555E',
            trim: '#2D3239',
            door: '#6D7782',
            hardware: '#C2CCD6',
            stripe: '#E09B2D',
            glow: '#FF9E2C'
        },
        cleanroom_white: {
            wall: '#D8E0E8',
            trim: '#4A5564',
            door: '#B7C4D1',
            hardware: '#8E9BAA',
            stripe: '#2F6FD6',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.industrial_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.36,
        corniceH: 0.20,
        doorW: 1.06,
        doorH: 2.04,
        frameW: 0.10,
        frameD: 0.39,
        leafThick: 0.074,
        vestibuleD: 0.24,
        rHinge: 0.022,
        rBolt: 0.015,
        rConduit: 0.024
    });

    const smooth = roleProfile.smoothness || 2.45;
    const matWall = makeMat('mat_metal_wall', 'primary_surface', {
        color: pal.wall,
        roughness: 0.72,
        metalness: 0.22,
        hdrMetalness: 0.42,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_metal_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.14,
        hdrMetalness: 0.32,
        microTexture: true,
        microKind: 'metal',
        aoYRange: [0, L.wallH]
    });
    const matDoor = makeMat('mat_metal_door', 'primary_surface', {
        color: pal.door,
        roughness: 0.46,
        metalness: 0.48,
        hdrMetalness: 0.80,
        microTexture: true,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matHardware = makeMat('mat_metal_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matStripe = makeMat('mat_metal_stripe', 'secondary_trim', {
        color: pal.stripe,
        roughness: 0.54,
        metalness: 0.12
    });
    const matGlass = makeMat('mat_viewport_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.46,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matGlow = makeMat('mat_status_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.05,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matDoorDecal = makeCanvasDecal('mat_bulkhead_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#242A32';
        ctx.fillRect(16, 18, w - 32, 34);
        ctx.fillStyle = pal.stripe;
        for (let sx = 24; sx < w - 40; sx += 36) {
            ctx.beginPath();
            ctx.moveTo(sx, 18);
            ctx.lineTo(sx + 18, 18);
            ctx.lineTo(sx + 6, 52);
            ctx.lineTo(sx - 12, 52);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#E6EEF6';
        ctx.font = 'bold 46px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-04', w * 0.5, 118, w - 48);
        ctx.fillStyle = pal.stripe;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('BULKHEAD ACCESS', w * 0.5, 174, w - 56);
        ctx.strokeStyle = '#D0DAE5';
        ctx.lineWidth = 4;
        ctx.strokeRect(18, 66, w - 36, 146);
    }, { width: 512, height: 256, roughness: 0.62, metalness: 0.06, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.industrial_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_metal_wall) matByName.mat_metal_wall.color.set(p.wall);
        if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.trim);
        if (matByName.mat_metal_door) matByName.mat_metal_door.color.set(p.door);
        if (matByName.mat_metal_hardware) matByName.mat_metal_hardware.color.set(p.hardware);
        if (matByName.mat_metal_stripe) matByName.mat_metal_stripe.color.set(p.stripe);
        if (matByName.mat_status_glow) {
            matByName.mat_status_glow.color.set(g);
            setDayEmissive(matByName.mat_status_glow, g, 0.35);
            setNightEmissive(matByName.mat_status_glow, g, 1.55);
        }
    });

    // --- 1. Primary 2.000m Grid-Locked Wall Piers, Header & Cornice ---
    const sidePierW = (L.wallW - L.doorW) * 0.5;
    const pierH = L.wallH - L.corniceH;
    const pierGeo = makeRoundedBox(sidePierW, pierH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] });
    const dadoGeo = makeRoundedBox(sidePierW - 0.016, L.dadoH, L.wallD + 0.036, 0.010, 1, smooth);
    const frontRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, pierH - L.dadoH - 0.12, 0.022, 0.006, 1, smooth));
    const rearButtressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, pierH - 0.06, 0.048, 0.008, 1, smooth));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);

        const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matWall));
        pier.position.set(pierX, pierH * 0.5, 0);
        animGroup.add(pier);

        const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
        dado.position.set(pierX, L.dadoH * 0.5, 0);
        animGroup.add(dado);

        const rib = makeMesh(`pier_rib_${tag}`, frontRibGeo, matTrim);
        rib.position.set(sgn * 0.86, L.dadoH + (pierH - L.dadoH - 0.12) * 0.5 + 0.04, L.wallD * 0.5 + 0.008);
        animGroup.add(rib);

        const buttress = makeMesh(`rear_buttress_${tag}`, rearButtressGeo, matTrim);
        buttress.position.set(sgn * 0.80, pierH * 0.5, -(L.wallD * 0.5 + 0.020));
        animGroup.add(buttress);
    }
    pierGeo.dispose();
    dadoGeo.dispose();
    frontRibGeo.dispose();
    rearButtressGeo.dispose();

    const headerH = pierH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matWall
    ));
    headerMesh.position.set(0, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const headerBand = makeMesh(
        'wall_header_stripe',
        makeRoundedBox(L.doorW - 0.04, 0.055, L.wallD + 0.024, 0.006, 1, smooth),
        matStripe
    );
    headerBand.position.set(0, L.doorH + Math.min(headerH * 0.52, 0.34), 0);
    animGroup.add(headerBand);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.056, 0.012, { segments: 1, smoothness: smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const topCapRail = makeMesh(
        'top_cap_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.036, 0.14, 0.008, 1, smooth)),
        matHardware
    );
    topCapRail.position.set(0, L.wallH + 0.012, 0);
    animGroup.add(topCapRail);

    // --- 2. Bulkhead Door Frame & Recessed Vestibule (BLIND_SEALED_DOOR safe) ---
    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW, L.doorH, L.frameD, 0.010, 1, smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const pilaster = markNamedPart(makeMesh(`frame_pilaster_${tag}`, pilasterGeo, matTrim));
        pilaster.position.set(sgn * (L.doorW * 0.5 + L.frameW * 0.5 - 0.006), L.doorH * 0.5, 0);
        animGroup.add(pilaster);
    }
    pilasterGeo.dispose();

    const lintelW = L.doorW + L.frameW * 2 - 0.012;
    const lintel = markNamedPart(makeMesh(
        'frame_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(lintelW, 0.11, L.frameD + 0.014, 0.012, 1, smooth)),
        matTrim
    ));
    lintel.position.set(0, L.doorH + 0.055, 0);
    animGroup.add(lintel);

    const threshold = markNamedPart(makeMesh(
        'frame_threshold',
        makeRoundedBox(L.doorW - 0.008, 0.032, L.frameD + 0.02, 0.006, 1, smooth),
        matHardware
    ));
    threshold.position.set(0, 0.016, 0);
    animGroup.add(threshold);

    const vestibule = markNamedPart(makeMesh(
        'door_vestibule',
        makeRecessedPanel(L.doorW - 0.016, L.doorH - 0.024, L.vestibuleD, 0.052, 0.20, 0.008),
        matTrim
    ));
    vestibule.position.set(0, L.doorH * 0.5 + 0.010, -0.045);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // --- 3. Articulated Metal Bulkhead Door (hinge_mechanism) ---
    const hingeX = -L.doorW * 0.5 + 0.032;
    const hingeZ = L.wallD * 0.5 - 0.020;
    const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [hingeX, 0, hingeZ], {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-105, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

    const leafW = L.doorW - 0.064;
    const leafH = L.doorH - 0.052;
    const leafCenterY = 0.036 + leafH * 0.5;

    const doorLeaf = markNamedPart(makeMesh(
        'door_leaf_slab',
        bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafH, L.leafThick, 0.012, 2, smooth)),
        matDoor
    ));
    doorLeaf.position.set(leafW * 0.5, leafCenterY, 0);
    doorOff.add(doorLeaf);

    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW - 0.04, 0.088, L.leafThick + 0.024, 0.008, 1, smooth));
    for (const [idx, by] of [[1, 0.44], [2, 1.18], [3, 1.84]]) {
        const brace = makeMesh(`door_brace_${idx}`, braceGeo, matTrim);
        brace.position.set(leafW * 0.5, by, 0);
        doorOff.add(brace);
    }
    braceGeo.dispose();

    const kickGeo = makeRoundedBox(leafW - 0.08, 0.30, 0.014, 0.005, 1, smooth);
    const kickFront = makeMesh('door_kickplate_front', kickGeo, matHardware);
    kickFront.position.set(leafW * 0.5, 0.22, L.leafThick * 0.5 + 0.006);
    const kickBack = makeMesh('door_kickplate_back', kickGeo, matHardware);
    kickBack.position.set(leafW * 0.5, 0.22, -(L.leafThick * 0.5 + 0.006));
    doorOff.add(kickFront, kickBack);
    kickGeo.dispose();

    // Door handles (front + rear)
    const escutcheonGeo = makeRoundedBox(0.085, 0.26, L.leafThick + 0.022, 0.008, 1, smooth);
    const escutcheon = makeMesh('door_handle_plate', escutcheonGeo, matTrim);
    escutcheon.position.set(leafW * 0.86, 0.98, 0);
    doorOff.add(escutcheon);
    escutcheonGeo.dispose();

    const handleBarGeo = makeTaperedTube(
        [[0, -0.09, 0], [0, -0.09, 0.048], [0, 0.09, 0.048], [0, 0.09, 0]],
        0.013,
        lodSeg(12, 8),
        lodSeg(8, 6)
    );
    const handleFront = markNamedPart(makeMesh('door_lever_front', handleBarGeo, matHardware));
    handleFront.position.set(leafW * 0.86, 0.98, L.leafThick * 0.5 + 0.008);
    doorOff.add(handleFront);

    const handleBack = makeMesh('door_lever_back', handleBarGeo, matHardware);
    handleBack.position.set(leafW * 0.86, 0.98, -(L.leafThick * 0.5 + 0.008));
    handleBack.rotation.y = Math.PI;
    doorOff.add(handleBack);
    handleBarGeo.dispose();

    // Heavy industrial barrel hinges (mounted on static jamb & door edge)
    const hingeCylGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.14, lodSeg(10, 6));
    for (const [hi, hy] of [[1, 0.44], [2, 1.62]]) {
        const knuckle = makeMesh(`hinge_knuckle_${hi}`, hingeCylGeo, matHardware);
        knuckle.position.set(hingeX - 0.004, hy, hingeZ + 0.036);
        animGroup.add(knuckle);
    }
    hingeCylGeo.dispose();

    // Chunky bulkhead lock bolts along door edge
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, L.leafThick + 0.030, 6);
    boltGeo.rotateX(Math.PI * 0.5);
    const boltCoords = [
        [0.08, 0.44], [0.08, 1.84], [leafW - 0.08, 0.44], [leafW - 0.08, 1.84]
    ];
    for (let i = 0; i < boltCoords.length; i++) {
        const bolt = makeMesh(`door_bolt_${i + 1}`, boltGeo, matHardware);
        bolt.position.set(boltCoords[i][0], boltCoords[i][1], 0);
        doorOff.add(bolt);
    }
    boltGeo.dispose();

    // Industrial bulkhead stencil decal mounted cleanly on unobstructed mid-lower front door face
    mountSurfaceDecal('door_stencil_decal', doorLeaf, matDoorDecal, [0.58, 0.29], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [-0.04, -0.22],
        parent: doorOff
    });

    // --- 4. Conditional Reinforced Viewport Window (hasViewportWindow) ---
    if (hasViewportWindow) {
        const vpW = 0.46;
        const vpH = 0.38;
        const vpY = 1.52;
        const vpFrame = markNamedPart(makeMesh(
            'viewport_frame',
            makeRecessedPanel(vpW, vpH, L.leafThick + 0.034, 0.048, 0.036, 0.008),
            matTrim
        ));
        vpFrame.position.set(leafW * 0.5, vpY, 0);
        doorOff.add(vpFrame);

        const vpGlass = makeMesh(
            'viewport_glass',
            makeRoundedBox(vpW - 0.088, vpH - 0.088, 0.016, 0.003, 1, 2.0),
            matGlass,
            false
        );
        vpGlass.position.set(leafW * 0.5, vpY, 0);
        doorOff.add(vpGlass);

        const barGeo = new THREE.CylinderGeometry(0.008, 0.008, vpW - 0.075, 6);
        barGeo.rotateZ(Math.PI * 0.5);
        for (const [bi, dy] of [[1, -0.07], [2, 0.07]]) {
            const bar = makeMesh(`viewport_bar_${bi}`, barGeo, matHardware);
            bar.position.set(leafW * 0.5, vpY + dy, 0.024);
            doorOff.add(bar);
        }
        barGeo.dispose();
    }

    // --- 5. Conditional Security Keypad, Status Beacon & Top Conduit (hasSecurityModule) ---
    if (hasSecurityModule) {
        const keypadBox = markNamedPart(makeMesh(
            'keypad_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.24, 0.055, 0.010, 1, smooth)),
            matTrim
        ));
        keypadBox.position.set(0.75, 1.32, L.wallD * 0.5 + 0.024);
        animGroup.add(keypadBox);

        const keypadScreen = makeMesh(
            'keypad_screen',
            makeRoundedBox(0.10, 0.075, 0.012, 0.003, 1, 2.0),
            matGlow,
            false
        );
        keypadScreen.position.set(0.75, 1.375, L.wallD * 0.5 + 0.050);
        animGroup.add(keypadScreen);

        const keypadPad = makeMesh(
            'keypad_buttons',
            makeRoundedBox(0.095, 0.09, 0.010, 0.003, 1, 2.2),
            matHardware
        );
        keypadPad.position.set(0.75, 1.265, L.wallD * 0.5 + 0.050);
        animGroup.add(keypadPad);

        const beaconHood = markNamedPart(makeMesh(
            'beacon_housing',
            bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.075, 0.068, 0.010, 1, smooth)),
            matTrim
        ));
        beaconHood.position.set(0, L.doorH + 0.06, L.frameD * 0.5 + 0.028);
        animGroup.add(beaconHood);

        const beaconLens = makeMesh(
            'beacon_lens',
            makeRoundedBox(0.32, 0.032, 0.020, 0.006, 1, 2.2),
            matGlow,
            false
        );
        beaconLens.position.set(0, L.doorH + 0.06, L.frameD * 0.5 + 0.058);
        animGroup.add(beaconLens);

        const conduitY = L.wallH - L.corniceH - 0.16;
        const conduitGeo = makeTaperedTube(
            [[-0.96, conduitY, -(L.wallD * 0.5 + 0.042)], [0, conduitY, -(L.wallD * 0.5 + 0.042)], [0.96, conduitY, -(L.wallD * 0.5 + 0.042)]],
            L.rConduit,
            lodSeg(10, 6),
            lodSeg(8, 6)
        );
        const conduitPipe = markNamedPart(makeMesh('conduit_pipe_rear', conduitGeo, matHardware));
        animGroup.add(conduitPipe);
        conduitGeo.dispose();

        const clampGeo = makeRoundedBox(0.045, 0.072, 0.064, 0.006, 1, smooth);
        for (const sgn of [-1, 1]) {
            const c = makeMesh(`conduit_clamp_${sgn > 0 ? 'r' : 'l'}`, clampGeo, matTrim);
            c.position.set(sgn * 0.62, conduitY, -(L.wallD * 0.5 + 0.032));
            animGroup.add(c);
        }
        clampGeo.dispose();
    }

    // --- 6. Standard Modular Snap Sockets & Passable Doorway Analytical Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.75, 1.56, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pier_l',
        type: 'box',
        parentNode: animGroup,
        center: [-(L.wallW * 0.5 - sidePierW * 0.5), L.wallH * 0.5, 0],
        halfExtents: [sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_r',
        type: 'box',
        parentNode: animGroup,
        center: [L.wallW * 0.5 - sidePierW * 0.5, L.wallH * 0.5, 0],
        halfExtents: [sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_header',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.doorH + (L.wallH - L.doorH) * 0.5, 0],
        halfExtents: [L.doorW * 0.5, (L.wallH - L.doorH) * 0.5, L.wallD * 0.52],
        layer: 'architecture'
    });
    addAutoCollider(doorLeaf, { name: 'col_door_leaf', type: 'box', parentNode: doorOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}