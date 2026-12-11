// Asset: robotic_surgical_table | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Clinical Lab Pro Articulated OR Table
export const meta = {
    id: 'robotic_surgical_table',
    name: 'Articulated Robotic Surgical Operating Table',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'articulated_machinery', 'surface_placement'],
    sceneTags: ['surgical', 'operating_table', 'hospital', 'clinic', 'robotic', 'medical', 'workstation'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'titanium_slate', 'sterile_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 1.92, min: 1.72, max: 2.12, step: 0.10 },
        hasRoboticArms: { type: 'boolean', group: 'structure', default: true },
        hasOverheadLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Clinical Robotic OR Suite', values: { colorway: 'clinical_white', accentColor: '', tableLength: 1.92, hasRoboticArms: true, hasOverheadLamp: true, openAmount: 0.2, nightMode: false } },
        compact_min: { label: 'Compact Base OR Table', values: { colorway: 'titanium_slate', accentColor: '', tableLength: 1.72, hasRoboticArms: false, hasOverheadLamp: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Extended Bariatric Suite', values: { colorway: 'sterile_mint', accentColor: '', tableLength: 2.12, hasRoboticArms: true, hasOverheadLamp: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Active Diagnostics', values: { colorway: 'clinical_white', accentColor: '#00E5FF', tableLength: 1.82, hasRoboticArms: true, hasOverheadLamp: true, openAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Exam Table & Lamp Only', values: { colorway: 'sterile_mint', accentColor: '#3FB950', tableLength: 2.02, hasRoboticArms: false, hasOverheadLamp: true, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['mobile_anesthesia_workstation', 'surgical_instrument_cart', 'icu_patient_monitor_stand', 'hospital_sterilization_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'titanium_slate', 'sterile_mint'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.72, 2.12, 1.92);
    const hasRoboticArms = options.hasRoboticArms !== undefined ? Boolean(options.hasRoboticArms) : true;
    const hasOverheadLamp = options.hasOverheadLamp !== undefined ? Boolean(options.hasOverheadLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, tableLength, hasRoboticArms, hasOverheadLamp, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { shell: '#EDF2F7', pad: '#2C3E50', steel: '#C8D4E0', frame: '#363E4A', rubber: '#22262E', glow: '#00E5FF' },
        titanium_slate: { shell: '#647080', pad: '#252B36', steel: '#D0DCE8', frame: '#2B313B', rubber: '#1D2026', glow: '#FF9E2C' },
        sterile_mint: { shell: '#D6ECE6', pad: '#284B47', steel: '#C6D4DE', frame: '#324246', rubber: '#20282A', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const S = 1.0;
    const L = strictLayout({
        S,
        tableLen: tableLength * S,
        tableW: 0.62 * S,
        tableTopY: 0.82 * S,
        deckFrameY: 0.745 * S,
        deckFrameH: 0.042 * S,
        padH: 0.056 * S,
        torsoLen: tableLength * 0.38 * S,
        torsoHalfX: tableLength * 0.19 * S,
        backLen: tableLength * 0.30 * S,
        legLen: tableLength * 0.30 * S,
        baseLen: 1.14 * S,
        baseW: 0.60 * S,
        baseH: 0.105 * S,
        baseClearY: 0.042 * S,
        pedX: -0.08 * S,
        pedZ: -0.02 * S,
        chassisLen: 0.90 * S,
        chassisH: 0.095 * S,
        chassisW: 0.54 * S,
        drawerW: 0.36 * S,
        drawerH: 0.068 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.24 * S,
        rCastor: 0.036 * S,
        rJoint: 0.048 * S,
        rLamp: 0.23 * S,
        rTrocar: 0.016 * S,
        gantryZ: -0.34 * S,
        armBaseX: 0.32 * S,
        hasRoboticArms,
        hasOverheadLamp
    });

    const matShell = makeMat('mat_or_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.06,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
    });
    const matPad = makeMat('mat_or_mattress', 'cloth_accent', {
        color: pal.pad, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matSteel = makeMat('mat_or_stainless', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matFrame = makeMat('mat_or_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82
    });
    const matRubber = makeMat('mat_or_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_or_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_or_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_or_shell) matByName.mat_or_shell.color.set(p.shell);
        if (matByName.mat_or_mattress) matByName.mat_or_mattress.color.set(p.pad);
        if (matByName.mat_or_stainless) matByName.mat_or_stainless.color.set(p.steel);
        if (matByName.mat_or_frame) matByName.mat_or_frame.color.set(p.frame);
        if (matByName.mat_or_glow) {
            matByName.mat_or_glow.color.set(g);
            setDayEmissive(matByName.mat_or_glow, g, 0.35);
            setNightEmissive(matByName.mat_or_glow, g, 1.55);
        }
    });

    // 1. Mobile Electro-Hydraulic Base, Locking Castors & Foot Pedals
    const basePlinth = markNamedPart(makeMesh('or_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseLen, L.baseH, L.baseW, 0.032 * S, 2, 2.4)), matShell));
    basePlinth.position.set(L.pedX * 0.4, L.baseClearY + L.baseH * 0.5, 0);
    animGroup.add(basePlinth);

    const baseBumper = makeMesh('or_base_bumper', makeRoundedBox(L.baseLen + 0.024 * S, 0.028 * S, L.baseW + 0.024 * S, 0.012 * S, 2, 2.5), matRubber);
    baseBumper.position.set(L.pedX * 0.4, L.baseClearY + 0.024 * S, 0);
    animGroup.add(baseBumper);

    const baseCap = makeMesh('or_base_steel_cap', makeRoundedBox(L.baseLen * 0.86, 0.014 * S, L.baseW * 0.84, 0.008 * S, 1, 2.5), matSteel);
    baseCap.position.set(L.pedX * 0.4, L.baseClearY + L.baseH + 0.006 * S, 0);
    animGroup.add(baseCap);

    const wheelGeo = makeLatheProfile([[0, -0.018 * S], [L.rCastor * 0.92, -0.018 * S], [L.rCastor, -0.010 * S], [L.rCastor, 0.010 * S], [L.rCastor * 0.92, 0.018 * S], [0, 0.018 * S]], 12);
    wheelGeo.rotateX(Math.PI * 0.5);
    const yokeGeo = makeRoundedBox(0.044 * S, 0.046 * S, 0.052 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = L.pedX * 0.4 + sx * (L.baseLen * 0.40);
            const cz = sz * (L.baseW * 0.36);
            const wheel = makeMesh(`or_castor_wheel_${tag}`, wheelGeo, matRubber);
            wheel.position.set(cx, L.rCastor, cz);
            const yoke = makeMesh(`or_castor_yoke_${tag}`, yokeGeo, matFrame);
            yoke.position.set(cx, L.rCastor + 0.028 * S, cz);
            animGroup.add(wheel, yoke);
        }
    }
    wheelGeo.dispose();
    yokeGeo.dispose();

    const pedalGeo = makeRoundedBox(0.11 * S, 0.018 * S, 0.06 * S, 0.006 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const pedal = makeMesh(`or_lock_pedal_${sx > 0 ? 'l' : 'r'}`, pedalGeo, matFrame);
        pedal.position.set(L.pedX + sx * 0.24 * S, L.baseClearY + 0.036 * S, L.baseW * 0.5 + 0.025 * S);
        pedal.rotation.x = 0.22;
        animGroup.add(pedal);
    }
    pedalGeo.dispose();

    // 2. Telescoping Hydraulic Pedestal & Rear Medical Gas/Power Manifold
    const pedBotY = L.baseClearY + L.baseH;
    const pedLower = markNamedPart(makeMesh('or_pedestal_lower', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.34 * S, 0.28 * S, 0.028 * S, 2, 2.45)), matShell));
    pedLower.position.set(L.pedX, pedBotY + 0.16 * S, L.pedZ);
    animGroup.add(pedLower);

    const pedCollar = makeMesh('or_pedestal_bellows', makeRoundedBox(0.28 * S, 0.06 * S, 0.24 * S, 0.016 * S, 2, 2.4), matRubber);
    pedCollar.position.set(L.pedX, pedBotY + 0.34 * S, L.pedZ);
    animGroup.add(pedCollar);

    const pedUpper = markNamedPart(makeMesh('or_pedestal_column', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.24 * S, 0.20 * S, 0.018 * S, 2, 2.5)), matSteel));
    pedUpper.position.set(L.pedX, pedBotY + 0.45 * S, L.pedZ);
    animGroup.add(pedUpper);

    const pedStatusBar = makeMesh('or_pedestal_status_led', makeRoundedBox(0.18 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.6), matGlow, false);
    pedStatusBar.position.set(L.pedX, pedBotY + 0.28 * S, L.pedZ + 0.142 * S);
    animGroup.add(pedStatusBar);

    const rearManifold = markNamedPart(makeMesh('or_rear_manifold', makeRecessedPanel(0.24 * S, 0.22 * S, 0.045 * S, 0.022 * S, 0.024 * S, 0.006 * S, { upAxis: '-z' }), matFrame));
    rearManifold.position.set(L.pedX, pedBotY + 0.16 * S, L.pedZ - 0.15 * S);
    animGroup.add(rearManifold);

    const portGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.032 * S], [0.012 * S, 0.036 * S], [0, 0.036 * S]], 10);
    portGeo.rotateX(-Math.PI * 0.5);
    for (let i = -1; i <= 1; i++) {
        const port = makeMesh(`or_rear_gas_port_${i + 2}`, portGeo, matSteel);
        port.position.set(L.pedX + i * 0.06 * S, pedBotY + 0.12 * S, L.pedZ - 0.155 * S);
        animGroup.add(port);
    }
    portGeo.dispose();

    const ventGeo = makeRoundedBox(0.18 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6);
    for (let v = 0; v < 3; v++) {
        const vent = makeMesh(`or_rear_vent_${v + 1}`, ventGeo, matSteel);
        vent.position.set(L.pedX, pedBotY + 0.18 * S + v * 0.024 * S, L.pedZ - 0.162 * S);
        animGroup.add(vent);
    }
    ventGeo.dispose();

    // 3. Under-Table Carriage, Prismatic Sterile Instrument Drawer & Rear Gantry Spine
    const chassisY = L.deckFrameY - L.deckFrameH * 0.5 - L.chassisH * 0.5 + 0.008 * S;
    const chassis = markNamedPart(makeMesh('or_chassis_carriage', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisLen, L.chassisH, L.chassisW, 0.020 * S, 2, 2.5)), matFrame));
    chassis.position.set(0, chassisY, 0);
    animGroup.add(chassis);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_instrument_pivot', animGroup, [0.16 * S, chassisY, L.chassisW * 0.5 - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('or_instrument_tray_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }), matSteel));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('or_instrument_tray_front', makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, 2.5), matShell);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerPull = makeMesh('or_instrument_tray_handle', makeRoundedBox(0.14 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.6), matSteel);
    drawerPull.position.set(0, 0, 0.026 * S);
    const trayPad = makeMesh('or_instrument_tray_mat', makeRoundedBox(L.drawerW - 0.05 * S, 0.008 * S, L.drawerD - 0.05 * S, 0.003 * S, 1, 2.6), matPad);
    trayPad.position.set(0, -L.drawerH * 0.28, -L.drawerD * 0.5);
    drawerOff.add(drawerBox, drawerFront, drawerPull, trayPad);

    const gantryBar = markNamedPart(makeMesh('or_rear_gantry_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisLen + 0.14 * S, 0.056 * S, 0.068 * S, 0.014 * S, 2, 2.5)), matFrame));
    gantryBar.position.set(0, chassisY + 0.01 * S, L.gantryZ);
    animGroup.add(gantryBar);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`or_gantry_brace_${sx > 0 ? 'l' : 'r'}`, [sx * 0.34 * S, chassisY + 0.01 * S, -L.chassisW * 0.45], [sx * 0.34 * S, chassisY + 0.01 * S, L.gantryZ + 0.01 * S], 0.022 * S, matSteel, { parent: animGroup, embed: 0.018 * S });
    }

    // 4. Center Torso Deck, Side Accessory Rails, Articulated Backrest (+Piston) & Split Legrest
    const torsoFrame = markNamedPart(makeMesh('or_torso_deck_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoLen, L.deckFrameH, L.tableW, 0.014 * S, 2, 2.5)), matSteel));
    torsoFrame.position.set(0, L.deckFrameY, 0);
    const torsoPad = markNamedPart(makeMesh('or_torso_mattress', makeRoundedBox(L.torsoLen - 0.024 * S, L.padH, L.tableW - 0.03 * S, 0.022 * S, 3, 2.25), matPad));
    torsoPad.position.set(0, L.tableTopY - L.padH * 0.5, 0);
    animGroup.add(torsoFrame, torsoPad);

    const railGeo = makeRoundedBox(L.torsoLen - 0.04 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const railZ = sz * (L.tableW * 0.5 + 0.028 * S);
        const rail = makeMesh(`or_side_rail_${tag}`, railGeo, matSteel);
        rail.position.set(0, L.deckFrameY, railZ);
        animGroup.add(rail);
        for (const sx of [-1, 1]) {
            makeStrutBetween(`or_rail_post_${tag}_${sx > 0 ? 'l' : 'r'}`, [sx * (L.torsoHalfX - 0.08 * S), L.deckFrameY, sz * (L.tableW * 0.5 - 0.01 * S)], [sx * (L.torsoHalfX - 0.08 * S), L.deckFrameY, railZ], 0.008 * S, matFrame, { parent: animGroup, embed: 0.010 * S });
        }
    }
    railGeo.dispose();

    const hingeGeo = makeLatheProfile([[0, -0.04 * S], [0.024 * S, -0.04 * S], [0.024 * S, 0.04 * S], [0, 0.04 * S]], 10);
    hingeGeo.rotateX(Math.PI * 0.5);

    // Backrest & Headrest Articulated Pivot (elevates upward on -Z rotation since it extends toward -X)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [-L.torsoHalfX, L.deckFrameY, 0], {
        role: 'hinge_lid', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-38, 12] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [0, 0, -openAmount * 0.42] });
    for (const sz of [-1, 1]) {
        const hKnuckle = makeMesh(`or_back_hinge_${sz > 0 ? 'f' : 'b'}`, hingeGeo, matFrame);
        hKnuckle.position.set(0, 0, sz * (L.tableW * 0.36));
        backrestOff.add(hKnuckle);
    }
    const backFrame = markNamedPart(makeMesh('or_backrest_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.backLen, L.deckFrameH, L.tableW - 0.02 * S, 0.014 * S, 2, 2.5)), matSteel));
    backFrame.position.set(-L.backLen * 0.5 - 0.012 * S, 0, 0);
    const backPad = markNamedPart(makeMesh('or_backrest_mattress', makeRoundedBox(L.backLen - 0.02 * S, L.padH, L.tableW - 0.04 * S, 0.022 * S, 3, 2.25), matPad));
    backPad.position.set(-L.backLen * 0.5 - 0.012 * S, L.tableTopY - L.deckFrameY - L.padH * 0.5, 0);
    const headBase = makeMesh('or_headrest_frame', makeRoundedBox(0.22 * S, 0.032 * S, 0.34 * S, 0.012 * S, 2, 2.45), matShell);
    headBase.position.set(-L.backLen - 0.11 * S, 0.004 * S, 0);
    const headPad = makeMesh('or_headrest_cushion', makeRoundedBox(0.20 * S, 0.052 * S, 0.30 * S, 0.020 * S, 3, 2.2), matPad);
    headPad.position.set(-L.backLen - 0.11 * S, L.tableTopY - L.deckFrameY - 0.026 * S, 0);
    backrestOff.add(backFrame, backPad, headBase, headPad);

    animGroup.updateMatrixWorld(true);
    buildTelescopingPiston(
        'backrest_piston',
        animGroup, [L.pedX - 0.08 * S, pedBotY + 0.36 * S, 0],
        backrestOff, [-L.backLen * 0.45, -0.022 * S, 0],
        [0.020 * S, 0.012 * S],
        { cylinder: matFrame, rod: matSteel },
        { embed: 0.015 * S, maxStrokeRatio: 1.85 }
    );

    // Split Legrest Articulated Pivot (tilts downward on -Z rotation since it extends toward +X)
    const legrestPivot = markNamedPart(mountPivotAtLocal('legrest_pivot', animGroup, [L.torsoHalfX, L.deckFrameY, 0], {
        role: 'hinge_lid', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-36, 10] }, defaultOpenRatio: openAmount
    }));
    const legrestOff = makeOffsetGroup(legrestPivot, 'legrest_tilt_offset', { rot: [0, 0, -openAmount * 0.34] });
    for (const sz of [-1, 1]) {
        const lKnuckle = makeMesh(`or_leg_hinge_${sz > 0 ? 'f' : 'b'}`, hingeGeo, matFrame);
        lKnuckle.position.set(0, 0, sz * (L.tableW * 0.36));
        legrestOff.add(lKnuckle);
    }
    hingeGeo.dispose();

    const splitW = L.tableW * 0.46;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const lz = sz * (splitW * 0.54);
        const legFrame = makeMesh(`or_legrest_frame_${tag}`, makeRoundedBox(L.legLen, L.deckFrameH, splitW, 0.012 * S, 2, 2.5), matSteel);
        legFrame.position.set(L.legLen * 0.5 + 0.012 * S, 0, lz);
        const legPad = makeMesh(`or_legrest_mattress_${tag}`, makeRoundedBox(L.legLen - 0.02 * S, L.padH, splitW - 0.024 * S, 0.020 * S, 3, 2.25), matPad);
        legPad.position.set(L.legLen * 0.5 + 0.012 * S, L.tableTopY - L.deckFrameY - L.padH * 0.5, lz);
        legrestOff.add(legFrame, legPad);
    }

    // 5. Twin Multi-Link Articulated Robotic Surgical Arms (Strict Nested Parent->Child Chain)
    const gantryNodes = [gantryBar];
    if (hasRoboticArms) {
        const turretGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.05 * S], [0.054 * S, 0.08 * S], [0, 0.08 * S]], 12);
        const jointDrumGeo = makeLatheProfile([[0, -0.044 * S], [L.rJoint, -0.044 * S], [L.rJoint, 0.044 * S], [0, 0.044 * S]], 12);
        jointDrumGeo.rotateZ(Math.PI * 0.5);
        const trocarGeo = makeLatheProfile([[0, -0.14 * S], [0.005 * S, -0.14 * S], [0.008 * S, -0.06 * S], [L.rTrocar, -0.04 * S], [L.rTrocar, 0.05 * S], [0, 0.05 * S]], 10);

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const shoulderPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_shoulder_pivot`, animGroup, [sx * L.armBaseX, chassisY + 0.036 * S, L.gantryZ], {
                role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-55, 55] }
            }));
            gantryNodes.push(shoulderPivot);
            const shoulderOff = makeOffsetGroup(shoulderPivot, `arm_${tag}_shoulder_offset`, { rot: [0, -sx * 0.24, 0] });

            const turretBase = makeMesh(`or_arm_${tag}_turret`, turretGeo, matFrame);
            const statusRing = makeMesh(`or_arm_${tag}_ring`, new THREE.TorusGeometry(0.058 * S, 0.007 * S, 8, 16), matGlow, false);
            statusRing.rotation.x = Math.PI * 0.5;
            statusRing.position.set(0, 0.052 * S, 0);

            const upperArm = markNamedPart(makeMesh(`or_arm_${tag}_upper`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.42 * S, 0.082 * S, 0.018 * S, 2, 2.4)), matShell));
            upperArm.position.set(0, 0.27 * S, -0.02 * S);
            upperArm.rotation.x = -0.12;
            const upperHose = makeMesh(`or_arm_${tag}_hose`, makeTaperedTube([[0, 0.06 * S, -0.05 * S], [0, 0.26 * S, -0.095 * S], [0, 0.44 * S, -0.07 * S]], 0.012 * S, 10, 8), matRubber);
            shoulderOff.add(turretBase, statusRing, upperArm, upperHose);

            const elbowPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_elbow_pivot`, shoulderOff, [0, 0.46 * S, -0.05 * S], {
                role: 'arm_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 50] }
            }));
            const elbowOff = makeOffsetGroup(elbowPivot, `arm_${tag}_elbow_offset`, { rot: [0.34, 0, 0] });
            const elbowDrum = makeMesh(`or_arm_${tag}_elbow_drum`, jointDrumGeo, matFrame);
            const forearm = markNamedPart(makeMesh(`or_arm_${tag}_forearm`, bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.068 * S, 0.40 * S, 0.016 * S, 2, 2.4)), matShell));
            forearm.position.set(0, 0, 0.19 * S);
            const railSlide = makeMesh(`or_arm_${tag}_slide`, makeRoundedBox(0.032 * S, 0.024 * S, 0.30 * S, 0.006 * S, 1, 2.6), matSteel);
            railSlide.position.set(0, 0.042 * S, 0.20 * S);
            elbowOff.add(elbowDrum, forearm, railSlide);

            const wristPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_wrist_pivot`, elbowOff, [0, -0.01 * S, 0.39 * S], {
                role: 'wrist_gimbal', order: 'YXZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-40, 40] }
            }));
            const wristOff = makeOffsetGroup(wristPivot, `arm_${tag}_wrist_offset`, { rot: [-0.28, 0, -sx * 0.18] });
            const wristBody = makeMesh(`or_arm_${tag}_wrist_housing`, makeRoundedBox(0.054 * S, 0.078 * S, 0.054 * S, 0.014 * S, 2, 2.45), matFrame);
            const trocar = makeMesh(`or_arm_${tag}_trocar`, trocarGeo, matSteel);
            trocar.position.set(0, -0.06 * S, 0);
            const laserRing = makeMesh(`or_arm_${tag}_tip_led`, new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12), matGlow, false);
            laserRing.rotation.x = Math.PI * 0.5;
            laserRing.position.set(0, -0.045 * S, 0);
            wristOff.add(wristBody, trocar, laserRing);
        }

        turretGeo.dispose();
        jointDrumGeo.dispose();
        trocarGeo.dispose();
    }

    // 6. Overhead Surgical LED Ring Lamp & Cantilevered Vitals Telemetry Console
    if (hasOverheadLamp) {
        const lampMast = markNamedPart(makeMesh('or_lamp_mast', makeLatheProfile([[0, 0], [0.038 * S, 0], [0.034 * S, 0.88 * S], [0.028 * S, 0.94 * S], [0, 0.94 * S]], 12), matSteel));
        lampMast.position.set(0, chassisY + 0.03 * S, L.gantryZ - 0.01 * S);
        animGroup.add(lampMast);
        gantryNodes.push(lampMast);

        makeStrutBetween('or_lamp_boom', [0, chassisY + 0.94 * S, L.gantryZ - 0.01 * S], [0, chassisY + 0.98 * S, 0.02 * S], 0.022 * S, matShell, { parent: animGroup, embed: 0.018 * S });

        const lampDomeGeo = makeLatheProfile([
            [0, 0.068 * S], [L.rLamp * 0.55, 0.064 * S], [L.rLamp, 0.024 * S],
            [L.rLamp, 0], [L.rLamp * 0.84, 0], [L.rLamp * 0.80, 0.016 * S], [0, 0.016 * S]
        ], 18);
        const lampDome = markNamedPart(makeMesh('or_surgical_lamp_dome', lampDomeGeo, matShell));
        lampDome.position.set(0, chassisY + 0.89 * S, 0.04 * S);
        const lampLens = makeMesh('or_surgical_lamp_lens', makeLatheProfile([[0, 0], [L.rLamp * 0.82, 0], [L.rLamp * 0.82, 0.012 * S], [0, 0.012 * S]], 16), matGlass, false);
        lampLens.position.set(0, chassisY + 0.888 * S, 0.04 * S);
        const lampHandle = makeMesh('or_surgical_lamp_handle', makeLatheProfile([[0, -0.08 * S], [0.014 * S, -0.08 * S], [0.018 * S, 0], [0, 0]], 10), matSteel);
        lampHandle.position.set(0, chassisY + 0.89 * S, 0.04 * S);
        animGroup.add(lampDome, lampLens, lampHandle);
        lampDomeGeo.dispose();

        const podGeo = new THREE.SphereGeometry(0.026 * S, 8, 6);
        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2;
            const pod = makeMesh(`or_lamp_led_pod_${k + 1}`, podGeo, matGlow, false);
            pod.scale.set(1, 0.45, 1);
            pod.position.set(Math.cos(ang) * (L.rLamp * 0.52), chassisY + 0.895 * S, 0.04 * S + Math.sin(ang) * (L.rLamp * 0.52));
            animGroup.add(pod);
        }
        podGeo.dispose();

        // Telemetry Vitals Monitor mounted cleanly outboard on -X gantry end (zero arm collision)
        const monX = -L.chassisLen * 0.5 - 0.06 * S;
        const monZ = L.gantryZ;
        makeStrutBetween('or_monitor_mast', [monX, chassisY + 0.02 * S, monZ], [monX - 0.04 * S, chassisY + 0.48 * S, monZ + 0.04 * S], 0.016 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

        const monHost = markNamedPart(makeMesh('or_telemetry_monitor', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.24 * S, 0.036 * S, 0.012 * S, 2, 2.5)), matFrame));
        monHost.position.set(monX - 0.04 * S, chassisY + 0.54 * S, monZ + 0.06 * S);
        monHost.rotation.set(-0.14, 0.34, 0);
        animGroup.add(monHost);

        const matScreen = makeCanvasDecal('mat_or_vitals_screen', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#0D1520';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#1E3348';
            ctx2d.lineWidth = 4;
            for (let gx = 32; gx < w; gx += 48) {
                ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
            }
            ctx2d.strokeStyle = '#3FB950';
            ctx2d.lineWidth = 6;
            ctx2d.beginPath();
            ctx2d.moveTo(20, h * 0.42);
            ctx2d.lineTo(96, h * 0.42);
            ctx2d.lineTo(116, h * 0.16);
            ctx2d.lineTo(136, h * 0.64);
            ctx2d.lineTo(154, h * 0.42);
            ctx2d.lineTo(250, h * 0.42);
            ctx2d.lineTo(270, h * 0.18);
            ctx2d.lineTo(290, h * 0.62);
            ctx2d.lineTo(310, h * 0.42);
            ctx2d.lineTo(w - 130, h * 0.42);
            ctx2d.stroke();

            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 5;
            ctx2d.beginPath();
            for (let px = 20; px < w - 130; px += 12) {
                const py = h * 0.76 + Math.sin(px * 0.06) * 18;
                if (px === 20) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();

            ctx2d.fillStyle = '#3FB950';
            ctx2d.font = 'bold 46px monospace';
            ctx2d.fillText('72', w - 110, 82, 95);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 34px monospace';
            ctx2d.fillText('99%', w - 110, 152, 95);
            ctx2d.fillStyle = '#DCE6F2';
            ctx2d.font = 'bold 22px sans-serif';
            ctx2d.fillText('OR-SYNC', w - 110, 214, 95);
        }, {
            width: 512, height: 320, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
        });
        mountSurfaceDecal('or_vitals_display', monHost, matScreen, [0.31 * S, 0.19 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: monHost
        });
    }

    // 7. Standard Sockets & Low-Poly Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.tableTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.5], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [0.36 * S, chassisY + 0.04 * S, L.gantryZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([basePlinth, pedLower, pedUpper], { name: 'col_or_base_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([chassis, torsoFrame, torsoPad, backrestPivot, legrestPivot], { name: 'col_or_deck', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (hasRoboticArms || hasOverheadLamp) {
        addAutoCollider(gantryNodes, { name: 'col_or_gantry', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}