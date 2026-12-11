// Asset: modular_wooden_tavern_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Half-timbered 2m modular tavern wall with stone dado, recessed leaded window, hinged shutters, and wrought-iron lantern.

export const meta = {
    id: 'modular_wooden_tavern_wall',
    name: 'Modular Wooden Tavern Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_wall', 'tavern_facade'],
    sceneTags: ['tavern', 'wooden', 'wall', 'modular', 'medieval', 'half_timber', 'inn'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'smoked_pine', 'stone_inn'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'corbel_eaves', options: ['corbel_eaves', 'beam_dentil', 'plain_fascia'] },
        hasTavernLantern: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Oak Tavern Wall',
            values: { colorway: 'warm_oak', accentColor: '', wallHeight: 3.0, topTrimStyle: 'corbel_eaves', hasTavernLantern: true, openAmount: 0.35, nightMode: false }
        },
        compact_min: {
            label: 'Low Shuttered Wall',
            values: { colorway: 'warm_oak', accentColor: '', wallHeight: 2.6, topTrimStyle: 'plain_fascia', hasTavernLantern: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Stone Inn Facade',
            values: { colorway: 'stone_inn', accentColor: '', wallHeight: 3.4, topTrimStyle: 'corbel_eaves', hasTavernLantern: true, openAmount: 0.9, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Tavern Night',
            values: { colorway: 'smoked_pine', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'beam_dentil', hasTavernLantern: true, openAmount: 0.6, nightMode: true }
        },
        alt_silhouette: {
            label: 'Smoked Pine Dentil Wall',
            values: { colorway: 'smoked_pine', accentColor: '#E8A848', wallHeight: 3.2, topTrimStyle: 'beam_dentil', hasTavernLantern: false, openAmount: 0.75, nightMode: false }
        }
    },
    relatedAssets: ['modular_wooden_tavern_door', 'modular_wooden_tavern_corner', 'medieval_tavern_signpost', 'stylized_oak_bar_counter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'smoked_pine', 'stone_inn'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['corbel_eaves', 'beam_dentil', 'plain_fascia'], 'corbel_eaves');
    const hasTavernLantern = options.hasTavernLantern !== undefined ? Boolean(options.hasTavernLantern) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasTavernLantern, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: { plaster: '#E8DAC2', timber: '#8B5A32', darkWood: '#5E3A1E', stone: '#7C828B', iron: '#343A43', brass: '#D4A24C', glow: '#FF9E2C' },
        smoked_pine: { plaster: '#D5C9B4', timber: '#63432B', darkWood: '#422B1A', stone: '#686F78', iron: '#2C313A', brass: '#C79642', glow: '#FF9E2C' },
        stone_inn: { plaster: '#DCD6CA', timber: '#7A5434', darkWood: '#513620', stone: '#8B877E', iron: '#3A4049', brass: '#D8AB54', glow: '#FFB347' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.32,
        dadoH: 0.56,
        dadoCapH: 0.08,
        corniceH: 0.22,
        winW: 0.96,
        winH: 0.94,
        winBotY: 1.16,
        winTopY: 2.10,
        postW: 0.14,
        postInsetX: 0.92,
        shutterThick: 0.044,
        rPullRing: 0.032,
        rLantern: 0.088,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const matPlaster = makeMat('mat_tavern_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.86, metalness: 0.01, microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matTimber = makeMat('mat_tavern_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matDarkWood = makeMat('mat_tavern_dark_wood', 'secondary_trim', {
        color: pal.darkWood, roughness: 0.70, metalness: 0.04, microKind: 'wood', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_tavern_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_tavern_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_tavern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_tavern_glass', 'glass_clear', {
        color: '#E8C58E', roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    const matFlame = makeMat('mat_tavern_flame', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_tavern_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4B2E17';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 22);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.stroke();

        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.roundRect(w * 0.32, h * 0.34, w * 0.34, h * 0.40, 12);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.67, h * 0.54, w * 0.10, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.40, h * 0.32, w * 0.08, 0, Math.PI * 2);
        ctx.arc(w * 0.50, h * 0.29, w * 0.09, 0, Math.PI * 2);
        ctx.arc(w * 0.58, h * 0.32, w * 0.075, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 26px serif';
        ctx.textAlign = 'center';
        ctx.fillText('ALE HOUSE', w * 0.5, h * 0.87, w * 0.76);
    }, { width: 256, height: 256, roughness: 0.64, metalness: 0.06, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tavern_plaster) matByName.mat_tavern_plaster.color.set(p.plaster);
        if (matByName.mat_tavern_timber) matByName.mat_tavern_timber.color.set(p.timber);
        if (matByName.mat_tavern_dark_wood) matByName.mat_tavern_dark_wood.color.set(p.darkWood);
        if (matByName.mat_tavern_stone) matByName.mat_tavern_stone.color.set(p.stone);
        if (matByName.mat_tavern_iron) matByName.mat_tavern_iron.color.set(p.iron);
        if (matByName.mat_tavern_brass) matByName.mat_tavern_brass.color.set(p.brass);
        if (matByName.mat_tavern_glass) {
            setDayEmissive(matByName.mat_tavern_glass, g, 0.12);
            setNightEmissive(matByName.mat_tavern_glass, g, 1.15);
        }
        if (matByName.mat_tavern_flame) {
            matByName.mat_tavern_flame.color.set(g);
            setDayEmissive(matByName.mat_tavern_flame, g, 0.40);
            setNightEmissive(matByName.mat_tavern_flame, g, 1.65);
        }
    });

    // ---- 1. Primary 3-Tier Seamless 2.000m Wall Shell ----
    const dadoBase = markNamedPart(makeMesh(
        'wall_stone_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const dadoCap = markNamedPart(makeMesh(
        'wall_dado_cap',
        makeRoundedBox(L.wallW, L.dadoCapH, L.wallD + 0.07, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matDarkWood
    ));
    dadoCap.position.set(0, L.dadoH + L.dadoCapH * 0.5, 0);
    animGroup.add(dadoCap);

    const midBotY = L.dadoH + L.dadoCapH;
    const midTopY = L.wallH - L.corniceH;

    const lowerWallH = L.winBotY - midBotY;
    const lowerWall = markNamedPart(makeMesh(
        'wall_plaster_lower',
        makeRoundedBox(L.wallW, lowerWallH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    lowerWall.position.set(0, midBotY + lowerWallH * 0.5, 0);
    animGroup.add(lowerWall);

    const sidePierW = (L.wallW - L.winW) * 0.5;
    const pierGeo = makeRoundedBox(sidePierW, L.winH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pier = markNamedPart(makeMesh(`wall_plaster_pier_${tag}`, pierGeo, matPlaster));
        pier.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(pier);
    }
    pierGeo.dispose();

    const upperWallH = midTopY - L.winTopY;
    const upperWall = markNamedPart(makeMesh(
        'wall_plaster_upper',
        makeRoundedBox(L.wallW, upperWallH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    upperWall.position.set(0, L.winTopY + upperWallH * 0.5, 0);
    animGroup.add(upperWall);

    const topBeam = markNamedPart(makeMesh(
        'wall_top_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.09, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matDarkWood
    ));
    topBeam.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(topBeam);

    // ---- 2. Secondary Half-Timber Frame & Structural Bracing (Front & Back) ----
    const postH = midTopY - midBotY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.wallD + 0.048, 0.012, 1, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`timber_corner_post_${tag}`, postGeo, matTimber));
        post.position.set(sgn * L.postInsetX, midBotY + postH * 0.5, 0);
        animGroup.add(post);
    }
    postGeo.dispose();

    const sillBeam = markNamedPart(makeMesh(
        'timber_sill_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(1.98, 0.09, L.wallD + 0.072, 0.012, 1, L.smooth)),
        matTimber
    ));
    sillBeam.position.set(0, L.winBotY - 0.035, 0);
    animGroup.add(sillBeam);

    const headerBeam = markNamedPart(makeMesh(
        'timber_header_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(1.98, 0.10, L.wallD + 0.072, 0.012, 1, L.smooth)),
        matTimber
    ));
    headerBeam.position.set(0, L.winTopY + 0.045, 0);
    animGroup.add(headerBeam);

    const jambGeo = makeRoundedBox(0.085, L.winH + 0.02, L.wallD + 0.056, 0.010, 1, L.smooth);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const jamb = makeMesh(`timber_window_jamb_${tag}`, jambGeo, matTimber);
        jamb.position.set(sgn * (L.winW * 0.5 + 0.038), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(jamb);
    }
    jambGeo.dispose();

    // Diagonal Tudor timber braces on both +Z front and -Z back faces
    const braceZ = L.wallD * 0.5 + 0.012;
    const braceSpecs = [
        { name: 'timber_brace_bot_l_f', a: [-0.86, midBotY + 0.03, braceZ], b: [-0.36, L.winBotY - 0.05, braceZ] },
        { name: 'timber_brace_bot_r_f', a: [0.86, midBotY + 0.03, braceZ], b: [0.36, L.winBotY - 0.05, braceZ] },
        { name: 'timber_brace_bot_l_b', a: [-0.86, midBotY + 0.03, -braceZ], b: [-0.36, L.winBotY - 0.05, -braceZ] },
        { name: 'timber_brace_bot_r_b', a: [0.86, midBotY + 0.03, -braceZ], b: [0.36, L.winBotY - 0.05, -braceZ] },
        { name: 'timber_brace_top_l_f', a: [-0.86, L.winTopY + 0.07, braceZ], b: [-0.46, midTopY - 0.03, braceZ] },
        { name: 'timber_brace_top_r_f', a: [0.86, L.winTopY + 0.07, braceZ], b: [0.46, midTopY - 0.03, braceZ] },
        { name: 'timber_brace_top_l_b', a: [-0.86, L.winTopY + 0.07, -braceZ], b: [-0.46, midTopY - 0.03, -braceZ] },
        { name: 'timber_brace_top_r_b', a: [0.86, L.winTopY + 0.07, -braceZ], b: [0.46, midTopY - 0.03, -braceZ] }
    ];
    for (const bs of braceSpecs) {
        makeStrutBetween(bs.name, bs.a, bs.b, [0.036, 0.036], matTimber, { embed: 0.02, radialSeg: 6, parent: animGroup });
    }

    // Rear horizontal wainscot rail for back_34 richness
    const backMidRail = makeMesh('timber_back_center_post', makeRoundedBox(0.09, lowerWallH, 0.044, 0.008, 1, L.smooth), matTimber);
    backMidRail.position.set(0, midBotY + lowerWallH * 0.5, -L.wallD * 0.5 - 0.008);
    animGroup.add(backMidRail);

    // ---- 3. Recessed Leaded-Glass Tavern Window Bay ----
    const winCenterY = L.winBotY + L.winH * 0.5;
    const windowRecess = markNamedPart(makeMesh(
        'window_recess_bay',
        makeRecessedPanel(L.winW - 0.01, L.winH - 0.01, 0.24, 0.065, 0.20, 0.010),
        matDarkWood
    ));
    windowRecess.position.set(0, winCenterY, -0.01);
    windowRecess.userData.aoOccluder = false;
    animGroup.add(windowRecess);

    const glassPane = markNamedPart(makeMesh(
        'window_leaded_glass',
        makeRoundedBox(L.winW - 0.14, L.winH - 0.14, 0.024, 0.004, 1, 2.2),
        matGlass,
        false
    ));
    glassPane.position.set(0, winCenterY, -0.055);
    animGroup.add(glassPane);

    // Stepped window mullions (distinct Z offsets prevent Z-fighting)
    const muntinV = makeMesh('window_muntin_v', makeRoundedBox(0.038, L.winH - 0.12, 0.032, 0.006, 1, L.smooth), matDarkWood);
    muntinV.position.set(0, winCenterY, -0.034);
    const muntinH = makeMesh('window_muntin_h', makeRoundedBox(L.winW - 0.12, 0.036, 0.032, 0.006, 1, L.smooth), matDarkWood);
    muntinH.position.set(0, winCenterY + 0.04, -0.024);
    animGroup.add(muntinV, muntinH);

    const rearFrame = makeMesh(
        'window_rear_casing',
        makeRecessedPanel(L.winW - 0.01, L.winH - 0.01, 0.06, 0.065, 0.035, 0.008, { face: '-z' }),
        matDarkWood
    );
    rearFrame.position.set(0, winCenterY, -L.wallD * 0.5 + 0.02);
    animGroup.add(rearFrame);

    const sillLedge = markNamedPart(makeMesh(
        'window_front_sill_ledge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.18, 0.064, 0.14, 0.012, 1, L.smooth)),
        matDarkWood
    ));
    sillLedge.position.set(0, L.winBotY - 0.018, L.wallD * 0.5 + 0.052);
    animGroup.add(sillLedge);

    // ---- 4. Twin Hinged Wooden Shutters (Zeroed Rest Pose + Offset Sink) ----
    const shutterW = L.winW * 0.5 - 0.014;
    const shutterH = L.winH - 0.04;
    const hingeZ = L.wallD * 0.5 + 0.026;
    const openRad = openAmount * 2.15;

    const shutterSpecs = [
        {
            name: 'door_l_pivot',
            offName: 'shutter_l_open_offset',
            tag: 'l',
            hingeX: -L.winW * 0.5,
            dir: 1,
            limitsY: [-135, 0],
            rotY: -openRad
        },
        {
            name: 'door_r_pivot',
            offName: 'shutter_r_open_offset',
            tag: 'r',
            hingeX: L.winW * 0.5,
            dir: -1,
            limitsY: [0, 135],
            rotY: openRad
        }
    ];

    const ringGeo = new THREE.TorusGeometry(L.rPullRing, 0.008, 6, 12);
    for (const sh of shutterSpecs) {
        const pivot = markNamedPart(mountPivotAtLocal(sh.name, animGroup, [sh.hingeX, winCenterY, hingeZ], {
            role: 'shutter_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: sh.limitsY },
            defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, sh.offName, { rot: [0, sh.rotY, 0] });

        const leaf = markNamedPart(makeMesh(
            `shutter_leaf_${sh.tag}`,
            makeRoundedBox(shutterW, shutterH, L.shutterThick, 0.009, 1, L.smooth),
            matTimber
        ));
        leaf.position.set(sh.dir * (shutterW * 0.5 + 0.006), 0, 0);
        off.add(leaf);

        for (const [bi, by] of [[1, shutterH * 0.30], [2, -shutterH * 0.30]]) {
            const batten = makeMesh(
                `shutter_batten_${sh.tag}_${bi}`,
                makeRoundedBox(shutterW - 0.036, 0.072, L.shutterThick + 0.018, 0.006, 1, L.smooth),
                matDarkWood
            );
            batten.position.set(sh.dir * (shutterW * 0.5 + 0.006), by, 0);
            off.add(batten);

            const strap = makeMesh(
                `shutter_strap_${sh.tag}_${bi}`,
                bakeConvexEdgeHighlight(makeRoundedBox(shutterW * 0.72, 0.044, L.shutterThick + 0.028, 0.005, 1, 2.6)),
                matIron
            );
            strap.position.set(sh.dir * (shutterW * 0.38), by, 0);
            off.add(strap);
        }

        const pullRing = makeMesh(`shutter_ring_${sh.tag}`, ringGeo, matBrass);
        pullRing.position.set(sh.dir * (shutterW * 0.80), -0.02, L.shutterThick * 0.5 + 0.018);
        off.add(pullRing);
    }
    ringGeo.dispose();

    // ---- 5. Top Trim Structure Variants (Strictly inside |x| <= 0.996) ----
    if (topTrimStyle === 'corbel_eaves') {
        const corbelPts = [[-0.07, -0.14], [0.07, -0.04], [0.07, 0.08], [-0.07, 0.08]];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.09, 0.008, { axis: 'x', cornerRadius: 0.008 }));
        const corbelXs = [-0.80, -0.28, 0.28, 0.80];
        for (let i = 0; i < corbelXs.length; i++) {
            const cf = makeMesh(`cornice_corbel_f_${i + 1}`, corbelGeo, matTimber);
            cf.position.set(corbelXs[i], L.wallH - L.corniceH - 0.04, L.wallD * 0.5 + 0.04);
            const cb = makeMesh(`cornice_corbel_b_${i + 1}`, corbelGeo, matTimber);
            cb.position.set(corbelXs[i], L.wallH - L.corniceH - 0.04, -(L.wallD * 0.5 + 0.04));
            cb.rotation.y = Math.PI;
            animGroup.add(cf, cb);
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'beam_dentil') {
        const dentilGeo = makeRoundedBox(0.11, 0.09, L.wallD + 0.14, 0.008, 1, L.smooth);
        const dentilXs = [-0.78, -0.47, -0.16, 0.16, 0.47, 0.78];
        for (let i = 0; i < dentilXs.length; i++) {
            const dn = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matTimber);
            dn.position.set(dentilXs[i], L.wallH - L.corniceH * 0.5, 0);
            animGroup.add(dn);
        }
        dentilGeo.dispose();
    }

    // ---- 6. Tertiary Stone Dado Cobble Relief (Anti-Tiling Rhythm) ----
    const cobbleSpecs = [
        [-0.72, 0.22, L.wallD * 0.5 + 0.022, 0.26, 0.14],
        [-0.24, 0.38, L.wallD * 0.5 + 0.022, 0.22, 0.13],
        [0.32, 0.20, L.wallD * 0.5 + 0.022, 0.28, 0.15],
        [0.74, 0.40, L.wallD * 0.5 + 0.022, 0.20, 0.12],
        [-0.64, 0.34, -(L.wallD * 0.5 + 0.022), 0.25, 0.14],
        [0.58, 0.24, -(L.wallD * 0.5 + 0.022), 0.24, 0.14]
    ];
    for (let i = 0; i < cobbleSpecs.length; i++) {
        const [cx, cy, cz, cw, ch] = cobbleSpecs[i];
        const cobble = makeMesh(`dado_cobble_${i + 1}`, makeRoundedBox(cw, ch, 0.024, 0.009, 1, 2.3), matStone);
        cobble.position.set(cx, cy, cz);
        cobble.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(cobble);
    }

    // ---- 7. Asymmetric Hero Tavern Lantern & Hanging Crest Plaque ----
    if (hasTavernLantern) {
        const lanternX = -0.66;
        const lanternY = L.winTopY + 0.34;
        const wallFrontZ = L.wallD * 0.5;

        const wallPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.26, 0.036, 0.008, 1, 2.6)),
            matIron
        ));
        wallPlate.position.set(lanternX, lanternY, wallFrontZ + 0.012);
        animGroup.add(wallPlate);

        makeStrutBetween(
            'lantern_bracket_arm',
            [lanternX, lanternY + 0.08, wallFrontZ + 0.01],
            [lanternX, lanternY + 0.08, wallFrontZ + 0.30],
            [0.018, 0.016],
            matIron,
            { embed: 0.015, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
            'lantern_bracket_brace',
            [lanternX, lanternY - 0.09, wallFrontZ + 0.01],
            [lanternX, lanternY + 0.08, wallFrontZ + 0.21],
            [0.014, 0.014],
            matIron,
            { embed: 0.015, radialSeg: 8, parent: animGroup }
        );

        const lanternZ = wallFrontZ + 0.27;
        const hoodGeo = makeLatheProfile([
            [0, 0.09], [0.025, 0.075], [L.rLantern * 1.18, 0.02], [L.rLantern * 0.92, 0.0], [0, 0.0]
        ], 8);
        const lanternHood = markNamedPart(makeMesh('lantern_hood', hoodGeo, matIron));
        lanternHood.position.set(lanternX, lanternY - 0.02, lanternZ);
        animGroup.add(lanternHood);
        hoodGeo.dispose();

        const lanternCore = markNamedPart(makeMesh(
            'lantern_glow_core',
            makeRoundedBox(L.rLantern * 1.25, 0.16, L.rLantern * 1.25, 0.020, 1, 2.4),
            matFlame,
            false
        ));
        lanternCore.position.set(lanternX, lanternY - 0.11, lanternZ);
        animGroup.add(lanternCore);

        const lanternBase = makeMesh(
            'lantern_base_cap',
            makeRoundedBox(L.rLantern * 1.5, 0.04, L.rLantern * 1.5, 0.010, 1, 2.5),
            matIron
        );
        lanternBase.position.set(lanternX, lanternY - 0.20, lanternZ);
        animGroup.add(lanternBase);

        // Hanging carved wooden crest plaque on right upper pier for balanced storytelling
        const plaqueHost = markNamedPart(makeMesh(
            'tavern_crest_plaque',
            bakeConvexEdgeHighlight(makeRoundedBox(0.32, 0.32, 0.042, 0.012, 1, L.smooth)),
            matDarkWood
        ));
        plaqueHost.position.set(0.66, L.winTopY + 0.30, wallFrontZ + 0.022);
        animGroup.add(plaqueHost);

        mountSurfaceDecal('tavern_crest_decal', plaqueHost, matCrestDecal, [0.27, 0.27], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    // ---- 8. Standard Modular Sockets & Analytical Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + 0.015, L.wallD * 0.5 + 0.07], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [0.66, 1.62, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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