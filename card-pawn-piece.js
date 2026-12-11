// Asset: card_pawn_piece | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted tabletop playing-card pawn piece with turned walnut pedestal, brass U-cradle,
// dual-sided 512px suit/lattice card decals, corner clasps, and toggleable crowned core finial.

export const meta = {
    id: 'card_pawn_piece',
    name: 'Card Pawn Piece',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_token'],
    sceneTags: ['boardgame', 'card', 'pawn', 'tabletop', 'token', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        suitStyle: { type: 'select', group: 'style', default: 'spade', options: ['spade', 'heart', 'diamond', 'club'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardHeightRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasCrownFinial: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Spade Pawn', values: { suitStyle: 'spade', accentColor: '', cardHeightRatio: 1.0, hasCrownFinial: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Club Token', values: { suitStyle: 'club', accentColor: '', cardHeightRatio: 0.85, hasCrownFinial: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Diamond Sovereign', values: { suitStyle: 'diamond', accentColor: '', cardHeightRatio: 1.20, hasCrownFinial: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Arcane Spade', values: { suitStyle: 'spade', accentColor: '#00E5FF', cardHeightRatio: 1.05, hasCrownFinial: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Classic Heart Pawn', values: { suitStyle: 'heart', accentColor: '#FF3B6B', cardHeightRatio: 0.92, hasCrownFinial: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['polyhedral_dice_set', 'wooden_game_board_tray', 'brass_turn_hourglass', 'stacked_poker_chips'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const suitStyle = pick(options.suitStyle, ['spade', 'heart', 'diamond', 'club'], 'spade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardHeightRatio = clamp(options.cardHeightRatio, 0.82, 1.22, 1.0);
    const hasCrownFinial = options.hasCrownFinial !== undefined ? Boolean(options.hasCrownFinial) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ suitStyle, accentColor, cardHeightRatio, hasCrownFinial, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: hasCrownFinial ? 'epic' : 'rare'
    });

    const SUIT_PALETTES = {
        spade: { suitHex: '#253552', trimHex: '#2F6FD6', gemHex: '#00E5FF', woodHex: '#6E4726', brassHex: '#D4A24C', feltHex: '#235B3A', rank: 'A', sym: '♠' },
        heart: { suitHex: '#B8293D', trimHex: '#C93B4B', gemHex: '#FF3B6B', woodHex: '#7D4F2D', brassHex: '#E0B25A', feltHex: '#6D1D2B', rank: 'Q', sym: '♥' },
        diamond: { suitHex: '#C9442E', trimHex: '#D96B27', gemHex: '#FF9E2C', woodHex: '#845530', brassHex: '#E6BC5C', feltHex: '#1F4B6E', rank: 'K', sym: '♦' },
        club: { suitHex: '#1F4E3D', trimHex: '#3B8C5A', gemHex: '#38E08A', woodHex: '#634124', brassHex: '#C99A49', feltHex: '#2E3B4E', rank: 'J', sym: '♣' }
    };
    const pal = SUIT_PALETTES[suitStyle] || SUIT_PALETTES.spade;
    const gemHex = resolveHex(accentColor, pal.gemHex);

    const rBase = 0.112 * S;
    const feltH = 0.010 * S;
    const baseH = 0.084 * S;
    const baseTopY = feltH + baseH;
    const cardW = 0.168 * S;
    const cardH = 0.218 * S * cardHeightRatio;
    const cardD = 0.024 * S;
    const cardBotY = baseTopY + 0.010 * S;
    const cardCenterY = cardBotY + cardH * 0.5;
    const cardTopY = cardBotY + cardH;
    const rHead = 0.040 * S;
    const headCenterY = cardTopY + 0.062 * S;
    const crownGemY = headCenterY + rHead + 0.032 * S;

    const L = strictLayout({
        S, rBase, rWaist: 0.052 * S, rCollar: 0.066 * S, rHead, rGem: 0.020 * S,
        feltH, baseH, baseTopY, cardW, cardH, cardD,
        cardBotY, cardCenterY, cardTopY, headCenterY, crownGemY,
        cradleW: 0.096 * S, cradleH: 0.034 * S, cradleD: cardD + 0.018 * S
    });

    const matFelt = makeMat('mat_pawn_felt', 'cloth_accent', {
        color: pal.feltHex, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWood = makeMat('mat_pawn_wood', 'wood_natural', {
        color: pal.woodHex, roughness: 0.68, metalness: 0.03, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matCard = makeMat('mat_pawn_card', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_pawn_trim', 'secondary_trim', {
        color: pal.trimHex, roughness: 0.40, metalness: 0.06, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_pawn_brass', 'metal_hardware', {
        color: pal.brassHex, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_pawn_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const drawSuitShape = (ctx, cx, cy, sz, style, fillHex) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = fillHex;
        ctx.beginPath();
        if (style === 'diamond') {
            ctx.moveTo(0, -sz);
            ctx.quadraticCurveTo(sz * 0.24, -sz * 0.24, sz * 0.82, 0);
            ctx.quadraticCurveTo(sz * 0.24, sz * 0.24, 0, sz);
            ctx.quadraticCurveTo(-sz * 0.24, sz * 0.24, -sz * 0.82, 0);
            ctx.quadraticCurveTo(-sz * 0.24, -sz * 0.24, 0, -sz);
            ctx.fill();
        } else if (style === 'heart') {
            ctx.moveTo(0, sz * 0.88);
            ctx.bezierCurveTo(-sz * 1.05, sz * 0.20, -sz * 0.95, -sz * 0.82, 0, -sz * 0.30);
            ctx.bezierCurveTo(sz * 0.95, -sz * 0.82, sz * 1.05, sz * 0.20, 0, sz * 0.88);
            ctx.fill();
        } else if (style === 'club') {
            ctx.arc(0, -sz * 0.36, sz * 0.36, 0, Math.PI * 2);
            ctx.arc(-sz * 0.38, sz * 0.10, sz * 0.34, 0, Math.PI * 2);
            ctx.arc(sz * 0.38, sz * 0.10, sz * 0.34, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(-sz * 0.12, sz * 0.16);
            ctx.lineTo(sz * 0.12, sz * 0.16);
            ctx.lineTo(sz * 0.26, sz * 0.88);
            ctx.lineTo(-sz * 0.26, sz * 0.88);
            ctx.closePath();
            ctx.fill();
        } else {
            ctx.moveTo(0, -sz * 0.92);
            ctx.bezierCurveTo(sz * 0.95, -sz * 0.18, sz * 0.95, sz * 0.56, 0, sz * 0.28);
            ctx.bezierCurveTo(-sz * 0.95, sz * 0.56, -sz * 0.95, -sz * 0.18, 0, -sz * 0.92);
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(-sz * 0.10, sz * 0.16);
            ctx.lineTo(sz * 0.10, sz * 0.16);
            ctx.lineTo(sz * 0.26, sz * 0.88);
            ctx.lineTo(-sz * 0.26, sz * 0.88);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();
    };

    const matCardFront = makeCanvasDecal('mat_card_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF8EB';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.brassHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = pal.suitHex;
        ctx.lineWidth = 3;
        ctx.strokeRect(36, 36, w - 72, h - 72);

        ctx.fillStyle = pal.suitHex;
        ctx.font = 'bold 68px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.rank, 84, 88, 72);
        drawSuitShape(ctx, 84, 148, 22, suitStyle, pal.suitHex);

        ctx.save();
        ctx.translate(w - 84, h - 88);
        ctx.rotate(Math.PI);
        ctx.fillText(pal.rank, 0, 0, 72);
        drawSuitShape(ctx, 0, 60, 22, suitStyle, pal.suitHex);
        ctx.restore();

        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 112, 0, Math.PI * 2);
        ctx.strokeStyle = pal.brassHex;
        ctx.lineWidth = 6;
        ctx.stroke();

        drawSuitShape(ctx, w * 0.5, h * 0.5, 78, suitStyle, pal.suitHex);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
        ctx.fillStyle = pal.brassHex;
        ctx.fill();
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.04, transparent: true });

    const matCardBack = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.suitHex;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.brassHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.lineWidth = 3;
        ctx.strokeRect(42, 42, w - 84, h - 84);

        ctx.strokeStyle = 'rgba(230, 188, 92, 0.42)';
        ctx.lineWidth = 4;
        for (let i = -w; i < w * 2; i += 44) {
            ctx.beginPath();
            ctx.moveTo(i, 46);
            ctx.lineTo(i + h, h - 46);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(i + h, 46);
            ctx.lineTo(i, h - 46);
            ctx.stroke();
        }
        ctx.fillStyle = pal.suitHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 96);
        ctx.lineTo(w - 96, h * 0.5);
        ctx.lineTo(w * 0.5, h - 96);
        ctx.lineTo(96, h * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = pal.brassHex;
        ctx.lineWidth = 8;
        ctx.stroke();
        drawSuitShape(ctx, w * 0.5, h * 0.5, 48, suitStyle, pal.brassHex);
    }, { width: 512, height: 512, roughness: 0.44, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = SUIT_PALETTES[applied.suitStyle] || SUIT_PALETTES.spade;
        const gHex = rHex(applied.accentColor, p.gemHex);
        if (matByName.mat_pawn_felt) matByName.mat_pawn_felt.color.set(p.feltHex);
        if (matByName.mat_pawn_wood) matByName.mat_pawn_wood.color.set(p.woodHex);
        if (matByName.mat_pawn_trim) matByName.mat_pawn_trim.color.set(p.trimHex);
        if (matByName.mat_pawn_brass) matByName.mat_pawn_brass.color.set(p.brassHex);
        if (matByName.mat_pawn_gem) {
            matByName.mat_pawn_gem.color.set(gHex);
            setDayEmissive(matByName.mat_pawn_gem, gHex, 0.28);
            setNightEmissive(matByName.mat_pawn_gem, gHex, 1.45);
        }
    });

    const feltGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0], [L.rBase * 0.96, L.feltH], [0, L.feltH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('pawn_felt_pad', feltGeo, matFelt)));
    feltGeo.dispose();

    const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.feltH - 0.002 * S],
        [L.rBase * 0.98, L.feltH - 0.002 * S],
        [L.rBase, L.feltH + 0.016 * S],
        [L.rBase * 0.92, L.feltH + 0.030 * S],
        [L.rBase * 0.78, L.feltH + 0.044 * S],
        [L.rWaist, L.feltH + 0.064 * S],
        [L.rCollar, L.baseTopY - 0.006 * S],
        [L.rCollar * 0.92, L.baseTopY],
        [0, L.baseTopY]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('pawn_base_plinth', baseGeo, matWood)));
    baseGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.90, L.feltH + 0.010 * S],
        [L.rBase + 0.007 * S, L.feltH + 0.014 * S],
        [L.rBase + 0.007 * S, L.feltH + 0.026 * S],
        [L.rBase * 0.88, L.feltH + 0.030 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('pawn_base_brass_rim', rimGeo, matBrass)));
    rimGeo.dispose();

    const waistRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWaist * 0.96, L.feltH + 0.056 * S],
        [L.rWaist + 0.010 * S, L.feltH + 0.061 * S],
        [L.rWaist + 0.010 * S, L.feltH + 0.071 * S],
        [L.rWaist * 0.98, L.feltH + 0.075 * S]
    ], 18));
    animGroup.add(makeMesh('pawn_waist_ring', waistRingGeo, matTrim));
    waistRingGeo.dispose();

    const baseStudGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const stud = makeMesh(`pawn_base_stud_${i + 1}`, baseStudGeo, matBrass);
        stud.position.set(Math.cos(ang) * (L.rBase + 0.006 * S), L.feltH + 0.020 * S, Math.sin(ang) * (L.rBase + 0.006 * S));
        animGroup.add(stud);
    }
    baseStudGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW, L.cradleH, L.cradleD, 0.006 * S, 2, 2.35));
    const cradleMesh = markNamedPart(makeMesh('pawn_card_cradle', cradleGeo, matBrass));
    cradleMesh.position.set(0, L.baseTopY + L.cradleH * 0.38, 0);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleW * 0.88, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.4));
    for (const [sideTag, zSign] of [['f', 1], ['b', -1]]) {
        const cheek = makeMesh(`pawn_cradle_cheek_${sideTag}`, cheekGeo, matTrim);
        cheek.position.set(0, L.cardBotY + 0.014 * S, zSign * (L.cardD * 0.5 + 0.006 * S));
        animGroup.add(cheek);
    }
    cheekGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const [ri, rx, rz] of [
        [1, -L.cradleW * 0.32, L.cardD * 0.5 + 0.011 * S],
        [2, L.cradleW * 0.32, L.cardD * 0.5 + 0.011 * S],
        [3, -L.cradleW * 0.32, -(L.cardD * 0.5 + 0.011 * S)],
        [4, L.cradleW * 0.32, -(L.cardD * 0.5 + 0.011 * S)]
    ]) {
        const rivet = makeMesh(`pawn_cradle_rivet_${ri}`, rivetGeo, matBrass);
        rivet.position.set(rx, L.cardBotY + 0.014 * S, rz);
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const cardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.009 * S, 2, 2.35));
    const cardMesh = markNamedPart(makeMesh('pawn_card_body', cardGeo, matCard));
    cardMesh.position.set(0, L.cardCenterY, 0);
    animGroup.add(cardMesh);
    cardGeo.dispose();

    mountSurfaceDecal('pawn_card_face_front', cardMesh, matCardFront, [L.cardW * 0.80, L.cardH * 0.80], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('pawn_card_face_back', cardMesh, matCardBack, [L.cardW * 0.80, L.cardH * 0.80], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, L.cardD + 0.012 * S, 0.005 * S, 1, 2.4));
    for (const [ci, sx, sy] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
        const clasp = makeMesh(`pawn_corner_clasp_${ci}`, claspGeo, matBrass);
        clasp.position.set(sx * (L.cardW * 0.5 - 0.006 * S), L.cardCenterY + sy * (L.cardH * 0.5 - 0.006 * S), 0);
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.cardH * 0.52, L.cardD * 0.70, 0.004 * S, 1, 2.4));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const trim = makeMesh(`pawn_side_trim_${tag}`, sideTrimGeo, matBrass);
        trim.position.set(sx * (L.cardW * 0.5 + 0.001 * S), L.cardCenterY, 0);
        animGroup.add(trim);
    }
    sideTrimGeo.dispose();

    const topSaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, L.cardD + 0.012 * S, 0.005 * S, 1, 2.4));
    const topSaddle = markNamedPart(makeMesh('pawn_top_saddle', topSaddleGeo, matBrass));
    topSaddle.position.set(0, L.cardTopY + 0.002 * S, 0);
    animGroup.add(topSaddle);
    topSaddleGeo.dispose();

    const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cardTopY + 0.006 * S],
        [0.026 * S, L.cardTopY + 0.006 * S],
        [0.016 * S, L.cardTopY + 0.022 * S],
        [0.030 * S, L.cardTopY + 0.032 * S],
        [0.022 * S, L.cardTopY + 0.040 * S],
        [0, L.cardTopY + 0.040 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('pawn_finial_neck', neckGeo, matBrass)));
    neckGeo.dispose();

    const orbPts = [];
    for (let k = 0; k <= 12; k++) {
        const th = (k / 12) * Math.PI;
        const r = Math.sin(th) * L.rHead;
        const y = L.headCenterY - Math.cos(th) * L.rHead * 0.96;
        orbPts.push([k === 0 || k === 12 ? 0 : r, y]);
    }
    const orbGeo = makeLatheProfile(orbPts, 20);
    animGroup.add(markNamedPart(makeMesh('pawn_finial_orb', orbGeo, matTrim)));
    orbGeo.dispose();

    if (hasCrownFinial) {
        const crownBaseY = L.headCenterY + L.rHead * 0.64;
        const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, crownBaseY - 0.004 * S],
            [L.rHead * 0.68, crownBaseY - 0.004 * S],
            [L.rHead * 0.78, crownBaseY + 0.014 * S],
            [L.rHead * 0.62, crownBaseY + 0.016 * S],
            [0, crownBaseY + 0.006 * S]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('pawn_crown_band', crownBandGeo, matBrass)));
        crownBandGeo.dispose();

        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.026 * S, 0.011 * S, 0.003 * S, 1, 2.3, 0.55));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const prong = makeMesh(`pawn_crown_prong_${i + 1}`, prongGeo, matBrass);
            prong.position.set(Math.cos(ang) * L.rHead * 0.66, crownBaseY + 0.018 * S, Math.sin(ang) * L.rHead * 0.66);
            prong.rotation.set(Math.sin(ang) * 0.28, -ang, -Math.cos(ang) * 0.28);
            animGroup.add(prong);
        }
        prongGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.crownGemY, 0], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.85 }
        });

        const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
        gemRaw.scale(0.84, 1.24, 0.84);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
        corePivot.add(markNamedPart(makeMesh('pawn_crown_gem_core', gemGeo, matGem, false)));
        gemGeo.dispose();

        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rGem * 0.74, -L.rGem * 0.30],
            [L.rGem * 0.98, -L.rGem * 0.14],
            [L.rGem * 0.98, L.rGem * 0.14],
            [L.rGem * 0.74, L.rGem * 0.30]
        ], 12));
        corePivot.add(makeMesh('pawn_crown_gem_bezel', bezelGeo, matBrass));
        bezelGeo.dispose();
    } else {
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.headCenterY + L.rHead * 0.84],
            [L.rHead * 0.42, L.headCenterY + L.rHead * 0.84],
            [L.rHead * 0.32, L.headCenterY + L.rHead * 1.06],
            [0, L.headCenterY + L.rHead * 1.12]
        ], 14));
        animGroup.add(markNamedPart(makeMesh('pawn_minimal_cap', capGeo, matBrass)));
        capGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cardCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_pawn_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    addAutoCollider(cardMesh, { name: 'col_card_pawn_slab', type: 'box', parentNode: animGroup, layer: 'pickup' });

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