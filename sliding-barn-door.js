// Asset: sliding_barn_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m modular farmhouse wall with offset recessed doorway, prismatic-slide barn door, overhead forged-iron rail, and optional gooseneck lamp.

export const meta = {
    id: 'sliding_barn_door',
    name: 'Sliding Barn Door',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'sliding_door', 'tiling_wall'],
    sceneTags: ['barn', 'door', 'sliding', 'farmhouse', 'rustic', 'modular', 'wall', 'timber'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'barn_red', 'weathered_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        braceStyle: { type: 'select', group: 'structure', default: 'x_brace', options: ['z_brace', 'x_brace', 'double_x'] },
        hasBarnLamp: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Oak X-Brace', values: { colorway: 'warm_oak', accentColor: '', wallHeight: 3.0, braceStyle: 'x_brace', hasBarnLamp: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Low Pine Z-Brace', values: { colorway: 'weathered_pine', accentColor: '', wallHeight: 2.6, braceStyle: 'z_brace', hasBarnLamp: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Red Double-X Open', values: { colorway: 'barn_red', accentColor: '', wallHeight: 3.4, braceStyle: 'double_x', hasBarnLamp: true, openAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Night Lantern Ajar', values: { colorway: 'warm_oak', accentColor: '#FF9E2C', wallHeight: 3.0, braceStyle: 'double_x', hasBarnLamp: true, openAmount: 0.6, nightMode: true } },
        alt_silhouette: { label: 'Crimson Z-Brace Loft', values: { colorway: 'barn_red', accentColor: '#FFD166', wallHeight: 3.2, braceStyle: 'z_brace', hasBarnLamp: false, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['timber_plank_wall', 'rustic_barn_window', 'hayloft_ladder_module', 'farmhouse_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'barn_red', 'weathered_pine'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const braceStyle = pick(options.braceStyle, ['z_brace', 'x_brace', 'double_x'], 'x_brace');
    const hasBarnLamp = options.hasBarnLamp !== undefined ? Boolean(options.hasBarnLamp) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, braceStyle, hasBarnLamp, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { wall: '#DDD1BE', trim: '#6E4726', wood: '#9C6B3F', brace: '#7A4F2B', iron: '#2F353D', brass: '#D4A24C', glow: '#FF9E2C' },
        barn_red: { wall: '#D6C8B4', trim: '#5E3A24', wood: '#9E3430', brace: '#7B2624', iron: '#2C3138', brass: '#D8A852', glow: '#FFB347' },
        weathered_pine: { wall: '#C9C4B8', trim: '#5C554B', wood: '#8B7D6B', brace: '#6E6253', iron: '#343B44', brass: '#C69A4B', glow: '#FFAE42' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: 0.36,
        corniceH: 0.18,
        doorW: 0.90,
        doorH: 2.02,
        doorCenterX: -0.36,
        leafW: 0.96,
        leafH: 2.08,
        leafD: 0.062,
        doorZ: 0.208,
        trackY: 2.16,
        trackZ: 0.212,
        trackLen: 1.88,
        maxSlide: 0.84,
        stileW: 0.115,
        railH: 0.125,
        rWheel: 0.062,
        rBolt: 0.013,
        rShade: 0.145,
        rBulb: 0.036,
        smooth: roleProfile.smoothness || 2.45
    });

    const matWall = makeMat('mat_barn_wall', 'stone_mineral', {
        color: pal.wall, roughness: 0.88, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_barn_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.78, metalness: 0.03,
        microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_barn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microKind: 'wood'
    });
    const matBrace = makeMat('mat_barn_brace', 'secondary_trim', {
        color: pal.brace, roughness: 0.75, metalness: 0.03,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_barn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_barn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_barn_glass', 'glass_clear', {
        color: '#CFE8F5', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matLampGlow = makeMat('mat_barn_lamp_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_barn_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2F36';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 18);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.fillStyle = '#F6E8CC';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BARN 04', w * 0.5, h * 0.52, w - 72);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.28, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_barn_wall) matByName.mat_barn_wall.color.set(p.wall);
        if (matByName.mat_barn_trim) matByName.mat_barn_trim.color.set(p.trim);
        if (matByName.mat_barn_wood) matByName.mat_barn_wood.color.set(p.wood);
        if (matByName.mat_barn_brace) matByName.mat_barn_brace.color.set(p.brace);
        if (matByName.mat_barn_iron) matByName.mat_barn_iron.color.set(p.iron);
        if (matByName.mat_barn_brass) matByName.mat_barn_brass.color.set(p.brass);
        if (matByName.mat_barn_lamp_glow) {
            matByName.mat_barn_lamp_glow.color.set(g);
            setDayEmissive(matByName.mat_barn_lamp_glow, g, 0.25);
            setNightEmissive(matByName.mat_barn_lamp_glow, g, 1.65);
        }
    });

    // --- 1. Modular 2.000m Wall Structure (Left Pier, Right Pier, Header, Cornice) ---
    const doorMinX = L.doorCenterX - L.doorW * 0.5;
    const doorMaxX = L.doorCenterX + L.doorW * 0.5;
    const leftPierW = doorMinX - (-L.wallW * 0.5);
    const rightPierW = L.wallW * 0.5 - doorMaxX;
    const shaftH = L.wallH - L.corniceH;

    const leftPier = markNamedPart(makeMesh(
        'wall_pier_left',
        makeRoundedBox(leftPierW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWall
    ));
    leftPier.position.set(-L.wallW * 0.5 + leftPierW * 0.5, shaftH * 0.5, 0);
    animGroup.add(leftPier);

    const rightPier = markNamedPart(makeMesh(
        'wall_pier_right',
        makeRoundedBox(rightPierW, shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWall
    ));
    rightPier.position.set(doorMaxX + rightPierW * 0.5, shaftH * 0.5, 0);
    animGroup.add(rightPier);

    const headerH = shaftH - L.doorH;
    const headerMesh = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.doorW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWall
    ));
    headerMesh.position.set(L.doorCenterX, L.doorH + headerH * 0.5, 0);
    animGroup.add(headerMesh);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.06, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    // Baseboards (strictly inset >= 0.004m from x = ±1.000m)
    const dadoL = makeMesh('wall_dado_left', makeRoundedBox(leftPierW - 0.008, L.dadoH, L.wallD + 0.036, 0.010, 1, L.smooth), matTrim);
    dadoL.position.set(-L.wallW * 0.5 + leftPierW * 0.5 + 0.002, L.dadoH * 0.5, 0);
    const dadoR = makeMesh('wall_dado_right', makeRoundedBox(rightPierW - 0.008, L.dadoH, L.wallD + 0.036, 0.010, 1, L.smooth), matTrim);
    dadoR.position.set(doorMaxX + rightPierW * 0.5 - 0.002, L.dadoH * 0.5, 0);
    animGroup.add(dadoL, dadoR);

    // Front & back horizontal timber wainscot battens on right pier for 4-view detail
    const battenGeo = makeRoundedBox(rightPierW - 0.06, 0.052, 0.022, 0.006, 1, L.smooth);
    for (const [bi, by] of [[1, 0.96], [2, 1.54]]) {
        const bFront = makeMesh(`wall_batten_front_${bi}`, battenGeo, matTrim);
        bFront.position.set(doorMaxX + rightPierW * 0.5, by, L.wallD * 0.5 + 0.006);
        const bBack = makeMesh(`wall_batten_back_${bi}`, battenGeo, matTrim);
        bBack.position.set(doorMaxX + rightPierW * 0.5, by, -(L.wallD * 0.5 + 0.006));
        animGroup.add(bFront, bBack);
    }
    battenGeo.dispose();

    // Recessed vestibule alcove inside doorway (prevents BLIND_SEALED_DOOR)
    const vestibule = markNamedPart(makeMesh(
        'doorway_vestibule',
        makeRecessedPanel(L.doorW - 0.016, L.doorH, 0.25, 0.055, 0.20, 0.008),
        matTrim
    ));
    vestibule.position.set(L.doorCenterX, L.doorH * 0.5, -0.02);
    vestibule.userData.aoOccluder = false;
    animGroup.add(vestibule);

    // Timber doorway casing jambs & lintel
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.doorH + 0.06, L.wallD + 0.032, 0.010, 1, L.smooth));
    const jambL = makeMesh('doorway_jamb_left', jambGeo, matTrim);
    jambL.position.set(doorMinX - 0.036, (L.doorH + 0.06) * 0.5, 0);
    const jambR = makeMesh('doorway_jamb_right', jambGeo, matTrim);
    jambR.position.set(doorMaxX + 0.036, (L.doorH + 0.06) * 0.5, 0);
    jambGeo.dispose();
    const lintel = markNamedPart(makeMesh(
        'doorway_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.doorW + 0.19, 0.11, L.wallD + 0.044, 0.012, 1, L.smooth)),
        matTrim
    ));
    lintel.position.set(L.doorCenterX, L.doorH + 0.055, 0);
    const sillPlate = makeMesh(
        'doorway_threshold',
        makeRoundedBox(L.doorW + 0.06, 0.026, L.wallD + 0.05, 0.006, 1, L.smooth),
        matBrace
    );
    sillPlate.position.set(L.doorCenterX, 0.013, 0);
    animGroup.add(jambL, jambR, lintel, sillPlate);

    // Back-side timber lintel corbels for rear silhouette richness
    const corbelGeo = makeRoundedBox(0.075, 0.14, 0.065, 0.008, 1, L.smooth);
    for (const [ci, cx] of [[1, doorMinX - 0.03], [2, doorMaxX + 0.03]]) {
        const corbel = makeMesh(`rear_lintel_corbel_${ci}`, corbelGeo, matTrim);
        corbel.position.set(cx, L.doorH - 0.04, -(L.wallD * 0.5 + 0.025));
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // --- 2. Overhead Forged-Iron Sliding Track Rail & Floor Guide ---
    const trackBacker = markNamedPart(makeMesh(
        'track_header_board',
        makeRoundedBox(L.trackLen + 0.06, 0.11, 0.028, 0.008, 1, L.smooth),
        matTrim
    ));
    trackBacker.position.set(0, L.trackY, L.wallD * 0.5 + 0.010);
    animGroup.add(trackBacker);

    const trackRail = markNamedPart(makeMesh(
        'sliding_track_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(L.trackLen, 0.052, 0.016, 0.004, 1, 2.8)),
        matIron
    ));
    trackRail.position.set(0, L.trackY, L.trackZ);
    animGroup.add(trackRail);

    const spacerXs = [-0.84, -0.42, 0.0, 0.42, 0.84];
    const boltGeo = makeLatheProfile([[0, 0], [L.rBolt, 0], [L.rBolt, 0.012], [L.rBolt * 0.65, 0.018], [0, 0.018]], 8);
    for (let i = 0; i < spacerXs.length; i++) {
        const sx = spacerXs[i];
        const spacer = makeStrutBetween(
            `track_spacer_${i + 1}`,
            [sx, L.trackY, L.wallD * 0.5 - 0.01],
            [sx, L.trackY, L.trackZ + 0.004],
            0.017,
            matIron,
            { embed: 0.008, radialSeg: 8, parent: animGroup }
        );
        const bolt = makeMesh(`track_lag_bolt_${i + 1}`, boltGeo, matBrass);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(sx, L.trackY, L.trackZ + 0.006);
        animGroup.add(spacer, bolt);
    }
    boltGeo.dispose();

    const stopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.072, 0.044, 0.006, 1, 2.6));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'left' : 'right';
        const endStop = makeMesh(`track_end_stop_${tag}`, stopGeo, matIron);
        endStop.position.set(sgn * (L.trackLen * 0.5 - 0.028), L.trackY + 0.012, L.trackZ + 0.008);
        animGroup.add(endStop);
    }
    stopGeo.dispose();

    const floorGuide = markNamedPart(makeMesh(
        'door_floor_guide',
        bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.044, 0.088, 0.006, 1, 2.6)),
        matIron
    ));
    floorGuide.position.set(doorMaxX - 0.04, 0.022, L.doorZ);
    animGroup.add(floorGuide);

    // --- 3. Sliding Barn Door Leaf (Zeroed Prismatic Slide Pivot) ---
    const doorPivot = markNamedPart(mountPivotAtLocal('door_slide_pivot', animGroup, [L.doorCenterX, 0, L.doorZ], {
        role: 'sliding_door',
        kind: 'prismatic_slide',
        axes: ['x'],
        slideAxis: [1, 0, 0],
        limitsMeters: { x: [0, L.maxSlide] },
        defaultOpenRatio: openAmount
    }));
    const doorOff = makeOffsetGroup(doorPivot, 'door_slide_offset', { rot: [0, 0, 0], pos: [openAmount * L.maxSlide, 0, 0] });

    const leafBotY = 0.022;
    const leafMidY = leafBotY + L.leafH * 0.5;
    const innerW = L.leafW - L.stileW * 2;
    const plankCount = 5;
    const plankW = innerW / plankCount - 0.004;
    const plankH = L.leafH - L.railH * 2 + 0.03;

    for (let i = 0; i < plankCount; i++) {
        const px = -innerW * 0.5 + (i + 0.5) * (innerW / plankCount);
        const pDepth = L.leafD * 0.72 + (rand() - 0.5) * 0.004;
        const plank = makeMesh(
            `door_plank_${i + 1}`,
            makeRoundedBox(plankW, plankH, pDepth, 0.006, 1, L.smooth),
            matWood
        );
        plank.position.set(px, leafMidY, 0);
        plank.rotation.z = (rand() - 0.5) * 0.006;
        doorOff.add(plank);
    }

    // Perimeter stiles & rails (proud of planks on +Z and -Z)
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.leafH, L.leafD, 0.009, 1, L.smooth));
    const stileL = markNamedPart(makeMesh('door_stile_left', stileGeo, matBrace));
    stileL.position.set(-L.leafW * 0.5 + L.stileW * 0.5, leafMidY, 0);
    const stileR = markNamedPart(makeMesh('door_stile_right', stileGeo, matBrace));
    stileR.position.set(L.leafW * 0.5 - L.stileW * 0.5, leafMidY, 0);
    stileGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW + 0.014, L.railH, L.leafD + 0.004, 0.009, 1, L.smooth));
    const topRail = markNamedPart(makeMesh('door_rail_top', railGeo, matBrace));
    topRail.position.set(0, leafBotY + L.leafH - L.railH * 0.5, 0);
    const botRail = makeMesh('door_rail_bottom', railGeo, matBrace);
    botRail.position.set(0, leafBotY + L.railH * 0.5, 0);
    const midRail = makeMesh('door_rail_mid', makeRoundedBox(innerW + 0.014, L.railH * 0.86, L.leafD + 0.004, 0.008, 1, L.smooth), matBrace);
    midRail.position.set(0, leafMidY, 0);
    railGeo.dispose();
    doorOff.add(stileL, stileR, topRail, botRail, midRail);

    // Mount rustic stall plaque decal cleanly on front of unobstructed top rail
    mountSurfaceDecal('door_stall_plaque', topRail, matPlaqueDecal, [0.28, 0.092], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: doorOff
    });

    // Helper to add non-overlapping diagonal brace plank in a rectangular bay
    const addBayDiag = (name, x0, y0, x1, y1, zOff, wBar) => {
        const dx = x1 - x0;
        const dy = y1 - y0;
        const len = Math.hypot(dx, dy);
        const ang = Math.atan2(dy, dx);
        const brace = makeMesh(name, makeRoundedBox(len, wBar, 0.018, 0.005, 1, L.smooth), matBrace);
        brace.position.set((x0 + x1) * 0.5, (y0 + y1) * 0.5, zOff);
        brace.rotation.z = ang;
        doorOff.add(brace);
    };

    const bayHalfW = innerW * 0.5 - 0.018;
    const lowBayBot = leafBotY + L.railH + 0.012;
    const lowBayTop = leafMidY - L.railH * 0.44 - 0.012;
    const upBayBot = leafMidY + L.railH * 0.44 + 0.012;
    const upBayTop = leafBotY + L.leafH - L.railH - 0.012;
    const braceFrontZ = L.leafD * 0.5 - 0.006;

    if (braceStyle === 'z_brace') {
        addBayDiag('door_z_brace_lower', -bayHalfW, lowBayBot, bayHalfW, lowBayTop, braceFrontZ, 0.095);
        addBayDiag('door_z_brace_upper', -bayHalfW, upBayBot, bayHalfW, upBayTop, braceFrontZ, 0.095);
    } else if (braceStyle === 'x_brace') {
        const lowCy = (lowBayBot + lowBayTop) * 0.5;
        addBayDiag('door_x_brace_a', -bayHalfW, lowBayBot, bayHalfW, lowBayTop, braceFrontZ, 0.088);
        addBayDiag('door_x_brace_b1', -bayHalfW, lowBayTop, -0.02, lowCy + 0.02, braceFrontZ + 0.004, 0.082);
        addBayDiag('door_x_brace_b2', 0.02, lowCy - 0.02, bayHalfW, lowBayBot, braceFrontZ + 0.004, 0.082);
        const bossLow = makeMesh('door_x_boss_low', bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.082, 0.022, 0.008, 1, 2.6)), matIron);
        bossLow.position.set(0, lowCy, braceFrontZ + 0.008);
        bossLow.rotation.z = Math.PI * 0.25;
        doorOff.add(bossLow);
        addBayDiag('door_upper_diag', -bayHalfW, upBayBot, bayHalfW, upBayTop, braceFrontZ, 0.084);
    } else {
        const bays = [
            ['low', lowBayBot, lowBayTop],
            ['up', upBayBot, upBayTop]
        ];
        for (const [bTag, yB, yT] of bays) {
            const cy = (yB + yT) * 0.5;
            addBayDiag(`door_dblx_${bTag}_a`, -bayHalfW, yB, bayHalfW, yT, braceFrontZ, 0.082);
            addBayDiag(`door_dblx_${bTag}_b1`, -bayHalfW, yT, -0.02, cy + 0.02, braceFrontZ + 0.004, 0.078);
            addBayDiag(`door_dblx_${bTag}_b2`, 0.02, cy - 0.02, bayHalfW, yB, braceFrontZ + 0.004, 0.078);
            const boss = makeMesh(`door_dblx_boss_${bTag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.078, 0.078, 0.022, 0.008, 1, 2.6)), matIron);
            boss.position.set(0, cy, braceFrontZ + 0.008);
            boss.rotation.z = Math.PI * 0.25;
            doorOff.add(boss);
        }
    }

    // Twin Forged-Iron J-Strap Hangers & Grooved Roller Wheels
    const wheelGeo = makeLatheProfile([
        [0, -0.015], [L.rWheel, -0.015], [L.rWheel, -0.008],
        [L.rWheel * 0.80, -0.005], [L.rWheel * 0.80, 0.005],
        [L.rWheel, 0.008], [L.rWheel, 0.015], [0, 0.015]
    ], 16);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.34, 0.014, 0.005, 1, 2.6));
    const rivetGeo = makeLatheProfile([[0, 0], [L.rBolt * 1.15, 0], [L.rBolt * 1.15, 0.008], [L.rBolt * 0.55, 0.016], [0, 0.016]], 8);
    const hangerXs = [-0.31, 0.31];
    const wheelCenterY = L.trackY + 0.026 + L.rWheel * 0.80;

    for (let i = 0; i < hangerXs.length; i++) {
        const hx = hangerXs[i];
        const tag = i === 0 ? 'left' : 'right';
        const strap = markNamedPart(makeMesh(`hanger_strap_${tag}`, strapGeo, matIron));
        strap.position.set(hx, L.leafH + leafBotY - 0.10, L.leafD * 0.5 + 0.010);
        doorOff.add(strap);

        const wheel = markNamedPart(makeMesh(`hanger_wheel_${tag}`, wheelGeo, matIron));
        wheel.rotation.x = Math.PI * 0.5;
        wheel.position.set(hx, wheelCenterY, L.trackZ - L.doorZ);
        doorOff.add(wheel);

        const axle = makeStrutBetween(
            `hanger_axle_${tag}`,
            [hx, wheelCenterY, L.leafD * 0.5 + 0.020],
            [hx, wheelCenterY, L.trackZ - L.doorZ - 0.018],
            0.014,
            matBrass,
            { embed: 0.006, radialSeg: 8, parent: doorOff }
        );
        doorOff.add(axle);

        for (const [ri, ry] of [[1, L.leafH + leafBotY - 0.07], [2, L.leafH + leafBotY - 0.21]]) {
            const rv = makeMesh(`hanger_bolt_${tag}_${ri}`, rivetGeo, matBrass);
            rv.rotation.x = Math.PI * 0.5;
            rv.position.set(hx, ry, L.leafD * 0.5 + 0.016);
            doorOff.add(rv);
        }
    }
    wheelGeo.dispose();
    strapGeo.dispose();
    rivetGeo.dispose();

    // Chunky Forged-Iron Pull Handle (Front) & Recessed Finger Pull (Rear)
    const handleX = -L.leafW * 0.5 + L.stileW * 0.52;
    const handleY = 1.04;
    const handlePlate = markNamedPart(makeMesh(
        'door_handle_plate',
        bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.28, 0.012, 0.006, 1, 2.6)),
        matIron
    ));
    handlePlate.position.set(handleX, handleY, L.leafD * 0.5 + 0.006);
    const handleGrip = makeMesh(
        'door_handle_grip',
        makeTaperedTube([
            [handleX, handleY - 0.095, L.leafD * 0.5 + 0.008],
            [handleX, handleY - 0.078, L.leafD * 0.5 + 0.056],
            [handleX, handleY + 0.078, L.leafD * 0.5 + 0.056],
            [handleX, handleY + 0.095, L.leafD * 0.5 + 0.008]
        ], [0.013, 0.015, 0.015, 0.013], 14, 8),
        matIron
    );
    const rearPull = makeMesh(
        'door_rear_finger_pull',
        makeRecessedPanel(0.056, 0.16, 0.020, 0.012, 0.012, 0.004, { upAxis: '-z' }),
        matIron
    );
    rearPull.position.set(handleX, handleY, -(L.leafD * 0.5 + 0.002));
    doorOff.add(handlePlate, handleGrip, rearPull);

    // --- 4. Optional Gooseneck Barn Lamp (Above Rail, Zero Door Sweep Interference) ---
    if (hasBarnLamp) {
        const lampX = L.doorCenterX;
        const lampMountY = Math.min(L.wallH - L.corniceH - 0.095, L.trackY + 0.24);
        const wallFrontZ = L.wallD * 0.5;

        const backplateGeo = makeLatheProfile([[0, 0], [0.068, 0], [0.068, 0.014], [0.044, 0.024], [0, 0.024]], 12);
        const backplate = markNamedPart(makeMesh('barn_lamp_backplate', backplateGeo, matIron));
        backplate.rotation.x = Math.PI * 0.5;
        backplate.position.set(lampX, lampMountY, wallFrontZ - 0.004);
        backplateGeo.dispose();

        const armPts = [
            [lampX, lampMountY, wallFrontZ + 0.012],
            [lampX, lampMountY + 0.055, wallFrontZ + 0.11],
            [lampX, lampMountY + 0.065, wallFrontZ + 0.22],
            [lampX, lampMountY - 0.015, wallFrontZ + 0.27]
        ];
        const lampArm = makeMesh('barn_lamp_arm', makeTaperedTube(armPts, [0.014, 0.012, 0.012, 0.013], 14, 8), matIron);

        const shadeY = lampMountY - 0.025;
        const shadeZ = wallFrontZ + 0.27;
        const shadeGeo = makeLatheProfile([
            [0, 0.052], [0.036, 0.052], [0.052, 0.032], [L.rShade, -0.048],
            [L.rShade * 0.96, -0.054], [0.046, 0.024], [0, 0.024]
        ], 18);
        const lampShade = markNamedPart(makeMesh('barn_lamp_shade', shadeGeo, matIron));
        lampShade.position.set(lampX, shadeY, shadeZ);
        shadeGeo.dispose();

        const socketCap = makeMesh('barn_lamp_socket', makeLatheProfile([[0, 0], [0.030, 0], [0.030, 0.034], [0, 0.034]], 10), matBrass);
        socketCap.position.set(lampX, shadeY + 0.024, shadeZ);

        const bulbGeo = makeLatheProfile([
            [0, -L.rBulb * 1.35], [L.rBulb * 0.85, -L.rBulb * 1.05],
            [L.rBulb, -L.rBulb * 0.35], [L.rBulb * 0.58, L.rBulb * 0.45], [0, L.rBulb * 0.55]
        ], 12);
        const lampBulb = markNamedPart(makeMesh('barn_lamp_bulb', bulbGeo, matLampGlow, false));
        lampBulb.position.set(lampX, shadeY - 0.032, shadeZ);
        bulbGeo.dispose();

        const globeGeo = makeLatheProfile([
            [0, -0.088], [0.052, -0.072], [0.058, -0.024], [0.048, 0.014], [0, 0.014]
        ], 14);
        const lampGlobe = makeMesh('barn_lamp_globe', globeGeo, matGlass, false);
        lampGlobe.position.set(lampX, shadeY - 0.012, shadeZ);
        globeGeo.dispose();

        animGroup.add(backplate, lampArm, lampShade, socketCap, lampBulb, lampGlobe);
    }

    // --- 5. Sockets & Analytical Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [doorMaxX + rightPierW * 0.5, 1.48, -L.wallD * 0.5], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(doorOff, { name: 'col_sliding_door', type: 'box', parentNode: doorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}