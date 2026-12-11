// Asset: reclining_dental_chair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Clinical Lab Pro + Vinyl Chibi G2
export const meta = {
    id: 'reclining_dental_chair',
    name: 'Reclining Dental Chair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['seating', 'reclining_mechanism', 'medical_station', 'articulated_lamp'],
    sceneTags: ['dental', 'chair', 'clinic', 'hospital', 'medical', 'reclining', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinic_mint', options: ['clinic_mint', 'arctic_blue', 'coral_care'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        chairWidth: { type: 'number', group: 'proportion', default: 0.64, min: 0.54, max: 0.76, step: 0.04 },
        reclineAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.15 },
        hasDeliveryUnit: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinic Mint Suite',
            values: { colorway: 'clinic_mint', accentColor: '', chairWidth: 0.64, reclineAmount: 0.25, hasDeliveryUnit: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Exam Chair',
            values: { colorway: 'arctic_blue', accentColor: '', chairWidth: 0.54, reclineAmount: 0.0, hasDeliveryUnit: false, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Reclined Care Suite',
            values: { colorway: 'coral_care', accentColor: '', chairWidth: 0.76, reclineAmount: 0.85, hasDeliveryUnit: true, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Operating Lamp Active',
            values: { colorway: 'arctic_blue', accentColor: '#00E5FF', chairWidth: 0.68, reclineAmount: 0.55, hasDeliveryUnit: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Standalone Coral Chair',
            values: { colorway: 'coral_care', accentColor: '#FF9E2C', chairWidth: 0.60, reclineAmount: 0.40, hasDeliveryUnit: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['medical_instrument_cart', 'dentist_rolling_stool', 'xray_wall_viewer', 'sterilization_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinic_mint', 'arctic_blue', 'coral_care'], 'clinic_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const chairWidth = clamp(options.chairWidth, 0.54, 0.76, 0.64);
    const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.25);
    const hasDeliveryUnit = options.hasDeliveryUnit !== undefined ? Boolean(options.hasDeliveryUnit) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, chairWidth, reclineAmount, hasDeliveryUnit, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinic_mint: { upholstery: '#4AA89B', shell: '#F2F5F8', trim: '#2E3A46', chrome: '#C8D3DE', accent: '#00E5FF', lamp: '#E8FAFF' },
        arctic_blue: { upholstery: '#3E7CB8', shell: '#EEF3F9', trim: '#293340', chrome: '#C2CDD8', accent: '#38D9FF', lamp: '#EEF8FF' },
        coral_care: { upholstery: '#D4685E', shell: '#F7F3EE', trim: '#38343A', chrome: '#CFD6DC', accent: '#FF9E2C', lamp: '#FFF5E0' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinic_mint;
    const glowHex = resolveHex(accentColor, pal.accent);
    const lampHex = resolveHex(accentColor, pal.lamp);

    const L = strictLayout({
        S,
        seatW: chairWidth * S,
        seatD: 0.50 * S,
        seatShellH: 0.085 * S,
        seatCushionH: 0.095 * S,
        seatBaseY: 0.34 * S,
        seatTopY: 0.495 * S,
        baseW: 0.64 * S,
        baseD: 0.92 * S,
        baseH: 0.055 * S,
        colW: 0.26 * S,
        colD: 0.32 * S,
        backH: 0.66 * S,
        backW: chairWidth * 0.90 * S,
        backThick: 0.095 * S,
        headH: 0.17 * S,
        headW: chairWidth * 0.46 * S,
        legL: 0.44 * S,
        legW: chairWidth * 0.84 * S,
        legThick: 0.085 * S,
        hingeY: 0.415 * S,
        backHingeZ: -0.22 * S,
        legHingeZ: 0.23 * S,
        reclineRad: THREE.MathUtils.degToRad(8 + reclineAmount * 58),
        legLiftRad: THREE.MathUtils.degToRad(14 + reclineAmount * 58),
        unitX: chairWidth * 0.5 * S + 0.24 * S,
        unitZ: -0.06 * S,
        unitW: 0.28 * S,
        unitH: 0.62 * S,
        unitD: 0.42 * S,
        trayStroke: 0.14 * S
    });

    const smoothG2 = roleProfile.smoothness || 2.45;
    const matUpholstery = makeMat('mat_dental_upholstery', 'primary_surface', {
        color: pal.upholstery, roughness: 0.72, metalness: 0.02, microKind: 'leather'
    });
    const matShell = makeMat('mat_dental_shell', 'secondary_trim', {
        color: pal.shell, roughness: 0.36, metalness: 0.04, surfaceFinish: 'satin'
    });
    const matDarkMetal = makeMat('mat_dental_frame', 'metal_hardware', {
        color: pal.trim, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matChrome = makeMat('mat_dental_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_dental_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_dental_glass', 'glass_clear', {
        color: '#CFEAF5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.58, depthWrite: false
    });
    const matStatusGlow = makeMat('mat_dental_status_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });
    const matLampGlow = makeMat('mat_dental_lamp_glow', 'emissive_core', {
        color: lampHex, roughness: 0.10, metalness: 0.04,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.75 : 0.30,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.30, nightEmissive: lampHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const uiDecalMat = makeCanvasDecal('mat_dental_ui_screen', (ctx, w, h) => {
        ctx.fillStyle = '#12202B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#38D9FF';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#38D9FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CLINIC PRO-9', 30, 62, w - 60);
        ctx.fillStyle = '#E6F7FF';
        ctx.font = 'bold 58px monospace';
        ctx.fillText('32,000 RPM', 30, 152, w - 60);
        ctx.fillStyle = '#4AA89B';
        for (let i = 0; i < 4; i++) {
            ctx.fillRect(30 + i * 116, 195, 96, 62);
            ctx.fillStyle = '#FFFFFF';
            ctx.font = 'bold 26px sans-serif';
            ctx.fillText(`P${i + 1}`, 62 + i * 116, 236, 64);
            ctx.fillStyle = i === 1 ? '#FF9E2C' : '#2C4959';
        }
        ctx.fillStyle = '#7ED6DF';
        ctx.font = '24px sans-serif';
        ctx.fillText('LED: ON   WATER: 37C', 30, 305, w - 60);
    }, {
        width: 512, height: 340, transparent: false, roughness: 0.16, metalness: 0.04,
        dayEmissive: '#1D4457', dayEmissiveIntensity: 0.35,
        nightEmissive: '#38D9FF', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinic_mint;
        const g = rHex(applied.accentColor, p.accent);
        const lHex = rHex(applied.accentColor, p.lamp);
        if (matByName.mat_dental_upholstery) matByName.mat_dental_upholstery.color.set(p.upholstery);
        if (matByName.mat_dental_shell) matByName.mat_dental_shell.color.set(p.shell);
        if (matByName.mat_dental_frame) matByName.mat_dental_frame.color.set(p.trim);
        if (matByName.mat_dental_chrome) matByName.mat_dental_chrome.color.set(p.chrome);
        if (matByName.mat_dental_status_glow) {
            matByName.mat_dental_status_glow.color.set(g);
            setDayEmissive(matByName.mat_dental_status_glow, g, 0.35);
            setNightEmissive(matByName.mat_dental_status_glow, g, 1.40);
        }
        if (matByName.mat_dental_lamp_glow) {
            matByName.mat_dental_lamp_glow.color.set(lHex);
            setDayEmissive(matByName.mat_dental_lamp_glow, lHex, 0.30);
            setNightEmissive(matByName.mat_dental_lamp_glow, lHex, 1.75);
        }
    });

    // 1. Cast Floor Base Plate, Rear Junction Box & Foot Pedal
    const basePlate = markNamedPart(makeMesh('chair_floor_base', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, smoothG2)), matDarkMetal));
    basePlate.position.set(0, L.baseH * 0.5, -0.06 * S);
    const baseTrim = makeMesh('chair_base_trim', makeRoundedBox(L.baseW - 0.06 * S, 0.024 * S, L.baseD - 0.08 * S, 0.012 * S, 2, smoothG2), matShell);
    baseTrim.position.set(0, L.baseH + 0.008 * S, -0.06 * S);
    const rearJunction = markNamedPart(makeMesh('chair_rear_junction_box', makeRecessedPanel(0.28 * S, 0.14 * S, 0.16 * S, 0.022 * S, 0.025 * S, 0.008 * S, { upAxis: '-z' }), matShell));
    rearJunction.position.set(0, L.baseH + 0.065 * S, -L.baseD * 0.5 + 0.02 * S);
    const powerLed = makeMesh('chair_power_led', new THREE.SphereGeometry(0.012 * S, 8, 6), matStatusGlow, false);
    powerLed.position.set(0.08 * S, L.baseH + 0.095 * S, -L.baseD * 0.5 - 0.056 * S);
    animGroup.add(basePlate, baseTrim, rearJunction, powerLed);

    // Foot control pedal (offset to rear-right for asymmetric clinical realism)
    const pedalX = -L.baseW * 0.5 - 0.14 * S;
    const pedalZ = -0.18 * S;
    const pedalGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.098 * S, 0.028 * S], [0.078 * S, 0.044 * S], [0, 0.044 * S]], 16);
    const footPedal = markNamedPart(makeMesh('chair_foot_pedal', pedalGeo, matDarkMetal));
    footPedal.position.set(pedalX, 0, pedalZ);
    const pedalTop = makeMesh('chair_pedal_pad', makeRoundedBox(0.11 * S, 0.014 * S, 0.11 * S, 0.006 * S, 1, 2.5), matRubber);
    pedalTop.position.set(pedalX, 0.046 * S, pedalZ);
    const pedalBtnL = makeMesh('chair_pedal_btn_l', new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.016 * S, 8), matChrome);
    pedalBtnL.position.set(pedalX + 0.028 * S, 0.056 * S, pedalZ + 0.018 * S);
    const pedalBtnR = makeMesh('chair_pedal_btn_r', new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.016 * S, 8), matChrome);
    pedalBtnR.position.set(pedalX - 0.028 * S, 0.056 * S, pedalZ + 0.018 * S);
    const pedalCable = makeMesh('chair_pedal_cable', makeTaperedTube([
        [pedalX + 0.07 * S, 0.016 * S, pedalZ - 0.02 * S],
        [pedalX + 0.15 * S, 0.014 * S, pedalZ - 0.10 * S],
        [-0.12 * S, 0.04 * S, -L.baseD * 0.5 + 0.02 * S]
    ], 0.009 * S, 14, 8), matRubber);
    animGroup.add(footPedal, pedalTop, pedalBtnL, pedalBtnR, pedalCable);
    pedalGeo.dispose();

    // 2. Electro-Hydraulic Pantograph Lift Column & Piston
    const colMesh = markNamedPart(makeMesh('chair_lift_column', makeRoundedBox(L.colW, 0.28 * S, L.colD, 0.024 * S, 2, smoothG2, 0.88), matShell));
    colMesh.position.set(0, L.baseH + 0.145 * S, -0.14 * S);
    const rearLouver = makeMesh('chair_column_rear_louver', makeRecessedPanel(L.colW * 0.72, 0.16 * S, 0.03 * S, 0.016 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }), matDarkMetal);
    rearLouver.position.set(0, L.baseH + 0.15 * S, -0.14 * S - L.colD * 0.5 + 0.004 * S);
    const liftArm = markNamedPart(makeMesh('chair_pantograph_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.36 * S, 0.018 * S, 2, smoothG2)), matDarkMetal));
    liftArm.position.set(0, L.seatBaseY - 0.045 * S, -0.04 * S);
    liftArm.rotation.x = -0.28;
    animGroup.add(colMesh, rearLouver, liftArm);

    // Hydraulic lift cylinder + chrome ram
    makeStrutBetween('chair_hydraulic_barrel', [0, L.baseH + 0.04 * S, 0.14 * S], [0, L.seatBaseY - 0.08 * S, 0.03 * S], 0.032 * S, matDarkMetal, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('chair_hydraulic_ram', [0, L.seatBaseY - 0.09 * S, 0.03 * S], [0, L.seatBaseY + 0.02 * S, -0.02 * S], 0.018 * S, matChrome, { parent: animGroup, embed: 0.02 * S });

    // 3. Seat Carriage, Contoured Cushion & Armrests
    const seatShell = markNamedPart(makeMesh('chair_seat_shell', makeRoundedBox(L.seatW * 0.94, L.seatShellH, L.seatD * 0.96, 0.024 * S, 2, smoothG2, 1.06), matShell));
    seatShell.position.set(0, L.seatBaseY + L.seatShellH * 0.5, 0.01 * S);
    const seatCushion = markNamedPart(makeMesh('chair_seat_cushion', makeRoundedBox(L.seatW, L.seatCushionH, L.seatD, 0.044 * S, 3, 2.2), matUpholstery));
    seatCushion.position.set(0, L.seatBaseY + L.seatShellH + L.seatCushionH * 0.42, 0.015 * S);
    animGroup.add(seatShell, seatCushion);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const ax = sgn * (L.seatW * 0.5 + 0.055 * S);
        const bolster = makeMesh(`chair_seat_bolster_${tag}`, makeRoundedBox(0.068 * S, 0.045 * S, L.seatD * 0.84, 0.022 * S, 2, 2.2), matUpholstery);
        bolster.position.set(sgn * (L.seatW * 0.5 - 0.032 * S), L.seatTopY - 0.012 * S, 0.01 * S);
        const armPad = markNamedPart(makeMesh(`chair_armrest_${tag}`, makeRoundedBox(0.088 * S, 0.048 * S, 0.36 * S, 0.020 * S, 2, 2.3), matUpholstery));
        armPad.position.set(ax, L.seatTopY + 0.145 * S, 0.02 * S);
        const armShell = makeMesh(`chair_armrest_shell_${tag}`, makeRoundedBox(0.076 * S, 0.026 * S, 0.34 * S, 0.010 * S, 2, smoothG2), matShell);
        armShell.position.set(ax, L.seatTopY + 0.118 * S, 0.02 * S);
        makeStrutBetween(`chair_arm_post_${tag}`, [sgn * (L.seatW * 0.42), L.seatBaseY + 0.04 * S, -0.08 * S], [ax, L.seatTopY + 0.118 * S, -0.06 * S], 0.017 * S, matChrome, { parent: animGroup, embed: 0.018 * S });
        animGroup.add(bolster, armPad, armShell);
    }

    // 4. Articulated Reclining Backrest & Dual-Articulating Headrest
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.hingeY, L.backHingeZ], {
        role: 'recline_backrest', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-72, 10] }, defaultOpenRatio: reclineAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-L.reclineRad, 0, 0] });

    const hingeKnuckleGeo = new THREE.CylinderGeometry(0.032 * S, 0.032 * S, L.seatW * 0.62, 12);
    hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
    const hingeKnuckle = makeMesh('chair_backrest_hinge_knuckle', hingeKnuckleGeo, matDarkMetal);
    backrestOff.add(hingeKnuckle);

    const backShell = markNamedPart(makeMesh('chair_backrest_shell', makeRoundedBox(L.backW * 0.90, L.backH, 0.052 * S, 0.022 * S, 2, smoothG2, 0.78), matShell));
    backShell.position.set(0, L.backH * 0.5 + 0.02 * S, -0.038 * S);
    const backSpine = makeMesh('chair_backrest_spine', makeRoundedBox(0.11 * S, L.backH * 0.76, 0.036 * S, 0.014 * S, 2, smoothG2, 0.85), matDarkMetal);
    backSpine.position.set(0, L.backH * 0.48 + 0.02 * S, -0.066 * S);
    const backRearPanel = makeMesh('chair_backrest_rear_panel', makeRecessedPanel(L.backW * 0.48, L.backH * 0.34, 0.022 * S, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }), matShell);
    backRearPanel.position.set(0, L.backH * 0.48, -0.080 * S);
    const backCushion = markNamedPart(makeMesh('chair_backrest_cushion', makeRoundedBox(L.backW, L.backH * 0.96, L.backThick, 0.042 * S, 3, 2.2, 0.76), matUpholstery));
    backCushion.position.set(0, L.backH * 0.5 + 0.02 * S, 0.018 * S);
    const lumbarPad = makeMesh('chair_lumbar_bolster', makeRoundedBox(L.backW * 0.88, 0.14 * S, 0.055 * S, 0.026 * S, 2, 2.2), matUpholstery);
    lumbarPad.position.set(0, 0.15 * S, 0.052 * S);
    backrestOff.add(backShell, backSpine, backRearPanel, backCushion, lumbarPad);

    // Headrest telescoping bar & sculpted cradle cushion
    const headStem = makeMesh('chair_headrest_stem', makeRoundedBox(0.048 * S, 0.16 * S, 0.018 * S, 0.006 * S, 1, 2.5), matChrome);
    headStem.position.set(0, L.backH + 0.075 * S, -0.018 * S);
    const headPivot = markNamedPart(mountPivotAtLocal('headrest_pivot', backrestOff, [0, L.backH + 0.15 * S, -0.01 * S], {
        role: 'headrest_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 35] }
    }));
    const headOff = makeOffsetGroup(headPivot, 'headrest_tilt_offset', { rot: [0.16, 0, 0] });
    const headShell = makeMesh('chair_headrest_shell', makeRoundedBox(L.headW * 0.92, L.headH * 0.90, 0.042 * S, 0.018 * S, 2, smoothG2), matShell);
    headShell.position.set(0, L.headH * 0.42, -0.015 * S);
    const headCushion = markNamedPart(makeMesh('chair_headrest_cushion', makeRoundedBox(L.headW, L.headH, 0.088 * S, 0.036 * S, 3, 2.2), matUpholstery));
    headCushion.position.set(0, L.headH * 0.44, 0.028 * S);
    headOff.add(headShell, headCushion);

    // 5. Articulated Synchronized Legrest & Vinyl Toe-Guard
    const legrestPivot = markNamedPart(mountPivotAtLocal('legrest_pivot', animGroup, [0, L.hingeY - 0.01 * S, L.legHingeZ], {
        role: 'recline_legrest', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-75, 10] }, defaultOpenRatio: reclineAmount
    }));
    const legrestOff = makeOffsetGroup(legrestPivot, 'legrest_lift_offset', { rot: [-L.legLiftRad, 0, 0] });
    const legShell = makeMesh('chair_legrest_shell', makeRoundedBox(L.legW * 0.90, L.legL, 0.044 * S, 0.018 * S, 2, smoothG2, 0.88), matShell);
    legShell.position.set(0, -L.legL * 0.5, -0.026 * S);
    const legCushion = markNamedPart(makeMesh('chair_legrest_cushion', makeRoundedBox(L.legW, L.legL * 0.96, L.legThick, 0.036 * S, 3, 2.2, 0.90), matUpholstery));
    legCushion.position.set(0, -L.legL * 0.5, 0.022 * S);
    const toeGuard = makeMesh('chair_toe_guard', makeRoundedBox(L.legW * 0.86, 0.14 * S, 0.018 * S, 0.008 * S, 1, 2.5), matGlass, false);
    toeGuard.position.set(0, -L.legL + 0.085 * S, 0.068 * S);
    legrestOff.add(legShell, legCushion, toeGuard);

    // 6. Side Delivery Unit, Cuspidor, Articulated Instrument Tray & Overhead Operating Lamp
    let trayTopSocketHost = animGroup;
    let trayTopSocketPos = [L.seatW * 0.5 + 0.055 * S, L.seatTopY + 0.17 * S, 0.02 * S];
    let interiorSocketHost = animGroup;
    let interiorSocketPos = [0, L.seatBaseY + 0.05 * S, 0];

    if (hasDeliveryUnit) {
        const unitGroup = makeOffsetGroup(animGroup, 'dental_delivery_unit', { pos: [0, 0, 0] });
        const bridgeArm = makeMesh('unit_bridge_arm', makeRoundedBox(L.unitX - 0.04 * S, 0.10 * S, 0.16 * S, 0.020 * S, 2, smoothG2), matShell);
        bridgeArm.position.set(L.unitX * 0.5, L.seatBaseY - 0.02 * S, L.unitZ);
        const unitBody = markNamedPart(makeMesh('unit_water_column', makeRoundedBox(L.unitW, L.unitH, L.unitD, 0.028 * S, 2, smoothG2), matShell));
        unitBody.position.set(L.unitX, L.seatBaseY - 0.06 * S + L.unitH * 0.5, L.unitZ);
        const unitCupBay = makeMesh('unit_cup_recess', makeRecessedPanel(0.14 * S, 0.18 * S, 0.06 * S, 0.018 * S, 0.042 * S, 0.006 * S, { upAxis: '+z' }), matDarkMetal);
        unitCupBay.position.set(L.unitX, L.seatBaseY + 0.36 * S, L.unitZ + L.unitD * 0.5 - 0.02 * S);
        const cupGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.030 * S, 0.075 * S], [0.026 * S, 0.075 * S], [0.019 * S, 0.008 * S], [0, 0.008 * S]], 12);
        const paperCup = makeMesh('unit_rinse_cup', cupGeo, matShell);
        paperCup.position.set(L.unitX, L.seatBaseY + 0.285 * S, L.unitZ + L.unitD * 0.5 - 0.015 * S);
        cupGeo.dispose();

        // Ceramic/Glass Cuspidor Spittoon Bowl
        const bowlGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.095 * S, 0.055 * S], [0.115 * S, 0.115 * S], [0.104 * S, 0.115 * S], [0.084 * S, 0.058 * S], [0.028 * S, 0.016 * S], [0, 0.016 * S]], 18);
        const cuspidorBowl = markNamedPart(makeMesh('unit_cuspidor_bowl', bowlGeo, matGlass, false));
        cuspidorBowl.position.set(L.unitX - 0.02 * S, L.seatBaseY + L.unitH - 0.065 * S, L.unitZ + 0.05 * S);
        const bowlRing = makeMesh('unit_cuspidor_drain', new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.012 * S, 10), matChrome);
        bowlRing.position.set(L.unitX - 0.02 * S, L.seatBaseY + L.unitH - 0.046 * S, L.unitZ + 0.05 * S);
        const faucetSpout = makeMesh('unit_faucet_spout', makeTaperedTube([
            [L.unitX + 0.06 * S, L.seatBaseY + L.unitH - 0.06 * S, L.unitZ - 0.04 * S],
            [L.unitX + 0.06 * S, L.seatBaseY + L.unitH + 0.09 * S, L.unitZ - 0.03 * S],
            [L.unitX + 0.02 * S, L.seatBaseY + L.unitH + 0.07 * S, L.unitZ + 0.04 * S]
        ], 0.008 * S, 12, 8), matChrome);
        unitGroup.add(bridgeArm, unitBody, unitCupBay, paperCup, cuspidorBowl, bowlRing, faucetSpout);
        bowlGeo.dispose();

        // Articulated Instrument Delivery Tray Arm + Prismatic Sterile Drawer + 512px Telemetry UI
        const trayPivot = markNamedPart(mountPivotAtLocal('tray_arm_pivot', unitGroup, [L.unitX, L.seatBaseY + 0.42 * S, L.unitZ + L.unitD * 0.42], {
            role: 'instrument_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-65, 45] }
        }));
        const trayArmOff = makeOffsetGroup(trayPivot, 'tray_arm_offset', { rot: [0, -0.35, 0] });
        makeStrutBetween('tray_arm_link_1', [0, 0, 0], [0.06 * S, 0.06 * S, 0.34 * S], 0.018 * S, matShell, { parent: trayArmOff, embed: 0.015 * S });
        makeStrutBetween('tray_arm_link_2', [0.06 * S, 0.06 * S, 0.34 * S], [-0.14 * S, 0.08 * S, 0.56 * S], 0.016 * S, matChrome, { parent: trayArmOff, embed: 0.015 * S });

        const trayX = -0.14 * S, trayY = 0.11 * S, trayZ = 0.58 * S;
        const trayBody = markNamedPart(makeMesh('delivery_instrument_tray', makeRecessedPanel(0.36 * S, 0.065 * S, 0.26 * S, 0.022 * S, 0.022 * S, 0.008 * S, { upAxis: '+y' }), matShell));
        trayBody.position.set(trayX, trayY, trayZ);
        const trayPad = makeMesh('delivery_tray_mat', makeRoundedBox(0.28 * S, 0.008 * S, 0.18 * S, 0.003 * S, 1, 2.5), matChrome);
        trayPad.position.set(trayX, trayY + 0.014 * S, trayZ);
        const uiBezel = markNamedPart(makeMesh('delivery_ui_bezel', makeRoundedBox(0.15 * S, 0.105 * S, 0.018 * S, 0.006 * S, 1, 2.5), matDarkMetal));
        uiBezel.position.set(trayX + 0.08 * S, trayY + 0.068 * S, trayZ - 0.11 * S);
        uiBezel.rotation.x = -0.32;
        mountSurfaceDecal('delivery_ui_screen_decal', uiBezel, uiDecalMat, [0.132 * S, 0.088 * S], { face: '+z', surfaceOffset: 0.0045 });
        trayArmOff.add(trayBody, trayPad, uiBezel);

        // 3 Dental Handpieces + Coiled Hoses
        const hpGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.012 * S, 0.09 * S], [0.007 * S, 0.14 * S], [0, 0.14 * S]], 10);
        for (let i = 0; i < 3; i++) {
            const hx = trayX - 0.10 * S + i * 0.065 * S;
            const holder = makeMesh(`handpiece_holder_${i + 1}`, makeRoundedBox(0.036 * S, 0.042 * S, 0.046 * S, 0.008 * S, 1, 2.4), matDarkMetal);
            holder.position.set(hx, trayY - 0.012 * S, trayZ + 0.145 * S);
            const hp = makeMesh(`dental_handpiece_${i + 1}`, hpGeo, matChrome);
            hp.position.set(hx, trayY + 0.01 * S, trayZ + 0.155 * S);
            hp.rotation.x = 0.42;
            const hose = makeMesh(`dental_hose_${i + 1}`, makeTaperedTube([
                [hx, trayY - 0.025 * S, trayZ + 0.14 * S],
                [hx + 0.01 * S, trayY - 0.24 * S, trayZ + 0.06 * S],
                [trayX + 0.04 * S, trayY - 0.05 * S, trayZ - 0.06 * S]
            ], 0.007 * S, 12, 6), matRubber);
            trayArmOff.add(holder, hp, hose);
        }
        hpGeo.dispose();

        // Sliding sterile drawer under instrument tray (prismatic_slide)
        const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', trayArmOff, [trayX, trayY - 0.055 * S, trayZ + 0.02 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: 0.0
        }));
        const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, 0] });
        const drawerBox = makeMesh('delivery_sterile_drawer', makeRecessedPanel(0.24 * S, 0.042 * S, 0.18 * S, 0.012 * S, 0.032 * S, 0.004 * S, { upAxis: '+y' }), matShell);
        const drawerPull = makeMesh('delivery_drawer_pull', makeRoundedBox(0.075 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matChrome);
        drawerPull.position.set(0, 0, 0.096 * S);
        drawerOff.add(drawerBox, drawerPull);

        trayTopSocketHost = trayArmOff;
        trayTopSocketPos = [trayX, trayY + 0.022 * S, trayZ];
        interiorSocketHost = drawerOff;
        interiorSocketPos = [0, 0.006 * S, 0];

        // Overhead Dental Operating Lamp Post & Articulated Arm
        const postBaseY = L.seatBaseY + L.unitH - 0.08 * S;
        const postTopY = 1.62 * S;
        makeStrutBetween('lamp_vertical_post', [L.unitX + 0.04 * S, postBaseY, L.unitZ - 0.14 * S], [L.unitX + 0.04 * S, postTopY, L.unitZ - 0.14 * S], 0.020 * S, matChrome, { parent: unitGroup, embed: 0.02 * S });

        const lampArmPivot = markNamedPart(mountPivotAtLocal('lamp_arm_pivot', unitGroup, [L.unitX + 0.04 * S, postTopY, L.unitZ - 0.14 * S], {
            role: 'lamp_arm_yaw', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-85, 85] }
        }));
        const lampArmOff = makeOffsetGroup(lampArmPivot, 'lamp_arm_offset', { rot: [0, 0, 0] });
        const elbowPos = [-L.unitX * 0.42, 0.16 * S, 0.18 * S];
        const wristPos = [-L.unitX - 0.04 * S, -0.06 * S, 0.36 * S];
        makeStrutBetween('lamp_arm_upper', [0, 0, 0], elbowPos, 0.016 * S, matShell, { parent: lampArmOff, embed: 0.015 * S });
        makeStrutBetween('lamp_arm_fore', elbowPos, wristPos, 0.014 * S, matChrome, { parent: lampArmOff, embed: 0.015 * S });
        const elbowJoint = makeMesh('lamp_elbow_knuckle', new THREE.SphereGeometry(0.026 * S, 10, 8), matDarkMetal);
        elbowJoint.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
        lampArmOff.add(elbowJoint);

        const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', lampArmOff, wristPos, {
            role: 'lamp_head_aim', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'], limitsDeg: { x: [-40, 40], y: [-60, 60] }
        }));
        const lampHeadOff = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [0.36, 0, 0] });
        const lampHousing = markNamedPart(makeMesh('operating_lamp_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.085 * S, 0.22 * S, 0.028 * S, 2, smoothG2, 0.85)), matShell));
        lampHousing.position.set(0, -0.045 * S, 0);
        const lampTopVent = makeMesh('operating_lamp_top_vent', makeRecessedPanel(0.18 * S, 0.018 * S, 0.11 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }), matDarkMetal);
        lampTopVent.position.set(0, -0.002 * S, 0);
        const lampLens = markNamedPart(makeMesh('operating_lamp_led_lens', makeRoundedBox(0.24 * S, 0.018 * S, 0.14 * S, 0.008 * S, 2, 2.4), matLampGlow, false));
        lampLens.position.set(0, -0.086 * S, 0.004 * S);
        lampHeadOff.add(lampHousing, lampTopVent, lampLens);
        for (const sgn of [-1, 1]) {
            const handle = makeMesh(`lamp_handle_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
                [sgn * 0.15 * S, -0.05 * S, 0.04 * S],
                [sgn * 0.19 * S, -0.10 * S, 0.06 * S],
                [sgn * 0.16 * S, -0.13 * S, -0.02 * S]
            ], 0.009 * S, 10, 6), matChrome);
            lampHeadOff.add(handle);
        }

        addAutoCollider(unitGroup, { name: 'col_delivery_unit', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('seat_point', animGroup, [0, L.seatTopY, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small', 'vfx_status'] });
    addSocket('tabletop_center', trayTopSocketHost, trayTopSocketPos, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', interiorSocketHost, interiorSocketPos, [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider([basePlate, colMesh, seatCushion, backCushion], { name: 'col_dental_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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