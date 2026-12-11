// Asset: modular_timber_wall_straight | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked half-timbered straight wall module with stone dado, configurable bracing, and optional lantern niche.
// Rig: static_diorama | Align: locked | Seamless X = ±1.000m mating faces + shared world-height AO.

export const meta = {
    id: 'modular_timber_wall_straight',
    name: 'Modular Timber Wall Straight',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['timber', 'wall', 'modular', 'cottage', 'village', 'half_timbered', 'medieval'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oak_cottage', options: ['oak_cottage', 'nordic_pine', 'tudor_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        bracingStyle: { type: 'select', group: 'structure', default: 'chevron_braces', options: ['chevron_braces', 'cross_timber', 'vertical_studs'] },
        hasLanternAndNiche: { type: 'boolean', group: 'structure', default: true },
        topTrimStyle: { type: 'select', group: 'structure', default: 'corbel_eaves', options: ['corbel_eaves', 'battlement_beam', 'flush_crown'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Oak Cottage Wall',
            values: { colorway: 'oak_cottage', accentColor: '', wallHeight: 3.0, bracingStyle: 'chevron_braces', hasLanternAndNiche: true, topTrimStyle: 'corbel_eaves', nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Timber Wall',
            values: { colorway: 'oak_cottage', accentColor: '', wallHeight: 2.6, bracingStyle: 'vertical_studs', hasLanternAndNiche: false, topTrimStyle: 'flush_crown', nightMode: false }
        },
        grand_max: {
            label: 'Tall Tudor Manor Wall',
            values: { colorway: 'tudor_slate', accentColor: '', wallHeight: 3.4, bracingStyle: 'cross_timber', hasLanternAndNiche: true, topTrimStyle: 'corbel_eaves', nightMode: false }
        },
        night_or_state: {
            label: 'Lantern Lit Village Night',
            values: { colorway: 'oak_cottage', accentColor: '#FF9E2C', wallHeight: 3.0, bracingStyle: 'chevron_braces', hasLanternAndNiche: true, topTrimStyle: 'battlement_beam', nightMode: true }
        },
        alt_silhouette: {
            label: 'Nordic Fortified Wall',
            values: { colorway: 'nordic_pine', accentColor: '#56A846', wallHeight: 3.2, bracingStyle: 'cross_timber', hasLanternAndNiche: false, topTrimStyle: 'battlement_beam', nightMode: false }
        }
    },
    relatedAssets: ['modular_timber_wall_corner', 'modular_timber_wall_doorway', 'modular_timber_wall_window', 'modular_timber_pillar_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oak_cottage', 'nordic_pine', 'tudor_slate'], 'oak_cottage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const bracingStyle = pick(options.bracingStyle, ['chevron_braces', 'cross_timber', 'vertical_studs'], 'chevron_braces');
    const hasLanternAndNiche = options.hasLanternAndNiche !== undefined ? Boolean(options.hasLanternAndNiche) : true;
    const topTrimStyle = pick(options.topTrimStyle, ['corbel_eaves', 'battlement_beam', 'flush_crown'], 'corbel_eaves');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, bracingStyle, hasLanternAndNiche, topTrimStyle, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'modular_2m_kit', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oak_cottage: {
            plaster: '#EDE4D3', stone: '#7C828B', stoneDark: '#5B616A',
            timber: '#8C5B34', timberDark: '#5E3B1F', iron: '#343A42', brass: '#D4A24C', glow: '#FF9E2C'
        },
        nordic_pine: {
            plaster: '#E2DDD5', stone: '#68717A', stoneDark: '#4D555E',
            timber: '#A87444', timberDark: '#734C29', iron: '#2F363E', brass: '#C89B4B', glow: '#FFB347'
        },
        tudor_slate: {
            plaster: '#DDD9D0', stone: '#5F6670', stoneDark: '#434952',
            timber: '#4E3626', timberDark: '#352419', iron: '#2A2F36', brass: '#CFA052', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.oak_cottage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.56;
    const corniceH = topTrimStyle === 'battlement_beam' ? 0.30 : 0.22;
    const shaftH = wallHeight - dadoH - corniceH;
    const L = strictLayout({
        wallW: 2.0,
        trimMaxW: 1.992,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH,
        corniceH,
        shaftH,
        midRailY: dadoH + shaftH * 0.48,
        postInsetX: 0.87,
        postW: 0.14,
        beamD: 0.352,
        rPeg: 0.016,
        rLantern: 0.088
    });

    const matPlaster = makeMat('mat_timber_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.90, metalness: 0.0,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matStone = makeMat('mat_timber_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_timber_stone_trim', 'stone_mineral', {
        color: pal.stoneDark, roughness: 0.84, metalness: 0.03,
        aoYRange: [0, L.wallH]
    });
    const matTimber = makeMat('mat_timber_beam', 'wood_natural', {
        color: pal.timber, roughness: 0.72, metalness: 0.03,
        aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
    });
    const matTimberDark = makeMat('mat_timber_dark', 'secondary_trim', {
        color: pal.timberDark, roughness: 0.66, metalness: 0.04,
        aoYRange: [0, L.wallH]
    });
    const matIron = makeMat('mat_timber_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_timber_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_timber_lantern_glass', 'glass_clear', {
        color: '#C7E8F9', roughness: 0.10, metalness: 0.15,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_timber_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_timber_crest_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: '#3B281B', primaryColor: pal.brass, accentColor: '#C93B4B', transparentBg: false
        });
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oak_cottage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_timber_plaster) matByName.mat_timber_plaster.color.set(p.plaster);
        if (matByName.mat_timber_stone) matByName.mat_timber_stone.color.set(p.stone);
        if (matByName.mat_timber_stone_trim) matByName.mat_timber_stone_trim.color.set(p.stoneDark);
        if (matByName.mat_timber_beam) matByName.mat_timber_beam.color.set(p.timber);
        if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.timberDark);
        if (matByName.mat_timber_brass) matByName.mat_timber_brass.color.set(p.brass);
        if (matByName.mat_timber_lantern_glow) {
            matByName.mat_timber_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_timber_lantern_glow, g, 0.25);
            setNightEmissive(matByName.mat_timber_lantern_glow, g, 1.55);
        }
    });

    // ---- 1. Primary 3-Tier Seamless 2.000m Wall Core (flatAxes: ['x'] at x = ±1.000m) ----
    const dadoCoreGeo = makeRoundedBox(L.wallW, L.dadoH, L.wallD + 0.04, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const dadoCore = markNamedPart(makeMesh('wall_dado_core', dadoCoreGeo, matStone));
    dadoCore.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoCore);
    dadoCoreGeo.dispose();

    const dadoSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trimMaxW, 0.072, L.wallD + 0.088, 0.012, 2, 2.5));
    const dadoSill = markNamedPart(makeMesh('wall_dado_sill', dadoSillGeo, matStoneDark));
    dadoSill.position.set(0, L.dadoH + 0.012, 0);
    animGroup.add(dadoSill);
    dadoSillGeo.dispose();

    const plasterCoreGeo = makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const plasterCore = markNamedPart(makeMesh('wall_plaster_core', plasterCoreGeo, matPlaster));
    plasterCore.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(plasterCore);
    plasterCoreGeo.dispose();

    const corniceBaseH = topTrimStyle === 'battlement_beam' ? 0.16 : L.corniceH - 0.055;
    const corniceCoreGeo = makeRoundedBox(L.wallW, corniceBaseH, L.wallD + 0.064, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    const corniceCore = markNamedPart(makeMesh('wall_cornice_beam', corniceCoreGeo, matTimberDark));
    corniceCore.position.set(0, L.dadoH + L.shaftH + corniceBaseH * 0.5, 0);
    animGroup.add(corniceCore);
    corniceCoreGeo.dispose();

    const capH = 0.055;
    const capY = topTrimStyle === 'battlement_beam'
        ? L.dadoH + L.shaftH + corniceBaseH + capH * 0.5
        : L.wallH - capH * 0.5;
    const corniceCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trimMaxW, capH, L.wallD + 0.112, 0.012, 2, 2.4));
    const corniceCap = markNamedPart(makeMesh('wall_cornice_cap', corniceCapGeo, matTimber));
    corniceCap.position.set(0, capY, 0);
    animGroup.add(corniceCap);
    corniceCapGeo.dispose();

    // ---- 2. Stone Dado Ashlar Relief (Front & Back, strictly inboard of |x| <= 0.85m) ----
    const ashlarSpecs = [
        [-0.64, 0.17, L.wallD * 0.5 + 0.022, 0.34, 0.14],
        [0.06, 0.34, L.wallD * 0.5 + 0.022, 0.38, 0.15],
        [0.66, 0.18, L.wallD * 0.5 + 0.022, 0.30, 0.14],
        [-0.58, 0.35, -L.wallD * 0.5 - 0.022, 0.34, 0.14],
        [0.14, 0.17, -L.wallD * 0.5 - 0.022, 0.36, 0.14],
        [0.64, 0.34, -L.wallD * 0.5 - 0.022, 0.30, 0.14]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, az, aw, ah] = ashlarSpecs[i];
        const aGeo = makeRoundedBox(aw, ah, 0.028, 0.008, 1, 2.4);
        const aMesh = makeMesh(`dado_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matStoneDark : matStone);
        aMesh.position.set(ax, ay, az);
        aMesh.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // ---- 3. Half-Timbered Structural Framing (Full-depth beams visible on Front & Back) ----
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.shaftH - 0.02, L.beamD, 0.012, 2, 2.4));
    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matTimber));
        post.position.set(sgn * L.postInsetX, L.dadoH + L.shaftH * 0.5, 0);
        animGroup.add(post);
    }
    postGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trimMaxW - 0.008, 0.105, L.beamD + 0.012, 0.010, 2, 2.5));
    const railBot = markNamedPart(makeMesh('timber_rail_bottom', railGeo, matTimberDark));
    railBot.position.set(0, L.dadoH + 0.095, 0);
    const railMid = markNamedPart(makeMesh('timber_rail_mid', railGeo, matTimber));
    railMid.position.set(0, L.midRailY, 0);
    const railTop = markNamedPart(makeMesh('timber_rail_top', railGeo, matTimberDark));
    railTop.position.set(0, L.dadoH + L.shaftH - 0.055, 0);
    animGroup.add(railBot, railMid, railTop);
    railGeo.dispose();

    // ---- 4. Configurable Timber Bracing (Structure Knob: adds/replaces framing meshes) ----
    const lowerBotY = L.dadoH + 0.14;
    const lowerTopY = L.midRailY - 0.045;
    const upperBotY = L.midRailY + 0.045;
    const upperTopY = L.dadoH + L.shaftH - 0.095;
    const zBrace = L.wallD * 0.5 - 0.008;

    if (bracingStyle === 'chevron_braces') {
        const pairs = [
            ['brace_fl_low', [-0.82, lowerBotY, zBrace], [-0.04, lowerTopY, zBrace]],
            ['brace_fr_low', [0.82, lowerBotY, zBrace], [0.04, lowerTopY, zBrace]],
            ['brace_fl_top', [-0.82, upperBotY, zBrace], [-0.46, upperTopY, zBrace]],
            ['brace_fr_top', [0.82, upperBotY, zBrace], [0.46, upperTopY, zBrace]],
            ['brace_bl_low', [-0.82, lowerBotY, -zBrace], [-0.04, lowerTopY, -zBrace]],
            ['brace_br_low', [0.82, lowerBotY, -zBrace], [0.04, lowerTopY, -zBrace]]
        ];
        for (const [bName, pA, pB] of pairs) {
            makeStrutBetween(bName, pA, pB, 0.044, matTimber, { embed: 0.022, radialSeg: 4, parent: animGroup });
        }
    } else if (bracingStyle === 'cross_timber') {
        const pairs = [
            ['brace_x_f1', [-0.82, lowerBotY, zBrace], [-0.05, lowerTopY, zBrace]],
            ['brace_x_f2', [-0.82, lowerTopY, zBrace], [-0.05, lowerBotY, zBrace]],
            ['brace_x_f3', [0.05, lowerBotY, zBrace], [0.82, lowerTopY, zBrace]],
            ['brace_x_f4', [0.05, lowerTopY, zBrace], [0.82, lowerBotY, zBrace]],
            ['brace_x_b1', [-0.82, upperBotY, -zBrace], [0.82, upperTopY, -zBrace]],
            ['brace_x_b2', [-0.82, upperTopY, -zBrace], [0.82, upperBotY, -zBrace]]
        ];
        for (const [bName, pA, pB] of pairs) {
            makeStrutBetween(bName, pA, pB, 0.040, matTimber, { embed: 0.022, radialSeg: 4, parent: animGroup });
        }
    } else {
        const studHLow = lowerTopY - lowerBotY + 0.03;
        const studHTop = upperTopY - upperBotY + 0.03;
        const studLowGeo = makeRoundedBox(0.088, studHLow, L.beamD - 0.012, 0.008, 1, 2.5);
        const studTopGeo = makeRoundedBox(0.088, studHTop, L.beamD - 0.012, 0.008, 1, 2.5);
        for (const [idx, sx] of [-0.44, 0.44].entries()) {
            const sLow = makeMesh(`timber_stud_low_${idx + 1}`, studLowGeo, matTimber);
            sLow.position.set(sx, (lowerBotY + lowerTopY) * 0.5, 0);
            const sTop = makeMesh(`timber_stud_top_${idx + 1}`, studTopGeo, matTimber);
            sTop.position.set(sx, (upperBotY + upperTopY) * 0.5, 0);
            animGroup.add(sLow, sTop);
        }
        studLowGeo.dispose();
        studTopGeo.dispose();
    }

    // ---- 5. Back-Face Interior Battens & Top-Down Mortise Cleats ----
    const backBattenGeo = makeRoundedBox(0.082, L.shaftH * 0.44, 0.032, 0.008, 1, 2.5);
    for (const [idx, bx] of [-0.36, 0.36].entries()) {
        const batten = makeMesh(`back_interior_batten_${idx + 1}`, backBattenGeo, matTimberDark);
        batten.position.set(bx, L.dadoH + L.shaftH * 0.26, -L.wallD * 0.5 - 0.008);
        animGroup.add(batten);
    }
    backBattenGeo.dispose();

    const cleatGeo = makeRoundedBox(0.18, 0.036, L.wallD + 0.04, 0.008, 1, 2.5);
    for (const [idx, cx] of [-0.58, 0.58].entries()) {
        const cleat = makeMesh(`top_beam_cleat_${idx + 1}`, cleatGeo, matTimberDark);
        cleat.position.set(cx, capY + capH * 0.5 - 0.008, 0);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    // ---- 6. Wrought-Iron Joinery Straps & Dowel Pegs (1.5x Chunky Hardware) ----
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.056, 0.022, 0.006, 1, 2.8));
    const strapCoords = [
        ['iron_strap_fl', -L.postInsetX + 0.03, L.midRailY, L.beamD * 0.5 + 0.008],
        ['iron_strap_fr', L.postInsetX - 0.03, L.midRailY, L.beamD * 0.5 + 0.008],
        ['iron_strap_bl', -L.postInsetX + 0.03, L.midRailY, -L.beamD * 0.5 - 0.008],
        ['iron_strap_br', L.postInsetX - 0.03, L.midRailY, -L.beamD * 0.5 - 0.008]
    ];
    for (const [sName, sx, sy, sz] of strapCoords) {
        const strap = makeMesh(sName, strapGeo, matIron);
        strap.position.set(sx, sy, sz);
        animGroup.add(strap);
    }
    strapGeo.dispose();

    const pegGeo = new THREE.CylinderGeometry(L.rPeg, L.rPeg, L.beamD + 0.038, 8);
    pegGeo.rotateX(Math.PI * 0.5);
    const pegCoords = [
        [-L.postInsetX, L.dadoH + 0.095],
        [L.postInsetX, L.dadoH + 0.095],
        [-L.postInsetX, L.dadoH + L.shaftH - 0.055],
        [L.postInsetX, L.dadoH + L.shaftH - 0.055]
    ];
    for (let i = 0; i < pegCoords.length; i++) {
        const peg = makeMesh(`timber_joinery_peg_${i + 1}`, pegGeo, matBrass);
        peg.position.set(pegCoords[i][0], pegCoords[i][1], 0);
        animGroup.add(peg);
    }
    pegGeo.dispose();

    // ---- 7. Top Trim Style (Structure Knob: Corbel Eaves vs Battlement Beam) ----
    if (topTrimStyle === 'corbel_eaves') {
        const corbelPts = [[-0.04, 0.08], [0.09, 0.08], [0.09, 0.01], [0.02, -0.09], [-0.04, -0.09]];
        const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.084, 0.008, { axis: 'x', cornerRadius: 0.010 }));
        const corbelY = L.dadoH + L.shaftH - 0.05;
        for (const [idx, cx] of [-0.66, 0.0, 0.66].entries()) {
            const cFront = makeMesh(`eaves_corbel_f_${idx + 1}`, corbelGeo, matTimberDark);
            cFront.position.set(cx, corbelY, L.wallD * 0.5 + 0.032);
            const cBack = makeMesh(`eaves_corbel_b_${idx + 1}`, corbelGeo, matTimberDark);
            cBack.position.set(cx, corbelY, -L.wallD * 0.5 - 0.032);
            cBack.rotation.y = Math.PI;
            animGroup.add(cFront, cBack);
        }
        corbelGeo.dispose();
    } else if (topTrimStyle === 'battlement_beam') {
        const merlonH = L.wallH - (capY + capH * 0.5) + 0.012;
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, merlonH, L.wallD + 0.056, 0.012, 2, 2.5));
        for (const [idx, mx] of [-0.64, 0.0, 0.64].entries()) {
            const merlon = makeMesh(`timber_merlon_${idx + 1}`, merlonGeo, matTimberDark);
            merlon.position.set(mx, L.wallH - merlonH * 0.5, 0);
            animGroup.add(merlon);
        }
        merlonGeo.dispose();
    }

    // ---- 8. Optional Recessed Heraldic Niche & Wrought-Iron Wall Lantern ----
    if (hasLanternAndNiche) {
        const nicheY = (upperBotY + upperTopY) * 0.5;
        const nicheW = 0.64;
        const nicheH = Math.min(0.68, (upperTopY - upperBotY) * 0.86);
        const nicheGeo = makeRecessedPanel(nicheW, nicheH, 0.078, 0.068, 0.044, 0.010, { face: '+z' });
        const nicheFrame = markNamedPart(makeMesh('wall_crest_niche', nicheGeo, matTimberDark));
        nicheFrame.position.set(0, nicheY, L.wallD * 0.5 + 0.028);
        animGroup.add(nicheFrame);
        nicheGeo.dispose();

        const plaqueGeo = new THREE.CylinderGeometry(0.145, 0.155, 0.028, 16);
        plaqueGeo.rotateX(Math.PI * 0.5);
        const plaque = markNamedPart(makeMesh('wall_crest_plaque', plaqueGeo, matTimber));
        plaque.position.set(0, nicheY, L.wallD * 0.5 + 0.034);
        animGroup.add(plaque);
        plaqueGeo.dispose();

        mountSurfaceDecal('wall_crest_decal', plaque, matCrestDecal, [0.24, 0.24], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const lanternX = L.postInsetX - 0.16;
        const lanternY = L.midRailY + 0.42;
        const lanternZ = L.beamD * 0.5 + 0.145;

        const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.24, 0.026, 0.008, 1, 2.6));
        const backplate = markNamedPart(makeMesh('lantern_backplate', backplateGeo, matIron));
        backplate.position.set(lanternX, lanternY + 0.05, L.beamD * 0.5 + 0.006);
        animGroup.add(backplate);
        backplateGeo.dispose();

        makeStrutBetween('lantern_arm_top', [lanternX, lanternY + 0.13, L.beamD * 0.5 + 0.006], [lanternX, lanternY + 0.13, lanternZ], 0.014, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });
        makeStrutBetween('lantern_arm_brace', [lanternX, lanternY - 0.02, L.beamD * 0.5 + 0.006], [lanternX, lanternY + 0.12, lanternZ - 0.04], 0.011, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });

        const capLathe = makeLatheProfile([
            [0, 0], [L.rLantern * 1.12, 0], [L.rLantern * 1.02, 0.024],
            [L.rLantern * 0.58, 0.068], [L.rLantern * 0.24, 0.098], [0, 0.115]
        ], 8);
        const lanternCap = markNamedPart(makeMesh('lantern_cap', capLathe, matBrass));
        lanternCap.position.set(lanternX, lanternY + 0.02, lanternZ);
        animGroup.add(lanternCap);
        capLathe.dispose();

        const baseLathe = makeLatheProfile([
            [0, -0.042], [L.rLantern * 0.48, -0.026], [L.rLantern * 0.92, 0], [0, 0]
        ], 8);
        const lanternBase = makeMesh('lantern_base', baseLathe, matIron);
        lanternBase.position.set(lanternX, lanternY - 0.14, lanternZ);
        animGroup.add(lanternBase);
        baseLathe.dispose();

        const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.78, L.rLantern * 0.68, 0.16, 6);
        const lanternGlass = markNamedPart(makeMesh('lantern_glass', glassGeo, matGlass, false));
        lanternGlass.position.set(lanternX, lanternY - 0.06, lanternZ);
        animGroup.add(lanternGlass);
        glassGeo.dispose();

        const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.038, 0));
        const lanternFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
        lanternFlame.position.set(lanternX, lanternY - 0.065, lanternZ);
        animGroup.add(lanternFlame);
        flameGeo.dispose();
    }

    // ---- 9. Mandatory 2m Grid Sockets & Analytical Collider ----
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.56, L.midRailY + 0.36, L.wallD * 0.5 + 0.024], [0, 0, 0], { accepts: ['prop_small', 'shield'] });

    addAutoCollider(animGroup, { name: 'col_timber_wall_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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