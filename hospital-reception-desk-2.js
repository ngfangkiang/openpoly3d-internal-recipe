// Asset: hospital_reception_desk | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Clinical Lab Pro reception counter with ADA drop wing, slat fascia, sliding drawers, outward rear cabinet & triage workstation.
export const meta = {
    id: 'hospital_reception_desk',
    name: 'Hospital Reception Desk',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'reception_counter', 'openable_drawer', 'surface_placement'],
    sceneTags: ['hospital', 'clinic', 'reception', 'desk', 'counter', 'medical', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_teal', options: ['clinical_teal', 'warm_pediatric', 'emergency_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.20, min: 1.70, max: 2.60, step: 0.15 },
        hasPrivacyScreen: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Teal Reception', values: { colorway: 'clinical_teal', accentColor: '', widthSpan: 2.20, hasPrivacyScreen: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Desk', values: { colorway: 'warm_pediatric', accentColor: '', widthSpan: 1.70, hasPrivacyScreen: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Grand Lobby Open Desk', values: { colorway: 'emergency_slate', accentColor: '', widthSpan: 2.60, hasPrivacyScreen: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Triage Shift', values: { colorway: 'clinical_teal', accentColor: '#00E5FF', widthSpan: 2.20, hasPrivacyScreen: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Air Pediatric Counter', values: { colorway: 'warm_pediatric', accentColor: '#FF9E2C', widthSpan: 2.35, hasPrivacyScreen: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_waiting_bench', 'medical_crash_cart', 'clinic_examination_bed', 'hospital_triage_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_teal', 'warm_pediatric', 'emergency_slate'], 'clinical_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.70, 2.60, 2.20);
    const hasPrivacyScreen = options.hasPrivacyScreen !== undefined ? Boolean(options.hasPrivacyScreen) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasPrivacyScreen, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_teal: { shell: '#EEF4F7', counter: '#FAFCFE', wood: '#B98C5E', accent: '#1F8A8C', steel: '#B8C4D0', dark: '#36414D', glow: '#00E5FF', cross: '#D93848' },
        warm_pediatric: { shell: '#FBF6EE', counter: '#FFFDF8', wood: '#C89B6B', accent: '#3B8C5A', steel: '#C2CCD4', dark: '#464C54', glow: '#FF9E2C', cross: '#E04852' },
        emergency_slate: { shell: '#DFE6EC', counter: '#F2F6FA', wood: '#8B6544', accent: '#2F6FD6', steel: '#A8B6C4', dark: '#28303A', glow: '#00E5FF', cross: '#C93B4B' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const adaW = Math.min(0.62 * S, deskW * 0.30);
    const upperW = deskW - adaW;

    const L = strictLayout({
        S,
        deskW,
        deskD: 0.88 * S,
        deskH: 0.76 * S,
        counterH: 1.10 * S,
        kickH: 0.11 * S,
        kickInset: 0.055 * S,
        topThick: 0.048 * S,
        counterD: 0.34 * S,
        frontWallT: 0.09 * S,
        adaW,
        upperW,
        upperCenterX: adaW * 0.5,
        adaCenterX: -deskW * 0.5 + adaW * 0.5,
        pedW: 0.44 * S,
        pedD: 0.52 * S,
        drawerH: 0.19 * S,
        drawerD: 0.44 * S,
        drawerStroke: 0.30 * S,
        cabW: 0.42 * S,
        cabH: 0.54 * S,
        cabD: 0.48 * S,
        screenH: 0.44 * S,
        screenGap: 0.11 * S,
        smooth: roleProfile.smoothness || 2.55,
        hasPrivacyScreen
    });

    const matShell = makeMat('mat_desk_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, clearcoat: 0.12, clearcoatRoughness: 0.35
    });
    const matCounter = makeMat('mat_desk_counter', 'secondary_trim', {
        color: pal.counter, roughness: 0.28, metalness: 0.06, clearcoat: 0.22, clearcoatRoughness: 0.25
    });
    const matWood = makeMat('mat_desk_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
    });
    const matAccent = makeMat('mat_desk_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.52, metalness: 0.04
    });
    const matSteel = makeMat('mat_desk_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDark = makeMat('mat_desk_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.64, metalness: 0.08, microTexture: true, microKind: 'rubber'
    });
    const matCross = makeMat('mat_desk_cross', 'cloth_accent', {
        color: pal.cross, roughness: 0.32, metalness: 0.06
    });
    const matGlass = makeMat('mat_desk_glass', 'glass_clear', {
        color: '#C8ECFA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_reception_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#182430';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        const cx = 86, cy = h * 0.5;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(cx, cy, 46, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.cross;
        ctx.fillRect(cx - 12, cy - 30, 24, 60);
        ctx.fillRect(cx - 30, cy - 12, 60, 24);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RECEPTION', 154, h * 0.40, w - 180);
        ctx.fillStyle = '#9FD8E4';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('CHECK-IN · TRIAGE · OPD', 156, h * 0.68, w - 180);
    }, {
        width: 512, height: 192, roughness: 0.32, metalness: 0.06, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.55 : 0.08,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.55
    });

    const matScreenDecal = makeCanvasDecal('mat_triage_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0F1B26';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('HOSPITAL TRIAGE SYSTEM · LIVE QUEUE', 18, 24, w - 36);
        const rows = [
            { id: 'A-104', dept: 'CARDIOLOGY', stat: 'READY', col: '#2ED573' },
            { id: 'B-209', dept: 'PEDIATRICS', stat: 'WAIT 4m', col: '#FFA502' },
            { id: 'E-018', dept: 'TRIAGE BAY 2', stat: 'PRIORITY', col: '#FF4757' },
            { id: 'A-105', dept: 'RADIOLOGY', stat: 'CHECK-IN', col: '#1E90FF' }
        ];
        rows.forEach((r, idx) => {
            const ry = 66 + idx * 54;
            ctx.fillStyle = '#182A3A';
            ctx.fillRect(16, ry, w - 32, 44);
            ctx.fillStyle = '#E8F4FA';
            ctx.font = 'bold 20px monospace';
            ctx.fillText(r.id, 28, ry + 23, 86);
            ctx.font = '18px sans-serif';
            ctx.fillText(r.dept, 126, ry + 23, 210);
            ctx.fillStyle = r.col;
            ctx.fillRect(w - 144, ry + 8, 114, 28);
            ctx.fillStyle = '#0D151E';
            ctx.font = 'bold 16px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(r.stat, w - 87, ry + 23, 104);
            ctx.textAlign = 'left';
        });
    }, {
        width: 512, height: 300, roughness: 0.16, metalness: 0.08, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_shell) matByName.mat_desk_shell.color.set(p.shell);
        if (matByName.mat_desk_counter) matByName.mat_desk_counter.color.set(p.counter);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_accent) matByName.mat_desk_accent.color.set(p.accent);
        if (matByName.mat_desk_steel) matByName.mat_desk_steel.color.set(p.steel);
        if (matByName.mat_desk_dark) matByName.mat_desk_dark.color.set(p.dark);
        if (matByName.mat_desk_cross) matByName.mat_desk_cross.color.set(p.cross);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.30);
            setNightEmissive(matByName.mat_desk_glow, g, 1.55);
        }
    });

    // 1. Primary Structure: Recessed Steel Kickplate Plinth + Front Fascia + ADA Wing
    const kickPlinth = markNamedPart(makeMesh(
        'desk_kickplate_plinth',
        makeRoundedBox(L.deskW - L.kickInset * 2, L.kickH, L.deskD - L.kickInset * 2, 0.012 * S, 2, L.smooth),
        matSteel
    ));
    kickPlinth.position.set(0, L.kickH * 0.5, 0);
    animGroup.add(kickPlinth);

    const toeGlowStrip = makeMesh(
        'desk_toe_led_strip',
        makeRoundedBox(L.deskW - L.kickInset * 2.8, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5),
        matGlow, false
    );
    toeGlowStrip.position.set(0, L.kickH - 0.014 * S, L.deskD * 0.5 - L.kickInset + 0.005 * S);
    animGroup.add(toeGlowStrip);

    const lowerBodyH = L.deskH - L.kickH - L.topThick;
    const frontWallZ = L.deskD * 0.5 - L.frontWallT * 0.5;
    const mainFrontH = L.counterH - L.kickH - L.topThick;

    const frontWallUpper = markNamedPart(makeMesh(
        'desk_front_fascia_main',
        bakeConvexEdgeHighlight(makeRoundedBox(L.upperW, mainFrontH, L.frontWallT, 0.018 * S, 2, L.smooth)),
        matShell
    ));
    frontWallUpper.position.set(L.upperCenterX, L.kickH + mainFrontH * 0.5, frontWallZ);
    animGroup.add(frontWallUpper);

    const frontWallAda = markNamedPart(makeMesh(
        'desk_front_fascia_ada',
        bakeConvexEdgeHighlight(makeRoundedBox(L.adaW + 0.02 * S, lowerBodyH, L.frontWallT - 0.008 * S, 0.016 * S, 2, L.smooth)),
        matShell
    ));
    frontWallAda.position.set(L.adaCenterX + 0.008 * S, L.kickH + lowerBodyH * 0.5, frontWallZ - 0.004 * S);
    animGroup.add(frontWallAda);

    // Recessed Acoustic Wood Slat Wainscoting on Front Fascia
    const slatBayW = L.upperW - 0.18 * S;
    const slatBayH = mainFrontH * 0.52;
    const slatBayY = L.kickH + slatBayH * 0.5 + 0.05 * S;
    const slatFrame = markNamedPart(makeMesh(
        'desk_front_slat_bay',
        makeRecessedPanel(slatBayW, slatBayH, 0.036 * S, 0.028 * S, 0.022 * S, 0.006 * S, { upAxis: '+z' }),
        matAccent
    ));
    slatFrame.position.set(L.upperCenterX, slatBayY, L.deskD * 0.5 + 0.008 * S);
    animGroup.add(slatFrame);

    const slatCount = Math.max(8, Math.round(slatBayW / (0.085 * S)));
    const slatSpan = slatBayW - 0.09 * S;
    const slatGeo = makeRoundedBox(0.026 * S, slatBayH - 0.065 * S, 0.018 * S, 0.005 * S, 1, 2.5);
    for (let i = 0; i < slatCount; i++) {
        const t = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
        const slat = makeMesh(`desk_front_slat_${i + 1}`, slatGeo, matWood);
        slat.position.set(L.upperCenterX + t * slatSpan, slatBayY, L.deskD * 0.5 + 0.012 * S);
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Front Hospital Reception Plaque mounted strictly in front of upper fascia
    const plaqueW = Math.min(0.74 * S, L.upperW * 0.56);
    const plaqueH = 0.25 * S;
    const plaqueFrame = markNamedPart(makeMesh(
        'desk_front_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.024 * S, 0.008 * S, 2, 2.5)),
        matSteel
    ));
    const plaqueY = L.kickH + mainFrontH - plaqueH * 0.5 - 0.065 * S;
    mountOnBounds(plaqueFrame, frontWallUpper, '+z', -0.002 * S, [0, plaqueY - frontWallUpper.position.y, 0], animGroup);
    mountSurfaceDecal('desk_reception_sign_decal', plaqueFrame, matSignDecal, [plaqueW - 0.024 * S, plaqueH - 0.024 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: false
    });

    // ADA Front Accent Band
    const adaBand = makeMesh(
        'desk_ada_accent_band',
        makeRoundedBox(L.adaW - 0.08 * S, 0.14 * S, 0.016 * S, 0.005 * S, 1, 2.5),
        matAccent
    );
    adaBand.position.set(L.adaCenterX, L.kickH + lowerBodyH * 0.52, L.deskD * 0.5 - 0.002 * S);
    animGroup.add(adaBand);

    // Side End-Cheek Panels (+X tall cheek, -X stepped ADA cheek)
    const sideCheekL = markNamedPart(makeMesh(
        'desk_side_cheek_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, mainFrontH, L.deskD - 0.04 * S, 0.016 * S, 2, L.smooth)),
        matShell
    ));
    sideCheekL.position.set(L.deskW * 0.5 - 0.034 * S, L.kickH + mainFrontH * 0.5, -0.01 * S);
    animGroup.add(sideCheekL);

    const sideCheekR = markNamedPart(makeMesh(
        'desk_side_cheek_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, lowerBodyH, L.deskD - 0.04 * S, 0.016 * S, 2, L.smooth)),
        matShell
    ));
    sideCheekR.position.set(-L.deskW * 0.5 + 0.034 * S, L.kickH + lowerBodyH * 0.5, -0.01 * S);
    animGroup.add(sideCheekR);

    // 2. Worktops: Ergonomic Staff Desk (0.76m) & Upper Transaction Counter (1.10m)
    const staffDeskTop = markNamedPart(makeMesh(
        'desk_staff_tabletop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW - 0.02 * S, L.topThick, L.deskD - 0.06 * S, 0.016 * S, 2, L.smooth)),
        matCounter
    ));
    staffDeskTop.position.set(0, L.deskH - L.topThick * 0.5, -0.02 * S);
    animGroup.add(staffDeskTop);

    const upperCounterZ = L.deskD * 0.5 - L.counterD * 0.5 + 0.035 * S;
    const upperCounterTop = markNamedPart(makeMesh(
        'desk_transaction_counter',
        bakeConvexEdgeHighlight(makeRoundedBox(L.upperW + 0.03 * S, L.topThick, L.counterD, 0.016 * S, 2, L.smooth)),
        matCounter
    ));
    upperCounterTop.position.set(L.upperCenterX, L.counterH - L.topThick * 0.5, upperCounterZ);
    animGroup.add(upperCounterTop);

    const underCounterLed = makeMesh(
        'desk_counter_cove_led',
        makeRoundedBox(L.upperW - 0.08 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5),
        matGlow, false
    );
    underCounterLed.position.set(L.upperCenterX, L.counterH - L.topThick - 0.008 * S, L.deskD * 0.5 + 0.012 * S);
    animGroup.add(underCounterLed);

    // Step divider wall between upper counter and ADA drop-down wing
    const stepDividerH = L.counterH - L.deskH;
    const stepDivider = makeMesh(
        'desk_ada_step_divider',
        makeRoundedBox(0.056 * S, stepDividerH, L.counterD - 0.04 * S, 0.012 * S, 2, L.smooth),
        matShell
    );
    stepDivider.position.set(L.upperCenterX - L.upperW * 0.5 + 0.028 * S, L.deskH + stepDividerH * 0.5 - 0.006 * S, upperCounterZ - 0.015 * S);
    animGroup.add(stepDivider);

    // 3. Rear Staff Pedestals, Sliding File Drawers (+X), Recessed Supply Cabinet (-X) & Cable Tray
    const rearPedZ = -L.deskD * 0.5 + L.pedD * 0.5 + 0.03 * S;
    const pedLPosX = L.deskW * 0.5 - 0.068 * S - L.pedW * 0.5 - 0.012 * S;
    const pedRPosX = -L.deskW * 0.5 + 0.068 * S + L.cabW * 0.5 + 0.012 * S;

    // Left Rear Pedestal Housing (+X) with two recessed drawer slots
    const pedLCarcass = markNamedPart(makeMesh(
        'desk_drawer_pedestal_l',
        makeRoundedBox(L.pedW + 0.03 * S, lowerBodyH, L.pedD, 0.012 * S, 2, L.smooth),
        matShell
    ));
    pedLCarcass.position.set(pedLPosX, L.kickH + lowerBodyH * 0.5, rearPedZ + 0.04 * S);
    animGroup.add(pedLCarcass);

    const drawerRearFaceZ = -L.deskD * 0.5 + 0.05 * S;
    const drawerTopY = L.deskH - L.topThick - L.drawerH * 0.5 - 0.055 * S;
    const drawerBotY = drawerTopY - L.drawerH - 0.035 * S;

    const drawerTopPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [pedLPosX, drawerTopY, drawerRearFaceZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const drawerTopOff = makeOffsetGroup(drawerTopPivot, 'drawer_top_offset', { pos: [0, 0, -openAmount * L.drawerStroke] });
    const drawerTopBox = markNamedPart(makeMesh(
        'desk_drawer_top_box',
        makeRecessedPanel(L.pedW - 0.03 * S, L.drawerH - 0.02 * S, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerTopBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerTopFront = makeMesh(
        'desk_drawer_top_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.008 * S, L.drawerH, 0.024 * S, 0.007 * S, 2, 2.5)),
        matShell
    );
    drawerTopFront.position.set(0, 0, -0.008 * S);
    const drawerTopPull = makeMesh(
        'desk_drawer_top_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matSteel
    );
    drawerTopPull.position.set(0, 0.022 * S, -0.028 * S);
    drawerTopOff.add(drawerTopBox, drawerTopFront, drawerTopPull);

    const drawerBotPivot = markNamedPart(mountPivotAtLocal('drawer_bot_pivot', animGroup, [pedLPosX, drawerBotY, drawerRearFaceZ], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount * 0.45
    }));
    const drawerBotOff = makeOffsetGroup(drawerBotPivot, 'drawer_bot_offset', { pos: [0, 0, -openAmount * 0.45 * L.drawerStroke] });
    const drawerBotBox = markNamedPart(makeMesh(
        'desk_drawer_bot_box',
        makeRecessedPanel(L.pedW - 0.03 * S, L.drawerH - 0.02 * S, L.drawerD, 0.018 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }),
        matWood
    ));
    drawerBotBox.position.set(0, 0, L.drawerD * 0.5);
    const drawerBotFront = makeMesh(
        'desk_drawer_bot_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.008 * S, L.drawerH, 0.024 * S, 0.007 * S, 2, 2.5)),
        matShell
    );
    drawerBotFront.position.set(0, 0, -0.008 * S);
    const drawerBotPull = makeMesh(
        'desk_drawer_bot_pull',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5)),
        matSteel
    );
    drawerBotPull.position.set(0, 0.022 * S, -0.028 * S);
    drawerBotOff.add(drawerBotBox, drawerBotFront, drawerBotPull);

    // Right Rear Recessed Supply Cabinet (-X) + Outward-Swinging Door (-Z)
    const cabCarcass = markNamedPart(makeMesh(
        'desk_supply_cabinet_r',
        makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.026 * S, L.cabD - 0.04 * S, 0.008 * S, { upAxis: '-z' }),
        matShell
    ));
    cabCarcass.position.set(pedRPosX, L.kickH + L.cabH * 0.5 + 0.02 * S, rearPedZ);
    animGroup.add(cabCarcass);

    const cabInnerShelf = makeMesh(
        'desk_cabinet_inner_shelf',
        makeRoundedBox(L.cabW - 0.06 * S, 0.018 * S, L.cabD - 0.09 * S, 0.004 * S, 1, 2.5),
        matWood
    );
    cabInnerShelf.position.set(pedRPosX, L.kickH + L.cabH * 0.52 + 0.02 * S, rearPedZ + 0.02 * S);
    animGroup.add(cabInnerShelf);

    const doorHingeX = pedRPosX - L.cabW * 0.5 + 0.014 * S;
    const doorHingeZ = rearPedZ - L.cabD * 0.5 - 0.006 * S;
    const doorCenterY = L.kickH + L.cabH * 0.5 + 0.02 * S;
    const doorOpenRad = openAmount * (95 * Math.PI / 180);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [doorHingeX, doorCenterY, doorHingeZ], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const doorROff = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, doorOpenRad, 0] });
    const doorW = L.cabW - 0.022 * S;
    const doorPanel = markNamedPart(makeMesh(
        'desk_cabinet_door_r',
        bakeConvexEdgeHighlight(makeRoundedBox(doorW, L.cabH - 0.024 * S, 0.022 * S, 0.006 * S, 2, 2.5)),
        matShell
    ));
    doorPanel.position.set(doorW * 0.5, 0, -0.011 * S);
    const doorHandle = makeMesh(
        'desk_cabinet_handle_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.13 * S, 0.024 * S, 0.005 * S, 1, 2.5)),
        matSteel
    );
    doorHandle.position.set(doorW - 0.042 * S, 0.06 * S, -0.028 * S);
    doorROff.add(doorPanel, doorHandle);

    // Center Knee-Space Rear Cable Management Tray & Footrest Stretcher Bar
    const kneeSpanW = Math.max(0.50 * S, (pedLPosX - L.pedW * 0.5) - (pedRPosX + L.cabW * 0.5) - 0.06 * S);
    const kneeCenterX = ((pedLPosX - L.pedW * 0.5) + (pedRPosX + L.cabW * 0.5)) * 0.5;

    const cableTray = markNamedPart(makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(kneeSpanW * 0.84, 0.085 * S, 0.11 * S, 0.012 * S, 0.068 * S, 0.004 * S, { upAxis: '+y' }),
        matDark
    ));
    cableTray.position.set(kneeCenterX, L.deskH - L.topThick - 0.065 * S, L.deskD * 0.5 - L.frontWallT - 0.10 * S);
    animGroup.add(cableTray);

    makeStrutBetween(
        'desk_footrest_bar',
        [pedRPosX + L.cabW * 0.5 - 0.02 * S, L.kickH + 0.06 * S, rearPedZ + 0.08 * S],
        [pedLPosX - L.pedW * 0.5 + 0.02 * S, L.kickH + 0.06 * S, rearPedZ + 0.08 * S],
        0.016 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
    );

    // 4. Optional Tempered Glass Privacy / Sneeze Guard Screen (Structure Knob)
    const screenGroup = makeGroup('desk_privacy_screen_group');
    if (L.hasPrivacyScreen) {
        const scrW = L.upperW - 0.08 * S;
        const scrZ = upperCounterZ - 0.04 * S;
        const scrBotY = L.counterH + L.screenGap;
        const scrCenterY = scrBotY + L.screenH * 0.5;

        const glassPanel = markNamedPart(makeMesh(
            'desk_privacy_glass',
            makeRoundedBox(scrW, L.screenH, 0.014 * S, 0.005 * S, 1, 2.5),
            matGlass, false
        ));
        glassPanel.position.set(L.upperCenterX, scrCenterY, scrZ);
        screenGroup.add(glassPanel);

        const topRail = makeMesh(
            'desk_privacy_top_rail',
            bakeConvexEdgeHighlight(makeRoundedBox(scrW + 0.02 * S, 0.024 * S, 0.026 * S, 0.007 * S, 1, 2.5)),
            matSteel
        );
        topRail.position.set(L.upperCenterX, scrBotY + L.screenH + 0.008 * S, scrZ);
        screenGroup.add(topRail);

        const postGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.028 * S, 0.018 * S],
            [0.014 * S, 0.022 * S], [0.014 * S, L.screenGap + L.screenH + 0.012 * S],
            [0, L.screenGap + L.screenH + 0.012 * S]
        ], 10);
        const postPositions = [-scrW * 0.46, 0, scrW * 0.46];
        postPositions.forEach((px, idx) => {
            const post = makeMesh(`desk_screen_stanchion_${idx + 1}`, postGeo, matSteel);
            post.position.set(L.upperCenterX + px, L.counterH - 0.004 * S, scrZ);
            screenGroup.add(post);
        });
        postGeo.dispose();
        animGroup.add(screenGroup);
    }

    // 5. Clinical Workstation Props on Staff Desk (0.76m) & Transaction Counter (1.10m)
    const monX = L.upperCenterX - 0.08 * S;
    const monZ = upperCounterZ - L.counterD * 0.5 - 0.14 * S;

    const monBase = makeMesh('triage_monitor_base', makeRoundedBox(0.20 * S, 0.016 * S, 0.16 * S, 0.006 * S, 1, 2.5), matDark);
    monBase.position.set(monX, L.deskH + 0.008 * S, monZ);
    animGroup.add(monBase);

    makeStrutBetween('triage_monitor_neck', [monX, L.deskH + 0.012 * S, monZ + 0.03 * S], [monX, L.deskH + 0.25 * S, monZ + 0.01 * S], 0.018 * S, matSteel, { parent: animGroup });

    const monW = 0.50 * S, monH = 0.30 * S;
    const monBody = markNamedPart(makeMesh(
        'triage_monitor_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(monW, monH, 0.032 * S, 0.010 * S, 2, 2.5)),
        matDark
    ));
    monBody.position.set(monX, L.deskH + 0.27 * S, monZ - 0.01 * S);
    monBody.rotation.set(-0.08, 0.10, 0);
    animGroup.add(monBody);
    mountSurfaceDecal('triage_monitor_screen_decal', monBody, matScreenDecal, [monW - 0.032 * S, monH - 0.032 * S], {
        face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: false
    });

    const keyboard = makeMesh('triage_keyboard', makeRoundedBox(0.36 * S, 0.018 * S, 0.13 * S, 0.006 * S, 1, 2.5), matDark);
    keyboard.position.set(monX, L.deskH + 0.009 * S, monZ - 0.20 * S);
    keyboard.rotation.y = 0.04;
    const mouse = makeMesh('triage_mouse', makeRoundedBox(0.062 * S, 0.028 * S, 0.098 * S, 0.014 * S, 2, 2.2), matShell);
    mouse.position.set(monX + 0.25 * S, L.deskH + 0.014 * S, monZ - 0.20 * S);
    mouse.rotation.y = -0.08;
    animGroup.add(keyboard, mouse);

    // Reception Desk Phone (Right side of staff desk)
    const phoneX = pedLPosX - 0.04 * S;
    const phoneZ = monZ - 0.08 * S;
    const phoneBase = markNamedPart(makeMesh('reception_phone_base', makeRoundedBox(0.17 * S, 0.048 * S, 0.19 * S, 0.012 * S, 2, 2.4), matDark));
    phoneBase.position.set(phoneX, L.deskH + 0.024 * S, phoneZ);
    phoneBase.rotation.y = -0.22;
    const phoneHandset = makeMesh('reception_phone_handset', makeRoundedBox(0.048 * S, 0.036 * S, 0.20 * S, 0.014 * S, 2, 2.3), matShell);
    phoneHandset.position.set(phoneX - 0.045 * S, L.deskH + 0.062 * S, phoneZ);
    phoneHandset.rotation.y = -0.22;
    animGroup.add(phoneBase, phoneHandset);

    // Medical Chart Binders on Staff Side
    const binderColors = [matAccent, matCross, matDark];
    for (let i = 0; i < 3; i++) {
        const binder = makeMesh(`medical_chart_binder_${i + 1}`, makeRoundedBox(0.036 * S, 0.26 * S, 0.22 * S, 0.006 * S, 1, 2.5), binderColors[i]);
        binder.position.set(L.deskW * 0.5 - 0.12 * S - i * 0.042 * S, L.deskH + 0.13 * S, rearPedZ + 0.08 * S);
        binder.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(binder);
    }

    // Patient Counter Props: Hand Sanitizer Pump Dispenser + Call Bell + Clipboard on ADA Wing
    const sanX = L.upperCenterX + L.upperW * 0.34;
    const sanZ = upperCounterZ;
    const sanBottleGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.042 * S, 0.02 * S],
        [0.042 * S, 0.12 * S], [0.018 * S, 0.15 * S], [0.018 * S, 0.18 * S], [0, 0.18 * S]
    ], 12);
    const sanBottle = markNamedPart(makeMesh('counter_sanitizer_bottle', sanBottleGeo, matGlass, false));
    sanBottle.position.set(sanX, L.counterH - 0.002 * S, sanZ);
    sanBottleGeo.dispose();
    const sanLiquid = makeMesh('counter_sanitizer_gel', makeRoundedBox(0.064 * S, 0.095 * S, 0.064 * S, 0.022 * S, 1, 2.2), matAccent);
    sanLiquid.position.set(sanX, L.counterH + 0.055 * S, sanZ);
    const sanNozzle = makeMesh('counter_sanitizer_pump', makeRoundedBox(0.024 * S, 0.018 * S, 0.058 * S, 0.005 * S, 1, 2.5), matShell);
    sanNozzle.position.set(sanX, L.counterH + 0.182 * S, sanZ + 0.018 * S);
    animGroup.add(sanBottle, sanLiquid, sanNozzle);

    const bellX = L.upperCenterX - L.upperW * 0.30;
    const bellGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.044 * S, 0.014 * S],
        [0.038 * S, 0.042 * S], [0.012 * S, 0.056 * S], [0.012 * S, 0.066 * S], [0, 0.066 * S]
    ], 12);
    const callBell = makeMesh('counter_call_bell', bellGeo, matSteel);
    callBell.position.set(bellX, L.counterH - 0.002 * S, upperCounterZ + 0.02 * S);
    bellGeo.dispose();
    animGroup.add(callBell);

    // Patient Check-In Clipboard on ADA Drop-Down Surface
    const clipBoard = makeMesh('ada_checkin_clipboard', makeRoundedBox(0.22 * S, 0.012 * S, 0.30 * S, 0.004 * S, 1, 2.5), matWood);
    clipBoard.position.set(L.adaCenterX, L.deskH + 0.006 * S, 0.14 * S);
    clipBoard.rotation.y = 0.16;
    const clipPaper = makeMesh('ada_checkin_form', makeRoundedBox(0.19 * S, 0.008 * S, 0.25 * S, 0.002 * S, 1, 2.5), matCounter);
    clipPaper.position.set(L.adaCenterX, L.deskH + 0.014 * S, 0.145 * S);
    clipPaper.rotation.y = 0.16;
    const clipClamp = makeMesh('ada_checkin_clip', makeRoundedBox(0.075 * S, 0.016 * S, 0.028 * S, 0.004 * S, 1, 2.5), matSteel);
    clipClamp.position.set(L.adaCenterX - 0.02 * S, L.deskH + 0.020 * S, 0.02 * S);
    clipClamp.rotation.y = 0.16;
    animGroup.add(clipBoard, clipPaper, clipClamp);

    // 6. Standard Sockets & Low-Poly Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, -0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.upperCenterX, L.counterH, upperCounterZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('seat_point', animGroup, [kneeCenterX, 0.45 * S, -L.deskD * 0.5 - 0.36 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('interior_socket', drawerTopOff, [0, -0.015 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([kickPlinth, frontWallUpper, frontWallAda, staffDeskTop], { name: 'col_desk_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(upperCounterTop, { name: 'col_counter_top', type: 'box', parentNode: animGroup, layer: 'prop' });
    if (L.hasPrivacyScreen) {
        addAutoCollider(screenGroup, { name: 'col_privacy_screen', type: 'box', parentNode: animGroup, layer: 'prop' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}