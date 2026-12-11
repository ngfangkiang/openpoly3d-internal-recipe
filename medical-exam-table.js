// Asset: medical_exam_table | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism (reclining backrest + 3 prismatic slides)
// Style: vinyl_chibi clinical_lab_pro | Zero raw primitives, full 4-view detail & night LEDs

export const meta = {
    id: 'medical_exam_table',
    name: 'Medical Exam Table',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['exam_table', 'reclining_backrest', 'openable_drawer', 'pullout_footstep', 'medical_station'],
    sceneTags: ['exam_table', 'hospital', 'clinic', 'medical', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'pediatric_sky', 'warm_sage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 1.64, min: 1.46, max: 1.82, step: 0.09 },
        hasExamRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.08, step: 0.06 }
    },
    presets: {
        default_hero: { label: 'Clinical Teal Exam Table', values: { colorway: 'clinical_teal', accentColor: '', tableLength: 1.64, hasExamRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pediatric Table', values: { colorway: 'pediatric_sky', accentColor: '', tableLength: 1.46, hasExamRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Recline & Open Clinic', values: { colorway: 'warm_sage', accentColor: '', tableLength: 1.82, hasExamRig: true, openAmount: 0.75, nightMode: false, scale: 1.08 } },
        night_or_state: { label: 'Night Shift Examination', values: { colorway: 'clinical_teal', accentColor: '#00E5FF', tableLength: 1.73, hasExamRig: true, openAmount: 0.45, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Streamlined Pediatric Unit', values: { colorway: 'pediatric_sky', accentColor: '#FF9E2C', tableLength: 1.55, hasExamRig: false, openAmount: 0.30, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rolling_medical_cart', 'clinic_vitals_monitor', 'hospital_iv_stand', 'doctor_rolling_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'pediatric_sky', 'warm_sage'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.46, 1.82, 1.64);
    const hasExamRig = options.hasExamRig !== undefined ? Boolean(options.hasExamRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.08, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasExamRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: { shell: '#F1F5F8', pad: '#2C8A8A', trim: '#D8E3EA', plinth: '#343D48', steel: '#C2CDD8', glow: '#00E5FF' },
        pediatric_sky: { shell: '#F5F7FA', pad: '#3E8ED0', trim: '#DCE8F5', plinth: '#3D4856', steel: '#C8D3DE', glow: '#FF9E2C' },
        warm_sage: { shell: '#F3F4EF', pad: '#58856D', trim: '#DFE6DE', plinth: '#3A4240', steel: '#C0C9C4', glow: '#64FFDA' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableL = tableLength * S;
    const tableTopY = 0.78 * S;
    const cushionH = 0.092 * S;
    const deckY = tableTopY - cushionH;
    const plinthH = 0.084 * S;
    const collarH = 0.036 * S;
    const cabH = deckY - plinthH - collarH;
    const cabL = tableL * 0.72;
    const cabW = 0.62 * S;
    const hingeZ = -0.10 * S;
    const backL = tableL * 0.45;
    const seatL = tableL * 0.51;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        tableW: 0.74 * S,
        tableL,
        tableTopY,
        cushionH,
        deckY,
        plinthH,
        collarH,
        cabW,
        cabH,
        cabL,
        cabCenterY: plinthH + cabH * 0.5,
        cabCenterZ: 0.04 * S,
        hingeZ,
        backL,
        seatL,
        stepW: 0.40 * S,
        stepH: 0.145 * S,
        stepD: 0.28 * S,
        stepStroke: 0.27 * S,
        drawerW: 0.46 * S,
        drawerH: 0.165 * S,
        drawerD: 0.46 * S,
        drawerStroke: 0.26 * S,
        hasExamRig
    });

    const matShell = makeMat('mat_exam_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.04, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_exam_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.50, metalness: 0.04
    });
    const matPad = makeMat('mat_exam_upholstery', 'cloth_accent', {
        color: pal.pad, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matPaper = makeMat('mat_exam_paper', 'secondary_trim', {
        color: '#F8FAF7', roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPlinth = makeMat('mat_exam_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_exam_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_exam_glass', 'glass_clear', {
        color: '#C8EEFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_exam_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matConsoleDecal = makeCanvasDecal('mat_exam_console_ui', (ctx, w, h) => {
        ctx.fillStyle = '#1C2630';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B5166';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(28, 34, 150, 18);
        ctx.fillStyle = '#E8F4FA';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CLINIC PRO 300', 28, 96, 300);
        ctx.fillStyle = '#7FD8BE';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('WARMER: 37.0 C', 28, 146, 260);
        ctx.fillStyle = '#A8C0D0';
        ctx.font = '20px monospace';
        ctx.fillText('LOCK: OK   TILT: READY', 28, 188, 280);
        const btnColors = ['#2C8A8A', '#3E8ED0', '#D4A24C', '#C93B4B'];
        for (let i = 0; i < 4; i++) {
            const bx = 340 + (i % 2) * 76;
            const by = 48 + Math.floor(i / 2) * 84;
            ctx.fillStyle = btnColors[i];
            ctx.beginPath();
            ctx.roundRect(bx, by, 58, 58, 12);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 26px sans-serif';
            ctx.fillText(['+', '-', '^', 'v'][i], bx + 20, by + 39, 32);
        }
    }, {
        width: 512, height: 256, roughness: 0.20, metalness: 0.08, transparent: false,
        dayEmissive: '#103038', dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const matRearPlateDecal = makeCanvasDecal('mat_exam_rear_plate', (ctx, w, h) => {
        ctx.fillStyle = '#26303A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9FB0BE';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F2F6F8';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('MED-TABLE SPEC', 26, 56, 204);
        ctx.fillStyle = '#C8D6E0';
        ctx.font = '18px monospace';
        ctx.fillText('230V ~ 50/60Hz', 26, 98, 204);
        ctx.fillText('MAX LOAD: 220KG', 26, 130, 204);
        ctx.fillText('IPX4 CLINICAL', 26, 162, 204);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(26, 190, 204, 34);
        ctx.fillStyle = '#1B2228';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('SERVICE ACCESS', 48, 214, 168);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_exam_shell) matByName.mat_exam_shell.color.set(p.shell);
        if (matByName.mat_exam_trim) matByName.mat_exam_trim.color.set(p.trim);
        if (matByName.mat_exam_upholstery) matByName.mat_exam_upholstery.color.set(p.pad);
        if (matByName.mat_exam_plinth) matByName.mat_exam_plinth.color.set(p.plinth);
        if (matByName.mat_exam_steel) matByName.mat_exam_steel.color.set(p.steel);
        if (matByName.mat_exam_glow) {
            matByName.mat_exam_glow.color.set(g);
            setDayEmissive(matByName.mat_exam_glow, g, 0.30);
            setNightEmissive(matByName.mat_exam_glow, g, 1.55);
        }
        if (matByName.mat_exam_console_ui) {
            setDayEmissive(matByName.mat_exam_console_ui, '#103038', 0.20);
            setNightEmissive(matByName.mat_exam_console_ui, g, 0.65);
        }
    });

    // ---- 1. Base Plinth & Leveling Feet ----
    const plinth = markNamedPart(makeMesh('exam_base_plinth', makeRoundedBox(L.cabW - 0.03 * S, L.plinthH, L.cabL - 0.03 * S, 0.016 * S, 2, L.smooth), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5 + 0.010 * S, L.cabCenterZ);
    animGroup.add(plinth);

    const footGeo = makeLatheProfile([[0, 0], [0.030 * S, 0], [0.032 * S, 0.014 * S], [0.020 * S, 0.028 * S], [0, 0.028 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`exam_level_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPlinth);
            foot.position.set(sx * (L.cabW * 0.5 - 0.065 * S), 0, L.cabCenterZ + sz * (L.cabL * 0.5 - 0.075 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // ---- 2. Main Clinical Pedestal Cabinet ----
    const cabBody = markNamedPart(makeMesh('exam_cabinet_body', makeRoundedBox(L.cabW, L.cabH, L.cabL, 0.024 * S, 2, L.smooth), matShell));
    cabBody.position.set(0, L.cabCenterY, L.cabCenterZ);
    animGroup.add(cabBody);

    const upperCollar = markNamedPart(makeMesh('exam_upper_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.collarH, L.cabL + 0.024 * S, 0.012 * S, 2, L.smooth)), matTrim));
    upperCollar.position.set(0, L.deckY - L.collarH * 0.5, L.cabCenterZ);
    animGroup.add(upperCollar);

    const frontFaceZ = L.cabCenterZ + L.cabL * 0.5;
    const rearFaceZ = L.cabCenterZ - L.cabL * 0.5;

    // Front (+Z) recessed step bay & clinical console
    const stepBay = markNamedPart(makeMesh('exam_step_bay', makeRecessedPanel(L.stepW + 0.07 * S, L.stepH + 0.06 * S, 0.045 * S, 0.028 * S, 0.032 * S, 0.008 * S, { upAxis: '+z' }), matTrim));
    stepBay.position.set(0, L.plinthH + L.stepH * 0.5 + 0.015 * S, frontFaceZ - 0.010 * S);
    animGroup.add(stepBay);

    const consoleHousing = markNamedPart(makeMesh('exam_front_console', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.68, 0.19 * S, 0.038 * S, 0.012 * S, 2, L.smooth)), matPlinth));
    consoleHousing.position.set(0, L.cabCenterY + L.cabH * 0.22, frontFaceZ + 0.012 * S);
    animGroup.add(consoleHousing);
    mountSurfaceDecal('exam_console_screen', consoleHousing, matConsoleDecal, [L.cabW * 0.58, 0.145 * S], { face: '+z', surfaceOffset: 0.0045 });

    const ledStrip = makeMesh('exam_status_led_bar', makeRoundedBox(L.cabW * 0.56, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5), matGlow, false);
    ledStrip.position.set(0, L.cabCenterY + L.cabH * 0.22 - 0.115 * S, frontFaceZ + 0.014 * S);
    animGroup.add(ledStrip);

    // Side (+X) recessed drawer surround bay
    const drawerBayFrame = markNamedPart(makeMesh('exam_drawer_bay_frame', makeRecessedPanel(0.042 * S, L.cabH * 0.78, L.drawerW + 0.09 * S, 0.028 * S, 0.028 * S, 0.008 * S, { upAxis: '+x' }), matTrim));
    drawerBayFrame.position.set(L.cabW * 0.5 - 0.010 * S, L.cabCenterY, L.cabCenterZ);
    animGroup.add(drawerBayFrame);

    // Left (-X) recessed service panel + stainless DIN accessory rail
    const leftPanel = makeMesh('exam_left_panel', makeRecessedPanel(0.038 * S, L.cabH * 0.72, L.cabL * 0.74, 0.032 * S, 0.022 * S, 0.008 * S, { upAxis: '-x' }), matTrim);
    leftPanel.position.set(-L.cabW * 0.5 + 0.008 * S, L.cabCenterY, L.cabCenterZ);
    animGroup.add(leftPanel);

    const railX = -L.cabW * 0.5 - 0.036 * S;
    const railY = L.deckY - L.collarH * 0.5 - 0.035 * S;
    const railZ0 = L.cabCenterZ - L.cabL * 0.36;
    const railZ1 = L.cabCenterZ + L.cabL * 0.36;
    makeStrutBetween('exam_din_rail_bar', [railX, railY, railZ0], [railX, railY, railZ1], 0.011 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
    for (const rz of [railZ0 + 0.05 * S, railZ1 - 0.05 * S]) {
        makeStrutBetween(`exam_din_rail_standoff_${rz > 0 ? 'f' : 'b'}`, [-L.cabW * 0.5 + 0.012 * S, railY, rz], [railX, railY, rz], 0.010 * S, matSteel, { parent: animGroup, embed: 0.010 * S });
    }

    // Rear (-Z) service hatch, louvers & medical rating plate
    const rearPanel = markNamedPart(makeMesh('exam_rear_service_panel', makeRecessedPanel(L.cabW * 0.78, L.cabH * 0.78, 0.040 * S, 0.030 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }), matTrim));
    rearPanel.position.set(0, L.cabCenterY, rearFaceZ + 0.010 * S);
    animGroup.add(rearPanel);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`exam_rear_louver_${i}`, makeRoundedBox(L.cabW * 0.44, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5), matPlinth);
        louver.position.set(0, L.cabCenterY - 0.04 * S - i * 0.036 * S, rearFaceZ - 0.004 * S);
        louver.rotation.x = 0.25;
        animGroup.add(louver);
    }
    const rearPlateHost = makeMesh('exam_rear_spec_plate', makeRoundedBox(0.18 * S, 0.14 * S, 0.016 * S, 0.004 * S, 1, 2.5), matSteel);
    rearPlateHost.position.set(0, L.cabCenterY + 0.105 * S, rearFaceZ - 0.006 * S);
    animGroup.add(rearPlateHost);
    mountSurfaceDecal('exam_rear_plate_decal', rearPlateHost, matRearPlateDecal, [0.16 * S, 0.125 * S], { face: '-z', surfaceOffset: 0.0045 });

    const powerInlet = makeMesh('exam_rear_power_inlet', makeRoundedBox(0.075 * S, 0.055 * S, 0.022 * S, 0.006 * S, 1, 2.5), matPlinth);
    powerInlet.position.set(-L.cabW * 0.22, L.plinthH + 0.065 * S, rearFaceZ - 0.006 * S);
    animGroup.add(powerInlet);

    // ---- 3. Prismatic Pull-Out Footstep (+Z) ----
    const stepPivot = markNamedPart(mountPivotAtLocal('drawer_step_pivot', animGroup, [0, L.plinthH + L.stepH * 0.5 + 0.010 * S, frontFaceZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.stepStroke] }, defaultOpenRatio: openAmount
    }));
    const stepOff = makeOffsetGroup(stepPivot, 'step_slide_offset', { pos: [0, 0, openAmount * L.stepStroke] });

    const stepBody = markNamedPart(makeMesh('exam_footstep_body', bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.016 * S, 2, L.smooth)), matShell));
    stepBody.position.set(0, 0, -L.stepD * 0.42);
    const stepTread = makeMesh('exam_footstep_tread', makeRoundedBox(L.stepW - 0.045 * S, 0.014 * S, L.stepD - 0.055 * S, 0.005 * S, 1, 2.5), matPlinth);
    stepTread.position.set(0, L.stepH * 0.5 + 0.004 * S, -L.stepD * 0.42);
    const stepHandle = makeMesh('exam_footstep_handle', makeRoundedBox(L.stepW * 0.46, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5), matSteel);
    stepHandle.position.set(0, 0.01 * S, L.stepD * 0.08 + 0.014 * S);
    stepOff.add(stepBody, stepTread, stepHandle);
    for (const sx of [-1, 1]) {
        makeStrutBetween(`exam_step_rail_${sx > 0 ? 'l' : 'r'}`, [sx * (L.stepW * 0.40), -L.stepH * 0.25, -L.stepD * 0.92], [sx * (L.stepW * 0.40), -L.stepH * 0.25, -0.02 * S], 0.009 * S, matSteel, { parent: stepOff, embed: 0.010 * S });
    }

    // ---- 4. Prismatic Side Storage Drawers (+X) ----
    const drawerYs = [L.cabCenterY + L.drawerH * 0.56, L.cabCenterY - L.drawerH * 0.56];
    const drawerRatios = [openAmount, openAmount * 0.35];
    let upperDrawerOff = null;

    for (let i = 0; i < 2; i++) {
        const tag = i === 0 ? 'upper' : 'lower';
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [L.cabW * 0.5, drawerYs[i], L.cabCenterZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [0, L.drawerStroke] }, defaultOpenRatio: drawerRatios[i]
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [drawerRatios[i] * L.drawerStroke, 0, 0] });
        if (i === 0) upperDrawerOff = dOff;

        const dBox = markNamedPart(makeMesh(`exam_drawer_${tag}_box`, makeRecessedPanel(L.drawerD, L.drawerH - 0.020 * S, L.drawerW, 0.020 * S, L.drawerH * 0.68, 0.006 * S, { upAxis: '+y' }), matTrim));
        dBox.position.set(-L.drawerD * 0.5, 0, 0);
        const dFront = makeMesh(`exam_drawer_${tag}_front`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.drawerH, L.drawerW + 0.024 * S, 0.009 * S, 2, L.smooth)), matShell);
        dFront.position.set(0.010 * S, 0, 0);
        const dPull = makeMesh(`exam_drawer_${tag}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.16 * S, 0.006 * S, 1, 2.5)), matSteel);
        dPull.position.set(0.032 * S, 0.012 * S, 0);
        dOff.add(dBox, dFront, dPull);

        if (i === 0) {
            const tray = makeMesh('exam_drawer_instrument_tray', makeRoundedBox(0.16 * S, 0.022 * S, 0.24 * S, 0.007 * S, 1, 2.5), matSteel);
            tray.position.set(-0.18 * S, -L.drawerH * 0.22, 0);
            const bottleGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.055 * S], [0.012 * S, 0.072 * S], [0.012 * S, 0.088 * S], [0, 0.088 * S]], 10);
            const bottle = makeMesh('exam_drawer_antiseptic_vial', bottleGeo, matPad);
            bottle.position.set(-0.16 * S, -L.drawerH * 0.16, -0.05 * S);
            dOff.add(tray, bottle);
            bottleGeo.dispose();
        }
    }

    // ---- 5. Stationary Seat Deck, Cushions & Stirrup Guides ----
    const seatCenterZ = L.hingeZ + 0.018 * S + L.seatL * 0.5;
    const seatPan = markNamedPart(makeMesh('exam_seat_subframe', makeRoundedBox(L.tableW - 0.04 * S, 0.028 * S, L.seatL - 0.02 * S, 0.010 * S, 2, L.smooth), matSteel));
    seatPan.position.set(0, L.deckY - 0.006 * S, seatCenterZ);
    animGroup.add(seatPan);

    const seatCushion = markNamedPart(makeMesh('exam_seat_cushion', makeRoundedBox(L.tableW, L.cushionH, L.seatL, 0.036 * S, 3, 2.3), matPad));
    seatCushion.position.set(0, L.deckY + L.cushionH * 0.5, seatCenterZ);
    animGroup.add(seatCushion);

    const seatPaper = makeMesh('exam_seat_paper_runner', makeRoundedBox(L.tableW * 0.68, 0.006 * S, L.seatL * 0.86, 0.003 * S, 1, 2.5), matPaper);
    seatPaper.position.set(0, L.tableTopY + 0.003 * S, seatCenterZ - 0.02 * S);
    animGroup.add(seatPaper);

    const seatStrap = makeMesh('exam_paper_retainer_strap', makeRoundedBox(L.tableW * 0.72, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.5), matSteel);
    seatStrap.position.set(0, L.tableTopY + 0.005 * S, seatCenterZ + L.seatL * 0.36);
    animGroup.add(seatStrap);

    // Tucked-away stainless patient stirrup bars at front corners (+Z)
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const stX = sx * (L.tableW * 0.42);
        const stY = L.deckY - 0.016 * S;
        const stZ0 = seatCenterZ + L.seatL * 0.25;
        const stZ1 = seatCenterZ + L.seatL * 0.48;
        makeStrutBetween(`exam_stirrup_rod_${tag}`, [stX, stY, stZ0], [stX, stY, stZ1], 0.010 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
        const heel = makeMesh(`exam_stirrup_heel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.036 * S, 0.065 * S, 0.010 * S, 2, L.smooth)), matSteel);
        heel.position.set(stX, stY - 0.010 * S, stZ1 + 0.015 * S);
        animGroup.add(heel);
    }

    // ---- 6. Articulated Reclining Backrest & Paper Roll Dispenser (hinge_mechanism) ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckY, L.hingeZ], {
        role: 'hinge_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 62] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [openAmount * (48 * Math.PI / 180), 0, 0] });

    const backPan = markNamedPart(makeMesh('exam_backrest_frame', makeRoundedBox(L.tableW - 0.04 * S, 0.028 * S, L.backL - 0.01 * S, 0.010 * S, 2, L.smooth), matSteel));
    backPan.position.set(0, -0.006 * S, -L.backL * 0.5);
    const backCushion = markNamedPart(makeMesh('exam_backrest_cushion', makeRoundedBox(L.tableW, L.cushionH, L.backL, 0.036 * S, 3, 2.3), matPad));
    backCushion.position.set(0, L.cushionH * 0.5, -L.backL * 0.5);

    const headrest = markNamedPart(makeMesh('exam_headrest_bolster', makeRoundedBox(L.tableW * 0.64, 0.055 * S, 0.16 * S, 0.024 * S, 2, 2.2), matPad));
    headrest.position.set(0, L.cushionH + 0.014 * S, -L.backL + 0.12 * S);

    const backPaper = makeMesh('exam_backrest_paper', makeRoundedBox(L.tableW * 0.68, 0.006 * S, L.backL * 0.90, 0.003 * S, 1, 2.5), matPaper);
    backPaper.position.set(0, L.cushionH + 0.003 * S, -L.backL * 0.50);

    backrestOff.add(backPan, backCushion, headrest, backPaper);

    // Twin machined backrest hinge knuckles bridging backrest to seat deck
    const knuckleGeo = makeLatheProfile([[0, -0.026 * S], [0.020 * S, -0.026 * S], [0.020 * S, 0.026 * S], [0, 0.026 * S]], 10);
    for (const sx of [-1, 1]) {
        const kn = makeMesh(`exam_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
        kn.rotation.z = Math.PI * 0.5;
        kn.position.set(sx * (L.tableW * 0.34), 0, 0);
        backrestOff.add(kn);
    }
    knuckleGeo.dispose();

    // Rear paper roll dispenser cradle attached to top (-Z) edge of backrest
    const rollZ = -L.backL - 0.048 * S;
    const rollY = L.cushionH * 0.42;
    const rollW = L.tableW * 0.68;
    const rollGeo = makeLatheProfile([[0, -rollW * 0.5], [0.042 * S, -rollW * 0.5], [0.042 * S, rollW * 0.5], [0, rollW * 0.5]], 14);
    const paperRoll = markNamedPart(makeMesh('exam_paper_roll', rollGeo, matPaper));
    paperRoll.rotation.z = Math.PI * 0.5;
    paperRoll.position.set(0, rollY, rollZ);
    const rodGeo = makeLatheProfile([[0, -rollW * 0.58], [0.009 * S, -rollW * 0.58], [0.009 * S, rollW * 0.58], [0, rollW * 0.58]], 8);
    const paperRod = makeMesh('exam_paper_rod', rodGeo, matSteel);
    paperRod.rotation.z = Math.PI * 0.5;
    paperRod.position.set(0, rollY, rollZ);
    backrestOff.add(paperRoll, paperRod);
    rollGeo.dispose();
    rodGeo.dispose();

    for (const sx of [-1, 1]) {
        const bx = sx * (rollW * 0.54);
        makeStrutBetween(`exam_paper_bracket_${sx > 0 ? 'l' : 'r'}`, [bx, -0.006 * S, -L.backL + 0.03 * S], [bx, rollY, rollZ], 0.008 * S, matSteel, { parent: backrestOff, embed: 0.010 * S });
    }

    // ---- 7. Optional Clinical Exam Lamp & Side Instrument Tray Rig (-X Hero Asymmetry) ----
    if (L.hasExamRig) {
        const rigX = -L.tableW * 0.5 - 0.065 * S;
        const rigZ = L.cabCenterZ + 0.08 * S;
        const clampBlock = makeMesh('exam_rig_rail_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.068 * S, 0.068 * S, 0.010 * S, 2, L.smooth)), matPlinth);
        clampBlock.position.set(railX, railY, rigZ);
        animGroup.add(clampBlock);

        makeStrutBetween('exam_rig_bridge', [railX, railY, rigZ], [rigX, railY, rigZ], 0.013 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
        makeStrutBetween('exam_rig_post', [rigX, railY - 0.04 * S, rigZ], [rigX, L.tableTopY + 0.44 * S, rigZ], 0.014 * S, matSteel, { parent: animGroup, embed: 0.012 * S });

        const lampArmPts = [
            [rigX, L.tableTopY + 0.42 * S, rigZ],
            [rigX - 0.03 * S, L.tableTopY + 0.62 * S, rigZ + 0.04 * S],
            [rigX + 0.14 * S, L.tableTopY + 0.72 * S, rigZ + 0.10 * S],
            [rigX + 0.28 * S, L.tableTopY + 0.64 * S, rigZ + 0.12 * S]
        ];
        const lampArm = markNamedPart(makeMesh('exam_lamp_gooseneck', makeTaperedTube(lampArmPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.011 * S], 14, 8), matSteel));
        animGroup.add(lampArm);

        const headX = rigX + 0.29 * S;
        const headY = L.tableTopY + 0.61 * S;
        const headZ = rigZ + 0.12 * S;
        const shadeGeo = makeLatheProfile([
            [0, 0.085 * S], [0.032 * S, 0.082 * S], [0.056 * S, 0.052 * S],
            [0.095 * S, 0.008 * S], [0.098 * S, 0], [0.086 * S, 0], [0, 0.025 * S]
        ], 14);
        const lampHead = markNamedPart(makeMesh('exam_lamp_head', shadeGeo, matShell));
        lampHead.position.set(headX, headY, headZ);
        lampHead.rotation.set(0.18, 0, 0.34);

        const bulbGeo = makeLatheProfile([[0, 0], [0.056 * S, 0.004 * S], [0.048 * S, 0.022 * S], [0, 0.026 * S]], 12);
        const lampBulb = makeMesh('exam_lamp_led_core', bulbGeo, matGlow, false);
        lampBulb.position.set(headX + 0.010 * S, headY - 0.006 * S, headZ + 0.006 * S);
        lampBulb.rotation.set(0.18, 0, 0.34);

        const lensGeo = makeLatheProfile([[0, 0], [0.082 * S, 0], [0.082 * S, 0.008 * S], [0, 0.010 * S]], 12);
        const lampLens = makeMesh('exam_lamp_lens', lensGeo, matGlass, false);
        lampLens.position.set(headX + 0.012 * S, headY - 0.012 * S, headZ + 0.008 * S);
        lampLens.rotation.set(0.18, 0, 0.34);

        animGroup.add(lampHead, lampBulb, lampLens);
        shadeGeo.dispose();
        bulbGeo.dispose();
        lensGeo.dispose();

        // Clip-on stainless side kidney/instrument tray on -X post
        const trayY = L.tableTopY + 0.10 * S;
        const trayX = rigX - 0.11 * S;
        makeStrutBetween('exam_side_tray_arm', [rigX, trayY - 0.015 * S, rigZ], [trayX + 0.04 * S, trayY - 0.015 * S, rigZ], 0.010 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
        const sideTray = markNamedPart(makeMesh('exam_side_instrument_tray', makeRecessedPanel(0.20 * S, 0.036 * S, 0.26 * S, 0.018 * S, 0.024 * S, 0.006 * S, { upAxis: '+y' }), matSteel));
        sideTray.position.set(trayX, trayY, rigZ);
        animGroup.add(sideTray);
    }

    // ---- 8. Standard Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableTopY, seatCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', backrestOff, [0, L.cushionH, -L.backL * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (upperDrawerOff) {
        addSocket('interior_socket', upperDrawerOff, [-0.18 * S, -0.02 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addSocket('slot_1', stepOff, [0, L.stepH * 0.5 + 0.010 * S, -L.stepD * 0.42], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinth, cabBody, seatCushion], { name: 'col_exam_table_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backCushion, { name: 'col_exam_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}