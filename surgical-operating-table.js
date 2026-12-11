// Asset: surgical_operating_table | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Articulated electro-hydraulic surgical operating table with sliding X-ray tray, backrest/legrest hinges, and modular surgical rig.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'surgical_operating_table',
    name: 'Surgical Operating Table',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_table', 'articulated_backrest', 'openable_drawer', 'surface_placement'],
    sceneTags: ['operating_table', 'hospital', 'clinic', 'medical', 'surgery', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'scrub_mint', 'trauma_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 1.95, min: 1.75, max: 2.15, step: 0.10 },
        hasSurgicalRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical OR Standard', values: { colorway: 'clinical_white', accentColor: '', tableLength: 1.95, hasSurgicalRig: true, openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Procedure Table', values: { colorway: 'scrub_mint', accentColor: '', tableLength: 1.75, hasSurgicalRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Articulated OR', values: { colorway: 'trauma_slate', accentColor: '', tableLength: 2.15, hasSurgicalRig: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Telemetry', values: { colorway: 'clinical_white', accentColor: '#00E5FF', tableLength: 2.05, hasSurgicalRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Imaging Table', values: { colorway: 'scrub_mint', accentColor: '#2CE69B', tableLength: 1.85, hasSurgicalRig: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['surgical_shadowless_lamp', 'hospital_vital_monitor_cart', 'medical_instrument_trolley', 'hospital_privacy_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'scrub_mint', 'trauma_slate'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.75, 2.15, 1.95);
    const hasSurgicalRig = options.hasSurgicalRig !== undefined ? Boolean(options.hasSurgicalRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasSurgicalRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { shell: '#EDF2F7', steel: '#C2CDD8', chassis: '#343D48', cushion: '#2B5B78', accentTrim: '#4E92B8', glow: '#00E5FF', fluid: '#B8ECFF' },
        scrub_mint: { shell: '#E2EFEA', steel: '#C4CFD6', chassis: '#2F3A42', cushion: '#24594E', accentTrim: '#479985', glow: '#2CE69B', fluid: '#C4F5E8' },
        trauma_slate: { shell: '#5C6775', steel: '#B4C0CC', chassis: '#232931', cushion: '#223144', accentTrim: '#C96A2B', glow: '#FF9E2C', fluid: '#D4E9F7' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.5,
        totalLen: tableLength * S,
        tableD: 0.56 * S,
        tableH: 0.82 * S,
        baseW: 0.96 * S,
        baseH: 0.11 * S,
        baseD: 0.58 * S,
        casterH: 0.045 * S,
        colW: 0.28 * S,
        colD: 0.26 * S,
        saddleW: 0.62 * S,
        saddleH: 0.105 * S,
        saddleD: 0.42 * S,
        frameThick: 0.036 * S,
        cushionThick: 0.056 * S,
        seatW: tableLength * 0.30 * S,
        backW: tableLength * 0.34 * S,
        headW: tableLength * 0.13 * S,
        legW: tableLength * 0.23 * S,
        trayW: 0.44 * S,
        trayH: 0.052 * S,
        trayD: 0.38 * S,
        trayStroke: 0.28 * S,
        rRail: 0.009 * S,
        rPole: 0.011 * S,
        rCaster: 0.026 * S,
        rJoint: 0.016 * S,
        backTiltRad: openAmount * (38 * Math.PI / 180),
        legDropRad: openAmount * (34 * Math.PI / 180)
    });

    const matShell = makeMat('mat_or_shell', 'primary_surface', { color: pal.shell, roughness: 0.38, metalness: 0.06, weathering: 'none' });
    const matSteel = makeMat('mat_or_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
    const matChassis = makeMat('mat_or_chassis', 'metal_hardware', { color: pal.chassis, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82 });
    const matCushion = makeMat('mat_or_cushion', 'secondary_trim', { color: pal.cushion, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matRubber = makeMat('mat_or_rubber', 'secondary_trim', { color: '#242830', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matAccent = makeMat('mat_or_accent', 'cloth_accent', { color: pal.accentTrim, roughness: 0.52, metalness: 0.08 });
    const matGlass = makeMat('mat_or_iv_bag', 'glass_clear', { color: '#DCF4FF', roughness: 0.12, metalness: 0.08, transparent: true, opacity: 0.48, depthWrite: false });
    const matFluid = makeMat('mat_or_iv_fluid', 'secondary_trim', { color: pal.fluid, roughness: 0.16, metalness: 0.04 });
    const matGlow = makeMat('mat_or_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matBaseDecal = makeCanvasDecal('mat_or_base_panel_decal', (ctx, w, h) => {
        ctx.fillStyle = '#18222C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E6F4FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('OR-700 HYDRAULIC', 22, 46, w - 44);
        ctx.fillStyle = glowHex;
        ctx.fillRect(22, 62, w * 0.48, 8);
        ctx.fillStyle = '#9FB5C9';
        ctx.font = '18px monospace';
        ctx.fillText('LOCK: OK  |  PWR: AC/BAT', 22, 102, w - 44);
    }, {
        width: 256, height: 128, transparent: false, roughness: 0.20, metalness: 0.05,
        dayEmissive: '#142636', dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matPendantDecal = makeCanvasDecal('mat_or_pendant_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1D252F';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = glowHex;
        ctx.fillRect(16, 16, w - 32, 34);
        ctx.fillStyle = '#0B141C';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('CTRL READY', 24, 39, w - 48);
        const btnColors = ['#3B82C4', '#3B82C4', '#2F9E72', '#2F9E72', '#D4943A', '#C93B4B'];
        for (let i = 0; i < 6; i++) {
            const col = i % 2;
            const row = Math.floor(i / 2);
            ctx.fillStyle = btnColors[i];
            ctx.fillRect(20 + col * 52, 66 + row * 46, 38, 30);
        }
    }, {
        width: 128, height: 224, transparent: false, roughness: 0.24, metalness: 0.05,
        dayEmissive: '#12202B', dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_or_shell) matByName.mat_or_shell.color.set(p.shell);
        if (matByName.mat_or_steel) matByName.mat_or_steel.color.set(p.steel);
        if (matByName.mat_or_chassis) matByName.mat_or_chassis.color.set(p.chassis);
        if (matByName.mat_or_cushion) matByName.mat_or_cushion.color.set(p.cushion);
        if (matByName.mat_or_accent) matByName.mat_or_accent.color.set(p.accentTrim);
        if (matByName.mat_or_iv_fluid) matByName.mat_or_iv_fluid.color.set(p.fluid);
        if (matByName.mat_or_glow) {
            matByName.mat_or_glow.color.set(g);
            setDayEmissive(matByName.mat_or_glow, g, 0.28);
            setNightEmissive(matByName.mat_or_glow, g, 1.45);
        }
    });

    const baseGroup = makeGroup('or_base_group');
    animGroup.add(baseGroup);

    const baseBottomY = L.casterH;
    const baseMain = markNamedPart(makeMesh('or_base_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, L.smooth)), matShell));
    baseMain.position.set(0, baseBottomY + L.baseH * 0.5, 0);
    baseGroup.add(baseMain);

    const baseBumpSkirt = makeMesh('or_base_bumper', makeRoundedBox(L.baseW + 0.018 * S, 0.030 * S, L.baseD + 0.018 * S, 0.012 * S, 2, 2.5), matRubber);
    baseBumpSkirt.position.set(0, baseBottomY + 0.024 * S, 0);
    baseGroup.add(baseBumpSkirt);

    const baseCap = makeMesh('or_base_top_shroud', makeRoundedBox(L.baseW * 0.78, 0.036 * S, L.baseD * 0.78, 0.016 * S, 2, L.smooth), matSteel);
    baseCap.position.set(0, baseBottomY + L.baseH + 0.012 * S, 0);
    baseGroup.add(baseCap);

    const casterGeo = makeLatheProfile([[0, 0], [L.rCaster, 0], [L.rCaster, 0.022 * S], [L.rCaster * 0.65, 0.034 * S], [L.rCaster * 0.55, L.casterH + 0.014 * S], [0, L.casterH + 0.014 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'f' : 'h'}_${sz > 0 ? 'l' : 'r'}`;
            const foot = makeMesh(`or_caster_${tag}`, casterGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.36));
            baseGroup.add(foot);
        }
    }
    casterGeo.dispose();

    const brakePedal = makeMesh('or_brake_pedal', makeRoundedBox(0.18 * S, 0.020 * S, 0.065 * S, 0.006 * S, 1, 2.4), matChassis);
    brakePedal.position.set(L.baseW * 0.24, baseBottomY + 0.032 * S, L.baseD * 0.5 + 0.024 * S);
    baseGroup.add(brakePedal);

    const frontBezel = makeMesh('or_front_status_bezel', makeRecessedPanel(0.24 * S, 0.072 * S, 0.024 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+z' }), matChassis);
    frontBezel.position.set(-L.baseW * 0.18, baseBottomY + L.baseH * 0.58, L.baseD * 0.5 + 0.004 * S);
    baseGroup.add(frontBezel);
    mountSurfaceDecal('or_front_status_decal', frontBezel, matBaseDecal, [0.19 * S, 0.048 * S], { face: '+z', insideRecess: true, recessDepth: 0.009 * S, surfaceOffset: 0.003 * S });

    const ledStrip = makeMesh('or_base_status_led', makeRoundedBox(0.20 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
    ledStrip.position.set(-L.baseW * 0.18, baseBottomY + L.baseH * 0.92, L.baseD * 0.5 + 0.006 * S);
    baseGroup.add(ledStrip);

    const rearServicePanel = markNamedPart(makeMesh('or_rear_service_panel', makeRecessedPanel(0.32 * S, 0.078 * S, 0.024 * S, 0.014 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' }), matChassis));
    rearServicePanel.position.set(0, baseBottomY + L.baseH * 0.56, -L.baseD * 0.5 - 0.004 * S);
    baseGroup.add(rearServicePanel);

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`or_rear_louver_${i}`, makeRoundedBox(0.11 * S, 0.009 * S, 0.012 * S, 0.002 * S, 1, 2.4), matSteel);
        louver.position.set(-0.06 * S, baseBottomY + 0.044 * S + i * 0.017 * S, -L.baseD * 0.5 - 0.006 * S);
        baseGroup.add(louver);
    }
    const powerPort = makeMesh('or_rear_power_port', makeRoundedBox(0.056 * S, 0.042 * S, 0.018 * S, 0.004 * S, 1, 2.4), matAccent);
    powerPort.position.set(0.08 * S, baseBottomY + L.baseH * 0.56, -L.baseD * 0.5 - 0.008 * S);
    baseGroup.add(powerPort);

    const colBottomY = baseBottomY + L.baseH + 0.018 * S;
    const saddleBotY = L.tableH - L.cushionThick - L.frameThick - L.saddleH;
    const colTotalH = Math.max(0.28 * S, saddleBotY - colBottomY + 0.025 * S);

    const colLower = markNamedPart(makeMesh('or_column_lower', makeRoundedBox(L.colW, colTotalH * 0.56, L.colD, 0.024 * S, 2, L.smooth), matSteel));
    colLower.position.set(0, colBottomY + colTotalH * 0.28, 0);
    const colBellows = makeMesh('or_column_bellows', makeRoundedBox(L.colW * 0.88, colTotalH * 0.34, L.colD * 0.88, 0.020 * S, 2, 2.4), matRubber);
    colBellows.position.set(0, colBottomY + colTotalH * 0.64, 0);
    const colUpper = markNamedPart(makeMesh('or_column_upper', makeRoundedBox(L.colW * 0.78, colTotalH * 0.38, L.colD * 0.78, 0.018 * S, 2, L.smooth), matSteel));
    colUpper.position.set(0, colBottomY + colTotalH * 0.82, 0);
    baseGroup.add(colLower, colBellows, colUpper);

    const colRearPlate = makeMesh('or_column_rear_access', makeRecessedPanel(L.colW * 0.66, colTotalH * 0.36, 0.018 * S, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' }), matChassis);
    colRearPlate.position.set(0, colBottomY + colTotalH * 0.28, -L.colD * 0.5 - 0.002 * S);
    baseGroup.add(colRearPlate);

    const saddleY = saddleBotY + L.saddleH * 0.5;
    const saddleMesh = markNamedPart(makeMesh('or_hydraulic_saddle', bakeConvexEdgeHighlight(makeRoundedBox(L.saddleW, L.saddleH, L.saddleD, 0.020 * S, 2, L.smooth)), matChassis));
    saddleMesh.position.set(0, saddleY, 0);
    baseGroup.add(saddleMesh);

    for (const sx of [-1, 1]) {
        makeStrutBetween(
            `or_tilt_actuator_${sx > 0 ? 'f' : 'h'}`,
            [sx * (L.colW * 0.36), colBottomY + colTotalH * 0.45, 0],
            [sx * (L.saddleW * 0.40), saddleBotY + 0.02 * S, 0],
            [0.016 * S, 0.012 * S],
            matSteel,
            { parent: baseGroup, embed: 0.015 * S }
        );
    }

    const trayY = saddleY + 0.006 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, trayY, L.saddleD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.trayStroke] });
    const trayBox = markNamedPart(makeMesh('or_xray_tray_box', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.016 * S, L.trayH * 0.72, 0.004 * S, { upAxis: '+y' }), matSteel));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayFront = makeMesh('or_xray_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.014 * S, L.trayH + 0.008 * S, 0.018 * S, 0.005 * S, 2, 2.5)), matShell);
    trayFront.position.set(0, 0, 0.008 * S);
    const trayHandle = makeMesh('or_xray_tray_handle', makeRoundedBox(0.14 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.5), matAccent);
    trayHandle.position.set(0, 0, 0.022 * S);
    const cassettePlate = makeMesh('or_xray_cassette', makeRoundedBox(L.trayW - 0.048 * S, 0.012 * S, L.trayD - 0.048 * S, 0.004 * S, 1, 2.5), matChassis);
    cassettePlate.position.set(0, -L.trayH * 0.14, -L.trayD * 0.5);
    drawerOff.add(trayBox, trayFront, trayHandle, cassettePlate);

    const frameCenterY = L.tableH - L.cushionThick - L.frameThick * 0.5;
    const cushionCenterY = L.tableH - L.cushionThick * 0.5;
    const seatGroup = makeGroup('or_seat_section');
    animGroup.add(seatGroup);

    const seatFrame = markNamedPart(makeMesh('or_seat_frame', makeRoundedBox(L.seatW, L.frameThick, L.tableD, 0.010 * S, 2, L.smooth), matSteel));
    seatFrame.position.set(0, frameCenterY, 0);
    const seatCushion = markNamedPart(makeMesh('or_seat_cushion', makeRoundedBox(L.seatW - 0.012 * S, L.cushionThick, L.tableD - 0.020 * S, 0.020 * S, 3, 2.2), matCushion));
    seatCushion.position.set(0, cushionCenterY, 0);
    seatGroup.add(seatFrame, seatCushion);

    const addSideRails = (parent, prefix, xStart, xEnd, yPos) => {
        for (const sz of [-1, 1]) {
            const zRail = sz * (L.tableD * 0.5 + 0.024 * S);
            const zHost = sz * (L.tableD * 0.5 - 0.006 * S);
            const tag = sz > 0 ? 'l' : 'r';
            makeStrutBetween(`${prefix}_rail_${tag}`, [xStart, yPos, zRail], [xEnd, yPos, zRail], L.rRail, matSteel, { parent, embed: 0.004 * S });
            for (const f of [0.18, 0.82]) {
                const px = xStart + (xEnd - xStart) * f;
                makeStrutBetween(`${prefix}_rail_post_${tag}_${f > 0.5 ? 'b' : 'a'}`, [px, yPos, zHost], [px, yPos, zRail], 0.008 * S, matChassis, { parent, embed: 0.008 * S });
            }
        }
    };
    addSideRails(seatGroup, 'or_seat', -L.seatW * 0.44, L.seatW * 0.44, frameCenterY);

    const backHingeX = -L.seatW * 0.5 - 0.008 * S;
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [backHingeX, frameCenterY, 0], {
        role: 'backrest_tilt', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-55, 10] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [0, 0, -L.backTiltRad] });

    for (const sz of [-1, 1]) {
        const knuckle = makeMesh(`or_back_hinge_${sz > 0 ? 'l' : 'r'}`, makeRoundedBox(0.044 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.4), matChassis);
        knuckle.position.set(0, 0, sz * (L.tableD * 0.36));
        backrestOff.add(knuckle);
    }

    const backFrame = markNamedPart(makeMesh('or_backrest_frame', makeRoundedBox(L.backW, L.frameThick, L.tableD, 0.010 * S, 2, L.smooth), matSteel));
    backFrame.position.set(-L.backW * 0.5 - 0.006 * S, 0, 0);
    const backCushion = markNamedPart(makeMesh('or_backrest_cushion', makeRoundedBox(L.backW - 0.012 * S, L.cushionThick, L.tableD - 0.020 * S, 0.020 * S, 3, 2.2), matCushion));
    backCushion.position.set(-L.backW * 0.5 - 0.006 * S, (L.frameThick + L.cushionThick) * 0.5 - 0.004 * S, 0);
    backrestOff.add(backFrame, backCushion);
    addSideRails(backrestOff, 'or_back', -L.backW + 0.04 * S, -0.04 * S, 0);

    const headStartX = -L.backW - 0.014 * S;
    for (const sz of [-1, 1]) {
        makeStrutBetween(
            `or_headrest_rod_${sz > 0 ? 'l' : 'r'}`,
            [headStartX + 0.03 * S, 0, sz * 0.11 * S],
            [headStartX - L.headW * 0.55, 0, sz * 0.11 * S],
            0.011 * S, matSteel, { parent: backrestOff, embed: 0.010 * S }
        );
    }
    const headFrame = makeMesh('or_headrest_frame', makeRoundedBox(L.headW, L.frameThick * 0.85, L.tableD * 0.68, 0.010 * S, 2, L.smooth), matSteel);
    headFrame.position.set(headStartX - L.headW * 0.52, 0.004 * S, 0);
    const headCushion = markNamedPart(makeMesh('or_headrest_cushion', makeRoundedBox(L.headW - 0.010 * S, L.cushionThick * 0.92, L.tableD * 0.64, 0.020 * S, 3, 2.2), matCushion));
    headCushion.position.set(headStartX - L.headW * 0.52, (L.frameThick + L.cushionThick) * 0.48, 0);
    backrestOff.add(headFrame, headCushion);

    const legHingeX = L.seatW * 0.5 + 0.008 * S;
    const legrestPivot = markNamedPart(mountPivotAtLocal('legrest_pivot', animGroup, [legHingeX, frameCenterY, 0], {
        role: 'legrest_tilt', kind: 'rigid_pivot', axes: ['z'],
        limitsDeg: { z: [-65, 10] }, defaultOpenRatio: openAmount
    }));
    const legrestOff = makeOffsetGroup(legrestPivot, 'legrest_tilt_offset', { rot: [0, 0, -L.legDropRad] });

    const splitGap = 0.036 * S;
    const splitD = (L.tableD - splitGap) * 0.5;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'l' : 'r';
        const zCenter = sz * (splitD * 0.5 + splitGap * 0.5);
        const legKnuckle = makeMesh(`or_leg_hinge_${tag}`, makeRoundedBox(0.044 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.4), matChassis);
        legKnuckle.position.set(0, 0, zCenter);
        const legFrame = makeMesh(`or_leg_frame_${tag}`, makeRoundedBox(L.legW, L.frameThick, splitD, 0.010 * S, 2, L.smooth), matSteel);
        legFrame.position.set(L.legW * 0.5 + 0.006 * S, 0, zCenter);
        const legCushion = markNamedPart(makeMesh(`or_leg_cushion_${tag}`, makeRoundedBox(L.legW - 0.012 * S, L.cushionThick, splitD - 0.016 * S, 0.018 * S, 3, 2.2), matCushion));
        legCushion.position.set(L.legW * 0.5 + 0.006 * S, (L.frameThick + L.cushionThick) * 0.5 - 0.004 * S, zCenter);
        legrestOff.add(legKnuckle, legFrame, legCushion);
    }
    addSideRails(legrestOff, 'or_leg', 0.04 * S, L.legW - 0.04 * S, 0);

    if (hasSurgicalRig) {
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'l' : 'r';
            const zMount = sz * (L.tableD * 0.5 + 0.024 * S);
            const armPivot = markNamedPart(mountPivotAtLocal(`armboard_${tag}_pivot`, backrestOff, [-L.backW * 0.36, 0, zMount], {
                role: 'armboard_swing', kind: 'rigid_pivot', axes: ['y'],
                limitsDeg: { y: [-45, 45] }
            }));
            const armOff = makeOffsetGroup(armPivot, `armboard_${tag}_offset`, { rot: [0, sz * 0.22, 0] });
            const clampBlk = makeMesh(`or_arm_clamp_${tag}`, makeRoundedBox(0.056 * S, 0.042 * S, 0.044 * S, 0.006 * S, 1, 2.4), matChassis);
            const boardLen = 0.44 * S;
            const boardW = 0.145 * S;
            const boardBase = makeMesh(`or_armboard_base_${tag}`, makeRoundedBox(boardW, 0.020 * S, boardLen, 0.008 * S, 2, L.smooth), matSteel);
            boardBase.position.set(0, 0.010 * S, sz * (boardLen * 0.5 + 0.010 * S));
            const boardPad = makeMesh(`or_armboard_pad_${tag}`, makeRoundedBox(boardW - 0.012 * S, 0.032 * S, boardLen - 0.016 * S, 0.012 * S, 2, 2.2), matCushion);
            boardPad.position.set(0, 0.032 * S, sz * (boardLen * 0.5 + 0.010 * S));
            const armStrap = makeMesh(`or_armboard_strap_${tag}`, makeRoundedBox(boardW + 0.006 * S, 0.010 * S, 0.048 * S, 0.003 * S, 1, 2.4), matAccent);
            armStrap.position.set(0, 0.046 * S, sz * (boardLen * 0.62));
            armOff.add(clampBlk, boardBase, boardPad, armStrap);
        }

        const hoopX = -L.backW * 0.86;
        const hoopHalfZ = L.tableD * 0.5 + 0.024 * S;
        const hoopGeo = makeTaperedTube([
            [hoopX, 0, -hoopHalfZ],
            [hoopX, 0.30 * S, -hoopHalfZ],
            [hoopX, 0.42 * S, -hoopHalfZ * 0.62],
            [hoopX, 0.45 * S, 0],
            [hoopX, 0.42 * S, hoopHalfZ * 0.62],
            [hoopX, 0.30 * S, hoopHalfZ],
            [hoopX, 0, hoopHalfZ]
        ], 0.009 * S, 24, 8);
        const anesthesiaHoop = markNamedPart(makeMesh('or_anesthesia_screen_arch', hoopGeo, matSteel));
        backrestOff.add(anesthesiaHoop);
        hoopGeo.dispose();

        const ivX = -L.seatW * 0.34;
        const ivZ = -L.tableD * 0.5 - 0.026 * S;
        const ivClamp = makeMesh('or_iv_rail_clamp', makeRoundedBox(0.052 * S, 0.046 * S, 0.046 * S, 0.006 * S, 1, 2.4), matChassis);
        ivClamp.position.set(ivX, frameCenterY, ivZ);
        animGroup.add(ivClamp);

        const ivTopY = L.tableH + 0.78 * S;
        makeStrutBetween('or_iv_pole_lower', [ivX, frameCenterY - 0.02 * S, ivZ], [ivX, L.tableH + 0.34 * S, ivZ], L.rPole, matSteel, { parent: animGroup, embed: 0.010 * S });
        const ivCollar = makeMesh('or_iv_pole_collar', makeRoundedBox(0.030 * S, 0.042 * S, 0.030 * S, 0.008 * S, 1, 2.4), matAccent);
        ivCollar.position.set(ivX, L.tableH + 0.34 * S, ivZ);
        animGroup.add(ivCollar);
        makeStrutBetween('or_iv_pole_upper', [ivX, L.tableH + 0.34 * S, ivZ], [ivX, ivTopY, ivZ], L.rPole * 0.78, matSteel, { parent: animGroup, embed: 0.010 * S });
        makeStrutBetween('or_iv_crossbar', [ivX - 0.11 * S, ivTopY, ivZ], [ivX + 0.11 * S, ivTopY, ivZ], 0.006 * S, matSteel, { parent: animGroup, embed: 0.004 * S });

        const bagX = ivX + 0.08 * S;
        const bagY = ivTopY - 0.14 * S;
        makeStrutBetween('or_iv_bag_hanger', [bagX, ivTopY, ivZ], [bagX, bagY + 0.075 * S, ivZ], 0.004 * S, matSteel, { parent: animGroup, embed: 0.004 * S });
        const ivBagOuter = markNamedPart(makeMesh('or_iv_saline_bag', makeRoundedBox(0.095 * S, 0.145 * S, 0.042 * S, 0.016 * S, 2, 2.3), matGlass, false));
        ivBagOuter.position.set(bagX, bagY, ivZ);
        const ivBagFluid = makeMesh('or_iv_saline_fluid', makeRoundedBox(0.078 * S, 0.102 * S, 0.028 * S, 0.010 * S, 2, 2.3), matFluid, false);
        ivBagFluid.position.set(bagX, bagY - 0.014 * S, ivZ);
        animGroup.add(ivBagOuter, ivBagFluid);

        const pendX = L.seatW * 0.28;
        const pendZ = L.tableD * 0.5 + 0.044 * S;
        const pendClip = makeMesh('or_pendant_holster', makeRoundedBox(0.046 * S, 0.040 * S, 0.036 * S, 0.005 * S, 1, 2.4), matChassis);
        pendClip.position.set(pendX, frameCenterY, L.tableD * 0.5 + 0.024 * S);
        const pendantBody = markNamedPart(makeMesh('or_control_pendant', makeRoundedBox(0.072 * S, 0.148 * S, 0.028 * S, 0.009 * S, 2, 2.4), matShell));
        pendantBody.position.set(pendX, frameCenterY - 0.055 * S, pendZ);
        pendantBody.rotation.x = -0.14;
        animGroup.add(pendClip, pendantBody);
        mountSurfaceDecal('or_pendant_face_decal', pendantBody, matPendantDecal, [0.058 * S, 0.118 * S], { face: '+z', surfaceOffset: 0.003 * S });
    }

    addSocket('tabletop_center', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'character_rider'] });
    addSocket('seat_point', animGroup, [0, L.tableH, 0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, 0.010 * S, -L.trayD * 0.42], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [-L.backW * 0.5, (L.frameThick + L.cushionThick) * 0.5 + L.cushionThick * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(baseGroup, { name: 'col_or_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([seatGroup, backrestOff, legrestOff], { name: 'col_or_tabletop', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}