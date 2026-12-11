// Asset: card_pawn_piece | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Tabletop Card Pawn Piece: turned lacquered pawn base + brass card clasp + dual-sided playing card decals + crown crest.

export const meta = {
    id: 'card_pawn_piece',
    name: 'Card Pawn Piece',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tabletop_piece', 'boardgame_token'],
    sceneTags: ['boardgame', 'pawn', 'card', 'chess', 'tabletop', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        suit: { type: 'select', group: 'style', default: 'spade', options: ['spade', 'heart', 'diamond', 'club'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pawnHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.58, step: 0.04 },
        hasCrownCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Spade Pawn', values: { suit: 'spade', accentColor: '', pawnHeight: 0.44, hasCrownCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Club Token', values: { suit: 'club', accentColor: '', pawnHeight: 0.34, hasCrownCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Heart Sovereign', values: { suit: 'heart', accentColor: '', pawnHeight: 0.56, hasCrownCrest: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Diamond Pawn', values: { suit: 'diamond', accentColor: '#00E5FF', pawnHeight: 0.48, hasCrownCrest: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sleek Crimson Striker', values: { suit: 'heart', accentColor: '#FF3B6B', pawnHeight: 0.42, hasCrownCrest: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['polyhedral_dice_set', 'wooden_game_tray', 'royal_chess_king', 'dealer_chip_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const suit = pick(options.suit, ['spade', 'heart', 'diamond', 'club'], 'spade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pawnHeight = clamp(options.pawnHeight, 0.34, 0.58, 0.44);
    const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ suit, accentColor, pawnHeight, hasCrownCrest, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        spade: { wood: '#344156', felt: '#1F5E43', brass: '#D4A24C', gem: '#2F81F7', ink: '#1E2530', backBg: '#233554' },
        heart: { wood: '#6E2A35', felt: '#235940', brass: '#E0AE54', gem: '#FF3B6B', ink: '#C92A3E', backBg: '#6B1F2E' },
        diamond: { wood: '#2D526B', felt: '#215447', brass: '#D9AE5B', gem: '#00C8FF', ink: '#C92A3E', backBg: '#1D4D6B' },
        club: { wood: '#5A3A22', felt: '#265938', brass: '#C8A055', gem: '#3BD16F', ink: '#1E2530', backBg: '#254D35' }
    };
    const pal = PALETTES[suit] || PALETTES.spade;
    const gemHex = resolveHex(accentColor, pal.gem);

    const totalH = pawnHeight * S;
    const feltH = 0.012 * S;
    const baseH = totalH * 0.17;
    const stemH = totalH * 0.30;
    const stemTopY = feltH + baseH + stemH;
    const cardH = totalH * 0.46;
    const cardW = cardH * 0.72;
    const cardThick = 0.020 * S;
    const claspY = stemTopY + 0.010 * S;
    const cardCenterY = claspY + cardH * 0.5 - 0.014 * S;
    const cardTopY = cardCenterY + cardH * 0.5;

    const L = strictLayout({
        S,
        totalH,
        feltH,
        baseH,
        stemH,
        stemTopY,
        claspY,
        cardW,
        cardH,
        cardThick,
        cardCenterY,
        cardTopY,
        rBase: 0.112 * S,
        rWaist: 0.046 * S,
        rCollar: 0.068 * S,
        rRivet: 0.0085 * S,
        rGem: 0.019 * S,
        jawThick: 0.012 * S
    });

    const matFelt = makeMat('mat_pawn_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_pawn_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.46, metalness: 0.04, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_pawn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCard = makeMat('mat_card_stock', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.68, metalness: 0.02
    });
    const matGem = makeMat('mat_core_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.15,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const drawSuitGlyph = (ctx, suitName, cx, cy, size, fill) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = fill;
        ctx.beginPath();
        if (suitName === 'diamond') {
            ctx.moveTo(0, -size);
            ctx.quadraticCurveTo(size * 0.28, -size * 0.28, size * 0.82, 0);
            ctx.quadraticCurveTo(size * 0.28, size * 0.28, 0, size);
            ctx.quadraticCurveTo(-size * 0.28, size * 0.28, -size * 0.82, 0);
            ctx.quadraticCurveTo(-size * 0.28, -size * 0.28, 0, -size);
            ctx.closePath();
            ctx.fill();
        } else if (suitName === 'heart') {
            ctx.moveTo(0, size * 0.88);
            ctx.bezierCurveTo(-size * 1.15, size * 0.12, -size * 1.05, -size * 0.95, 0, -size * 0.32);
            ctx.bezierCurveTo(size * 1.05, -size * 0.95, size * 1.15, size * 0.12, 0, size * 0.88);
            ctx.closePath();
            ctx.fill();
        } else if (suitName === 'spade') {
            ctx.moveTo(0, -size * 0.96);
            ctx.bezierCurveTo(size * 1.10, -size * 0.05, size * 0.98, size * 0.72, 0, size * 0.30);
            ctx.bezierCurveTo(-size * 0.98, size * 0.72, -size * 1.10, -size * 0.05, 0, -size * 0.96);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(-size * 0.12, size * 0.18);
            ctx.lineTo(size * 0.12, size * 0.18);
            ctx.lineTo(size * 0.34, size * 0.92);
            ctx.lineTo(-size * 0.34, size * 0.92);
            ctx.closePath();
            ctx.fill();
        } else {
            const r = size * 0.42;
            ctx.arc(0, -size * 0.36, r, 0, Math.PI * 2);
            ctx.arc(-size * 0.44, size * 0.14, r, 0, Math.PI * 2);
            ctx.arc(size * 0.44, size * 0.14, r, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(-size * 0.12, size * 0.16);
            ctx.lineTo(size * 0.12, size * 0.16);
            ctx.lineTo(size * 0.34, size * 0.92);
            ctx.lineTo(-size * 0.34, size * 0.92);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    };

    const matCardFront = makeCanvasDecal('mat_card_front_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF7E8';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 3;
        ctx.strokeRect(36, 36, w - 72, h - 72);

        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 64px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A', 76, 86, 68);
        drawSuitGlyph(ctx, suit, 76, 146, 22, pal.ink);

        ctx.save();
        ctx.translate(w - 76, h - 86);
        ctx.rotate(Math.PI);
        ctx.fillText('A', 0, 0, 68);
        ctx.restore();
        drawSuitGlyph(ctx, suit, w - 76, h - 146, 22, pal.ink);

        ctx.strokeStyle = 'rgba(212, 162, 76, 0.45)';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.27, 0, Math.PI * 2);
        ctx.stroke();

        drawSuitGlyph(ctx, suit, w * 0.5, h * 0.5, w * 0.19, pal.ink);
    }, { width: 512, height: 512, roughness: 0.62, metalness: 0.04 });

    const matCardBack = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF7E8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.backBg;
        ctx.fillRect(26, 26, w - 52, h - 52);

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(38, 38, w - 76, h - 76);

        ctx.strokeStyle = 'rgba(232, 194, 114, 0.35)';
        ctx.lineWidth = 3;
        const step = 48;
        for (let x = 48; x < w - 48; x += step) {
            for (let y = 48; y < h - 48; y += step) {
                ctx.beginPath();
                ctx.moveTo(x + step * 0.5, y + 6);
                ctx.lineTo(x + step - 6, y + step * 0.5);
                ctx.lineTo(x + step * 0.5, y + step - 6);
                ctx.lineTo(x + 6, y + step * 0.5);
                ctx.closePath();
                ctx.stroke();
            }
        }

        ctx.fillStyle = pal.brass;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 62, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.backBg;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 48, 0, Math.PI * 2);
        ctx.fill();
        drawSuitGlyph(ctx, suit, w * 0.5, h * 0.5, 28, pal.brass);
    }, { width: 512, height: 512, roughness: 0.58, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.suit] || PALETTES.spade;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pawn_wood) matByName.mat_pawn_wood.color.set(p.wood);
        if (matByName.mat_pawn_felt) matByName.mat_pawn_felt.color.set(p.felt);
        if (matByName.mat_pawn_brass) matByName.mat_pawn_brass.color.set(p.brass);
        if (matByName.mat_core_gem) {
            matByName.mat_core_gem.color.set(g);
            setDayEmissive(matByName.mat_core_gem, g, 0.28);
            setNightEmissive(matByName.mat_core_gem, g, 1.35);
        }
    });

    const feltGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.93, 0], [L.rBase * 0.95, L.feltH * 0.65],
        [L.rBase * 0.90, L.feltH], [0, L.feltH]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('pawn_felt_pad', feltGeo, matFelt)));
    feltGeo.dispose();

    const baseGeo = makeLatheProfile([
        [0, L.feltH - 0.003 * S], [L.rBase * 0.98, L.feltH - 0.003 * S],
        [L.rBase, L.feltH + L.baseH * 0.28], [L.rBase * 0.96, L.feltH + L.baseH * 0.55],
        [L.rBase * 0.84, L.feltH + L.baseH * 0.78], [L.rBase * 0.74, L.feltH + L.baseH],
        [0, L.feltH + L.baseH]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('pawn_base_plinth', baseGeo, matWood)));
    baseGeo.dispose();

    const baseCollarY0 = L.feltH + L.baseH * 0.26;
    const baseCollarY1 = L.feltH + L.baseH * 0.56;
    const baseCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, baseCollarY0], [L.rBase * 1.045, baseCollarY0],
        [L.rBase * 1.06, (baseCollarY0 + baseCollarY1) * 0.5],
        [L.rBase * 1.03, baseCollarY1], [0, baseCollarY1]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('pawn_base_collar', baseCollarGeo, matBrass)));
    baseCollarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`pawn_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(
            Math.cos(ang) * L.rBase * 1.045,
            (baseCollarY0 + baseCollarY1) * 0.5,
            Math.sin(ang) * L.rBase * 1.045
        );
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const stemY0 = L.feltH + L.baseH - 0.012 * S;
    const stemGeo = makeLatheProfile([
        [0, stemY0], [L.rBase * 0.68, stemY0],
        [L.rBase * 0.64, stemY0 + L.stemH * 0.18],
        [L.rWaist * 1.12, stemY0 + L.stemH * 0.46],
        [L.rWaist, stemY0 + L.stemH * 0.72],
        [L.rCollar * 0.94, L.stemTopY - 0.012 * S],
        [L.rCollar, L.stemTopY], [0, L.stemTopY]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('pawn_stem', stemGeo, matWood)));
    stemGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.stemTopY - 0.016 * S], [L.rCollar * 1.04, L.stemTopY - 0.014 * S],
        [L.rCollar * 1.12, L.stemTopY - 0.002 * S],
        [L.rCollar * 1.08, L.stemTopY + 0.012 * S],
        [L.rCollar * 0.88, L.stemTopY + 0.016 * S], [0, L.stemTopY + 0.016 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('pawn_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const claspBaseGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.cardW * 0.62, 0.028 * S, L.cardThick + L.jawThick * 2.1, 0.006 * S, 2, 2.4)
    );
    const claspBase = makeMesh('pawn_clasp_base', claspBaseGeo, matBrass);
    claspBase.position.set(0, L.claspY + 0.004 * S, 0);
    animGroup.add(markNamedPart(claspBase));
    claspBaseGeo.dispose();

    const jawGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.cardW * 0.50, 0.036 * S, L.jawThick, 0.004 * S, 2, 2.35)
    );
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const jaw = makeMesh(`pawn_clasp_jaw_${tag}`, jawGeo, matBrass);
        jaw.position.set(0, L.claspY + 0.014 * S, sgn * (L.cardThick * 0.5 + L.jawThick * 0.5 - 0.002 * S));
        animGroup.add(jaw);
    }
    jawGeo.dispose();

    const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardThick, 0.006 * S, 2, 2.45);
    const cardMesh = makeMesh('pawn_card_slab', cardGeo, matCard);
    cardMesh.position.set(0, L.cardCenterY, 0);
    animGroup.add(markNamedPart(cardMesh));
    cardGeo.dispose();

    mountSurfaceDecal('pawn_card_front_decal', cardMesh, matCardFront, [L.cardW * 0.90, L.cardH * 0.88], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.008 * S], conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('pawn_card_back_decal', cardMesh, matCardBack, [L.cardW * 0.90, L.cardH * 0.88], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.008 * S], conformToSurface: 'auto', parent: animGroup
    });

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.claspY + 0.014 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    for (const [tag, sgn] of [['front', 1], ['back', -1]]) {
        const gem = makeMesh(`pawn_core_gem_${tag}`, coreGemGeo, matGem, false);
        gem.position.set(0, 0, sgn * (L.cardThick * 0.5 + L.jawThick + 0.001 * S));
        gem.scale.set(0.85, 1.15, 0.55);
        corePivot.add(markNamedPart(gem));
    }
    coreGemGeo.dispose();

    const pinGeo = new THREE.SphereGeometry(L.rRivet * 0.9, 8, 6);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const pin = makeMesh(`pawn_clasp_pin_${tag}`, pinGeo, matBrass);
        pin.position.set(sgn * L.cardW * 0.31, L.claspY + 0.008 * S, 0);
        animGroup.add(pin);
    }
    pinGeo.dispose();

    const scrollCapGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const scrollPts = [
            [sgn * L.rCollar * 0.82, L.stemTopY - 0.004 * S, 0],
            [sgn * (L.cardW * 0.52 + 0.016 * S), L.claspY + 0.016 * S, 0],
            [sgn * (L.cardW * 0.52 + 0.012 * S), L.claspY + L.cardH * 0.16, 0],
            [sgn * (L.cardW * 0.50 - 0.004 * S), L.claspY + L.cardH * 0.24, 0]
        ];
        const scrollGeo = makeTaperedTube(scrollPts, [0.009 * S, 0.0075 * S, 0.0065 * S, 0.0055 * S], 12, 8, { profile: 'round' });
        animGroup.add(makeMesh(`pawn_scroll_${tag}`, scrollGeo, matBrass));
        scrollGeo.dispose();

        const cap = makeMesh(`pawn_scroll_cap_${tag}`, scrollCapGeo, matBrass);
        cap.position.set(sgn * (L.cardW * 0.50 + 0.002 * S), L.claspY + L.cardH * 0.24, 0);
        animGroup.add(cap);
    }
    scrollCapGeo.dispose();

    if (hasCrownCrest) {
        const crownBarGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.cardW * 0.58, 0.018 * S, L.cardThick + 0.010 * S, 0.004 * S, 2, 2.4)
        );
        const crownBar = makeMesh('pawn_crown_bar', crownBarGeo, matBrass);
        crownBar.position.set(0, L.cardTopY + 0.003 * S, 0);
        animGroup.add(markNamedPart(crownBar));
        crownBarGeo.dispose();

        const archPts = [
            [-L.cardW * 0.26, L.cardTopY + 0.004 * S, 0],
            [-L.cardW * 0.14, L.cardTopY + 0.032 * S, 0],
            [0, L.cardTopY + 0.044 * S, 0],
            [L.cardW * 0.14, L.cardTopY + 0.032 * S, 0],
            [L.cardW * 0.26, L.cardTopY + 0.004 * S, 0]
        ];
        const archGeo = makeTaperedTube(archPts, [0.006 * S, 0.008 * S, 0.009 * S, 0.008 * S, 0.006 * S], 14, 8, { profile: 'round' });
        animGroup.add(makeMesh('pawn_crown_arch', archGeo, matBrass));
        archGeo.dispose();

        const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.008 * S, 0], [0.005 * S, 0.018 * S], [0.009 * S, 0.025 * S], [0, 0.030 * S]
        ], 10));
        for (const [tag, ox, oy, sc] of [
            ['l', -L.cardW * 0.16, L.cardTopY + 0.026 * S, 0.85],
            ['c', 0, L.cardTopY + 0.040 * S, 1.05],
            ['r', L.cardW * 0.16, L.cardTopY + 0.026 * S, 0.85]
        ]) {
            const sp = makeMesh(`pawn_crown_spire_${tag}`, spireGeo, matBrass);
            sp.position.set(ox, oy, 0);
            sp.scale.setScalar(sc);
            animGroup.add(sp);
        }
        spireGeo.dispose();

        const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
        const crownGem = makeMesh('pawn_crown_gem', crownGemGeo, matGem, false);
        crownGem.position.set(0, L.cardTopY + 0.024 * S, 0);
        crownGem.scale.set(0.95, 1.15, 0.80);
        animGroup.add(markNamedPart(crownGem));
        crownGemGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5) * Math.PI;
            const pip = makeMesh(`pawn_plinth_pip_${i + 1}`, pipGeo, matGem, false);
            pip.position.set(
                Math.cos(ang) * L.rBase * 0.80,
                L.feltH + L.baseH * 0.84,
                Math.sin(ang) * L.rBase * 0.80
            );
            pip.scale.set(1.0, 0.65, 1.0);
            animGroup.add(pip);
        }
        pipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_pawn_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}