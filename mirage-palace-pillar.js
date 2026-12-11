// Asset: mirage_palace_pillar | Pack: arabian_bazaar | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi
// Primary: stepped plinth + fluted entasis shaft + muqarnas capital + crescent mirage finial

export const meta = {
    id: 'mirage_palace_pillar',
    name: 'Mirage Palace Pillar',
    pack: 'arabian_bazaar',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['architectural_column', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['pillar', 'palace', 'mirage', 'arabian', 'desert', 'architecture', 'vinyl_chibi'],
    region: ['MENA'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'oasis_gold', options: ['oasis_gold', 'lapis_royal', 'sunset_sand'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 4.4, min: 3.4, max: 5.4, step: 0.2 },
        hasSconcesAndDrape: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oasis Gold Pillar', values: { colorway: 'oasis_gold', accentColor: '', pillarHeight: 4.4, hasSconcesAndDrape: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Courtyard Column', values: { colorway: 'sunset_sand', accentColor: '', pillarHeight: 3.4, hasSconcesAndDrape: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Palace Colonnade', values: { colorway: 'lapis_royal', accentColor: '', pillarHeight: 5.4, hasSconcesAndDrape: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Mirage Lantern Glow', values: { colorway: 'lapis_royal', accentColor: '#00E5FF', pillarHeight: 4.6, hasSconcesAndDrape: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sunlit Ruin Monolith', values: { colorway: 'sunset_sand', accentColor: '#FF9E2C', pillarHeight: 4.2, hasSconcesAndDrape: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mirage_palace_archway', 'desert_bazaar_awning', 'arabian_courtyard_fountain', 'gilded_palace_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['oasis_gold', 'lapis_royal', 'sunset_sand'], 'oasis_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 3.4, 5.4, 4.4);
    const hasSconcesAndDrape = options.hasSconcesAndDrape !== undefined ? Boolean(options.hasSconcesAndDrape) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, hasSconcesAndDrape, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        oasis_gold: { stone: '#E5CA9B', plinth: '#BA9666', tile: '#1F8C8C', brass: '#D9A84E', cloth: '#C83B4C', clay: '#C86D44', glow: '#00E5FF' },
        lapis_royal: { stone: '#EAE0CE', plinth: '#AE9C84', tile: '#2458AD', brass: '#E2B456', cloth: '#2B4E8F', clay: '#B66342', glow: '#00E5FF' },
        sunset_sand: { stone: '#DCAB78', plinth: '#A6754B', tile: '#B54A38', brass: '#D49A42', cloth: '#8F3246', clay: '#BF5E38', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.oasis_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseStackH = (0.24 + 0.22 + 0.50 + 0.26) * S;
    const capStackH = (0.58 + 0.20 + 0.18) * S;
    const shaftH = Math.max(1.4 * S, pillarHeight * S - baseStackH - capStackH);

    const L = strictLayout({
        S,
        plinth1W: 2.08 * S, plinth1H: 0.24 * S, plinth1D: 2.08 * S,
        plinth2W: 1.56 * S, plinth2H: 0.22 * S, plinth2D: 1.56 * S,
        dadoW: 1.06 * S, dadoH: 0.50 * S, dadoD: 1.06 * S,
        baseMoldingH: 0.26 * S,
        shaftH,
        rShaftBot: 0.42 * S,
        rShaftMid: 0.39 * S,
        rShaftTop: 0.35 * S,
        capBellH: 0.58 * S,
        rCapTop: 0.62 * S,
        abacusFriezeW: 1.24 * S, abacusFriezeH: 0.20 * S,
        abacusCorniceW: 1.44 * S, abacusCorniceH: 0.18 * S,
        crownH: 0.56 * S,
        plinth1TopY: 0.24 * S,
        plinth2TopY: 0.44 * S,
        dadoTopY: 0.92 * S,
        shaftBotY: 1.16 * S,
        shaftTopY: 1.16 * S + shaftH,
        capTopY: 1.16 * S + shaftH + 0.58 * S,
        abacusTopY: 1.16 * S + shaftH + 0.58 * S + 0.20 * S + 0.16 * S
    });

    const matStone = makeMat('mat_pillar_sandstone', 'stone_mineral', {
        color: pal.stone, roughness: roleProfile.roughnessLadder.primary, metalness: 0.02
    });
    const matPlinth = makeMat('mat_pillar_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.90, metalness: 0.02
    });
    const matTile = makeMat('mat_pillar_tile', 'secondary_trim', {
        color: pal.tile, roughness: 0.28, metalness: 0.08, clearcoat: 0.35
    });
    const matBrass = makeMat('mat_pillar_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_pillar_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matClay = makeMat('mat_pillar_clay', 'stone_mineral', {
        color: pal.clay, roughness: 0.62, metalness: 0.04
    });
    const matLeaf = makeMat('mat_pillar_oasis_leaf', 'primary_surface', {
        color: '#4E9A46', roughness: 0.74, metalness: 0.02
    });
    const matGlow = makeMat('mat_pillar_mirage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.oasis_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pillar_sandstone) matByName.mat_pillar_sandstone.color.set(p.stone);
        if (matByName.mat_pillar_plinth) matByName.mat_pillar_plinth.color.set(p.plinth);
        if (matByName.mat_pillar_tile) matByName.mat_pillar_tile.color.set(p.tile);
        if (matByName.mat_pillar_brass) matByName.mat_pillar_brass.color.set(p.brass);
        if (matByName.mat_pillar_cloth) matByName.mat_pillar_cloth.color.set(p.cloth);
        if (matByName.mat_pillar_clay) matByName.mat_pillar_clay.color.set(p.clay);
        if (matByName.mat_pillar_mirage_glow) {
            matByName.mat_pillar_mirage_glow.color.set(g);
            setDayEmissive(matByName.mat_pillar_mirage_glow, g, 0.24);
            setNightEmissive(matByName.mat_pillar_mirage_glow, g, 1.55);
        }
    });

    // 1. Stepped Plinth, Corner Bolsters & Carved Dado
    const plinth1 = markNamedPart(makeMesh('pillar_plinth_base', makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1D, 0.06 * S, 2, 2.4), matPlinth));
    plinth1.position.set(0, L.plinth1H * 0.5, 0);
    animGroup.add(plinth1);

    const plinth2 = markNamedPart(makeMesh('pillar_plinth_upper', makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2D, 0.05 * S, 2, 2.45), matStone));
    plinth2.position.set(0, L.plinth1TopY + L.plinth2H * 0.5 - 0.02 * S, 0);
    animGroup.add(plinth2);

    const frontStep = makeMesh('pillar_front_step', makeRoundedBox(0.92 * S, 0.14 * S, 0.34 * S, 0.03 * S, 2, 2.4), matStone);
    frontStep.position.set(0, L.plinth1TopY + 0.05 * S, L.plinth2D * 0.5 + 0.08 * S);
    animGroup.add(frontStep);

    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.24 * S, 0.04 * S, 2, 2.5, 0.88));
    const bolsterOff = L.plinth1W * 0.5 - 0.18 * S;
    for (const [bi, sx, sz] of [[0, -1, 1], [1, 1, 1], [2, -1, -1], [3, 1, -1]]) {
        const b = makeMesh(`plinth_bolster_${bi}`, bolsterGeo, matPlinth);
        b.position.set(sx * bolsterOff, L.plinth1TopY + 0.11 * S, sz * bolsterOff);
        animGroup.add(b);
    }
    bolsterGeo.dispose();

    const dadoBlock = markNamedPart(makeMesh('pillar_dado_pedestal', makeRoundedBox(L.dadoW, L.dadoH, L.dadoD, 0.05 * S, 2, 2.45, 0.94), matStone));
    dadoBlock.position.set(0, L.plinth2TopY + L.dadoH * 0.5 - 0.02 * S, 0);
    animGroup.add(dadoBlock);

    const motifMat = makeCanvasDecal('mat_pillar_sunburst_motif', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.tile, primaryColor: pal.brass, accentColor: pal.stone });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.18 });
    mountSurfaceDecal('dado_motif_front', dadoBlock, motifMat, [0.38 * S, 0.38 * S], { face: '+z', surfaceOffset: 0.005 * S, parent: animGroup });
    mountSurfaceDecal('dado_motif_back', dadoBlock, motifMat, [0.38 * S, 0.38 * S], { face: '-z', surfaceOffset: 0.005 * S, parent: animGroup });

    // 2. Turned Base Molding & Fluted Entasis Shaft
    const baseMoldingGeo = makeLatheProfile([
        [0, 0], [0.54 * S, 0], [0.54 * S, 0.06 * S], [0.47 * S, 0.12 * S],
        [0.50 * S, 0.18 * S], [0.44 * S, 0.24 * S], [0.43 * S, L.baseMoldingH], [0, L.baseMoldingH]
    ], 16);
    const baseMolding = markNamedPart(makeMesh('pillar_base_molding', baseMoldingGeo, matPlinth));
    baseMolding.position.set(0, L.dadoTopY - 0.02 * S, 0);
    animGroup.add(baseMolding);

    const baseRingGeo = makeLatheProfile([
        [0, 0], [0.465 * S, 0], [0.485 * S, 0.03 * S], [0.465 * S, 0.06 * S], [0, 0.06 * S]
    ], 16);
    const baseRing = makeMesh('pillar_base_brass_ring', baseRingGeo, matBrass);
    baseRing.position.set(0, L.shaftBotY - 0.02 * S, 0);
    animGroup.add(baseRing);

    const shaftGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftBot, 0],
        [L.rShaftBot * 0.99, L.shaftH * 0.22],
        [L.rShaftMid, L.shaftH * 0.50],
        [L.rShaftTop * 1.03, L.shaftH * 0.80],
        [L.rShaftTop, L.shaftH],
        [0, L.shaftH]
    ], 16);
    const shaftMesh = markNamedPart(makeMesh('pillar_shaft', shaftGeo, matStone));
    shaftMesh.position.set(0, L.shaftBotY, 0);
    animGroup.add(shaftMesh);

    const fluteLen = L.shaftH - 0.14 * S;
    const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, fluteLen, 0.075 * S, 0.02 * S, 1, 2.5, 0.88));
    const fluteSlope = Math.atan2(L.rShaftBot - L.rShaftTop, L.shaftH);
    const rFluteMid = (L.rShaftBot + L.rShaftTop) * 0.5;
    for (let fi = 0; fi < 8; fi++) {
        const ang = (fi / 8) * Math.PI * 2 + Math.PI / 8;
        const flute = makeMesh(`pillar_flute_${fi}`, fluteGeo, matStone);
        flute.position.set(Math.sin(ang) * rFluteMid, L.shaftBotY + L.shaftH * 0.5, Math.cos(ang) * rFluteMid);
        flute.rotation.y = ang;
        flute.rotateX(-fluteSlope);
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const midBandY = L.shaftBotY + L.shaftH * 0.48;
    const midCollarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.15 * S], [L.rShaftMid + 0.045 * S, -0.15 * S],
        [L.rShaftMid + 0.062 * S, -0.09 * S], [L.rShaftMid + 0.062 * S, 0.09 * S],
        [L.rShaftMid + 0.045 * S, 0.15 * S], [0, 0.15 * S]
    ], 8)));
    const midCollar = markNamedPart(makeMesh('pillar_mid_mosaic_collar', midCollarGeo, matTile));
    midCollar.position.set(0, midBandY, 0);
    animGroup.add(midCollar);

    const astragalGeo = makeLatheProfile([
        [0, -0.03 * S], [L.rShaftMid + 0.066 * S, -0.03 * S],
        [L.rShaftMid + 0.082 * S, 0], [L.rShaftMid + 0.066 * S, 0.03 * S], [0, 0.03 * S]
    ], 16);
    for (const [ri, dy] of [[0, -0.16 * S], [1, 0.16 * S]]) {
        const ring = makeMesh(`pillar_mid_brass_ring_${ri}`, astragalGeo, matBrass);
        ring.position.set(0, midBandY + dy, 0);
        animGroup.add(ring);
    }
    astragalGeo.dispose();

    // 3. Muqarnas Capital, Tiered Abacus & Mirage Crescent Finial
    const neckRingGeo = makeLatheProfile([
        [0, 0], [L.rShaftTop + 0.045 * S, 0], [L.rShaftTop + 0.068 * S, 0.04 * S],
        [L.rShaftTop + 0.045 * S, 0.08 * S], [0, 0.08 * S]
    ], 16);
    const neckRing = makeMesh('pillar_neck_brass_ring', neckRingGeo, matBrass);
    neckRing.position.set(0, L.shaftTopY - 0.04 * S, 0);
    animGroup.add(neckRing);

    const capBellGeo = makeLatheProfile([
        [0, 0],
        [L.rShaftTop * 1.02, 0],
        [L.rShaftTop * 1.18, L.capBellH * 0.30],
        [L.rCapTop * 0.84, L.capBellH * 0.64],
        [L.rCapTop, L.capBellH * 0.90],
        [L.rCapTop * 0.96, L.capBellH],
        [0, L.capBellH]
    ], 16);
    const capBell = markNamedPart(makeMesh('pillar_muqarnas_capital', capBellGeo, matStone));
    capBell.position.set(0, L.shaftTopY - 0.02 * S, 0);
    animGroup.add(capBell);

    const petalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.capBellH * 0.72, 0.14 * S, 0.03 * S, 2, 2.4, 1.32));
    for (let pi = 0; pi < 8; pi++) {
        const ang = (pi / 8) * Math.PI * 2;
        const rPetal = (L.rShaftTop + L.rCapTop) * 0.46;
        const petal = makeMesh(`muqarnas_petal_${pi}`, petalGeo, pi % 2 === 0 ? matTile : matStone);
        petal.position.set(Math.sin(ang) * rPetal, L.shaftTopY + L.capBellH * 0.48, Math.cos(ang) * rPetal);
        petal.rotation.y = ang;
        petal.rotateX(0.32);
        animGroup.add(petal);
    }
    petalGeo.dispose();

    const abacusFrieze = markNamedPart(makeMesh('pillar_abacus_frieze', makeRoundedBox(L.abacusFriezeW, L.abacusFriezeH, L.abacusFriezeW, 0.04 * S, 2, 2.45), matTile));
    abacusFrieze.position.set(0, L.capTopY + L.abacusFriezeH * 0.5 - 0.02 * S, 0);
    animGroup.add(abacusFrieze);

    const abacusCornice = markNamedPart(makeMesh('pillar_abacus_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.abacusCorniceW, L.abacusCorniceH, L.abacusCorniceW, 0.04 * S, 2, 2.4, 1.04)), matStone));
    abacusCornice.position.set(0, L.capTopY + L.abacusFriezeH + L.abacusCorniceH * 0.5 - 0.04 * S, 0);
    animGroup.add(abacusCornice);

    const finialGeo = makeLatheProfile([
        [0, 0], [0.09 * S, 0], [0.11 * S, 0.07 * S], [0.075 * S, 0.16 * S], [0.025 * S, 0.24 * S], [0, 0.28 * S]
    ], 12);
    const finOff = L.abacusCorniceW * 0.5 - 0.18 * S;
    for (const [ci, sx, sz] of [[0, -1, 1], [1, 1, 1], [2, -1, -1], [3, 1, -1]]) {
        const fin = makeMesh(`abacus_corner_finial_${ci}`, finialGeo, matBrass);
        fin.position.set(sx * finOff, L.abacusTopY - 0.02 * S, sz * finOff);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    const crownDomeGeo = makeLatheProfile([
        [0, 0], [0.42 * S, 0], [0.44 * S, 0.08 * S], [0.34 * S, 0.22 * S], [0.16 * S, 0.34 * S], [0, 0.38 * S]
    ], 16);
    const crownDome = markNamedPart(makeMesh('pillar_crown_dome', crownDomeGeo, matTile));
    crownDome.position.set(0, L.abacusTopY - 0.02 * S, 0);
    animGroup.add(crownDome);

    const crescentPts = [];
    for (let k = 0; k <= 10; k++) {
        const t = -0.76 + (k / 10) * 1.52;
        const a = t * Math.PI * 0.85;
        crescentPts.push([Math.sin(a) * 0.22 * S, 0.22 * S - Math.cos(a) * 0.22 * S, 0]);
    }
    const crescentRadii = crescentPts.map((_, idx) => {
        const u = Math.abs(idx / 10 - 0.5) * 2;
        return (0.042 - u * 0.028) * S;
    });
    const crescentMesh = markNamedPart(makeMesh('pillar_crown_crescent', makeTaperedTube(crescentPts, crescentRadii, 14, 8), matBrass));
    crescentMesh.position.set(0, L.abacusTopY + 0.34 * S, 0);
    animGroup.add(crescentMesh);

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.09 * S, 0.11 * S], [0.065 * S, 0.20 * S], [0, 0.27 * S]
    ], 6)));
    const mirageGem = markNamedPart(makeMesh('pillar_mirage_gem', gemGeo, matGlow));
    mirageGem.position.set(0, L.abacusTopY + 0.42 * S, 0);
    animGroup.add(mirageGem);

    // 4. Optional Hero Asymmetric Brass Lantern, Silk Banner & Desert Amphora
    if (hasSconcesAndDrape) {
        const armY = L.shaftBotY + L.shaftH * 0.78;
        const rArmStart = L.rShaftTop + 0.01 * S;
        const armEndX = rArmStart + 0.52 * S;
        const scrollPts = [
            [rArmStart - 0.08 * S, armY - 0.06 * S, 0],
            [rArmStart + 0.16 * S, armY + 0.12 * S, 0],
            [rArmStart + 0.38 * S, armY + 0.15 * S, 0],
            [armEndX, armY + 0.04 * S, 0]
        ];
        const lanternArm = markNamedPart(makeMesh('pillar_lantern_bracket', makeTaperedTube(scrollPts, [0.042 * S, 0.036 * S, 0.032 * S, 0.026 * S], 12, 8), matBrass));
        animGroup.add(lanternArm);
        makeStrutBetween('lantern_bracket_strut', [rArmStart - 0.05 * S, armY - 0.26 * S, 0], [rArmStart + 0.32 * S, armY + 0.12 * S, 0], 0.022 * S, matBrass, { parent: animGroup, embed: 0.03 * S });

        const lanTopY = armY - 0.18 * S;
        makeStrutBetween('lantern_chain', [armEndX, armY + 0.04 * S, 0], [armEndX, lanTopY, 0], 0.016 * S, matBrass, { parent: animGroup, embed: 0.02 * S });

        const lanCapGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.14 * S, 0.06 * S], [0.07 * S, 0.14 * S], [0, 0.18 * S]
        ], 8);
        const lanCap = makeMesh('pillar_lantern_cap', lanCapGeo, matBrass);
        lanCap.position.set(armEndX, lanTopY - 0.16 * S, 0);
        animGroup.add(lanCap);

        const lanCoreH = 0.28 * S;
        const lanCoreGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.105 * S, 0], [0.125 * S, lanCoreH * 0.5], [0.105 * S, lanCoreH], [0, lanCoreH]
        ], 6));
        const lanCore = markNamedPart(makeMesh('pillar_lantern_core', lanCoreGeo, matGlow, false));
        lanCore.position.set(armEndX, lanTopY - 0.16 * S - lanCoreH, 0);
        animGroup.add(lanCore);

        const lanBaseGeo = makeLatheProfile([
            [0, -0.10 * S], [0.04 * S, -0.06 * S], [0.14 * S, 0], [0.15 * S, 0.04 * S], [0, 0.04 * S]
        ], 8);
        const lanBase = makeMesh('pillar_lantern_base', lanBaseGeo, matBrass);
        lanBase.position.set(armEndX, lanTopY - 0.16 * S - lanCoreH - 0.02 * S, 0);
        animGroup.add(lanBase);

        for (let ki = 0; ki < 4; ki++) {
            const ka = (ki / 4) * Math.PI * 2 + Math.PI / 4;
            const kx = armEndX + Math.cos(ka) * 0.135 * S;
            const kz = Math.sin(ka) * 0.135 * S;
            makeStrutBetween(`lantern_cage_${ki}`, [kx, lanTopY - 0.15 * S, kz], [kx, lanTopY - 0.16 * S - lanCoreH, kz], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });
        }

        // Right-side Asymmetric Royal Silk Banner
        const rodY = L.shaftBotY + L.shaftH * 0.68;
        const rodOuterX = -(L.rShaftMid + 0.64 * S);
        makeStrutBetween('banner_cross_rod', [-(L.rShaftMid - 0.08 * S), rodY, 0], [rodOuterX, rodY, 0], 0.026 * S, matBrass, { parent: animGroup, embed: 0.03 * S });
        const rodFinial = makeMesh('banner_rod_finial', makeSmoothBlob(0.055 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matBrass);
        rodFinial.position.set(rodOuterX - 0.02 * S, rodY, 0);
        animGroup.add(rodFinial);

        const bannerW = 0.44 * S;
        const bannerH = Math.min(1.22 * S, L.shaftH * 0.56);
        const bannerCenterX = -(L.rShaftMid + 0.34 * S);
        const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.024 * S, {
            segX: 8, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.80,
            curveZ: 0.045 * S, pleatAmp: 0.02 * S, pleatCount: 3, centered: false
        });
        const silkBanner = markNamedPart(makeMesh('pillar_silk_banner', bannerGeo, matCloth));
        silkBanner.position.set(bannerCenterX, rodY - 0.01 * S, 0);
        animGroup.add(silkBanner);

        const hemBar = makeMesh('banner_hem_bar', makeRoundedBox(bannerW * 0.84, 0.048 * S, 0.055 * S, 0.015 * S, 1, 2.5), matBrass);
        hemBar.position.set(bannerCenterX, rodY - bannerH - 0.01 * S, 0.04 * S);
        animGroup.add(hemBar);

        // Plinth-Clamped Desert Amphora & Oasis Fronds
        const ampX = -(L.plinth2W * 0.5 + 0.02 * S);
        const ampZ = L.plinth2D * 0.5 - 0.14 * S;
        const amphoraGeo = makeLatheProfile([
            [0, 0], [0.12 * S, 0], [0.21 * S, 0.16 * S], [0.22 * S, 0.30 * S],
            [0.11 * S, 0.44 * S], [0.10 * S, 0.52 * S], [0.14 * S, 0.57 * S],
            [0.11 * S, 0.59 * S], [0, 0.59 * S]
        ], 14);
        const amphora = markNamedPart(makeMesh('plinth_desert_amphora', amphoraGeo, matClay));
        amphora.position.set(ampX, L.plinth1TopY - 0.02 * S, ampZ);
        animGroup.add(amphora);

        for (const sgn of [-1, 1]) {
            const hPts = [
                [ampX + sgn * 0.10 * S, L.plinth1TopY + 0.46 * S, ampZ],
                [ampX + sgn * 0.24 * S, L.plinth1TopY + 0.42 * S, ampZ],
                [ampX + sgn * 0.18 * S, L.plinth1TopY + 0.26 * S, ampZ]
            ];
            const handle = makeMesh(`amphora_handle_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(hPts, 0.022 * S, 8, 6), matClay);
            animGroup.add(handle);
        }

        const frondGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.05 });
        for (const [oi, ox, oz] of [[0, L.plinth2W * 0.5 + 0.04 * S, L.plinth2D * 0.5 - 0.18 * S], [1, L.plinth2W * 0.5 - 0.14 * S, L.plinth2D * 0.5 + 0.04 * S]]) {
            const tuft = makeMesh(`plinth_oasis_tuft_${oi}`, frondGeo, matLeaf);
            tuft.position.set(ox, L.plinth1TopY + 0.07 * S, oz);
            animGroup.add(tuft);
        }
        frondGeo.dispose();
    }

    // 5. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinth1TopY, L.plinth1D * 0.5 + 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, L.abacusTopY + 0.36 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('wall_mount', animGroup, [0, L.shaftBotY + L.shaftH * 0.56, L.rShaftMid + 0.05 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider([plinth1, plinth2, dadoBlock], { name: 'col_pillar_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([shaftMesh, capBell, abacusCornice], { name: 'col_pillar_column', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}