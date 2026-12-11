// Asset: cyberware_ripperdoc_chair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'cyberware_ripperdoc_chair',
    name: 'Cyberware Ripperdoc Chair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'recline_mechanism', 'cyberware_surgery', 'diagnostic_terminal'],
    sceneTags: ['cyberware', 'ripperdoc', 'chair', 'cyberpunk', 'medical', 'clinic', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'night_clinic', options: ['night_clinic', 'trauma_white', 'street_rust'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.56, max: 0.74, step: 0.04 },
        hasNeuralGantry: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.14, step: 0.04 }
    },
    presets: {
        default_hero: { label: 'Night Clinic Hero', values: { colorway: 'night_clinic', accentColor: '', seatWidth: 0.64, hasNeuralGantry: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Back-Alley Seat', values: { colorway: 'street_rust', accentColor: '', seatWidth: 0.56, hasNeuralGantry: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Recline Surgery Rig', values: { colorway: 'trauma_white', accentColor: '#00E5FF', seatWidth: 0.74, hasNeuralGantry: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Midnight Implant Op', values: { colorway: 'night_clinic', accentColor: '#FF3B6B', seatWidth: 0.64, hasNeuralGantry: true, openAmount: 0.6, nightMode: true, scale: 1.04 } },
        alt_silhouette: { label: 'Trauma Open Chair', values: { colorway: 'trauma_white', accentColor: '#FF9E2C', seatWidth: 0.68, hasNeuralGantry: false, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cyber_diagnostic_cart', 'neural_implant_cabinet', 'clinic_cryo_pod', 'ripperdoc_tool_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['night_clinic', 'trauma_white', 'street_rust'], 'night_clinic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.56, 0.74, 0.64);
    const hasNeuralGantry = options.hasNeuralGantry !== undefined ? Boolean(options.hasNeuralGantry) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.14, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasNeuralGantry, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        night_clinic: { shell: '#2F3642', cushion: '#5C2232', frame: '#232830', chrome: '#B8C4D0', rubber: '#1F2329', trim: '#D4A24C', glow: '#00E5FF' },
        trauma_white: { shell: '#E2E8F0', cushion: '#2B5B6C', frame: '#3B4554', chrome: '#C8D4E0', rubber: '#282E36', trim: '#E05A47', glow: '#00E5FF' },
        street_rust: { shell: '#54463E', cushion: '#3D312C', frame: '#2A2524', chrome: '#9BA5AE', rubber: '#22201F', trim: '#D48A3B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.night_clinic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatD: 0.54 * S,
        seatY: 0.48 * S,
        cushionH: 0.095 * S,
        baseW: (seatWidth + 0.34) * S,
        baseD: 1.02 * S,
        baseH: 0.08 * S,
        chassisW: (seatWidth - 0.04) * S,
        chassisH: 0.115 * S,
        chassisD: 0.52 * S,
        chassisY: 0.385 * S,
        backH: 0.72 * S,
        backW: (seatWidth - 0.04) * S,
        backD: 0.095 * S,
        footLen: 0.44 * S,
        footW: (seatWidth - 0.10) * S,
        drawerW: (seatWidth - 0.16) * S,
        drawerH: 0.082 * S,
        drawerD: 0.38 * S,
        drawerStroke: 0.28 * S,
        gantryTopY: 1.66 * S,
        gantryBackZ: -0.46 * S,
        gantryFrontZ: 0.04 * S,
        rColumn: 0.088 * S,
        rTube: 0.018 * S,
        rLens: 0.046 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matShell = makeMat('mat_chair_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matCushion = makeMat('mat_chair_cushion', 'secondary_trim', {
        color: pal.cushion, roughness: 0.78, metalness: 0.04, microKind: 'leather'
    });
    const matFrame = makeMat('mat_chair_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.85, microKind: 'metal'
    });
    const matChrome = makeMat('mat_chair_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_chair_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matTrim = makeMat('mat_chair_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_chair_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_chair_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_chair_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#07131B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(0, 229, 255, 0.18)';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 32) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
        for (let gy = 32; gy < h; gy += 32) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px monospace';
        ctx.fillText('NEURAL LINK // SYNC 98.4%', 26, 48, w - 52);
        ctx.strokeStyle = '#38F9A5';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(26, 145);
        ctx.lineTo(95, 145); ctx.lineTo(118, 92); ctx.lineTo(142, 188);
        ctx.lineTo(166, 130); ctx.lineTo(240, 130); ctx.lineTo(262, 76);
        ctx.lineTo(286, 194); ctx.lineTo(312, 145); ctx.lineTo(w - 26, 145);
        ctx.stroke();
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('OPTICS: OK   SPINE: LOCKED', 26, 238, w - 52);
        ctx.fillStyle = 'rgba(0, 229, 255, 0.25)';
        ctx.fillRect(26, 260, w - 52, 24);
        ctx.fillStyle = '#00E5FF';
        ctx.fillRect(26, 260, (w - 52) * 0.84, 24);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matBadgeDecal = makeCanvasDecal('mat_chair_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#181E26';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 34px monospace';
        ctx.fillText('RIPPER-MK4', 24, 62, w - 48);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('CYBERWARE CLINIC', 24, 102, w - 48);
    }, { width: 256, height: 128, transparent: false, roughness: 0.35, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.night_clinic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chair_shell) matByName.mat_chair_shell.color.set(p.shell);
        if (matByName.mat_chair_cushion) matByName.mat_chair_cushion.color.set(p.cushion);
        if (matByName.mat_chair_frame) matByName.mat_chair_frame.color.set(p.frame);
        if (matByName.mat_chair_chrome) matByName.mat_chair_chrome.color.set(p.chrome);
        if (matByName.mat_chair_rubber) matByName.mat_chair_rubber.color.set(p.rubber);
        if (matByName.mat_chair_trim) matByName.mat_chair_trim.color.set(p.trim);
        if (matByName.mat_chair_glow) {
            matByName.mat_chair_glow.color.set(g);
            setDayEmissive(matByName.mat_chair_glow, g, 0.45);
            setNightEmissive(matByName.mat_chair_glow, g, 1.55);
        }
    });

    // 1. Heavy Industrial Floor Base & Hydraulic Pedestal
    const basePlinth = markNamedPart(makeMesh('chair_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, L.smooth)), matFrame));
    basePlinth.position.set(0, L.baseH * 0.5 + 0.012 * S, -0.06 * S);
    const baseTopCap = makeMesh('chair_base_cap', makeRoundedBox(L.baseW - 0.10 * S, 0.026 * S, L.baseD - 0.12 * S, 0.014 * S, 2, 2.4), matShell);
    baseTopCap.position.set(0, L.baseH + 0.016 * S, -0.06 * S);
    animGroup.add(basePlinth, baseTopCap);

    const footPadGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.048 * S, 0.022 * S], [0, 0.022 * S]], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pad = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
            pad.position.set(sx * (L.baseW * 0.5 - 0.08 * S), 0, -0.06 * S + sz * (L.baseD * 0.5 - 0.09 * S));
            animGroup.add(pad);
        }
        const sideRail = makeMesh(`base_bumper_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.045 * S, L.baseD * 0.72, 0.012 * S, 1, 2.4), matRubber);
        sideRail.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.baseH * 0.52, -0.06 * S);
        animGroup.add(sideRail);
    }
    footPadGeo.dispose();

    const colGeo = makeLatheProfile([
        [0, 0], [L.rColumn * 1.48, 0], [L.rColumn * 1.42, 0.05 * S],
        [L.rColumn * 1.15, 0.08 * S], [L.rColumn * 1.12, 0.21 * S],
        [L.rColumn * 0.84, 0.22 * S], [L.rColumn * 0.84, 0.34 * S], [0, 0.34 * S]
    ], 14);
    const hydraulicCol = markNamedPart(makeMesh('chair_hydraulic_column', colGeo, matChrome));
    hydraulicCol.position.set(0, L.baseH, -0.02 * S);
    const colCollar = makeMesh('chair_column_collar', makeLatheProfile([
        [0, 0], [L.rColumn * 1.24, 0], [L.rColumn * 1.24, 0.045 * S], [0, 0.045 * S]
    ], 12), matTrim);
    colCollar.position.set(0, L.baseH + 0.18 * S, -0.02 * S);
    animGroup.add(hydraulicCol, colCollar);
    colGeo.dispose();

    // Rear power coupling box & braided power hoses (BACK 3/4 detail)
    const rearPowerBox = markNamedPart(makeMesh('chair_rear_power_box', makeRecessedPanel(0.32 * S, 0.16 * S, 0.14 * S, 0.022 * S, 0.03 * S, 0.008 * S, { face: '-z' }), matShell));
    rearPowerBox.position.set(0, L.baseH + 0.09 * S, -L.baseD * 0.5 + 0.02 * S);
    const rearStatusBar = makeMesh('chair_rear_status_led', makeRoundedBox(0.18 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5), matGlow);
    rearStatusBar.position.set(0, L.baseH + 0.12 * S, -L.baseD * 0.5 - 0.03 * S);
    animGroup.add(rearPowerBox, rearStatusBar);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`base_brace_${tag}`, [sgn * 0.18 * S, L.baseH + 0.01 * S, -0.34 * S], [sgn * 0.14 * S, L.chassisY - 0.02 * S, -0.14 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.018 * S });
        const hoseGeo = makeTaperedTube([
            [sgn * 0.10 * S, L.baseH + 0.09 * S, -L.baseD * 0.5 + 0.05 * S],
            [sgn * 0.17 * S, L.baseH + 0.18 * S, -0.34 * S],
            [sgn * 0.13 * S, L.chassisY - 0.02 * S, -0.22 * S]
        ], L.rTube, 10, 8);
        animGroup.add(makeMesh(`power_hose_${tag}`, hoseGeo, matRubber));
        hoseGeo.dispose();
    }

    // 2. Under-Seat Chassis & Sliding Cyber-Implant Tray (prismatic_slide)
    const chassisMesh = markNamedPart(makeMesh('chair_seat_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.022 * S, 2, L.smooth)), matFrame));
    chassisMesh.position.set(0, L.chassisY, 0.01 * S);
    animGroup.add(chassisMesh);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_implant_pivot', animGroup, [0, L.chassisY - 0.005 * S, L.chassisD * 0.5 - 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_implant_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('implant_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' }), matShell));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('implant_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.014 * S, L.drawerH + 0.010 * S, 0.024 * S, 0.008 * S, 2, 2.4)), matShell);
    drawerFront.position.set(0, 0, 0.006 * S);
    const drawerHandle = makeMesh('implant_drawer_handle', makeRoundedBox(0.14 * S, 0.018 * S, 0.022 * S, 0.006 * S, 1, 2.5), matTrim);
    drawerHandle.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerHandle);

    const vialGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.09 * S], [0, 0.09 * S]], 8);
    for (let i = -1; i <= 1; i++) {
        const vial = makeMesh(`implant_vial_${i + 2}`, vialGeo, i === 0 ? matGlow : matChrome);
        vial.rotation.z = Math.PI * 0.5;
        vial.position.set(0.045 * S, -0.004 * S, -L.drawerD * 0.45 + i * 0.055 * S);
        drawerOff.add(vial);
    }
    vialGeo.dispose();

    // 3. Sculpted Seat Cushion, Bolsters & Armrests
    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW - 0.10 * S, L.cushionH, L.seatD, 0.036 * S, 3, 2.2), matCushion));
    seatCushion.position.set(0, L.seatY, 0.02 * S);
    animGroup.add(seatCushion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`seat_bolster_${tag}`, makeRoundedBox(0.085 * S, 0.115 * S, L.seatD * 0.94, 0.032 * S, 2, 2.2), matCushion);
        bolster.position.set(sgn * (L.seatW * 0.5 - 0.045 * S), L.seatY + 0.018 * S, 0.01 * S);
        bolster.rotation.z = -sgn * 0.14;
        animGroup.add(bolster);

        const armX = sgn * (L.seatW * 0.5 + 0.055 * S);
        const armY = L.seatY + 0.21 * S;
        makeStrutBetween(`armrest_strut_f_${tag}`, [sgn * (L.chassisW * 0.46), L.chassisY + 0.01 * S, 0.14 * S], [armX, armY - 0.02 * S, 0.16 * S], 0.018 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween(`armrest_strut_b_${tag}`, [sgn * (L.chassisW * 0.46), L.chassisY + 0.01 * S, -0.14 * S], [armX, armY - 0.02 * S, -0.14 * S], 0.018 * S, matFrame, { parent: animGroup, embed: 0.016 * S });
        const armShell = markNamedPart(makeMesh(`armrest_shell_${tag}`, makeRoundedBox(0.105 * S, 0.048 * S, 0.46 * S, 0.016 * S, 2, 2.35), matShell));
        armShell.position.set(armX, armY, 0.03 * S);
        const armPad = makeMesh(`armrest_pad_${tag}`, makeRoundedBox(0.088 * S, 0.034 * S, 0.36 * S, 0.014 * S, 2, 2.2), matCushion);
        armPad.position.set(armX, armY + 0.026 * S, 0.01 * S);
        const wristClasp = makeMesh(`armrest_cuff_${tag}`, makeRoundedBox(0.112 * S, 0.036 * S, 0.055 * S, 0.010 * S, 2, 2.5), matTrim);
        wristClasp.position.set(armX, armY + 0.038 * S, 0.14 * S);
        animGroup.add(armShell, armPad, wristClasp);

        if (sgn < 0) {
            const bioStrip = makeMesh('armrest_biometric_led', makeRoundedBox(0.022 * S, 0.012 * S, 0.12 * S, 0.004 * S, 1, 2.5), matGlow);
            bioStrip.position.set(armX - 0.046 * S, armY + 0.006 * S, 0.16 * S);
            animGroup.add(bioStrip);
        }
    }

    // 4. Articulated Reclining Backrest & Headrest (backrest_pivot)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.seatY - 0.015 * S, -L.seatD * 0.44], {
        role: 'recline_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-48, 5] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-openAmount * 0.68, 0, 0] });

    const hingeDrumGeo = makeLatheProfile([[0, -L.backW * 0.54], [0.038 * S, -L.backW * 0.54], [0.038 * S, L.backW * 0.54], [0, L.backW * 0.54]], 10);
    const hingeDrum = makeMesh('backrest_hinge_drum', hingeDrumGeo, matChrome);
    hingeDrum.rotation.z = Math.PI * 0.5;
    backrestOff.add(hingeDrum);
    hingeDrumGeo.dispose();

    const backShell = markNamedPart(makeMesh('backrest_armor_shell', makeRecessedPanel(L.backW, L.backH, L.backD, 0.048 * S, 0.034 * S, 0.014 * S, { face: '-z' }), matShell));
    backShell.position.set(0, L.backH * 0.52, -0.02 * S);
    const lumbarPad = makeMesh('backrest_lumbar_pad', makeRoundedBox(L.backW - 0.06 * S, L.backH * 0.42, 0.085 * S, 0.034 * S, 3, 2.2), matCushion);
    lumbarPad.position.set(0, L.backH * 0.28, 0.038 * S);
    const upperBackPad = makeMesh('backrest_upper_pad', makeRoundedBox(L.backW - 0.04 * S, L.backH * 0.46, 0.088 * S, 0.034 * S, 3, 2.2), matCushion);
    upperBackPad.position.set(0, L.backH * 0.72, 0.034 * S);
    backrestOff.add(backShell, lumbarPad, upperBackPad);

    // Rear cyber-spine ridge, louver slats & clinic badge (BACK 3/4 polish)
    const spineCore = makeMesh('backrest_spine_core', makeRoundedBox(0.064 * S, L.backH * 0.64, 0.042 * S, 0.012 * S, 2, 2.4), matFrame);
    spineCore.position.set(0, L.backH * 0.52, -0.068 * S);
    const spineLed = makeMesh('backrest_spine_led', makeRoundedBox(0.022 * S, L.backH * 0.48, 0.018 * S, 0.006 * S, 1, 2.5), matGlow);
    spineLed.position.set(0, L.backH * 0.52, -0.086 * S);
    backrestOff.add(spineCore, spineLed);

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`backrest_louver_${i + 1}`, makeRoundedBox(L.backW * 0.56, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5), matTrim);
        louver.position.set(0, L.backH * (0.28 + i * 0.14), -0.056 * S);
        backrestOff.add(louver);
    }
    const badgePlate = makeMesh('backrest_badge_plate', makeRoundedBox(0.18 * S, 0.082 * S, 0.018 * S, 0.005 * S, 1, 2.5), matFrame);
    badgePlate.position.set(0, L.backH * 0.86, -0.066 * S);
    backrestOff.add(badgePlate);
    mountSurfaceDecal('backrest_badge_decal', badgePlate, matBadgeDecal, [0.16 * S, 0.070 * S], { face: '-z', surfaceOffset: 0.0045 * S });

    // Sculpted Headrest & Neural Temple Stabilizers
    const neckY = L.backH + 0.04 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`headrest_post_${tag}`, [sgn * 0.075 * S, L.backH - 0.02 * S, -0.01 * S], [sgn * 0.075 * S, neckY + 0.08 * S, 0.01 * S], 0.015 * S, matChrome, { parent: backrestOff, embed: 0.015 * S });
        const templePad = makeMesh(`headrest_temple_${tag}`, makeRoundedBox(0.042 * S, 0.14 * S, 0.13 * S, 0.016 * S, 2, 2.3), matShell);
        templePad.position.set(sgn * 0.155 * S, neckY + 0.12 * S, 0.065 * S);
        templePad.rotation.y = -sgn * 0.24;
        backrestOff.add(templePad);
    }
    const headrestShell = markNamedPart(makeMesh('chair_headrest_shell', makeRoundedBox(0.30 * S, 0.18 * S, 0.072 * S, 0.024 * S, 2, 2.3), matShell));
    headrestShell.position.set(0, neckY + 0.12 * S, 0.005 * S);
    const headrestPad = makeMesh('chair_headrest_pad', makeRoundedBox(0.24 * S, 0.15 * S, 0.066 * S, 0.026 * S, 3, 2.2), matCushion);
    headrestPad.position.set(0, neckY + 0.12 * S, 0.042 * S);
    backrestOff.add(headrestShell, headrestPad);

    // 5. Articulated Legrest / Footrest (footrest_pivot)
    const footrestPivot = markNamedPart(mountPivotAtLocal('footrest_pivot', animGroup, [0, L.seatY - 0.045 * S, L.seatD * 0.46], {
        role: 'footrest_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-75, 10] }, defaultOpenRatio: openAmount
    }));
    const footrestOff = makeOffsetGroup(footrestPivot, 'footrest_lift_offset', { rot: [-openAmount * 0.92, 0, 0] });

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`footrest_rail_${tag}`, [sgn * (L.footW * 0.36), 0, 0], [sgn * (L.footW * 0.36), -L.footLen, 0.04 * S], 0.016 * S, matChrome, { parent: footrestOff, embed: 0.015 * S });
    }
    const calfBack = makeMesh('footrest_calf_shell', makeRoundedBox(L.footW, 0.26 * S, 0.042 * S, 0.014 * S, 2, 2.4), matShell);
    calfBack.position.set(0, -L.footLen * 0.44, 0.008 * S);
    const calfPad = markNamedPart(makeMesh('footrest_calf_pad', makeRoundedBox(L.footW - 0.04 * S, 0.23 * S, 0.062 * S, 0.024 * S, 3, 2.2), matCushion));
    calfPad.position.set(0, -L.footLen * 0.44, 0.042 * S);
    const footPlate = markNamedPart(makeMesh('footrest_footplate', makeRoundedBox(L.footW + 0.02 * S, 0.032 * S, 0.18 * S, 0.010 * S, 2, 2.4), matRubber));
    footPlate.position.set(0, -L.footLen + 0.01 * S, 0.11 * S);
    const footRim = makeMesh('footrest_ankle_bar', makeRoundedBox(L.footW + 0.03 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.5), matTrim);
    footRim.position.set(0, -L.footLen * 0.78, 0.048 * S);
    footrestOff.add(calfBack, calfPad, footPlate, footRim);

    // 6. Asymmetric Right-Side Diagnostic Monitor Arm & Surgical Tray
    const monArmRoot = [-L.baseW * 0.42, L.baseH + 0.06 * S, -0.18 * S];
    const monArmElbow = [-L.seatW * 0.5 - 0.30 * S, L.seatY + 0.24 * S, -0.10 * S];
    const monArmWrist = [-L.seatW * 0.5 - 0.26 * S, L.seatY + 0.50 * S, 0.14 * S];
    makeStrutBetween('monitor_arm_lower', monArmRoot, monArmElbow, 0.022 * S, matFrame, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('monitor_arm_upper', monArmElbow, monArmWrist, 0.018 * S, matChrome, { parent: animGroup, embed: 0.02 * S });
    const elbowJoint = makeMesh('monitor_arm_elbow_joint', makeRoundedBox(0.064 * S, 0.064 * S, 0.064 * S, 0.022 * S, 2, 2.3), matTrim);
    elbowJoint.position.set(monArmElbow[0], monArmElbow[1], monArmElbow[2]);
    animGroup.add(elbowJoint);

    const monitorGroup = makeGroup('diagnostic_monitor_group');
    monitorGroup.position.set(monArmWrist[0], monArmWrist[1], monArmWrist[2]);
    monitorGroup.rotation.set(-0.14, 0.44, 0);
    const monitorHousing = markNamedPart(makeMesh('diagnostic_monitor_housing', makeRecessedPanel(0.36 * S, 0.24 * S, 0.048 * S, 0.022 * S, 0.018 * S, 0.008 * S, { face: '+z' }), matShell));
    const monitorGlass = makeMesh('diagnostic_monitor_glass', makeRoundedBox(0.312 * S, 0.192 * S, 0.008 * S, 0.002 * S, 1, 2.5), matGlass, false);
    monitorGlass.position.set(0, 0, 0.022 * S);
    const monitorLed = makeMesh('diagnostic_monitor_led', makeRoundedBox(0.08 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow);
    monitorLed.position.set(0, -0.112 * S, 0.022 * S);
    monitorGroup.add(monitorHousing, monitorGlass, monitorLed);
    animGroup.add(monitorGroup);
    mountSurfaceDecal('diagnostic_screen_decal', monitorHousing, matScreenDecal, [0.305 * S, 0.188 * S], {
        face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.003 * S
    });

    // Left-side surgical instrument tray (balances visual weight with asymmetric elevation)
    const trayRoot = [L.baseW * 0.40, L.baseH + 0.06 * S, -0.06 * S];
    const trayTop = [L.seatW * 0.5 + 0.24 * S, L.seatY + 0.14 * S, 0.08 * S];
    makeStrutBetween('side_tray_post', trayRoot, trayTop, 0.018 * S, matChrome, { parent: animGroup, embed: 0.02 * S });
    const sideTray = markNamedPart(makeMesh('surgical_side_tray', makeRecessedPanel(0.24 * S, 0.036 * S, 0.30 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' }), matChrome));
    sideTray.position.set(trayTop[0], trayTop[1], trayTop[2]);
    animGroup.add(sideTray);

    // 7. Optional Overhead Cyberware Neural Gantry (hasNeuralGantry structure knob)
    let gantryHeadPivot = null;
    if (hasNeuralGantry) {
        const gantrySpine = markNamedPart(makeMesh('neural_gantry_spine', makeTaperedTube([
            [0, L.baseH + 0.04 * S, L.gantryBackZ],
            [0, 0.68 * S, L.gantryBackZ - 0.08 * S],
            [0, 1.38 * S, L.gantryBackZ - 0.04 * S],
            [0, L.gantryTopY, -0.22 * S],
            [0, L.gantryTopY - 0.03 * S, L.gantryFrontZ]
        ], [0.064 * S, 0.056 * S, 0.050 * S, 0.044 * S, 0.038 * S], 18, 10, { profile: 'rect', aspect: 1.25 }), matFrame));
        const gantryPod = makeMesh('neural_gantry_power_pod', makeRecessedPanel(0.24 * S, 0.30 * S, 0.14 * S, 0.022 * S, 0.028 * S, 0.008 * S, { face: '-z' }), matShell);
        gantryPod.position.set(0, 1.08 * S, L.gantryBackZ - 0.11 * S);
        const gantryPodLed = makeMesh('neural_gantry_pod_led', makeRoundedBox(0.028 * S, 0.18 * S, 0.018 * S, 0.006 * S, 1, 2.5), matGlow);
        gantryPodLed.position.set(0, 1.08 * S, L.gantryBackZ - 0.175 * S);
        animGroup.add(gantrySpine, gantryPod, gantryPodLed);

        gantryHeadPivot = markNamedPart(mountPivotAtLocal('gantry_head_pivot', animGroup, [0, L.gantryTopY - 0.05 * S, L.gantryFrontZ], {
            role: 'surgical_head', kind: 'rigid_pivot', axes: ['x'],
            limitsDeg: { x: [-15, 35] }, defaultOpenRatio: openAmount
        }));
        const gantryOff = makeOffsetGroup(gantryHeadPivot, 'gantry_head_offset', { rot: [openAmount * 0.32, 0, 0] });

        const haloHub = markNamedPart(makeMesh('neural_halo_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.095 * S, 0.18 * S, 0.024 * S, 2, L.smooth)), matShell));
        haloHub.position.set(0, -0.02 * S, 0.04 * S);
        const haloArcGeo = makeTaperedTube([
            [-0.24 * S, -0.07 * S, 0.08 * S],
            [-0.17 * S, -0.04 * S, 0.18 * S],
            [0, -0.03 * S, 0.22 * S],
            [0.17 * S, -0.04 * S, 0.18 * S],
            [0.24 * S, -0.07 * S, 0.08 * S]
        ], 0.022 * S, 16, 8);
        const haloArc = makeMesh('neural_scanner_halo', haloArcGeo, matChrome);
        gantryOff.add(haloHub, haloArc);
        haloArcGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', gantryOff, [0, -0.075 * S, 0.08 * S], {
            role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0 }
        }));
        const lensBezel = makeMesh('neural_lens_bezel', makeLatheProfile([
            [0, 0], [L.rLens * 1.28, 0], [L.rLens * 1.18, 0.042 * S], [0, 0.042 * S]
        ], 12), matTrim);
        lensBezel.position.set(0, -0.015 * S, 0);
        const lensCore = makeMesh('neural_lens_core', makeLatheProfile([
            [0, 0], [L.rLens * 0.85, 0], [L.rLens * 0.72, 0.026 * S], [0, 0.034 * S]
        ], 12), matGlow, false);
        lensCore.position.set(0, -0.028 * S, 0);
        corePivot.add(lensBezel, lensCore);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const lampArmEnd = [sgn * 0.24 * S, -0.15 * S, 0.12 * S];
            makeStrutBetween(`surgical_arm_${tag}`, [sgn * 0.18 * S, -0.05 * S, 0.14 * S], lampArmEnd, 0.012 * S, matFrame, { parent: gantryOff, embed: 0.012 * S });
            const lampHead = makeMesh(`surgical_lamp_${tag}`, makeRoundedBox(0.078 * S, 0.046 * S, 0.095 * S, 0.014 * S, 2, 2.3), matShell);
            lampHead.position.set(lampArmEnd[0], lampArmEnd[1], lampArmEnd[2]);
            lampHead.rotation.set(0.45, -sgn * 0.32, 0);
            const lampEmit = makeMesh(`surgical_lamp_led_${tag}`, makeRoundedBox(0.054 * S, 0.014 * S, 0.064 * S, 0.005 * S, 1, 2.5), matGlow, false);
            lampEmit.position.set(0, -0.024 * S, 0.006 * S);
            lampHead.add(lampEmit);
            gantryOff.add(lampHead);
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatY + 0.048 * S, 0.02 * S], [0, 0, 0], {
        accepts: ['character_rider', 'character_driver', 'prop_small']
    });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addSocket('top_stack', sideTray, [0, 0.012 * S, 0], [0, 0, 0], {
        accepts: ['pickup', 'prop_small', 'tool']
    });
    addSocket('monitor_slot', monitorHousing, [0, 0, 0.028 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider([basePlinth, chassisMesh, seatCushion], { name: 'col_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([backShell, headrestShell], { name: 'col_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    if (hasNeuralGantry && gantryHeadPivot) {
        addAutoCollider(gantryHeadPivot, { name: 'col_chair_gantry', type: 'box', parentNode: gantryHeadPivot, layer: 'mechanism' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}