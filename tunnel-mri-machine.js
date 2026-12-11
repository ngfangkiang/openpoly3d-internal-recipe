// Asset: tunnel_mri_machine | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// True hollow-bore 3.0T wide-bore Tunnel MRI scanner with prismatic motorized patient table,
// RF head coil & monitoring boom, top helium cryocooler quench stack, and 4-view clinical detail.

export const meta = {
    id: 'tunnel_mri_machine',
    name: 'Tunnel MRI Machine',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_scanner', 'prismatic_patient_bed', 'diagnostic_display', 'clinical_fixture'],
    sceneTags: ['mri', 'scanner', 'hospital', 'clinic', 'medical', 'radiology', 'diagnostic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'pediatric_sky', 'stealth_titanium'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boreWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.15, step: 0.05 },
        hasHeadCoil: { type: 'boolean', group: 'structure', default: true },
        tableSlide: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: '3.0T Clinical MRI', values: { colorway: 'clinical_white', accentColor: '', boreWidth: 1.0, hasHeadCoil: true, tableSlide: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Scanner', values: { colorway: 'clinical_white', accentColor: '', boreWidth: 0.90, hasHeadCoil: false, tableSlide: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide-Bore Active Scan', values: { colorway: 'stealth_titanium', accentColor: '', boreWidth: 1.15, hasHeadCoil: true, tableSlide: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Ambient Scan', values: { colorway: 'clinical_white', accentColor: '#00E5FF', boreWidth: 1.05, hasHeadCoil: true, tableSlide: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pediatric Sky Open Bed', values: { colorway: 'pediatric_sky', accentColor: '#FF9E2C', boreWidth: 1.0, hasHeadCoil: false, tableSlide: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_patient_bed', 'medical_crash_cart', 'ultrasound_diagnostic_cart', 'radiology_control_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'pediatric_sky', 'stealth_titanium'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boreWidth = clamp(options.boreWidth, 0.90, 1.15, 1.0);
    const hasHeadCoil = options.hasHeadCoil !== undefined ? Boolean(options.hasHeadCoil) : true;
    const tableSlide = clamp(options.tableSlide, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, boreWidth, hasHeadCoil, tableSlide, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: {
            shell: '#F2F5F8', trim: '#5B6B7C', plinth: '#363E48',
            mattress: '#4A6FA5', metal: '#C6D0DA', darkMetal: '#3E4652',
            glow: '#00E5FF', screenBg: '#0C1A28'
        },
        pediatric_sky: {
            shell: '#EBF4FB', trim: '#4F8FD6', plinth: '#384656',
            mattress: '#3F9A8A', metal: '#CBD6E0', darkMetal: '#414F5E',
            glow: '#38D9FF', screenBg: '#0E2033'
        },
        stealth_titanium: {
            shell: '#CFD6DF', trim: '#3D4756', plinth: '#262C35',
            mattress: '#3A4352', metal: '#B8C4D0', darkMetal: '#2E3540',
            glow: '#36F5B8', screenBg: '#0B1822'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        boreWidth,
        gantryW: 2.04 * boreWidth * S,
        gantryH: 2.02 * S,
        gantryD: 1.44 * S,
        gantryZ: -0.58 * S,
        plinthH: 0.10 * S,
        boreCenterY: 1.06 * S,
        rBore: 0.44 * boreWidth * S,
        rBoreInner: 0.42 * boreWidth * S,
        pedestalZ: 0.86 * S,
        pedestalW: 0.60 * S,
        pedestalD: 0.64 * S,
        pedestalH: 0.74 * S,
        tableTrackY: 0.79 * S,
        tableW: 0.50 * S,
        tableL: 1.72 * S,
        tableThick: 0.044 * S,
        mattressH: 0.040 * S,
        mattressTopY: 0.874 * S,
        tableStroke: 1.04 * S,
        chimneyH: 0.42 * S,
        rChimney: 0.13 * S,
        rGauge: 0.058 * S,
        smoothness: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_mri_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.04,
        clearcoat: 0.32, clearcoatRoughness: 0.24
    });
    const matTrim = makeMat('mat_mri_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.62, metalness: 0.04, microKind: 'panel_lines'
    });
    const matPlinth = makeMat('mat_mri_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matMattress = makeMat('mat_mri_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.74, metalness: 0.02, microKind: 'leather'
    });
    const matMetal = makeMat('mat_mri_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_mri_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_mri_glass', 'glass_clear', {
        color: '#A8DEF8', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mri_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matAlert = makeMat('mat_mri_alert', 'emissive_core', {
        color: '#E53935', roughness: 0.22, metalness: 0.08,
        emissive: '#E53935', emissiveIntensity: nightMode ? 1.15 : 0.20,
        dayEmissive: '#E53935', dayEmissiveIntensity: 0.20,
        nightEmissive: '#FF5252', nightEmissiveIntensity: 1.15
    });

    const decalConsole = makeCanvasDecal('decal_mri_console', (ctx, w, h) => {
        ctx.fillStyle = pal.screenBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('MRI 3.0T WIDE-BORE', 28, 52, w - 56);
        ctx.fillStyle = '#9BC2D8';
        ctx.font = '18px monospace';
        ctx.fillText('SEQ: T2-FLAIR AXIAL   SAR: 1.4 W/kg', 28, 82, w - 56);
        const cx = w * 0.33, cy = h * 0.56, rScan = h * 0.25;
        ctx.strokeStyle = '#38708F';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, rScan, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#18354A';
        ctx.beginPath(); ctx.ellipse(cx, cy, rScan * 0.78, rScan * 0.90, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#C8ECFF';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(cx - rScan * 0.22, cy, rScan * 0.32, rScan * 0.58, -0.1, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx + rScan * 0.22, cy, rScan * 0.32, rScan * 0.58, 0.1, 0, Math.PI * 2); ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx - rScan, cy); ctx.lineTo(cx + rScan, cy); ctx.stroke();
        ctx.fillStyle = '#13283B';
        ctx.fillRect(w * 0.62, h * 0.30, w * 0.32, h * 0.54);
        ctx.fillStyle = '#E6F7FF';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('HELIUM 98%', w * 0.64, h * 0.40, w * 0.28);
        ctx.fillText('TEMP  4.2K', w * 0.64, h * 0.50, w * 0.28);
        ctx.fillText('COIL  HEAD', w * 0.64, h * 0.60, w * 0.28);
        ctx.fillStyle = '#20455E';
        ctx.fillRect(w * 0.64, h * 0.70, w * 0.27, 22);
        ctx.fillStyle = glowHex;
        ctx.fillRect(w * 0.64, h * 0.70, w * 0.19, 22);
        ctx.fillStyle = '#9BC2D8';
        ctx.font = '16px monospace';
        ctx.fillText('SCAN READY', w * 0.64, h * 0.81, w * 0.27);
    }, {
        width: 512, height: 384, transparent: false, roughness: 0.18,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.10 : 0.28,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
    });

    const decalKeypad = makeCanvasDecal('decal_mri_keypad', (ctx, w, h) => {
        ctx.fillStyle = '#1D2733';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5D748B';
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = '#DCEAF5';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('BORE CONTROL', 26, 44, w - 52);
        const btnColors = [glowHex, '#48A868', '#F2A93B', '#5882B0'];
        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 2; c++) {
                ctx.fillStyle = btnColors[r * 2 + c];
                ctx.fillRect(30 + c * 102, 72 + r * 78, 86, 58);
                ctx.fillStyle = '#0D1720';
                ctx.font = 'bold 16px sans-serif';
                const labels = ['LASER', 'LIGHT', 'FAN', 'HOME'];
                ctx.fillText(labels[r * 2 + c], 42 + c * 102, 108 + r * 78, 66);
            }
        }
    }, {
        width: 256, height: 256, transparent: false, roughness: 0.28,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.75 : 0.16,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.75
    });

    const decalGauge = makeCanvasDecal('decal_mri_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#F4F7FA';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#2C3642';
        ctx.lineWidth = 10;
        ctx.stroke();
        for (let i = 0; i <= 10; i++) {
            const ang = (Math.PI * 0.75) + (i / 10) * (Math.PI * 1.5);
            ctx.strokeStyle = i >= 8 ? '#D93B3B' : '#2C3642';
            ctx.lineWidth = i % 2 === 0 ? 5 : 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.70, cy + Math.sin(ang) * r * 0.70);
            ctx.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#D93B3B';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-0.55) * r * 0.64, cy + Math.sin(-0.55) * r * 0.64);
        ctx.stroke();
        ctx.fillStyle = '#2C3642';
        ctx.beginPath(); ctx.arc(cx, cy, 12, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('PSI', cx, cy + r * 0.56, r * 0.9);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22 });

    const decalWarning = makeCanvasDecal('decal_mri_warning', (ctx, w, h) => {
        ctx.fillStyle = '#F2F5F8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#F2B824';
        ctx.fillRect(14, 14, w - 28, 76);
        ctx.strokeStyle = '#222830';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#1A2028';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('CAUTION: 3.0T MAGNET', w * 0.5, 64, w - 48);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('STRONG MAGNETIC FIELD ALWAYS ON', w * 0.5, 140, w - 48);
        ctx.font = '22px sans-serif';
        ctx.fillText('NO FERROMAGNETIC METAL BEYOND ZONE IV', w * 0.5, 196, w - 48);
    }, { width: 512, height: 256, transparent: false, roughness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mri_shell) matByName.mat_mri_shell.color.set(p.shell);
        if (matByName.mat_mri_trim) matByName.mat_mri_trim.color.set(p.trim);
        if (matByName.mat_mri_plinth) matByName.mat_mri_plinth.color.set(p.plinth);
        if (matByName.mat_mri_mattress) matByName.mat_mri_mattress.color.set(p.mattress);
        if (matByName.mat_mri_metal) matByName.mat_mri_metal.color.set(p.metal);
        if (matByName.mat_mri_dark_metal) matByName.mat_mri_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_mri_glow) {
            matByName.mat_mri_glow.color.set(g);
            setDayEmissive(matByName.mat_mri_glow, g, 0.32);
            setNightEmissive(matByName.mat_mri_glow, g, 1.55);
        }
        if (matByName.mat_mri_alert) {
            setDayEmissive(matByName.mat_mri_alert, '#E53935', 0.20);
            setNightEmissive(matByName.mat_mri_alert, '#FF5252', 1.15);
        }
        if (matByName.decal_mri_console) {
            setDayEmissive(matByName.decal_mri_console, '#FFFFFF', 0.28);
            setNightEmissive(matByName.decal_mri_console, '#FFFFFF', 1.10);
        }
        if (matByName.decal_mri_keypad) {
            setDayEmissive(matByName.decal_mri_keypad, '#FFFFFF', 0.16);
            setNightEmissive(matByName.decal_mri_keypad, '#FFFFFF', 0.75);
        }
    });

    const gantryGroup = makeGroup('mri_gantry_group');
    animGroup.add(gantryGroup);

    // ---- 1. Vibration-Isolated Floor Plinth & Docking Bridge ----
    const plinthBase = markNamedPart(makeMesh(
        'mri_gantry_plinth',
        makeRoundedBox(L.gantryW * 0.88, L.plinthH, L.gantryD * 0.94, 0.025 * S, 2, 2.5),
        matPlinth
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, L.gantryZ);
    gantryGroup.add(plinthBase);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(
                `mri_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                makeRoundedBox(0.18 * S, 0.036 * S, 0.22 * S, 0.010 * S, 1, 2.6),
                matDarkMetal
            );
            foot.position.set(
                sx * (L.gantryW * 0.36),
                0.018 * S,
                L.gantryZ + sz * (L.gantryD * 0.38)
            );
            gantryGroup.add(foot);
        }
    }

    const bridgeZ0 = L.gantryZ + L.gantryD * 0.44;
    const bridgeZ1 = L.pedestalZ - L.pedestalD * 0.36;
    const bridgeLen = Math.max(0.24 * S, bridgeZ1 - bridgeZ0 + 0.08 * S);
    const floorBridge = markNamedPart(makeMesh(
        'mri_docking_bridge',
        makeRoundedBox(L.pedestalW * 0.78, 0.072 * S, bridgeLen, 0.016 * S, 2, 2.5),
        matPlinth
    ));
    floorBridge.position.set(0, 0.036 * S, (bridgeZ0 + bridgeZ1) * 0.5);
    gantryGroup.add(floorBridge);

    // ---- 2. Main Hollow-Bore Gantry Donut Shell (True Through-Tunnel) ----
    const halfW = L.gantryW * 0.5;
    const outerPts = [
        [-halfW * 0.84, L.plinthH - 0.015 * S],
        [halfW * 0.84, L.plinthH - 0.015 * S],
        [halfW, L.plinthH + 0.34 * S],
        [halfW, L.boreCenterY + 0.28 * S],
        [halfW * 0.86, L.gantryH - 0.22 * S],
        [halfW * 0.48, L.gantryH],
        [-halfW * 0.48, L.gantryH],
        [-halfW * 0.86, L.gantryH - 0.22 * S],
        [-halfW, L.boreCenterY + 0.28 * S],
        [-halfW, L.plinthH + 0.34 * S]
    ];
    const boreHolePts = [];
    const boreSegs = 28;
    for (let i = 0; i < boreSegs; i++) {
        const ang = (i / boreSegs) * Math.PI * 2;
        boreHolePts.push([
            Math.cos(ang) * L.rBore,
            L.boreCenterY + Math.sin(ang) * L.rBore
        ]);
    }
    const gantryShellGeo = makeBeveledExtrude(outerPts, L.gantryD, 0.065 * S, {
        axis: 'z',
        holes: [boreHolePts],
        cornerRadius: 0.14 * S,
        cornerSegments: 4,
        bevelSegments: 2,
        bevelDepth: 0.055 * S,
        smoothBevel: true
    });
    const gantryShell = markNamedPart(makeMesh('mri_gantry_shell', gantryShellGeo, matShell));
    gantryShell.position.set(0, 0, L.gantryZ);
    gantryGroup.add(gantryShell);

    // Watertight flared inner tunnel liner (double-walled closed lathe profile)
    const halfTunnel = L.gantryD * 0.5 + 0.058 * S;
    const rFlange = L.rBore + 0.075 * S;
    const boreLinerGeo = makeLatheProfile([
        [L.rBoreInner, -halfTunnel + 0.018 * S],
        [L.rBoreInner + 0.024 * S, -halfTunnel - 0.008 * S],
        [rFlange, -halfTunnel - 0.008 * S],
        [rFlange + 0.014 * S, -halfTunnel + 0.032 * S],
        [L.rBore + 0.012 * S, -halfTunnel + 0.045 * S],
        [L.rBore + 0.012 * S, halfTunnel - 0.045 * S],
        [rFlange + 0.014 * S, halfTunnel - 0.032 * S],
        [rFlange, halfTunnel + 0.008 * S],
        [L.rBoreInner + 0.024 * S, halfTunnel + 0.008 * S],
        [L.rBoreInner, halfTunnel - 0.018 * S],
        [L.rBoreInner, -halfTunnel + 0.018 * S]
    ], 28);
    const boreLiner = markNamedPart(makeMesh('mri_bore_liner', boreLinerGeo, matTrim));
    boreLiner.rotation.x = Math.PI * 0.5;
    boreLiner.position.set(0, L.boreCenterY, L.gantryZ);
    gantryGroup.add(boreLiner);

    // Front & rear ambient LED bore halo rings (localized emissive <= 10%)
    const haloRingGeo = makeLatheProfile([
        [L.rBoreInner + 0.018 * S, -0.014 * S],
        [L.rBoreInner + 0.044 * S, -0.014 * S],
        [L.rBoreInner + 0.048 * S, 0.0],
        [L.rBoreInner + 0.044 * S, 0.014 * S],
        [L.rBoreInner + 0.018 * S, 0.014 * S],
        [L.rBoreInner + 0.018 * S, -0.014 * S]
    ], 28);
    for (const sz of [-1, 1]) {
        const halo = markNamedPart(makeMesh(
            `mri_bore_halo_${sz > 0 ? 'front' : 'rear'}`,
            haloRingGeo,
            matGlow,
            false
        ));
        halo.rotation.x = Math.PI * 0.5;
        halo.position.set(0, L.boreCenterY, L.gantryZ + sz * (halfTunnel + 0.008 * S));
        gantryGroup.add(halo);
    }
    haloRingGeo.dispose();

    // Inner bore guide rails (bottom floor of the tunnel for smooth table entry)
    for (const sx of [-1, 1]) {
        const innerRail = makeMesh(
            `mri_bore_rail_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, L.gantryD * 0.96, 0.006 * S, 1, 2.5)),
            matMetal
        );
        innerRail.position.set(sx * 0.16 * S, L.boreCenterY - L.rBoreInner + 0.038 * S, L.gantryZ);
        gantryGroup.add(innerRail);
    }

    // ---- 3. Front Operator Consoles (+Z) & Side Ventilation Louvers (±X) ----
    const gantryFrontZ = L.gantryZ + L.gantryD * 0.5 + 0.055 * S;

    // Left cheek (+X): Diagnostic Touchscreen Console + Emergency Stop Mushroom Button
    const consoleX = halfW * 0.67;
    const consoleY = L.boreCenterY + 0.14 * S;
    const consoleHousing = markNamedPart(makeMesh(
        'mri_front_console_housing',
        makeRoundedBox(0.38 * S, 0.29 * S, 0.064 * S, 0.016 * S, 2, 2.5),
        matDarkMetal
    ));
    consoleHousing.position.set(consoleX, consoleY, gantryFrontZ + 0.016 * S);
    gantryGroup.add(consoleHousing);

    mountSurfaceDecal('mri_console_screen_decal', consoleHousing, decalConsole, [0.33 * S, 0.24 * S], {
        face: '+z', surfaceOffset: 0.004 * S
    });
    const screenGlass = makeMesh(
        'mri_console_glass',
        makeRoundedBox(0.34 * S, 0.25 * S, 0.008 * S, 0.004 * S, 1, 2.6),
        matGlass,
        false
    );
    screenGlass.position.set(consoleX, consoleY, gantryFrontZ + 0.054 * S);
    gantryGroup.add(screenGlass);

    // Emergency Stop Button below left console
    const estopCollar = makeMesh(
        'mri_estop_collar',
        makeLatheProfile([[0, 0], [0.044 * S, 0], [0.040 * S, 0.024 * S], [0, 0.024 * S]], 12),
        matPlinth
    );
    estopCollar.rotation.x = Math.PI * 0.5;
    estopCollar.position.set(consoleX, consoleY - 0.24 * S, gantryFrontZ - 0.004 * S);
    const estopBtn = markNamedPart(makeMesh(
        'mri_estop_button',
        makeLatheProfile([[0, 0], [0.028 * S, 0], [0.034 * S, 0.024 * S], [0.024 * S, 0.036 * S], [0, 0.038 * S]], 12),
        matAlert
    ));
    estopBtn.rotation.x = Math.PI * 0.5;
    estopBtn.position.set(consoleX, consoleY - 0.24 * S, gantryFrontZ + 0.016 * S);
    gantryGroup.add(estopCollar, estopBtn);

    // Right cheek (-X): Bore Control Keypad + Status Light Bar
    const keypadX = -halfW * 0.67;
    const keypadBox = markNamedPart(makeMesh(
        'mri_front_keypad',
        makeRoundedBox(0.24 * S, 0.24 * S, 0.048 * S, 0.014 * S, 2, 2.5),
        matDarkMetal
    ));
    keypadBox.position.set(keypadX, consoleY - 0.02 * S, gantryFrontZ + 0.012 * S);
    gantryGroup.add(keypadBox);
    mountSurfaceDecal('mri_keypad_decal', keypadBox, decalKeypad, [0.20 * S, 0.20 * S], {
        face: '+z', surfaceOffset: 0.004 * S
    });

    const statusStrip = makeMesh(
        'mri_front_status_strip',
        makeRoundedBox(0.42 * S, 0.024 * S, 0.022 * S, 0.008 * S, 1, 2.5),
        matGlow,
        false
    );
    statusStrip.position.set(0, L.gantryH - 0.16 * S, gantryFrontZ + 0.004 * S);
    gantryGroup.add(statusStrip);

    // Side Ventilation Bays (±X) with Recessed Louvers
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const sideBay = markNamedPart(makeMesh(
            `mri_side_vent_bay_${tag}`,
            makeRecessedPanel(0.06 * S, 0.64 * S, 0.72 * S, 0.045 * S, 0.036 * S, 0.010 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
            matTrim
        ));
        sideBay.position.set(sx * (halfW + 0.014 * S), L.boreCenterY - 0.14 * S, L.gantryZ);
        gantryGroup.add(sideBay);

        for (let i = 0; i < 4; i++) {
            const louver = makeMesh(
                `mri_side_louver_${tag}_${i}`,
                makeRoundedBox(0.022 * S, 0.028 * S, 0.58 * S, 0.006 * S, 1, 2.5),
                matDarkMetal
            );
            louver.position.set(
                sx * (halfW + 0.024 * S),
                L.boreCenterY - 0.32 * S + i * 0.115 * S,
                L.gantryZ
            );
            gantryGroup.add(louver);
        }
    }

    // ---- 4. Top Cryogenics Coldhead, Quench Exhaust Chimney & Pressure Gauge (Top-Down Polish) ----
    const topShroud = markNamedPart(makeMesh(
        'mri_top_cryo_shroud',
        makeRoundedBox(L.gantryW * 0.48, 0.12 * S, L.gantryD * 0.62, 0.032 * S, 2, 2.4),
        matTrim
    ));
    topShroud.position.set(0, L.gantryH + 0.045 * S, L.gantryZ - 0.06 * S);
    gantryGroup.add(topShroud);

    const chimneyX = -0.18 * S;
    const chimneyZ = L.gantryZ - 0.16 * S;
    const chimneyGeo = makeLatheProfile([
        [0, 0],
        [L.rChimney * 1.38, 0],
        [L.rChimney * 1.38, 0.045 * S],
        [L.rChimney, 0.055 * S],
        [L.rChimney, L.chimneyH - 0.06 * S],
        [L.rChimney * 1.24, L.chimneyH - 0.05 * S],
        [L.rChimney * 1.24, L.chimneyH],
        [0, L.chimneyH]
    ], 16);
    const quenchChimney = markNamedPart(makeMesh('mri_quench_chimney', chimneyGeo, matMetal));
    quenchChimney.position.set(chimneyX, L.gantryH + 0.09 * S, chimneyZ);
    gantryGroup.add(quenchChimney);

    // Coldhead compressor turret + Helium pressure gauge on right of top shroud
    const cryoX = 0.22 * S;
    const cryoZ = L.gantryZ + 0.04 * S;
    const cryoCap = markNamedPart(makeMesh(
        'mri_cryo_coldhead',
        makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.11 * S, 0.16 * S],
            [0.095 * S, 0.20 * S], [0, 0.20 * S]
        ], 14),
        matDarkMetal
    ));
    cryoCap.position.set(cryoX, L.gantryH + 0.09 * S, cryoZ);
    gantryGroup.add(cryoCap);

    const gaugeBody = markNamedPart(makeMesh(
        'mri_helium_gauge',
        makeLatheProfile([
            [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [0, 0.036 * S]
        ], 14),
        matMetal
    ));
    gaugeBody.rotation.x = Math.PI * 0.5;
    gaugeBody.position.set(cryoX, L.gantryH + 0.22 * S, cryoZ + 0.08 * S);
    gantryGroup.add(gaugeBody);
    mountSurfaceDecal('mri_helium_gauge_decal', gaugeBody, decalGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '+z', shape: 'circle', surfaceOffset: 0.004 * S
    });

    // Braided cryogenic coolant hoses curving from top coldhead down to rear bulkhead
    for (const ox of [-0.045 * S, 0.045 * S]) {
        const hose = makeMesh(
            `mri_cryo_hose_${ox > 0 ? 'l' : 'r'}`,
            makeTaperedTube([
                [cryoX + ox, L.gantryH + 0.18 * S, cryoZ - 0.05 * S],
                [cryoX + ox * 1.4, L.gantryH + 0.20 * S, L.gantryZ - L.gantryD * 0.38],
                [cryoX + ox * 1.5, L.gantryH - 0.12 * S, L.gantryZ - L.gantryD * 0.54],
                [cryoX + ox * 1.3, L.boreCenterY + 0.32 * S, L.gantryZ - L.gantryD * 0.50]
            ], 0.018 * S, 16, 8),
            matDarkMetal
        );
        gantryGroup.add(hose);
    }

    // ---- 5. Rear Service Bulkhead, Safety Placard & Quench Valve (-Z Back-3/4 Polish) ----
    const gantryBackZ = L.gantryZ - L.gantryD * 0.5 - 0.055 * S;
    const rearPanel = markNamedPart(makeMesh(
        'mri_rear_service_panel',
        makeRecessedPanel(0.46 * S, 0.54 * S, 0.06 * S, 0.036 * S, 0.032 * S, 0.008 * S),
        matTrim
    ));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(-halfW * 0.64, L.boreCenterY - 0.18 * S, gantryBackZ - 0.014 * S);
    gantryGroup.add(rearPanel);

    const placardPlate = makeMesh(
        'mri_rear_warning_plate',
        makeRoundedBox(0.44 * S, 0.22 * S, 0.022 * S, 0.006 * S, 1, 2.5),
        matShell
    );
    placardPlate.position.set(halfW * 0.65, L.boreCenterY + 0.18 * S, gantryBackZ - 0.012 * S);
    gantryGroup.add(placardPlate);
    mountSurfaceDecal('mri_rear_warning_decal', placardPlate, decalWarning, [0.40 * S, 0.19 * S], {
        face: '-z', surfaceOffset: 0.004 * S
    });

    const rearConduitBox = markNamedPart(makeMesh(
        'mri_rear_conduit_box',
        makeRoundedBox(0.56 * S, 0.34 * S, 0.18 * S, 0.022 * S, 2, 2.5),
        matDarkMetal
    ));
    rearConduitBox.position.set(0, L.plinthH + 0.17 * S, gantryBackZ - 0.07 * S);
    gantryGroup.add(rearConduitBox);

    // Rear manual emergency shutoff wheel
    const valveX = halfW * 0.65;
    const valveY = L.boreCenterY - 0.18 * S;
    makeStrutBetween(
        'mri_rear_valve_stem',
        [valveX, valveY, gantryBackZ + 0.02 * S],
        [valveX, valveY, gantryBackZ - 0.08 * S],
        0.018 * S,
        matMetal,
        { parent: gantryGroup }
    );
    const rWheel = 0.085 * S;
    const wheelPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        wheelPts.push([valveX + Math.cos(a) * rWheel, valveY + Math.sin(a) * rWheel, gantryBackZ - 0.08 * S]);
    }
    const valveRim = makeMesh('mri_rear_valve_rim', makeTaperedTube(wheelPts, 0.013 * S, 18, 8, { closed: true }), matAlert);
    gantryGroup.add(valveRim);
    for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        makeStrutBetween(
            `mri_rear_valve_spoke_${i}`,
            [valveX, valveY, gantryBackZ - 0.08 * S],
            [valveX + Math.cos(a) * rWheel, valveY + Math.sin(a) * rWheel, gantryBackZ - 0.08 * S],
            0.009 * S,
            matMetal,
            { parent: gantryGroup, embed: 0.006 * S }
        );
    }

    // ---- 6. Motorized Patient Table Pedestal (+Z) ----
    const pedestalGroup = makeGroup('mri_pedestal_group');
    animGroup.add(pedestalGroup);

    const pedBase = makeMesh(
        'mri_pedestal_base',
        makeRoundedBox(L.pedestalW + 0.08 * S, 0.085 * S, L.pedestalD + 0.08 * S, 0.022 * S, 2, 2.5),
        matPlinth
    );
    pedBase.position.set(0, 0.0425 * S, L.pedestalZ);

    const pedColumn = markNamedPart(makeMesh(
        'mri_pedestal_column',
        makeRoundedBox(L.pedestalW * 0.86, L.pedestalH - 0.07 * S, L.pedestalD * 0.84, 0.036 * S, 2, 2.4, 0.92),
        matShell
    ));
    pedColumn.position.set(0, 0.07 * S + (L.pedestalH - 0.07 * S) * 0.5, L.pedestalZ);

    const pedTrackDeck = markNamedPart(makeMesh(
        'mri_pedestal_track_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.06 * S, 0.055 * S, L.pedestalD + 0.16 * S, 0.014 * S, 2, 2.5)),
        matMetal
    ));
    pedTrackDeck.position.set(0, L.tableTrackY - 0.032 * S, L.pedestalZ);
    pedestalGroup.add(pedBase, pedColumn, pedTrackDeck);

    // Hands-free foot pedals on left & right of pedestal base
    for (const sx of [-1, 1]) {
        const pedal = makeMesh(
            `mri_foot_pedal_${sx > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.026 * S, 0.16 * S, 0.008 * S, 1, 2.5)),
            matMetal
        );
        pedal.position.set(sx * (L.pedestalW * 0.5 + 0.038 * S), 0.042 * S, L.pedestalZ + 0.04 * S);
        pedal.rotation.z = sx * -0.18;
        pedestalGroup.add(pedal);
    }

    // ---- 7. Prismatic Motorized Patient Table (Zeroed Pivot + Offset Sink) ----
    const patientTablePivot = markNamedPart(mountPivotAtLocal('patient_table_pivot', animGroup, [0, L.tableTrackY, L.pedestalZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [-L.tableStroke, 0] },
        defaultOpenRatio: tableSlide
    }));
    const tableOff = makeOffsetGroup(patientTablePivot, 'patient_table_slide_offset', {
        pos: [0, 0, -tableSlide * L.tableStroke]
    });

    const tableZCenter = 0.12 * S;
    const tableCradle = markNamedPart(makeMesh(
        'mri_table_cradle',
        makeRoundedBox(L.tableW, L.tableThick, L.tableL, 0.016 * S, 2, 2.5),
        matShell
    ));
    tableCradle.position.set(0, L.tableThick * 0.5, tableZCenter);

    const tableMattress = markNamedPart(makeMesh(
        'mri_table_mattress',
        makeRoundedBox(L.tableW - 0.045 * S, L.mattressH, L.tableL - 0.08 * S, 0.018 * S, 2, 2.3),
        matMattress
    ));
    tableMattress.position.set(0, L.tableThick + L.mattressH * 0.5 - 0.004 * S, tableZCenter);

    const kneeBolster = makeMesh(
        'mri_knee_bolster',
        makeRoundedBox(L.tableW - 0.08 * S, 0.075 * S, 0.22 * S, 0.032 * S, 2, 2.2),
        matMattress
    );
    kneeBolster.position.set(0, L.tableThick + L.mattressH + 0.026 * S, tableZCenter + 0.34 * S);

    const footHandle = makeMesh(
        'mri_table_foot_handle',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tableW * 0.62, 0.026 * S, 0.036 * S, 0.010 * S, 1, 2.5)),
        matMetal
    );
    footHandle.position.set(0, L.tableThick * 0.55, tableZCenter + L.tableL * 0.5 + 0.022 * S);

    tableOff.add(tableCradle, tableMattress, kneeBolster, footHandle);

    // Side table guard trim rails
    for (const sx of [-1, 1]) {
        const rail = makeMesh(
            `mri_table_side_rail_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.022 * S, 0.034 * S, L.tableL * 0.88, 0.008 * S, 1, 2.5),
            matTrim
        );
        rail.position.set(sx * (L.tableW * 0.5 + 0.002 * S), L.tableThick * 0.72, tableZCenter);
        tableOff.add(rail);
    }

    // ---- 8. Structure Knob (`hasHeadCoil`): RF Birdcage Head Coil + Side Telemetry Boom ----
    if (hasHeadCoil) {
        const coilZ = tableZCenter - L.tableL * 0.5 + 0.22 * S;
        const coilBaseY = L.tableThick + L.mattressH - 0.004 * S;

        const coilBase = markNamedPart(makeMesh(
            'mri_rf_head_coil_base',
            makeRoundedBox(0.30 * S, 0.032 * S, 0.32 * S, 0.012 * S, 2, 2.5),
            matShell
        ));
        coilBase.position.set(0, coilBaseY + 0.016 * S, coilZ);
        tableOff.add(coilBase);

        const rCoil = 0.132 * S;
        for (const sz of [-0.11 * S, 0.11 * S]) {
            const archPts = [];
            for (let i = 0; i <= 10; i++) {
                const a = (i / 10) * Math.PI;
                archPts.push([Math.cos(a) * rCoil, coilBaseY + 0.026 * S + Math.sin(a) * rCoil * 1.12, coilZ + sz]);
            }
            const arch = makeMesh(
                `mri_rf_coil_arch_${sz > 0 ? 'f' : 'b'}`,
                makeTaperedTube(archPts, 0.016 * S, 14, 8),
                matShell
            );
            tableOff.add(arch);
        }
        for (const angDeg of [35, 90, 145]) {
            const a = (angDeg * Math.PI) / 180;
            const bx = Math.cos(a) * rCoil;
            const by = coilBaseY + 0.026 * S + Math.sin(a) * rCoil * 1.12;
            makeStrutBetween(
                `mri_rf_coil_rung_${angDeg}`,
                [bx, by, coilZ - 0.11 * S],
                [bx, by, coilZ + 0.11 * S],
                0.012 * S,
                matTrim,
                { parent: tableOff, embed: 0.008 * S }
            );
        }

        // Side-mounted articulated patient vitals boom on +X gantry flank
        const boomBaseX = halfW + 0.02 * S;
        const boomBaseY = L.boreCenterY + 0.34 * S;
        const boomBaseZ = L.gantryZ + 0.24 * S;
        const boomMount = makeMesh(
            'mri_boom_mount',
            makeRoundedBox(0.08 * S, 0.12 * S, 0.12 * S, 0.014 * S, 1, 2.5),
            matDarkMetal
        );
        boomMount.position.set(boomBaseX, boomBaseY, boomBaseZ);
        gantryGroup.add(boomMount);

        const elbowPt = [boomBaseX + 0.26 * S, boomBaseY + 0.12 * S, boomBaseZ + 0.28 * S];
        const tipPt = [boomBaseX + 0.34 * S, boomBaseY + 0.02 * S, boomBaseZ + 0.56 * S];
        makeStrutBetween('mri_boom_arm_upper', [boomBaseX, boomBaseY, boomBaseZ], elbowPt, 0.018 * S, matMetal, { parent: gantryGroup });
        makeStrutBetween('mri_boom_arm_lower', elbowPt, tipPt, 0.015 * S, matMetal, { parent: gantryGroup });

        const podMonitor = markNamedPart(makeMesh(
            'mri_vitals_pod',
            makeRoundedBox(0.24 * S, 0.18 * S, 0.052 * S, 0.014 * S, 2, 2.5),
            matDarkMetal
        ));
        podMonitor.position.set(tipPt[0], tipPt[1], tipPt[2]);
        podMonitor.rotation.y = -0.35;
        gantryGroup.add(podMonitor);

        const podBeacon = makeMesh(
            'mri_vitals_beacon',
            makeRoundedBox(0.18 * S, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.5),
            matGlow,
            false
        );
        podBeacon.position.set(0, 0.095 * S, 0);
        podMonitor.add(podBeacon);
    }

    // ---- 9. Sockets & Analytical Colliders ----
    const bedSurfaceLocalY = L.tableThick + L.mattressH;
    addSocket('tabletop_center', tableOff, [0, bedSurfaceLocalY, tableZCenter + 0.06 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('seat_point', tableOff, [0, bedSurfaceLocalY, tableZCenter - 0.12 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('interior_socket', animGroup, [0, L.boreCenterY - 0.10 * S, L.gantryZ], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(gantryGroup, { name: 'col_mri_gantry', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(pedestalGroup, { name: 'col_mri_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(tableOff, { name: 'col_mri_table', type: 'box', parentNode: patientTablePivot, layer: 'prop' });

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