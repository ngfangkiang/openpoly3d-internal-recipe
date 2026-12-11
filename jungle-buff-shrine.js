// Asset: jungle_buff_shrine | Pack: mesoamerican_ruins | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Style: vinyl_chibi

export const meta = {
    id: 'jungle_buff_shrine',
    name: 'Jungle Buff Shrine',
    pack: 'mesoamerican_ruins',
    archetype: 'nature_structure',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.3, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['buff_altar', 'rotary_core', 'night_glow', 'equippable_sockets'],
    sceneTags: ['shrine', 'jungle', 'buff', 'altar', 'mesoamerican', 'ruins', 'magic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'jade_temple', options: ['jade_temple', 'amber_solar', 'obsidian_moon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pillarHeight: { type: 'number', group: 'proportion', default: 2.3, min: 1.8, max: 2.8, step: 0.25 },
        hasGuardianBraziers: { type: 'boolean', group: 'structure', default: true },
        hasHaloRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Jade Temple Shrine',
            values: { colorway: 'jade_temple', accentColor: '', pillarHeight: 2.3, hasGuardianBraziers: true, hasHaloRing: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Weathered Ruin Altar',
            values: { colorway: 'jade_temple', accentColor: '', pillarHeight: 1.8, hasGuardianBraziers: false, hasHaloRing: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Solar Sanctum',
            values: { colorway: 'amber_solar', accentColor: '', pillarHeight: 2.8, hasGuardianBraziers: true, hasHaloRing: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Moonlit Buff Awakening',
            values: { colorway: 'obsidian_moon', accentColor: '#00E5FF', pillarHeight: 2.55, hasGuardianBraziers: true, hasHaloRing: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solar Halo Monolith',
            values: { colorway: 'amber_solar', accentColor: '#FF9E2C', pillarHeight: 2.05, hasGuardianBraziers: false, hasHaloRing: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['mesoamerican_jaguar_totem', 'jungle_healing_fountain', 'overgrown_temple_arch', 'ancient_jade_brazier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
        makeGroundFoliageClump, makeFoliageAlphaTexture,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['jade_temple', 'amber_solar', 'obsidian_moon'], 'jade_temple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pillarHeight = clamp(options.pillarHeight, 1.8, 2.8, 2.3);
    const hasGuardianBraziers = options.hasGuardianBraziers !== undefined ? Boolean(options.hasGuardianBraziers) : true;
    const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pillarHeight, hasGuardianBraziers, hasHaloRing, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        jade_temple: {
            stone: '#8B877A',
            stoneDark: '#5E5B52',
            jade: '#2E8F6E',
            gold: '#D4A24C',
            moss: '#4D9640',
            wood: '#6E4726',
            core: '#00E5A8',
            ember: '#FF9E2C'
        },
        amber_solar: {
            stone: '#A88E6D',
            stoneDark: '#6E5A43',
            jade: '#C96832',
            gold: '#E2B24E',
            moss: '#639C3E',
            wood: '#6A4424',
            core: '#FF9E2C',
            ember: '#FF5A2C'
        },
        obsidian_moon: {
            stone: '#525A66',
            stoneDark: '#363C46',
            jade: '#2E6FD6',
            gold: '#C4A662',
            moss: '#3A7D56',
            wood: '#4B3A2C',
            core: '#00E5FF',
            ember: '#6C63FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.jade_temple;
    const coreHex = resolveHex(accentColor, pal.core);
    const emberHex = resolveHex(accentColor, pal.ember);

    const pH = pillarHeight * S;
    const L = strictLayout({
        S,
        plinthW: 3.45 * S,
        plinthH1: 0.28 * S,
        plinthD: 3.25 * S,
        tierW: 2.65 * S,
        tierH: 0.26 * S,
        tierD: 2.45 * S,
        altarBaseY: 0.52 * S,
        altarH: 0.44 * S,
        rAltar: 0.62 * S,
        pillarSpanX: 1.02 * S,
        pillarW: 0.54 * S,
        pillarH: pH,
        pillarD: 0.54 * S,
        lintelW: 2.74 * S,
        lintelH: 0.36 * S,
        lintelD: 0.68 * S,
        crownW: 1.76 * S,
        crownH: 0.28 * S,
        crownD: 0.52 * S,
        coreCenterY: 0.52 * S + 0.44 * S + (pH - 0.44 * S) * 0.50,
        rCrystal: 0.22 * S,
        crystalH: 0.72 * S,
        rRingInner: 0.44 * S,
        rRingOuter: 0.66 * S,
        rBrazier: 0.24 * S,
        brazierX: 1.30 * S,
        brazierZ: 1.18 * S,
        crownTopY: 0.52 * S + pH + 0.36 * S + 0.28 * S + 0.28 * S
    });

    const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.89,
        metalness: 0.02,
        microKind: 'stone',
        weathering: roleProfile.weatheringPreset
    });
    const matStoneDark = makeMat('mat_shrine_stone_dark', 'stone_mineral', {
        color: pal.stoneDark,
        roughness: 0.84,
        metalness: 0.04,
        microKind: 'stone',
        weathering: 'subtle'
    });
    const matJade = makeMat('mat_shrine_jade', 'secondary_trim', {
        color: pal.jade,
        roughness: 0.34,
        metalness: 0.08
    });
    const matGold = makeMat('mat_shrine_gold', 'metal_hardware', {
        color: pal.gold,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matMoss = makeMat('mat_shrine_moss', 'primary_surface', {
        color: pal.moss,
        roughness: 0.82,
        metalness: 0.02
    });
    const matWood = makeMat('mat_shrine_vine', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02,
        microKind: 'bark'
    });
    const matCoreGlow = makeMat('mat_shrine_core_glow', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.14,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matCoreGlow, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.18] });

    const matEmberGlow = makeMat('mat_shrine_ember_glow', 'emissive_core', {
        color: emberHex,
        roughness: 0.18,
        metalness: 0.08,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.50 : 0.34,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.34,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });
    registerMaterialEffect(matEmberGlow, { pulseHz: 1.25, pulseAmpRange: [0.86, 1.14] });

    const fernTex = makeFoliageAlphaTexture('fern_frond', {
        size: 256,
        baseColor: '#2E6F40',
        tipColor: '#67B84A'
    });
    const matFern = makeMat('mat_shrine_fern', 'primary_surface', {
        color: '#FFFFFF',
        map: fernTex,
        alphaTest: 0.35,
        roughness: 0.76,
        metalness: 0.02,
        side: THREE.DoubleSide,
        aoBottom: 0.50
    });

    const matAltarRune = makeCanvasDecal('mat_shrine_altar_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.stoneDark,
            primaryColor: pal.gold,
            accentColor: coreHex
        });
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = Math.round(w * 0.035);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = coreHex;
        ctx2d.lineWidth = Math.round(w * 0.022);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512,
        height: 512,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.20,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.16,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    const matLintelPlaque = makeCanvasDecal('mat_shrine_lintel_plaque', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
            bgColor: pal.stoneDark,
            primaryColor: pal.gold,
            accentColor: pal.jade
        });
    }, {
        width: 512,
        height: 256,
        roughness: 0.42,
        metalness: 0.18
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.jade_temple;
        const cHex = rHex(applied.accentColor, p.core);
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
        if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
        if (matByName.mat_shrine_jade) matByName.mat_shrine_jade.color.set(p.jade);
        if (matByName.mat_shrine_gold) matByName.mat_shrine_gold.color.set(p.gold);
        if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
        if (matByName.mat_shrine_vine) matByName.mat_shrine_vine.color.set(p.wood);
        if (matByName.mat_shrine_core_glow) {
            matByName.mat_shrine_core_glow.color.set(cHex);
            setDayEmissive(matByName.mat_shrine_core_glow, cHex, 0.42);
            setNightEmissive(matByName.mat_shrine_core_glow, cHex, 1.65);
        }
        if (matByName.mat_shrine_ember_glow) {
            matByName.mat_shrine_ember_glow.color.set(eHex);
            setDayEmissive(matByName.mat_shrine_ember_glow, eHex, 0.34);
            setNightEmissive(matByName.mat_shrine_ember_glow, eHex, 1.50);
        }
        if (matByName.mat_shrine_altar_rune) {
            setDayEmissive(matByName.mat_shrine_altar_rune, cHex, 0.16);
            setNightEmissive(matByName.mat_shrine_altar_rune, cHex, 0.85);
        }
    });

    // 1. Stepped Mesoamerican Plinth & Ceremonial Stairs
    const plinthBase = markNamedPart(makeMesh(
        'shrine_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.08 * S, 2, 2.38, 0.94)),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
    animGroup.add(plinthBase);

    const tierMid = markNamedPart(makeMesh(
        'shrine_tier_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tierW, L.tierH, L.tierD, 0.07 * S, 2, 2.40, 0.93)),
        matStoneDark
    ));
    tierMid.position.set(0, L.plinthH1 + L.tierH * 0.5 - 0.02 * S, 0);
    animGroup.add(tierMid);

    // Front ceremonial steps (+Z) + twin alfarda balustrades
    const stepW = 1.18 * S;
    const step1 = makeMesh('shrine_step_front_1', makeRoundedBox(stepW, 0.16 * S, 0.36 * S, 0.03 * S, 2, 2.45), matStone);
    step1.position.set(0, 0.08 * S, L.tierD * 0.5 + 0.30 * S);
    const step2 = makeMesh('shrine_step_front_2', makeRoundedBox(stepW - 0.06 * S, 0.28 * S, 0.28 * S, 0.03 * S, 2, 2.45), matStone);
    step2.position.set(0, 0.14 * S, L.tierD * 0.5 + 0.06 * S);
    const step3 = makeMesh('shrine_step_front_3', makeRoundedBox(stepW - 0.12 * S, 0.18 * S, 0.22 * S, 0.025 * S, 2, 2.45), matStoneDark);
    step3.position.set(0, L.plinthH1 + 0.14 * S, L.tierD * 0.5 - 0.06 * S);
    animGroup.add(step1, step2, step3);

    const alfardaPts = [
        [0, 0],
        [0.58 * S, 0],
        [0.58 * S, 0.18 * S],
        [0.14 * S, 0.52 * S],
        [0, 0.52 * S]
    ];
    const alfardaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(alfardaPts, 0.18 * S, 0.024 * S, { axis: 'x', cornerRadius: 0.02 * S }));
    for (const sgn of [-1, 1]) {
        const alf = makeMesh(`shrine_alfarda_${sgn > 0 ? 'l' : 'r'}`, alfardaGeo, matStone);
        alf.position.set(sgn * (stepW * 0.5 + 0.08 * S), 0.01 * S, L.tierD * 0.5 - 0.06 * S);
        animGroup.add(alf);
    }
    alfardaGeo.dispose();

    // Rear weathered stone relief ledge (-Z) for back_34 richness
    const rearRelief = markNamedPart(makeMesh(
        'shrine_rear_relief',
        makeRecessedPanel(1.24 * S, 0.42 * S, 0.24 * S, 0.09 * S, 0.08 * S, 0.02 * S, { upAxis: '-z' }),
        matStone
    ));
    rearRelief.position.set(0, L.plinthH1 + 0.12 * S, -(L.tierD * 0.5 + 0.04 * S));
    animGroup.add(rearRelief);

    const rearJadeSlab = makeMesh('shrine_rear_jade_inlay', makeRoundedBox(0.92 * S, 0.20 * S, 0.06 * S, 0.015 * S, 1, 2.5), matJade);
    rearJadeSlab.position.set(0, L.plinthH1 + 0.12 * S, -(L.tierD * 0.5 + 0.10 * S));
    animGroup.add(rearJadeSlab);

    // 2. Central Carved Altar Dais + Circular Rune Medallion
    const altarProfile = [
        [0, 0],
        [L.rAltar * 1.12, 0],
        [L.rAltar * 1.10, L.altarH * 0.26],
        [L.rAltar * 0.94, L.altarH * 0.34],
        [L.rAltar * 0.88, L.altarH * 0.78],
        [L.rAltar * 1.02, L.altarH * 0.88],
        [L.rAltar * 0.98, L.altarH],
        [0, L.altarH]
    ];
    const altarDais = markNamedPart(makeMesh(
        'shrine_altar_dais',
        bakeConvexEdgeHighlight(makeLatheProfile(altarProfile, 12)),
        matStone
    ));
    altarDais.position.set(0, L.altarBaseY - 0.02 * S, 0);
    animGroup.add(altarDais);

    const altarGoldBand = makeMesh(
        'shrine_altar_gold_band',
        makeLatheProfile([
            [0, 0],
            [L.rAltar * 0.93, 0],
            [L.rAltar * 0.95, 0.06 * S],
            [L.rAltar * 0.93, 0.10 * S],
            [0, 0.10 * S]
        ], 12),
        matGold
    );
    altarGoldBand.position.set(0, L.altarBaseY + L.altarH * 0.48, 0);
    animGroup.add(altarGoldBand);

    const runeDia = L.rAltar * 1.62;
    mountSurfaceDecal('shrine_altar_rune_decal', altarDais, matAltarRune, [runeDia, runeDia], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.006 * S,
        parent: animGroup
    });

    // 3. Twin Carved Guardian Totem Pillars & Stepped Temple Arch
    const pillarBaseY = L.altarBaseY - 0.03 * S;
    const pillarTopY = pillarBaseY + L.pillarH;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.055 * S, 2, 2.45, 0.90));
    const pillarFootGeo = makeRoundedBox(L.pillarW + 0.12 * S, 0.22 * S, L.pillarD + 0.12 * S, 0.04 * S, 2, 2.5);
    const pillarCapGeo = makeRoundedBox(L.pillarW + 0.14 * S, 0.20 * S, L.pillarD + 0.14 * S, 0.04 * S, 2, 2.5);
    const pillarGoldGeo = makeRoundedBox(L.pillarW + 0.04 * S, 0.10 * S, L.pillarD + 0.04 * S, 0.02 * S, 1, 2.5);
    const nicheFrontGeo = makeRecessedPanel(0.28 * S, L.pillarH * 0.56, 0.10 * S, 0.045 * S, 0.055 * S, 0.012 * S, { upAxis: '+z' });
    const nicheBackGeo = makeRecessedPanel(0.28 * S, L.pillarH * 0.56, 0.10 * S, 0.045 * S, 0.055 * S, 0.012 * S, { upAxis: '-z' });
    const jadeBarGeo = makeRoundedBox(0.14 * S, L.pillarH * 0.42, 0.04 * S, 0.012 * S, 1, 2.5);

    const pillars = [];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.pillarSpanX;
        const pMesh = markNamedPart(makeMesh(`shrine_pillar_${tag}`, pillarGeo, matStone));
        pMesh.position.set(px, pillarBaseY + L.pillarH * 0.5, 0);
        animGroup.add(pMesh);
        pillars.push(pMesh);

        const pFoot = makeMesh(`shrine_pillar_foot_${tag}`, pillarFootGeo, matStoneDark);
        pFoot.position.set(px, pillarBaseY + 0.11 * S, 0);
        const pCap = makeMesh(`shrine_pillar_cap_${tag}`, pillarCapGeo, matStoneDark);
        pCap.position.set(px, pillarTopY - 0.10 * S, 0);
        const pGold = makeMesh(`shrine_pillar_gold_${tag}`, pillarGoldGeo, matGold);
        pGold.position.set(px, pillarBaseY + L.pillarH * 0.78, 0);
        animGroup.add(pFoot, pCap, pGold);

        const nicheZ = L.pillarD * 0.5 * 0.95 + 0.025 * S;
        const nFront = makeMesh(`shrine_pillar_niche_f_${tag}`, nicheFrontGeo, matStoneDark);
        nFront.position.set(px, pillarBaseY + L.pillarH * 0.48, nicheZ);
        const nBack = makeMesh(`shrine_pillar_niche_b_${tag}`, nicheBackGeo, matStoneDark);
        nBack.position.set(px, pillarBaseY + L.pillarH * 0.48, -nicheZ);
        const jFront = makeMesh(`shrine_pillar_jade_f_${tag}`, jadeBarGeo, matJade);
        jFront.position.set(px, pillarBaseY + L.pillarH * 0.48, nicheZ + 0.015 * S);
        const jBack = makeMesh(`shrine_pillar_jade_b_${tag}`, jadeBarGeo, matJade);
        jBack.position.set(px, pillarBaseY + L.pillarH * 0.48, -(nicheZ + 0.015 * S));
        animGroup.add(nFront, nBack, jFront, jBack);
    }
    pillarGeo.dispose(); pillarFootGeo.dispose(); pillarCapGeo.dispose();
    pillarGoldGeo.dispose(); nicheFrontGeo.dispose(); nicheBackGeo.dispose(); jadeBarGeo.dispose();

    // Stepped Temple Arch Lintel & Carved Keystone Crown
    const lintelMesh = markNamedPart(makeMesh(
        'shrine_arch_lintel',
        bakeConvexEdgeHighlight(makeRoundedBox(L.lintelW, L.lintelH, L.lintelD, 0.06 * S, 2, 2.40, 1.04)),
        matStone
    ));
    lintelMesh.position.set(0, pillarTopY + L.lintelH * 0.5 - 0.03 * S, 0);
    animGroup.add(lintelMesh);

    mountSurfaceDecal('shrine_lintel_glyph_f', lintelMesh, matLintelPlaque, [1.46 * S, 0.24 * S], {
        face: '+z',
        surfaceOffset: 0.008 * S,
        parent: animGroup
    });
    mountSurfaceDecal('shrine_lintel_glyph_b', lintelMesh, matLintelPlaque, [1.46 * S, 0.24 * S], {
        face: '-z',
        surfaceOffset: 0.008 * S,
        parent: animGroup
    });

    const crownStep = markNamedPart(makeMesh(
        'shrine_arch_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.05 * S, 2, 2.45, 0.88)),
        matStoneDark
    ));
    crownStep.position.set(0, pillarTopY + L.lintelH + L.crownH * 0.5 - 0.05 * S, 0);
    animGroup.add(crownStep);

    const crestPts = [
        [-0.38 * S, 0],
        [0.38 * S, 0],
        [0.28 * S, 0.22 * S],
        [0.12 * S, 0.36 * S],
        [0, 0.44 * S],
        [-0.12 * S, 0.36 * S],
        [-0.28 * S, 0.22 * S]
    ];
    const keystoneCrest = markNamedPart(makeMesh(
        'shrine_keystone_crest',
        bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.30 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.025 * S })),
        matGold
    ));
    keystoneCrest.position.set(0, pillarTopY + L.lintelH + L.crownH - 0.08 * S, 0);
    animGroup.add(keystoneCrest);

    const keystoneGem = makeMesh(
        'shrine_keystone_gem',
        bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.11 * S, { wSeg: 6, hSeg: 5, amp: 0.02, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.65 }))),
        matJade
    );
    keystoneGem.position.set(0, pillarTopY + L.lintelH + L.crownH + 0.12 * S, 0.14 * S);
    animGroup.add(keystoneGem);

    // 4. Rotary Buff Core & Levitating Gimbal Rings
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.055 * S, bobHz: 0.75 }
    }));

    const crystalProfile = [
        [0, -L.crystalH * 0.5],
        [L.rCrystal * 0.68, -L.crystalH * 0.18],
        [L.rCrystal, 0.04 * S],
        [L.rCrystal * 0.72, L.crystalH * 0.26],
        [0, L.crystalH * 0.5]
    ];
    const crystalMesh = markNamedPart(makeMesh(
        'shrine_buff_crystal',
        bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile, 6))),
        matCoreGlow
    ));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);

    const coreCollarPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        coreCollarPts.push([Math.cos(a) * (L.rCrystal * 1.18), 0.02 * S, Math.sin(a) * (L.rCrystal * 1.18)]);
    }
    const coreCollar = makeMesh(
        'shrine_core_collar',
        makeTaperedTube(coreCollarPts, 0.026 * S, 24, 6, { closed: true, profile: 'rect' }),
        matGold
    );
    coreCollar.userData.allowFloat = true;
    corePivot.add(coreCollar);

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.07 * S], [0.045 * S, 0], [0, 0.08 * S]
    ], 5)));
    for (let m = 0; m < 4; m++) {
        const ang = (m / 4) * Math.PI * 2 + Math.PI * 0.25;
        const mote = makeMesh(`shrine_core_mote_${m + 1}`, moteGeo, matCoreGlow, false);
        mote.position.set(Math.cos(ang) * (L.rCrystal * 1.48), (m % 2 === 0 ? 0.14 : -0.14) * S, Math.sin(ang) * (L.rCrystal * 1.48));
        mote.userData.allowFloat = true;
        corePivot.add(mote);
    }
    moteGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: -12, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.6 }
    }));
    const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_tilt_offset', { rot: [0.22, 0, -0.18] });

    const innerRingPts = [];
    for (let i = 0; i < 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        innerRingPts.push([Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner]);
    }
    const innerRingMesh = markNamedPart(makeMesh(
        'shrine_inner_gimbal_ring',
        makeTaperedTube(innerRingPts, 0.036 * S, 28, 8, { closed: true, profile: 'rect', aspect: 1.35 }),
        matJade
    ));
    innerRingMesh.userData.allowFloat = true;
    rotorOffset.add(innerRingMesh);

    const studGeo = makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.015 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const ang = (k / 4) * Math.PI * 2;
        const stud = makeMesh(`shrine_gimbal_stud_${k + 1}`, studGeo, matGold);
        stud.position.set(Math.cos(ang) * L.rRingInner, 0, Math.sin(ang) * L.rRingInner);
        stud.rotation.y = -ang;
        stud.userData.allowFloat = true;
        rotorOffset.add(stud);
    }
    studGeo.dispose();

    if (hasHaloRing) {
        const outerPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, 0], {
            role: 'vfx_spinner',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.02 * S, bobHz: 0.5 }
        }));
        const outerOffset = makeOffsetGroup(outerPivot, 'ring_outer_offset', { rot: [-0.20, 0, 0.24] });

        const outerRingPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            outerRingPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
        }
        const outerRingMesh = markNamedPart(makeMesh(
            'shrine_outer_halo_ring',
            makeTaperedTube(outerRingPts, 0.044 * S, 32, 8, { closed: true, profile: 'd_trim', aspect: 1.3 }),
            matGold
        ));
        outerRingMesh.userData.allowFloat = true;
        outerOffset.add(outerRingMesh);

        const rayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.05 * S, 0.14 * S, 0.012 * S, 1, 2.5));
        for (let r = 0; r < 6; r++) {
            const ang = (r / 6) * Math.PI * 2;
            const ray = makeMesh(`shrine_halo_ray_${r + 1}`, rayGeo, matStoneDark);
            ray.position.set(Math.cos(ang) * (L.rRingOuter + 0.07 * S), 0, Math.sin(ang) * (L.rRingOuter + 0.07 * S));
            ray.rotation.y = Math.PI * 0.5 - ang;
            ray.userData.allowFloat = true;
            outerOffset.add(ray);
        }
        rayGeo.dispose();
    }

    // 5. Hero Asymmetry: Crawling Jungle Vine, Cloud-Puff Moss Canopy & Side Rune Stone
    const vinePts = [
        [L.pillarSpanX + 0.22 * S, L.plinthH1 * 0.6, -0.34 * S],
        [L.pillarSpanX + 0.30 * S, pillarBaseY + L.pillarH * 0.26, -0.06 * S],
        [L.pillarSpanX + 0.16 * S, pillarBaseY + L.pillarH * 0.56, 0.28 * S],
        [L.pillarSpanX - 0.10 * S, pillarBaseY + L.pillarH * 0.84, 0.24 * S],
        [L.pillarSpanX - 0.26 * S, pillarTopY + 0.12 * S, 0.30 * S],
        [0.42 * S, pillarTopY + L.lintelH + 0.02 * S, 0.20 * S]
    ];
    const vineMesh = markNamedPart(makeMesh(
        'shrine_jungle_vine',
        makeTaperedTube(vinePts, [0.095 * S, 0.08 * S, 0.068 * S, 0.058 * S, 0.048 * S, 0.032 * S], 22, 8, { profile: 'round' }),
        matWood
    ));
    animGroup.add(vineMesh);

    const mossPositions = [
        [L.pillarSpanX + 0.18 * S, pillarTopY + L.lintelH + 0.04 * S, 0.16 * S, 0.34 * S, 1.25, 0.72, 1.05],
        [L.pillarSpanX - 0.16 * S, pillarTopY + L.lintelH + 0.10 * S, -0.10 * S, 0.26 * S, 1.15, 0.78, 1.10],
        [L.pillarSpanX + 0.36 * S, L.plinthH1 + 0.14 * S, -0.44 * S, 0.32 * S, 1.30, 0.68, 1.15],
        [-(L.pillarSpanX + 0.34 * S), L.plinthH1 + 0.10 * S, -0.52 * S, 0.26 * S, 1.20, 0.65, 1.08]
    ];
    for (let mi = 0; mi < mossPositions.length; mi++) {
        const [mx, my, mz, mr, sx, sy, sz] = mossPositions[mi];
        const mossGeo = makeSmoothBlob(mr, { wSeg: 10, hSeg: 8, amp: 0.11, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 40 + mi * 7 });
        const mossMesh = makeMesh(`shrine_moss_puff_${mi + 1}`, mossGeo, matMoss);
        mossMesh.position.set(mx, my, mz);
        animGroup.add(mossMesh);
    }

    // Asymmetric right-side tilted rune marker stone (strictly inside plinth bounds)
    const sideMarker = markNamedPart(makeMesh(
        'shrine_rune_marker_stone',
        bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.56 * S, 0.22 * S, 0.045 * S, 2, 2.4, 0.84)),
        matStone
    ));
    sideMarker.position.set(-(L.tierW * 0.5 + 0.12 * S), L.plinthH1 + 0.24 * S, -0.22 * S);
    sideMarker.rotation.set(0.04, 0.24, -0.09 + (rand() - 0.5) * 0.04);
    animGroup.add(sideMarker);

    // 6. Optional Guardian Braziers & Jungle Ferns (Structure Knob)
    if (hasGuardianBraziers) {
        const brazPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.52 * S, 0.46 * S, 0.045 * S, 2, 2.45, 0.88));
        const brazBowlGeo = makeLatheProfile([
            [0, 0],
            [L.rBrazier * 0.65, 0],
            [L.rBrazier * 1.12, 0.14 * S],
            [L.rBrazier * 1.04, 0.20 * S],
            [L.rBrazier * 0.82, 0.16 * S],
            [0, 0.12 * S]
        ], 10);
        const emberGeo = makeSmoothBlob(L.rBrazier * 0.72, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0 });

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const bx = sgn * L.brazierX;
            const bz = L.brazierZ;
            const bPed = markNamedPart(makeMesh(`shrine_brazier_pedestal_${tag}`, brazPedGeo, matStoneDark));
            bPed.position.set(bx, L.plinthH1 + 0.24 * S, bz);
            const bBowl = makeMesh(`shrine_brazier_bowl_${tag}`, brazBowlGeo, matGold);
            bBowl.position.set(bx, L.plinthH1 + 0.48 * S, bz);
            const bEmber = makeMesh(`shrine_brazier_ember_${tag}`, emberGeo, matEmberGlow, false);
            bEmber.position.set(bx, L.plinthH1 + 0.62 * S, bz);
            animGroup.add(bPed, bBowl, bEmber);
        }
        brazPedGeo.dispose(); brazBowlGeo.dispose(); emberGeo.dispose();

        for (const [fi, fx, fz, fry] of [
            [1, L.brazierX - 0.10 * S, -(L.brazierZ - 0.12 * S), 0.4],
            [2, -(L.brazierX - 0.12 * S), -(L.brazierZ - 0.10 * S), -0.7]
        ]) {
            const fern = makeGroundFoliageClump(`shrine_jungle_fern_${fi}`, matFern, {
                blades: 7,
                width: 0.26 * S,
                height: 0.46 * S,
                tiltDeg: 38
            });
            fern.position.set(fx, L.plinthH1 - 0.02 * S, fz);
            fern.rotation.y = fry;
            animGroup.add(fern);
        }
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH1, L.plinthD * 0.5 + 0.18 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
        accepts: ['vfx_status', 'vfx_impact', 'pickup']
    });

    addAutoCollider([plinthBase, tierMid, altarDais], { name: 'col_shrine_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillars[0], { name: 'col_shrine_pillar_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(pillars[1], { name: 'col_shrine_pillar_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([lintelMesh, crownStep, keystoneCrest], { name: 'col_shrine_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addCollider({ name: 'col_shrine_core', type: 'sphere', parentNode: corePivot, center: [0, 0, 0], radius: L.rRingInner * 0.92, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}