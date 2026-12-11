// Asset: hospital_stretcher | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'hospital_stretcher',
    name: 'Hospital Stretcher',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_bed', 'articulated_backrest', 'foldable_rails', 'openable_drawer'],
    sceneTags: ['hospital', 'clinic', 'medical', 'stretcher', 'gurney', 'bed', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'emergency_red', 'pediatric_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 1.96, min: 1.76, max: 2.16, step: 0.10 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        backrestTilt: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical ER Stretcher', values: { colorway: 'clinical_teal', accentColor: '', bedLength: 1.96, hasIvPole: true, backrestTilt: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Transfer Gurney', values: { colorway: 'pediatric_cream', accentColor: '', bedLength: 1.76, hasIvPole: false, backrestTilt: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Trauma ICU Stretcher', values: { colorway: 'emergency_red', accentColor: '', bedLength: 2.16, hasIvPole: true, backrestTilt: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ward Telemetry', values: { colorway: 'clinical_teal', accentColor: '#00E5FF', bedLength: 1.96, hasIvPole: true, backrestTilt: 0.6, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Triage Flatbed', values: { colorway: 'emergency_red', accentColor: '#FF9E2C', bedLength: 1.86, hasIvPole: false, backrestTilt: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_iv_stand', 'medical_crash_cart', 'clinic_exam_table', 'hospital_privacy_screen'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'emergency_red', 'pediatric_cream'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.76, 2.16, 1.96);
    const hasIvPole = options.hasIvPole !== undefined ? Boolean(options.hasIvPole) : true;
    const backrestTilt = clamp(options.backrestTilt, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasIvPole, backrestTilt, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: { shell: '#EBF2F5', mattress: '#3E7C8C', pillow: '#F4F8FA', accent: '#2D9C98', steel: '#C0CCD6', dark: '#363E48', glow: '#00E5FF', brakeRed: '#D9434F', steerGreen: '#38A169', tank: '#2F8F6B' },
        emergency_red: { shell: '#E8ECEF', mattress: '#4B5563', pillow: '#F5F6F8', accent: '#D63E4A', steel: '#BAC6D2', dark: '#2E343D', glow: '#FF9E2C', brakeRed: '#D9434F', steerGreen: '#38A169', tank: '#2F8F6B' },
        pediatric_cream: { shell: '#F7F1E5', mattress: '#5A8EC4', pillow: '#FFF9EE', accent: '#E59A3E', steel: '#C4CFD8', dark: '#454C56', glow: '#7EE8FA', brakeRed: '#D9434F', steerGreen: '#38A169', tank: '#3B9C7C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedL = bedLength * S;
    const bedW = 0.78 * S;
    const baseL = bedL * 0.78;
    const baseW = bedW * 0.76;
    const deckY = 0.72 * S;
    const deckThick = 0.058 * S;
    const mattressH = 0.105 * S;
    const hingeZ = -bedL * 0.11;
    const backLen = bedL * 0.5 - Math.abs(hingeZ) - 0.045 * S;
    const seatLen = bedL * 0.5 + hingeZ - 0.045 * S;
    const wheelOffX = baseW * 0.5 - 0.065 * S;
    const wheelOffZ = baseL * 0.5 - 0.085 * S;

    const L = strictLayout({
        S, bedL, bedW, baseL, baseW,
        rWheel: 0.082 * S, wheelW: 0.042 * S, wheelOffX, wheelOffZ,
        baseBotY: 0.165 * S, baseH: 0.11 * S, baseTopY: 0.275 * S,
        deckY, deckThick, mattressH, hingeZ, backLen, seatLen,
        railL: bedL * 0.56, railH: 0.26 * S,
        trayW: bedW * 0.58, trayH: 0.075 * S, trayD: 0.42 * S, trayStroke: 0.28 * S,
        rPole: 0.014 * S, poleH: 1.06 * S, rBumper: 0.056 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_stretcher_shell', 'secondary_trim', { color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: 'subtle' });
    const matMattress = makeMat('mat_stretcher_mattress', 'primary_surface', { color: pal.mattress, roughness: 0.64, metalness: 0.02, microKind: 'leather' });
    const matPillow = makeMat('mat_stretcher_pillow', 'cloth_accent', { color: pal.pillow, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
    const matAccent = makeMat('mat_stretcher_accent', 'secondary_trim', { color: pal.accent, roughness: 0.34, metalness: 0.08 });
    const matSteel = makeMat('mat_stretcher_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matDark = makeMat('mat_stretcher_dark', 'metal_hardware', { color: pal.dark, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78 });
    const matRubber = makeMat('mat_stretcher_rubber', 'secondary_trim', { color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matBrakeRed = makeMat('mat_brake_red', 'secondary_trim', { color: pal.brakeRed, roughness: 0.40, metalness: 0.04 });
    const matSteerGreen = makeMat('mat_steer_green', 'secondary_trim', { color: pal.steerGreen, roughness: 0.40, metalness: 0.04 });
    const matTank = makeMat('mat_o2_tank', 'metal_hardware', { color: pal.tank, roughness: 0.32, metalness: 0.42, hdrMetalness: 0.72 });
    const matSaline = makeMat('mat_saline_bag', 'glass_clear', { color: '#D8F2FA', roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.58, depthWrite: false });
    const matGlow = makeMat('mat_stretcher_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matMonitorDecal = makeCanvasDecal('mat_vitals_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0D1821';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1D3548';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 24); ctx.lineTo(gx, h - 24); ctx.stroke(); }
        for (let gy = 32; gy < h; gy += 48) { ctx.beginPath(); ctx.moveTo(24, gy); ctx.lineTo(w - 24, gy); ctx.stroke(); }
        ctx.strokeStyle = '#2EF2A0';
        ctx.lineWidth = 6;
        ctx.beginPath();
        const midY = h * 0.42;
        ctx.moveTo(28, midY);
        ctx.lineTo(95, midY); ctx.lineTo(118, midY - 18); ctx.lineTo(136, midY + 14);
        ctx.lineTo(156, midY - 88); ctx.lineTo(176, midY + 52); ctx.lineTo(198, midY);
        ctx.lineTo(295, midY); ctx.lineTo(318, midY - 22); ctx.lineTo(338, midY + 12);
        ctx.lineTo(358, midY - 82); ctx.lineTo(378, midY + 46); ctx.lineTo(400, midY);
        ctx.lineTo(w - 28, midY);
        ctx.stroke();
        ctx.fillStyle = '#2EF2A0';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('HR 76', 32, 92, w * 0.45);
        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 48px sans-serif';
        ctx.fillText('SpO2 99%', 32, h - 42, w * 0.50);
        ctx.fillStyle = '#FBBF24';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('118/76', w * 0.56, h - 42, w * 0.40);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.14, metalness: 0.08,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35, nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });

    const matPlacardDecal = makeCanvasDecal('mat_medical_placard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F4F8FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2D9C98';
        ctx.fillRect(0, 0, w, 54);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('EMERGENCY UNIT · ER-04', 24, 38, w - 48);
        ctx.fillStyle = '#D63E4A';
        ctx.fillRect(36, 86, 64, 22);
        ctx.fillRect(57, 65, 22, 64);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 36px sans-serif';
        ctx.fillText('MAX LOAD 250 KG', 124, 108, w - 148);
        ctx.fillStyle = '#475569';
        ctx.font = '24px sans-serif';
        ctx.fillText('CENTRAL LOCK · HYDRAULIC LIFT', 124, 148, w - 148);
    }, { width: 512, height: 192, transparent: false, roughness: 0.35, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stretcher_shell) matByName.mat_stretcher_shell.color.set(p.shell);
        if (matByName.mat_stretcher_mattress) matByName.mat_stretcher_mattress.color.set(p.mattress);
        if (matByName.mat_stretcher_pillow) matByName.mat_stretcher_pillow.color.set(p.pillow);
        if (matByName.mat_stretcher_accent) matByName.mat_stretcher_accent.color.set(p.accent);
        if (matByName.mat_stretcher_steel) matByName.mat_stretcher_steel.color.set(p.steel);
        if (matByName.mat_stretcher_dark) matByName.mat_stretcher_dark.color.set(p.dark);
        if (matByName.mat_stretcher_glow) {
            matByName.mat_stretcher_glow.color.set(g);
            setDayEmissive(matByName.mat_stretcher_glow, g, 0.22);
            setNightEmissive(matByName.mat_stretcher_glow, g, 1.45);
        }
    });

    // ---- 1. Base Chassis, Recessed Storage Well & Oxygen Bottle ----
    const baseShroud = markNamedPart(makeMesh('stretcher_base_shroud', bakeConvexEdgeHighlight(makeRecessedPanel(L.baseW, L.baseH, L.baseL, 0.068 * S, L.baseH * 0.62, 0.012 * S, { upAxis: '+y' })), matShell));
    baseShroud.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
    animGroup.add(baseShroud);

    const baseSkirt = makeMesh('stretcher_base_skirt', makeRoundedBox(L.baseW + 0.02 * S, 0.032 * S, L.baseL + 0.02 * S, 0.012 * S, 2, 2.5), matAccent);
    baseSkirt.position.set(0, L.baseBotY + 0.024 * S, 0);
    animGroup.add(baseSkirt);

    for (const sx of [-1, 1]) {
        const ledStrip = makeMesh(`base_guide_led_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.010 * S, 0.010 * S, L.baseL * 0.52, 0.004 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.baseBotY + 0.012 * S, 0);
        animGroup.add(ledStrip);
    }

    const tankGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.060 * S, 0.04 * S], [0.060 * S, 0.44 * S], [0.038 * S, 0.51 * S], [0.018 * S, 0.54 * S], [0.018 * S, 0.58 * S], [0, 0.58 * S]], 14);
    const o2Tank = markNamedPart(makeMesh('oxygen_cylinder_tank', tankGeo, matTank));
    o2Tank.rotation.x = Math.PI * 0.5;
    o2Tank.position.set(-0.08 * S, L.baseBotY + 0.095 * S, -0.26 * S);
    const o2Valve = makeMesh('oxygen_cylinder_valve', makeRoundedBox(0.055 * S, 0.045 * S, 0.055 * S, 0.012 * S, 1, 2.4), matSteel);
    o2Valve.position.set(-0.08 * S, L.baseBotY + 0.095 * S, 0.34 * S);
    animGroup.add(o2Tank, o2Valve);
    tankGeo.dispose();

    for (const tz of [-0.14 * S, 0.16 * S]) {
        const cradle = makeMesh(`o2_cradle_${tz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.15 * S, 0.045 * S, 0.026 * S, 0.008 * S, 1, 2.5), matDark);
        cradle.position.set(-0.08 * S, L.baseBotY + 0.056 * S, tz);
        animGroup.add(cradle);
    }

    // ---- 2. Four Heavy-Duty Medical Swivel Casters & Brake Pedals ----
    const wheelTireGeo = makeLatheProfile([[0, -L.wheelW * 0.5], [L.rWheel * 0.85, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34], [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.85, L.wheelW * 0.5], [0, L.wheelW * 0.5]], 16);
    const wheelHubGeo = makeLatheProfile([[0, -L.wheelW * 0.54], [L.rWheel * 0.56, -L.wheelW * 0.54], [L.rWheel * 0.56, L.wheelW * 0.54], [0, L.wheelW * 0.54]], 12);
    const bumperGeo = makeLatheProfile([[0, -0.016 * S], [L.rBumper, -0.016 * S], [L.rBumper, 0.016 * S], [0, 0.016 * S]], 12);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const wx = sx * L.wheelOffX;
            const wz = sz * L.wheelOffZ;
            const tire = markNamedPart(makeMesh(`caster_wheel_${tag}`, wheelTireGeo, matRubber));
            tire.rotation.z = Math.PI * 0.5;
            tire.position.set(wx, L.rWheel, wz);
            const hub = makeMesh(`caster_hub_${tag}`, wheelHubGeo, matSteel);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(wx, L.rWheel, wz);
            const fork = makeMesh(`caster_fork_${tag}`, makeRoundedBox(L.wheelW + 0.032 * S, 0.115 * S, 0.074 * S, 0.012 * S, 2, 2.5), matDark);
            fork.position.set(wx, L.rWheel + 0.068 * S, wz);
            animGroup.add(tire, hub, fork);

            const bx = sx * (L.bedW * 0.5 + 0.008 * S);
            const bz = sz * (L.bedL * 0.5 - 0.025 * S);
            const bumper = makeMesh(`corner_bumper_${tag}`, bumperGeo, matRubber);
            bumper.position.set(bx, L.deckY - 0.012 * S, bz);
            animGroup.add(bumper);
        }
    }
    wheelTireGeo.dispose(); wheelHubGeo.dispose(); bumperGeo.dispose();

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const pz = sz * (L.baseL * 0.5 + 0.038 * S);
        const bar = makeMesh(`brake_bar_${tag}`, makeRoundedBox(L.baseW * 0.58, 0.020 * S, 0.024 * S, 0.007 * S, 1, 2.5), matSteel);
        bar.position.set(0, L.baseBotY + 0.02 * S, pz - sz * 0.028 * S);
        const redPedal = makeMesh(`brake_pedal_lock_${tag}`, makeRoundedBox(0.088 * S, 0.026 * S, 0.056 * S, 0.008 * S, 1, 2.4), matBrakeRed);
        redPedal.position.set(-0.12 * S, L.baseBotY + 0.024 * S, pz);
        const greenPedal = makeMesh(`brake_pedal_steer_${tag}`, makeRoundedBox(0.088 * S, 0.026 * S, 0.056 * S, 0.008 * S, 1, 2.4), matSteerGreen);
        greenPedal.position.set(0.12 * S, L.baseBotY + 0.024 * S, pz);
        animGroup.add(bar, redPedal, greenPedal);
    }

    // ---- 3. Dual Hydraulic Elevation Columns & Scissor Braces ----
    const colOuterGeo = makeLatheProfile([[0, 0], [0.058 * S, 0], [0.058 * S, 0.24 * S], [0.048 * S, 0.255 * S], [0, 0.255 * S]], 14);
    const colInnerGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.25 * S], [0, 0.25 * S]], 12);
    const colZOff = L.baseL * 0.28;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const cz = sz * colZOff;
        const outerCol = markNamedPart(makeMesh(`hydraulic_column_outer_${tag}`, colOuterGeo, matDark));
        outerCol.position.set(0, L.baseTopY - 0.02 * S, cz);
        const innerPiston = markNamedPart(makeMesh(`hydraulic_piston_inner_${tag}`, colInnerGeo, matSteel));
        innerPiston.position.set(0, L.baseTopY + 0.20 * S, cz);
        animGroup.add(outerCol, innerPiston);
    }
    colOuterGeo.dispose(); colInnerGeo.dispose();

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const bx = sx * 0.14 * S;
        makeStrutBetween(`scissor_strut_a_${tag}`, [bx, L.baseTopY - 0.01 * S, -colZOff], [bx, L.deckY - 0.02 * S, colZOff], 0.015 * S, matDark, { parent: animGroup, embed: 0.015 * S });
        makeStrutBetween(`scissor_strut_b_${tag}`, [bx, L.baseTopY - 0.01 * S, colZOff], [bx, L.deckY - 0.02 * S, -colZOff], 0.015 * S, matDark, { parent: animGroup, embed: 0.015 * S });
    }

    // ---- 4. Upper Litter Frame, Lower Mattress & Restraint Straps ----
    const mainFrame = markNamedPart(makeMesh('stretcher_litter_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.deckThick, L.bedL, 0.018 * S, 2, L.smoothness)), matShell));
    mainFrame.position.set(0, L.deckY - L.deckThick * 0.5, 0);
    const frameRailAccent = makeMesh('stretcher_frame_bumper_band', makeRoundedBox(L.bedW + 0.014 * S, 0.022 * S, L.bedL + 0.014 * S, 0.008 * S, 2, 2.5), matAccent);
    frameRailAccent.position.set(0, L.deckY - L.deckThick * 0.5, 0);
    animGroup.add(mainFrame, frameRailAccent);

    const seatCenterZ = L.hingeZ + L.seatLen * 0.5 + 0.012 * S;
    const seatMattress = markNamedPart(makeMesh('stretcher_mattress_lower', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.055 * S, L.mattressH, L.seatLen, 0.036 * S, 3, 2.25)), matMattress));
    seatMattress.position.set(0, L.deckY + L.mattressH * 0.5 - 0.006 * S, seatCenterZ);
    animGroup.add(seatMattress);

    for (const [idx, sz] of [seatCenterZ - L.seatLen * 0.24, seatCenterZ + L.seatLen * 0.22].entries()) {
        const belt = makeMesh(`patient_strap_${idx + 1}`, makeRoundedBox(L.bedW - 0.035 * S, L.mattressH + 0.014 * S, 0.056 * S, 0.012 * S, 1, 2.5), matDark);
        belt.position.set(0, L.deckY + L.mattressH * 0.5 - 0.004 * S, sz);
        const buckle = makeMesh(`patient_buckle_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.022 * S, 0.064 * S, 0.006 * S, 1, 2.5)), matSteel);
        buckle.position.set(0, L.deckY + L.mattressH + 0.009 * S, sz);
        animGroup.add(belt, buckle);
    }

    // ---- 5. Articulated Backrest (`backrest_pivot` + Offset) ----
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.deckY + 0.006 * S, L.hingeZ], {
        role: 'hinge_lid', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 56] }, defaultOpenRatio: backrestTilt
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [backrestTilt * THREE.MathUtils.degToRad(52), 0, 0] });

    const backBoard = markNamedPart(makeMesh('backrest_deck_board', makeRoundedBox(L.bedW - 0.07 * S, 0.028 * S, L.backLen, 0.012 * S, 2, 2.5), matDark));
    backBoard.position.set(0, 0.012 * S, -L.backLen * 0.5 - 0.008 * S);
    const backMattress = markNamedPart(makeMesh('backrest_mattress_upper', bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.055 * S, L.mattressH, L.backLen, 0.036 * S, 3, 2.25)), matMattress));
    backMattress.position.set(0, L.mattressH * 0.5 + 0.008 * S, -L.backLen * 0.5 - 0.008 * S);
    const pillow = markNamedPart(makeMesh('stretcher_pillow', makeRoundedBox(L.bedW * 0.58, 0.088 * S, 0.28 * S, 0.042 * S, 3, 2.15), matPillow));
    pillow.position.set(0, L.mattressH + 0.046 * S, -L.backLen * 0.72);

    const rearPlacardHost = makeMesh('backrest_rear_placard', makeRoundedBox(0.36 * S, 0.135 * S, 0.018 * S, 0.006 * S, 1, 2.5), matShell);
    rearPlacardHost.position.set(0, 0.004 * S, -L.backLen * 0.54);
    rearPlacardHost.rotation.x = Math.PI * 0.5;
    backrestOff.add(backBoard, backMattress, pillow, rearPlacardHost);
    mountSurfaceDecal('backrest_placard_decal', rearPlacardHost, matPlacardDecal, [0.33 * S, 0.115 * S], { face: '+z', surfaceOffset: 0.0045, parent: backrestOff });

    // ---- 6. Articulated Folding Safety Side Rails (`rail_l_pivot` / `rail_r_pivot`) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPivot = markNamedPart(mountPivotAtLocal(`rail_${tag}_pivot`, animGroup, [sgn * (L.bedW * 0.5 + 0.022 * S), L.deckY + 0.006 * S, 0.04 * S], {
            role: 'hinge_rail', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: sgn > 0 ? { z: [-110, 0] } : { z: [0, 110] }, defaultOpenRatio: 0
        }));
        const railOff = makeOffsetGroup(railPivot, `rail_${tag}_offset`, { rot: [0, 0, 0] });

        const topRailPts = [
            [0, 0.02 * S, -L.railL * 0.5],
            [0, L.railH, -L.railL * 0.44],
            [0, L.railH, L.railL * 0.44],
            [0, 0.02 * S, L.railL * 0.5]
        ];
        const railLoop = markNamedPart(makeMesh(`side_rail_loop_${tag}`, makeTaperedTube(topRailPts, 0.016 * S, 20, 10), matSteel));
        const lowerBar = makeMesh(`side_rail_lower_${tag}`, makeRoundedBox(0.026 * S, 0.026 * S, L.railL * 0.94, 0.008 * S, 1, 2.5), matDark);
        lowerBar.position.set(0, 0.024 * S, 0);
        const latch = makeMesh(`side_rail_latch_${tag}`, makeRoundedBox(0.036 * S, 0.048 * S, 0.095 * S, 0.010 * S, 1, 2.4), matAccent);
        latch.position.set(sgn * 0.008 * S, L.railH * 0.55, L.railL * 0.24);
        railOff.add(railLoop, lowerBar, latch);

        for (const bz of [-L.railL * 0.30, -L.railL * 0.10, L.railL * 0.10, L.railL * 0.30]) {
            makeStrutBetween(`rail_post_${tag}_${bz > 0 ? 'p' : 'n'}${Math.round(Math.abs(bz) * 100)}`, [0, 0.02 * S, bz], [0, L.railH, bz], 0.011 * S, matSteel, { parent: railOff, embed: 0.010 * S });
        }
    }

    // ---- 7. Head & Foot Ergonomic Push Handles ----
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'foot' : 'head';
        const hz = sz * (L.bedL * 0.5 - 0.018 * S);
        const handlePts = [
            [-L.bedW * 0.34, L.deckY, hz],
            [-L.bedW * 0.34, L.deckY + 0.19 * S, hz + sz * 0.055 * S],
            [L.bedW * 0.34, L.deckY + 0.19 * S, hz + sz * 0.055 * S],
            [L.bedW * 0.34, L.deckY, hz]
        ];
        const pushBar = markNamedPart(makeMesh(`push_handle_${tag}`, makeTaperedTube(handlePts, 0.015 * S, 18, 10), matSteel));
        const gripPad = makeMesh(`push_grip_${tag}`, makeRoundedBox(L.bedW * 0.46, 0.036 * S, 0.036 * S, 0.014 * S, 2, 2.4), matRubber);
        gripPad.position.set(0, L.deckY + 0.19 * S, hz + sz * 0.055 * S);
        animGroup.add(pushBar, gripPad);
    }

    // ---- 8. Slide-Out Foot-End Chart & Supplies Tray (`prismatic_slide`) ----
    const trayOpenRatio = Math.min(backrestTilt * 0.5, 0.5);
    const trayPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.deckY - L.deckThick - L.trayH * 0.5 + 0.006 * S, L.bedL * 0.5 - 0.06 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: trayOpenRatio
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'drawer_tray_offset', { pos: [0, 0, trayOpenRatio * L.trayStroke] });
    const trayBox = markNamedPart(makeMesh('under_deck_tray_box', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.020 * S, L.trayH * 0.74, 0.006 * S, { upAxis: '+y' }), matShell));
    trayBox.position.set(0, 0, -L.trayD * 0.5);
    const trayHandle = makeMesh('under_deck_tray_handle', makeRoundedBox(0.16 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, 2.5), matSteel);
    trayHandle.position.set(0, 0, 0.016 * S);
    const clipboard = makeMesh('medical_chart_clipboard', makeRoundedBox(0.22 * S, 0.012 * S, 0.28 * S, 0.004 * S, 1, 2.5), matAccent);
    clipboard.position.set(-0.04 * S, -0.010 * S, -L.trayD * 0.48);
    clipboard.rotation.y = 0.08;
    trayOff.add(trayBox, trayHandle, clipboard);

    // ---- 9. Optional Telescoping IV Pole, Saline Drip & Bedside Vitals Monitor (`hasIvPole`) ----
    let ivPoleGroup = null;
    if (hasIvPole) {
        const ix = L.bedW * 0.5 - 0.045 * S;
        const iz = -L.bedL * 0.5 + 0.055 * S;
        ivPoleGroup = K.makeGroup('iv_pole_assembly');
        animGroup.add(ivPoleGroup);

        const poleClamp = makeMesh('iv_pole_socket_clamp', makeRoundedBox(0.068 * S, 0.085 * S, 0.068 * S, 0.012 * S, 1, 2.5), matDark);
        poleClamp.position.set(ix, L.deckY, iz);
        const poleShaft = markNamedPart(makeMesh('iv_pole_shaft', makeLatheProfile([[0, 0], [L.rPole * 1.25, 0], [L.rPole * 1.25, L.poleH * 0.52], [L.rPole * 0.9, L.poleH * 0.54], [L.rPole * 0.9, L.poleH], [0, L.poleH]], 10), matSteel));
        poleShaft.position.set(ix, L.deckY - 0.02 * S, iz);
        const topHub = makeMesh('iv_pole_top_hub', makeRoundedBox(0.042 * S, 0.036 * S, 0.042 * S, 0.010 * S, 1, 2.5), matAccent);
        topHub.position.set(ix, L.deckY + L.poleH - 0.01 * S, iz);
        ivPoleGroup.add(poleClamp, poleShaft, topHub);

        for (const hs of [-1, 1]) {
            const hookPts = [
                [ix, L.deckY + L.poleH - 0.01 * S, iz],
                [ix + hs * 0.095 * S, L.deckY + L.poleH + 0.025 * S, iz],
                [ix + hs * 0.115 * S, L.deckY + L.poleH - 0.015 * S, iz]
            ];
            ivPoleGroup.add(makeMesh(`iv_hook_${hs > 0 ? 'l' : 'r'}`, makeTaperedTube(hookPts, 0.006 * S, 10, 8), matSteel));
        }

        const bagX = ix - 0.105 * S;
        const bagY = L.deckY + L.poleH - 0.155 * S;
        const salineBag = markNamedPart(makeMesh('iv_saline_bag', makeRoundedBox(0.095 * S, 0.175 * S, 0.046 * S, 0.020 * S, 2, 2.2), matSaline));
        salineBag.position.set(bagX, bagY, iz);
        const dripChamber = makeMesh('iv_drip_chamber', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.055 * S], [0, 0.055 * S]], 8), matSteel);
        dripChamber.position.set(bagX, bagY - 0.135 * S, iz);
        ivPoleGroup.add(salineBag, dripChamber);

        const monX = -L.bedW * 0.5 - 0.025 * S;
        const monY = L.deckY + 0.42 * S;
        const monZ = -L.bedL * 0.34;
        makeStrutBetween('monitor_arm_post', [-L.bedW * 0.5 + 0.02 * S, L.deckY, monZ], [monX, monY - 0.08 * S, monZ], 0.014 * S, matDark, { parent: ivPoleGroup, embed: 0.015 * S });
        const monBody = markNamedPart(makeMesh('vitals_monitor_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.18 * S, 0.075 * S, 0.018 * S, 2, 2.4)), matShell));
        monBody.position.set(monX, monY, monZ);
        monBody.rotation.y = 0.42;
        const monLed = makeMesh('vitals_monitor_alarm_led', makeRoundedBox(0.072 * S, 0.016 * S, 0.022 * S, 0.006 * S, 1, 2.5), matGlow, false);
        monLed.position.set(0, 0.094 * S, 0.01 * S);
        monBody.add(monLed);
        ivPoleGroup.add(monBody);
        mountSurfaceDecal('vitals_monitor_screen', monBody, matMonitorDecal, [0.215 * S, 0.135 * S], { face: '+z', surfaceOffset: 0.0045, parent: monBody });
    }

    // ---- 10. Sockets & Colliders ----
    addSocket('tabletop_center', animGroup, [0, L.deckY + L.mattressH, 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [0, L.deckY + L.mattressH, 0.04 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', trayOff, [0, 0.01 * S, -L.trayD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, L.mattressH + 0.02 * S, -L.backLen * 0.48], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([baseShroud, mainFrame, seatMattress], { name: 'col_stretcher_body', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (ivPoleGroup) {
        addAutoCollider(ivPoleGroup, { name: 'col_stretcher_iv_rig', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}