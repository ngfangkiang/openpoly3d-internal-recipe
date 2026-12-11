// Asset: ambulance_stretcher_gurney | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Features: X-frame hydraulic undercarriage, 4 swivel casters, articulated backrest, slide tray, side rails, optional IV pole & ECG monitor

export const meta = {
    id: 'ambulance_stretcher_gurney',
    name: 'Ambulance Stretcher Gurney',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.12, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_bed', 'articulated_backrest', 'openable_drawer', 'surface_placement'],
    sceneTags: ['stretcher', 'gurney', 'ambulance', 'hospital', 'medical', 'emergency', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ems_rescue_red', options: ['ems_rescue_red', 'clinical_mint', 'tactical_hi_vis'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckHeight: { type: 'number', group: 'proportion', default: 0.78, min: 0.68, max: 0.86, step: 0.04 },
        hasIvAndMonitor: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.2, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'EMS Rescue Gurney', values: { colorway: 'ems_rescue_red', accentColor: '', deckHeight: 0.78, hasIvAndMonitor: true, openAmount: 0.2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Stretcher', values: { colorway: 'clinical_mint', accentColor: '', deckHeight: 0.68, hasIvAndMonitor: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Elevated Trauma Rig', values: { colorway: 'tactical_hi_vis', accentColor: '', deckHeight: 0.86, hasIvAndMonitor: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night ER Telemetry', values: { colorway: 'ems_rescue_red', accentColor: '#00E5FF', deckHeight: 0.80, hasIvAndMonitor: true, openAmount: 0.4, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Hi-Vis Transport Deck', values: { colorway: 'tactical_hi_vis', accentColor: '#FF9E2C', deckHeight: 0.74, hasIvAndMonitor: false, openAmount: 0.6, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['icu_vitals_monitor_cart', 'hospital_defibrillator_station', 'clinical_medicine_cabinet', 'emergency_paramedic_kit'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
        mountPivotAtLocal, makeOffsetGroup, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ems_rescue_red', 'clinical_mint', 'tactical_hi_vis'], 'ems_rescue_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckHeight = clamp(options.deckHeight, 0.68, 0.86, 0.78);
    const hasIvAndMonitor = options.hasIvAndMonitor !== undefined ? Boolean(options.hasIvAndMonitor) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckHeight, hasIvAndMonitor, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        ems_rescue_red: { mattress: '#C93B4B', frame: '#C6D0DA', dark: '#2E353F', accent: '#F2A829', strap: '#353C46', o2: '#3B8C5A', glow: '#00E5FF' },
        clinical_mint: { mattress: '#3C9B8E', frame: '#DAE3EC', dark: '#3A4450', accent: '#2F6FD6', strap: '#434E5B', o2: '#56A846', glow: '#00E5FF' },
        tactical_hi_vis: { mattress: '#D96B27', frame: '#55606E', dark: '#252B33', accent: '#D4E137', strap: '#2D333C', o2: '#469A64', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ems_rescue_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gurneyW = 0.68 * S;
    const gurneyL = 1.92 * S;
    const deckY = deckHeight * S;
    const deckThick = 0.068 * S;
    const mattressH = 0.115 * S;
    const rCaster = 0.082 * S;
    const baseY = rCaster * 2.0 + 0.038 * S;

    const L = strictLayout({
        S, gurneyW, gurneyL, deckY, deckThick, mattressH,
        deckTopY: deckY + deckThick * 0.5,
        mattressTopY: deckY + deckThick * 0.5 + mattressH,
        rCaster, baseY,
        baseHalfW: gurneyW * 0.42,
        baseHalfL: gurneyL * 0.36,
        frameHalfW: gurneyW * 0.5,
        frameHalfL: gurneyL * 0.5,
        mattressW: gurneyW - 0.07 * S,
        backrestPivotZ: -0.18 * S,
        backrestLen: 0.68 * S,
        lowerMatLen: 1.02 * S,
        drawerW: 0.42 * S,
        drawerH: 0.105 * S,
        drawerD: 0.48 * S,
        drawerStroke: 0.30 * S,
        rLoadWheel: 0.056 * S,
        rTank: 0.062 * S,
        rPole: 0.014 * S,
        smooth: roleProfile.smoothness || 2.35
    });

    const matMattress = makeMat('mat_gurney_mattress', 'primary_surface', { color: pal.mattress, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matAlum = makeMat('mat_gurney_alum', 'metal_hardware', { color: pal.frame, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matDark = makeMat('mat_gurney_dark', 'metal_hardware', { color: pal.dark, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80 });
    const matRubber = makeMat('mat_gurney_rubber', 'secondary_trim', { color: '#262B32', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matAccent = makeMat('mat_gurney_accent', 'secondary_trim', { color: pal.accent, roughness: 0.42, metalness: 0.06 });
    const matStrap = makeMat('mat_gurney_strap', 'cloth_accent', { color: pal.strap, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matO2 = makeMat('mat_gurney_o2', 'secondary_trim', { color: pal.o2, roughness: 0.34, metalness: 0.30, hdrMetalness: 0.62 });
    const matGlass = makeMat('mat_gurney_glass', 'glass_clear', { color: '#B8E8FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.38, depthWrite: false });
    const matSaline = makeMat('mat_gurney_saline', 'secondary_trim', { color: '#8FD3F4', roughness: 0.16, metalness: 0.05 });
    const matGlow = makeMat('mat_gurney_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalCross = makeCanvasDecal('decal_ems_cross', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7FAFC';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.07;
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        const armW = w * 0.20, armL = w * 0.54;
        ctx.fillRect((w - armW) * 0.5, (h - armL) * 0.5, armW, armL);
        ctx.fillRect((w - armL) * 0.5, (h - armW) * 0.5, armL, armW);
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.05 });

    const matDecalEcg = makeCanvasDecal('decal_vitals_ecg', (ctx, w, h) => {
        ctx.fillStyle = '#0D1721';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C3448';
        ctx.lineWidth = 2;
        for (let gx = 32; gx < w; gx += 48) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
        for (let gy = 32; gy < h; gy += 48) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }
        ctx.strokeStyle = '#2CF28A';
        ctx.lineWidth = 6;
        ctx.beginPath();
        const pts = [[0.04, 0.55], [0.16, 0.55], [0.21, 0.46], [0.25, 0.55], [0.30, 0.62], [0.34, 0.18], [0.39, 0.72], [0.43, 0.55], [0.54, 0.55], [0.60, 0.42], [0.66, 0.55], [0.76, 0.55], [0.81, 0.22], [0.86, 0.68], [0.91, 0.55], [0.97, 0.55]];
        pts.forEach(([px, py], i) => i === 0 ? ctx.moveTo(px * w, py * h) : ctx.lineTo(px * w, py * h));
        ctx.stroke();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let x = 20; x < w - 20; x += 12) {
            const y = h * 0.80 + Math.sin(x * 0.045) * 16;
            x === 20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = '#2CF28A';
        ctx.font = 'bold 54px sans-serif';
        ctx.fillText('HR 78', 24, 68, w * 0.44);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 46px sans-serif';
        ctx.fillText('SpO2 99%', w * 0.50, 66, w * 0.46);
        ctx.fillStyle = '#FF9E2C';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('NIBP 120/80', 24, h - 22, w * 0.55);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.18, metalness: 0.04,
        emissive: '#4CE8D8', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#4CE8D8', dayEmissiveIntensity: 0.35,
        nightEmissive: '#4CE8D8', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ems_rescue_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gurney_mattress) matByName.mat_gurney_mattress.color.set(p.mattress);
        if (matByName.mat_gurney_alum) matByName.mat_gurney_alum.color.set(p.frame);
        if (matByName.mat_gurney_dark) matByName.mat_gurney_dark.color.set(p.dark);
        if (matByName.mat_gurney_accent) matByName.mat_gurney_accent.color.set(p.accent);
        if (matByName.mat_gurney_strap) matByName.mat_gurney_strap.color.set(p.strap);
        if (matByName.mat_gurney_o2) matByName.mat_gurney_o2.color.set(p.o2);
        if (matByName.mat_gurney_glow) {
            matByName.mat_gurney_glow.color.set(g);
            setDayEmissive(matByName.mat_gurney_glow, g, 0.22);
            setNightEmissive(matByName.mat_gurney_glow, g, 1.55);
        }
    });

    // 1. Lower Base H-Frame & 4 Heavy-Duty Swivel Casters
    const tireGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rCaster * 0.84, -0.022 * S], [L.rCaster, -0.014 * S],
        [L.rCaster, 0.014 * S], [L.rCaster * 0.84, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const hubGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rCaster * 0.48, -0.025 * S], [L.rCaster * 0.48, 0.025 * S], [0, 0.025 * S]
    ], 12);
    const stemGeo = makeLatheProfile([
        [0, 0], [0.022 * S, 0], [0.024 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * L.baseHalfW;
            const cz = sz * L.baseHalfL;

            const tire = markNamedPart(makeMesh(`gurney_caster_${tag}`, tireGeo, matRubber));
            tire.rotation.z = Math.PI * 0.5;
            tire.position.set(cx, L.rCaster, cz);

            const hub = makeMesh(`gurney_caster_hub_${tag}`, hubGeo, matAlum);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(cx, L.rCaster, cz);

            const fork = makeMesh(`gurney_caster_fork_${tag}`, makeRoundedBox(0.062 * S, 0.105 * S, 0.068 * S, 0.010 * S, 1, 2.4), matDark);
            fork.position.set(cx, L.rCaster + 0.052 * S, cz);

            const stem = makeMesh(`gurney_caster_stem_${tag}`, stemGeo, matAlum);
            stem.position.set(cx, L.rCaster + 0.088 * S, cz);

            const brake = makeMesh(`gurney_caster_brake_${tag}`, makeRoundedBox(0.044 * S, 0.016 * S, 0.056 * S, 0.005 * S, 1, 2.5), matAccent);
            brake.position.set(cx, L.rCaster + 0.045 * S, cz + sz * 0.052 * S);
            brake.rotation.x = sz * 0.22;

            animGroup.add(tire, hub, fork, stem, brake);
        }
        const sideRail = markNamedPart(makeMesh(`gurney_lower_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.046 * S, 0.044 * S, L.baseHalfL * 2 + 0.07 * S, 0.012 * S, 2, L.smooth), matAlum));
        sideRail.position.set(sx * L.baseHalfW, L.baseY, 0);
        animGroup.add(sideRail);
    }
    tireGeo.dispose(); hubGeo.dispose(); stemGeo.dispose();

    for (const [tag, bz] of [['f', L.baseHalfL], ['mid', 0], ['b', -L.baseHalfL]]) {
        const cross = makeMesh(`gurney_lower_cross_${tag}`, makeRoundedBox(L.baseHalfW * 2 + 0.02 * S, 0.040 * S, 0.046 * S, 0.010 * S, 1, 2.4), matDark);
        cross.position.set(0, L.baseY, bz);
        animGroup.add(cross);
    }

    // 2. Scissor X-Frame Undercarriage, Hydraulic Lift Cylinder & Oxygen Tank
    const xTopY = L.deckY - 0.018 * S;
    const xMidY = (L.baseY + xTopY) * 0.5;
    const pivotCapGeo = makeLatheProfile([[0, -0.022 * S], [0.032 * S, -0.022 * S], [0.032 * S, 0.022 * S], [0, 0.022 * S]], 12);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const rx = sx * (L.baseHalfW - 0.010 * S);
        makeStrutBetween(`gurney_xstrut_a_${tag}`, [rx, L.baseY, -L.baseHalfL + 0.06 * S], [rx, xTopY, L.baseHalfL - 0.04 * S], 0.022 * S, matAlum, { parent: animGroup, embed: 0.018 * S });
        makeStrutBetween(`gurney_xstrut_b_${tag}`, [rx + sx * 0.028 * S, L.baseY, L.baseHalfL - 0.06 * S], [rx + sx * 0.028 * S, xTopY, -L.baseHalfL + 0.04 * S], 0.020 * S, matDark, { parent: animGroup, embed: 0.018 * S });

        const cap = makeMesh(`gurney_xpivot_cap_${tag}`, pivotCapGeo, matAccent);
        cap.rotation.z = Math.PI * 0.5;
        cap.position.set(rx + sx * 0.014 * S, xMidY, 0);
        animGroup.add(cap);
    }
    pivotCapGeo.dispose();

    const midAxle = markNamedPart(makeMesh('gurney_scissor_axle', makeRoundedBox(L.baseHalfW * 2 + 0.06 * S, 0.032 * S, 0.032 * S, 0.010 * S, 1, 2.4), matDark));
    midAxle.position.set(0, xMidY, 0);
    animGroup.add(midAxle);

    makeStrutBetween('gurney_hydraulic_cyl', [0, L.baseY + 0.01 * S, -0.18 * S], [0, xMidY + 0.06 * S, 0.14 * S], 0.034 * S, matDark, { parent: animGroup, embed: 0.016 * S });
    makeStrutBetween('gurney_hydraulic_rod', [0, xMidY + 0.03 * S, 0.10 * S], [0, xTopY, 0.34 * S], 0.018 * S, matAlum, { parent: animGroup, embed: 0.018 * S });

    // Under-Deck Oxygen Cylinder Cradle & Tank
    const tankY = L.baseY + L.rTank + 0.028 * S;
    const tankZ = -0.34 * S;
    const o2Geo = makeLatheProfile([
        [0, 0], [L.rTank * 0.92, 0.012 * S], [L.rTank, 0.035 * S],
        [L.rTank, 0.36 * S], [L.rTank * 0.72, 0.42 * S], [L.rTank * 0.32, 0.45 * S],
        [L.rTank * 0.32, 0.49 * S], [0, 0.49 * S]
    ], 14);
    const o2Tank = markNamedPart(makeMesh('gurney_oxygen_tank', o2Geo, matO2));
    o2Tank.rotation.z = -Math.PI * 0.5;
    o2Tank.position.set(-0.24 * S, tankY, tankZ);
    o2Geo.dispose();

    const o2Valve = makeMesh('gurney_o2_valve', makeRoundedBox(0.052 * S, 0.056 * S, 0.052 * S, 0.008 * S, 1, 2.5), matAlum);
    o2Valve.position.set(0.27 * S, tankY, tankZ);
    animGroup.add(o2Tank, o2Valve);

    for (const cx of [-0.14 * S, 0.12 * S]) {
        const cradle = makeMesh(`gurney_o2_cradle_${cx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.064 * S, L.rTank * 2.25, 0.008 * S, 1, 2.4), matDark);
        cradle.position.set(cx, L.baseY + 0.036 * S, tankZ);
        animGroup.add(cradle);
    }

    // 3. Upper Litter Frame, Recessed Pan, Corner Bumpers & Ambulance Loading Rollers
    const litterPan = markNamedPart(makeMesh('gurney_litter_pan', makeRecessedPanel(L.gurneyW, L.deckThick, L.gurneyL, 0.048 * S, 0.024 * S, 0.012 * S, { upAxis: '+y' }), matAlum));
    litterPan.position.set(0, L.deckY, 0);
    animGroup.add(litterPan);

    const bumperGeo = makeLatheProfile([[0, -0.024 * S], [0.052 * S, -0.024 * S], [0.056 * S, 0], [0.052 * S, 0.024 * S], [0, 0.024 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const bumper = makeMesh(`gurney_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matAccent);
            bumper.position.set(sx * (L.frameHalfW - 0.015 * S), L.deckY, sz * (L.frameHalfL - 0.015 * S));
            animGroup.add(bumper);
        }
    }
    bumperGeo.dispose();

    // Front (+Z) Ambulance Ramp Loading Wheels & Forks
    const loadWheelGeo = makeLatheProfile([
        [0, -0.018 * S], [L.rLoadWheel * 0.85, -0.018 * S], [L.rLoadWheel, -0.010 * S],
        [L.rLoadWheel, 0.010 * S], [L.rLoadWheel * 0.85, 0.018 * S], [0, 0.018 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const fx = sx * (L.frameHalfW - 0.12 * S);
        makeStrutBetween(`gurney_load_fork_${tag}`, [fx, L.deckY - 0.01 * S, L.frameHalfL - 0.05 * S], [fx, L.deckY - 0.055 * S, L.frameHalfL + 0.12 * S], 0.018 * S, matDark, { parent: animGroup, embed: 0.016 * S });
        const lw = markNamedPart(makeMesh(`gurney_load_wheel_${tag}`, loadWheelGeo, matRubber));
        lw.rotation.z = Math.PI * 0.5;
        lw.position.set(fx, L.deckY - 0.058 * S, L.frameHalfL + 0.125 * S);
        animGroup.add(lw);
    }
    loadWheelGeo.dispose();

    // Front & Rear EMS Identification Plaques with Circular Medical Cross Decals
    const plaqueF = makeMesh('gurney_ems_plaque_f', makeRoundedBox(0.18 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.5), matDark);
    mountOnBounds(plaqueF, litterPan, '+z', 0.004 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('gurney_cross_decal_f', plaqueF, matDecalCross, [0.048 * S, 0.048 * S], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });

    const plaqueB = makeMesh('gurney_ems_plaque_b', makeRoundedBox(0.18 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.5), matDark);
    mountOnBounds(plaqueB, litterPan, '-z', 0.004 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('gurney_cross_decal_b', plaqueB, matDecalCross, [0.048 * S, 0.048 * S], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 });

    // Rear (-Z) Ergonomic Push Handles & Squeeze Release Lever
    const pushZ = -L.frameHalfL - 0.11 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const hx = sx * (L.frameHalfW - 0.09 * S);
        makeStrutBetween(`gurney_push_arm_${tag}`, [hx, L.deckY, -L.frameHalfL + 0.03 * S], [hx, L.deckY + 0.065 * S, pushZ], 0.016 * S, matAlum, { parent: animGroup, embed: 0.016 * S });
        const grip = makeMesh(`gurney_push_grip_${tag}`, makeRoundedBox(0.036 * S, 0.036 * S, 0.12 * S, 0.014 * S, 2, 2.4), matRubber);
        grip.position.set(hx, L.deckY + 0.065 * S, pushZ - 0.035 * S);
        animGroup.add(grip);
    }
    const pushBar = markNamedPart(makeMesh('gurney_push_crossbar', makeRoundedBox((L.frameHalfW - 0.09 * S) * 2, 0.026 * S, 0.026 * S, 0.010 * S, 1, 2.4), matAlum));
    pushBar.position.set(0, L.deckY + 0.065 * S, pushZ);
    animGroup.add(pushBar);

    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.deckY + 0.035 * S, pushZ + 0.01 * S], {
        role: 'height_release_lever', kind: 'rigid_pivot', axes: ['x'], limitsDeg: { x: [-25, 0] }
    }));
    const leverBar = makeMesh('gurney_release_lever', makeRoundedBox(0.28 * S, 0.018 * S, 0.024 * S, 0.006 * S, 1, 2.5), matAccent);
    leverBar.position.set(0, 0, -0.025 * S);
    leverPivot.add(leverBar);

    // 4. Prismatic Under-Deck Medical Supply Drawer (slides forward +Z)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, L.deckY - L.deckThick * 0.5 - L.drawerH * 0.5 - 0.008 * S, L.frameHalfL - 0.12 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('gurney_supply_tray', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matDark));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerPull = makeMesh('gurney_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5)), matAccent);
    drawerPull.position.set(0, 0, 0.014 * S);
    const medKitA = makeMesh('gurney_trauma_pouch_a', makeRoundedBox(0.15 * S, 0.056 * S, 0.22 * S, 0.012 * S, 2, 2.3), matMattress);
    medKitA.position.set(-0.085 * S, 0.005 * S, -L.drawerD * 0.52);
    const medKitB = makeMesh('gurney_trauma_pouch_b', makeRoundedBox(0.13 * S, 0.048 * S, 0.18 * S, 0.010 * S, 2, 2.3), matAccent);
    medKitB.position.set(0.088 * S, 0.002 * S, -L.drawerD * 0.46);
    drawerOff.add(drawerBox, drawerPull, medKitA, medKitB);

    // 5. Lower Vinyl Mattress Section & Patient Restraint Straps
    const lowerMatZ = L.backrestPivotZ + L.lowerMatLen * 0.5 + 0.02 * S;
    const lowerMattress = markNamedPart(makeMesh('gurney_mattress_lower', makeRoundedBox(L.mattressW, L.mattressH, L.lowerMatLen, 0.036 * S, 3, 2.2), matMattress));
    lowerMattress.position.set(0, L.deckTopY + L.mattressH * 0.5 - 0.008 * S, lowerMatZ);
    animGroup.add(lowerMattress);

    for (const [tag, sz] of [['waist', 0.14 * S], ['leg', 0.58 * S]]) {
        const strap = makeMesh(`gurney_strap_${tag}`, makeRoundedBox(L.mattressW + 0.026 * S, L.mattressH + 0.018 * S, 0.058 * S, 0.010 * S, 2, 2.4), matStrap);
        strap.position.set(0, L.deckTopY + L.mattressH * 0.5 - 0.004 * S, sz);
        const buckle = makeMesh(`gurney_buckle_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.020 * S, 0.068 * S, 0.006 * S, 1, 2.5)), matAlum);
        buckle.position.set(0, L.mattressTopY + 0.010 * S, sz);
        const releaseBtn = makeMesh(`gurney_buckle_btn_${tag}`, makeRoundedBox(0.028 * S, 0.012 * S, 0.034 * S, 0.003 * S, 1, 2.5), matAccent);
        releaseBtn.position.set(0, L.mattressTopY + 0.019 * S, sz);
        animGroup.add(strap, buckle, releaseBtn);
    }

    // 6. Articulated Backrest Section (hinged at backrest_pivot, pitches +X upward)
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, L.deckTopY + 0.006 * S, L.backrestPivotZ], {
        role: 'backrest_hinge', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [0, 62] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [openAmount * 0.82, 0, 0] });

    const backPlate = makeMesh('gurney_backrest_plate', makeRoundedBox(L.mattressW - 0.02 * S, 0.026 * S, L.backrestLen - 0.02 * S, 0.008 * S, 1, 2.4), matDark);
    backPlate.position.set(0, 0.010 * S, -L.backrestLen * 0.5);

    const upperMattress = markNamedPart(makeMesh('gurney_mattress_backrest', makeRoundedBox(L.mattressW, L.mattressH, L.backrestLen, 0.036 * S, 3, 2.2), matMattress));
    upperMattress.position.set(0, L.mattressH * 0.5 + 0.012 * S, -L.backrestLen * 0.5);

    const headPillow = makeMesh('gurney_head_pillow', makeRoundedBox(L.mattressW * 0.66, 0.072 * S, 0.23 * S, 0.028 * S, 3, 2.15), matAlum);
    headPillow.position.set(0, L.mattressH + 0.032 * S, -L.backrestLen + 0.15 * S);

    for (const sx of [-1, 1]) {
        const rib = makeMesh(`gurney_backrest_rib_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.028 * S, 0.022 * S, L.backrestLen * 0.78, 0.006 * S, 1, 2.5), matAlum);
        rib.position.set(sx * (L.mattressW * 0.34), -0.004 * S, -L.backrestLen * 0.5);
        backrestOff.add(rib);
    }
    backrestOff.add(backPlate, upperMattress, headPillow);

    // 7. Fold-Down Safety Side Rails (rail_l_pivot / rail_r_pivot)
    const railLen = 0.88 * S;
    const railH = 0.21 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const railPivot = markNamedPart(mountPivotAtLocal(`rail_${tag}_pivot`, animGroup, [sx * (L.frameHalfW + 0.022 * S), L.deckY, 0.06 * S], {
            role: 'safety_rail_hinge', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: { z: sx > 0 ? [-105, 0] : [0, 105] }
        }));
        const topRail = makeMesh(`gurney_rail_top_${tag}`, makeRoundedBox(0.026 * S, 0.028 * S, railLen, 0.012 * S, 2, 2.4), matAlum);
        topRail.position.set(0, railH, 0);
        const lowRail = makeMesh(`gurney_rail_low_${tag}`, makeRoundedBox(0.024 * S, 0.024 * S, railLen - 0.06 * S, 0.008 * S, 1, 2.4), matDark);
        lowRail.position.set(0, 0.045 * S, 0);
        const latch = makeMesh(`gurney_rail_latch_${tag}`, makeRoundedBox(0.034 * S, 0.044 * S, 0.092 * S, 0.008 * S, 1, 2.5), matAccent);
        latch.position.set(sx * 0.006 * S, railH - 0.004 * S, 0);
        const ledStrip = makeMesh(`gurney_rail_led_${tag}`, makeRoundedBox(0.008 * S, 0.012 * S, 0.14 * S, 0.003 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(sx * 0.016 * S, 0.045 * S, 0);

        railPivot.add(topRail, lowRail, latch, ledStrip);
        for (const pz of [-railLen * 0.40, 0, railLen * 0.40]) {
            makeStrutBetween(`gurney_rail_post_${tag}_${pz < 0 ? 'b' : pz > 0 ? 'f' : 'm'}`, [0, 0, pz], [0, railH, pz], 0.011 * S, matAlum, { parent: railPivot, embed: 0.012 * S });
        }
    }

    // 8. Optional ICU Telemetry Rig: Left Telescopic IV Pole + Saline Bag & Right Bedside Vitals Monitor
    if (hasIvAndMonitor) {
        const ivX = L.frameHalfW + 0.022 * S;
        const ivZ = -L.frameHalfL + 0.14 * S;
        const poleH = 0.88 * S;

        const ivSocket = makeMesh('gurney_iv_clamp', makeRoundedBox(0.056 * S, 0.088 * S, 0.056 * S, 0.010 * S, 1, 2.4), matDark);
        ivSocket.position.set(ivX, L.deckY, ivZ);

        const poleGeo = makeLatheProfile([
            [0, 0], [L.rPole * 1.35, 0], [L.rPole * 1.35, poleH * 0.52],
            [L.rPole * 0.95, poleH * 0.52], [L.rPole * 0.95, poleH], [0, poleH]
        ], 10);
        const ivPole = markNamedPart(makeMesh('gurney_iv_pole', poleGeo, matAlum));
        ivPole.position.set(ivX, L.deckY + 0.02 * S, ivZ);
        poleGeo.dispose();

        const ivCollar = makeMesh('gurney_iv_collar', makeRoundedBox(0.042 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.5), matAccent);
        ivCollar.position.set(ivX, L.deckY + 0.02 * S + poleH * 0.52, ivZ);

        const hookTopY = L.deckY + 0.02 * S + poleH;
        const hookGeo = makeTaperedTube([
            [ivX - 0.11 * S, hookTopY - 0.03 * S, ivZ],
            [ivX - 0.05 * S, hookTopY + 0.025 * S, ivZ],
            [ivX, hookTopY, ivZ],
            [ivX + 0.05 * S, hookTopY + 0.025 * S, ivZ],
            [ivX + 0.11 * S, hookTopY - 0.03 * S, ivZ]
        ], 0.008 * S, 16, 8);
        const ivHooks = makeMesh('gurney_iv_hooks', hookGeo, matAlum);
        hookGeo.dispose();

        const bagX = ivX - 0.095 * S;
        const bagY = hookTopY - 0.14 * S;
        const salineBag = markNamedPart(makeMesh('gurney_iv_saline_bag', makeRoundedBox(0.092 * S, 0.155 * S, 0.044 * S, 0.016 * S, 2, 2.2), matGlass, false));
        salineBag.position.set(bagX, bagY, ivZ);
        const salineFluid = makeMesh('gurney_iv_saline_fluid', makeRoundedBox(0.072 * S, 0.105 * S, 0.028 * S, 0.010 * S, 2, 2.3), matSaline, false);
        salineFluid.position.set(bagX, bagY - 0.016 * S, ivZ);
        const dripTube = makeMesh('gurney_iv_drip_tube', makeTaperedTube([
            [bagX, bagY - 0.075 * S, ivZ],
            [bagX + 0.02 * S, bagY - 0.24 * S, ivZ + 0.04 * S],
            [ivX - 0.02 * S, L.deckTopY + 0.12 * S, ivZ + 0.08 * S]
        ], 0.005 * S, 12, 6), matAlum, false);

        animGroup.add(ivSocket, ivPole, ivCollar, ivHooks, salineBag, salineFluid, dripTube);

        // Right-Side Bedside Vitals Monitor with 512px ECG Screen
        const monX = -(L.frameHalfW + 0.085 * S);
        const monY = L.deckTopY + 0.22 * S;
        const monZ = -L.frameHalfL + 0.30 * S;

        makeStrutBetween('gurney_monitor_arm', [-L.frameHalfW + 0.01 * S, L.deckY, monZ], [monX, monY - 0.08 * S, monZ], 0.016 * S, matDark, { parent: animGroup, embed: 0.016 * S });

        const monBody = markNamedPart(makeMesh('gurney_vitals_monitor', makeRecessedPanel(0.24 * S, 0.175 * S, 0.088 * S, 0.018 * S, 0.012 * S, 0.010 * S, { face: '+z' }), matAlum));
        monBody.position.set(monX, monY, monZ);
        monBody.rotation.y = 0.24;

        const monBackRib = makeMesh('gurney_monitor_handle', makeRoundedBox(0.14 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.4), matAccent);
        monBackRib.position.set(0, 0.098 * S, 0);
        monBody.add(monBackRib);

        const monLed = makeMesh('gurney_monitor_led', makeRoundedBox(0.024 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.5), matGlow, false);
        monLed.position.set(0.088 * S, -0.068 * S, 0.042 * S);
        monBody.add(monLed);

        animGroup.add(monBody);
        mountSurfaceDecal('gurney_ecg_screen', monBody, matDecalEcg, [0.195 * S, 0.125 * S], { face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.003 });
    }

    addSocket('tabletop_center', animGroup, [0, L.mattressTopY, 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [0, L.mattressTopY, 0.0], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('monitor_slot', animGroup, [-(L.frameHalfW + 0.06 * S), L.deckTopY + 0.16 * S, -L.frameHalfL + 0.30 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_gurney_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}