// Asset: hospital_mri_unit | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical 3T wide-bore MRI scanner with hollow beveled gantry, sliding patient table, RF head coil, cryogen stack, and diagnostic monitor arm.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'hospital_mri_unit',
    name: 'Hospital MRI Unit',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medical_scanner', 'sliding_patient_table', 'rear_service_door', 'diagnostic_display'],
    sceneTags: ['hospital', 'clinic', 'mri', 'medical', 'scanner', 'diagnostic', 'equipment', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'pediatric_sky', 'research_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hasCryoStack: { type: 'boolean', group: 'structure', default: true },
        hasMonitorArm: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical 3T White', values: { colorway: 'clinical_white', accentColor: '', hasCryoStack: true, hasMonitorArm: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Unit', values: { colorway: 'clinical_white', accentColor: '', hasCryoStack: false, hasMonitorArm: false, openAmount: 0.2, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Active Scan Slate', values: { colorway: 'research_slate', accentColor: '', hasCryoStack: true, hasMonitorArm: true, openAmount: 0.8, nightMode: false, scale: 1.12 } },
        night_or_state: { label: 'Night Standby Scan', values: { colorway: 'research_slate', accentColor: '#00E5FF', hasCryoStack: true, hasMonitorArm: false, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pediatric Sky Suite', values: { colorway: 'pediatric_sky', accentColor: '#FF9E2C', hasCryoStack: false, hasMonitorArm: true, openAmount: 0.4, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_patient_bed', 'hospital_vitals_monitor_cart', 'hospital_iv_drip_stand', 'hospital_surgical_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'pediatric_sky', 'research_slate'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hasCryoStack = options.hasCryoStack !== undefined ? Boolean(options.hasCryoStack) : true;
    const hasMonitorArm = options.hasMonitorArm !== undefined ? Boolean(options.hasMonitorArm) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hasCryoStack, hasMonitorArm, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { shell: '#EEF3F7', trim: '#C6D2DC', steel: '#B8C4D0', base: '#2E343E', pad: '#3B6F9C', accent: '#00D4FF', hazard: '#E5484D' },
        pediatric_sky: { shell: '#E6F2FA', trim: '#8EC5E8', steel: '#C2CDD8', base: '#344150', pad: '#2E8B7A', accent: '#FF9E2C', hazard: '#E5484D' },
        research_slate: { shell: '#DCE2E8', trim: '#566270', steel: '#A8B5C2', base: '#22262E', pad: '#3A4656', accent: '#00E5FF', hazard: '#E5484D' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const glowHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        plinthW: 1.72 * S, plinthH: 0.14 * S, plinthD: 1.16 * S,
        gantryW: 1.88 * S, gantryH: 1.88 * S, gantryD: 1.08 * S, gantryZ: -0.36 * S,
        boreCenterY: 1.12 * S, rBoreInner: 0.44 * S, rCollarOuter: 0.58 * S, rLedRing: 0.475 * S,
        tableY: 0.78 * S, cradleW: 0.48 * S, cradleH: 0.044 * S, cradleLen: 1.48 * S,
        tableHomeZ: 0.86 * S, tableStroke: 0.82 * S,
        pedW: 0.54 * S, pedH: 0.73 * S, pedD: 0.86 * S, pedZ: 0.74 * S,
        cradleTopLocalY: 0.056 * S,
        rCryoPipe: 0.095 * S, rGauge: 0.085 * S,
        hasCryoStack, hasMonitorArm
    });

    const smoothVal = roleProfile.smoothness || 2.55;
    const matShell = makeMat('mat_mri_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.36, metalness: 0.04, surfaceFinish: 'satin', microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_mri_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.48, metalness: 0.12
    });
    const matSteel = makeMat('mat_mri_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBase = makeMat('mat_mri_base', 'stone_mineral', {
        color: pal.base, roughness: 0.86, metalness: 0.05, microKind: 'rubber'
    });
    const matPad = makeMat('mat_mri_pad', 'cloth_accent', {
        color: pal.pad, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matHazard = makeMat('mat_mri_hazard', 'secondary_trim', {
        color: pal.hazard, roughness: 0.34, metalness: 0.08
    });
    const matGlass = makeMat('mat_mri_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false
    });
    const matGlow = makeMat('mat_mri_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCtrlDecal = makeCanvasDecal('mat_mri_ctrl_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B24';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#2B3A4C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.fillText('3.0T MRI', 26, 58, w - 52);
        ctx2d.fillStyle = '#9FB3C8';
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('SCAN READY', 26, 92, w - 52);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let i = 0; i < 18; i++) {
            const px = 26 + (i / 17) * (w - 52);
            const py = 152 + Math.sin(i * 0.9) * 22 * (i % 3 === 0 ? 1.3 : 0.6);
            if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py);
        }
        ctx2d.stroke();
        const btnColors = ['#2F80ED', '#27AE60', '#F2994A', '#EB5757'];
        for (let b = 0; b < 4; b++) {
            ctx2d.fillStyle = btnColors[b];
            ctx2d.fillRect(26 + b * 54, 206, 42, 26);
        }
    }, {
        width: 256, height: 256,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });

    const matWarningDecal = makeCanvasDecal('mat_mri_warning_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F5C518';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#181C22';
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 36px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CAUTION', w * 0.5, 74, w - 48);
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText('STRONG MAGNETIC', w * 0.5, 134, w - 48);
        ctx2d.fillText('FIELD 3.0 TESLA', w * 0.5, 174, w - 48);
        ctx2d.fillText('NO FERROUS METAL', w * 0.5, 220, w - 48);
    }, { width: 256, height: 256, roughness: 0.55 });

    const matGaugeDecal = makeCanvasDecal('mat_mri_cryo_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2); ctx2d.fill();
        ctx2d.strokeStyle = '#222832';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.strokeStyle = '#27AE60';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.8, Math.PI * 1.65); ctx2d.stroke();
        ctx2d.strokeStyle = '#E5484D';
        ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.65, Math.PI * 2.15); ctx2d.stroke();
        ctx2d.strokeStyle = '#181C22';
        ctx2d.lineWidth = 9;
        ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.72, h * 0.32); ctx2d.stroke();
        ctx2d.fillStyle = '#181C22';
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('He PSI', w * 0.5, h * 0.76, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.35 });

    const matMonitorDecal = makeCanvasDecal('mat_mri_screen_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#1E334A';
        ctx2d.lineWidth = 4;
        for (let gx = 40; gx < w; gx += 48) {
            ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
        }
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.beginPath(); ctx2d.ellipse(w * 0.34, h * 0.52, w * 0.20, h * 0.30, 0, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = 'rgba(0, 212, 255, 0.22)';
        ctx2d.fill();
        ctx2d.strokeStyle = '#DCE8F2';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath(); ctx2d.ellipse(w * 0.34, h * 0.52, w * 0.12, h * 0.20, 0, 0, Math.PI * 2); ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('AXIAL T2-W', w * 0.60, 74, w * 0.36);
        ctx2d.fillStyle = '#9FB3C8';
        ctx2d.font = 'bold 22px sans-serif';
        ctx2d.fillText('SLICE 14/32', w * 0.60, 122, w * 0.36);
        ctx2d.fillText('SAR 1.2 W/kg', w * 0.60, 162, w * 0.36);
        ctx2d.fillText('TR 3200 ms', w * 0.60, 202, w * 0.36);
        ctx2d.fillStyle = '#27AE60';
        ctx2d.fillRect(w * 0.60, 232, w * 0.28, 22);
    }, {
        width: 512, height: 320, transparent: false, roughness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_mri_shell) matByName.mat_mri_shell.color.set(p.shell);
        if (matByName.mat_mri_trim) matByName.mat_mri_trim.color.set(p.trim);
        if (matByName.mat_mri_base) matByName.mat_mri_base.color.set(p.base);
        if (matByName.mat_mri_pad) matByName.mat_mri_pad.color.set(p.pad);
        if (matByName.mat_mri_glow) {
            matByName.mat_mri_glow.color.set(g);
            setDayEmissive(matByName.mat_mri_glow, g, 0.38);
            setNightEmissive(matByName.mat_mri_glow, g, 1.55);
        }
        if (matByName.mat_mri_ctrl_decal) {
            setDayEmissive(matByName.mat_mri_ctrl_decal, g, 0.25);
            setNightEmissive(matByName.mat_mri_ctrl_decal, g, 1.10);
        }
        if (matByName.mat_mri_screen_decal) {
            setDayEmissive(matByName.mat_mri_screen_decal, g, 0.32);
            setNightEmissive(matByName.mat_mri_screen_decal, g, 1.25);
        }
    });

    // --- 1. Primary Floor Plinth & Anti-Vibration Isolation Pads ---
    const plinth = markNamedPart(makeMesh(
        'mri_gantry_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.025 * S, 2, smoothVal),
        matBase
    ));
    plinth.position.set(0, L.plinthH * 0.5, L.gantryZ);
    animGroup.add(plinth);

    const padGeo = makeRoundedBox(0.32 * S, 0.04 * S, L.plinthD * 0.88, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const pad = makeMesh(`mri_floor_pad_${sgn > 0 ? 'l' : 'r'}`, padGeo, matSteel);
        pad.position.set(sgn * (L.plinthW * 0.44), 0.02 * S, L.gantryZ);
        animGroup.add(pad);
    }
    padGeo.dispose();

    // --- 2. Sculpted Hollow Wide-Bore MRI Gantry Shell ---
    const halfGW = L.gantryW * 0.5;
    const gantryTopY = L.plinthH + L.gantryH;
    const gantryBotY = L.plinthH - 0.02 * S;
    const outerPts = [];
    const archSegs = 28;
    const archCenterY = L.boreCenterY + 0.04 * S;
    const rArchX = halfGW;
    const rArchY = gantryTopY - archCenterY;
    outerPts.push([halfGW * 0.90, gantryBotY]);
    outerPts.push([halfGW * 0.98, gantryBotY + 0.22 * S]);
    for (let i = 0; i <= archSegs; i++) {
        const ang = (i / archSegs) * Math.PI;
        const px = Math.cos(ang) * rArchX;
        const py = archCenterY + Math.sin(ang) * rArchY;
        outerPts.push([px, py]);
    }
    outerPts.push([-halfGW * 0.98, gantryBotY + 0.22 * S]);
    outerPts.push([-halfGW * 0.90, gantryBotY]);

    const boreSegs = 32;
    const boreHolePts = [];
    for (let i = 0; i < boreSegs; i++) {
        const ang = -((i / boreSegs) * Math.PI * 2);
        boreHolePts.push([Math.cos(ang) * L.rBoreInner, L.boreCenterY + Math.sin(ang) * L.rBoreInner]);
    }

    const gantryGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.gantryD, 0.055 * S, {
        axis: 'z', holes: [boreHolePts], bevelSegments: 2, bevelDepth: 0.055 * S
    }));
    const gantryHousing = markNamedPart(makeMesh('mri_gantry_housing', gantryGeo, matShell));
    gantryHousing.position.set(0, 0, L.gantryZ);
    animGroup.add(gantryHousing);

    // Sculpted front & rear flared bore collars + inner tunnel liner
    const collarOuterPts = [];
    const collarInnerPts = [];
    for (let i = 0; i < boreSegs; i++) {
        const a1 = (i / boreSegs) * Math.PI * 2;
        const a2 = -a1;
        collarOuterPts.push([Math.cos(a1) * L.rCollarOuter, L.boreCenterY + Math.sin(a1) * L.rCollarOuter]);
        collarInnerPts.push([Math.cos(a2) * (L.rBoreInner - 0.004 * S), L.boreCenterY + Math.sin(a2) * (L.rBoreInner - 0.004 * S)]);
    }
    const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarOuterPts, 0.05 * S, 0.016 * S, {
        axis: 'z', holes: [collarInnerPts], bevelSegments: 2
    }));
    const collarFront = markNamedPart(makeMesh('mri_bore_collar_front', collarGeo, matTrim));
    collarFront.position.set(0, 0, L.gantryZ + L.gantryD * 0.5 + 0.045 * S);
    const collarRear = markNamedPart(makeMesh('mri_bore_collar_rear', collarGeo, matTrim));
    collarRear.position.set(0, 0, L.gantryZ - L.gantryD * 0.5 - 0.045 * S);
    animGroup.add(collarFront, collarRear);
    collarGeo.dispose();

    const linerOuterPts = [];
    const linerInnerPts = [];
    for (let i = 0; i < boreSegs; i++) {
        const a1 = (i / boreSegs) * Math.PI * 2;
        const a2 = -a1;
        linerOuterPts.push([Math.cos(a1) * (L.rBoreInner + 0.012 * S), L.boreCenterY + Math.sin(a1) * (L.rBoreInner + 0.012 * S)]);
        linerInnerPts.push([Math.cos(a2) * (L.rBoreInner - 0.006 * S), L.boreCenterY + Math.sin(a2) * (L.rBoreInner - 0.006 * S)]);
    }
    const linerGeo = makeBeveledExtrude(linerOuterPts, L.gantryD + 0.02 * S, 0.006 * S, {
        axis: 'z', holes: [linerInnerPts], bevelSegments: 1
    });
    const boreLiner = makeMesh('mri_bore_liner', linerGeo, matTrim);
    boreLiner.position.set(0, 0, L.gantryZ);
    animGroup.add(boreLiner);

    // Ambient LED halo ring inside front bore bezel
    const ledRingGeo = new THREE.TorusGeometry(L.rLedRing, 0.016 * S, 10, 32);
    const ledRing = markNamedPart(makeMesh('mri_bore_led_ring', ledRingGeo, matGlow, false));
    ledRing.position.set(0, L.boreCenterY, L.gantryZ + L.gantryD * 0.5 + 0.078 * S);
    animGroup.add(ledRing);

    // Top crown shroud & side accent trim strips
    const topCap = makeMesh('mri_gantry_top_cap', makeRoundedBox(0.86 * S, 0.09 * S, L.gantryD * 0.78, 0.028 * S, 2, smoothVal), matTrim);
    topCap.position.set(0, gantryTopY + 0.018 * S, L.gantryZ);
    animGroup.add(topCap);

    const sideTrimGeo = makeRoundedBox(0.05 * S, 0.78 * S, L.gantryD * 0.72, 0.016 * S, 2, 2.5);
    for (const sgn of [-1, 1]) {
        const trimBar = makeMesh(`mri_side_trim_${sgn > 0 ? 'l' : 'r'}`, sideTrimGeo, matTrim);
        trimBar.position.set(sgn * (halfGW + 0.012 * S), L.plinthH + 0.62 * S, L.gantryZ);
        animGroup.add(trimBar);
    }
    sideTrimGeo.dispose();

    // --- 3. Front Operator Control Panels & Asymmetric Emergency Quench Button ---
    const frontFaceZ = L.gantryZ + L.gantryD * 0.5 + 0.055 * S;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const panel = markNamedPart(makeMesh(
            `mri_ctrl_panel_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.042 * S, 0.012 * S, 2, 2.5)),
            matBase
        ));
        panel.position.set(sgn * 0.68 * S, L.boreCenterY + 0.08 * S, frontFaceZ + 0.016 * S);
        animGroup.add(panel);
        mountSurfaceDecal(`mri_ctrl_decal_${tag}`, panel, matCtrlDecal, [0.20 * S, 0.23 * S], {
            face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    const quenchGuard = markNamedPart(makeMesh('mri_quench_guard', makeRoundedBox(0.11 * S, 0.11 * S, 0.045 * S, 0.010 * S, 1, 2.5), matTrim));
    quenchGuard.position.set(0.66 * S, L.boreCenterY + 0.34 * S, frontFaceZ + 0.016 * S);
    const quenchBtnGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.022 * S], [0.028 * S, 0.032 * S], [0, 0.032 * S]], 12);
    quenchBtnGeo.rotateX(Math.PI * 0.5);
    const quenchBtn = makeMesh('mri_quench_btn', quenchBtnGeo, matHazard);
    quenchBtn.position.set(0.66 * S, L.boreCenterY + 0.34 * S, frontFaceZ + 0.036 * S);
    animGroup.add(quenchGuard, quenchBtn);

    // --- 4. Rear Service Bay, Louvered Vents, Warning Plaque & Outward-Swinging Service Door (-Z) ---
    const rearFaceZ = L.gantryZ - L.gantryD * 0.5 - 0.055 * S;
    const rearBay = markNamedPart(makeMesh(
        'mri_rear_service_bay',
        makeRecessedPanel(0.54 * S, 0.64 * S, 0.08 * S, 0.032 * S, 0.055 * S, 0.010 * S, { upAxis: '-z' }),
        matBase
    ));
    rearBay.position.set(0.56 * S, L.plinthH + 0.42 * S, rearFaceZ - 0.015 * S);
    animGroup.add(rearBay);

    // Rear door hinged on +X side of the bay, swinging OUTWARD toward -Z (+Y rotation)
    const doorPivot = markNamedPart(mountPivotAtLocal('door_service_pivot', animGroup, [0.81 * S, L.plinthH + 0.42 * S, rearFaceZ - 0.055 * S], {
        role: 'service_door', order: 'XYZ', axes: ['y'], limitsDeg: { y: [0, 105] }
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_service_offset', { rot: [0, 0, 0] });
    const rearDoor = markNamedPart(makeMesh('mri_rear_door', bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.58 * S, 0.028 * S, 0.008 * S, 2, 2.5)), matTrim));
    rearDoor.position.set(-0.25 * S, 0, -0.014 * S);
    const rearHandle = makeMesh('mri_rear_door_handle', makeRoundedBox(0.026 * S, 0.12 * S, 0.032 * S, 0.008 * S, 1, 2.5), matSteel);
    rearHandle.position.set(-0.44 * S, 0, -0.032 * S);
    doorOff.add(rearDoor, rearHandle);

    // Rear cooling louver slats on left (-X) rear shoulder
    const ventGeo = makeRoundedBox(0.36 * S, 0.026 * S, 0.042 * S, 0.006 * S, 1, 2.5);
    for (let v = 0; v < 5; v++) {
        const slat = makeMesh(`mri_rear_vent_${v + 1}`, ventGeo, matBase);
        slat.position.set(-0.62 * S, L.plinthH + 0.24 * S + v * 0.075 * S, rearFaceZ - 0.016 * S);
        slat.rotation.x = 0.28;
        animGroup.add(slat);
    }
    ventGeo.dispose();

    const warningPlate = makeMesh('mri_rear_warning_plate', makeRoundedBox(0.30 * S, 0.30 * S, 0.022 * S, 0.006 * S, 1, 2.5), matBase);
    warningPlate.position.set(-0.62 * S, L.boreCenterY + 0.22 * S, rearFaceZ - 0.010 * S);
    animGroup.add(warningPlate);
    mountSurfaceDecal('mri_rear_warning_decal', warningPlate, matWarningDecal, [0.27 * S, 0.27 * S], {
        face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // --- 5. Stationary Patient Table Pedestal & Prismatic Sliding Patient Cradle ---
    const pedBase = makeMesh('mri_table_pedestal_base', makeRoundedBox(L.pedW + 0.14 * S, 0.09 * S, L.pedD + 0.12 * S, 0.022 * S, 2, smoothVal), matBase);
    pedBase.position.set(0, 0.045 * S, L.pedZ);
    const pedCol = markNamedPart(makeMesh('mri_table_pedestal_col', bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH - 0.08 * S, L.pedD, 0.045 * S, 2, smoothVal, 0.90)), matShell));
    pedCol.position.set(0, 0.08 * S + (L.pedH - 0.08 * S) * 0.5, L.pedZ);
    const railBed = markNamedPart(makeMesh('mri_table_rail_bed', makeRecessedPanel(L.pedW + 0.04 * S, 0.075 * S, L.pedD + 0.28 * S, 0.036 * S, 0.042 * S, 0.008 * S, { upAxis: '+y' }), matSteel));
    railBed.position.set(0, L.tableY - 0.052 * S, L.pedZ - 0.04 * S);
    animGroup.add(pedBase, pedCol, railBed);

    // Prismatic slide joint: slides -Z into the MRI bore when openAmount goes 0 -> 1
    const tablePivot = markNamedPart(mountPivotAtLocal('drawer_table_pivot', animGroup, [0, L.tableY, L.tableHomeZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.tableStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const tableOff = makeOffsetGroup(tablePivot, 'table_slide_offset', { rot: [0, 0, 0], pos: [0, 0, -openAmount * L.tableStroke] });

    const cradle = markNamedPart(makeMesh('mri_patient_cradle', bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleLen, 0.016 * S, 2, smoothVal)), matShell));
    cradle.position.set(0, 0, 0);
    tableOff.add(cradle);

    const railGeo = makeRoundedBox(0.024 * S, 0.028 * S, L.cradleLen * 0.92, 0.008 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const rail = makeMesh(`mri_cradle_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matSteel);
        rail.position.set(sgn * (L.cradleW * 0.5 - 0.018 * S), L.cradleH * 0.5 + 0.008 * S, 0);
        tableOff.add(rail);
    }
    railGeo.dispose();

    const mattress = markNamedPart(makeMesh('mri_mattress_pad', makeRoundedBox(L.cradleW - 0.06 * S, 0.042 * S, L.cradleLen - 0.12 * S, 0.018 * S, 2, 2.2), matPad));
    mattress.position.set(0, L.cradleH * 0.5 + 0.018 * S, 0.02 * S);
    const pillow = makeMesh('mri_head_pillow', makeRoundedBox(0.24 * S, 0.048 * S, 0.18 * S, 0.020 * S, 2, 2.2), matShell);
    pillow.position.set(0, L.cradleH * 0.5 + 0.048 * S, -L.cradleLen * 0.34);
    tableOff.add(mattress, pillow);

    // Sculpted RF Head Coil Cage on the bore-facing (-Z) end of the sliding cradle
    const coilBase = makeMesh('mri_head_coil_base', makeRoundedBox(0.28 * S, 0.032 * S, 0.28 * S, 0.010 * S, 2, 2.5), matTrim);
    coilBase.position.set(0, L.cradleH * 0.5 + 0.042 * S, -L.cradleLen * 0.35);
    tableOff.add(coilBase);

    const archPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI;
        archPts.push([Math.cos(a) * 0.125 * S, Math.sin(a) * 0.165 * S, 0]);
    }
    const coilArchGeo = makeTaperedTube(archPts, 0.016 * S, 12, 8);
    for (let c = 0; c < 2; c++) {
        const arch = makeMesh(`mri_head_coil_arch_${c + 1}`, coilArchGeo, matShell);
        arch.position.set(0, L.cradleH * 0.5 + 0.052 * S, -L.cradleLen * 0.35 + (c === 0 ? -0.08 * S : 0.08 * S));
        tableOff.add(arch);
    }
    coilArchGeo.dispose();

    const strapGeo = makeRoundedBox(L.cradleW - 0.04 * S, 0.012 * S, 0.055 * S, 0.004 * S, 1, 2.5);
    for (let st = 0; st < 2; st++) {
        const strap = makeMesh(`mri_strap_${st + 1}`, strapGeo, matBase);
        strap.position.set(0, L.cradleH * 0.5 + 0.040 * S, 0.06 * S + st * 0.34 * S);
        tableOff.add(strap);
    }
    strapGeo.dispose();

    // --- 6. Optional Top Helium Cryogen Vent Stack (Structure Knob) ---
    if (hasCryoStack) {
        const cx = 0.42 * S, cz = L.gantryZ - 0.12 * S;
        const cyBase = gantryTopY - 0.06 * S;
        const cryoBaseGeo = makeLatheProfile([[0, 0], [0.15 * S, 0], [0.15 * S, 0.05 * S], [0.115 * S, 0.09 * S], [0, 0.09 * S]], 14);
        const cryoBase = markNamedPart(makeMesh('mri_cryo_base', cryoBaseGeo, matSteel));
        cryoBase.position.set(cx, cyBase, cz);
        const cryoPipeGeo = makeLatheProfile([[0, 0], [L.rCryoPipe, 0], [L.rCryoPipe, 0.38 * S], [L.rCryoPipe * 1.18, 0.38 * S], [L.rCryoPipe * 1.18, 0.44 * S], [0, 0.44 * S]], 14);
        const cryoPipe = markNamedPart(makeMesh('mri_cryo_pipe', cryoPipeGeo, matSteel));
        cryoPipe.position.set(cx, cyBase + 0.08 * S, cz);
        const cryoCapGeo = makeLatheProfile([[0, 0], [L.rCryoPipe * 1.25, 0], [L.rCryoPipe * 1.10, 0.06 * S], [0, 0.075 * S]], 14);
        const cryoCap = makeMesh('mri_cryo_cap', cryoCapGeo, matBase);
        cryoCap.position.set(cx, cyBase + 0.51 * S, cz);
        animGroup.add(cryoBase, cryoPipe, cryoCap);

        const gaugeBodyGeo = makeLatheProfile([[0, -0.025 * S], [L.rGauge, -0.025 * S], [L.rGauge, 0.025 * S], [0, 0.025 * S]], 16);
        gaugeBodyGeo.rotateX(Math.PI * 0.5);
        const gaugeBody = markNamedPart(makeMesh('mri_cryo_gauge_body', gaugeBodyGeo, matSteel));
        gaugeBody.position.set(cx, cyBase + 0.26 * S, cz + L.rCryoPipe + 0.02 * S);
        animGroup.add(gaugeBody);
        mountSurfaceDecal('mri_cryo_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }

    // --- 7. Optional Articulated Side Diagnostic Monitor Arm (Structure Knob) ---
    if (hasMonitorArm) {
        const armPivot = markNamedPart(mountPivotAtLocal('monitor_arm_pivot', animGroup, [-halfGW - 0.01 * S, L.boreCenterY + 0.14 * S, L.gantryZ + 0.26 * S], {
            role: 'monitor_arm', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-45, 55] }
        }));
        const armOff = makeOffsetGroup(armPivot, 'monitor_arm_offset', { rot: [0, 0.22, 0] });
        const monBracket = makeMesh('mri_mon_bracket', makeRoundedBox(0.06 * S, 0.14 * S, 0.10 * S, 0.012 * S, 1, 2.5), matSteel);
        monBracket.position.set(-0.02 * S, 0, 0);
        armOff.add(monBracket);

        makeStrutBetween('mri_mon_arm_1', [-0.02 * S, 0, 0], [-0.26 * S, 0.06 * S, 0.22 * S], 0.020 * S, matSteel, { parent: armOff, embed: 0.015 * S });
        makeStrutBetween('mri_mon_arm_2', [-0.26 * S, 0.06 * S, 0.22 * S], [-0.22 * S, 0.10 * S, 0.42 * S], 0.018 * S, matBase, { parent: armOff, embed: 0.015 * S });

        const monHousing = markNamedPart(makeMesh('mri_mon_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.30 * S, 0.036 * S, 0.012 * S, 2, 2.5)), matBase));
        monHousing.position.set(-0.22 * S, 0.12 * S, 0.44 * S);
        monHousing.rotation.y = 0.18;
        armOff.add(monHousing);

        mountSurfaceDecal('mri_mon_screen', monHousing, matMonitorDecal, [0.41 * S, 0.25 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: armOff
        });
        const monGlass = makeMesh('mri_mon_glass', makeRoundedBox(0.42 * S, 0.26 * S, 0.008 * S, 0.004 * S, 1, 2.5), matGlass, false);
        monGlass.position.set(-0.22 * S, 0.12 * S, 0.465 * S);
        monGlass.rotation.y = 0.18;
        armOff.add(monGlass);
    }

    // --- 8. Standard Sockets & Analytical Colliders ---
    addSocket('tabletop_center', tableOff, [0, L.cradleTopLocalY, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', animGroup, [0, L.boreCenterY, L.gantryZ], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('monitor_slot', animGroup, [-halfGW - 0.04 * S, L.boreCenterY + 0.14 * S, L.gantryZ + 0.26 * S], [0, -Math.PI * 0.5, 0], { accepts: ['prop_small'] });

    addAutoCollider([plinth, gantryHousing], { name: 'col_mri_gantry', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([pedBase, pedCol, railBed], { name: 'col_mri_pedestal', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([cradle, mattress], { name: 'col_mri_table', type: 'box', parentNode: tableOff, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}