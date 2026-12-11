// Asset: hospital_reception_desk | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Dual-height hospital reception & triage workstation with ADA wing, recessed binder bay,
// prismatic staff drawers/keyboard tray, backlit medical signage, and optional tempered sneeze guard.

export const meta = {
    id: 'hospital_reception_desk',
    name: 'Hospital Reception Desk',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['workstation_desk', 'openable_drawer', 'reception_counter', 'surface_placement'],
    sceneTags: ['hospital', 'clinic', 'reception', 'desk', 'medical', 'workstation', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_mint', options: ['clinical_mint', 'pediatric_warm', 'trauma_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 2.10, min: 1.80, max: 2.40, step: 0.10 },
        hasGlassShield: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Clinical Mint Triage',
            values: { colorway: 'clinical_mint', accentColor: '', widthSpan: 2.10, hasGlassShield: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Clinic Check-In',
            values: { colorway: 'pediatric_warm', accentColor: '', widthSpan: 1.80, hasGlassShield: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Wide Trauma Station Open',
            values: { colorway: 'trauma_slate', accentColor: '', widthSpan: 2.40, hasGlassShield: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Night Shift ER Desk',
            values: { colorway: 'clinical_mint', accentColor: '#00E5FF', widthSpan: 2.15, hasGlassShield: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open Pediatric Counter',
            values: { colorway: 'pediatric_warm', accentColor: '#FF9E2C', widthSpan: 2.00, hasGlassShield: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['hospital_waiting_chair', 'medical_crash_cart', 'clinic_exam_bed', 'hospital_iv_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_mint', 'pediatric_warm', 'trauma_slate'], 'clinical_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 1.80, 2.40, 2.10);
    const hasGlassShield = options.hasGlassShield !== undefined ? Boolean(options.hasGlassShield) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, hasGlassShield, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_mint: {
            shell: '#EEF3F7', accent: '#2A9D8F', wood: '#B48356',
            steel: '#B8C4D0', plinth: '#37414D', cross: '#D63E4A',
            binderA: '#2F6FD6', binderB: '#2A9D8F', binderC: '#E07A5F', glow: '#00E5FF'
        },
        pediatric_warm: {
            shell: '#F6F1E7', accent: '#3B82C4', wood: '#D2B084',
            steel: '#C4CDD6', plinth: '#454E5A', cross: '#E05252',
            binderA: '#F4A261', binderB: '#3B82C4', binderC: '#52B788', glow: '#FF9E2C'
        },
        trauma_slate: {
            shell: '#D6DEE6', accent: '#C93B4B', wood: '#6F4C30',
            steel: '#9AA6B4', plinth: '#262C34', cross: '#D93848',
            binderA: '#C93B4B', binderB: '#4A6FA5', binderC: '#6C757D', glow: '#38BDF8'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_mint;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deskW = widthSpan * S;
    const deskD = 0.84 * S;
    const deskH = 0.75 * S;
    const counterH = 1.08 * S;
    const plinthH = 0.10 * S;
    const topThick = 0.048 * S;
    const ledgeThick = 0.044 * S;
    const ledgeD = 0.30 * S;
    const frontWallT = 0.08 * S;
    const pedW = 0.46 * S;
    const pedD = deskD - frontWallT - 0.06 * S;
    const pedH = deskH - topThick - plinthH;
    const adaWingW = clamp(deskW * 0.28, 0.46 * S, 0.64 * S, 0.56 * S);
    const mainSpanW = deskW - adaWingW;
    const adaSplitX = deskW * 0.5 - adaWingW;
    const mainCenterX = -deskW * 0.5 + mainSpanW * 0.5;
    const pedRightX = -deskW * 0.5 + pedW * 0.5 + 0.03 * S;
    const pedLeftX = deskW * 0.5 - pedW * 0.5 - 0.03 * S;
    const kneeCenterX = (pedRightX + pedLeftX) * 0.5;
    const kneeSpanW = (pedLeftX - pedW * 0.5) - (pedRightX + pedW * 0.5);

    const L = strictLayout({
        S, deskW, deskD, deskH, counterH, plinthH, topThick, ledgeThick, ledgeD,
        frontWallT, pedW, pedD, pedH, adaWingW, mainSpanW, adaSplitX, mainCenterX,
        pedRightX, pedLeftX, kneeCenterX, kneeSpanW,
        riserD: 0.11 * S,
        drawerW: pedW - 0.08 * S,
        drawerH: (pedH - 0.10 * S) * 0.45,
        drawerD: pedD * 0.74,
        drawerStroke: 0.30 * S,
        trayW: Math.min(0.62 * S, kneeSpanW - 0.10 * S),
        trayD: 0.30 * S,
        trayStroke: 0.22 * S,
        plaqueW: Math.min(0.68 * S, mainSpanW * 0.48),
        plaqueH: 0.28 * S,
        shieldH: 0.46 * S,
        monW: 0.48 * S,
        monH: 0.29 * S,
        smooth: roleProfile.smoothness || 2.45
    });

    const matShell = makeMat('mat_desk_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: 'none'
    });
    const matAccent = makeMat('mat_desk_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.58, metalness: 0.03
    });
    const matWood = makeMat('mat_desk_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'none'
    });
    const matSteel = makeMat('mat_desk_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_desk_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matCross = makeMat('mat_medical_cross', 'secondary_trim', {
        color: pal.cross, roughness: 0.36, metalness: 0.06
    });
    const matBinderA = makeMat('mat_binder_a', 'cloth_accent', { color: pal.binderA, roughness: 0.74, metalness: 0.02 });
    const matBinderB = makeMat('mat_binder_b', 'cloth_accent', { color: pal.binderB, roughness: 0.74, metalness: 0.02 });
    const matBinderC = makeMat('mat_binder_c', 'cloth_accent', { color: pal.binderC, roughness: 0.74, metalness: 0.02 });
    const matGlass = makeMat('mat_desk_glass', 'glass_clear', {
        color: '#D4F1FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_desk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('mat_sign_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F7FAFC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        const cx = 86, cy = h * 0.5;
        ctx.fillStyle = pal.cross;
        ctx.fillRect(cx - 14, cy - 42, 28, 84);
        ctx.fillRect(cx - 42, cy - 14, 84, 28);
        ctx.fillStyle = '#1E293B';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('RECEPTION', 152, h * 0.39, w - 180);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('PATIENT CHECK-IN & TRIAGE', 152, h * 0.68, w - 180);
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.04, alphaTest: 0.2 });

    const matScreenDecal = makeCanvasDecal('mat_screen_decal', (ctx, w, h) => {
        ctx.fillStyle = '#0F1B2B';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#19324A';
        ctx.fillRect(0, 0, w, 46);
        ctx.fillStyle = '#38BDF8';
        ctx.font = 'bold 22px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRIAGE QUEUE  ·  WARD A', 18, 24, w - 36);
        const rows = [
            ['A-104', 'CHECK-IN', '#2A9D8F'],
            ['A-105', 'VITALS', '#38BDF8'],
            ['A-106', 'PRIORITY', '#F59E0B']
        ];
        rows.forEach(([code, status, col], i) => {
            const ry = 70 + i * 48;
            ctx.fillStyle = '#16263A';
            ctx.fillRect(16, ry, w - 32, 38);
            ctx.fillStyle = col;
            ctx.fillRect(16, ry, 10, 38);
            ctx.fillStyle = '#E2E8F0';
            ctx.font = 'bold 20px sans-serif';
            ctx.fillText(code, 38, ry + 19, 120);
            ctx.fillStyle = col;
            ctx.fillText(status, 175, ry + 19, 180);
        });
        ctx.strokeStyle = '#00E5FF';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(20, 232);
        ctx.lineTo(130, 232);
        ctx.lineTo(150, 212);
        ctx.lineTo(168, 246);
        ctx.lineTo(186, 224);
        ctx.lineTo(204, 232);
        ctx.lineTo(w - 20, 232);
        ctx.stroke();
    }, {
        width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
        dayEmissive: '#4A89B8', dayEmissiveIntensity: 0.35,
        nightEmissive: '#7DD3FC', nightEmissiveIntensity: 0.95
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_desk_shell) matByName.mat_desk_shell.color.set(p.shell);
        if (matByName.mat_desk_accent) matByName.mat_desk_accent.color.set(p.accent);
        if (matByName.mat_desk_wood) matByName.mat_desk_wood.color.set(p.wood);
        if (matByName.mat_desk_steel) matByName.mat_desk_steel.color.set(p.steel);
        if (matByName.mat_desk_plinth) matByName.mat_desk_plinth.color.set(p.plinth);
        if (matByName.mat_medical_cross) matByName.mat_medical_cross.color.set(p.cross);
        if (matByName.mat_binder_a) matByName.mat_binder_a.color.set(p.binderA);
        if (matByName.mat_binder_b) matByName.mat_binder_b.color.set(p.binderB);
        if (matByName.mat_binder_c) matByName.mat_binder_c.color.set(p.binderC);
        if (matByName.mat_desk_glow) {
            matByName.mat_desk_glow.color.set(g);
            setDayEmissive(matByName.mat_desk_glow, g, 0.28);
            setNightEmissive(matByName.mat_desk_glow, g, 1.45);
        }
        if (matByName.mat_screen_decal) {
            setDayEmissive(matByName.mat_screen_decal, '#4A89B8', 0.35);
            setNightEmissive(matByName.mat_screen_decal, '#7DD3FC', 0.95);
        }
    });

    // 1. Grounded Recessed Toe-Kick Plinth & Under-Kick LED Strip
    const plinthMesh = markNamedPart(makeMesh(
        'desk_plinth',
        makeRoundedBox(L.deskW - 0.10 * S, L.plinthH, L.deskD - 0.12 * S, 0.012 * S, 2, L.smooth),
        matPlinth
    ));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const plinthLed = makeMesh(
        'desk_plinth_led',
        makeRoundedBox(L.deskW - 0.18 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4),
        matGlow,
        false
    );
    plinthLed.position.set(0, L.plinthH - 0.012 * S, L.deskD * 0.5 - 0.052 * S);
    animGroup.add(plinthLed);

    // 2. Lower Front Modesty Wall (+Z) & Side End Gables
    const frontLowerH = L.deskH - L.topThick - L.plinthH + 0.016 * S;
    const frontLowerMesh = markNamedPart(makeMesh(
        'desk_front_lower',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, frontLowerH, L.frontWallT, 0.014 * S, 2, L.smooth)),
        matShell
    ));
    frontLowerMesh.position.set(0, L.plinthH + frontLowerH * 0.5 - 0.008 * S, L.deskD * 0.5 - L.frontWallT * 0.5);
    animGroup.add(frontLowerMesh);

    const frontAccentBand = makeMesh(
        'desk_front_accent_band',
        makeRoundedBox(L.deskW - 0.04 * S, 0.055 * S, 0.016 * S, 0.005 * S, 1, 2.4),
        matAccent
    );
    frontAccentBand.position.set(0, L.plinthH + 0.045 * S, L.deskD * 0.5 + 0.006 * S);
    animGroup.add(frontAccentBand);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sidePanel = makeMesh(
            `desk_side_gable_${tag}`,
            makeRoundedBox(0.036 * S, frontLowerH - 0.008 * S, L.deskD - L.frontWallT - 0.04 * S, 0.008 * S, 1, L.smooth),
            matShell
        );
        sidePanel.position.set(sgn * (L.deskW * 0.5 - 0.024 * S), L.plinthH + frontLowerH * 0.5 - 0.008 * S, -L.frontWallT * 0.5);
        animGroup.add(sidePanel);
    }

    // Vertical Warm Wood Acoustic Slats on Front Left & Right Wings
    const slatH = frontLowerH - 0.12 * S;
    const slatY = L.plinthH + 0.095 * S + slatH * 0.5;
    const slatZ = L.deskD * 0.5 + 0.009 * S;
    const slatLeftEnd = L.mainCenterX - L.plaqueW * 0.5 - 0.06 * S;
    const slatRightStart = L.mainCenterX + L.plaqueW * 0.5 + 0.06 * S;
    let slatIdx = 0;
    for (let sx = -L.deskW * 0.5 + 0.06 * S; sx <= slatLeftEnd; sx += 0.058 * S) {
        const slat = makeMesh(`desk_front_slat_${slatIdx++}`, makeRoundedBox(0.028 * S, slatH, 0.018 * S, 0.005 * S, 1, 2.4), matWood);
        slat.position.set(sx, slatY, slatZ);
        animGroup.add(slat);
    }
    for (let sx = slatRightStart; sx <= L.deskW * 0.5 - 0.06 * S; sx += 0.058 * S) {
        const slat = makeMesh(`desk_front_slat_${slatIdx++}`, makeRoundedBox(0.028 * S, slatH, 0.018 * S, 0.005 * S, 1, 2.4), matWood);
        slat.position.set(sx, slatY, slatZ);
        animGroup.add(slat);
    }

    // 3. Front Reception Plaque & Decal (Mounted Proud via mountOnBounds + mountSurfaceDecal)
    const plaqueFrame = markNamedPart(makeMesh(
        'desk_front_plaque_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, 0.024 * S, 0.008 * S, 2, 2.5)),
        matSteel
    ));
    mountOnBounds(plaqueFrame, frontLowerMesh, '+z', 0.004 * S, [L.mainCenterX, 0.03 * S, 0], animGroup);
    mountSurfaceDecal('desk_front_sign_decal', plaqueFrame, matSignDecal, [L.plaqueW * 0.92, L.plaqueH * 0.86], {
        face: '+z', surfaceOffset: 0.0045 * S
    });

    // 4. Main Ergonomic Staff Worktop (y = 0.75m)
    const worktopMesh = markNamedPart(makeMesh(
        'desk_worktop',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deskW + 0.024 * S, L.topThick, L.deskD + 0.016 * S, 0.014 * S, 2, L.smooth)),
        matShell
    ));
    worktopMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
    animGroup.add(worktopMesh);

    const adaPad = makeMesh(
        'desk_ada_counter_pad',
        makeRoundedBox(L.adaWingW - 0.06 * S, 0.012 * S, 0.28 * S, 0.006 * S, 1, 2.5),
        matWood
    );
    adaPad.position.set(L.adaSplitX + L.adaWingW * 0.5 - 0.01 * S, L.deskH + 0.006 * S, L.deskD * 0.5 - 0.16 * S);
    animGroup.add(adaPad);

    // 5. Raised Patient Transaction Riser & Cantilevered Wood Counter Ledge
    const riserH = L.counterH - L.ledgeThick - L.deskH + 0.016 * S;
    const riserMesh = markNamedPart(makeMesh(
        'desk_counter_riser',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mainSpanW - 0.02 * S, riserH, L.riserD, 0.012 * S, 2, L.smooth)),
        matShell
    ));
    riserMesh.position.set(L.mainCenterX, L.deskH + riserH * 0.5 - 0.008 * S, L.deskD * 0.5 - L.riserD * 0.5 - 0.012 * S);
    animGroup.add(riserMesh);

    // Sculpted 3D Medical Cross Badge on Upper Counter Riser
    const crossGroup = makeGroup('desk_upper_cross_badge');
    const crossBacking = makeMesh('desk_cross_backing', makeRoundedBox(0.16 * S, 0.16 * S, 0.014 * S, 0.014 * S, 2, 2.4), matAccent);
    const crossV = makeMesh('desk_cross_bar_v', makeRoundedBox(0.036 * S, 0.11 * S, 0.016 * S, 0.005 * S, 1, 2.4), matShell);
    crossV.position.set(0, 0, 0.010 * S);
    const crossH = makeMesh('desk_cross_bar_h', makeRoundedBox(0.11 * S, 0.036 * S, 0.016 * S, 0.005 * S, 1, 2.4), matShell);
    crossH.position.set(0, 0, 0.010 * S);
    crossGroup.add(crossBacking, crossV, crossH);
    crossGroup.position.set(L.mainCenterX, L.deskH + riserH * 0.48, L.deskD * 0.5 - 0.006 * S);
    animGroup.add(crossGroup);

    const transactionLedge = markNamedPart(makeMesh(
        'desk_transaction_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.mainSpanW + 0.04 * S, L.ledgeThick, L.ledgeD, 0.014 * S, 2, L.smooth)),
        matWood
    ));
    transactionLedge.position.set(L.mainCenterX, L.counterH - L.ledgeThick * 0.5, L.deskD * 0.5 - L.ledgeD * 0.5 + 0.055 * S);
    animGroup.add(transactionLedge);

    const ledgeLed = makeMesh(
        'desk_ledge_led',
        makeRoundedBox(L.mainSpanW - 0.08 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4),
        matGlow,
        false
    );
    ledgeLed.position.set(L.mainCenterX, L.counterH - L.ledgeThick - 0.008 * S, L.deskD * 0.5 + 0.014 * S);
    animGroup.add(ledgeLed);

    // 6. Optional Tempered Glass Sneeze Guard with Pass-Through Opening
    if (hasGlassShield) {
        const shieldZ = L.deskD * 0.5 - L.riserD * 0.45;
        const shieldBaseY = L.counterH;
        const stanchionGeo = makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.028 * S, 0.016 * S],
            [0.014 * S, 0.022 * S], [0.014 * S, L.shieldH * 0.82], [0, L.shieldH * 0.82]
        ], 10);
        const postXs = [
            L.mainCenterX - L.mainSpanW * 0.44,
            L.mainCenterX - 0.22 * S,
            L.mainCenterX + 0.22 * S,
            L.mainCenterX + L.mainSpanW * 0.44
        ];
        postXs.forEach((px, idx) => {
            const post = markNamedPart(makeMesh(`desk_shield_stanchion_${idx}`, stanchionGeo, matSteel));
            post.position.set(px, shieldBaseY - 0.004 * S, shieldZ);
            animGroup.add(post);
        });
        stanchionGeo.dispose();

        const topRail = makeMesh(
            'desk_shield_top_rail',
            makeRoundedBox(L.mainSpanW * 0.92, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.5),
            matSteel
        );
        topRail.position.set(L.mainCenterX, shieldBaseY + L.shieldH - 0.010 * S, shieldZ);
        animGroup.add(topRail);

        const wingW = (postXs[1] - postXs[0]) - 0.024 * S;
        const wingH = L.shieldH - 0.045 * S;
        const leftGlass = markNamedPart(makeMesh('desk_glass_wing_l', makeRoundedBox(wingW, wingH, 0.010 * S, 0.003 * S, 1, 2.2), matGlass, false));
        leftGlass.position.set((postXs[0] + postXs[1]) * 0.5, shieldBaseY + 0.025 * S + wingH * 0.5, shieldZ);
        const rightGlass = markNamedPart(makeMesh('desk_glass_wing_r', makeRoundedBox(wingW, wingH, 0.010 * S, 0.003 * S, 1, 2.2), matGlass, false));
        rightGlass.position.set((postXs[2] + postXs[3]) * 0.5, shieldBaseY + 0.025 * S + wingH * 0.5, shieldZ);
        const centerGlassH = L.shieldH - 0.19 * S;
        const centerGlass = markNamedPart(makeMesh('desk_glass_center', makeRoundedBox(0.41 * S, centerGlassH, 0.010 * S, 0.003 * S, 1, 2.2), matGlass, false));
        centerGlass.position.set(L.mainCenterX, shieldBaseY + 0.165 * S + centerGlassH * 0.5, shieldZ);
        animGroup.add(leftGlass, rightGlass, centerGlass);
    }

    // 7. Staff-Side (-Z) Right Pedestal with 2 Prismatic Sliding Chart Drawers
    const pedY = L.plinthH + L.pedH * 0.5;
    const pedZ = -L.deskD * 0.5 + L.pedD * 0.5 + 0.02 * S;
    const rightPedHousing = markNamedPart(makeMesh(
        'desk_pedestal_drawers',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.032 * S, L.pedD * 0.84, 0.008 * S, { face: '-z' }),
        matShell
    ));
    rightPedHousing.position.set(L.pedRightX, pedY, pedZ);
    animGroup.add(rightPedHousing);

    const drawerSpecs = [
        { name: 'drawer_top_pivot', y: pedY + L.drawerH * 0.54, openFrac: openAmount },
        { name: 'drawer_bot_pivot', y: pedY - L.drawerH * 0.54, openFrac: openAmount * 0.55 }
    ];
    let drawerTopOff = null;
    drawerSpecs.forEach((ds, idx) => {
        const pivot = markNamedPart(mountPivotAtLocal(ds.name, animGroup, [L.pedRightX, ds.y, -L.deskD * 0.5 + 0.03 * S], {
            role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [-L.drawerStroke, 0] }, defaultOpenRatio: ds.openFrac
        }));
        const off = makeOffsetGroup(pivot, `${ds.name.replace('_pivot', '')}_offset`, { pos: [0, 0, -ds.openFrac * L.drawerStroke] });
        if (idx === 0) drawerTopOff = off;

        const box = makeMesh(`desk_drawer_box_${idx}`, makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.016 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }), matWood);
        box.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
        const front = makeMesh(`desk_drawer_front_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.010 * S, 0.022 * S, 0.007 * S, 2, 2.5)), matShell);
        front.position.set(0, 0, -0.006 * S);
        const pull = makeMesh(`desk_drawer_pull_${idx}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5)), matSteel);
        pull.position.set(0, 0, -0.024 * S);
        off.add(box, front, pull);
    });

    // 8. Staff-Side (-Z) Left Pedestal: Recessed Open Chart-Binder Shelving Bay
    const leftPedHousing = markNamedPart(makeMesh(
        'desk_pedestal_shelves',
        makeRecessedPanel(L.pedW, L.pedH, L.pedD, 0.032 * S, L.pedD * 0.80, 0.008 * S, { face: '-z' }),
        matShell
    ));
    leftPedHousing.position.set(L.pedLeftX, pedY, pedZ);
    animGroup.add(leftPedHousing);

    const midShelf = makeMesh('desk_shelf_divider', makeRoundedBox(L.pedW - 0.07 * S, 0.024 * S, L.pedD * 0.74, 0.005 * S, 1, 2.4), matWood);
    midShelf.position.set(L.pedLeftX, pedY, pedZ - 0.02 * S);
    animGroup.add(midShelf);

    const binderMats = [matBinderA, matBinderB, matBinderC, matBinderA, matBinderB];
    const binderBaseY = pedY + 0.012 * S;
    binderMats.forEach((bMat, bi) => {
        const bh = (0.21 + (bi % 2) * 0.02) * S;
        const bx = L.pedLeftX - 0.13 * S + bi * 0.062 * S;
        const binder = makeMesh(`desk_chart_binder_${bi}`, makeRoundedBox(0.044 * S, bh, 0.24 * S, 0.006 * S, 1, 2.4), bMat);
        binder.position.set(bx, binderBaseY + bh * 0.5, pedZ - 0.04 * S);
        binder.rotation.z = (rand() - 0.5) * 0.07;
        animGroup.add(binder);
    });

    const gloveBox = makeMesh('desk_glove_box', makeRoundedBox(0.22 * S, 0.095 * S, 0.13 * S, 0.008 * S, 1, 2.4), matAccent);
    gloveBox.position.set(L.pedLeftX - 0.04 * S, L.plinthH + 0.032 * S + 0.048 * S, pedZ - 0.06 * S);
    gloveBox.rotation.y = 0.08;
    animGroup.add(gloveBox);

    // 9. Staff Under-Desk Cable Management Trough & Sliding Keyboard Tray
    const cableTray = markNamedPart(makeMesh(
        'desk_rear_cable_tray',
        makeRecessedPanel(L.kneeSpanW - 0.08 * S, 0.075 * S, 0.095 * S, 0.012 * S, 0.060 * S, 0.004 * S, { upAxis: '+y' }),
        matPlinth
    ));
    cableTray.position.set(L.kneeCenterX, L.deskH - L.topThick - 0.06 * S, L.deskD * 0.5 - L.frontWallT - 0.09 * S);
    animGroup.add(cableTray);

    const trayPivot = markNamedPart(mountPivotAtLocal('tray_slide_pivot', animGroup, [L.kneeCenterX, L.deskH - L.topThick - 0.045 * S, -L.deskD * 0.5 + 0.08 * S], {
        role: 'keyboard_tray', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.trayStroke, 0] }, defaultOpenRatio: openAmount
    }));
    const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { pos: [0, 0, -openAmount * L.trayStroke] });
    const traySlab = makeMesh('desk_keyboard_tray', makeRoundedBox(L.trayW, 0.018 * S, L.trayD, 0.006 * S, 1, 2.5), matPlinth);
    traySlab.position.set(0, 0, L.trayD * 0.5);
    const kbMesh = makeMesh('desk_keyboard', makeRoundedBox(L.trayW * 0.62, 0.014 * S, 0.13 * S, 0.005 * S, 1, 2.4), matShell);
    kbMesh.position.set(-0.07 * S, 0.014 * S, L.trayD * 0.48);
    const mouseMesh = makeMesh('desk_mouse', makeRoundedBox(0.062 * S, 0.022 * S, 0.098 * S, 0.012 * S, 2, 2.2), matShell);
    mouseMesh.position.set(L.trayW * 0.30, 0.018 * S, L.trayD * 0.48);
    trayOff.add(traySlab, kbMesh, mouseMesh);

    // 10. Medical Triage Monitor, Intercom Phone & Countertop Service Props
    const monX = L.kneeCenterX - 0.06 * S;
    const monZ = 0.06 * S;
    const monBase = makeMesh('desk_monitor_base', makeRoundedBox(0.20 * S, 0.016 * S, 0.16 * S, 0.006 * S, 1, 2.5), matSteel);
    monBase.position.set(monX, L.deskH + 0.008 * S, monZ);
    animGroup.add(monBase);
    makeStrutBetween('desk_monitor_neck', [monX, L.deskH + 0.014 * S, monZ + 0.03 * S], [monX, L.deskH + 0.25 * S, monZ + 0.02 * S], 0.018 * S, matSteel, { parent: animGroup });

    const monBezel = markNamedPart(makeMesh(
        'desk_monitor_bezel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.monW, L.monH, 0.030 * S, 0.010 * S, 2, 2.5)),
        matPlinth
    ));
    monBezel.position.set(monX, L.deskH + 0.28 * S, monZ - 0.01 * S);
    monBezel.rotation.x = 0.08;
    animGroup.add(monBezel);
    mountSurfaceDecal('desk_monitor_screen', monBezel, matScreenDecal, [L.monW * 0.90, L.monH * 0.84], {
        face: '-z', surfaceOffset: 0.0045 * S
    });

    // Reception Desk Intercom Phone (-X worktop)
    const phoneX = L.pedRightX + 0.04 * S;
    const phoneZ = -0.10 * S;
    const phoneBody = makeMesh('desk_phone_body', makeRoundedBox(0.18 * S, 0.048 * S, 0.17 * S, 0.010 * S, 2, 2.4), matPlinth);
    phoneBody.position.set(phoneX, L.deskH + 0.024 * S, phoneZ);
    phoneBody.rotation.y = 0.22;
    const phoneHandset = makeMesh('desk_phone_handset', makeRoundedBox(0.044 * S, 0.036 * S, 0.19 * S, 0.012 * S, 2, 2.2), matShell);
    phoneHandset.position.set(phoneX - 0.055 * S, L.deskH + 0.056 * S, phoneZ);
    phoneHandset.rotation.y = 0.22;
    animGroup.add(phoneBody, phoneHandset);

    // Countertop Service Bell & Hand Sanitizer Pump Dispenser
    const bellGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0], [0.048 * S, 0.012 * S],
        [0.040 * S, 0.036 * S], [0.016 * S, 0.050 * S], [0.012 * S, 0.062 * S], [0, 0.062 * S]
    ], 12);
    const bellMesh = markNamedPart(makeMesh('desk_service_bell', bellGeo, matSteel));
    bellMesh.position.set(L.mainCenterX + 0.02 * S, L.counterH - 0.002 * S, L.deskD * 0.5 - 0.04 * S);
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const bottleGeo = makeLatheProfile([
        [0, 0], [0.038 * S, 0], [0.040 * S, 0.12 * S],
        [0.020 * S, 0.15 * S], [0.014 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);
    const sanitizerMesh = markNamedPart(makeMesh('desk_sanitizer_bottle', bottleGeo, matShell));
    sanitizerMesh.position.set(L.mainCenterX - L.mainSpanW * 0.34, L.counterH - 0.002 * S, L.deskD * 0.5 - 0.05 * S);
    const pumpNozzle = makeMesh('desk_sanitizer_nozzle', makeRoundedBox(0.018 * S, 0.016 * S, 0.048 * S, 0.005 * S, 1, 2.4), matAccent);
    pumpNozzle.position.set(L.mainCenterX - L.mainSpanW * 0.34, L.counterH + 0.182 * S, L.deskD * 0.5 - 0.034 * S);
    animGroup.add(sanitizerMesh, pumpNozzle);
    bottleGeo.dispose();

    // 11. Sockets & Analytical Colliders
    addSocket('tabletop_center', animGroup, [L.kneeCenterX, L.deskH, -0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [L.mainCenterX + 0.24 * S, L.counterH, L.deskD * 0.5 - 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('monitor_slot', animGroup, [monX, L.deskH, monZ], [0, Math.PI, 0], { accepts: ['prop_small'] });
    if (drawerTopOff) {
        addSocket('interior_socket', drawerTopOff, [0, -0.01 * S, L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    }

    addAutoCollider([plinthMesh, frontLowerMesh, worktopMesh, rightPedHousing, leftPedHousing], {
        name: 'col_desk_base', type: 'box', parentNode: animGroup, layer: 'prop'
    });
    addAutoCollider([riserMesh, transactionLedge], {
        name: 'col_desk_counter', type: 'box', parentNode: animGroup, layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}