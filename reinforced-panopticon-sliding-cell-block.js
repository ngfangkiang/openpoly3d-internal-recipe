// Asset: reinforced_panopticon_sliding_cell_block | Pack: prison_escape | OpenPoly3D V1.0 Recipe
// Blueprint: 2.0m grid-locked reinforced panopticon cell wall with recessed observation slit, pneumatic track & prismatic sliding barred gate.
// Rig: hinge_mechanism (door_slide_pivot prismatic_slide along -X into pocket clearance) | alignMode: locked.

export const meta = {
    id: 'reinforced_panopticon_sliding_cell_block',
    name: 'Reinforced Panopticon Sliding Cell Block',
    pack: 'prison_escape',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_cell_gate', 'tiling_wall', 'panopticon_observation'],
    sceneTags: ['prison', 'panopticon', 'cell', 'modular', 'sliding_door', 'security', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_concrete', options: ['iron_concrete', 'maximum_steel', 'rust_penitentiary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        barCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasSecurityBeacon: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Iron Concrete Cell', values: { colorway: 'iron_concrete', accentColor: '', wallHeight: 3.0, barCount: 5, hasSecurityBeacon: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Bare Cell', values: { colorway: 'iron_concrete', accentColor: '', wallHeight: 2.6, barCount: 3, hasSecurityBeacon: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Max-Sec Open Block', values: { colorway: 'maximum_steel', accentColor: '', wallHeight: 3.4, barCount: 7, hasSecurityBeacon: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lockdown Alert Night', values: { colorway: 'iron_concrete', accentColor: '#FF5A36', wallHeight: 3.0, barCount: 6, hasSecurityBeacon: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Rusted Wing Open', values: { colorway: 'rust_penitentiary', accentColor: '#FFB020', wallHeight: 3.2, barCount: 4, hasSecurityBeacon: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['prison_watchtower_spotlight', 'panopticon_control_console', 'cell_bunk_and_sink_unit', 'reinforced_security_corridor_floor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_concrete', 'maximum_steel', 'rust_penitentiary'], 'iron_concrete');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const barCount = clampInt(options.barCount, 3, 7, 5);
    const hasSecurityBeacon = options.hasSecurityBeacon !== undefined ? Boolean(options.hasSecurityBeacon) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, barCount, hasSecurityBeacon, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        iron_concrete: { concrete: '#6F7782', trim: '#4B525C', steel: '#5A6573', iron: '#333942', hazard: '#D99B26', glow: '#FF8C24' },
        maximum_steel: { concrete: '#5E6875', trim: '#3D4552', steel: '#7C8A99', iron: '#2A3038', hazard: '#E0A82E', glow: '#00E5FF' },
        rust_penitentiary: { concrete: '#756C64', trim: '#534A42', steel: '#665347', iron: '#38302B', hazard: '#C96A2B', glow: '#FFB020' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_concrete;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.36,
        dadoH: 0.44,
        corniceH: 0.20,
        pocketW: 0.94,
        doorW: 0.86,
        jambW: 0.20,
        doorH: 1.96,
        leafW: 0.88,
        leafH: 1.92,
        leafD: 0.068,
        slideTravel: 0.82,
        barCount,
        hasSecurityBeacon: hasSecurityBeacon ? 1 : 0,
        rBar: 0.017,
        rRoller: 0.032,
        rLens: 0.036
    });

    const pocketCenterX = -L.wallW * 0.5 + L.pocketW * 0.5;
    const doorCenterX = -L.wallW * 0.5 + L.pocketW + L.doorW * 0.5;
    const jambCenterX = L.wallW * 0.5 - L.jambW * 0.5;
    const shaftH = L.wallH - L.corniceH;
    const headerH = shaftH - L.doorH;
    const trackZ = L.wallD * 0.5 + 0.056;
    const trackY = L.doorH + 0.085;

    const matConcrete = makeMat('mat_cell_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_cell_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.82, metalness: 0.06,
        aoYRange: [0, L.wallH], microTexture: true, microKind: 'stone'
    });
    const matSteel = makeMat('mat_cell_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84,
        microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matIron = makeMat('mat_cell_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHazard = makeMat('mat_cell_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.48, metalness: 0.16
    });
    const matGlass = makeMat('mat_cell_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.58, depthWrite: false
    });
    const matGlow = makeMat('mat_cell_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cell_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.hazard;
        ctx.fillRect(0, 0, w, Math.round(h * 0.18));
        ctx.fillStyle = '#1B1F26';
        for (let sx = -h; sx < w + h; sx += 44) {
            ctx.beginPath();
            ctx.moveTo(sx, 0);
            ctx.lineTo(sx + 20, 0);
            ctx.lineTo(sx - 6, Math.round(h * 0.18));
            ctx.lineTo(sx - 26, Math.round(h * 0.18));
            ctx.closePath();
            ctx.fill();
        }
        ctx.strokeStyle = '#9BA7B4';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F5F8';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CELL 04-B', w * 0.5, h * 0.46, w - 48);
        ctx.fillStyle = pal.hazard;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('PANOPTICON SEC-1', w * 0.5, h * 0.74, w - 48);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.22, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_concrete;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cell_concrete) matByName.mat_cell_concrete.color.set(p.concrete);
        if (matByName.mat_cell_trim) matByName.mat_cell_trim.color.set(p.trim);
        if (matByName.mat_cell_steel) matByName.mat_cell_steel.color.set(p.steel);
        if (matByName.mat_cell_iron) matByName.mat_cell_iron.color.set(p.iron);
        if (matByName.mat_cell_hazard) matByName.mat_cell_hazard.color.set(p.hazard);
        if (matByName.mat_cell_glow) {
            matByName.mat_cell_glow.color.set(g);
            setDayEmissive(matByName.mat_cell_glow, g, 0.35);
            setNightEmissive(matByName.mat_cell_glow, g, 1.65);
        }
    });

    const pocketPier = markNamedPart(makeMesh(
        'wall_pocket_pier',
        makeRoundedBox(L.pocketW, shaftH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    pocketPier.position.set(pocketCenterX, shaftH * 0.5, 0);
    animGroup.add(pocketPier);

    const jambPier = markNamedPart(makeMesh(
        'wall_jamb_pier',
        makeRoundedBox(L.jambW, shaftH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    jambPier.position.set(jambCenterX, shaftH * 0.5, 0);
    animGroup.add(jambPier);

    const wallHeader = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matConcrete
    ));
    wallHeader.position.set(doorCenterX, L.doorH + headerH * 0.5, 0);
    animGroup.add(wallHeader);

    const wallCornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.016, { segments: 1, smoothness: 2.5, flatAxes: ['x'] }),
        matTrim
    ));
    wallCornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(wallCornice);

    const corniceBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.016, 0.064, 0.022, 0.008, 1, 2.5));
    for (const [si, sz] of [['front', L.wallD * 0.5 + 0.040], ['back', -(L.wallD * 0.5 + 0.040)]]) {
        const band = makeMesh(`cornice_steel_band_${si}`, corniceBandGeo, matSteel);
        band.position.set(0, L.wallH - L.corniceH * 0.5, sz);
        animGroup.add(band);
    }
    corniceBandGeo.dispose();

    const pocketDado = markNamedPart(makeMesh(
        'pocket_dado_base',
        makeRoundedBox(L.pocketW - 0.014, L.dadoH, L.wallD + 0.032, 0.012, 1, 2.5),
        matTrim
    ));
    pocketDado.position.set(pocketCenterX, L.dadoH * 0.5, 0);
    animGroup.add(pocketDado);

    const jambDado = makeMesh(
        'jamb_dado_base',
        makeRoundedBox(L.jambW - 0.014, L.dadoH, L.wallD + 0.032, 0.012, 1, 2.5),
        matTrim
    );
    jambDado.position.set(jambCenterX, L.dadoH * 0.5, 0);
    animGroup.add(jambDado);

    const thresholdSill = markNamedPart(makeMesh(
        'door_threshold_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.004, 0.048, L.wallD + 0.056, 0.008, 1, 2.6)),
        matIron
    ));
    thresholdSill.position.set(doorCenterX, 0.024, 0);
    animGroup.add(thresholdSill);

    const jambLinerGeo = makeRoundedBox(0.036, L.doorH - 0.048, L.wallD + 0.016, 0.006, 1, 2.6);
    const linerL = makeMesh('door_jamb_liner_l', jambLinerGeo, matSteel);
    linerL.position.set(-L.wallW * 0.5 + L.pocketW + 0.018, 0.048 + (L.doorH - 0.048) * 0.5, 0);
    const linerR = makeMesh('door_jamb_liner_r', jambLinerGeo, matSteel);
    linerR.position.set(L.wallW * 0.5 - L.jambW - 0.018, 0.048 + (L.doorH - 0.048) * 0.5, 0);
    animGroup.add(linerL, linerR);
    jambLinerGeo.dispose();

    const lintelLiner = makeMesh(
        'door_lintel_liner',
        makeRoundedBox(L.doorW - 0.072, 0.042, L.wallD + 0.016, 0.006, 1, 2.6),
        matSteel
    );
    lintelLiner.position.set(doorCenterX, L.doorH - 0.021, 0);
    animGroup.add(lintelLiner);

    const obsViewport = markNamedPart(makeMesh(
        'panopticon_obs_viewport',
        makeRecessedPanel(0.54, 0.24, 0.088, 0.042, 0.052, 0.009),
        matSteel
    ));
    obsViewport.position.set(pocketCenterX, 1.48, L.wallD * 0.5 + 0.026);
    animGroup.add(obsViewport);

    const obsGlass = makeMesh('panopticon_obs_glass', makeRoundedBox(0.45, 0.15, 0.016, 0.004, 1, 2.4), matGlass, false);
    obsGlass.position.set(pocketCenterX, 1.48, L.wallD * 0.5 + 0.044);
    animGroup.add(obsGlass);

    const obsLouverGeo = makeRoundedBox(0.45, 0.016, 0.022, 0.004, 1, 2.4);
    for (const [li, ly] of [[1, 1.445], [2, 1.515]]) {
        const lv = makeMesh(`obs_viewport_louver_${li}`, obsLouverGeo, matIron);
        lv.position.set(pocketCenterX, ly, L.wallD * 0.5 + 0.062);
        animGroup.add(lv);
    }
    obsLouverGeo.dispose();

    const traySlot = markNamedPart(makeMesh(
        'cell_pass_tray_slot',
        makeRecessedPanel(0.44, 0.15, 0.064, 0.032, 0.036, 0.008),
        matIron
    ));
    traySlot.position.set(pocketCenterX, 0.96, L.wallD * 0.5 + 0.018);
    animGroup.add(traySlot);

    const trayLatch = makeMesh('cell_tray_latch_bar', makeRoundedBox(0.18, 0.024, 0.022, 0.006, 1, 2.5), matHazard);
    trayLatch.position.set(pocketCenterX, 0.87, L.wallD * 0.5 + 0.052);
    animGroup.add(trayLatch);

    const plaqueBase = makeMesh('cell_plaque_plate', makeRoundedBox(0.46, 0.21, 0.020, 0.006, 1, 2.5), matIron);
    plaqueBase.position.set(pocketCenterX, 1.84, L.wallD * 0.5 + 0.008);
    animGroup.add(plaqueBase);
    mountSurfaceDecal('cell_plaque_decal', plaqueBase, matPlaqueDecal, [0.43, 0.185], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const trackBeam = markNamedPart(makeMesh(
        'slide_track_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.115, 0.096, 0.012, 1, 2.6)),
        matSteel
    ));
    trackBeam.position.set(-0.02, trackY, trackZ);
    animGroup.add(trackBeam);

    const trackGuard = makeMesh(
        'slide_track_hazard_strip',
        makeRoundedBox(1.84, 0.024, 0.018, 0.004, 1, 2.5),
        matHazard
    );
    trackGuard.position.set(-0.02, trackY + 0.038, trackZ + 0.048);
    animGroup.add(trackGuard);

    const bracketGeo = makeRoundedBox(0.072, 0.148, 0.068, 0.008, 1, 2.5);
    for (const [bi, bx] of [[1, -0.84], [2, -0.14], [3, 0.37], [4, 0.84]]) {
        const brk = makeMesh(`track_bracket_${bi}`, bracketGeo, matIron);
        brk.position.set(bx, trackY + 0.015, L.wallD * 0.5 + 0.016);
        animGroup.add(brk);
    }
    bracketGeo.dispose();

    const pneuCylGeo = makeLatheProfile([[0, 0], [0.034, 0], [0.034, 0.28], [0.022, 0.30], [0.022, 0.36], [0, 0.36]], lodSeg(12, 8));
    const pneuCyl = markNamedPart(makeMesh('pneumatic_drive_cylinder', pneuCylGeo, matIron));
    pneuCyl.rotation.z = -Math.PI * 0.5;
    pneuCyl.position.set(-0.92, trackY + 0.088, trackZ);
    animGroup.add(pneuCyl);
    pneuCylGeo.dispose();

    const lockBox = markNamedPart(makeMesh(
        'jamb_lock_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(0.135, 0.34, 0.082, 0.012, 1, 2.5)),
        matSteel
    ));
    lockBox.position.set(jambCenterX, 1.06, L.wallD * 0.5 + 0.034);
    animGroup.add(lockBox);

    const lockLed = makeMesh('jamb_lock_status_led', makeRoundedBox(0.056, 0.024, 0.020, 0.006, 1, 2.4), matGlow, false);
    lockLed.position.set(jambCenterX, 1.18, L.wallD * 0.5 + 0.074);
    animGroup.add(lockLed);

    const lockKeypad = makeMesh('jamb_lock_keypad', makeRoundedBox(0.078, 0.11, 0.018, 0.005, 1, 2.5), matIron);
    lockKeypad.position.set(jambCenterX, 1.02, L.wallD * 0.5 + 0.074);
    animGroup.add(lockKeypad);

    const doorSlidePivot = markNamedPart(mountPivotAtLocal('door_slide_pivot', animGroup, [doorCenterX, 0, trackZ], {
        role: 'door_slide',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['x'],
        slideAxis: [1, 0, 0],
        limitsMeters: { x: [-L.slideTravel, 0] },
        defaultOpenRatio: openAmount
    }));
    const doorSlideOff = makeOffsetGroup(doorSlidePivot, 'door_slide_offset', {
        rot: [0, 0, 0],
        pos: [-openAmount * L.slideTravel, 0, 0]
    });

    const stileW = 0.076;
    const innerSpanW = L.leafW - stileW * 2;
    const gateBotY = 0.052;
    const gateTopY = gateBotY + L.leafH;

    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.leafH, L.leafD, 0.010, 1, 2.6));
    const stileL = markNamedPart(makeMesh('gate_stile_l', stileGeo, matSteel));
    stileL.position.set(-L.leafW * 0.5 + stileW * 0.5, gateBotY + L.leafH * 0.5, 0);
    const stileR = markNamedPart(makeMesh('gate_stile_r', stileGeo, matSteel));
    stileR.position.set(L.leafW * 0.5 - stileW * 0.5, gateBotY + L.leafH * 0.5, 0);
    doorSlideOff.add(stileL, stileR);
    stileGeo.dispose();

    const railGeo = makeRoundedBox(innerSpanW + 0.016, 0.078, L.leafD - 0.008, 0.008, 1, 2.6);
    const topRail = markNamedPart(makeMesh('gate_rail_top', railGeo, matSteel));
    topRail.position.set(0, gateTopY - 0.039, 0);
    const botRail = makeMesh('gate_rail_bottom', railGeo, matSteel);
    botRail.position.set(0, gateBotY + 0.039, 0);
    const midRail = makeMesh('gate_rail_mid', railGeo, matIron);
    midRail.position.set(0, 1.06, 0);
    doorSlideOff.add(topRail, botRail, midRail);
    railGeo.dispose();

    const kickPlateH = 0.42;
    const kickPlate = markNamedPart(makeMesh(
        'gate_armor_kickplate',
        makeRoundedBox(innerSpanW + 0.012, kickPlateH, 0.034, 0.006, 1, 2.5),
        matSteel
    ));
    kickPlate.position.set(0, gateBotY + 0.078 + kickPlateH * 0.5, 0);
    doorSlideOff.add(kickPlate);

    const barTopY = gateTopY - 0.068;
    const barBotY = gateBotY + 0.078 + kickPlateH - 0.014;
    const barLen = barTopY - barBotY;
    const barGeo = new THREE.CylinderGeometry(L.rBar, L.rBar, barLen, lodSeg(10, 6));
    for (let i = 0; i < L.barCount; i++) {
        const u = (i + 1) / (L.barCount + 1);
        const bx = -innerSpanW * 0.5 + u * innerSpanW;
        const bar = makeMesh(`gate_cell_bar_${i + 1}`, barGeo, matIron);
        bar.position.set(bx, barBotY + barLen * 0.5, 0);
        doorSlideOff.add(bar);
    }
    barGeo.dispose();

    const hangerGeo = makeRoundedBox(0.088, 0.145, 0.032, 0.007, 1, 2.5);
    const wheelGeo = new THREE.CylinderGeometry(L.rRoller, L.rRoller, 0.038, lodSeg(12, 8));
    wheelGeo.rotateX(Math.PI * 0.5);
    for (const [hi, hx] of [['l', -L.leafW * 0.34], ['r', L.leafW * 0.34]]) {
        const hanger = makeMesh(`gate_roller_hanger_${hi}`, hangerGeo, matIron);
        hanger.position.set(hx, gateTopY + 0.048, 0.036);
        const wheel = makeMesh(`gate_roller_wheel_${hi}`, wheelGeo, matHazard);
        wheel.position.set(hx, trackY, 0.012);
        doorSlideOff.add(hanger, wheel);
    }
    hangerGeo.dispose();
    wheelGeo.dispose();

    const handleGeo = makeTaperedTube(
        [[0, -0.09, 0], [0, -0.09, 0.056], [0, 0.09, 0.056], [0, 0.09, 0]],
        0.013, { tubularSeg: 14, radialSeg: 8, capEnds: true }
    );
    const gateHandle = markNamedPart(makeMesh('gate_pull_handle', handleGeo, matHazard));
    gateHandle.position.set(L.leafW * 0.5 - stileW * 0.5, 1.06, L.leafD * 0.5 - 0.006);
    doorSlideOff.add(gateHandle);
    handleGeo.dispose();

    const deadboltPlate = makeMesh('gate_deadbolt_plate', makeRoundedBox(0.052, 0.16, 0.024, 0.006, 1, 2.5), matIron);
    deadboltPlate.position.set(L.leafW * 0.5 - 0.022, 1.06, -L.leafD * 0.5 - 0.004);
    doorSlideOff.add(deadboltPlate);

    if (hasSecurityBeacon) {
        const beaconY = L.doorH + Math.min(headerH * 0.56, headerH - 0.14);
        const beaconBase = markNamedPart(makeMesh(
            'panopticon_beacon_mount',
            makeRoundedBox(0.24, 0.16, 0.092, 0.012, 1, 2.5),
            matIron
        ));
        beaconBase.position.set(doorCenterX, beaconY, L.wallD * 0.5 + 0.038);
        animGroup.add(beaconBase);

        const shroudPts = [[-0.085, 0.055], [0.085, 0.055], [0.068, -0.055], [-0.068, -0.055]];
        const camShroud = makeMesh(
            'panopticon_camera_shroud',
            bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, 0.14, 0.010, { axis: 'z', cornerRadius: 0.010 })),
            matSteel
        );
        camShroud.position.set(doorCenterX, beaconY, L.wallD * 0.5 + 0.125);
        animGroup.add(camShroud);

        const camLensGeo = new THREE.CylinderGeometry(L.rLens, L.rLens, 0.028, lodSeg(14, 8));
        camLensGeo.rotateX(Math.PI * 0.5);
        const camLens = makeMesh('panopticon_camera_lens', camLensGeo, matGlass, false);
        camLens.position.set(doorCenterX, beaconY, L.wallD * 0.5 + 0.192);
        animGroup.add(camLens);
        camLensGeo.dispose();

        const beaconDomeGeo = makeLatheProfile([[0, 0], [0.042, 0], [0.042, 0.028], [0.032, 0.058], [0, 0.068]], lodSeg(12, 8));
        const beaconDome = markNamedPart(makeMesh('panopticon_alert_beacon', beaconDomeGeo, matGlow, false));
        beaconDome.position.set(doorCenterX + 0.072, beaconY + 0.074, L.wallD * 0.5 + 0.052);
        animGroup.add(beaconDome);
        beaconDomeGeo.dispose();

        const conduitPts = [
            [doorCenterX - 0.10, beaconY, L.wallD * 0.5 + 0.026],
            [pocketCenterX + 0.12, beaconY, L.wallD * 0.5 + 0.026],
            [pocketCenterX + 0.12, shaftH - 0.02, L.wallD * 0.5 + 0.026]
        ];
        const conduit = makeMesh(
            'panopticon_armored_conduit',
            makeTaperedTube(conduitPts, 0.016, { tubularSeg: 16, radialSeg: 8, capEnds: true }),
            matIron
        );
        animGroup.add(conduit);
    }

    const rearHatch = markNamedPart(makeMesh(
        'rear_service_hatch',
        makeRecessedPanel(0.42, 0.52, 0.052, 0.036, 0.028, 0.008, { upAxis: '-z' }),
        matSteel
    ));
    rearHatch.position.set(pocketCenterX, 1.32, -(L.wallD * 0.5 + 0.016));
    animGroup.add(rearHatch);

    const rearRibGeo = makeRoundedBox(0.064, shaftH - L.dadoH - 0.04, 0.036, 0.008, 1, 2.5);
    for (const [ri, rx] of [[1, -0.84], [2, -0.22], [3, 0.90]]) {
        const rib = makeMesh(`rear_reinforce_rib_${ri}`, rearRibGeo, matTrim);
        rib.position.set(rx, L.dadoH + (shaftH - L.dadoH - 0.04) * 0.5, -(L.wallD * 0.5 + 0.012));
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const topLugGeo = makeRoundedBox(0.14, 0.048, 0.16, 0.008, 1, 2.5);
    for (const [ti, tx] of [[1, -0.68], [2, 0.0], [3, 0.68]]) {
        const lug = makeMesh(`cornice_tie_bracket_${ti}`, topLugGeo, matIron);
        lug.position.set(tx, L.wallH - 0.012, 0);
        animGroup.add(lug);
    }
    topLugGeo.dispose();

    const reliefGeo = makeRoundedBox(0.20, 0.11, 0.016, 0.005, 1, 2.5);
    const reliefSpots = [[-0.82, 0.72, L.wallD * 0.5 + 0.004], [-0.24, 2.24, L.wallD * 0.5 + 0.004], [-0.74, 2.18, -(L.wallD * 0.5 + 0.004)]];
    for (let i = 0; i < reliefSpots.length; i++) {
        const plate = makeMesh(`concrete_form_plate_${i + 1}`, reliefGeo, matTrim);
        plate.position.set(reliefSpots[i][0], reliefSpots[i][1], reliefSpots[i][2]);
        animGroup.add(plate);
    }
    reliefGeo.dispose();

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [pocketCenterX, 2.16, L.wallD * 0.5 + 0.01], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [doorCenterX, 0.048, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addAutoCollider(pocketPier, { name: 'col_pocket_pier', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(jambPier, { name: 'col_jamb_pier', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([wallHeader, wallCornice], { name: 'col_header_cornice', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorSlideOff, { name: 'col_sliding_gate', type: 'box', parentNode: doorSlideOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}