// Asset: clinical_exam_couch | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical Exam Couch — Articulated Backrest, Recessed Supply Drawer, Paper Roll & Pull-Out Step
export const meta = {
    id: 'clinical_exam_couch',
    name: 'Clinical Exam Couch',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.10, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_exam_table', 'articulated_backrest', 'openable_drawer', 'pullout_step', 'surface_placement'],
    sceneTags: ['exam_couch', 'medical', 'clinic', 'hospital', 'furniture', 'clinical_lab', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'sterile_white', 'pediatric_sky'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.85, min: 1.70, max: 2.00, step: 0.10 },
        hasPaperRollAndStep: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Teal Exam Couch', values: { colorway: 'clinical_teal', accentColor: '', widthSpan: 1.85, hasPaperRollAndStep: true, openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Triage Table', values: { colorway: 'sterile_white', accentColor: '', widthSpan: 1.70, hasPaperRollAndStep: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Extended Clinic Suite', values: { colorway: 'pediatric_sky', accentColor: '', widthSpan: 2.00, hasPaperRollAndStep: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ward Standby', values: { colorway: 'clinical_teal', accentColor: '#00E5FF', widthSpan: 1.85, hasPaperRollAndStep: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Minimalist Sterile Bed', values: { colorway: 'sterile_white', accentColor: '#2F6FD6', widthSpan: 1.90, hasPaperRollAndStep: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medical_instrument_cart', 'clinic_privacy_screen', 'rolling_doctor_stool', 'wall_vital_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'sterile_white', 'pediatric_sky'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.70, 2.00, 1.85);
    const hasPaperRollAndStep = options.hasPaperRollAndStep !== undefined ? Boolean(options.hasPaperRollAndStep) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasPaperRollAndStep, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: { shell: '#EEF3F7', pad: '#2C7F8A', padTrim: '#1F5C65', steel: '#C2CDD8', frame: '#36404A', glow: '#00E5FF' },
        sterile_white: { shell: '#F4F6F9', pad: '#486078', padTrim: '#324457', steel: '#C8D2DC', frame: '#2E343D', glow: '#4DD0E1' },
        pediatric_sky: { shell: '#F2F5F8', pad: '#3B82C4', padTrim: '#285F94', steel: '#C4CFD9', frame: '#3C4652', glow: '#FFB74D' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);
    const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

    const couchW = widthSpan * S;
    const couchD = 0.70 * S;
    const footH = 0.045 * S;
    const kickH = 0.065 * S;
    const cabH = 0.49 * S;
    const frameH = 0.042 * S;
    const cushionH = 0.118 * S;
    const deckTopY = footH + kickH + cabH + frameH;
    const couchH = deckTopY + cushionH;
    const backLen = couchW * 0.36;
    const seatLen = couchW - backLen - 0.024 * S;
    const hingeX = -couchW * 0.5 + backLen + 0.012 * S;
    const cabW = couchW * 0.78;
    const cabD = couchD * 0.84;
    const cabBaseY = footH + kickH;

    const L = strictLayout({
        S, couchW, couchD, couchH, footH, kickH, cabH, frameH, cushionH,
        deckTopY, backLen, seatLen, hingeX, cabW, cabD, cabBaseY,
        seatCenterX: hingeX + 0.012 * S + seatLen * 0.5,
        drawerW: cabW * 0.44, drawerH: cabH * 0.36, drawerD: cabD * 0.78, drawerStroke: 0.30 * S,
        stepW: cabW * 0.36, stepH: 0.11 * S, stepD: cabD * 0.62, stepStroke: 0.34 * S,
        backrestRad: (openAmount * 48) * Math.PI / 180,
        rFoot: 0.026 * S, rRoll: 0.038 * S, rRail: 0.014 * S
    });

    const matShell = makeMat('mat_couch_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matUpholstery = makeMat('mat_couch_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.56, metalness: 0.02, microKind: 'leather'
    });
    const matPadTrim = makeMat('mat_couch_pad_trim', 'secondary_trim', {
        color: pal.padTrim, roughness: 0.64, metalness: 0.02, microKind: 'leather'
    });
    const matSteel = makeMat('mat_couch_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matFrame = makeMat('mat_couch_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.78
    });
    const matRubber = makeMat('mat_couch_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matPaper = makeMat('mat_couch_paper', 'secondary_trim', {
        color: '#F7F9FB', roughness: 0.88, metalness: 0.0, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_couch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPanelDecal = makeCanvasDecal('mat_couch_panel_ui', (ctx, w, h) => {
        ctx.fillStyle = '#1B2430';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4B637A';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(24, 26, w - 48, 30);
        ctx.fillStyle = '#0F1A24';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('CLINIC EXAM-04', 34, 48, w - 68);
        ctx.fillStyle = '#DCE8F2';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('BACKREST LOCK: OK', 26, 92, w - 52);
        ctx.fillText('MAX LOAD: 220 KG', 26, 122, w - 52);
        ctx.fillStyle = '#2E4052';
        ctx.fillRect(24, 146, 92, 54);
        ctx.fillRect(136, 146, 92, 54);
        ctx.fillStyle = '#7CE8FF';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('UP', 52, 180, 60);
        ctx.fillText('DN', 164, 180, 60);
    }, { width: 256, height: 256, roughness: 0.22, metalness: 0.08, transparent: false, dayEmissive: '#0C2430', dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 0.65 });

    const matRearSpecDecal = makeCanvasDecal('mat_couch_rear_spec', (ctx, w, h) => {
        ctx.fillStyle = '#DCE3EA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#36404A';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1E2730';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('MED-COUCH V1.0', 26, 52, w - 52);
        ctx.font = '16px sans-serif';
        ctx.fillText('ISO-13485 CERTIFIED', 26, 86, w - 52);
        ctx.fillText('220-240V ~ 50/60HZ', 26, 114, w - 52);
        ctx.fillStyle = '#2C7F8A';
        ctx.fillRect(26, 134, w - 52, 16);
    }, { width: 256, height: 180, roughness: 0.42, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_couch_shell) matByName.mat_couch_shell.color.set(p.shell);
        if (matByName.mat_couch_pad) matByName.mat_couch_pad.color.set(p.pad);
        if (matByName.mat_couch_pad_trim) matByName.mat_couch_pad_trim.color.set(p.padTrim);
        if (matByName.mat_couch_steel) matByName.mat_couch_steel.color.set(p.steel);
        if (matByName.mat_couch_frame) matByName.mat_couch_frame.color.set(p.frame);
        if (matByName.mat_couch_glow) {
            matByName.mat_couch_glow.color.set(g);
            setDayEmissive(matByName.mat_couch_glow, g, 0.22);
            setNightEmissive(matByName.mat_couch_glow, g, 1.45);
        }
    });

    // --- 1. Leveling Feet & Toe-Kick Plinth ---
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 1.15, 0], [L.rFoot * 1.15, L.footH * 0.45],
        [L.rFoot * 0.72, L.footH * 0.55], [L.rFoot * 0.72, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 12);
    const footCollarGeo = makeLatheProfile([
        [0, L.footH * 0.42], [L.rFoot * 0.92, L.footH * 0.42],
        [L.rFoot * 0.92, L.footH * 0.85], [0, L.footH * 0.85]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.cabW * 0.5 - 0.11 * S);
            const fz = sz * (L.cabD * 0.5 - 0.09 * S);
            const foot = markNamedPart(makeMesh(`couch_foot_${tag}`, footGeo, matRubber));
            foot.position.set(fx, 0, fz);
            const collar = makeMesh(`couch_foot_collar_${tag}`, footCollarGeo, matSteel);
            collar.position.set(fx, 0, fz);
            animGroup.add(foot, collar);
        }
    }
    footGeo.dispose();
    footCollarGeo.dispose();

    const toeKick = markNamedPart(makeMesh('couch_toe_kick', makeRoundedBox(L.cabW - 0.06 * S, L.kickH + 0.016 * S, L.cabD - 0.08 * S, 0.010 * S, 2, smoothVal), matFrame));
    toeKick.position.set(0, L.footH + L.kickH * 0.5, 0);
    animGroup.add(toeKick);

    const kickLed = makeMesh('couch_under_led', makeRoundedBox(L.cabW * 0.62, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    kickLed.position.set(0, L.cabBaseY - 0.008 * S, L.cabD * 0.5 - 0.044 * S);
    animGroup.add(kickLed);

    // --- 2. Main Clinical Cabinet Housing & Recessed Bays ---
    const cabBody = markNamedPart(makeMesh('couch_cabinet_body', makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.018 * S, 2, smoothVal), matShell));
    cabBody.position.set(0, L.cabBaseY + L.cabH * 0.5, 0);
    animGroup.add(cabBody);

    const drawerCenterX = -L.cabW * 0.22;
    const drawerCenterY = L.cabBaseY + L.cabH * 0.66;
    const drawerBay = makeMesh('couch_drawer_bay', makeRecessedPanel(L.drawerW + 0.036 * S, L.drawerH + 0.036 * S, 0.065 * S, 0.016 * S, 0.048 * S, 0.006 * S, { upAxis: '+z' }), matFrame);
    drawerBay.position.set(drawerCenterX, drawerCenterY, L.cabD * 0.5 - 0.018 * S);
    animGroup.add(drawerBay);

    const lowerBay = makeMesh('couch_lower_storage_bay', makeRecessedPanel(L.drawerW + 0.036 * S, L.cabH * 0.36, 0.065 * S, 0.018 * S, 0.048 * S, 0.006 * S, { upAxis: '+z' }), matShell);
    lowerBay.position.set(drawerCenterX, L.cabBaseY + L.cabH * 0.24, L.cabD * 0.5 - 0.018 * S);
    animGroup.add(lowerBay);

    // Front Clinical Control Plaque (mounted proud of cabinet face via mountOnBounds)
    const plaqueX = L.cabW * 0.24;
    const plaqueY = L.cabBaseY + L.cabH * 0.68;
    const plaqueBezel = markNamedPart(makeMesh('couch_control_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.22 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matFrame));
    mountOnBounds(plaqueBezel, cabBody, '+z', 0.006 * S, [plaqueX, plaqueY - (L.cabBaseY + L.cabH * 0.5), 0], animGroup);
    mountSurfaceDecal('couch_control_decal', plaqueBezel, matPanelDecal, [0.20 * S, 0.18 * S], { face: '+z', surfaceOffset: 0.0045 });

    const statusLed = makeMesh('couch_status_led', makeRoundedBox(0.14 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false);
    statusLed.position.set(plaqueX, plaqueY - 0.125 * S, L.cabD * 0.5 + 0.006 * S);
    animGroup.add(statusLed);

    // Rear Service Panel, Ventilation Louvers & Power Cleat (BACK 3/4 Polish)
    const rearPanel = markNamedPart(makeMesh('couch_rear_service_panel', makeRecessedPanel(L.cabW * 0.56, L.cabH * 0.68, 0.045 * S, 0.024 * S, 0.026 * S, 0.006 * S, { upAxis: '+z' }), matShell));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(-L.cabW * 0.08, L.cabBaseY + L.cabH * 0.52, -L.cabD * 0.5 - 0.006 * S);
    animGroup.add(rearPanel);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`couch_rear_louver_${i + 1}`, makeRoundedBox(L.cabW * 0.22, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matFrame);
        louver.position.set(-L.cabW * 0.20, L.cabBaseY + L.cabH * (0.34 + i * 0.095), -L.cabD * 0.5 - 0.010 * S);
        louver.rotation.x = 0.24;
        animGroup.add(louver);
    }

    const rearPlate = makeMesh('couch_rear_spec_plate', makeRoundedBox(0.22 * S, 0.15 * S, 0.018 * S, 0.005 * S, 1, 2.5), matSteel);
    mountOnBounds(rearPlate, cabBody, '-z', 0.004 * S, [L.cabW * 0.24, 0.04 * S, 0], animGroup);
    mountSurfaceDecal('couch_rear_spec_decal', rearPlate, matRearSpecDecal, [0.19 * S, 0.13 * S], { face: '-z', surfaceOffset: 0.0045 });

    const powerInlet = makeMesh('couch_rear_power_inlet', makeRoundedBox(0.085 * S, 0.065 * S, 0.024 * S, 0.006 * S, 1, 2.4), matFrame);
    powerInlet.position.set(L.cabW * 0.24, L.cabBaseY + 0.10 * S, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(powerInlet);

    // Side Trim Bumpers
    for (const sx of [-1, 1]) {
        const bumper = makeMesh(`couch_side_bumper_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.044 * S, L.cabD * 0.72, 0.008 * S, 2, 2.4), matRubber);
        bumper.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.cabBaseY + 0.06 * S, 0);
        animGroup.add(bumper);
    }

    // --- 3. Upper Steel Chassis Deck & Support Rails ---
    const chassisFrame = markNamedPart(makeMesh('couch_chassis_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.couchW - 0.06 * S, L.frameH, L.couchD - 0.06 * S, 0.012 * S, 2, smoothVal)), matFrame));
    chassisFrame.position.set(0, L.cabBaseY + L.cabH + L.frameH * 0.5 - 0.004 * S, 0);
    animGroup.add(chassisFrame);

    // Side Assist Handle (+Z Front Edge)
    const railPts = [
        [L.seatCenterX - 0.20 * S, L.deckTopY - 0.018 * S, L.couchD * 0.5 - 0.04 * S],
        [L.seatCenterX - 0.19 * S, L.deckTopY - 0.018 * S, L.couchD * 0.5 + 0.048 * S],
        [L.seatCenterX + 0.19 * S, L.deckTopY - 0.018 * S, L.couchD * 0.5 + 0.048 * S],
        [L.seatCenterX + 0.20 * S, L.deckTopY - 0.018 * S, L.couchD * 0.5 - 0.04 * S]
    ];
    const assistRail = markNamedPart(makeMesh('couch_assist_rail', makeTaperedTube(railPts, L.rRail, 16, 10), matSteel));
    animGroup.add(assistRail);

    // --- 4. Fixed Seat & Leg Cushion (+X Section) ---
    const seatTrim = makeMesh('couch_seat_trim', makeRoundedBox(L.seatLen - 0.018 * S, 0.028 * S, L.couchD - 0.024 * S, 0.010 * S, 2, smoothVal), matPadTrim);
    seatTrim.position.set(L.seatCenterX, L.deckTopY + 0.010 * S, 0);
    const seatCushion = markNamedPart(makeMesh('couch_seat_cushion', makeRoundedBox(L.seatLen, L.cushionH, L.couchD, 0.044 * S, 3, 2.25), matUpholstery));
    seatCushion.position.set(L.seatCenterX, L.deckTopY + L.cushionH * 0.5 + 0.006 * S, 0);
    animGroup.add(seatTrim, seatCushion);

    // --- 5. Articulated Backrest (-X Section, Hinged along Z) ---
    for (const sz of [-1, 1]) {
        const hingeKnuckle = makeMesh(`couch_hinge_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.046 * S, 0.030 * S, 0.040 * S, 0.008 * S, 1, 2.4), matSteel);
        hingeKnuckle.position.set(L.hingeX, L.deckTopY, sz * (L.couchD * 0.36));
        animGroup.add(hingeKnuckle);
    }

    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [L.hingeX, L.deckTopY, 0], {
        role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-55, 0] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [0, 0, -L.backrestRad] });

    const backPlate = makeMesh('couch_backrest_plate', makeRoundedBox(L.backLen - 0.02 * S, 0.026 * S, L.couchD - 0.04 * S, 0.008 * S, 2, smoothVal), matFrame);
    backPlate.position.set(-L.backLen * 0.5 - 0.012 * S, 0.010 * S, 0);
    const backTrim = makeMesh('couch_backrest_trim', makeRoundedBox(L.backLen - 0.018 * S, 0.026 * S, L.couchD - 0.024 * S, 0.010 * S, 2, smoothVal), matPadTrim);
    backTrim.position.set(-L.backLen * 0.5 - 0.012 * S, 0.022 * S, 0);
    const backCushion = markNamedPart(makeMesh('couch_backrest_cushion', makeRoundedBox(L.backLen, L.cushionH, L.couchD, 0.044 * S, 3, 2.25), matUpholstery));
    backCushion.position.set(-L.backLen * 0.5 - 0.012 * S, L.cushionH * 0.5 + 0.008 * S, 0);

    const headPillow = markNamedPart(makeMesh('couch_headrest_pillow', makeRoundedBox(0.22 * S, 0.068 * S, L.couchD * 0.62, 0.028 * S, 3, 2.2), matPadTrim));
    headPillow.position.set(-L.backLen + 0.16 * S, L.cushionH + 0.032 * S, 0);
    backrestOff.add(backPlate, backTrim, backCushion, headPillow);

    // Hydraulic Telescoping Gas Strut Supporting Articulated Backrest
    buildTelescopingPiston(
        'backrest_strut', animGroup, [L.hingeX - 0.14 * S, L.deckTopY - 0.03 * S, 0],
        backrestOff, [-L.backLen * 0.54, 0.008 * S, 0],
        [0.016 * S, 0.010 * S], { cylinder: matFrame, rod: matSteel },
        { embed: 0.014 * S, maxStrokeRatio: 1.85 }
    );

    // --- 6. Sliding Recessed Medical Supply Drawer (+Z Prismatic Slide) ---
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [drawerCenterX, drawerCenterY, L.cabD * 0.5 - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh('couch_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matShell));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('couch_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.008 * S, 2, smoothVal)), matShell);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerPull = makeMesh('couch_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matSteel);
    drawerPull.position.set(0, 0.012 * S, 0.028 * S);

    // Interior Sterile Supplies inside Drawer
    const gauzeTray = makeMesh('couch_drawer_gauze_tray', makeRoundedBox(L.drawerW * 0.42, 0.045 * S, 0.14 * S, 0.008 * S, 2, 2.4), matPaper);
    gauzeTray.position.set(-L.drawerW * 0.18, -L.drawerH * 0.16, -L.drawerD * 0.36);
    const bottleGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.075 * S], [0.014 * S, 0.095 * S], [0.014 * S, 0.11 * S], [0, 0.11 * S]], 10);
    const sanitizerBottle = makeMesh('couch_drawer_bottle', bottleGeo, matUpholstery);
    sanitizerBottle.position.set(L.drawerW * 0.20, -L.drawerH * 0.36, -L.drawerD * 0.32);
    bottleGeo.dispose();
    drawerOff.add(drawerBox, drawerFront, drawerPull, gauzeTray, sanitizerBottle);

    // --- 7. Structure Toggle: Hygienic Paper Roll Dispenser + Pull-Out Patient Step ---
    if (hasPaperRollAndStep) {
        // Paper Roll Dispenser at -X Head End of Backrest
        const rollX = -L.backLen - 0.068 * S;
        const rollY = 0.032 * S;
        const rollW = L.couchD * 0.78;
        const rollGeo = makeLatheProfile([
            [0, -rollW * 0.5], [L.rRoll, -rollW * 0.5],
            [L.rRoll, rollW * 0.5], [0, rollW * 0.5]
        ], 16);
        const paperRoll = markNamedPart(makeMesh('couch_paper_roll', rollGeo, matPaper));
        paperRoll.rotation.x = Math.PI * 0.5;
        paperRoll.position.set(rollX, rollY, 0);
        backrestOff.add(paperRoll);
        rollGeo.dispose();

        for (const sz of [-1, 1]) {
            const bz = sz * (rollW * 0.5 + 0.018 * S);
            makeStrutBetween(`couch_roll_bracket_${sz > 0 ? 'f' : 'b'}`, [-L.backLen + 0.04 * S, 0.012 * S, bz], [rollX, rollY, bz], 0.010 * S, matSteel, { parent: backrestOff, embed: 0.012 * S });
        }

        // Hygienic Paper Runner Sheet & Stainless Tear Bar (stepped proud of cushion to prevent Z-fighting)
        const paperRunner = makeMesh('couch_paper_runner', makeRoundedBox(L.seatLen * 0.84, 0.008 * S, rollW * 0.96, 0.003 * S, 1, 2.5), matPaper);
        paperRunner.position.set(L.seatCenterX - 0.02 * S, L.couchH + 0.008 * S, 0);
        const tearBar = makeMesh('couch_paper_tear_bar', makeRoundedBox(0.024 * S, 0.012 * S, L.couchD * 0.86, 0.004 * S, 1, 2.5), matSteel);
        tearBar.position.set(L.seatCenterX + L.seatLen * 0.36, L.couchH + 0.014 * S, 0);
        animGroup.add(paperRunner, tearBar);

        // Pull-Out Patient Step Stool (+X Lower Front Bay, Prismatic Slide)
        const stepCenterX = L.cabW * 0.24;
        const stepBaseY = L.footH + 0.055 * S;
        const stepBay = makeMesh('couch_step_bay', makeRecessedPanel(L.stepW + 0.034 * S, L.stepH + 0.036 * S, 0.065 * S, 0.016 * S, 0.048 * S, 0.005 * S, { upAxis: '+z' }), matFrame);
        stepBay.position.set(stepCenterX, stepBaseY + L.stepH * 0.35, L.cabD * 0.5 - 0.018 * S);
        animGroup.add(stepBay);

        const stepPivot = markNamedPart(mountPivotAtLocal('step_stool_pivot', animGroup, [stepCenterX, stepBaseY, L.cabD * 0.5 - 0.01 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.stepStroke] }, defaultOpenRatio: openAmount
        }));
        const stepOff = makeOffsetGroup(stepPivot, 'step_stool_offset', { pos: [0, 0, openAmount * L.stepStroke] });

        const stepDeck = markNamedPart(makeMesh('couch_step_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, 0.034 * S, L.stepD, 0.008 * S, 2, smoothVal)), matSteel));
        stepDeck.position.set(0, 0.045 * S, -L.stepD * 0.5 + 0.02 * S);
        const stepTread = makeMesh('couch_step_tread', makeRoundedBox(L.stepW - 0.04 * S, 0.012 * S, L.stepD - 0.06 * S, 0.004 * S, 1, 2.5), matRubber);
        stepTread.position.set(0, 0.066 * S, -L.stepD * 0.5 + 0.02 * S);
        const stepFrontLip = makeMesh('couch_step_front_lip', makeRoundedBox(L.stepW + 0.016 * S, L.stepH, 0.024 * S, 0.008 * S, 2, smoothVal), matShell);
        stepFrontLip.position.set(0, 0.028 * S, 0.014 * S);
        stepOff.add(stepDeck, stepTread, stepFrontLip);
    }

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [L.seatCenterX, L.couchH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [L.seatCenterX, L.couchH, L.couchD * 0.10], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.44], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_couch_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_couch_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}