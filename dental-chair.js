// Asset: dental_chair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Clinical Lab Pro

export const meta = {
    id: 'dental_chair',
    name: 'Clinical Dental Chair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating_chair', 'reclining_backrest', 'articulated_lamp', 'clinical_workstation'],
    sceneTags: ['dental_chair', 'clinic', 'hospital', 'medical', 'furniture', 'recliner', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinic_mint', options: ['clinic_mint', 'azure_pro', 'pearl_rose'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chairWidth: { type: 'number', group: 'proportion', default: 0.62, min: 0.54, max: 0.72, step: 0.04 },
        hasCuspidorUnit: { type: 'boolean', group: 'structure', default: true },
        reclineAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mint Clinic Suite', values: { colorway: 'clinic_mint', accentColor: '', chairWidth: 0.62, hasCuspidorUnit: true, reclineAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Exam Chair', values: { colorway: 'azure_pro', accentColor: '', chairWidth: 0.54, hasCuspidorUnit: false, reclineAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Reclined Luxury Suite', values: { colorway: 'pearl_rose', accentColor: '', chairWidth: 0.72, hasCuspidorUnit: true, reclineAmount: 0.85, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'After-Hours Procedure', values: { colorway: 'azure_pro', accentColor: '#00E5FF', chairWidth: 0.60, hasCuspidorUnit: true, reclineAmount: 0.55, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Orthodontic Unit', values: { colorway: 'clinic_mint', accentColor: '#FF9E2C', chairWidth: 0.66, hasCuspidorUnit: false, reclineAmount: 0.40, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['medical_instrument_cart', 'dentist_stool', 'xray_wall_arm', 'clinic_cabinet'],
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

    const colorway = pick(options.colorway, ['clinic_mint', 'azure_pro', 'pearl_rose'], 'clinic_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chairWidth = clamp(options.chairWidth, 0.54, 0.72, 0.62);
    const hasCuspidorUnit = options.hasCuspidorUnit !== undefined ? Boolean(options.hasCuspidorUnit) : true;
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chairWidth, hasCuspidorUnit, reclineAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinic_mint: { shell: '#F2F6F8', cushion: '#4BA89C', trim: '#36404A', metal: '#C6D2DC', ceramic: '#FAFCFD', accent: '#2FD6B8', glow: '#D8F8FF' },
        azure_pro: { shell: '#EEF3F8', cushion: '#3B78C4', trim: '#2E3642', metal: '#B8C6D4', ceramic: '#F8FBFE', accent: '#00C8FF', glow: '#C8F0FF' },
        pearl_rose: { shell: '#F7F3F2', cushion: '#C97B84', trim: '#42393D', metal: '#D0C6BE', ceramic: '#FFFBF9', accent: '#FF9E6B', glow: '#FFF0D4' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinic_mint;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        seatW: chairWidth * S,
        seatD: 0.54 * S,
        seatY: 0.48 * S,
        seatThick: 0.095 * S,
        baseW: 0.58 * S,
        baseD: 0.86 * S,
        baseH: 0.075 * S,
        pedestalH: 0.34 * S,
        backH: 0.66 * S,
        backThick: 0.088 * S,
        legrestL: 0.44 * S,
        legrestThick: 0.078 * S,
        armH: 0.20 * S,
        armL: 0.38 * S,
        cuspidorX: (chairWidth * 0.5 + 0.24) * S,
        cuspidorZ: 0.02 * S,
        mastH: 1.56 * S,
        trayArmX: -(chairWidth * 0.5 + 0.16) * S,
        trayY: 0.86 * S,
        trayW: 0.40 * S,
        trayD: 0.30 * S,
        trayH: 0.065 * S,
        drawerStroke: 0.14 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matShell = makeMat('mat_dental_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.04, clearcoat: 0.32, clearcoatRoughness: 0.24
    });
    const matCushion = makeMat('mat_dental_cushion', 'cloth_accent', {
        color: pal.cushion, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matTrim = makeMat('mat_dental_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_dental_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_dental_ceramic', 'stone_mineral', {
        color: pal.ceramic, roughness: 0.14, metalness: 0.02
    });
    const matGlass = makeMat('mat_dental_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.45, depthWrite: false
    });
    const matGlow = makeMat('mat_dental_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matStatus = makeMat('mat_dental_status', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.06,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.25,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matControlDecal = makeCanvasDecal('mat_dental_ui', (ctx, w, h) => {
        ctx.fillStyle = '#182430';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3BD6C6';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#3BD6C6';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CLINIC PRO-9', 28, 54, w - 56);
        ctx.fillStyle = '#D8F6FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('LUX 28000', 28, 104, 200);
        ctx.fillText('36.8 C', 260, 104, 180);
        const btnColors = ['#2FD6B8', '#3B9EFF', '#F5A623', '#E85D75'];
        for (let i = 0; i < 4; i++) {
            const bx = 28 + i * 116;
            ctx.fillStyle = btnColors[i];
            ctx.fillRect(bx, 134, 96, 56);
            ctx.fillStyle = '#0F1820';
            ctx.font = 'bold 22px sans-serif';
            ctx.fillText(`P${i + 1}`, bx + 32, 170, 80);
        }
        ctx.fillStyle = '#8FB2C9';
        ctx.font = '22px sans-serif';
        ctx.fillText('AUTO CLEAN · READY', 28, 226, w - 56);
    }, {
        width: 512, height: 256, roughness: 0.18, metalness: 0.05, transparent: false,
        dayEmissive: '#4CE0D2', dayEmissiveIntensity: 0.22,
        nightEmissive: '#4CE0D2', nightEmissiveIntensity: 0.85
    });

    const matSpecDecal = makeCanvasDecal('mat_dental_spec_plate', (ctx, w, h) => {
        ctx.fillStyle = '#2A333C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BAAB8';
        ctx.lineWidth = 5;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#E8F0F6';
        ctx.font = 'bold 32px sans-serif';
        ctx.fillText('MY-DENTAL UNIT', 26, 62, w - 52);
        ctx.fillStyle = '#A8BAC8';
        ctx.font = '24px sans-serif';
        ctx.fillText('240V · 50HZ · IPX4', 26, 108, w - 52);
    }, { width: 384, height: 160, roughness: 0.34, metalness: 0.35, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinic_mint;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_dental_shell) matByName.mat_dental_shell.color.set(p.shell);
        if (matByName.mat_dental_cushion) matByName.mat_dental_cushion.color.set(p.cushion);
        if (matByName.mat_dental_trim) matByName.mat_dental_trim.color.set(p.trim);
        if (matByName.mat_dental_metal) matByName.mat_dental_metal.color.set(p.metal);
        if (matByName.mat_dental_ceramic) matByName.mat_dental_ceramic.color.set(p.ceramic);
        if (matByName.mat_dental_glow) {
            matByName.mat_dental_glow.color.set(g);
            setDayEmissive(matByName.mat_dental_glow, g, 0.30);
            setNightEmissive(matByName.mat_dental_glow, g, 1.55);
        }
        if (matByName.mat_dental_status) {
            matByName.mat_dental_status.color.set(a);
            setDayEmissive(matByName.mat_dental_status, a, 0.25);
            setNightEmissive(matByName.mat_dental_status, a, 1.35);
        }
    });

    // 1. Cast Base Plinth, Bumper, Hydraulic Lift & Rear Service Module
    const baseBumper = makeMesh('chair_base_bumper', makeRoundedBox(L.baseW + 0.024 * S, 0.028 * S, L.baseD + 0.024 * S, 0.014 * S, 2, 2.4), matTrim);
    baseBumper.position.set(0, 0.014 * S, -0.04 * S);
    const basePlinth = markNamedPart(makeMesh('chair_base_plinth', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.030 * S, 2, L.smooth, 0.90)), matShell));
    basePlinth.position.set(0, L.baseH * 0.5 + 0.012 * S, -0.04 * S);
    animGroup.add(baseBumper, basePlinth);

    const liftShroud = markNamedPart(makeMesh('chair_hydraulic_column', makeRoundedBox(0.32 * S, L.pedestalH, 0.44 * S, 0.032 * S, 2, 2.35, 0.84), matShell));
    liftShroud.position.set(0, L.baseH + L.pedestalH * 0.5 - 0.01 * S, -0.06 * S);
    animGroup.add(liftShroud);

    const rearServiceBay = markNamedPart(makeMesh('chair_rear_service_panel', makeRecessedPanel(0.24 * S, 0.22 * S, 0.045 * S, 0.022 * S, 0.022 * S, 0.006 * S, { face: '-z' }), matTrim));
    rearServiceBay.position.set(0, L.baseH + L.pedestalH * 0.46, -0.275 * S);
    animGroup.add(rearServiceBay);
    mountSurfaceDecal('chair_spec_plate_decal', rearServiceBay, matSpecDecal, [0.16 * S, 0.068 * S], { face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, 0.04 * S] });

    for (let i = 0; i < 3; i++) {
        const louver = makeMesh(`chair_rear_louver_${i}`, makeRoundedBox(0.16 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matMetal);
        louver.position.set(0, L.baseH + 0.08 * S + i * 0.024 * S, -0.292 * S);
        animGroup.add(louver);
    }

    const liftBoom = makeMesh('chair_scissor_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.11 * S, 0.36 * S, 0.022 * S, 2, 2.4)), matMetal);
    liftBoom.position.set(0, L.seatY - 0.12 * S, 0.02 * S);
    liftBoom.rotation.x = -0.24;
    animGroup.add(liftBoom);

    // Foot Pedal Controller & Floor Cable
    const pedalBase = markNamedPart(makeMesh('chair_foot_pedal', makeRoundedBox(0.18 * S, 0.036 * S, 0.20 * S, 0.016 * S, 2, 2.3), matTrim));
    pedalBase.position.set(-0.44 * S, 0.018 * S, -0.22 * S);
    const pedalDisc = makeMesh('chair_pedal_disc', makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.018 * S], [0.052 * S, 0.024 * S], [0, 0.024 * S]], 12), matMetal);
    pedalDisc.position.set(-0.44 * S, 0.034 * S, -0.22 * S);
    const pedalCord = makeMesh('chair_pedal_cord', makeTaperedTube([
        [-0.36 * S, 0.014 * S, -0.22 * S],
        [-0.28 * S, 0.014 * S, -0.26 * S],
        [-0.16 * S, 0.026 * S, -0.24 * S]
    ], 0.010 * S, 10, 6), matTrim);
    animGroup.add(pedalBase, pedalDisc, pedalCord);

    // 2. Seat Shell, Ergonomic Cushion & Armrests
    const seatShell = markNamedPart(makeMesh('chair_seat_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW + 0.03 * S, 0.075 * S, L.seatD + 0.02 * S, 0.026 * S, 2, 2.4)), matShell));
    seatShell.position.set(0, L.seatY - 0.065 * S, 0.04 * S);
    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW, L.seatThick, L.seatD, 0.042 * S, 3, 2.2), matCushion));
    seatCushion.position.set(0, L.seatY - 0.005 * S, 0.05 * S);
    animGroup.add(seatShell, seatCushion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const bolster = makeMesh(`chair_seat_bolster_${tag}`, makeRoundedBox(0.085 * S, 0.070 * S, L.seatD * 0.86, 0.030 * S, 2, 2.15), matCushion);
        bolster.position.set(sgn * (L.seatW * 0.5 - 0.038 * S), L.seatY + 0.012 * S, 0.05 * S);
        const armX = sgn * (L.seatW * 0.5 + 0.068 * S);
        makeStrutBetween(`chair_arm_post_${tag}`, [sgn * (L.seatW * 0.42), L.seatY - 0.06 * S, -0.06 * S], [armX, L.seatY + L.armH - 0.02 * S, -0.04 * S], 0.018 * S, matMetal, { parent: animGroup, embed: 0.018 * S });
        const armPad = markNamedPart(makeMesh(`chair_armrest_${tag}`, makeRoundedBox(0.082 * S, 0.052 * S, L.armL, 0.022 * S, 2, 2.25), matCushion));
        armPad.position.set(armX, L.seatY + L.armH, 0.07 * S);
        const armCap = makeMesh(`chair_arm_shell_${tag}`, makeRoundedBox(0.074 * S, 0.026 * S, L.armL * 0.88, 0.012 * S, 2, 2.4), matShell);
        armCap.position.set(armX, L.seatY + L.armH - 0.024 * S, 0.06 * S);
        animGroup.add(bolster, armPad, armCap);
    }

    // 3. Articulated Legrest (hinge_mechanism)
    const seatFrontZ = 0.05 * S + L.seatD * 0.5 - 0.02 * S;
    const legrestPivot = markNamedPart(mountPivotAtLocal('legrest_pivot', animGroup, [0, L.seatY - 0.04 * S, seatFrontZ], {
        role: 'legrest_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-55, 10] }, defaultOpenRatio: reclineAmount
    }));
    const legrestOff = makeOffsetGroup(legrestPivot, 'legrest_recline_offset', { rot: [-(0.12 + reclineAmount * 0.65), 0, 0] });
    const legShell = makeMesh('chair_legrest_shell', makeRoundedBox(L.seatW * 0.88, L.legrestL, 0.052 * S, 0.020 * S, 2, 2.4), matShell);
    legShell.position.set(0, -L.legrestL * 0.5, -0.016 * S);
    const legPad = markNamedPart(makeMesh('chair_legrest_cushion', makeRoundedBox(L.seatW * 0.84, L.legrestL * 0.72, L.legrestThick, 0.032 * S, 3, 2.2), matCushion));
    legPad.position.set(0, -L.legrestL * 0.36, 0.018 * S);
    const footGuard = makeMesh('chair_footrest_guard', makeRoundedBox(L.seatW * 0.82, L.legrestL * 0.28, 0.058 * S, 0.020 * S, 2, 2.3), matTrim);
    footGuard.position.set(0, -L.legrestL * 0.84, 0.014 * S);
    legrestOff.add(legShell, legPad, footGuard);

    // 4. Reclining Backrest & Contoured Headrest (hinge_mechanism)
    const seatRearZ = 0.05 * S - L.seatD * 0.5 + 0.02 * S;
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.seatY - 0.02 * S, seatRearZ], {
        role: 'backrest_recline', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-65, 5] }, defaultOpenRatio: reclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-(0.14 + reclineAmount * 0.72), 0, 0] });

    const backShell = markNamedPart(makeMesh('chair_backrest_shell', bakeConvexEdgeHighlight(makeRoundedBox(L.seatW * 0.94, L.backH, 0.062 * S, 0.026 * S, 2, 2.35, 0.74)), matShell));
    backShell.position.set(0, L.backH * 0.5, -0.032 * S);
    const backSpine = makeMesh('chair_backrest_spine', makeRoundedBox(0.11 * S, L.backH * 0.78, 0.042 * S, 0.016 * S, 2, 2.4, 0.80), matMetal);
    backSpine.position.set(0, L.backH * 0.44, -0.064 * S);
    const backCushion = markNamedPart(makeMesh('chair_backrest_cushion', makeRoundedBox(L.seatW * 0.90, L.backH * 0.94, L.backThick, 0.038 * S, 3, 2.18, 0.76), matCushion));
    backCushion.position.set(0, L.backH * 0.49, 0.018 * S);
    const lumbarPad = makeMesh('chair_lumbar_bolster', makeRoundedBox(L.seatW * 0.76, 0.14 * S, 0.068 * S, 0.030 * S, 2, 2.15), matCushion);
    lumbarPad.position.set(0, 0.14 * S, 0.044 * S);
    backrestOff.add(backShell, backSpine, backCushion, lumbarPad);

    makeStrutBetween('chair_headrest_bar', [0, L.backH - 0.06 * S, -0.02 * S], [0, L.backH + 0.12 * S, 0.02 * S], 0.014 * S, matMetal, { parent: backrestOff, embed: 0.018 * S });
    const headPillow = markNamedPart(makeMesh('chair_headrest_pillow', makeRoundedBox(0.24 * S, 0.15 * S, 0.088 * S, 0.036 * S, 3, 2.15), matCushion));
    headPillow.position.set(0, L.backH + 0.15 * S, 0.045 * S);
    const headBack = makeMesh('chair_headrest_shell', makeRoundedBox(0.22 * S, 0.13 * S, 0.036 * S, 0.016 * S, 2, 2.4), matShell);
    headBack.position.set(0, L.backH + 0.15 * S, 0.004 * S);
    backrestOff.add(headPillow, headBack);

    // 5. Doctor's Articulated Instrument Delivery Console & Pull-Out Tray
    const trayArmPivot = markNamedPart(mountPivotAtLocal('tray_arm_pivot', animGroup, [L.trayArmX, 0.24 * S, 0.08 * S], {
        role: 'tray_swing', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-45, 45] }, defaultOpenRatio: 0.0
    }));
    const trayOff = makeOffsetGroup(trayArmPivot, 'tray_arm_offset', { rot: [0, 0.18 - reclineAmount * 0.16, 0] });

    makeStrutBetween('tray_mount_bridge', [0.18 * S, 0.0, -0.06 * S], [0, 0, 0], 0.024 * S, matMetal, { parent: trayOff, embed: 0.02 * S });
    makeStrutBetween('tray_arm_lower', [0, 0, 0], [-0.14 * S, 0.36 * S, 0.12 * S], 0.020 * S, matMetal, { parent: trayOff, embed: 0.018 * S });
    makeStrutBetween('tray_arm_upper', [-0.14 * S, 0.36 * S, 0.12 * S], [-0.04 * S, L.trayY - 0.28 * S, 0.36 * S], 0.018 * S, matShell, { parent: trayOff, embed: 0.018 * S });

    const trayRelX = -0.04 * S, trayRelY = L.trayY - 0.24 * S, trayRelZ = 0.38 * S;
    const trayBody = markNamedPart(makeMesh('delivery_tray_body', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, 0.026 * S, 0.008 * S, { upAxis: '+y' }), matShell));
    trayBody.position.set(trayRelX, trayRelY, trayRelZ);
    trayOff.add(trayBody);

    const uiBezel = markNamedPart(makeMesh('delivery_ui_console', makeRoundedBox(0.22 * S, 0.044 * S, 0.11 * S, 0.012 * S, 2, 2.4), matTrim));
    uiBezel.position.set(trayRelX, trayRelY + 0.036 * S, trayRelZ - L.trayD * 0.34);
    uiBezel.rotation.x = 0.38;
    trayOff.add(uiBezel);
    mountSurfaceDecal('delivery_ui_screen', uiBezel, matControlDecal, [0.185 * S, 0.088 * S], { face: '+y', surfaceOffset: 0.004 * S });

    const handpieceColors = [matMetal, matShell, matTrim];
    for (let i = 0; i < 3; i++) {
        const hx = trayRelX - 0.11 * S + i * 0.11 * S;
        const hz = trayRelZ + L.trayD * 0.5 + 0.014 * S;
        const holster = makeMesh(`handpiece_holster_${i}`, makeRoundedBox(0.038 * S, 0.042 * S, 0.038 * S, 0.008 * S, 1, 2.4), matTrim);
        holster.position.set(hx, trayRelY - 0.006 * S, hz);
        const wand = makeMesh(`dental_handpiece_${i}`, makeLatheProfile([
            [0, 0], [0.009 * S, 0], [0.011 * S, 0.09 * S], [0.006 * S, 0.14 * S], [0, 0.145 * S]
        ], 8), handpieceColors[i]);
        wand.position.set(hx, trayRelY - 0.01 * S, hz + 0.008 * S);
        wand.rotation.x = 0.32;
        const hose = makeMesh(`handpiece_hose_${i}`, makeTaperedTube([
            [hx, trayRelY - 0.025 * S, hz],
            [hx - 0.01 * S, trayRelY - 0.22 * S, hz - 0.02 * S],
            [hx + 0.02 * S, trayRelY - 0.18 * S, trayRelZ - 0.06 * S],
            [hx, trayRelY - 0.03 * S, trayRelZ - 0.04 * S]
        ], 0.007 * S, 12, 6), matTrim);
        trayOff.add(holster, wand, hose);
    }

    // Prismatic Pull-Out Sterilization Tray Drawer
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', trayOff, [trayRelX, trayRelY - 0.046 * S, trayRelZ + 0.02 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: reclineAmount * 0.5
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, reclineAmount * 0.5 * L.drawerStroke] });
    const trayDrawerBox = markNamedPart(makeMesh('sterile_drawer_box', makeRecessedPanel(L.trayW * 0.72, 0.032 * S, L.trayD * 0.68, 0.014 * S, 0.022 * S, 0.004 * S, { upAxis: '+y' }), matMetal));
    trayDrawerBox.position.set(0, 0, -0.02 * S);
    const trayDrawerPull = makeMesh('sterile_drawer_pull', makeRoundedBox(0.08 * S, 0.012 * S, 0.016 * S, 0.004 * S, 1, 2.5), matTrim);
    trayDrawerPull.position.set(0, 0, L.trayD * 0.34);
    drawerOff.add(trayDrawerBox, trayDrawerPull);

    // 6. Side Utility Column, Cuspidor Spittoon Unit (Structure Knob) & Overhead LED Surgical Lamp
    const mastX = L.cuspidorX;
    const mastZ = L.cuspidorZ;
    makeStrutBetween('utility_base_bridge', [L.baseW * 0.36, 0.05 * S, mastZ], [mastX, 0.05 * S, mastZ], 0.028 * S, matTrim, { parent: animGroup, embed: 0.025 * S });

    if (hasCuspidorUnit) {
        const utilityCol = markNamedPart(makeMesh('cuspidor_utility_column', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.74 * S, 0.30 * S, 0.032 * S, 2, 2.35)), matShell));
        utilityCol.position.set(mastX, 0.39 * S, mastZ);
        const sidePanel = makeMesh('cuspidor_side_bay', makeRecessedPanel(0.04 * S, 0.34 * S, 0.18 * S, 0.018 * S, 0.018 * S, 0.005 * S, { face: '+x' }), matTrim);
        sidePanel.position.set(mastX + 0.112 * S, 0.38 * S, mastZ);
        const statusRing = makeMesh('cuspidor_status_ring', makeLatheProfile([[0.018 * S, 0], [0.024 * S, 0], [0.024 * S, 0.010 * S], [0.018 * S, 0.010 * S]], 12), matStatus);
        statusRing.position.set(mastX, 0.762 * S, mastZ - 0.06 * S);
        animGroup.add(utilityCol, sidePanel, statusRing);

        const bowlGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0], [0.115 * S, 0.05 * S], [0.135 * S, 0.11 * S],
            [0.122 * S, 0.115 * S], [0.095 * S, 0.055 * S], [0.045 * S, 0.022 * S], [0, 0.022 * S]
        ], 16);
        const bowl = markNamedPart(makeMesh('cuspidor_ceramic_bowl', bowlGeo, matCeramic));
        bowl.position.set(mastX, 0.74 * S, mastZ + 0.06 * S);
        const drain = makeMesh('cuspidor_drain_cap', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.026 * S, 0.010 * S], [0, 0.010 * S]], 10), matMetal);
        drain.position.set(mastX, 0.76 * S, mastZ + 0.06 * S);
        const faucet = makeMesh('cuspidor_rinse_faucet', makeTaperedTube([
            [mastX + 0.06 * S, 0.75 * S, mastZ - 0.04 * S],
            [mastX + 0.06 * S, 0.89 * S, mastZ - 0.03 * S],
            [mastX + 0.03 * S, 0.90 * S, mastZ + 0.03 * S],
            [mastX + 0.02 * S, 0.85 * S, mastZ + 0.05 * S]
        ], 0.008 * S, 12, 8), matMetal);
        const cupHolder = makeMesh('cuspidor_cup_platform', makeRoundedBox(0.08 * S, 0.018 * S, 0.08 * S, 0.006 * S, 1, 2.4), matMetal);
        cupHolder.position.set(mastX - 0.06 * S, 0.77 * S, mastZ - 0.08 * S);
        const rinseCup = makeMesh('cuspidor_rinse_cup', makeLatheProfile([[0, 0], [0.022 * S, 0], [0.028 * S, 0.072 * S], [0.025 * S, 0.072 * S], [0.019 * S, 0.006 * S], [0, 0.006 * S]], 12), matCeramic);
        rinseCup.position.set(mastX - 0.06 * S, 0.778 * S, mastZ - 0.08 * S);
        const suctionHose = makeMesh('assistant_suction_hose', makeTaperedTube([
            [mastX - 0.04 * S, 0.68 * S, mastZ + 0.14 * S],
            [mastX - 0.02 * S, 0.44 * S, mastZ + 0.22 * S],
            [mastX + 0.06 * S, 0.48 * S, mastZ + 0.16 * S],
            [mastX + 0.06 * S, 0.68 * S, mastZ + 0.14 * S]
        ], 0.010 * S, 12, 6), matTrim);
        animGroup.add(bowl, drain, faucet, cupHolder, rinseCup, suctionHose);
        bowlGeo.dispose();
    } else {
        const slimPedestal = markNamedPart(makeMesh('lamp_slim_pedestal', makeLatheProfile([
            [0, 0], [0.095 * S, 0], [0.085 * S, 0.06 * S], [0.048 * S, 0.12 * S], [0.042 * S, 0.62 * S], [0, 0.62 * S]
        ], 14), matShell));
        slimPedestal.position.set(mastX, 0, mastZ);
        animGroup.add(slimPedestal);
    }

    // Overhead Surgical Lamp Mast & Articulated Boom
    const lampMast = markNamedPart(makeMesh('lamp_vertical_mast', makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.024 * S, 0.96 * S], [0, 0.96 * S]
    ], 12), matMetal));
    lampMast.position.set(mastX, 0.60 * S, mastZ - 0.06 * S);
    animGroup.add(lampMast);

    const lampArmPivot = markNamedPart(mountPivotAtLocal('lamp_arm_pivot', animGroup, [mastX, L.mastH, mastZ - 0.06 * S], {
        role: 'lamp_boom_yaw', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-60, 60] }, defaultOpenRatio: 0.0
    }));
    const lampOff = makeOffsetGroup(lampArmPivot, 'lamp_boom_offset', { rot: [0, -0.10 + reclineAmount * 0.12, 0] });

    const jointKnuckle = makeMesh('lamp_knuckle_joint', makeRoundedBox(0.072 * S, 0.072 * S, 0.072 * S, 0.022 * S, 2, 2.3), matShell);
    lampOff.add(jointKnuckle);
    makeStrutBetween('lamp_boom_arm_1', [0, 0, 0], [-mastX * 0.55, 0.18 * S, 0.12 * S], 0.017 * S, matMetal, { parent: lampOff, embed: 0.015 * S });
    makeStrutBetween('lamp_boom_arm_2', [-mastX * 0.55, 0.18 * S, 0.12 * S], [-mastX, 0.06 * S, 0.24 * S], 0.016 * S, matMetal, { parent: lampOff, embed: 0.015 * S });

    const headX = -mastX, headY = 0.04 * S, headZ = 0.24 * S;
    const lampHead = markNamedPart(makeMesh('surgical_lamp_head', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.078 * S, 0.22 * S, 0.028 * S, 2, 2.3)), matShell));
    lampHead.position.set(headX, headY, headZ);
    lampHead.rotation.x = 0.26;
    const lampEmitter = makeMesh('surgical_lamp_led', makeRoundedBox(0.21 * S, 0.018 * S, 0.14 * S, 0.008 * S, 1, 2.4), matGlow, false);
    lampEmitter.position.set(headX, headY - 0.032 * S, headZ + 0.008 * S);
    lampEmitter.rotation.x = 0.26;
    const lampLens = makeMesh('surgical_lamp_lens', makeRoundedBox(0.225 * S, 0.012 * S, 0.155 * S, 0.006 * S, 1, 2.5), matGlass, false);
    lampLens.position.set(headX, headY - 0.044 * S, headZ + 0.012 * S);
    lampLens.rotation.x = 0.26;
    lampOff.add(lampHead, lampEmitter, lampLens);

    for (const sgn of [-1, 1]) {
        const handle = makeMesh(`lamp_handle_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
            [headX + sgn * 0.13 * S, headY - 0.01 * S, headZ + 0.02 * S],
            [headX + sgn * 0.165 * S, headY - 0.04 * S, headZ + 0.06 * S],
            [headX + sgn * 0.155 * S, headY - 0.08 * S, headZ + 0.09 * S]
        ], 0.009 * S, 10, 6), matTrim);
        lampOff.add(handle);
    }

    // 7. Standard Sockets & Colliders
    addSocket('seat_point', animGroup, [0, L.seatY, 0.05 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'pickup'] });
    addSocket('tabletop_center', trayOff, [trayRelX, trayRelY + L.trayH * 0.5, trayRelZ + 0.02 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('interior_socket', drawerOff, [0, 0.005 * S, -0.02 * S], [0, 0, 0], { accepts: ['tool', 'pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_dental_chair_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_dental_chair_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    addAutoCollider(trayOff, { name: 'col_dental_chair_tray', type: 'box', parentNode: trayOff, layer: 'prop' });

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