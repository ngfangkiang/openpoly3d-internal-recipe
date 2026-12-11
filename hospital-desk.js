// Asset: hospital_desk | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical nurse-station workstation with recessed pedestal drawers, sliding keyboard tray,
// articulated telemetry monitor rig, privacy riser, and full rear cable-management bay.

export const meta = {
    id: 'hospital_desk',
    name: 'Hospital Nurse Station Desk',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'surface_placement', 'medical_terminal'],
    sceneTags: ['hospital', 'clinic', 'medical', 'desk', 'workstation', 'nurse_station', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'surgical_mint', 'pediatric_warm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.80, step: 0.05 },
        hasMonitorRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Nurse Desk', values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.50, hasMonitorRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Triage Desk', values: { colorway: 'surgical_mint', accentColor: '', widthSpan: 1.25, hasMonitorRig: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide ICU Station', values: { colorway: 'clinical_white', accentColor: '#00E5FF', widthSpan: 1.80, hasMonitorRig: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Ward', values: { colorway: 'surgical_mint', accentColor: '#00E5FF', widthSpan: 1.55, hasMonitorRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pediatric Consult Desk', values: { colorway: 'pediatric_warm', accentColor: '#FF9E2C', widthSpan: 1.45, hasMonitorRig: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_rolling_chair', 'hospital_crash_cart', 'hospital_iv_stand', 'hospital_patient_bed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'surgical_mint', 'pediatric_warm'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.25, 1.80, 1.50);
    const hasMonitorRig = options.hasMonitorRig !== undefined ? Boolean(options.hasMonitorRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasMonitorRig, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { shell: '#EEF3F7', top: '#F7FAFC', accent: '#1F9BD1', steel: '#C2CDD8', frame: '#3B4552', rubber: '#45505C', glass: '#9ED8F5', glow: '#00E5FF', alert: '#28D17C' },
        surgical_mint: { shell: '#E4F2EE', top: '#F2FAF7', accent: '#239B7E', steel: '#BCCAD0', frame: '#334745', rubber: '#3F5250', glass: '#9CE3D8', glow: '#2EF2C9', alert: '#FF9E2C' },
        pediatric_warm: { shell: '#F6F1E7', top: '#FFFDF8', accent: '#E68A3E', steel: '#C8C4BC', frame: '#4C4A46', rubber: '#5A554E', glass: '#B5DFEE', glow: '#FF9E2C', alert: '#38C97E' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskH = 0.76 * S;
    const deskD = 0.76 * S;
    const topThick = 0.048 * S;
    const footH = 0.068 * S;
    const pedW = 0.44 * S;
    const pedD = 0.64 * S;
    const pedH = deskH - topThick - footH + 0.012 * S;
    const pedX = deskW * 0.5 - pedW * 0.5 - 0.055 * S;
    const pedZ = 0.015 * S;
    const kneeLeftX = -deskW * 0.5 + 0.075 * S;
    const kneeRightX = pedX - pedW * 0.5;
    const kneeCenterX = (kneeLeftX + kneeRightX) * 0.5;
    const kneeSpanW = kneeRightX - kneeLeftX;
    const riserW = deskW * 0.56;
    const riserD = 0.20 * S;
    const riserH = 0.24 * S;
    const riserThick = 0.030 * S;
    const riserTopY = deskH + riserH;

    const L = strictLayout({
        S, deskW, deskH, deskD, topThick, footH,
        pedW, pedD, pedH, pedX, pedZ,
        kneeLeftX, kneeRightX, kneeCenterX, kneeSpanW,
        drawerW: pedW - 0.060 * S, drawerD: pedD - 0.095 * S,
        drawerTopH: pedH * 0.24, drawerMidH: pedH * 0.28, drawerBotH: pedH * 0.34,
        drawerStroke: 0.30 * S,
        trayW: Math.min(0.56 * S, kneeSpanW - 0.10 * S), trayD: 0.28 * S, trayH: 0.024 * S, trayStroke: 0.22 * S,
        riserW, riserD, riserH, riserThick, riserTopY,
        riserX: -deskW * 0.14, riserZ: -deskD * 0.5 + riserD * 0.5 + 0.045 * S,
        hasMonitorRig
    });

    const sm = roleProfile ? roleProfile.smoothness : 2.5;
    const matShell = makeMat('mat_desk_shell', 'primary_surface', { color: pal.shell, roughness: 0.44, metalness: 0.04 });
    const matTop = makeMat('mat_desk_top', 'secondary_trim', { color: pal.top, roughness: 0.36, metalness: 0.04 });
    const matAccent = makeMat('mat_desk_accent', 'cloth_accent', { color: pal.accent, roughness: 0.48, metalness: 0.04 });
    const matSteel = makeMat('mat_desk_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matFrame = makeMat('mat_desk_frame', 'metal_hardware', { color: pal.frame, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.78 });
    const matRubber = makeMat('mat_desk_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_desk_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matAlert = makeMat('mat_desk_alert', 'emissive_core', {
        color: pal.alert, roughness: 0.14, metalness: 0.05,
        emissive: pal.alert, emissiveIntensity: nightMode ? 1.25 : 0.22,
        dayEmissive: pal.alert, dayEmissiveIntensity: 0.22, nightEmissive: pal.alert, nightEmissiveIntensity: 1.25
    });

    const decalPlaque = makeCanvasDecal('decal_station_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#182430';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1F9BD1';
        ctx.fillRect(0, 0, w, h * 0.14);
        ctx.fillStyle = '#E84A5F';
        const cx = w * 0.16, cy = h * 0.56, cr = h * 0.22;
        ctx.fillRect(cx - cr * 0.34, cy - cr, cr * 0.68, cr * 2);
        ctx.fillRect(cx - cr, cy - cr * 0.34, cr * 2, cr * 0.68);
        ctx.fillStyle = '#F2F7FB';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('NURSE STATION', w * 0.30, h * 0.47, w * 0.65);
        ctx.fillStyle = '#8FD3F4';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('WARD 04 · TRIAGE DESK', w * 0.30, h * 0.74, w * 0.65);
    }, { width: 512, height: 160, roughness: 0.28, metalness: 0.06, transparent: false });

    const decalMonitor = makeCanvasDecal('decal_vitals_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0A1622';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#13283D';
        ctx.fillRect(14, 14, w - 28, 46);
        ctx.fillStyle = '#7CE8FF';
        ctx.font = 'bold 22px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('WARD-04 TELEMETRY   LIVE', 26, 37, w - 56);
        ctx.strokeStyle = '#1B3A52';
        ctx.lineWidth = 2;
        for (let gy = 88; gy < h - 90; gy += 36) {
            ctx.beginPath(); ctx.moveTo(18, gy); ctx.lineTo(w - 150, gy); ctx.stroke();
        }
        ctx.strokeStyle = '#2EF2A0';
        ctx.lineWidth = 4;
        ctx.beginPath();
        const pts = [[20, 145], [75, 145], [95, 132], [110, 152], [128, 86], [144, 178], [160, 140], [215, 145], [240, 132], [256, 154], [274, 88], [290, 176], [308, 142], [356, 145]];
        pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
        ctx.stroke();
        ctx.strokeStyle = '#38C6FF';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let x = 20; x <= 356; x += 8) {
            const y = 228 + Math.sin(x * 0.055) * 18;
            if (x === 20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = '#102436';
        ctx.fillRect(w - 138, 72, 122, 92);
        ctx.fillRect(w - 138, 176, 122, 92);
        ctx.fillStyle = '#2EF2A0';
        ctx.font = 'bold 40px monospace';
        ctx.fillText('74', w - 122, 126, 98);
        ctx.font = 'bold 16px monospace';
        ctx.fillText('HR BPM', w - 122, 92, 98);
        ctx.fillStyle = '#38C6FF';
        ctx.font = 'bold 40px monospace';
        ctx.fillText('99%', w - 122, 232, 98);
        ctx.font = 'bold 16px monospace';
        ctx.fillText('SpO2', w - 122, 196, 98);
        ctx.fillStyle = '#13283D';
        ctx.fillRect(14, h - 72, w - 28, 56);
        ctx.fillStyle = '#FFD166';
        ctx.font = 'bold 18px monospace';
        ctx.fillText('RM 401: OK | RM 402: CHECK | RM 403: OK', 26, h - 44, w - 52);
    }, {
        width: 512, height: 356, roughness: 0.14, metalness: 0.04, transparent: false,
        emissive: '#58C4E8', emissiveIntensity: nightMode ? 1.10 : 0.35,
        dayEmissive: '#58C4E8', dayEmissiveIntensity: 0.35, nightEmissive: '#58C4E8', nightEmissiveIntensity: 1.10
    });

    const decalChart = makeCanvasDecal('decal_patient_chart', (ctx, w, h) => {
        ctx.fillStyle = '#F9FBFC';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1F9BD1';
        ctx.fillRect(0, 0, w, 36);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 18px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PATIENT CHART', 14, 18, w - 28);
        ctx.fillStyle = '#8FA3B5';
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(16, 56 + i * 26, i % 2 === 0 ? w - 44 : w - 76, 8);
        }
        ctx.fillStyle = '#E84A5F';
        ctx.fillRect(16, h - 42, 64, 22);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_shell) matByName.mat_desk_shell.color.set(p.shell);
        if (matByName.mat_desk_top) matByName.mat_desk_top.color.set(p.top);
        if (matByName.mat_desk_accent) matByName.mat_desk_accent.color.set(p.accent);
        if (matByName.mat_desk_steel) matByName.mat_desk_steel.color.set(p.steel);
        if (matByName.mat_desk_frame) matByName.mat_desk_frame.color.set(p.frame);
        if (matByName.mat_desk_rubber) matByName.mat_desk_rubber.color.set(p.rubber);
        if (matByName.mat_desk_glass) matByName.mat_desk_glass.color.set(p.glass);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.24);
            setNightEmissive(matByName.mat_desk_glow, g, 1.45);
        }
        if (matByName.mat_desk_alert) {
            matByName.mat_desk_alert.color.set(p.alert);
            setDayEmissive(matByName.mat_desk_alert, p.alert, 0.22);
            setNightEmissive(matByName.mat_desk_alert, p.alert, 1.25);
        }
    });

    // --- 1. Primary Tabletop, Hygienic Edge Bumper & Cable Grommet ---
    const topMesh = markNamedPart(makeMesh('desk_tabletop', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, sm)), matTop));
    topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(topMesh);

    const frontBumper = makeMesh('desk_front_bumper', makeRoundedBox(L.deskW - 0.04 * S, L.topThick * 0.62, 0.016 * S, 0.006 * S, 2, 2.5), matRubber);
    frontBumper.position.set(0, L.deskH - L.topThick * 0.5, L.deskD * 0.5 + 0.004 * S);
    const deskPad = makeMesh('desk_hygienic_mat', makeRoundedBox(L.kneeSpanW * 0.64, 0.006 * S, 0.34 * S, 0.003 * S, 1, 2.5), matRubber);
    deskPad.position.set(L.kneeCenterX, L.deskH + 0.003 * S, 0.12 * S);
    const grommet = makeMesh('desk_cable_grommet', makeRecessedPanel(0.11 * S, 0.022 * S, 0.072 * S, 0.014 * S, 0.016 * S, 0.004 * S, { upAxis: '+y' }), matFrame);
    grommet.position.set(L.pedX - 0.06 * S, L.deskH - 0.002 * S, -L.deskD * 0.32);
    animGroup.add(frontBumper, deskPad, grommet);

    // --- 2. Left C-Frame Stainless Leg Assembly & Under-Desk Structural Apron ---
    const legColGeo = makeRoundedBox(0.056 * S, L.deskH - L.topThick - 0.04 * S, 0.056 * S, 0.012 * S, 2, 2.5);
    const footPadGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.030 * S, 0.020 * S], [0.018 * S, 0.045 * S], [0, 0.045 * S]], 10);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const lz = sz * (L.deskD * 0.5 - 0.095 * S);
        const legCol = markNamedPart(makeMesh(`desk_leg_l_${tag}`, legColGeo, matSteel));
        legCol.position.set(L.kneeLeftX, (L.deskH - L.topThick + 0.04 * S) * 0.5, lz);
        const legFoot = makeMesh(`desk_foot_l_${tag}`, footPadGeo, matRubber);
        legFoot.position.set(L.kneeLeftX, 0, lz);
        animGroup.add(legCol, legFoot);
    }
    legColGeo.dispose();

    const leftRunner = markNamedPart(makeMesh('desk_left_runner', bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.042 * S, L.deskD - 0.13 * S, 0.010 * S, 2, 2.5)), matSteel));
    leftRunner.position.set(L.kneeLeftX, 0.056 * S, 0);
    const leftTopRail = makeMesh('desk_left_top_rail', makeRoundedBox(0.052 * S, 0.048 * S, L.deskD - 0.15 * S, 0.008 * S, 1, 2.5), matFrame);
    leftTopRail.position.set(L.kneeLeftX, L.deskH - L.topThick - 0.020 * S, 0);
    const kneeApronFront = makeMesh('desk_apron_beam_f', makeRoundedBox(L.kneeSpanW + 0.04 * S, 0.046 * S, 0.038 * S, 0.006 * S, 1, 2.5), matFrame);
    kneeApronFront.position.set(L.kneeCenterX, L.deskH - L.topThick - 0.020 * S, L.deskD * 0.5 - 0.12 * S);
    const kneeApronBack = makeMesh('desk_apron_beam_b', makeRoundedBox(L.kneeSpanW + 0.04 * S, 0.046 * S, 0.038 * S, 0.006 * S, 1, 2.5), matFrame);
    kneeApronBack.position.set(L.kneeCenterX, L.deskH - L.topThick - 0.020 * S, -L.deskD * 0.5 + 0.10 * S);
    animGroup.add(leftRunner, leftTopRail, kneeApronFront, kneeApronBack);

    // --- 3. Back 3/4 Modesty Panel, Louvers, Cable Trough & Hospital Power Strip (-Z) ---
    const modH = 0.36 * S;
    const modY = L.deskH - L.topThick - modH * 0.5 - 0.012 * S;
    const modZ = -L.deskD * 0.5 + 0.085 * S;
    const modestyPanel = markNamedPart(makeMesh('desk_rear_modesty', makeRecessedPanel(L.kneeSpanW + 0.02 * S, modH, 0.038 * S, 0.032 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' }), matShell));
    modestyPanel.position.set(L.kneeCenterX, modY, modZ);
    const rearAccentBand = makeMesh('desk_rear_accent_band', makeRoundedBox(L.kneeSpanW - 0.04 * S, 0.030 * S, 0.012 * S, 0.004 * S, 1, 2.5), matAccent);
    rearAccentBand.position.set(L.kneeCenterX, modY + modH * 0.36, modZ - 0.020 * S);
    animGroup.add(modestyPanel, rearAccentBand);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`desk_rear_louver_${i + 1}`, makeRoundedBox(L.kneeSpanW * 0.56, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matSteel);
        slat.position.set(L.kneeCenterX, modY - 0.08 * S + i * 0.040 * S, modZ - 0.016 * S);
        slat.rotation.x = 0.22;
        animGroup.add(slat);
    }

    const cableTrough = markNamedPart(makeMesh('desk_rear_cable_trough', makeRecessedPanel(L.kneeSpanW * 0.78, 0.082 * S, 0.092 * S, 0.014 * S, 0.062 * S, 0.005 * S, { upAxis: '+y' }), matFrame));
    cableTrough.position.set(L.kneeCenterX, modY - 0.02 * S, modZ + 0.056 * S);
    const powerStrip = makeMesh('desk_rear_power_strip', makeRoundedBox(0.24 * S, 0.044 * S, 0.034 * S, 0.006 * S, 1, 2.5), matFrame);
    powerStrip.position.set(L.pedX, modY + 0.06 * S, -L.deskD * 0.5 + 0.062 * S);
    const powerLed = makeMesh('desk_rear_power_led', makeRoundedBox(0.022 * S, 0.016 * S, 0.010 * S, 0.003 * S, 1, 2.4), matAlert, false);
    powerLed.position.set(L.pedX + 0.088 * S, modY + 0.06 * S, -L.deskD * 0.5 + 0.044 * S);
    animGroup.add(cableTrough, powerStrip, powerLed);

    for (let i = 0; i < 3; i++) {
        const outlet = makeMesh(`desk_rear_outlet_${i + 1}`, makeRoundedBox(0.034 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.4), i === 0 ? matAccent : matShell);
        outlet.position.set(L.pedX - 0.068 * S + i * 0.052 * S, modY + 0.06 * S, -L.deskD * 0.5 + 0.044 * S);
        animGroup.add(outlet);
    }

    // --- 4. Right Medical Pedestal Cabinet (Recessed Bay + 4 Leveling Feet + 3 Slide Drawers) ---
    const pedCenterY = L.footH + L.pedH * 0.5;
    const pedBody = markNamedPart(makeMesh('desk_pedestal_cabinet', makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.028 * S, L.pedD * 0.82, 0.010 * S, { upAxis: '+z' }), matShell));
    pedBody.position.set(L.pedX, pedCenterY, L.pedZ);
    const pedPlinth = makeMesh('desk_pedestal_plinth', makeRoundedBox(L.pedW - 0.016 * S, 0.028 * S, L.pedD - 0.016 * S, 0.006 * S, 1, 2.5), matFrame);
    pedPlinth.position.set(L.pedX, L.footH + 0.006 * S, L.pedZ);
    const pedRearPanel = makeMesh('desk_pedestal_rear_service', makeRecessedPanel(L.pedW - 0.04 * S, L.pedH - 0.08 * S, 0.016 * S, 0.020 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }), matShell);
    pedRearPanel.position.set(L.pedX, pedCenterY, L.pedZ - L.pedD * 0.5 - 0.005 * S);
    const lockBarrel = makeMesh('desk_pedestal_lock', makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.018 * S], [0.010 * S, 0.022 * S], [0, 0.022 * S]], 10), matSteel);
    lockBarrel.rotation.x = Math.PI * 0.5;
    lockBarrel.position.set(L.pedX + L.pedW * 0.36, L.footH + L.pedH - 0.026 * S, L.pedZ + L.pedD * 0.5 - 0.004 * S);
    animGroup.add(pedBody, pedPlinth, pedRearPanel, lockBarrel);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pFoot = makeMesh(`desk_ped_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
            pFoot.position.set(L.pedX + sx * (L.pedW * 0.5 - 0.065 * S), 0, L.pedZ + sz * (L.pedD * 0.5 - 0.075 * S));
            const pCollar = makeMesh(`desk_ped_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeLatheProfile([[0, 0], [0.022 * S, 0], [0.024 * S, 0.040 * S], [0, 0.040 * S]], 10), matSteel);
            pCollar.position.set(L.pedX + sx * (L.pedW * 0.5 - 0.065 * S), 0.036 * S, L.pedZ + sz * (L.pedD * 0.5 - 0.075 * S));
            animGroup.add(pFoot, pCollar);
        }
    }
    footPadGeo.dispose();

    const drawerSpecs = [
        { name: 'drawer_top', h: L.drawerTopH, y: L.footH + L.pedH - 0.042 * S - L.drawerTopH * 0.5, ratio: openAmount, hasOrganizer: true, hasStripe: true },
        { name: 'drawer_mid', h: L.drawerMidH, y: L.footH + L.pedH - 0.056 * S - L.drawerTopH - L.drawerMidH * 0.5, ratio: openAmount * 0.35, hasOrganizer: false, hasStripe: false },
        { name: 'drawer_bot', h: L.drawerBotH, y: L.footH + 0.034 * S + L.drawerBotH * 0.5, ratio: 0, hasOrganizer: false, hasStripe: false }
    ];

    let drawerTopOff = null;
    for (const ds of drawerSpecs) {
        const dPivot = markNamedPart(mountPivotAtLocal(`${ds.name}_pivot`, animGroup, [L.pedX, ds.y, L.pedZ + L.pedD * 0.5 - 0.014 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: ds.ratio
        }));
        const dOff = makeOffsetGroup(dPivot, `${ds.name}_offset`, { pos: [0, 0, ds.ratio * L.drawerStroke] });
        if (ds.name === 'drawer_top') drawerTopOff = dOff;

        const dBox = markNamedPart(makeMesh(`${ds.name}_box`, makeRecessedPanel(L.drawerW, ds.h - 0.018 * S, L.drawerD, 0.018 * S, (ds.h - 0.018 * S) * 0.76, 0.005 * S, { upAxis: '+y' }), matShell));
        dBox.position.set(0, 0, -L.drawerD * 0.5);
        const dFront = makeMesh(`${ds.name}_front`, bakeConvexEdgeHighlight(makeRoundedBox(L.pedW - 0.024 * S, ds.h - 0.008 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matTop);
        dFront.position.set(0, 0, 0.008 * S);
        const dPull = makeMesh(`${ds.name}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matSteel);
        dPull.position.set(0, ds.h * 0.14, 0.026 * S);
        dOff.add(dBox, dFront, dPull);

        if (ds.hasStripe) {
            const stripe = makeMesh('drawer_top_med_stripe', makeRoundedBox(L.pedW - 0.044 * S, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.5), matAccent);
            stripe.position.set(0, -ds.h * 0.28, 0.022 * S);
            dOff.add(stripe);
        }
        if (ds.hasOrganizer) {
            const divA = makeMesh('drawer_organizer_div', makeRoundedBox(0.010 * S, ds.h * 0.45, L.drawerD - 0.06 * S, 0.002 * S, 1, 2.4), matFrame);
            divA.position.set(-0.04 * S, -0.01 * S, -L.drawerD * 0.5);
            const medBox = makeMesh('drawer_sterile_pack', makeRoundedBox(0.10 * S, 0.036 * S, 0.14 * S, 0.006 * S, 1, 2.4), matAccent);
            medBox.position.set(0.065 * S, -0.022 * S, -0.14 * S);
            dOff.add(divA, medBox);
        }
    }

    // --- 5. Sliding Hygienic Keyboard & Mouse Tray ---
    const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [L.kneeCenterX, L.deskH - L.topThick - 0.056 * S, L.deskD * 0.5 - 0.06 * S], {
        role: 'tray_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount * 0.75
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, openAmount * L.trayStroke * 0.75] });
    const trayDeck = markNamedPart(makeMesh('desk_keyboard_tray', makeRoundedBox(L.trayW, L.trayH, L.trayD, 0.007 * S, 2, 2.5), matShell));
    trayDeck.position.set(0, 0, -L.trayD * 0.5);
    const kbBody = makeMesh('desk_medical_keyboard', makeRoundedBox(L.trayW * 0.64, 0.014 * S, 0.13 * S, 0.004 * S, 1, 2.5), matRubber);
    kbBody.position.set(-L.trayW * 0.12, L.trayH * 0.5 + 0.006 * S, -L.trayD * 0.52);
    const mouseBody = makeMesh('desk_medical_mouse', makeRoundedBox(0.056 * S, 0.020 * S, 0.092 * S, 0.010 * S, 2, 2.2), matTop);
    mouseBody.position.set(L.trayW * 0.30, L.trayH * 0.5 + 0.009 * S, -L.trayD * 0.50);
    trayOff.add(trayDeck, kbBody, mouseBody);

    // --- 6. Raised Clinical Privacy Riser, Frosted Splash Guard, Plaque & Task LED ---
    const riserSlab = markNamedPart(makeMesh('desk_privacy_riser', bakeConvexEdgeHighlight(makeRoundedBox(L.riserW, L.riserThick, L.riserD, 0.010 * S, 2, 2.5)), matTop));
    riserSlab.position.set(L.riserX, L.riserTopY - L.riserThick * 0.5, L.riserZ);
    const ledStrip = makeMesh('desk_under_riser_led', makeRoundedBox(L.riserW * 0.76, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4), matGlow, false);
    ledStrip.position.set(L.riserX, L.riserTopY - L.riserThick - 0.004 * S, L.riserZ + L.riserD * 0.18);
    const splashGlass = markNamedPart(makeMesh('desk_privacy_glass', makeRoundedBox(L.riserW - 0.08 * S, L.riserH - L.riserThick - 0.01 * S, 0.012 * S, 0.004 * S, 1, 2.5), matGlass, false));
    splashGlass.position.set(L.riserX, L.deskH + (L.riserH - L.riserThick) * 0.5, L.riserZ - L.riserD * 0.32);
    animGroup.add(riserSlab, ledStrip, splashGlass);

    for (const sx of [-1, 1]) {
        const px = L.riserX + sx * (L.riserW * 0.5 - 0.055 * S);
        makeStrutBetween(`desk_riser_post_${sx > 0 ? 'l' : 'r'}`, [px, L.deskH, L.riserZ], [px, L.riserTopY - L.riserThick * 0.5, L.riserZ], 0.016 * S, matSteel, { parent: animGroup, embed: 0.014 * S });
    }

    const plaqueFrame = markNamedPart(makeMesh('desk_station_plaque', makeRoundedBox(0.30 * S, 0.094 * S, 0.016 * S, 0.005 * S, 1, 2.5), matFrame));
    mountOnBounds(plaqueFrame, riserSlab, '+z', 0.002 * S, [0, 0.044 * S, 0], animGroup);
    mountSurfaceDecal('desk_station_plaque_face', plaqueFrame, decalPlaque, [0.276 * S, 0.078 * S], { face: '+z', surfaceOffset: 0.0045 });

    // --- 7. Clinical Tabletop Props (Sanitizer Pump + Tilted Patient Clipboard) ---
    const sanX = L.pedX + 0.10 * S, sanZ = -0.10 * S;
    const sanBottleGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.040 * S, 0.025 * S], [0.038 * S, 0.125 * S], [0.018 * S, 0.145 * S], [0.018 * S, 0.172 * S], [0, 0.172 * S]], 12);
    const sanBottle = makeMesh('desk_sanitizer_bottle', sanBottleGeo, matGlass);
    sanBottle.position.set(sanX, L.deskH, sanZ);
    const sanCoreGeo = makeLatheProfile([[0, 0.008 * S], [0.032 * S, 0.008 * S], [0.032 * S, 0.105 * S], [0, 0.105 * S]], 10);
    const sanCore = makeMesh('desk_sanitizer_gel', sanCoreGeo, matAccent, false);
    sanCore.position.set(sanX, L.deskH, sanZ);
    const sanNozzle = makeMesh('desk_sanitizer_nozzle', makeRoundedBox(0.016 * S, 0.014 * S, 0.052 * S, 0.004 * S, 1, 2.5), matTop);
    sanNozzle.position.set(sanX, L.deskH + 0.176 * S, sanZ + 0.016 * S);
    animGroup.add(sanBottle, sanCore, sanNozzle);
    sanBottleGeo.dispose(); sanCoreGeo.dispose();

    const clipBoard = makeMesh('desk_patient_clipboard', makeRoundedBox(0.21 * S, 0.010 * S, 0.28 * S, 0.004 * S, 1, 2.5), matFrame);
    clipBoard.position.set(L.pedX - 0.04 * S, L.deskH + 0.005 * S, 0.14 * S);
    clipBoard.rotation.y = -0.14;
    const clipClamp = makeMesh('desk_clipboard_clip', makeRoundedBox(0.08 * S, 0.016 * S, 0.026 * S, 0.004 * S, 1, 2.5), matSteel);
    clipClamp.position.set(0, 0.010 * S, -0.115 * S);
    clipBoard.add(clipClamp);
    animGroup.add(clipBoard);
    mountSurfaceDecal('desk_patient_chart_face', clipBoard, decalChart, [0.18 * S, 0.22 * S], { face: '+y', surfaceOffset: 0.0045, offsetUV: [0, -0.012 * S] });

    // --- 8. Articulated Medical Telemetry Monitor Rig (Structure Knob) ---
    if (L.hasMonitorRig) {
        const monBaseX = L.kneeCenterX + 0.10 * S;
        const monBaseZ = -L.deskD * 0.5 + 0.055 * S;
        const clampMesh = makeMesh('monitor_desk_clamp', makeRoundedBox(0.088 * S, 0.072 * S, 0.088 * S, 0.010 * S, 2, 2.5), matFrame);
        clampMesh.position.set(monBaseX, L.deskH - 0.004 * S, monBaseZ);
        animGroup.add(clampMesh);
        makeStrutBetween('monitor_vertical_post', [monBaseX, L.deskH + 0.02 * S, monBaseZ], [monBaseX, L.deskH + 0.42 * S, monBaseZ], 0.018 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

        const monArmPivot = markNamedPart(mountPivotAtLocal('monitor_arm_pivot', animGroup, [monBaseX, L.deskH + 0.36 * S, monBaseZ], {
            role: 'monitor_swivel', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-45, 45] }
        }));
        const monArmOff = makeOffsetGroup(monArmPivot, 'monitor_arm_offset', { rot: [0, -0.10, 0] });
        makeStrutBetween('monitor_swing_arm', [0, 0, 0], [0, 0.03 * S, 0.17 * S], 0.015 * S, matSteel, { parent: monArmOff, embed: 0.014 * S });

        const monHousing = markNamedPart(makeMesh('monitor_display_body', makeRecessedPanel(0.48 * S, 0.31 * S, 0.038 * S, 0.022 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }), matFrame));
        monHousing.position.set(0, 0.04 * S, 0.19 * S);
        monHousing.rotation.x = -0.06;
        const monRearFin = makeMesh('monitor_rear_vesa', makeRoundedBox(0.14 * S, 0.12 * S, 0.024 * S, 0.006 * S, 1, 2.5), matSteel);
        monRearFin.position.set(0, 0.04 * S, 0.162 * S);
        const monLed = makeMesh('monitor_status_led', makeRoundedBox(0.034 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
        monLed.position.set(0.16 * S, -0.102 * S, 0.212 * S);
        monArmOff.add(monHousing, monRearFin, monLed);
        mountSurfaceDecal('monitor_vitals_face', monHousing, decalMonitor, [0.43 * S, 0.26 * S], { face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.004 });
    }

    // --- 9. Sockets & Analytical Colliders ---
    addSocket('tabletop_center', animGroup, [L.kneeCenterX, L.deskH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [L.kneeCenterX + 0.10 * S, L.deskH, -L.deskD * 0.34], [0, 0, 0], { accepts: ['prop_small'] });
    addSocket('top_stack', animGroup, [L.riserX, L.riserTopY, L.riserZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (drawerTopOff) {
        addSocket('interior_socket', drawerTopOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider(topMesh, { name: 'col_desk_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedBody, { name: 'col_desk_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([leftRunner, modestyPanel], { name: 'col_desk_frame', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}