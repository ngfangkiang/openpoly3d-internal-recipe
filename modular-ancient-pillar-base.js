// Asset: modular_ancient_pillar_base | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: static_diorama | Grid-Locked 2.000m Seamless Stylobate
// Primary: 2m Stylobate + Relief Plinth + Attic Torus-Scotia Base + Lower Column Drum

export const meta = {
    id: 'modular_ancient_pillar_base',
    name: 'Modular Ancient Pillar Base',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'column_base_mount', 'tiling_stylobate'],
    sceneTags: ['ancient', 'pillar', 'column', 'base', 'temple', 'dungeon', 'modular', 'ruin'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'temple_sandstone', options: ['temple_sandstone', 'obsidian_crypt', 'marble_sanctum', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        baseHeight: { type: 'number', group: 'proportion', default: 1.45, min: 1.15, max: 1.85, step: 0.1 },
        fluteStyle: { type: 'select', group: 'structure', default: 'fluted_drum', options: ['fluted_drum', 'octagonal_stepped', 'smooth_monolith'] },
        hasCornerBraziers: { type: 'boolean', group: 'structure', default: true },
        hasBronzeBands: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: {
            label: 'Sandstone Temple Base',
            values: { colorway: 'temple_sandstone', accentColor: '', baseHeight: 1.45, fluteStyle: 'fluted_drum', hasCornerBraziers: true, hasBronzeBands: true, nightMode: false }
        },
        compact_min: {
            label: 'Low Bare Plinth',
            values: { colorway: 'temple_sandstone', accentColor: '', baseHeight: 1.15, fluteStyle: 'smooth_monolith', hasCornerBraziers: false, hasBronzeBands: false, nightMode: false }
        },
        grand_max: {
            label: 'Grand Marble Sanctum',
            values: { colorway: 'marble_sanctum', accentColor: '', baseHeight: 1.85, fluteStyle: 'fluted_drum', hasCornerBraziers: true, hasBronzeBands: true, nightMode: false }
        },
        night_or_state: {
            label: 'Lit Obsidian Crypt',
            values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', baseHeight: 1.55, fluteStyle: 'octagonal_stepped', hasCornerBraziers: true, hasBronzeBands: true, nightMode: true }
        },
        alt_silhouette: {
            label: 'Mossy Octagonal Ruin',
            values: { colorway: 'mossy_ruin', accentColor: '#3FB950', baseHeight: 1.35, fluteStyle: 'octagonal_stepped', hasCornerBraziers: false, hasBronzeBands: true, nightMode: false }
        }
    },
    relatedAssets: [
        'modular_ancient_pillar_shaft',
        'modular_ancient_pillar_capital',
        'modular_ancient_temple_lintel',
        'modular_ancient_flagstone_floor'
    ],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeBeveledExtrude, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['temple_sandstone', 'obsidian_crypt', 'marble_sanctum', 'mossy_ruin'], 'temple_sandstone');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const baseHeight = clamp(options.baseHeight, 1.15, 1.85, 1.45);
    const fluteStyle = pick(options.fluteStyle, ['fluted_drum', 'octagonal_stepped', 'smooth_monolith'], 'fluted_drum');
    const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
    const hasBronzeBands = options.hasBronzeBands !== undefined ? Boolean(options.hasBronzeBands) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, baseHeight, fluteStyle, hasCornerBraziers, hasBronzeBands, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'modular_2m_kit',
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        temple_sandstone: { stone: '#C9AE84', trim: '#9B8059', dark: '#6E5B42', bronze: '#C79246', glow: '#FF9E2C', motifBg: '#8A704D' },
        obsidian_crypt: { stone: '#575E6B', trim: '#3D434F', dark: '#282D36', bronze: '#B58B4A', glow: '#00E5FF', motifBg: '#323844' },
        marble_sanctum: { stone: '#DED8CE', trim: '#B9B0A2', dark: '#7D766B', bronze: '#D4A24C', glow: '#FFB84D', motifBg: '#A69D8E' },
        mossy_ruin: { stone: '#68766A', trim: '#4B594D', dark: '#364038', bronze: '#9E854E', glow: '#3FB950', motifBg: '#425045' }
    };
    const pal = PALETTES[colorway] || PALETTES.temple_sandstone;
    const glowHex = resolveHex(accentColor, pal.glow);

    const slabH = 0.18;
    const tierH = 0.12;
    const footH = 0.085;
    const plinthH = 0.42 + (baseHeight - 1.15) * 0.28;
    const capH = 0.105;
    const torusH = 0.24;
    const tierTopY = slabH + tierH - 0.015;
    const footTopY = tierTopY + footH - 0.015;
    const plinthTopY = footTopY + plinthH - 0.015;
    const capTopY = plinthTopY + capH - 0.015;
    const torusTopY = capTopY + torusH - 0.015;
    const shaftH = Math.max(0.26, baseHeight - torusTopY + 0.018);
    const shaftTopY = torusTopY - 0.018 + shaftH;

    const L = strictLayout({
        gridW: 2.0,
        slabH,
        slabD: 1.60,
        tierW: 1.54,
        tierH,
        tierD: 1.36,
        tierTopY,
        footW: 1.26,
        footH,
        footTopY,
        plinthW: 1.12,
        plinthH,
        plinthTopY,
        capW: 1.24,
        capH,
        capTopY,
        torusH,
        torusTopY,
        rShaft: 0.40,
        shaftH,
        shaftTopY,
        totalH: shaftTopY + 0.055,
        smooth: roleProfile.smoothness || 2.5
    });

    const matStone = makeMat('mat_pillar_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02,
        weathering: 'subtle', aoYRange: [0, L.totalH]
    });
    const matTrim = makeMat('mat_pillar_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.82, metalness: 0.04,
        weathering: 'subtle', aoYRange: [0, L.totalH]
    });
    const matDark = makeMat('mat_pillar_dark', 'stone_mineral', {
        color: pal.dark, roughness: 0.86, metalness: 0.03,
        aoYRange: [0, L.totalH]
    });
    const matBronze = makeMat('mat_pillar_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matEmissive = makeMat('mat_pillar_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const glyphDecalMat = makeCanvasDecal('mat_pillar_glyph_decal', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'arid_hieroglyph', {
            bgColor: pal.motifBg,
            primaryColor: pal.stone,
            accentColor: pal.bronze,
            transparentBg: true
        });
    }, { size: 256, roughness: 0.84, metalness: 0.08, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.temple_sandstone;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_stone) matByName.mat_pillar_stone.color.set(p.stone);
        if (matByName.mat_pillar_trim) matByName.mat_pillar_trim.color.set(p.trim);
        if (matByName.mat_pillar_dark) matByName.mat_pillar_dark.color.set(p.dark);
        if (matByName.mat_pillar_bronze) matByName.mat_pillar_bronze.color.set(p.bronze);
        if (matByName.mat_pillar_emissive) {
            matByName.mat_pillar_emissive.color.set(g);
            setDayEmissive(matByName.mat_pillar_emissive, g, 0.32);
            setNightEmissive(matByName.mat_pillar_emissive, g, 1.6);
        }
    });

    // 1. Primary 2.000m Grid-Locked Stylobate Slab (Flat X Mating Ends)
    const slabGeo = makeRoundedBox(L.gridW, L.slabH, L.slabD, 0.014, { segments: 2, smoothness: L.smooth, flatAxes: ['x'] });
    const slabMesh = markNamedPart(makeMesh('stylobate_slab', slabGeo, matStone));
    slabMesh.position.set(0, L.slabH * 0.5, 0);
    animGroup.add(slabMesh);
    slabGeo.dispose();

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.984, 0.18, 0.095, 0.014, 2, L.smooth));
    for (const [sgn, tag] of [[1, 'f'], [-1, 'b']]) {
        const curb = markNamedPart(makeMesh(`stylobate_curb_${tag}`, curbGeo, matTrim));
        curb.position.set(0, 0.11, sgn * (L.slabD * 0.5 + 0.018));
        animGroup.add(curb);
    }
    curbGeo.dispose();

    const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.028, 0.34, 0.008, 1, L.smooth));
    const flagSpots = [
        [-0.87, 0.42], [0.87, 0.42],
        [-0.87, -0.42], [0.87, -0.42]
    ];
    for (let i = 0; i < flagSpots.length; i++) {
        const flag = makeMesh(`flagstone_block_${i + 1}`, flagGeo, i % 2 === 0 ? matTrim : matDark);
        flag.position.set(flagSpots[i][0], L.slabH + 0.004, flagSpots[i][1]);
        animGroup.add(flag);
    }
    flagGeo.dispose();

    const tierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tierW, L.tierH, L.tierD, 0.018, 2, L.smooth));
    const tierMesh = markNamedPart(makeMesh('stylobate_step_tier', tierGeo, matTrim));
    tierMesh.position.set(0, L.slabH + L.tierH * 0.5 - 0.015, 0);
    animGroup.add(tierMesh);
    tierGeo.dispose();

    // 2. Stepped Plinth Podium + 4-Face Recessed Relief Panels + Corner Spurs
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footW, 0.016, 2, L.smooth));
    const footMesh = markNamedPart(makeMesh('plinth_base_molding', footGeo, matDark));
    footMesh.position.set(0, L.tierTopY + L.footH * 0.5 - 0.015, 0);
    animGroup.add(footMesh);
    footGeo.dispose();

    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.016, 2, L.smooth);
    const plinthMesh = markNamedPart(makeMesh('plinth_core', plinthGeo, matStone));
    const plinthCenterY = L.footTopY + L.plinthH * 0.5 - 0.015;
    plinthMesh.position.set(0, plinthCenterY, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const reliefW = L.plinthW * 0.68;
    const reliefH = L.plinthH * 0.68;
    const reliefD = 0.058;
    const reliefRecess = 0.030;
    const reliefOffset = L.plinthW * 0.5 + 0.016;

    const reliefFrontGeo = makeRecessedPanel(reliefW, reliefH, reliefD, 0.068, reliefRecess, 0.010, { upAxis: '+z' });
    const reliefFront = markNamedPart(makeMesh('plinth_relief_f', reliefFrontGeo, matTrim));
    reliefFront.position.set(0, plinthCenterY, reliefOffset);
    animGroup.add(reliefFront);
    reliefFrontGeo.dispose();

    const reliefBackGeo = makeRecessedPanel(reliefW, reliefH, reliefD, 0.068, reliefRecess, 0.010, { upAxis: '-z' });
    const reliefBack = markNamedPart(makeMesh('plinth_relief_b', reliefBackGeo, matTrim));
    reliefBack.position.set(0, plinthCenterY, -reliefOffset);
    animGroup.add(reliefBack);
    reliefBackGeo.dispose();

    const reliefLeftGeo = makeRecessedPanel(reliefD, reliefH, reliefW, 0.068, reliefRecess, 0.010, { upAxis: '+x' });
    const reliefLeft = markNamedPart(makeMesh('plinth_relief_l', reliefLeftGeo, matTrim));
    reliefLeft.position.set(reliefOffset, plinthCenterY, 0);
    animGroup.add(reliefLeft);
    reliefLeftGeo.dispose();

    const reliefRightGeo = makeRecessedPanel(reliefD, reliefH, reliefW, 0.068, reliefRecess, 0.010, { upAxis: '-x' });
    const reliefRight = markNamedPart(makeMesh('plinth_relief_r', reliefRightGeo, matTrim));
    reliefRight.position.set(-reliefOffset, plinthCenterY, 0);
    animGroup.add(reliefRight);
    reliefRightGeo.dispose();

    const decalSize = Math.min(reliefW, reliefH) - 0.16;
    if (decalSize > 0.12) {
        mountSurfaceDecal('plinth_glyph_f', reliefFront, glyphDecalMat, [decalSize, decalSize], {
            face: '+z', insideRecess: true, recessDepth: reliefRecess, surfaceOffset: 0.0045, shape: 'rect'
        });
        mountSurfaceDecal('plinth_glyph_b', reliefBack, glyphDecalMat, [decalSize, decalSize], {
            face: '-z', insideRecess: true, recessDepth: reliefRecess, surfaceOffset: 0.0045, shape: 'rect'
        });
    }

    const spurPts = [[-0.08, 0], [0.08, 0], [0.055, L.plinthH * 0.72], [-0.055, L.plinthH * 0.72]];
    const spurGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spurPts, 0.16, 0.012, { axis: 'z', cornerRadius: 0.012 }));
    for (const [sx, sz, tag] of [[1, 1, 'fl'], [-1, 1, 'fr'], [1, -1, 'bl'], [-1, -1, 'br']]) {
        const spur = makeMesh(`plinth_corner_spur_${tag}`, spurGeo, matDark);
        spur.position.set(sx * (L.plinthW * 0.5 - 0.01), L.footTopY - 0.015, sz * (L.plinthW * 0.5 - 0.01));
        spur.rotation.y = Math.atan2(sx, sz);
        animGroup.add(spur);
    }
    spurGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capW, 0.018, 2, L.smooth));
    const capMesh = markNamedPart(makeMesh('plinth_cap_slab', capGeo, matTrim));
    capMesh.position.set(0, L.plinthTopY + L.capH * 0.5 - 0.015, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    // 3. Classical Attic Torus-Scotia-Torus Molding + Emissive Rune Inlay Ring
    const rTorBase = L.rShaft * 1.38;
    const torusPairs = [
        [0, 0],
        [rTorBase * 0.96, 0],
        [rTorBase, 0.025],
        [rTorBase, 0.064],
        [rTorBase * 0.89, 0.092],
        [rTorBase * 0.79, 0.118],
        [rTorBase * 0.78, 0.148],
        [rTorBase * 0.90, 0.175],
        [rTorBase * 0.92, 0.206],
        [rTorBase * 0.82, 0.228],
        [L.rShaft * 1.04, L.torusH],
        [0, L.torusH]
    ];
    const torusGeo = makeLatheProfile(torusPairs, lodSeg(24, 14), null, 34);
    const torusMesh = markNamedPart(makeMesh('base_torus_mold', torusGeo, matStone));
    torusMesh.position.set(0, L.capTopY - 0.015, 0);
    animGroup.add(torusMesh);
    torusGeo.dispose();

    const runeRingGeo = new THREE.TorusGeometry(rTorBase * 0.805, 0.014, 8, lodSeg(24, 14));
    const runeRing = markNamedPart(makeMesh('rune_inlay_ring', runeRingGeo, matEmissive, false));
    runeRing.rotation.x = Math.PI * 0.5;
    runeRing.position.set(0, L.capTopY - 0.015 + 0.132, 0);
    animGroup.add(runeRing);
    runeRingGeo.dispose();

    // 4. Lower Column Drum + Structural Fluting / Facet Variants + Top Tenon Mortise
    const shaftSegs = fluteStyle === 'octagonal_stepped' ? 8 : lodSeg(24, 14);
    const shaftPairs = [
        [0, 0],
        [L.rShaft * 1.03, 0],
        [L.rShaft * 1.00, 0.04],
        [L.rShaft * 0.97, L.shaftH * 0.5],
        [L.rShaft * 0.94, L.shaftH - 0.03],
        [L.rShaft * 0.91, L.shaftH],
        [0, L.shaftH]
    ];
    let shaftGeo = makeLatheProfile(shaftPairs, shaftSegs, null, fluteStyle === 'octagonal_stepped' ? 20 : 38);
    if (fluteStyle === 'octagonal_stepped') {
        shaftGeo = bakeConvexEdgeHighlight(makeFaceted(shaftGeo));
    }
    const shaftMesh = markNamedPart(makeMesh('pillar_shaft_core', shaftGeo, matStone));
    shaftMesh.position.set(0, L.torusTopY - 0.018, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    if (fluteStyle === 'fluted_drum') {
        const fluteCount = 12;
        const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, L.shaftH - 0.05, 0.046, 0.014, 1, L.smooth));
        for (let i = 0; i < fluteCount; i++) {
            const ang = (i / fluteCount) * Math.PI * 2;
            const rib = makeMesh(`pillar_flute_${i + 1}`, fluteGeo, matTrim);
            const rFlute = L.rShaft * 0.96;
            rib.position.set(Math.sin(ang) * rFlute, L.torusTopY - 0.018 + L.shaftH * 0.5, Math.cos(ang) * rFlute);
            rib.rotation.y = ang;
            animGroup.add(rib);
        }
        fluteGeo.dispose();
    } else if (fluteStyle === 'octagonal_stepped') {
        const facetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, L.shaftH - 0.06, 0.052, 0.010, 1, 2.8));
        for (let i = 0; i < 8; i++) {
            const ang = ((i + 0.5) / 8) * Math.PI * 2;
            const pil = makeMesh(`pillar_facet_rib_${i + 1}`, facetGeo, matDark);
            const rFacet = L.rShaft * 0.93;
            pil.position.set(Math.sin(ang) * rFacet, L.torusTopY - 0.018 + L.shaftH * 0.5, Math.cos(ang) * rFacet);
            pil.rotation.y = ang;
            animGroup.add(pil);
        }
        facetGeo.dispose();
    }

    const dowelRingGeo = new THREE.TorusGeometry(L.rShaft * 0.62, 0.028, 8, lodSeg(20, 12));
    const dowelRing = markNamedPart(makeMesh('shaft_top_dowel_ring', dowelRingGeo, matTrim));
    dowelRing.rotation.x = Math.PI * 0.5;
    dowelRing.position.set(0, L.shaftTopY + 0.008, 0);
    animGroup.add(dowelRing);
    dowelRingGeo.dispose();

    const tenonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.068, 0.18, 0.012, 1, L.smooth));
    const tenonMesh = markNamedPart(makeMesh('shaft_top_tenon_boss', tenonGeo, matDark));
    tenonMesh.position.set(0, L.shaftTopY + 0.022, 0);
    animGroup.add(tenonMesh);
    tenonGeo.dispose();

    // 5. Optional Riveted Bronze Reinforcement Bands & Corner Clamps
    if (hasBronzeBands) {
        const bandH = 0.055;
        const rBandBot = L.rShaft * 1.045;
        const rBandTop = L.rShaft * 0.985;
        const botBandGeo = makeLatheProfile([
            [0, 0], [rBandBot, 0], [rBandBot + 0.014, 0.012], [rBandBot + 0.014, bandH - 0.012], [rBandBot, bandH], [0, bandH]
        ], lodSeg(24, 14), null, 28);
        const botBand = markNamedPart(makeMesh('bronze_collar_bot', botBandGeo, matBronze));
        botBand.position.set(0, L.torusTopY + 0.025, 0);
        animGroup.add(botBand);
        botBandGeo.dispose();

        const topBandGeo = makeLatheProfile([
            [0, 0], [rBandTop, 0], [rBandTop + 0.014, 0.012], [rBandTop + 0.014, bandH - 0.012], [rBandTop, bandH], [0, bandH]
        ], lodSeg(24, 14), null, 28);
        const topBand = markNamedPart(makeMesh('bronze_collar_top', topBandGeo, matBronze));
        topBand.position.set(0, L.shaftTopY - bandH - 0.032, 0);
        animGroup.add(topBand);
        topBandGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.018, 8, 6);
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            const rv = makeMesh(`bronze_rivet_${i + 1}`, rivetGeo, matBronze);
            rv.position.set(Math.sin(ang) * (rBandBot + 0.014), L.torusTopY + 0.025 + bandH * 0.5, Math.cos(ang) * (rBandBot + 0.014));
            animGroup.add(rv);
        }
        rivetGeo.dispose();

        const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.08, 0.14, 0.012, 1, L.smooth));
        for (const [sx, sz, tag] of [[1, 1, 'fl'], [-1, 1, 'fr'], [1, -1, 'bl'], [-1, -1, 'br']]) {
            const cl = makeMesh(`plinth_bronze_clamp_${tag}`, clampGeo, matBronze);
            cl.position.set(sx * (L.capW * 0.5 - 0.035), L.plinthTopY + L.capH * 0.5 - 0.015, sz * (L.capW * 0.5 - 0.035));
            animGroup.add(cl);
        }
        clampGeo.dispose();
    }

    // 6. Optional Corner Temple Braziers (Strictly Inboard of |x| <= 0.992m)
    if (hasCornerBraziers) {
        const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.24, 0.22, 0.016, 1, L.smooth));
        const bowlPairs = [
            [0, 0], [0.065, 0], [0.075, 0.028], [0.125, 0.088],
            [0.132, 0.115], [0.105, 0.122], [0.082, 0.065], [0, 0.055]
        ];
        const bowlGeo = makeLatheProfile(bowlPairs, lodSeg(14, 10), null, 28);
        const emberGeo = makeFaceted(new THREE.OctahedronGeometry(0.068, 0));

        const brazierCorners = [
            [0.75, 0.56, 'fl'], [-0.75, 0.56, 'fr'],
            [0.75, -0.56, 'bl'], [-0.75, -0.56, 'br']
        ];
        for (const [bx, bz, tag] of brazierCorners) {
            const ped = markNamedPart(makeMesh(`brazier_pedestal_${tag}`, pedGeo, matDark));
            ped.position.set(bx, L.slabH + 0.105, bz);
            animGroup.add(ped);

            const bowl = makeMesh(`brazier_bowl_${tag}`, bowlGeo, matBronze);
            bowl.position.set(bx, L.slabH + 0.21, bz);
            animGroup.add(bowl);

            const ember = makeMesh(`brazier_ember_${tag}`, emberGeo, matEmissive, false);
            ember.position.set(bx, L.slabH + 0.305, bz);
            ember.scale.set(1.0, 0.72, 1.0);
            animGroup.add(ember);
        }
        pedGeo.dispose();
        bowlGeo.dispose();
        emberGeo.dispose();
    }

    // 7. Standard Modular 2m Snap Sockets + Top Stack Socket + Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', animGroup, [0, L.shaftTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addCollider({
        name: 'col_stylobate_base',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.slabH + L.tierH) * 0.5, 0],
        halfExtents: [L.gridW * 0.5, (L.slabH + L.tierH) * 0.5, L.slabD * 0.5 + 0.04],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_pillar_pedestal',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.tierTopY + (L.shaftTopY - L.tierTopY) * 0.5, 0],
        halfExtents: [L.capW * 0.5, (L.shaftTopY - L.tierTopY) * 0.5, L.capW * 0.5],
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