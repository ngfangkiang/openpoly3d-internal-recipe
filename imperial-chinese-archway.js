// Asset: imperial_chinese_archway | Pack: ancient_china | OpenPoly3D V1.0 Recipe
// Traditional 4-pillar, 3-bay Chinese Paifang ceremonial archway with flared glazed roofs, dougong brackets, lanterns, and diorama plinth.

export const meta = {
    id: 'imperial_chinese_archway',
    name: 'Imperial Chinese Archway (Paifang)',
    pack: 'ancient_china',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['archway', 'paifang', 'gate', 'ancient_china', 'east_asian', 'building', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'imperial_vermilion', options: ['imperial_vermilion', 'jade_palace', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archSpan: { type: 'number', group: 'proportion', default: 6.4, min: 5.6, max: 7.4, step: 0.3 },
        roofTiers: { type: 'select', group: 'structure', default: 'grand_triple', options: ['classic_single', 'grand_triple'] },
        hasLanternsAndLions: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Vermilion Paifang', values: { colorway: 'imperial_vermilion', accentColor: '', archSpan: 6.4, roofTiers: 'grand_triple', hasLanternsAndLions: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Village Gate', values: { colorway: 'imperial_vermilion', accentColor: '', archSpan: 5.6, roofTiers: 'classic_single', hasLanternsAndLions: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Jade Palace Arch', values: { colorway: 'jade_palace', accentColor: '', archSpan: 7.4, roofTiers: 'grand_triple', hasLanternsAndLions: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Festival Night', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', archSpan: 6.7, roofTiers: 'grand_triple', hasLanternsAndLions: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Single-Tier Jade Arch', values: { colorway: 'jade_palace', accentColor: '#FFBE42', archSpan: 6.1, roofTiers: 'classic_single', hasLanternsAndLions: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['imperial_palace_pavilion', 'carved_stone_lion_pair', 'red_silk_palace_lantern', 'ancient_stone_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeFlaredRoof, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['imperial_vermilion', 'jade_palace', 'obsidian_gold'], 'imperial_vermilion');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archSpan = clamp(options.archSpan, 5.6, 7.4, 6.4);
    const roofTiers = pick(options.roofTiers, ['classic_single', 'grand_triple'], 'grand_triple');
    const hasLanternsAndLions = options.hasLanternsAndLions !== undefined ? Boolean(options.hasLanternsAndLions) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archSpan, roofTiers, hasLanternsAndLions, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        imperial_vermilion: {
            lacquer: '#B82E2E', roof: '#D89C28', stone: '#EAE4D8', stoneDark: '#B8B2A6',
            timber: '#4E2E1E', trim: '#2A6E6B', gold: '#D4A24C', foliage: '#2E6F40', glow: '#FF9E2C'
        },
        jade_palace: {
            lacquer: '#8E2D32', roof: '#2B7A5B', stone: '#E6E2D6', stoneDark: '#AEAAA0',
            timber: '#462E22', trim: '#2E5D85', gold: '#D4A24C', foliage: '#3B8C5A', glow: '#FFBE42'
        },
        obsidian_gold: {
            lacquer: '#303540', roof: '#364C68', stone: '#8E949E', stoneDark: '#5A606B',
            timber: '#23262E', trim: '#A82A34', gold: '#E0AD46', foliage: '#2D5E46', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.imperial_vermilion;
    const glowHex = resolveHex(accentColor, pal.glow);
    const isTriple = roofTiers === 'grand_triple';

    const spanW = archSpan * S;
    const xInner = spanW * 0.22;
    const xOuter = spanW * 0.46;
    const colOuterH = 3.15 * S;
    const colInnerH = (isTriple ? 4.55 : 3.65) * S;
    const plinthBaseH = 0.24 * S;
    const plinthUpperH = 0.20 * S;
    const plinthTopY = plinthBaseH + plinthUpperH - 0.02 * S;
    const roofSag = (roleProfile && roleProfile.roofSag ? roleProfile.roofSag : 0.14) * S;

    const L = strictLayout({
        S,
        spanW,
        xInner,
        xOuter,
        plinthBaseW: spanW + 2.1 * S,
        plinthBaseH,
        plinthBaseD: 2.85 * S,
        plinthUpperW: spanW + 1.56 * S,
        plinthUpperH,
        plinthUpperD: 2.28 * S,
        plinthTopY,
        colOuterH,
        colInnerH,
        rColInner: 0.20 * S,
        rColOuter: 0.17 * S,
        centerBayW: xInner * 2,
        sideBayW: xOuter - xInner,
        roofSag,
        mainRoofBaseY: plinthTopY + colOuterH + 0.56 * S,
        upperRoofBaseY: plinthTopY + colInnerH + 0.18 * S,
        sideRoofBaseY: plinthTopY + colOuterH - 0.04 * S
    });

    const matStone = makeMat('mat_arch_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matStoneDark = makeMat('mat_arch_stone_dark', 'stone_mineral', { color: pal.stoneDark, roughness: 0.90, metalness: 0.02 });
    const matLacquer = makeMat('mat_arch_lacquer', 'primary_surface', { color: pal.lacquer, roughness: 0.42, metalness: 0.06 });
    const matTimber = makeMat('mat_arch_timber', 'wood_natural', { color: pal.timber, roughness: 0.72, metalness: 0.03 });
    const matTrim = makeMat('mat_arch_trim', 'secondary_trim', { color: pal.trim, roughness: 0.56, metalness: 0.04 });
    const matRoof = makeMat('mat_arch_roof', 'primary_surface', { color: pal.roof, roughness: 0.34, metalness: 0.08, microKind: 'roof_tiles' });
    const matGold = makeMat('mat_arch_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matFoliage = makeMat('mat_arch_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.82, metalness: 0.02 });
    const matLantern = makeMat('mat_arch_lantern', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.imperial_vermilion;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arch_stone) matByName.mat_arch_stone.color.set(p.stone);
        if (matByName.mat_arch_stone_dark) matByName.mat_arch_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_arch_lacquer) matByName.mat_arch_lacquer.color.set(p.lacquer);
        if (matByName.mat_arch_timber) matByName.mat_arch_timber.color.set(p.timber);
        if (matByName.mat_arch_trim) matByName.mat_arch_trim.color.set(p.trim);
        if (matByName.mat_arch_roof) matByName.mat_arch_roof.color.set(p.roof);
        if (matByName.mat_arch_gold) matByName.mat_arch_gold.color.set(p.gold);
        if (matByName.mat_arch_foliage) matByName.mat_arch_foliage.color.set(p.foliage);
        if (matByName.mat_arch_lantern) {
            matByName.mat_arch_lantern.color.set(g);
            setDayEmissive(matByName.mat_arch_lantern, g, 0.24);
            setNightEmissive(matByName.mat_arch_lantern, g, 1.55);
        }
    });

    // 1. Stepped Ceremonial Marble Plinth & Approach Steps
    const plinthBase = markNamedPart(makeMesh(
        'arch_plinth_base',
        makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseD, 0.06 * S, 2, 2.45),
        matStoneDark
    ));
    plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);

    const plinthUpper = markNamedPart(makeMesh(
        'arch_plinth_upper',
        makeRoundedBox(L.plinthUpperW, L.plinthUpperH, L.plinthUpperD, 0.05 * S, 2, 2.45),
        matStone
    ));
    plinthUpper.position.set(0, L.plinthBaseH + L.plinthUpperH * 0.5 - 0.02 * S, 0);
    animGroup.add(plinthUpper);

    const stepLowerGeo = makeRoundedBox(L.centerBayW * 0.92, 0.16 * S, 0.44 * S, 0.03 * S, 1, 2.5);
    const stepUpperGeo = makeRoundedBox(L.centerBayW * 0.84, 0.16 * S, 0.34 * S, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'front' : 'back';
        const sLow = makeMesh(`arch_step_lower_${tag}`, stepLowerGeo, matStoneDark);
        sLow.position.set(0, 0.08 * S, sz * (L.plinthBaseD * 0.5 + 0.16 * S));
        const sUp = makeMesh(`arch_step_upper_${tag}`, stepUpperGeo, matStone);
        sUp.position.set(0, L.plinthBaseH + 0.06 * S, sz * (L.plinthUpperD * 0.5 + 0.12 * S));
        animGroup.add(sLow, sUp);
    }
    stepLowerGeo.dispose();
    stepUpperGeo.dispose();

    // 2. Four Vermilion Pillars with Carved Stone Drum Bases (Baogushi)
    const latheSeg = lodSeg(12, 8);
    const makeColumnGeo = (rCol, hCol) => makeLatheProfile([
        [0, 0],
        [rCol * 1.12, 0],
        [rCol * 1.12, 0.14 * S],
        [rCol * 1.02, 0.24 * S],
        [rCol * 0.98, hCol * 0.55],
        [rCol * 0.91, hCol],
        [0, hCol]
    ], latheSeg);

    const colInnerGeo = makeColumnGeo(L.rColInner, L.colInnerH);
    const colOuterGeo = makeColumnGeo(L.rColOuter, L.colOuterH);

    const drumGeo = makeLatheProfile([
        [0, -0.14 * S],
        [0.24 * S, -0.14 * S],
        [0.29 * S, -0.09 * S],
        [0.29 * S, 0.09 * S],
        [0.24 * S, 0.14 * S],
        [0, 0.14 * S]
    ], lodSeg(12, 8));
    drumGeo.rotateZ(-Math.PI * 0.5);

    const drumFootGeo = makeRoundedBox(0.36 * S, 0.28 * S, 0.88 * S, 0.04 * S, 1, 2.5);
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rColInner * 1.18, 0],
        [L.rColInner * 1.22, 0.06 * S],
        [L.rColInner * 1.14, 0.12 * S],
        [0, 0.12 * S]
    ], latheSeg);

    const pillarSpecs = [
        { id: 'inner_l', x: L.xInner, h: L.colInnerH, isInner: true },
        { id: 'inner_r', x: -L.xInner, h: L.colInnerH, isInner: true },
        { id: 'outer_l', x: L.xOuter, h: L.colOuterH, isInner: false },
        { id: 'outer_r', x: -L.xOuter, h: L.colOuterH, isInner: false }
    ];

    for (const p of pillarSpecs) {
        const col = markNamedPart(makeMesh(`arch_pillar_${p.id}`, p.isInner ? colInnerGeo : colOuterGeo, matLacquer));
        col.position.set(p.x, L.plinthTopY - 0.02 * S, 0);
        animGroup.add(col);

        const baseFoot = makeMesh(`arch_drum_foot_${p.id}`, drumFootGeo, matStone);
        baseFoot.position.set(p.x, L.plinthTopY + 0.12 * S, 0);
        animGroup.add(baseFoot);

        for (const sz of [-1, 1]) {
            const drum = makeMesh(`arch_baogushi_${p.id}_${sz > 0 ? 'f' : 'b'}`, drumGeo, matStone);
            drum.position.set(p.x, L.plinthTopY + 0.36 * S, sz * (p.isInner ? 0.34 * S : 0.30 * S));
            animGroup.add(drum);
        }

        const collar = makeMesh(`arch_collar_${p.id}`, collarGeo, matGold);
        collar.scale.set(p.isInner ? 1.0 : 0.86, 1.0, p.isInner ? 1.0 : 0.86);
        collar.position.set(p.x, L.plinthTopY + 0.24 * S, 0);
        animGroup.add(collar);
    }
    colInnerGeo.dispose();
    colOuterGeo.dispose();
    drumGeo.dispose();
    drumFootGeo.dispose();
    collarGeo.dispose();

    // 3. Crossbeams (Efang), Recessed Fretwork Lintels & Imperial Plaque (Bian'e)
    const centerBeamW = L.centerBayW + 0.12 * S;
    const centerLowY = L.plinthTopY + L.colOuterH * 0.82;
    const centerHighY = L.plinthTopY + L.colOuterH * 1.08;

    const cLowBeam = markNamedPart(makeMesh(
        'arch_center_lower_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(centerBeamW, 0.28 * S, 0.34 * S, 0.03 * S, 2, 2.5)),
        matTimber
    ));
    cLowBeam.position.set(0, centerLowY, 0);

    const cHighBeam = markNamedPart(makeMesh(
        'arch_center_upper_beam',
        bakeConvexEdgeHighlight(makeRoundedBox(centerBeamW + 0.08 * S, 0.26 * S, 0.36 * S, 0.03 * S, 2, 2.5)),
        matTimber
    ));
    cHighBeam.position.set(0, centerHighY, 0);

    const centerFriezeH = (centerHighY - centerLowY) - 0.22 * S;
    const cFrieze = markNamedPart(makeMesh(
        'arch_center_frieze',
        makeRecessedPanel(L.centerBayW - 0.36 * S, centerFriezeH, 0.28 * S, 0.08 * S, 0.08 * S, 0.02 * S),
        matTrim
    ));
    cFrieze.position.set(0, (centerLowY + centerHighY) * 0.5, 0);
    animGroup.add(cLowBeam, cHighBeam, cFrieze);

    // Imperial Plaque Frame (Front & Back Readable)
    const plaqueFrame = markNamedPart(makeMesh(
        'arch_imperial_plaque',
        bakeConvexEdgeHighlight(makeRoundedBox(1.48 * S, 0.78 * S, 0.42 * S, 0.04 * S, 2, 2.5)),
        matGold
    ));
    plaqueFrame.position.set(0, (centerLowY + centerHighY) * 0.5 + 0.02 * S, 0);
    animGroup.add(plaqueFrame);

    const matPlaqueDecal = makeCanvasDecal('mat_arch_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#201816';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 16;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = pal.lacquer;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(36, 36, w - 72, h - 72);
        // Draw twin auspicious medallions + central stylized imperial seal
        ctx2d.save();
        ctx2d.translate(w * 0.17, h * 0.5);
        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.arc(0, 0, h * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
        ctx2d.save();
        ctx2d.translate(w * 0.83, h * 0.5);
        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.arc(0, 0, h * 0.18, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.restore();
        ctx2d.fillStyle = pal.gold;
        ctx2d.font = 'bold 92px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('天 下 大 同', w * 0.5, h * 0.52, w * 0.56);
    }, {
        width: 512, height: 256, roughness: 0.34, metalness: 0.22,
        dayEmissive: pal.gold, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65
    });

    mountSurfaceDecal('arch_plaque_face_front', plaqueFrame, matPlaqueDecal, [1.34 * S, 0.64 * S], {
        face: '+z', surfaceOffset: 0.010 * S, parent: animGroup
    });
    mountSurfaceDecal('arch_plaque_face_back', plaqueFrame, matPlaqueDecal, [1.34 * S, 0.64 * S], {
        face: '-z', surfaceOffset: 0.010 * S, parent: animGroup
    });

    // Side Bay Beams & Recessed Fretwork
    const sideBeamW = L.sideBayW + 0.06 * S;
    const sideLowY = L.plinthTopY + L.colOuterH * 0.66;
    const sideHighY = L.plinthTopY + L.colOuterH * 0.90;
    const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideBeamW, 0.22 * S, 0.28 * S, 0.025 * S, 1, 2.5));
    const sideFriezeGeo = makeRecessedPanel(L.sideBayW - 0.32 * S, (sideHighY - sideLowY) - 0.18 * S, 0.22 * S, 0.06 * S, 0.06 * S, 0.016 * S);

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const midX = sx * (L.xInner + L.xOuter) * 0.5;
        const sLow = makeMesh(`arch_side_beam_low_${tag}`, sideBeamGeo, matTimber);
        sLow.position.set(midX, sideLowY, 0);
        const sHigh = makeMesh(`arch_side_beam_high_${tag}`, sideBeamGeo, matTimber);
        sHigh.position.set(midX, sideHighY, 0);
        const sFrieze = makeMesh(`arch_side_frieze_${tag}`, sideFriezeGeo, matTrim);
        sFrieze.position.set(midX, (sideLowY + sideHighY) * 0.5, 0);
        animGroup.add(sLow, sHigh, sFrieze);
    }
    sideBeamGeo.dispose();
    sideFriezeGeo.dispose();

    // 4. Chunky Dougong Bracket Sets Under All Eaves
    const dougongLowGeo = makeRoundedBox(0.24 * S, 0.14 * S, 0.44 * S, 0.02 * S, 1, 2.5);
    const dougongTopGeo = makeRoundedBox(0.32 * S, 0.12 * S, 0.58 * S, 0.02 * S, 1, 2.5);
    const dougongAnchors = [
        { id: 'c_l', x: L.xInner * 0.52, y: L.mainRoofBaseY - 0.16 * S },
        { id: 'c_m', x: 0, y: L.mainRoofBaseY - 0.16 * S },
        { id: 'c_r', x: -L.xInner * 0.52, y: L.mainRoofBaseY - 0.16 * S },
        { id: 's_l', x: (L.xInner + L.xOuter) * 0.5, y: L.sideRoofBaseY - 0.14 * S },
        { id: 's_r', x: -(L.xInner + L.xOuter) * 0.5, y: L.sideRoofBaseY - 0.14 * S }
    ];
    for (const dg of dougongAnchors) {
        const b1 = makeMesh(`arch_dougong_low_${dg.id}`, dougongLowGeo, matLacquer);
        b1.position.set(dg.x, dg.y, 0);
        const b2 = makeMesh(`arch_dougong_top_${dg.id}`, dougongTopGeo, matGold);
        b2.position.set(dg.x, dg.y + 0.11 * S, 0);
        animGroup.add(b1, b2);
    }
    dougongLowGeo.dispose();
    dougongTopGeo.dispose();

    // 5. Sweeping Glazed Tile Roofs (Side Bays + Central Main Roof + Optional Upper Crown Tier)
    const finialGeo = makeLatheProfile([
        [0, 0],
        [0.10 * S, 0],
        [0.13 * S, 0.12 * S],
        [0.07 * S, 0.24 * S],
        [0.14 * S, 0.36 * S],
        [0.05 * S, 0.46 * S],
        [0, 0.50 * S]
    ], lodSeg(10, 6));

    // Side Bay Flared Roofs
    const sideRoofW = L.sideBayW + 0.92 * S;
    const sideRoofD = 1.62 * S;
    const sidePitchH = 0.72 * S;
    const sideRoofGeo = makeFlaredRoof(sideRoofW, sidePitchH, sideRoofD, 0.12 * S, L.roofSag, { ridgeAxis: 'x' });
    const sideRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideRoofW - 0.14 * S, 0.16 * S, 0.18 * S, 0.03 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const midX = sx * (L.xInner + L.xOuter) * 0.5 + sx * 0.12 * S;
        const sRoof = markNamedPart(makeMesh(`arch_side_roof_${tag}`, sideRoofGeo, matRoof));
        sRoof.position.set(midX, L.sideRoofBaseY, 0);
        const sRidge = makeMesh(`arch_side_ridge_${tag}`, sideRidgeGeo, matGold);
        sRidge.position.set(midX, L.sideRoofBaseY + sidePitchH + 0.05 * S, 0);
        const sFinial = makeMesh(`arch_side_finial_${tag}`, finialGeo, matGold);
        sFinial.position.set(midX + sx * (sideRoofW * 0.44), L.sideRoofBaseY + sidePitchH + 0.08 * S, 0);
        animGroup.add(sRoof, sRidge, sFinial);
    }
    sideRoofGeo.dispose();
    sideRidgeGeo.dispose();

    // Central Main Flared Roof
    const mainRoofW = L.centerBayW + 1.32 * S;
    const mainRoofD = 2.08 * S;
    const mainPitchH = 0.94 * S;
    const mainRoof = markNamedPart(makeMesh(
        'arch_main_roof',
        makeFlaredRoof(mainRoofW, mainPitchH, mainRoofD, 0.14 * S, L.roofSag * 1.15, { ridgeAxis: 'x' }),
        matRoof
    ));
    mainRoof.position.set(0, L.mainRoofBaseY, 0);
    animGroup.add(mainRoof);

    const mainRidge = makeMesh(
        'arch_main_ridge',
        bakeConvexEdgeHighlight(makeRoundedBox(mainRoofW - 0.16 * S, 0.18 * S, 0.22 * S, 0.035 * S, 2, 2.5)),
        matGold
    );
    mainRidge.position.set(0, L.mainRoofBaseY + mainPitchH + 0.06 * S, 0);
    animGroup.add(mainRidge);

    for (const sx of [-1, 1]) {
        const fin = makeMesh(`arch_main_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matGold);
        fin.position.set(sx * (mainRoofW * 0.45), L.mainRoofBaseY + mainPitchH + 0.10 * S, 0);
        animGroup.add(fin);
    }

    let roofTopY = L.mainRoofBaseY + mainPitchH + 0.24 * S;

    // Optional Grand Triple-Tier Crown Pavilion Roof
    if (isTriple) {
        const atticW = L.centerBayW * 0.82;
        const atticH = 0.72 * S;
        const atticY = L.mainRoofBaseY + mainPitchH * 0.48;
        const atticFrieze = markNamedPart(makeMesh(
            'arch_attic_frieze',
            makeRecessedPanel(atticW, atticH, 0.56 * S, 0.08 * S, 0.08 * S, 0.02 * S),
            matTrim
        ));
        atticFrieze.position.set(0, atticY + atticH * 0.5, 0);
        animGroup.add(atticFrieze);

        const wadangMat = makeCanvasDecal('mat_arch_wadang_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
                bgColor: pal.lacquer, primaryColor: pal.gold, accentColor: pal.trim
            });
        }, { width: 512, height: 512, roughness: 0.36, metalness: 0.20, clipCircle: true });

        mountSurfaceDecal('arch_attic_medallion_front', atticFrieze, wadangMat, [0.46 * S, 0.46 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
        });
        mountSurfaceDecal('arch_attic_medallion_back', atticFrieze, wadangMat, [0.46 * S, 0.46 * S], {
            face: '-z', shape: 'circle', surfaceOffset: 0.012 * S, parent: animGroup
        });

        const upperRoofW = atticW + 1.18 * S;
        const upperRoofD = 1.68 * S;
        const upperPitchH = 0.82 * S;
        const upperBaseY = atticY + atticH - 0.04 * S;
        const upperRoof = markNamedPart(makeMesh(
            'arch_upper_crown_roof',
            makeFlaredRoof(upperRoofW, upperPitchH, upperRoofD, 0.13 * S, L.roofSag * 1.2, { ridgeAxis: 'x' }),
            matRoof
        ));
        upperRoof.position.set(0, upperBaseY, 0);
        animGroup.add(upperRoof);

        const upperRidge = makeMesh(
            'arch_upper_crown_ridge',
            bakeConvexEdgeHighlight(makeRoundedBox(upperRoofW - 0.18 * S, 0.16 * S, 0.20 * S, 0.03 * S, 2, 2.5)),
            matGold
        );
        upperRidge.position.set(0, upperBaseY + upperPitchH + 0.05 * S, 0);
        animGroup.add(upperRidge);

        for (const sx of [-1, 1]) {
            const uFin = makeMesh(`arch_upper_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matGold);
            uFin.position.set(sx * (upperRoofW * 0.43), upperBaseY + upperPitchH + 0.09 * S, 0);
            animGroup.add(uFin);
        }

        const baodingGeo = makeLatheProfile([
            [0, 0],
            [0.16 * S, 0],
            [0.18 * S, 0.10 * S],
            [0.10 * S, 0.22 * S],
            [0.15 * S, 0.36 * S],
            [0.06 * S, 0.50 * S],
            [0, 0.62 * S]
        ], lodSeg(12, 8));
        const baoding = markNamedPart(makeMesh('arch_crown_baoding_spire', baodingGeo, matGold));
        baoding.position.set(0, upperBaseY + upperPitchH + 0.10 * S, 0);
        animGroup.add(baoding);
        baodingGeo.dispose();

        roofTopY = upperBaseY + upperPitchH + 0.72 * S;
    }
    finialGeo.dispose();

    // 6. Hanging Palace Lanterns, Guardian Stone Lions & Hero Asymmetric Diorama Accents
    if (hasLanternsAndLions) {
        const lanternBodyGeo = makeLatheProfile([
            [0, 0],
            [0.10 * S, 0],
            [0.20 * S, 0.12 * S],
            [0.23 * S, 0.26 * S],
            [0.20 * S, 0.40 * S],
            [0.10 * S, 0.50 * S],
            [0, 0.50 * S]
        ], lodSeg(12, 8));
        const lanternCapGeo = makeLatheProfile([
            [0, 0],
            [0.13 * S, 0],
            [0.11 * S, 0.07 * S],
            [0, 0.07 * S]
        ], lodSeg(10, 6));
        const tasselGeo = makeLatheProfile([
            [0, 0],
            [0.045 * S, 0],
            [0.025 * S, 0.22 * S],
            [0, 0.24 * S]
        ], lodSeg(8, 6));

        const lanternSlots = [
            { id: 'center_l', x: L.xInner * 0.66, topY: centerLowY - 0.12 * S, z: 0 },
            { id: 'center_r', x: -L.xInner * 0.66, topY: centerLowY - 0.12 * S, z: 0 },
            { id: 'side_l', x: (L.xInner + L.xOuter) * 0.5, topY: sideLowY - 0.10 * S, z: 0 },
            { id: 'side_r', x: -(L.xInner + L.xOuter) * 0.5, topY: sideLowY - 0.10 * S, z: 0 }
        ];

        for (const lt of lanternSlots) {
            const hangY = lt.topY - 0.28 * S;
            makeStrutBetween(`arch_lantern_rod_${lt.id}`, [lt.x, lt.topY, lt.z], [lt.x, hangY, lt.z], 0.018 * S, matGold, {
                parent: animGroup, embed: 0.03 * S
            });
            const lBody = markNamedPart(makeMesh(`arch_lantern_body_${lt.id}`, lanternBodyGeo, matLantern, false));
            lBody.position.set(lt.x, hangY - 0.50 * S, lt.z);
            const lTop = makeMesh(`arch_lantern_cap_top_${lt.id}`, lanternCapGeo, matGold);
            lTop.position.set(lt.x, hangY - 0.04 * S, lt.z);
            const lBot = makeMesh(`arch_lantern_cap_bot_${lt.id}`, lanternCapGeo, matGold);
            lBot.position.set(lt.x, hangY - 0.53 * S, lt.z);
            const lTassel = makeMesh(`arch_lantern_tassel_${lt.id}`, tasselGeo, matLacquer);
            lTassel.position.set(lt.x, hangY - 0.76 * S, lt.z);
            animGroup.add(lBody, lTop, lBot, lTassel);
        }
        lanternBodyGeo.dispose();
        lanternCapGeo.dispose();
        tasselGeo.dispose();

        // Twin Stylized Guardian Lion Pedestals (Strictly Clamped Inside Upper Plinth)
        const lionPedGeo = makeRoundedBox(0.56 * S, 0.44 * S, 0.56 * S, 0.04 * S, 2, 2.5);
        const lionBodyGeo = makeRoundedBox(0.36 * S, 0.42 * S, 0.42 * S, 0.09 * S, 2, 2.35, 0.86);
        const lionHeadGeo = makeSmoothBlob(0.21 * S, { wSeg: 10, hSeg: 8, amp: 0.09, scaleX: 1.05, scaleY: 1.0, scaleZ: 1.08 });
        const lionZ = L.plinthUpperD * 0.5 - 0.36 * S;
        const lionX = L.xInner * 0.96;

        for (const sx of [-1, 1]) {
            const tag = sx > 0 ? 'l' : 'r';
            const ped = markNamedPart(makeMesh(`arch_lion_pedestal_${tag}`, lionPedGeo, matStoneDark));
            ped.position.set(sx * lionX, L.plinthTopY + 0.21 * S, lionZ);
            const lBody = makeMesh(`arch_lion_body_${tag}`, lionBodyGeo, matStone);
            lBody.position.set(sx * lionX, L.plinthTopY + 0.62 * S, lionZ);
            const lHead = makeMesh(`arch_lion_head_${tag}`, lionHeadGeo, matStone);
            lHead.position.set(sx * lionX, L.plinthTopY + 0.92 * S, lionZ + 0.06 * S);
            animGroup.add(ped, lBody, lHead);
        }
        lionPedGeo.dispose();
        lionBodyGeo.dispose();
        lionHeadGeo.dispose();

        // Hero Asymmetry 1 (+X Left Side): Stone Planter Box with Stylized Bonsai Pine
        const planterX = L.xOuter + 0.48 * S;
        const planterZ = L.plinthUpperD * 0.5 - 0.42 * S;
        const planter = markNamedPart(makeMesh(
            'arch_bonsai_planter',
            makeRoundedBox(0.62 * S, 0.36 * S, 0.62 * S, 0.04 * S, 2, 2.5),
            matStoneDark
        ));
        planter.position.set(planterX, L.plinthTopY + 0.17 * S, planterZ);
        animGroup.add(planter);

        makeStrutBetween('arch_bonsai_trunk', [planterX, L.plinthTopY + 0.32 * S, planterZ], [planterX + 0.08 * S, L.plinthTopY + 0.88 * S, planterZ - 0.04 * S], [0.08 * S, 0.045 * S], matTimber, {
            parent: animGroup, embed: 0.03 * S
        });
        const puffGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: 1.32, scaleY: 0.68, scaleZ: 1.18 });
        for (const [pi, dx, dy, dz, sc] of [
            [1, 0.08 * S, 0.96 * S, -0.04 * S, 1.0],
            [2, -0.10 * S, 0.80 * S, 0.08 * S, 0.82],
            [3, 0.22 * S, 0.84 * S, -0.10 * S, 0.76]
        ]) {
            const puff = makeMesh(`arch_bonsai_canopy_${pi}`, puffGeo, matFoliage);
            puff.scale.setScalar(sc);
            puff.position.set(planterX + dx, L.plinthTopY + dy, planterZ + dz);
            animGroup.add(puff);
        }
        puffGeo.dispose();

        // Hero Asymmetry 2 (-X Right Side): Carved Imperial Stone Stele Tablet
        const steleX = -(L.xOuter + 0.48 * S);
        const steleZ = -(L.plinthUpperD * 0.5 - 0.42 * S);
        const steleBase = makeMesh('arch_stele_base', makeRoundedBox(0.56 * S, 0.24 * S, 0.42 * S, 0.04 * S, 1, 2.5), matStoneDark);
        steleBase.position.set(steleX, L.plinthTopY + 0.11 * S, steleZ);
        const steleSlab = markNamedPart(makeMesh('arch_stone_stele', makeRoundedBox(0.42 * S, 0.96 * S, 0.16 * S, 0.04 * S, 2, 2.45), matStone));
        steleSlab.position.set(steleX, L.plinthTopY + 0.68 * S, steleZ);
        const steleCap = makeMesh('arch_stele_cap', makeRoundedBox(0.50 * S, 0.16 * S, 0.24 * S, 0.03 * S, 1, 2.5), matGold);
        steleCap.position.set(steleX, L.plinthTopY + 1.18 * S, steleZ);
        animGroup.add(steleBase, steleSlab, steleCap);
    } else {
        // Minimal Asymmetric Milestone Bollard on Compact Variant
        const bollard = markNamedPart(makeMesh(
            'arch_milestone_bollard',
            makeRoundedBox(0.38 * S, 0.64 * S, 0.38 * S, 0.05 * S, 2, 2.5, 0.88),
            matStone
        ));
        bollard.position.set(L.xOuter + 0.42 * S, L.plinthTopY + 0.31 * S, L.plinthUpperD * 0.5 - 0.34 * S);
        animGroup.add(bollard);
    }

    // 7. Standard Building Sockets & Walkable-Passage Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthTopY, L.plinthBaseD * 0.5 + 0.45 * S], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.08 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_arch_plinth', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, L.plinthTopY * 0.5, 0],
        halfExtents: [L.plinthBaseW * 0.5, L.plinthTopY * 0.5, L.plinthBaseD * 0.5]
    });
    addCollider({
        name: 'col_arch_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [(L.xInner + L.xOuter) * 0.5, L.plinthTopY + L.colOuterH * 0.5, 0],
        halfExtents: [(L.xOuter - L.xInner) * 0.5 + 0.28 * S, L.colOuterH * 0.5, 0.56 * S]
    });
    addCollider({
        name: 'col_arch_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [-(L.xInner + L.xOuter) * 0.5, L.plinthTopY + L.colOuterH * 0.5, 0],
        halfExtents: [(L.xOuter - L.xInner) * 0.5 + 0.28 * S, L.colOuterH * 0.5, 0.56 * S]
    });
    addCollider({
        name: 'col_arch_roof_canopy', type: 'box', parentNode: animGroup, layer: 'architecture',
        center: [0, (centerLowY + roofTopY) * 0.5, 0],
        halfExtents: [L.spanW * 0.56, (roofTopY - centerLowY) * 0.5, 1.05 * S]
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}