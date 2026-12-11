// Asset: modular_pier_piling_post | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// 2m grid-locked stylized timber pier piling post with rope/timber/chain rails, iron bands, mooring cleat, life buoy, and optional harbor lantern.
export const meta = {
    id: 'modular_pier_piling_post',
    name: 'Modular Pier Piling Post',
    pack: 'boundary_fence',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'harbor_railing', 'mooring_anchor', 'night_lantern'],
    sceneTags: ['pier', 'dock', 'piling', 'harbor', 'fence', 'railing', 'modular', 'nautical', 'wood'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_harbor', options: ['weathered_harbor', 'nordic_pine', 'deep_tar_dock'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        postHeight: { type: 'number', group: 'proportion', default: 1.85, min: 1.45, max: 2.25, step: 0.2 },
        railStyle: { type: 'select', group: 'structure', default: 'rope_swag', options: ['rope_swag', 'timber_beam', 'chain_link'] },
        topTrimStyle: { type: 'select', group: 'structure', default: 'copper_cap', options: ['copper_cap', 'beveled_wood', 'iron_bollard'] },
        hasHarborLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Harbor Rope Piling',
            values: { colorway: 'weathered_harbor', accentColor: '', postHeight: 1.85, railStyle: 'rope_swag', topTrimStyle: 'copper_cap', hasHarborLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Timber Dock Rail',
            values: { colorway: 'weathered_harbor', accentColor: '', postHeight: 1.45, railStyle: 'timber_beam', topTrimStyle: 'beveled_wood', hasHarborLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Mooring Bollard',
            values: { colorway: 'nordic_pine', accentColor: '', postHeight: 2.25, railStyle: 'rope_swag', topTrimStyle: 'iron_bollard', hasHarborLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Tar Pier Night',
            values: { colorway: 'deep_tar_dock', accentColor: '#FF9E2C', postHeight: 2.05, railStyle: 'chain_link', topTrimStyle: 'copper_cap', hasHarborLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Nordic Chain Bollard',
            values: { colorway: 'nordic_pine', accentColor: '#00E5FF', postHeight: 1.65, railStyle: 'chain_link', topTrimStyle: 'iron_bollard', hasHarborLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_pier_plank_deck', 'modular_pier_corner_bollard', 'harbor_wooden_crate_stack', 'maritime_dock_lamp_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_harbor', 'nordic_pine', 'deep_tar_dock'], 'weathered_harbor');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const postHeight = clamp(options.postHeight, 1.45, 2.25, 1.85);
    const railStyle = pick(options.railStyle, ['rope_swag', 'timber_beam', 'chain_link'], 'rope_swag');
    const topTrimStyle = pick(options.topTrimStyle, ['copper_cap', 'beveled_wood', 'iron_bollard'], 'copper_cap');
    const hasHarborLantern = options.hasHarborLantern !== undefined ? Boolean(options.hasHarborLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, postHeight, railStyle, topTrimStyle, hasHarborLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        weathered_harbor: {
            wood: '#8C6543', woodDark: '#5B402A', rope: '#D5BE94',
            iron: '#363D46', copper: '#5C9B8A', buoy: '#D94B3D', cream: '#F5ECDC', glow: '#FF9E2C'
        },
        nordic_pine: {
            wood: '#B07F4F', woodDark: '#724D2D', rope: '#E2CCA2',
            iron: '#3E4650', copper: '#C99648', buoy: '#C93B4B', cream: '#FFF6E5', glow: '#FFAE42'
        },
        deep_tar_dock: {
            wood: '#56453A', woodDark: '#382C25', rope: '#C2AD88',
            iron: '#2C323B', copper: '#4B7F74', buoy: '#E05A3A', cream: '#EDE3D2', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_harbor;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        curbH: 0.20,
        curbD: 0.36,
        deckLipH: 0.055,
        deckLipD: 0.42,
        postH: postHeight,
        rPostBot: 0.165,
        rPostTop: 0.145,
        sidePostX: 0.78,
        sidePostH: 1.02,
        rSidePost: 0.082,
        railTopY: 0.88,
        railLowY: 0.48,
        rRope: 0.026,
        capTopY: postHeight + (topTrimStyle === 'iron_bollard' ? 0.19 : topTrimStyle === 'copper_cap' ? 0.15 : 0.11),
        smooth: Math.max(2.2, Math.min(2.6, roleProfile.smoothness || 2.4))
    });

    const matWood = makeMat('mat_pier_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02,
        microKind: 'wood', aoYRange: [0, L.postH], weathering: 'subtle'
    });
    const matWoodDark = makeMat('mat_pier_wood_dark', 'wood_natural', {
        color: pal.woodDark, roughness: 0.80, metalness: 0.02,
        microKind: 'bark', aoYRange: [0, L.postH], weathering: 'subtle'
    });
    const matRope = makeMat('mat_pier_rope', 'cloth_accent', {
        color: pal.rope, roughness: 0.88, metalness: 0.0,
        microKind: 'woven_basket', weathering: 'subtle'
    });
    const matIron = makeMat('mat_pier_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86,
        microKind: 'metal', weathering: 'subtle'
    });
    const matCopper = makeMat('mat_pier_copper', 'secondary_trim', {
        color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'metal', weathering: 'subtle'
    });
    const matBuoy = makeMat('mat_pier_buoy', 'primary_surface', {
        color: pal.buoy, roughness: 0.44, metalness: 0.04
    });
    const matCream = makeMat('mat_pier_cream', 'cloth_accent', {
        color: pal.cream, roughness: 0.54, metalness: 0.02
    });
    const matGlass = makeMat('mat_pier_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_pier_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matStencil = makeCanvasDecal('mat_pier_berth_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F5ECDC';
        ctx.fillStyle = '#F5ECDC';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PIER 04', w * 0.5, h * 0.44, w - 48);
        ctx.font = 'bold 26px sans-serif';
        ctx.fillText('BERTH A', w * 0.5, h * 0.74, w - 64);
    }, { width: 256, height: 128, roughness: 0.72, metalness: 0.02, alphaTest: 0.35, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_harbor;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pier_wood) matByName.mat_pier_wood.color.set(p.wood);
        if (matByName.mat_pier_wood_dark) matByName.mat_pier_wood_dark.color.set(p.woodDark);
        if (matByName.mat_pier_rope) matByName.mat_pier_rope.color.set(p.rope);
        if (matByName.mat_pier_iron) matByName.mat_pier_iron.color.set(p.iron);
        if (matByName.mat_pier_copper) matByName.mat_pier_copper.color.set(p.copper);
        if (matByName.mat_pier_buoy) matByName.mat_pier_buoy.color.set(p.buoy);
        if (matByName.mat_pier_cream) matByName.mat_pier_cream.color.set(p.cream);
        if (matByName.mat_pier_glow) {
            matByName.mat_pier_glow.color.set(g);
            setDayEmissive(matByName.mat_pier_glow, g, 0.35);
            setNightEmissive(matByName.mat_pier_glow, g, 1.65);
        }
    });

    // 1. Seamless 2.000m Dock Curb Base & Deck Stringer (flat X mating faces)
    const curbGeo = makeRoundedBox(L.spanW, L.curbH, L.curbD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const dockCurb = markNamedPart(makeMesh('pier_dock_curb', curbGeo, matWoodDark));
    dockCurb.position.set(0, L.curbH * 0.5, 0);
    animGroup.add(dockCurb);

    const lipGeo = makeRoundedBox(L.spanW, L.deckLipH, L.deckLipD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const deckLip = markNamedPart(makeMesh('pier_deck_lip', lipGeo, matWood));
    deckLip.position.set(0, L.deckLipH * 0.5, -0.01);
    animGroup.add(deckLip);

    const rubStrakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.88, 0.11, 0.048, 0.010, 2, L.smooth));
    const rubStrake = markNamedPart(makeMesh('pier_rub_strake_front', rubStrakeGeo, matWood));
    rubStrake.position.set(0, L.curbH * 0.56, L.curbD * 0.5 + 0.016);
    animGroup.add(rubStrake);

    mountSurfaceDecal('pier_berth_stencil', rubStrake, matStencil, [0.24, 0.088], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0.40, 0]
    });

    const boltGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.010], [0.012, 0.018], [0, 0.018]], lodSeg(8, 6));
    const boltXs = [-0.82, -0.44, 0.44, 0.82];
    for (let i = 0; i < boltXs.length; i++) {
        const boltF = makeMesh(`curb_bolt_f_${i + 1}`, boltGeo, matIron);
        boltF.position.set(boltXs[i], L.curbH * 0.56, L.curbD * 0.5 + 0.036);
        boltF.rotation.x = Math.PI * 0.5;
        animGroup.add(boltF);
    }
    boltGeo.dispose();

    // Rear structural tie-plate and angled timber knee-braces (back_34 detail)
    const rearTie = makeMesh('pier_rear_tie_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.12, 0.026, 0.006, 1, 2.5)), matIron);
    rearTie.position.set(0, L.curbH * 0.54, -L.curbD * 0.5 - 0.010);
    animGroup.add(rearTie);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const kneeBrace = makeStrutBetween(
            `piling_knee_brace_${tag}`,
            [sgn * 0.44, L.curbH * 0.72, -0.02],
            [sgn * 0.11, L.curbH + 0.34, -0.02],
            [0.034, 0.030], matWoodDark, { embed: 0.02, radialSeg: lodSeg(8, 6) }
        );
        animGroup.add(kneeBrace);
    }

    // 2. Hero Center Pier Piling Post (watertight lathe profile)
    const pilingProfile = [
        [0, 0.04],
        [L.rPostBot * 1.08, 0.04],
        [L.rPostBot * 1.04, 0.24],
        [L.rPostBot, 0.45],
        [L.rPostBot * 0.96, L.postH * 0.52],
        [L.rPostTop * 1.02, L.postH * 0.82],
        [L.rPostTop, L.postH - 0.04],
        [L.rPostTop * 0.88, L.postH],
        [0, L.postH]
    ];
    const pilingGeo = makeLatheProfile(pilingProfile, lodSeg(14, 10));
    const heroPiling = markNamedPart(makeMesh('pier_hero_piling', pilingGeo, matWood));
    heroPiling.position.set(0, 0, 0);
    animGroup.add(heroPiling);

    // Waterline plinth collar around hero piling base
    const baseCollarGeo = makeLatheProfile([
        [0, L.curbH - 0.02],
        [L.rPostBot * 1.24, L.curbH - 0.02],
        [L.rPostBot * 1.22, L.curbH + 0.07],
        [L.rPostBot * 1.10, L.curbH + 0.11],
        [0, L.curbH + 0.11]
    ], lodSeg(14, 10));
    const baseCollar = markNamedPart(makeMesh('piling_base_collar', baseCollarGeo, matIron));
    animGroup.add(baseCollar);

    // Wrought-iron reinforcing bands + chunky rivets around hero piling
    const bandHeights = [L.postH * 0.38, L.postH * 0.78];
    const rivetGeo = new THREE.SphereGeometry(0.013, 6, 5);
    for (let bi = 0; bi < bandHeights.length; bi++) {
        const by = bandHeights[bi];
        const t = by / L.postH;
        const rBand = L.rPostBot + (L.rPostTop - L.rPostBot) * t + 0.012;
        const bandGeo = makeLatheProfile([
            [0, by - 0.036],
            [rBand, by - 0.036],
            [rBand + 0.005, by - 0.024],
            [rBand + 0.005, by + 0.024],
            [rBand, by + 0.036],
            [0, by + 0.036]
        ], lodSeg(14, 10));
        const band = markNamedPart(makeMesh(`piling_iron_band_${bi + 1}`, bandGeo, matIron));
        animGroup.add(band);

        for (let ri = 0; ri < 4; ri++) {
            const ang = (ri * Math.PI * 0.5) + Math.PI * 0.25;
            const rv = makeMesh(`piling_band_${bi + 1}_rivet_${ri + 1}`, rivetGeo, matCopper);
            rv.position.set(Math.cos(ang) * (rBand + 0.004), by, Math.sin(ang) * (rBand + 0.004));
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    // Coiled mooring rope wrap around hero piling mid-upper shaft
    const ropeCoilY0 = L.postH * 0.54;
    const ropeCoilY1 = L.postH * 0.70;
    const ropeWrapGeo = wrapRibbonOnSurface((y) => {
        const u = y / L.postH;
        return L.rPostBot + (L.rPostTop - L.rPostBot) * u + 0.008;
    }, ropeCoilY0, ropeCoilY1, { turns: 4.2, samples: 64, thickness: 0.022, width: 0.024, embed: 0.006, profile: 'round' });
    const ropeCoil = markNamedPart(makeMesh('piling_rope_coil', ropeWrapGeo, matRope));
    animGroup.add(ropeCoil);

    // Hanging knotted rope tail on front-left of hero piling
    const tailPts = [
        [L.rPostTop * 0.92, ropeCoilY0 + 0.01, 0.08],
        [L.rPostTop * 1.12, ropeCoilY0 - 0.08, 0.11],
        [L.rPostTop * 1.06, ropeCoilY0 - 0.22, 0.13],
        [L.rPostTop * 0.98, ropeCoilY0 - 0.31, 0.12]
    ];
    const ropeTail = makeMesh('piling_rope_tail', makeTaperedTube(tailPts, [0.018, 0.017, 0.016, 0.012], 12, 8), matRope);
    animGroup.add(ropeTail);

    // 3. Piling Top Cap Trim (3 structural styles)
    const capY = L.postH - 0.015;
    if (topTrimStyle === 'copper_cap') {
        const capGeo = makeLatheProfile([
            [0, capY],
            [L.rPostTop * 1.14, capY],
            [L.rPostTop * 1.16, capY + 0.032],
            [L.rPostTop * 0.96, capY + 0.095],
            [L.rPostTop * 0.26, capY + 0.145],
            [0, capY + 0.165]
        ], lodSeg(14, 10));
        const copperCap = markNamedPart(makeMesh('piling_copper_cap', capGeo, matCopper));
        animGroup.add(copperCap);
        const finialBall = makeMesh('piling_cap_finial', new THREE.SphereGeometry(0.036, 10, 8), matCopper);
        finialBall.position.set(0, capY + 0.165, 0);
        animGroup.add(finialBall);
    } else if (topTrimStyle === 'beveled_wood') {
        const woodPlinth = markNamedPart(makeMesh('piling_wood_cap_base', bakeConvexEdgeHighlight(makeRoundedBox(L.rPostTop * 2.28, 0.055, L.rPostTop * 2.28, 0.012, 2, 2.4)), matWoodDark));
        woodPlinth.position.set(0, capY + 0.028, 0);
        const woodTop = makeMesh('piling_wood_cap_crown', bakeConvexEdgeHighlight(makeRoundedBox(L.rPostTop * 1.72, 0.068, L.rPostTop * 1.72, 0.014, 2, 2.4, 0.72)), matWood);
        woodTop.position.set(0, capY + 0.082, 0);
        animGroup.add(woodPlinth, woodTop);
    } else {
        const bollardGeo = makeLatheProfile([
            [0, capY],
            [L.rPostTop * 1.16, capY],
            [L.rPostTop * 1.12, capY + 0.04],
            [L.rPostTop * 0.78, capY + 0.09],
            [L.rPostTop * 1.24, capY + 0.14],
            [L.rPostTop * 1.20, capY + 0.185],
            [L.rPostTop * 0.65, capY + 0.205],
            [0, capY + 0.205]
        ], lodSeg(16, 10));
        const bollardCap = markNamedPart(makeMesh('piling_iron_bollard_head', bollardGeo, matIron));
        animGroup.add(bollardCap);
        const hornBar = makeStrutBetween('piling_bollard_horns', [-0.21, capY + 0.11, 0], [0.21, capY + 0.11, 0], [0.026, 0.026], matIron, { radialSeg: 8 });
        animGroup.add(hornBar);
    }

    // 4. Flanking Modular Rail Posts (strictly inside |x| <= 0.998)
    const sidePostGeo = makeLatheProfile([
        [0, L.curbH - 0.02],
        [L.rSidePost * 1.08, L.curbH - 0.02],
        [L.rSidePost, L.sidePostH - 0.05],
        [L.rSidePost * 0.86, L.sidePostH],
        [0, L.sidePostH]
    ], lodSeg(10, 8));
    const sideCapGeo = makeLatheProfile([
        [0, L.sidePostH - 0.01],
        [L.rSidePost * 1.18, L.sidePostH - 0.01],
        [L.rSidePost * 1.08, L.sidePostH + 0.032],
        [0, L.sidePostH + 0.058]
    ], lodSeg(10, 8));
    const sideCollarGeo = makeRoundedBox(L.rSidePost * 2.32, 0.06, L.rSidePost * 2.32, 0.010, 1, 2.4);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sx = sgn * L.sidePostX;
        const sp = markNamedPart(makeMesh(`pier_side_post_${tag}`, sidePostGeo, matWood));
        sp.position.set(sx, 0, 0);
        const sc = makeMesh(`pier_side_cap_${tag}`, sideCapGeo, matCopper);
        sc.position.set(sx, 0, 0);
        const sb = makeMesh(`pier_side_base_${tag}`, sideCollarGeo, matIron);
        sb.position.set(sx, L.curbH + 0.025, 0);
        animGroup.add(sp, sc, sb);
    }
    sidePostGeo.dispose();
    sideCapGeo.dispose();
    sideCollarGeo.dispose();

    // 5. Front Cast-Iron Mooring Cleat (mounted on front-left of dock curb)
    const cleatBase = markNamedPart(makeMesh('mooring_cleat_base', bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.032, 0.09, 0.008, 1, 2.5)), matIron));
    cleatBase.position.set(-0.38, L.curbH + 0.012, 0.08);
    const cleatStem = makeMesh('mooring_cleat_stem', makeRoundedBox(0.11, 0.065, 0.052, 0.008, 1, 2.4), matIron);
    cleatStem.position.set(-0.38, L.curbH + 0.052, 0.08);
    const cleatHorn = makeStrutBetween('mooring_cleat_horn', [-0.52, L.curbH + 0.088, 0.08], [-0.24, L.curbH + 0.088, 0.08], [0.020, 0.020], matIron, { radialSeg: 8 });
    animGroup.add(cleatBase, cleatStem, cleatHorn);

    // 6. Seamless 2.000m Connecting Rails (3 structural variants)
    const eyeRingGeo = new THREE.TorusGeometry(0.036, 0.009, 6, 12);
    if (railStyle === 'timber_beam') {
        const railGeo = makeRoundedBox(L.spanW, 0.088, 0.064, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
        const topRail = markNamedPart(makeMesh('pier_timber_rail_top', railGeo, matWood));
        topRail.position.set(0, L.railTopY, 0);
        const lowRail = markNamedPart(makeMesh('pier_timber_rail_low', railGeo, matWoodDark));
        lowRail.position.set(0, L.railLowY, 0);
        animGroup.add(topRail, lowRail);
        railGeo.dispose();

        const strapGeo = makeRoundedBox(0.072, 0.112, 0.084, 0.006, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            for (const [ryIdx, ry] of [[1, L.railTopY], [2, L.railLowY]]) {
                const st = makeMesh(`rail_iron_clamp_${tag}_${ryIdx}`, strapGeo, matIron);
                st.position.set(sgn * (L.sidePostX - 0.07), ry, 0);
                animGroup.add(st);
            }
        }
        strapGeo.dispose();
    } else if (railStyle === 'rope_swag') {
        const anchors = [
            { x0: -1.00, x1: -L.sidePostX, sag: 0.045, name: 'outer_r' },
            { x0: -L.sidePostX, x1: -L.rPostBot * 0.85, sag: 0.11, name: 'inner_r' },
            { x0: L.rPostBot * 0.85, x1: L.sidePostX, sag: 0.11, name: 'inner_l' },
            { x0: L.sidePostX, x1: 1.00, sag: 0.045, name: 'outer_l' }
        ];
        for (let ai = 0; ai < anchors.length; ai++) {
            const seg = anchors[ai];
            const pts = [];
            for (let k = 0; k <= 6; k++) {
                const u = k / 6;
                const px = seg.x0 + (seg.x1 - seg.x0) * u;
                const py = L.railTopY - Math.sin(u * Math.PI) * seg.sag;
                pts.push([px, py, 0]);
            }
            const ropeSeg = markNamedPart(makeMesh(`pier_rope_swag_${seg.name}`, makeTaperedTube(pts, L.rRope, 12, 8), matRope));
            animGroup.add(ropeSeg);
        }
        // Eye-rings on side posts and center piling
        const ringXs = [-L.sidePostX + L.rSidePost + 0.01, -L.rPostBot - 0.005, L.rPostBot + 0.005, L.sidePostX - L.rSidePost - 0.01];
        for (let ri = 0; ri < ringXs.length; ri++) {
            const er = makeMesh(`rope_eye_ring_${ri + 1}`, eyeRingGeo, matIron);
            er.position.set(ringXs[ri], L.railTopY, 0);
            er.rotation.y = Math.PI * 0.5;
            animGroup.add(er);
        }
    } else {
        // Heavy iron harbor chain spans with alternating links
        const linkGeo = new THREE.TorusGeometry(0.032, 0.010, 6, 10);
        const spans = [
            { x0: -0.985, x1: -L.sidePostX - 0.05, sag: 0.03, count: 4, tag: 'or' },
            { x0: -L.sidePostX + 0.07, x1: -L.rPostBot - 0.02, sag: 0.12, count: 10, tag: 'ir' },
            { x0: L.rPostBot + 0.02, x1: L.sidePostX - 0.07, sag: 0.12, count: 10, tag: 'il' },
            { x0: L.sidePostX + 0.05, x1: 0.985, sag: 0.03, count: 4, tag: 'ol' }
        ];
        for (let si = 0; si < spans.length; si++) {
            const sp = spans[si];
            for (let li = 0; li < sp.count; li++) {
                const u = (li + 0.5) / sp.count;
                const lx = sp.x0 + (sp.x1 - sp.x0) * u;
                const ly = L.railTopY - Math.sin(u * Math.PI) * sp.sag;
                const link = makeMesh(`chain_link_${sp.tag}_${li + 1}`, linkGeo, matIron);
                link.position.set(lx, ly, 0);
                if (li % 2 === 1) link.rotation.x = Math.PI * 0.5;
                animGroup.add(link);
            }
        }
        linkGeo.dispose();
        const ringXs = [-L.sidePostX + L.rSidePost + 0.01, -L.rPostBot - 0.005, L.rPostBot + 0.005, L.sidePostX - L.rSidePost - 0.01];
        for (let ri = 0; ri < ringXs.length; ri++) {
            const er = makeMesh(`chain_eye_ring_${ri + 1}`, eyeRingGeo, matIron);
            er.position.set(ringXs[ri], L.railTopY, 0);
            er.rotation.y = Math.PI * 0.5;
            animGroup.add(er);
        }
    }
    eyeRingGeo.dispose();

    // 7. Asymmetric Hero Focal Accent #1: Hanging Nautical Life Buoy on front-right of hero piling
    const buoyY = Math.min(L.postH * 0.62, 1.18);
    const buoyZ = L.rPostBot + 0.052;
    const buoyPeg = makeStrutBetween('life_buoy_peg', [0, buoyY + 0.13, L.rPostBot * 0.65], [0, buoyY + 0.13, buoyZ + 0.04], [0.016, 0.014], matIron, { radialSeg: 8 });
    animGroup.add(buoyPeg);

    const buoyRing = markNamedPart(makeMesh('pier_life_buoy', new THREE.TorusGeometry(0.155, 0.044, 10, 20), matBuoy));
    buoyRing.position.set(0, buoyY, buoyZ);
    animGroup.add(buoyRing);

    const strapBandGeo = new THREE.TorusGeometry(0.047, 0.010, 6, 12);
    for (let bi = 0; bi < 4; bi++) {
        const ang = bi * Math.PI * 0.5;
        const sb = makeMesh(`life_buoy_band_${bi + 1}`, strapBandGeo, matCream);
        sb.position.set(Math.cos(ang) * 0.155, buoyY + Math.sin(ang) * 0.155, buoyZ);
        sb.rotation.z = ang;
        sb.rotation.y = Math.PI * 0.5;
        animGroup.add(sb);
    }
    strapBandGeo.dispose();

    // 8. Asymmetric Hero Focal Accent #2: Optional Gooseneck Harbor Lantern
    if (hasHarborLantern) {
        const armY = L.postH - 0.24;
        const mountPlate = markNamedPart(makeMesh('lantern_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.16, 0.09, 0.008, 1, 2.5)), matIron));
        mountPlate.position.set(L.rPostTop + 0.006, armY, 0);
        animGroup.add(mountPlate);

        const armPts = [
            [L.rPostTop - 0.01, armY, 0],
            [L.rPostTop + 0.12, armY + 0.06, 0],
            [L.rPostTop + 0.24, armY + 0.11, 0],
            [L.rPostTop + 0.30, armY + 0.07, 0],
            [L.rPostTop + 0.31, armY + 0.01, 0]
        ];
        const lanternArm = markNamedPart(makeMesh('lantern_gooseneck_arm', makeTaperedTube(armPts, [0.016, 0.014, 0.013, 0.012, 0.010], 14, 8), matIron));
        animGroup.add(lanternArm);

        const lx = L.rPostTop + 0.31;
        const lTopY = armY + 0.01;
        const lanternCap = markNamedPart(makeMesh('lantern_hood_cap', makeLatheProfile([
            [0, lTopY + 0.01], [0.032, lTopY - 0.01], [0.098, lTopY - 0.065], [0.092, lTopY - 0.082], [0, lTopY - 0.082]
        ], lodSeg(10, 8)), matCopper));
        const lanternBase = makeMesh('lantern_base_cup', makeLatheProfile([
            [0, lTopY - 0.27], [0.072, lTopY - 0.27], [0.084, lTopY - 0.235], [0, lTopY - 0.235]
        ], lodSeg(10, 8)), matIron);
        lanternCap.position.set(lx, 0, 0);
        lanternBase.position.set(lx, 0, 0);
        animGroup.add(lanternCap, lanternBase);

        const glassGeo = makeLatheProfile([
            [0, lTopY - 0.235], [0.064, lTopY - 0.235], [0.072, lTopY - 0.082], [0, lTopY - 0.082]
        ], lodSeg(10, 8));
        const lanternGlass = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
        lanternGlass.position.set(lx, 0, 0);
        animGroup.add(lanternGlass);

        const flameCore = markNamedPart(makeMesh('lantern_flame_core', makeFaceted(new THREE.OctahedronGeometry(0.036, 0)), matGlow, false));
        flameCore.position.set(lx, lTopY - 0.16, 0);
        animGroup.add(flameCore);

        for (let gi = 0; gi < 4; gi++) {
            const ang = gi * Math.PI * 0.5 + Math.PI * 0.25;
            const gx = lx + Math.cos(ang) * 0.076;
            const gz = Math.sin(ang) * 0.076;
            const guardRod = makeStrutBetween(`lantern_guard_${gi + 1}`, [gx, lTopY - 0.24, gz], [gx, lTopY - 0.078, gz], [0.006, 0.006], matIron, { radialSeg: 6 });
            animGroup.add(guardRod);
        }
    }

    // 9. Standard Modular Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.capTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([dockCurb, deckLip], { name: 'col_pier_curb', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(heroPiling, { name: 'col_pier_piling', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'architecture' });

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