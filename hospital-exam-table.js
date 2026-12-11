// Asset: hospital_exam_table | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical articulated exam table with hinged backrest, sliding supply drawers, retractable patient step, and paper roll dispenser.
export const meta = {
    id: 'hospital_exam_table',
    name: 'Hospital Exam Table',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['exam_table', 'articulated_backrest', 'openable_drawer', 'retractable_step', 'surface_placement'],
    sceneTags: ['hospital', 'clinic', 'medical', 'exam_table', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'sterile_navy', 'pediatric_mint'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 1.82, min: 1.62, max: 2.02, step: 0.10 },
        hasPaperRollAndRail: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Teal Exam Table', values: { colorway: 'clinical_teal', accentColor: '', tableLength: 1.82, hasPaperRollAndRail: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Triage Table', values: { colorway: 'sterile_navy', accentColor: '', tableLength: 1.62, hasPaperRollAndRail: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Extended Open Station', values: { colorway: 'clinical_teal', accentColor: '', tableLength: 2.02, hasPaperRollAndRail: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ward Check', values: { colorway: 'sterile_navy', accentColor: '#00E5FF', tableLength: 1.72, hasPaperRollAndRail: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pediatric Mint Open', values: { colorway: 'pediatric_mint', accentColor: '#FF9E2C', tableLength: 1.92, hasPaperRollAndRail: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['clinical_iv_stand', 'medical_crash_cart', 'clinic_rolling_stool', 'hospital_privacy_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'sterile_navy', 'pediatric_mint'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.62, 2.02, 1.82);
    const hasPaperRollAndRail = options.hasPaperRollAndRail !== undefined ? Boolean(options.hasPaperRollAndRail) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasPaperRollAndRail, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: { shell: '#EEF3F7', trim: '#D3DEE8', pad: '#2E8B8B', steel: '#C2CDD8', rubber: '#333B45', paper: '#F7F9FB', glow: '#00E5FF' },
        sterile_navy: { shell: '#EAEFF5', trim: '#C8D3E0', pad: '#2E4C7D', steel: '#BCC8D6', rubber: '#2B313B', paper: '#F6F8FA', glow: '#38D9A9' },
        pediatric_mint: { shell: '#F5F7F2', trim: '#DCE6DE', pad: '#58A88B', steel: '#C4CFD6', rubber: '#3D4650', paper: '#FCFDFB', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalLen = tableLength * S;
    const cabW = 0.64 * S;
    const cabD = totalLen * 0.64;
    const footH = 0.032 * S;
    const plinthH = 0.088 * S;
    const cabBotY = footH + plinthH;
    const cabH = 0.545 * S;
    const deckH = 0.036 * S;
    const cushH = 0.092 * S;
    const deckTopY = cabBotY + cabH + deckH;
    const seatLen = totalLen * 0.51;
    const backLen = totalLen * 0.45;
    const hingeZ = -totalLen * 0.04;
    const backrestRad = THREE.MathUtils.degToRad(22 + openAmount * 30);

    const L = strictLayout({
        S,
        totalLen,
        cushW: 0.72 * S,
        cushH,
        seatLen,
        backLen,
        hingeZ,
        hingeY: deckTopY + 0.022 * S,
        cushionTopY: deckTopY + cushH - 0.012 * S,
        cabW,
        cabD,
        cabBotY,
        cabH,
        cabTopY: cabBotY + cabH,
        deckH,
        deckTopY,
        footH,
        plinthH,
        rFoot: 0.030 * S,
        drawerW: cabW * 0.66,
        drawerH: 0.165 * S,
        drawerD: cabD * 0.52,
        drawerStroke: 0.28 * S,
        stepW: cabW * 0.72,
        stepH: 0.145 * S,
        stepD: 0.34 * S,
        stepStroke: 0.26 * S,
        rRoll: 0.044 * S,
        rRail: 0.014 * S,
        backrestRad,
        smooth: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_exam_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: 'none', aoMode: 'cool'
    });
    const matTrim = makeMat('mat_exam_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.46, metalness: 0.06, weathering: 'none'
    });
    const matPad = makeMat('mat_exam_upholstery', 'cloth_accent', {
        color: pal.pad, roughness: 0.74, metalness: 0.02, microKind: 'leather', normalScale: 0.35
    });
    const matSteel = makeMat('mat_exam_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_exam_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', normalScale: 0.45
    });
    const matPaper = makeMat('mat_exam_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth', normalScale: 0.22
    });
    const matGlow = makeMat('mat_exam_led', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const decalConsoleMat = makeCanvasDecal('mat_exam_console_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1C2530';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3E5266';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#0D151E';
        ctx.fillRect(28, 28, w - 56, h * 0.38);
        ctx.fillStyle = '#38D9A9';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CLINIC PRO 204', 44, 78, w - 88);
        ctx.fillStyle = '#9BC2D8';
        ctx.font = '24px monospace';
        ctx.fillText('TILT 22-52 DEG  OK', 44, 118, w - 88);
        const btnColors = ['#2E8B8B', '#2E8B8B', '#D4A24C', '#C93B4B'];
        const labels = ['UP', 'DN', 'HEAT', 'LOCK'];
        for (let i = 0; i < 4; i++) {
            const bx = 30 + i * ((w - 60) / 4);
            const bw = (w - 90) / 4;
            ctx.fillStyle = btnColors[i];
            ctx.fillRect(bx, h * 0.56, bw, h * 0.30);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 20px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(labels[i], bx + bw * 0.5, h * 0.75, bw - 8);
        }
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.08, transparent: false,
        emissive: '#1D424F', dayEmissive: '#1D424F', dayEmissiveIntensity: 0.25,
        nightEmissive: '#287D8C', nightEmissiveIntensity: 0.95
    });

    const decalSpecMat = makeCanvasDecal('mat_exam_spec_decal', (ctx, w, h) => {
        ctx.fillStyle = '#DCE4EC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B4856';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#24303C';
        ctx.fillRect(24, 24, w - 48, 56);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MEDICAL GRADE CLASS I', w * 0.5, 62, w - 64);
        ctx.fillStyle = '#24303C';
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('MAX LOAD: 225 KG', 36, 122, w - 72);
        ctx.fillText('INPUT: 230V 50/60HZ', 36, 160, w - 72);
        ctx.fillText('INSPECTED: OK', 36, 198, w - 72);
    }, { width: 512, height: 256, roughness: 0.35, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_exam_shell) matByName.mat_exam_shell.color.set(p.shell);
        if (matByName.mat_exam_trim) matByName.mat_exam_trim.color.set(p.trim);
        if (matByName.mat_exam_upholstery) matByName.mat_exam_upholstery.color.set(p.pad);
        if (matByName.mat_exam_steel) matByName.mat_exam_steel.color.set(p.steel);
        if (matByName.mat_exam_rubber) matByName.mat_exam_rubber.color.set(p.rubber);
        if (matByName.mat_exam_led) {
            matByName.mat_exam_led.color.set(g);
            setDayEmissive(matByName.mat_exam_led, g, 0.24);
            setNightEmissive(matByName.mat_exam_led, g, 1.50);
        }
    });

    // 1. Leveling Feet & Recessed Toe-Kick Plinth (grounded at y = 0)
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, L.footH * 0.55],
        [L.rFoot * 0.65, L.footH], [L.rFoot * 0.65, L.footH + 0.018 * S], [0, L.footH + 0.018 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = makeMesh(`exam_foot_${tag}`, footGeo, matRubber);
            foot.position.set(sx * (L.cabW * 0.5 - 0.08 * S), 0, sz * (L.cabD * 0.5 - 0.09 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh('exam_base_plinth', makeRoundedBox(L.cabW - 0.05 * S, L.plinthH, L.cabD - 0.05 * S, 0.014 * S, 2, 2.5), matRubber));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Main Clinical Cabinet Carcass (recessed step alcove + recessed +X drawer bay + detailed -X/-Z service panels)
    const cabUpperH = L.cabH - L.stepH - 0.03 * S;
    const cabUpperY = L.cabBotY + L.stepH + 0.03 * S + cabUpperH * 0.5;
    const cabCoreW = L.cabW - 0.08 * S;
    const cabCore = markNamedPart(makeMesh('exam_cabinet_core', makeRoundedBox(cabCoreW, cabUpperH, L.cabD, 0.020 * S, 2, L.smooth), matShell));
    cabCore.position.set(-0.04 * S, cabUpperY, 0);
    animGroup.add(cabCore);

    const cabLowerBackD = L.cabD - L.stepD + 0.02 * S;
    const cabLowerBack = makeMesh('exam_cabinet_lower_core', makeRoundedBox(L.cabW, L.stepH + 0.036 * S, cabLowerBackD, 0.018 * S, 2, L.smooth), matShell);
    cabLowerBack.position.set(0, L.cabBotY + (L.stepH + 0.036 * S) * 0.5, -L.cabD * 0.5 + cabLowerBackD * 0.5);
    animGroup.add(cabLowerBack);

    // Front step alcove side cheeks & top lintel framing the retractable step stool
    const cheekW = (L.cabW - L.stepW) * 0.5 - 0.008 * S;
    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(`exam_alcove_cheek_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(cheekW, L.stepH + 0.036 * S, L.stepD, 0.010 * S, 2, 2.5), matShell);
        cheek.position.set(sgn * (L.cabW * 0.5 - cheekW * 0.5), L.cabBotY + (L.stepH + 0.036 * S) * 0.5, L.cabD * 0.5 - L.stepD * 0.5);
        animGroup.add(cheek);
    }

    // Footwell night-check LED guide bar tucked under front alcove lintel
    const footwellLed = makeMesh('exam_footwell_led', makeRoundedBox(L.stepW * 0.76, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
    footwellLed.position.set(0, L.cabBotY + L.stepH + 0.024 * S, L.cabD * 0.5 - 0.028 * S);
    animGroup.add(footwellLed);

    // Front upper recessed clinical fascia (+Z face) with stirrup bar accents
    const frontFascia = markNamedPart(makeMesh('exam_front_fascia', makeRecessedPanel(L.cabW - 0.08 * S, cabUpperH - 0.04 * S, 0.032 * S, 0.028 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }), matTrim));
    frontFascia.position.set(0, cabUpperY, L.cabD * 0.5 - 0.004 * S);
    animGroup.add(frontFascia);

    for (const sgn of [-1, 1]) {
        const stirrupCap = makeMesh(`exam_stirrup_port_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.068 * S, 0.038 * S, 0.026 * S, 0.008 * S, 2, 2.5), matSteel);
        stirrupCap.position.set(sgn * (L.cabW * 0.30), L.cabTopY - 0.055 * S, L.cabD * 0.5 + 0.008 * S);
        animGroup.add(stirrupCap);
    }

    // +X recessed drawer bay surround
    const drawerBayFrame = markNamedPart(makeMesh('exam_drawer_bay_frame', makeRecessedPanel(0.085 * S, cabUpperH, L.cabD - 0.02 * S, 0.028 * S, 0.065 * S, 0.008 * S, { upAxis: '+x' }), matShell));
    drawerBayFrame.position.set(L.cabW * 0.5 - 0.0425 * S, cabUpperY, 0);
    animGroup.add(drawerBayFrame);

    // -X opposite side recessed service panel & bumper bar
    const sideServiceR = markNamedPart(makeMesh('exam_side_panel_r', makeRecessedPanel(0.036 * S, cabUpperH - 0.04 * S, L.cabD - 0.08 * S, 0.032 * S, 0.018 * S, 0.006 * S, { upAxis: '-x' }), matTrim));
    sideServiceR.position.set(-L.cabW * 0.5 + 0.006 * S, cabUpperY, 0);
    animGroup.add(sideServiceR);
    const sideBumperR = makeMesh('exam_side_bumper_r', makeRoundedBox(0.024 * S, 0.032 * S, L.cabD - 0.14 * S, 0.008 * S, 2, 2.5), matRubber);
    sideBumperR.position.set(-L.cabW * 0.5 - 0.008 * S, L.cabBotY + 0.08 * S, 0);
    animGroup.add(sideBumperR);

    // -Z Rear louvered service panel + power breaker + inspection decal (prevents blank back view)
    const rearPanel = markNamedPart(makeMesh('exam_rear_service_panel', makeRecessedPanel(L.cabW - 0.08 * S, L.cabH - 0.08 * S, 0.036 * S, 0.032 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matTrim));
    rearPanel.position.set(0, L.cabBotY + L.cabH * 0.5, -L.cabD * 0.5 + 0.006 * S);
    animGroup.add(rearPanel);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`exam_rear_louver_${i + 1}`, makeRoundedBox(L.cabW * 0.56, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matRubber);
        louver.position.set(0, L.cabBotY + 0.12 * S + i * 0.034 * S, -L.cabD * 0.5 - 0.006 * S);
        louver.rotation.x = 0.25;
        animGroup.add(louver);
    }

    const rearPlate = makeMesh('exam_rear_spec_plate', makeRoundedBox(0.24 * S, 0.12 * S, 0.014 * S, 0.004 * S, 1, 2.5), matSteel);
    rearPlate.position.set(0, L.cabBotY + L.cabH * 0.72, -L.cabD * 0.5 - 0.010 * S);
    animGroup.add(rearPlate);
    mountSurfaceDecal('exam_rear_spec_decal', rearPlate, decalSpecMat, [0.22 * S, 0.105 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const powerInlet = makeMesh('exam_rear_power_inlet', makeRoundedBox(0.075 * S, 0.055 * S, 0.020 * S, 0.006 * S, 1, 2.5), matRubber);
    powerInlet.position.set(-L.cabW * 0.24, L.cabBotY + 0.055 * S, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(powerInlet);

    // 3. Upper Stainless/Enamel Transition Deck
    const topDeck = markNamedPart(makeMesh('exam_top_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.03 * S, L.deckH, L.cabD + 0.06 * S, 0.014 * S, 2, 2.5)), matTrim));
    topDeck.position.set(0, L.cabTopY + L.deckH * 0.5 - 0.004 * S, 0.02 * S);
    animGroup.add(topDeck);

    // 4. Sliding Side Medical Supply Drawers (+X Prismatic Slides)
    const drawerCenterYs = [cabUpperY + L.drawerH * 0.54, cabUpperY - L.drawerH * 0.54];
    const drawerNames = ['upper', 'lower'];
    let upperDrawerOff = null;

    for (let i = 0; i < 2; i++) {
        const dName = drawerNames[i];
        const dY = drawerCenterYs[i];
        const slideFactor = i === 0 ? openAmount : openAmount * 0.55;
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${dName}_pivot`, animGroup, [L.cabW * 0.5, dY, 0], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [0, L.drawerStroke] }, defaultOpenRatio: slideFactor
        }));
        const dOff = makeOffsetGroup(dPivot, `drawer_${dName}_offset`, { pos: [slideFactor * L.drawerStroke, 0, 0] });
        if (i === 0) upperDrawerOff = dOff;

        const dBox = markNamedPart(makeMesh(`exam_drawer_box_${dName}`, makeRecessedPanel(L.drawerW, L.drawerH - 0.024 * S, L.drawerD - 0.028 * S, 0.016 * S, (L.drawerH - 0.024 * S) * 0.78, 0.005 * S, { upAxis: '+y' }), matTrim));
        dBox.position.set(-L.drawerW * 0.5 - 0.004 * S, 0, 0);
        const dFront = makeMesh(`exam_drawer_front_${dName}`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.drawerH - 0.008 * S, L.drawerD, 0.008 * S, 2, 2.5)), matShell);
        dFront.position.set(0.006 * S, 0, 0);
        const handleBar = makeMesh(`exam_drawer_handle_${dName}`, bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.016 * S, L.drawerD * 0.42, 0.005 * S, 1, 2.6)), matSteel);
        handleBar.position.set(0.036 * S, 0.016 * S, 0);
        dOff.add(dBox, dFront, handleBar);

        for (const sz of [-1, 1]) {
            const post = makeMesh(`exam_drawer_post_${dName}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.022 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5), matSteel);
            post.position.set(0.024 * S, 0.016 * S, sz * (L.drawerD * 0.18));
            dOff.add(post);
        }

        if (i === 0) {
            const tray = makeMesh('exam_drawer_kidney_tray', makeRecessedPanel(0.14 * S, 0.028 * S, 0.22 * S, 0.012 * S, 0.020 * S, 0.006 * S, { upAxis: '+y' }), matSteel);
            tray.position.set(-L.drawerW * 0.42, -L.drawerH * 0.24, -0.05 * S);
            const gauze = makeMesh('exam_drawer_gauze_pack', makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.008 * S, 2, 2.4), matPaper);
            gauze.position.set(-L.drawerW * 0.36, -L.drawerH * 0.22, 0.12 * S);
            dOff.add(tray, gauze);
        }
    }

    // 5. Retractable Front Patient Step Stool (+Z Prismatic Slide)
    const stepPivot = markNamedPart(mountPivotAtLocal('drawer_step_pivot', animGroup, [0, L.cabBotY + L.stepH * 0.5, L.cabD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.stepStroke] }, defaultOpenRatio: openAmount
    }));
    const stepOff = makeOffsetGroup(stepPivot, 'step_slide_offset', { pos: [0, 0, openAmount * L.stepStroke] });
    const stepFrame = markNamedPart(makeMesh('exam_step_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH - 0.020 * S, L.stepD, 0.012 * S, 2, 2.5)), matSteel));
    stepFrame.position.set(0, 0, -L.stepD * 0.5 + 0.02 * S);
    const stepTread = makeMesh('exam_step_tread', makeRoundedBox(L.stepW - 0.036 * S, 0.022 * S, L.stepD - 0.036 * S, 0.008 * S, 2, 2.5), matRubber);
    stepTread.position.set(0, L.stepH * 0.5 - 0.008 * S, -L.stepD * 0.5 + 0.02 * S);
    const stepFrontLip = makeMesh('exam_step_front_lip', makeRoundedBox(L.stepW + 0.010 * S, L.stepH - 0.010 * S, 0.024 * S, 0.008 * S, 2, 2.5), matShell);
    stepFrontLip.position.set(0, 0, 0.016 * S);
    const stepPull = makeMesh('exam_step_pull', makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6), matRubber);
    stepPull.position.set(0, 0.012 * S, 0.030 * S);
    stepOff.add(stepFrame, stepTread, stepFrontLip, stepPull);

    // 6. Upholstered Seat Cushion (+Z half of table top)
    const seatCenterZ = L.hingeZ + L.seatLen * 0.5 + 0.014 * S;
    const seatPan = makeMesh('exam_seat_pan', makeRoundedBox(L.cushW - 0.03 * S, 0.026 * S, L.seatLen - 0.02 * S, 0.010 * S, 2, 2.5), matRubber);
    seatPan.position.set(0, L.deckTopY + 0.008 * S, seatCenterZ);
    const seatCushion = markNamedPart(makeMesh('exam_seat_cushion', makeRoundedBox(L.cushW, L.cushH, L.seatLen, 0.042 * S, 3, 2.25), matPad));
    seatCushion.position.set(0, L.cushionTopY - L.cushH * 0.5, seatCenterZ);
    animGroup.add(seatPan, seatCushion);

    // 7. Articulated Hinged Backrest (backrest_pivot + preview makeOffsetGroup + pneumatic struts)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
        role: 'backrest_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 58] }, defaultOpenRatio: clamp((22 + openAmount * 30) / 58, 0, 1, 0.38)
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [L.backrestRad, 0, 0] });

    const backPan = makeMesh('exam_backrest_pan', makeRoundedBox(L.cushW - 0.03 * S, 0.026 * S, L.backLen - 0.02 * S, 0.010 * S, 2, 2.5), matRubber);
    backPan.position.set(0, -0.008 * S, -L.backLen * 0.5 - 0.010 * S);
    const backCushion = markNamedPart(makeMesh('exam_backrest_cushion', makeRoundedBox(L.cushW, L.cushH, L.backLen, 0.042 * S, 3, 2.25), matPad));
    backCushion.position.set(0, L.cushH * 0.5 - 0.006 * S, -L.backLen * 0.5 - 0.010 * S);
    const headrestPillow = markNamedPart(makeMesh('exam_headrest_pillow', makeRoundedBox(L.cushW * 0.62, 0.056 * S, 0.21 * S, 0.024 * S, 3, 2.15), matPad));
    headrestPillow.position.set(0, L.cushH + 0.010 * S, -L.backLen + 0.14 * S);
    backrestOff.add(backPan, backCushion, headrestPillow);

    for (const sgn of [-1, 1]) {
        const knuckle = makeMesh(`exam_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.048 * S, 0.042 * S, 0.056 * S, 0.012 * S, 2, 2.4), matSteel);
        knuckle.position.set(sgn * (L.cabW * 0.38), L.hingeY - 0.010 * S, L.hingeZ);
        animGroup.add(knuckle);

        // Analytical pneumatic support strut connecting cabinet deck to tilted backrest underside
        const localStrutZ = -L.backLen * 0.52;
        const localStrutY = -0.012 * S;
        const worldAnchorY = L.hingeY + localStrutY * Math.cos(L.backrestRad) - localStrutZ * Math.sin(L.backrestRad);
        const worldAnchorZ = L.hingeZ + localStrutY * Math.sin(L.backrestRad) + localStrutZ * Math.cos(L.backrestRad);
        const sx = sgn * (L.cabW * 0.32);
        makeStrutBetween(
            `exam_backrest_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sx, L.deckTopY - 0.008 * S, -L.cabD * 0.38],
            [sx, worldAnchorY, worldAnchorZ],
            [0.016 * S, 0.011 * S], matSteel, { parent: animGroup, embed: 0.014 * S }
        );
    }

    // 8. Structure Knob: Sanitary Paper Roll Dispenser, Draped Paper Sheet, Side Grab Rails & Control Console
    if (hasPaperRollAndRail) {
        const rollZ = -L.backLen + 0.04 * S;
        const rollY = -0.068 * S;
        const rollW = L.cushW * 0.78;

        const rollGeo = makeLatheProfile([
            [0, -rollW * 0.5], [L.rRoll, -rollW * 0.5], [L.rRoll, rollW * 0.5], [0, rollW * 0.5]
        ], 14);
        const paperRoll = markNamedPart(makeMesh('exam_paper_roll', rollGeo, matPaper));
        paperRoll.rotation.z = Math.PI * 0.5;
        paperRoll.position.set(0, rollY, rollZ);
        backrestOff.add(paperRoll);
        rollGeo.dispose();

        for (const sgn of [-1, 1]) {
            const brk = makeMesh(`exam_roll_bracket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.088 * S, 0.044 * S, 0.006 * S, 1, 2.5), matSteel);
            brk.position.set(sgn * (rollW * 0.5 + 0.016 * S), rollY + 0.030 * S, rollZ);
            const cap = makeMesh(`exam_roll_cap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5), matRubber);
            cap.position.set(sgn * (rollW * 0.5 + 0.004 * S), rollY, rollZ);
            backrestOff.add(brk, cap);
        }

        // Draped sanitary paper strip & stainless retainer bar on backrest
        const paperSheet = makeMesh('exam_paper_sheet', makeRoundedBox(rollW - 0.02 * S, 0.008 * S, L.backLen * 0.72, 0.003 * S, 1, 2.6), matPaper);
        paperSheet.position.set(0, L.cushH - 0.002 * S, -L.backLen * 0.44);
        const retainerBar = makeMesh('exam_paper_retainer', makeRoundedBox(L.cushW * 0.86, 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.5), matSteel);
        retainerBar.position.set(0, L.cushH + 0.006 * S, -L.backLen * 0.14);
        backrestOff.add(paperSheet, retainerBar);

        // Twin brushed-stainless side grab rails along the seat frame
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.cushW * 0.5 + 0.038 * S);
            const railPts = [
                [sgn * (L.cushW * 0.5 - 0.015 * S), L.deckTopY + 0.012 * S, seatCenterZ - L.seatLen * 0.30],
                [rx, L.deckTopY + 0.028 * S, seatCenterZ - L.seatLen * 0.28],
                [rx, L.cushionTopY + 0.055 * S, seatCenterZ - L.seatLen * 0.22],
                [rx, L.cushionTopY + 0.055 * S, seatCenterZ + L.seatLen * 0.22],
                [rx, L.deckTopY + 0.028 * S, seatCenterZ + L.seatLen * 0.28],
                [sgn * (L.cushW * 0.5 - 0.015 * S), L.deckTopY + 0.012 * S, seatCenterZ + L.seatLen * 0.30]
            ];
            const railGeo = makeTaperedTube(railPts, L.rRail, 18, 10, { profile: 'round', capEnds: true });
            const railMesh = markNamedPart(makeMesh(`exam_side_rail_${tag}`, railGeo, matSteel));
            animGroup.add(railMesh);
        }

        // Clinical side control console pod (+X side) with 512px telemetry/control decal + status LED
        const consolePod = markNamedPart(makeMesh('exam_control_console', makeRoundedBox(0.042 * S, 0.088 * S, 0.175 * S, 0.010 * S, 2, 2.5), matRubber));
        consolePod.position.set(L.cabW * 0.5 + 0.020 * S, L.deckTopY - 0.008 * S, seatCenterZ + 0.08 * S);
        animGroup.add(consolePod);
        mountSurfaceDecal('exam_control_console_decal', consolePod, decalConsoleMat, [0.155 * S, 0.072 * S], { face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        const statusLed = makeMesh('exam_status_led', makeRoundedBox(0.012 * S, 0.012 * S, 0.042 * S, 0.004 * S, 1, 2.5), matGlow, false);
        statusLed.position.set(L.cabW * 0.5 + 0.038 * S, L.deckTopY + 0.026 * S, seatCenterZ + 0.08 * S);
        animGroup.add(statusLed);
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.cushionTopY, seatCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (upperDrawerOff) {
        addSocket('interior_socket', upperDrawerOff, [-L.drawerW * 0.45, -0.02 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addSocket('top_stack', backrestOff, [0, L.cushH, -L.backLen * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_exam_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_exam_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}