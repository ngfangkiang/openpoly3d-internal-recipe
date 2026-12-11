// Asset: padded_exam_couch | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Ergonomic clinical examination couch with reclining backrest, telescopic gas-spring strut, sliding supply drawers, and optional paper roll dispenser.

export const meta = {
    id: 'padded_exam_couch',
    name: 'Padded Exam Couch',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['patient_exam_couch', 'reclining_backrest', 'openable_drawer', 'surface_placement'],
    sceneTags: ['exam_couch', 'medical', 'clinic', 'hospital', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'pediatric_sky', 'sanitarium_slate'] },
        couchLength: { type: 'number', group: 'proportion', default: 1.88, min: 1.65, max: 2.05, step: 0.10 },
        baseStyle: { type: 'select', group: 'structure', default: 'dual_drawer', options: ['dual_drawer', 'triple_drawer', 'open_frame'] },
        hasPaperRoll: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Teal Couch', values: { colorway: 'clinical_teal', couchLength: 1.88, baseStyle: 'dual_drawer', hasPaperRoll: true, openAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Open Frame', values: { colorway: 'pediatric_sky', couchLength: 1.65, baseStyle: 'open_frame', hasPaperRoll: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Triple Drawer Exam Suite', values: { colorway: 'sanitarium_slate', couchLength: 2.05, baseStyle: 'triple_drawer', hasPaperRoll: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Clinic', values: { colorway: 'clinical_teal', couchLength: 1.88, baseStyle: 'dual_drawer', hasPaperRoll: false, openAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pediatric Open Couch', values: { colorway: 'pediatric_sky', couchLength: 1.85, baseStyle: 'open_frame', hasPaperRoll: true, openAmount: 0.65, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['clinic_instrument_cart', 'rolling_doctor_stool', 'medical_vital_monitor', 'hospital_privacy_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeCanvasDecal,
        mountSurfaceDecal, buildTelescopingPiston, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'pediatric_sky', 'sanitarium_slate'], 'clinical_teal');
    const couchLength = clamp(options.couchLength, 1.65, 2.05, 1.88);
    const baseStyle = pick(options.baseStyle, ['dual_drawer', 'triple_drawer', 'open_frame'], 'dual_drawer');
    const hasPaperRoll = options.hasPaperRoll !== undefined ? Boolean(options.hasPaperRoll) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, couchLength, baseStyle, hasPaperRoll, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: { cushion: '#2E8B99', bolster: '#1F6B78', shell: '#F2F5F8', frame: '#4A5568', steel: '#C8D3DC', rubber: '#2B3038', paper: '#FBFDFE', glow: '#00E5FF' },
        pediatric_sky: { cushion: '#4A90D9', bolster: '#2F6FD6', shell: '#FFF8F0', frame: '#5B6778', steel: '#CFD8E2', rubber: '#333A44', paper: '#FFFDF8', glow: '#FF9E2C' },
        sanitarium_slate: { cushion: '#4E5D6C', bolster: '#36414D', shell: '#E6EBF0', frame: '#2B313B', steel: '#B8C4D0', rubber: '#22262C', paper: '#F7F9FB', glow: '#38EF7D' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(options.accentColor, pal.glow);

    const couchW = couchLength * S;
    const couchD = 0.72 * S;
    const padThick = 0.115 * S;
    const panThick = 0.028 * S;
    const frameH = 0.058 * S;
    const deckTopY = 0.76 * S;
    const deckBaseY = deckTopY - padThick;
    const frameTopY = deckBaseY - panThick;
    const frameBotY = frameTopY - frameH;
    const backrestLen = couchW * 0.36;
    const seamGap = 0.014 * S;
    const mainPadLen = couchW - backrestLen - seamGap;
    const hingeX = -couchW * 0.5 + backrestLen;
    const maxReclineRad = (52 * Math.PI) / 180;

    const L = strictLayout({
        S, couchW, couchD, padThick, panThick, frameH,
        deckTopY, deckBaseY, frameTopY, frameBotY,
        backrestLen, seamGap, mainPadLen, hingeX,
        cabW: couchW * 0.80, cabD: couchD * 0.84,
        cabBotY: 0.055 * S, cabH: frameBotY - 0.055 * S + 0.012 * S,
        drawerStroke: 0.30 * S, stepStroke: 0.28 * S,
        reclineRad: openAmount * maxReclineRad,
        rFoot: 0.026 * S, rLeg: 0.028 * S, rRoll: 0.044 * S, rRail: 0.013 * S
    });

    const smoothVal = roleProfile.smoothness || 2.35;
    const matCushion = makeMat('mat_couch_cushion', 'primary_surface', {
        color: pal.cushion, roughness: 0.56, metalness: 0.02, microKind: 'leather', weathering: 'none'
    });
    const matBolster = makeMat('mat_couch_bolster', 'primary_surface', {
        color: pal.bolster, roughness: 0.54, metalness: 0.02, microKind: 'leather', weathering: 'none'
    });
    const matShell = makeMat('mat_couch_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, microKind: 'panel_lines', weathering: 'none'
    });
    const matFrame = makeMat('mat_couch_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
    });
    const matSteel = makeMat('mat_couch_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRubber = makeMat('mat_couch_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matPaper = makeMat('mat_couch_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
    });
    const matGlow = makeMat('mat_couch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalPanelMat = makeCanvasDecal('mat_couch_ui_decal', (ctx, w, h) => {
        ctx.fillStyle = '#16202A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B5268';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(22, 22, w - 44, 14);
        ctx.fillStyle = '#E8F4F8';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('CLINIC EXAM-04', 24, 82, w - 48);
        ctx.fillStyle = '#8FA8BE';
        ctx.font = '24px monospace';
        ctx.fillText('MAX LOAD 220 KG', 24, 122, w - 48);
        ctx.fillStyle = '#26384A';
        ctx.fillRect(24, 148, 88, 72);
        ctx.fillRect(128, 148, 88, 72);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 36px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('▲', 68, 196, 70);
        ctx.fillText('▼', 172, 196, 70);
    }, { width: 256, height: 256, transparent: false, roughness: 0.18, emissive: '#00E5FF', dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.12, nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85, nightUseAccent: true });

    const decalRearMat = makeCanvasDecal('mat_couch_rear_badge', (ctx, w, h) => {
        ctx.fillStyle = '#D8E0E8';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A5568';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MED-ISO 13485', w * 0.5, 76, w - 36);
        ctx.font = '22px monospace';
        ctx.fillText('SERIES EC-400', w * 0.5, 118, w - 36);
        ctx.fillStyle = '#2E8B99';
        ctx.fillRect(36, 142, w - 72, 16);
    }, { width: 256, height: 192, transparent: false, roughness: 0.30 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_couch_cushion) matByName.mat_couch_cushion.color.set(p.cushion);
        if (matByName.mat_couch_bolster) matByName.mat_couch_bolster.color.set(p.bolster);
        if (matByName.mat_couch_shell) matByName.mat_couch_shell.color.set(p.shell);
        if (matByName.mat_couch_frame) matByName.mat_couch_frame.color.set(p.frame);
        if (matByName.mat_couch_steel) matByName.mat_couch_steel.color.set(p.steel);
        if (matByName.mat_couch_glow) {
            matByName.mat_couch_glow.color.set(g);
            setDayEmissive(matByName.mat_couch_glow, g, 0.22);
            setNightEmissive(matByName.mat_couch_glow, g, 1.45);
        }
    });

    // ---- 1. Primary Structural Steel Perimeter Frame ----
    const frameW = L.couchW - 0.10 * S;
    const frameD = L.couchD - 0.08 * S;
    const frameY = L.frameBotY + L.frameH * 0.5;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const sideRail = markNamedPart(makeMesh(`couch_frame_rail_${tag}`, makeRoundedBox(frameW, L.frameH, 0.044 * S, 0.010 * S, 2, 2.5), matFrame));
        sideRail.position.set(0, frameY, sz * (frameD * 0.5 - 0.022 * S));
        animGroup.add(sideRail);
    }
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'foot' : 'head';
        const endRail = makeMesh(`couch_frame_end_${tag}`, makeRoundedBox(0.044 * S, L.frameH - 0.008 * S, frameD - 0.06 * S, 0.008 * S, 1, 2.5), matFrame);
        endRail.position.set(sx * (frameW * 0.5 - 0.022 * S), frameY, 0);
        animGroup.add(endRail);
    }
    const hingeCrossbar = makeMesh('couch_hinge_crossbar', makeRoundedBox(0.052 * S, L.frameH - 0.008 * S, frameD - 0.05 * S, 0.008 * S, 1, 2.5), matFrame);
    hingeCrossbar.position.set(L.hingeX, frameY, 0);
    animGroup.add(hingeCrossbar);

    // ---- 2. Main Body Padded Cushion & Molded ABS Pan ----
    const mainCenterX = L.hingeX + L.seamGap + L.mainPadLen * 0.5;
    const mainPan = markNamedPart(makeMesh('couch_main_pan', makeRoundedBox(L.mainPadLen - 0.02 * S, L.panThick, L.couchD - 0.024 * S, 0.008 * S, 2, 2.5), matShell));
    mainPan.position.set(mainCenterX, L.frameTopY + L.panThick * 0.5, 0);
    const mainCushion = markNamedPart(makeMesh('couch_main_cushion', makeRoundedBox(L.mainPadLen, L.padThick, L.couchD, 0.044 * S, 3, 2.2), matCushion));
    mainCushion.position.set(mainCenterX, L.deckBaseY + L.padThick * 0.5, 0);
    const mainWelt = makeMesh('couch_main_piping', makeRoundedBox(L.mainPadLen + 0.008 * S, 0.016 * S, L.couchD + 0.008 * S, 0.008 * S, 2, 2.4), matBolster);
    mainWelt.position.set(mainCenterX, L.deckBaseY + 0.020 * S, 0);
    animGroup.add(mainPan, mainCushion, mainWelt);

    // Foot-end chrome towel / grab rail (+X)
    const footRailX = L.couchW * 0.5 + 0.032 * S;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        makeStrutBetween(`couch_foot_rail_post_${tag}`, [L.couchW * 0.5 - 0.05 * S, frameY, sz * (L.couchD * 0.34)], [footRailX, frameY, sz * (L.couchD * 0.34)], L.rRail * 0.85, matSteel, { parent: animGroup, embed: 0.012 * S });
    }
    makeStrutBetween('couch_foot_rail_bar', [footRailX, frameY, -L.couchD * 0.35], [footRailX, frameY, L.couchD * 0.35], L.rRail, matSteel, { parent: animGroup, embed: 0.008 * S });

    // ---- 3. Articulated Reclining Backrest (Hinged at hingeX, raises -X upward on -Z rotation) ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [L.hingeX, L.frameTopY, 0], {
        role: 'recline_backrest', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-56, 0] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [0, 0, -L.reclineRad] });

    const backPan = markNamedPart(makeMesh('couch_backrest_pan', makeRoundedBox(L.backrestLen - 0.016 * S, L.panThick, L.couchD - 0.024 * S, 0.008 * S, 2, 2.5), matShell));
    backPan.position.set(-L.backrestLen * 0.5, L.panThick * 0.5, 0);
    const backCushion = markNamedPart(makeMesh('couch_backrest_cushion', makeRoundedBox(L.backrestLen, L.padThick, L.couchD, 0.044 * S, 3, 2.2), matCushion));
    backCushion.position.set(-L.backrestLen * 0.5, L.panThick + L.padThick * 0.5, 0);
    const backWelt = makeMesh('couch_backrest_piping', makeRoundedBox(L.backrestLen + 0.008 * S, 0.016 * S, L.couchD + 0.008 * S, 0.008 * S, 2, 2.4), matBolster);
    backWelt.position.set(-L.backrestLen * 0.5, L.panThick + 0.020 * S, 0);
    const headPillow = markNamedPart(makeMesh('couch_head_pillow', makeRoundedBox(0.20 * S, 0.068 * S, L.couchD * 0.56, 0.032 * S, 3, 2.15), matBolster));
    headPillow.position.set(-L.backrestLen + 0.14 * S, L.panThick + L.padThick + 0.022 * S, 0);
    backrestOff.add(backPan, backCushion, backWelt, headPillow);

    // Twin chrome hinge knuckles bridging backrest to frame
    const knuckleGeo = makeLatheProfile([[0, -0.028 * S], [0.018 * S, -0.028 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]], 10);
    for (const sz of [-1, 1]) {
        const knuckle = makeMesh(`couch_hinge_knuckle_${sz > 0 ? 'f' : 'b'}`, knuckleGeo, matSteel);
        knuckle.rotation.x = Math.PI * 0.5;
        knuckle.position.set(L.hingeX, L.frameTopY - 0.004 * S, sz * (L.couchD * 0.34));
        animGroup.add(knuckle);
    }
    knuckleGeo.dispose();

    // Coupled telescopic gas-spring pneumatic lift strut under the backrest
    buildTelescopingPiston(
        'backrest_gas_strut',
        animGroup, [L.hingeX - L.backrestLen * 0.18, L.frameBotY - 0.10 * S, 0],
        backrestOff, [-L.backrestLen * 0.64, 0.006 * S, 0],
        [0.018 * S, 0.011 * S],
        { cylinder: matFrame, chrome: matSteel },
        { embed: 0.014 * S, maxStrokeRatio: 2.2 }
    );

    // Manual release lever under +Z front rail
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.hingeX - 0.12 * S, L.frameBotY + 0.01 * S, frameD * 0.5], {
        role: 'release_lever', kind: 'rigid_pivot', axes: ['z'], limitsDeg: { z: [-25, 25] }
    }));
    const leverBar = makeMesh('couch_release_lever', makeRoundedBox(0.11 * S, 0.014 * S, 0.026 * S, 0.005 * S, 1, 2.5), matSteel);
    leverBar.position.set(-0.045 * S, -0.014 * S, 0.018 * S);
    const leverGrip = makeMesh('couch_release_grip', makeRoundedBox(0.048 * S, 0.020 * S, 0.032 * S, 0.008 * S, 2, 2.4), matRubber);
    leverGrip.position.set(-0.095 * S, -0.014 * S, 0.022 * S);
    leverPivot.add(leverBar, leverGrip);

    // ---- 4. Optional Examination Paper Roll Dispenser (Structure Knob: hasPaperRoll) ----
    if (hasPaperRoll) {
        const rollX = -L.backrestLen - 0.068 * S;
        const rollY = L.panThick + L.padThick * 0.42;
        const rollSpan = L.couchD * 0.80;
        for (const sz of [-1, 1]) {
            const tag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(`paper_bracket_${tag}`, [-L.backrestLen + 0.04 * S, L.panThick * 0.5, sz * (rollSpan * 0.5 + 0.016 * S)], [rollX, rollY, sz * (rollSpan * 0.5 + 0.016 * S)], 0.010 * S, matSteel, { parent: backrestOff, embed: 0.012 * S });
        }
        const rollGeo = makeLatheProfile([
            [0, -rollSpan * 0.5], [L.rRoll, -rollSpan * 0.5],
            [L.rRoll, rollSpan * 0.5], [0, rollSpan * 0.5]
        ], 14);
        const paperRoll = markNamedPart(makeMesh('couch_paper_roll', rollGeo, matPaper));
        paperRoll.rotation.x = Math.PI * 0.5;
        paperRoll.position.set(rollX, rollY, 0);
        const rollRod = makeMesh('couch_paper_spindle', makeLatheProfile([[0, -rollSpan * 0.54], [0.011 * S, -rollSpan * 0.54], [0.011 * S, rollSpan * 0.54], [0, rollSpan * 0.54]], 10), matSteel);
        rollRod.rotation.x = Math.PI * 0.5;
        rollRod.position.set(rollX, rollY, 0);
        const paperSheet = makeMesh('couch_paper_sheet', makeRoundedBox(L.backrestLen * 0.82, 0.006 * S, rollSpan * 0.94, 0.002 * S, 1, 2.6), matPaper);
        paperSheet.position.set(-L.backrestLen * 0.46, L.panThick + L.padThick + 0.006 * S, 0);
        const cutterBar = makeMesh('couch_paper_cutter', makeRoundedBox(0.018 * S, 0.010 * S, L.couchD + 0.022 * S, 0.004 * S, 1, 2.5), matSteel);
        cutterBar.position.set(-L.backrestLen * 0.14, L.panThick + L.padThick + 0.014 * S, 0);
        backrestOff.add(paperRoll, rollRod, paperSheet, cutterBar);
        rollGeo.dispose();
    }

    // ---- 5. Base Structure (Cabinet Storage Base vs Open Tubular Frame) ----
    const footGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 1.15, 0], [L.rFoot * 1.10, 0.024 * S],
        [L.rFoot * 0.65, 0.032 * S], [L.rFoot * 0.65, 0.068 * S], [0, 0.068 * S]
    ], 12);

    let mainDrawerHost = animGroup;

    if (baseStyle === 'open_frame') {
        const legX = frameW * 0.5 - 0.09 * S;
        const legZ = frameD * 0.5 - 0.07 * S;
        const legGeo = makeLatheProfile([
            [0, 0.035 * S], [L.rLeg * 0.82, 0.035 * S],
            [L.rLeg, L.frameBotY + 0.02 * S], [0, L.frameBotY + 0.02 * S]
        ], 12);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
                const lx = sx * legX;
                const lz = sz * legZ;
                const leg = markNamedPart(makeMesh(`couch_leg_${tag}`, legGeo, matFrame));
                leg.position.set(lx, 0, lz);
                const foot = makeMesh(`couch_foot_${tag}`, footGeo, matRubber);
                foot.position.set(lx, 0, lz);
                animGroup.add(leg, foot);
            }
            makeStrutBetween(`couch_end_stretcher_${sx > 0 ? 'r' : 'l'}`, [sx * legX, 0.22 * S, -legZ], [sx * legX, 0.22 * S, legZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        }
        for (const sz of [-1, 1]) {
            makeStrutBetween(`couch_long_stretcher_${sz > 0 ? 'f' : 'b'}`, [-legX, 0.22 * S, sz * legZ], [legX, 0.22 * S, sz * legZ], 0.018 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        }
        const shelfMesh = markNamedPart(makeMesh('couch_open_shelf', makeRoundedBox(frameW - 0.26 * S, 0.024 * S, frameD - 0.20 * S, 0.008 * S, 2, 2.5), matShell));
        shelfMesh.position.set(0, 0.24 * S, 0);
        const blanketFold = makeMesh('couch_folded_blanket', makeRoundedBox(0.36 * S, 0.072 * S, 0.30 * S, 0.024 * S, 2, 2.2), matBolster);
        blanketFold.position.set(-0.28 * S, 0.24 * S + 0.048 * S, 0);
        blanketFold.rotation.y = 0.06;
        animGroup.add(shelfMesh, blanketFold);
        legGeo.dispose();

        // Suspended under-frame sliding supply tray so open_frame retains prismatic_slide
        const trayW = 0.50 * S, trayH = 0.095 * S, trayD = frameD - 0.14 * S;
        const trayY = L.frameBotY - trayH * 0.5 - 0.012 * S;
        const trayPivot = markNamedPart(mountPivotAtLocal('drawer_1_pivot', animGroup, [0.22 * S, trayY, frameD * 0.5 - 0.05 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
        }));
        const trayOff = makeOffsetGroup(trayPivot, 'drawer_1_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
        const trayBox = markNamedPart(makeMesh('couch_tray_box', makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, trayH * 0.76, 0.005 * S, { upAxis: '+y' }), matShell));
        trayBox.position.set(0, 0, -trayD * 0.5);
        const trayFront = makeMesh('couch_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.014 * S, trayH + 0.010 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matShell);
        trayFront.position.set(0, 0, 0.006 * S);
        const trayPull = makeMesh('couch_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matSteel);
        trayPull.position.set(0, 0, 0.024 * S);
        trayOff.add(trayBox, trayFront, trayPull);
        mainDrawerHost = trayOff;

        for (const sx of [-1, 1]) {
            makeStrutBetween(`couch_tray_runner_${sx > 0 ? 'r' : 'l'}`, [0.22 * S + sx * (trayW * 0.5 + 0.016 * S), trayY + 0.02 * S, -frameD * 0.36], [0.22 * S + sx * (trayW * 0.5 + 0.016 * S), trayY + 0.02 * S, frameD * 0.36], 0.010 * S, matSteel, { parent: animGroup });
        }
    } else {
        const cabCenterY = L.cabBotY + L.cabH * 0.5;
        const cabBody = markNamedPart(makeMesh('couch_cabinet_body', makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.042 * S, L.cabD * 0.65, 0.010 * S, { upAxis: '+z' }), matShell));
        cabBody.position.set(0, cabCenterY, 0);
        const plinth = makeMesh('couch_plinth_base', makeRoundedBox(L.cabW - 0.06 * S, 0.056 * S, L.cabD - 0.06 * S, 0.008 * S, 2, 2.5), matFrame);
        plinth.position.set(0, L.cabBotY + 0.010 * S, 0);
        const nightStrip = makeMesh('couch_plinth_led', makeRoundedBox(L.cabW * 0.72, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
        nightStrip.position.set(0, L.cabBotY + 0.014 * S, (L.cabD - 0.06 * S) * 0.5 + 0.006 * S);
        animGroup.add(cabBody, plinth, nightStrip);

        // 4 rubber leveling feet under cabinet plinth
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`couch_foot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.cabW * 0.43), 0, sz * (L.cabD * 0.40));
                animGroup.add(foot);
            }
        }

        // Back 3/4 polish: recessed rear service panel + louvers + ISO badge
        const rearPanel = markNamedPart(makeMesh('couch_rear_service_panel', makeRecessedPanel(L.cabW * 0.86, L.cabH * 0.76, 0.028 * S, 0.028 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' }), matShell));
        rearPanel.rotation.y = Math.PI;
        rearPanel.position.set(0, cabCenterY, -L.cabD * 0.5 - 0.006 * S);
        animGroup.add(rearPanel);
        for (let i = 0; i < 4; i++) {
            const slat = makeMesh(`couch_rear_vent_${i + 1}`, makeRoundedBox(0.24 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.5), matFrame);
            slat.position.set(-L.cabW * 0.24, cabCenterY - 0.09 * S + i * 0.044 * S, -L.cabD * 0.5 - 0.012 * S);
            animGroup.add(slat);
        }
        const badgePlate = makeMesh('couch_rear_badge_plate', makeRoundedBox(0.20 * S, 0.14 * S, 0.014 * S, 0.004 * S, 1, 2.5), matSteel);
        badgePlate.position.set(L.cabW * 0.24, cabCenterY + 0.02 * S, -L.cabD * 0.5 - 0.012 * S);
        animGroup.add(badgePlate);
        mountSurfaceDecal('couch_rear_badge_decal', badgePlate, decalRearMat, [0.18 * S, 0.125 * S], { face: '-z', surfaceOffset: 0.0045 });

        // Articulated sliding drawers (2 or 3 based on baseStyle)
        const dCount = baseStyle === 'triple_drawer' ? 3 : 2;
        const innerW = L.cabW - 0.11 * S;
        const gapX = 0.022 * S;
        const drawerW = (innerW - gapX * (dCount - 1)) / dCount;
        const drawerH = L.cabH * 0.56;
        const drawerD = L.cabD * 0.78;
        const drawerY = cabCenterY + 0.03 * S;

        for (let i = 0; i < dCount; i++) {
            const dx = -innerW * 0.5 + drawerW * 0.5 + i * (drawerW + gapX);
            const slideRatio = i === 0 ? openAmount : openAmount * (i === 1 ? 0.35 : 0.15);
            const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${i + 1}_pivot`, animGroup, [dx, drawerY, L.cabD * 0.5 - 0.02 * S], {
                role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
                limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: slideRatio
            }));
            const dOff = makeOffsetGroup(dPivot, `drawer_${i + 1}_offset`, { pos: [0, 0, slideRatio * L.drawerStroke] });
            const dBox = markNamedPart(makeMesh(`couch_drawer_box_${i + 1}`, makeRecessedPanel(drawerW - 0.016 * S, drawerH - 0.016 * S, drawerD, 0.018 * S, drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matShell));
            dBox.position.set(0, 0, -drawerD * 0.5);
            const dFront = makeMesh(`couch_drawer_front_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(drawerW, drawerH, 0.026 * S, 0.008 * S, 2, 2.5)), matShell);
            dFront.position.set(0, 0, 0.010 * S);
            const dStrip = makeMesh(`couch_drawer_accent_${i + 1}`, makeRoundedBox(drawerW - 0.036 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.5), matCushion);
            dStrip.position.set(0, drawerH * 0.30, 0.024 * S);
            const dPull = makeMesh(`couch_drawer_pull_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(Math.min(0.18 * S, drawerW * 0.44), 0.020 * S, 0.028 * S, 0.007 * S, 2, 2.5)), matSteel);
            dPull.position.set(0, 0.02 * S, 0.032 * S);
            dOff.add(dBox, dFront, dStrip, dPull);

            if (i === 0) {
                const gauzePack = makeMesh('couch_drawer_gauze', makeRoundedBox(drawerW * 0.52, 0.048 * S, 0.16 * S, 0.010 * S, 2, 2.4), matPaper);
                gauzePack.position.set(0, -drawerH * 0.18, -drawerD * 0.36);
                gauzePack.rotation.y = 0.08;
                dOff.add(gauzePack);
                mainDrawerHost = dOff;
            }
        }

        // Pull-out patient step stool at +X foot end
        const stepPivot = markNamedPart(mountPivotAtLocal('step_stool_pivot', animGroup, [L.cabW * 0.5 - 0.02 * S, L.cabBotY + 0.055 * S, 0], {
            role: 'step_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [0, L.stepStroke] }, defaultOpenRatio: openAmount * 0.6
        }));
        const stepOff = makeOffsetGroup(stepPivot, 'step_stool_offset', { pos: [openAmount * 0.6 * L.stepStroke, 0, 0] });
        const stepDeck = markNamedPart(makeMesh('couch_step_deck', makeRoundedBox(0.32 * S, 0.032 * S, L.cabD * 0.62, 0.008 * S, 2, 2.5), matFrame));
        stepDeck.position.set(-0.08 * S, 0.036 * S, 0);
        const stepTread = makeMesh('couch_step_tread', makeRoundedBox(0.28 * S, 0.012 * S, L.cabD * 0.56, 0.004 * S, 1, 2.5), matRubber);
        stepTread.position.set(-0.08 * S, 0.056 * S, 0);
        for (const sz of [-1, 1]) {
            const stepFoot = makeMesh(`couch_step_leg_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.036 * S, 0.095 * S, 0.036 * S, 0.008 * S, 1, 2.5), matSteel);
            stepFoot.position.set(0.05 * S, -0.012 * S, sz * (L.cabD * 0.25));
            stepOff.add(stepFoot);
        }
        stepOff.add(stepDeck, stepTread);
    }
    footGeo.dispose();

    // ---- 6. Side Clinical Control Pod + 256px UI Decal + Localized Status LED ----
    const podMesh = markNamedPart(makeMesh('couch_control_pod', makeRoundedBox(0.16 * S, 0.13 * S, 0.042 * S, 0.010 * S, 2, smoothVal), matFrame));
    podMesh.position.set(L.couchW * 0.34, frameY - 0.01 * S, frameD * 0.5 + 0.018 * S);
    const podLed = makeMesh('couch_control_led', makeRoundedBox(0.11 * S, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.5), matGlow, false);
    podLed.position.set(L.couchW * 0.34, frameY + 0.044 * S, frameD * 0.5 + 0.038 * S);
    animGroup.add(podMesh, podLed);
    mountSurfaceDecal('couch_control_ui', podMesh, decalPanelMat, [0.135 * S, 0.105 * S], { face: '+z', surfaceOffset: 0.0045 });

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [mainCenterX, L.deckTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', mainDrawerHost, [0, -0.02 * S, -0.18 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [-L.backrestLen * 0.5, L.panThick + L.padThick, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([mainPan, mainCushion], { name: 'col_couch_deck', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_couch_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    addAutoCollider(animGroup, { name: 'col_couch_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}