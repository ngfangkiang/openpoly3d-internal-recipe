// Asset: hospital_gurney | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Clinical Lab Pro Vinyl Chibi
// Articulated backrest, outward-folding side rails, prismatic supply tray & optional IV pole.

export const meta = {
    id: 'hospital_gurney',
    name: 'Hospital Gurney',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['patient_stretcher', 'hinged_side_rails', 'adjustable_backrest', 'openable_drawer'],
    sceneTags: ['hospital', 'gurney', 'stretcher', 'medical', 'clinic', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'er_crimson', 'sterile_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        deckLength: { type: 'number', group: 'proportion', default: 1.96, min: 1.76, max: 2.16, step: 0.10 },
        hasIvPole: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Teal Gurney', values: { colorway: 'clinical_teal', accentColor: '', deckLength: 1.96, hasIvPole: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Transport Stretcher', values: { colorway: 'sterile_cobalt', accentColor: '', deckLength: 1.76, hasIvPole: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'ER Trauma Gurney Open', values: { colorway: 'er_crimson', accentColor: '', deckLength: 2.16, hasIvPole: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Ward Gurney', values: { colorway: 'clinical_teal', accentColor: '#00E5FF', deckLength: 1.96, hasIvPole: true, openAmount: 0.4, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Low-Profile Recovery Bed', values: { colorway: 'er_crimson', accentColor: '#FF9E2C', deckLength: 2.06, hasIvPole: false, openAmount: 0.6, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['medical_vitals_monitor', 'hospital_iv_stand', 'clinic_crash_cart', 'clinic_exam_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'er_crimson', 'sterile_cobalt'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const deckLength = clamp(options.deckLength, 1.76, 2.16, 1.96);
    const hasIvPole = options.hasIvPole !== undefined ? Boolean(options.hasIvPole) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, deckLength, hasIvPole, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: {
            shell: '#EEF3F7', mattress: '#2A7F86', linen: '#F2F7F8',
            accent: '#00A896', steel: '#C2CEDB', dark: '#343C46',
            rubber: '#282D34', o2: '#2D8A5B', glow: '#00E5FF'
        },
        er_crimson: {
            shell: '#F2F3F5', mattress: '#A83846', linen: '#F7F3EE',
            accent: '#E04850', steel: '#C5CFD8', dark: '#313740',
            rubber: '#262A30', o2: '#2E8B57', glow: '#FF9E2C'
        },
        sterile_cobalt: {
            shell: '#ECF1F8', mattress: '#2C5FA8', linen: '#F4F7FC',
            accent: '#3584E4', steel: '#C8D3DF', dark: '#333C4A',
            rubber: '#272C33', o2: '#2F8F6B', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        deckL: deckLength * S,
        deckW: 0.78 * S,
        deckThick: 0.068 * S,
        deckY: 0.67 * S,
        mattressH: 0.095 * S,
        deckTopY: (0.67 + 0.034 + 0.095) * S,
        baseW: 0.66 * S,
        baseL: (deckLength - 0.34) * S,
        baseChassisY: 0.205 * S,
        baseShroudY: 0.268 * S,
        rWheel: 0.075 * S,
        wheelW: 0.042 * S,
        colZ: (deckLength * 0.21) * S,
        backrestHingeZ: -(deckLength * 0.10) * S,
        backrestL: (deckLength * 0.36) * S,
        railLen: (deckLength * 0.54) * S,
        railH: 0.265 * S,
        drawerW: 0.48 * S,
        drawerH: 0.105 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.28 * S,
        rPole: 0.014 * S,
        rRail: 0.013 * S,
        rTank: 0.056 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matShell = makeMat('mat_gurney_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, aoMode: 'warm'
    });
    const matMattress = makeMat('mat_gurney_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.68, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matLinen = makeMat('mat_gurney_linen', 'secondary_trim', {
        color: pal.linen, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matAccent = makeMat('mat_gurney_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.42, metalness: 0.06
    });
    const matSteel = makeMat('mat_gurney_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_gurney_dark', 'metal_hardware', {
        color: pal.dark, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.78
    });
    const matRubber = makeMat('mat_gurney_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
    });
    const matRubberGrip = makeMat('mat_gurney_grip', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matO2 = makeMat('mat_gurney_o2', 'primary_surface', {
        color: pal.o2, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.55
    });
    const matBrass = makeMat('mat_gurney_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSalineGlass = makeMat('mat_saline_glass', 'glass_clear', {
        color: '#D8F5FF', roughness: 0.12, metalness: 0.08,
        transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });
    const matSalineFluid = makeMat('mat_saline_fluid', 'primary_surface', {
        color: '#88E0F8', roughness: 0.16, metalness: 0.04
    });
    const matGlow = makeMat('mat_gurney_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matVitalsDecal = makeCanvasDecal('mat_vitals_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0D1721';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3448';
        ctx.lineWidth = 4;
        for (let gx = 32; gx < w; gx += 48) {
            ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
        }
        for (let gy = 32; gy < h; gy += 48) {
            ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
        }
        ctx.fillStyle = '#162838';
        ctx.fillRect(0, 0, w, 52);
        ctx.fillStyle = '#E6F4FF';
        ctx.font = 'bold 28px monospace';
        ctx.fillText('WARD ER-04 · VITALS', 20, 36, w - 160);
        ctx.fillStyle = '#00E5FF';
        ctx.fillText('OK', w - 74, 36, 60);

        ctx.strokeStyle = '#2DF0A8';
        ctx.lineWidth = 6;
        ctx.beginPath();
        const pts = [[16, 145], [80, 145], [102, 130], [116, 152], [134, 78], [150, 184], [168, 145], [220, 145], [244, 132], [258, 154], [276, 82], [292, 182], [310, 145], [356, 145]];
        pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        ctx.stroke();

        ctx.strokeStyle = '#38B6FF';
        ctx.lineWidth = 5;
        ctx.beginPath();
        for (let x = 16; x <= 352; x += 8) {
            const y = 246 + Math.sin(x * 0.055) * 20;
            if (x === 16) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.fillStyle = '#2DF0A8';
        ctx.font = 'bold 54px monospace';
        ctx.fillText('72', 376, 142, 120);
        ctx.font = 'bold 20px monospace';
        ctx.fillText('BPM', 380, 172, 110);

        ctx.fillStyle = '#38B6FF';
        ctx.font = 'bold 46px monospace';
        ctx.fillText('99%', 376, 250, 120);
        ctx.font = 'bold 20px monospace';
        ctx.fillText('SpO2', 380, 280, 110);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16, metalness: 0.08,
        emissive: '#1D4456', emissiveIntensity: nightMode ? 0.95 : 0.22,
        dayEmissive: '#1D4456', dayEmissiveIntensity: 0.22,
        nightEmissive: '#287A96', nightEmissiveIntensity: 0.95
    });

    const matGaugeDecal = makeCanvasDecal('mat_o2_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#F7FAFC';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#2E8B57';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.78, Math.PI * 0.85, Math.PI * 1.85); ctx.stroke();
        ctx.strokeStyle = '#D93848';
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.78, Math.PI * 1.85, Math.PI * 2.15); ctx.stroke();
        ctx.fillStyle = '#1E242B';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('O2', cx, cy + 56, 90);
        ctx.strokeStyle = '#1E242B';
        ctx.lineWidth = 9;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.55, cy - r * 0.42); ctx.stroke();
        ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.05 });

    const matSalineLabel = makeCanvasDecal('mat_saline_label', (ctx, w, h) => {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#00A896';
        ctx.fillRect(0, 0, w, 58);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 30px sans-serif';
        ctx.fillText('0.9% NaCl', 22, 40, w - 44);
        ctx.fillStyle = '#1D2B36';
        ctx.font = 'bold 42px sans-serif';
        ctx.fillText('500 mL', 22, 124, w - 44);
        ctx.fillStyle = '#5B6E7D';
        ctx.font = '22px monospace';
        ctx.fillText('STERILE IV', 22, 168, w - 44);
        ctx.fillStyle = '#00A896';
        for (let y = 196; y <= 236; y += 16) ctx.fillRect(22, y, w - 44, 5);
    }, { width: 256, height: 256, transparent: false, roughness: 0.42, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gurney_shell) matByName.mat_gurney_shell.color.set(p.shell);
        if (matByName.mat_gurney_mattress) matByName.mat_gurney_mattress.color.set(p.mattress);
        if (matByName.mat_gurney_linen) matByName.mat_gurney_linen.color.set(p.linen);
        if (matByName.mat_gurney_accent) matByName.mat_gurney_accent.color.set(p.accent);
        if (matByName.mat_gurney_o2) matByName.mat_gurney_o2.color.set(p.o2);
        if (matByName.mat_gurney_glow) {
            matByName.mat_gurney_glow.color.set(g);
            setDayEmissive(matByName.mat_gurney_glow, g, 0.25);
            setNightEmissive(matByName.mat_gurney_glow, g, 1.45);
        }
    });

    // 1. Heavy-Duty Medical Casters & Braking Pedals
    const segLathe = lodSeg(12, 8);
    const tireGeo = makeLatheProfile([
        [0, -L.wheelW * 0.5], [L.rWheel * 0.80, -L.wheelW * 0.5],
        [L.rWheel, -L.wheelW * 0.30], [L.rWheel, L.wheelW * 0.30],
        [L.rWheel * 0.80, L.wheelW * 0.5], [0, L.wheelW * 0.5]
    ], segLathe);
    const hubGeo = makeLatheProfile([
        [0, -L.wheelW * 0.58], [L.rWheel * 0.52, -L.wheelW * 0.58],
        [L.rWheel * 0.58, -L.wheelW * 0.40], [L.rWheel * 0.58, L.wheelW * 0.40],
        [L.rWheel * 0.52, L.wheelW * 0.58], [0, L.wheelW * 0.58]
    ], segLathe);
    const stemGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.055 * S], [0.020 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);

    const casterX = L.baseW * 0.5 - 0.068 * S;
    const casterZ = L.baseL * 0.5 - 0.095 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const cx = sx * casterX;
            const cz = sz * casterZ;
            const tire = markNamedPart(makeMesh(`caster_tire_${tag}`, tireGeo, matRubber));
            tire.rotation.z = Math.PI * 0.5;
            tire.position.set(cx, L.rWheel, cz);
            const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matSteel);
            hub.rotation.z = Math.PI * 0.5;
            hub.position.set(cx, L.rWheel, cz);
            const forkCap = makeMesh(`caster_fork_cap_${tag}`, makeRoundedBox(0.066 * S, 0.032 * S, 0.095 * S, 0.010 * S, 1, 2.5), matDark);
            forkCap.position.set(cx, L.rWheel * 2 + 0.008 * S, cz);
            const stem = makeMesh(`caster_stem_${tag}`, stemGeo, matSteel);
            stem.position.set(cx, L.rWheel * 2 + 0.012 * S, cz);
            animGroup.add(tire, hub, forkCap, stem);
            for (const fs of [-1, 1]) {
                makeStrutBetween(`caster_yoke_${tag}_${fs > 0 ? 'o' : 'i'}`,
                    [cx + fs * 0.028 * S, L.rWheel, cz],
                    [cx + fs * 0.026 * S, L.rWheel * 2 + 0.012 * S, cz],
                    0.009 * S, matDark, { parent: animGroup, embed: 0.012 * S });
            }
        }
    }
    tireGeo.dispose(); hubGeo.dispose(); stemGeo.dispose();

    for (const sz of [-1, 1]) {
        const endTag = sz > 0 ? 'f' : 'b';
        const bz = sz * (casterZ + 0.045 * S);
        makeStrutBetween(`brake_bar_${endTag}`, [-casterX, 0.165 * S, bz], [casterX, 0.165 * S, bz], 0.010 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
        for (const sx of [-1, 1]) {
            const pedal = makeMesh(`brake_pedal_${endTag}_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.020 * S, 0.055 * S, 0.006 * S, 1, 2.5)), sx > 0 ? matAccent : matRubberGrip);
            pedal.position.set(sx * (casterX - 0.08 * S), 0.165 * S, bz + sz * 0.022 * S);
            pedal.rotation.x = sz * 0.22;
            animGroup.add(pedal);
        }
    }

    // 2. Base Chassis, Molded Clinical Shroud & Night Guide LEDs
    const baseChassis = markNamedPart(makeMesh('gurney_base_chassis', makeRoundedBox(L.baseW, 0.058 * S, L.baseL, 0.020 * S, 2, L.smooth), matDark));
    baseChassis.position.set(0, L.baseChassisY, 0);
    const baseShroud = markNamedPart(makeMesh('gurney_base_shroud', makeRoundedBox(L.baseW - 0.024 * S, 0.082 * S, L.baseL - 0.036 * S, 0.028 * S, { segments: 2, smoothness: L.smooth, taper: 0.90 }), matShell));
    baseShroud.position.set(0, L.baseShroudY, 0);
    const baseTray = makeMesh('gurney_base_tray', makeRecessedPanel(L.baseW * 0.66, 0.036 * S, L.baseL * 0.34, 0.018 * S, 0.026 * S, 0.005 * S, { upAxis: '+y' }), matShell);
    baseTray.position.set(0, L.baseShroudY + 0.044 * S, 0);
    animGroup.add(baseChassis, baseShroud, baseTray);

    for (const sx of [-1, 1]) {
        const ledStrip = makeMesh(`night_guide_led_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.014 * S, L.baseL * 0.56, 0.004 * S, 1, 2.5), matGlow, false);
        ledStrip.position.set(sx * (L.baseW * 0.5 - 0.004 * S), L.baseChassisY - 0.006 * S, 0);
        animGroup.add(ledStrip);
    }

    // 3. Dual Hydraulic Lift Columns & Scissor Stabilizer Struts
    const colOuterGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.064 * S, 0.27 * S], [0.056 * S, 0.29 * S], [0, 0.29 * S]
    ], segLathe);
    const colPistonGeo = makeLatheProfile([
        [0, 0], [0.042 * S, 0], [0.042 * S, 0.22 * S], [0, 0.22 * S]
    ], segLathe);
    const colFlangeGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.088 * S, 0.028 * S], [0, 0.028 * S]
    ], segLathe);

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const cz = sz * L.colZ;
        const flange = makeMesh(`hydraulic_flange_${tag}`, colFlangeGeo, matDark);
        flange.position.set(0, L.baseShroudY + 0.028 * S, cz);
        const outer = markNamedPart(makeMesh(`hydraulic_outer_${tag}`, colOuterGeo, matDark));
        outer.position.set(0, L.baseShroudY + 0.032 * S, cz);
        const piston = markNamedPart(makeMesh(`hydraulic_piston_${tag}`, colPistonGeo, matSteel));
        piston.position.set(0, L.baseShroudY + 0.26 * S, cz);
        animGroup.add(flange, outer, piston);
    }
    colOuterGeo.dispose(); colPistonGeo.dispose(); colFlangeGeo.dispose();

    makeStrutBetween('hydraulic_brace_1', [0.045 * S, 0.34 * S, -L.colZ], [0.045 * S, 0.56 * S, L.colZ], 0.013 * S, matDark, { parent: animGroup, embed: 0.018 * S });
    makeStrutBetween('hydraulic_brace_2', [-0.045 * S, 0.56 * S, -L.colZ], [-0.045 * S, 0.34 * S, L.colZ], 0.013 * S, matDark, { parent: animGroup, embed: 0.018 * S });

    // 4. Main Stretcher Deck, 4 Corner Roller Bumpers, Rear Service Panel & Push Handles
    const deckFrame = markNamedPart(makeMesh('gurney_deck_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, L.deckL, 0.024 * S, 2, L.smooth)), matShell));
    deckFrame.position.set(0, L.deckY, 0);
    const deckUnderRail = makeMesh('gurney_deck_subframe', makeRoundedBox(L.deckW - 0.10 * S, 0.036 * S, L.deckL - 0.16 * S, 0.010 * S, 1, 2.5), matDark);
    deckUnderRail.position.set(0, L.deckY - L.deckThick * 0.5 - 0.012 * S, 0);
    const rearService = markNamedPart(makeMesh('gurney_rear_service_panel', makeRecessedPanel(L.deckW * 0.56, L.deckThick * 0.72, 0.022 * S, 0.014 * S, 0.012 * S, 0.004 * S), matDark));
    rearService.rotation.y = Math.PI;
    rearService.position.set(0, L.deckY, -L.deckL * 0.5 - 0.004 * S);
    animGroup.add(deckFrame, deckUnderRail, rearService);

    const bumperGeo = makeLatheProfile([
        [0, -0.022 * S], [0.052 * S, -0.022 * S], [0.058 * S, 0], [0.052 * S, 0.022 * S], [0, 0.022 * S]
    ], segLathe);
    const bumperCapGeo = makeLatheProfile([
        [0, 0], [0.034 * S, 0], [0.030 * S, 0.014 * S], [0, 0.014 * S]
    ], 10);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bx = sx * (L.deckW * 0.5 + 0.014 * S);
            const bz = sz * (L.deckL * 0.5 - 0.018 * S);
            const bmp = makeMesh(`corner_bumper_${tag}`, bumperGeo, matRubberGrip);
            bmp.position.set(bx, L.deckY, bz);
            const cap = makeMesh(`corner_bumper_cap_${tag}`, bumperCapGeo, matAccent);
            cap.position.set(bx, L.deckY + 0.018 * S, bz);
            animGroup.add(bmp, cap);
        }
    }
    bumperGeo.dispose(); bumperCapGeo.dispose();

    const handleHalfW = L.deckW * 0.34;
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const baseZ = sz * (L.deckL * 0.5 - 0.035 * S);
        const topZ = sz * (L.deckL * 0.5 + 0.048 * S);
        const topY = L.deckY + (sz > 0 ? 0.255 : 0.235) * S;
        const barPts = [
            [-handleHalfW, L.deckY, baseZ],
            [-handleHalfW, L.deckY + 0.14 * S, topZ],
            [-handleHalfW + 0.04 * S, topY, topZ],
            [handleHalfW - 0.04 * S, topY, topZ],
            [handleHalfW, L.deckY + 0.14 * S, topZ],
            [handleHalfW, L.deckY, baseZ]
        ];
        const pushBar = markNamedPart(makeMesh(`push_handle_${tag}`, makeTaperedTube(barPts, 0.014 * S, 18, 8), matSteel));
        const grip = makeMesh(`push_grip_${tag}`, makeRoundedBox(handleHalfW * 1.32, 0.036 * S, 0.036 * S, 0.014 * S, 2, 2.4), matRubberGrip);
        grip.position.set(0, topY, topZ);
        animGroup.add(pushBar, grip);
    }

    // Foot-End (+Z) Vitals Telemetry Plaque + 512px ECG Canvas Decal
    const vitalsFrame = markNamedPart(makeMesh('gurney_vitals_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.185 * S, 0.028 * S, 0.010 * S, 2, 2.5)), matDark));
    vitalsFrame.position.set(0, L.deckY + 0.145 * S, L.deckL * 0.5 + 0.048 * S);
    vitalsFrame.rotation.x = -0.22;
    const statusLed = makeMesh('vitals_status_led', makeRoundedBox(0.042 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
    statusLed.position.set(0.095 * S, 0.078 * S, 0.012 * S);
    vitalsFrame.add(statusLed);
    animGroup.add(vitalsFrame);
    mountSurfaceDecal('gurney_vitals_screen', vitalsFrame, matVitalsDecal, [0.24 * S, 0.148 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    // 5. Under-Deck Prismatic Supply Drawer (drawer_supply_pivot)
    const drawerY = L.deckY - L.deckThick * 0.5 - L.drawerH * 0.5 - 0.016 * S;
    const drawerAnchorZ = L.deckL * 0.5 - 0.10 * S;
    const drawerBay = makeMesh('gurney_drawer_bay', makeRoundedBox(L.drawerW + 0.042 * S, L.drawerH + 0.026 * S, L.drawerD + 0.03 * S, 0.010 * S, 1, 2.5), matDark);
    drawerBay.position.set(0, drawerY + 0.014 * S, drawerAnchorZ - L.drawerD * 0.5 - 0.012 * S);
    animGroup.add(drawerBay);

    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, drawerY, drawerAnchorZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerBox = markNamedPart(makeMesh('gurney_supply_tray', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matShell));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFront = makeMesh('gurney_supply_front', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.016 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matShell);
    drawerFront.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('gurney_supply_pull', makeRoundedBox(0.14 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5), matAccent);
    drawerPull.position.set(0, 0, 0.024 * S);
    const gauzeKit = makeMesh('supply_gauze_kit', makeRoundedBox(0.14 * S, 0.055 * S, 0.16 * S, 0.010 * S, 1, 2.4), matLinen);
    gauzeKit.position.set(-0.10 * S, 0.002 * S, -L.drawerD * 0.48);
    gauzeKit.rotation.y = 0.06;
    const medPouch = makeMesh('supply_med_pouch', makeRoundedBox(0.12 * S, 0.048 * S, 0.14 * S, 0.012 * S, 1, 2.4), matAccent);
    medPouch.position.set(0.10 * S, -0.002 * S, -L.drawerD * 0.44);
    medPouch.rotation.y = -0.05;
    drawerOff.add(drawerBox, drawerFront, drawerPull, gauzeKit, medPouch);

    // 6. Lower Mattress Section, Folded Blanket & Articulated Backrest (backrest_pivot)
    const lowerMatStartZ = L.backrestHingeZ + 0.018 * S;
    const lowerMatEndZ = L.deckL * 0.5 - 0.042 * S;
    const lowerMatL = lowerMatEndZ - lowerMatStartZ;
    const lowerMatZ = (lowerMatStartZ + lowerMatEndZ) * 0.5;
    const matBaseY = L.deckY + L.deckThick * 0.5;

    const mattressLower = markNamedPart(makeMesh('gurney_mattress_lower', makeRoundedBox(L.deckW - 0.065 * S, L.mattressH, lowerMatL, 0.036 * S, 3, 2.25), matMattress));
    mattressLower.position.set(0, matBaseY + L.mattressH * 0.5 - 0.006 * S, lowerMatZ);
    const blanket = markNamedPart(makeMesh('gurney_folded_blanket', makeRoundedBox(L.deckW - 0.052 * S, 0.042 * S, 0.34 * S, 0.018 * S, 2, 2.2), matLinen));
    blanket.position.set(0, matBaseY + L.mattressH + 0.010 * S, lowerMatEndZ - 0.20 * S);
    const beltStrap = makeMesh('gurney_restraint_strap', makeRoundedBox(L.deckW - 0.046 * S, 0.014 * S, 0.065 * S, 0.004 * S, 1, 2.5), matDark);
    beltStrap.position.set(0, matBaseY + L.mattressH - 0.002 * S, lowerMatZ - 0.14 * S);
    const beltBuckle = makeMesh('gurney_restraint_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.072 * S, 0.006 * S, 1, 2.5)), matSteel);
    beltBuckle.position.set(0.04 * S, matBaseY + L.mattressH + 0.004 * S, lowerMatZ - 0.14 * S);
    animGroup.add(mattressLower, blanket, beltStrap, beltBuckle);

    const backrestRestRad = 0.21;
    const backrestPivot = markNamedPart(mountPivotAtLocal('backrest_pivot', animGroup, [0, matBaseY, L.backrestHingeZ], {
        role: 'backrest_tilt', kind: 'rigid_pivot', axes: ['x'],
        limitsDeg: { x: [-12, 36] }, defaultOpenRatio: openAmount
    }));
    const backrestOff = makeOffsetGroup(backrestPivot, 'backrest_tilt_offset', { rot: [backrestRestRad + openAmount * 0.44, 0, 0] });
    const backPan = makeMesh('gurney_backrest_pan', makeRoundedBox(L.deckW - 0.08 * S, 0.024 * S, L.backrestL, 0.008 * S, 1, 2.5), matShell);
    backPan.position.set(0, 0.012 * S, -L.backrestL * 0.5 - 0.008 * S);
    const mattressUpper = markNamedPart(makeMesh('gurney_mattress_upper', makeRoundedBox(L.deckW - 0.065 * S, L.mattressH, L.backrestL, 0.036 * S, 3, 2.25), matMattress));
    mattressUpper.position.set(0, L.mattressH * 0.5 + 0.014 * S, -L.backrestL * 0.5 - 0.008 * S);
    const pillow = markNamedPart(makeMesh('gurney_pillow', makeRoundedBox(L.deckW * 0.62, 0.085 * S, 0.26 * S, 0.036 * S, 3, 2.15), matLinen));
    pillow.position.set(0, L.mattressH + 0.048 * S, -L.backrestL + 0.16 * S);
    pillow.rotation.y = 0.035;
    backrestOff.add(backPan, mattressUpper, pillow);

    makeStrutBetween('backrest_gas_spring',
        [0, L.deckY + 0.01 * S, L.backrestHingeZ - L.backrestL * 0.55],
        [0, matBaseY + Math.sin(backrestRestRad + openAmount * 0.44) * L.backrestL * 0.42, L.backrestHingeZ - Math.cos(backrestRestRad + openAmount * 0.44) * L.backrestL * 0.42],
        0.012 * S, matSteel, { parent: animGroup, embed: 0.012 * S });

    // 7. Outward-Folding Hinged Side Rails (rail_l_pivot & rail_r_pivot)
    const railZ = 0.04 * S;
    const halfRailL = L.railLen * 0.5;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const limitsZ = sgn > 0 ? [-110, 0] : [0, 110];
        const foldRad = -sgn * openAmount * 1.62;
        const railPivot = markNamedPart(mountPivotAtLocal(`rail_${tag}_pivot`, animGroup, [sgn * (L.deckW * 0.5 + 0.014 * S), L.deckY + 0.012 * S, railZ], {
            role: 'side_rail_hinge', kind: 'rigid_pivot', axes: ['z'],
            limitsDeg: { z: limitsZ }, defaultOpenRatio: openAmount
        }));
        const railOff = makeOffsetGroup(railPivot, `rail_${tag}_offset`, { rot: [0, 0, foldRad] });

        const railLoopPts = [
            [0, 0.012 * S, -halfRailL],
            [0, L.railH - 0.04 * S, -halfRailL],
            [0, L.railH, -halfRailL + 0.06 * S],
            [0, L.railH, halfRailL - 0.06 * S],
            [0, L.railH - 0.04 * S, halfRailL],
            [0, 0.012 * S, halfRailL]
        ];
        const topLoop = markNamedPart(makeMesh(`side_rail_loop_${tag}`, makeTaperedTube(railLoopPts, L.rRail, 20, 8), matSteel));
        const bottomBar = makeMesh(`side_rail_base_${tag}`, makeRoundedBox(0.026 * S, 0.026 * S, L.railLen + 0.02 * S, 0.008 * S, 1, 2.5), matDark);
        bottomBar.position.set(0, 0.014 * S, 0);
        const latch = makeMesh(`side_rail_latch_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.038 * S, 0.11 * S, 0.008 * S, 1, 2.5)), matAccent);
        latch.position.set(sgn * 0.008 * S, 0.028 * S, 0);
        railOff.add(topLoop, bottomBar, latch);

        for (const bz of [-halfRailL * 0.56, -halfRailL * 0.18, halfRailL * 0.18, halfRailL * 0.56]) {
            makeStrutBetween(`side_rail_post_${tag}_${bz > 0 ? 'f' : 'b'}_${Math.round(Math.abs(bz) * 100)}`,
                [0, 0.016 * S, bz], [0, L.railH, bz], 0.009 * S, matSteel, { parent: railOff, embed: 0.010 * S });
        }
        for (const hz of [-halfRailL * 0.72, halfRailL * 0.72]) {
            const knuckle = makeMesh(`side_rail_hinge_${tag}_${hz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.046 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.5), matDark);
            knuckle.position.set(-sgn * 0.014 * S, 0.0, hz);
            railOff.add(knuckle);
        }
    }

    // 8. Optional Telescoping IV Pole, Saline Drip Bag & Under-Deck Oxygen Cylinder
    if (hasIvPole) {
        const ivX = -L.deckW * 0.5 + 0.062 * S;
        const ivZ = -L.deckL * 0.5 + 0.072 * S;
        const ivBaseY = L.deckY + L.deckThick * 0.5 - 0.012 * S;

        const ivClamp = makeMesh('iv_pole_clamp', makeRoundedBox(0.064 * S, 0.056 * S, 0.064 * S, 0.012 * S, 1, 2.5), matDark);
        ivClamp.position.set(ivX, ivBaseY + 0.014 * S, ivZ);
        const ivLowerGeo = makeLatheProfile([[0, 0], [L.rPole * 1.25, 0], [L.rPole * 1.25, 0.58 * S], [0, 0.58 * S]], 10);
        const ivUpperGeo = makeLatheProfile([[0, 0], [L.rPole * 0.90, 0], [L.rPole * 0.90, 0.56 * S], [0, 0.56 * S]], 10);
        const ivCollarGeo = makeLatheProfile([[0, 0], [L.rPole * 1.85, 0], [L.rPole * 1.85, 0.046 * S], [0, 0.046 * S]], 10);

        const ivLower = markNamedPart(makeMesh('iv_pole_lower', ivLowerGeo, matSteel));
        ivLower.position.set(ivX, ivBaseY, ivZ);
        const ivCollar = makeMesh('iv_pole_collar', ivCollarGeo, matDark);
        ivCollar.position.set(ivX, ivBaseY + 0.56 * S, ivZ);
        const ivUpper = markNamedPart(makeMesh('iv_pole_upper', ivUpperGeo, matSteel));
        ivUpper.position.set(ivX, ivBaseY + 0.57 * S, ivZ);
        animGroup.add(ivClamp, ivLower, ivCollar, ivUpper);
        ivLowerGeo.dispose(); ivUpperGeo.dispose(); ivCollarGeo.dispose();

        const ivTopY = ivBaseY + 1.12 * S;
        for (const hs of [-1, 1]) {
            const hookPts = [
                [ivX, ivTopY - 0.02 * S, ivZ],
                [ivX + hs * 0.065 * S, ivTopY + 0.025 * S, ivZ],
                [ivX + hs * 0.11 * S, ivTopY - 0.018 * S, ivZ],
                [ivX + hs * 0.092 * S, ivTopY - 0.036 * S, ivZ]
            ];
            animGroup.add(makeMesh(`iv_hook_${hs > 0 ? 'l' : 'r'}`, makeTaperedTube(hookPts, 0.006 * S, 12, 6), matSteel));
        }

        const bagX = ivX + 0.095 * S;
        const bagY = ivTopY - 0.155 * S;
        const bagFluid = makeMesh('iv_saline_fluid', makeRoundedBox(0.092 * S, 0.135 * S, 0.040 * S, 0.016 * S, 2, 2.2), matSalineFluid);
        bagFluid.position.set(bagX, bagY - 0.016 * S, ivZ);
        const bagShell = markNamedPart(makeMesh('iv_saline_bag', makeRoundedBox(0.112 * S, 0.195 * S, 0.056 * S, 0.022 * S, 2, 2.2), matSalineGlass, false));
        bagShell.position.set(bagX, bagY, ivZ);
        const bagTab = makeMesh('iv_saline_hanger', makeRoundedBox(0.036 * S, 0.042 * S, 0.012 * S, 0.004 * S, 1, 2.5), matShell);
        bagTab.position.set(bagX, bagY + 0.105 * S, ivZ);
        const dripChamber = makeMesh('iv_drip_chamber', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.065 * S], [0, 0.065 * S]], 8), matSalineGlass, false);
        dripChamber.position.set(bagX, bagY - 0.155 * S, ivZ);
        const tubePts = [
            [bagX, bagY - 0.155 * S, ivZ],
            [bagX + 0.02 * S, bagY - 0.34 * S, ivZ + 0.04 * S],
            [ivX + 0.04 * S, L.deckY + 0.24 * S, ivZ + 0.16 * S],
            [ivX + 0.01 * S, L.deckY + 0.06 * S, ivZ + 0.24 * S]
        ];
        const dripTube = makeMesh('iv_infusion_tube', makeTaperedTube(tubePts, 0.0045 * S, 14, 6), matShell);
        animGroup.add(bagFluid, bagShell, bagTab, dripChamber, dripTube);
        mountSurfaceDecal('iv_saline_label_decal', bagShell, matSalineLabel, [0.076 * S, 0.082 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        // Under-Deck Oxygen Cylinder & Circular Pressure Gauge
        const tankX = -L.baseW * 0.24;
        const tankY = L.baseShroudY + L.rTank + 0.026 * S;
        const tankZ = -L.baseL * 0.16;
        const tankGeo = makeLatheProfile([
            [0, 0], [L.rTank * 0.92, 0], [L.rTank, 0.022 * S],
            [L.rTank, 0.34 * S], [L.rTank * 0.84, 0.41 * S],
            [L.rTank * 0.36, 0.45 * S], [0, 0.45 * S]
        ], segLathe);
        const o2Tank = markNamedPart(makeMesh('gurney_o2_tank', tankGeo, matO2));
        o2Tank.rotation.x = Math.PI * 0.5;
        o2Tank.position.set(tankX, tankY, tankZ - 0.20 * S);
        const o2Valve = makeMesh('gurney_o2_valve', makeRoundedBox(0.044 * S, 0.044 * S, 0.056 * S, 0.008 * S, 1, 2.5), matBrass);
        o2Valve.position.set(tankX, tankY, tankZ + 0.275 * S);
        const gaugeBody = makeMesh('gurney_o2_gauge_body', makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.016 * S], [0, 0.016 * S]], 10), matBrass);
        gaugeBody.position.set(tankX, tankY + 0.022 * S, tankZ + 0.275 * S);
        animGroup.add(o2Tank, o2Valve, gaugeBody);
        tankGeo.dispose();
        mountSurfaceDecal('gurney_o2_gauge_dial', gaugeBody, matGaugeDecal, [0.048 * S, 0.048 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
        for (const sz of [-0.10 * S, 0.08 * S]) {
            const cradle = makeMesh(`o2_cradle_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.rTank * 2.15, 0.032 * S, 0.036 * S, 0.008 * S, 1, 2.5), matDark);
            cradle.position.set(tankX, L.baseShroudY + 0.042 * S, tankZ + sz);
            animGroup.add(cradle);
        }
    }

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.46], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('top_stack', backrestOff, [0, L.mattressH + 0.02 * S, -L.backrestL * 0.5], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(animGroup, { name: 'col_gurney_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(backrestOff, { name: 'col_gurney_backrest', type: 'box', parentNode: backrestOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}