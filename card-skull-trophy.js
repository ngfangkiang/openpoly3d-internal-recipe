// Asset: card_skull_trophy | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi skull trophy framed by fanned playing cards on a tiered gilded plinth.
// Rig: handheld_showcase (core_pivot + pickup_center socket) | PBR + 512px procedural card/plaque decals.

export const meta = {
    id: 'card_skull_trophy',
    name: 'Card Skull Trophy',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'trophy_award', 'tabletop_piece'],
    sceneTags: ['trophy', 'skull', 'card', 'poker', 'boardgame', 'loot', 'pickup', 'collectible', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'gilded_ace', options: ['gilded_ace', 'obsidian_spade', 'crimson_joker'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardFanCount: { type: 'select', group: 'structure', default: '5', options: ['3', '5'] },
        hasCrownAndHandles: { type: 'boolean', group: 'structure', default: true },
        pedestalHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Gilded Ace Champion',
            values: { finish: 'gilded_ace', accentColor: '', cardFanCount: '5', hasCrownAndHandles: true, pedestalHeight: 1.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Obsidian Pocket Cup',
            values: { finish: 'obsidian_spade', accentColor: '', cardFanCount: '3', hasCrownAndHandles: false, pedestalHeight: 0.75, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Championship Cup',
            values: { finish: 'gilded_ace', accentColor: '', cardFanCount: '5', hasCrownAndHandles: true, pedestalHeight: 1.30, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Spectral Midnight Spade',
            values: { finish: 'obsidian_spade', accentColor: '#00E5FF', cardFanCount: '5', hasCrownAndHandles: true, pedestalHeight: 1.05, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Crimson Joker Triad',
            values: { finish: 'crimson_joker', accentColor: '#FF3B6B', cardFanCount: '3', hasCrownAndHandles: true, pedestalHeight: 0.90, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['royal_poker_chip_stack', 'velvet_dice_tray', 'dealer_skull_mask', 'gilded_card_deck_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeBeveledExtrude,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['gilded_ace', 'obsidian_spade', 'crimson_joker'], 'gilded_ace');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardFanCount = pick(String(options.cardFanCount ?? '5'), ['3', '5'], '5');
    const hasCrownAndHandles = options.hasCrownAndHandles !== undefined ? Boolean(options.hasCrownAndHandles) : true;
    const pedestalHeight = clamp(options.pedestalHeight, 0.75, 1.30, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ finish, accentColor, cardFanCount, hasCrownAndHandles, pedestalHeight, nightMode, scale: S });

    const rarityMap = { gilded_ace: 'legendary', obsidian_spade: 'rare', crimson_joker: 'epic' };
    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[finish] || 'legendary'
    });

    const PALETTES = {
        gilded_ace: {
            wood: '#5A3822',
            velvet: '#9E2A3B',
            metal: '#D8A648',
            darkMetal: '#3E4550',
            skull: '#F4ECDC',
            card: '#FFF8EB',
            cardBack: '#8E2434',
            socket: '#23262E',
            glow: '#FF9E2C'
        },
        obsidian_spade: {
            wood: '#2C3038',
            velvet: '#2A4F8F',
            metal: '#B6C2CE',
            darkMetal: '#2B313A',
            skull: '#D8DEE6',
            card: '#F2F5FA',
            cardBack: '#1F3A68',
            socket: '#181B22',
            glow: '#00E5FF'
        },
        crimson_joker: {
            wood: '#4B2828',
            velvet: '#5B2C6F',
            metal: '#E0A44B',
            darkMetal: '#352B3D',
            skull: '#F6E8D8',
            card: '#FFF5E8',
            cardBack: '#53256B',
            socket: '#1E1A24',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[finish] || PALETTES.gilded_ace;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseH = 0.044 * S;
    const midH = 0.072 * S * pedestalHeight;
    const plinthTopY = baseH + midH - 0.008 * S;
    const stemH = 0.118 * S * pedestalHeight;
    const cupTopY = plinthTopY + stemH;
    const rSkull = 0.088 * S;
    const skullCenterY = cupTopY + rSkull * 0.96;
    const cardW = 0.096 * S;
    const cardH = 0.146 * S;
    const cardT = 0.011 * S;

    const L = strictLayout({
        S,
        baseW: 0.236 * S,
        baseD: 0.196 * S,
        baseH,
        midW: 0.192 * S,
        midD: 0.156 * S,
        midH,
        plinthTopY,
        stemH,
        rStemBase: 0.058 * S,
        rStemWaist: 0.024 * S,
        rCup: 0.072 * S,
        cupTopY,
        rSkull,
        skullCenterY,
        cardW,
        cardH,
        cardT,
        cardFanPivotY: cupTopY + 0.010 * S,
        cardFanR: cardH * 0.62,
        cardFanBaseZ: -rSkull * 0.78,
        rCrown: rSkull * 0.52,
        rStud: 0.008 * S,
        rEye: 0.017 * S
    });

    const matWood = makeMat('mat_trophy_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood' });
    const matVelvet = makeMat('mat_trophy_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_trophy_metal', 'metal_hardware', { color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90 });
    const matDarkMetal = makeMat('mat_trophy_dark_metal', 'secondary_trim', { color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84 });
    const matSkull = makeMat('mat_trophy_skull', 'organic_skin', { color: pal.skull, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm' });
    const matCard = makeMat('mat_trophy_card', 'primary_surface', { color: pal.card, roughness: 0.48, metalness: 0.02 });
    const matSocketDark = makeMat('mat_trophy_socket', 'stone_mineral', { color: pal.socket, roughness: 0.82, metalness: 0.04 });
    const matEmissive = makeMat('mat_trophy_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const drawSuitGlyph = (ctx, suit, cx, cy, sz, color) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = color;
        ctx.beginPath();
        if (suit === 'spade') {
            ctx.moveTo(0, -sz * 0.95);
            ctx.bezierCurveTo(sz * 0.95, -sz * 0.1, sz * 0.95, sz * 0.65, 0, sz * 0.35);
            ctx.bezierCurveTo(-sz * 0.95, sz * 0.65, -sz * 0.95, -sz * 0.1, 0, -sz * 0.95);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(-sz * 0.26, sz * 0.88);
            ctx.lineTo(sz * 0.26, sz * 0.88);
            ctx.lineTo(0, sz * 0.15);
            ctx.closePath();
            ctx.fill();
        } else if (suit === 'heart') {
            ctx.moveTo(0, sz * 0.85);
            ctx.bezierCurveTo(-sz * 0.95, sz * 0.2, -sz * 0.95, -sz * 0.78, 0, -sz * 0.25);
            ctx.bezierCurveTo(sz * 0.95, -sz * 0.78, sz * 0.95, sz * 0.2, 0, sz * 0.85);
            ctx.fill();
        } else if (suit === 'diamond') {
            ctx.moveTo(0, -sz * 0.92);
            ctx.lineTo(sz * 0.72, 0);
            ctx.lineTo(0, sz * 0.92);
            ctx.lineTo(-sz * 0.72, 0);
            ctx.closePath();
            ctx.fill();
        } else if (suit === 'club') {
            const r = sz * 0.38;
            ctx.arc(0, -sz * 0.38, r, 0, Math.PI * 2);
            ctx.arc(-sz * 0.38, sz * 0.14, r, 0, Math.PI * 2);
            ctx.arc(sz * 0.38, sz * 0.14, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(-sz * 0.22, sz * 0.88);
            ctx.lineTo(sz * 0.22, sz * 0.88);
            ctx.lineTo(0, sz * 0.15);
            ctx.closePath();
            ctx.fill();
        } else {
            for (let k = 0; k < 5; k++) {
                const a1 = -Math.PI * 0.5 + (k * Math.PI * 2) / 5;
                const a2 = a1 + Math.PI / 5;
                const x1 = Math.cos(a1) * sz * 0.90;
                const y1 = Math.sin(a1) * sz * 0.90;
                const x2 = Math.cos(a2) * sz * 0.38;
                const y2 = Math.sin(a2) * sz * 0.38;
                if (k === 0) ctx.moveTo(x1, y1);
                else ctx.lineTo(x1, y1);
                ctx.lineTo(x2, y2);
            }
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    };

    const makeCardFaceDecal = (name, rankText, suit, suitColor) => makeCanvasDecal(name, (ctx, w, h) => {
        ctx.fillStyle = pal.card;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = Math.max(4, w * 0.032);
        ctx.strokeRect(w * 0.07, h * 0.05, w * 0.86, h * 0.90);

        ctx.fillStyle = suitColor;
        ctx.font = `bold ${Math.round(w * 0.22)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(rankText, w * 0.22, h * 0.16, w * 0.26);
        drawSuitGlyph(ctx, suit, w * 0.22, h * 0.28, w * 0.09, suitColor);

        ctx.save();
        ctx.translate(w * 0.78, h * 0.84);
        ctx.rotate(Math.PI);
        ctx.fillText(rankText, 0, 0, w * 0.26);
        ctx.restore();
        drawSuitGlyph(ctx, suit, w * 0.78, h * 0.72, w * 0.09, suitColor);

        drawSuitGlyph(ctx, suit, w * 0.50, h * 0.50, w * 0.25, suitColor);
    }, { width: 256, height: 384, roughness: 0.42, metalness: 0.06, transparent: true });

    const decalAceSpade = makeCardFaceDecal('decal_card_ace_spade', 'A', 'spade', '#222630');
    const decalKingHeart = makeCardFaceDecal('decal_card_king_heart', 'K', 'heart', '#C93B4B');
    const decalQueenDiamond = makeCardFaceDecal('decal_card_queen_diamond', 'Q', 'diamond', '#C93B4B');
    const decalJackClub = makeCardFaceDecal('decal_card_jack_club', 'J', 'club', '#222630');
    const decalJokerStar = makeCardFaceDecal('decal_card_joker_star', '★', 'star', '#C88A28');

    const decalCardBack = makeCanvasDecal('decal_card_back', (ctx, w, h) => {
        ctx.fillStyle = pal.cardBack;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = Math.max(4, w * 0.036);
        ctx.strokeRect(w * 0.08, h * 0.06, w * 0.84, h * 0.88);
        ctx.lineWidth = 3;
        ctx.strokeRect(w * 0.15, h * 0.11, w * 0.70, h * 0.78);
        drawSuitGlyph(ctx, 'diamond', w * 0.50, h * 0.50, w * 0.26, pal.metal);
        drawSuitGlyph(ctx, 'spade', w * 0.50, h * 0.50, w * 0.13, pal.cardBack);
    }, { width: 256, height: 384, roughness: 0.46, metalness: 0.16, transparent: true });

    const decalPlaque = makeCanvasDecal('decal_trophy_plaque', (ctx, w, h) => {
        ctx.fillStyle = '#2B2218';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#F7DF9C';
        ctx.font = 'bold 52px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ACE OF SKULLS', w * 0.5, h * 0.42, w * 0.76);
        ctx.fillStyle = pal.metal;
        ctx.font = 'bold 28px sans-serif';
        ctx.fillText('GRAND CHAMPION', w * 0.5, h * 0.72, w * 0.70);
        drawSuitGlyph(ctx, 'spade', w * 0.10, h * 0.50, 26, pal.metal);
        drawSuitGlyph(ctx, 'spade', w * 0.90, h * 0.50, 26, pal.metal);
    }, { width: 512, height: 224, roughness: 0.30, metalness: 0.42, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.gilded_ace;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_trophy_wood) matByName.mat_trophy_wood.color.set(p.wood);
        if (matByName.mat_trophy_velvet) matByName.mat_trophy_velvet.color.set(p.velvet);
        if (matByName.mat_trophy_metal) matByName.mat_trophy_metal.color.set(p.metal);
        if (matByName.mat_trophy_dark_metal) matByName.mat_trophy_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_trophy_skull) matByName.mat_trophy_skull.color.set(p.skull);
        if (matByName.mat_trophy_card) matByName.mat_trophy_card.color.set(p.card);
        if (matByName.mat_trophy_socket) matByName.mat_trophy_socket.color.set(p.socket);
        if (matByName.mat_trophy_glow) {
            matByName.mat_trophy_glow.color.set(g);
            setDayEmissive(matByName.mat_trophy_glow, g, 0.42);
            setNightEmissive(matByName.mat_trophy_glow, g, 1.55);
        }
    });

    // 1. Tiered Wood & Velvet Plinth
    const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.014 * S, 2, 2.4));
    const baseMesh = makeMesh('trophy_plinth_base', baseGeo, matWood);
    baseMesh.position.set(0, L.baseH * 0.5, 0);
    animGroup.add(markNamedPart(baseMesh));
    baseGeo.dispose();

    const midGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.midW, L.midH, L.midD, 0.012 * S, 2, 2.4));
    const midMesh = makeMesh('trophy_plinth_mid', midGeo, matWood);
    midMesh.position.set(0, L.baseH - 0.008 * S + L.midH * 0.5, 0);
    animGroup.add(markNamedPart(midMesh));
    midGeo.dispose();

    const velvetPadGeo = makeRoundedBox(L.midW * 0.88, 0.016 * S, L.midD * 0.88, 0.006 * S, 2, 2.5);
    const velvetPad = makeMesh('trophy_plinth_velvet', velvetPadGeo, matVelvet);
    velvetPad.position.set(0, L.plinthTopY + 0.002 * S, 0);
    animGroup.add(velvetPad);
    velvetPadGeo.dispose();

    const plaqueW = L.midW * 0.72;
    const plaqueH = Math.min(L.midH * 0.66, 0.044 * S);
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 2, 2.3));
    const plaqueMesh = makeMesh('trophy_nameplate', plaqueGeo, matMetal);
    plaqueMesh.position.set(0, L.baseH - 0.008 * S + L.midH * 0.50, L.midD * 0.5 + 0.002 * S);
    animGroup.add(markNamedPart(plaqueMesh));
    plaqueGeo.dispose();
    mountSurfaceDecal('trophy_nameplate_decal', plaqueMesh, decalPlaque, [plaqueW * 0.88, plaqueH * 0.84], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto'
    });

    const backMedallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.018 * S, 0.014 * S], [0, 0.016 * S]
    ], 14));
    const backMedallion = makeMesh('trophy_back_medallion', backMedallionGeo, matMetal);
    backMedallion.rotation.x = -Math.PI * 0.5;
    backMedallion.position.set(0, L.baseH - 0.008 * S + L.midH * 0.50, -L.midD * 0.5 + 0.004 * S);
    animGroup.add(backMedallion);
    backMedallionGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const [si, sx, sz] of [
        [1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]
    ]) {
        const stud = makeMesh(`trophy_corner_stud_${si}`, studGeo, matMetal);
        stud.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.baseH + 0.002 * S, sz * (L.baseD * 0.5 - 0.016 * S));
        animGroup.add(stud);
    }

    // 2. Turned Goblet Stem, Chalice Cup & Optional Trophy Handles
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthTopY - 0.006 * S],
        [L.rStemBase * 1.08, L.plinthTopY - 0.006 * S],
        [L.rStemBase * 1.04, L.plinthTopY + 0.016 * S],
        [L.rStemBase * 0.74, L.plinthTopY + L.stemH * 0.24],
        [L.rStemWaist, L.plinthTopY + L.stemH * 0.42],
        [L.rStemWaist * 1.62, L.plinthTopY + L.stemH * 0.56],
        [L.rStemWaist * 1.05, L.plinthTopY + L.stemH * 0.70],
        [L.rCup * 0.86, L.plinthTopY + L.stemH * 0.86],
        [L.rCup * 1.04, L.cupTopY + 0.014 * S],
        [L.rCup * 0.82, L.cupTopY + 0.018 * S],
        [L.rCup * 0.52, L.cupTopY - 0.004 * S],
        [0, L.cupTopY - 0.004 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('trophy_goblet_stem', stemGeo, matMetal)));
    stemGeo.dispose();

    const cupRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCup * 0.92, L.cupTopY - 0.002 * S],
        [L.rCup * 1.12, L.cupTopY + 0.004 * S],
        [L.rCup * 1.12, L.cupTopY + 0.018 * S],
        [L.rCup * 0.92, L.cupTopY + 0.022 * S]
    ], 18));
    animGroup.add(makeMesh('trophy_cup_rim', cupRimGeo, matDarkMetal));
    cupRimGeo.dispose();

    const knopY = L.plinthTopY + L.stemH * 0.56;
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const kStud = makeMesh(`trophy_knop_stud_${i + 1}`, studGeo, matDarkMetal);
        kStud.position.set(Math.cos(a) * L.rStemWaist * 1.64, knopY, Math.sin(a) * L.rStemWaist * 1.64);
        animGroup.add(kStud);
    }

    if (hasCrownAndHandles) {
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const hPts = [
                [sgn * L.rStemWaist * 1.10, knopY, 0],
                [sgn * (L.rCup + 0.036 * S), knopY + 0.010 * S, 0],
                [sgn * (L.rCup + 0.056 * S), L.cupTopY + 0.036 * S, 0],
                [sgn * (L.rCup + 0.026 * S), L.cupTopY + 0.072 * S, 0],
                [sgn * L.rCup * 0.80, L.cupTopY + 0.012 * S, 0]
            ];
            const hGeo = makeTaperedTube(hPts, [0.009 * S, 0.011 * S, 0.012 * S, 0.010 * S, 0.009 * S], 14, 8, { profile: 'd_trim' });
            animGroup.add(markNamedPart(makeMesh(`trophy_handle_${tag}`, hGeo, matMetal)));
            hGeo.dispose();

            const collarGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.004 * S, 2, 2.3);
            const collar = makeMesh(`trophy_handle_collar_${tag}`, collarGeo, matDarkMetal);
            collar.position.set(sgn * (L.rCup + 0.052 * S), L.cupTopY + 0.036 * S, 0);
            animGroup.add(collar);
            collarGeo.dispose();
        }
    }

    // 3. Hero Vinyl-Chibi Skull & Core Energy Pivot
    const skullGroup = makeGroup('trophy_skull_group');
    skullGroup.position.set(0, L.skullCenterY, 0.008 * S);
    animGroup.add(skullGroup);

    const craniumGeo = makeSmoothBlob(L.rSkull, {
        wSeg: 18,
        hSeg: 14,
        amp: 0.022,
        freq: 2.2,
        scaleX: 1.06,
        scaleY: 0.96,
        scaleZ: 1.04,
        seed: 17
    });
    const craniumMesh = makeMesh('skull_cranium', craniumGeo, matSkull);
    craniumMesh.position.set(0, 0.010 * S, 0);
    skullGroup.add(markNamedPart(craniumMesh));
    craniumGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rSkull * 1.12, L.rSkull * 0.72, L.rSkull * 0.96, 0.022 * S, 2, 2.45));
    const jawMesh = makeMesh('skull_jaw', jawGeo, matSkull);
    jawMesh.position.set(0, -L.rSkull * 0.56, 0.014 * S);
    skullGroup.add(markNamedPart(jawMesh));
    jawGeo.dispose();

    const cheekGeo = makeRoundedBox(0.044 * S, 0.036 * S, 0.044 * S, 0.012 * S, 2, 2.5);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const cheek = makeMesh(`skull_cheek_${tag}`, cheekGeo, matSkull);
        cheek.position.set(sgn * L.rSkull * 0.64, -L.rSkull * 0.18, L.rSkull * 0.52);
        cheek.rotation.set(0.10, sgn * 0.28, -sgn * 0.14);
        skullGroup.add(cheek);
    }
    cheekGeo.dispose();

    const toothGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.028 * S, 0.016 * S, 0.004 * S, 2, 2.3));
    for (let t = 0; t < 4; t++) {
        const tx = (t - 1.5) * 0.020 * S;
        const tooth = makeMesh(`skull_tooth_${t + 1}`, toothGeo, matCard);
        tooth.position.set(tx, -L.rSkull * 0.74, L.rSkull * 0.60 - Math.abs(t - 1.5) * 0.003 * S);
        skullGroup.add(tooth);
    }
    toothGeo.dispose();

    const eyeSocketGeo = makeLatheProfile([
        [0, 0], [L.rEye * 1.25, 0], [L.rEye * 1.48, 0.010 * S],
        [L.rEye * 1.28, 0.020 * S], [L.rEye * 0.92, 0.018 * S], [0, 0.008 * S]
    ], 14);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const socket = makeMesh(`skull_eye_socket_${tag}`, eyeSocketGeo, matSocketDark);
        socket.position.set(sgn * L.rSkull * 0.40, L.rSkull * 0.04, L.rSkull * 0.80);
        socket.rotation.set(Math.PI * 0.5, 0, -sgn * 0.18);
        skullGroup.add(socket);
    }
    eyeSocketGeo.dispose();

    const spadePts = [
        [0, 0.018 * S],
        [0.014 * S, -0.002 * S],
        [0.011 * S, -0.015 * S],
        [0.004 * S, -0.012 * S],
        [0.006 * S, -0.020 * S],
        [-0.006 * S, -0.020 * S],
        [-0.004 * S, -0.012 * S],
        [-0.011 * S, -0.015 * S],
        [-0.014 * S, -0.002 * S]
    ];
    const noseGeo = makeBeveledExtrude(spadePts, 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const noseMesh = makeMesh('skull_nose_spade', noseGeo, matSocketDark);
    noseMesh.position.set(0, -L.rSkull * 0.24, L.rSkull * 0.86);
    skullGroup.add(noseMesh);
    noseGeo.dispose();

    const backCrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.072 * S, 0.020 * S, 0.006 * S, 2, 2.4));
    const backCrest = makeMesh('skull_occipital_plate', backCrestGeo, matMetal);
    backCrest.position.set(0, 0.004 * S, -L.rSkull * 0.90);
    skullGroup.add(backCrest);
    backCrestGeo.dispose();

    for (const [tag, sy] of [['top', 0.026 * S], ['bot', -0.018 * S]]) {
        const bRiv = makeMesh(`skull_occipital_rivet_${tag}`, studGeo, matDarkMetal);
        bRiv.position.set(0, sy, -L.rSkull * 0.98);
        skullGroup.add(bRiv);
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.skullCenterY, 0.008 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-15, 15] }
    });
    const eyeGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rEye * 0.72, 1));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const gem = makeMesh(`skull_eye_core_${tag}`, eyeGemGeo, matEmissive, false);
        gem.position.set(sgn * L.rSkull * 0.40, L.rSkull * 0.04, L.rSkull * 0.92);
        gem.scale.set(1.0, 1.12, 0.78);
        corePivot.add(markNamedPart(gem));
    }
    eyeGemGeo.dispose();

    // 4. Optional Asymmetric Tilted Royal Mini-Crown
    if (hasCrownAndHandles) {
        const crownGroup = makeGroup('skull_crown_group');
        crownGroup.position.set(0.010 * S, L.rSkull * 0.84, 0.004 * S);
        crownGroup.rotation.set(-0.10, 0.08, -0.14);
        skullGroup.add(crownGroup);

        const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [L.rCrown * 0.92, -0.006 * S], [L.rCrown, 0.012 * S],
            [L.rCrown * 1.08, 0.028 * S], [L.rCrown * 0.84, 0.028 * S], [0, 0.012 * S]
        ], 16));
        crownGroup.add(markNamedPart(makeMesh('skull_crown_band', crownBandGeo, matMetal)));
        crownBandGeo.dispose();

        const tineGeo = makeFaceted(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.006 * S, 0.024 * S], [0, 0.036 * S]
        ], 5));
        for (let k = 0; k < 5; k++) {
            const ang = (k / 5) * Math.PI * 2 + Math.PI * 0.5;
            const cx = Math.cos(ang) * L.rCrown * 0.96;
            const cz = Math.sin(ang) * L.rCrown * 0.96;
            const tine = makeMesh(`skull_crown_tine_${k + 1}`, tineGeo, matMetal);
            tine.position.set(cx, 0.022 * S, cz);
            crownGroup.add(tine);

            const finial = makeMesh(`skull_crown_finial_${k + 1}`, studGeo, matMetal);
            finial.position.set(cx, 0.056 * S, cz);
            finial.scale.setScalar(0.72);
            crownGroup.add(finial);
        }
        tineGeo.dispose();

        const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0));
        const crownGem = makeMesh('skull_crown_gem', crownGemGeo, matEmissive, false);
        crownGem.position.set(0, 0.016 * S, L.rCrown * 1.06);
        crownGroup.add(crownGem);
        crownGemGeo.dispose();
    }

    // 5. Fanned Playing Cards Halo & Rear Spine Bracket
    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.064 * S, 0.056 * S, 0.010 * S, 2, 2.4));
    const spineMesh = makeMesh('trophy_card_spine', spineGeo, matDarkMetal);
    spineMesh.position.set(0, L.cardFanPivotY + 0.022 * S, L.cardFanBaseZ - 0.010 * S);
    animGroup.add(markNamedPart(spineMesh));
    spineGeo.dispose();

    const clampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.022 * S, 0.014 * S, 0.004 * S, 2, 2.3));
    const clampBar = makeMesh('trophy_card_clamp_bar', clampBarGeo, matMetal);
    clampBar.position.set(0, L.cardFanPivotY + 0.022 * S, L.cardFanBaseZ - 0.036 * S);
    animGroup.add(clampBar);
    clampBarGeo.dispose();

    for (const [ri, rx] of [[1, -0.024 * S], [2, 0], [3, 0.024 * S]]) {
        const sRiv = makeMesh(`trophy_spine_rivet_${ri}`, studGeo, matMetal);
        sRiv.position.set(rx, L.cardFanPivotY + 0.022 * S, L.cardFanBaseZ - 0.044 * S);
        animGroup.add(sRiv);
    }

    const cardSpecs = cardFanCount === '5'
        ? [
            { id: '1', ang: -0.74, zRank: 2.2, decal: decalJackClub },
            { id: '2', ang: -0.37, zRank: 1.0, decal: decalKingHeart },
            { id: '3', ang: 0.0, zRank: 0.0, decal: decalAceSpade },
            { id: '4', ang: 0.37, zRank: 1.4, decal: decalQueenDiamond },
            { id: '5', ang: 0.74, zRank: 2.6, decal: decalJokerStar }
        ]
        : [
            { id: '1', ang: -0.52, zRank: 1.0, decal: decalKingHeart },
            { id: '2', ang: 0.0, zRank: 0.0, decal: decalAceSpade },
            { id: '3', ang: 0.52, zRank: 1.4, decal: decalQueenDiamond }
        ];

    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardT, 0.007 * S, 2, 2.5));
    for (const c of cardSpecs) {
        const cardMesh = makeMesh(`trophy_card_${c.id}`, cardGeo, matCard);
        cardMesh.position.set(
            Math.sin(c.ang) * L.cardFanR,
            L.cardFanPivotY + Math.cos(c.ang) * L.cardFanR,
            L.cardFanBaseZ - c.zRank * (L.cardT + 0.006 * S)
        );
        cardMesh.rotation.set(-0.08, 0, -c.ang);
        animGroup.add(markNamedPart(cardMesh));

        mountSurfaceDecal(`trophy_card_front_${c.id}`, cardMesh, c.decal, [L.cardW * 0.90, L.cardH * 0.90], {
            face: '+z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
        mountSurfaceDecal(`trophy_card_back_${c.id}`, cardMesh, decalCardBack, [L.cardW * 0.90, L.cardH * 0.90], {
            face: '-z',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }
    cardGeo.dispose();
    studGeo.dispose();

    // 6. Standard Pickup Socket & Analytical Colliders
    addSocket('pickup_center', animGroup, [0, L.skullCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_trophy_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addCollider({
        name: 'col_trophy_plinth',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.plinthTopY * 0.5, 0],
        halfExtents: [L.baseW * 0.5, L.plinthTopY * 0.5, L.baseD * 0.5],
        layer: 'pickup'
    });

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