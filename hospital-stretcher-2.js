// Asset: hospital_stretcher | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical ambulance gurney with hydraulic X-frame lift, articulated backrest, folding side rails, sliding chart tray, O2 cylinder & ICU vitals monitor.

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
    affordances: ['medical_gurney', 'articulated_backrest', 'collapsible_rails', 'openable_drawer'],
    sceneTags: ['stretcher', 'gurney', 'hospital', 'medical', 'clinic', 'emergency', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'ems_rescue_red', 'pediatric_sky'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        lengthSpan: { type: 'number', group: 'proportion', default: 1.95, min: 1.75, max: 2.15, step: 0.10 },
        equipTier: { type: 'select', group: 'structure', default: 'icu_full', options: ['basic', 'ems_o2', 'icu_full'] },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'ICU Clinical Stretcher', values: { colorway: 'clinical_teal', accentColor: '', lengthSpan: 1.95, equipTier: 'icu_full', openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Basic Transport Gurney', values: { colorway: 'pediatric_sky', accentColor: '', lengthSpan: 1.75, equipTier: 'basic', openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'EMS Rapid Response', values: { colorway: 'ems_rescue_red', accentColor: '', lengthSpan: 2.15, equipTier: 'icu_full', openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ward Telemetry', values: { colorway: 'clinical_teal', accentColor: '#00E5FF', lengthSpan: 1.85, equipTier: 'icu_full', openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ambulance O2 Gurney', values: { colorway: 'ems_rescue_red', accentColor: '#FF9E2C', lengthSpan: 2.05, equipTier: 'ems_o2', openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medical_crash_cart', 'iv_infusion_stand', 'hospital_privacy_screen', 'defibrillator_station'],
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

    const colorway = pick(options.colorway, ['clinical_teal', 'ems_rescue_red', 'pediatric_sky'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const lengthSpan = clamp(options.lengthSpan, 1.75, 2.15, 1.95);
    const equipTier = pick(options.equipTier, ['basic', 'ems_o2', 'icu_full'], 'icu_full');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, lengthSpan, equipTier, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });
    const smooth = roleProfile.smoothness || 2.45;

    const PALETTES = {
        clinical_teal: { shell: '#EEF4F7', mattress: '#2A8C94', accent: '#E04B5A', frame: '#B8C4D0', dark: '#353C46', pillow: '#FFF8EC', strap: '#2A333D', o2: '#2F8F5B', glow: '#00E5FF' },
        ems_rescue_red: { shell: '#F2F4F6', mattress: '#C93B4B', accent: '#F2A922', frame: '#C2CDD8', dark: '#2E333B', pillow: '#FFF6E5', strap: '#232830', o2: '#2E8B57', glow: '#FF9E2C' },
        pediatric_sky: { shell: '#F5F9FC', mattress: '#3C8AD6', accent: '#FF7A59', frame: '#C6D2DE', dark: '#3B4452', pillow: '#FFFDF5', strap: '#2F3B4C', o2: '#3B9E6A', glow: '#38E8FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasO2 = equipTier === 'ems_o2' || equipTier === 'icu_full';
    const hasIcu = equipTier === 'icu_full';

    const L = strictLayout({
        S,
        deckW: 0.76 * S,
        deckL: lengthSpan * S,
        halfW: 0.38 * S,
        halfL: lengthSpan * 0.5 * S,
        rWheel: 0.082 * S,
        wheelW: 0.042 * S,
        baseY: 0.21 * S,
        baseH: 0.068 * S,
        baseW: 0.64 * S,
        baseL: (lengthSpan - 0.36) * S,
        deckY: 0.72 * S,
        frameH: 0.056 * S,
        mattressH: 0.095 * S,
        mattressTopY: 0.84 * S,
        hingeZ: -lengthSpan * 0.11 * S,
        backLen: lengthSpan * 0.37 * S,
        lowerLen: lengthSpan * 0.57 * S,
        railH: 0.26 * S,
        railL: lengthSpan * 0.56 * S,
        drawerW: 0.42 * S,
        drawerH: 0.095 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.26 * S,
        rTank: 0.068 * S,
        tankLen: 0.56 * S,
        rPole: 0.015 * S,
        poleH: 1.02 * S,
        hasO2,
        hasIcu
    });

    const matShell = makeMat('mat_stretcher_shell', 'primary_surface', { color: pal.shell, roughness: 0.40, metalness: 0.06 });
    const matMattress = makeMat('mat_stretcher_mattress', 'cloth_accent', { color: pal.mattress, roughness: 0.76, metalness: 0.02, microKind: 'leather' });
    const matPillow = makeMat('mat_stretcher_pillow', 'cloth_accent', { color: pal.pillow, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matAccent = makeMat('mat_stretcher_accent', 'secondary_trim', { color: pal.accent, roughness: 0.44, metalness: 0.08 });
    const matMetal = makeMat('mat_stretcher_steel', 'metal_hardware', { color: pal.frame, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matChrome = makeMat('mat_stretcher_chrome', 'metal_hardware', { color: '#DDE6EE', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92 });
    const matBrass = makeMat('mat_stretcher_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88 });
    const matRubber = makeMat('mat_stretcher_rubber', 'secondary_trim', { color: pal.dark, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y' });
    const matDarkTrim = makeMat('mat_stretcher_dark', 'secondary_trim', { color: pal.strap, roughness: 0.78, metalness: 0.04, microKind: 'cloth_fold' });
    const matO2 = makeMat('mat_stretcher_o2', 'primary_surface', { color: pal.o2, roughness: 0.36, metalness: 0.14 });
    const matGlass = makeMat('mat_stretcher_iv_bag', 'glass_clear', { color: '#B8ECFA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.62, depthWrite: false });
    const matGlow = makeMat('mat_stretcher_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const placardDecalMat = makeCanvasDecal('mat_stretcher_placard', (ctx, w, h) => {
        ctx.fillStyle = '#F2F6FA';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(0, 0, w, h * 0.28);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EMS TRIAGE', w * 0.5, h * 0.14, w * 0.86);
        ctx.fillStyle = '#2B3540';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('UNIT 04', w * 0.5, h * 0.58, w * 0.86);
        ctx.fillStyle = '#5A6878';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MAX LOAD 250 KG', w * 0.5, h * 0.84, w * 0.86);
    }, { width: 256, height: 192, roughness: 0.42, transparent: false });

    const crossDecalMat = makeCanvasDecal('mat_stretcher_cross', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D93848';
        ctx.fillRect(w * 0.40, h * 0.22, w * 0.20, h * 0.56);
        ctx.fillRect(w * 0.22, h * 0.40, w * 0.56, h * 0.20);
    }, { size: 256, roughness: 0.45, clipCircle: true });

    const gaugeDecalMat = makeCanvasDecal('mat_o2_gauge_dial', (ctx, w, h) => {
        ctx.fillStyle = '#F8FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2C3540';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#2F9E5B';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 1.65);
        ctx.stroke();
        ctx.strokeStyle = '#E04B5A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.65, Math.PI * 2.15);
        ctx.stroke();
        ctx.strokeStyle = '#1E242B';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.30);
        ctx.stroke();
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 30px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('O2 PSI', w * 0.5, h * 0.78, w * 0.60);
    }, { size: 256, roughness: 0.20, clipCircle: true });

    const monitorDecalMat = makeCanvasDecal('mat_vitals_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1821';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C3144';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 48) {
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }
        ctx.strokeStyle = '#2DF28A';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(20, h * 0.34);
        ctx.lineTo(95, h * 0.34);
        ctx.lineTo(120, h * 0.14);
        ctx.lineTo(145, h * 0.50);
        ctx.lineTo(170, h * 0.28);
        ctx.lineTo(250, h * 0.34);
        ctx.lineTo(275, h * 0.14);
        ctx.lineTo(300, h * 0.48);
        ctx.lineTo(325, h * 0.34);
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(20, h * 0.74);
        for (let x = 20; x <= 325; x += 10) {
            ctx.lineTo(x, h * 0.74 + Math.sin(x * 0.08) * 20);
        }
        ctx.stroke();
        ctx.fillStyle = '#2DF28A';
        ctx.font = 'bold 64px sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('78', w - 24, h * 0.38, 140);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('HR BPM', w - 24, h * 0.16, 140);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 56px sans-serif';
        ctx.fillText('99%', w - 24, h * 0.80, 140);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('SpO2', w - 24, h * 0.58, 140);
    }, {
        width: 512, height: 320, roughness: 0.14, transparent: false,
        emissive: '#103846', emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: '#103846', dayEmissiveIntensity: 0.45,
        nightEmissive: '#1ED6FF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stretcher_shell) matByName.mat_stretcher_shell.color.set(p.shell);
        if (matByName.mat_stretcher_mattress) matByName.mat_stretcher_mattress.color.set(p.mattress);
        if (matByName.mat_stretcher_accent) matByName.mat_stretcher_accent.color.set(p.accent);
        if (matByName.mat_stretcher_pillow) matByName.mat_stretcher_pillow.color.set(p.pillow);
        if (matByName.mat_stretcher_glow) {
            matByName.mat_stretcher_glow.color.set(g);
            setDayEmissive(matByName.mat_stretcher_glow, g, 0.30);
            setNightEmissive(matByName.mat_stretcher_glow, g, 1.55);
        }
    });

    // 1. Lower Wheeled Chassis & 4 Heavy-Duty Swivel Casters
    const baseChassis = markNamedPart(makeMesh('stretcher_base_chassis', bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseL, 0.022 * S, 2, smooth)), matShell));
    baseChassis.position.set(0, L.baseY, 0);
    animGroup.add(baseChassis);

    const baseTray = markNamedPart(makeMesh('stretcher_lower_pan', makeRecessedPanel(L.baseW - 0.10 * S, 0.055 * S, L.baseL - 0.24 * S, 0.026 * S, 0.036 * S, 0.008 * S, { upAxis: '+y' }), matShell));
    baseTray.position.set(0, L.baseY + L.baseH * 0.5 + 0.018 * S, 0);
    animGroup.add(baseTray);

    const tireGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.84, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.28], [L.rWheel, L.wheelW * 0.28],
        [L.rWheel * 0.84, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 14);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.56], [L.rWheel * 0.46, -L.wheelW * 0.56],
        [L.rWheel * 0.52, -L.wheelW * 0.36], [L.rWheel * 0.52, L.wheelW * 0.36],
        [L.rWheel * 0.46, L.wheelW * 0.56], [0, L.wheelW * 0.56]
    ], 12);
    const stemGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.024 * S, 0.068 * S], [0, 0.068 * S]
    ], 10);
    const bumperGeo = makeLatheProfile([
        [0, -0.022 * S], [0.054 * S, -0.022 * S], [0.062 * S, 0],
        [0.054 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);

    const casterX = L.baseW * 0.5 - 0.075 * S;
    const casterZ = L.baseL * 0.5 - 0.085 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * casterX;
            const cz = sz * casterZ;
            const wheel = markNamedPart(makeMesh(`caster_wheel_${tag}`, tireGeo, matRubber));
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(cx, L.rWheel, cz);
            const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matMetal);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(cx, L.rWheel, cz);
            const fork = makeMesh(`caster_fork_${tag}`, makeRoundedBox(L.wheelW + 0.024 * S, 0.095 * S, 0.064 * S, 0.010 * S, 2, 2.5), matMetal);
            fork.position.set(cx, L.rWheel + 0.052 * S, cz);
            const stem = makeMesh(`caster_stem_${tag}`, stemGeo, matChrome);
            stem.position.set(cx, L.rWheel + 0.085 * S, cz);
            const lowBump = makeMesh(`base_bumper_${tag}`, bumperGeo, matRubber);
            lowBump.position.set(sx * (L.baseW * 0.5 - 0.01 * S), L.baseY, sz * (L.baseL * 0.5 - 0.01 * S));
            animGroup.add(wheel, hub, fork, stem, lowBump);

            if (sz < 0) {
                const brakeTab = makeMesh(`caster_brake_${tag}`, makeRoundedBox(0.036 * S, 0.016 * S, 0.058 * S, 0.005 * S, 1, 2.5), matAccent);
                brakeTab.position.set(cx, L.rWheel + 0.062 * S, cz - 0.042 * S);
                brakeTab.rotation.x = 0.28;
                animGroup.add(brakeTab);
            }
        }
        const pedal = makeMesh(`hydraulic_pedal_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.075 * S, 0.024 * S, 0.14 * S, 0.008 * S, 2, 2.5), matAccent);
        pedal.position.set(sx * (L.baseW * 0.5 + 0.025 * S), L.baseY - 0.012 * S, 0.02 * S);
        animGroup.add(pedal);
    }
    tireGeo.dispose(); hubGeo.dispose(); stemGeo.dispose();

    // 2. Hydraulic X-Frame Lift Undercarriage & Twin Central Cylinders
    const xBotY = L.baseY + L.baseH * 0.45;
    const xTopY = L.deckY - L.frameH * 0.35;
    const xMidY = (xBotY + xTopY) * 0.5;
    const xSpanZ = L.baseL * 0.34;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fx = sgn * (L.baseW * 0.34);
        makeStrutBetween(`xframe_arm_a_${tag}`, [fx, xBotY, -xSpanZ], [fx, xTopY, xSpanZ], 0.022 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
        makeStrutBetween(`xframe_arm_b_${tag}`, [fx + sgn * 0.024 * S, xBotY, xSpanZ], [fx + sgn * 0.024 * S, xTopY, -xSpanZ], 0.022 * S, matMetal, { parent: animGroup, embed: 0.02 * S });
    }
    makeStrutBetween('xframe_center_axle', [-L.baseW * 0.39, xMidY, 0], [L.baseW * 0.39, xMidY, 0], 0.024 * S, matChrome, { parent: animGroup, embed: 0.01 * S });

    const cylBarrelGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.28 * S], [0, 0.28 * S]], 12);
    const cylRodGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.26 * S], [0, 0.26 * S]], 10);
    for (const cz of [-0.14 * S, 0.14 * S]) {
        const tag = cz > 0 ? 'f' : 'b';
        const barrel = markNamedPart(makeMesh(`lift_cylinder_${tag}`, cylBarrelGeo, matDarkTrim));
        barrel.position.set(0, xBotY - 0.01 * S, cz);
        const rod = makeMesh(`lift_piston_${tag}`, cylRodGeo, matChrome);
        rod.position.set(0, xBotY + 0.25 * S, cz);
        animGroup.add(barrel, rod);
    }
    cylBarrelGeo.dispose(); cylRodGeo.dispose();

    // 3. Upper Litter Frame, Corner Bumpers & Push Bars
    const litterFrame = markNamedPart(makeMesh('stretcher_litter_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.frameH, L.deckL, 0.018 * S, 2, smooth)), matMetal));
    litterFrame.position.set(0, L.deckY, 0);
    animGroup.add(litterFrame);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const upBump = makeMesh(`deck_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
            upBump.position.set(sx * (L.halfW + 0.008 * S), L.deckY, sz * (L.halfL + 0.004 * S));
            animGroup.add(upBump);
        }
    }
    bumperGeo.dispose();

    const rearHandlePts = [
        [-L.halfW + 0.09 * S, L.deckY, -L.halfL + 0.02 * S],
        [-L.halfW + 0.09 * S, L.deckY + 0.18 * S, -L.halfL - 0.08 * S],
        [-L.halfW + 0.14 * S, L.deckY + 0.24 * S, -L.halfL - 0.11 * S],
        [L.halfW - 0.14 * S, L.deckY + 0.24 * S, -L.halfL - 0.11 * S],
        [L.halfW - 0.09 * S, L.deckY + 0.18 * S, -L.halfL - 0.08 * S],
        [L.halfW - 0.09 * S, L.deckY, -L.halfL + 0.02 * S]
    ];
    const rearPushBar = markNamedPart(makeMesh('stretcher_push_bar_rear', makeTaperedTube(rearHandlePts, 0.016 * S, 18, 10), matChrome));
    const rearGripL = makeMesh('push_grip_l', makeRoundedBox(0.14 * S, 0.038 * S, 0.038 * S, 0.014 * S, 2, 2.4), matRubber);
    rearGripL.position.set(L.halfW - 0.19 * S, L.deckY + 0.24 * S, -L.halfL - 0.11 * S);
    const rearGripR = makeMesh('push_grip_r', makeRoundedBox(0.14 * S, 0.038 * S, 0.038 * S, 0.014 * S, 2, 2.4), matRubber);
    rearGripR.position.set(-L.halfW + 0.19 * S, L.deckY + 0.24 * S, -L.halfL - 0.11 * S);
    animGroup.add(rearPushBar, rearGripL, rearGripR);

    const rearPlacard = markNamedPart(makeMesh('rear_triage_placard', makeRoundedBox(0.24 * S, 0.16 * S, 0.018 * S, 0.006 * S, 2, 2.5), matShell));
    rearPlacard.position.set(0, L.deckY + 0.12 * S, -L.halfL - 0.085 * S);
    animGroup.add(rearPlacard);
    mountSurfaceDecal('decal_rear_placard', rearPlacard, placardDecalMat, [0.21 * S, 0.135 * S], { face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto' });

    const frontHandlePts = [
        [-L.halfW + 0.11 * S, L.deckY, L.halfL - 0.02 * S],
        [-L.halfW + 0.11 * S, L.deckY + 0.09 * S, L.halfL + 0.07 * S],
        [L.halfW - 0.11 * S, L.deckY + 0.09 * S, L.halfL + 0.07 * S],
        [L.halfW - 0.11 * S, L.deckY, L.halfL - 0.02 * S]
    ];
    const frontPushBar = markNamedPart(makeMesh('stretcher_push_bar_front', makeTaperedTube(frontHandlePts, 0.015 * S, 14, 10), matChrome));
    animGroup.add(frontPushBar);

    // 4. Lower Mattress + Buckled Patient Restraint Straps
    const lowerMatZ = L.hingeZ + L.lowerLen * 0.5 + 0.015 * S;
    const deckTopY = L.deckY + L.frameH * 0.5;
    const mattressLower = markNamedPart(makeMesh('mattress_lower', makeRoundedBox(L.deckW - 0.06 * S, L.mattressH, L.lowerLen, 0.036 * S, 3, 2.2), matMattress));
    mattressLower.position.set(0, deckTopY + L.mattressH * 0.5 - 0.006 * S, lowerMatZ);
    animGroup.add(mattressLower);

    for (const [idx, sz] of [L.hingeZ + L.lowerLen * 0.28, L.hingeZ + L.lowerLen * 0.68].entries()) {
        const strapBand = makeMesh(`patient_strap_${idx + 1}`, makeRoundedBox(L.deckW - 0.044 * S, L.mattressH + 0.016 * S, 0.056 * S, 0.012 * S, 2, 2.5), matDarkTrim);
        strapBand.position.set(0, deckTopY + L.mattressH * 0.5 - 0.004 * S, sz);
        const buckle = makeMesh(`strap_buckle_${idx + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.070 * S, 0.006 * S, 2, 2.5)), matMetal);
        buckle.position.set(0.02 * S, deckTopY + L.mattressH + 0.012 * S, sz);
        const latchBtn = makeMesh(`strap_latch_${idx + 1}`, makeRoundedBox(0.032 * S, 0.008 * S, 0.036 * S, 0.003 * S, 1, 2.5), matAccent);
        latchBtn.position.set(0.02 * S, deckTopY + L.mattressH + 0.024 * S, sz);
        animGroup.add(strapBand, buckle, latchBtn);
    }

    // 5. Articulated Hinged Backrest (`backrest_pivot` -> `backrest_offset`)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, deckTopY, L.hingeZ], {
        role: 'backrest_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 62] }, defaultOpenRatio: openAmount
    }));
    const backTiltRad = openAmount * (54 * Math.PI / 180);
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_offset', { rot: [backTiltRad, 0, 0] });

    const backPan = markNamedPart(makeMesh('backrest_backing_pan', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.09 * S, 0.024 * S, L.backLen, 0.008 * S, 2, smooth)), matShell));
    backPan.position.set(0, 0.012 * S, -L.backLen * 0.5 - 0.01 * S);
    const backMattress = markNamedPart(makeMesh('mattress_backrest', makeRoundedBox(L.deckW - 0.06 * S, L.mattressH, L.backLen, 0.036 * S, 3, 2.2), matMattress));
    backMattress.position.set(0, 0.020 * S + L.mattressH * 0.5, -L.backLen * 0.5 - 0.01 * S);
    const headPillow = markNamedPart(makeMesh('stretcher_pillow', makeRoundedBox(L.deckW * 0.62, 0.072 * S, 0.24 * S, 0.032 * S, 3, 2.15), matPillow));
    headPillow.position.set(0, 0.020 * S + L.mattressH + 0.028 * S, -L.backLen * 0.72);
    backrestOff.add(backPan, backMattress, headPillow);

    for (const sgn of [-1, 1]) {
        const bx = sgn * (L.halfW - 0.14 * S);
        makeStrutBetween(`backrest_ratchet_${sgn > 0 ? 'l' : 'r'}`, [bx, 0.005 * S, -L.backLen * 0.58], [bx, -0.045 * S, -L.backLen * 0.20], 0.012 * S, matChrome, { parent: backrestOff, embed: 0.012 * S });
    }

    // 6. Folding Side Safety Guardrails (`rail_l_pivot`, `rail_r_pivot`)
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railPivot = markNamedPart(mountPivotAtLocal(`rail_${tag}_pivot`, animGroup, [sgn * (L.halfW + 0.016 * S), L.deckY + 0.01 * S, 0.02 * S], {
            role: 'safety_rail_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-110, 0] : [0, 110] }, defaultOpenRatio: 0
        }));
        const railOff = makeOffsetGroup(railPivot, `rail_${tag}_offset`, { rot: [0, 0, 0] });
        const railTop = markNamedPart(makeMesh(`guardrail_top_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.038 * S, L.railL, 0.014 * S, 2, 2.4)), matShell));
        railTop.position.set(0, L.railH, 0);
        const railMid = makeMesh(`guardrail_mid_${tag}`, makeRoundedBox(0.024 * S, 0.024 * S, L.railL - 0.08 * S, 0.008 * S, 2, 2.5), matChrome);
        railMid.position.set(0, L.railH * 0.48, 0);
        const latchKnob = makeMesh(`guardrail_latch_${tag}`, makeRoundedBox(0.038 * S, 0.034 * S, 0.068 * S, 0.008 * S, 2, 2.4), matAccent);
        latchKnob.position.set(sgn * 0.008 * S, L.railH * 0.48, L.railL * 0.28);
        railOff.add(railTop, railMid, latchKnob);
        for (const [bIdx, bz] of [-L.railL * 0.40, 0, L.railL * 0.40].entries()) {
            makeStrutBetween(`guardrail_post_${tag}_${bIdx + 1}`, [0, -0.01 * S, bz], [0, L.railH, bz], 0.013 * S, matChrome, { parent: railOff, embed: 0.012 * S });
        }
    }

    // 7. Foot-End Sliding Utility Chart Drawer (`drawer_tray_pivot`, prismatic_slide)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tray_pivot', animGroup, [0, L.deckY - L.frameH * 0.5 - L.drawerH * 0.52, L.halfL - 0.06 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_tray_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('utility_drawer_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.74, 0.006 * S, { upAxis: '+y' }), matShell));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh('utility_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matAccent);
    drawerFace.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('utility_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.6)), matChrome);
    drawerPull.position.set(0, 0, 0.026 * S);
    drawerOff.add(drawerBox, drawerFace, drawerPull);

    // 8. Optional Tier 2+: Under-Deck O2 Cylinder + Pressure Gauge + Rear Trauma Pouch
    if (L.hasO2) {
        const tankGeo = makeLatheProfile([
            [0, -L.tankLen * 0.5], [L.rTank * 0.85, -L.tankLen * 0.5],
            [L.rTank, -L.tankLen * 0.42], [L.rTank, L.tankLen * 0.30],
            [L.rTank * 0.65, L.tankLen * 0.44], [0.022 * S, L.tankLen * 0.5],
            [0, L.tankLen * 0.5]
        ], 14);
        const o2Tank = markNamedPart(makeMesh('oxygen_cylinder_tank', tankGeo, matO2));
        o2Tank.rotation.x = Math.PI * 0.5;
        o2Tank.position.set(-0.14 * S, L.baseY + L.baseH * 0.5 + L.rTank + 0.010 * S, -0.04 * S);
        animGroup.add(o2Tank);
        tankGeo.dispose();

        const regBlock = makeMesh('o2_regulator_valve', bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.072 * S, 0.010 * S, 2, 2.5)), matBrass);
        regBlock.position.set(-0.14 * S, L.baseY + L.baseH * 0.5 + L.rTank + 0.012 * S, L.tankLen * 0.5 - 0.01 * S);
        const gaugeGeo = makeLatheProfile([[0, -0.014 * S], [0.036 * S, -0.014 * S], [0.036 * S, 0.014 * S], [0, 0.014 * S]], 14);
        const gaugeBody = markNamedPart(makeMesh('o2_pressure_gauge', gaugeGeo, matChrome));
        gaugeBody.rotation.x = Math.PI * 0.5;
        gaugeBody.position.set(-0.14 * S, L.baseY + L.baseH * 0.5 + L.rTank + 0.052 * S, L.tankLen * 0.5 + 0.012 * S);
        animGroup.add(regBlock, gaugeBody);
        gaugeGeo.dispose();
        mountSurfaceDecal('decal_o2_gauge', gaugeBody, gaugeDecalMat, [0.062 * S, 0.062 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' });

        const traumaBag = markNamedPart(makeMesh('rear_trauma_pouch', makeRoundedBox(0.24 * S, 0.22 * S, 0.11 * S, 0.026 * S, 2, 2.3), matAccent));
        traumaBag.position.set(-L.halfW + 0.20 * S, L.deckY - 0.04 * S, -L.halfL - 0.07 * S);
        animGroup.add(traumaBag);
        mountSurfaceDecal('decal_trauma_cross', traumaBag, crossDecalMat, [0.12 * S, 0.12 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' });
    }

    // 9. Optional Tier 3 (ICU Full): Asymmetric IV Pole + Saline Bag + Vitals Monitor
    if (L.hasIcu) {
        const poleX = L.halfW - 0.035 * S;
        const poleZ = -L.halfL + 0.08 * S;
        const poleSocket = makeMesh('iv_pole_socket', makeRoundedBox(0.058 * S, 0.11 * S, 0.058 * S, 0.012 * S, 2, 2.5), matDarkTrim);
        poleSocket.position.set(poleX, L.deckY + 0.03 * S, poleZ);
        const poleGeo = makeLatheProfile([
            [0, 0], [L.rPole * 1.35, 0], [L.rPole * 1.35, L.poleH * 0.45],
            [L.rPole, L.poleH * 0.47], [L.rPole, L.poleH], [0, L.poleH]
        ], 10);
        const ivPole = markNamedPart(makeMesh('iv_infusion_pole', poleGeo, matChrome));
        ivPole.position.set(poleX, L.deckY + 0.04 * S, poleZ);
        animGroup.add(poleSocket, ivPole);
        poleGeo.dispose();

        const topPoleY = L.deckY + 0.04 * S + L.poleH;
        const hookPts = [
            [poleX - 0.11 * S, topPoleY - 0.04 * S, poleZ],
            [poleX - 0.08 * S, topPoleY + 0.03 * S, poleZ],
            [poleX, topPoleY, poleZ],
            [poleX + 0.08 * S, topPoleY + 0.03 * S, poleZ],
            [poleX + 0.11 * S, topPoleY - 0.04 * S, poleZ]
        ];
        const ivHook = makeMesh('iv_pole_hook', makeTaperedTube(hookPts, 0.008 * S, 14, 8), matChrome);
        const ivBag = markNamedPart(makeMesh('iv_saline_bag', makeRoundedBox(0.11 * S, 0.19 * S, 0.048 * S, 0.020 * S, 2, 2.2), matGlass));
        ivBag.position.set(poleX - 0.095 * S, topPoleY - 0.14 * S, poleZ);
        const ivLabel = makeMesh('iv_fluid_core', makeRoundedBox(0.082 * S, 0.11 * S, 0.026 * S, 0.010 * S, 1, 2.4), matShell);
        ivLabel.position.set(poleX - 0.095 * S, topPoleY - 0.155 * S, poleZ);
        animGroup.add(ivHook, ivBag, ivLabel);

        const monX = poleX + 0.06 * S;
        const monY = L.deckY + 0.48 * S;
        const monZ = poleZ + 0.14 * S;
        makeStrutBetween('monitor_clamp_arm', [poleX, monY - 0.02 * S, poleZ], [monX, monY - 0.02 * S, monZ - 0.04 * S], 0.016 * S, matDarkTrim, { parent: animGroup, embed: 0.015 * S });
        const monGroup = K.makeGroup('vitals_monitor_unit');
        monGroup.position.set(monX, monY, monZ);
        monGroup.rotation.set(-0.14, 0.42, 0);
        const monBody = markNamedPart(makeMesh('vitals_monitor_body', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.21 * S, 0.095 * S, 0.018 * S, 2, smooth)), matShell));
        const monBezel = makeMesh('vitals_monitor_bezel', makeRecessedPanel(0.24 * S, 0.155 * S, 0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S), matDarkTrim);
        monBezel.position.set(0, 0.006 * S, 0.044 * S);
        const monLed = makeMesh('vitals_status_led', makeRoundedBox(0.10 * S, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5), matGlow, false);
        monLed.position.set(0, 0.106 * S, 0.012 * S);
        monGroup.add(monBody, monBezel, monLed);
        animGroup.add(monGroup);
        mountSurfaceDecal('decal_vitals_screen', monBezel, monitorDecalMat, [0.205 * S, 0.122 * S], { face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.0045 });
    }

    // 10. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.mattressTopY, 0.16 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, L.mattressH + 0.025 * S, -L.backLen * 0.45], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([baseChassis, baseTray], { name: 'col_stretcher_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([litterFrame, mattressLower], { name: 'col_stretcher_deck', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}