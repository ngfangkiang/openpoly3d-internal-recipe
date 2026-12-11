// Asset: hospital_stretcher | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Blueprint: Wheeled clinical gurney with hydraulic lift columns, articulated backrest + gas piston,
// foldable side safety rails, recessed O2/storage deck, rear chart board, and optional IV stand.

export const meta = {
    id: 'hospital_stretcher',
    name: 'Hospital Stretcher',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_stretcher', 'patient_bed', 'wheeled_gurney', 'articulated_backrest', 'foldable_rails'],
    sceneTags: ['hospital', 'stretcher', 'gurney', 'medical', 'clinic', 'emergency', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'trauma_red', 'triage_teal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bedLength: { type: 'number', group: 'proportion', default: 1.96, min: 1.76, max: 2.16, step: 0.10 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.25, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical ER Stretcher', values: { colorway: 'clinical_white', accentColor: '', bedLength: 1.96, hasIvPole: true, openAmount: 0.25, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Triage Gurney', values: { colorway: 'triage_teal', accentColor: '', bedLength: 1.76, hasIvPole: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Trauma ICU Stretcher', values: { colorway: 'trauma_red', accentColor: '', bedLength: 2.16, hasIvPole: true, openAmount: 0.80, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Ward Standby', values: { colorway: 'clinical_white', accentColor: '#00E5FF', bedLength: 1.96, hasIvPole: true, openAmount: 0.50, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Transfer Mode Flat', values: { colorway: 'triage_teal', accentColor: '#FF9E2C', bedLength: 2.06, hasIvPole: false, openAmount: 1.0, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['iv_infusion_stand', 'hospital_bedside_cabinet', 'vital_signs_monitor', 'crash_cart_medical'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'trauma_red', 'triage_teal'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bedLength = clamp(options.bedLength, 1.76, 2.16, 1.96);
    const hasIvPole = options.hasIvPole !== undefined ? Boolean(options.hasIvPole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bedLength, hasIvPole, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { shell: '#EEF3F7', mattress: '#2F6FD6', accent: '#C93B4B', pillow: '#F7FAFD', steel: '#C2CDD8', dark: '#363D47', tank: '#3B8C5A', glow: '#00E5FF' },
        trauma_red: { shell: '#E7ECF1', mattress: '#394350', accent: '#D63848', pillow: '#F5F7FA', steel: '#B8C4D0', dark: '#2A3038', tank: '#2E7D4F', glow: '#FF9E2C' },
        triage_teal: { shell: '#E9F2F2', mattress: '#2A7F86', accent: '#E07A3A', pillow: '#F6FBF9', steel: '#BFCBD6', dark: '#323B42', tank: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const bedLen = bedLength * S;
    const bedW = 0.78 * S;
    const rWheel = 0.082 * S;
    const baseBotY = rWheel * 2.0 + 0.018 * S;
    const baseH = 0.115 * S;
    const baseTopY = baseBotY + baseH;
    const deckFrameY = 0.615 * S;
    const deckThick = 0.068 * S;
    const deckTopY = deckFrameY + deckThick * 0.5;
    const padThick = 0.115 * S;
    const mattressTopY = deckTopY + padThick;
    const hingeZ = -0.08 * S;
    const halfLen = bedLen * 0.5;
    const backLen = (halfLen - hingeZ) - 0.06 * S;
    const lowerLen = (halfLen + hingeZ) - 0.04 * S;

    const L = strictLayout({
        S, bedLen, bedW, halfLen, halfW: bedW * 0.5,
        rWheel, wheelW: 0.044 * S,
        casterX: bedW * 0.36, casterZ: bedLen * 0.33,
        baseBotY, baseH, baseTopY, baseW: bedW * 0.86, baseLen: bedLen * 0.76,
        deckFrameY, deckThick, deckTopY, padThick, mattressTopY,
        hingeZ, backLen, lowerLen, backW: bedW - 0.14 * S,
        railLen: bedLen * 0.52, railH: 0.255 * S,
        rBumper: 0.056 * S, rTank: 0.062 * S, tankLen: 0.48 * S,
        rPole: 0.015 * S, ivTopY: 1.66 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.42)
    });

    const matShell = makeMat('mat_stretcher_shell', 'primary_surface', { color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: 'subtle' });
    const matMattress = makeMat('mat_stretcher_mattress', 'secondary_trim', { color: pal.mattress, roughness: 0.52, metalness: 0.03, microKind: 'leather' });
    const matPillow = makeMat('mat_stretcher_pillow', 'cloth_accent', { color: pal.pillow, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matAccent = makeMat('mat_stretcher_accent', 'cloth_accent', { color: pal.accent, roughness: 0.46, metalness: 0.05 });
    const matSteel = makeMat('mat_stretcher_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matDark = makeMat('mat_stretcher_rubber', 'secondary_trim', { color: pal.dark, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matBrass = makeMat('mat_stretcher_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matTank = makeMat('mat_stretcher_tank', 'primary_surface', { color: pal.tank, roughness: 0.34, metalness: 0.18 });
    const matGlass = makeMat('mat_stretcher_iv_bag', 'glass_clear', {
        color: '#D4F1FF', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.48, depthWrite: false, side: THREE.FrontSide
    });
    const matSaline = makeMat('mat_stretcher_saline', 'primary_surface', { color: '#8FD3F4', roughness: 0.16, metalness: 0.04 });
    const matGlow = makeMat('mat_stretcher_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    const chartDecalMat = makeCanvasDecal('mat_patient_chart_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F6FAFD';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#2F6FD6';
        ctx.fillRect(0, 0, w, Math.round(h * 0.19));
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ER TRIAGE CHART', w * 0.5, Math.round(h * 0.125), w * 0.86);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.08, h * 0.24, w * 0.16, h * 0.045);
        ctx.fillRect(w * 0.138, h * 0.205, w * 0.044, h * 0.115);
        ctx.fillStyle = '#24303D';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('UNIT: BAY-04', w * 0.30, h * 0.285, w * 0.62);
        ctx.strokeStyle = '#00A8C6';
        ctx.lineWidth = 6;
        ctx.beginPath();
        const pts = [0.08, 0.20, 0.27, 0.33, 0.40, 0.46, 0.55, 0.64, 0.72, 0.82, 0.92];
        const ys = [0.54, 0.54, 0.48, 0.36, 0.64, 0.52, 0.54, 0.50, 0.38, 0.61, 0.54];
        pts.forEach((px, i) => (i === 0 ? ctx.moveTo(w * px, h * ys[i]) : ctx.lineTo(w * px, h * ys[i])));
        ctx.stroke();
        ctx.fillStyle = '#4B5868';
        ctx.fillRect(w * 0.08, h * 0.72, w * 0.84, 5);
        ctx.fillRect(w * 0.08, h * 0.81, w * 0.66, 5);
        ctx.fillRect(w * 0.08, h * 0.89, w * 0.74, 5);
    }, { width: 512, height: 512, roughness: 0.42, transparent: false });

    const badgeDecalMat = makeCanvasDecal('mat_stretcher_badge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.10, h * 0.40, w * 0.22, h * 0.20);
        ctx.fillRect(w * 0.17, h * 0.22, w * 0.08, h * 0.56);
        ctx.fillStyle = '#1E2A38';
        ctx.font = 'bold 40px sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('EMS-04', w * 0.38, h * 0.62, w * 0.54);
    }, { width: 256, height: 128, roughness: 0.35, transparent: false });

    const gaugeDecalMat = makeCanvasDecal('mat_o2_gauge_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F8FBFE';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#2B333D';
        ctx.lineWidth = 12;
        ctx.stroke();
        ctx.strokeStyle = '#3B8C5A';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.75);
        ctx.stroke();
        ctx.strokeStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.75, Math.PI * 2.15);
        ctx.stroke();
        ctx.strokeStyle = '#1F252D';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.30);
        ctx.stroke();
        ctx.fillStyle = '#222830';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('O2', w * 0.5, h * 0.78, w * 0.45);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20 });

    const pumpDecalMat = makeCanvasDecal('mat_iv_pump_decal', (ctx, w, h) => {
        ctx.fillStyle = '#10212E';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('120 mL/h', w * 0.5, h * 0.46, w * 0.86);
        ctx.fillStyle = '#6CE5A0';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('INFUSING', w * 0.5, h * 0.76, w * 0.82);
    }, {
        width: 256, height: 160, roughness: 0.16, transparent: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stretcher_shell) matByName.mat_stretcher_shell.color.set(p.shell);
        if (matByName.mat_stretcher_mattress) matByName.mat_stretcher_mattress.color.set(p.mattress);
        if (matByName.mat_stretcher_pillow) matByName.mat_stretcher_pillow.color.set(p.pillow);
        if (matByName.mat_stretcher_accent) matByName.mat_stretcher_accent.color.set(p.accent);
        if (matByName.mat_stretcher_steel) matByName.mat_stretcher_steel.color.set(p.steel);
        if (matByName.mat_stretcher_rubber) matByName.mat_stretcher_rubber.color.set(p.dark);
        if (matByName.mat_stretcher_tank) matByName.mat_stretcher_tank.color.set(p.tank);
        if (matByName.mat_stretcher_glow) {
            matByName.mat_stretcher_glow.color.set(g);
            setDayEmissive(matByName.mat_stretcher_glow, g, 0.25);
            setNightEmissive(matByName.mat_stretcher_glow, g, 1.50);
        }
        if (matByName.mat_iv_pump_decal) {
            setDayEmissive(matByName.mat_iv_pump_decal, g, 0.25);
            setNightEmissive(matByName.mat_iv_pump_decal, g, 1.15);
        }
    });

    // 1. Molded Lower Base Shroud & Recessed O2/Equipment Storage Bay
    const baseBody = markNamedPart(makeMesh(
        'stretcher_base_shroud',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.baseW, L.baseH, L.baseLen, 0.055 * S, L.baseH * 0.56, 0.012 * S, { upAxis: '+y' })),
        matShell
    ));
    baseBody.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
    animGroup.add(baseBody);

    const baseSkirt = makeMesh('stretcher_base_skirt', makeRoundedBox(L.baseW + 0.024 * S, 0.032 * S, L.baseLen + 0.024 * S, 0.012 * S, 2, L.smooth), matDark);
    baseSkirt.position.set(0, L.baseBotY + 0.016 * S, 0);
    animGroup.add(baseSkirt);

    // 4 Swivel Caster Wheel Assemblies
    const tireGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.72, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34],
        [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.72, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], 14);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.56], [L.rWheel * 0.46, -L.wheelW * 0.56], [L.rWheel * 0.52, 0],
        [L.rWheel * 0.46, L.wheelW * 0.56], [0, L.wheelW * 0.56]
    ], 12);
    const stemGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.068 * S], [0.036 * S, 0.088 * S], [0, 0.088 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.casterX;
            const cz = sz * L.casterZ;
            const wheel = markNamedPart(makeMesh(`caster_wheel_${tag}`, tireGeo, matDark));
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(cx, L.rWheel, cz);
            const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(cx, L.rWheel, cz);
            const fork = makeMesh(`caster_fork_${tag}`, makeRoundedBox(L.wheelW + 0.024 * S, L.rWheel * 1.08, L.rWheel * 1.12, 0.010 * S, 2, 2.5), matSteel);
            fork.position.set(cx, L.rWheel + 0.034 * S, cz);
            const stem = makeMesh(`caster_stem_${tag}`, stemGeo, matSteel);
            stem.position.set(cx, L.rWheel + 0.072 * S, cz);
            animGroup.add(wheel, hub, fork, stem);
        }
    }
    tireGeo.dispose(); hubGeo.dispose(); stemGeo.dispose();

    // Central Brake & Steer Pedal Bars (Foot -Z and Head +Z ends)
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'head' : 'foot';
        const pz = sz * (L.baseLen * 0.5 + 0.028 * S);
        const py = L.baseBotY + 0.026 * S;
        makeStrutBetween(`brake_bar_${tag}`, [-L.casterX * 0.78, py, pz], [L.casterX * 0.78, py, pz], 0.011 * S, matSteel, { parent: animGroup, embed: 0.01 * S });
        makeStrutBetween(`brake_link_l_${tag}`, [L.casterX * 0.58, py, pz], [L.casterX * 0.58, py + 0.02 * S, sz * (L.baseLen * 0.44)], 0.010 * S, matSteel, { parent: animGroup });
        makeStrutBetween(`brake_link_r_${tag}`, [-L.casterX * 0.58, py, pz], [-L.casterX * 0.58, py + 0.02 * S, sz * (L.baseLen * 0.44)], 0.010 * S, matSteel, { parent: animGroup });
        const brakePad = makeMesh(`pedal_brake_${tag}`, makeRoundedBox(0.068 * S, 0.024 * S, 0.044 * S, 0.008 * S, 1, 2.5), matAccent);
        brakePad.position.set(L.casterX * 0.74, py + 0.012 * S, pz + sz * 0.012 * S);
        const steerPad = makeMesh(`pedal_steer_${tag}`, makeRoundedBox(0.068 * S, 0.024 * S, 0.044 * S, 0.008 * S, 1, 2.5), matTank);
        steerPad.position.set(-L.casterX * 0.74, py + 0.012 * S, pz + sz * 0.012 * S);
        animGroup.add(brakePad, steerPad);
    }

    // Pressurized Oxygen Cylinder Assembly on Recessed Lower Tray
    const tankX = 0.14 * S;
    const tankY = L.baseTopY + L.rTank * 0.45;
    const tankZ = -0.04 * S;
    const tankGeo = makeLatheProfile([
        [0, -L.tankLen * 0.5], [L.rTank * 0.75, -L.tankLen * 0.5], [L.rTank, -L.tankLen * 0.42],
        [L.rTank, L.tankLen * 0.34], [L.rTank * 0.65, L.tankLen * 0.46], [L.rTank * 0.28, L.tankLen * 0.50], [0, L.tankLen * 0.50]
    ], 14);
    const o2Tank = markNamedPart(makeMesh('stretcher_o2_tank', tankGeo, matTank));
    o2Tank.rotation.x = -Math.PI * 0.5;
    o2Tank.position.set(tankX, tankY, tankZ);
    tankGeo.dispose();

    const valveGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.022 * S, 0.042 * S], [0.014 * S, 0.056 * S], [0, 0.056 * S]
    ], 10);
    const o2Valve = makeMesh('stretcher_o2_valve', valveGeo, matBrass);
    o2Valve.rotation.x = -Math.PI * 0.5;
    o2Valve.position.set(tankX, tankY, tankZ - L.tankLen * 0.50);
    valveGeo.dispose();

    const gaugeGeo = makeLatheProfile([
        [0, -0.012 * S], [0.028 * S, -0.012 * S], [0.028 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    const o2Gauge = makeMesh('stretcher_o2_gauge', gaugeGeo, matBrass);
    o2Gauge.rotation.x = Math.PI * 0.5;
    o2Gauge.position.set(tankX, tankY + 0.036 * S, tankZ - L.tankLen * 0.54);
    gaugeGeo.dispose();
    animGroup.add(o2Tank, o2Valve, o2Gauge);
    mountSurfaceDecal('decal_o2_gauge', o2Gauge, gaugeDecalMat, [0.046 * S, 0.046 * S], {
        face: '-y', shape: 'circle', surfaceOffset: 0.0045
    });

    for (const cz of [-0.14 * S, 0.14 * S]) {
        const cradle = makeMesh(`o2_cradle_${cz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.rTank * 2.25, 0.048 * S, 0.036 * S, 0.008 * S, 1, 2.5), matDark);
        cradle.position.set(tankX, L.baseTopY - 0.012 * S, tankZ + cz);
        animGroup.add(cradle);
    }

    // 2. Twin Hydraulic Lift Columns & Structural Cross-Braces
    const colOuterGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.064 * S, 0.24 * S], [0.058 * S, 0.26 * S], [0, 0.26 * S]
    ], 14);
    const bootGeo = makeLatheProfile([
        [0, 0], [0.062 * S, 0], [0.050 * S, 0.025 * S], [0.062 * S, 0.050 * S],
        [0.050 * S, 0.075 * S], [0.060 * S, 0.095 * S], [0, 0.095 * S]
    ], 12);
    const ramGeo = makeLatheProfile([
        [0, 0], [0.040 * S, 0], [0.040 * S, 0.25 * S], [0.054 * S, 0.27 * S], [0, 0.27 * S]
    ], 12);

    const colZs = [-L.baseLen * 0.27, L.baseLen * 0.27];
    for (const [idx, cz] of colZs.entries()) {
        const tag = idx === 0 ? 'rear' : 'front';
        const outer = markNamedPart(makeMesh(`hydraulic_col_${tag}`, colOuterGeo, matDark));
        outer.position.set(0, L.baseTopY - 0.04 * S, cz);
        const boot = makeMesh(`hydraulic_boot_${tag}`, bootGeo, matDark);
        boot.position.set(0, L.baseTopY + 0.18 * S, cz);
        const ram = makeMesh(`hydraulic_ram_${tag}`, ramGeo, matSteel);
        ram.position.set(0, L.baseTopY + 0.22 * S, cz);
        animGroup.add(outer, boot, ram);
    }
    colOuterGeo.dispose(); bootGeo.dispose(); ramGeo.dispose();

    makeStrutBetween('chassis_brace_l', [0.08 * S, L.baseTopY + 0.04 * S, colZs[0]], [0.08 * S, L.deckFrameY - 0.02 * S, colZs[1]], 0.016 * S, matSteel, { parent: animGroup, embed: 0.015 * S });
    makeStrutBetween('chassis_brace_r', [-0.08 * S, L.baseTopY + 0.04 * S, colZs[1]], [-0.08 * S, L.deckFrameY - 0.02 * S, colZs[0]], 0.016 * S, matSteel, { parent: animGroup, embed: 0.015 * S });

    // 3. Upper Deck Frame, Corner Roller Bumpers & Localized Status LED Strips
    const deckFrame = markNamedPart(makeMesh(
        'stretcher_deck_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, L.deckThick, L.bedLen, 0.022 * S, 2, L.smooth)),
        matShell
    ));
    deckFrame.position.set(0, L.deckFrameY, 0);
    animGroup.add(deckFrame);

    const deckRailTrim = makeMesh('stretcher_deck_trim', makeRoundedBox(L.bedW + 0.018 * S, 0.026 * S, L.bedLen + 0.014 * S, 0.010 * S, 2, 2.5), matSteel);
    deckRailTrim.position.set(0, L.deckFrameY - 0.008 * S, 0);
    animGroup.add(deckRailTrim);

    // Front (+Z) unit ID badge plaque
    const frontBadgeHost = makeMesh('stretcher_front_badge_plate', makeRoundedBox(0.18 * S, 0.056 * S, 0.016 * S, 0.005 * S, 1, 2.5), matSteel);
    frontBadgeHost.position.set(0, L.deckFrameY, L.halfLen + 0.010 * S);
    animGroup.add(frontBadgeHost);
    mountSurfaceDecal('decal_front_badge', frontBadgeHost, badgeDecalMat, [0.155 * S, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Corner Rubber Roller Bumpers
    const bumperGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rBumper, -0.020 * S], [L.rBumper, 0.020 * S], [0, 0.022 * S]
    ], 14);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bump = makeMesh(`corner_bumper_${tag}`, bumperGeo, matDark);
            bump.position.set(sx * (L.halfW + 0.012 * S), L.deckFrameY, sz * (L.halfLen + 0.006 * S));
            animGroup.add(bump);
        }
    }
    bumperGeo.dispose();

    // Localized Under-Deck Status LED Accent Strips (<= 4% surface area)
    for (const sx of [-1, 1]) {
        const led = makeMesh(`status_led_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.014 * S, L.bedLen * 0.36, 0.004 * S, 1, 2.5), matGlow, false);
        led.position.set(sx * (L.halfW + 0.010 * S), L.deckFrameY - 0.024 * S, 0);
        animGroup.add(led);
    }

    // Fixed Lower Mattress Pad (Foot/Seat Section: -halfLen to hingeZ)
    const lowerPadZ = -L.halfLen + L.lowerLen * 0.5 + 0.03 * S;
    const lowerMattress = markNamedPart(makeMesh(
        'mattress_lower_pad',
        makeRoundedBox(L.bedW - 0.05 * S, L.padThick, L.lowerLen, 0.036 * S, 3, 2.25),
        matMattress
    ));
    lowerMattress.position.set(0, L.deckTopY + L.padThick * 0.5 - 0.008 * S, lowerPadZ);
    animGroup.add(lowerMattress);

    // Patient Restraint Straps & Buckles on Lower Section
    for (const [i, rz] of [lowerPadZ - L.lowerLen * 0.22, lowerPadZ + L.lowerLen * 0.22].entries()) {
        const strap = makeMesh(`patient_strap_${i + 1}`, makeRoundedBox(L.bedW - 0.034 * S, L.padThick + 0.010 * S, 0.044 * S, 0.012 * S, 2, 2.4), matDark);
        strap.position.set(0, L.deckTopY + L.padThick * 0.5 - 0.006 * S, rz);
        const buckle = makeMesh(`patient_buckle_${i + 1}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.022 * S, 0.058 * S, 0.006 * S, 1, 2.5)), matAccent);
        buckle.position.set(0.04 * S, L.mattressTopY + 0.004 * S, rz);
        animGroup.add(strap, buckle);
    }

    // 4. Articulated Backrest Assembly (lid_pivot at Z <= baseCenter.z, opens upward via -X)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckTopY, L.hingeZ], {
        role: 'backrest_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-58, 0] }, defaultOpenRatio: openAmount
    }));
    const backAngleRad = -openAmount * (52 * Math.PI / 180);
    const backrestOff = makeOffsetGroup(lidPivot, 'backrest_tilt_offset', { rot: [backAngleRad, 0, 0] });

    const backPan = markNamedPart(makeMesh(
        'backrest_support_pan',
        bakeConvexEdgeHighlight(makeRoundedBox(L.backW, 0.028 * S, L.backLen, 0.010 * S, 2, 2.5)),
        matSteel
    ));
    backPan.position.set(0, 0.006 * S, L.backLen * 0.5 + 0.01 * S);

    const backMattress = markNamedPart(makeMesh(
        'mattress_backrest_pad',
        makeRoundedBox(L.bedW - 0.05 * S, L.padThick, L.backLen, 0.036 * S, 3, 2.25),
        matMattress
    ));
    backMattress.position.set(0, L.padThick * 0.5 + 0.004 * S, L.backLen * 0.5 + 0.01 * S);

    const pillow = markNamedPart(makeMesh(
        'stretcher_pillow',
        makeRoundedBox(L.bedW * 0.58, 0.092 * S, 0.30 * S, 0.040 * S, 3, 2.15),
        matPillow
    ));
    pillow.position.set(0.015 * S, L.padThick + 0.040 * S, L.backLen - 0.21 * S);
    pillow.rotation.set(0.03, -0.04, 0.02);
    backrestOff.add(backPan, backMattress, pillow);

    // Coupled Telescoping Gas-Spring Piston Under Backrest
    const pistonCrossbeam = makeMesh('piston_anchor_beam', makeRoundedBox(L.bedW * 0.55, 0.032 * S, 0.042 * S, 0.008 * S, 1, 2.5), matDark);
    pistonCrossbeam.position.set(0, L.deckFrameY - 0.10 * S, L.hingeZ + 0.24 * S);
    animGroup.add(pistonCrossbeam);
    makeStrutBetween('piston_beam_l', [L.bedW * 0.24, L.deckFrameY - 0.10 * S, L.hingeZ + 0.24 * S], [L.bedW * 0.24, L.deckFrameY, L.hingeZ + 0.24 * S], 0.014 * S, matDark, { parent: animGroup });
    makeStrutBetween('piston_beam_r', [-L.bedW * 0.24, L.deckFrameY - 0.10 * S, L.hingeZ + 0.24 * S], [-L.bedW * 0.24, L.deckFrameY, L.hingeZ + 0.24 * S], 0.014 * S, matDark, { parent: animGroup });

    buildTelescopingPiston(
        'backrest_gas_spring',
        animGroup, [0, L.deckFrameY - 0.095 * S, L.hingeZ + 0.24 * S],
        backrestOff, [0, -0.004 * S, L.backLen * 0.54],
        [0.022 * S, 0.012 * S],
        { cylinder: matDark, rod: matSteel },
        { maxStrokeRatio: 2.0, embed: 0.012 * S }
    );

    // 5. Articulated Folding Side Safety Rails (Outward Z-Roll Clearance)
    for (const sgn of [-1, 1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const pivotName = `rail_${tag}_pivot`;
        const railPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [sgn * (L.halfW + 0.018 * S), L.deckFrameY + 0.012 * S, -0.02 * S], {
            role: 'safety_rail_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: isLeft ? { z: [-110, 0] } : { z: [0, 110] },
            defaultOpenRatio: isLeft ? 0 : openAmount
        }));
        const foldRad = isLeft ? 0 : openAmount * (78 * Math.PI / 180);
        const railOff = makeOffsetGroup(railPivot, `rail_${tag}_fold_offset`, { rot: [0, 0, foldRad] });

        const rHalfL = L.railLen * 0.5;
        const railCurve = [
            [0, 0.02 * S, -rHalfL],
            [0, L.railH * 0.78, -rHalfL + 0.06 * S],
            [0, L.railH, -rHalfL + 0.18 * S],
            [0, L.railH, rHalfL - 0.18 * S],
            [0, L.railH * 0.78, rHalfL - 0.06 * S],
            [0, 0.02 * S, rHalfL]
        ];
        const railLoop = markNamedPart(makeMesh(`safety_rail_bar_${tag}`, makeTaperedTube(railCurve, 0.017 * S, 24, 10), matSteel));
        const lowerRail = makeMesh(`safety_rail_base_${tag}`, makeRoundedBox(0.032 * S, 0.028 * S, L.railLen + 0.02 * S, 0.008 * S, 1, 2.5), matShell);
        lowerRail.position.set(0, 0.014 * S, 0);
        const latch = makeMesh(`safety_rail_latch_${tag}`, makeRoundedBox(0.036 * S, 0.044 * S, 0.095 * S, 0.008 * S, 1, 2.5), matAccent);
        latch.position.set(sgn * 0.008 * S, 0.048 * S, 0);
        railOff.add(railLoop, lowerRail, latch);

        for (const [bi, bz] of [-rHalfL * 0.55, 0, rHalfL * 0.55].entries()) {
            makeStrutBetween(`rail_post_${tag}_${bi + 1}`, [0, 0.018 * S, bz], [0, L.railH - 0.006 * S, bz], 0.012 * S, matSteel, { parent: railOff, embed: 0.01 * S });
        }
    }

    // 6. Foot-End (-Z) Ergonomic Push Handles & Patient Chart Board (Rich Back-3/4 Detail)
    const footZ = -L.halfLen + 0.025 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hx = sgn * (L.halfW - 0.11 * S);
        const handlePts = [
            [hx, L.deckFrameY + 0.01 * S, footZ],
            [hx, L.deckTopY + 0.16 * S, footZ - 0.02 * S],
            [hx, L.deckTopY + 0.28 * S, footZ - 0.10 * S],
            [hx * 0.62, L.deckTopY + 0.30 * S, footZ - 0.13 * S]
        ];
        const pushBar = markNamedPart(makeMesh(`push_handle_${tag}`, makeTaperedTube(handlePts, 0.018 * S, 16, 10), matSteel));
        const gripSleeve = makeMesh(`push_grip_${tag}`, makeRoundedBox(0.11 * S, 0.042 * S, 0.042 * S, 0.018 * S, 2, 2.4), matDark);
        gripSleeve.position.set(hx * 0.80, L.deckTopY + 0.292 * S, footZ - 0.12 * S);
        animGroup.add(pushBar, gripSleeve);
    }

    const chartBoard = markNamedPart(makeMesh(
        'foot_chart_board',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.bedW * 0.52, 0.24 * S, 0.032 * S, 0.018 * S, 0.010 * S, 0.006 * S, { face: '-z' })),
        matShell
    ));
    chartBoard.position.set(0, L.deckTopY + 0.14 * S, footZ - 0.035 * S);
    const chartClip = makeMesh('foot_chart_clip', makeRoundedBox(0.12 * S, 0.032 * S, 0.024 * S, 0.006 * S, 1, 2.5), matSteel);
    chartClip.position.set(0, L.deckTopY + 0.255 * S, footZ - 0.052 * S);
    animGroup.add(chartBoard, chartClip);
    mountSurfaceDecal('decal_patient_chart', chartBoard, chartDecalMat, [L.bedW * 0.43, 0.195 * S], {
        face: '-z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0045
    });

    // Head-End (+Z) Low Profile Bumper Guard
    const headBarPts = [
        [-L.halfW + 0.10 * S, L.deckFrameY + 0.01 * S, L.halfLen - 0.01 * S],
        [-L.halfW + 0.10 * S, L.deckTopY + 0.12 * S, L.halfLen + 0.04 * S],
        [L.halfW - 0.10 * S, L.deckTopY + 0.12 * S, L.halfLen + 0.04 * S],
        [L.halfW - 0.10 * S, L.deckFrameY + 0.01 * S, L.halfLen - 0.01 * S]
    ];
    const headGuard = makeMesh('head_bumper_bar', makeTaperedTube(headBarPts, 0.015 * S, 18, 10), matSteel);
    animGroup.add(headGuard);

    // 7. Optional Telescoping IV Stand, Saline Bag & Infusion Pump (hasIvPole structure knob)
    if (hasIvPole) {
        const ivX = L.halfW - 0.025 * S;
        const ivZ = L.halfLen - 0.075 * S;
        const clampGeo = makeLatheProfile([
            [0, 0], [0.030 * S, 0], [0.030 * S, 0.08 * S], [0.022 * S, 0.095 * S], [0, 0.095 * S]
        ], 10);
        const ivClamp = markNamedPart(makeMesh('iv_pole_clamp', clampGeo, matDark));
        ivClamp.position.set(ivX, L.deckFrameY - 0.01 * S, ivZ);
        clampGeo.dispose();

        const lowerMastGeo = makeLatheProfile([
            [0, 0], [L.rPole * 1.15, 0], [L.rPole * 1.15, 0.56 * S], [L.rPole * 1.55, 0.59 * S], [0, 0.59 * S]
        ], 10);
        const lowerMast = markNamedPart(makeMesh('iv_pole_lower', lowerMastGeo, matSteel));
        lowerMast.position.set(ivX, L.deckTopY - 0.01 * S, ivZ);
        lowerMastGeo.dispose();

        const upperMastGeo = makeLatheProfile([
            [0, 0], [L.rPole * 0.85, 0], [L.rPole * 0.85, (L.ivTopY - L.deckTopY) - 0.52 * S], [0, (L.ivTopY - L.deckTopY) - 0.52 * S]
        ], 10);
        const upperMast = makeMesh('iv_pole_upper', upperMastGeo, matSteel);
        upperMast.position.set(ivX, L.deckTopY + 0.54 * S, ivZ);
        upperMastGeo.dispose();

        const hookPts = [
            [ivX - 0.12 * S, L.ivTopY - 0.025 * S, ivZ],
            [ivX - 0.09 * S, L.ivTopY + 0.022 * S, ivZ],
            [ivX, L.ivTopY, ivZ],
            [ivX + 0.09 * S, L.ivTopY + 0.022 * S, ivZ],
            [ivX + 0.12 * S, L.ivTopY - 0.025 * S, ivZ]
        ];
        const ivHooks = makeMesh('iv_pole_hooks', makeTaperedTube(hookPts, 0.008 * S, 16, 8), matSteel);
        animGroup.add(ivClamp, lowerMast, upperMast, ivHooks);

        // Translucent Saline Bag + Inner Fluid Core + Tubing
        const bagX = ivX - 0.095 * S;
        const bagY = L.ivTopY - 0.14 * S;
        const bagShell = markNamedPart(makeMesh('iv_saline_bag', makeRoundedBox(0.092 * S, 0.165 * S, 0.044 * S, 0.018 * S, 2, 2.3), matGlass));
        bagShell.position.set(bagX, bagY, ivZ);
        const bagFluid = makeMesh('iv_saline_fluid', makeRoundedBox(0.074 * S, 0.115 * S, 0.030 * S, 0.012 * S, 2, 2.3), matSaline);
        bagFluid.position.set(bagX, bagY - 0.016 * S, ivZ);
        const dripChamber = makeMesh('iv_drip_chamber', makeRoundedBox(0.020 * S, 0.052 * S, 0.020 * S, 0.008 * S, 1, 2.4), matGlass);
        dripChamber.position.set(bagX, bagY - 0.105 * S, ivZ);

        const tubePts = [
            [bagX, bagY - 0.125 * S, ivZ],
            [bagX - 0.02 * S, bagY - 0.24 * S, ivZ + 0.03 * S],
            [ivX - 0.03 * S, L.deckTopY + 0.44 * S, ivZ + 0.02 * S],
            [ivX - 0.02 * S, L.deckTopY + 0.36 * S, ivZ]
        ];
        const ivTube = makeMesh('iv_drip_tube', makeTaperedTube(tubePts, 0.005 * S, 14, 6), matSaline);
        animGroup.add(bagShell, bagFluid, dripChamber, ivTube);

        // Bedside Infusion Pump Module with Illuminated Telemetry Screen
        const pumpBox = markNamedPart(makeMesh('iv_infusion_pump', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.088 * S, 0.014 * S, 2, 2.5)), matShell));
        pumpBox.position.set(ivX - 0.048 * S, L.deckTopY + 0.36 * S, ivZ);
        animGroup.add(pumpBox);
        mountSurfaceDecal('decal_iv_pump_screen', pumpBox, pumpDecalMat, [0.084 * S, 0.056 * S], {
            face: '+z', offsetUV: [0, 0.022 * S], surfaceOffset: 0.0045
        });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.mattressTopY, -0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', backrestOff, [0, L.padThick + 0.015 * S, L.backLen * 0.46], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [-0.14 * S, L.baseTopY, 0.08 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider(animGroup, { name: 'col_stretcher_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_stretcher_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}