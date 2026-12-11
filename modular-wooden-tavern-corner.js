// Asset: modular_wooden_tavern_corner | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.0m Grid-Locked L-Corner) | Rig: hinge_mechanism (Openable Shutters)
// Style: Cozy Artisan Half-Timbered Tavern Corner with Recessed Leaded Window, Lantern & Ale Barrel

export const meta = {
    id: 'modular_wooden_tavern_corner',
    name: 'Modular Wooden Tavern Corner',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_corner_wall'],
    sceneTags: ['tavern', 'wooden', 'corner', 'modular', 'medieval', 'inn', 'half_timber', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_oak', options: ['warm_oak', 'dark_walnut', 'aged_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasCornerLantern: { type: 'boolean', group: 'structure', default: true },
        hasCornerBarrel: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.7, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Warm Oak Tavern Corner',
            values: { colorway: 'warm_oak', accentColor: '', wallHeight: 3.0, hasCornerLantern: true, hasCornerBarrel: true, openAmount: 0.7, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Timber Corner',
            values: { colorway: 'warm_oak', accentColor: '', wallHeight: 2.6, hasCornerLantern: false, hasCornerBarrel: false, openAmount: 0.0, nightMode: false }
        },
        grand_max: {
            label: 'Tall Walnut Inn Corner',
            values: { colorway: 'dark_walnut', accentColor: '', wallHeight: 3.4, hasCornerLantern: true, hasCornerBarrel: true, openAmount: 1.0, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Hearth Night Corner',
            values: { colorway: 'warm_oak', accentColor: '#FF9E2C', wallHeight: 3.0, hasCornerLantern: true, hasCornerBarrel: false, openAmount: 0.8, nightMode: true }
        },
        alt_silhouette: {
            label: 'Aged Pine Cellar Corner',
            values: { colorway: 'aged_pine', accentColor: '#FFB84D', wallHeight: 3.2, hasCornerLantern: false, hasCornerBarrel: true, openAmount: 0.4, nightMode: false }
        }
    },
    relatedAssets: ['modular_wooden_tavern_wall', 'modular_wooden_tavern_doorway', 'tavern_oak_bar_counter', 'hanging_iron_tavern_sign'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_oak', 'dark_walnut', 'aged_pine'], 'warm_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasCornerLantern = options.hasCornerLantern !== undefined ? Boolean(options.hasCornerLantern) : true;
    const hasCornerBarrel = options.hasCornerBarrel !== undefined ? Boolean(options.hasCornerBarrel) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasCornerLantern, hasCornerBarrel, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        warm_oak: {
            plaster: '#EDE0C8', stone: '#767C85', wood: '#8D5B34', woodDark: '#5C391E',
            iron: '#343A42', brass: '#D4A24C', glass: '#C8A870', glow: '#FF9E2C'
        },
        dark_walnut: {
            plaster: '#DFD2BC', stone: '#616770', wood: '#5E3B22', woodDark: '#3E2514',
            iron: '#2C3138', brass: '#CFA049', glass: '#BFA06B', glow: '#FF9224'
        },
        aged_pine: {
            plaster: '#E8DFCF', stone: '#7C7A74', wood: '#A4784B', woodDark: '#6E4C2D',
            iron: '#3A4047', brass: '#C79B50', glass: '#C6B07A', glow: '#FFB84D'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const winBotY = clamp(wallHeight * 0.37, 0.96, 1.24, 1.12);
    const winH = clamp(wallHeight * 0.33, 0.84, 1.08, 0.98);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        dadoH: 0.56,
        corniceH: 0.22,
        returnLen: 0.83,
        returnCenterZ: -0.585,
        returnCenterX: 0.83,
        winX: -0.18,
        winW: 0.84,
        winBotY,
        winH,
        winTopY: winBotY + winH,
        winMidY: winBotY + winH * 0.5,
        smooth: roleProfile.smoothness || 2.5
    });

    const matPlaster = makeMat('mat_tavern_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.88, metalness: 0.01,
        microTexture: true, microKind: 'stone', normalScale: 0.35, aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_tavern_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.90, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.55, aoYRange: [0, L.wallH]
    });
    const matWood = makeMat('mat_tavern_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03,
        microTexture: true, microKind: 'wood', normalScale: 0.45, aoYRange: [0, L.wallH]
    });
    const matWoodDark = makeMat('mat_tavern_wood_dark', 'secondary_trim', {
        color: pal.woodDark, roughness: 0.68, metalness: 0.04,
        microTexture: true, microKind: 'wood', normalScale: 0.45
    });
    const matIron = makeMat('mat_tavern_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_tavern_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_tavern_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.14, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matFlame = makeMat('mat_tavern_flame', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matSignDecal = makeCanvasDecal('decal_tavern_sign', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4A2C16';
        ctx.fillRect(14, 14, w - 28, h - 28);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(24, 24, w - 48, h - 48);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(w * 0.39, h * 0.26, w * 0.22, h * 0.30);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 12;
        ctx.beginPath();
        ctx.arc(w * 0.63, h * 0.41, h * 0.09, -Math.PI * 0.5, Math.PI * 0.5);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.44, h * 0.25, h * 0.065, 0, Math.PI * 2);
        ctx.arc(w * 0.50, h * 0.22, h * 0.075, 0, Math.PI * 2);
        ctx.arc(w * 0.56, h * 0.25, h * 0.065, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('OAK & BARREL', w * 0.5, h * 0.74, w - 72);
    }, { width: 512, height: 384, roughness: 0.62, metalness: 0.08, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tavern_plaster) matByName.mat_tavern_plaster.color.set(p.plaster);
        if (matByName.mat_tavern_stone) matByName.mat_tavern_stone.color.set(p.stone);
        if (matByName.mat_tavern_wood) matByName.mat_tavern_wood.color.set(p.wood);
        if (matByName.mat_tavern_wood_dark) matByName.mat_tavern_wood_dark.color.set(p.woodDark);
        if (matByName.mat_tavern_glass) {
            matByName.mat_tavern_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_tavern_glass, g, 0.18);
            setNightEmissive(matByName.mat_tavern_glass, g, 1.15);
        }
        if (matByName.mat_tavern_flame) {
            matByName.mat_tavern_flame.color.set(g);
            setDayEmissive(matByName.mat_tavern_flame, g, 0.35);
            setNightEmissive(matByName.mat_tavern_flame, g, 1.65);
        }
    });

    // ---- 1. Primary 2.0m Front Wall & Stone Dado (Flush at x = ±1.000m) ----
    const dadoFront = markNamedPart(makeMesh(
        'wall_dado_front',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    dadoFront.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoFront);

    const bodyH = L.wallH - L.corniceH - L.dadoH;
    const winLeftX = L.winX - L.winW * 0.5;
    const winRightX = L.winX + L.winW * 0.5;
    const leftPierW = winLeftX - (-1.0);
    const rightPierW = 1.0 - winRightX;

    const leftPier = markNamedPart(makeMesh(
        'wall_plaster_left',
        makeRoundedBox(leftPierW, bodyH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    leftPier.position.set(-1.0 + leftPierW * 0.5, L.dadoH + bodyH * 0.5, 0);
    animGroup.add(leftPier);

    const rightPier = markNamedPart(makeMesh(
        'wall_plaster_right',
        makeRoundedBox(rightPierW, bodyH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlaster
    ));
    rightPier.position.set(winRightX + rightPierW * 0.5, L.dadoH + bodyH * 0.5, 0);
    animGroup.add(rightPier);

    const underWinH = L.winBotY - L.dadoH;
    const underWin = makeMesh(
        'wall_plaster_under_win',
        makeRoundedBox(L.winW, underWinH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlaster
    );
    underWin.position.set(L.winX, L.dadoH + underWinH * 0.5, 0);
    animGroup.add(underWin);

    const aboveWinH = (L.wallH - L.corniceH) - L.winTopY;
    const aboveWin = makeMesh(
        'wall_plaster_above_win',
        makeRoundedBox(L.winW, aboveWinH, L.wallD, 0.008, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matPlaster
    );
    aboveWin.position.set(L.winX, L.winTopY + aboveWinH * 0.5, 0);
    animGroup.add(aboveWin);

    const corniceFront = markNamedPart(makeMesh(
        'wall_cornice_front',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.09, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matWoodDark
    ));
    corniceFront.position.set(0, L.wallH - L.corniceH * 0.5, 0.015);
    animGroup.add(corniceFront);

    // ---- 2. L-Corner Return Wing along -Z (Flush at x = +1.000m, z = -1.000m) ----
    const returnDado = markNamedPart(makeMesh(
        'return_dado_stone',
        makeRoundedBox(L.wallD + 0.02, L.dadoH, L.returnLen, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matStone
    ));
    returnDado.position.set(1.0 - (L.wallD + 0.02) * 0.5, L.dadoH * 0.5, L.returnCenterZ);
    animGroup.add(returnDado);

    const returnPlaster = markNamedPart(makeMesh(
        'return_plaster_wall',
        makeRoundedBox(L.wallD, bodyH, L.returnLen, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matPlaster
    ));
    returnPlaster.position.set(L.returnCenterX, L.dadoH + bodyH * 0.5, L.returnCenterZ);
    animGroup.add(returnPlaster);

    const returnCornice = markNamedPart(makeMesh(
        'return_cornice_beam',
        makeRoundedBox(L.wallD + 0.04, L.corniceH, L.returnLen, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x', 'z'] }),
        matWoodDark
    ));
    returnCornice.position.set(1.0 - (L.wallD + 0.04) * 0.5, L.wallH - L.corniceH * 0.5, L.returnCenterZ);
    animGroup.add(returnCornice);

    // ---- 3. Half-Timbered Posts, Beams, Knee Braces & Cobblestone Relief ----
    const cornerPost = markNamedPart(makeMesh(
        'timber_corner_post',
        bakeConvexEdgeHighlight(makeRoundedBox(0.18, bodyH + 0.02, 0.18, 0.016, 2, L.smooth)),
        matWood
    ));
    cornerPost.position.set(0.89, L.dadoH + bodyH * 0.5, 0.13);
    animGroup.add(cornerPost);

    const cornerPlinthCap = makeMesh(
        'corner_plinth_cap',
        bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.07, 0.22, 0.012, 1, L.smooth)),
        matStone
    );
    cornerPlinthCap.position.set(0.88, L.dadoH + 0.02, 0.13);
    animGroup.add(cornerPlinthCap);

    const leftPost = markNamedPart(makeMesh(
        'timber_post_left',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12, bodyH, 0.08, 0.012, 1, L.smooth)),
        matWood
    ));
    leftPost.position.set(-0.91, L.dadoH + bodyH * 0.5, L.wallD * 0.5 + 0.02);
    animGroup.add(leftPost);

    const midPost = makeMesh(
        'timber_post_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(0.11, bodyH, 0.075, 0.010, 1, L.smooth)),
        matWood
    );
    midPost.position.set(0.36, L.dadoH + bodyH * 0.5, L.wallD * 0.5 + 0.018);
    animGroup.add(midPost);

    const railGeo = makeRoundedBox(1.74, 0.10, 0.055, 0.010, 1, L.smooth);
    const beamLower = makeMesh('timber_beam_lower', railGeo, matWood);
    beamLower.position.set(-0.02, L.dadoH + 0.05, L.wallD * 0.5 + 0.012);
    const beamUpper = makeMesh('timber_beam_upper', railGeo, matWood);
    beamUpper.position.set(-0.02, L.wallH - L.corniceH - 0.05, L.wallD * 0.5 + 0.012);
    animGroup.add(beamLower, beamUpper);
    railGeo.dispose();

    const midSpanBeam = makeMesh(
        'timber_beam_right_mid',
        makeRoundedBox(0.46, 0.09, 0.052, 0.010, 1, L.smooth),
        matWood
    );
    midSpanBeam.position.set(0.61, L.winMidY, L.wallD * 0.5 + 0.012);
    animGroup.add(midSpanBeam);

    const brace1 = makeStrutBetween('timber_brace_tr', [0.40, L.winMidY + 0.02, L.wallD * 0.5 + 0.014], [0.83, L.wallH - L.corniceH - 0.08, L.wallD * 0.5 + 0.014], [0.036, 0.036], matWood, { embed: 0.015, radialSeg: 6, parent: animGroup });
    const brace2 = makeStrutBetween('timber_brace_br', [0.40, L.dadoH + 0.08, L.wallD * 0.5 + 0.014], [0.83, L.winMidY - 0.02, L.wallD * 0.5 + 0.014], [0.036, 0.036], matWood, { embed: 0.015, radialSeg: 6, parent: animGroup });
    const brace3 = makeStrutBetween('timber_brace_tl', [-0.87, L.winTopY + 0.02, L.wallD * 0.5 + 0.014], [-0.56, L.wallH - L.corniceH - 0.06, L.wallD * 0.5 + 0.014], [0.032, 0.032], matWood, { embed: 0.015, radialSeg: 6, parent: animGroup });
    void brace1; void brace2; void brace3;

    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        [[0, 0], [0.16, 0], [0.16, -0.08], [0.08, -0.22], [0, -0.22]],
        0.08, 0.008, { axis: 'x', cornerRadius: 0.01 }
    ));
    for (const [idx, cx] of [-0.88, -0.22, 0.36, 0.88].entries()) {
        const corbel = makeMesh(`eaves_corbel_${idx + 1}`, corbelGeo, matWoodDark);
        corbel.position.set(cx, L.wallH - L.corniceH + 0.01, L.wallD * 0.5 - 0.01);
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const cobbleSpots = [[-0.82, 0.24, 0.195], [-0.36, 0.38, 0.195], [0.18, 0.20, 0.195], [0.64, 0.34, 0.195], [-0.54, 0.16, 0.195]];
    const cobbleGeo = makeRoundedBox(0.22, 0.12, 0.022, 0.008, 1, 2.3);
    for (let i = 0; i < cobbleSpots.length; i++) {
        const c = makeMesh(`dado_cobble_${i + 1}`, cobbleGeo, matStone);
        c.position.set(cobbleSpots[i][0], cobbleSpots[i][1], cobbleSpots[i][2]);
        c.rotation.z = (rand() - 0.5) * 0.05;
        animGroup.add(c);
    }
    cobbleGeo.dispose();

    // ---- 4. Recessed Leaded-Glass Tavern Window & Articulated Shutters ----
    const windowRecess = markNamedPart(makeMesh(
        'window_recess_bay',
        makeRecessedPanel(L.winW, L.winH, 0.24, 0.055, 0.18, 0.010),
        matWoodDark
    ));
    windowRecess.position.set(L.winX, L.winMidY, 0.055);
    windowRecess.userData.aoOccluder = false;
    animGroup.add(windowRecess);

    const windowSill = markNamedPart(makeMesh(
        'window_oak_sill',
        bakeConvexEdgeHighlight(makeRoundedBox(L.winW + 0.14, 0.065, 0.16, 0.012, 2, L.smooth)),
        matWoodDark
    ));
    windowSill.position.set(L.winX, L.winBotY - 0.02, L.wallD * 0.5 + 0.045);
    animGroup.add(windowSill);

    const glassPane = markNamedPart(makeMesh(
        'window_leaded_glass',
        makeRoundedBox(L.winW - 0.11, L.winH - 0.11, 0.024, 0.004, 1, 2.2),
        matGlass,
        false
    ));
    glassPane.position.set(L.winX, L.winMidY, 0.025);
    animGroup.add(glassPane);

    const mullionV = makeMesh('window_mullion_v', makeRoundedBox(0.026, L.winH - 0.10, 0.022, 0.004, 1, 2.4), matIron);
    mullionV.position.set(L.winX, L.winMidY, 0.048);
    const mullionH = makeMesh('window_mullion_h', makeRoundedBox(L.winW - 0.10, 0.026, 0.022, 0.004, 1, 2.4), matIron);
    mullionH.position.set(L.winX, L.winMidY, 0.048);
    animGroup.add(mullionV, mullionH);

    const shutterW = L.winW * 0.48;
    const shutterH = L.winH - 0.05;
    const shutterOpenRad = openAmount * 1.92;

    const shutterSpecs = [
        { tag: 'l', pivotName: 'door_l_pivot', sgn: -1, hingeX: winLeftX + 0.015, limits: [-115, 0], rotY: -shutterOpenRad },
        { tag: 'r', pivotName: 'door_r_pivot', sgn: 1, hingeX: winRightX - 0.015, limits: [0, 115], rotY: shutterOpenRad }
    ];
    for (const sp of shutterSpecs) {
        const sPivot = markNamedPart(mountPivotAtLocal(sp.pivotName, animGroup, [sp.hingeX, L.winMidY, L.wallD * 0.5 + 0.025], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: sp.limits }, defaultOpenRatio: openAmount
        }));
        const sOff = makeOffsetGroup(sPivot, `shutter_${sp.tag}_offset`, { rot: [0, sp.rotY, 0] });
        const leafCenterX = -sp.sgn * (shutterW * 0.5);

        const leaf = markNamedPart(makeMesh(
            `window_shutter_${sp.tag}`,
            makeRoundedBox(shutterW, shutterH, 0.042, 0.008, 2, L.smooth),
            matWoodDark
        ));
        leaf.position.set(leafCenterX, 0, 0);
        sOff.add(leaf);

        const battenGeo = makeRoundedBox(shutterW * 0.86, 0.065, 0.058, 0.006, 1, 2.5);
        for (const [bi, by] of [[1, shutterH * 0.30], [2, -shutterH * 0.30]]) {
            const batten = makeMesh(`shutter_batten_${sp.tag}_${bi}`, battenGeo, matWood);
            batten.position.set(leafCenterX, by, 0);
            sOff.add(batten);
        }
        battenGeo.dispose();

        const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW * 0.52, 0.036, 0.064, 0.005, 1, 2.6));
        for (const [hi, hy] of [[1, shutterH * 0.30], [2, -shutterH * 0.30]]) {
            const strap = makeMesh(`shutter_iron_hinge_${sp.tag}_${hi}`, hingeStrapGeo, matIron);
            strap.position.set(-sp.sgn * (shutterW * 0.26), hy, 0);
            sOff.add(strap);
        }
        hingeStrapGeo.dispose();

        const latch = makeMesh(`shutter_latch_${sp.tag}`, makeRoundedBox(0.035, 0.055, 0.068, 0.006, 1, 2.4), matBrass);
        latch.position.set(-sp.sgn * (shutterW * 0.82), 0, 0);
        sOff.add(latch);
    }

    // ---- 5. Back-3/4 Interior Tavern Wainscoting, Joists & Return Timber ----
    const wainscotFront = markNamedPart(makeMesh(
        'interior_wainscot_front',
        makeRoundedBox(1.58, 1.02, 0.045, 0.008, 1, L.smooth),
        matWood
    ));
    wainscotFront.position.set(-0.16, 0.51, -L.wallD * 0.5 - 0.018);
    animGroup.add(wainscotFront);

    const wainscotReturn = makeMesh(
        'interior_wainscot_return',
        makeRoundedBox(0.045, 1.02, L.returnLen - 0.04, 0.008, 1, L.smooth),
        matWood
    );
    wainscotReturn.position.set(L.returnCenterX - L.wallD * 0.5 - 0.018, 0.51, L.returnCenterZ);
    animGroup.add(wainscotReturn);

    const interiorPostBack = makeMesh(
        'interior_return_post',
        makeRoundedBox(0.11, bodyH, 0.11, 0.010, 1, L.smooth),
        matWoodDark
    );
    interiorPostBack.position.set(L.returnCenterX - L.wallD * 0.5 - 0.01, L.dadoH + bodyH * 0.5, -0.92);
    animGroup.add(interiorPostBack);

    const joistGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12, 0.15, 0.28, 0.010, 1, L.smooth));
    for (const [ji, jx] of [-0.72, -0.14, 0.42].entries()) {
        const joist = makeMesh(`interior_ceiling_joist_${ji + 1}`, joistGeo, matWoodDark);
        joist.position.set(jx, L.wallH - L.corniceH - 0.09, -L.wallD * 0.5 - 0.12);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    // ---- 6. Structure Knob 1: Corner Wrought-Iron Lantern & Tavern Sign ----
    if (hasCornerLantern) {
        const bracketY = L.wallH - 0.56;
        const wallPlate = markNamedPart(makeMesh(
            'lantern_wall_plate',
            bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.28, 0.04, 0.008, 1, 2.5)),
            matIron
        ));
        wallPlate.position.set(0.86, bracketY, 0.23);
        animGroup.add(wallPlate);

        const armMain = makeStrutBetween('lantern_bracket_arm', [0.86, bracketY + 0.08, 0.22], [0.86, bracketY + 0.08, 0.48], [0.018, 0.016], matIron, { embed: 0.012, radialSeg: 8, parent: animGroup });
        const armBrace = makeStrutBetween('lantern_bracket_brace', [0.86, bracketY - 0.10, 0.22], [0.86, bracketY + 0.08, 0.42], [0.014, 0.014], matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });
        void armMain; void armBrace;

        const rLantern = 0.095;
        const lanternCap = makeMesh(
            'corner_lantern_cap',
            makeLatheProfile([[0, 0.14], [0.025, 0.12], [rLantern * 1.18, 0.03], [rLantern * 1.05, 0], [0, 0]], 6),
            matIron
        );
        lanternCap.position.set(0.86, bracketY - 0.10, 0.46);
        animGroup.add(lanternCap);

        const lanternBase = makeMesh(
            'corner_lantern_base',
            makeLatheProfile([[0, 0], [rLantern * 0.85, 0.02], [rLantern * 1.0, 0.05], [0, 0.05]], 6),
            matIron
        );
        lanternBase.position.set(0.86, bracketY - 0.32, 0.46);
        animGroup.add(lanternBase);

        const lanternCore = markNamedPart(makeMesh(
            'corner_lantern_glow',
            makeFaceted(new THREE.OctahedronGeometry(0.062, 1)),
            matFlame,
            false
        ));
        lanternCore.position.set(0.86, bracketY - 0.19, 0.46);
        animGroup.add(lanternCore);

        const lanternFinial = makeMesh('corner_lantern_finial', makeLatheProfile([[0, 0], [0.024, 0.02], [0.012, 0.05], [0, 0.065]], 8), matBrass);
        lanternFinial.position.set(0.86, bracketY + 0.02, 0.46);
        animGroup.add(lanternFinial);

        const signBar = makeStrutBetween('tavern_sign_bar', [0.84, bracketY + 0.04, 0.22], [0.42, bracketY + 0.04, 0.34], [0.014, 0.014], matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });
        void signBar;

        const signBoard = markNamedPart(makeMesh(
            'tavern_hanging_sign',
            bakeConvexEdgeHighlight(makeRoundedBox(0.44, 0.32, 0.042, 0.010, 2, L.smooth)),
            matWoodDark
        ));
        signBoard.position.set(0.56, bracketY - 0.18, 0.30);
        animGroup.add(signBoard);

        mountSurfaceDecal('tavern_sign_decal_front', signBoard, matSignDecal, [0.39, 0.27], { face: '+z', surfaceOffset: 0.0045 });
        mountSurfaceDecal('tavern_sign_decal_back', signBoard, matSignDecal, [0.39, 0.27], { face: '-z', surfaceOffset: 0.0045 });
    }

    // ---- 7. Structure Knob 2: Oak Ale Barrel & Interior Tankard Shelf ----
    if (hasCornerBarrel) {
        const rBarrel = 0.21;
        const barrelH = 0.62;
        const barrelGeo = makeLatheProfile([
            [0, 0], [rBarrel * 0.80, 0], [rBarrel * 0.83, 0.03],
            [rBarrel * 0.96, barrelH * 0.26], [rBarrel, barrelH * 0.50],
            [rBarrel * 0.96, barrelH * 0.74], [rBarrel * 0.83, barrelH - 0.03],
            [rBarrel * 0.80, barrelH], [0, barrelH]
        ], 14);
        const barrel = markNamedPart(makeMesh('corner_ale_barrel', barrelGeo, matWoodDark));
        barrel.position.set(-0.70, 0.0, 0.43);
        animGroup.add(barrel);
        barrelGeo.dispose();

        const hoopGeo = new THREE.TorusGeometry(rBarrel * 0.97, 0.012, 6, 16);
        hoopGeo.rotateX(Math.PI * 0.5);
        for (const [hi, hy, hs] of [[1, 0.11, 0.92], [2, 0.31, 1.01], [3, 0.51, 0.92]]) {
            const hoop = makeMesh(`barrel_iron_hoop_${hi}`, hoopGeo, matIron);
            hoop.position.set(-0.70, hy, 0.43);
            hoop.scale.set(hs, 1, hs);
            animGroup.add(hoop);
        }
        hoopGeo.dispose();

        const spigot = makeMesh('barrel_brass_spigot', makeRoundedBox(0.036, 0.036, 0.085, 0.008, 1, 2.4), matBrass);
        spigot.position.set(-0.70, 0.18, 0.43 + rBarrel * 0.96);
        animGroup.add(spigot);

        const intShelf = markNamedPart(makeMesh(
            'interior_corner_shelf',
            bakeConvexEdgeHighlight(makeRoundedBox(0.62, 0.048, 0.22, 0.008, 1, L.smooth)),
            matWoodDark
        ));
        intShelf.position.set(0.32, 1.46, -L.wallD * 0.5 - 0.11);
        animGroup.add(intShelf);

        const rTankard = 0.046;
        const tankardGeo = makeLatheProfile([
            [0, 0], [rTankard, 0], [rTankard * 0.92, 0.12], [rTankard * 0.86, 0.135], [0, 0.135]
        ], 10);
        for (const [ti, tx] of [[1, 0.18], [2, 0.42]]) {
            const mug = makeMesh(`interior_ale_tankard_${ti}`, tankardGeo, matBrass);
            mug.position.set(tx, 1.484, -L.wallD * 0.5 - 0.11);
            animGroup.add(mug);
        }
        tankardGeo.dispose();
    }

    // ---- 8. Standard 2.0m Modular Sockets & Analytical Colliders ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [0.86, L.wallH - 0.62, L.wallD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('window_sill', animGroup, [L.winX, L.winBotY + 0.02, L.wallD * 0.5 + 0.08], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_tavern_front_wall',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.wallH * 0.5, 0],
        halfExtents: [1.0, L.wallH * 0.5, L.wallD * 0.5 + 0.04],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_tavern_return_wall',
        type: 'box',
        parentNode: animGroup,
        center: [L.returnCenterX, L.wallH * 0.5, L.returnCenterZ],
        halfExtents: [L.wallD * 0.5, L.wallH * 0.5, L.returnLen * 0.5],
        layer: 'architecture'
    });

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