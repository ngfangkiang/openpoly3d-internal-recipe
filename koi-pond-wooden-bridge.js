// Asset: koi_pond_wooden_bridge | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Traditional Japanese arched wooden drum bridge (taiko-bashi) over a miniature stone-rimmed koi pond diorama.
// Features carved vermilion/hinoki balustrades, brass giboshi finials, East Asian wadang crest medallions, koi fish, lily pads, and a glowing ishidoro stone lantern.

export const meta = {
    id: 'koi_pond_wooden_bridge',
    name: 'Koi Pond Wooden Bridge',
    pack: 'feudal_japan',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['garden_diorama', 'walkable_bridge', 'night_lanterns', 'equippable_sockets'],
    sceneTags: ['bridge', 'koi_pond', 'japanese_garden', 'taiko_bashi', 'feudal_japan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vermilion_lacquer', options: ['vermilion_lacquer', 'aged_hinoki', 'autumn_maple'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.92, min: 0.62, max: 1.22, step: 0.15 },
        bridgeSpan: { type: 'number', group: 'proportion', default: 4.2, min: 3.6, max: 4.8, step: 0.3 },
        hasLanternAndKoi: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vermilion Taiko-Bashi', values: { colorway: 'vermilion_lacquer', accentColor: '', archHeight: 0.92, bridgeSpan: 4.2, hasLanternAndKoi: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Garden Footbridge', values: { colorway: 'aged_hinoki', accentColor: '', archHeight: 0.62, bridgeSpan: 3.6, hasLanternAndKoi: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Drum Bridge', values: { colorway: 'vermilion_lacquer', accentColor: '#FFB84D', archHeight: 1.22, bridgeSpan: 4.8, hasLanternAndKoi: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonlit Koi Lantern', values: { colorway: 'autumn_maple', accentColor: '#FF9E2C', archHeight: 1.07, bridgeSpan: 4.5, hasLanternAndKoi: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Low Cedar Crossing', values: { colorway: 'aged_hinoki', accentColor: '#FF9E2C', archHeight: 0.77, bridgeSpan: 4.5, hasLanternAndKoi: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stone_garden_lantern', 'japanese_maple_tree', 'zen_tea_pavilion', 'bamboo_shishi_odoshi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vermilion_lacquer', 'aged_hinoki', 'autumn_maple'], 'vermilion_lacquer');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.62, 1.22, 0.92);
    const bridgeSpan = clamp(options.bridgeSpan, 3.6, 4.8, 4.2);
    const hasLanternAndKoi = options.hasLanternAndKoi !== undefined ? Boolean(options.hasLanternAndKoi) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, archHeight, bridgeSpan, hasLanternAndKoi, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vermilion_lacquer: {
            rail: '#C93B32', deck: '#9C6B3F', timber: '#6E4726', stone: '#7A828E',
            moss: '#4F8F46', water: '#2C8C88', bed: '#214E52', brass: '#D4A24C',
            foliage: '#4C9A42', koiA: '#F25C2A', koiB: '#F4B83A', lotus: '#F28AA8', glow: '#FF9E2C'
        },
        aged_hinoki: {
            rail: '#8E6139', deck: '#B58858', timber: '#5C3C20', stone: '#7C8288',
            moss: '#528A4A', water: '#2D858E', bed: '#224A50', brass: '#C8A054',
            foliage: '#3F8346', koiA: '#E85A34', koiB: '#F7E7CE', lotus: '#F6A5BC', glow: '#FFAE42'
        },
        autumn_maple: {
            rail: '#B8332A', deck: '#8B5B36', timber: '#54351E', stone: '#6E747E',
            moss: '#638C3E', water: '#26787E', bed: '#1D4248', brass: '#D9A648',
            foliage: '#C84B28', koiA: '#F56426', koiB: '#F5C443', lotus: '#F492AD', glow: '#FF9426'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.vermilion_lacquer;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthWVal = (bridgeSpan + 1.55) * S;
    const plinthDVal = 3.85 * S;
    const plinthHVal = 0.28 * S;
    const basinHVal = 0.24 * S;
    const spanVal = bridgeSpan * S;
    const halfSpanVal = spanVal * 0.5;
    const bankTopYVal = plinthHVal + basinHVal + 0.04 * S;

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.4,
        plinthW: plinthWVal,
        plinthD: plinthDVal,
        plinthH: plinthHVal,
        pondW: plinthWVal - 0.24 * S,
        pondD: plinthDVal - 0.24 * S,
        basinH: basinHVal,
        basinBorder: 0.32 * S,
        basinRecess: 0.18 * S,
        bedY: plinthHVal + basinHVal - 0.16 * S,
        waterY: plinthHVal + basinHVal - 0.04 * S,
        bankTopY: bankTopYVal,
        span: spanVal,
        halfSpan: halfSpanVal,
        archH: archHeight * S,
        bridgeW: 1.56 * S,
        plankThick: 0.085 * S,
        railH: 0.72 * S,
        postW: 0.115 * S,
        hasLanternAndKoi: hasLanternAndKoi ? 1 : 0
    });

    const matRail = makeMat('mat_bridge_lacquer', 'primary_surface', { color: pal.rail, roughness: 0.42, metalness: 0.06, microKind: 'wood' });
    const matDeck = makeMat('mat_bridge_deck', 'wood_natural', { color: pal.deck, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matTimber = makeMat('mat_bridge_timber', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matStone = makeMat('mat_pond_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matMoss = makeMat('mat_pond_moss', 'primary_surface', { color: pal.moss, roughness: 0.84, metalness: 0.02 });
    const matFoliage = makeMat('mat_garden_foliage', 'primary_surface', { color: pal.foliage, roughness: 0.80, metalness: 0.02 });
    const matBed = makeMat('mat_pond_bed', 'stone_mineral', { color: pal.bed, roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matWater = makeMat('mat_pond_water', 'glass_clear', {
        color: pal.water, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88 });
    const matKoiA = makeMat('mat_koi_vermilion', 'organic_skin', { color: pal.koiA, roughness: 0.34, metalness: 0.04 });
    const matKoiB = makeMat('mat_koi_gold', 'organic_skin', { color: pal.koiB, roughness: 0.34, metalness: 0.04 });
    const matKoiWhite = makeMat('mat_koi_cream', 'organic_skin', { color: '#FFF6E8', roughness: 0.36, metalness: 0.03 });
    const matLotus = makeMat('mat_lotus_petal', 'cloth_accent', { color: pal.lotus, roughness: 0.48, metalness: 0.02 });
    const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.04,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vermilion_lacquer;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_lacquer) matByName.mat_bridge_lacquer.color.set(p.rail);
        if (matByName.mat_bridge_deck) matByName.mat_bridge_deck.color.set(p.deck);
        if (matByName.mat_bridge_timber) matByName.mat_bridge_timber.color.set(p.timber);
        if (matByName.mat_pond_stone) matByName.mat_pond_stone.color.set(p.stone);
        if (matByName.mat_pond_moss) matByName.mat_pond_moss.color.set(p.moss);
        if (matByName.mat_garden_foliage) matByName.mat_garden_foliage.color.set(p.foliage);
        if (matByName.mat_pond_water) matByName.mat_pond_water.color.set(p.water);
        if (matByName.mat_pond_bed) matByName.mat_pond_bed.color.set(p.bed);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_koi_vermilion) matByName.mat_koi_vermilion.color.set(p.koiA);
        if (matByName.mat_koi_gold) matByName.mat_koi_gold.color.set(p.koiB);
        if (matByName.mat_lotus_petal) matByName.mat_lotus_petal.color.set(p.lotus);
        if (matByName.mat_lantern_glow) {
            matByName.mat_lantern_glow.color.set(g);
            setDayEmissive(matByName.mat_lantern_glow, g, 0.22);
            setNightEmissive(matByName.mat_lantern_glow, g, 1.55);
        }
    });

    const evalArchY = (x) => {
        const u = clamp(x / L.halfSpan, -1, 1, 0);
        return L.bankTopY + L.archH * (1 - u * u);
    };
    const evalArchSlope = (x) => {
        const u = clamp(x / L.halfSpan, -1, 1, 0);
        return (-2 * L.archH * u) / L.halfSpan;
    };

    // 1. Miniature Diorama Plinth & Recessed Koi Pond Basin
    const plinth = markNamedPart(makeMesh(
        'pond_base_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, L.smooth),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const pondBasin = markNamedPart(makeMesh(
        'pond_stone_basin',
        makeRecessedPanel(L.pondW, L.basinH, L.pondD, L.basinBorder, L.basinRecess, 0.04 * S, { upAxis: '+y' }),
        matStone
    ));
    pondBasin.position.set(0, L.plinthH + L.basinH * 0.5 - 0.015 * S, 0);
    animGroup.add(pondBasin);

    const innerWaterW = L.pondW - L.basinBorder * 2 + 0.04 * S;
    const innerWaterD = L.pondD - L.basinBorder * 2 + 0.04 * S;
    const pondBed = makeMesh(
        'pond_gravel_bed',
        makeRoundedBox(innerWaterW, 0.05 * S, innerWaterD, 0.015 * S, 1, 2.5),
        matBed
    );
    pondBed.position.set(0, L.bedY, 0);
    animGroup.add(pondBed);

    const waterSurface = markNamedPart(makeMesh(
        'pond_water_surface',
        makeRoundedBox(innerWaterW - 0.02 * S, 0.03 * S, innerWaterD - 0.02 * S, 0.01 * S, 1, 2.5),
        matWater,
        false
    ));
    waterSurface.position.set(0, L.waterY, 0);
    animGroup.add(waterSurface);

    // 2. Left & Right Mossy Banks & Stone Bridge Abutments
    const bankW = 1.02 * S;
    const bankGeo = makeRoundedBox(bankW, 0.16 * S, L.pondD - 0.22 * S, 0.06 * S, 2, 2.4);
    const abutmentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, L.bridgeW + 0.22 * S, 0.04 * S, 2, 2.5));
    for (const sgn of [-1, 1]) {
        const bankX = sgn * (L.pondW * 0.5 - bankW * 0.5 - 0.04 * S);
        const bank = markNamedPart(makeMesh(`pond_bank_${sgn > 0 ? 'r' : 'l'}`, bankGeo, matMoss));
        bank.position.set(bankX, L.plinthH + L.basinH - 0.02 * S, 0);
        animGroup.add(bank);

        const abut = markNamedPart(makeMesh(`bridge_abutment_${sgn > 0 ? 'r' : 'l'}`, abutmentGeo, matStone));
        abut.position.set(sgn * (L.halfSpan + 0.10 * S), L.bankTopY - 0.08 * S, 0);
        animGroup.add(abut);
    }
    bankGeo.dispose();
    abutmentGeo.dispose();

    // 3. Arched Wooden Bridge Stringer Beams, Center Spine & Knee Braces
    const archSamples = 17;
    const archCurvePts = [];
    for (let i = 0; i <= archSamples; i++) {
        const t = i / archSamples;
        const x = -L.halfSpan - 0.08 * S + t * (L.span + 0.16 * S);
        archCurvePts.push([x, evalArchY(x) - 0.075 * S, 0]);
    }

    const stringerGeo = makeTaperedTube(archCurvePts, 0.095 * S, 22, 8, {
        profile: 'rect', aspect: 1.55, normalHint: [0, 1, 0], capEnds: true
    });
    for (const sgn of [-1, 1]) {
        const beam = markNamedPart(makeMesh(`bridge_stringer_${sgn > 0 ? 'f' : 'b'}`, stringerGeo, matTimber));
        beam.position.set(0, 0, sgn * (L.bridgeW * 0.39));
        animGroup.add(beam);
    }
    stringerGeo.dispose();

    const spineGeo = makeTaperedTube(archCurvePts, 0.075 * S, 20, 8, {
        profile: 'rect', aspect: 1.35, normalHint: [0, 1, 0], capEnds: true
    });
    const centerSpine = makeMesh('bridge_center_spine', spineGeo, matTimber);
    animGroup.add(centerSpine);

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pA = [sx * (L.halfSpan - 0.06 * S), L.bankTopY - 0.12 * S, sz * (L.bridgeW * 0.37)];
            const braceX = sx * (L.halfSpan * 0.56);
            const pB = [braceX, evalArchY(braceX) - 0.10 * S, sz * (L.bridgeW * 0.37)];
            makeStrutBetween(`bridge_knee_brace_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, pA, pB, 0.055 * S, matTimber, {
                parent: animGroup, embed: 0.03 * S, radialSeg: 8
            });
        }
    }

    // 4. Individual Arched Deck Planks with Subtle Artisan Micro-Tilt
    const plankCount = Math.round(clamp(bridgeSpan * 3.4, 13, 17, 15));
    const plankW = (L.span / plankCount) * 0.86;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW, L.plankThick, L.bridgeW, 0.018 * S, 1, 2.5));
    for (let i = 0; i < plankCount; i++) {
        const u = -1 + (i + 0.5) / plankCount * 2;
        const px = u * L.halfSpan;
        const py = evalArchY(px) + L.plankThick * 0.42;
        const slopeAng = Math.atan(evalArchSlope(px));
        const plank = makeMesh(`bridge_plank_${i + 1}`, plankGeo, matDeck);
        plank.position.set(px, py, (rand() - 0.5) * 0.014 * S);
        plank.rotation.set((rand() - 0.5) * 0.018, 0, slopeAng);
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // 5. Carved Lacquer Newel Posts, Brass Giboshi Finials, Arched Handrails & Balusters
    const postUs = [-0.94, -0.47, 0, 0.47, 0.94];
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.railH + 0.12 * S, L.postW, 0.022 * S, 1, 2.5));
    const postCollarGeo = makeRoundedBox(L.postW + 0.03 * S, 0.06 * S, L.postW + 0.03 * S, 0.014 * S, 1, 2.5);

    const rFinial = L.postW * 0.62;
    const giboshiGeo = makeLatheProfile([
        [0, 0],
        [rFinial * 0.98, 0],
        [rFinial * 1.02, 0.032 * S],
        [rFinial * 0.72, 0.062 * S],
        [rFinial * 0.96, 0.115 * S],
        [rFinial * 0.76, 0.165 * S],
        [rFinial * 0.34, 0.215 * S],
        [0, 0.245 * S]
    ], 10);

    const railCurveTop = [];
    const railCurveMid = [];
    for (let i = 0; i <= archSamples; i++) {
        const t = i / archSamples;
        const x = -L.halfSpan * 0.97 + t * (L.span * 0.97);
        const baseY = evalArchY(x) + L.plankThick;
        railCurveTop.push([x, baseY + L.railH - 0.03 * S, 0]);
        railCurveMid.push([x, baseY + L.railH * 0.48, 0]);
    }
    const topRailGeo = makeTaperedTube(railCurveTop, 0.052 * S, 20, 8, {
        profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0], capEnds: true
    });
    const midRailGeo = makeTaperedTube(railCurveMid, 0.036 * S, 20, 8, {
        profile: 'rect', aspect: 0.85, normalHint: [0, 1, 0], capEnds: true
    });

    const balusterGeo = makeRoundedBox(0.055 * S, L.railH * 0.56, 0.055 * S, 0.012 * S, 1, 2.5);

    for (const sz of [-1, 1]) {
        const railZ = sz * (L.bridgeW * 0.46);
        const sideTag = sz > 0 ? 'f' : 'b';

        const topRail = markNamedPart(makeMesh(`bridge_handrail_${sideTag}`, topRailGeo, matRail));
        topRail.position.set(0, 0, railZ);
        const midRail = makeMesh(`bridge_midrail_${sideTag}`, midRailGeo, matRail);
        midRail.position.set(0, 0, railZ);
        animGroup.add(topRail, midRail);

        for (let pi = 0; pi < postUs.length; pi++) {
            const px = postUs[pi] * L.halfSpan;
            const deckY = evalArchY(px) + L.plankThick;
            const postH = L.railH + 0.12 * S;
            const postCenterY = deckY + postH * 0.5 - 0.08 * S;

            const post = makeMesh(`bridge_post_${sideTag}_${pi + 1}`, postGeo, matRail);
            post.position.set(px, postCenterY, railZ);
            animGroup.add(post);

            const collar = makeMesh(`bridge_post_collar_${sideTag}_${pi + 1}`, postCollarGeo, matBrass);
            collar.position.set(px, deckY + L.railH + 0.02 * S, railZ);
            animGroup.add(collar);

            const finial = makeMesh(`bridge_giboshi_${sideTag}_${pi + 1}`, giboshiGeo, matBrass);
            finial.position.set(px, deckY + L.railH + 0.04 * S, railZ);
            animGroup.add(finial);

            if (pi < postUs.length - 1) {
                for (const frac of [0.33, 0.67]) {
                    const bx = (postUs[pi] + (postUs[pi + 1] - postUs[pi]) * frac) * L.halfSpan;
                    const by = evalArchY(bx) + L.plankThick + L.railH * 0.24;
                    const bal = makeMesh(`bridge_baluster_${sideTag}_${pi + 1}_${frac > 0.5 ? 2 : 1}`, balusterGeo, matTimber);
                    bal.position.set(bx, by, railZ);
                    animGroup.add(bal);
                }
            }
        }
    }
    postGeo.dispose(); postCollarGeo.dispose(); giboshiGeo.dispose();
    topRailGeo.dispose(); midRailGeo.dispose(); balusterGeo.dispose();

    // 6. East Asian Wadang Crest Medallion Plaques (Both Front +Z and Back -Z Arch Centers)
    const crestDecalMat = makeCanvasDecal('mat_bridge_wadang_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.rail, primaryColor: pal.brass, accentColor: '#FFF4DA'
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, clipCircle: true });

    const plaqueGeo = makeLatheProfile([
        [0, -0.025 * S], [0.18 * S, -0.025 * S], [0.19 * S, 0], [0.175 * S, 0.025 * S], [0, 0.025 * S]
    ], 16);
    plaqueGeo.rotateX(Math.PI * 0.5);

    const archPeakY = evalArchY(0) + L.plankThick + L.railH * 0.48;
    for (const sz of [-1, 1]) {
        const plaque = markNamedPart(makeMesh(`bridge_crest_plaque_${sz > 0 ? 'f' : 'b'}`, plaqueGeo, matBrass));
        plaque.position.set(0, archPeakY, sz * (L.bridgeW * 0.46 + 0.055 * S));
        animGroup.add(plaque);
        mountSurfaceDecal(`bridge_crest_decal_${sz > 0 ? 'f' : 'b'}`, plaque, crestDecalMat, [0.30 * S, 0.30 * S], {
            face: sz > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
        });
    }
    plaqueGeo.dispose();

    // 7. Shoreline Mossy Boulders & Vinyl Cloud-Puff Garden Shrubs (Strictly Clamped Inside Plinth)
    const maxPropX = L.plinthW * 0.5 - 0.34 * S;
    const maxPropZ = L.plinthD * 0.5 - 0.34 * S;
    const boulders = [
        { x: -L.pondW * 0.34, z: L.pondD * 0.32, r: 0.26 * S, sx: 1.35, sy: 0.72, sz: 1.12 },
        { x: -L.pondW * 0.24, z: L.pondD * 0.38, r: 0.19 * S, sx: 1.15, sy: 0.65, sz: 1.05 },
        { x: L.pondW * 0.28, z: -L.pondD * 0.34, r: 0.28 * S, sx: 1.40, sy: 0.78, sz: 1.10 },
        { x: L.pondW * 0.38, z: -L.pondD * 0.24, r: 0.21 * S, sx: 1.10, sy: 0.70, sz: 1.25 },
        { x: -L.pondW * 0.35, z: -L.pondD * 0.32, r: 0.23 * S, sx: 1.28, sy: 0.68, sz: 1.08 },
        { x: L.pondW * 0.14, z: L.pondD * 0.39, r: 0.18 * S, sx: 1.22, sy: 0.62, sz: 1.02 }
    ];
    for (let bi = 0; bi < boulders.length; bi++) {
        const b = boulders[bi];
        const bx = clamp(b.x, -maxPropX, maxPropX, 0);
        const bz = clamp(b.z, -maxPropZ, maxPropZ, 0);
        const rockGeo = makeSmoothBlob(b.r, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: b.sx, scaleY: b.sy, scaleZ: b.sz, seed: 31 + bi * 13 });
        const rock = makeMesh(`pond_boulder_${bi + 1}`, rockGeo, matStone);
        rock.position.set(bx, L.plinthH + L.basinH - 0.02 * S + b.r * b.sy * 0.42, bz);
        rock.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(rock);
    }

    const shrubs = [
        { x: -L.pondW * 0.39, z: -L.pondD * 0.30, r: 0.30 * S },
        { x: L.pondW * 0.37, z: -L.pondD * 0.33, r: 0.26 * S }
    ];
    for (let si = 0; si < shrubs.length; si++) {
        const sh = shrubs[si];
        const sx = clamp(sh.x, -maxPropX, maxPropX, 0);
        const sz = clamp(sh.z, -maxPropZ, maxPropZ, 0);
        const bushGeo = makeSmoothBlob(sh.r, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.22, scaleY: 0.86, scaleZ: 1.15, seed: 91 + si * 19 });
        const bush = makeMesh(`garden_shrub_${si + 1}`, bushGeo, matFoliage);
        bush.position.set(sx, L.bankTopY + sh.r * 0.58, sz);
        animGroup.add(bush);
    }

    // 8. Optional Hero Storytelling Layer: Stone Ishidoro Lantern, Swimming Koi, Lily Pads & Stepping Stones
    if (hasLanternAndKoi) {
        // 8A. Asymmetric Stone Garden Lantern (Ishidoro) on Front-Right Bank
        const lanX = clamp(L.pondW * 0.37, -maxPropX, maxPropX, L.pondW * 0.35);
        const lanZ = clamp(L.pondD * 0.31, -maxPropZ, maxPropZ, L.pondD * 0.30);
        const lanBaseY = L.bankTopY - 0.02 * S;

        const lanPedestal = markNamedPart(makeMesh(
            'ishidoro_pedestal',
            makeLatheProfile([
                [0, 0], [0.24 * S, 0], [0.22 * S, 0.08 * S], [0.13 * S, 0.14 * S],
                [0.10 * S, 0.42 * S], [0.18 * S, 0.48 * S], [0.22 * S, 0.54 * S], [0, 0.54 * S]
            ], 8),
            matStone
        ));
        lanPedestal.position.set(lanX, lanBaseY, lanZ);
        animGroup.add(lanPedestal);

        const fireboxY = lanBaseY + 0.54 * S;
        const fireboxH = 0.26 * S;
        const lanCore = markNamedPart(makeMesh(
            'ishidoro_glow_core',
            makeRoundedBox(0.18 * S, fireboxH - 0.02 * S, 0.18 * S, 0.03 * S, 1, 2.4),
            matGlow,
            false
        ));
        lanCore.position.set(lanX, fireboxY + fireboxH * 0.5, lanZ);
        animGroup.add(lanCore);

        const cornerPostGeo = makeRoundedBox(0.055 * S, fireboxH + 0.04 * S, 0.055 * S, 0.012 * S, 1, 2.5);
        for (const cx of [-1, 1]) {
            for (const cz of [-1, 1]) {
                const cp = makeMesh(`ishidoro_post_${cx > 0 ? 'r' : 'l'}_${cz > 0 ? 'f' : 'b'}`, cornerPostGeo, matStone);
                cp.position.set(lanX + cx * 0.125 * S, fireboxY + fireboxH * 0.5, lanZ + cz * 0.125 * S);
                animGroup.add(cp);
            }
        }
        cornerPostGeo.dispose();

        const lanRoofY = fireboxY + fireboxH - 0.01 * S;
        const lanRoof = markNamedPart(makeMesh(
            'ishidoro_roof',
            makeFlaredRoof(0.62 * S, 0.24 * S, 0.62 * S, 0.07 * S, 0.05 * S, { ridgeAxis: 'x' }),
            matStone
        ));
        lanRoof.position.set(lanX, lanRoofY, lanZ);
        animGroup.add(lanRoof);

        const lanFinial = makeMesh(
            'ishidoro_finial',
            makeLatheProfile([
                [0, 0], [0.08 * S, 0], [0.095 * S, 0.04 * S], [0.045 * S, 0.10 * S], [0, 0.14 * S]
            ], 8),
            matStone
        );
        lanFinial.position.set(lanX, lanRoofY + 0.22 * S, lanZ);
        animGroup.add(lanFinial);

        // 8B. Swimming Vinyl-Chibi Koi Fish Beneath Pond Surface
        const koiBodyGeo = makeLatheProfile([
            [0, -0.22 * S], [0.025 * S, -0.18 * S], [0.055 * S, -0.06 * S],
            [0.082 * S, 0.06 * S], [0.072 * S, 0.15 * S], [0.036 * S, 0.20 * S], [0, 0.22 * S]
        ], 10, [0.85, 1.0, 1.15]);
        koiBodyGeo.rotateX(Math.PI * 0.5);

        const koiTailGeo = makeBeveledExtrude([
            [0, 0], [-0.02 * S, -0.08 * S], [-0.12 * S, -0.11 * S],
            [-0.08 * S, 0], [-0.12 * S, 0.11 * S], [-0.02 * S, 0.08 * S]
        ], 0.018 * S, 0.004 * S, { axis: 'x' });

        const koiSpecs = [
            { x: -0.55 * S, z: 0.92 * S, yaw: 0.55, mat: matKoiA, finMat: matKoiWhite, sc: 1.05 },
            { x: 0.42 * S, z: 1.05 * S, yaw: -0.82, mat: matKoiB, finMat: matKoiWhite, sc: 0.92 },
            { x: -0.18 * S, z: -0.96 * S, yaw: 2.45, mat: matKoiWhite, finMat: matKoiA, sc: 0.96 }
        ];
        for (let ki = 0; ki < koiSpecs.length; ki++) {
            const ks = koiSpecs[ki];
            const koiY = L.waterY - 0.045 * S;
            const body = markNamedPart(makeMesh(`koi_fish_${ki + 1}`, koiBodyGeo, ks.mat));
            body.position.set(ks.x, koiY, ks.z);
            body.rotation.y = ks.yaw;
            body.scale.setScalar(ks.sc);
            animGroup.add(body);

            const tailOffsetZ = -0.21 * S * ks.sc;
            const tail = makeMesh(`koi_tail_${ki + 1}`, koiTailGeo, ks.finMat);
            tail.position.set(ks.x + Math.sin(ks.yaw) * tailOffsetZ, koiY, ks.z + Math.cos(ks.yaw) * tailOffsetZ);
            tail.rotation.y = ks.yaw + Math.PI * 0.5;
            tail.scale.setScalar(ks.sc);
            animGroup.add(tail);
        }
        koiBodyGeo.dispose();
        koiTailGeo.dispose();

        // 8C. Slotted Lily Pads & Stylized Lotus Blossoms
        const makeLilyPadPts = (rPad) => {
            const pts = [[0, 0]];
            const steps = 12;
            for (let i = 0; i <= steps; i++) {
                const a = 0.28 + (i / steps) * (Math.PI * 2 - 0.56);
                pts.push([Math.cos(a) * rPad, Math.sin(a) * rPad]);
            }
            return pts;
        };
        const padGeo = makeBeveledExtrude(makeLilyPadPts(0.22 * S), 0.022 * S, 0.006 * S, { axis: 'y' });
        const lotusGeo = makeLatheProfile([
            [0, 0], [0.065 * S, 0.01 * S], [0.105 * S, 0.055 * S], [0.075 * S, 0.105 * S], [0.025 * S, 0.13 * S], [0, 0.135 * S]
        ], 8);

        const padPositions = [
            { x: 0.72 * S, z: 0.88 * S, sc: 1.05, rot: 0.4, hasLotus: true },
            { x: 0.98 * S, z: 0.62 * S, sc: 0.78, rot: 2.1, hasLotus: false },
            { x: -0.95 * S, z: 0.78 * S, sc: 0.92, rot: -1.2, hasLotus: false },
            { x: -0.68 * S, z: -0.88 * S, sc: 1.10, rot: 1.6, hasLotus: true },
            { x: 0.62 * S, z: -0.98 * S, sc: 0.84, rot: -2.4, hasLotus: false }
        ];
        for (let li = 0; li < padPositions.length; li++) {
            const lp = padPositions[li];
            const pad = makeMesh(`lily_pad_${li + 1}`, padGeo, matMoss);
            pad.position.set(lp.x, L.waterY + 0.018 * S, lp.z);
            pad.rotation.y = lp.rot;
            pad.scale.set(lp.sc, 1, lp.sc);
            animGroup.add(pad);

            if (lp.hasLotus) {
                const lotus = makeMesh(`lotus_blossom_${li + 1}`, lotusGeo, matLotus);
                lotus.position.set(lp.x, L.waterY + 0.026 * S, lp.z);
                animGroup.add(lotus);
            }
        }
        padGeo.dispose();
        lotusGeo.dispose();

        // 8D. Garden Stepping Stones Approaching Bridge Entries
        const stepGeo = makeRoundedBox(0.42 * S, 0.07 * S, 0.56 * S, 0.03 * S, 2, 2.3);
        for (const sgn of [-1, 1]) {
            const sx = clamp(sgn * (L.halfSpan + 0.48 * S), -maxPropX, maxPropX, sgn * L.halfSpan);
            const step = makeMesh(`garden_stepping_stone_${sgn > 0 ? 'r' : 'l'}`, stepGeo, matStone);
            step.position.set(sx, L.bankTopY + 0.015 * S, 0.06 * S * sgn);
            step.rotation.y = sgn * 0.14;
            animGroup.add(step);
        }
        stepGeo.dispose();
    }

    // 9. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH + L.basinH, L.pondD * 0.5], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, evalArchY(0) + L.plankThick, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_pond_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.plinthH + L.basinH) * 0.5, 0],
        halfExtents: [L.plinthW * 0.5, (L.plinthH + L.basinH) * 0.5, L.plinthD * 0.5],
        layer: 'terrain'
    });
    addCollider({
        name: 'col_bridge_arch',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.bankTopY + (L.archH + L.railH) * 0.5, 0],
        halfExtents: [L.halfSpan + 0.18 * S, (L.archH + L.railH) * 0.5, L.bridgeW * 0.54],
        layer: 'architecture'
    });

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