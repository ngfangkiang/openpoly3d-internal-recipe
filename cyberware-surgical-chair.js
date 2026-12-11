// Asset: cyberware_surgical_chair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'cyberware_surgical_chair',
    name: 'Cyberware Surgical Chair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'recline_chair', 'surgical_rig', 'openable_drawer'],
    sceneTags: ['chair', 'surgical', 'cyberware', 'ripperdoc', 'hospital', 'clinic', 'medical', 'scifi', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ripper_slate', options: ['ripper_slate', 'clinical_white', 'chrome_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.56, max: 0.76, step: 0.04 },
        hasOverheadRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ripperdoc Clinical Rig', values: { colorway: 'ripper_slate', accentColor: '', seatWidth: 0.64, hasOverheadRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Exam Chair', values: { colorway: 'clinical_white', accentColor: '', seatWidth: 0.56, hasOverheadRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Reclined Trauma Rig', values: { colorway: 'chrome_crimson', accentColor: '', seatWidth: 0.76, hasOverheadRig: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Midnight Cyber-Op Mode', values: { colorway: 'ripper_slate', accentColor: '#00E5FF', seatWidth: 0.68, hasOverheadRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Reclined Lounge', values: { colorway: 'clinical_white', accentColor: '#FF3B6B', seatWidth: 0.60, hasOverheadRig: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['cyberware_diagnostic_cart', 'neural_implant_cabinet', 'biopod_cryo_chamber', 'ripperdoc_tool_console'],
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

    const colorway = pick(options.colorway, ['ripper_slate', 'clinical_white', 'chrome_crimson'], 'ripper_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.56, 0.76, 0.64);
    const hasOverheadRig = options.hasOverheadRig !== undefined ? Boolean(options.hasOverheadRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasOverheadRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ripper_slate: { shell: '#3E4652', cushion: '#2B313B', steel: '#B8C4D0', frame: '#262B33', trim: '#D4A24C', rubber: '#1F2329', glow: '#00E5FF' },
        clinical_white: { shell: '#E4EAF0', cushion: '#34587A', steel: '#C2CDD8', frame: '#454F5E', trim: '#2F6FD6', rubber: '#2B3038', glow: '#00E5FF' },
        chrome_crimson: { shell: '#323740', cushion: '#7A232E', steel: '#CBD4DF', frame: '#1E2229', trim: '#C93B4B', rubber: '#1A1D22', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ripper_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        seatW: seatWidth * S,
        seatD: 0.54 * S,
        seatY: 0.48 * S,
        seatThick: 0.095 * S,
        baseW: Math.max(0.78, seatWidth + 0.16) * S,
        baseD: 0.96 * S,
        baseH: 0.09 * S,
        pedestalH: 0.30 * S,
        backH: 0.72 * S,
        backThick: 0.09 * S,
        headH: 0.19 * S,
        calfH: 0.36 * S,
        drawerW: 0.34 * S,
        drawerH: 0.11 * S,
        drawerD: 0.38 * S,
        drawerStroke: 0.22 * S,
        gantryX: -(Math.max(0.78, seatWidth + 0.16) * 0.5 + 0.04) * S,
        gantryTopY: 1.66 * S,
        hasOverheadRig
    });

    const matShell = makeMat('mat_chair_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.34,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matCushion = makeMat('mat_chair_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_chair_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matFrame = makeMat('mat_chair_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84
    });
    const matTrim = makeMat('mat_chair_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_chair_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreen = makeCanvasDecal('mat_vitals_screen', (ctx, w, h) => {
        ctx.fillStyle = '#07131C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#123A4F';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 24); ctx.lineTo(gx, h - 24); ctx.stroke(); }
        for (let gy = 32; gy < h; gy += 48) { ctx.beginPath(); ctx.moveTo(20, gy); ctx.lineTo(w - 20, gy); ctx.stroke(); }
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(24, h * 0.48);
        ctx.lineTo(110, h * 0.48); ctx.lineTo(138, h * 0.20); ctx.lineTo(168, h * 0.72);
        ctx.lineTo(196, h * 0.44); ctx.lineTo(290, h * 0.48); ctx.lineTo(318, h * 0.26);
        ctx.lineTo(346, h * 0.68); ctx.lineTo(372, h * 0.48); ctx.lineTo(w - 24, h * 0.48);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.fillText('NEURAL SYNC 98.4%', 28, 46, w - 56);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('BPM 72  |  CYBER-BUS OK', 28, h - 32, w - 56);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.04,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matSerialDecal = makeCanvasDecal('mat_serial_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#181E26';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('MK-IV', 36, 98, w - 72);
        ctx.fillStyle = '#E4EAF0';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('CYBER-SURG', 36, 150, w - 72);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(36, 178, w - 72, 18);
    }, { width: 256, height: 256, roughness: 0.35, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ripper_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_steel) matByName.mat_chair_steel.color.set(p.steel);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_trim) matByName.mat_chair_trim.color.set(p.trim);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.35);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
    });

    // 1. Heavy Hydraulic Base Plinth & Leveling Feet
    const basePlinth = markNamedPart(makeMesh('chair_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, L.smooth)), matFrame));
    basePlinth.position.set(0, L.baseH * 0.5 + 0.02 * S, -0.04 * S);
    animGroup.add(basePlinth);

    const baseCap = makeMesh('chair_base_cap', makeRoundedBox(L.baseW - 0.08 * S, 0.032 * S, L.baseD - 0.10 * S, 0.014 * S, 2, L.smooth), matShell);
    baseCap.position.set(0, L.baseH + 0.030 * S, -0.04 * S);
    animGroup.add(baseCap);

    const footGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.046 * S, 0.022 * S], [0.036 * S, 0.036 * S], [0, 0.036 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
            foot.position.set(sx * (L.baseW * 0.5 - 0.09 * S), 0, -0.04 * S + sz * (L.baseD * 0.5 - 0.10 * S));
            animGroup.add(foot);
        }
        const ledStrip = makeMesh(`base_led_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.014 * S, L.baseD * 0.58, 0.004 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.baseH * 0.55 + 0.02 * S, -0.04 * S);
        animGroup.add(ledStrip);
    }
    footGeo.dispose();

    // 2. Pedestal Housing, Hydraulic Column & Sterile Sliding Tool Drawer
    const pedHousing = markNamedPart(makeMesh('pedestal_housing', makeRecessedPanel(L.drawerW + 0.09 * S, L.pedestalH, 0.44 * S, 0.036 * S, 0.34 * S, 0.012 * S, { upAxis: '+z' }), matShell));
    pedHousing.position.set(0, L.baseH + L.pedestalH * 0.5 + 0.02 * S, -0.04 * S);
    animGroup.add(pedHousing);

    const rearLouvers = makeMesh('pedestal_rear_vent', makeRecessedPanel(L.drawerW + 0.02 * S, L.pedestalH * 0.65, 0.04 * S, 0.02 * S, 0.022 * S, 0.006 * S, { upAxis: '-z' }), matFrame);
    rearLouvers.position.set(0, L.baseH + L.pedestalH * 0.5 + 0.02 * S, -0.265 * S);
    animGroup.add(rearLouvers);
    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`vent_slat_${i}`, makeRoundedBox(L.drawerW - 0.03 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5), matSteel);
        slat.position.set(0, L.baseH + 0.10 * S + i * 0.038 * S, -0.278 * S);
        slat.rotation.x = 0.25;
        animGroup.add(slat);
    }

    const rColOuter = 0.068 * S, rColInner = 0.044 * S;
    const colGeo = makeLatheProfile([
        [0, 0], [rColOuter * 1.15, 0], [rColOuter, 0.03 * S],
        [rColOuter, 0.14 * S], [rColInner * 1.12, 0.155 * S],
        [rColInner, 0.17 * S], [rColInner, 0.34 * S], [0, 0.34 * S]
    ], 12);
    const liftColumn = markNamedPart(makeMesh('hydraulic_lift_column', colGeo, matSteel));
    liftColumn.position.set(0, L.baseH + 0.06 * S, -0.10 * S);
    animGroup.add(liftColumn);
    colGeo.dispose();

    const drawerY = L.baseH + L.drawerH * 0.5 + 0.075 * S;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tool_pivot', animGroup, [0, drawerY, 0.18 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tool_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('tool_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.74, 0.005 * S, { upAxis: '+y' }), matSteel));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('tool_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.022 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.008 * S, 2, L.smooth)), matFrame);
    drawerFront.position.set(0, 0, 0.010 * S);
    const drawerHandle = makeMesh('tool_drawer_handle', makeRoundedBox(0.14 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5), matTrim);
    drawerHandle.position.set(0, 0.006 * S, 0.028 * S);
    const implantTray = makeMesh('drawer_implant_pad', makeRoundedBox(L.drawerW - 0.06 * S, 0.016 * S, L.drawerD - 0.08 * S, 0.004 * S, 1, 2.5), matRubber);
    implantTray.position.set(0, -L.drawerH * 0.24, -L.drawerD * 0.5);
    const cyberChip = makeMesh('drawer_cyber_chip', makeRoundedBox(0.06 * S, 0.018 * S, 0.09 * S, 0.004 * S, 1, 2.5), matGlow, false);
    cyberChip.position.set(-0.06 * S, -L.drawerH * 0.12, -L.drawerD * 0.46);
    const scalpel = makeMesh('drawer_scalpel', makeRoundedBox(0.014 * S, 0.012 * S, 0.15 * S, 0.003 * S, 1, 2.5), matSteel);
    scalpel.position.set(0.06 * S, -L.drawerH * 0.14, -L.drawerD * 0.46);
    drawerOff.add(drawerBox, drawerFront, drawerHandle, implantTray, cyberChip, scalpel);

    // 3. Seat Chassis, Ergonomic Cushion, Thigh Bolsters & Armrests
    const seatChassisY = L.seatY - L.seatThick * 0.5 - 0.032 * S;
    const seatChassis = markNamedPart(makeMesh('seat_chassis_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.06 * S, 0.075 * S, L.seatD + 0.04 * S, 0.022 * S, 2, L.smooth)), matFrame));
    seatChassis.position.set(0, seatChassisY, 0);
    animGroup.add(seatChassis);

    const seatCushion = markNamedPart(makeMesh('seat_cushion_main', makeRoundedBox(L.seatW - 0.04 * S, L.seatThick, L.seatD, 0.042 * S, 3, 2.2), matCushion));
    seatCushion.position.set(0, L.seatY - L.seatThick * 0.42, 0.01 * S);
    animGroup.add(seatCushion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`seat_bolster_${tag}`, makeRoundedBox(0.095 * S, 0.115 * S, L.seatD * 0.90, 0.036 * S, 2, 2.25), matCushion);
        bolster.position.set(sgn * (L.seatW * 0.5 - 0.01 * S), L.seatY - 0.008 * S, 0.0);
        bolster.rotation.z = -sgn * 0.16;
        const sideRail = makeMesh(`seat_rail_${tag}`, makeRoundedBox(0.032 * S, 0.048 * S, L.seatD * 0.84, 0.009 * S, 2, 2.5), matSteel);
        sideRail.position.set(sgn * (L.seatW * 0.5 + 0.042 * S), seatChassisY, 0);
        animGroup.add(bolster, sideRail);

        const armX = sgn * (L.seatW * 0.5 + 0.088 * S);
        const armY = L.seatY + 0.195 * S;
        makeStrutBetween(`armrest_post_${tag}`, [sgn * (L.seatW * 0.5 + 0.03 * S), seatChassisY, -0.06 * S], [armX, armY - 0.02 * S, -0.04 * S], 0.020 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`armrest_brace_${tag}`, [sgn * (L.seatW * 0.5 + 0.03 * S), seatChassisY, 0.12 * S], [armX, armY - 0.02 * S, 0.10 * S], 0.016 * S, matFrame, { parent: animGroup, embed: 0.015 * S });
        const armPad = markNamedPart(makeMesh(`armrest_pad_${tag}`, makeRoundedBox(0.11 * S, 0.048 * S, 0.42 * S, 0.018 * S, 2, 2.3), matCushion));
        armPad.position.set(armX, armY, 0.05 * S);
        const cuffStrap = makeMesh(`wrist_restraint_${tag}`, makeRoundedBox(0.128 * S, 0.062 * S, 0.065 * S, 0.012 * S, 2, 2.5), matTrim);
        cuffStrap.position.set(armX, armY + 0.006 * S, 0.17 * S);
        animGroup.add(armPad, cuffStrap);
    }

    // 4. Reclining Backrest, Exoskeleton Spine, Neural Headrest & Hydraulic Piston
    const backPivotY = L.seatY - 0.03 * S;
    const backPivotZ = -L.seatD * 0.45;
    const reclineRad = -(0.20 + openAmount * 0.64);
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, backPivotY, backPivotZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-48, 10] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [reclineRad, 0, 0] });

    const backShell = markNamedPart(makeMesh('backrest_exoskeleton', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW - 0.02 * S, L.backH, L.backThick, 0.032 * S, 2, L.smooth, 0.90)), matShell));
    backShell.position.set(0, L.backH * 0.5, -0.02 * S);
    const backLumbar = makeMesh('backrest_lumbar_pad', makeRoundedBox(L.seatW - 0.09 * S, L.backH * 0.40, 0.075 * S, 0.030 * S, 2, 2.2), matCushion);
    backLumbar.position.set(0, L.backH * 0.27, 0.038 * S);
    const backThorax = makeMesh('backrest_thorax_pad', makeRoundedBox(L.seatW - 0.06 * S, L.backH * 0.44, 0.078 * S, 0.032 * S, 2, 2.2), matCushion);
    backThorax.position.set(0, L.backH * 0.72, 0.036 * S);
    backrestOff.add(backShell, backLumbar, backThorax);

    const spineRail = makeMesh('backrest_spine_rail', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.backH * 0.88, 0.055 * S, 0.016 * S, 2, 2.5)), matFrame);
    spineRail.position.set(0, L.backH * 0.48, -0.078 * S);
    backrestOff.add(spineRail);
    for (let i = 0; i < 4; i++) {
        const rib = makeMesh(`spine_vertebra_${i}`, makeRoundedBox(0.18 * S, 0.042 * S, 0.032 * S, 0.008 * S, 1, 2.5), matSteel);
        rib.position.set(0, 0.14 * S + i * 0.135 * S, -0.105 * S);
        backrestOff.add(rib);
    }

    const headNeck = makeMesh('headrest_neck_mount', makeRoundedBox(0.10 * S, 0.12 * S, 0.055 * S, 0.014 * S, 2, 2.5), matSteel);
    headNeck.position.set(0, L.backH + 0.04 * S, -0.02 * S);
    const headPad = markNamedPart(makeMesh('neural_headrest_pad', makeRoundedBox(0.28 * S, L.headH, 0.09 * S, 0.036 * S, 2, 2.2), matCushion));
    headPad.position.set(0, L.backH + L.headH * 0.5 + 0.06 * S, 0.02 * S);
    backrestOff.add(headNeck, headPad);
    for (const sgn of [-1, 1]) {
        const templeClamp = makeMesh(`neural_clamp_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.045 * S, 0.11 * S, 0.12 * S, 0.012 * S, 2, 2.4), matFrame);
        templeClamp.position.set(sgn * 0.155 * S, L.backH + L.headH * 0.5 + 0.06 * S, 0.065 * S);
        const templeLed = makeMesh(`neural_led_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.014 * S, 8), matGlow, false);
        templeLed.rotation.z = Math.PI * 0.5;
        templeLed.position.set(sgn * 0.180 * S, L.backH + L.headH * 0.5 + 0.06 * S, 0.085 * S);
        backrestOff.add(templeClamp, templeLed);
    }

    buildTelescopingPiston(
        'recline_actuator',
        animGroup, [0, L.baseH + 0.08 * S, -0.34 * S],
        backrestOff, [0, 0.24 * S, -0.10 * S],
        [0.026 * S, 0.015 * S],
        { cylinder: matFrame, rod: matSteel },
        { maxStrokeRatio: 0.95 }
    );

    // 5. Articulated Calf & Footrest
    const footPivotY = seatChassisY - 0.01 * S;
    const footPivotZ = L.seatD * 0.48;
    const footAngle = -(0.20 + openAmount * 0.96);
    const footrestPivot = markNamedPart(mountPivotAtLocal('footrest_pivot', animGroup, [0, footPivotY, footPivotZ], {
        role: 'footrest_lift', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-75, 10] }, defaultOpenRatio: openAmount
    }));
    const footrestOff = makeOffsetGroup(footrestPivot, 'footrest_lift_offset', { rot: [footAngle, 0, 0] });

    const calfFrame = makeMesh('footrest_frame', makeRoundedBox(L.seatW - 0.12 * S, L.calfH, 0.042 * S, 0.012 * S, 2, 2.5), matFrame);
    calfFrame.position.set(0, -L.calfH * 0.5, 0.01 * S);
    const calfPad = markNamedPart(makeMesh('footrest_calf_pad', makeRoundedBox(L.seatW - 0.14 * S, L.calfH * 0.80, 0.068 * S, 0.026 * S, 2, 2.25), matCushion));
    calfPad.position.set(0, -L.calfH * 0.44, 0.046 * S);
    const footPlate = makeMesh('footrest_ankle_plate', makeRoundedBox(L.seatW - 0.14 * S, 0.028 * S, 0.17 * S, 0.008 * S, 2, 2.5), matSteel);
    footPlate.position.set(0, -L.calfH + 0.01 * S, 0.095 * S);
    const footTread = makeMesh('footrest_rubber_tread', makeRoundedBox(L.seatW - 0.20 * S, 0.012 * S, 0.12 * S, 0.004 * S, 1, 2.5), matRubber);
    footTread.position.set(0, -L.calfH + 0.026 * S, 0.10 * S);
    footrestOff.add(calfFrame, calfPad, footPlate, footTread);

    // 6. Left-Side Articulated Vitals Monitor & Right-Side Surgical Instrument Tray
    const monPivot = markNamedPart(mountPivotAtLocal('monitor_arm_pivot', animGroup, [L.seatW * 0.5 + 0.06 * S, seatChassisY + 0.02 * S, 0.16 * S], {
        role: 'monitor_swing', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-45, 45] }
    }));
    const monOff = makeOffsetGroup(monPivot, 'monitor_arm_offset', { rot: [0, -0.32 - openAmount * 0.22, 0] });
    makeStrutBetween('monitor_arm_low', [0, 0, 0], [0.16 * S, 0.22 * S, 0.10 * S], 0.014 * S, matSteel, { parent: monOff });
    makeStrutBetween('monitor_arm_up', [0.16 * S, 0.22 * S, 0.10 * S], [0.12 * S, 0.42 * S, 0.14 * S], 0.012 * S, matFrame, { parent: monOff });
    const monBezel = markNamedPart(makeMesh('vitals_monitor_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.21 * S, 0.032 * S, 0.010 * S, 2, 2.5)), matFrame));
    monBezel.position.set(0.12 * S, 0.48 * S, 0.14 * S);
    monBezel.rotation.set(-0.18, -0.25, 0);
    monOff.add(monBezel);
    mountSurfaceDecal('vitals_screen_decal', monBezel, matScreen, [0.275 * S, 0.168 * S], { face: '+z', surfaceOffset: 0.003 * S });
    const monGlass = makeMesh('vitals_screen_glass', makeRoundedBox(0.285 * S, 0.175 * S, 0.004 * S, 0.002 * S, 1, 2.5), matGlass, false);
    monGlass.position.set(0, 0, 0.018 * S);
    monBezel.add(monGlass);

    const trayPivot = markNamedPart(mountPivotAtLocal('tray_arm_pivot', animGroup, [-(L.seatW * 0.5 + 0.06 * S), seatChassisY + 0.02 * S, 0.14 * S], {
        role: 'tray_swing', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-40, 40] }
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_arm_offset', { rot: [0, 0.24 + openAmount * 0.18, 0] });
    makeStrutBetween('tray_arm_strut', [0, 0, 0], [-0.18 * S, 0.26 * S, 0.12 * S], 0.015 * S, matSteel, { parent: trayOff });
    const trayPan = markNamedPart(makeMesh('surgical_instrument_tray', makeRecessedPanel(0.28 * S, 0.032 * S, 0.20 * S, 0.014 * S, 0.022 * S, 0.005 * S, { upAxis: '+y' }), matSteel));
    trayPan.position.set(-0.18 * S, 0.28 * S, 0.12 * S);
    const vialGlass = makeMesh('neural_vial_glass', new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.072 * S, 10), matGlass, false);
    vialGlass.position.set(-0.23 * S, 0.328 * S, 0.10 * S);
    const vialCore = makeMesh('neural_vial_core', new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.054 * S, 8), matGlow, false);
    vialCore.position.set(-0.23 * S, 0.324 * S, 0.10 * S);
    const probeTool = makeMesh('surgical_probe_tool', makeRoundedBox(0.13 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matTrim);
    probeTool.position.set(-0.13 * S, 0.296 * S, 0.13 * S);
    probeTool.rotation.y = 0.18;
    trayOff.add(trayPan, vialGlass, vialCore, probeTool);

    // 7. Optional Overhead Cyberware Surgical Gantry & Neural Scanner Head
    let gantryGroup = null;
    if (L.hasOverheadRig) {
        gantryGroup = markNamedPart(makeMesh('gantry_base_mount', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.20 * S, 0.24 * S, 0.020 * S, 2, L.smooth)), matFrame));
        gantryGroup.position.set(L.gantryX + 0.06 * S, L.baseH + 0.11 * S, -0.32 * S);
        animGroup.add(gantryGroup);
        mountSurfaceDecal('gantry_serial_decal', gantryGroup, matSerialDecal, [0.12 * S, 0.12 * S], { face: '-x', surfaceOffset: 0.004 * S });

        const mastPts = [
            [L.gantryX + 0.04 * S, L.baseH + 0.16 * S, -0.34 * S],
            [L.gantryX - 0.04 * S, 0.82 * S, -0.42 * S],
            [L.gantryX - 0.02 * S, 1.46 * S, -0.28 * S],
            [0, L.gantryTopY, -0.06 * S]
        ];
        const mastTube = markNamedPart(makeMesh('gantry_spine_arch', makeTaperedTube(mastPts, [0.056 * S, 0.050 * S, 0.044 * S, 0.038 * S], 16, 10, { profile: 'rect', squareness: 0.65 }), matShell));
        animGroup.add(mastTube);

        const cablePts = [
            [L.gantryX + 0.02 * S, L.baseH + 0.18 * S, -0.40 * S],
            [L.gantryX - 0.09 * S, 0.80 * S, -0.48 * S],
            [L.gantryX - 0.07 * S, 1.42 * S, -0.34 * S],
            [-0.04 * S, L.gantryTopY - 0.03 * S, -0.10 * S]
        ];
        const cableMesh = makeMesh('gantry_power_conduit', makeTaperedTube(cablePts, 0.016 * S, 14, 8), matRubber);
        animGroup.add(cableMesh);

        const scannerPivot = markNamedPart(mountPivotAtLocal('scanner_arm_pivot', animGroup, [0, L.gantryTopY, -0.06 * S], {
            role: 'scanner_pitch', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-25, 35] }, defaultOpenRatio: openAmount
        }));
        const scannerOff = makeOffsetGroup(scannerPivot, 'scanner_arm_offset', { rot: [0.12 + openAmount * 0.24, 0, 0] });

        const hubGeo = makeLatheProfile([[0, -0.045 * S], [0.095 * S, -0.045 * S], [0.105 * S, 0], [0.085 * S, 0.055 * S], [0, 0.055 * S]], 12);
        const scannerHub = markNamedPart(makeMesh('neural_scanner_hub', hubGeo, matFrame));
        scannerHub.position.set(0, -0.05 * S, 0.10 * S);
        hubGeo.dispose();

        const opticLens = makeMesh('scanner_optic_lens', new THREE.CylinderGeometry(0.046 * S, 0.038 * S, 0.024 * S, 12), matGlass, false);
        opticLens.position.set(0, -0.10 * S, 0.10 * S);
        const opticCore = makeMesh('scanner_optic_emitter', new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.018 * S, 10), matGlow, false);
        opticCore.position.set(0, -0.095 * S, 0.10 * S);
        scannerOff.add(scannerHub, opticLens, opticCore);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            makeStrutBetween(`surgical_wing_arm_${tag}`, [sgn * 0.07 * S, -0.04 * S, 0.10 * S], [sgn * 0.24 * S, -0.16 * S, 0.14 * S], 0.016 * S, matSteel, { parent: scannerOff });
            const lampPod = makeMesh(`surgical_lamp_pod_${tag}`, makeRoundedBox(0.11 * S, 0.055 * S, 0.12 * S, 0.014 * S, 2, 2.4), matShell);
            lampPod.position.set(sgn * 0.24 * S, -0.18 * S, 0.14 * S);
            lampPod.rotation.z = -sgn * 0.34;
            const lampFace = makeMesh(`surgical_lamp_led_${tag}`, makeRoundedBox(0.078 * S, 0.012 * S, 0.082 * S, 0.004 * S, 1, 2.5), matGlow, false);
            lampFace.position.set(0, -0.028 * S, 0);
            lampPod.add(lampFace);
            scannerOff.add(lampPod);

            makeStrutBetween(`micro_probe_upper_${tag}`, [sgn * 0.06 * S, -0.08 * S, 0.06 * S], [sgn * 0.14 * S, -0.24 * S, 0.04 * S], 0.009 * S, matFrame, { parent: scannerOff });
            makeStrutBetween(`micro_probe_needle_${tag}`, [sgn * 0.14 * S, -0.24 * S, 0.04 * S], [sgn * 0.09 * S, -0.34 * S, 0.08 * S], [0.007 * S, 0.002 * S], matTrim, { parent: scannerOff });
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', trayOff, [-0.18 * S, 0.30 * S, 0.12 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, 0.0, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('monitor_slot', monOff, [0.12 * S, 0.48 * S, 0.18 * S], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addAutoCollider([basePlinth, pedHousing, seatChassis, seatCushion], { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backShell, headPad], { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    if (gantryGroup) {
        addAutoCollider([gantryGroup], { name: 'col_chair_gantry_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}