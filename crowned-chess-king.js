// Asset: crowned_chess_king | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'crowned_chess_king',
    name: 'Crowned Chess King',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece'],
    sceneTags: ['chess', 'king', 'crown', 'boardgame', 'tabletop', 'royal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_gold', options: ['ivory_gold', 'obsidian_brass', 'emerald_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.60, step: 0.04 },
        crownTier: { type: 'select', group: 'structure', default: 'imperial', options: ['classic', 'imperial'] },
        hasRoyalPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Imperial Ivory King', values: { colorway: 'ivory_gold', accentColor: '', bodyHeight: 0.48, crownTier: 'imperial', hasRoyalPlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Pocket King', values: { colorway: 'ivory_gold', accentColor: '', bodyHeight: 0.36, crownTier: 'classic', hasRoyalPlinth: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Obsidian Sovereign', values: { colorway: 'obsidian_brass', accentColor: '', bodyHeight: 0.60, crownTier: 'imperial', hasRoyalPlinth: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Nocturne King', values: { colorway: 'obsidian_brass', accentColor: '#00E5FF', bodyHeight: 0.52, crownTier: 'imperial', hasRoyalPlinth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jade Tournament King', values: { colorway: 'emerald_jade', accentColor: '#FF3B6B', bodyHeight: 0.44, crownTier: 'classic', hasRoyalPlinth: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['crowned_chess_queen', 'armored_chess_knight', 'carved_chess_rook', 'inlaid_chess_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_gold', 'obsidian_brass', 'emerald_jade'], 'ivory_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.36, 0.60, 0.48);
    const crownTier = pick(options.crownTier, ['classic', 'imperial'], 'imperial');
    const hasRoyalPlinth = options.hasRoyalPlinth !== undefined ? Boolean(options.hasRoyalPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyHeight, crownTier, hasRoyalPlinth, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: crownTier === 'imperial' ? 'legendary' : 'rare'
    });

    const PALETTES = {
        ivory_gold: { body: '#F6EEDB', trim: '#6E4726', metal: '#D4A24C', felt: '#9E2A3B', gem: '#C93B4B' },
        obsidian_brass: { body: '#2E333B', trim: '#4A515E', metal: '#E0B153', felt: '#234C8A', gem: '#FF9E2C' },
        emerald_jade: { body: '#3B8C5A', trim: '#234D38', metal: '#D9AE54', felt: '#8C2D42', gem: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.ivory_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const totalH = bodyHeight * S;
    const feltH = 0.014 * S;
    const plinthH = hasRoyalPlinth ? 0.044 * S : 0;
    const baseStartY = feltH + (hasRoyalPlinth ? plinthH - 0.004 * S : -0.002 * S);
    const baseTopY = baseStartY + totalH * 0.19;
    const collarY = baseStartY + totalH * 0.57;
    const crownCupBotY = collarY + totalH * 0.055;
    const crownRimY = baseStartY + totalH * 0.78;
    const crownTopY = crownRimY + totalH * 0.068;

    const L = strictLayout({
        S,
        totalH,
        feltH,
        plinthH,
        baseStartY,
        baseTopY,
        collarY,
        crownCupBotY,
        crownRimY,
        crownTopY,
        rPlinth: 0.146 * S,
        rBase: 0.122 * S,
        rStemBot: 0.078 * S,
        rWaist: 0.050 * S,
        rCollar: 0.088 * S,
        rCrownBot: 0.060 * S,
        rCrownRim: 0.098 * S,
        rOrb: 0.025 * S,
        crossH: totalH * 0.145,
        crossW: totalH * 0.115,
        crossThick: 0.020 * S,
        rMedallion: 0.022 * S
    });

    const matBody = makeMat('mat_king_body', 'primary_surface', {
        color: pal.body,
        roughness: 0.38,
        metalness: 0.04,
        hdrClearcoat: 0.42,
        hdrClearcoatRoughness: 0.18,
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_king_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.68,
        metalness: 0.04,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matGold = makeMat('mat_king_gold', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matFelt = makeMat('mat_king_felt', 'cloth_accent', {
        color: pal.felt,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matGem = makeMat('mat_king_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.10,
        metalness: 0.18,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_king_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#2A1D16';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F3CC68';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.48, cy + r * 0.26);
        ctx.lineTo(cx - r * 0.54, cy - r * 0.18);
        ctx.lineTo(cx - r * 0.22, cy + r * 0.02);
        ctx.lineTo(cx, cy - r * 0.36);
        ctx.lineTo(cx + r * 0.22, cy + r * 0.02);
        ctx.lineTo(cx + r * 0.54, cy - r * 0.18);
        ctx.lineTo(cx + r * 0.48, cy + r * 0.26);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(cx - r * 0.46, cy + r * 0.32, r * 0.92, r * 0.10);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.28, alphaTest: 0.2 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_king_body) matByName.mat_king_body.color.set(p.body);
        if (matByName.mat_king_trim) matByName.mat_king_trim.color.set(p.trim);
        if (matByName.mat_king_gold) matByName.mat_king_gold.color.set(p.metal);
        if (matByName.mat_king_felt) matByName.mat_king_felt.color.set(p.felt);
        if (matByName.mat_king_gem) {
            matByName.mat_king_gem.color.set(g);
            setDayEmissive(matByName.mat_king_gem, g, 0.25);
            setNightEmissive(matByName.mat_king_gem, g, 1.35);
        }
    });

    const evalStemR = (u) => {
        const pinch = Math.sin(u * Math.PI);
        return L.rStemBot * (1 - u) + (L.rCollar * 0.72) * u - (L.rStemBot - L.rWaist) * 0.85 * pinch;
    };

    const feltR = hasRoyalPlinth ? L.rPlinth * 0.92 : L.rBase * 0.94;
    const feltGeo = makeLatheProfile([
        [0, 0], [feltR * 0.96, 0], [feltR, L.feltH * 0.35], [feltR * 0.98, L.feltH], [0, L.feltH]
    ], hasRoyalPlinth ? 8 : 20);
    const feltMesh = markNamedPart(makeMesh('king_felt_pad', feltGeo, matFelt));
    if (hasRoyalPlinth) feltMesh.rotation.y = Math.PI / 8;
    animGroup.add(feltMesh);
    feltGeo.dispose();

    if (hasRoyalPlinth) {
        const plinthTopY = L.feltH + L.plinthH;
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.feltH - 0.002 * S],
            [L.rPlinth, L.feltH - 0.002 * S],
            [L.rPlinth, L.feltH + L.plinthH * 0.62],
            [L.rPlinth * 0.91, plinthTopY],
            [0, plinthTopY]
        ], 8));
        const plinthMesh = markNamedPart(makeMesh('king_plinth_octagon', plinthGeo, matTrim));
        plinthMesh.rotation.y = Math.PI / 8;
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.014 * S, 0.018 * S, 0.004 * S, 2, 2.3));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const sr = L.rPlinth * 0.84;
            const stud = makeMesh(`king_plinth_stud_${i + 1}`, studGeo, matGold);
            stud.position.set(Math.cos(ang) * sr, plinthTopY + 0.002 * S, Math.sin(ang) * sr);
            stud.rotation.y = -ang;
            animGroup.add(stud);
        }
        studGeo.dispose();

        const apothem = L.rPlinth * Math.cos(Math.PI / 8);
        const medSize = L.rMedallion * 1.92;
        const medDepth = 0.012 * S;
        const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(medSize, medSize, medDepth, medSize * 0.42, 2, 2.4));
        const medY = L.feltH + L.plinthH * 0.48;

        const medFront = makeMesh('king_medallion_front', medGeo, matGold);
        medFront.position.set(0, medY, apothem + 0.001 * S);
        animGroup.add(medFront);
        mountSurfaceDecal('king_crest_decal_front', medFront, matCrestDecal, [medSize * 0.78, medSize * 0.78], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const medBack = makeMesh('king_medallion_back', medGeo, matGold);
        medBack.position.set(0, medY, -(apothem + 0.001 * S));
        animGroup.add(medBack);
        mountSurfaceDecal('king_crest_decal_back', medBack, matCrestDecal, [medSize * 0.78, medSize * 0.78], {
            face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
        medGeo.dispose();
    }

    const baseH = L.baseTopY - L.baseStartY;
    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseStartY],
        [L.rBase, L.baseStartY],
        [L.rBase * 1.03, L.baseStartY + baseH * 0.24],
        [L.rBase * 0.92, L.baseStartY + baseH * 0.50],
        [L.rBase * 0.96, L.baseStartY + baseH * 0.70],
        [L.rStemBot * 1.04, L.baseTopY],
        [0, L.baseTopY]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('king_base_pedestal', baseGeo, matBody)));
    baseGeo.dispose();

    const baseRingY = L.baseStartY + baseH * 0.48;
    const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.88, baseRingY - 0.008 * S],
        [L.rBase * 1.02, baseRingY - 0.006 * S],
        [L.rBase * 1.04, baseRingY],
        [L.rBase * 1.02, baseRingY + 0.006 * S],
        [L.rBase * 0.88, baseRingY + 0.008 * S]
    ], 20));
    animGroup.add(makeMesh('king_base_brass_ring', baseRingGeo, matGold));
    baseRingGeo.dispose();

    const stemPts = [[0, L.baseTopY - 0.008 * S]];
    for (let i = 0; i <= 10; i++) {
        const u = i / 10;
        const y = L.baseTopY - 0.006 * S + u * (L.collarY - L.baseTopY + 0.012 * S);
        stemPts.push([evalStemR(u), y]);
    }
    stemPts.push([0, L.collarY + 0.008 * S]);
    const stemGeo = makeLatheProfile(stemPts, 20);
    animGroup.add(markNamedPart(makeMesh('king_stem_body', stemGeo, matBody)));
    stemGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [];
        for (let k = 0; k <= 6; k++) {
            const u = 0.08 + (k / 6) * 0.84;
            const y = L.baseTopY + u * (L.collarY - L.baseTopY);
            const r = evalStemR(u) + 0.0025 * S;
            ribPts.push([c * r, y, s * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.005 * S, 0.0075 * S, 0.005 * S], 10, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`king_stem_flute_${i + 1}`, ribGeo, matTrim));
        ribGeo.dispose();
    }

    const collarH = L.crownCupBotY - L.collarY;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarY - 0.006 * S],
        [L.rCollar * 0.86, L.collarY - 0.006 * S],
        [L.rCollar, L.collarY + collarH * 0.35],
        [L.rCollar * 0.94, L.collarY + collarH * 0.72],
        [L.rCrownBot * 1.06, L.crownCupBotY + 0.004 * S],
        [0, L.crownCupBotY + 0.004 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('king_neck_collar', collarGeo, matTrim)));
    collarGeo.dispose();

    const neckGoldGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCollar * 0.92, L.collarY + collarH * 0.14],
        [L.rCollar * 1.07, L.collarY + collarH * 0.24],
        [L.rCollar * 1.07, L.collarY + collarH * 0.56],
        [L.rCollar * 0.92, L.collarY + collarH * 0.66]
    ], 20));
    animGroup.add(makeMesh('king_neck_gold_band', neckGoldGeo, matGold));
    neckGoldGeo.dispose();

    const collarStudGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`king_collar_stud_${i + 1}`, collarStudGeo, matGold);
        stud.position.set(Math.cos(ang) * L.rCollar * 1.05, L.collarY + collarH * 0.40, Math.sin(ang) * L.rCollar * 1.05);
        animGroup.add(stud);
    }
    collarStudGeo.dispose();

    const cupH = L.crownRimY - L.crownCupBotY;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.crownCupBotY - 0.006 * S],
        [L.rCrownBot, L.crownCupBotY - 0.006 * S],
        [L.rCrownBot * 1.18, L.crownCupBotY + cupH * 0.38],
        [L.rCrownRim * 0.96, L.crownRimY - 0.008 * S],
        [L.rCrownRim, L.crownRimY],
        [L.rCrownRim * 0.78, L.crownRimY],
        [0, L.crownRimY - 0.014 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('king_crown_cup', cupGeo, matBody)));
    cupGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCrownRim * 0.80, L.crownRimY - 0.012 * S],
        [L.rCrownRim * 1.06, L.crownRimY - 0.006 * S],
        [L.rCrownRim * 1.06, L.crownRimY + 0.010 * S],
        [L.rCrownRim * 0.80, L.crownRimY + 0.010 * S]
    ], 20));
    animGroup.add(makeMesh('king_crown_rim', rimGeo, matGold));
    rimGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, L.crownRimY - 0.016 * S],
        [L.rCrownRim * 0.82, L.crownRimY - 0.010 * S],
        [L.rCrownRim * 0.78, L.crownRimY + (L.crownTopY - L.crownRimY) * 0.45],
        [L.rCrownRim * 0.48, L.crownTopY - 0.004 * S],
        [0, L.crownTopY]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('king_crown_cushion', cushionGeo, matFelt)));
    cushionGeo.dispose();

    if (crownTier === 'imperial') {
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const c = Math.cos(ang), s = Math.sin(ang);
            const archPts = [
                [c * L.rCrownRim * 0.96, L.crownRimY + 0.002 * S, s * L.rCrownRim * 0.96],
                [c * L.rCrownRim * 1.02, L.crownRimY + (L.crownTopY - L.crownRimY) * 0.65, s * L.rCrownRim * 1.02],
                [c * L.rCrownRim * 0.66, L.crownTopY + 0.012 * S, s * L.rCrownRim * 0.66],
                [c * L.rOrb * 0.52, L.crownTopY + L.rOrb * 0.35, s * L.rOrb * 0.52]
            ];
            const archGeo = makeTaperedTube(archPts, [0.0085 * S, 0.0075 * S, 0.0065 * S], 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`king_crown_arch_${i + 1}`, archGeo, matGold));
            archGeo.dispose();
        }

        const prongGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.010 * S, 0], [0.007 * S, 0.016 * S], [0.011 * S, 0.025 * S], [0, 0.032 * S]
        ], 8));
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const prong = makeMesh(`king_crown_prong_${i + 1}`, prongGeo, matGold);
            prong.position.set(Math.cos(ang) * L.rCrownRim * 0.98, L.crownRimY + 0.004 * S, Math.sin(ang) * L.rCrownRim * 0.98);
            prong.rotation.z = -Math.cos(ang) * 0.18;
            prong.rotation.x = Math.sin(ang) * 0.18;
            animGroup.add(prong);
        }
        prongGeo.dispose();

        const collarGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const gem = makeMesh(`king_collar_gem_${i + 1}`, collarGemGeo, matGem);
            gem.position.set(Math.cos(ang) * L.rCollar * 1.07, L.collarY + collarH * 0.40, Math.sin(ang) * L.rCollar * 1.07);
            gem.scale.set(1.0, 1.25, 1.0);
            animGroup.add(gem);
        }
        collarGemGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownTopY - 0.004 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] }
    });

    const orbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rOrb * 0.65, 0.002 * S], [L.rOrb, L.rOrb * 0.85], [L.rOrb * 0.85, L.rOrb * 1.55], [0, L.rOrb * 1.85]
    ], 14));
    corePivot.add(markNamedPart(makeMesh('king_finial_orb', orbGeo, matGold)));
    orbGeo.dispose();

    const crossBaseY = L.rOrb * 1.55;
    const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossThick, L.crossH, L.crossThick, 0.004 * S, 2, 2.3));
    const crossV = markNamedPart(makeMesh('king_cross_v', crossVGeo, matGold));
    crossV.position.set(0, crossBaseY + L.crossH * 0.46, 0);
    corePivot.add(crossV);
    crossVGeo.dispose();

    const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crossW, L.crossThick * 1.05, L.crossThick * 0.95, 0.004 * S, 2, 2.3));
    const crossH = markNamedPart(makeMesh('king_cross_h', crossHGeo, matGold));
    crossH.position.set(0, crossBaseY + L.crossH * 0.56, 0);
    corePivot.add(crossH);
    crossHGeo.dispose();

    const crossGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.crossThick * 0.72, 0)));
    const crossGem = markNamedPart(makeMesh('king_cross_gem', crossGemGeo, matGem));
    crossGem.position.set(0, crossBaseY + L.crossH * 0.56, 0);
    crossGem.scale.set(0.95, 1.15, 1.25);
    corePivot.add(crossGem);
    crossGemGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_king_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}