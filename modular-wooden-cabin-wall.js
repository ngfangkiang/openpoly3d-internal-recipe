// Asset: modular_wooden_cabin_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2.0m seamless modular timber cabin wall with stone dado, recessed glazed window, hinged shutters & eave trim.

export const meta = {
    id: 'modular_wooden_cabin_wall',
    name: 'Modular Wooden Cabin Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'openable_shutters', 'tiling_wall', 'window_sill_mount'],
    sceneTags: ['cabin', 'wooden', 'timber', 'log', 'wall', 'modular', 'cozy', 'cottage', 'village'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'warm_pine', options: ['warm_pine', 'cedar_lodge', 'weathered_spruce'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'rafter_tails', options: ['eave_beam', 'rafter_tails', 'carved_fascia'] },
        hasWindowExtras: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.75, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Warm Pine Cabin Wall', values: { colorway: 'warm_pine', accentColor: '', wallHeight: 3.0, topTrimStyle: 'rafter_tails', hasWindowExtras: true, openAmount: 0.75, nightMode: false } },
        compact_min: { label: 'Low Shuttered Spruce', values: { colorway: 'weathered_spruce', accentColor: '', wallHeight: 2.6, topTrimStyle: 'eave_beam', hasWindowExtras: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Tall Cedar Lodge Wall', values: { colorway: 'cedar_lodge', accentColor: '', wallHeight: 3.4, topTrimStyle: 'carved_fascia', hasWindowExtras: true, openAmount: 1.0, nightMode: false } },
        night_or_state: { label: 'Cozy Lantern Night', values: { colorway: 'warm_pine', accentColor: '#FF9E2C', wallHeight: 3.0, topTrimStyle: 'carved_fascia', hasWindowExtras: true, openAmount: 0.85, nightMode: true } },
        alt_silhouette: { label: 'Bare Rafter Cedar', values: { colorway: 'cedar_lodge', accentColor: '#56A846', wallHeight: 3.2, topTrimStyle: 'rafter_tails', hasWindowExtras: false, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['modular_wooden_cabin_door', 'modular_wooden_cabin_corner', 'modular_wooden_cabin_roof_eave', 'modular_cabin_porch_railing'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['warm_pine', 'cedar_lodge', 'weathered_spruce'], 'warm_pine');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const topTrimStyle = pick(options.topTrimStyle, ['eave_beam', 'rafter_tails', 'carved_fascia'], 'rafter_tails');
    const hasWindowExtras = options.hasWindowExtras !== undefined ? Boolean(options.hasWindowExtras) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, topTrimStyle, hasWindowExtras, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        warm_pine: { log: '#9C6B3F', trim: '#6E4726', shutter: '#3B6E4C', stone: '#7A828E', chinking: '#E6DCC8', iron: '#363C45', brass: '#D4A24C', glass: '#9AD6F2', glow: '#FF9E2C', foliage: '#4B8E42', blossom: '#E85D75' },
        cedar_lodge: { log: '#8B4F30', trim: '#56301B', shutter: '#9E3D36', stone: '#736D66', chinking: '#DFD3BE', iron: '#32363E', brass: '#D9A74A', glass: '#93CFE8', glow: '#FFA43B', foliage: '#3B7A40', blossom: '#F4B942' },
        weathered_spruce: { log: '#7E7265', trim: '#4F473E', shutter: '#3B5C78', stone: '#68717C', chinking: '#D6D1C6', iron: '#2F353D', brass: '#C69A52', glass: '#8CC6DE', glow: '#FFAD42', foliage: '#4D7D50', blossom: '#E38B6D' }
    };
    const pal = PALETTES[colorway] || PALETTES.warm_pine;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.34,
        coreD: 0.27,
        dadoH: 0.44,
        sillBeamH: 0.075,
        corniceH: 0.22,
        winW: 0.92,
        winH: 1.04,
        winBotY: 1.02,
        winTopY: 2.06,
        shutterW: 0.435,
        shutterH: 0.99,
        shutterThick: 0.038,
        maxOpenRad: 136 * Math.PI / 180,
        smooth: roleProfile.smoothness || 2.35
    });

    const matStone = makeMat('mat_cabin_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matChinking = makeMat('mat_cabin_chinking', 'stone_mineral', {
        color: pal.chinking, roughness: 0.90, metalness: 0.01, aoYRange: [0, L.wallH]
    });
    const matLog = makeMat('mat_cabin_log', 'wood_natural', {
        color: pal.log, roughness: 0.74, metalness: 0.02, aoYRange: [0, L.wallH]
    });
    const matTrim = makeMat('mat_cabin_trim', 'wood_natural', {
        color: pal.trim, roughness: 0.68, metalness: 0.03, aoYRange: [0, L.wallH]
    });
    const matShutter = makeMat('mat_cabin_shutter', 'secondary_trim', {
        color: pal.shutter, roughness: 0.64, metalness: 0.03, microTexture: true, microKind: 'wood'
    });
    const matIron = makeMat('mat_cabin_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_cabin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_cabin_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_cabin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });
    const matFoliage = makeMat('mat_cabin_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });
    const matBlossom = makeMat('mat_cabin_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.48, metalness: 0.04
    });

    const matPlaqueDecal = makeCanvasDecal('mat_cabin_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#4B2E19';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#FFF3DC';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 42);
        ctx.lineTo(w * 0.36, 98);
        ctx.lineTo(w * 0.64, 98);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 58px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('04', w * 0.5, h * 0.67, w - 64);
    }, { width: 256, height: 256, roughness: 0.58, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.warm_pine;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cabin_log) matByName.mat_cabin_log.color.set(p.log);
        if (matByName.mat_cabin_trim) matByName.mat_cabin_trim.color.set(p.trim);
        if (matByName.mat_cabin_shutter) matByName.mat_cabin_shutter.color.set(p.shutter);
        if (matByName.mat_cabin_stone) matByName.mat_cabin_stone.color.set(p.stone);
        if (matByName.mat_cabin_chinking) matByName.mat_cabin_chinking.color.set(p.chinking);
        if (matByName.mat_cabin_foliage) matByName.mat_cabin_foliage.color.set(p.foliage);
        if (matByName.mat_cabin_blossom) matByName.mat_cabin_blossom.color.set(p.blossom);
        if (matByName.mat_cabin_glow) {
            matByName.mat_cabin_glow.color.set(g);
            setDayEmissive(matByName.mat_cabin_glow, g, 0.20);
            setNightEmissive(matByName.mat_cabin_glow, g, 1.45);
        }
    });

    // Tier 1: Stone Foundation Dado & Timber Sill Beam (flush x = ±1.000m)
    const dadoBase = markNamedPart(makeMesh(
        'cabin_stone_dado',
        makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.036, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matStone
    ));
    dadoBase.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoBase);

    const stoneSpec = [
        [-0.72, 0.14, 0.194, 0.28, 0.13], [-0.26, 0.28, 0.194, 0.30, 0.12], [0.34, 0.15, 0.194, 0.26, 0.14],
        [0.74, 0.30, 0.194, 0.24, 0.11], [-0.56, 0.22, -0.194, 0.28, 0.13], [0.48, 0.18, -0.194, 0.30, 0.13]
    ];
    for (let i = 0; i < stoneSpec.length; i++) {
        const [sx, sy, sz, sw, sh] = stoneSpec[i];
        const stone = makeMesh(`dado_fieldstone_${i + 1}`, makeRoundedBox(sw, sh, 0.022, 0.008, 1, 2.4), matStone);
        stone.position.set(sx, sy, sz);
        animGroup.add(stone);
    }

    const sillBeam = markNamedPart(makeMesh(
        'cabin_sill_beam',
        makeRoundedBox(L.wallW, L.sillBeamH, L.wallD + 0.056, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    sillBeam.position.set(0, L.dadoH + L.sillBeamH * 0.5, 0);
    animGroup.add(sillBeam);

    // Tier 2: Stacked Horizontal Timber Log Shaft + Recessed Chinking Core
    const shaftBotY = L.dadoH + L.sillBeamH;
    const shaftTopY = L.wallH - L.corniceH;
    const sidePierW = (L.wallW - L.winW) * 0.5;

    const lowerCoreH = L.winBotY - shaftBotY;
    const lowerCore = makeMesh('chinking_core_lower', makeRoundedBox(L.wallW, lowerCoreH, L.coreD, 0.006, { segments: 1, flatAxes: ['x'] }), matChinking);
    lowerCore.position.set(0, shaftBotY + lowerCoreH * 0.5, 0);
    animGroup.add(lowerCore);

    const upperCoreH = shaftTopY - L.winTopY;
    const upperCore = makeMesh('chinking_core_upper', makeRoundedBox(L.wallW, upperCoreH, L.coreD, 0.006, { segments: 1, flatAxes: ['x'] }), matChinking);
    upperCore.position.set(0, L.winTopY + upperCoreH * 0.5, 0);
    animGroup.add(upperCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pierCore = makeMesh(`chinking_core_pier_${tag}`, makeRoundedBox(sidePierW, L.winH, L.coreD, 0.006, { segments: 1, flatAxes: ['x'] }), matChinking);
        pierCore.position.set(sgn * (L.wallW * 0.5 - sidePierW * 0.5), L.winBotY + L.winH * 0.5, 0);
        animGroup.add(pierCore);
    }

    const addLogBand = (prefix, yStart, yEnd, width, xCenter, count) => {
        const bandH = yEnd - yStart;
        const stepH = bandH / count;
        const logH = Math.max(0.11, stepH - 0.014);
        const logGeo = makeRoundedBox(width, logH, L.wallD, Math.min(0.042, logH * 0.32), { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
        for (let i = 0; i < count; i++) {
            const log = makeMesh(`${prefix}_${i + 1}`, logGeo, matLog);
            const zJitter = (rand() - 0.5) * 0.006;
            log.position.set(xCenter, yStart + stepH * (i + 0.5), zJitter);
            animGroup.add(log);
        }
        logGeo.dispose();
    };

    addLogBand('log_lower', shaftBotY, L.winBotY, L.wallW, 0, 2);
    addLogBand('log_pier_l', L.winBotY, L.winTopY, sidePierW, -(L.wallW * 0.5 - sidePierW * 0.5), 4);
    addLogBand('log_pier_r', L.winBotY, L.winTopY, sidePierW, +(L.wallW * 0.5 - sidePierW * 0.5), 4);
    const upperLogCount = Math.max(2, Math.round(upperCoreH / 0.24));
    addLogBand('log_upper', L.winTopY, shaftTopY, L.wallW, 0, upperLogCount);

    // Recessed Cabin Window Bay (Front + Back Interior)
    const winCenterY = L.winBotY + L.winH * 0.5;
    const winRecessFront = markNamedPart(makeMesh(
        'window_recess_front',
        makeRecessedPanel(L.winW - 0.012, L.winH - 0.012, 0.24, 0.052, 0.19, 0.010, { face: '+z' }),
        matTrim
    ));
    winRecessFront.position.set(0, winCenterY, 0.065);
    winRecessFront.userData.aoOccluder = false;
    animGroup.add(winRecessFront);

    const winRecessBack = makeMesh(
        'window_recess_back',
        makeRecessedPanel(L.winW - 0.012, L.winH - 0.012, 0.12, 0.052, 0.075, 0.008, { face: '-z' }),
        matTrim
    );
    winRecessBack.position.set(0, winCenterY, -0.125);
    winRecessBack.userData.aoOccluder = false;
    animGroup.add(winRecessBack);

    const glowPane = markNamedPart(makeMesh('window_glow_core', makeRoundedBox(L.winW - 0.12, L.winH - 0.12, 0.012, 0.003, 1, 2.2), matGlow, false));
    glowPane.position.set(0, winCenterY, 0.016);
    animGroup.add(glowPane);

    const glassFront = makeMesh('window_glass_front', makeRoundedBox(L.winW - 0.11, L.winH - 0.11, 0.010, 0.002, 1, 2.2), matGlass, false);
    glassFront.position.set(0, winCenterY, 0.042);
    animGroup.add(glassFront);

    const glassBack = makeMesh('window_glass_back', makeRoundedBox(L.winW - 0.11, L.winH - 0.11, 0.010, 0.002, 1, 2.2), matGlass, false);
    glassBack.position.set(0, winCenterY, -0.132);
    animGroup.add(glassBack);

    const muntinV = makeMesh('window_muntin_v', makeRoundedBox(0.032, L.winH - 0.10, 0.022, 0.005, 1, 2.4), matTrim);
    muntinV.position.set(0, winCenterY, 0.062);
    const muntinH = makeMesh('window_muntin_h', makeRoundedBox(L.winW - 0.10, 0.032, 0.022, 0.005, 1, 2.4), matTrim);
    muntinH.position.set(0, winCenterY + 0.04, 0.078);
    animGroup.add(muntinV, muntinH);

    const winSill = markNamedPart(makeMesh('window_outer_sill', makeRoundedBox(L.winW + 0.12, 0.056, 0.12, 0.012, 2, 2.4), matTrim));
    winSill.position.set(0, L.winBotY - 0.018, L.wallD * 0.5 + 0.048);
    const winHeader = makeMesh('window_outer_header', makeRoundedBox(L.winW + 0.10, 0.064, 0.088, 0.012, 2, 2.4), matTrim);
    winHeader.position.set(0, L.winTopY + 0.024, L.wallD * 0.5 + 0.028);
    animGroup.add(winSill, winHeader);

    const sillCorbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([[0, 0], [0.085, 0], [0.085, -0.025], [0.024, -0.095], [0, -0.095]], 0.054, 0.007, { axis: 'x', cornerRadius: 0.006 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'r' : 'l';
        const corbel = makeMesh(`window_sill_corbel_${tag}`, sillCorbelGeo, matTrim);
        corbel.position.set(sgn * (L.winW * 0.40), L.winBotY - 0.042, L.wallD * 0.5 - 0.005);
        animGroup.add(corbel);
    }
    sillCorbelGeo.dispose();

    // Articulated Twin Wooden Shutters (Zeroed Rest Pose + Offset Sink)
    const hingeZ = L.wallD * 0.5 + 0.036;
    const shutterPanelGeo = makeRoundedBox(L.shutterW, L.shutterH, L.shutterThick, 0.010, 2, 2.4);
    const shutterRailGeo = makeRoundedBox(L.shutterW - 0.024, 0.072, L.shutterThick + 0.016, 0.008, 1, 2.5);
    const shutterStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shutterW * 0.62, 0.042, L.shutterThick + 0.024, 0.006, 1, 2.6));
    const rKnob = 0.020;
    const knobGeo = new THREE.SphereGeometry(rKnob, 8, 6);

    for (const [side, sgn, limitsY, openSign] of [['l', -1, [-136, 0], -1], ['r', 1, [0, 136], 1]]) {
        const pivotX = sgn * (L.winW * 0.5 - 0.01);
        const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [pivotX, winCenterY, hingeZ], {
            role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: limitsY }, defaultOpenRatio: openAmount
        }));
        const off = makeOffsetGroup(pivot, `shutter_${side}_offset`, { rot: [0, openSign * openAmount * L.maxOpenRad, 0] });
        const dirIn = -sgn;
        const leafCenterX = dirIn * (L.shutterW * 0.5);

        const panel = markNamedPart(makeMesh(`shutter_leaf_${side}`, shutterPanelGeo, matShutter));
        panel.position.set(leafCenterX, 0, 0);
        off.add(panel);

        for (const [ri, ry] of [[1, 0.34], [2, -0.34]]) {
            const rail = makeMesh(`shutter_rail_${side}_${ri}`, shutterRailGeo, matTrim);
            rail.position.set(leafCenterX, ry, 0);
            off.add(rail);

            const strap = makeMesh(`shutter_hinge_strap_${side}_${ri}`, shutterStrapGeo, matIron);
            strap.position.set(dirIn * (L.shutterW * 0.31), ry, 0);
            off.add(strap);
        }

        const knob = makeMesh(`shutter_knob_${side}`, knobGeo, matBrass);
        knob.position.set(dirIn * (L.shutterW - 0.055), 0, L.shutterThick * 0.5 + rKnob * 0.7);
        off.add(knob);
    }
    shutterPanelGeo.dispose();
    shutterRailGeo.dispose();
    shutterStrapGeo.dispose();
    knobGeo.dispose();

    // Trail Marker Plaque & Surface Decal (Left Pier, above shutter sweep arc)
    const plaqueY = L.winTopY + 0.19;
    const plaqueBoard = markNamedPart(makeMesh('cabin_trail_plaque', makeRoundedBox(0.24, 0.24, 0.028, 0.008, 1, 2.5), matTrim));
    plaqueBoard.position.set(-0.74, plaqueY, L.wallD * 0.5 + 0.012);
    animGroup.add(plaqueBoard);
    mountSurfaceDecal('cabin_plaque_emblem', plaqueBoard, matPlaqueDecal, [0.21, 0.21], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Interior Back-Face Coat Rail & Pegs (-Z View Polish)
    const coatRail = markNamedPart(makeMesh('interior_coat_rail', makeRoundedBox(0.42, 0.078, 0.032, 0.008, 1, 2.5), matTrim));
    coatRail.position.set(0.73, 1.56, -L.wallD * 0.5 - 0.012);
    animGroup.add(coatRail);
    const rPeg = 0.015;
    const pegGeo = new THREE.CylinderGeometry(rPeg * 0.75, rPeg, 0.068, 8);
    for (let i = 0; i < 3; i++) {
        const peg = makeMesh(`interior_coat_peg_${i + 1}`, pegGeo, matBrass);
        peg.rotation.x = Math.PI * 0.5;
        peg.position.set(0.59 + i * 0.14, 1.56, -L.wallD * 0.5 - 0.045);
        animGroup.add(peg);
    }
    pegGeo.dispose();

    // Optional Window Extras: Flowerbox + Wrought-Iron Wall Lantern
    if (hasWindowExtras) {
        const boxY = L.winBotY - 0.145;
        const boxZ = L.wallD * 0.5 + 0.095;
        const flowerBox = markNamedPart(makeMesh('window_flowerbox', makeRecessedPanel(L.winW - 0.08, 0.17, 0.17, 0.026, 0.075, 0.008, { face: '+y' }), matTrim));
        flowerBox.position.set(0, boxY, boxZ);
        animGroup.add(flowerBox);

        const soilMound = makeMesh('flowerbox_soil', makeRoundedBox(L.winW - 0.15, 0.055, 0.115, 0.014, 1, 2.4), matStone);
        soilMound.position.set(0, boxY + 0.045, boxZ);
        animGroup.add(soilMound);

        const tuftPositions = [-0.28, -0.14, 0.0, 0.15, 0.29];
        for (let i = 0; i < tuftPositions.length; i++) {
            const tuft = makeMesh(`flowerbox_foliage_${i + 1}`, makeSmoothBlob(0.062 + (i % 2) * 0.012, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.8, scaleY: 0.85, seed: i + 11 }), matFoliage);
            tuft.position.set(tuftPositions[i], boxY + 0.105, boxZ + (i % 2 === 0 ? 0.012 : -0.010));
            animGroup.add(tuft);
        }
        const budGeo = makeFaceted(new THREE.OctahedronGeometry(0.028, 0));
        for (let i = 0; i < 4; i++) {
            const bud = makeMesh(`flowerbox_blossom_${i + 1}`, budGeo, matBlossom);
            bud.position.set(-0.24 + i * 0.16, boxY + 0.155, boxZ + 0.016);
            animGroup.add(bud);
        }
        budGeo.dispose();

        // Cabin Wall Lantern (Right Pier, y = 2.26m strictly clear above shutter sweep)
        const lanX = 0.74;
        const lanY = L.winTopY + 0.20;
        const lanZ = L.wallD * 0.5 + 0.012;
        const lanPlate = makeMesh('lantern_wall_plate', makeRoundedBox(0.08, 0.20, 0.026, 0.008, 1, 2.5), matIron);
        lanPlate.position.set(lanX, lanY, lanZ);
        const lanArm = makeMesh('lantern_bracket_arm', makeRoundedBox(0.032, 0.034, 0.17, 0.006, 1, 2.5), matIron);
        lanArm.position.set(lanX, lanY + 0.065, lanZ + 0.08);
        const lanRoof = markNamedPart(makeMesh('lantern_hood_cap', makeFaceted(new THREE.ConeGeometry(0.088, 0.075, 6)), matIron));
        lanRoof.position.set(lanX, lanY + 0.025, lanZ + 0.145);
        const lanGlass = makeMesh('lantern_glass_cage', makeRoundedBox(0.11, 0.14, 0.11, 0.016, 1, 2.4), matGlass, false);
        lanGlass.position.set(lanX, lanY - 0.072, lanZ + 0.145);
        const lanBase = makeMesh('lantern_base_cup', makeRoundedBox(0.125, 0.032, 0.125, 0.008, 1, 2.5), matIron);
        lanBase.position.set(lanX, lanY - 0.148, lanZ + 0.145);
        const rFlame = 0.036;
        const lanFlame = makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(rFlame, 0)), matGlow, false);
        lanFlame.position.set(lanX, lanY - 0.074, lanZ + 0.145);
        animGroup.add(lanPlate, lanArm, lanRoof, lanGlass, lanBase, lanFlame);
    }

    // Tier 3: Top Eave Cornice & Parametric Trim Structure
    const corniceBeam = markNamedPart(makeMesh(
        'cabin_eave_beam',
        makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.064, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] }),
        matTrim
    ));
    corniceBeam.position.set(0, L.wallH - L.corniceH * 0.5, 0);
    animGroup.add(corniceBeam);

    const eaveCap = makeMesh(
        'cabin_eave_cap',
        makeRoundedBox(L.wallW, 0.048, L.wallD + 0.14, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] }),
        matLog
    );
    eaveCap.position.set(0, L.wallH - 0.024, 0);
    animGroup.add(eaveCap);

    if (topTrimStyle === 'rafter_tails') {
        const rafterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[-0.28, -0.048], [0.28, -0.048], [0.33, 0.012], [0.28, 0.052], [-0.28, 0.052], [-0.33, 0.012]],
            0.076, 0.008, { axis: 'x', cornerRadius: 0.006 }
        ));
        for (let i = 0; i < 5; i++) {
            const rx = -0.80 + i * 0.40;
            const rafter = makeMesh(`eave_rafter_tail_${i + 1}`, rafterGeo, matTrim);
            rafter.position.set(rx, L.wallH - L.corniceH * 0.55, 0);
            animGroup.add(rafter);
        }
        rafterGeo.dispose();
    } else if (topTrimStyle === 'carved_fascia') {
        const fasciaStrip = markNamedPart(makeMesh(
            'eave_carved_fascia',
            makeRoundedBox(L.wallW - 0.016, 0.092, 0.036, 0.008, 1, 2.5),
            matShutter
        ));
        fasciaStrip.position.set(0, L.wallH - 0.095, L.wallD * 0.5 + 0.062);
        animGroup.add(fasciaStrip);

        const eaveCorbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
            [[0, 0], [0.11, 0], [0.11, -0.03], [0.032, -0.14], [0, -0.14]],
            0.068, 0.008, { axis: 'x', cornerRadius: 0.007 }
        ));
        for (let i = 0; i < 3; i++) {
            const cx = -0.76 + i * 0.76;
            const corbel = makeMesh(`eave_fascia_corbel_${i + 1}`, eaveCorbelGeo, matTrim);
            corbel.position.set(cx, L.wallH - L.corniceH + 0.012, L.wallD * 0.5 - 0.004);
            animGroup.add(corbel);
        }
        eaveCorbelGeo.dispose();
    }

    // Standard 2.0m Modular Snap Sockets & Cabin Gameplay Sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('window_sill', animGroup, [0, L.winBotY + 0.012, L.wallD * 0.5 + 0.065], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('wall_mount', animGroup, [-0.74, plaqueY, L.wallD * 0.5 + 0.028], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}