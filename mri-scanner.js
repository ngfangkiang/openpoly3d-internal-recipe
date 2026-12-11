// Asset: mri_scanner | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: #10 ergonomic_furniture | Rig: hinge_mechanism | Clinical MRI Scanner with Sliding Patient Table

export const meta = {
    id: 'mri_scanner',
    name: 'Clinical MRI Scanner',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_imaging', 'sliding_patient_table', 'clinical_workstation'],
    sceneTags: ['mri', 'scanner', 'hospital', 'clinic', 'medical', 'radiology', 'diagnostic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'pediatric_sky', 'surgical_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boreScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.06 },
        hasHeadCoil: { type: 'boolean', group: 'structure', default: true },
        tableSlide: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.12, step: 0.06 }
    },
    presets: {
        default_hero: { label: 'Clinical 3.0T MRI', values: { colorway: 'clinical_white', accentColor: '', boreScale: 1.0, hasHeadCoil: true, tableSlide: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Unit', values: { colorway: 'pediatric_sky', accentColor: '', boreScale: 0.88, hasHeadCoil: false, tableSlide: 0.0, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Wide-Bore Active Scan', values: { colorway: 'surgical_slate', accentColor: '', boreScale: 1.12, hasHeadCoil: true, tableSlide: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Ambient Scan', values: { colorway: 'clinical_white', accentColor: '#00E5FF', boreScale: 1.0, hasHeadCoil: true, tableSlide: 0.6, nightMode: true, scale: 1.06 } },
        alt_silhouette: { label: 'Pediatric Open Deck', values: { colorway: 'pediatric_sky', accentColor: '#38D9A9', boreScale: 1.06, hasHeadCoil: false, tableSlide: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_patient_bed', 'mobile_xray_cart', 'clinical_monitor_stand', 'medical_supply_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeGroup,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'pediatric_sky', 'surgical_slate'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boreScale = clamp(options.boreScale, 0.88, 1.12, 1.0);
    const hasHeadCoil = options.hasHeadCoil !== undefined ? Boolean(options.hasHeadCoil) : true;
    const tableSlide = clamp(options.tableSlide, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.88, 1.12, 1.0);

    setAppliedOptions({ colorway, accentColor, boreScale, hasHeadCoil, tableSlide, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { shell: '#EEF3F8', trim: '#C6D2DF', dark: '#363E49', mattress: '#2F6FD6', steel: '#B8C4D0', glow: '#00E5FF' },
        pediatric_sky: { shell: '#E9F4FC', trim: '#7CC6EE', dark: '#394657', mattress: '#3B8C5A', steel: '#C2CDD8', glow: '#38D9A9' },
        surgical_slate: { shell: '#D8E0E8', trim: '#4F5B6B', dark: '#262C36', mattress: '#4B5563', steel: '#B0BCC8', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBoreVal = 0.44 * S * boreScale;
    const gantryHalfWVal = (0.90 + (boreScale - 1.0) * 0.42) * S;
    const gantryTopYVal = (1.88 + (boreScale - 1.0) * 0.34) * S;

    const L = strictLayout({
        S, boreScale,
        gantryZ: -0.44 * S,
        gantryDepth: 1.08 * S,
        gantryHalfW: gantryHalfWVal,
        gantryTopY: gantryTopYVal,
        plinthH: 0.16 * S,
        boreCenterY: 1.04 * S,
        rBore: rBoreVal,
        rCollarOuter: rBoreVal + 0.105 * S,
        rHaloInner: rBoreVal + 0.012 * S,
        rHaloOuter: rBoreVal + 0.042 * S,
        tablePedZ: 0.78 * S,
        tablePedW: 0.56 * S,
        tablePedD: 0.92 * S,
        tableTopY: 0.82 * S,
        tableW: 0.48 * S,
        tableLen: 1.56 * S,
        tableRestZ: 0.88 * S,
        tableStroke: 0.96 * S,
        mattressH: 0.055 * S,
        rCryo: 0.15 * S,
        rGauge: 0.068 * S
    });

    const matShell = makeMat('mat_mri_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.04, clearcoat: 0.24, clearcoatRoughness: 0.28,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_mri_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.54, metalness: 0.06
    });
    const matMattress = makeMat('mat_mri_mattress', 'cloth_accent', {
        color: pal.mattress, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matRubber = makeMat('mat_mri_rubber', 'secondary_trim', {
        color: '#2B3038', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matSteel = makeMat('mat_mri_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
    });
    const matDarkMetal = makeMat('mat_mri_dark_metal', 'metal_hardware', {
        color: pal.dark, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_mri_glass', 'glass_clear', {
        color: '#9ED8F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_mri_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matEstop = makeMat('mat_mri_estop', 'emissive_core', {
        color: '#D92B3A', roughness: 0.18, metalness: 0.05,
        emissive: '#D92B3A', emissiveIntensity: nightMode ? 0.85 : 0.12,
        dayEmissive: '#D92B3A', dayEmissiveIntensity: 0.12,
        nightEmissive: '#FF3B4E', nightEmissiveIntensity: 0.85
    });
    const matHazard = makeMat('mat_mri_hazard', 'secondary_trim', {
        color: '#F2C12E', roughness: 0.46, metalness: 0.04
    });

    const decalFrontUI = makeCanvasDecal('decal_mri_front_ui', (ctx, w, h) => {
        ctx.fillStyle = '#0D1B2A';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('MAGNETOM 3.0T', 26, 56, w - 52);
        ctx.fillStyle = '#9ED8F5';
        ctx.font = '22px monospace';
        ctx.fillText('POS: -420 mm  |  SAR: OK', 26, 98, w - 52);
        ctx.fillStyle = '#1E3A5F';
        ctx.fillRect(26, 122, w - 52, 26);
        ctx.fillStyle = '#38D9A9';
        ctx.fillRect(26, 122, (w - 52) * 0.72, 26);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('SCAN SEQUENCE: T2 AXIAL', 26, 186, w - 52);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillRect(26, 206, 92, 28);
        ctx.fillStyle = '#0D1B2A';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('READY', 38, 226, 72);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18,
        dayEmissive: '#0F2A42', dayEmissiveIntensity: 0.35,
        nightEmissive: '#1D5E8C', nightEmissiveIntensity: 0.95
    });

    const decalBrainMonitor = makeCanvasDecal('decal_mri_brain_scan', (ctx, w, h) => {
        ctx.fillStyle = '#0A121E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#2B4C7E';
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        // Stylized axial MRI brain slice
        const cx = 148, cy = 152;
        ctx.fillStyle = '#1A2636';
        ctx.beginPath();
        ctx.ellipse(cx, cy, 92, 108, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#B8D4EE';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#6D8AA8';
        ctx.beginPath();
        ctx.ellipse(cx - 26, cy, 38, 76, 0.08, 0, Math.PI * 2);
        ctx.ellipse(cx + 26, cy, 38, 76, -0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#132030';
        ctx.beginPath();
        ctx.ellipse(cx - 12, cy - 8, 9, 26, 0.2, 0, Math.PI * 2);
        ctx.ellipse(cx + 12, cy - 8, 9, 26, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx - 104, cy); ctx.lineTo(cx + 104, cy);
        ctx.moveTo(cx, cy - 118); ctx.lineTo(cx, cy + 118);
        ctx.stroke();
        // Right telemetry pane
        ctx.fillStyle = '#00E5FF';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('NEURO-3T', 274, 54, 214);
        ctx.fillStyle = '#DCEBF7';
        ctx.font = '20px monospace';
        ctx.fillText('TR: 4200 ms', 274, 94, 214);
        ctx.fillText('TE: 92.4 ms', 274, 124, 214);
        ctx.fillText('SLICE: 14/28', 274, 154, 214);
        ctx.strokeStyle = '#38D9A9';
        ctx.lineWidth = 4;
        ctx.beginPath();
        for (let i = 0; i <= 18; i++) {
            const px = 274 + i * 11;
            const py = 230 + Math.sin(i * 1.1) * (i % 5 === 0 ? 34 : 10);
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#38D9A9';
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('HR 72 BPM · SYNC', 274, 290, 214);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.16,
        dayEmissive: '#102438', dayEmissiveIntensity: 0.40,
        nightEmissive: '#1C5B85', nightEmissiveIntensity: 1.05
    });

    const decalRearWarning = makeCanvasDecal('decal_mri_rear_warn', (ctx, w, h) => {
        ctx.fillStyle = '#F2C12E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#1D2228';
        ctx.lineWidth = 14;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#1D2228';
        ctx.beginPath();
        ctx.moveTo(96, 44); ctx.lineTo(154, 148); ctx.lineTo(38, 148); ctx.closePath();
        ctx.stroke();
        ctx.font = 'bold 68px sans-serif';
        ctx.fillText('!', 82, 136, 40);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('STRONG MAGNET', 180, 86, w - 204);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('3.0 TESLA FIELD', 180, 130, w - 204);
        ctx.fillStyle = '#1D2228';
        ctx.fillRect(24, 174, w - 48, 52);
        ctx.fillStyle = '#F2C12E';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('NO FERROUS METAL', 44, 209, w - 88);
    }, { width: 512, height: 256, transparent: false, roughness: 0.44 });

    const decalCryoGauge = makeCanvasDecal('decal_mri_cryo_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#F7FAFC';
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#2B3038'; ctx.lineWidth = 10; ctx.stroke();
        ctx.strokeStyle = '#38D9A9'; ctx.lineWidth = 16;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.74, Math.PI * 0.85, Math.PI * 1.75); ctx.stroke();
        ctx.strokeStyle = '#D92B3A'; ctx.lineWidth = 16;
        ctx.beginPath(); ctx.arc(cx, cy, r * 0.74, Math.PI * 1.75, Math.PI * 2.15); ctx.stroke();
        ctx.strokeStyle = '#1D2228'; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.55, cy - r * 0.32); ctx.stroke();
        ctx.fillStyle = '#1D2228';
        ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill();
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('He PSI', cx, cy + r * 0.56, r * 1.2);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mri_shell) matByName.mat_mri_shell.color.set(p.shell);
        if (matByName.mat_mri_trim) matByName.mat_mri_trim.color.set(p.trim);
        if (matByName.mat_mri_mattress) matByName.mat_mri_mattress.color.set(p.mattress);
        if (matByName.mat_mri_steel) matByName.mat_mri_steel.color.set(p.steel);
        if (matByName.mat_mri_dark_metal) matByName.mat_mri_dark_metal.color.set(p.dark);
        if (matByName.mat_mri_glow) {
            matByName.mat_mri_glow.color.set(g);
            setDayEmissive(matByName.mat_mri_glow, g, 0.35);
            setNightEmissive(matByName.mat_mri_glow, g, 1.55);
        }
        if (matByName.mat_mri_estop) {
            setDayEmissive(matByName.mat_mri_estop, '#D92B3A', 0.12);
            setNightEmissive(matByName.mat_mri_estop, '#FF3B4E', 0.85);
        }
    });

    // ---- 1. Gantry Base Plinth & Anti-Vibration Floor Skids ----
    const gantryPlinth = markNamedPart(makeMesh('mri_gantry_plinth', makeRoundedBox(
        L.gantryHalfW * 2.02, L.plinthH, L.gantryDepth + 0.08 * S, 0.028 * S, 2, 2.4
    ), matDarkMetal));
    gantryPlinth.position.set(0, L.plinthH * 0.5 + 0.02 * S, L.gantryZ);
    animGroup.add(gantryPlinth);

    for (const sx of [-1, 1]) {
        const skid = makeMesh(`mri_floor_skid_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(
            0.22 * S, 0.032 * S, L.gantryDepth + 0.10 * S, 0.010 * S, 1, 2.5
        ), matRubber);
        skid.position.set(sx * (L.gantryHalfW - 0.18 * S), 0.016 * S, L.gantryZ);
        animGroup.add(skid);
    }

    // ---- 2. Main Hollow Donut Gantry Housing (Beveled Extrude with Circular Bore Hole) ----
    const outerPts = [];
    const botY = L.plinthH - 0.02 * S;
    const shoulderY = L.boreCenterY + 0.12 * S;
    const crownH = L.gantryTopY - shoulderY;
    outerPts.push([-L.gantryHalfW * 0.94, botY]);
    outerPts.push([L.gantryHalfW * 0.94, botY]);
    outerPts.push([L.gantryHalfW, botY + 0.18 * S]);
    const archSegs = 22;
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        const x = Math.cos(ang) * L.gantryHalfW;
        const y = shoulderY + Math.sin(ang) * crownH;
        outerPts.push([x, y]);
    }
    outerPts.push([-L.gantryHalfW, botY + 0.18 * S]);

    const boreHolePts = [];
    const boreSegs = 32;
    for (let i = boreSegs - 1; i >= 0; i--) {
        const ang = (i / boreSegs) * Math.PI * 2;
        boreHolePts.push([Math.cos(ang) * L.rBore, L.boreCenterY + Math.sin(ang) * L.rBore]);
    }

    const gantryGeo = makeBeveledExtrude(outerPts, L.gantryDepth, 0.048 * S, {
        axis: 'z', bevelSegments: 3, smoothBevel: true, holes: [boreHolePts]
    });
    const gantryMesh = markNamedPart(makeMesh('mri_gantry_shell', gantryGeo, matShell));
    gantryMesh.position.set(0, 0, L.gantryZ);
    animGroup.add(gantryMesh);

    // Side structural trim bands wrapping the gantry flanks
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const flankTrim = makeMesh(`mri_flank_trim_${tag}`, makeRecessedPanel(
            0.05 * S, 0.78 * S, L.gantryDepth * 0.76, 0.036 * S, 0.022 * S, 0.008 * S,
            { upAxis: sx > 0 ? '+x' : '-x' }
        ), matTrim);
        flankTrim.position.set(sx * (L.gantryHalfW + 0.014 * S), L.boreCenterY - 0.14 * S, L.gantryZ);
        animGroup.add(flankTrim);
    }

    // ---- 3. Front & Rear Flared Bore Collar Rings + Ambient LED Halos ----
    const ringOuterPts = [];
    const ringInnerPts = [];
    const haloOuterPts = [];
    const haloInnerPts = [];
    for (let i = 0; i < boreSegs; i++) {
        const ang = (i / boreSegs) * Math.PI * 2;
        ringOuterPts.push([Math.cos(ang) * L.rCollarOuter, Math.sin(ang) * L.rCollarOuter]);
        haloOuterPts.push([Math.cos(ang) * L.rHaloOuter, Math.sin(ang) * L.rHaloOuter]);
    }
    for (let i = boreSegs - 1; i >= 0; i--) {
        const ang = (i / boreSegs) * Math.PI * 2;
        ringInnerPts.push([Math.cos(ang) * (L.rBore - 0.006 * S), Math.sin(ang) * (L.rBore - 0.006 * S)]);
        haloInnerPts.push([Math.cos(ang) * L.rHaloInner, Math.sin(ang) * L.rHaloInner]);
    }

    const collarGeo = makeBeveledExtrude(ringOuterPts, 0.048 * S, 0.014 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true, holes: [ringInnerPts]
    });
    const haloGeo = makeBeveledExtrude(haloOuterPts, 0.018 * S, 0.004 * S, {
        axis: 'z', bevelSegments: 1, smoothBevel: true, holes: [haloInnerPts]
    });

    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'front' : 'rear';
        const faceZ = L.gantryZ + sz * (L.gantryDepth * 0.5 + 0.022 * S);
        const collar = markNamedPart(makeMesh(`mri_bore_collar_${tag}`, collarGeo, matTrim));
        collar.position.set(0, L.boreCenterY, faceZ);
        const halo = markNamedPart(makeMesh(`mri_bore_halo_${tag}`, haloGeo, matGlow, false));
        halo.position.set(0, L.boreCenterY, faceZ + sz * 0.026 * S);
        animGroup.add(collar, halo);
    }
    collarGeo.dispose();
    haloGeo.dispose();

    // Inner bore ceiling ventilation strip & laser alignment emitter
    const boreVentStrip = makeMesh('mri_bore_vent_strip', makeRoundedBox(
        0.18 * S, 0.022 * S, L.gantryDepth * 0.86, 0.006 * S, 1, 2.5
    ), matDarkMetal);
    boreVentStrip.position.set(0, L.boreCenterY + L.rBore - 0.006 * S, L.gantryZ);
    animGroup.add(boreVentStrip);

    // ---- 4. Front Gantry Control Panels & Emergency Quench Button ----
    const gantryFrontZ = L.gantryZ + L.gantryDepth * 0.5 + 0.036 * S;
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const panelX = sx * (L.rCollarOuter + 0.19 * S);
        const panelY = L.boreCenterY + 0.14 * S;
        const ctrlPod = markNamedPart(makeMesh(`mri_front_panel_${tag}`, makeRecessedPanel(
            0.26 * S, 0.16 * S, 0.038 * S, 0.018 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }
        ), matDarkMetal));
        ctrlPod.position.set(panelX, panelY, gantryFrontZ);
        animGroup.add(ctrlPod);

        mountSurfaceDecal(`mri_front_ui_${tag}`, ctrlPod, decalFrontUI, [0.21 * S, 0.115 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.004 * S
        });

        const screenGlass = makeMesh(`mri_front_glass_${tag}`, makeRoundedBox(
            0.22 * S, 0.122 * S, 0.006 * S, 0.002 * S, 1, 2.6
        ), matGlass, false);
        screenGlass.position.set(panelX, panelY, gantryFrontZ + 0.016 * S);
        animGroup.add(screenGlass);
    }

    // Physical Emergency Quench Stop Button on Right Gantry Cheek (-X)
    const estopX = -(L.rCollarOuter + 0.19 * S);
    const estopY = L.boreCenterY - 0.10 * S;
    const estopCollar = makeMesh('mri_estop_collar', makeRoundedBox(0.11 * S, 0.11 * S, 0.032 * S, 0.014 * S, 2, 2.5), matHazard);
    estopCollar.position.set(estopX, estopY, gantryFrontZ);
    const estopBtnGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.032 * S, 0.024 * S], [0.028 * S, 0.034 * S], [0, 0.036 * S]], 12);
    const estopBtn = markNamedPart(makeMesh('mri_estop_button', estopBtnGeo, matEstop));
    estopBtn.rotation.x = Math.PI * 0.5;
    estopBtn.position.set(estopX, estopY, gantryFrontZ + 0.014 * S);
    animGroup.add(estopCollar, estopBtn);
    estopBtnGeo.dispose();

    // ---- 5. Top Cryogenic Cold-Head Turret, Helium Quench Pipe & Pressure Gauge ----
    const cryoX = -0.22 * S;
    const cryoBaseY = L.gantryTopY - 0.06 * S;
    const cryoBodyGeo = makeLatheProfile([
        [0, 0], [L.rCryo * 1.15, 0], [L.rCryo * 1.12, 0.05 * S],
        [L.rCryo * 0.88, 0.08 * S], [L.rCryo * 0.88, 0.24 * S],
        [L.rCryo * 1.02, 0.26 * S], [L.rCryo * 1.02, 0.30 * S],
        [L.rCryo * 0.72, 0.33 * S], [0, 0.34 * S]
    ], 16);
    const cryoHead = markNamedPart(makeMesh('mri_cryo_turret', cryoBodyGeo, matSteel));
    cryoHead.position.set(cryoX, cryoBaseY, L.gantryZ - 0.10 * S);
    animGroup.add(cryoHead);
    cryoBodyGeo.dispose();

    const quenchPipeGeo = makeTaperedTube([
        [cryoX + L.rCryo * 0.65, cryoBaseY + 0.22 * S, L.gantryZ - 0.10 * S],
        [cryoX + 0.26 * S, cryoBaseY + 0.26 * S, L.gantryZ - 0.26 * S],
        [cryoX + 0.30 * S, cryoBaseY + 0.08 * S, L.gantryZ - L.gantryDepth * 0.42],
        [cryoX + 0.30 * S, L.boreCenterY + 0.32 * S, L.gantryZ - L.gantryDepth * 0.50 - 0.06 * S]
    ], 0.036 * S, 16, 10, { capEnds: true });
    const quenchPipe = makeMesh('mri_quench_pipe', quenchPipeGeo, matSteel);
    animGroup.add(quenchPipe);

    // Circular Cryo Pressure Gauge mounted on front of cryo turret
    const gaugeGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.034 * S], [L.rGauge * 0.90, 0.040 * S], [0, 0.040 * S]
    ], 16);
    const cryoGauge = markNamedPart(makeMesh('mri_cryo_gauge', gaugeGeo, matDarkMetal));
    cryoGauge.rotation.x = Math.PI * 0.5;
    cryoGauge.position.set(cryoX, cryoBaseY + 0.16 * S, L.gantryZ - 0.10 * S + L.rCryo * 0.84);
    animGroup.add(cryoGauge);
    gaugeGeo.dispose();

    const gaugeDialSize = L.rGauge * 1.72;
    mountSurfaceDecal('mri_cryo_gauge_dial', cryoGauge, decalCryoGauge, [gaugeDialSize, gaugeDialSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.004 * S
    });

    // ---- 6. Detailed Rear Service Facade (-Z Back 3/4 Polish) ----
    const gantryRearZ = L.gantryZ - L.gantryDepth * 0.5 - 0.036 * S;
    const rearBay = markNamedPart(makeMesh('mri_rear_service_bay', makeRecessedPanel(
        0.52 * S, 0.46 * S, 0.055 * S, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' }
    ), matDarkMetal));
    rearBay.position.set(L.rCollarOuter + 0.10 * S, L.boreCenterY - 0.24 * S, gantryRearZ);
    animGroup.add(rearBay);

    for (let i = 0; i < 4; i++) {
        const slat = makeMesh(`mri_rear_louver_${i}`, makeRoundedBox(
            0.42 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.5
        ), matSteel);
        slat.position.set(L.rCollarOuter + 0.10 * S, L.boreCenterY - 0.36 * S + i * 0.075 * S, gantryRearZ - 0.012 * S);
        slat.rotation.x = 0.24;
        animGroup.add(slat);
    }

    const rearWarnPlaque = makeMesh('mri_rear_warn_plaque', makeRoundedBox(
        0.34 * S, 0.17 * S, 0.018 * S, 0.005 * S, 1, 2.5
    ), matHazard);
    rearWarnPlaque.position.set(-(L.rCollarOuter + 0.16 * S), L.boreCenterY + 0.14 * S, gantryRearZ - 0.008 * S);
    animGroup.add(rearWarnPlaque);
    mountSurfaceDecal('mri_rear_warn_decal', rearWarnPlaque, decalRearWarning, [0.31 * S, 0.148 * S], {
        face: '-z', surfaceOffset: 0.004 * S
    });

    const rearConduit = makeMesh('mri_rear_chiller_conduit', makeTaperedTube([
        [-(L.rCollarOuter + 0.16 * S), L.plinthH + 0.04 * S, gantryRearZ - 0.02 * S],
        [-(L.rCollarOuter + 0.16 * S), L.plinthH + 0.34 * S, gantryRearZ - 0.08 * S],
        [-(L.rCollarOuter + 0.08 * S), L.plinthH + 0.42 * S, gantryRearZ + 0.02 * S]
    ], 0.032 * S, 12, 8, { capEnds: true }), matRubber);
    animGroup.add(rearConduit);

    // ---- 7. Patient Table Docking Bridge & Motorized Pedestal ----
    const dockBridge = makeMesh('mri_dock_bridge', makeRoundedBox(
        0.52 * S, 0.045 * S, 0.68 * S, 0.012 * S, 1, 2.5
    ), matDarkMetal);
    dockBridge.position.set(0, 0.0225 * S, (L.gantryZ + L.gantryDepth * 0.5 + L.tablePedZ) * 0.5);
    animGroup.add(dockBridge);

    const pedBase = markNamedPart(makeMesh('mri_table_ped_base', makeRoundedBox(
        L.tablePedW + 0.12 * S, 0.085 * S, L.tablePedD + 0.14 * S, 0.024 * S, 2, 2.4
    ), matDarkMetal));
    pedBase.position.set(0, 0.0425 * S, L.tablePedZ);
    animGroup.add(pedBase);

    const pedColumn = markNamedPart(makeMesh('mri_table_ped_column', makeRoundedBox(
        L.tablePedW * 0.78, L.tableTopY - 0.14 * S, L.tablePedD * 0.76, 0.032 * S, 2, 2.35
    ), matShell));
    pedColumn.position.set(0, 0.06 * S + (L.tableTopY - 0.14 * S) * 0.5, L.tablePedZ);
    animGroup.add(pedColumn);

    const pedTrackBed = makeMesh('mri_table_track_bed', makeRoundedBox(
        L.tableW + 0.05 * S, 0.065 * S, L.tablePedD + 0.18 * S, 0.016 * S, 2, 2.4
    ), matTrim);
    pedTrackBed.position.set(0, L.tableTopY - 0.082 * S, L.tablePedZ - 0.04 * S);
    animGroup.add(pedTrackBed);

    // Foot pedal release bars on both sides of table pedestal
    for (const sx of [-1, 1]) {
        const pedal = makeMesh(`mri_foot_pedal_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(
            0.065 * S, 0.028 * S, 0.24 * S, 0.008 * S, 1, 2.5
        ), matSteel);
        pedal.position.set(sx * (L.tablePedW * 0.5 + 0.065 * S), 0.042 * S, L.tablePedZ + 0.06 * S);
        animGroup.add(pedal);
    }

    // ---- 8. Motorized Sliding Patient Table Cradle (prismatic_slide along -Z into bore) ----
    const tableSlidePivot = markNamedPart(mountPivotAtLocal('table_slide_pivot', animGroup, [0, L.tableTopY, L.tableRestZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.tableStroke, 0] }, defaultOpenRatio: tableSlide
    }));
    const tableSlideOff = makeOffsetGroup(tableSlidePivot, 'table_slide_offset', {
        pos: [0, 0, -tableSlide * L.tableStroke]
    });

    const tableTray = markNamedPart(makeMesh('mri_patient_tray', bakeConvexEdgeHighlight(makeRoundedBox(
        L.tableW, 0.052 * S, L.tableLen, 0.018 * S, 2, 2.35
    )), matShell));
    tableTray.position.set(0, -0.026 * S, 0);
    tableSlideOff.add(tableTray);

    // Brushed stainless side slide rails on the patient cradle
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`mri_table_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(
            0.022 * S, 0.026 * S, L.tableLen - 0.14 * S, 0.006 * S, 1, 2.5
        ), matSteel);
        rail.position.set(sx * (L.tableW * 0.5 + 0.006 * S), -0.022 * S, 0);
        tableSlideOff.add(rail);
    }

    // Contoured clinical vinyl mattress & knee bolster
    const mattress = markNamedPart(makeMesh('mri_patient_mattress', makeRoundedBox(
        L.tableW - 0.045 * S, L.mattressH, L.tableLen - 0.10 * S, 0.022 * S, 3, 2.2
    ), matMattress));
    mattress.position.set(0, L.mattressH * 0.5 - 0.004 * S, 0);
    tableSlideOff.add(mattress);

    const kneeBolster = makeMesh('mri_knee_bolster', makeRoundedBox(
        L.tableW - 0.08 * S, 0.085 * S, 0.22 * S, 0.036 * S, 2, 2.2
    ), matMattress);
    kneeBolster.position.set(0, L.mattressH + 0.036 * S, 0.34 * S);
    tableSlideOff.add(kneeBolster);

    const comfortStrap = makeMesh('mri_comfort_strap', makeRoundedBox(
        L.tableW - 0.02 * S, 0.018 * S, 0.11 * S, 0.006 * S, 1, 2.5
    ), matTrim);
    comfortStrap.position.set(0, L.mattressH + 0.006 * S, -0.04 * S);
    tableSlideOff.add(comfortStrap);

    // ---- 9. Structure Knob: RF Head Coil Cage & Articulated Side Diagnostic Monitor ----
    if (hasHeadCoil) {
        const coilZ = -L.tableLen * 0.5 + 0.24 * S;
        const coilGroup = makeGroup('mri_head_coil_group');
        coilGroup.position.set(0, L.mattressH - 0.006 * S, coilZ);
        tableSlideOff.add(coilGroup);

        const coilBase = markNamedPart(makeMesh('mri_head_coil_base', makeRoundedBox(
            0.30 * S, 0.045 * S, 0.32 * S, 0.016 * S, 2, 2.4
        ), matTrim));
        coilBase.position.set(0, 0.022 * S, 0);
        coilGroup.add(coilBase);

        for (const zOff of [-0.10 * S, 0.0 * S, 0.10 * S]) {
            const arch = makeMesh(`mri_coil_arch_${zOff >= 0 ? (zOff === 0 ? 'm' : 'f') : 'b'}`, makeTaperedTube([
                [-0.125 * S, 0.03 * S, zOff],
                [-0.132 * S, 0.16 * S, zOff],
                [-0.065 * S, 0.245 * S, zOff],
                [0.0, 0.265 * S, zOff],
                [0.065 * S, 0.245 * S, zOff],
                [0.132 * S, 0.16 * S, zOff],
                [0.125 * S, 0.03 * S, zOff]
            ], 0.015 * S, 14, 8, { capEnds: true }), matShell);
            coilGroup.add(arch);
        }

        const coilSpine = makeMesh('mri_coil_spine', makeRoundedBox(
            0.046 * S, 0.022 * S, 0.24 * S, 0.008 * S, 1, 2.5
        ), matTrim);
        coilSpine.position.set(0, 0.268 * S, 0);
        const coilLed = makeMesh('mri_coil_led', makeRoundedBox(
            0.024 * S, 0.012 * S, 0.045 * S, 0.004 * S, 1, 2.5
        ), matGlow, false);
        coilLed.position.set(0, 0.280 * S, 0.06 * S);
        coilGroup.add(coilSpine, coilLed);

        // Articulated Left-Flank Diagnostic Monitor Boom (Hero Macro Asymmetry)
        const mountX = L.gantryHalfW + 0.02 * S;
        const mountY = L.boreCenterY + 0.12 * S;
        const mountZ = L.gantryZ + 0.24 * S;
        const boomMount = makeMesh('mri_monitor_mount', makeRoundedBox(
            0.08 * S, 0.18 * S, 0.14 * S, 0.014 * S, 2, 2.4
        ), matDarkMetal);
        boomMount.position.set(mountX, mountY, mountZ);
        animGroup.add(boomMount);

        const monitorArmPivot = markNamedPart(mountPivotAtLocal('monitor_arm_pivot', animGroup, [mountX + 0.03 * S, mountY, mountZ], {
            role: 'hinge_door', kind: 'rigid_pivot', axes: ['y'], limitsDeg: { y: [-45, 45] }
        }));
        const monitorOff = makeOffsetGroup(monitorArmPivot, 'monitor_arm_offset', { rot: [0, -0.22, 0] });

        makeStrutBetween('mri_monitor_boom_1', [0, 0, 0], [0.22 * S, 0.14 * S, 0.18 * S], 0.022 * S, matSteel, { parent: monitorOff, embed: 0.015 * S });
        makeStrutBetween('mri_monitor_boom_2', [0.22 * S, 0.14 * S, 0.18 * S], [0.28 * S, 0.16 * S, 0.34 * S], 0.018 * S, matSteel, { parent: monitorOff, embed: 0.015 * S });

        const monitorFrame = markNamedPart(makeMesh('mri_diagnostic_monitor', makeRecessedPanel(
            0.46 * S, 0.30 * S, 0.042 * S, 0.022 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' }
        ), matDarkMetal));
        monitorFrame.position.set(0.28 * S, 0.16 * S, 0.36 * S);
        monitorOff.add(monitorFrame);

        mountSurfaceDecal('mri_brain_scan_decal', monitorFrame, decalBrainMonitor, [0.40 * S, 0.245 * S], {
            face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.004 * S
        });

        const monitorGlass = makeMesh('mri_monitor_glass', makeRoundedBox(
            0.41 * S, 0.252 * S, 0.006 * S, 0.002 * S, 1, 2.6
        ), matGlass, false);
        monitorGlass.position.set(0.28 * S, 0.16 * S, 0.38 * S);
        monitorOff.add(monitorGlass);
    }

    // ---- 10. Sockets & Analytical Physics Colliders ----
    addSocket('tabletop_center', tableSlideOff, [0, L.mattressH, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.boreCenterY, L.gantryZ], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
    addSocket('slot_1', animGroup, [L.gantryHalfW * 0.42, L.gantryTopY - 0.04 * S, L.gantryZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([gantryPlinth, gantryMesh], { name: 'col_mri_gantry', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([pedBase, pedColumn], { name: 'col_mri_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([tableTray, mattress], { name: 'col_mri_patient_bed', type: 'box', parentNode: tableSlideOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}