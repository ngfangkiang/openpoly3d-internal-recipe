// Asset: urban_pool_table | Pack: interior | OpenPoly3D V1.0 Recipe
// Urban industrial-loft bar-box pool table with sliding ball-return tray, coin-op chute, and racked billiard set.

export const meta = {
    id: 'urban_pool_table',
    name: 'Urban Pool Table',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['recreation_table', 'openable_drawer', 'surface_placement'],
    sceneTags: ['pool_table', 'billiards', 'urban', 'lounge', 'bar', 'furniture', 'interior', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_emerald', options: ['classic_emerald', 'midnight_cobalt', 'crimson_loft'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tableLength: { type: 'number', group: 'proportion', default: 2.10, min: 1.75, max: 2.45, step: 0.15 },
        hasPlaySet: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.05, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Emerald Loft', values: { colorway: 'classic_emerald', accentColor: '', tableLength: 2.10, hasPlaySet: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Bar Box', values: { colorway: 'midnight_cobalt', accentColor: '', tableLength: 1.75, hasPlaySet: false, openAmount: 0.0, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Tournament Crimson', values: { colorway: 'crimson_loft', accentColor: '', tableLength: 2.45, hasPlaySet: true, openAmount: 0.8, nightMode: false, scale: 1.05 } },
        night_or_state: { label: 'After-Hours Neon', values: { colorway: 'midnight_cobalt', accentColor: '#00E5FF', tableLength: 2.10, hasPlaySet: true, openAmount: 0.4, nightMode: true, scale: 0.95 } },
        alt_silhouette: { label: 'Clean Lounge Table', values: { colorway: 'crimson_loft', accentColor: '#FF9E2C', tableLength: 2.25, hasPlaySet: false, openAmount: 0.2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['urban_bar_stool', 'wall_cue_rack', 'neon_billiard_lamp', 'lounge_dartboard_cabinet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_emerald', 'midnight_cobalt', 'crimson_loft'], 'classic_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tableLength = clamp(options.tableLength, 1.75, 2.45, 2.10);
    const hasPlaySet = options.hasPlaySet !== undefined ? Boolean(options.hasPlaySet) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.90, 1.05, 1.0);

    setAppliedOptions({ colorway, accentColor, tableLength, hasPlaySet, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        classic_emerald: { felt: '#2E7D52', wood: '#7D4E2B', steel: '#343A44', hardware: '#D4A24C', leather: '#4A2F1D', glow: '#FF9E2C' },
        midnight_cobalt: { felt: '#24589C', wood: '#4E3B31', steel: '#2A303A', hardware: '#C4CED8', leather: '#2E2A2B', glow: '#00E5FF' },
        crimson_loft: { felt: '#8F2938', wood: '#5E3824', steel: '#2D2B30', hardware: '#D9A752', leather: '#3B251B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_emerald;
    const glowHex = resolveHex(accentColor, pal.glow);

    const tableW = tableLength * S;
    const tableD = tableLength * 0.56 * S;
    const tableH = 0.81 * S;
    const railBoxH = 0.14 * S;
    const railBorder = 0.105 * S;
    const recessDepth = 0.042 * S;
    const feltH = 0.016 * S;
    const feltTopY = tableH - recessDepth + feltH + 0.002 * S;
    const cabW = tableW - 0.15 * S;
    const cabD = tableD - 0.15 * S;
    const cabH = 0.20 * S;
    const cabCenterY = tableH - railBoxH + 0.02 * S - cabH * 0.5;

    const L = strictLayout({
        S, tableW, tableD, tableH, railBoxH, railBorder, recessDepth, feltH, feltTopY,
        feltW: tableW - railBorder * 2 - 0.012 * S,
        feltD: tableD - railBorder * 2 - 0.012 * S,
        cabW, cabD, cabH, cabCenterY,
        legH: 0.52 * S,
        rLegBot: 0.036 * S,
        rLegTop: 0.056 * S,
        rPocket: 0.052 * S,
        rBall: 0.0285 * S,
        drawerW: 0.44 * S,
        drawerH: 0.11 * S,
        drawerD: 0.34 * S,
        drawerStroke: 0.24 * S,
        drawerX: cabW * 0.16,
        plaqueW: 0.28 * S,
        plaqueH: 0.085 * S,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matFelt = makeMat('mat_pool_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matWood = makeMat('mat_pool_wood', 'wood_natural', { color: pal.wood, roughness: 0.70, metalness: 0.02 });
    const matSteel = makeMat('mat_pool_steel', 'secondary_trim', { color: pal.steel, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'panel_lines' });
    const matHardware = makeMat('mat_pool_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matLeather = makeMat('mat_pool_leather', 'secondary_trim', { color: pal.leather, roughness: 0.78, metalness: 0.02, microKind: 'leather' });
    const matPocketVoid = makeMat('mat_pool_void', 'stone_mineral', { color: '#181A1F', roughness: 0.92, metalness: 0.0 });
    const matCueWood = makeMat('mat_pool_cue_wood', 'wood_natural', { color: '#D8B484', roughness: 0.58, metalness: 0.02 });
    const matChalk = makeMat('mat_pool_chalk', 'stone_mineral', { color: '#2F6FD6', roughness: 0.90, metalness: 0.0 });
    const matBallCue = makeMat('mat_ball_cue', 'primary_surface', { color: '#FFF6E5', roughness: 0.12, metalness: 0.08 });
    const matBallRed = makeMat('mat_ball_red', 'primary_surface', { color: '#C93B4B', roughness: 0.12, metalness: 0.08 });
    const matBallGold = makeMat('mat_ball_gold', 'primary_surface', { color: '#E8A838', roughness: 0.12, metalness: 0.08 });
    const matBallBlue = makeMat('mat_ball_blue', 'primary_surface', { color: '#2F6FD6', roughness: 0.12, metalness: 0.08 });
    const matBallEight = makeMat('mat_ball_eight', 'primary_surface', { color: '#22262E', roughness: 0.10, metalness: 0.10 });
    const matGlow = makeMat('mat_pool_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_pool_plaque_decal', (ctx, w, h) => {
        ctx.fillStyle = '#232830';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#F3E3C3';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('METRO 8-BALL', w * 0.5, h * 0.42, w - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('URBAN LOFT SERIES', w * 0.5, h * 0.76, w - 48);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.45, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_emerald;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pool_felt) matByName.mat_pool_felt.color.set(p.felt);
        if (matByName.mat_pool_wood) matByName.mat_pool_wood.color.set(p.wood);
        if (matByName.mat_pool_steel) matByName.mat_pool_steel.color.set(p.steel);
        if (matByName.mat_pool_hardware) matByName.mat_pool_hardware.color.set(p.hardware);
        if (matByName.mat_pool_leather) matByName.mat_pool_leather.color.set(p.leather);
        if (matByName.mat_pool_glow) {
            matByName.mat_pool_glow.color.set(g);
            setDayEmissive(matByName.mat_pool_glow, g, 0.22);
            setNightEmissive(matByName.mat_pool_glow, g, 1.55);
        }
    });

    // Primary: Recessed rail frame + plush felt bed + lower industrial cabinet hull
    const railFrame = markNamedPart(makeMesh('pool_rail_frame', bakeConvexEdgeHighlight(makeRecessedPanel(L.tableW, L.railBoxH, L.tableD, L.railBorder, L.recessDepth, 0.012 * S, { upAxis: '+y' })), matWood));
    railFrame.position.set(0, L.tableH - L.railBoxH * 0.5, 0);
    animGroup.add(railFrame);

    const feltBed = markNamedPart(makeMesh('pool_felt_bed', makeRoundedBox(L.feltW, L.feltH, L.feltD, 0.005 * S, 1, 2.6), matFelt));
    feltBed.position.set(0, L.feltTopY - L.feltH * 0.5, 0);
    animGroup.add(feltBed);

    // 6 inner felt cushion bumpers
    const cushH = 0.024 * S;
    const cushD = 0.026 * S;
    const cushY = L.feltTopY + cushH * 0.5 - 0.003 * S;
    const halfSpanW = L.feltW * 0.5 - L.rPocket * 2.15;
    for (const sz of [-1, 1]) {
        for (const sx of [-1, 1]) {
            const cMesh = makeMesh(`pool_cushion_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(halfSpanW, cushH, cushD, 0.006 * S, 1, 2.5), matFelt);
            cMesh.position.set(sx * (L.feltW * 0.25 + 0.004 * S), cushY, sz * (L.feltD * 0.5 - cushD * 0.5 + 0.004 * S));
            animGroup.add(cMesh);
        }
    }
    const endCushLen = L.feltD - L.rPocket * 2.5;
    for (const sx of [-1, 1]) {
        const eMesh = makeMesh(`pool_cushion_end_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(cushD, cushH, endCushLen, 0.006 * S, 1, 2.5), matFelt);
        eMesh.position.set(sx * (L.feltW * 0.5 - cushD * 0.5 + 0.004 * S), cushY, 0);
        animGroup.add(eMesh);
    }

    const cabHull = markNamedPart(makeMesh('pool_cabinet_hull', makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.022 * S, 2, L.smooth), matSteel));
    cabHull.position.set(0, L.cabCenterY, 0);
    animGroup.add(cabHull);

    // Under-rail industrial steel trim band + localized night LED strips
    const trimBand = makeMesh('pool_under_rail_trim', makeRoundedBox(L.tableW - 0.05 * S, 0.024 * S, L.tableD - 0.05 * S, 0.008 * S, 1, 2.6), matHardware);
    trimBand.position.set(0, L.tableH - L.railBoxH - 0.004 * S, 0);
    animGroup.add(trimBand);

    for (const sz of [-1, 1]) {
        const led = makeMesh(`pool_neon_strip_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.cabW * 0.72, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6), matGlow, false);
        led.position.set(0, L.tableH - L.railBoxH - 0.016 * S, sz * (L.cabD * 0.5 + 0.005 * S));
        animGroup.add(led);
    }

    // 4 heavy urban industrial legs + leveling feet + H-stretcher frame
    const legGeo = makeLatheProfile([
        [0, 0], [L.rLegBot * 1.15, 0], [L.rLegBot * 1.15, 0.028 * S],
        [L.rLegBot * 0.85, 0.036 * S], [L.rLegBot * 0.92, 0.08 * S],
        [L.rLegTop, L.legH - 0.04 * S], [L.rLegTop * 1.16, L.legH - 0.03 * S],
        [L.rLegTop * 1.16, L.legH], [0, L.legH]
    ], 8);
    const footGeo = makeLatheProfile([[0, 0], [L.rLegBot * 1.28, 0], [L.rLegBot * 1.22, 0.026 * S], [0, 0.026 * S]], 8);
    const legX = L.cabW * 0.5 - 0.12 * S;
    const legZ = L.cabD * 0.5 - 0.11 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const leg = markNamedPart(makeMesh(`pool_leg_${tag}`, legGeo, matSteel));
            leg.position.set(sx * legX, 0, sz * legZ);
            const foot = makeMesh(`pool_foot_${tag}`, footGeo, matHardware);
            foot.position.set(sx * legX, 0, sz * legZ);
            animGroup.add(leg, foot);
        }
        makeStrutBetween(`pool_stretcher_side_${sx > 0 ? 'l' : 'r'}`, [sx * legX, 0.16 * S, -legZ], [sx * legX, 0.16 * S, legZ], 0.020 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    }
    makeStrutBetween('pool_stretcher_cross', [-legX, 0.16 * S, 0], [legX, 0.16 * S, 0], 0.022 * S, matSteel, { parent: animGroup, embed: 0.02 * S });
    legGeo.dispose(); footGeo.dispose();

    // 6 Cast-Metal Pocket Castings, dark recessed holes, and leather drop-baskets
    const pocketHoleGeo = makeLatheProfile([[0, 0], [L.rPocket, 0], [L.rPocket, 0.008 * S], [0, 0.008 * S]], 12);
    const pocketBasketGeo = makeLatheProfile([
        [0, 0], [L.rPocket * 0.72, 0], [L.rPocket * 0.92, 0.06 * S],
        [L.rPocket * 1.04, 0.13 * S], [0, 0.13 * S]
    ], 10);
    const cornerPositions = [
        [1, 1, 'lf'], [-1, 1, 'rf'], [1, -1, 'lb'], [-1, -1, 'rb']
    ];
    for (const [sx, sz, tag] of cornerPositions) {
        const px = sx * (L.feltW * 0.5 - 0.015 * S);
        const pz = sz * (L.feltD * 0.5 - 0.015 * S);
        const hole = makeMesh(`pool_pocket_hole_${tag}`, pocketHoleGeo, matPocketVoid, false);
        hole.position.set(px, L.feltTopY - 0.002 * S, pz);
        const cap = markNamedPart(makeMesh(`pool_pocket_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.028 * S, 0.145 * S, 0.012 * S, 2, 2.4)), matHardware));
        cap.position.set(sx * (L.tableW * 0.5 - 0.064 * S), L.tableH + 0.002 * S, sz * (L.tableD * 0.5 - 0.064 * S));
        const basket = makeMesh(`pool_pocket_basket_${tag}`, pocketBasketGeo, matLeather);
        basket.position.set(sx * (L.tableW * 0.5 - 0.095 * S), L.tableH - L.railBoxH - 0.11 * S, sz * (L.tableD * 0.5 - 0.095 * S));
        animGroup.add(hole, cap, basket);
    }
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'mf' : 'mb';
        const hole = makeMesh(`pool_pocket_hole_${tag}`, pocketHoleGeo, matPocketVoid, false);
        hole.position.set(0, L.feltTopY - 0.002 * S, sz * (L.feltD * 0.5 - 0.008 * S));
        const cap = markNamedPart(makeMesh(`pool_pocket_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.024 * S, 0.115 * S, 0.010 * S, 2, 2.5)), matHardware));
        cap.position.set(0, L.tableH + 0.002 * S, sz * (L.tableD * 0.5 - 0.052 * S));
        animGroup.add(hole, cap);
    }
    pocketHoleGeo.dispose(); pocketBasketGeo.dispose();

    // Rail diamond sights (12 brass inlays on top of rails)
    const sightGeo = makeRoundedBox(0.018 * S, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.6);
    for (const sz of [-1, 1]) {
        for (const f of [-0.36, -0.18, 0.18, 0.36]) {
            const sMesh = makeMesh(`pool_sight_${sz > 0 ? 'f' : 'b'}_${Math.round((f + 1) * 10)}`, sightGeo, matHardware, false);
            sMesh.position.set(f * L.tableW, L.tableH + 0.002 * S, sz * (L.tableD * 0.5 - L.railBorder * 0.5));
            sMesh.rotation.y = Math.PI * 0.25;
            animGroup.add(sMesh);
        }
    }
    for (const sx of [-1, 1]) {
        for (const f of [-0.22, 0.22]) {
            const sMesh = makeMesh(`pool_sight_end_${sx > 0 ? 'l' : 'r'}_${f > 0 ? '1' : '0'}`, sightGeo, matHardware, false);
            sMesh.position.set(sx * (L.tableW * 0.5 - L.railBorder * 0.5), L.tableH + 0.002 * S, f * L.tableD);
            sMesh.rotation.y = Math.PI * 0.25;
            animGroup.add(sMesh);
        }
    }
    sightGeo.dispose();

    // Front (+Z) Coin-Op Chute & Urban Brand Plaque
    const coinX = -L.cabW * 0.26;
    const coinBox = markNamedPart(makeMesh('pool_coin_op_box', makeRecessedPanel(0.22 * S, 0.135 * S, 0.048 * S, 0.022 * S, 0.020 * S, 0.006 * S), matHardware));
    coinBox.position.set(coinX, L.cabCenterY, L.cabD * 0.5 + 0.014 * S);
    const coinSlide = makeMesh('pool_coin_push_bar', makeRoundedBox(0.11 * S, 0.024 * S, 0.055 * S, 0.006 * S, 1, 2.5), matSteel);
    coinSlide.position.set(coinX, L.cabCenterY - 0.015 * S, L.cabD * 0.5 + 0.042 * S);
    const coinLed = makeMesh('pool_coin_led', makeRoundedBox(0.032 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5), matGlow, false);
    coinLed.position.set(coinX, L.cabCenterY + 0.036 * S, L.cabD * 0.5 + 0.036 * S);
    animGroup.add(coinBox, coinSlide, coinLed);

    const plaqueFrame = markNamedPart(makeMesh('pool_brand_plaque', makeRoundedBox(L.plaqueW, L.plaqueH, 0.018 * S, 0.005 * S, 1, 2.6), matHardware));
    mountOnBounds(plaqueFrame, cabHull, '+z', 0.002 * S, [-L.cabW * 0.02, 0.012 * S, 0], animGroup);
    mountSurfaceDecal('pool_brand_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.84], { face: '+z', surfaceOffset: 0.0045 });

    // Rear (-Z) Service Access Panel & Internal Ball-Return Chute Pipe (Back 3/4 polish)
    const rearPanel = markNamedPart(makeMesh('pool_rear_service_panel', makeRecessedPanel(L.cabW * 0.46, L.cabH * 0.68, 0.032 * S, 0.024 * S, 0.016 * S, 0.005 * S), matSteel));
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.cabCenterY, -L.cabD * 0.5 - 0.004 * S);
    animGroup.add(rearPanel);
    for (const sx of [-1, 1]) {
        const bolt = makeMesh(`pool_rear_bolt_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.5), matHardware);
        bolt.position.set(sx * (L.cabW * 0.28), L.cabCenterY, -L.cabD * 0.5 - 0.008 * S);
        animGroup.add(bolt);
    }
    makeStrutBetween('pool_return_chute_pipe', [-L.cabW * 0.34, L.cabCenterY - 0.08 * S, -L.cabD * 0.25], [L.drawerX, L.cabCenterY - 0.09 * S, L.cabD * 0.22], 0.034 * S, matSteel, { parent: animGroup, embed: 0.02 * S });

    // Sliding Front Ball-Return & Accessory Drawer (prismatic_slide via makeOffsetGroup)
    const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_ball_return_pivot', animGroup, [L.drawerX, L.cabCenterY - 0.01 * S, L.cabD * 0.5], {
        role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
    }));
    const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
    const drawerTray = markNamedPart(makeMesh('pool_return_tray_box', makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' }), matSteel));
    drawerTray.position.set(0, 0, -L.drawerD * 0.5);
    const drawerFace = makeMesh('pool_return_tray_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.02 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.008 * S, 2, 2.5)), matWood);
    drawerFace.position.set(0, 0, 0.008 * S);
    const drawerPull = makeMesh('pool_return_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matHardware);
    drawerPull.position.set(0, 0, 0.028 * S);
    drawerOff.add(drawerTray, drawerFace, drawerPull);

    const ballGeo = new THREE.SphereGeometry(L.rBall, 10, 8);
    const trayBallMats = [matBallRed, matBallGold, matBallBlue];
    for (let i = 0; i < 3; i++) {
        const b = makeMesh(`pool_tray_ball_${i}`, ballGeo, trayBallMats[i]);
        b.position.set((i - 1) * (L.rBall * 2.35), -L.drawerH * 0.5 + 0.022 * S + L.rBall, -L.drawerD * 0.42);
        drawerOff.add(b);
    }

    // Play Set (structure knob): Racked billiard balls, wooden triangle rack, cue ball, chalk cubes, and 2 pool cues
    if (hasPlaySet) {
        const rackX = L.feltW * 0.22;
        const ballY = L.feltTopY + L.rBall - 0.001 * S;
        const dx = L.rBall * 1.76;
        const dz = L.rBall * 2.04;
        const rackLayout = [
            [0, 0, matBallGold],
            [1, -0.5, matBallBlue], [1, 0.5, matBallRed],
            [2, -1.0, matBallRed], [2, 0, matBallEight], [2, 1.0, matBallGold],
            [3, -1.5, matBallBlue], [3, -0.5, matBallGold], [3, 0.5, matBallBlue], [3, 1.5, matBallRed]
        ];
        rackLayout.forEach(([row, col, mat], idx) => {
            const bm = makeMesh(`pool_ball_rack_${idx}`, ballGeo, mat);
            bm.position.set(rackX + row * dx, ballY, col * dz);
            animGroup.add(bm);
        });

        const cueBall = markNamedPart(makeMesh('pool_cue_ball', ballGeo, matBallCue));
        cueBall.position.set(-L.feltW * 0.26, ballY, 0.03 * S);
        animGroup.add(cueBall);

        // Wooden triangle rack surrounding the 10 balls
        const triY = L.feltTopY + 0.015 * S;
        const apex = [rackX - L.rBall * 2.2, triY, 0];
        const backL = [rackX + 3 * dx + L.rBall * 1.45, triY, 2.25 * dz];
        const backR = [rackX + 3 * dx + L.rBall * 1.45, triY, -2.25 * dz];
        makeStrutBetween('pool_rack_bar_1', apex, backL, 0.011 * S, matWood, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('pool_rack_bar_2', apex, backR, 0.011 * S, matWood, { parent: animGroup, embed: 0.008 * S });
        makeStrutBetween('pool_rack_bar_3', backL, backR, 0.011 * S, matWood, { parent: animGroup, embed: 0.008 * S });

        // 2 Sculpted Pool Cues (1 resting diagonally across corner for hero asymmetry, 1 along rear rail)
        const cueLen = 1.38 * S;
        const cueGeo = makeLatheProfile([
            [0, 0], [0.016 * S, 0], [0.015 * S, 0.36 * S],
            [0.011 * S, 0.92 * S], [0.007 * S, cueLen - 0.02 * S],
            [0.0065 * S, cueLen], [0, cueLen]
        ], 8);
        const cue1 = markNamedPart(makeMesh('pool_cue_hero', cueGeo, matCueWood));
        cue1.position.set(-L.tableW * 0.38, L.tableH + 0.015 * S, L.tableD * 0.44);
        cue1.rotation.set(0, 0.24, -Math.PI * 0.5);
        const cue2 = makeMesh('pool_cue_spare', cueGeo, matCueWood);
        cue2.position.set(-L.tableW * 0.34, L.tableH + 0.015 * S, -L.tableD * 0.5 + L.railBorder * 0.5);
        cue2.rotation.set(0, 0.02, -Math.PI * 0.5);
        animGroup.add(cue1, cue2);
        cueGeo.dispose();

        // 2 Chalk cubes on corners with subtle organic micro-tilt
        const chalkGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.024 * S, 0.003 * S, 1, 2.5);
        const chalk1 = makeMesh('pool_chalk_1', chalkGeo, matChalk);
        chalk1.position.set(L.tableW * 0.32, L.tableH + 0.012 * S, L.tableD * 0.5 - L.railBorder * 0.48);
        chalk1.rotation.y = (rand() - 0.5) * 0.6;
        const chalk2 = makeMesh('pool_chalk_2', chalkGeo, matChalk);
        chalk2.position.set(-L.tableW * 0.28, L.tableH + 0.012 * S, -L.tableD * 0.5 + L.railBorder * 0.48);
        chalk2.rotation.y = (rand() - 0.5) * 0.6;
        animGroup.add(chalk1, chalk2);
        chalkGeo.dispose();
    }
    ballGeo.dispose();

    addSocket('tabletop_center', animGroup, [0, L.feltTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.drawerD * 0.45], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_pool_table_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}