// Asset: nurse_station_desk | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Dual-tier clinical nurse station with recessed front wainscoting, sliding chart drawers, outward-swinging med cabinet, and dual EHR monitors.
export const meta = {
    id: 'nurse_station_desk',
    name: 'Nurse Station Desk',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'medical_reception', 'surface_placement'],
    sceneTags: ['nurse', 'hospital', 'clinic', 'medical', 'desk', 'reception', 'workstation', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_mint', options: ['clinical_mint', 'pediatric_warm', 'icu_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.00, min: 1.60, max: 2.40, step: 0.20 },
        hasPrivacyShield: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical Mint Station', values: { colorway: 'clinical_mint', accentColor: '', widthSpan: 2.00, hasPrivacyShield: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Triage Desk', values: { colorway: 'pediatric_warm', accentColor: '', widthSpan: 1.60, hasPrivacyShield: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Wide ICU Hub Open', values: { colorway: 'icu_cobalt', accentColor: '', widthSpan: 2.40, hasPrivacyShield: true, openAmount: 0.8, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Ward', values: { colorway: 'clinical_mint', accentColor: '#00E5FF', widthSpan: 2.00, hasPrivacyShield: true, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open Pediatric Counter', values: { colorway: 'pediatric_warm', accentColor: '#FF9E2C', widthSpan: 2.20, hasPrivacyShield: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['hospital_patient_bed', 'medical_crash_cart', 'clinic_vitals_monitor', 'hospital_waiting_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_mint', 'pediatric_warm', 'icu_cobalt'], 'clinical_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.60, 2.40, 2.00);
    const hasPrivacyShield = options.hasPrivacyShield !== undefined ? Boolean(options.hasPrivacyShield) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasPrivacyShield, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_mint: { shell: '#EEF4F7', counter: '#D9E6EC', wood: '#C8A074', accent: '#2EA89C', dark: '#36414D', steel: '#BDC8D4', glow: '#00E5FF', badge: '#E63946' },
        pediatric_warm: { shell: '#F7F3EA', counter: '#EFE5D5', wood: '#B98552', accent: '#F29F3D', dark: '#463E3A', steel: '#C2C9D1', glow: '#FF9E2C', badge: '#E05A47' },
        icu_cobalt: { shell: '#E6ECF2', counter: '#CFD9E6', wood: '#8A694A', accent: '#2F6FD6', dark: '#283240', steel: '#B4C0CE', glow: '#38BDF8', badge: '#EF4444' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_mint;
    const glowHex = resolveHex(accentColor, pal.glow);
    const sm = roleProfile.smoothness || 2.55;

    const L = strictLayout({
        S,
        deskW: widthSpan * S,
        deskD: 0.92 * S,
        deskH: 0.75 * S,
        counterH: 1.08 * S,
        plinthH: 0.11 * S,
        topThick: 0.048 * S,
        counterThick: 0.046 * S,
        counterD: 0.34 * S,
        frontWallT: 0.075 * S,
        sideWallT: 0.075 * S,
        pedestalW: Math.min(0.48 * S, widthSpan * 0.24 * S),
        pedestalD: 0.56 * S,
        drawerH: 0.17 * S,
        drawerStroke: 0.30 * S,
        trayW: Math.min(0.64 * S, widthSpan * 0.34 * S),
        trayStroke: 0.22 * S,
        shieldH: 0.36 * S,
        hasPrivacyShield: hasPrivacyShield ? 1 : 0
    });

    const innerW = L.deskW - L.sideWallT * 2;
    const frontFaceZ = L.deskD * 0.5;
    const rearFaceZ = -L.deskD * 0.5;
    const frontBulkCenterZ = frontFaceZ - L.frontWallT * 0.5;
    const bodyBaseY = L.plinthH - 0.01 * S;
    const pedH = L.deskH - L.topThick - bodyBaseY + 0.008 * S;
    const pedCenterY = bodyBaseY + pedH * 0.5;
    const pedCenterZ = frontFaceZ - L.frontWallT - L.pedestalD * 0.5 + 0.01 * S;
    const pedRearZ = pedCenterZ - L.pedestalD * 0.5;
    const pedLX = innerW * 0.5 - L.pedestalW * 0.5;
    const pedRX = -innerW * 0.5 + L.pedestalW * 0.5;

    const matShell = makeMat('mat_nurse_shell', 'primary_surface', { color: pal.shell, roughness: 0.42, metalness: 0.04, weathering: roleProfile.weatheringPreset });
    const matCounter = makeMat('mat_nurse_counter', 'secondary_trim', { color: pal.counter, roughness: 0.34, metalness: 0.05 });
    const matWood = makeMat('mat_nurse_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood' });
    const matAccent = makeMat('mat_nurse_accent', 'cloth_accent', { color: pal.accent, roughness: 0.66, metalness: 0.03 });
    const matDark = makeMat('mat_nurse_dark', 'secondary_trim', { color: pal.dark, roughness: 0.80, metalness: 0.06, microKind: 'rubber' });
    const matSteel = makeMat('mat_nurse_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matGlass = makeMat('mat_nurse_glass', 'glass_clear', {
        color: '#A7E3F5', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
    });
    const matBadge = makeMat('mat_nurse_badge', 'cloth_accent', { color: pal.badge, roughness: 0.48, metalness: 0.04 });
    const matGlow = makeMat('mat_nurse_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_nurse_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.accent;
        ctx.fillRect(0, 0, w, h * 0.16);
        ctx.fillStyle = pal.badge;
        const cx = w * 0.14, cy = h * 0.56, cr = h * 0.24;
        ctx.beginPath();
        ctx.arc(cx, cy, cr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(cx - cr * 0.55, cy - cr * 0.18, cr * 1.1, cr * 0.36);
        ctx.fillRect(cx - cr * 0.18, cy - cr * 0.55, cr * 0.36, cr * 1.1);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('NURSE STATION', w * 0.27, h * 0.46, w * 0.68);
        ctx.fillStyle = '#475569';
        ctx.font = '600 28px sans-serif';
        ctx.fillText('WARD 3B  •  TRIAGE & CARE', w * 0.27, h * 0.72, w * 0.68);
    }, { width: 512, height: 192, roughness: 0.35, metalness: 0.02, transparent: false });

    const matVitalsDecal = makeCanvasDecal('mat_nurse_vitals_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#13263A';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('EHR TELEMETRY  •  WARD 3B', 18, 30, w - 36);
        ctx.strokeStyle = '#1E3A52';
        ctx.lineWidth = 1.5;
        for (let gy = 70; gy < h; gy += 40) {
            ctx.beginPath(); ctx.moveTo(16, gy); ctx.lineTo(w * 0.66, gy); ctx.stroke();
        }
        ctx.strokeStyle = '#22C55E';
        ctx.lineWidth = 4;
        ctx.beginPath();
        const pts = [[18, 128], [76, 128], [94, 110], [110, 146], [126, 72], [142, 158], [160, 128], [228, 128], [246, 108], [262, 148], [278, 76], [294, 156], [312, 128], [336, 128]];
        pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
        ctx.stroke();
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let x = 18; x <= 336; x += 12) {
            const y = 224 + Math.sin(x * 0.08) * 20;
            if (x === 18) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.fillStyle = '#102234';
        ctx.fillRect(w * 0.69, 62, w * 0.28, 102);
        ctx.fillRect(w * 0.69, 178, w * 0.28, 102);
        ctx.fillStyle = '#4ADE80';
        ctx.font = 'bold 52px sans-serif';
        ctx.fillText('72', w * 0.72, 134, w * 0.22);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('HR BPM', w * 0.72, 86, w * 0.22);
        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 52px sans-serif';
        ctx.fillText('99', w * 0.72, 250, w * 0.22);
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('SpO2 %', w * 0.72, 202, w * 0.22);
    }, {
        width: 512, height: 320, roughness: 0.14, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.32,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
    });

    const matTriageDecal = makeCanvasDecal('mat_nurse_triage_screen', (ctx, w, h) => {
        ctx.fillStyle = '#0F1B2A';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#162C42';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('BED STATUS & CALL QUEUE', 18, 30, w - 36);
        const rows = [
            { bed: 'RM 301', status: 'STABLE', col: '#22C55E' },
            { bed: 'RM 302', status: 'ROUNDS', col: '#38BDF8' },
            { bed: 'RM 303', status: 'CALL', col: '#F59E0B' },
            { bed: 'RM 304', status: 'READY', col: '#22C55E' }
        ];
        rows.forEach((r, i) => {
            const ry = 66 + i * 58;
            ctx.fillStyle = '#142638';
            ctx.fillRect(18, ry, w - 36, 46);
            ctx.fillStyle = r.col;
            ctx.fillRect(18, ry, 12, 46);
            ctx.fillStyle = '#E2E8F0';
            ctx.font = 'bold 22px sans-serif';
            ctx.fillText(r.bed, 44, ry + 30, 140);
            ctx.fillStyle = r.col;
            ctx.fillText(r.status, w - 160, ry + 30, 130);
        });
    }, {
        width: 512, height: 320, roughness: 0.14, metalness: 0.05, transparent: false,
        emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.05 : 0.28,
        dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.28,
        nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_nurse_shell) matByName.mat_nurse_shell.color.set(p.shell);
        if (matByName.mat_nurse_counter) matByName.mat_nurse_counter.color.set(p.counter);
        if (matByName.mat_nurse_wood) matByName.mat_nurse_wood.color.set(p.wood);
        if (matByName.mat_nurse_accent) matByName.mat_nurse_accent.color.set(p.accent);
        if (matByName.mat_nurse_dark) matByName.mat_nurse_dark.color.set(p.dark);
        if (matByName.mat_nurse_steel) matByName.mat_nurse_steel.color.set(p.steel);
        if (matByName.mat_nurse_badge) matByName.mat_nurse_badge.color.set(p.badge);
        if (matByName.mat_nurse_glow) {
            matByName.mat_nurse_glow.color.set(g);
            setDayEmissive(matByName.mat_nurse_glow, g, 0.22);
            setNightEmissive(matByName.mat_nurse_glow, g, 1.45);
        }
    });

    // 1. Primary Structure: Recessed Toe-Kick Plinth + LED Accent Strip
    const plinthFront = markNamedPart(makeMesh('station_toe_plinth', makeRoundedBox(L.deskW - 0.08 * S, L.plinthH, L.deskD - 0.10 * S, 0.012 * S, 2, sm), matDark));
    plinthFront.position.set(0, L.plinthH * 0.5, -0.01 * S);
    animGroup.add(plinthFront);

    const toeLed = makeMesh('station_toe_led', makeRoundedBox(L.deskW * 0.68, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.5), matGlow, false);
    toeLed.position.set(0, L.plinthH - 0.016 * S, frontFaceZ - 0.052 * S);
    animGroup.add(toeLed);

    // 2. Front Reception Bulkhead & Side Return Walls
    const frontBulkH = L.counterH - L.counterThick - bodyBaseY + 0.008 * S;
    const frontBulk = markNamedPart(makeMesh('station_front_bulkhead', makeRoundedBox(innerW + 0.012 * S, frontBulkH, L.frontWallT, 0.012 * S, 2, sm), matShell));
    frontBulk.position.set(0, bodyBaseY + frontBulkH * 0.5, frontBulkCenterZ);
    animGroup.add(frontBulk);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * (L.deskW * 0.5 - L.sideWallT * 0.5);
        const sideWall = markNamedPart(makeMesh(`station_side_wall_${tag}`, makeRoundedBox(L.sideWallT, frontBulkH, L.deskD - 0.02 * S, 0.014 * S, 2, sm), matShell));
        sideWall.position.set(sx, bodyBaseY + frontBulkH * 0.5, 0);
        animGroup.add(sideWall);

        const sideTrim = makeMesh(`station_side_accent_${tag}`, makeRoundedBox(0.014 * S, frontBulkH * 0.72, L.deskD * 0.56, 0.005 * S, 1, 2.5), matWood);
        sideTrim.position.set(sx + sgn * (L.sideWallT * 0.5 + 0.003 * S), bodyBaseY + frontBulkH * 0.52, 0.04 * S);
        animGroup.add(sideTrim);
    }

    // 3. Front Reception Wainscoting Panels + Wood Slats + Signage Plaque
    const centerPanelW = L.deskW * 0.48;
    const wingPanelW = (innerW - centerPanelW - 0.08 * S) * 0.5;
    const panelH = frontBulkH * 0.78;
    const panelD = 0.036 * S;
    const panelY = bodyBaseY + frontBulkH * 0.52;
    const panelZ = frontFaceZ + panelD * 0.5 - 0.008 * S;

    const centerWainscot = markNamedPart(makeMesh(
        'front_wainscot_center',
        makeRecessedPanel(centerPanelW, panelH, panelD, 0.036 * S, 0.018 * S, 0.006 * S, { face: '+z' }),
        matShell
    ));
    centerWainscot.position.set(0, panelY, panelZ);
    animGroup.add(centerWainscot);

    const accentBand = makeMesh('front_accent_band', makeRoundedBox(L.deskW - 0.04 * S, 0.042 * S, 0.016 * S, 0.006 * S, 1, 2.5), matAccent);
    accentBand.position.set(0, L.counterH - L.counterThick - 0.034 * S, frontFaceZ + 0.004 * S);
    animGroup.add(accentBand);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const wx = sgn * (centerPanelW * 0.5 + wingPanelW * 0.5 + 0.025 * S);
        const wingBack = makeMesh(`front_wing_backing_${tag}`, makeRoundedBox(wingPanelW, panelH, 0.022 * S, 0.006 * S, 1, 2.5), matAccent);
        wingBack.position.set(wx, panelY, frontFaceZ + 0.004 * S);
        animGroup.add(wingBack);
        const slatCount = 4;
        const slatSpan = wingPanelW - 0.04 * S;
        for (let i = 0; i < slatCount; i++) {
            const u = slatCount > 1 ? i / (slatCount - 1) - 0.5 : 0;
            const slat = makeMesh(`front_wood_slat_${tag}_${i}`, makeRoundedBox(0.024 * S, panelH - 0.03 * S, 0.022 * S, 0.006 * S, 1, 2.5), matWood);
            slat.position.set(wx + u * slatSpan, panelY, frontFaceZ + 0.018 * S);
            animGroup.add(slat);
        }
    }

    const plaqueW = Math.min(0.62 * S, centerPanelW * 0.74);
    const plaqueH = 0.23 * S;
    const plaqueFrame = markNamedPart(makeMesh('front_sign_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.008 * S, 2, 2.6)), matSteel));
    mountOnBounds(plaqueFrame, centerWainscot, '+z', 0.002 * S, [0, 0.08 * S, 0], animGroup);
    mountSurfaceDecal('front_sign_decal', plaqueFrame, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    // 4. Dual Countertops: Lower Ergonomic Desk (0.75m) & Upper Patient Counter (1.08m)
    const deskTop = markNamedPart(makeMesh('station_worksurface', makeRoundedBox(innerW + 0.02 * S, L.topThick, L.deskD - L.frontWallT + 0.015 * S, 0.016 * S, 2, sm), matCounter));
    deskTop.position.set(0, L.deskH - L.topThick * 0.5, -L.frontWallT * 0.5 + 0.005 * S);
    animGroup.add(deskTop);

    const upperCounter = markNamedPart(makeMesh('station_patient_counter', bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.04 * S, L.counterThick, L.counterD, 0.016 * S, 2, sm)), matCounter));
    upperCounter.position.set(0, L.counterH - L.counterThick * 0.5, frontFaceZ - L.counterD * 0.5 + 0.06 * S);
    animGroup.add(upperCounter);

    // 5. Optional Tempered Glass Privacy Shield & Header Status Bar
    if (hasPrivacyShield) {
        const shieldW = L.deskW * 0.82;
        const shieldZ = frontFaceZ - 0.04 * S;
        const shieldY = L.counterH + L.shieldH * 0.5 + 0.02 * S;
        const shieldGlass = markNamedPart(makeMesh('privacy_glass_shield', makeRoundedBox(shieldW, L.shieldH, 0.012 * S, 0.005 * S, 1, 2.5), matGlass, false));
        shieldGlass.position.set(0, shieldY, shieldZ);
        animGroup.add(shieldGlass);

        const headerBar = makeMesh('privacy_header_bar', bakeConvexEdgeHighlight(makeRoundedBox(shieldW + 0.03 * S, 0.028 * S, 0.030 * S, 0.008 * S, 2, 2.5)), matSteel);
        headerBar.position.set(0, L.counterH + L.shieldH + 0.026 * S, shieldZ);
        const statusLed = makeMesh('triage_status_led', makeRoundedBox(shieldW * 0.24, 0.012 * S, 0.034 * S, 0.004 * S, 1, 2.5), matGlow, false);
        statusLed.position.set(0, L.counterH + L.shieldH + 0.026 * S, shieldZ);
        animGroup.add(headerBar, statusLed);

        const clampCount = widthSpan >= 2.2 ? 4 : 3;
        for (let i = 0; i < clampCount; i++) {
            const u = i / (clampCount - 1) - 0.5;
            const cx = u * (shieldW - 0.14 * S);
            const post = makeMesh(`shield_clamp_${i}`, makeRoundedBox(0.032 * S, 0.065 * S, 0.038 * S, 0.008 * S, 2, 2.5), matSteel);
            post.position.set(cx, L.counterH + 0.022 * S, shieldZ);
            animGroup.add(post);
        }
    }

    // 6. Nurse-Side (-Z) Under-Desk Pedestals: Left Drawers (Prismatic Slide) + Right Med Cabinet (Outward Door) + Center Cable Tray & Keyboard Slide
    const pedHousingL = markNamedPart(makeMesh('pedestal_left_housing', makeRecessedPanel(L.pedestalW, pedH, L.pedestalD, 0.028 * S, L.pedestalD * 0.82, 0.006 * S, { face: '-z' }), matShell));
    pedHousingL.position.set(pedLX, pedCenterY, pedCenterZ);
    animGroup.add(pedHousingL);

    const drawerInnerW = L.pedestalW - 0.064 * S;
    const drawerInnerD = L.pedestalD - 0.06 * S;
    const drawerYList = [pedCenterY + pedH * 0.22, pedCenterY - pedH * 0.22];
    let drawerTopOff = null;

    drawerYList.forEach((dy, idx) => {
        const tag = idx === 0 ? 'top' : 'bot';
        const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${tag}_pivot`, animGroup, [pedLX, dy, pedRearZ], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: openAmount
        }));
        const slideFactor = idx === 0 ? openAmount : openAmount * 0.55;
        const dOff = makeOffsetGroup(dPivot, `drawer_${tag}_offset`, { pos: [0, 0, -slideFactor * L.drawerStroke] });
        if (idx === 0) drawerTopOff = dOff;

        const dBox = makeMesh(`drawer_${tag}_box`, makeRecessedPanel(drawerInnerW, L.drawerH, drawerInnerD, 0.018 * S, L.drawerH * 0.76, 0.005 * S, { upAxis: '+y' }), matCounter);
        dBox.position.set(0, 0, drawerInnerD * 0.5 + 0.008 * S);
        const dFront = makeMesh(`drawer_${tag}_front`, bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW - 0.024 * S, L.drawerH + 0.022 * S, 0.024 * S, 0.007 * S, 2, 2.5)), matShell);
        dFront.position.set(0, 0, -0.004 * S);
        const dPull = makeMesh(`drawer_${tag}_pull`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matSteel);
        dPull.position.set(0, 0.03 * S, -0.022 * S);
        dOff.add(dBox, dFront, dPull);

        if (idx === 0) {
            for (let f = 0; f < 3; f++) {
                const fMat = f === 1 ? matAccent : (f === 2 ? matBadge : matWood);
                const folder = makeMesh(`drawer_chart_folder_${f}`, makeRoundedBox(drawerInnerW * 0.78, L.drawerH * 0.58, 0.018 * S, 0.004 * S, 1, 2.5), fMat);
                folder.position.set(0, 0.005 * S, 0.08 * S + f * 0.075 * S);
                folder.rotation.x = 0.08;
                dOff.add(folder);
            }
        }
    });

    const pedHousingR = markNamedPart(makeMesh('pedestal_right_cabinet', makeRecessedPanel(L.pedestalW, pedH, L.pedestalD, 0.028 * S, L.pedestalD * 0.84, 0.006 * S, { face: '-z' }), matShell));
    pedHousingR.position.set(pedRX, pedCenterY, pedCenterZ);
    animGroup.add(pedHousingR);

    const cabShelf = makeMesh('med_cabinet_shelf', makeRoundedBox(L.pedestalW - 0.062 * S, 0.018 * S, L.pedestalD * 0.72, 0.004 * S, 1, 2.5), matCounter);
    cabShelf.position.set(pedRX, pedCenterY, pedCenterZ + 0.02 * S);
    animGroup.add(cabShelf);

    const vialGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.07 * S], [0.016 * S, 0.082 * S], [0.018 * S, 0.098 * S], [0, 0.098 * S]], 10);
    for (let v = 0; v < 2; v++) {
        const vial = makeMesh(`med_vial_${v}`, vialGeo, v === 0 ? matAccent : matBadge);
        vial.position.set(pedRX + (v === 0 ? -0.06 * S : 0.06 * S), pedCenterY + 0.008 * S, pedCenterZ + 0.02 * S);
        animGroup.add(vial);
    }
    vialGeo.dispose();

    const cabDoorW = L.pedestalW - 0.024 * S;
    const cabDoorH = pedH - 0.036 * S;
    const cabHingeX = pedRX - cabDoorW * 0.5;
    const cabDoorPivot = markNamedPart(mountPivotAtLocal('med_door_pivot', animGroup, [cabHingeX, pedCenterY, pedRearZ - 0.004 * S], {
        role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [0, 105] }, defaultOpenRatio: openAmount
    }));
    const cabDoorOff = makeOffsetGroup(cabDoorPivot, 'med_door_offset', { rot: [0, openAmount * (Math.PI * 0.52), 0] });
    const cabDoorLeaf = makeMesh('med_door_leaf', bakeConvexEdgeHighlight(makeRoundedBox(cabDoorW, cabDoorH, 0.024 * S, 0.007 * S, 2, 2.5)), matShell);
    cabDoorLeaf.position.set(cabDoorW * 0.5, 0, -0.006 * S);
    const cabDoorPull = makeMesh('med_door_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.024 * S, 0.005 * S, 1, 2.6)), matSteel);
    cabDoorPull.position.set(cabDoorW - 0.042 * S, 0.06 * S, -0.024 * S);
    cabDoorOff.add(cabDoorLeaf, cabDoorPull);

    // Under-desk keyboard/chart slide tray & rear cable management channel
    const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [0, L.deskH - L.topThick - 0.034 * S, rearFaceZ + 0.06 * S], {
        role: 'keyboard_tray', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.trayStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, -openAmount * L.trayStroke] });
    const traySlab = makeMesh('keyboard_tray_slab', makeRoundedBox(L.trayW, 0.022 * S, 0.28 * S, 0.006 * S, 1, 2.5), matDark);
    traySlab.position.set(0, 0, 0.12 * S);
    const kbMesh = makeMesh('workstation_keyboard', makeRoundedBox(0.36 * S, 0.014 * S, 0.13 * S, 0.005 * S, 1, 2.5), matShell);
    kbMesh.position.set(-0.04 * S, 0.016 * S, 0.11 * S);
    const mouseMesh = makeMesh('workstation_mouse', makeRoundedBox(0.056 * S, 0.022 * S, 0.095 * S, 0.014 * S, 2, 2.2), matShell);
    mouseMesh.position.set(0.20 * S, 0.018 * S, 0.11 * S);
    trayOff.add(traySlab, kbMesh, mouseMesh);

    const cableChannel = makeMesh('rear_cable_channel', makeRecessedPanel(innerW - L.pedestalW * 2 - 0.06 * S, 0.085 * S, 0.09 * S, 0.012 * S, 0.068 * S, 0.004 * S, { upAxis: '+y' }), matDark);
    cableChannel.position.set(0, L.deskH - L.topThick - 0.095 * S, frontFaceZ - L.frontWallT - 0.08 * S);
    animGroup.add(cableChannel);

    // 7. Dual Clinical EHR Monitors on Articulated Stand (facing -Z toward nurse!)
    const monStandZ = frontFaceZ - L.frontWallT - 0.12 * S;
    const standBaseGeo = makeLatheProfile([[0, 0], [0.085 * S, 0], [0.075 * S, 0.018 * S], [0.024 * S, 0.028 * S], [0.022 * S, 0.26 * S], [0, 0.26 * S]], 12);
    const standBase = markNamedPart(makeMesh('monitor_stand_post', standBaseGeo, matSteel));
    standBase.position.set(0, L.deskH - 0.004 * S, monStandZ);
    animGroup.add(standBase);
    standBaseGeo.dispose();

    const monConfigs = [
        { name: 'vitals', x: 0.23 * S, yaw: -0.18, decal: matVitalsDecal },
        { name: 'triage', x: -0.23 * S, yaw: 0.18, decal: matTriageDecal }
    ];
    monConfigs.forEach((mc) => {
        makeStrutBetween(`monitor_arm_${mc.name}`, [0, L.deskH + 0.21 * S, monStandZ], [mc.x, L.deskH + 0.23 * S, monStandZ - 0.04 * S], 0.014 * S, matSteel, { parent: animGroup, embed: 0.012 * S });
        const monBody = markNamedPart(makeMesh(`monitor_${mc.name}_housing`, bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.26 * S, 0.032 * S, 0.010 * S, 2, 2.6)), matDark));
        monBody.position.set(mc.x, L.deskH + 0.24 * S, monStandZ - 0.06 * S);
        monBody.rotation.y = mc.yaw;
        animGroup.add(monBody);
        mountSurfaceDecal(`monitor_${mc.name}_display`, monBody, mc.decal, [0.38 * S, 0.22 * S], { face: '-z', surfaceOffset: 0.0045 });
    });

    // 8. Tertiary Clinical Storytelling Props (Sanitizer, Call Bell, Chart Rack, Intercom Phone)
    const counterTopY = L.counterH;
    const counterMidZ = frontFaceZ - L.counterD * 0.5 + 0.06 * S;
    const sanX = L.deskW * 0.34;
    const bottleGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.038 * S, 0.095 * S], [0.022 * S, 0.115 * S],
        [0.014 * S, 0.135 * S], [0.014 * S, 0.155 * S], [0, 0.155 * S]
    ], 12);
    const sanitizer = makeMesh('counter_sanitizer_bottle', bottleGeo, matShell);
    sanitizer.position.set(sanX, counterTopY - 0.004 * S, counterMidZ);
    const sanPump = makeMesh('counter_sanitizer_spout', makeRoundedBox(0.014 * S, 0.014 * S, 0.048 * S, 0.004 * S, 1, 2.5), matAccent);
    sanPump.position.set(sanX, counterTopY + 0.148 * S, counterMidZ + 0.018 * S);
    animGroup.add(sanitizer, sanPump);
    bottleGeo.dispose();

    const bellGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.042 * S, 0.014 * S], [0.036 * S, 0.034 * S], [0.018 * S, 0.046 * S], [0, 0.048 * S]], 12);
    const callBell = makeMesh('counter_call_bell', bellGeo, matSteel);
    callBell.position.set(-L.deskW * 0.30, counterTopY - 0.004 * S, counterMidZ + 0.02 * S);
    const bellBtn = makeMesh('counter_call_bell_btn', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.012 * S, 8), matDark);
    bellBtn.position.set(-L.deskW * 0.30, counterTopY + 0.046 * S, counterMidZ + 0.02 * S);
    animGroup.add(callBell, bellBtn);
    bellGeo.dispose();

    const rackX = -innerW * 0.36;
    const rackZ = rearFaceZ + 0.24 * S;
    const chartRack = makeMesh('desk_chart_caddy', makeRecessedPanel(0.24 * S, 0.16 * S, 0.18 * S, 0.016 * S, 0.13 * S, 0.005 * S, { upAxis: '+y' }), matShell);
    chartRack.position.set(rackX, L.deskH + 0.076 * S, rackZ);
    animGroup.add(chartRack);
    for (let c = 0; c < 3; c++) {
        const cMat = c === 0 ? matAccent : (c === 1 ? matBadge : matWood);
        const binder = makeMesh(`desk_chart_binder_${c}`, makeRoundedBox(0.036 * S, 0.22 * S, 0.14 * S, 0.005 * S, 1, 2.5), cMat);
        binder.position.set(rackX + (c - 1) * 0.056 * S, L.deskH + 0.12 * S, rackZ);
        binder.rotation.z = (rand() - 0.5) * 0.06;
        animGroup.add(binder);
    }

    const phoneX = innerW * 0.35;
    const phoneZ = rearFaceZ + 0.24 * S;
    const phoneBase = makeMesh('desk_intercom_base', makeRoundedBox(0.18 * S, 0.055 * S, 0.16 * S, 0.012 * S, 2, 2.5), matDark);
    phoneBase.position.set(phoneX, L.deskH + 0.024 * S, phoneZ);
    const handset = makeMesh('desk_intercom_handset', makeRoundedBox(0.048 * S, 0.034 * S, 0.175 * S, 0.012 * S, 2, 2.4), matShell);
    handset.position.set(phoneX - 0.052 * S, L.deskH + 0.062 * S, phoneZ);
    const phoneLed = makeMesh('desk_intercom_led', makeRoundedBox(0.036 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.4), matGlow, false);
    phoneLed.position.set(phoneX + 0.035 * S, L.deskH + 0.054 * S, phoneZ - 0.045 * S);
    animGroup.add(phoneBase, handset, phoneLed);

    // 9. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [0, L.deskH, -0.10 * S], [0, Math.PI, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, counterTopY, counterMidZ], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [0, L.deskH, monStandZ], [0, Math.PI, 0], { accepts: ['prop_small'] });
    if (drawerTopOff) {
        addSocket('interior_socket', drawerTopOff, [0, -0.01 * S, drawerInnerD * 0.5], [0, Math.PI, 0], { accepts: ['pickup', 'prop_small'] });
    }
    addAutoCollider(animGroup, { name: 'col_nurse_station_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}