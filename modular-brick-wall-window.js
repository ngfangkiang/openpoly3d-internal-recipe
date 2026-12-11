// Asset: modular_brick_wall_window | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m seamless modular brick wall with hollow recessed window, stepped mullions, stone sill/lintel,
// operable hinged louvered shutters (door_l_pivot / door_r_pivot), optional flower box, and warm night glow.

export const meta = {
    id: 'modular_brick_wall_window',
    name: 'Modular Brick Wall Window',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_wall', 'window_sill_slot'],
    sceneTags: ['brick', 'wall', 'window', 'modular', 'building', 'shutters', 'urban', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'red_brick', options: ['red_brick', 'weathered_ochre', 'charcoal_loft'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        windowStyle: { type: 'select', group: 'structure', default: 'arched_mullion', options: ['arched_mullion', 'square_grid', 'industrial_bars'] },
        hasFlowerBox: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.85, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Townhouse Brick Window', values: { colorway: 'red_brick', accentColor: '', wallHeight: 3.0, windowStyle: 'arched_mullion', hasFlowerBox: true, openAmount: 0.85, nightMode: false } },
        compact_min: { label: 'Low Shuttered Brick', values: { colorway: 'red_brick', accentColor: '', wallHeight: 2.6, windowStyle: 'square_grid', hasFlowerBox: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Ochre Planter Wall', values: { colorway: 'weathered_ochre', accentColor: '', wallHeight: 3.4, windowStyle: 'arched_mullion', hasFlowerBox: true, openAmount: 1.0, nightMode: false } },
        night_or_state: { label: 'Warm Lit Evening Window', values: { colorway: 'red_brick', accentColor: '#FF9E2C', wallHeight: 3.0, windowStyle: 'square_grid', hasFlowerBox: true, openAmount: 0.65, nightMode: true } },
        alt_silhouette: { label: 'Charcoal Industrial Loft', values: { colorway: 'charcoal_loft', accentColor: '#00E5FF', wallHeight: 3.2, windowStyle: 'industrial_bars', hasFlowerBox: false, openAmount: 0.95, nightMode: false } }
    },
    relatedAssets: [
        'modular_brick_wall_solid',
        'modular_brick_wall_doorway',
        'modular_brick_corner_pillar',
        'modular_brick_roof_parapet'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['red_brick', 'weathered_ochre', 'charcoal_loft'], 'red_brick');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const windowStyle = pick(options.windowStyle, ['arched_mullion', 'square_grid', 'industrial_bars'], 'arched_mullion');
    const hasFlowerBox = options.hasFlowerBox !== undefined ? Boolean(options.hasFlowerBox) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, windowStyle, hasFlowerBox, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        red_brick: {
            brick: '#A64D3C', brickAlt: '#8E3E30', stone: '#B9B2A4',
            wood: '#6E4726', shutter: '#3B6E5C', iron: '#363C45',
            brass: '#D4A24C', glass: '#8FD3F4', glow: '#FF9E2C',
            foliage: '#4C8F44', flower: '#E05A6D'
        },
        weathered_ochre: {
            brick: '#C28A55', brickAlt: '#A67142', stone: '#CFC3AE',
            wood: '#7A5130', shutter: '#3A5878', iron: '#3A3E46',
            brass: '#D8A852', glass: '#95D6F2', glow: '#FFB14A',
            foliage: '#569948', flower: '#F29F3D'
        },
        charcoal_loft: {
            brick: '#4D525C', brickAlt: '#3D424B', stone: '#7C838E',
            wood: '#5A3E2A', shutter: '#394654', iron: '#2C3138',
            brass: '#C99848', glass: '#84C8E8', glow: '#FFB547',
            foliage: '#447F4A', flower: '#D9536F'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.red_brick;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.40,
        corniceH: 0.20,
        winW: 0.92,
        winH: wallHeight >= 3.2 ? 1.38 : (wallHeight <= 2.6 ? 1.12 : 1.26),
        winBotY: wallHeight <= 2.6 ? 0.88 : 0.96,
        frameThick: 0.055,
        shutterThick: 0.036,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.65, 2.45)
    });

    const winTopY = L.winBotY + L.winH;
    const winMidY = L.winBotY + L.winH * 0.5;
    const sidePierW = (L.wallW - L.winW) * 0.5;
    const headerH = L.wallH - L.corniceH - winTopY;
    const halfD = L.wallD * 0.5;

    const matBrick = makeMat('mat_brick_main', 'stone_mineral', {
        color: pal.brick, roughness: 0.89, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matBrickAlt = makeMat('mat_brick_accent', 'stone_mineral', {
        color: pal.brickAlt, roughness: 0.87, metalness: 0.02,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_stone_trim', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.03,
        microKind: 'stone', aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_frame_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microKind: 'wood'
    });
    const matShutter = makeMat('mat_shutter_wood', 'wood_natural', {
        color: pal.shutter, roughness: 0.66, metalness: 0.04,
        microKind: 'wood'
    });
    const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56,
        hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_window_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
        color: '#4B3626', roughness: 0.92, metalness: 0.0
    });
    const matFoliage = makeMat('mat_planter_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });
    const matFlower = makeMat('mat_planter_flower', 'cloth_accent', {
        color: pal.flower, roughness: 0.46, metalness: 0.02
    });

    const matPlaque = makeCanvasDecal('mat_address_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B313B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = Math.max(4, w * 0.04);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = '#F5E7C6';
        ctx.font = `bold ${Math.round(h * 0.48)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('24B', w * 0.5, h * 0.53, w * 0.78);
    }, { width: 256, height: 160, roughness: 0.34, metalness: 0.48, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.red_brick;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_brick_main) matByName.mat_brick_main.color.set(p.brick);
        if (matByName.mat_brick_accent) matByName.mat_brick_accent.color.set(p.brickAlt);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stone);
        if (matByName.mat_frame_wood) matByName.mat_frame_wood.color.set(p.wood);
        if (matByName.mat_shutter_wood) matByName.mat_shutter_wood.color.set(p.shutter);
        if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_planter_foliage) matByName.mat_planter_foliage.color.set(p.foliage);
        if (matByName.mat_planter_flower) matByName.mat_planter_flower.color.set(p.flower);
        if (matByName.mat_window_glass) {
            matByName.mat_window_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_window_glass, '#000000', 0.0);
            setNightEmissive(matByName.mat_window_glass, gHex, 1.15);
        }
    });

    // --- 1. Primary 2.000m Grid-Locked Brick Shell (Zero Vertical Overlap, Flat X Mating) ---
    const spandrel = markNamedPart(makeMesh(
        'wall_spandrel',
        makeRoundedBox(L.wallW, L.winBotY, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matBrick
    ));
    spandrel.position.set(0, L.winBotY * 0.5, 0);
    animGroup.add(spandrel);

    const pierGeo = makeRoundedBox(sidePierW, L.winH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const pierL = markNamedPart(makeMesh('wall_pier_l', pierGeo, matBrick));
    pierL.position.set(L.wallW * 0.5 - sidePierW * 0.5, winMidY, 0);
    const pierR = markNamedPart(makeMesh('wall_pier_r', pierGeo, matBrick));
    pierR.position.set(-(L.wallW * 0.5 - sidePierW * 0.5), winMidY, 0);
    animGroup.add(pierL, pierR);
    pierGeo.dispose();

    const header = markNamedPart(makeMesh(
        'wall_header',
        makeRoundedBox(L.wallW, headerH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matBrick
    ));
    header.position.set(0, winTopY + headerH * 0.5, 0);
    animGroup.add(header);

    // --- 2. 3-Tier Architectural Trim (Dado Base, Cornice Coping, Dentils, Protruding Bricks) ---
    const dado = markNamedPart(makeMesh(
        'wall_dado_plinth',
        makeRoundedBox(L.wallW - 0.008, L.dadoH, L.wallD + 0.044, 0.012, 1, L.smooth),
        matStone
    ));
    dado.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const dadoCap = makeMesh(
        'wall_dado_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.012, 0.055, L.wallD + 0.068, 0.010, 1, L.smooth)),
        matStone
    );
    dadoCap.position.set(0, L.dadoH + 0.028, 0);
    animGroup.add(dadoCap);

    const cornice = markNamedPart(makeMesh(
        'wall_cornice',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(cornice);

    const dentilGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085, 0.075, 0.048, 0.008, 1, 2.5));
    for (let i = 0; i < 7; i++) {
        const dx = -0.84 + i * 0.28;
        const dentil = makeMesh(`cornice_dentil_${i + 1}`, dentilGeo, matStone);
        dentil.position.set(dx, L.wallH - L.corniceH - 0.034, halfD + 0.018);
        animGroup.add(dentil);
    }
    dentilGeo.dispose();

    // Seed-driven protruding accent bricks (strictly inboard of |x| <= 0.84m, front + back)
    const brickReliefCoords = [
        [-0.76, 0.68, halfD + 0.008], [0.74, 0.62, halfD + 0.008],
        [-0.74, winMidY + 0.36, halfD + 0.008], [0.76, winMidY - 0.34, halfD + 0.008],
        [-0.62, winTopY + headerH * 0.54, halfD + 0.008], [0.64, winTopY + headerH * 0.42, halfD + 0.008],
        [-0.72, 1.32, -(halfD + 0.008)], [0.72, 1.74, -(halfD + 0.008)]
    ];
    const accentBrickGeo = makeRoundedBox(0.21, 0.078, 0.020, 0.006, 1, 2.5);
    for (let i = 0; i < brickReliefCoords.length; i++) {
        const [bx, by, bz] = brickReliefCoords[i];
        const b = makeMesh(`brick_relief_${i + 1}`, accentBrickGeo, matBrickAlt);
        b.position.set(bx, by, bz);
        b.rotation.z = (rand() - 0.5) * 0.03;
        animGroup.add(b);
    }
    accentBrickGeo.dispose();

    // --- 3. Window Sill, Lintel / Arch Crown & Interior Casing ---
    const winSill = markNamedPart(makeMesh(
        'window_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.16, 0.088, L.wallD + 0.13, 0.012, 2, L.smooth)),
        matStone
    ));
    winSill.position.set(0, L.winBotY - 0.032, 0.025);
    animGroup.add(winSill);

    const corbelGeo = makeBeveledExtrude([[-0.038, 0.06], [0.038, 0.06], [0.028, -0.055], [-0.028, -0.055]], 0.075, 0.008, { axis: 'z', cornerRadius: 0.006 });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = makeMesh(`sill_corbel_${tag}`, corbelGeo, matStone);
        corbel.position.set(sgn * (L.winW * 0.5 - 0.02), L.winBotY - 0.125, halfD + 0.032);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const lintelW = L.winW + 0.18;
    const lintelH = windowStyle === 'arched_mullion' ? 0.14 : 0.11;
    const lintel = markNamedPart(makeMesh(
        'window_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(lintelW, lintelH, L.wallD + 0.076, 0.012, 2, L.smooth)),
        matStone
    ));
    lintel.position.set(0, winTopY + lintelH * 0.5 - 0.01, 0.006);
    animGroup.add(lintel);

    if (windowStyle === 'arched_mullion') {
        const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.085, 0.115], [0.085, 0.115], [0.058, -0.095], [-0.058, -0.095]],
            L.wallD + 0.105, 0.010, { axis: 'z', cornerRadius: 0.008 }
        ));
        const keystone = markNamedPart(makeMesh('window_keystone', keyGeo, matStone));
        keystone.position.set(0, winTopY + 0.068, 0.010);
        animGroup.add(keystone);
        keyGeo.dispose();

        const archRibbon = makeMesh(
            'window_arch_hood',
            bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.24, 0.048, 0.062, 0.008, 1, 2.5)),
            matStone
        );
        archRibbon.position.set(0, winTopY + lintelH + 0.012, halfD + 0.034);
        animGroup.add(archRibbon);
    }

    // --- 4. Recessed Window Frame, Glass & Style-Specific Mullions ---
    const frameD = 0.14;
    const frameRailHGeo = makeRoundedBox(L.winW - 0.006, L.frameThick, frameD, 0.008, 1, 2.5);
    const frameTop = makeMesh('window_frame_top', frameRailHGeo, matWood);
    frameTop.position.set(0, winTopY - L.frameThick * 0.5, 0);
    const frameBot = makeMesh('window_frame_bot', frameRailHGeo, matWood);
    frameBot.position.set(0, L.winBotY + L.frameThick * 0.5, 0);
    animGroup.add(frameTop, frameBot);
    frameRailHGeo.dispose();

    const innerWinH = L.winH - L.frameThick * 2;
    const frameJambGeo = makeRoundedBox(L.frameThick, innerWinH, frameD, 0.008, 1, 2.5);
    const frameJambL = makeMesh('window_frame_l', frameJambGeo, matWood);
    frameJambL.position.set(L.winW * 0.5 - L.frameThick * 0.5, winMidY, 0);
    const frameJambR = makeMesh('window_frame_r', frameJambGeo, matWood);
    frameJambR.position.set(-(L.winW * 0.5 - L.frameThick * 0.5), winMidY, 0);
    animGroup.add(frameJambL, frameJambR);
    frameJambGeo.dispose();

    const innerWinW = L.winW - L.frameThick * 2;
    const glassPane = markNamedPart(makeMesh(
        'window_glass_pane',
        new THREE.BoxGeometry(innerWinW + 0.012, innerWinH + 0.012, 0.016),
        matGlass,
        false
    ));
    glassPane.position.set(0, winMidY, 0);
    glassPane.userData.aoOccluder = false;
    animGroup.add(glassPane);

    const mullionMat = windowStyle === 'industrial_bars' ? matIron : matWood;
    if (windowStyle === 'industrial_bars') {
        const vBarGeo = makeRoundedBox(0.022, innerWinH, 0.036, 0.004, 1, 2.5);
        for (const [idx, mx] of [-innerWinW * 0.25, 0, innerWinW * 0.25].entries()) {
            const vBar = makeMesh(`window_mullion_v_${idx + 1}`, vBarGeo, mullionMat);
            vBar.position.set(mx, winMidY, 0.004);
            animGroup.add(vBar);
        }
        vBarGeo.dispose();

        const hBarGeo = makeRoundedBox(innerWinW, 0.022, 0.048, 0.004, 1, 2.5);
        for (const [idx, fy] of [-0.28, 0.0, 0.28].entries()) {
            const hBar = makeMesh(`window_mullion_h_${idx + 1}`, hBarGeo, mullionMat);
            hBar.position.set(0, winMidY + innerWinH * fy, -0.002);
            animGroup.add(hBar);
        }
        hBarGeo.dispose();
    } else {
        const vMullion = makeMesh(
            'window_mullion_v',
            makeRoundedBox(0.032, innerWinH, 0.044, 0.006, 1, 2.5),
            mullionMat
        );
        vMullion.position.set(0, winMidY, 0.004);
        animGroup.add(vMullion);

        const hOffsetList = windowStyle === 'arched_mullion' ? [0.16, -0.22] : [0.0];
        const hMullionGeo = makeRoundedBox(innerWinW, 0.030, 0.056, 0.006, 1, 2.5);
        for (const [idx, fy] of hOffsetList.entries()) {
            const hBar = makeMesh(`window_mullion_h_${idx + 1}`, hMullionGeo, mullionMat);
            hBar.position.set(0, winMidY + innerWinH * fy, -0.002);
            animGroup.add(hBar);
        }
        hMullionGeo.dispose();
    }

    // Interior baseboard molding on -Z for back_34 polish
    const interiorTrim = makeMesh(
        'interior_window_casing_bot',
        makeRoundedBox(L.winW + 0.14, 0.055, 0.042, 0.008, 1, 2.5),
        matWood
    );
    interiorTrim.position.set(0, L.winBotY - 0.015, -(halfD + 0.018));
    animGroup.add(interiorTrim);

    // --- 5. Hinged Louvered Shutters (door_l_pivot & door_r_pivot, Strictly Inside x in [-0.94, +0.94]) ---
    const shutterW = L.winW * 0.5 - 0.014;
    const shutterH = L.winH - 0.04;
    const maxShutterRad = 2.82; // ~161 deg outward sweep, outer edge <= 0.92m < 0.998m
    const slatCount = 6;
    const slatW = shutterW - 0.096;
    const slatGeo = makeRoundedBox(slatW, 0.052, L.shutterThick * 0.65, 0.005, 1, 2.4);
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW * 0.58, 0.036, L.shutterThick + 0.016, 0.005, 1, 2.6));
    const knuckleGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.068, 8);

    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hingeX = sgn * (L.winW * 0.5 + 0.015);
        const hingeZ = halfD + 0.022;
        const pivotName = `door_${tag}_pivot`;
        const shutterPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [hingeX, L.winBotY + 0.02, hingeZ], {
            role: 'shutter_hinge',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: sgn > 0 ? { y: [0, 162] } : { y: [-162, 0] },
            defaultOpenRatio: openAmount
        }));

        const openRotY = sgn > 0 ? openAmount * maxShutterRad : -openAmount * maxShutterRad;
        const shutterOff = makeOffsetGroup(shutterPivot, `shutter_${tag}_offset`, { rot: [0, openRotY, 0] });

        const leafCenterX = -sgn * (shutterW * 0.5);
        const stileW = 0.048;
        const railH = 0.058;

        const topRail = makeMesh(`shutter_${tag}_rail_top`, makeRoundedBox(shutterW, railH, L.shutterThick, 0.006, 1, 2.4), matShutter);
        topRail.position.set(leafCenterX, shutterH - railH * 0.5, 0);
        const botRail = makeMesh(`shutter_${tag}_rail_bot`, makeRoundedBox(shutterW, railH, L.shutterThick, 0.006, 1, 2.4), matShutter);
        botRail.position.set(leafCenterX, railH * 0.5, 0);
        const midRail = makeMesh(`shutter_${tag}_rail_mid`, makeRoundedBox(slatW, 0.044, L.shutterThick * 0.92, 0.005, 1, 2.4), matShutter);
        midRail.position.set(leafCenterX, shutterH * 0.5, 0);

        const stileH = shutterH - railH * 2;
        const stileGeo = makeRoundedBox(stileW, stileH, L.shutterThick, 0.006, 1, 2.4);
        const outerStile = markNamedPart(makeMesh(`shutter_${tag}_stile_out`, stileGeo, matShutter));
        outerStile.position.set(-sgn * (stileW * 0.5), shutterH * 0.5, 0);
        const innerStile = makeMesh(`shutter_${tag}_stile_in`, stileGeo, matShutter);
        innerStile.position.set(-sgn * (shutterW - stileW * 0.5), shutterH * 0.5, 0);
        stileGeo.dispose();

        shutterOff.add(topRail, botRail, midRail, outerStile, innerStile);

        for (let si = 0; si < slatCount; si++) {
            const frac = (si + 0.5) / slatCount;
            const sy = railH + 0.04 + frac * (shutterH - railH * 2 - 0.08);
            if (Math.abs(sy - shutterH * 0.5) < 0.04) continue;
            const slat = makeMesh(`shutter_${tag}_slat_${si + 1}`, slatGeo, matShutter);
            slat.position.set(leafCenterX, sy, 0);
            slat.rotation.x = 0.28;
            shutterOff.add(slat);
        }

        for (const [hi, hy] of [shutterH * 0.22, shutterH * 0.78].entries()) {
            const strap = makeMesh(`shutter_${tag}_hinge_${hi + 1}`, strapGeo, matIron);
            strap.position.set(-sgn * (shutterW * 0.30), hy, 0);
            const knuckle = makeMesh(`shutter_${tag}_knuckle_${hi + 1}`, knuckleGeo, matIron);
            knuckle.position.set(0, hy, 0);
            shutterOff.add(strap, knuckle);
        }

        const latch = makeMesh(`shutter_${tag}_latch`, makeRoundedBox(0.024, 0.068, 0.022, 0.005, 1, 2.5), matBrass);
        latch.position.set(-sgn * (shutterW - 0.036), shutterH * 0.5, L.shutterThick * 0.5 + 0.008);
        shutterOff.add(latch);
    }
    slatGeo.dispose();
    strapGeo.dispose();
    knuckleGeo.dispose();

    // --- 6. Optional Sculpted Flower Box (Structure Knob) ---
    if (hasFlowerBox) {
        const boxW = L.winW - 0.04;
        const boxH = 0.20;
        const boxD = 0.20;
        const boxY = L.winBotY - 0.19;
        const boxZ = halfD + boxD * 0.5 + 0.018;

        const planterBody = markNamedPart(makeMesh(
            'flower_box_body',
            bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.014, 2, L.smooth, 1.12)),
            matWood
        ));
        planterBody.position.set(0, boxY, boxZ);
        animGroup.add(planterBody);

        const planterRim = makeMesh(
            'flower_box_rim',
            bakeConvexEdgeHighlight(makeRoundedBox(boxW + 0.032, 0.036, boxD + 0.032, 0.008, 1, 2.5)),
            matWood
        );
        planterRim.position.set(0, boxY + boxH * 0.5 - 0.008, boxZ);
        animGroup.add(planterRim);

        const soilBed = makeMesh(
            'flower_box_soil',
            makeRoundedBox(boxW - 0.04, 0.032, boxD - 0.04, 0.008, 1, 2.4),
            matSoil
        );
        soilBed.position.set(0, boxY + boxH * 0.5 + 0.002, boxZ);
        animGroup.add(soilBed);

        const ironStrapGeo = makeRoundedBox(0.036, boxH + 0.02, boxD + 0.028, 0.006, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const strap = makeMesh(`flower_box_bracket_${tag}`, ironStrapGeo, matIron);
            strap.position.set(sgn * (boxW * 0.34), boxY - 0.006, boxZ - 0.008);
            animGroup.add(strap);
        }
        ironStrapGeo.dispose();

        const bushPositions = [-0.30, -0.11, 0.11, 0.30];
        for (let i = 0; i < bushPositions.length; i++) {
            const bx = bushPositions[i];
            const foliageGeo = makeSmoothBlob(0.095, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.1, scaleX: 1.25, scaleY: 0.92, scaleZ: 1.05, seed: 41 + i * 7 });
            const foliage = makeMesh(`flower_box_foliage_${i + 1}`, foliageGeo, matFoliage);
            foliage.position.set(bx, boxY + boxH * 0.5 + 0.062, boxZ + (i % 2 === 0 ? 0.015 : -0.012));
            animGroup.add(foliage);
            foliageGeo.dispose();

            const bloomGeo = makeSmoothBlob(0.034, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.8, seed: 83 + i * 11 });
            const bloom = makeMesh(`flower_box_bloom_${i + 1}`, bloomGeo, matFlower);
            bloom.position.set(bx + (i % 2 === 0 ? 0.028 : -0.024), boxY + boxH * 0.5 + 0.125, boxZ + 0.038);
            animGroup.add(bloom);
            bloomGeo.dispose();
        }
    }

    // --- 7. Unobstructed Address Plaque Decal on Lower Right Spandrel ---
    mountSurfaceDecal('address_plaque_decal', spandrel, matPlaque, [0.22, 0.14], {
        face: '+z',
        surfaceOffset: 0.005,
        offsetUV: [-0.74, 0.14],
        conformToSurface: 'auto'
    });

    // --- 8. Modular Snap Sockets, Window Sill Slot & Hollow-Aperture Colliders ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + 0.014, halfD + 0.055], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider(spandrel, { name: 'col_wall_spandrel', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierL, { name: 'col_wall_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pierR, { name: 'col_wall_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(header, { name: 'col_wall_header', type: 'box', parentNode: animGroup, layer: 'architecture' });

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