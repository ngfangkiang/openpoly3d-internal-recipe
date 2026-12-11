// Asset: hospital_mri_unit | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical 3.0T MRI Scanner with Hollow Beveled Gantry Bore, Prismatic Sliding Patient Table,
// Optional RF Head Coil & Articulated Telemetry Monitor Suite, Rear Service Door & Cryo Turret.

export const meta = {
    id: 'hospital_mri_unit',
    name: 'Hospital MRI Unit',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.75, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_scanner', 'sliding_patient_table', 'rear_service_access', 'telemetry_monitor'],
    sceneTags: ['hospital', 'clinic', 'mri', 'medical', 'scanner', 'radiology', 'diagnostic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'pediatric_sky', 'diagnostic_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boreDiameter: { type: 'number', group: 'proportion', default: 0.78, min: 0.70, max: 0.88, step: 0.06 },
        accessorySuite: { type: 'select', group: 'structure', default: 'full_suite', options: ['full_suite', 'coil_only', 'clean_bore'] },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: '3.0T Clinical MRI Suite', values: { colorway: 'clinical_white', accentColor: '', boreDiameter: 0.78, accessorySuite: 'full_suite', openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Bore', values: { colorway: 'pediatric_sky', accentColor: '', boreDiameter: 0.70, accessorySuite: 'clean_bore', openAmount: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Wide-Bore Active Scan', values: { colorway: 'diagnostic_slate', accentColor: '', boreDiameter: 0.88, accessorySuite: 'full_suite', openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Diagnostic Run', values: { colorway: 'clinical_white', accentColor: '#00E5FF', boreDiameter: 0.78, accessorySuite: 'coil_only', openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pediatric Open Bore', values: { colorway: 'pediatric_sky', accentColor: '#3B8C5A', boreDiameter: 0.84, accessorySuite: 'clean_bore', openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_patient_bed', 'hospital_vitals_monitor_cart', 'hospital_iv_stand', 'hospital_medicine_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'pediatric_sky', 'diagnostic_slate'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boreDiameter = clamp(options.boreDiameter, 0.70, 0.88, 0.78);
    const accessorySuite = pick(options.accessorySuite, ['full_suite', 'coil_only', 'clean_bore'], 'full_suite');
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boreDiameter, accessorySuite, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { shell: '#EEF3F7', trim: '#4A5D72', pad: '#2E6DA4', rubber: '#2D343D', steel: '#BCC8D4', darkMetal: '#38414C', glow: '#00E5FF', stripe: '#2F6FD6' },
        pediatric_sky: { shell: '#F2F7FA', trim: '#5B9BC8', pad: '#3B8C5A', rubber: '#37424D', steel: '#C2CED8', darkMetal: '#465463', glow: '#4DE8B8', stripe: '#FF9E2C' },
        diagnostic_slate: { shell: '#DCE3EA', trim: '#343D48', pad: '#2B3A4A', rubber: '#232830', steel: '#B4C0CC', darkMetal: '#2A3038', glow: '#38B6FF', stripe: '#00C2D1' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasHeadCoil = accessorySuite === 'full_suite' || accessorySuite === 'coil_only';
    const hasControlMonitor = accessorySuite === 'full_suite';
    const rBore = boreDiameter * 0.5 * S;
    const gantryW = (boreDiameter + 1.12) * S;
    const gantryH = (boreDiameter + 1.18) * S;
    const gantryD = 1.24 * S;
    const gantryZ = -0.64 * S;
    const boreCenterY = 0.98 * S;
    const cradleW = Math.min(0.54 * S, rBore * 1.46);
    const cradleLen = 1.68 * S;
    const tablePivotY = 0.77 * S;
    const cradleTopY = tablePivotY + 0.055 * S;
    const pedestalZ = 0.72 * S;
    const pedestalD = 1.26 * S;
    const pedestalW = 0.62 * S;
    const tableStroke = 0.88 * S;

    const L = strictLayout({
        S, boreDiameter, rBore, gantryW, gantryH, gantryD, gantryZ, boreCenterY,
        cradleW, cradleLen, tablePivotY, cradleTopY, pedestalZ, pedestalD, pedestalW, tableStroke,
        plinthH: 0.13 * S,
        smooth: roleProfile.smoothness || 2.38,
        hasHeadCoil: hasHeadCoil ? 1 : 0,
        hasControlMonitor: hasControlMonitor ? 1 : 0
    });

    const matShell = makeMat('mat_mri_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: 'none', clearcoat: 0.18, clearcoatRoughness: 0.35
    });
    const matTrim = makeMat('mat_mri_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.08, microKind: 'panel_lines'
    });
    const matStripe = makeMat('mat_mri_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.44, metalness: 0.06
    });
    const matPad = makeMat('mat_mri_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.84, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_mri_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_mri_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_mri_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.82
    });
    const matEstop = makeMat('mat_mri_estop', 'cloth_accent', {
        color: '#D93848', roughness: 0.32, metalness: 0.06
    });
    const matGlass = makeMat('mat_mri_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.30, depthWrite: false
    });
    const matGlow = makeMat('mat_mri_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matScanScreen = makeCanvasDecal('mat_mri_scan_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1E3A52';
        ctx.lineWidth = 4;
        for (let i = 1; i < 8; i++) {
            ctx.beginPath(); ctx.moveTo((w / 8) * i, 56); ctx.lineTo((w / 8) * i, h - 72); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(20, 56 + ((h - 128) / 6) * i); ctx.lineTo(w - 20, 56 + ((h - 128) / 6) * i); ctx.stroke();
        }
        ctx.fillStyle = '#12283D';
        ctx.fillRect(0, 0, w, 54);
        ctx.fillStyle = '#4DE8FF';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('MRI 3.0T  AXIAL T2', 20, 36, w - 160);
        ctx.fillStyle = '#56E39F';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('READY', w - 110, 36, 95);

        const cx = w * 0.42, cy = h * 0.49;
        ctx.strokeStyle = '#D9ECFA';
        ctx.lineWidth = 10;
        ctx.beginPath(); ctx.ellipse(cx, cy, 118, 142, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#3B566E';
        ctx.beginPath(); ctx.ellipse(cx, cy, 102, 126, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#6C8CA6';
        ctx.beginPath(); ctx.ellipse(cx - 34, cy - 8, 42, 84, -0.1, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + 34, cy - 8, 42, 84, 0.1, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#132436';
        ctx.beginPath(); ctx.ellipse(cx - 14, cy - 12, 11, 34, 0.18, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx + 14, cy - 12, 11, 34, -0.18, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(cx - 138, cy); ctx.lineTo(cx + 138, cy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx, cy - 154); ctx.lineTo(cx, cy + 154); ctx.stroke();

        ctx.fillStyle = '#8FB8D8';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('TR: 4200ms', w - 150, 120, 138);
        ctx.fillText('TE: 98ms', w - 150, 152, 138);
        ctx.fillText('SLICE: 4.0', w - 150, 184, 138);
        ctx.fillText('SAR: 1.2W', w - 150, 216, 138);

        ctx.strokeStyle = '#56E39F';
        ctx.lineWidth = 5;
        ctx.beginPath();
        const wy = h - 38;
        ctx.moveTo(20, wy);
        for (let x = 20; x < w - 20; x += 28) {
            ctx.lineTo(x + 8, wy);
            ctx.lineTo(x + 14, wy - 24);
            ctx.lineTo(x + 20, wy + 14);
            ctx.lineTo(x + 26, wy);
        }
        ctx.stroke();
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.22, metalness: 0.05,
        emissive: '#38B6FF', emissiveIntensity: nightMode ? 1.15 : 0.45,
        dayEmissive: '#38B6FF', dayEmissiveIntensity: 0.45,
        nightEmissive: '#38B6FF', nightEmissiveIntensity: 1.15
    });

    const matControlDecal = makeCanvasDecal('mat_mri_console_decal', (ctx, w, h) => {
        ctx.fillStyle = '#182430';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A6B88';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('3.0T MRI', 26, 54, w - 52);
        const btnColors = ['#2F6FD6', '#3B8C5A', '#2F6FD6', '#FF9E2C', '#4A6B88', '#4A6B88'];
        for (let i = 0; i < 6; i++) {
            const bx = 26 + (i % 2) * 108;
            const by = 82 + Math.floor(i / 2) * 56;
            ctx.fillStyle = btnColors[i];
            ctx.fillRect(bx, by, 88, 38);
            ctx.fillStyle = '#EAF4FC';
            ctx.fillRect(bx + 12, by + 14, 40, 10);
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.28, metalness: 0.04,
        emissive: '#2EA8E6', emissiveIntensity: nightMode ? 0.85 : 0.22,
        dayEmissive: '#2EA8E6', dayEmissiveIntensity: 0.22,
        nightEmissive: '#2EA8E6', nightEmissiveIntensity: 0.85
    });

    const matHazardDecal = makeCanvasDecal('mat_mri_hazard_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F6C93E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1C2229';
        ctx.lineWidth = 10;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#1C2229';
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('CAUTION', 56, 52, w - 80);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('STRONG MAGNET', 24, 96, w - 48);
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('NO METAL OBJECTS', 22, 134, w - 44);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 12;
        ctx.beginPath(); ctx.arc(w * 0.5, 196, 34, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(w * 0.5 - 24, 172); ctx.lineTo(w * 0.5 + 24, 220); ctx.stroke();
    }, { width: 256, height: 256, transparent: false, roughness: 0.42, metalness: 0.02 });

    const matGaugeDecal = makeCanvasDecal('mat_mri_cryo_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#F3F7FA';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#2B3540';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
            ctx.strokeStyle = i >= 8 ? '#C93B4B' : '#2B3540';
            ctx.lineWidth = i % 2 === 0 ? 6 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx.stroke();
        }
        ctx.fillStyle = '#1E2A36';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('He BAR', cx - 44, cy + 58, 92);
        ctx.strokeStyle = '#D93848';
        ctx.lineWidth = 7;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.54, cy - r * 0.36); ctx.stroke();
        ctx.fillStyle = '#2B3540';
        ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mri_shell) matByName.mat_mri_shell.color.set(p.shell);
        if (matByName.mat_mri_trim) matByName.mat_mri_trim.color.set(p.trim);
        if (matByName.mat_mri_stripe) matByName.mat_mri_stripe.color.set(p.stripe);
        if (matByName.mat_mri_pad) matByName.mat_mri_pad.color.set(p.pad);
        if (matByName.mat_mri_rubber) matByName.mat_mri_rubber.color.set(p.rubber);
        if (matByName.mat_mri_glow) {
            matByName.mat_mri_glow.color.set(g);
            setDayEmissive(matByName.mat_mri_glow, g, 0.38);
            setNightEmissive(matByName.mat_mri_glow, g, 1.55);
        }
    });

    const gantryGroup = makeGroup('mri_gantry_group');
    animGroup.add(gantryGroup);

    const hw = L.gantryW * 0.5;
    const baseY = L.plinthH - 0.015 * S;
    const shoulderY = L.boreCenterY + L.rBore * 0.32;
    const archRx = hw;
    const archRy = L.gantryH - shoulderY;
    const outerPts = [[-hw * 0.90, baseY], [hw * 0.90, baseY], [hw, baseY + 0.16 * S]];
    const archSegs = lodSeg(18, 12);
    for (let i = 0; i <= archSegs; i++) {
        const a = (i / archSegs) * Math.PI;
        outerPts.push([Math.cos(a) * archRx, shoulderY + Math.sin(a) * archRy]);
    }
    outerPts.push([-hw, baseY + 0.16 * S]);

    const boreHolePts = [];
    const boreSegs = lodSeg(24, 16);
    for (let i = boreSegs - 1; i >= 0; i--) {
        const a = (i / boreSegs) * Math.PI * 2;
        boreHolePts.push([Math.cos(a) * L.rBore, L.boreCenterY + Math.sin(a) * L.rBore]);
    }

    const gantryShellGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.gantryD, 0.048 * S, {
        axis: 'z', bevelSegments: 3, smoothBevel: true, holes: [boreHolePts]
    }), 0.08);
    const gantryShell = markNamedPart(makeMesh('mri_gantry_shell', gantryShellGeo, matShell));
    gantryShell.position.set(0, 0, L.gantryZ);
    gantryGroup.add(gantryShell);

    const gantryPlinth = markNamedPart(makeMesh('mri_gantry_plinth', makeRoundedBox(L.gantryW * 0.94, L.plinthH, L.gantryD + 0.08 * S, 0.024 * S, 2, L.smooth), matTrim));
    gantryPlinth.position.set(0, L.plinthH * 0.5, L.gantryZ);
    const gantryFootSkirt = makeMesh('mri_gantry_foot_skirt', makeRoundedBox(L.gantryW * 0.97, 0.042 * S, L.gantryD + 0.11 * S, 0.014 * S, 2, 2.5), matRubber);
    gantryFootSkirt.position.set(0, 0.021 * S, L.gantryZ);
    gantryGroup.add(gantryPlinth, gantryFootSkirt);

    const rLinerOut = L.rBore + 0.022 * S;
    const rLinerIn = L.rBore - 0.012 * S;
    const halfLen = L.gantryD * 0.5 + 0.036 * S;
    const boreLinerGeo = makeLatheProfile([
        [rLinerIn, -halfLen],
        [rLinerOut + 0.045 * S, -halfLen],
        [rLinerOut + 0.055 * S, -halfLen + 0.032 * S],
        [rLinerOut, -halfLen + 0.065 * S],
        [rLinerOut, halfLen - 0.065 * S],
        [rLinerOut + 0.055 * S, halfLen - 0.032 * S],
        [rLinerOut + 0.045 * S, halfLen],
        [rLinerIn, halfLen],
        [rLinerIn, -halfLen]
    ], lodSeg(24, 16));
    const boreLiner = markNamedPart(makeMesh('mri_bore_liner', boreLinerGeo, matTrim));
    boreLiner.rotation.x = Math.PI * 0.5;
    boreLiner.position.set(0, L.boreCenterY, L.gantryZ);
    gantryGroup.add(boreLiner);

    const ledRingGeo = makeLatheProfile([
        [rLinerIn - 0.004 * S, -0.016 * S],
        [rLinerIn + 0.016 * S, -0.016 * S],
        [rLinerIn + 0.016 * S, 0.016 * S],
        [rLinerIn - 0.004 * S, 0.016 * S],
        [rLinerIn - 0.004 * S, -0.016 * S]
    ], lodSeg(24, 16));
    for (const [idx, zOff] of [L.gantryD * 0.5 - 0.055 * S, -L.gantryD * 0.5 + 0.055 * S].entries()) {
        const ring = makeMesh(`mri_bore_led_ring_${idx === 0 ? 'f' : 'b'}`, ledRingGeo, matGlow, false);
        ring.rotation.x = Math.PI * 0.5;
        ring.position.set(0, L.boreCenterY, L.gantryZ + zOff);
        gantryGroup.add(ring);
    }
    ledRingGeo.dispose();

    const frontFaceZ = L.gantryZ + L.gantryD * 0.5 + 0.048 * S;
    const rearFaceZ = L.gantryZ - L.gantryD * 0.5 - 0.048 * S;

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const stripe = makeMesh(`mri_front_accent_stripe_${tag}`, makeRoundedBox(0.08 * S, 0.42 * S, 0.022 * S, 0.008 * S, 2, 2.5), matStripe);
        stripe.position.set(sgn * (L.rBore + 0.34 * S), L.boreCenterY + 0.16 * S, frontFaceZ + 0.006 * S);
        gantryGroup.add(stripe);

        const cheekVent = makeMesh(`mri_side_vent_${tag}`, makeRecessedPanel(0.05 * S, 0.58 * S, 0.62 * S, 0.036 * S, 0.024 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matTrim);
        cheekVent.position.set(sgn * (hw + 0.008 * S), L.boreCenterY - 0.16 * S, L.gantryZ);
        gantryGroup.add(cheekVent);
        for (let k = 0; k < 4; k++) {
            const slat = makeMesh(`mri_side_slat_${tag}_${k}`, makeRoundedBox(0.016 * S, 0.024 * S, 0.50 * S, 0.004 * S, 1, 2.5), matDarkMetal);
            slat.position.set(sgn * (hw + 0.022 * S), L.boreCenterY - 0.32 * S + k * 0.105 * S, L.gantryZ);
            gantryGroup.add(slat);
        }
    }

    const consolePanelL = markNamedPart(makeMesh('mri_front_console_l', makeRoundedBox(0.24 * S, 0.28 * S, 0.032 * S, 0.010 * S, 2, 2.5), matDarkMetal));
    consolePanelL.position.set(L.rBore + 0.22 * S, L.boreCenterY - 0.12 * S, frontFaceZ + 0.012 * S);
    gantryGroup.add(consolePanelL);
    mountSurfaceDecal('mri_front_console_decal', consolePanelL, matControlDecal, [0.20 * S, 0.24 * S], { face: '+z', surfaceOffset: 0.0045 });

    const estopBox = makeMesh('mri_estop_housing', makeRoundedBox(0.14 * S, 0.16 * S, 0.038 * S, 0.008 * S, 2, 2.5), matDarkMetal);
    estopBox.position.set(-(L.rBore + 0.22 * S), L.boreCenterY - 0.08 * S, frontFaceZ + 0.014 * S);
    const estopCapGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S], [0.038 * S, 0.022 * S], [0.038 * S, 0.038 * S], [0.028 * S, 0.044 * S], [0, 0.044 * S]], 12);
    const estopBtn = markNamedPart(makeMesh('mri_estop_button', estopCapGeo, matEstop));
    estopBtn.rotation.x = Math.PI * 0.5;
    estopBtn.position.set(-(L.rBore + 0.22 * S), L.boreCenterY - 0.08 * S, frontFaceZ + 0.030 * S);
    gantryGroup.add(estopBox, estopBtn);
    estopCapGeo.dispose();

    const cryoBase = markNamedPart(makeMesh('mri_cryo_turret_base', makeRoundedBox(0.56 * S, 0.14 * S, 0.52 * S, 0.024 * S, 2, L.smooth), matTrim));
    cryoBase.position.set(-0.18 * S, L.gantryH + 0.03 * S, L.gantryZ - 0.10 * S);
    const cryoStackGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.18 * S], [0.155 * S, 0.19 * S], [0.155 * S, 0.23 * S], [0.11 * S, 0.24 * S], [0.11 * S, 0.34 * S], [0, 0.34 * S]], 14);
    const cryoStack = markNamedPart(makeMesh('mri_cryo_exhaust_stack', cryoStackGeo, matSteel));
    cryoStack.position.set(-0.22 * S, L.gantryH + 0.08 * S, L.gantryZ - 0.12 * S);
    const rGauge = 0.068 * S;
    const gaugeGeo = makeLatheProfile([[0, 0], [rGauge, 0], [rGauge, 0.034 * S], [rGauge * 0.90, 0.038 * S], [0, 0.038 * S]], 14);
    const cryoGauge = makeMesh('mri_cryo_pressure_gauge', gaugeGeo, matDarkMetal);
    cryoGauge.rotation.x = Math.PI * 0.5;
    cryoGauge.position.set(-0.02 * S, L.gantryH + 0.12 * S, L.gantryZ + 0.15 * S);
    gantryGroup.add(cryoBase, cryoStack, cryoGauge);
    mountSurfaceDecal('mri_cryo_gauge_face', cryoGauge, matGaugeDecal, [rGauge * 1.68, rGauge * 1.68], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 });
    cryoStackGeo.dispose(); gaugeGeo.dispose();

    const statusBeaconBase = makeMesh('mri_beacon_base', makeRoundedBox(0.14 * S, 0.045 * S, 0.14 * S, 0.012 * S, 2, 2.5), matDarkMetal);
    statusBeaconBase.position.set(0.32 * S, L.gantryH + 0.015 * S, L.gantryZ + 0.12 * S);
    const beaconDomeGeo = makeLatheProfile([[0, 0], [0.046 * S, 0], [0.044 * S, 0.052 * S], [0.030 * S, 0.072 * S], [0, 0.078 * S]], 12);
    const statusBeacon = makeMesh('mri_status_beacon', beaconDomeGeo, matGlow, false);
    statusBeacon.position.set(0.32 * S, L.gantryH + 0.032 * S, L.gantryZ + 0.12 * S);
    gantryGroup.add(statusBeaconBase, statusBeacon);
    beaconDomeGeo.dispose();

    const rearBayW = 0.54 * S, rearBayH = 0.56 * S, rearBayD = 0.08 * S;
    const rearBayX = L.rBore + 0.16 * S;
    const rearBayY = 0.48 * S;
    const rearServiceBay = markNamedPart(makeMesh('mri_rear_service_bay', makeRecessedPanel(rearBayW, rearBayH, rearBayD, 0.036 * S, 0.055 * S, 0.008 * S), matDarkMetal));
    rearServiceBay.rotation.y = Math.PI;
    rearServiceBay.position.set(rearBayX, rearBayY, rearFaceZ - 0.012 * S);
    gantryGroup.add(rearServiceBay);

    const rearDoorPivot = markNamedPart(mountPivotAtLocal('rear_door_pivot', animGroup, [rearBayX + rearBayW * 0.5 - 0.015 * S, rearBayY, rearFaceZ - rearBayD * 0.5 - 0.014 * S], {
        role: 'service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: 0
    }));
    const rearDoorPanel = markNamedPart(makeMesh('mri_rear_service_door', makeRoundedBox(rearBayW - 0.02 * S, rearBayH - 0.02 * S, 0.024 * S, 0.008 * S, 2, 2.5), matShell));
    rearDoorPanel.position.set(-(rearBayW * 0.5 - 0.015 * S), 0, -0.012 * S);
    const rearDoorHandle = makeMesh('mri_rear_door_handle', makeRoundedBox(0.024 * S, 0.11 * S, 0.026 * S, 0.006 * S, 1, 2.5), matSteel);
    rearDoorHandle.position.set(-(rearBayW - 0.07 * S), 0, -0.032 * S);
    rearDoorPivot.add(rearDoorPanel, rearDoorHandle);

    const rearJunction = makeMesh('mri_rear_power_box', makeRoundedBox(0.36 * S, 0.42 * S, 0.09 * S, 0.014 * S, 2, 2.5), matTrim);
    rearJunction.position.set(-(L.rBore + 0.22 * S), 0.44 * S, rearFaceZ - 0.028 * S);
    gantryGroup.add(rearJunction);
    const rearPlaque = makeMesh('mri_rear_hazard_plaque', makeRoundedBox(0.24 * S, 0.24 * S, 0.012 * S, 0.004 * S, 1, 2.5), matDarkMetal);
    mountOnBounds(rearPlaque, rearJunction, '-z', 0.002 * S, [0, 0.04 * S, 0], gantryGroup);
    mountSurfaceDecal('mri_rear_hazard_decal', rearPlaque, matHazardDecal, [0.21 * S, 0.21 * S], { face: '-z', surfaceOffset: 0.0045 });

    const cryoConduitGeo = makeTaperedTube([
        [-0.22 * S, L.gantryH + 0.12 * S, L.gantryZ - 0.24 * S],
        [-0.36 * S, L.gantryH - 0.12 * S, rearFaceZ - 0.08 * S],
        [-(L.rBore + 0.22 * S), 0.92 * S, rearFaceZ - 0.07 * S],
        [-(L.rBore + 0.22 * S), 0.58 * S, rearFaceZ - 0.04 * S]
    ], 0.028 * S, 14, 8);
    const cryoConduit = makeMesh('mri_rear_cryo_conduit', cryoConduitGeo, matRubber);
    gantryGroup.add(cryoConduit);

    const pedestalGroup = makeGroup('mri_pedestal_group');
    animGroup.add(pedestalGroup);

    const pedPlinth = markNamedPart(makeMesh('mri_table_plinth', makeRoundedBox(L.pedestalW + 0.10 * S, 0.09 * S, L.pedestalD + 0.08 * S, 0.022 * S, 2, L.smooth), matRubber));
    pedPlinth.position.set(0, 0.045 * S, L.pedestalZ);
    const pedBody = markNamedPart(makeMesh('mri_table_pedestal', makeRoundedBox(L.pedestalW, 0.58 * S, L.pedestalD - 0.06 * S, 0.032 * S, 2, L.smooth, 0.92), matShell));
    pedBody.position.set(0, 0.09 * S + 0.29 * S, L.pedestalZ);
    const pedRailDeck = makeMesh('mri_table_rail_deck', makeRecessedPanel(L.pedestalW - 0.04 * S, 0.08 * S, L.pedestalD + 0.04 * S, 0.04 * S, 0.042 * S, 0.008 * S, { upAxis: '+y' }), matTrim);
    pedRailDeck.position.set(0, L.tablePivotY - 0.04 * S, L.pedestalZ);
    pedestalGroup.add(pedPlinth, pedBody, pedRailDeck);

    const colGeo = makeLatheProfile([[0, 0], [0.062 * S, 0], [0.062 * S, 0.56 * S], [0, 0.56 * S]], 12);
    for (const [idx, zCol] of [L.pedestalZ - 0.34 * S, L.pedestalZ + 0.34 * S].entries()) {
        const col = makeMesh(`mri_hydraulic_col_${idx}`, colGeo, matSteel);
        col.position.set(0, 0.08 * S, zCol);
        pedestalGroup.add(col);
    }
    colGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const guideRail = makeMesh(`mri_slide_rail_${tag}`, makeRoundedBox(0.026 * S, 0.028 * S, L.pedestalD + 0.08 * S, 0.006 * S, 1, 2.5), matSteel);
        guideRail.position.set(sgn * (L.cradleW * 0.38), L.tablePivotY - 0.012 * S, L.pedestalZ);
        const footPedal = makeMesh(`mri_foot_pedal_${tag}`, makeRoundedBox(0.075 * S, 0.026 * S, 0.14 * S, 0.008 * S, 1, 2.5), matSteel);
        footPedal.position.set(sgn * (L.pedestalW * 0.5 + 0.045 * S), 0.024 * S, L.pedestalZ + 0.28 * S);
        const sideStripe = makeMesh(`mri_pedestal_stripe_${tag}`, makeRoundedBox(0.018 * S, 0.065 * S, L.pedestalD * 0.72, 0.006 * S, 1, 2.5), matStripe);
        sideStripe.position.set(sgn * (L.pedestalW * 0.5 - 0.002 * S), 0.44 * S, L.pedestalZ);
        pedestalGroup.add(guideRail, footPedal, sideStripe);
    }

    const frontBumper = makeMesh('mri_table_front_bumper', makeRoundedBox(L.pedestalW * 0.78, 0.06 * S, 0.045 * S, 0.016 * S, 2, 2.5), matTrim);
    frontBumper.position.set(0, 0.62 * S, L.pedestalZ + L.pedestalD * 0.5 - 0.01 * S);
    pedestalGroup.add(frontBumper);

    const tablePivot = markNamedPart(mountPivotAtLocal('patient_table_pivot', animGroup, [0, L.tablePivotY, L.pedestalZ + 0.04 * S], {
        role: 'table_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.tableStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const tableOff = makeOffsetGroup(tablePivot, 'patient_table_offset', { pos: [0, 0, -openAmount * L.tableStroke] });

    const cradleTray = markNamedPart(makeMesh('mri_patient_cradle', bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, 0.048 * S, L.cradleLen, 0.016 * S, 2, L.smooth)), matShell));
    cradleTray.position.set(0, 0.024 * S, 0);
    const mattress = markNamedPart(makeMesh('mri_patient_mattress', makeRoundedBox(L.cradleW - 0.05 * S, 0.046 * S, L.cradleLen - 0.14 * S, 0.018 * S, 2, 2.2), matPad));
    mattress.position.set(0, 0.062 * S, 0.02 * S);
    const kneeBolsterGeo = makeLatheProfile([[0, -L.cradleW * 0.38], [0.052 * S, -L.cradleW * 0.36], [0.058 * S, 0], [0.052 * S, L.cradleW * 0.36], [0, L.cradleW * 0.38]], 12);
    const kneeBolster = makeMesh('mri_knee_bolster', kneeBolsterGeo, matPad);
    kneeBolster.rotation.z = Math.PI * 0.5;
    kneeBolster.position.set(0, 0.105 * S, 0.34 * S);
    tableOff.add(cradleTray, mattress, kneeBolster);
    kneeBolsterGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const gripBar = makeMesh(`mri_cradle_rail_${tag}`, makeRoundedBox(0.016 * S, 0.022 * S, L.cradleLen * 0.78, 0.006 * S, 1, 2.5), matSteel);
        gripBar.position.set(sgn * (L.cradleW * 0.5 - 0.008 * S), 0.048 * S, 0.04 * S);
        tableOff.add(gripBar);
    }

    if (hasHeadCoil) {
        const coilZ = -L.cradleLen * 0.36;
        const coilBase = markNamedPart(makeMesh('mri_head_coil_base', makeRoundedBox(0.28 * S, 0.045 * S, 0.32 * S, 0.014 * S, 2, 2.4), matTrim));
        coilBase.position.set(0, 0.088 * S, coilZ);
        const headrest = makeMesh('mri_head_coil_pad', makeRoundedBox(0.20 * S, 0.032 * S, 0.24 * S, 0.012 * S, 2, 2.2), matPad);
        headrest.position.set(0, 0.118 * S, coilZ);
        tableOff.add(coilBase, headrest);

        const archZOffsets = [-0.11 * S, 0.0, 0.11 * S];
        for (const [idx, az] of archZOffsets.entries()) {
            const archPts = [];
            for (let k = 0; k <= 8; k++) {
                const a = (k / 8) * Math.PI;
                archPts.push([Math.cos(a) * 0.125 * S, 0.10 * S + Math.sin(a) * 0.155 * S, coilZ + az]);
            }
            const archMesh = makeMesh(`mri_head_coil_rib_${idx}`, makeTaperedTube(archPts, 0.012 * S, 10, 8), matShell);
            tableOff.add(archMesh);
        }
        makeStrutBetween('mri_head_coil_spine', [0, 0.255 * S, coilZ - 0.11 * S], [0, 0.255 * S, coilZ + 0.11 * S], 0.013 * S, matStripe, { parent: tableOff, embed: 0.008 * S });
    }

    if (hasControlMonitor) {
        const monMountX = -(hw + 0.02 * S);
        const monMountY = L.boreCenterY + 0.12 * S;
        const monMountZ = L.gantryZ + L.gantryD * 0.28;
        const wallPlate = makeMesh('mri_monitor_mount_plate', makeRoundedBox(0.04 * S, 0.22 * S, 0.18 * S, 0.010 * S, 2, 2.5), matDarkMetal);
        wallPlate.position.set(monMountX, monMountY, monMountZ);
        animGroup.add(wallPlate);

        const armPivot = markNamedPart(mountPivotAtLocal('monitor_arm_pivot', animGroup, [monMountX - 0.03 * S, monMountY, monMountZ], {
            role: 'monitor_swivel', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-45, 45] }, defaultOpenRatio: 0
        }));
        const armOff = makeOffsetGroup(armPivot, 'monitor_arm_offset', { rot: [0, 0.28, 0] });
        makeStrutBetween('mri_monitor_arm_boom', [0, 0, 0], [-0.26 * S, 0.12 * S, 0.24 * S], 0.018 * S, matSteel, { parent: armOff, embed: 0.012 * S });
        const monFrame = markNamedPart(makeMesh('mri_telemetry_monitor', makeRoundedBox(0.46 * S, 0.34 * S, 0.042 * S, 0.014 * S, 2, 2.5), matDarkMetal));
        monFrame.position.set(-0.28 * S, 0.14 * S, 0.27 * S);
        const monGlass = makeMesh('mri_telemetry_glass', makeRoundedBox(0.42 * S, 0.30 * S, 0.008 * S, 0.003 * S, 1, 2.5), matGlass, false);
        monGlass.position.set(-0.28 * S, 0.14 * S, 0.296 * S);
        armOff.add(monFrame, monGlass);
        mountSurfaceDecal('mri_telemetry_screen_decal', monFrame, matScanScreen, [0.41 * S, 0.29 * S], { face: '+z', surfaceOffset: 0.0045 });
    }

    addSocket('tabletop_center', tableOff, [0, L.cradleTopY - L.tablePivotY + 0.03 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', tableOff, [0, L.cradleTopY - L.tablePivotY + 0.03 * S, 0.18 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, L.gantryH, L.gantryZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(gantryGroup, { name: 'col_mri_gantry', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedestalGroup, { name: 'col_mri_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(tableOff, { name: 'col_mri_cradle', type: 'box', parentNode: tableOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}