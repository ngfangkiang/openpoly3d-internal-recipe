// Asset: medieval_plaster_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Blueprint: 2m grid-locked half-timbered medieval plaster wall with recessed leaded casement window, twin hinged shutters, and optional window flower box.
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Sockets: snap_left, snap_right, window_sill, wall_mount

export const meta = {
    id: 'medieval_plaster_window',
    name: 'Modular Medieval Plaster Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_wall'],
    sceneTags: ['medieval', 'plaster', 'window', 'timber', 'cottage', 'village', 'modular', 'wall'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tudor_cream', options: ['tudor_cream', 'ochre_tavern', 'stone_manor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'corbel_eaves', options: ['corbel_eaves', 'stone_dentil', 'timber_beam'] },
        hasFlowerBox: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.7, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Tudor Cottage Window', values: { colorway: 'tudor_cream', accentColor: '', wallHeight: 3.0, topTrimStyle: 'corbel_eaves', hasFlowerBox: true, openAmount: 0.7, nightMode: false } },
        compact_min: { label: 'Low Shuttered Wall', values: { colorway: 'tudor_cream', accentColor: '', wallHeight: 2.6, topTrimStyle: 'timber_beam', hasFlowerBox: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Manor Casement', values: { colorway: 'stone_manor', accentColor: '', wallHeight: 3.4, topTrimStyle: 'stone_dentil', hasFlowerBox: true, openAmount: 0.9, nightMode: false } },
        night_or_state: { label: 'Warm Tavern Night', values: { colorway: 'ochre_tavern', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'timber_beam', hasFlowerBox: true, openAmount: 0.85, nightMode: true } },
        alt_silhouette: { label: 'Manor Dentil Bare', values: { colorway: 'stone_manor', accentColor: '#FF6B6B', wallHeight: 3.2, topTrimStyle: 'stone_dentil', hasFlowerBox: false, openAmount: 0.45, nightMode: false } }
    },
    relatedAssets: ['medieval_plaster_wall', 'medieval_plaster_door', 'medieval_timber_corner', 'medieval_stone_archway'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob,
        makeGroundFoliageClump, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tudor_cream', 'ochre_tavern', 'stone_manor'], 'tudor_cream');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['corbel_eaves', 'stone_dentil', 'timber_beam'], 'corbel_eaves');
    const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasFlowerBox, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tudor_cream: { plaster: '#EFE5D1', stone: '#7C828C', stoneTrim: '#636A75', timber: '#6B4426', shutter: '#8A5A32', iron: '#353B44', glass: '#8EC8E8', glow: '#FF9E2C', bloom: '#D94B5A', foliage: '#4B8E44' },
        ochre_tavern: { plaster: '#E6C792', stone: '#756F68', stoneTrim: '#5B5650', timber: '#59361C', shutter: '#7A4924', iron: '#2F343C', glass: '#A3D2E8', glow: '#FF9E2C', bloom: '#E88B28', foliage: '#427F3E' },
        stone_manor: { plaster: '#D8D5CE', stone: '#6D7682', stoneTrim: '#525A66', timber: '#4E3828', shutter: '#5F6E5C', iron: '#303640', glass: '#92CCE6', glow: '#FFAF42', bloom: '#7A68C8', foliage: '#3B7A4A' }
    };
    const pal = PALETTES[colorway] || PALETTES.tudor_cream;
    const glowHex = resolveHex(accentColor, pal.glow);
    const bloomHex = resolveHex(accentColor, pal.bloom);

    const winWVal = 0.96;
    const winHVal = clamp(wallHeight * 0.38, 0.96, 1.24, 1.12);
    const dadoHVal = 0.54;
    const corniceHVal = 0.22;
    const winBotYVal = clamp(dadoHVal + 0.44, 0.94, 1.04, 0.98);
    const winTopYVal = winBotYVal + winHVal;
    const headerHVal = Math.max(0.24, wallHeight - corniceHVal - winTopYVal);
    const sidePierWVal = (2.0 - winWVal) * 0.5;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH: dadoHVal,
        corniceH: corniceHVal,
        winW: winWVal,
        winH: winHVal,
        winBotY: winBotYVal,
        winTopY: winTopYVal,
        headerH: headerHVal,
        sidePierW: sidePierWVal,
        timberThick: 0.044,
        timberW: 0.11,
        shutterLeafW: winWVal * 0.5 - 0.012,
        shutterThick: 0.042,
        smooth: roleProfile.smoothness || 2.45
    });

    const matPlaster = makeMat('mat_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.88, metalness: 0.01,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.03,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matStoneTrim = makeMat('mat_stone_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.82, metalness: 0.04,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTimber = makeMat('mat_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matShutter = makeMat('mat_shutter', 'wood_natural', {
        color: pal.shutter, roughness: 0.70, metalness: 0.03,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal'
    });
    const matGlass = makeMat('mat_glass', 'glass_clear', {
        color: nightMode ? glowHex : pal.glass, roughness: 0.12, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matSoil = makeMat('mat_soil', 'stone_mineral', {
        color: '#4B3626', roughness: 0.92, metalness: 0.01, microKind: 'stone'
    });
    const matFoliage = makeMat('mat_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.66, metalness: 0.02
    });
    const matBloom = makeMat('mat_bloom', 'cloth_accent', {
        color: bloomHex, roughness: 0.44, metalness: 0.04
    });

    const matLintelCrest = makeCanvasDecal('mat_lintel_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4A2E17';
        ctx.beginPath();
        ctx.roundRect(14, 18, w - 28, h - 36, 16);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 34);
        ctx.lineTo(w * 0.5 + 34, h * 0.5);
        ctx.lineTo(w * 0.5, h - 34);
        ctx.lineTo(w * 0.5 - 34, h * 0.5);
        ctx.closePath();
        ctx.fillStyle = '#C9963E';
        ctx.fill();
        ctx.fillStyle = '#6B4426';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 13, 0, Math.PI * 2);
        ctx.fill();
        for (const sx of [-1, 1]) {
            ctx.beginPath();
            ctx.arc(w * 0.5 + sx * 68, h * 0.5, 11, 0, Math.PI * 2);
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = 4;
            ctx.stroke();
        }
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tudor_cream;
        const gHex = rHex(applied.accentColor, p.glow);
        const bHex = rHex(applied.accentColor, p.bloom);
        if (matByName.mat_plaster) matByName.mat_plaster.color.set(p.plaster);
        if (matByName.mat_stone) matByName.mat_stone.color.set(p.stone);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_timber) matByName.mat_timber.color.set(p.timber);
        if (matByName.mat_shutter) matByName.mat_shutter.color.set(p.shutter);
        if (matByName.mat_iron) matByName.mat_iron.color.set(p.iron);
        if (matByName.mat_foliage) matByName.mat_foliage.color.set(p.foliage);
        if (matByName.mat_bloom) matByName.mat_bloom.color.set(bHex);
        if (matByName.mat_glass) {
            matByName.mat_glass.color.set(applied.nightMode ? gHex : p.glass);
            setDayEmissive(matByName.mat_glass, gHex, 0.12);
            setNightEmissive(matByName.mat_glass, gHex, 1.35);
        }
    });

    const wallStaticGroup = makeGroup('wall_static_group');
    animGroup.add(wallStaticGroup);

    // Tier 1: Seamless 2m stone dado base + stepped stone water-table cap
    const dadoBase = markNamedPart(makeMesh(
        'wall_dado_base',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    wallStaticGroup.add(dadoBase);

    const dadoCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.056, L.wallD + 0.068, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }));
    const dadoCap = markNamedPart(makeMesh('wall_dado_cap', dadoCapGeo, matStoneTrim));
    dadoCap.position.set(0, L.dadoH + 0.028, 0);
    wallStaticGroup.add(dadoCap);
    dadoCapGeo.dispose();

    // Subtle deterministic protruding ashlar stones (inboard of x = ±0.85m, both front & back)
    const ashlarSpecs = [
        [-0.72, 0.18, L.wallD * 0.5 + 0.020, 0.28, 0.13],
        [0.08, 0.34, L.wallD * 0.5 + 0.020, 0.32, 0.14],
        [0.68, 0.16, L.wallD * 0.5 + 0.020, 0.24, 0.13],
        [-0.64, 0.30, -(L.wallD * 0.5 + 0.020), 0.28, 0.14],
        [0.62, 0.22, -(L.wallD * 0.5 + 0.020), 0.26, 0.13]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const stone = makeMesh(`dado_ashlar_${i + 1}`, makeRoundedBox(aw, ah, 0.024, 0.007, 1, 2.4), matStoneTrim);
        stone.position.set(ax, ay, az);
        stone.rotation.z = (rand() - 0.5) * 0.03;
        wallStaticGroup.add(stone);
    }

    // Tier 2: Non-overlapping stacked plaster core (lower band -> side piers -> header)
    const lowerPlasterH = L.winBotY - (L.dadoH + 0.056);
    const lowerPlaster = markNamedPart(makeMesh(
        'wall_plaster_lower',
        makeRoundedBox(L.wallW, lowerPlasterH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    lowerPlaster.position.set(0, L.dadoH + 0.056 + lowerPlasterH * 0.5, 0);
    wallStaticGroup.add(lowerPlaster);

    const pierGeo = makeRoundedBox(L.sidePierW, L.winH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_plaster_pier_${tag}`, pierGeo, matPlaster));
        pier.position.set(sgn * (L.wallW * 0.5 - L.sidePierW * 0.5), L.winBotY + L.winH * 0.5, 0);
        wallStaticGroup.add(pier);
    }
    pierGeo.dispose();

    const headerPlaster = markNamedPart(makeMesh(
        'wall_plaster_header',
        makeRoundedBox(L.wallW, L.headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    headerPlaster.position.set(0, L.winTopY + L.headerH * 0.5, 0);
    wallStaticGroup.add(headerPlaster);

    // Half-timber framing (front + back, stepped cleanly in Z so crossing beams never Z-fight)
    const timberH = L.wallH - L.corniceH - (L.dadoH + 0.056);
    const timberMidY = L.dadoH + 0.056 + timberH * 0.5;
    const outerPostX = L.wallW * 0.5 - L.timberW * 0.5 - 0.008;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.timberW, timberH, L.wallD + 0.052, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`timber_outer_post_${tag}`, postGeo, matTimber));
        post.position.set(sgn * outerPostX, timberMidY, 0);
        wallStaticGroup.add(post);
    }
    postGeo.dispose();

    const jambPostX = L.winW * 0.5 + 0.048;
    const jambPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096, timberH, L.wallD + 0.044, 0.010, 1, 2.5));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const jPost = markNamedPart(makeMesh(`timber_jamb_post_${tag}`, jambPostGeo, matTimber));
        jPost.position.set(sgn * jambPostX, timberMidY, 0);
        wallStaticGroup.add(jPost);
    }
    jambPostGeo.dispose();

    // Horizontal timber lintel & lower rail (trimmed strictly between outer posts, prouder than plaster, inset from vertical posts)
    const innerSpanW = (outerPostX - L.timberW * 0.5) * 2 - 0.004;
    const lintelBeam = markNamedPart(makeMesh(
        'timber_lintel_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, 0.11, L.wallD + 0.036, 0.010, 1, 2.5)),
        matTimber
    ));
    lintelBeam.position.set(0, L.winTopY + 0.055, 0);
    wallStaticGroup.add(lintelBeam);

    const sillRail = markNamedPart(makeMesh(
        'timber_sill_rail',
        bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, 0.09, L.wallD + 0.034, 0.009, 1, 2.5)),
        matTimber
    ));
    sillRail.position.set(0, L.winBotY - 0.045, 0);
    wallStaticGroup.add(sillRail);

    // Carved oak guild crest decal mounted on front lintel face
    const lintelPlaque = makeMesh(
        'timber_lintel_plaque',
        makeRoundedBox(0.32, 0.095, 0.022, 0.006, 1, 2.4),
        matTimber
    );
    lintelPlaque.position.set(0, L.winTopY + 0.055, L.wallD * 0.5 + 0.022);
    wallStaticGroup.add(lintelPlaque);
    mountSurfaceDecal('lintel_crest_decal', lintelPlaque, matLintelCrest, [0.28, 0.082], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: wallStaticGroup
    });

    // Diagonal medieval half-timber braces in lower side bays (front & back relief)
    const braceLen = Math.hypot(outerPostX - jambPostX - 0.08, lowerPlasterH - 0.12);
    const braceGeo = makeRoundedBox(0.068, braceLen, L.wallD + 0.024, 0.008, 1, 2.4);
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const brace = makeMesh(`timber_knee_brace_${tag}`, braceGeo, matTimber);
        brace.position.set(sgn * (outerPostX + jambPostX) * 0.5, L.dadoH + 0.056 + (lowerPlasterH - 0.09) * 0.5, 0);
        brace.rotation.z = sgn * 0.62;
        wallStaticGroup.add(brace);
    }
    braceGeo.dispose();

    // Recessed casement window box (true architectural recess + leaded glass + mullions)
    const windowAlcove = markNamedPart(makeMesh(
        'window_alcove_frame',
        makeRecessedPanel(L.winW, L.winH, L.wallD - 0.02, 0.055, 0.18, 0.008),
        matTimber
    ));
    windowAlcove.position.set(0, L.winBotY + L.winH * 0.5, 0.004);
    windowAlcove.userData.aoOccluder = false;
    wallStaticGroup.add(windowAlcove);

    // Interior rear window casing (back_34 detail)
    const rearCasing = markNamedPart(makeMesh(
        'window_interior_casing',
        makeRecessedPanel(L.winW + 0.06, L.winH + 0.06, 0.048, 0.06, 0.032, 0.008, { face: '-z' }),
        matTimber
    ));
    rearCasing.position.set(0, L.winBotY + L.winH * 0.5, -(L.wallD * 0.5 + 0.012));
    wallStaticGroup.add(rearCasing);

    const interiorSill = makeMesh(
        'window_interior_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.14, 0.048, 0.11, 0.008, 1, 2.5)),
        matTimber
    );
    interiorSill.position.set(0, L.winBotY - 0.022, -(L.wallD * 0.5 + 0.036));
    wallStaticGroup.add(interiorSill);

    // Interior wrought-iron lantern hook on rear pier (back_34 storytelling)
    const rearHookBase = makeMesh('interior_hook_plate', makeRoundedBox(0.052, 0.14, 0.016, 0.005, 1, 2.4), matIron);
    rearHookBase.position.set(-0.74, L.winBotY + L.winH * 0.65, -(L.wallD * 0.5 + 0.008));
    const rearHookArm = makeMesh('interior_hook_arm', makeRoundedBox(0.022, 0.022, 0.10, 0.005, 1, 2.4), matIron);
    rearHookArm.position.set(-0.74, L.winBotY + L.winH * 0.68, -(L.wallD * 0.5 + 0.052));
    wallStaticGroup.add(rearHookBase, rearHookArm);

    // Leaded glass pane & stepped 3D wood/iron mullions (clean Z stepping >= 0.010m)
    const glassPane = markNamedPart(makeMesh(
        'window_leaded_glass',
        makeRoundedBox(L.winW - 0.09, L.winH - 0.09, 0.020, 0.004, 1, 2.2),
        matGlass,
        false
    ));
    glassPane.position.set(0, L.winBotY + L.winH * 0.5, -0.02);
    wallStaticGroup.add(glassPane);

    const mullionV = makeMesh('window_mullion_center', makeRoundedBox(0.044, L.winH - 0.08, 0.056, 0.006, 1, 2.4), matTimber);
    mullionV.position.set(0, L.winBotY + L.winH * 0.5, -0.006);
    wallStaticGroup.add(mullionV);

    const transomH = makeMesh('window_transom_mid', makeRoundedBox(L.winW - 0.09, 0.036, 0.042, 0.005, 1, 2.4), matTimber);
    transomH.position.set(0, L.winBotY + L.winH * 0.56, -0.012);
    wallStaticGroup.add(transomH);

    const leadBarGeoV = makeRoundedBox(0.014, L.winH - 0.10, 0.032, 0.003, 1, 2.2);
    for (const lx of [-L.winW * 0.23, L.winW * 0.23]) {
        const lBar = makeMesh(`window_lead_v_${lx < 0 ? 'l' : 'r'}`, leadBarGeoV, matIron);
        lBar.position.set(lx, L.winBotY + L.winH * 0.5, -0.018);
        wallStaticGroup.add(lBar);
    }
    leadBarGeoV.dispose();

    const leadBarGeoH = makeRoundedBox(L.winW - 0.10, 0.014, 0.028, 0.003, 1, 2.2);
    for (const ly of [L.winBotY + L.winH * 0.28, L.winBotY + L.winH * 0.80]) {
        const hBar = makeMesh(`window_lead_h_${ly < L.winBotY + L.winH * 0.5 ? 'bot' : 'top'}`, leadBarGeoH, matIron);
        hBar.position.set(0, ly, -0.018);
        wallStaticGroup.add(hBar);
    }
    leadBarGeoH.dispose();

    // Sculpted exterior window sill + twin curved corbel brackets
    const extSill = markNamedPart(makeMesh(
        'window_exterior_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.18, 0.072, 0.20, 0.012, 2, 2.5)),
        matStoneTrim
    ));
    extSill.position.set(0, L.winBotY - 0.036, L.wallD * 0.5 + 0.072);
    wallStaticGroup.add(extSill);

    const corbelPts = [[-0.06, 0.09], [0.08, 0.09], [0.08, 0.02], [0.02, -0.09], [-0.06, -0.09]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.068, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const corbel = makeMesh(`sill_corbel_${tag}`, corbelGeo, matStoneTrim);
        corbel.position.set(sgn * (L.winW * 0.36), L.winBotY - 0.155, L.wallD * 0.5 + 0.056);
        wallStaticGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Tier 3: Seamless 2m cornice + structure-knob topTrimStyle architectural silhouette
    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.092, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matTimber
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    wallStaticGroup.add(cornice);

    if (topTrimStyle === 'corbel_eaves') {
        const eavesCap = markNamedPart(makeMesh(
            'cornice_eaves_cap',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.064, L.wallD + 0.16, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })),
            matTimber
        ));
        eavesCap.position.set(0, L.wallH - 0.032, 0.018);
        wallStaticGroup.add(eavesCap);

        const eaveBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[-0.05, 0.08], [0.08, 0.08], [0.08, 0.02], [0.01, -0.08], [-0.05, -0.08]], 0.058, 0.007, { axis: 'x', cornerRadius: 0.007 }));
        for (let i = 0; i < 5; i++) {
            const bx = -0.82 + i * 0.41;
            const brk = makeMesh(`eaves_corbel_${i + 1}`, eaveBracketGeo, matTimber);
            brk.position.set(bx, L.wallH - L.corniceH - 0.06, L.wallD * 0.5 + 0.045);
            wallStaticGroup.add(brk);
        }
        eaveBracketGeo.dispose();
    } else if (topTrimStyle === 'stone_dentil') {
        const stoneCrown = markNamedPart(makeMesh(
            'cornice_stone_crown',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.074, L.wallD + 0.13, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['x'] })),
            matStoneTrim
        ));
        stoneCrown.position.set(0, L.wallH - 0.037, 0);
        wallStaticGroup.add(stoneCrown);

        const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.082, 0.068, 0.008, 1, 2.5));
        for (let i = 0; i < 7; i++) {
            const dx = -0.84 + i * 0.28;
            const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matStone);
            dentil.position.set(dx, L.wallH - L.corniceH - 0.035, L.wallD * 0.5 + 0.030);
            wallStaticGroup.add(dentil);
        }
        dentilGeo.dispose();
    } else {
        const beamTrim = markNamedPart(makeMesh(
            'cornice_beam_molding',
            bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.052, L.wallD + 0.116, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] })),
            matStoneTrim
        ));
        beamTrim.position.set(0, L.wallH - L.corniceH + 0.026, 0);
        wallStaticGroup.add(beamTrim);
    }

    // Optional structure knob: rustic timber window flower box with herbs & blossoms
    if (hasFlowerBox) {
        const boxGroup = makeGroup('window_flower_box_group');
        const boxY = L.winBotY - 0.04;
        const boxZ = L.wallD * 0.5 + 0.175;
        const trough = markNamedPart(makeMesh(
            'flower_box_trough',
            makeRecessedPanel(L.winW - 0.04, 0.17, 0.19, 0.026, 0.08, 0.008, { face: '+y' }),
            matShutter
        ));
        trough.position.set(0, boxY - 0.055, boxZ);
        boxGroup.add(trough);

        const strapGeo = makeRoundedBox(0.032, 0.18, 0.204, 0.005, 1, 2.4);
        for (const sgn of [-1, 1]) {
            const strap = makeMesh(`flower_box_strap_${sgn < 0 ? 'l' : 'r'}`, strapGeo, matIron);
            strap.position.set(sgn * (L.winW * 0.34), boxY - 0.055, boxZ);
            boxGroup.add(strap);
        }
        strapGeo.dispose();

        const soil = makeMesh('flower_box_soil', makeRoundedBox(L.winW - 0.10, 0.065, 0.135, 0.014, 1, 2.4), matSoil);
        soil.position.set(0, boxY - 0.012, boxZ);
        boxGroup.add(soil);

        const clumpXs = [-0.28, 0.0, 0.28];
        for (let i = 0; i < clumpXs.length; i++) {
            const clump = makeGroundFoliageClump(`flower_herb_clump_${i + 1}`, matFoliage, {
                blades: 7, width: 0.18, height: 0.15, tiltDeg: 24, shadow: true
            });
            clump.position.set(clumpXs[i], boxY + 0.008, boxZ + (rand() - 0.5) * 0.025);
            clump.rotation.y = rand() * Math.PI;
            boxGroup.add(clump);
        }

        const bloomXs = [-0.32, -0.14, 0.02, 0.18, 0.31];
        for (let i = 0; i < bloomXs.length; i++) {
            const rBloom = 0.036 + (i % 2) * 0.008;
            const bloomGeo = makeSmoothBlob(rBloom, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, seed: 41 + i * 7 });
            const bloom = makeMesh(`flower_bloom_${i + 1}`, bloomGeo, matBloom);
            bloom.position.set(bloomXs[i], boxY + 0.09 + (i % 3) * 0.018, boxZ + ((i % 2) * 2 - 1) * 0.026);
            boxGroup.add(bloom);
            bloomGeo.dispose();
        }
        wallStaticGroup.add(boxGroup);
    }

    // Twin Hinged Wooden Shutters (door_l_pivot on -X viewer-left, door_r_pivot on +X viewer-right)
    const shutterH = L.winH - 0.04;
    const shutterHingeZ = L.wallD * 0.5 + 0.034;
    const maxOpenRad = 1.92; // ~110 deg, sweeps cleanly clear of outer timber posts & sill

    const shutterOffsets = [];
    for (const side of ['l', 'r']) {
        const isLeft = side === 'l';
        const sgn = isLeft ? -1 : 1;
        const pivotName = isLeft ? 'door_l_pivot' : 'door_r_pivot';
        const limits = isLeft ? { y: [-115, 0] } : { y: [0, 115] };
        const previewYaw = isLeft ? -openAmount * maxOpenRad : openAmount * maxOpenRad;

        const pivot = markNamedPart(mountPivotAtLocal(
            pivotName,
            animGroup,
            [sgn * (L.winW * 0.5 + 0.008), L.winBotY + 0.02, shutterHingeZ],
            { role: 'door_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: limits, defaultOpenRatio: openAmount }
        ));
        const off = makeOffsetGroup(pivot, `shutter_${side}_offset`, { rot: [0, previewYaw, 0] });
        shutterOffsets.push({ side, off });

        const leafDir = isLeft ? 1 : -1;
        const leafCenterX = leafDir * (L.shutterLeafW * 0.5);
        const leaf = markNamedPart(makeMesh(
            `shutter_leaf_${side}`,
            makeRoundedBox(L.shutterLeafW, shutterH, L.shutterThick, 0.008, 2, 2.4),
            matShutter
        ));
        leaf.position.set(leafCenterX, shutterH * 0.5, 0);
        off.add(leaf);

        // Horizontal Z-frame battens (proud front & back)
        const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterLeafW - 0.024, 0.072, L.shutterThick + 0.018, 0.006, 1, 2.5));
        for (const [bi, byFrac] of [[1, 0.16], [2, 0.84]]) {
            const batten = makeMesh(`shutter_batten_${side}_${bi}`, battenGeo, matTimber);
            batten.position.set(leafCenterX, shutterH * byFrac, 0);
            off.add(batten);
        }
        battenGeo.dispose();

        // Diagonal plank brace
        const diagLen = Math.hypot(L.shutterLeafW * 0.72, shutterH * 0.58);
        const diag = makeMesh(`shutter_diag_${side}`, makeRoundedBox(0.056, diagLen, L.shutterThick + 0.014, 0.005, 1, 2.4), matTimber);
        diag.position.set(leafCenterX, shutterH * 0.5, 0);
        diag.rotation.z = leafDir * 0.42;
        off.add(diag);

        // Wrought-iron strap hinges + knuckle barrel on hinge axis
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterLeafW * 0.62, 0.044, L.shutterThick + 0.026, 0.005, 1, 2.6));
        const knuckleGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.062, 8);
        for (const [hi, hyFrac] of [[1, 0.22], [2, 0.78]]) {
            const strap = makeMesh(`shutter_hinge_strap_${side}_${hi}`, strapGeo, matIron);
            strap.position.set(leafDir * (L.shutterLeafW * 0.31), shutterH * hyFrac, 0);
            off.add(strap);

            const knuckle = makeMesh(`shutter_hinge_pin_${side}_${hi}`, knuckleGeo, matIron);
            knuckle.position.set(0, shutterH * hyFrac, 0);
            off.add(knuckle);
        }
        strapGeo.dispose();
        knuckleGeo.dispose();

        // Iron pull ring near meeting stile
        const rRing = 0.030;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.007, 6, 12);
        const ring = makeMesh(`shutter_pull_ring_${side}`, ringGeo, matIron);
        ring.position.set(leafDir * (L.shutterLeafW - 0.072), shutterH * 0.48, L.shutterThick * 0.5 + 0.014);
        off.add(ring);
        ringGeo.dispose();
    }

    // Standard 2m modular snap sockets + semantic props sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + 0.004, L.wallD * 0.5 + 0.10], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0.74, L.winTopY - 0.16, L.wallD * 0.5 + 0.032], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    // Analytical colliders (static 2m wall + articulated shutter leaves)
    addAutoCollider(wallStaticGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });
    for (const { side, off } of shutterOffsets) {
        addAutoCollider(off, { name: `col_shutter_${side}`, type: 'box', parentNode: off, layer: 'architecture' });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}