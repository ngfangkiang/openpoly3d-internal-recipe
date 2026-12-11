// Asset: paper_roll_exam_table | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ergonomic clinical examination table with hinged tilting backrest, under-headrest paper roll dispenser,
// draped sanitary exam paper, prismatic pull-out step stool, side supply drawers, and optional chrome stirrups.

export const meta = {
    id: 'paper_roll_exam_table',
    name: 'Paper Roll Exam Table',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['exam_table', 'tilting_backrest', 'pull_out_step', 'openable_drawer', 'paper_roll_dispenser'],
    sceneTags: ['exam_table', 'medical', 'clinic', 'hospital', 'paper_roll', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinic_teal', options: ['clinic_teal', 'pediatric_sky', 'surgical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.38, max: 1.76, step: 0.08 },
        hasStirrups: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.30, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Clinic Teal Exam Table', values: { colorway: 'clinic_teal', accentColor: '', tableLength: 1.56, hasStirrups: true, openAmount: 0.30, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pediatric Table', values: { colorway: 'pediatric_sky', accentColor: '', tableLength: 1.38, hasStirrups: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Exam Extended', values: { colorway: 'surgical_slate', accentColor: '', tableLength: 1.76, hasStirrups: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Clinic', values: { colorway: 'clinic_teal', accentColor: '#00E5FF', tableLength: 1.56, hasStirrups: true, openAmount: 0.55, nightMode: true, scale: 1.04 } },
        alt_silhouette: { label: 'Flat Therapy Table', values: { colorway: 'pediatric_sky', accentColor: '#FF9E2C', tableLength: 1.62, hasStirrups: false, openAmount: 0.15, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medical_iv_stand', 'clinic_instrument_cart', 'rolling_doctor_stool', 'hospital_privacy_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinic_teal', 'pediatric_sky', 'surgical_slate'], 'clinic_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.38, 1.76, 1.56);
    const hasStirrups = options.hasStirrups !== undefined ? Boolean(options.hasStirrups) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.30);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasStirrups, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinic_teal: { shell: '#EEF2F5', cushion: '#2B8A8E', trim: '#DCE4EC', frame: '#343C46', steel: '#C8D3DE', glow: '#00E5FF' },
        pediatric_sky: { shell: '#F5F4EE', cushion: '#4B89DC', trim: '#E5E8EE', frame: '#3E4756', steel: '#D0D8E2', glow: '#5CE1E6' },
        surgical_slate: { shell: '#E2E7ED', cushion: '#435060', trim: '#C6D0DB', frame: '#262C34', steel: '#BCC8D4', glow: '#38F2A6' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinic_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
    const L = strictLayout({
        S,
        tableW: 0.72 * S,
        tableL: tableLength * S,
        tableH: 0.80 * S,
        plinthH: 0.085 * S,
        footH: 0.026 * S,
        cabW: 0.60 * S,
        cabH: 0.575 * S,
        cabL: tableLength * 0.74 * S,
        riserH: 0.045 * S,
        cushionH: 0.095 * S,
        hingeZ: -0.04 * S,
        seatLen: tableLength * 0.5 * S + 0.04 * S,
        backLen: tableLength * 0.5 * S - 0.04 * S,
        stepW: 0.44 * S,
        stepH: 0.16 * S,
        stepD: 0.34 * S,
        stepStroke: 0.28 * S,
        frontDrawerW: 0.46 * S,
        frontDrawerH: 0.145 * S,
        frontDrawerD: 0.42 * S,
        frontDrawerStroke: 0.24 * S,
        sideDrawerW: 0.38 * S,
        sideDrawerH: 0.14 * S,
        sideDrawerD: 0.40 * S,
        sideDrawerStroke: 0.22 * S,
        rRoll: 0.056 * S,
        rCore: 0.020 * S,
        rollLen: 0.58 * S,
        maxTiltRad: (54 * Math.PI) / 180
    });

    const cabBotY = L.plinthH;
    const cabTopY = cabBotY + L.cabH;
    const cushionBotY = L.tableH - L.cushionH;
    const cabZCenter = 0.05 * S;
    const cabFrontZ = cabZCenter + L.cabL * 0.5;
    const cabBackZ = cabZCenter - L.cabL * 0.5;
    const tiltRad = openAmount * L.maxTiltRad;

    const matShell = makeMat('mat_exam_shell', 'primary_surface', { color: pal.shell, roughness: 0.38, metalness: 0.04 });
    const matTrim = makeMat('mat_exam_trim', 'secondary_trim', { color: pal.trim, roughness: 0.44, metalness: 0.06 });
    const matCushion = makeMat('mat_exam_cushion', 'cloth_accent', { color: pal.cushion, roughness: 0.58, metalness: 0.02, microKind: 'leather' });
    const matPaper = makeMat('mat_exam_paper', 'secondary_trim', { color: '#F7F8FA', roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold' });
    const matCore = makeMat('mat_exam_core', 'wood_natural', { color: '#B58B5A', roughness: 0.86, metalness: 0.0 });
    const matSteel = makeMat('mat_exam_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_exam_frame', 'metal_hardware', { color: pal.frame, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82 });
    const matRubber = makeMat('mat_exam_rubber', 'secondary_trim', { color: '#242930', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGlow = makeMat('mat_exam_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const decalControlMat = makeCanvasDecal('decal_exam_control_ui', (ctx, w, h) => {
        ctx.fillStyle = '#141B24';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B3B4E';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = glowHex;
        ctx.fillRect(32, 34, w - 64, 14);
        ctx.fillStyle = '#E8F4FA';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('CLINIC PRO-80', 36, 118, w - 72);
        ctx.fillStyle = '#8FA8BF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('WARMER: 37.0 C   READY', 36, 178, w - 72);
        ctx.fillStyle = '#243548';
        ctx.fillRect(36, 212, w - 72, 118);
        ctx.fillStyle = '#47E5BC';
        ctx.fillRect(54, 240, 140, 62);
        ctx.fillStyle = '#101820';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('OK', 96, 284, 90);
        ctx.fillStyle = '#D8E6F2';
        ctx.font = 'bold 36px monospace';
        ctx.fillText('H: 80cm  LOAD: 0kg', 214, 284, w - 260);
        ctx.fillStyle = '#6B8299';
        ctx.font = '26px sans-serif';
        ctx.fillText('SANITARY ROLL FEED · AUTO LOCK', 36, 382, w - 72);
    }, {
        width: 512, height: 420, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: true, emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const decalSpecMat = makeCanvasDecal('decal_exam_spec_plate', (ctx, w, h) => {
        ctx.fillStyle = '#D8E0E8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#384350';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1D2530';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('MED-TABLE SER. 400', 30, 74, w - 60);
        ctx.fillStyle = '#3E4C5C';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('MAX LOAD: 225 KG / 500 LB', 30, 128, w - 60);
        ctx.fillText('PAPER WIDTH: 530 MM', 30, 172, w - 60);
        ctx.fillStyle = '#2B8A8E';
        ctx.fillRect(30, 202, w - 60, 12);
    }, { width: 512, height: 256, transparent: false, roughness: 0.32, metalness: 0.42 });

    const decalLabelMat = makeCanvasDecal('decal_drawer_label', (ctx, w, h) => {
        ctx.fillStyle = '#F2F6FA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6C7D8E';
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#1E2A36';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('EXAM SUPPLIES', 22, 68, w - 44);
        ctx.fillStyle = '#2B8A8E';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('GLOVES · GAUZE', 22, 108, w - 44);
    }, { width: 384, height: 128, transparent: false, roughness: 0.48, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinic_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_exam_shell) matByName.mat_exam_shell.color.set(p.shell);
        if (matByName.mat_exam_trim) matByName.mat_exam_trim.color.set(p.trim);
        if (matByName.mat_exam_cushion) matByName.mat_exam_cushion.color.set(p.cushion);
        if (matByName.mat_exam_frame) matByName.mat_exam_frame.color.set(p.frame);
        if (matByName.mat_exam_steel) matByName.mat_exam_steel.color.set(p.steel);
        if (matByName.mat_exam_led) {
            matByName.mat_exam_led.color.set(g);
            setDayEmissive(matByName.mat_exam_led, g, 0.30);
            setNightEmissive(matByName.mat_exam_led, g, 1.65);
        }
    });

    // ---- 1. Grounded Plinth Base & Rubber Leveling Feet ----
    const plinthMesh = markNamedPart(makeMesh(
        'exam_base_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.03 * S, L.plinthH - L.footH * 0.5, L.cabL - 0.04 * S, 0.014 * S, 2, smooth)),
        matFrame
    ));
    plinthMesh.position.set(0, L.footH * 0.5 + (L.plinthH - L.footH * 0.5) * 0.5, cabZCenter);
    animGroup.add(plinthMesh);

    const rFoot = 0.028 * S;
    const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.94, L.footH * 0.7], [rFoot * 0.72, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const ft = makeMesh(`exam_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            ft.position.set(sx * (L.cabW * 0.5 - 0.075 * S), 0, cabZCenter + sz * (L.cabL * 0.5 - 0.095 * S));
            animGroup.add(ft);
        }
    }
    footGeo.dispose();

    // ---- 2. Main Clinical Cabinet Shell, Front Alcoves, Side Bays & Rear Service Panel ----
    const cabinetBody = markNamedPart(makeMesh(
        'exam_cabinet_body',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabL, 0.020 * S, 2, smooth)),
        matShell
    ));
    cabinetBody.position.set(0, cabBotY + L.cabH * 0.5, cabZCenter);
    animGroup.add(cabinetBody);

    const sideBandY = cabBotY + L.cabH * 0.5;
    const ledStrip = makeMesh('exam_status_led_strip', makeRoundedBox(L.cabW + 0.010 * S, 0.014 * S, 0.24 * S, 0.005 * S, 1, 2.5), matGlow, false);
    ledStrip.position.set(0, cabTopY - 0.028 * S, cabFrontZ - 0.18 * S);
    animGroup.add(ledStrip);

    // Front (+Z) recessed bays for pull-out step & front drawer
    const stepBayY = cabBotY + L.stepH * 0.5 + 0.018 * S;
    const frontStepBay = makeMesh('exam_front_step_bay', makeRecessedPanel(L.stepW + 0.045 * S, L.stepH + 0.04 * S, 0.055 * S, 0.018 * S, 0.036 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
    frontStepBay.position.set(0, stepBayY, cabFrontZ - 0.010 * S);
    animGroup.add(frontStepBay);

    const frontDrawerY = cabTopY - L.frontDrawerH * 0.5 - 0.065 * S;
    const frontDrawerBay = makeMesh('exam_front_drawer_bay', makeRecessedPanel(L.frontDrawerW + 0.045 * S, L.frontDrawerH + 0.04 * S, 0.055 * S, 0.018 * S, 0.036 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
    frontDrawerBay.position.set(0, frontDrawerY, cabFrontZ - 0.010 * S);
    animGroup.add(frontDrawerBay);

    // Left (+X) recessed side drawer bay
    const sideDrawerBay = makeMesh('exam_side_drawer_bay', makeRecessedPanel(0.055 * S, L.sideDrawerH * 2 + 0.08 * S, L.sideDrawerW + 0.06 * S, 0.022 * S, 0.036 * S, 0.006 * S, { upAxis: '+x' }), matTrim);
    sideDrawerBay.position.set(L.cabW * 0.5 - 0.010 * S, sideBandY + 0.015 * S, cabZCenter - 0.03 * S);
    animGroup.add(sideDrawerBay);

    // Right (-X) recessed clinical control console + 512px telemetry screen
    const ctrlBay = makeMesh('exam_control_console_bay', makeRecessedPanel(0.055 * S, 0.34 * S, 0.44 * S, 0.024 * S, 0.032 * S, 0.006 * S, { upAxis: '-x' }), matTrim);
    ctrlBay.position.set(-L.cabW * 0.5 + 0.010 * S, sideBandY + 0.04 * S, cabZCenter - 0.02 * S);
    animGroup.add(ctrlBay);

    const ctrlScreenBezel = makeMesh('exam_control_screen_bezel', makeRoundedBox(0.022 * S, 0.19 * S, 0.24 * S, 0.006 * S, 1, 2.5), matFrame);
    ctrlScreenBezel.position.set(-L.cabW * 0.5 - 0.006 * S, sideBandY + 0.06 * S, cabZCenter - 0.05 * S);
    animGroup.add(ctrlScreenBezel);
    mountSurfaceDecal('exam_control_screen_decal', ctrlScreenBezel, decalControlMat, [0.21 * S, 0.16 * S], { face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const rDial = 0.024 * S;
    const dialGeo = makeLatheProfile([[0, 0], [rDial, 0], [rDial, 0.018 * S], [rDial * 0.84, 0.024 * S], [0, 0.024 * S]], 12);
    const dialMesh = makeMesh('exam_control_dial', dialGeo, matSteel);
    dialMesh.rotation.z = Math.PI * 0.5;
    dialMesh.position.set(-L.cabW * 0.5 - 0.006 * S, sideBandY + 0.06 * S, cabZCenter + 0.13 * S);
    animGroup.add(dialMesh);
    dialGeo.dispose();

    // Rear (-Z) detailed service panel, ventilation louvers, push handle & spec nameplate
    const rearServiceBay = markNamedPart(makeMesh('exam_rear_service_bay', makeRecessedPanel(L.cabW - 0.10 * S, L.cabH - 0.10 * S, 0.052 * S, 0.028 * S, 0.030 * S, 0.006 * S, { upAxis: '+z' }), matTrim));
    rearServiceBay.rotation.y = Math.PI;
    rearServiceBay.position.set(0, sideBandY, cabBackZ + 0.010 * S);
    animGroup.add(rearServiceBay);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`exam_rear_louver_${i + 1}`, makeRoundedBox(L.cabW * 0.54, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5), matFrame);
        slat.position.set(0, cabBotY + 0.12 * S + i * 0.034 * S, cabBackZ - 0.006 * S);
        slat.rotation.x = 0.25;
        animGroup.add(slat);
    }

    const specPlaque = makeMesh('exam_rear_spec_plaque', makeRoundedBox(0.24 * S, 0.12 * S, 0.012 * S, 0.004 * S, 1, 2.5), matSteel);
    mountOnBounds(specPlaque, rearServiceBay, '-z', 0.002 * S, [0, 0.11 * S, 0], animGroup);
    mountSurfaceDecal('exam_rear_spec_decal', specPlaque, decalSpecMat, [0.22 * S, 0.105 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const rHandle = 0.010 * S;
    makeStrutBetween('exam_rear_handle_bar', [-0.18 * S, cabTopY - 0.055 * S, cabBackZ - 0.055 * S], [0.18 * S, cabTopY - 0.055 * S, cabBackZ - 0.055 * S], rHandle, matSteel, { parent: animGroup, embed: 0.008 * S });
    for (const sgn of [-1, 1]) {
        makeStrutBetween(`exam_rear_handle_post_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.16 * S, cabTopY - 0.055 * S, cabBackZ + 0.012 * S], [sgn * 0.16 * S, cabTopY - 0.055 * S, cabBackZ - 0.055 * S], rHandle * 0.9, matSteel, { parent: animGroup, embed: 0.008 * S });
    }

    // ---- 3. Prismatic Pull-Out Step Stool & Supply Drawers ----
    const stepPivot = markNamedPart(mountPivotAtLocal('step_slide_pivot', animGroup, [0, stepBayY, cabFrontZ + 0.008 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.stepStroke] }, defaultOpenRatio: openAmount
    }));
    const stepOff = makeOffsetGroup(stepPivot, 'step_slide_offset', { pos: [0, 0, openAmount * L.stepStroke] });
    const stepPlatform = markNamedPart(makeMesh('exam_step_platform', bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, 0.036 * S, L.stepD, 0.010 * S, 2, smooth)), matSteel));
    stepPlatform.position.set(0, L.stepH * 0.5 - 0.018 * S, -L.stepD * 0.5 + 0.025 * S);
    const stepTread = makeMesh('exam_step_rubber_tread', makeRoundedBox(L.stepW - 0.04 * S, 0.012 * S, L.stepD - 0.04 * S, 0.004 * S, 1, 2.5), matRubber);
    stepTread.position.set(0, L.stepH * 0.5 + 0.004 * S, -L.stepD * 0.5 + 0.025 * S);
    const stepFrontPlate = makeMesh('exam_step_front_plate', makeRoundedBox(L.stepW, L.stepH - 0.02 * S, 0.022 * S, 0.008 * S, 2, smooth), matShell);
    stepFrontPlate.position.set(0, 0, 0.016 * S);
    stepOff.add(stepPlatform, stepTread, stepFrontPlate);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const legBotY = -stepBayY;
        makeStrutBetween(`exam_step_leg_${tag}`, [sgn * (L.stepW * 0.5 - 0.04 * S), L.stepH * 0.5 - 0.02 * S, -0.02 * S], [sgn * (L.stepW * 0.5 - 0.04 * S), legBotY + 0.012 * S, -0.02 * S], 0.012 * S, matFrame, { parent: stepOff, embed: 0.010 * S });
        const glider = makeMesh(`exam_step_glider_${tag}`, makeRoundedBox(0.036 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.5), matRubber);
        glider.position.set(sgn * (L.stepW * 0.5 - 0.04 * S), legBotY + 0.009 * S, -0.02 * S);
        stepOff.add(glider);
    }

    const drawerFrontPivot = markNamedPart(mountPivotAtLocal('drawer_front_pivot', animGroup, [0, frontDrawerY, cabFrontZ + 0.008 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.frontDrawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerFrontOff = makeOffsetGroup(drawerFrontPivot, 'drawer_front_offset', { pos: [0, 0, openAmount * L.frontDrawerStroke * 0.65] });
    const fDrawerBox = markNamedPart(makeMesh('exam_front_drawer_box', makeRecessedPanel(L.frontDrawerW - 0.02 * S, L.frontDrawerH - 0.018 * S, L.frontDrawerD, 0.018 * S, L.frontDrawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matTrim));
    fDrawerBox.position.set(0, 0, -L.frontDrawerD * 0.5);
    const fDrawerFace = makeMesh('exam_front_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.frontDrawerW + 0.014 * S, L.frontDrawerH + 0.010 * S, 0.024 * S, 0.008 * S, 2, smooth)), matShell);
    fDrawerFace.position.set(0, 0, 0.012 * S);
    const fDrawerPull = makeMesh('exam_front_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matSteel);
    fDrawerPull.position.set(0, 0.012 * S, 0.032 * S);
    drawerFrontOff.add(fDrawerBox, fDrawerFace, fDrawerPull);

    const sideDrawerYList = [sideBandY + L.sideDrawerH * 0.5 + 0.025 * S, sideBandY - L.sideDrawerH * 0.5 - 0.005 * S];
    sideDrawerYList.forEach((dy, idx) => {
        const tag = idx === 0 ? 'top' : 'bot';
        const ratio = idx === 0 ? openAmount * 0.9 : openAmount * 0.35;
        const sPivot = markNamedPart(mountPivotAtLocal(`drawer_side_${tag}_pivot`, animGroup, [L.cabW * 0.5 + 0.008 * S, dy, cabZCenter - 0.03 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [0, L.sideDrawerStroke] }, defaultOpenRatio: ratio
        }));
        const sOff = makeOffsetGroup(sPivot, `drawer_side_${tag}_offset`, { pos: [ratio * L.sideDrawerStroke, 0, 0] });
        const sBox = makeMesh(`exam_side_drawer_${tag}_box`, makeRecessedPanel(L.sideDrawerD, L.sideDrawerH - 0.018 * S, L.sideDrawerW - 0.02 * S, 0.018 * S, L.sideDrawerH * 0.72, 0.005 * S, { upAxis: '+y' }), matTrim);
        sBox.position.set(-L.sideDrawerD * 0.5, 0, 0);
        const sFace = makeMesh(`exam_side_drawer_${tag}_face`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.sideDrawerH + 0.008 * S, L.sideDrawerW + 0.012 * S, 0.008 * S, 2, smooth)), matShell);
        sFace.position.set(0.012 * S, 0, 0);
        const sPull = makeMesh(`exam_side_drawer_${tag}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.14 * S, 0.006 * S, 1, 2.6)), matSteel);
        sPull.position.set(0.032 * S, 0.016 * S, 0);
        sOff.add(sBox, sFace, sPull);
        if (idx === 0) {
            mountSurfaceDecal('exam_side_drawer_label', sFace, decalLabelMat, [0.15 * S, 0.048 * S], { face: '+x', offsetUV: [0, -0.028 * S], surfaceOffset: 0.0045, conformToSurface: 'auto' });
        }
    });

    // ---- 4. Under-Cushion Steel Riser Cradle & Fixed Seat Cushion (+Z Half) ----
    const riserFrame = makeMesh('exam_riser_cradle', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.02 * S, L.riserH, L.cabL - 0.02 * S, 0.010 * S, 2, smooth)), matFrame);
    riserFrame.position.set(0, cabTopY + L.riserH * 0.5 - 0.004 * S, cabZCenter);
    animGroup.add(riserFrame);

    const seatCenterZ = L.hingeZ + L.seatLen * 0.5 + 0.006 * S;
    const seatPan = makeMesh('exam_seat_pan', makeRoundedBox(L.tableW - 0.05 * S, 0.026 * S, L.seatLen - 0.04 * S, 0.008 * S, 1, 2.5), matFrame);
    seatPan.position.set(0, cushionBotY + 0.006 * S, seatCenterZ);
    animGroup.add(seatPan);

    const seatCushion = markNamedPart(makeMesh(
        'exam_seat_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.cushionH, L.seatLen - 0.012 * S, 0.042 * S, 3, 2.25)),
        matCushion
    ));
    seatCushion.position.set(0, cushionBotY + L.cushionH * 0.5, seatCenterZ);
    animGroup.add(seatCushion);

    // Seat portion of draped sanitary exam paper + retention strap
    const paperW = L.rollLen - 0.02 * S;
    const seatPaperLen = L.seatLen * 0.80;
    const seatPaper = markNamedPart(makeMesh(
        'exam_seat_paper_sheet',
        makeRoundedBox(paperW, 0.008 * S, seatPaperLen, 0.003 * S, 1, 2.5),
        matPaper
    ));
    seatPaper.position.set(0, L.tableH + 0.005 * S, L.hingeZ + seatPaperLen * 0.5 + 0.02 * S);
    animGroup.add(seatPaper);

    const paperStrap = makeMesh('exam_paper_retention_strap', bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.012 * S, 0.010 * S, 0.028 * S, 0.004 * S, 1, 2.5)), matSteel);
    paperStrap.position.set(0, L.tableH + 0.011 * S, L.hingeZ + seatPaperLen - 0.09 * S);
    animGroup.add(paperStrap);

    // ---- 5. Hinged Tilting Backrest (lid_pivot), Paper Roll Dispenser & Draped Paper ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, cushionBotY, L.hingeZ], {
        role: 'lid_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 56] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'lid_open_offset', { rot: [tiltRad, 0, 0] });

    // Heavy twin hinge knuckles
    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`exam_backrest_hinge_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.048 * S, 0.036 * S, 0.048 * S, 0.010 * S, 2, 2.5), matSteel);
        knuckle.position.set(sgn * (L.cabW * 0.36), -0.004 * S, 0);
        backrestOff.add(knuckle);
    }

    const backPan = makeMesh('exam_backrest_pan', makeRoundedBox(L.tableW - 0.05 * S, 0.026 * S, L.backLen - 0.03 * S, 0.008 * S, 1, 2.5), matFrame);
    backPan.position.set(0, 0.008 * S, -L.backLen * 0.5 - 0.008 * S);
    const backCushion = markNamedPart(makeMesh(
        'exam_backrest_cushion',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.cushionH, L.backLen - 0.012 * S, 0.042 * S, 3, 2.25)),
        matCushion
    ));
    backCushion.position.set(0, L.cushionH * 0.5, -L.backLen * 0.5 - 0.008 * S);
    backrestOff.add(backPan, backCushion);

    // Sculpted ergonomic headrest pillow pad at top (-Z) of backrest
    const pillow = makeMesh('exam_headrest_bolster', makeRoundedBox(L.tableW * 0.72, 0.034 * S, 0.16 * S, 0.016 * S, 2, 2.2), matCushion);
    pillow.position.set(0, L.cushionH + 0.012 * S, -L.backLen + 0.10 * S);
    backrestOff.add(pillow);

    // Backrest draped sanitary paper sheet + curved feed wrap around head end
    const backPaper = markNamedPart(makeMesh(
        'exam_backrest_paper_sheet',
        makeRoundedBox(paperW, 0.008 * S, L.backLen - 0.04 * S, 0.003 * S, 1, 2.5),
        matPaper
    ));
    backPaper.position.set(0, L.cushionH + 0.006 * S, -L.backLen * 0.5 - 0.008 * S);
    backrestOff.add(backPaper);

    // Curved paper wrap feeding from the under-headrest roll over the -Z head edge onto the backrest
    const rollCenterY = -L.rRoll - 0.024 * S;
    const rollCenterZ = -L.backLen + 0.075 * S;
    const feedArcPts = [
        [rollCenterZ - L.rRoll * 0.85, rollCenterY + 0.010 * S],
        [-L.backLen - 0.020 * S, L.cushionH * 0.35],
        [-L.backLen - 0.014 * S, L.cushionH + 0.006 * S],
        [-L.backLen + 0.045 * S, L.cushionH + 0.009 * S],
        [-L.backLen + 0.045 * S, L.cushionH + 0.001 * S],
        [-L.backLen - 0.005 * S, L.cushionH - 0.002 * S],
        [-L.backLen - 0.010 * S, L.cushionH * 0.35],
        [rollCenterZ - L.rRoll * 0.72, rollCenterY + 0.010 * S]
    ];
    const paperFeedWrap = makeMesh(
        'exam_paper_feed_wrap',
        makeBeveledExtrude(feedArcPts, paperW, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }),
        matPaper
    );
    backrestOff.add(paperFeedWrap);

    // Stainless paper tear/guide bar across the head edge
    makeStrutBetween(
        'exam_paper_tear_bar',
        [-L.tableW * 0.44, L.cushionH + 0.016 * S, -L.backLen + 0.015 * S],
        [L.tableW * 0.44, L.cushionH + 0.016 * S, -L.backLen + 0.015 * S],
        0.008 * S, matSteel, { parent: backrestOff, embed: 0.008 * S }
    );

    // Under-headrest Paper Roll Dispenser Cradle, Chrome Rod & White Paper Roll
    const rollGeo = makeLatheProfile([
        [0, -L.rollLen * 0.5],
        [L.rCore * 1.1, -L.rollLen * 0.5],
        [L.rRoll, -L.rollLen * 0.5],
        [L.rRoll, L.rollLen * 0.5],
        [L.rCore * 1.1, L.rollLen * 0.5],
        [0, L.rollLen * 0.5]
    ], 18);
    const paperRollMesh = markNamedPart(makeMesh('exam_paper_roll', rollGeo, matPaper));
    paperRollMesh.rotation.z = Math.PI * 0.5;
    paperRollMesh.position.set(0, rollCenterY, rollCenterZ);
    backrestOff.add(paperRollMesh);
    rollGeo.dispose();

    const coreGeo = makeLatheProfile([
        [0, -L.rollLen * 0.5 - 0.006 * S],
        [L.rCore, -L.rollLen * 0.5 - 0.006 * S],
        [L.rCore, L.rollLen * 0.5 + 0.006 * S],
        [0, L.rollLen * 0.5 + 0.006 * S]
    ], 12);
    const paperCoreMesh = makeMesh('exam_paper_roll_core', coreGeo, matCore);
    paperCoreMesh.rotation.z = Math.PI * 0.5;
    paperCoreMesh.position.set(0, rollCenterY, rollCenterZ);
    backrestOff.add(paperCoreMesh);
    coreGeo.dispose();

    const rBar = 0.010 * S;
    makeStrutBetween(
        'exam_paper_dowel_rod',
        [-L.rollLen * 0.5 - 0.048 * S, rollCenterY, rollCenterZ],
        [L.rollLen * 0.5 + 0.048 * S, rollCenterY, rollCenterZ],
        rBar, matSteel, { parent: backrestOff, embed: 0.008 * S }
    );

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bx = sgn * (L.rollLen * 0.5 + 0.036 * S);
        const bracketArm = makeMesh(`exam_paper_bracket_${tag}`, makeRoundedBox(0.018 * S, Math.abs(rollCenterY) + 0.032 * S, 0.038 * S, 0.005 * S, 1, 2.5), matSteel);
        bracketArm.position.set(bx, rollCenterY * 0.5 + 0.006 * S, rollCenterZ);
        const endKnob = makeMesh(`exam_paper_knob_${tag}`, makeRoundedBox(0.022 * S, 0.032 * S, 0.032 * S, 0.010 * S, 2, 2.5), matFrame);
        endKnob.position.set(sgn * (L.rollLen * 0.5 + 0.056 * S), rollCenterY, rollCenterZ);
        backrestOff.add(bracketArm, endKnob);
    }

    // Coupled telescoping pneumatic gas-spring cylinder supporting the tilting backrest
    buildTelescopingPiston(
        'backrest_gas_spring',
        animGroup, [0, cabTopY - 0.02 * S, cabBackZ + 0.14 * S],
        backrestOff, [0, -0.008 * S, -L.backLen * 0.44],
        [0.016 * S, 0.009 * S],
        { cylinder: matFrame, rod: matSteel },
        { maxStrokeRatio: 2.1, embed: 0.012 * S }
    );

    // ---- 6. Optional Chrome Stirrups & Side Accessory Rail (`hasStirrups` Structure Knob) ----
    if (hasStirrups) {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * (L.tableW * 0.5 - 0.08 * S);
            const mountZ = L.hingeZ + L.seatLen - 0.12 * S;
            const collar = makeMesh(`exam_stirrup_collar_${tag}`, makeRoundedBox(0.048 * S, 0.044 * S, 0.068 * S, 0.010 * S, 2, 2.5), matFrame);
            collar.position.set(sx, cushionBotY - 0.018 * S, mountZ);
            animGroup.add(collar);

            const stirrupPts = [
                [sx, cushionBotY - 0.020 * S, mountZ],
                [sx + sgn * 0.04 * S, cushionBotY - 0.020 * S, mountZ + 0.16 * S],
                [sx + sgn * 0.09 * S, cushionBotY + 0.025 * S, mountZ + 0.25 * S],
                [sx + sgn * 0.11 * S, cushionBotY + 0.070 * S, mountZ + 0.27 * S]
            ];
            const barMesh = markNamedPart(makeMesh(`exam_stirrup_bar_${tag}`, makeTaperedTube(stirrupPts, 0.009 * S, 12, 8), matSteel));
            animGroup.add(barMesh);

            const cupGroup = makeGroup(`exam_stirrup_cup_grp_${tag}`);
            cupGroup.position.set(sx + sgn * 0.11 * S, cushionBotY + 0.072 * S, mountZ + 0.28 * S);
            cupGroup.rotation.set(-0.22, sgn * 0.24, 0);
            const heelBase = makeMesh(`exam_stirrup_heel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.022 * S, 0.12 * S, 0.009 * S, 2, 2.4)), matSteel);
            const heelBack = makeMesh(`exam_stirrup_back_${tag}`, makeRoundedBox(0.084 * S, 0.056 * S, 0.020 * S, 0.008 * S, 1, 2.5), matRubber);
            heelBack.position.set(0, 0.026 * S, -0.050 * S);
            cupGroup.add(heelBase, heelBack);
            animGroup.add(cupGroup);
        }

        // Side accessory stainless rail on +X edge of seat
        const railX = L.tableW * 0.5 + 0.028 * S;
        const railY = cushionBotY + 0.012 * S;
        makeStrutBetween('exam_side_acc_rail', [railX, railY, L.hingeZ + 0.08 * S], [railX, railY, L.hingeZ + L.seatLen - 0.14 * S], 0.009 * S, matSteel, { parent: animGroup, embed: 0.008 * S });
        for (const rz of [L.hingeZ + 0.12 * S, L.hingeZ + L.seatLen - 0.18 * S]) {
            makeStrutBetween(`exam_rail_standoff_${rz > 0.3 * S ? 'f' : 'b'}`, [L.tableW * 0.5 - 0.02 * S, railY, rz], [railX, railY, rz], 0.008 * S, matFrame, { parent: animGroup, embed: 0.008 * S });
        }
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.tableH + 0.010 * S, seatCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [0, L.tableH + 0.010 * S, seatCenterZ + 0.08 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, L.cushionH + 0.012 * S, -L.backLen * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerFrontOff, [0, -0.01 * S, -L.frontDrawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinthMesh, cabinetBody, seatCushion], { name: 'col_exam_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backCushion, paperRollMesh], { name: 'col_exam_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    addAutoCollider(stepOff, { name: 'col_exam_step', type: 'box', parentNode: stepOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}