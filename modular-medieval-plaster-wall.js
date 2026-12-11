// Asset: modular_medieval_plaster_wall | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// 2m grid-locked half-timbered medieval plaster wall with recessed casement bay, stone dado, and iron lantern.

export const meta = {
    id: 'modular_medieval_plaster_wall',
    name: 'Modular Medieval Plaster Wall',
    pack: 'modular_building_kit',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall', 'wall_mount_surface'],
    sceneTags: ['medieval', 'plaster', 'half_timber', 'wall', 'modular', 'village', 'architecture'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_oak', options: ['ivory_oak', 'ochre_walnut', 'sage_cedar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        timberStyle: { type: 'select', group: 'structure', default: 'x_brace', options: ['x_brace', 'vertical_studs', 'diamond_truss'] },
        hasWindowBay: { type: 'boolean', group: 'structure', default: true },
        hasWallLantern: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Village Half-Timber Wall',
            values: { colorway: 'ivory_oak', accentColor: '', wallHeight: 3.0, timberStyle: 'x_brace', hasWindowBay: true, hasWallLantern: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Plaster Wall',
            values: { colorway: 'ivory_oak', accentColor: '', wallHeight: 2.6, timberStyle: 'vertical_studs', hasWindowBay: false, hasWallLantern: false, nightMode: false }
        },
        grand_max: {
            label: 'Tall Manor Truss Wall',
            values: { colorway: 'ochre_walnut', accentColor: '', wallHeight: 3.4, timberStyle: 'diamond_truss', hasWindowBay: true, hasWallLantern: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Evening Tavern Wall',
            values: { colorway: 'ivory_oak', accentColor: '#FF9E2C', wallHeight: 3.0, timberStyle: 'diamond_truss', hasWindowBay: true, hasWallLantern: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Sage Cottage Stud Wall',
            values: { colorway: 'sage_cedar', accentColor: '#FFD166', wallHeight: 3.2, timberStyle: 'vertical_studs', hasWindowBay: true, hasWallLantern: false, nightMode: false }
        }
    },
    relatedAssets: ['modular_medieval_plaster_corner', 'modular_medieval_timber_doorway', 'modular_medieval_cobble_floor', 'medieval_hanging_sign_bracket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_oak', 'ochre_walnut', 'sage_cedar'], 'ivory_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const timberStyle = pick(options.timberStyle, ['x_brace', 'vertical_studs', 'diamond_truss'], 'x_brace');
    const hasWindowBay = options.hasWindowBay !== undefined ? Boolean(options.hasWindowBay) : true;
    const hasWallLantern = options.hasWallLantern !== undefined ? Boolean(options.hasWallLantern) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, timberStyle, hasWindowBay, hasWallLantern, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        ivory_oak: {
            plaster: '#EDE4D3', stone: '#7C828B', stoneTrim: '#636973',
            timber: '#7A5130', timberDark: '#54351D', iron: '#353B44', brass: '#D4A24C',
            glass: '#89BDD6', foliage: '#4B8B46', glow: '#FF9E2C', crestBg: '#D8CBB4'
        },
        ochre_walnut: {
            plaster: '#E2C697', stone: '#867B6E', stoneTrim: '#695F54',
            timber: '#5A3A22', timberDark: '#3E2615', iron: '#2F343C', brass: '#C9963E',
            glass: '#7EB2CC', foliage: '#4A7D3D', glow: '#FFB347', crestBg: '#CFAF7E'
        },
        sage_cedar: {
            plaster: '#D5DEC9', stone: '#717B78', stoneTrim: '#57615E',
            timber: '#875736', timberDark: '#603B22', iron: '#383F47', brass: '#D6AC5B',
            glass: '#8FC4D4', foliage: '#3F7D4C', glow: '#FFD166', crestBg: '#BDC9AF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const dadoH = 0.62;
    const corniceH = 0.22;
    const shaftH = wallHeight - dadoH - corniceH;
    const midRailY = dadoH + shaftH * 0.44;
    const winW = 0.84;
    const winH = Math.min(0.92, shaftH * 0.46);
    const winCenterY = dadoH + shaftH * 0.56;

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.30,
        dadoH,
        dadoD: 0.35,
        corniceH,
        shaftH,
        midRailY,
        postW: 0.13,
        postInsetX: 0.994,
        beamD: 0.356,
        winW,
        winH,
        winCenterY,
        winBotY: winCenterY - winH * 0.5,
        winTopY: winCenterY + winH * 0.5,
        winRecessD: 0.14,
        lanternX: 0.68,
        lanternY: Math.min(wallHeight - 0.68, 2.02),
        smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
    });

    const matPlaster = makeMat('mat_plaster', 'primary_surface', {
        color: pal.plaster, roughness: 0.89, metalness: 0.0,
        microKind: 'stone', normalScale: 0.45, aoYRange: [0, L.wallH]
    });
    const matStone = makeMat('mat_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.87, metalness: 0.02,
        microKind: 'stone', normalScale: 0.85, aoYRange: [0, L.wallH]
    });
    const matStoneTrim = makeMat('mat_stone_trim', 'secondary_trim', {
        color: pal.stoneTrim, roughness: 0.83, metalness: 0.03,
        microKind: 'stone', normalScale: 0.72, aoYRange: [0, L.wallH]
    });
    const matTimber = makeMat('mat_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.02,
        microKind: 'wood', normalScale: 0.75, aoYRange: [0, L.wallH]
    });
    const matTimberDark = makeMat('mat_timber_dark', 'wood_natural', {
        color: pal.timberDark, roughness: 0.70, metalness: 0.03,
        microKind: 'wood', normalScale: 0.65
    });
    const matIron = makeMat('mat_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.86
    });
    const matBrass = makeMat('mat_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.14, metalness: 0.14,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });
    const matFoliage = makeMat('mat_foliage', 'cloth_accent', {
        color: pal.foliage, roughness: 0.78, metalness: 0.02
    });

    const matCrestDecal = makeCanvasDecal('mat_plaster_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.timberDark,
            accentColor: pal.brass,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.84, metalness: 0.04, transparent: true, clipCircle: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plaster) matByName.mat_plaster.color.set(p.plaster);
        if (matByName.mat_stone) matByName.mat_stone.color.set(p.stone);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stoneTrim);
        if (matByName.mat_timber) matByName.mat_timber.color.set(p.timber);
        if (matByName.mat_timber_dark) matByName.mat_timber_dark.color.set(p.timberDark);
        if (matByName.mat_brass) matByName.mat_brass.color.set(p.brass);
        if (matByName.mat_foliage) matByName.mat_foliage.color.set(p.foliage);
        if (matByName.mat_glass) {
            matByName.mat_glass.color.set(p.glass);
            setDayEmissive(matByName.mat_glass, '#000000', 0.0);
            setNightEmissive(matByName.mat_glass, g, 0.85);
        }
        if (matByName.mat_lantern_core) {
            matByName.mat_lantern_core.color.set(g);
            setDayEmissive(matByName.mat_lantern_core, g, 0.35);
            setNightEmissive(matByName.mat_lantern_core, g, 1.65);
        }
    });

    // --- 1. Primary 3-Tier Architecture (2.000m Grid-Locked Flush Mating Slabs) ---
    const dadoGeo = makeRoundedBox(L.wallW, L.dadoH, L.dadoD, 0.012, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const dadoMesh = markNamedPart(makeMesh('wall_stone_dado', dadoGeo, matStone));
    dadoMesh.position.set(0, L.dadoH * 0.5, 0);
    animGroup.add(dadoMesh);
    dadoGeo.dispose();

    const dadoLedgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.056, L.dadoD + 0.044, 0.012, 2, L.smooth));
    const dadoLedge = markNamedPart(makeMesh('wall_dado_ledge', dadoLedgeGeo, matStoneTrim));
    dadoLedge.position.set(0, L.dadoH + 0.028, 0);
    animGroup.add(dadoLedge);
    dadoLedgeGeo.dispose();

    const plasterGeo = makeRoundedBox(L.wallW, L.shaftH, L.wallD, 0.010, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const plasterMesh = markNamedPart(makeMesh('wall_plaster_core', plasterGeo, matPlaster));
    plasterMesh.position.set(0, L.dadoH + L.shaftH * 0.5, 0);
    animGroup.add(plasterMesh);
    plasterGeo.dispose();

    const corniceHMain = L.corniceH - 0.064;
    const corniceBeamGeo = makeRoundedBox(L.wallW, corniceHMain, L.wallD + 0.09, 0.014, { segments: 1, smoothness: L.smooth, flatAxes: ['x'] });
    const corniceBeam = markNamedPart(makeMesh('wall_cornice_beam', corniceBeamGeo, matTimber));
    corniceBeam.position.set(0, L.wallH - L.corniceH + corniceHMain * 0.5, 0);
    animGroup.add(corniceBeam);
    corniceBeamGeo.dispose();

    const corniceCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallW - 0.008, 0.064, L.wallD + 0.14, 0.014, 2, L.smooth));
    const corniceCap = markNamedPart(makeMesh('wall_cornice_cap', corniceCapGeo, matTimberDark));
    corniceCap.position.set(0, L.wallH - 0.032, 0);
    animGroup.add(corniceCap);
    corniceCapGeo.dispose();

    // --- 2. Half-Timber Framing (Front + Back 4-View Polish, Stepped Z to Prevent Coplanar Overlap) ---
    const postCenterX = L.postInsetX - L.postW * 0.5;
    const postH = L.shaftH - 0.056;
    const postCenterY = L.dadoH + 0.056 + postH * 0.5;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.beamD + 0.012, 0.012, 2, L.smooth));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const post = markNamedPart(makeMesh(`timber_post_${tag}`, postGeo, matTimber));
        post.position.set(sgn * postCenterX, postCenterY, 0);
        animGroup.add(post);
    }
    postGeo.dispose();

    const innerSpanW = (postCenterX - L.postW * 0.5) * 2 + 0.02;
    const railH = 0.105;
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, railH, L.beamD, 0.010, 2, L.smooth));
    const railSpecs = [
        ['timber_rail_bot', L.dadoH + 0.056 + railH * 0.5],
        ['timber_rail_top', L.wallH - L.corniceH - railH * 0.5]
    ];
    if (!hasWindowBay) {
        railSpecs.push(['timber_rail_mid', L.midRailY]);
    } else {
        railSpecs.push(['timber_rail_mid', L.winBotY - 0.085]);
    }
    for (const [rName, rY] of railSpecs) {
        const rail = markNamedPart(makeMesh(rName, railGeo, matTimber));
        rail.position.set(0, rY, 0);
        animGroup.add(rail);
    }
    railGeo.dispose();

    // --- 3. Parametric Timber Pattern Structure Knob (x_brace | vertical_studs | diamond_truss) ---
    const lowerBotY = L.dadoH + 0.056 + railH * 0.5;
    const lowerTopY = hasWindowBay ? (L.winBotY - 0.085) : L.midRailY;
    const upperTopY = L.wallH - L.corniceH - railH * 0.5;
    const braceZ = (L.wallD * 0.5) + 0.012;
    const strutRad = 0.044;

    if (timberStyle === 'x_brace') {
        for (const zSgn of [1, -1]) {
            const zf = zSgn * braceZ;
            const sideTag = zSgn > 0 ? 'f' : 'b';
            makeStrutBetween(`timber_brace_lb_${sideTag}`, [-postCenterX + 0.03, lowerBotY, zf], [-0.46, lowerTopY, zf], strutRad, matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`timber_brace_rb_${sideTag}`, [postCenterX - 0.03, lowerBotY, zf], [0.46, lowerTopY, zf], strutRad, matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`timber_brace_lu_${sideTag}`, [-postCenterX + 0.03, lowerTopY, zf], [-0.50, upperTopY, zf], strutRad, matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`timber_brace_ru_${sideTag}`, [postCenterX - 0.03, lowerTopY, zf], [0.50, upperTopY, zf], strutRad, matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup });
        }
    } else if (timberStyle === 'vertical_studs') {
        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, postH - railH, L.beamD - 0.012, 0.008, 1, L.smooth));
        const studXs = hasWindowBay ? [-0.52, 0.52] : [-0.46, 0.0, 0.46];
        for (let i = 0; i < studXs.length; i++) {
            const stud = makeMesh(`timber_stud_${i + 1}`, studGeo, matTimber);
            stud.position.set(studXs[i], postCenterY, 0);
            animGroup.add(stud);
        }
        studGeo.dispose();
        const lowerStudH = Math.max(0.18, lowerTopY - lowerBotY);
        const midStud = makeMesh('timber_stud_center_low', makeRoundedBox(0.088, lowerStudH, L.beamD - 0.012, 0.008, 1, L.smooth), matTimber);
        midStud.position.set(0, (lowerBotY + lowerTopY) * 0.5, 0);
        animGroup.add(midStud);
    } else {
        // diamond_truss: chevron + upper St. Andrew cross struts
        for (const zSgn of [1, -1]) {
            const zf = zSgn * braceZ;
            const sideTag = zSgn > 0 ? 'f' : 'b';
            makeStrutBetween(`timber_diamond_l1_${sideTag}`, [-0.54, lowerBotY, zf], [0.0, lowerTopY, zf], strutRad, matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`timber_diamond_r1_${sideTag}`, [0.54, lowerBotY, zf], [0.0, lowerTopY, zf], strutRad, matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`timber_diamond_lu_${sideTag}`, [-postCenterX + 0.03, upperTopY, zf], [-0.48, lowerTopY, zf], strutRad, matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup });
            makeStrutBetween(`timber_diamond_ru_${sideTag}`, [postCenterX - 0.03, upperTopY, zf], [0.48, lowerTopY, zf], strutRad, matTimber, { embed: 0.015, radialSeg: 6, parent: animGroup });
        }
        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, upperTopY - lowerTopY, L.beamD - 0.014, 0.008, 1, L.smooth));
        for (const [idx, sx] of [[-0.50], [0.50]].map((v, i) => [i + 1, v[0]])) {
            const st = makeMesh(`timber_truss_stud_${idx}`, studGeo, matTimber);
            st.position.set(sx, (lowerTopY + upperTopY) * 0.5, 0);
            animGroup.add(st);
        }
        studGeo.dispose();
    }

    // --- 4. Carved Eaves Corbel Brackets (Front + Back) ---
    const corbelPts = [[-0.08, 0.0], [0.08, 0.0], [0.08, 0.16], [0.02, 0.16], [-0.04, 0.06], [-0.08, 0.03]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.072, 0.008, { axis: 'x', cornerRadius: 0.008 }));
    const corbelXs = [-0.82, -0.32, 0.32, 0.82];
    for (let i = 0; i < corbelXs.length; i++) {
        const cf = makeMesh(`wall_corbel_f_${i + 1}`, corbelGeo, matTimberDark);
        cf.position.set(corbelXs[i], L.wallH - L.corniceH - 0.145, L.wallD * 0.5 + 0.01);
        animGroup.add(cf);
    }
    for (let i = 0; i < 2; i++) {
        const cb = makeMesh(`wall_corbel_b_${i + 1}`, corbelGeo, matTimberDark);
        cb.position.set(i === 0 ? -0.68 : 0.68, L.wallH - L.corniceH - 0.145, -L.wallD * 0.5 - 0.01);
        cb.rotation.y = Math.PI;
        animGroup.add(cb);
    }
    corbelGeo.dispose();

    // --- 5. Deterministic Anti-Tiling Ashlar Cobble Relief (Front + Back Dado) ---
    const ashlarSpecs = [
        [-0.76, 0.22, 1, 0.26, 0.15], [-0.24, 0.40, 1, 0.30, 0.14], [0.28, 0.19, 1, 0.28, 0.15], [0.74, 0.42, 1, 0.24, 0.14],
        [-0.64, 0.36, -1, 0.28, 0.15], [0.04, 0.21, -1, 0.32, 0.14], [0.68, 0.38, -1, 0.26, 0.15]
    ];
    for (let i = 0; i < ashlarSpecs.length; i++) {
        const [ax, ay, zSgn, aw, ah] = ashlarSpecs[i];
        const depthBoost = 0.022 + rand() * 0.010;
        const aGeo = makeRoundedBox(aw, ah, depthBoost, 0.008, 1, 2.35);
        const aMesh = makeMesh(`dado_ashlar_${i + 1}`, aGeo, i % 2 === 0 ? matStoneTrim : matStone);
        aMesh.position.set(ax, ay, zSgn * (L.dadoD * 0.5 + depthBoost * 0.22));
        aMesh.rotation.z = (rand() - 0.5) * 0.045;
        animGroup.add(aMesh);
        aGeo.dispose();
    }

    // --- 6. Wrought-Iron Joinery Straps & Oak Peg Dowels ---
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.042, 0.016, 0.004, 1, 2.6));
    const pegGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.024, 6);
    pegGeo.rotateX(Math.PI * 0.5);
    const strapPositions = [
        [-postCenterX, L.wallH - L.corniceH - railH * 0.5, 1],
        [postCenterX, L.wallH - L.corniceH - railH * 0.5, 1],
        [-postCenterX, lowerBotY, 1],
        [postCenterX, lowerBotY, 1],
        [-postCenterX, L.wallH - L.corniceH - railH * 0.5, -1],
        [postCenterX, L.wallH - L.corniceH - railH * 0.5, -1]
    ];
    for (let i = 0; i < strapPositions.length; i++) {
        const [sx, sy, zSgn] = strapPositions[i];
        const strap = makeMesh(`iron_tie_strap_${i + 1}`, strapGeo, matIron);
        strap.position.set(sx, sy, zSgn * (L.beamD * 0.5 + 0.010));
        animGroup.add(strap);
        const peg = makeMesh(`timber_peg_${i + 1}`, pegGeo, matBrass);
        peg.position.set(sx, sy, zSgn * (L.beamD * 0.5 + 0.016));
        animGroup.add(peg);
    }
    strapGeo.dispose();
    pegGeo.dispose();

    // --- 7. Optional Recessed Leaded Casement Window Bay + Flower Box ---
    if (hasWindowBay) {
        const winFrameZ = L.wallD * 0.5 + 0.024;
        const winFrameGeo = makeRecessedPanel(L.winW, L.winH, L.winRecessD, 0.072, 0.082, 0.010);
        const winFrame = markNamedPart(makeMesh('window_casement_frame', winFrameGeo, matTimberDark));
        winFrame.position.set(0, L.winCenterY, winFrameZ);
        animGroup.add(winFrame);
        winFrameGeo.dispose();

        const innerW = L.winW - 0.144;
        const innerH = L.winH - 0.144;
        const glassZ = winFrameZ + L.winRecessD * 0.5 - 0.068;
        const glassMesh = markNamedPart(makeMesh('window_leaded_glass', makeRoundedBox(innerW, innerH, 0.014, 0.002, 1, 2.5), matGlass));
        glassMesh.position.set(0, L.winCenterY, glassZ);
        animGroup.add(glassMesh);

        // Stepped Z iron mullions so vertical & horizontal bars never Z-fight
        const vMullionGeo = makeRoundedBox(0.022, innerH, 0.018, 0.004, 1, 2.5);
        for (const [mi, mx] of [[1, -innerW * 0.25], [2, 0], [3, innerW * 0.25]]) {
            const vm = makeMesh(`window_mullion_v_${mi}`, vMullionGeo, matIron);
            vm.position.set(mx, L.winCenterY, glassZ + 0.014);
            animGroup.add(vm);
        }
        vMullionGeo.dispose();

        const hMullionGeo = makeRoundedBox(innerW, 0.022, 0.016, 0.004, 1, 2.5);
        for (const [mi, my] of [[1, L.winCenterY - innerH * 0.22], [2, L.winCenterY + innerH * 0.22]]) {
            const hm = makeMesh(`window_mullion_h_${mi}`, hMullionGeo, matIron);
            hm.position.set(0, my, glassZ + 0.022);
            animGroup.add(hm);
        }
        hMullionGeo.dispose();

        const sillW = L.winW + 0.14;
        const sillMesh = markNamedPart(makeMesh('window_sill_ledge', bakeConvexEdgeHighlight(makeRoundedBox(sillW, 0.064, 0.19, 0.012, 2, L.smooth)), matTimber));
        sillMesh.position.set(0, L.winBotY - 0.032, L.wallD * 0.5 + 0.085);
        animGroup.add(sillMesh);

        const hoodMesh = makeMesh('window_drip_hood', bakeConvexEdgeHighlight(makeRoundedBox(sillW + 0.04, 0.056, 0.17, 0.012, 2, L.smooth)), matTimberDark);
        hoodMesh.position.set(0, L.winTopY + 0.028, L.wallD * 0.5 + 0.075);
        animGroup.add(hoodMesh);

        // Compact planter box & stylized herb tufts on the sill
        const boxW = L.winW - 0.12;
        const planterMesh = markNamedPart(makeMesh('window_flower_box', makeRoundedBox(boxW, 0.11, 0.13, 0.010, 2, L.smooth), matTimberDark));
        planterMesh.position.set(0, L.winBotY + 0.052, L.wallD * 0.5 + 0.115);
        animGroup.add(planterMesh);

        const bushXs = [-0.20, 0.0, 0.20];
        for (let i = 0; i < bushXs.length; i++) {
            const rTuft = 0.068 + (i === 1 ? 0.012 : 0.0);
            const bushGeo = makeSmoothBlob(rTuft, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.8, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.92, seed: 41 + i * 17 });
            const bush = makeMesh(`window_herb_tuft_${i + 1}`, bushGeo, matFoliage);
            bush.position.set(bushXs[i], L.winBotY + 0.115, L.wallD * 0.5 + 0.122);
            animGroup.add(bush);
            bushGeo.dispose();
        }
    } else {
        // Bare plaster hero detail: circular medieval guild medallion decal on front plaster
        mountSurfaceDecal('plaster_guild_medallion', plasterMesh, matCrestDecal, [0.46, 0.46], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
            offsetUV: [0, (L.winCenterY - (L.dadoH + L.shaftH * 0.5))]
        });
    }

    // --- 8. Optional Forged Iron Wall Lantern (Asymmetric Hero Focal Accent on +X Pier) ---
    if (hasWallLantern) {
        const lx = L.lanternX;
        const ly = L.lanternY;
        const frontZ = L.wallD * 0.5;

        const backplate = markNamedPart(makeMesh('lantern_wall_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.24, 0.028, 0.008, 1, 2.6)), matIron));
        backplate.position.set(lx, ly, frontZ + 0.012);
        animGroup.add(backplate);

        makeStrutBetween('lantern_arm_top', [lx, ly + 0.07, frontZ + 0.01], [lx, ly + 0.07, frontZ + 0.24], 0.014, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });
        makeStrutBetween('lantern_arm_brace', [lx, ly - 0.08, frontZ + 0.01], [lx, ly + 0.07, frontZ + 0.17], 0.011, matIron, { embed: 0.012, radialSeg: 6, parent: animGroup });

        const lanZ = frontZ + 0.22;
        const capPts = [[0, 0.0], [0.095, 0.0], [0.082, 0.032], [0.038, 0.078], [0.014, 0.105], [0, 0.112]];
        const capGeo = makeLatheProfile(capPts, 6);
        const lanCap = markNamedPart(makeMesh('lantern_hood_cap', capGeo, matIron));
        lanCap.position.set(lx, ly - 0.02, lanZ);
        animGroup.add(lanCap);
        capGeo.dispose();

        const lanBody = makeMesh('lantern_glass_cage', makeRoundedBox(0.115, 0.155, 0.115, 0.014, 1, 2.2), matGlass);
        lanBody.position.set(lx, ly - 0.095, lanZ);
        animGroup.add(lanBody);

        const lanCore = markNamedPart(makeMesh('lantern_flame_core', makeSmoothBlob(0.032, { wSeg: 8, hSeg: 6, amp: 0.12, scaleY: 1.45, seed: 99 }), matLanternCore, false));
        lanCore.position.set(lx, ly - 0.102, lanZ);
        animGroup.add(lanCore);

        const lanBase = makeMesh('lantern_base_cup', makeRoundedBox(0.125, 0.034, 0.125, 0.010, 1, 2.4), matBrass);
        lanBase.position.set(lx, ly - 0.185, lanZ);
        animGroup.add(lanBase);
    }

    // --- 9. Standard Sockets & Analytical Collider ---
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('wall_mount', animGroup, [-0.66, Math.min(L.wallH - 0.72, 1.92), L.wallD * 0.5 + 0.025], [0, 0, 0], { accepts: ['prop_small', 'shield'] });
    if (hasWindowBay) {
        addSocket('window_sill', animGroup, [0, L.winBotY + 0.005, L.wallD * 0.5 + 0.12], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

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