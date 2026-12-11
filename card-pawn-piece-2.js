// Asset: card_pawn_piece | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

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
    affordances: ['collectible_pickup', 'boardgame_piece', 'card_stand'],
    sceneTags: ['boardgame', 'pawn', 'card', 'chess', 'tabletop', 'token', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        suitTheme: { type: 'select', group: 'style', default: 'crimson_heart', options: ['crimson_heart', 'royal_spade', 'emerald_club', 'gilded_diamond'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.24, step: 0.06 },
        hasCardPlaque: { type: 'boolean', group: 'structure', default: true },
        hasCrownTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Heart Pawn', values: { suitTheme: 'crimson_heart', accentColor: '', bodyHeight: 1.0, hasCardPlaque: true, hasCrownTrim: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Club Token', values: { suitTheme: 'emerald_club', accentColor: '', bodyHeight: 0.78, hasCardPlaque: false, hasCrownTrim: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Diamond Monarch', values: { suitTheme: 'gilded_diamond', accentColor: '', bodyHeight: 1.24, hasCardPlaque: true, hasCrownTrim: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Night Spade', values: { suitTheme: 'royal_spade', accentColor: '#00E5FF', bodyHeight: 1.06, hasCardPlaque: true, hasCrownTrim: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Orb Pawn', values: { suitTheme: 'royal_spade', accentColor: '#FF3B6B', bodyHeight: 0.92, hasCardPlaque: false, hasCrownTrim: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['polyhedral_dice_set', 'wooden_game_board_tray', 'dealer_chip_stack', 'hourglass_turn_timer'],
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

    const suitTheme = pick(options.suitTheme, ['crimson_heart', 'royal_spade', 'emerald_club', 'gilded_diamond'], 'crimson_heart');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyHeight = clamp(options.bodyHeight, 0.78, 1.24, 1.0);
    const hasCardPlaque = options.hasCardPlaque !== undefined ? Boolean(options.hasCardPlaque) : true;
    const hasCrownTrim = options.hasCrownTrim !== undefined ? Boolean(options.hasCrownTrim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ suitTheme, accentColor, bodyHeight, hasCardPlaque, hasCrownTrim, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson_heart: { body: '#C93B4B', felt: '#6E1E2B', trim: '#D4A24C', gem: '#FF3B6B', ink: '#B81D33', suit: 'heart', rank: 'A' },
        royal_spade: { body: '#2B3A55', felt: '#1C2436', trim: '#C4CEDB', gem: '#00E5FF', ink: '#1D2433', suit: 'spade', rank: 'K' },
        emerald_club: { body: '#2E7A52', felt: '#1D4D34', trim: '#D4A24C', gem: '#4DFF9E', ink: '#1B4F35', suit: 'club', rank: 'Q' },
        gilded_diamond: { body: '#2F6FD6', felt: '#1E3F7A', trim: '#E6B84C', gem: '#FF9E2C', ink: '#C93B4B', suit: 'diamond', rank: 'J' }
    };
    const pal = PALETTES[suitTheme] || PALETTES.crimson_heart;
    const gemHex = resolveHex(accentColor, pal.gem);

    const stemH = 0.165 * bodyHeight * S;
    const baseH = 0.072 * S;
    const collarY = baseH + stemH;
    const cardW = 0.165 * S;
    const cardH = 0.228 * S;
    const cardD = 0.022 * S;
    const rHead = 0.068 * S;
    const crownBaseY = hasCardPlaque ? (collarY + 0.028 * S + cardH) : (collarY + 0.018 * S + rHead * 1.92);

    const L = strictLayout({
        S,
        bodyHeight,
        rFelt: 0.116 * S,
        rBase: 0.124 * S,
        baseH,
        stemH,
        rWaist: 0.044 * S,
        rCollar: 0.076 * S,
        collarY,
        cardW,
        cardH,
        cardD,
        rHead,
        rGem: 0.018 * S,
        rStud: 0.010 * S,
        crownBaseY,
        totalH: crownBaseY + (hasCrownTrim ? 0.056 * S : 0.018 * S)
    });

    const matFelt = makeMat('mat_pawn_felt', 'cloth_accent', {
        color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth_fold', weathering: 'none'
    });
    const matBody = makeMat('mat_pawn_body', 'primary_surface', {
        color: pal.body, roughness: 0.42, metalness: 0.06, aoMode: 'warm', weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
    });
    const matCard = makeMat('mat_pawn_card', 'secondary_trim', {
        color: '#FFF6E5', roughness: 0.56, metalness: 0.02, aoMode: 'warm', weathering: 'none'
    });
    const matTrim = makeMat('mat_pawn_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_pawn_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.30,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.30,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.suitTheme] || PALETTES.crimson_heart;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_pawn_body) matByName.mat_pawn_body.color.set(p.body);
        if (matByName.mat_pawn_felt) matByName.mat_pawn_felt.color.set(p.felt);
        if (matByName.mat_pawn_trim) matByName.mat_pawn_trim.color.set(p.trim);
        if (matByName.mat_pawn_gem) {
            matByName.mat_pawn_gem.color.set(g);
            setDayEmissive(matByName.mat_pawn_gem, g, 0.30);
            setNightEmissive(matByName.mat_pawn_gem, g, 1.35);
        }
    });

    const drawSuitShape = (ctx, cx, cy, sz, suitKind) => {
        ctx.beginPath();
        if (suitKind === 'heart') {
            ctx.moveTo(cx, cy + sz * 0.55);
            ctx.bezierCurveTo(cx - sz * 0.72, cy + sz * 0.10, cx - sz * 0.68, cy - sz * 0.55, cx - sz * 0.24, cy - sz * 0.52);
            ctx.bezierCurveTo(cx - sz * 0.06, cy - sz * 0.50, cx, cy - sz * 0.30, cx, cy - sz * 0.20);
            ctx.bezierCurveTo(cx, cy - sz * 0.30, cx + sz * 0.06, cy - sz * 0.50, cx + sz * 0.24, cy - sz * 0.52);
            ctx.bezierCurveTo(cx + sz * 0.68, cy - sz * 0.55, cx + sz * 0.72, cy + sz * 0.10, cx, cy + sz * 0.55);
        } else if (suitKind === 'diamond') {
            ctx.moveTo(cx, cy - sz * 0.62);
            ctx.quadraticCurveTo(cx + sz * 0.18, cy - sz * 0.16, cx + sz * 0.50, cy);
            ctx.quadraticCurveTo(cx + sz * 0.18, cy + sz * 0.16, cx, cy + sz * 0.62);
            ctx.quadraticCurveTo(cx - sz * 0.18, cy + sz * 0.16, cx - sz * 0.50, cy);
            ctx.quadraticCurveTo(cx - sz * 0.18, cy - sz * 0.16, cx, cy - sz * 0.62);
        } else if (suitKind === 'spade') {
            ctx.moveTo(cx, cy - sz * 0.62);
            ctx.bezierCurveTo(cx + sz * 0.62, cy - sz * 0.10, cx + sz * 0.60, cy + sz * 0.38, cx + sz * 0.14, cy + sz * 0.26);
            ctx.lineTo(cx + sz * 0.22, cy + sz * 0.58);
            ctx.lineTo(cx - sz * 0.22, cy + sz * 0.58);
            ctx.lineTo(cx - sz * 0.14, cy + sz * 0.26);
            ctx.bezierCurveTo(cx - sz * 0.60, cy + sz * 0.38, cx - sz * 0.62, cy - sz * 0.10, cx, cy - sz * 0.62);
        } else {
            ctx.arc(cx, cy - sz * 0.28, sz * 0.26, 0, Math.PI * 2);
            ctx.arc(cx - sz * 0.28, cy + sz * 0.08, sz * 0.25, 0, Math.PI * 2);
            ctx.arc(cx + sz * 0.28, cy + sz * 0.08, sz * 0.25, 0, Math.PI * 2);
            ctx.moveTo(cx, cy + sz * 0.05);
            ctx.lineTo(cx + sz * 0.20, cy + sz * 0.58);
            ctx.lineTo(cx - sz * 0.20, cy + sz * 0.58);
            ctx.closePath();
        }
        ctx.fill();
    };

    const feltGeo = makeLatheProfile([
        [0, 0], [L.rFelt, 0], [L.rFelt, 0.011 * S], [L.rFelt * 0.94, 0.014 * S], [0, 0.014 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('pawn_felt_pad', feltGeo, matFelt)));
    feltGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.008 * S],
        [L.rBase, 0.008 * S],
        [L.rBase * 1.02, 0.022 * S],
        [L.rBase * 0.94, 0.036 * S],
        [L.rBase * 0.96, 0.048 * S],
        [L.rBase * 0.78, L.baseH],
        [0, L.baseH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('pawn_base_plinth', plinthGeo, matBody)));
    plinthGeo.dispose();

    const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.028 * S],
        [L.rBase * 1.00, 0.028 * S],
        [L.rBase * 1.05, 0.036 * S],
        [L.rBase * 1.00, 0.046 * S],
        [0, 0.046 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('pawn_base_brass_ring', baseRingGeo, matTrim)));
    baseRingGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const stud = makeMesh(`pawn_base_stud_${i + 1}`, studGeo, matTrim);
        stud.position.set(Math.cos(a) * L.rBase * 1.02, 0.037 * S, Math.sin(a) * L.rBase * 1.02);
        stud.scale.set(1.0, 0.75, 1.0);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const stemGeo = makeLatheProfile([
        [0, L.baseH - 0.010 * S],
        [L.rBase * 0.74, L.baseH - 0.010 * S],
        [L.rBase * 0.66, L.baseH + L.stemH * 0.16],
        [L.rWaist * 1.18, L.baseH + L.stemH * 0.44],
        [L.rWaist, L.baseH + L.stemH * 0.70],
        [L.rWaist * 1.24, L.collarY - 0.006 * S],
        [0, L.collarY + 0.008 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('pawn_stem_body', stemGeo, matBody)));
    stemGeo.dispose();

    const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.baseH + L.stemH * 0.40],
        [L.rWaist * 1.28, L.baseH + L.stemH * 0.40],
        [L.rWaist * 1.38, L.baseH + L.stemH * 0.45],
        [L.rWaist * 1.28, L.baseH + L.stemH * 0.50],
        [0, L.baseH + L.stemH * 0.50]
    ], 18));
    animGroup.add(makeMesh('pawn_waist_band', waistBandGeo, matTrim));
    waistBandGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.collarY - 0.014 * S],
        [L.rCollar * 0.86, L.collarY - 0.014 * S],
        [L.rCollar * 1.04, L.collarY],
        [L.rCollar * 0.94, L.collarY + 0.016 * S],
        [L.rCollar * 0.74, L.collarY + 0.024 * S],
        [0, L.collarY + 0.024 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('pawn_collar_disc', collarGeo, matTrim)));
    collarGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.3));
    const bezelF = makeMesh('pawn_collar_bezel_f', bezelGeo, matTrim);
    bezelF.position.set(0, L.collarY + 0.002 * S, L.rCollar * 0.96);
    bezelF.rotation.z = Math.PI * 0.25;
    animGroup.add(bezelF);

    const bezelB = makeMesh('pawn_collar_bezel_b', bezelGeo, matTrim);
    bezelB.position.set(0, L.collarY + 0.002 * S, -L.rCollar * 0.96);
    bezelB.rotation.z = Math.PI * 0.25;
    animGroup.add(bezelB);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.collarY + 0.002 * S, L.rCollar * 1.04], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    const gemMesh = makeMesh('pawn_core_gem', gemGeo, matGem);
    gemMesh.scale.set(0.88, 1.12, 0.62);
    corePivot.add(markNamedPart(gemMesh));

    const backPip = makeMesh('pawn_back_pip', gemGeo, matTrim);
    backPip.position.set(0, L.collarY + 0.002 * S, -L.rCollar * 1.04);
    backPip.scale.set(0.70, 0.85, 0.50);
    animGroup.add(backPip);
    gemGeo.dispose();

    if (hasCardPlaque) {
        const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.72, 0.030 * S, 0.050 * S, 0.006 * S, 2, 2.4));
        const saddleMesh = makeMesh('pawn_clip_saddle', saddleGeo, matTrim);
        saddleMesh.position.set(0, L.collarY + 0.026 * S, 0);
        animGroup.add(markNamedPart(saddleMesh));
        saddleGeo.dispose();

        const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW * 0.62, 0.044 * S, 0.012 * S, 0.004 * S, 2, 2.3));
        for (const [idx, sgn] of [-1, 1].entries()) {
            const jaw = makeMesh(idx === 0 ? 'pawn_clip_jaw_b' : 'pawn_clip_jaw_f', jawGeo, matTrim);
            jaw.position.set(0, L.collarY + 0.046 * S, sgn * (L.cardD * 0.5 + 0.005 * S));
            animGroup.add(jaw);
        }
        jawGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (const [idx, sx] of [-1, 1].entries()) {
            const riv = makeMesh(`pawn_clip_rivet_${idx === 0 ? 'r' : 'l'}`, rivetGeo, matTrim);
            riv.position.set(sx * L.cardW * 0.22, L.collarY + 0.048 * S, L.cardD * 0.5 + 0.011 * S);
            animGroup.add(riv);
        }
        rivetGeo.dispose();

        const cardCenterY = L.collarY + 0.028 * S + L.cardH * 0.5;
        const cardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.008 * S, 2, 2.45);
        const cardMesh = makeMesh('pawn_card_body', cardGeo, matCard);
        cardMesh.position.set(0, cardCenterY, 0);
        animGroup.add(markNamedPart(cardMesh));
        cardGeo.dispose();

        const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, L.cardD + 0.008 * S, 0.005 * S, 1, 2.3));
        const cornerCoords = [
            [-1, 1], [1, 1], [-1, -1], [1, -1]
        ];
        for (let i = 0; i < cornerCoords.length; i++) {
            const [cx, cy] = cornerCoords[i];
            const cap = makeMesh(`pawn_card_corner_${i + 1}`, cornerGeo, matTrim);
            cap.position.set(cx * (L.cardW * 0.5 - 0.008 * S), cardCenterY + cy * (L.cardH * 0.5 - 0.008 * S), 0);
            animGroup.add(cap);
        }
        cornerGeo.dispose();

        const frontDecalMat = makeCanvasDecal('mat_card_front_decal', (ctx, w, h) => {
            ctx.fillStyle = '#FFF7EA';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = pal.trim;
            ctx.lineWidth = Math.round(w * 0.032);
            ctx.strokeRect(w * 0.06, h * 0.05, w * 0.88, h * 0.90);
            ctx.strokeStyle = pal.ink;
            ctx.lineWidth = Math.round(w * 0.010);
            ctx.strokeRect(w * 0.10, h * 0.08, w * 0.80, h * 0.84);

            ctx.fillStyle = pal.ink;
            drawSuitShape(ctx, w * 0.50, h * 0.50, w * 0.36, pal.suit);

            ctx.font = `bold ${Math.round(w * 0.16)}px serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(pal.rank, w * 0.21, h * 0.19, w * 0.22);
            drawSuitShape(ctx, w * 0.21, h * 0.30, w * 0.11, pal.suit);

            ctx.fillText(pal.rank, w * 0.79, h * 0.81, w * 0.22);
            drawSuitShape(ctx, w * 0.79, h * 0.70, w * 0.11, pal.suit);
        }, { width: 384, height: 512, roughness: 0.48, metalness: 0.04, alphaTest: 0.1 });

        mountSurfaceDecal('pawn_card_front_decal', cardMesh, frontDecalMat, [L.cardW * 0.84, L.cardH * 0.86], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const backDecalMat = makeCanvasDecal('mat_card_back_decal', (ctx, w, h) => {
            ctx.fillStyle = pal.body;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = pal.trim;
            ctx.lineWidth = Math.round(w * 0.035);
            ctx.strokeRect(w * 0.07, h * 0.06, w * 0.86, h * 0.88);
            ctx.lineWidth = Math.round(w * 0.012);
            ctx.strokeRect(w * 0.13, h * 0.11, w * 0.74, h * 0.78);

            ctx.strokeStyle = pal.trim;
            ctx.lineWidth = Math.round(w * 0.014);
            ctx.beginPath();
            ctx.moveTo(w * 0.50, h * 0.18);
            ctx.lineTo(w * 0.78, h * 0.50);
            ctx.lineTo(w * 0.50, h * 0.82);
            ctx.lineTo(w * 0.22, h * 0.50);
            ctx.closePath();
            ctx.stroke();

            ctx.fillStyle = pal.trim;
            drawSuitShape(ctx, w * 0.50, h * 0.50, w * 0.24, pal.suit);
        }, { width: 384, height: 512, roughness: 0.44, metalness: 0.14, alphaTest: 0.1 });

        mountSurfaceDecal('pawn_card_back_decal', cardMesh, backDecalMat, [L.cardW * 0.84, L.cardH * 0.86], {
            face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    } else {
        const orbBaseY = L.collarY + 0.016 * S;
        const orbPts = [];
        for (let k = 0; k <= 12; k++) {
            const t = k / 12;
            const ang = t * Math.PI;
            const r = (k === 0 || k === 12) ? 0 : Math.sin(ang) * L.rHead;
            const y = orbBaseY + (1 - Math.cos(ang)) * L.rHead * 0.96;
            orbPts.push([r, y]);
        }
        const orbGeo = makeLatheProfile(orbPts, 20);
        const orbMesh = makeMesh('pawn_head_orb', orbGeo, matBody);
        animGroup.add(markNamedPart(orbMesh));
        orbGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, orbBaseY + L.rHead * 1.84],
            [L.rHead * 0.40, orbBaseY + L.rHead * 1.84],
            [L.rHead * 0.30, orbBaseY + L.rHead * 2.02],
            [0, orbBaseY + L.rHead * 2.04]
        ], 14));
        animGroup.add(makeMesh('pawn_head_cap_ring', capGeo, matTrim));
        capGeo.dispose();

        const medRadius = L.rHead * 0.54;
        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [medRadius, 0], [medRadius * 0.94, 0.012 * S], [0, 0.012 * S]
        ], 18));
        const medDecalMat = makeCanvasDecal('mat_medallion_suit_decal', (ctx, w, h) => {
            ctx.fillStyle = '#FFF6E5';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = pal.trim;
            ctx.lineWidth = Math.round(w * 0.07);
            ctx.beginPath();
            ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = pal.ink;
            drawSuitShape(ctx, w * 0.5, h * 0.5, w * 0.52, pal.suit);
        }, { size: 256, clipCircle: true, roughness: 0.46, metalness: 0.05 });

        const orbCenterY = orbBaseY + L.rHead * 0.96;
        for (const [idx, sgn] of [1, -1].entries()) {
            const disc = makeMesh(idx === 0 ? 'pawn_medallion_disc_f' : 'pawn_medallion_disc_b', medGeo, matTrim);
            disc.rotation.x = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
            disc.position.set(0, orbCenterY, sgn * (L.rHead * 0.88));
            animGroup.add(disc);

            mountSurfaceDecal(idx === 0 ? 'pawn_medallion_decal_f' : 'pawn_medallion_decal_b', disc, medDecalMat, [medRadius * 1.72, medRadius * 1.72], {
                face: sgn > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
            });
        }
        medGeo.dispose();
    }

    if (hasCrownTrim) {
        for (const [idx, sx] of [-1, 1].entries()) {
            const scrollPts = [
                [sx * L.rBase * 0.72, L.baseH * 0.78, 0],
                [sx * L.rBase * 0.86, L.baseH + L.stemH * 0.25, 0],
                [sx * L.rWaist * 1.55, L.baseH + L.stemH * 0.62, 0],
                [sx * L.rCollar * 0.82, L.collarY - 0.004 * S, 0]
            ];
            const scrollGeo = makeTaperedTube(scrollPts, [0.011 * S, 0.012 * S, 0.010 * S, 0.009 * S], 12, 8, { profile: 'd_trim' });
            animGroup.add(makeMesh(`pawn_scroll_bracket_${idx === 0 ? 'r' : 'l'}`, scrollGeo, matTrim));
            scrollGeo.dispose();
        }

        const crownBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.020 * S, 0.032 * S, 0.005 * S, 2, 2.3));
        const crownBand = makeMesh('pawn_crown_band', crownBandGeo, matTrim);
        crownBand.position.set(0, L.crownBaseY + 0.004 * S, 0);
        animGroup.add(markNamedPart(crownBand));
        crownBandGeo.dispose();

        const tineGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.006 * S, 0.028 * S], [0, 0.030 * S]
        ], 8));
        const orbTipGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (const [ti, tx, th] of [[1, -0.024, 0.85], [2, 0, 1.15], [3, 0.024, 0.85]]) {
            const tine = makeMesh(`pawn_crown_tine_${ti}`, tineGeo, matTrim);
            tine.position.set(tx * S, L.crownBaseY + 0.010 * S, 0);
            tine.scale.set(1, th, 1);
            animGroup.add(tine);

            const tipOrb = makeMesh(`pawn_crown_orb_${ti}`, orbTipGeo, ti === 2 ? matGem : matTrim);
            tipOrb.position.set(tx * S, L.crownBaseY + 0.010 * S + 0.030 * S * th, 0);
            animGroup.add(tipOrb);
        }
        tineGeo.dispose();
        orbTipGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_card_pawn_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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