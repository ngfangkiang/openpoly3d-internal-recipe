// Asset: modular_pier_cleat_post | Pack: water_river | OpenPoly3D V1.0 Recipe
// Modular 2.0m dockside pier edge beam with asymmetric timber pilings, cast-iron cleat/bollard, and optional harbor lantern + rope.
// Grid-locked 2.000m X-span (flat mating ends), vinyl_chibi proportions, 4-view maritime detail.

export const meta = {
    id: 'modular_pier_cleat_post',
    name: 'Modular Pier Cleat Post',
    pack: 'water_river',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'mooring_anchor', 'harbor_lighting'],
    sceneTags: ['pier', 'dock', 'cleat', 'bollard', 'harbor', 'river', 'modular', 'maritime'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'harbor_oak', options: ['harbor_oak', 'weathered_driftwood', 'coastal_red_trim'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        postHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.45, step: 0.05 },
        cleatStyle: { type: 'select', group: 'structure', default: 'horned_cleat', options: ['horned_cleat', 'twin_bollard'] },
        hasRopeAndLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Harbor Oak Cleat Post', values: { colorway: 'harbor_oak', accentColor: '', postHeight: 1.15, cleatStyle: 'horned_cleat', hasRopeAndLantern: true, nightMode: false } },
        compact_min: { label: 'Low Driftwood Cleat', values: { colorway: 'weathered_driftwood', accentColor: '', postHeight: 0.90, cleatStyle: 'horned_cleat', hasRopeAndLantern: false, nightMode: false } },
        grand_max: { label: 'Tall Coastal Twin Bollard', values: { colorway: 'coastal_red_trim', accentColor: '', postHeight: 1.45, cleatStyle: 'twin_bollard', hasRopeAndLantern: true, nightMode: false } },
        night_or_state: { label: 'Lit Harbor Pier Night', values: { colorway: 'harbor_oak', accentColor: '#FF9E2C', postHeight: 1.20, cleatStyle: 'horned_cleat', hasRopeAndLantern: true, nightMode: true } },
        alt_silhouette: { label: 'Driftwood Twin Bollard', values: { colorway: 'weathered_driftwood', accentColor: '#00E5FF', postHeight: 1.30, cleatStyle: 'twin_bollard', hasRopeAndLantern: false, nightMode: false } }
    },
    relatedAssets: ['modular_pier_plank_deck', 'modular_pier_corner_post', 'harbor_rope_bollard_prop', 'coastal_wooden_rowboat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, wrapRibbonOnSurface,
        registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harbor_oak', 'weathered_driftwood', 'coastal_red_trim'], 'harbor_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const postHeight = clamp(options.postHeight, 0.90, 1.45, 1.15);
    const cleatStyle = pick(options.cleatStyle, ['horned_cleat', 'twin_bollard'], 'horned_cleat');
    const hasRopeAndLantern = options.hasRopeAndLantern !== undefined ? Boolean(options.hasRopeAndLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, postHeight, cleatStyle, hasRopeAndLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        harbor_oak: {
            woodMain: '#9C6B3F', woodDark: '#6E4726', paintTrim: '#2F6FD6',
            iron: '#3A414A', brass: '#D4A24C', rope: '#D6BE92',
            fender: '#2E333B', glass: '#8FD3F4', glow: '#FF9E2C'
        },
        weathered_driftwood: {
            woodMain: '#8A8478', woodDark: '#5D5952', paintTrim: '#526B7A',
            iron: '#353C45', brass: '#B89352', rope: '#C8B89A',
            fender: '#2B3038', glass: '#9AD6EC', glow: '#FFB74D'
        },
        coastal_red_trim: {
            woodMain: '#A67244', woodDark: '#6A4426', paintTrim: '#C93B4B',
            iron: '#323842', brass: '#D9A84E', rope: '#DFC99E',
            fender: '#2A2F36', glass: '#96DAF5', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harbor_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        curbH: 0.18,
        curbD: 0.38,
        deckCapH: 0.044,
        deckCapD: 0.42,
        deckTopY: 0.216,
        postH: postHeight,
        mainPostX: -0.56,
        rMainBase: 0.145,
        rMainTop: 0.130,
        guardPostX: 0.62,
        guardPostH: postHeight * 0.66,
        rGuardBase: 0.115,
        rGuardTop: 0.102,
        plinthX: 0.06,
        plinthW: 0.54,
        plinthH: 0.14,
        plinthD: 0.32,
        plinthTopY: 0.344,
        rRope: 0.022,
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matWoodMain = makeMat('mat_pier_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.76, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.postH], weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_pier_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.02,
        microTexture: true, microKind: 'wood', aoYRange: [0, L.postH], weathering: 'subtle'
    });
    const matPaintTrim = makeMat('mat_pier_paint_trim', 'secondary_trim', {
        color: pal.paintTrim, roughness: 0.48, metalness: 0.06,
        aoYRange: [0, L.postH]
    });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        microTexture: true, microKind: 'metal', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_pier_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.0,
        microTexture: true, microKind: 'woven_basket'
    });
    const matFender = makeMat('mat_pier_fender', 'primary_surface', {
        color: pal.fender, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_pier_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.12, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matLanternCore = makeMat('mat_pier_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_pier_berth_decal', (ctx, w, h) => {
        ctx.fillStyle = '#253240';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.save();
        ctx.translate(16, 20);
        ctx.scale(0.32, 0.72);
        drawCivilizationMotif(ctx, w, h, 'maritime_anchor', {
            primaryColor: '#D4A24C', accentColor: '#FFF6E5', transparentBg: true
        });
        ctx.restore();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 46px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('BERTH 04', w * 0.36, h * 0.40, w * 0.56);
        ctx.fillStyle = '#D4A24C';
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('MAX 12T MOOR', w * 0.36, h * 0.70, w * 0.56);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harbor_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pier_wood_main) matByName.mat_pier_wood_main.color.set(p.woodMain);
        if (matByName.mat_pier_wood_dark) matByName.mat_pier_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pier_paint_trim) matByName.mat_pier_paint_trim.color.set(p.paintTrim);
        if (matByName.mat_pier_iron) matByName.mat_pier_iron.color.set(p.iron);
        if (matByName.mat_pier_brass) matByName.mat_pier_brass.color.set(p.brass);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_pier_fender) matByName.mat_pier_fender.color.set(p.fender);
        if (matByName.mat_pier_lantern_core) {
            matByName.mat_pier_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_pier_lantern_core, g, 0.28);
            setNightEmissive(matByName.mat_pier_lantern_core, g, 1.65);
        }
    });

    // 1. Primary 2.000m Grid-Locked Pier Edge Curb & Rub Rails (flat X ends for seamless tiling)
    const curbGeo = makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const curbMesh = markNamedPart(makeMesh('pier_curb_beam', curbGeo, matWoodDark));
    curbMesh.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(curbMesh);

    const rubRailGeo = makeRoundedBox(L.spanW, 0.088, 0.050, 0.010, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const rubFront = markNamedPart(makeMesh('pier_rub_rail_front', rubRailGeo, matPaintTrim));
    rubFront.position.set(0, 0.086, L.curbD * 0.5 + 0.015);
    const rubBack = markNamedPart(makeMesh('pier_rub_rail_back', rubRailGeo, matWoodMain));
    rubBack.position.set(0, 0.086, -(L.curbD * 0.5 + 0.015));
    animGroup.add(rubFront, rubBack);
    rubRailGeo.dispose();

    // 2. Top Deck Plank Caps (strictly inset within |x| <= 0.990m with subtle organic micro-tilt)
    const plankGeo = makeRoundedBox(0.484, L.deckCapH, L.deckCapD, 0.010, 2, L.smooth);
    const plankXs = [-0.744, -0.248, 0.248, 0.744];
    for (let i = 0; i < plankXs.length; i++) {
        const plank = makeMesh(`pier_deck_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWoodMain : matWoodDark);
        plank.position.set(plankXs[i], L.deckTopY - L.deckCapH * 0.5, 0);
        plank.rotation.z = (rand() - 0.5) * 0.014;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // 3. Main Hero Cleat Piling Post (asymmetric left) + Weather Cap + Iron Collars
    const mainPostGeo = makeLatheProfile([
        [0, 0],
        [L.rMainBase, 0],
        [L.rMainBase * 1.03, 0.14],
        [L.rMainBase * 0.96, L.postH * 0.45],
        [L.rMainTop, L.postH - 0.06],
        [L.rMainTop * 0.92, L.postH],
        [0, L.postH]
    ], 12);
    const mainPost = markNamedPart(makeMesh('main_cleat_post', mainPostGeo, matWoodMain));
    mainPost.position.set(L.mainPostX, 0, 0);
    animGroup.add(mainPost);

    const mainCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015],
        [L.rMainTop * 1.08, -0.015],
        [L.rMainTop * 1.12, 0.018],
        [L.rMainTop * 0.95, 0.052],
        [L.rMainTop * 0.42, 0.082],
        [0, 0.092]
    ], 12));
    const mainCap = markNamedPart(makeMesh('main_post_cap', mainCapGeo, matBrass));
    mainCap.position.set(L.mainPostX, L.postH - 0.008, 0);
    animGroup.add(mainCap);

    const bandTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMainTop * 1.08, 0], [L.rMainTop * 1.10, 0.032], [L.rMainTop * 1.08, 0.064], [0, 0.064]
    ], 12));
    const bandTop = makeMesh('main_post_band_top', bandTopGeo, matIron);
    bandTop.position.set(L.mainPostX, L.postH - 0.16, 0);
    const bandBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMainBase * 1.07, 0], [L.rMainBase * 1.09, 0.036], [L.rMainBase * 1.07, 0.072], [0, 0.072]
    ], 12));
    const bandBot = makeMesh('main_post_band_bot', bandBotGeo, matIron);
    bandBot.position.set(L.mainPostX, L.deckTopY - 0.008, 0);
    animGroup.add(bandTop, bandBot);

    const rivetGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.016, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rvx = L.mainPostX + Math.cos(ang) * (L.rMainTop * 1.09);
        const rvz = Math.sin(ang) * (L.rMainTop * 1.09);
        const rv = makeMesh(`main_band_rivet_${i + 1}`, rivetGeo, matBrass);
        rv.position.set(rvx, L.postH - 0.128, rvz);
        rv.rotation.z = Math.PI * 0.5;
        rv.rotation.y = -ang;
        animGroup.add(rv);
    }

    // 4. Secondary Guard Post (right) + Horizontal Rail & Diagonal Knee Brace
    const guardPostGeo = makeLatheProfile([
        [0, 0],
        [L.rGuardBase, 0],
        [L.rGuardBase * 0.98, L.guardPostH * 0.5],
        [L.rGuardTop, L.guardPostH - 0.04],
        [L.rGuardTop * 0.92, L.guardPostH],
        [0, L.guardPostH]
    ], 10);
    const guardPost = markNamedPart(makeMesh('guard_post_r', guardPostGeo, matWoodMain));
    guardPost.position.set(L.guardPostX, 0, 0);
    animGroup.add(guardPost);

    const guardCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012],
        [L.rGuardTop * 1.08, -0.012],
        [L.rGuardTop * 1.10, 0.016],
        [L.rGuardTop * 0.52, 0.056],
        [0, 0.064]
    ], 10));
    const guardCap = markNamedPart(makeMesh('guard_post_cap', guardCapGeo, matIron));
    guardCap.position.set(L.guardPostX, L.guardPostH - 0.008, 0);
    animGroup.add(guardCap);

    const guardBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGuardTop * 1.08, 0], [L.rGuardTop * 1.10, 0.028], [L.rGuardTop * 1.08, 0.056], [0, 0.056]
    ], 10));
    const guardBand = makeMesh('guard_post_band', guardBandGeo, matIron);
    guardBand.position.set(L.guardPostX, L.guardPostH - 0.13, 0);
    animGroup.add(guardBand);

    const railY = L.guardPostH - 0.16;
    const railSpan = (L.guardPostX - L.mainPostX) - 0.10;
    const guardRail = markNamedPart(makeMesh('pier_guard_rail', makeRoundedBox(railSpan, 0.072, 0.068, 0.012, 2, L.smooth), matWoodDark));
    guardRail.position.set((L.mainPostX + L.guardPostX) * 0.5, railY, -0.035);
    animGroup.add(guardRail);

    makeStrutBetween('pier_knee_brace',
        [L.mainPostX + 0.06, L.deckTopY + 0.02, -0.035],
        [L.mainPostX + 0.36, railY - 0.01, -0.035],
        0.026, matWoodDark, { embed: 0.022, radialSeg: 8, parent: animGroup }
    );

    // 5. Raised Cleat Plinth + Bolted Cast-Iron Baseplate + Structure Knob (Horned Cleat vs Twin Bollard)
    const plinthMesh = markNamedPart(makeMesh('cleat_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014, 2, L.smooth), matWoodDark));
    plinthMesh.position.set(L.plinthX, L.plinthTopY - L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const basePlateMesh = markNamedPart(makeMesh('cleat_base_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.38, 0.032, 0.21, 0.008, 2, 2.5)), matIron));
    basePlateMesh.position.set(L.plinthX, L.plinthTopY + 0.008, 0);
    animGroup.add(basePlateMesh);

    const boltGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.022, 6);
    for (const [bi, bx, bz] of [[1, -0.145, -0.068], [2, 0.145, -0.068], [3, -0.145, 0.068], [4, 0.145, 0.068]]) {
        const bolt = makeMesh(`cleat_bolt_${bi}`, boltGeo, matBrass);
        bolt.position.set(L.plinthX + bx, L.plinthTopY + 0.028, bz);
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    const cleatBaseY = L.plinthTopY + 0.020;
    if (cleatStyle === 'horned_cleat') {
        const legGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.01], [0.044, -0.01], [0.034, 0.045], [0.032, 0.105], [0, 0.105]
        ], 10));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'r' : 'l';
            const leg = markNamedPart(makeMesh(`cleat_leg_${tag}`, legGeo, matIron));
            leg.position.set(L.plinthX + sgn * 0.075, cleatBaseY, 0);
            animGroup.add(leg);
        }
        legGeo.dispose();

        const hornPts = [
            [-0.25, 0.132, 0],
            [-0.17, 0.102, 0],
            [-0.08, 0.098, 0],
            [0.0, 0.102, 0],
            [0.08, 0.098, 0],
            [0.17, 0.102, 0],
            [0.25, 0.132, 0]
        ];
        const hornRadii = [0.016, 0.030, 0.038, 0.042, 0.038, 0.030, 0.016];
        const hornGeo = bakeConvexEdgeHighlight(makeTaperedTube(hornPts, hornRadii, 20, 10, {
            profile: 'round', capEnds: true, normalHint: [0, 1, 0]
        }));
        const hornBar = markNamedPart(makeMesh('cleat_horn_bar', hornGeo, matIron));
        hornBar.position.set(L.plinthX, cleatBaseY, 0);
        animGroup.add(hornBar);
    } else {
        const bittGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.01],
            [0.068, -0.01],
            [0.056, 0.025],
            [0.048, 0.175],
            [0.072, 0.205],
            [0.066, 0.232],
            [0.032, 0.244],
            [0, 0.246]
        ], 12));
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'r' : 'l';
            const bitt = markNamedPart(makeMesh(`bollard_post_${tag}`, bittGeo, matIron));
            bitt.position.set(L.plinthX + sgn * 0.095, cleatBaseY, 0);
            animGroup.add(bitt);
        }
        bittGeo.dispose();

        const crossPin = markNamedPart(makeMesh('bollard_cross_pin', bakeConvexEdgeHighlight(makeRoundedBox(0.34, 0.042, 0.042, 0.012, 2, 2.4)), matBrass));
        crossPin.position.set(L.plinthX, cleatBaseY + 0.125, 0);
        animGroup.add(crossPin);
    }

    // 6. Waterside Dock Bumpers (+Z) & Deckside Structural L-Gussets (-Z for back_34 polish)
    const fenderGeo = makeRoundedBox(0.28, 0.135, 0.088, 0.028, 2, L.smooth);
    const fenderBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055, 0.155, 0.055, 0.008, 1, 2.5));
    for (const [fi, fx] of [[1, -0.64], [2, 0.64]]) {
        const fender = makeMesh(`fender_bumper_${fi}`, fenderGeo, matFender);
        fender.position.set(fx, 0.095, L.curbD * 0.5 + 0.048);
        const fBrk = makeMesh(`fender_bracket_${fi}`, fenderBracketGeo, matIron);
        fBrk.position.set(fx, 0.095, L.curbD * 0.5 + 0.018);
        animGroup.add(fender, fBrk);
    }
    fenderGeo.dispose();
    fenderBracketGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.18, 0.075, 0.010, 1, 2.5));
    for (const [gi, gx] of [[1, L.mainPostX], [2, L.guardPostX]]) {
        const gus = makeMesh(`back_gusset_${gi}`, gussetGeo, matIron);
        gus.position.set(gx, L.deckTopY + 0.065, -(L.curbD * 0.5 - 0.025));
        animGroup.add(gus);
    }
    gussetGeo.dispose();

    // 7. Maritime Berth Plaque + Surface Decal (+Z front of cleat plinth)
    const plaquePlate = markNamedPart(makeMesh('berth_plaque_plate', makeRoundedBox(0.26, 0.11, 0.018, 0.004, 1, 2.5), matIron));
    plaquePlate.position.set(L.plinthX, L.plinthTopY - L.plinthH * 0.5, L.plinthD * 0.5 + 0.005);
    animGroup.add(plaquePlate);
    mountSurfaceDecal('berth_plaque_decal', plaquePlate, plaqueDecalMat, [0.236, 0.094], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // 8. Optional Hemp Rope Coils + Post Hitch Wrap + Harbor Storm Lantern
    if (hasRopeAndLantern) {
        const wrapGeo = wrapRibbonOnSurface(
            (y) => {
                const t = clamp((y - 0.24) / Math.max(0.2, L.postH - 0.30), 0, 1, 0.5);
                return L.rMainBase * (1 - t) + L.rMainTop * t;
            },
            0.28, 0.54,
            { turns: 4.0, samples: 44, thickness: 0.022, width: 0.026, embed: 0.006, profile: 'round' }
        );
        const postWrap = markNamedPart(makeMesh('main_post_rope_wrap', wrapGeo, matRope));
        postWrap.position.set(L.mainPostX, 0, 0);
        animGroup.add(postWrap);

        for (let ci = 0; ci < 3; ci++) {
            const rCoil = L.rGuardBase + 0.038 + (2 - ci) * 0.022;
            const coilPts = [];
            const segs = 18;
            for (let s = 0; s < segs; s++) {
                const a = (s / segs) * Math.PI * 2;
                coilPts.push([Math.cos(a) * rCoil, 0, Math.sin(a) * rCoil]);
            }
            const coilGeo = makeTaperedTube(coilPts, L.rRope, 20, 8, { closed: true, profile: 'round', normalHint: [0, 1, 0] });
            const coil = makeMesh(`guard_rope_coil_${ci + 1}`, coilGeo, matRope);
            coil.position.set(L.guardPostX, L.deckTopY + L.rRope * 0.72 + ci * (L.rRope * 1.48), 0);
            animGroup.add(coil);
        }

        // Curved wrought-iron gooseneck lantern arm extending left (outer lantern edge strictly |x| <= 0.92m)
        const lanX = L.mainPostX - 0.25;
        const lanTopY = L.postH - 0.04;
        const armPts = [
            [L.mainPostX - L.rMainTop * 0.78, L.postH - 0.24, 0],
            [L.mainPostX - 0.16, L.postH - 0.14, 0],
            [lanX - 0.02, lanTopY + 0.06, 0],
            [lanX, lanTopY + 0.01, 0]
        ];
        const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, [0.018, 0.015, 0.013, 0.012], 14, 8, { capEnds: true }));
        const lanArm = markNamedPart(makeMesh('lantern_gooseneck_arm', armGeo, matIron));
        animGroup.add(lanArm);

        const lanCenterY = lanTopY - 0.135;
        const lanRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.095, 0], [0.088, 0.028], [0.048, 0.065], [0.022, 0.092], [0, 0.098]
        ], 10));
        const lanRoof = markNamedPart(makeMesh('lantern_cap', lanRoofGeo, matBrass));
        lanRoof.position.set(lanX, lanCenterY + 0.068, 0);
        animGroup.add(lanRoof);

        const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.036, 0], [0.072, 0.022], [0.078, 0.046], [0, 0.046]
        ], 10));
        const lanBase = markNamedPart(makeMesh('lantern_base', lanBaseGeo, matIron));
        lanBase.position.set(lanX, lanCenterY - 0.112, 0);
        animGroup.add(lanBase);

        const lanGlassGeo = makeLatheProfile([
            [0, -0.068], [0.056, -0.068], [0.068, 0], [0.060, 0.072], [0, 0.072]
        ], 10);
        const lanGlass = markNamedPart(makeMesh('lantern_glass', lanGlassGeo, matGlass, false));
        lanGlass.position.set(lanX, lanCenterY, 0);
        animGroup.add(lanGlass);

        const lanCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.034, 0));
        const lanCore = markNamedPart(makeMesh('lantern_emissive_core', lanCoreGeo, matLanternCore, false));
        lanCore.position.set(lanX, lanCenterY - 0.005, 0);
        animGroup.add(lanCore);

        for (let gi = 0; gi < 3; gi++) {
            const a = (gi / 3) * Math.PI * 2 + Math.PI / 6;
            const gx = lanX + Math.cos(a) * 0.074;
            const gz = Math.sin(a) * 0.074;
            makeStrutBetween(`lantern_cage_bar_${gi + 1}`,
                [gx, lanCenterY - 0.072, gz],
                [gx, lanCenterY + 0.074, gz],
                0.006, matBrass, { embed: 0.008, radialSeg: 6, parent: animGroup }
            );
        }
    }

    rivetGeo.dispose();

    // 9. Strongly-Bound Modular Snap & Mooring Sockets
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('custom_mooring_tie', animGroup, [L.plinthX, cleatBaseY + (cleatStyle === 'horned_cleat' ? 0.105 : 0.13), 0], [0, 0, 0], {
        accepts: ['reins_anchor', 'prop_small']
    });

    // 10. Low-Poly Analytical Colliders (2 clean boxes: full 2m curb + upright post/cleat zone)
    addCollider({
        name: 'col_pier_curb', type: 'box', parentNode: animGroup,
        center: [0, L.deckTopY * 0.5, 0],
        halfExtents: [1.0, L.deckTopY * 0.5, L.deckCapD * 0.5],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pier_posts', type: 'box', parentNode: animGroup,
        center: [0.02, L.deckTopY + (L.postH - L.deckTopY) * 0.5, 0],
        halfExtents: [0.76, (L.postH - L.deckTopY) * 0.5, 0.19],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}