// Asset: giant_ceramic_teacup | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Giant ceramic teacup diorama on a scalloped porcelain saucer plinth with tea liquid, gilded trim, and optional spoon/treats.
export const meta = {
    id: 'giant_ceramic_teacup',
    name: 'Giant Ceramic Teacup',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_sculpture', 'night_glow', 'equippable_sockets'],
    sceneTags: ['teacup', 'ceramic', 'porcelain', 'giant', 'fairytale', 'candy', 'wonderland', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rose_porcelain', options: ['rose_porcelain', 'mint_macaron', 'royal_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cupDiameter: { type: 'number', group: 'proportion', default: 2.6, min: 2.2, max: 3.0, step: 0.2 },
        hasSpoonAndTreats: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rose Porcelain Tea', values: { colorway: 'rose_porcelain', accentColor: '', cupDiameter: 2.6, hasSpoonAndTreats: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mint Teacup Mini', values: { colorway: 'mint_macaron', accentColor: '', cupDiameter: 2.2, hasSpoonAndTreats: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Teacup', values: { colorway: 'royal_cobalt', accentColor: '', cupDiameter: 3.0, hasSpoonAndTreats: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Lantern Lit Tea Party', values: { colorway: 'rose_porcelain', accentColor: '#FF9E2C', cupDiameter: 2.8, hasSpoonAndTreats: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Mint Porcelain', values: { colorway: 'mint_macaron', accentColor: '#FFD166', cupDiameter: 2.8, hasSpoonAndTreats: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['candy_gingerbread_cottage', 'fairytale_sugar_archway', 'giant_macaron_bench', 'enchanted_teapot_house'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeBeveledExtrude, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rose_porcelain', 'mint_macaron', 'royal_cobalt'], 'rose_porcelain');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cupDiameter = clamp(options.cupDiameter, 2.2, 3.0, 2.6);
    const hasSpoonAndTreats = options.hasSpoonAndTreats !== undefined ? Boolean(options.hasSpoonAndTreats) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, cupDiameter, hasSpoonAndTreats, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        rose_porcelain: {
            body: '#FFF6EE', trim: '#F4A6B8', saucer: '#FCE4EC', gold: '#DFB15B',
            tea: '#C96A24', cream: '#FFF2DC', macaron: '#F07898', glow: '#FF9E2C', motifBg: '#F9D6E0'
        },
        mint_macaron: {
            body: '#F7FBF8', trim: '#7ECBB0', saucer: '#DFF5EC', gold: '#D8B058',
            tea: '#B87A2A', cream: '#FFF7E4', macaron: '#F4A882', glow: '#FFD166', motifBg: '#CBECE0'
        },
        royal_cobalt: {
            body: '#F6F8FC', trim: '#3B64B8', saucer: '#DDE6F7', gold: '#E3B856',
            tea: '#B85B22', cream: '#FFF5E0', macaron: '#7E9CE0', glow: '#FFAE3B', motifBg: '#C8D8F5'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.rose_porcelain;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rRim = (cupDiameter * 0.5) * S;
    const cupH = (cupDiameter * 0.68) * S;
    const rFoot = rRim * 0.58;
    const rBelly = rRim * 0.96;
    const wallThick = 0.13 * S;
    const plinthH = 0.24 * S;
    const rSaucer = rRim * 1.46;
    const rPlinth = rSaucer + 0.34 * S;
    const ySaucerBase = plinthH - 0.02 * S;
    const ySaucerDeck = ySaucerBase + 0.14 * S;
    const yCupBase = ySaucerBase + 0.09 * S;
    const yCupRim = yCupBase + cupH;
    const yTea = yCupRim - 0.34 * S;

    const L = strictLayout({
        S, rRim, cupH, rFoot, rBelly, wallThick,
        plinthH, rSaucer, rPlinth, ySaucerBase, ySaucerDeck,
        yCupBase, yCupRim, yTea, hasSpoonAndTreats
    });

    const matCeramic = makeMat('mat_teacup_ceramic', 'primary_surface', {
        color: pal.body, roughness: 0.28, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matTrim = makeMat('mat_teacup_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.04, clearcoat: 0.50, clearcoatRoughness: 0.18
    });
    const matSaucer = makeMat('mat_teacup_saucer', 'secondary_trim', {
        color: pal.saucer, roughness: 0.30, metalness: 0.04, clearcoat: 0.58, clearcoatRoughness: 0.16
    });
    const matGold = makeMat('mat_teacup_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matStone = makeMat('mat_teacup_plinth_stone', 'stone_mineral', {
        color: '#8C8794', roughness: 0.88, metalness: 0.02
    });
    const matGrass = makeMat('mat_teacup_garden_grass', 'primary_surface', {
        color: '#5CA852', roughness: 0.84, metalness: 0.02
    });
    const matTea = makeMat('mat_teacup_tea_liquid', 'primary_surface', {
        color: pal.tea, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.06,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matCream = makeMat('mat_teacup_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.52, metalness: 0.02
    });
    const matSugar = makeMat('mat_teacup_sugar', 'stone_mineral', {
        color: '#FFF9F0', roughness: 0.82, metalness: 0.02
    });
    const matMacaron = makeMat('mat_teacup_macaron', 'organic_skin', {
        color: pal.macaron, roughness: 0.62, metalness: 0.02
    });
    const matLemon = makeMat('mat_teacup_lemon', 'cloth_accent', {
        color: '#F5CA3B', roughness: 0.44, metalness: 0.02
    });
    const matGlow = makeMat('mat_teacup_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rose_porcelain;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_teacup_ceramic) matByName.mat_teacup_ceramic.color.set(p.body);
        if (matByName.mat_teacup_trim) matByName.mat_teacup_trim.color.set(p.trim);
        if (matByName.mat_teacup_saucer) matByName.mat_teacup_saucer.color.set(p.saucer);
        if (matByName.mat_teacup_gold) matByName.mat_teacup_gold.color.set(p.gold);
        if (matByName.mat_teacup_macaron) matByName.mat_teacup_macaron.color.set(p.macaron);
        if (matByName.mat_teacup_tea_liquid) {
            matByName.mat_teacup_tea_liquid.color.set(p.tea);
            setDayEmissive(matByName.mat_teacup_tea_liquid, g, 0.06);
            setNightEmissive(matByName.mat_teacup_tea_liquid, g, 0.42);
        }
        if (matByName.mat_teacup_lantern_glow) {
            matByName.mat_teacup_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_teacup_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_teacup_lantern_glow, g, 1.55);
        }
    });

    const segHero = lodSeg(32, 18);
    const segMed = lodSeg(24, 14);

    // 1. Stepped Garden Stone Plinth + Turf Cushion
    const plinthPts = [
        [0, 0], [L.rPlinth, 0], [L.rPlinth, L.plinthH * 0.55],
        [L.rPlinth - 0.05 * S, L.plinthH * 0.88], [L.rPlinth - 0.12 * S, L.plinthH], [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('teacup_garden_plinth', makeLatheProfile(plinthPts, segMed, null, 45), matStone));
    animGroup.add(plinthMesh);

    const turfR = L.rPlinth - 0.16 * S;
    const turfPts = [
        [0, L.plinthH - 0.01 * S], [turfR, L.plinthH - 0.01 * S],
        [turfR - 0.03 * S, L.plinthH + 0.032 * S], [turfR - 0.10 * S, L.plinthH + 0.045 * S], [0, L.plinthH + 0.045 * S]
    ];
    const turfMesh = makeMesh('teacup_garden_turf', makeLatheProfile(turfPts, segMed, null, 50), matGrass);
    animGroup.add(turfMesh);

    // 2. Giant Scalloped Porcelain Saucer
    const saucerPts = [
        [0, L.ySaucerBase],
        [L.rFoot * 1.18, L.ySaucerBase],
        [L.rFoot * 1.24, L.ySaucerBase + 0.04 * S],
        [L.rSaucer * 0.86, L.ySaucerBase + 0.09 * S],
        [L.rSaucer * 0.98, L.ySaucerBase + 0.22 * S],
        [L.rSaucer, L.ySaucerBase + 0.28 * S],
        [L.rSaucer - 0.04 * S, L.ySaucerBase + 0.31 * S],
        [L.rSaucer - 0.11 * S, L.ySaucerBase + 0.28 * S],
        [L.rSaucer * 0.78, L.ySaucerDeck + 0.01 * S],
        [L.rFoot * 1.06, L.ySaucerDeck - 0.02 * S],
        [L.rFoot * 1.02, L.ySaucerBase + 0.10 * S],
        [0, L.ySaucerBase + 0.10 * S]
    ];
    const saucerMesh = markNamedPart(makeMesh('teacup_saucer', makeLatheProfile(saucerPts, segHero, null, 55), matSaucer));
    animGroup.add(saucerMesh);

    const saucerRimPts = [
        [L.rSaucer - 0.07 * S, L.ySaucerBase + 0.295 * S],
        [L.rSaucer + 0.012 * S, L.ySaucerBase + 0.295 * S],
        [L.rSaucer + 0.015 * S, L.ySaucerBase + 0.325 * S],
        [L.rSaucer - 0.065 * S, L.ySaucerBase + 0.330 * S],
        [L.rSaucer - 0.07 * S, L.ySaucerBase + 0.295 * S]
    ];
    const saucerGoldRim = markNamedPart(makeMesh('teacup_saucer_rim_gold', makeLatheProfile(saucerRimPts, segHero, null, 50), matGold));
    animGroup.add(saucerGoldRim);

    const pearlGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1 });
    for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2 + Math.PI / 12;
        const pearl = makeMesh(`teacup_saucer_pearl_${i + 1}`, pearlGeo, i % 2 === 0 ? matTrim : matGold);
        pearl.position.set(Math.cos(ang) * (L.rSaucer - 0.03 * S), L.ySaucerBase + 0.24 * S, Math.sin(ang) * (L.rSaucer - 0.03 * S));
        animGroup.add(pearl);
    }
    pearlGeo.dispose();

    // 3. Giant Ceramic Teacup Body (Watertight Thick-Walled Lathe)
    const yFootTop = L.yCupBase + 0.18 * S;
    const yInnerFloor = L.yCupBase + 0.22 * S;
    const rInnerRim = L.rRim - L.wallThick;
    const cupPts = [
        [0, L.yCupBase],
        [L.rFoot, L.yCupBase],
        [L.rFoot + 0.03 * S, L.yCupBase + 0.06 * S],
        [L.rFoot - 0.04 * S, yFootTop],
        [L.rBelly * 0.78, L.yCupBase + L.cupH * 0.28],
        [L.rBelly * 0.94, L.yCupBase + L.cupH * 0.52],
        [L.rBelly, L.yCupBase + L.cupH * 0.76],
        [L.rRim * 1.03, L.yCupRim - 0.06 * S],
        [L.rRim * 1.01, L.yCupRim],
        [L.rRim - L.wallThick * 0.45, L.yCupRim + 0.02 * S],
        [rInnerRim, L.yCupRim - 0.05 * S],
        [rInnerRim * 0.94, L.yCupBase + L.cupH * 0.65],
        [rInnerRim * 0.76, L.yCupBase + L.cupH * 0.32],
        [L.rFoot * 0.72, yInnerFloor + 0.04 * S],
        [0, yInnerFloor]
    ];
    const cupBodyMesh = markNamedPart(makeMesh('teacup_body', makeLatheProfile(cupPts, segHero, null, 60), matCeramic));
    animGroup.add(cupBodyMesh);

    const lipGoldPts = [
        [L.rRim - L.wallThick * 0.68, L.yCupRim + 0.005 * S],
        [L.rRim * 1.04, L.yCupRim - 0.015 * S],
        [L.rRim * 1.045, L.yCupRim + 0.022 * S],
        [L.rRim - L.wallThick * 0.42, L.yCupRim + 0.045 * S],
        [L.rRim - L.wallThick * 0.72, L.yCupRim + 0.025 * S],
        [L.rRim - L.wallThick * 0.68, L.yCupRim + 0.005 * S]
    ];
    const lipGoldMesh = markNamedPart(makeMesh('teacup_lip_gold', makeLatheProfile(lipGoldPts, segHero, null, 55), matGold));
    animGroup.add(lipGoldMesh);

    const footGoldPts = [
        [L.rFoot - 0.03 * S, L.yCupBase + 0.09 * S],
        [L.rFoot + 0.055 * S, L.yCupBase + 0.09 * S],
        [L.rFoot + 0.055 * S, L.yCupBase + 0.145 * S],
        [L.rFoot - 0.02 * S, L.yCupBase + 0.155 * S],
        [L.rFoot - 0.03 * S, L.yCupBase + 0.09 * S]
    ];
    const footGoldMesh = makeMesh('teacup_foot_gold', makeLatheProfile(footGoldPts, segHero, null, 50), matGold);
    animGroup.add(footGoldMesh);

    const waistBandY = L.yCupBase + L.cupH * 0.30;
    const rWaist = L.rBelly * 0.805;
    const waistBandPts = [
        [rWaist - 0.02 * S, waistBandY - 0.045 * S],
        [rWaist + 0.025 * S, waistBandY - 0.03 * S],
        [rWaist + 0.032 * S, waistBandY + 0.03 * S],
        [rWaist - 0.01 * S, waistBandY + 0.05 * S],
        [rWaist - 0.02 * S, waistBandY - 0.045 * S]
    ];
    const waistBandMesh = makeMesh('teacup_waist_trim_band', makeLatheProfile(waistBandPts, segHero, null, 50), matTrim);
    animGroup.add(waistBandMesh);

    const beadGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        if (Math.abs(Math.sin(ang)) < 0.25 && Math.cos(ang) > 0.8) continue;
        const bead = makeMesh(`teacup_waist_bead_${i + 1}`, beadGeo, matGold);
        bead.position.set(Math.cos(ang) * (rWaist + 0.025 * S), waistBandY, Math.sin(ang) * (rWaist + 0.025 * S));
        animGroup.add(bead);
    }
    beadGeo.dispose();

    // 4. Sculpted Ear-Scroll Ceramic Handle (+X Asymmetric Hero Silhouette)
    const handlePts = [
        [L.rBelly * 0.88, L.yCupBase + L.cupH * 0.82, 0],
        [L.rRim * 1.16, L.yCupBase + L.cupH * 0.90, 0],
        [L.rRim * 1.44, L.yCupBase + L.cupH * 0.80, 0],
        [L.rRim * 1.48, L.yCupBase + L.cupH * 0.56, 0],
        [L.rRim * 1.28, L.yCupBase + L.cupH * 0.34, 0],
        [L.rBelly * 0.96, L.yCupBase + L.cupH * 0.24, 0],
        [L.rBelly * 0.76, L.yCupBase + L.cupH * 0.22, 0]
    ];
    const handleRadii = [0.115 * S, 0.125 * S, 0.135 * S, 0.115 * S, 0.100 * S, 0.105 * S, 0.110 * S];
    const handleGeo = makeTaperedTube(handlePts, handleRadii, lodSeg(22, 14), lodSeg(12, 8), {
        profile: 'd_trim', aspect: 1.32, normalHint: [0, 0, 1], capEnds: true
    });
    const handleMesh = markNamedPart(makeMesh('teacup_handle', handleGeo, matCeramic));
    animGroup.add(handleMesh);

    const handleStripeGeo = makeTaperedTube([
        [L.rRim * 1.16, L.yCupBase + L.cupH * 0.94, 0],
        [L.rRim * 1.47, L.yCupBase + L.cupH * 0.83, 0],
        [L.rRim * 1.52, L.yCupBase + L.cupH * 0.56, 0],
        [L.rRim * 1.32, L.yCupBase + L.cupH * 0.33, 0]
    ], [0.032 * S, 0.042 * S, 0.038 * S, 0.028 * S], lodSeg(16, 10), 8, { capEnds: true });
    animGroup.add(makeMesh('teacup_handle_gold_spine', handleStripeGeo, matGold));

    const thumbCurl = makeMesh('teacup_handle_thumb_curl', makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.15, scaleY: 0.9, scaleZ: 0.9 }), matGold);
    thumbCurl.position.set(L.rRim * 1.34, L.yCupBase + L.cupH * 0.90, 0);
    animGroup.add(thumbCurl);

    const collarTop = makeMesh('teacup_handle_collar_top', makeRoundedBox(0.14 * S, 0.26 * S, 0.28 * S, 0.04 * S, 2, 2.4), matGold);
    collarTop.position.set(L.rBelly * 0.99, L.yCupBase + L.cupH * 0.82, 0);
    animGroup.add(collarTop);

    const collarBot = makeMesh('teacup_handle_collar_bot', makeRoundedBox(0.14 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.4), matGold);
    collarBot.position.set(L.rBelly * 0.84, L.yCupBase + L.cupH * 0.24, 0);
    animGroup.add(collarBot);

    // 5. Interior Tea Liquid, Swirl Foam, Floating Lemon & Chamomile Blossom (Top-Down Hero)
    const rTeaSurface = rInnerRim * 0.955;
    const teaPts = [
        [0, L.yTea - 0.08 * S], [rTeaSurface, L.yTea - 0.08 * S],
        [rTeaSurface, L.yTea], [rTeaSurface * 0.82, L.yTea + 0.015 * S], [0, L.yTea + 0.018 * S]
    ];
    const teaMesh = markNamedPart(makeMesh('teacup_tea_liquid', makeLatheProfile(teaPts, segHero, null, 60), matTea));
    animGroup.add(teaMesh);

    const swirlPts = [];
    for (let k = 0; k <= 16; k++) {
        const t = k / 16;
        const ang = t * Math.PI * 2.4;
        const rSwirl = (0.14 + t * 0.56) * rTeaSurface;
        swirlPts.push([Math.cos(ang) * rSwirl, L.yTea + 0.018 * S, Math.sin(ang) * rSwirl]);
    }
    const swirlRadii = swirlPts.map((_, idx) => (0.045 - (idx / 16) * 0.026) * S);
    const teaSwirl = makeMesh('teacup_tea_foam_swirl', makeTaperedTube(swirlPts, swirlRadii, lodSeg(18, 12), 8, { capEnds: true }), matCream);
    animGroup.add(teaSwirl);

    const lemonX = 0.26 * L.rRim, lemonZ = -0.18 * L.rRim;
    const lemonPts = [
        [0, -0.028 * S], [0.28 * S, -0.028 * S], [0.29 * S, 0], [0.28 * S, 0.028 * S], [0, 0.028 * S]
    ];
    const lemonSlice = markNamedPart(makeMesh('teacup_lemon_slice', makeLatheProfile(lemonPts, 18, null, 45), matLemon));
    lemonSlice.position.set(lemonX, L.yTea + 0.026 * S, lemonZ);
    lemonSlice.rotation.set(0.06, 0.4, -0.08);
    animGroup.add(lemonSlice);

    const lemonCore = makeMesh('teacup_lemon_pith', makeLatheProfile([[0, -0.031 * S], [0.23 * S, -0.031 * S], [0.23 * S, 0.031 * S], [0, 0.031 * S]], 16, null, 45), matCream);
    lemonCore.position.copy(lemonSlice.position);
    lemonCore.rotation.copy(lemonSlice.rotation);
    animGroup.add(lemonCore);

    const blosX = -0.18 * L.rRim, blosZ = 0.22 * L.rRim;
    const blosCenter = makeMesh('teacup_blossom_center', makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1, scaleY: 0.65, scaleZ: 1 }), matGlow);
    blosCenter.position.set(blosX, L.yTea + 0.035 * S, blosZ);
    animGroup.add(blosCenter);
    const petalGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 0.72, scaleY: 0.42, scaleZ: 1.45 });
    for (let p = 0; p < 6; p++) {
        const pa = (p / 6) * Math.PI * 2;
        const petal = makeMesh(`teacup_blossom_petal_${p + 1}`, petalGeo, matCeramic);
        petal.position.set(blosX + Math.cos(pa) * 0.13 * S, L.yTea + 0.024 * S, blosZ + Math.sin(pa) * 0.13 * S);
        petal.rotation.y = -pa + Math.PI * 0.5;
        animGroup.add(petal);
    }
    petalGeo.dispose();

    const leafGeo = makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.58, scaleY: 0.25, scaleZ: 1.55 });
    for (const [li, lx, lz, lry] of [[1, lemonX + 0.20 * S, lemonZ + 0.14 * S, 0.75], [2, lemonX + 0.10 * S, lemonZ + 0.23 * S, -0.35]]) {
        const leaf = makeMesh(`teacup_mint_leaf_${li}`, leafGeo, matGrass);
        leaf.position.set(lx, L.yTea + 0.034 * S, lz);
        leaf.rotation.set(0.08, lry, 0.06);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    // 6. Front (+Z) & Back (-Z) Raised Porcelain Medallion Plaques + 512px Filigree Decals
    const plaqueY = L.yCupBase + L.cupH * 0.57;
    const plaqueZDist = L.rBelly * 0.955;
    const plaqueW = 0.72 * S;
    const plaqueH = 0.72 * S;
    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.14 * S, 0.16 * S, 2, 2.5));
    const frontPlaque = markNamedPart(makeMesh('teacup_front_plaque', plaqueFrameGeo, matGold));
    frontPlaque.position.set(0, plaqueY, plaqueZDist);
    frontPlaque.rotation.x = -0.14;
    animGroup.add(frontPlaque);

    const backPlaque = markNamedPart(makeMesh('teacup_back_plaque', plaqueFrameGeo, matGold));
    backPlaque.position.set(0, plaqueY, -plaqueZDist);
    backPlaque.rotation.x = 0.14;
    animGroup.add(backPlaque);
    plaqueFrameGeo.dispose();

    const crestMat = makeCanvasDecal('mat_teacup_filigree_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
            bgColor: pal.motifBg, primaryColor: pal.gold, accentColor: pal.trim
        });
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = Math.round(w * 0.035);
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.30, metalness: 0.22 });

    mountSurfaceDecal('teacup_front_medallion', frontPlaque, crestMat, [plaqueW * 0.84, plaqueH * 0.84], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('teacup_back_medallion', backPlaque, crestMat, [plaqueW * 0.84, plaqueH * 0.84], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 7. Front Fairytale Biscuit Steps & Garden Hedge Tufts (Clamped Inside Plinth)
    const step1 = makeMesh('teacup_front_step_1', makeRoundedBox(0.92 * S, 0.12 * S, 0.36 * S, 0.04 * S, 2, 2.5), matCream);
    step1.position.set(0, L.plinthH + 0.055 * S, L.rSaucer + 0.06 * S);
    const step2 = makeMesh('teacup_front_step_2', makeRoundedBox(0.76 * S, 0.10 * S, 0.28 * S, 0.035 * S, 2, 2.5), matTrim);
    step2.position.set(0, L.plinthH + 0.135 * S, L.rSaucer - 0.06 * S);
    animGroup.add(step1, step2);

    const bushGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.78, scaleZ: 1.15 });
    for (const [bi, bx, bz, bs] of [
        [1, -L.rSaucer * 0.72, L.rSaucer * 0.74, 1.0],
        [2, L.rSaucer * 0.76, -L.rSaucer * 0.68, 0.92],
        [3, -L.rSaucer * 0.78, -L.rSaucer * 0.64, 0.86]
    ]) {
        const bush = makeMesh(`teacup_garden_bush_${bi}`, bushGeo, matGrass);
        bush.position.set(bx, L.plinthH + 0.14 * S * bs, bz);
        bush.scale.setScalar(bs);
        bush.rotation.y = rand() * Math.PI * 2;
        animGroup.add(bush);
    }
    bushGeo.dispose();

    // 8. Structure Toggle: Giant Stirring Spoon, Sugar Cubes, Macaron Cushion, Tea-Bag Tag & Handle Lantern
    if (hasSpoonAndTreats) {
        // Giant Tilted Brass Stirring Spoon (-X side, leaning cleanly over rim)
        const spoonPts = [
            [-L.rRim * 0.30, L.yTea - 0.24 * S, -0.08 * S],
            [-L.rRim * 0.62, L.yTea + 0.06 * S, -0.05 * S],
            [-L.rRim * 0.98, L.yCupRim + 0.04 * S, -0.02 * S],
            [-L.rRim * 1.26, L.yCupRim + 0.56 * S, 0.01 * S],
            [-L.rRim * 1.44, L.yCupRim + 0.96 * S, 0.02 * S]
        ];
        const spoonStemGeo = makeTaperedTube(spoonPts, [0.048 * S, 0.044 * S, 0.048 * S, 0.062 * S, 0.075 * S], lodSeg(18, 12), 10, {
            profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1], capEnds: true
        });
        const spoonStem = markNamedPart(makeMesh('teacup_giant_spoon_stem', spoonStemGeo, matGold));
        animGroup.add(spoonStem);

        const spoonBowl = makeMesh('teacup_giant_spoon_bowl', makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.92, scaleY: 0.36, scaleZ: 1.35 }), matGold);
        spoonBowl.position.set(-L.rRim * 0.26, L.yTea - 0.22 * S, -0.08 * S);
        spoonBowl.rotation.set(0.15, 0.2, -0.58);
        animGroup.add(spoonBowl);

        const spoonFinial = makeMesh('teacup_spoon_finial', makeSmoothBlob(0.14 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.1, scaleY: 1.2, scaleZ: 0.65 }), matTrim);
        spoonFinial.position.set(-L.rRim * 1.46, L.yCupRim + 1.00 * S, 0.02 * S);
        spoonFinial.rotation.z = 0.42;
        animGroup.add(spoonFinial);

        // Stacked Sugar Cubes on Front-Left Saucer Deck
        const sugarSize = 0.28 * S;
        const sugarGeo = bakeConvexEdgeHighlight(makeRoundedBox(sugarSize, sugarSize, sugarSize, 0.036 * S, 2, 2.4));
        const sugX = -L.rSaucer * 0.52, sugZ = L.rSaucer * 0.46;
        const sugar1 = markNamedPart(makeMesh('teacup_sugar_cube_1', sugarGeo, matSugar));
        sugar1.position.set(sugX, L.ySaucerDeck + sugarSize * 0.46, sugZ);
        sugar1.rotation.y = 0.22;
        const sugar2 = makeMesh('teacup_sugar_cube_2', sugarGeo, matSugar);
        sugar2.position.set(sugX - 0.30 * S, L.ySaucerDeck + sugarSize * 0.46, sugZ - 0.08 * S);
        sugar2.rotation.y = -0.34;
        const sugar3 = makeMesh('teacup_sugar_cube_3', sugarGeo, matSugar);
        sugar3.position.set(sugX - 0.14 * S, L.ySaucerDeck + sugarSize * 1.42, sugZ - 0.03 * S);
        sugar3.rotation.y = 0.58;
        animGroup.add(sugar1, sugar2, sugar3);
        sugarGeo.dispose();

        // Giant Fairytale Macaron Cushion on Front-Right Saucer Deck
        const macX = L.rSaucer * 0.54, macZ = L.rSaucer * 0.44;
        const rMac = 0.32 * S;
        const macBot = markNamedPart(makeMesh('teacup_macaron_bot', makeLatheProfile([[0, 0], [rMac * 0.94, 0], [rMac, 0.06 * S], [rMac * 0.96, 0.11 * S], [0, 0.11 * S]], 20, null, 50), matMacaron));
        macBot.position.set(macX, L.ySaucerDeck - 0.01 * S, macZ);
        const macCream = makeMesh('teacup_macaron_cream', makeLatheProfile([[0, 0], [rMac * 0.92, 0], [rMac * 0.95, 0.05 * S], [rMac * 0.92, 0.10 * S], [0, 0.10 * S]], 20, null, 50), matCream);
        macCream.position.set(macX, L.ySaucerDeck + 0.095 * S, macZ);
        const macTop = makeMesh('teacup_macaron_top', makeLatheProfile([[0, 0], [rMac, 0], [rMac * 0.96, 0.08 * S], [rMac * 0.72, 0.14 * S], [0, 0.155 * S]], 20, null, 55), matMacaron);
        macTop.position.set(macX, L.ySaucerDeck + 0.185 * S, macZ);
        animGroup.add(macBot, macCream, macTop);

        // Dangling Tea-Bag String & Parchment Tag (Front-Right Rim)
        const tagAng = Math.PI * 0.24;
        const cA = Math.cos(tagAng), sA = Math.sin(tagAng);
        const cordPts = [
            [cA * (rInnerRim * 0.78), L.yTea, sA * (rInnerRim * 0.78)],
            [cA * (rInnerRim * 0.94), L.yCupRim + 0.04 * S, sA * (rInnerRim * 0.94)],
            [cA * (L.rRim * 1.07), L.yCupRim + 0.02 * S, sA * (L.rRim * 1.07)],
            [cA * (L.rRim * 1.08), L.yCupRim - 0.34 * S, sA * (L.rRim * 1.08)],
            [cA * (L.rRim * 1.04), L.yCupRim - 0.62 * S, sA * (L.rRim * 1.04)]
        ];
        const cordMesh = makeMesh('teacup_teabag_string', makeTaperedTube(cordPts, 0.016 * S, 14, 6, { capEnds: true }), matCream);
        animGroup.add(cordMesh);

        const tagPts2D = [[-0.14 * S, -0.18 * S], [0.14 * S, -0.18 * S], [0.14 * S, 0.08 * S], [0.06 * S, 0.18 * S], [-0.06 * S, 0.18 * S], [-0.14 * S, 0.08 * S]];
        const tagMesh = markNamedPart(makeMesh('teacup_teabag_tag', makeBeveledExtrude(tagPts2D, 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.015 * S }), matCream));
        tagMesh.position.set(cA * (L.rRim * 1.05), L.yCupRim - 0.74 * S, sA * (L.rRim * 1.05));
        tagMesh.rotation.y = Math.PI * 0.5 - tagAng;
        animGroup.add(tagMesh);

        const tagDecalMat = makeCanvasDecal('mat_teacup_teabag_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.cream;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.gold;
            ctx2d.lineWidth = Math.round(w * 0.05);
            ctx2d.strokeRect(w * 0.10, h * 0.10, w * 0.80, h * 0.80);
            ctx2d.fillStyle = pal.trim;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.48, w * 0.22, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = `bold ${Math.round(w * 0.20)}px sans-serif`;
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('TEA', w * 0.5, h * 0.49, w * 0.42);
        }, { width: 256, height: 256, roughness: 0.60, metalness: 0.02 });
        mountSurfaceDecal('teacup_teabag_label', tagMesh, tagDecalMat, [0.22 * S, 0.24 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        // Hanging Fairytale Glow Lantern Suspended from Outer Handle Scroll (+X)
        const lanX = L.rRim * 1.54, lanTopY = L.yCupBase + L.cupH * 0.58;
        makeStrutBetween('teacup_lantern_chain', [L.rRim * 1.46, L.yCupBase + L.cupH * 0.66, 0], [lanX, lanTopY + 0.02 * S, 0], 0.018 * S, matGold, { parent: animGroup, embed: 0.025 * S });
        const lanCap = makeMesh('teacup_lantern_cap', makeLatheProfile([[0, 0], [0.16 * S, 0], [0.11 * S, 0.07 * S], [0.04 * S, 0.11 * S], [0, 0.11 * S]], 14, null, 45), matGold);
        lanCap.position.set(lanX, lanTopY - 0.06 * S, 0);
        const lanGlass = markNamedPart(makeMesh('teacup_lantern_glass', makeLatheProfile([[0, 0], [0.11 * S, 0], [0.14 * S, 0.11 * S], [0.11 * S, 0.22 * S], [0, 0.22 * S]], 14, null, 55), matGlow, false));
        lanGlass.position.set(lanX, lanTopY - 0.27 * S, 0);
        const lanBase = makeMesh('teacup_lantern_base', makeLatheProfile([[0, 0], [0.06 * S, 0], [0.13 * S, 0.05 * S], [0.13 * S, 0.08 * S], [0, 0.08 * S]], 14, null, 45), matGold);
        lanBase.position.set(lanX, lanTopY - 0.33 * S, 0);
        animGroup.add(lanCap, lanGlass, lanBase);
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rSaucer + 0.24 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.yTea + 0.04 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('cup_slot', animGroup, [L.rSaucer * 0.54, L.ySaucerDeck, L.rSaucer * 0.44], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    addAutoCollider([plinthMesh, saucerMesh], { name: 'col_teacup_saucer_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([cupBodyMesh, handleMesh], { name: 'col_teacup_bowl', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}