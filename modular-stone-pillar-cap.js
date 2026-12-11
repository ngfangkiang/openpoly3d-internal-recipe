// Asset: modular_stone_pillar_cap | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (2.000m Grid-Locked Static Architectural Capital & Span)
// Rig: static_diorama | Sockets: snap_left, snap_right, top_stack

export const meta = {
    id: 'modular_stone_pillar_cap',
    name: 'Modular Stone Pillar Cap',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'pillar_capital', 'tiling_wall'],
    sceneTags: ['dungeon', 'pillar', 'cap', 'stone', 'modular', 'architecture', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_citadel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        capHeight: { type: 'number', group: 'proportion', default: 1.2, min: 0.9, max: 1.5, step: 0.15 },
        topTrimStyle: { type: 'select', group: 'structure', default: 'pyramid_finial', options: ['flat_abacus', 'pyramid_finial', 'brazier_crown'] },
        hasCornerClamps: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Pyramid Cap', values: { colorway: 'crypt_slate', accentColor: '', capHeight: 1.2, topTrimStyle: 'pyramid_finial', hasCornerClamps: true, nightMode: false } },
        compact_min: { label: 'Low Bare Abacus', values: { colorway: 'crypt_slate', accentColor: '', capHeight: 0.9, topTrimStyle: 'flat_abacus', hasCornerClamps: false, nightMode: false } },
        grand_max: { label: 'Tall Keep Brazier Cap', values: { colorway: 'sandstone_keep', accentColor: '', capHeight: 1.5, topTrimStyle: 'brazier_crown', hasCornerClamps: true, nightMode: false } },
        night_or_state: { label: 'Lit Obsidian Brazier', values: { colorway: 'obsidian_citadel', accentColor: '#FF9E2C', capHeight: 1.35, topTrimStyle: 'brazier_crown', hasCornerClamps: true, nightMode: true } },
        alt_silhouette: { label: 'Mossy Ruin Finial', values: { colorway: 'mossy_ruin', accentColor: '#3FB950', capHeight: 1.05, topTrimStyle: 'pyramid_finial', hasCornerClamps: false, nightMode: false } }
    },
    relatedAssets: ['modular_stone_pillar_shaft', 'modular_stone_pillar_base', 'golden_dungeon_arch_wall', 'dungeon_iron_brazier_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'sandstone_keep', 'mossy_ruin', 'obsidian_citadel'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const capHeight = clamp(options.capHeight, 0.9, 1.5, 1.2);
    const topTrimStyle = pick(options.topTrimStyle, ['flat_abacus', 'pyramid_finial', 'brazier_crown'], 'pyramid_finial');
    const hasCornerClamps = options.hasCornerClamps !== undefined ? Boolean(options.hasCornerClamps) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, capHeight, topTrimStyle, hasCornerClamps, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#727B88', trim: '#545C68', dark: '#3E444F', iron: '#353B45', brass: '#C89B4B', glow: '#00E5FF' },
        sandstone_keep: { stone: '#C6AA82', trim: '#9B805B', dark: '#725D41', iron: '#3B3F47', brass: '#D4A24C', glow: '#FF9E2C' },
        mossy_ruin: { stone: '#627066', trim: '#48554C', dark: '#353F38', iron: '#31373E', brass: '#B6944E', glow: '#3FB950' },
        obsidian_citadel: { stone: '#464A56', trim: '#323642', dark: '#232630', iron: '#2A2E38', brass: '#D49A42', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        spanW: 2.0,
        spanD: 0.40,
        capH: capHeight,
        neckW: 0.62,
        neckH: capHeight * 0.16,
        astragalH: capHeight * 0.08,
        echinusW: 0.64,
        echinusH: capHeight * 0.34,
        abacusW: 0.94,
        abacusD: 0.88,
        abacusY0: capHeight * 0.56,
        abacusY1: capHeight * 0.82,
        copingW: 1.04,
        copingD: 0.96,
        copingY0: capHeight * 0.82,
        copingY1: capHeight,
        spanBeamY0: capHeight * 0.52,
        spanBeamY1: capHeight * 0.78,
        corniceY0: capHeight * 0.78,
        corniceY1: capHeight * 0.92,
        smooth: roleProfile.smoothness || 2.5,
        topStackY: topTrimStyle === 'flat_abacus'
            ? capHeight
            : (topTrimStyle === 'pyramid_finial' ? capHeight + 0.38 : capHeight + 0.36)
    });

    const aoRange = [0, L.topStackY];
    const matStone = makeMat('mat_stone_primary', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: aoRange
    });
    const matTrim = makeMat('mat_stone_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.84, metalness: 0.04,
        weathering: roleProfile.weatheringPreset || 'subtle', aoYRange: aoRange
    });
    const matDark = makeMat('mat_stone_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.90, metalness: 0.02, aoYRange: aoRange
    });
    const matIron = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_ember_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#DCE6F2';
        ctx.lineWidth = Math.max(4, w * 0.028);
        ctx.strokeRect(w * 0.08, h * 0.12, w * 0.84, h * 0.76);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.68, h * 0.5);
        ctx.lineTo(w * 0.5, h * 0.82);
        ctx.lineTo(w * 0.32, h * 0.5);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.5);
        ctx.lineTo(w * 0.78, h * 0.5);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, Math.min(w, h) * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 128, tint: glowHex, roughness: 0.35, metalness: 0.12,
        transparent: true, alphaTest: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_stone_primary) matByName.mat_stone_primary.color.set(p.stone);
        if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.trim);
        if (matByName.mat_stone_dark) matByName.mat_stone_dark.color.set(p.dark);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.iron);
        if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(g);
            setDayEmissive(matByName.mat_ember_core, g, 0.32);
            setNightEmissive(matByName.mat_ember_core, g, 1.55);
        }
        if (matByName.mat_rune_decal) {
            matByName.mat_rune_decal.color.set(g);
            setDayEmissive(matByName.mat_rune_decal, g, 0.12);
            setNightEmissive(matByName.mat_rune_decal, g, 1.25);
        }
    });

    // Primary 2.000m grid-locked modular architrave & cornice span (flush flatAxes: ['x'])
    const spanBeamH = L.spanBeamY1 - L.spanBeamY0;
    const spanBeam = markNamedPart(makeMesh(
        'cap_span_beam',
        makeRoundedBox(L.spanW, spanBeamH, L.spanD, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] }),
        matStone
    ));
    spanBeam.position.set(0, L.spanBeamY0 + spanBeamH * 0.5, 0);
    animGroup.add(spanBeam);

    const corniceH = L.corniceY1 - L.corniceY0;
    const spanCornice = markNamedPart(makeMesh(
        'cap_span_cornice',
        bakeConvexEdgeHighlight(makeRoundedBox(L.spanW, corniceH, L.spanD + 0.08, 0.014, { segments: 1, smoothness: 2.6, flatAxes: ['x'] })),
        matTrim
    ));
    spanCornice.position.set(0, L.corniceY0 + corniceH * 0.5, 0);
    animGroup.add(spanCornice);

    // Central stone pillar capital stack (necking -> astragal -> flared echinus -> abacus -> coping)
    const neckMesh = markNamedPart(makeMesh(
        'pillar_necking_base',
        makeRoundedBox(L.neckW, L.neckH, L.neckW, 0.018, { segments: 2, smoothness: L.smooth }),
        matDark
    ));
    neckMesh.position.set(0, L.neckH * 0.5, 0);
    animGroup.add(neckMesh);

    const rAstragal = 0.36;
    const astragalGeo = makeLatheProfile([
        [0, -L.astragalH * 0.5],
        [rAstragal * 0.88, -L.astragalH * 0.5],
        [rAstragal, -L.astragalH * 0.16],
        [rAstragal, L.astragalH * 0.16],
        [rAstragal * 0.88, L.astragalH * 0.5],
        [0, L.astragalH * 0.5]
    ], 16);
    const astragalMesh = markNamedPart(makeMesh('pillar_astragal_ring', astragalGeo, matTrim));
    astragalMesh.position.set(0, L.neckH, 0);
    animGroup.add(astragalMesh);
    astragalGeo.dispose();

    const echinusMesh = markNamedPart(makeMesh(
        'pillar_echinus_flare',
        bakeConvexEdgeHighlight(makeRoundedBox(L.echinusW, L.echinusH + 0.02, L.echinusW, 0.022, {
            segments: 2, smoothness: L.smooth, taper: 1.24, taperAnchor: 'bottom'
        })),
        matStone
    ));
    echinusMesh.position.set(0, L.neckH + L.echinusH * 0.5, 0);
    animGroup.add(echinusMesh);

    const abacusH = L.abacusY1 - L.abacusY0;
    const abacusMesh = markNamedPart(makeMesh(
        'pillar_abacus_plinth',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abacusW, abacusH + 0.015, L.abacusD, 0.018, { segments: 2, smoothness: L.smooth })),
        matTrim
    ));
    abacusMesh.position.set(0, L.abacusY0 + abacusH * 0.5, 0);
    animGroup.add(abacusMesh);

    const copingH = L.copingY1 - L.copingY0;
    const copingMesh = markNamedPart(makeMesh(
        'pillar_crown_coping',
        bakeConvexEdgeHighlight(makeRoundedBox(L.copingW, copingH + 0.012, L.copingD, 0.020, {
            segments: 2, smoothness: L.smooth, taper: 0.94, taperAnchor: 'bottom'
        })),
        matStone
    ));
    copingMesh.position.set(0, L.copingY0 + copingH * 0.5, 0);
    animGroup.add(copingMesh);

    // Secondary sculpted corbel wings under the 2m span (strictly inboard of |x| <= 0.96)
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0.0, 0.0],
        [0.44, 0.0],
        [0.44, -0.10],
        [0.24, -0.18],
        [0.10, -0.32],
        [0.0, -0.32]
    ], 0.24, 0.012, { axis: 'z', cornerRadius: 0.010 }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const corbel = markNamedPart(makeMesh(`corbel_wing_${tag}`, corbelGeo, matTrim));
        corbel.position.set(sgn * 0.34, L.spanBeamY0 + 0.02, 0);
        if (sgn < 0) corbel.rotation.y = Math.PI;
        animGroup.add(corbel);
    }
    corbelGeo.dispose();

    // Recessed front & back frieze bays with carved rune decals (4-view polish)
    const friezeW = 0.54;
    const friezeH = abacusH * 0.72;
    const friezeFront = markNamedPart(makeMesh(
        'frieze_recess_front',
        makeRecessedPanel(friezeW, friezeH, 0.06, 0.042, 0.034, 0.008, { face: '+z' }),
        matDark
    ));
    friezeFront.position.set(0, L.abacusY0 + abacusH * 0.5, L.abacusD * 0.5 + 0.022);
    animGroup.add(friezeFront);

    const friezeBack = markNamedPart(makeMesh(
        'frieze_recess_back',
        makeRecessedPanel(friezeW, friezeH, 0.06, 0.042, 0.034, 0.008, { face: '-z' }),
        matDark
    ));
    friezeBack.position.set(0, L.abacusY0 + abacusH * 0.5, -(L.abacusD * 0.5 + 0.022));
    animGroup.add(friezeBack);

    mountSurfaceDecal('rune_crest_decal_front', friezeFront, matRuneDecal, [friezeW * 0.68, friezeH * 0.62], {
        face: '+z', insideRecess: true, recessDepth: 0.034, surfaceOffset: 0.0045
    });
    mountSurfaceDecal('rune_crest_decal_back', friezeBack, matRuneDecal, [friezeW * 0.68, friezeH * 0.62], {
        face: '-z', insideRecess: true, recessDepth: 0.034, surfaceOffset: 0.0045
    });

    // Front & back carved stone keystones
    const keyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.085, 0.11], [0.085, 0.11], [0.058, -0.11], [-0.058, -0.11]
    ], 0.075, 0.010, { axis: 'z', cornerRadius: 0.008 }));
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'front' : 'back';
        const key = markNamedPart(makeMesh(`keystone_medallion_${tag}`, keyGeo, matStone));
        key.position.set(0, L.copingY0 + copingH * 0.42, sgn * (L.copingD * 0.5 + 0.014));
        animGroup.add(key);
    }
    keyGeo.dispose();

    // Vertical corner flute ribs on the echinus
    const ribGeo = makeRoundedBox(0.085, L.echinusH * 0.88, 0.085, 0.014, 1, 2.5);
    const ribCorners = [[1, 1], [-1, 1], [1, -1], [-1, -1]];
    for (let i = 0; i < ribCorners.length; i++) {
        const [sx, sz] = ribCorners[i];
        const rib = makeMesh(`flute_rib_${i + 1}`, ribGeo, matTrim);
        rib.position.set(sx * 0.34, L.neckH + L.echinusH * 0.48, sz * 0.34);
        rib.rotation.y = Math.PI * 0.25;
        animGroup.add(rib);
    }
    ribGeo.dispose();

    // Chiseled dentil stones tucked beneath the abacus overhang (front & back)
    const dentilGeo = makeRoundedBox(0.088, 0.068, 0.072, 0.008, 1, 2.4);
    const dentilXs = [-0.26, 0, 0.26];
    let dentilIdx = 1;
    for (const sz of [1, -1]) {
        for (const dx of dentilXs) {
            const dentil = makeMesh(`dentil_block_${dentilIdx++}`, dentilGeo, matDark);
            dentil.position.set(dx, L.abacusY0 - 0.028, sz * (L.abacusD * 0.5 - 0.06));
            dentil.rotation.z = (rand() - 0.5) * 0.05;
            animGroup.add(dentil);
        }
    }
    dentilGeo.dispose();

    // Subtle protruding ashlar blocks on the 2m wings (inboard of |x| <= 0.86)
    const ashlarGeo = makeRoundedBox(0.22, 0.11, 0.026, 0.008, 1, 2.5);
    const ashlarCoords = [
        [-0.72, L.spanBeamY0 + spanBeamH * 0.52, L.spanD * 0.5 + 0.008],
        [0.74, L.spanBeamY0 + spanBeamH * 0.44, L.spanD * 0.5 + 0.008],
        [-0.70, L.spanBeamY0 + spanBeamH * 0.46, -(L.spanD * 0.5 + 0.008)],
        [0.72, L.spanBeamY0 + spanBeamH * 0.55, -(L.spanD * 0.5 + 0.008)]
    ];
    for (let i = 0; i < ashlarCoords.length; i++) {
        const chip = makeMesh(`ashlar_chip_${i + 1}`, ashlarGeo, matTrim);
        chip.position.set(ashlarCoords[i][0], ashlarCoords[i][1], ashlarCoords[i][2]);
        chip.rotation.z = (rand() - 0.5) * 0.04;
        animGroup.add(chip);
    }
    ashlarGeo.dispose();

    // Optional forged iron corner clamps, rivets & anchor rings
    if (hasCornerClamps) {
        const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.09, 0.16, 0.010, 1, 2.8));
        const rivetGeo = new THREE.SphereGeometry(0.018, 8, 6);
        let rivetIdx = 1;
        for (let i = 0; i < ribCorners.length; i++) {
            const [sx, sz] = ribCorners[i];
            const strap = makeMesh(`clamp_strap_${i + 1}`, strapGeo, matIron);
            strap.position.set(sx * (L.abacusW * 0.5 - 0.04), L.abacusY0 + abacusH * 0.5, sz * (L.abacusD * 0.5 - 0.04));
            animGroup.add(strap);

            const rivA = makeMesh(`clamp_rivet_${rivetIdx++}`, rivetGeo, matBrass);
            rivA.position.set(sx * (L.abacusW * 0.5 - 0.08), L.abacusY0 + abacusH * 0.5, sz * (L.abacusD * 0.5 + 0.036));
            const rivB = makeMesh(`clamp_rivet_${rivetIdx++}`, rivetGeo, matBrass);
            rivB.position.set(sx * (L.abacusW * 0.5 + 0.036), L.abacusY0 + abacusH * 0.5, sz * (L.abacusD * 0.5 - 0.08));
            animGroup.add(rivA, rivB);
        }
        strapGeo.dispose();
        rivetGeo.dispose();

        const rRing = 0.064;
        const ringGeo = new THREE.TorusGeometry(rRing, 0.013, 6, 12);
        const bossGeo = makeRoundedBox(0.075, 0.075, 0.055, 0.010, 1, 2.6);
        for (const sz of [1, -1]) {
            const tag = sz > 0 ? 'front' : 'back';
            const boss = makeMesh(`ring_boss_${tag}`, bossGeo, matIron);
            boss.position.set(0, L.neckH + L.echinusH * 0.52, sz * (L.echinusW * 0.5 + 0.048));
            const ring = makeMesh(`iron_ring_${tag}`, ringGeo, matIron);
            ring.position.set(0, L.neckH + L.echinusH * 0.52 - 0.055, sz * (L.echinusW * 0.5 + 0.074));
            animGroup.add(boss, ring);
        }
        ringGeo.dispose();
        bossGeo.dispose();
    }

    // Structural top trim styles: flat_abacus | pyramid_finial | brazier_crown
    if (topTrimStyle === 'pyramid_finial') {
        const plinth = markNamedPart(makeMesh(
            'finial_plinth',
            makeRoundedBox(0.62, 0.11, 0.62, 0.014, { segments: 2, smoothness: L.smooth }),
            matTrim
        ));
        plinth.position.set(0, L.copingY1 + 0.045, 0);
        animGroup.add(plinth);

        const pyrGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.36, 0.26, 4)));
        const pyr = markNamedPart(makeMesh('finial_pyramid', pyrGeo, matStone));
        pyr.position.set(0, L.copingY1 + 0.21, 0);
        pyr.rotation.y = Math.PI * 0.25;
        animGroup.add(pyr);
        pyrGeo.dispose();

        const collarGeo = makeLatheProfile([
            [0, 0], [0.068, 0], [0.054, 0.04], [0, 0.04]
        ], 12);
        const collar = makeMesh('finial_collar', collarGeo, matBrass);
        collar.position.set(0, L.copingY1 + 0.31, 0);
        animGroup.add(collar);
        collarGeo.dispose();

        const rOrb = 0.056;
        const orb = markNamedPart(makeMesh('finial_orb', makeFaceted(new THREE.OctahedronGeometry(rOrb, 1)), matBrass));
        orb.position.set(0, L.copingY1 + 0.38, 0);
        animGroup.add(orb);

        const spurGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.085, 0.14, 4)));
        for (let i = 0; i < ribCorners.length; i++) {
            const [sx, sz] = ribCorners[i];
            const spur = makeMesh(`acroterion_${i + 1}`, spurGeo, matTrim);
            spur.position.set(sx * 0.38, L.copingY1 + 0.055, sz * 0.38);
            spur.rotation.y = Math.PI * 0.25;
            animGroup.add(spur);
        }
        spurGeo.dispose();
    } else if (topTrimStyle === 'brazier_crown') {
        const rBrazier = 0.32;
        const bowlGeo = makeLatheProfile([
            [0, 0.0],
            [rBrazier * 0.42, 0.0],
            [rBrazier * 0.82, 0.08],
            [rBrazier, 0.20],
            [rBrazier * 0.86, 0.22],
            [rBrazier * 0.62, 0.11],
            [0, 0.10]
        ], 8);
        const bowl = markNamedPart(makeMesh('brazier_bowl', bowlGeo, matIron));
        bowl.position.set(0, L.copingY1 + 0.06, 0);
        animGroup.add(bowl);
        bowlGeo.dispose();

        const legGeo = makeRoundedBox(0.055, 0.12, 0.055, 0.008, 1, 2.6);
        for (let i = 0; i < ribCorners.length; i++) {
            const [sx, sz] = ribCorners[i];
            const leg = makeMesh(`brazier_leg_${i + 1}`, legGeo, matIron);
            leg.position.set(sx * 0.19, L.copingY1 + 0.05, sz * 0.19);
            leg.rotation.set(sz * 0.22, 0, -sx * 0.22);
            animGroup.add(leg);
        }
        legGeo.dispose();

        const emberGeo = makeLatheProfile([
            [0, 0], [rBrazier * 0.70, 0], [rBrazier * 0.56, 0.07], [0, 0.10]
        ], 8);
        const embers = markNamedPart(makeMesh('brazier_embers', emberGeo, matGlow, false));
        embers.position.set(0, L.copingY1 + 0.16, 0);
        animGroup.add(embers);
        emberGeo.dispose();

        const flame = markNamedPart(makeMesh('brazier_flame', makeFaceted(new THREE.OctahedronGeometry(0.11, 0)), matGlow, false));
        flame.position.set(0, L.copingY1 + 0.29, 0);
        flame.scale.set(0.85, 1.35, 0.85);
        animGroup.add(flame);
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_pillar_cap_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}