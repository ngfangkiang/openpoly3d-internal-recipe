// Asset: hospital_dental_chair | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical dental treatment unit with reclining backrest, sliding supply drawer, articulated tray & LED lamp.
// Rig: hinge_mechanism | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'hospital_dental_chair',
    name: 'Hospital Dental Chair',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_seating', 'reclining_backrest', 'openable_drawer', 'instrument_tray'],
    sceneTags: ['hospital', 'clinic', 'dental', 'chair', 'medical', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_mint', options: ['clinical_mint', 'arctic_blue', 'sterile_pearl'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        seatWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.50, max: 0.66, step: 0.04 },
        hasOverheadLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Mint Unit', values: { colorway: 'clinical_mint', accentColor: '', seatWidth: 0.56, hasOverheadLamp: true, openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Exam Chair', values: { colorway: 'sterile_pearl', accentColor: '', seatWidth: 0.50, hasOverheadLamp: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide Reclined Suite', values: { colorway: 'arctic_blue', accentColor: '', seatWidth: 0.66, hasOverheadLamp: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Procedure LED', values: { colorway: 'arctic_blue', accentColor: '#00E5FF', seatWidth: 0.56, hasOverheadLamp: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Pedestal Chair', values: { colorway: 'clinical_mint', accentColor: '#2EE6A6', seatWidth: 0.62, hasOverheadLamp: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medical_instrument_cart', 'clinic_examination_bed', 'hospital_iv_monitor_stand', 'dental_xray_wall_arm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_mint', 'arctic_blue', 'sterile_pearl'], 'clinical_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const seatWidth = clamp(options.seatWidth, 0.50, 0.66, 0.56);
    const hasOverheadLamp = options.hasOverheadLamp !== undefined ? Boolean(options.hasOverheadLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, seatWidth, hasOverheadLamp, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_mint: { shell: '#EEF4F7', upholstery: '#3BA89A', dark: '#363E48', chrome: '#C8D3DC', ceramic: '#F7FAFC', glow: '#00E5FF' },
        arctic_blue: { shell: '#EDF2F8', upholstery: '#2E74C8', dark: '#2E3540', chrome: '#C4D0DA', ceramic: '#F5F9FC', glow: '#38D6FF' },
        sterile_pearl: { shell: '#F4F3EE', upholstery: '#566A78', dark: '#3A3E44', chrome: '#CFD6DC', ceramic: '#FAF9F5', glow: '#4DE8B8' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        seatW: seatWidth * S,
        seatY: 0.48 * S,
        baseW: 0.60 * S,
        baseH: 0.044 * S,
        baseD: 0.94 * S,
        consoleX: (seatWidth * 0.5 + 0.25) * S,
        consoleW: 0.26 * S,
        consoleH: 0.68 * S,
        consoleD: 0.44 * S,
        drawerW: 0.20 * S,
        drawerH: 0.11 * S,
        drawerD: 0.32 * S,
        drawerStroke: 0.22 * S,
        backH: 0.62 * S,
        rPedal: 0.088 * S,
        rBowl: 0.112 * S,
        rMast: 0.020 * S,
        rCup: 0.030 * S,
        hasOverheadLamp
    });

    const matShell = makeMat('mat_dental_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.04,
        smoothness: roleProfile.smoothness, weathering: roleProfile.weatheringPreset
    });
    const matUpholstery = makeMat('mat_dental_upholstery', 'cloth_accent', {
        color: pal.upholstery, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matDark = makeMat('mat_dental_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.84, metalness: 0.06, microKind: 'rubber'
    });
    const matChrome = makeMat('mat_dental_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCeramic = makeMat('mat_dental_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.12
    });
    const matGlass = makeMat('mat_dental_glass', 'glass_clear', {
        color: '#9EDFF7', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_dental_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75, nightUseAccent: true
    });

    const matUiDecal = makeCanvasDecal('mat_dental_ui_decal', (ctx, w, h) => {
        ctx.fillStyle = '#13202C';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('DENTAL PRO', 28, 56, w - 56);
        ctx.fillStyle = '#D9F4FF';
        ctx.font = 'bold 46px monospace';
        ctx.fillText('38.2 C', 28, 128, w * 0.52);
        ctx.fillStyle = '#5FE3B6';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('LED 28K LUX', 28, 174, w - 56);
        const labels = ['P1', 'P2', 'P3', 'RINSE'];
        for (let i = 0; i < labels.length; i++) {
            const bx = 26 + i * 116;
            ctx.fillStyle = i === 0 ? glowHex : '#22384A';
            ctx.fillRect(bx, h - 78, 102, 50);
            ctx.fillStyle = i === 0 ? '#0C1822' : '#E6F5FF';
            ctx.font = 'bold 24px sans-serif';
            ctx.fillText(labels[i], bx + 14, h - 44, 78);
        }
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.05 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
    });

    const matSpecDecal = makeCanvasDecal('mat_dental_spec_decal', (ctx, w, h) => {
        ctx.fillStyle = '#26303A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9BB0C2';
        ctx.lineWidth = 5;
        ctx.strokeRect(6, 6, w - 12, h - 12);
        ctx.fillStyle = '#EBF3FA';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('MED-UNIT DC-400', 18, 44, w - 36);
        ctx.fillStyle = '#9BB0C2';
        ctx.font = '18px monospace';
        ctx.fillText('240V ~ 50Hz | IPX4', 18, 82, w - 36);
        ctx.fillStyle = '#4DE8B8';
        ctx.fillText('CERTIFIED CLINICAL', 18, 110, w - 36);
    }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dental_shell) matByName.mat_dental_shell.color.set(p.shell);
        if (matByName.mat_dental_upholstery) matByName.mat_dental_upholstery.color.set(p.upholstery);
        if (matByName.mat_dental_dark) matByName.mat_dental_dark.color.set(p.dark);
        if (matByName.mat_dental_chrome) matByName.mat_dental_chrome.color.set(p.chrome);
        if (matByName.mat_dental_ceramic) matByName.mat_dental_ceramic.color.set(p.ceramic);
        if (matByName.mat_dental_glow) {
            matByName.mat_dental_glow.color.set(g);
            setDayEmissive(matByName.mat_dental_glow, g, 0.40);
            setNightEmissive(matByName.mat_dental_glow, g, 1.75);
        }
        if (matByName.mat_dental_ui_decal) {
            setDayEmissive(matByName.mat_dental_ui_decal, g, 0.25);
            setNightEmissive(matByName.mat_dental_ui_decal, g, 1.05);
        }
    });

    // ---- 1. Floor Pedestal Base, Foot Control Pedal & Lift Column ----
    const basePlate = markNamedPart(makeMesh('dental_base_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.018 * S, 2, 2.4)), matDark));
    basePlate.position.set(0, L.baseH * 0.5, 0.04 * S);
    const baseShroud = markNamedPart(makeMesh('dental_base_shroud', makeRoundedBox(L.baseW - 0.09 * S, 0.056 * S, L.baseD - 0.16 * S, 0.022 * S, 2, 2.35), matShell));
    baseShroud.position.set(0, L.baseH + 0.022 * S, 0.02 * S);
    animGroup.add(basePlate, baseShroud);

    const pedalX = -L.baseW * 0.5 - 0.14 * S;
    const pedalZ = 0.12 * S;
    const pedalGeo = makeLatheProfile([[0, 0], [L.rPedal, 0], [L.rPedal, 0.022 * S], [L.rPedal * 0.85, 0.032 * S], [0, 0.032 * S]], 16);
    const footPedal = markNamedPart(makeMesh('dental_foot_pedal', pedalGeo, matDark));
    footPedal.position.set(pedalX, 0, pedalZ);
    const pedalChromeCap = makeMesh('dental_pedal_cap', makeRoundedBox(0.08 * S, 0.016 * S, 0.055 * S, 0.006 * S, 1, 2.4), matChrome);
    pedalChromeCap.position.set(pedalX, 0.036 * S, pedalZ);
    const pedalCable = makeMesh('dental_pedal_cable', makeTaperedTube([
        [-L.baseW * 0.42, 0.042 * S, 0.08 * S],
        [-L.baseW * 0.54, 0.018 * S, 0.10 * S],
        [pedalX + 0.05 * S, 0.016 * S, pedalZ]
    ], 0.009 * S, 10, 8), matDark);
    animGroup.add(footPedal, pedalChromeCap, pedalCable);
    pedalGeo.dispose();

    const liftColumn = markNamedPart(makeMesh('dental_lift_column', makeRoundedBox(0.28 * S, 0.34 * S, 0.34 * S, 0.024 * S, { segments: 2, smoothness: 2.35, taper: 0.86 }), matShell));
    liftColumn.position.set(0, 0.25 * S, -0.06 * S);
    animGroup.add(liftColumn);

    makeStrutBetween('dental_hydraulic_ram', [0, 0.075 * S, 0.22 * S], [0, L.seatY - 0.08 * S, 0.08 * S], [0.034 * S, 0.026 * S], matChrome, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('dental_pantograph_l', [0.09 * S, 0.09 * S, -0.02 * S], [0.09 * S, L.seatY - 0.09 * S, 0.12 * S], 0.018 * S, matDark, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('dental_pantograph_r', [-0.09 * S, 0.09 * S, -0.02 * S], [-0.09 * S, L.seatY - 0.09 * S, 0.12 * S], 0.018 * S, matDark, { parent: animGroup, embed: 0.015 * S });

    // Rear service bay on -Z face of lift column (detailed back_34 view)
    const rearPanel = markNamedPart(makeMesh('dental_rear_service_panel', makeRecessedPanel(0.21 * S, 0.23 * S, 0.024 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }), matDark));
    rearPanel.position.set(0, 0.25 * S, -0.242 * S);
    const specPlaque = makeMesh('dental_rear_spec_plaque', makeRoundedBox(0.15 * S, 0.072 * S, 0.010 * S, 0.003 * S, 1, 2.5), matChrome);
    specPlaque.position.set(0, 0.31 * S, -0.256 * S);
    animGroup.add(rearPanel, specPlaque);
    mountSurfaceDecal('decal_rear_spec', specPlaque, matSpecDecal, [0.136 * S, 0.062 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    for (let i = 0; i < 3; i++) {
        const slat = makeMesh(`dental_rear_louver_${i + 1}`, makeRoundedBox(0.15 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5), matChrome);
        slat.position.set(0, (0.21 - i * 0.028) * S, -0.250 * S);
        animGroup.add(slat);
    }

    // ---- 2. Ergonomic Seat Pan, Legrest & Armrests ----
    const seatFrame = markNamedPart(makeMesh('dental_seat_frame', makeRoundedBox(L.seatW * 0.90, 0.072 * S, 0.56 * S, 0.020 * S, 2, 2.4), matShell));
    seatFrame.position.set(0, L.seatY - 0.082 * S, 0.04 * S);
    const seatCushion = markNamedPart(makeMesh('dental_seat_cushion', makeRoundedBox(L.seatW, 0.092 * S, 0.54 * S, 0.036 * S, 3, 2.2), matUpholstery));
    seatCushion.position.set(0, L.seatY - 0.040 * S, 0.05 * S);
    animGroup.add(seatFrame, seatCushion);

    const bolsterGeo = makeLatheProfile([[0, -L.seatW * 0.46], [0.044 * S, -L.seatW * 0.46], [0.046 * S, 0], [0.044 * S, L.seatW * 0.46], [0, L.seatW * 0.46]], 14);
    const thighBolster = makeMesh('dental_thigh_bolster', bolsterGeo, matUpholstery);
    thighBolster.rotation.z = Math.PI * 0.5;
    thighBolster.position.set(0, L.seatY - 0.048 * S, 0.305 * S);
    animGroup.add(thighBolster);
    bolsterGeo.dispose();

    const legrestGroup = makeGroup('dental_legrest_group');
    legrestGroup.position.set(0, L.seatY - 0.055 * S, 0.30 * S);
    legrestGroup.rotation.x = 0.80;
    const legrestShell = markNamedPart(makeMesh('dental_legrest_shell', makeRoundedBox(L.seatW * 0.84, 0.052 * S, 0.42 * S, 0.018 * S, 2, 2.4), matShell));
    legrestShell.position.set(0, -0.026 * S, 0.20 * S);
    const legrestCushion = makeMesh('dental_legrest_cushion', makeRoundedBox(L.seatW * 0.88, 0.076 * S, 0.30 * S, 0.030 * S, 3, 2.2), matUpholstery);
    legrestCushion.position.set(0, 0.020 * S, 0.145 * S);
    const scuffGuard = makeMesh('dental_foot_scuff_guard', makeRoundedBox(L.seatW * 0.86, 0.068 * S, 0.13 * S, 0.022 * S, 2, 2.3), matDark);
    scuffGuard.position.set(0, 0.016 * S, 0.35 * S);
    legrestGroup.add(legrestShell, legrestCushion, scuffGuard);
    animGroup.add(legrestGroup);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const armX = sgn * (L.seatW * 0.5 + 0.048 * S);
        makeStrutBetween(`dental_arm_bracket_${tag}`, [sgn * (L.seatW * 0.40), L.seatY - 0.08 * S, -0.05 * S], [armX, L.seatY + 0.09 * S, -0.03 * S], 0.016 * S, matChrome, { parent: animGroup, embed: 0.015 * S });
        const armPad = markNamedPart(makeMesh(`dental_armrest_${tag}`, makeRoundedBox(0.074 * S, 0.046 * S, 0.36 * S, 0.018 * S, 2, 2.25), matUpholstery));
        armPad.position.set(armX, L.seatY + 0.105 * S, 0.06 * S);
        const armBase = makeMesh(`dental_armrest_shell_${tag}`, makeRoundedBox(0.066 * S, 0.024 * S, 0.34 * S, 0.010 * S, 1, 2.4), matShell);
        armBase.position.set(armX, L.seatY + 0.080 * S, 0.06 * S);
        animGroup.add(armPad, armBase);
    }

    // ---- 3. Articulated Reclining Backrest & Headrest (hinge_mechanism) ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.seatY - 0.055 * S, -0.20 * S], {
        role: 'backrest_recline', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-52, 0] }, defaultOpenRatio: openAmount
    }));
    const reclineRad = 0.16 + openAmount * 0.58;
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_recline_offset', { rot: [-reclineRad, 0, 0] });

    const hingeHub = makeMesh('dental_recline_hinge', makeRoundedBox(L.seatW * 0.62, 0.068 * S, 0.076 * S, 0.022 * S, 2, 2.4), matChrome);
    hingeHub.position.set(0, 0, 0);
    const backShell = markNamedPart(makeMesh('dental_backrest_shell', makeRoundedBox(L.seatW * 0.90, L.backH, 0.054 * S, 0.022 * S, { segments: 2, smoothness: 2.35, taper: 0.78 }), matShell));
    backShell.position.set(0, L.backH * 0.5 + 0.01 * S, -0.028 * S);
    const backSpine = makeMesh('dental_backrest_spine', makeRoundedBox(0.14 * S, L.backH * 0.84, 0.036 * S, 0.014 * S, 2, 2.4), matChrome);
    backSpine.position.set(0, L.backH * 0.46, -0.054 * S);
    const backCushion = markNamedPart(makeMesh('dental_backrest_cushion', makeRoundedBox(L.seatW * 0.86, L.backH * 0.95, 0.076 * S, 0.032 * S, { segments: 3, smoothness: 2.2, taper: 0.80 }), matUpholstery));
    backCushion.position.set(0, L.backH * 0.5 + 0.01 * S, 0.020 * S);
    const lumbarPad = makeMesh('dental_lumbar_pad', makeRoundedBox(L.seatW * 0.78, 0.14 * S, 0.048 * S, 0.022 * S, 2, 2.2), matUpholstery);
    lumbarPad.position.set(0, 0.14 * S, 0.046 * S);
    backrestOff.add(hingeHub, backShell, backSpine, backCushion, lumbarPad);

    for (const sgn of [-1, 1]) {
        makeStrutBetween(`dental_headrest_rod_${sgn > 0 ? 'l' : 'r'}`, [sgn * 0.052 * S, L.backH - 0.03 * S, -0.020 * S], [sgn * 0.052 * S, L.backH + 0.11 * S, 0.006 * S], 0.010 * S, matChrome, { parent: backrestOff, embed: 0.015 * S });
    }
    const headrestShell = makeMesh('dental_headrest_shell', makeRoundedBox(0.24 * S, 0.14 * S, 0.042 * S, 0.018 * S, 2, 2.35), matShell);
    headrestShell.position.set(0, L.backH + 0.135 * S, 0.002 * S);
    headrestShell.rotation.x = 0.16;
    const headrestPad = markNamedPart(makeMesh('dental_headrest_cushion', makeRoundedBox(0.26 * S, 0.155 * S, 0.068 * S, 0.028 * S, 3, 2.2), matUpholstery));
    headrestPad.position.set(0, L.backH + 0.140 * S, 0.032 * S);
    headrestPad.rotation.x = 0.16;
    backrestOff.add(headrestShell, headrestPad);

    // ---- 4. Side Cuspidor Console, Sliding Supply Drawer & Water Unit ----
    const consoleBridge = makeMesh('dental_console_bridge', makeRoundedBox(L.consoleX - L.baseW * 0.25, 0.058 * S, 0.28 * S, 0.014 * S, 2, 2.4), matDark);
    consoleBridge.position.set(L.consoleX * 0.56, 0.036 * S, 0.04 * S);
    const consoleBody = markNamedPart(makeMesh('dental_cuspidor_console', makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.026 * S, 2, 2.4), matShell));
    consoleBody.position.set(L.consoleX, 0.05 * S + L.consoleH * 0.5, 0.04 * S);
    const consoleRearBay = makeMesh('dental_console_rear_bay', makeRecessedPanel(0.19 * S, 0.44 * S, 0.022 * S, 0.016 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }), matDark);
    consoleRearBay.position.set(L.consoleX, 0.39 * S, 0.04 * S - L.consoleD * 0.5 - 0.005 * S);
    const consoleStatusLed = makeMesh('dental_status_led', makeRoundedBox(0.014 * S, 0.16 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
    consoleStatusLed.position.set(L.consoleX + L.consoleW * 0.5 + 0.002 * S, 0.56 * S, 0.12 * S);
    animGroup.add(consoleBridge, consoleBody, consoleRearBay, consoleStatusLed);

    // Sliding clinical supply drawer on +Z face of console (prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [L.consoleX, 0.34 * S, 0.04 * S + L.consoleD * 0.5 - 0.01 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('dental_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.004 * S, { upAxis: '+y' }), matDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('dental_drawer_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.014 * S, 0.022 * S, 0.008 * S, 2, 2.5)), matShell);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('dental_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.5)), matChrome);
    drawerPull.position.set(0, 0, 0.024 * S);
    drawerOff.add(drawerBox, drawerFront, drawerPull);

    // Porcelain cuspidor bowl, chrome water spout & rinse glass cup
    const bowlGeo = makeLatheProfile([
        [0, 0], [0.056 * S, 0], [L.rBowl, 0.056 * S], [L.rBowl * 1.03, 0.098 * S],
        [L.rBowl * 0.88, 0.098 * S], [L.rBowl * 0.80, 0.052 * S], [0.028 * S, 0.020 * S], [0, 0.020 * S]
    ], 20);
    const cuspidorBowl = markNamedPart(makeMesh('dental_cuspidor_bowl', bowlGeo, matCeramic));
    cuspidorBowl.position.set(L.consoleX - 0.01 * S, 0.72 * S, 0.13 * S);
    const faucetSpout = makeMesh('dental_water_spout', makeTaperedTube([
        [L.consoleX + 0.06 * S, 0.72 * S, 0.05 * S],
        [L.consoleX + 0.06 * S, 0.87 * S, 0.06 * S],
        [L.consoleX + 0.015 * S, 0.86 * S, 0.11 * S]
    ], 0.009 * S, 12, 8), matChrome);
    const cupHolder = makeMesh('dental_cup_platform', makeRoundedBox(0.095 * S, 0.014 * S, 0.095 * S, 0.005 * S, 1, 2.5), matChrome);
    cupHolder.position.set(L.consoleX + 0.04 * S, 0.736 * S, -0.02 * S);
    const cupGeo = makeLatheProfile([[0, 0], [L.rCup * 0.78, 0], [L.rCup, 0.082 * S], [L.rCup * 0.88, 0.082 * S], [L.rCup * 0.70, 0.008 * S], [0, 0.008 * S]], 14);
    const rinseCup = makeMesh('dental_rinse_cup', cupGeo, matGlass, false);
    rinseCup.position.set(L.consoleX + 0.04 * S, 0.742 * S, -0.02 * S);
    animGroup.add(cuspidorBowl, faucetSpout, cupHolder, rinseCup);
    bowlGeo.dispose();
    cupGeo.dispose();

    // ---- 5. Articulated Dentist Instrument Delivery Arm & Touch Console ----
    const trayArmPivot = markNamedPart(mountPivotAtLocal('tray_arm_pivot', animGroup, [L.consoleX, 0.73 * S, -0.09 * S], {
        role: 'instrument_arm', kind: 'rigid_pivot', axes: ['y'],
        limitsDeg: { y: [-35, 45] }, defaultOpenRatio: openAmount
    }));
    const traySwingRad = -0.14 + openAmount * 0.34;
    const trayOff = makeOffsetGroup(trayArmPivot, 'tray_arm_offset', { rot: [0, traySwingRad, 0] });

    const armCollarGeo = makeLatheProfile([[0, -0.02 * S], [0.032 * S, -0.02 * S], [0.032 * S, 0.04 * S], [0, 0.04 * S]], 12);
    const armCollar = makeMesh('dental_tray_arm_collar', armCollarGeo, matChrome);
    trayOff.add(armCollar);
    armCollarGeo.dispose();

    const elbowPos = [-0.08 * S, 0.13 * S, 0.34 * S];
    const trayPos = [-0.36 * S, 0.10 * S, 0.56 * S];
    makeStrutBetween('dental_tray_arm_upper', [0, 0.02 * S, 0], elbowPos, 0.016 * S, matChrome, { parent: trayOff, embed: 0.015 * S });
    const armElbow = makeMesh('dental_tray_arm_elbow', makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.018 * S, 2, 2.3), matShell);
    armElbow.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
    trayOff.add(armElbow);
    makeStrutBetween('dental_tray_arm_forearm', elbowPos, trayPos, 0.015 * S, matChrome, { parent: trayOff, embed: 0.015 * S });

    const trayBody = markNamedPart(makeMesh('dental_instrument_tray', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.044 * S, 0.25 * S, 0.016 * S, 2, 2.45)), matShell));
    trayBody.position.set(trayPos[0], trayPos[1], trayPos[2]);
    const trayMat = makeMesh('dental_tray_bay', makeRecessedPanel(0.21 * S, 0.020 * S, 0.18 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' }), matDark);
    trayMat.position.set(trayPos[0] - 0.065 * S, trayPos[1] + 0.024 * S, trayPos[2] - 0.005 * S);
    const uiBezel = markNamedPart(makeMesh('dental_ui_console', makeRoundedBox(0.135 * S, 0.022 * S, 0.165 * S, 0.006 * S, 1, 2.5), matDark));
    uiBezel.position.set(trayPos[0] + 0.105 * S, trayPos[1] + 0.026 * S, trayPos[2] - 0.005 * S);
    const trayHandle = makeMesh('dental_tray_handle', makeTaperedTube([
        [trayPos[0] - 0.12 * S, trayPos[1] - 0.004 * S, trayPos[2] + 0.115 * S],
        [trayPos[0] - 0.10 * S, trayPos[1] - 0.004 * S, trayPos[2] + 0.165 * S],
        [trayPos[0] + 0.10 * S, trayPos[1] - 0.004 * S, trayPos[2] + 0.165 * S],
        [trayPos[0] + 0.12 * S, trayPos[1] - 0.004 * S, trayPos[2] + 0.115 * S]
    ], 0.008 * S, 16, 8), matChrome);
    trayOff.add(trayBody, trayMat, uiBezel, trayHandle);
    mountSurfaceDecal('decal_dental_ui', uiBezel, matUiDecal, [0.120 * S, 0.145 * S], { face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const handpieceGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.011 * S, 0.08 * S], [0.007 * S, 0.135 * S], [0, 0.145 * S]], 10);
    for (let i = 0; i < 3; i++) {
        const hx = trayPos[0] + (-0.11 + i * 0.055) * S;
        const hz = trayPos[2] + 0.115 * S;
        const holster = makeMesh(`dental_holster_${i + 1}`, makeRoundedBox(0.032 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.4), matChrome);
        holster.position.set(hx, trayPos[1] - 0.006 * S, hz);
        const tool = makeMesh(`dental_handpiece_${i + 1}`, handpieceGeo, matChrome);
        tool.position.set(hx, trayPos[1] - 0.035 * S, hz + 0.010 * S);
        tool.rotation.x = -0.35;
        const hose = makeMesh(`dental_hose_${i + 1}`, makeTaperedTube([
            [hx, trayPos[1] - 0.03 * S, hz + 0.005 * S],
            [hx, trayPos[1] - 0.18 * S, hz - 0.02 * S],
            [hx + 0.015 * S, trayPos[1] - 0.02 * S, trayPos[2] - 0.06 * S]
        ], 0.006 * S, 10, 6), matDark);
        trayOff.add(holster, tool, hose);
    }
    handpieceGeo.dispose();

    // ---- 6. Optional Articulated Overhead LED Operating Lamp ----
    let lampPivot = null;
    if (L.hasOverheadLamp) {
        const mastBase = [L.consoleX, 0.72 * S, -0.11 * S];
        const mastTop = [L.consoleX, 1.56 * S, -0.11 * S];
        const boomElbow = [0.16 * S, 1.66 * S, 0.12 * S];
        const lampPos = [0.02 * S, 1.56 * S, 0.24 * S];

        makeStrutBetween('dental_lamp_mast', mastBase, mastTop, L.rMast, matChrome, { parent: animGroup, embed: 0.025 * S });
        const mastHub = makeMesh('dental_lamp_mast_hub', makeRoundedBox(0.066 * S, 0.066 * S, 0.066 * S, 0.020 * S, 2, 2.3), matShell);
        mastHub.position.set(mastTop[0], mastTop[1], mastTop[2]);
        animGroup.add(mastHub);
        makeStrutBetween('dental_lamp_boom_1', mastTop, boomElbow, 0.015 * S, matChrome, { parent: animGroup, embed: 0.016 * S });
        makeStrutBetween('dental_lamp_boom_2', boomElbow, lampPos, 0.013 * S, matChrome, { parent: animGroup, embed: 0.016 * S });

        lampPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', animGroup, lampPos, {
            role: 'lamp_aim', kind: 'rigid_pivot', axes: ['x', 'y'],
            limitsDeg: { x: [-25, 35], y: [-45, 45] }
        }));
        const lampOff = makeOffsetGroup(lampPivot, 'lamp_head_offset', { rot: [0.32, 0, 0] });
        const lampHead = markNamedPart(makeMesh('dental_lamp_head', makeRoundedBox(0.30 * S, 0.082 * S, 0.21 * S, 0.030 * S, 2, 2.3), matShell));
        const lampBay = makeMesh('dental_lamp_reflector', makeRecessedPanel(0.24 * S, 0.024 * S, 0.15 * S, 0.016 * S, 0.014 * S, 0.004 * S, { upAxis: '-y' }), matDark);
        lampBay.position.set(0, -0.036 * S, 0);
        const lampLens = markNamedPart(makeMesh('dental_lamp_led_lens', makeRoundedBox(0.19 * S, 0.012 * S, 0.105 * S, 0.005 * S, 1, 2.5), matGlow, false));
        lampLens.position.set(0, -0.036 * S, 0);
        lampOff.add(lampHead, lampBay, lampLens);

        for (const sgn of [-1, 1]) {
            const handle = makeMesh(`dental_lamp_handle_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube([
                [sgn * 0.145 * S, -0.005 * S, 0.03 * S],
                [sgn * 0.185 * S, -0.035 * S, 0.05 * S],
                [sgn * 0.165 * S, -0.075 * S, 0.06 * S]
            ], 0.009 * S, 10, 6), matChrome);
            lampOff.add(handle);
        }
    }

    // ---- 7. Standard Hardware Sockets & Analytical Colliders ----
    addSocket('seat_point', animGroup, [0, L.seatY, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('tabletop_center', trayOff, [trayPos[0] - 0.065 * S, trayPos[1] + 0.032 * S, trayPos[2]], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'tool'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'tool'] });
    addSocket('cup_slot', animGroup, [L.consoleX + 0.04 * S, 0.745 * S, -0.02 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([basePlate, seatCushion, consoleBody], { name: 'col_dental_chair_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_dental_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });
    addAutoCollider(trayBody, { name: 'col_dental_tray', type: 'box', parentNode: trayOff, layer: 'prop' });
    if (lampPivot) {
        addAutoCollider(lampPivot, { name: 'col_dental_lamp', type: 'box', parentNode: lampPivot, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}