// Asset: hospital_exam_bed | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'hospital_exam_bed',
    name: 'Hospital Exam Bed',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['exam_table', 'reclining_backrest', 'openable_drawer', 'retractable_step', 'clinical_furniture'],
    sceneTags: ['hospital', 'clinic', 'medical', 'exam_bed', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinic_mint', options: ['clinic_mint', 'sterile_blue', 'warm_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 1.86, min: 1.66, max: 2.04, step: 0.06 },
        hasSideRails: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Clinic Exam Bed', values: { colorway: 'clinic_mint', accentColor: '', bedLength: 1.86, hasSideRails: true, openAmount: 0.35, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Pediatric Table', values: { colorway: 'sterile_blue', accentColor: '', bedLength: 1.66, hasSideRails: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Recline & Open', values: { colorway: 'warm_sand', accentColor: '', bedLength: 2.04, hasSideRails: true, openAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ward Standby', values: { colorway: 'sterile_blue', accentColor: '#00E5FF', bedLength: 1.80, hasSideRails: true, openAmount: 0.50, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Side Sand Table', values: { colorway: 'warm_sand', accentColor: '#FF9E2C', bedLength: 1.92, hasSideRails: false, openAmount: 0.25, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['clinic_iv_stand', 'medical_supply_cart', 'clinic_exam_stool', 'hospital_vitals_monitor'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinic_mint', 'sterile_blue', 'warm_sand'], 'clinic_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.66, 2.04, 1.86);
    const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasSideRails, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinic_mint: { shell: '#EEF4F7', cushion: '#4BA69A', trim: '#3B4550', steel: '#C2CDD8', paper: '#FAFBFD', glow: '#00E5FF' },
        sterile_blue: { shell: '#F2F6FA', cushion: '#3A79C2', trim: '#343D48', steel: '#BCC8D4', paper: '#F8FBFF', glow: '#38D9FF' },
        warm_sand: { shell: '#F5F0E8', cushion: '#C6996A', trim: '#4A433D', steel: '#C8C2B8', paper: '#FFFDF8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinic_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const totalL = bedLength * S;
    const halfL = totalL * 0.5;
    const bedW = 0.74 * S;
    const cabW = 0.62 * S;
    const cabD = totalL * 0.74;
    const footH = 0.055 * S;
    const plinthH = 0.075 * S;
    const cabH = 0.53 * S;
    const cabBotY = footH + plinthH - 0.012 * S;
    const cabTopY = cabBotY + cabH;
    const deckY = cabTopY + 0.035 * S;
    const cushThick = 0.115 * S;
    const bedTopY = deckY + cushThick;
    const hingeZ = -totalL * 0.07;
    const backLen = halfL + hingeZ - 0.015 * S;
    const seatLen = halfL - hingeZ - 0.015 * S;

    const L = strictLayout({
        S, totalL, halfL, bedW, cabW, cabD,
        footH, plinthH, cabH, cabBotY, cabTopY, deckY, cushThick, bedTopY,
        hingeZ, backLen, seatLen,
        drawerW: cabD * 0.44, drawerH: 0.145 * S, drawerD: cabW * 0.78, drawerStroke: 0.30 * S,
        stepW: cabW * 0.68, stepH: 0.095 * S, stepD: 0.32 * S, stepStroke: 0.28 * S,
        reclineMaxRad: 54 * Math.PI / 180,
        smooth: roleProfile.smoothness || 2.35
    });

    const matShell = makeMat('mat_bed_shell', 'primary_surface', { color: pal.shell, roughness: 0.38, metalness: 0.04 });
    const matCushion = makeMat('mat_bed_upholstery', 'cloth_accent', { color: pal.cushion, roughness: 0.72, metalness: 0.02, microKind: 'leather' });
    const matTrim = makeMat('mat_bed_trim', 'secondary_trim', { color: pal.trim, roughness: 0.80, metalness: 0.06, microKind: 'rubber' });
    const matSteel = makeMat('mat_bed_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90 });
    const matPaper = makeMat('mat_bed_paper', 'cloth_accent', { color: pal.paper, roughness: 0.88, metalness: 0.0, microKind: 'cloth' });
    const matGlass = makeMat('mat_bed_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false });
    const matGlow = makeMat('mat_bed_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matControlDecal = makeCanvasDecal('mat_bed_control_ui', (ctx, w, h) => {
        ctx.fillStyle = '#18222C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38D9FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#0D151D';
        ctx.fillRect(24, 24, w * 0.54, h - 48);
        ctx.fillStyle = '#38D9FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('TILT 24°', 38, 86, w * 0.48);
        ctx.fillStyle = '#7CE8C8';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('H: 78 CM', 38, 134, w * 0.48);
        ctx.fillStyle = '#9FB4C7';
        ctx.font = '20px sans-serif';
        ctx.fillText('READY · LOCKED', 38, 178, w * 0.48);
        const bx = w * 0.68;
        const colors = ['#4BA69A', '#3A79C2', '#FF9E2C'];
        for (let i = 0; i < 3; i++) {
            ctx.fillStyle = colors[i];
            ctx.beginPath();
            ctx.arc(bx + (i === 2 ? 78 : 0), 68 + (i % 2) * 86, 26, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 22px sans-serif';
            ctx.fillText(i === 0 ? '▲' : i === 1 ? '▼' : '●', bx - 8 + (i === 2 ? 78 : 0), 76 + (i % 2) * 86, 40);
        }
    }, {
        width: 512, height: 256, roughness: 0.24, metalness: 0.05, transparent: false,
        emissive: true, emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: '#38D9FF', dayEmissiveIntensity: 0.22,
        nightEmissive: '#38D9FF', nightEmissiveIntensity: 0.95
    });

    const matPlaqueDecal = makeCanvasDecal('mat_bed_rear_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#252E38';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C2CDD8';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#4BA69A';
        ctx.fillRect(36, 48, 56, 16);
        ctx.fillRect(56, 28, 16, 56);
        ctx.fillStyle = '#EEF4F7';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CLINIC PRO-78', 112, 66, w - 132);
        ctx.fillStyle = '#9FB4C7';
        ctx.font = '20px sans-serif';
        ctx.fillText('MAX LOAD 220 KG', 36, 134, w - 72);
        ctx.fillText('HYDRAULIC ASSIST', 36, 174, w - 72);
    }, { width: 384, height: 224, roughness: 0.34, metalness: 0.28, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinic_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bed_shell) matByName.mat_bed_shell.color.set(p.shell);
        if (matByName.mat_bed_upholstery) matByName.mat_bed_upholstery.color.set(p.cushion);
        if (matByName.mat_bed_trim) matByName.mat_bed_trim.color.set(p.trim);
        if (matByName.mat_bed_steel) matByName.mat_bed_steel.color.set(p.steel);
        if (matByName.mat_bed_paper) matByName.mat_bed_paper.color.set(p.paper);
        if (matByName.mat_bed_glow) {
            matByName.mat_bed_glow.color.set(g);
            setDayEmissive(matByName.mat_bed_glow, g, 0.25);
            setNightEmissive(matByName.mat_bed_glow, g, 1.55);
        }
        if (matByName.mat_bed_control_ui) {
            setDayEmissive(matByName.mat_bed_control_ui, g, 0.22);
            setNightEmissive(matByName.mat_bed_control_ui, g, 0.95);
        }
    });

    // ---- 1. Floor Leveling Feet & Rubberized Plinth Base ----
    const footGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.018 * S],
        [0.024 * S, 0.028 * S], [0.024 * S, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const foot = markNamedPart(makeMesh(`bed_foot_${tag}`, footGeo, matTrim));
            foot.position.set(sx * (L.cabW * 0.5 - 0.075 * S), 0, sz * (L.cabD * 0.5 - 0.095 * S));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plinth = markNamedPart(makeMesh('bed_plinth_base', makeRoundedBox(L.cabW - 0.03 * S, L.plinthH, L.cabD - 0.03 * S, 0.018 * S, 2, 2.5), matTrim));
    plinth.position.set(0, L.footH + L.plinthH * 0.5 - 0.008 * S, 0);
    animGroup.add(plinth);

    for (const sgn of [-1, 1]) {
        const led = makeMesh(`bed_status_led_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.014 * S, L.cabD * 0.56, 0.004 * S, 1, 2.5), matGlow, false);
        led.position.set(sgn * (L.cabW * 0.5 - 0.014 * S), L.cabBotY + 0.012 * S, 0);
        animGroup.add(led);
    }

    // ---- 2. Main Clinical Storage Cabinet Pedestal ----
    const cabinet = markNamedPart(makeMesh('bed_cabinet_body', bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.028 * S, 2, L.smooth)), matShell));
    cabinet.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
    animGroup.add(cabinet);

    const upperTrimBand = makeMesh('bed_cabinet_collar', makeRoundedBox(L.cabW + 0.018 * S, 0.034 * S, L.cabD + 0.018 * S, 0.012 * S, 2, 2.5), matTrim);
    upperTrimBand.position.set(0, L.cabTopY + 0.014 * S, 0);
    animGroup.add(upperTrimBand);

    // +X Clinician Side: Recessed Drawer Bay + Control Panel
    const drawerBayZ = L.cabD * 0.14;
    const drawerBay = makeMesh('bed_drawer_bay_frame', makeRecessedPanel(0.055 * S, L.cabH * 0.72, L.drawerW + 0.06 * S, 0.022 * S, 0.036 * S, 0.006 * S, { upAxis: '+x' }), matShell);
    drawerBay.position.set(L.cabW * 0.5 - 0.018 * S, L.cabBotY + L.cabH * 0.50, drawerBayZ);
    animGroup.add(drawerBay);

    const buildClinicalDrawer = (name, yPos, stroke, openFrac) => {
        const pivot = markNamedPart(mountPivotAtLocal(`${name}_pivot`, animGroup, [L.cabW * 0.5 + 0.002 * S, yPos, drawerBayZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['x'],
            limitsMeters: { x: [0, stroke] }, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `${name}_offset`, { pos: [openFrac * stroke, 0, 0] });
        const box = markNamedPart(makeMesh(`${name}_box`, makeRecessedPanel(L.drawerD, L.drawerH, L.drawerW, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matShell));
        box.position.set(-L.drawerD * 0.5, 0, 0);
        const front = makeMesh(`${name}_front`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.drawerH + 0.014 * S, L.drawerW + 0.020 * S, 0.009 * S, 2, 2.5)), matShell);
        front.position.set(0.008 * S, 0, 0);
        const pullBar = makeMesh(`${name}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.16 * S, 0.007 * S, 1, 2.6)), matSteel);
        pullBar.position.set(0.028 * S, 0.012 * S, 0);
        const accentStrip = makeMesh(`${name}_strip`, makeRoundedBox(0.008 * S, 0.016 * S, L.drawerW - 0.04 * S, 0.003 * S, 1, 2.5), matCushion);
        accentStrip.position.set(0.020 * S, -L.drawerH * 0.30, 0);
        off.add(box, front, pullBar, accentStrip);
        return { pivot, off };
    };

    const drawerUpper = buildClinicalDrawer('drawer_upper', L.cabBotY + L.cabH * 0.68, L.drawerStroke, openAmount);
    buildClinicalDrawer('drawer_lower', L.cabBotY + L.cabH * 0.32, L.drawerStroke * 0.75, openAmount * 0.55);

    // Interior organizer tray inside upper drawer
    const trayDivider = makeMesh('bed_drawer_divider', makeRoundedBox(L.drawerD * 0.78, L.drawerH * 0.48, 0.014 * S, 0.004 * S, 1, 2.5), matTrim);
    trayDivider.position.set(-L.drawerD * 0.48, -0.015 * S, 0);
    drawerUpper.off.add(trayDivider);

    // +X Side Digital Tilt/Height Control Bezel (head end)
    const ctrlZ = -L.cabD * 0.28;
    const ctrlY = L.cabBotY + L.cabH * 0.66;
    const ctrlFrame = markNamedPart(makeMesh('bed_control_bezel', makeRecessedPanel(0.036 * S, 0.145 * S, 0.24 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+x' }), matTrim));
    ctrlFrame.position.set(L.cabW * 0.5 + 0.006 * S, ctrlY, ctrlZ);
    animGroup.add(ctrlFrame);
    mountSurfaceDecal('bed_control_screen', ctrlFrame, matControlDecal, [0.19 * S, 0.10 * S], { face: '+x', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.003 * S });
    const ctrlGlass = makeMesh('bed_control_glass', makeRoundedBox(0.006 * S, 0.112 * S, 0.205 * S, 0.002 * S, 1, 2.5), matGlass, false);
    ctrlGlass.position.set(L.cabW * 0.5 + 0.022 * S, ctrlY, ctrlZ);
    animGroup.add(ctrlGlass);

    // -X Wall Side: Recessed Service Hatch + Louvered Vent Slats
    const svcPanel = markNamedPart(makeMesh('bed_service_panel_r', makeRecessedPanel(0.040 * S, L.cabH * 0.66, L.cabD * 0.62, 0.026 * S, 0.020 * S, 0.006 * S, { upAxis: '-x' }), matShell));
    svcPanel.position.set(-L.cabW * 0.5 + 0.010 * S, L.cabBotY + L.cabH * 0.50, 0);
    animGroup.add(svcPanel);
    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`bed_vent_louver_${i + 1}`, makeRoundedBox(0.018 * S, 0.016 * S, L.cabD * 0.34, 0.004 * S, 1, 2.5), matTrim);
        louver.position.set(-L.cabW * 0.5 - 0.002 * S, L.cabBotY + L.cabH * (0.34 + i * 0.095), -L.cabD * 0.10);
        animGroup.add(louver);
    }

    // -Z Rear Head End: Recessed Utility Bay + Exam Paper Roll Dispenser + Spec Plaque
    const rearBay = markNamedPart(makeMesh('bed_rear_panel', makeRecessedPanel(L.cabW * 0.78, L.cabH * 0.68, 0.042 * S, 0.024 * S, 0.020 * S, 0.006 * S), matShell));
    rearBay.rotation.y = Math.PI;
    rearBay.position.set(0, L.cabBotY + L.cabH * 0.48, -L.cabD * 0.5 + 0.010 * S);
    animGroup.add(rearBay);

    const rearPlaque = makeMesh('bed_rear_plaque_plate', makeRoundedBox(0.24 * S, 0.135 * S, 0.016 * S, 0.005 * S, 1, 2.5), matSteel);
    mountOnBounds(rearPlaque, rearBay, '-z', 0.002 * S, [0, -0.04 * S, 0], animGroup);
    mountSurfaceDecal('bed_rear_plaque_decal', rearPlaque, matPlaqueDecal, [0.215 * S, 0.115 * S], { face: '-z', surfaceOffset: 0.004 * S });

    // Exam Paper Roll Dispenser at upper -Z cabinet rim
    const rollY = L.cabTopY - 0.065 * S;
    const rollZ = -L.cabD * 0.5 - 0.062 * S;
    const rollW = L.cabW * 0.74;
    const rollGeo = makeLatheProfile([
        [0, -rollW * 0.5], [0.042 * S, -rollW * 0.5], [0.044 * S, 0],
        [0.042 * S, rollW * 0.5], [0, rollW * 0.5]
    ], 14);
    const paperRoll = markNamedPart(makeMesh('bed_paper_roll', rollGeo, matPaper));
    paperRoll.rotation.z = Math.PI * 0.5;
    paperRoll.position.set(0, rollY, rollZ);
    animGroup.add(paperRoll);
    rollGeo.dispose();
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`bed_paper_bracket_${tag}`, [sgn * (rollW * 0.5 + 0.018 * S), rollY, -L.cabD * 0.5 + 0.012 * S], [sgn * (rollW * 0.5 + 0.018 * S), rollY, rollZ], 0.012 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
        const endCap = makeMesh(`bed_paper_cap_${tag}`, makeRoundedBox(0.018 * S, 0.048 * S, 0.048 * S, 0.008 * S, 1, 2.5), matTrim);
        endCap.position.set(sgn * (rollW * 0.5 + 0.012 * S), rollY, rollZ);
        animGroup.add(endCap);
    }

    // +Z Front Foot End: Recessed Step Bay + Retractable Patient Step Stool + Instrument Tray
    const stepBay = makeMesh('bed_step_bay_frame', makeRecessedPanel(L.stepW + 0.06 * S, 0.16 * S, 0.045 * S, 0.020 * S, 0.032 * S, 0.006 * S, { upAxis: '+z' }), matTrim);
    stepBay.position.set(0, L.cabBotY + 0.095 * S, L.cabD * 0.5 - 0.014 * S);
    animGroup.add(stepBay);

    const stepPivot = markNamedPart(mountPivotAtLocal('step_stool_pivot', animGroup, [0, L.cabBotY + 0.055 * S, L.cabD * 0.5 + 0.004 * S], {
        role: 'step_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.stepStroke] }, defaultOpenRatio: openAmount
    }));
    const stepOff = makeOffsetGroup(stepPivot, 'step_stool_offset', { pos: [0, 0, openAmount * L.stepStroke] });
    const stepFrame = markNamedPart(makeMesh('bed_step_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.014 * S, 2, 2.5)), matSteel));
    stepFrame.position.set(0, 0, -L.stepD * 0.5 + 0.035 * S);
    const stepPad = makeMesh('bed_step_rubber_pad', makeRoundedBox(L.stepW - 0.04 * S, 0.016 * S, L.stepD - 0.05 * S, 0.006 * S, 1, 2.5), matTrim);
    stepPad.position.set(0, L.stepH * 0.5 + 0.005 * S, -L.stepD * 0.5 + 0.035 * S);
    stepOff.add(stepFrame, stepPad);
    for (const sgn of [-1, 1]) {
        const leg = makeMesh(`bed_step_foot_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, L.cabBotY + 0.04 * S, 0.032 * S, 0.008 * S, 1, 2.5), matTrim);
        leg.position.set(sgn * (L.stepW * 0.5 - 0.045 * S), -(L.cabBotY + 0.02 * S) * 0.5, 0.005 * S);
        stepOff.add(leg);
    }

    const frontTray = makeMesh('bed_front_basin_trim', makeRoundedBox(L.cabW * 0.66, 0.052 * S, 0.026 * S, 0.010 * S, 2, 2.5), matSteel);
    frontTray.position.set(0, L.cabTopY - 0.065 * S, L.cabD * 0.5 + 0.008 * S);
    animGroup.add(frontTray);

    // ---- 3. Upper Seat Cushion Deck & Paper Runner ----
    const seatCenterZ = L.hingeZ + 0.012 * S + L.seatLen * 0.5;
    const seatFrame = makeMesh('bed_seat_deck_frame', makeRoundedBox(L.bedW - 0.04 * S, 0.034 * S, L.seatLen - 0.02 * S, 0.012 * S, 2, 2.5), matSteel);
    seatFrame.position.set(0, L.deckY, seatCenterZ);
    const seatCushion = markNamedPart(makeMesh('bed_seat_cushion', makeRoundedBox(L.bedW, L.cushThick, L.seatLen, 0.042 * S, 3, 2.25), matCushion));
    seatCushion.position.set(0, L.deckY + L.cushThick * 0.5 + 0.006 * S, seatCenterZ);
    const seatPaper = makeMesh('bed_paper_runner_seat', makeRoundedBox(L.bedW * 0.72, 0.007 * S, L.seatLen * 0.84, 0.003 * S, 1, 2.5), matPaper);
    seatPaper.position.set(0, L.bedTopY + 0.007 * S, seatCenterZ - 0.02 * S);
    const paperStrap = makeMesh('bed_paper_hold_strap', makeRoundedBox(L.bedW * 0.76, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.5), matSteel);
    paperStrap.position.set(0, L.bedTopY + 0.009 * S, seatCenterZ + L.seatLen * 0.34);
    animGroup.add(seatFrame, seatCushion, seatPaper, paperStrap);

    // ---- 4. Articulated Reclining Backrest + Coupled Hydraulic Piston ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.deckY, L.hingeZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 58] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [openAmount * L.reclineMaxRad, 0, 0] });

    const hingeBarGeo = makeLatheProfile([[0, -L.bedW * 0.44], [0.018 * S, -L.bedW * 0.44], [0.018 * S, L.bedW * 0.44], [0, L.bedW * 0.44]], 10);
    const hingeBar = makeMesh('bed_backrest_hinge_bar', hingeBarGeo, matSteel);
    hingeBar.rotation.z = Math.PI * 0.5;
    backrestOff.add(hingeBar);
    hingeBarGeo.dispose();

    const backShell = markNamedPart(makeMesh('bed_backrest_shell', makeRoundedBox(L.bedW - 0.03 * S, 0.036 * S, L.backLen, 0.014 * S, 2, 2.5), matShell));
    backShell.position.set(0, 0, -L.backLen * 0.5 - 0.008 * S);
    const backCushion = markNamedPart(makeMesh('bed_backrest_cushion', makeRoundedBox(L.bedW, L.cushThick, L.backLen, 0.042 * S, 3, 2.25), matCushion));
    backCushion.position.set(0, L.cushThick * 0.5 + 0.006 * S, -L.backLen * 0.5 - 0.008 * S);
    const backPaper = makeMesh('bed_paper_runner_back', makeRoundedBox(L.bedW * 0.72, 0.007 * S, L.backLen * 0.76, 0.003 * S, 1, 2.5), matPaper);
    backPaper.position.set(0, L.cushThick + 0.008 * S, -L.backLen * 0.46);

    // Ergonomic Head Pillow Bolster
    const pillow = markNamedPart(makeMesh('bed_head_pillow', makeRoundedBox(L.bedW * 0.58, 0.088 * S, 0.22 * S, 0.038 * S, 3, 2.15), matCushion));
    pillow.position.set(0, L.cushThick + 0.042 * S, -L.backLen + 0.14 * S);
    const pillowStrap = makeMesh('bed_pillow_strap', makeRoundedBox(L.bedW * 0.62, 0.022 * S, 0.034 * S, 0.006 * S, 1, 2.5), matTrim);
    pillowStrap.position.set(0, L.cushThick + 0.018 * S, -L.backLen + 0.14 * S);
    backrestOff.add(backShell, backCushion, backPaper, pillow, pillowStrap);

    buildTelescopingPiston(
        'backrest_piston',
        animGroup, [0, L.cabTopY - 0.055 * S, L.hingeZ - 0.14 * S],
        backrestOff, [0, -0.012 * S, -L.backLen * 0.52],
        [0.020 * S, 0.012 * S],
        { cylinder: matTrim, rod: matSteel },
        { embed: 0.018 * S, maxStrokeRatio: 1.95 }
    );

    // ---- 5. Optional Folding Stainless Side Rails & Chart Holder ----
    if (hasSideRails) {
        const railSpan = L.seatLen * 0.74;
        const railH = 0.22 * S;
        const railZ0 = seatCenterZ - railSpan * 0.46;
        const railZ1 = seatCenterZ + railSpan * 0.46;
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rx = sgn * (L.bedW * 0.5 + 0.024 * S);
            const railPivot = markNamedPart(mountPivotAtLocal(`rail_${tag}_pivot`, animGroup, [rx, L.deckY, seatCenterZ], {
                role: 'side_rail_fold', kind: 'rigid_pivot', axes: ['z'],
                limitsDeg: { z: sgn > 0 ? [-90, 0] : [0, 90] }
            }));
            const railTubeGeo = makeTaperedTube([
                [0, 0.01 * S, railZ0 - seatCenterZ],
                [0, railH, railZ0 - seatCenterZ + 0.04 * S],
                [0, railH, railZ1 - seatCenterZ - 0.04 * S],
                [0, 0.01 * S, railZ1 - seatCenterZ]
            ], 0.014 * S, 16, 10);
            const railMesh = markNamedPart(makeMesh(`bed_side_rail_${tag}`, railTubeGeo, matSteel));
            const railGrip = makeMesh(`bed_rail_grip_${tag}`, makeRoundedBox(0.036 * S, 0.034 * S, railSpan * 0.46, 0.012 * S, 2, 2.4), matTrim);
            railGrip.position.set(0, railH, 0);
            const mountClamp = makeMesh(`bed_rail_clamp_${tag}`, makeRoundedBox(0.032 * S, 0.044 * S, railSpan * 0.88, 0.008 * S, 1, 2.5), matTrim);
            mountClamp.position.set(-sgn * 0.014 * S, 0, 0);
            railPivot.add(railMesh, railGrip, mountClamp);
            railTubeGeo.dispose();
        }

        // Asymmetric clinical chart pocket on -X head side of cabinet
        const chartHolder = markNamedPart(makeMesh('bed_chart_pocket', makeRecessedPanel(0.048 * S, 0.24 * S, 0.22 * S, 0.014 * S, 0.034 * S, 0.005 * S, { upAxis: '+y' }), matSteel));
        chartHolder.position.set(-L.cabW * 0.5 - 0.022 * S, L.cabBotY + L.cabH * 0.56, -L.cabD * 0.28);
        const chartClipboard = makeMesh('bed_chart_clipboard', makeRoundedBox(0.012 * S, 0.25 * S, 0.17 * S, 0.004 * S, 1, 2.5), matCushion);
        chartClipboard.position.set(-L.cabW * 0.5 - 0.022 * S, L.cabBotY + L.cabH * 0.62, -L.cabD * 0.28);
        chartClipboard.rotation.z = 0.06;
        animGroup.add(chartHolder, chartClipboard);
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.bedTopY + 0.008 * S, seatCenterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerUpper.off, [-L.drawerD * 0.48, -0.02 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, L.cushThick + 0.014 * S, -L.backLen * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([cabinet, seatCushion, plinth], { name: 'col_exam_bed_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backShell, backCushion], { name: 'col_exam_bed_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}