// Asset: hospital_medicine_shelf | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
    id: 'hospital_medicine_shelf',
    name: 'Hospital Medicine Shelf',
    pack: 'hospital_clinic',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.78, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['medicine_storage', 'openable_cabinet', 'openable_drawer', 'shelf_display'],
    sceneTags: ['hospital', 'clinic', 'medical', 'pharmacy', 'shelf', 'cabinet', 'medicine', 'furniture', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'clinical_white', options: ['clinical_white', 'surgical_mint', 'emergency_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 1.04, min: 0.84, max: 1.24, step: 0.10 },
        shelfTiers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clinical White Pharmacy', values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.04, shelfTiers: 3, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Clinic Unit', values: { colorway: 'surgical_mint', accentColor: '', widthSpan: 0.84, shelfTiers: 2, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Full Ward Dispensary', values: { colorway: 'clinical_white', accentColor: '', widthSpan: 1.24, shelfTiers: 4, openAmount: 0.7, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Night Shift Sterile Bay', values: { colorway: 'emergency_slate', accentColor: '#00E5FF', widthSpan: 1.04, shelfTiers: 3, openAmount: 0.4, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Mint ER Supply Cabinet', values: { colorway: 'surgical_mint', accentColor: '#E84855', widthSpan: 1.14, shelfTiers: 4, openAmount: 0.2, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['hospital_crash_cart', 'hospital_iv_stand', 'hospital_exam_table', 'hospital_patient_bed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['clinical_white', 'surgical_mint', 'emergency_slate'], 'clinical_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.84, 1.24, 1.04);
    const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, shelfTiers, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        clinical_white: { shell: '#EEF4F8', trim: '#39434E', steel: '#C2CDD8', accent: '#D93B4B', glow: '#00E5FF', tray: '#4F88B8' },
        surgical_mint: { shell: '#D4EAE4', trim: '#2E4345', steel: '#BCCAD2', accent: '#1F9E89', glow: '#5CF2D6', tray: '#3B7A8C' },
        emergency_slate: { shell: '#566270', trim: '#262C34', steel: '#B4C0CC', accent: '#E84855', glow: '#FF9E2C', tray: '#3D5A73' }
    };
    const pal = PALETTES[colorway] || PALETTES.clinical_white;
    const accentHex = resolveHex(accentColor, pal.accent);
    const glowHex = resolveHex(accentColor, pal.glow);

    const footH = 0.068 * S;
    const plinthH = 0.056 * S;
    const lowerH = 0.44 * S;
    const deckH = 0.042 * S;
    const upperH = 1.08 * S;
    const crownH = 0.135 * S;
    const baseBotY = footH + plinthH;
    const midDeckY = baseBotY + lowerH;
    const upperBotY = midDeckY + deckH;
    const upperTopY = upperBotY + upperH;
    const crownTopY = upperTopY + crownH;

    const L = strictLayout({
        S,
        shelfTiers,
        cabW: widthSpan * S,
        cabD: 0.46 * S,
        upperD: 0.43 * S,
        wallT: 0.036 * S,
        backT: 0.032 * S,
        footH,
        plinthH,
        lowerH,
        deckH,
        upperH,
        crownH,
        baseBotY,
        midDeckY,
        upperBotY,
        upperTopY,
        crownTopY,
        drawerW: (widthSpan - 0.11) * S,
        drawerH: lowerH - 0.095 * S,
        drawerD: 0.36 * S,
        drawerStroke: 0.28 * S,
        doorThick: 0.026 * S,
        doorFrameW: 0.044 * S,
        maxDoorDeg: 105,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matShell = makeMat('mat_med_shell', 'primary_surface', { color: pal.shell, roughness: 0.40, metalness: 0.04, weathering: 'subtle' });
    const matTrim = makeMat('mat_med_trim', 'secondary_trim', { color: pal.trim, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
    const matSteel = makeMat('mat_med_steel', 'metal_hardware', { color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matAccent = makeMat('mat_med_accent', 'secondary_trim', { color: accentHex, roughness: 0.42, metalness: 0.06 });
    const matTray = makeMat('mat_med_tray', 'secondary_trim', { color: pal.tray, roughness: 0.48, metalness: 0.04 });
    const matAmber = makeMat('mat_med_amber', 'secondary_trim', { color: '#B85D19', roughness: 0.14, metalness: 0.08 });
    const matBlueVial = makeMat('mat_med_blue_vial', 'secondary_trim', { color: '#2F88D6', roughness: 0.16, metalness: 0.06 });
    const matBoxWhite = makeMat('mat_med_box_white', 'primary_surface', { color: '#F7F4EC', roughness: 0.82, metalness: 0.01 });
    const matBoxTeal = makeMat('mat_med_box_teal', 'secondary_trim', { color: '#42A59B', roughness: 0.80, metalness: 0.02 });
    const matGlass = makeMat('mat_med_glass', 'glass_clear', {
        color: '#B8E6FA', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.32, side: THREE.FrontSide, depthWrite: false
    });
    const matGlow = makeMat('mat_med_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matHeaderDecal = makeCanvasDecal('mat_med_header_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F8FBFE';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#1E3A52';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F8FBFE';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#D93B4B';
        ctx.fillRect(46, 56, 72, 26);
        ctx.fillRect(69, 33, 26, 72);
        ctx.fillStyle = '#1D3347';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('PHARMACY RX', 142, 56, w - 170);
        ctx.fillStyle = '#4B6982';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('WARD-04  |  STERILE DISPENSARY', 144, 96, w - 170);
    }, { width: 512, height: 140, roughness: 0.34, metalness: 0.04, transparent: false });

    const matRearDecal = makeCanvasDecal('mat_med_rear_decal', (ctx, w, h) => {
        ctx.fillStyle = '#2A333D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#9FB2C4';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#E8F0F6';
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MED-CAB 402', w * 0.5, 58, w - 40);
        ctx.fillStyle = '#7ED0E6';
        ctx.font = 'bold 20px monospace';
        ctx.fillText('24V UV-LED SAFE', w * 0.5, 110, w - 40);
        ctx.fillStyle = '#C8D6E3';
        ctx.font = '18px monospace';
        ctx.fillText('INSPECTED 2026', w * 0.5, 162, w - 40);
        for (let i = 0; i < 16; i++) {
            ctx.fillStyle = i % 3 === 0 ? '#E8F0F6' : '#8FA3B5';
            ctx.fillRect(44 + i * 10.5, 198, i % 2 === 0 ? 6 : 3, 28);
        }
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.12, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
        const aHex = rHex(applied.accentColor, p.accent);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_med_shell) matByName.mat_med_shell.color.set(p.shell);
        if (matByName.mat_med_trim) matByName.mat_med_trim.color.set(p.trim);
        if (matByName.mat_med_steel) matByName.mat_med_steel.color.set(p.steel);
        if (matByName.mat_med_accent) matByName.mat_med_accent.color.set(aHex);
        if (matByName.mat_med_tray) matByName.mat_med_tray.color.set(p.tray);
        if (matByName.mat_med_glow) {
            matByName.mat_med_glow.color.set(gHex);
            setDayEmissive(matByName.mat_med_glow, gHex, 0.22);
            setNightEmissive(matByName.mat_med_glow, gHex, 1.45);
        }
    });

    // 1. Leveling feet & continuous rubberized plinth
    const footGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.030 * S, 0.016 * S],
        [0.018 * S, 0.022 * S], [0.020 * S, L.footH + 0.014 * S], [0, L.footH + 0.014 * S]
    ], 12);
    const padGeo = makeLatheProfile([[0, 0], [0.031 * S, 0], [0.031 * S, 0.012 * S], [0, 0.012 * S]], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.cabW * 0.5 - 0.072 * S);
            const fz = sz * (L.cabD * 0.5 - 0.068 * S);
            const foot = makeMesh(`shelf_foot_${tag}`, footGeo, matSteel);
            foot.position.set(fx, 0, fz);
            const pad = makeMesh(`shelf_foot_pad_${tag}`, padGeo, matTrim);
            pad.position.set(fx, 0, fz);
            animGroup.add(foot, pad);
        }
    }
    footGeo.dispose(); padGeo.dispose();

    const plinth = markNamedPart(makeMesh('shelf_plinth_base', makeRoundedBox(L.cabW - 0.032 * S, L.plinthH + 0.012 * S, L.cabD - 0.036 * S, 0.014 * S, 2, L.smooth), matTrim));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    // 2. Lower recessed cabinet body & stainless work deck
    const lowerBody = markNamedPart(makeMesh(
        'shelf_lower_carcass',
        makeRecessedPanel(L.cabW, L.lowerH, L.cabD, L.wallT, L.cabD - L.backT - 0.01 * S, 0.012 * S, { upAxis: '+z' }),
        matShell
    ));
    lowerBody.position.set(0, L.baseBotY + L.lowerH * 0.5, 0);
    animGroup.add(lowerBody);

    const midDeck = markNamedPart(makeMesh(
        'shelf_mid_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.020 * S, L.deckH, L.cabD + 0.022 * S, 0.012 * S, 2, L.smooth)),
        matSteel
    ));
    midDeck.position.set(0, L.midDeckY + L.deckH * 0.5, 0.008 * S);
    animGroup.add(midDeck);

    // 3. Lower prismatic sliding supply drawer
    const drawerCenterY = L.baseBotY + L.lowerH * 0.5;
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_supply_pivot', animGroup, [0, drawerCenterY, L.cabD * 0.5 - 0.016 * S], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_supply_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

    const drawerBox = markNamedPart(makeMesh(
        'shelf_drawer_box',
        makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' }),
        matShell
    ));
    drawerBox.position.set(0, 0, -L.drawerD * 0.5);

    const drawerFace = makeMesh(
        'shelf_drawer_face',
        bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.030 * S, L.drawerH + 0.028 * S, 0.026 * S, 0.009 * S, 2, L.smooth)),
        matShell
    );
    drawerFace.position.set(0, 0, 0.010 * S);

    const drawerAccentStrip = makeMesh(
        'shelf_drawer_accent_bar',
        makeRoundedBox(L.drawerW * 0.84, 0.016 * S, 0.008 * S, 0.003 * S, 1, 2.5),
        matAccent
    );
    drawerAccentStrip.position.set(0, L.drawerH * 0.34, 0.024 * S);

    const handleW = Math.min(0.24 * S, L.drawerW * 0.34);
    const drawerPull = makeMesh('shelf_drawer_handle', bakeConvexEdgeHighlight(makeRoundedBox(handleW, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.5)), matSteel);
    drawerPull.position.set(0, 0.024 * S, 0.044 * S);
    for (const sgn of [-1, 1]) {
        const post = makeMesh(`shelf_drawer_handle_post_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.018 * S, 0.024 * S, 0.004 * S, 1, 2.5), matSteel);
        post.position.set(sgn * (handleW * 0.36), 0.024 * S, 0.030 * S);
        drawerOff.add(post);
    }

    // Interior first-aid kit & gauze boxes inside sliding drawer
    const kitBox = makeMesh('drawer_firstaid_kit', makeRoundedBox(0.22 * S, 0.085 * S, 0.16 * S, 0.010 * S, 2, 2.4), matBoxWhite);
    kitBox.position.set(-L.drawerW * 0.22, -L.drawerH * 0.22, -L.drawerD * 0.48);
    const kitCrossH = makeMesh('drawer_kit_cross_h', makeRoundedBox(0.064 * S, 0.008 * S, 0.020 * S, 0.002 * S, 1, 2.5), matAccent);
    kitCrossH.position.set(-L.drawerW * 0.22, -L.drawerH * 0.22 + 0.045 * S, -L.drawerD * 0.48);
    const kitCrossV = makeMesh('drawer_kit_cross_v', makeRoundedBox(0.020 * S, 0.008 * S, 0.064 * S, 0.002 * S, 1, 2.5), matAccent);
    kitCrossV.position.set(-L.drawerW * 0.22, -L.drawerH * 0.22 + 0.045 * S, -L.drawerD * 0.48);
    const gauzePack = makeMesh('drawer_gauze_pack', makeRoundedBox(0.18 * S, 0.072 * S, 0.14 * S, 0.008 * S, 2, 2.4), matBoxTeal);
    gauzePack.position.set(L.drawerW * 0.22, -L.drawerH * 0.24, -L.drawerD * 0.50);
    gauzePack.rotation.y = 0.06;
    drawerOff.add(drawerBox, drawerFace, drawerAccentStrip, drawerPull, kitBox, kitCrossH, kitCrossV, gauzePack);

    // 4. Upper recessed medicine display carcass
    const upperZ = -(L.cabD - L.upperD) * 0.5;
    const upperBody = markNamedPart(makeMesh(
        'shelf_upper_carcass',
        makeRecessedPanel(L.cabW, L.upperH, L.upperD, L.wallT, L.upperD - L.backT, 0.012 * S, { upAxis: '+z' }),
        matShell
    ));
    upperBody.position.set(0, L.upperBotY + L.upperH * 0.5, upperZ);
    animGroup.add(upperBody);

    const innerW = L.cabW - L.wallT * 2;
    const innerD = L.upperD - L.backT;
    const cavityFrontZ = upperZ + L.upperD * 0.5;
    const cavityBackZ = cavityFrontZ - innerD;
    const cavityCenterZ = (cavityFrontZ + cavityBackZ) * 0.5;

    // Sterile interior LED strip under top soffit
    const ledStrip = makeMesh('shelf_interior_led_strip', makeRoundedBox(innerW * 0.82, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.5), matGlow, false);
    ledStrip.position.set(0, L.upperTopY - L.wallT - 0.008 * S, cavityFrontZ - 0.048 * S);
    animGroup.add(ledStrip);

    // Shared medicine bottle & jar lathe geometries
    const bottleAmberGeo = makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.028 * S, 0.076 * S],
        [0.015 * S, 0.094 * S], [0.015 * S, 0.112 * S], [0, 0.112 * S]
    ], 10);
    const capGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.020 * S], [0, 0.020 * S]], 10);
    const vialGeo = makeLatheProfile([
        [0, 0], [0.021 * S, 0], [0.022 * S, 0.068 * S], [0.012 * S, 0.082 * S], [0.012 * S, 0.096 * S], [0, 0.096 * S]
    ], 10);
    const jarGeo = makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.034 * S, 0.058 * S], [0.026 * S, 0.066 * S], [0.026 * S, 0.080 * S], [0, 0.080 * S]
    ], 10);

    // 5. Dynamic shelf tiers + anti-slip guardrails + medicine inventory
    const usableH = L.upperH - L.wallT * 2;
    const tierStep = usableH / L.shelfTiers;
    const shelfBoardT = 0.022 * S;
    const shelfW = innerW - 0.008 * S;
    const shelfD = innerD - 0.028 * S;

    for (let t = 0; t < L.shelfTiers; t++) {
        const floorY = t === 0
            ? (L.upperBotY + L.wallT)
            : (L.upperBotY + L.wallT + t * tierStep);

        if (t > 0) {
            const board = markNamedPart(makeMesh(
                `shelf_board_tier_${t}`,
                makeRoundedBox(shelfW, shelfBoardT, shelfD, 0.006 * S, 1, 2.5),
                matShell
            ));
            board.position.set(0, floorY - shelfBoardT * 0.5, cavityCenterZ - 0.004 * S);
            animGroup.add(board);
        }

        // Front stainless safety retaining bar
        const railY = floorY + 0.036 * S;
        const railZ = cavityFrontZ - 0.034 * S;
        makeStrutBetween(
            `shelf_rail_tier_${t}`,
            [-shelfW * 0.48, railY, railZ],
            [shelfW * 0.48, railY, railZ],
            0.006 * S, matSteel, { parent: animGroup, embed: 0.008 * S }
        );

        // Populate each tier with medicine bottles, pill jars, cartons & trays
        const cols = Math.max(3, Math.round(shelfW / (0.16 * S)));
        const spanW = shelfW - 0.11 * S;
        for (let c = 0; c < cols; c++) {
            const u = cols === 1 ? 0 : (c / (cols - 1)) - 0.5;
            const px = u * spanW;
            const pz = cavityCenterZ + ((c % 2 === 0 ? 0.025 : -0.022) * S);
            const itemKind = (t * 3 + c) % 4;
            const yawJit = (rand() - 0.5) * 0.18;

            if (itemKind === 0) {
                const b = makeMesh(`med_amber_bottle_t${t}_c${c}`, bottleAmberGeo, matAmber);
                b.position.set(px, floorY, pz);
                const cap = makeMesh(`med_amber_cap_t${t}_c${c}`, capGeo, matBoxWhite);
                cap.position.set(px, floorY + 0.106 * S, pz);
                animGroup.add(b, cap);
            } else if (itemKind === 1) {
                const v = makeMesh(`med_blue_vial_t${t}_c${c}`, vialGeo, matBlueVial);
                v.position.set(px, floorY, pz);
                const cap = makeMesh(`med_blue_cap_t${t}_c${c}`, capGeo, matSteel);
                cap.position.set(px, floorY + 0.090 * S, pz);
                animGroup.add(v, cap);
            } else if (itemKind === 2) {
                const bw = 0.092 * S, bh = 0.068 * S, bd = 0.072 * S;
                const box = makeMesh(`med_carton_t${t}_c${c}`, makeRoundedBox(bw, bh, bd, 0.006 * S, 1, 2.5), c % 2 === 0 ? matBoxWhite : matBoxTeal);
                box.position.set(px, floorY + bh * 0.5, pz);
                box.rotation.y = yawJit;
                const band = makeMesh(`med_carton_band_t${t}_c${c}`, makeRoundedBox(bw + 0.004 * S, 0.016 * S, bd + 0.004 * S, 0.002 * S, 1, 2.5), matAccent);
                band.position.set(px, floorY + bh * 0.58, pz);
                band.rotation.y = yawJit;
                animGroup.add(box, band);
            } else {
                const jar = makeMesh(`med_pill_jar_t${t}_c${c}`, jarGeo, matBoxWhite);
                jar.position.set(px, floorY, pz);
                const lid = makeMesh(`med_pill_lid_t${t}_c${c}`, makeRoundedBox(0.058 * S, 0.018 * S, 0.058 * S, 0.006 * S, 1, 2.5), matTray);
                lid.position.set(px, floorY + 0.084 * S, pz);
                lid.rotation.y = yawJit;
                animGroup.add(jar, lid);
            }
        }

        if (t < 3) {
            addSocket(`shelf_slot_${t + 1}`, animGroup, [0, floorY, cavityCenterZ], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
        }
    }
    bottleAmberGeo.dispose(); capGeo.dispose(); vialGeo.dispose(); jarGeo.dispose();

    // 6. Twin hinged front glass doors (zeroed pivots, outward swing toward +Z)
    const openRad = openAmount * (L.maxDoorDeg * Math.PI / 180);
    const doorGap = 0.008 * S;
    const doorW = (L.cabW - 0.016 * S - doorGap) * 0.5;
    const doorH = L.upperH - 0.018 * S;
    const doorZ = cavityFrontZ + L.doorThick * 0.5 + 0.004 * S;
    const doorCenterY = L.upperBotY + L.upperH * 0.5;
    const hingeGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.052 * S], [0, 0.052 * S]], 8);

    for (const sgn of [1, -1]) {
        const isLeft = sgn > 0;
        const tag = isLeft ? 'l' : 'r';
        const hingeX = sgn * (L.cabW * 0.5 - 0.010 * S);
        const dirInward = -sgn;
        const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, doorCenterY, doorZ], {
            role: 'cabinet_door', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: isLeft ? [0, L.maxDoorDeg] : [-L.maxDoorDeg, 0] },
            defaultOpenRatio: openAmount
        }));
        const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, isLeft ? openRad : -openRad, 0] });

        const midX = dirInward * (doorW * 0.5);
        const outerX = dirInward * (L.doorFrameW * 0.5);
        const innerX = dirInward * (doorW - L.doorFrameW * 0.5);
        const stileH = doorH - L.doorFrameW * 2;
        const railW = doorW;

        const topRail = makeMesh(`door_${tag}_rail_top`, makeRoundedBox(railW, L.doorFrameW, L.doorThick, 0.007 * S, 2, 2.5), matShell);
        topRail.position.set(midX, doorH * 0.5 - L.doorFrameW * 0.5, 0);
        const botRail = makeMesh(`door_${tag}_rail_bot`, makeRoundedBox(railW, L.doorFrameW, L.doorThick, 0.007 * S, 2, 2.5), matShell);
        botRail.position.set(midX, -doorH * 0.5 + L.doorFrameW * 0.5, 0);
        const outerStile = makeMesh(`door_${tag}_stile_outer`, makeRoundedBox(L.doorFrameW, stileH + 0.008 * S, L.doorThick, 0.007 * S, 2, 2.5), matShell);
        outerStile.position.set(outerX, 0, 0);
        const innerStile = makeMesh(`door_${tag}_stile_inner`, makeRoundedBox(L.doorFrameW, stileH + 0.008 * S, L.doorThick, 0.007 * S, 2, 2.5), matShell);
        innerStile.position.set(innerX, 0, 0);

        const glassW = Math.max(0.06 * S, doorW - L.doorFrameW * 2 + 0.012 * S);
        const glassH = Math.max(0.06 * S, doorH - L.doorFrameW * 2 + 0.012 * S);
        const glassPane = makeMesh(`door_${tag}_glass`, makeRoundedBox(glassW, glassH, 0.008 * S, 0.002 * S, 1, 2.6), matGlass, false);
        glassPane.position.set(midX, 0, 0);

        // Vertical stainless pull handle near meeting stile
        const hX = dirInward * (doorW - L.doorFrameW * 0.5);
        const hBar = makeMesh(`door_${tag}_handle`, bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.16 * S, 0.018 * S, 0.005 * S, 2, 2.5)), matSteel);
        hBar.position.set(hX, -0.04 * S, L.doorThick * 0.5 + 0.026 * S);
        for (const sy of [-1, 1]) {
            const stand = makeMesh(`door_${tag}_handle_post_${sy > 0 ? 't' : 'b'}`, makeRoundedBox(0.016 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.5), matSteel);
            stand.position.set(hX, -0.04 * S + sy * 0.058 * S, L.doorThick * 0.5 + 0.012 * S);
            doorOff.add(stand);
        }

        // Twin barrel hinges along outer edge
        for (const hy of [-doorH * 0.34, doorH * 0.34]) {
            const hKnuckle = makeMesh(`door_${tag}_hinge_${hy > 0 ? 't' : 'b'}`, hingeGeo, matSteel);
            hKnuckle.position.set(0, hy - 0.026 * S, -0.004 * S);
            doorOff.add(hKnuckle);
        }

        if (!isLeft) {
            const lockCyl = makeMesh('door_r_lock_cylinder', makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.012 * S], [0, 0.012 * S]], 10), matSteel);
            lockCyl.rotation.x = Math.PI * 0.5;
            lockCyl.position.set(hX, 0.10 * S, L.doorThick * 0.5);
            doorOff.add(lockCyl);
        }

        doorOff.add(topRail, botRail, outerStile, innerStile, glassPane, hBar);
    }
    hingeGeo.dispose();

    // 7. Crown header, pharmacy signboard plaque & asymmetric telemetry monitor pod
    const crownCap = markNamedPart(makeMesh(
        'shelf_crown_header',
        bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.016 * S, L.crownH, L.upperD - 0.016 * S, 0.014 * S, 2, L.smooth)),
        matShell
    ));
    crownCap.position.set(0, L.upperTopY + L.crownH * 0.5, upperZ);
    animGroup.add(crownCap);

    const plaqueW = Math.min(0.68 * S, L.cabW * 0.72);
    const plaqueH = L.crownH * 0.72;
    const plaqueFrame = markNamedPart(makeMesh(
        'shelf_header_plaque',
        makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.006 * S, 2, 2.5),
        matSteel
    ));
    plaqueFrame.position.set(0, L.upperTopY + L.crownH * 0.5, upperZ + (L.upperD - 0.016 * S) * 0.5 + 0.011 * S);
    animGroup.add(plaqueFrame);
    mountSurfaceDecal('shelf_header_sign_decal', plaqueFrame, matHeaderDecal, [plaqueW * 0.92, plaqueH * 0.84], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Asymmetric top-right sterile temp/humidity sensor pod + localized status LED
    const podX = -L.cabW * 0.32;
    const podBase = makeMesh('shelf_sensor_pod', makeRoundedBox(0.15 * S, 0.056 * S, 0.11 * S, 0.010 * S, 2, 2.4), matTrim);
    podBase.position.set(podX, L.crownTopY + 0.024 * S, upperZ + 0.04 * S);
    const podLed = makeMesh('shelf_status_led', new THREE.SphereGeometry(0.016 * S, 10, 8), matGlow, false);
    podLed.position.set(podX + 0.042 * S, L.crownTopY + 0.052 * S, upperZ + 0.068 * S);
    animGroup.add(podBase, podLed);

    // 8. Rear -Z detail (service panel, ventilation louvers, wall-anchor brackets & spec plate)
    const backOuterZ = upperZ - L.upperD * 0.5;
    const rearServicePanel = markNamedPart(makeMesh(
        'shelf_rear_service_panel',
        makeRecessedPanel(L.cabW * 0.62, L.upperH * 0.42, 0.024 * S, 0.020 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' }),
        matSteel
    ));
    rearServicePanel.position.set(0, L.upperBotY + L.upperH * 0.34, backOuterZ - 0.008 * S);
    animGroup.add(rearServicePanel);
    mountSurfaceDecal('shelf_rear_spec_decal', rearServicePanel, matRearDecal, [0.19 * S, 0.19 * S], {
        face: '-z', surfaceOffset: 0.0045
    });

    for (let i = 0; i < 4; i++) {
        const louver = makeMesh(`shelf_rear_louver_${i}`, makeRoundedBox(L.cabW * 0.54, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.5), matTrim);
        louver.position.set(0, L.upperBotY + L.upperH * 0.68 + i * 0.046 * S, backOuterZ - 0.006 * S);
        louver.rotation.x = 0.28;
        animGroup.add(louver);
    }

    for (const sgn of [-1, 1]) {
        const anchor = makeMesh(`shelf_wall_bracket_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.065 * S, 0.065 * S, 0.036 * S, 0.006 * S, 1, 2.5), matSteel);
        anchor.position.set(sgn * (L.cabW * 0.36), L.upperTopY + L.crownH * 0.45, backOuterZ - 0.010 * S);
        animGroup.add(anchor);
    }

    // 9. Sockets & Analytical Collider
    addSocket('top_stack', animGroup, [0, L.crownTopY, upperZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_medicine_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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