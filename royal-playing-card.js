// Asset: royal_playing_card | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Royal Ace playing card fan with gilded bevel trim, 512px front/back decals, and velvet tabletop tray.
// Rig: handheld_showcase | Sub-category: tray_kit_boardgame | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'royal_playing_card',
    name: 'Royal Playing Card',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_piece', 'tabletop_prop'],
    sceneTags: ['playing_card', 'card', 'poker', 'boardgame', 'casino', 'tabletop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        suitTheme: { type: 'select', group: 'style', default: 'spades_gold', options: ['spades_gold', 'hearts_crimson', 'diamonds_royal', 'clubs_emerald'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 2 },
        cardHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.28, max: 0.42, step: 0.02 },
        hasVelvetTray: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Spade Trio', values: { suitTheme: 'spades_gold', accentColor: '', cardCount: 3, cardHeight: 0.34, hasVelvetTray: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Ace Clip', values: { suitTheme: 'clubs_emerald', accentColor: '', cardCount: 1, cardHeight: 0.28, hasVelvetTray: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Flush', values: { suitTheme: 'hearts_crimson', accentColor: '', cardCount: 5, cardHeight: 0.40, hasVelvetTray: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Arcane Luminous Hand', values: { suitTheme: 'diamonds_royal', accentColor: '#00E5FF', cardCount: 3, cardHeight: 0.36, hasVelvetTray: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Crimson Fan Stand', values: { suitTheme: 'hearts_crimson', accentColor: '#FF9E2C', cardCount: 5, cardHeight: 0.32, hasVelvetTray: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['casino_poker_chip_stack', 'royal_polyhedral_dice_set', 'mahogany_card_dealer_shoe', 'brass_tabletop_hourglass'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const suitTheme = pick(options.suitTheme, ['spades_gold', 'hearts_crimson', 'diamonds_royal', 'clubs_emerald'], 'spades_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawCount = clampInt(options.cardCount, 1, 5, 3);
    const cardCount = rawCount <= 1 ? 1 : rawCount <= 3 ? 3 : 5;
    const cardHeight = clamp(options.cardHeight, 0.28, 0.42, 0.34);
    const hasVelvetTray = options.hasVelvetTray !== undefined ? Boolean(options.hasVelvetTray) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ suitTheme, accentColor, cardCount, cardHeight, hasVelvetTray, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const THEMES = {
        spades_gold: {
            suit: 'spade', symbol: '\u2660', ink: '#1E242E', backBg: '#1D2F59', backAccent: '#D4A24C',
            velvet: '#1B3B2B', wood: '#6E4726', brass: '#D4A24C', chip: '#C93B4B', gem: '#FF9E2C'
        },
        hearts_crimson: {
            suit: 'heart', symbol: '\u2665', ink: '#C93B4B', backBg: '#6B1D2C', backAccent: '#E6B84C',
            velvet: '#4E1622', wood: '#5C381E', brass: '#E2B454', chip: '#2F6FD6', gem: '#FF3B6B'
        },
        diamonds_royal: {
            suit: 'diamond', symbol: '\u2666', ink: '#C93B4B', backBg: '#2A2356', backAccent: '#7BD8F8',
            velvet: '#1D294D', wood: '#66432B', brass: '#C8A85A', chip: '#D4A24C', gem: '#00E5FF'
        },
        clubs_emerald: {
            suit: 'club', symbol: '\u2663', ink: '#1E2824', backBg: '#1C4A38', backAccent: '#E2C285',
            velvet: '#183C2C', wood: '#7A502C', brass: '#D4A24C', chip: '#3B8C5A', gem: '#45E5A2'
        }
    };
    const th = THEMES[suitTheme] || THEMES.spades_gold;
    const gemHex = resolveHex(accentColor, th.gem);

    const cardH = cardHeight * S;
    const cardW = cardH * 0.68;
    const cardD = 0.016 * S;
    const trayW = Math.max(cardW * 1.56, 0.34 * S);
    const trayD = 0.28 * S;
    const trayH = 0.048 * S;
    const trayBorder = 0.022 * S;
    const trayRecess = 0.026 * S;
    const innerW = trayW - 2 * trayBorder;
    const innerD = trayD - 2 * trayBorder;
    const trayFloorY = trayH - trayRecess;
    const velvetTopY = trayFloorY + 0.008 * S;
    const slotZ = hasVelvetTray ? -innerD * 0.16 : 0;
    const cardBaseY = hasVelvetTray ? velvetTopY + 0.006 * S : 0.022 * S;

    const L = strictLayout({
        S, cardCount, hasVelvetTray,
        cardH, cardW, cardD,
        trayW, trayD, trayH, trayBorder, trayRecess, innerW, innerD,
        trayFloorY, velvetTopY, slotZ, cardBaseY,
        rChip: 0.028 * S, chipH: 0.009 * S, dieSize: 0.040 * S,
        rRivet: 0.0065 * S, rGem: 0.016 * S, rFinial: 0.009 * S,
        frontZoneZ: innerD * 0.26
    });

    const matCardStock = makeMat('mat_card_stock', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.72, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_card_brass', 'metal_hardware', {
        color: th.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_tray_wood', 'wood_natural', {
        color: th.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });
    const matVelvet = makeMat('mat_tray_velvet', 'cloth_accent', {
        color: th.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matChip = makeMat('mat_poker_chip', 'secondary_trim', {
        color: th.chip, roughness: 0.44, metalness: 0.04
    });
    const matDie = makeMat('mat_gaming_die', 'organic_skin', {
        color: '#F7EFE0', roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matGem = makeMat('mat_crown_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.18,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const drawSuitGlyph = (ctx, suit, cx, cy, sz, fillHex) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.fillStyle = fillHex;
        ctx.beginPath();
        if (suit === 'spade') {
            ctx.moveTo(0, -sz * 0.92);
            ctx.bezierCurveTo(sz * 0.85, -sz * 0.10, sz * 0.82, sz * 0.58, sz * 0.16, sz * 0.42);
            ctx.lineTo(sz * 0.26, sz * 0.88);
            ctx.lineTo(-sz * 0.26, sz * 0.88);
            ctx.lineTo(-sz * 0.16, sz * 0.42);
            ctx.bezierCurveTo(-sz * 0.82, sz * 0.58, -sz * 0.85, -sz * 0.10, 0, -sz * 0.92);
        } else if (suit === 'heart') {
            ctx.moveTo(0, sz * 0.88);
            ctx.bezierCurveTo(-sz * 0.92, sz * 0.24, -sz * 0.90, -sz * 0.62, -sz * 0.36, -sz * 0.66);
            ctx.bezierCurveTo(-sz * 0.12, -sz * 0.68, 0, -sz * 0.44, 0, -sz * 0.32);
            ctx.bezierCurveTo(0, -sz * 0.44, sz * 0.12, -sz * 0.68, sz * 0.36, -sz * 0.66);
            ctx.bezierCurveTo(sz * 0.90, -sz * 0.62, sz * 0.92, sz * 0.24, 0, sz * 0.88);
        } else if (suit === 'diamond') {
            ctx.moveTo(0, -sz * 0.94);
            ctx.quadraticCurveTo(sz * 0.36, -sz * 0.32, sz * 0.72, 0);
            ctx.quadraticCurveTo(sz * 0.36, sz * 0.32, 0, sz * 0.94);
            ctx.quadraticCurveTo(-sz * 0.36, sz * 0.32, -sz * 0.72, 0);
            ctx.quadraticCurveTo(-sz * 0.36, -sz * 0.32, 0, -sz * 0.94);
        } else {
            ctx.arc(0, -sz * 0.38, sz * 0.34, 0, Math.PI * 2);
            ctx.arc(-sz * 0.36, sz * 0.14, sz * 0.32, 0, Math.PI * 2);
            ctx.arc(sz * 0.36, sz * 0.14, sz * 0.32, 0, Math.PI * 2);
            ctx.moveTo(0, sz * 0.10);
            ctx.lineTo(sz * 0.26, sz * 0.88);
            ctx.lineTo(-sz * 0.26, sz * 0.88);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    };

    const makeCardFrontMat = (matName, rankLabel, isHero) => makeCanvasDecal(matName, (ctx, w, h) => {
        ctx.fillStyle = '#FFF7E8';
        ctx.fillRect(0, 0, w, h);

        ctx.strokeStyle = th.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.strokeStyle = th.ink;
        ctx.lineWidth = 3;
        ctx.strokeRect(34, 34, w - 68, h - 68);

        ctx.fillStyle = th.ink;
        ctx.font = 'bold 78px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(rankLabel, 84, 92, 92);
        drawSuitGlyph(ctx, th.suit, 84, 158, 30, th.ink);

        ctx.save();
        ctx.translate(w - 84, h - 92);
        ctx.rotate(Math.PI);
        ctx.fillText(rankLabel, 0, 0, 92);
        drawSuitGlyph(ctx, th.suit, 0, 66, 30, th.ink);
        ctx.restore();

        ctx.strokeStyle = th.brass;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, isHero ? 124 : 96, 0, Math.PI * 2);
        ctx.stroke();

        if (isHero) {
            for (let k = 0; k < 12; k++) {
                const a = (k / 12) * Math.PI * 2;
                ctx.beginPath();
                ctx.moveTo(w * 0.5 + Math.cos(a) * 124, h * 0.5 + Math.sin(a) * 124);
                ctx.lineTo(w * 0.5 + Math.cos(a) * 144, h * 0.5 + Math.sin(a) * 144);
                ctx.stroke();
            }
            drawSuitGlyph(ctx, th.suit, w * 0.5, h * 0.5, 98, th.ink);
            drawSuitGlyph(ctx, th.suit, w * 0.5, h * 0.5 + 4, 42, th.brass);
        } else {
            drawSuitGlyph(ctx, th.suit, w * 0.5, h * 0.5, 72, th.ink);
        }
    }, {
        size: 512, roughness: 0.64, metalness: 0.04,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });

    const matCardFrontHero = makeCardFrontMat('mat_decal_card_ace', 'A', true);
    const matCardFrontKing = makeCardFrontMat('mat_decal_card_king', 'K', false);
    const matCardFrontQueen = makeCardFrontMat('mat_decal_card_queen', 'Q', false);
    const matCardFrontJack = makeCardFrontMat('mat_decal_card_jack', 'J', false);
    const matCardFrontTen = makeCardFrontMat('mat_decal_card_ten', '10', false);

    const matCardBack = makeCanvasDecal('mat_decal_card_back', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = th.backBg;
        ctx.fillRect(26, 26, w - 52, h - 52);

        ctx.strokeStyle = th.backAccent;
        ctx.lineWidth = 6;
        ctx.strokeRect(38, 38, w - 76, h - 76);

        ctx.lineWidth = 2.5;
        ctx.strokeStyle = th.backAccent;
        const step = 44;
        for (let y = 56; y <= h - 56; y += step) {
            for (let x = 56; x <= w - 56; x += step) {
                ctx.beginPath();
                ctx.moveTo(x, y - 16);
                ctx.lineTo(x + 16, y);
                ctx.lineTo(x, y + 16);
                ctx.lineTo(x - 16, y);
                ctx.closePath();
                ctx.stroke();
            }
        }

        ctx.fillStyle = th.backBg;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, 86, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.strokeStyle = th.backAccent;
        ctx.stroke();
        drawSuitGlyph(ctx, th.suit, w * 0.5, h * 0.5, 52, th.backAccent);
    }, {
        size: 512, roughness: 0.62, metalness: 0.08,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const t = THEMES[applied.suitTheme] || THEMES.spades_gold;
        const g = rHex(applied.accentColor, t.gem);
        if (matByName.mat_card_brass) matByName.mat_card_brass.color.set(t.brass);
        if (matByName.mat_tray_wood) matByName.mat_tray_wood.color.set(t.wood);
        if (matByName.mat_tray_velvet) matByName.mat_tray_velvet.color.set(t.velvet);
        if (matByName.mat_poker_chip) matByName.mat_poker_chip.color.set(t.chip);
        if (matByName.mat_crown_gem) {
            matByName.mat_crown_gem.color.set(g);
            setDayEmissive(matByName.mat_crown_gem, g, 0.28);
            setNightEmissive(matByName.mat_crown_gem, g, 1.35);
        }
        for (const nm of ['mat_decal_card_ace', 'mat_decal_card_king', 'mat_decal_card_queen', 'mat_decal_card_jack', 'mat_decal_card_ten', 'mat_decal_card_back']) {
            if (matByName[nm]) {
                setDayEmissive(matByName[nm], '#000000', 0.0);
                setNightEmissive(matByName[nm], g, 0.24);
            }
        }
    });

    const cardFanGroup = makeGroup('card_fan_assembly');
    cardFanGroup.position.set(0, L.cardBaseY, L.slotZ);
    cardFanGroup.rotation.x = -0.06;
    animGroup.add(cardFanGroup);

    const heroGroup = makeGroup('card_hero_group');
    cardFanGroup.add(heroGroup);

    const heroBodyGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.008 * S, 2, 2.35);
    const heroBodyMesh = markNamedPart(makeMesh('card_hero_body', heroBodyGeo, matCardStock));
    heroBodyMesh.position.set(0, L.cardH * 0.5, 0);
    heroGroup.add(heroBodyMesh);
    heroBodyGeo.dispose();

    mountSurfaceDecal('card_hero_face_decal', heroBodyMesh, matCardFrontHero, [L.cardW * 0.84, L.cardH * 0.86], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: heroGroup
    });
    mountSurfaceDecal('card_hero_back_decal', heroBodyMesh, matCardBack, [L.cardW * 0.84, L.cardH * 0.86], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: heroGroup
    });

    const edgeStripThickZ = L.cardD - 0.010 * S;
    const hEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardW - 0.036 * S, 0.008 * S, edgeStripThickZ, 0.002 * S, 1, 2.4));
    for (const [tag, yOff] of [['top', L.cardH + 0.001 * S], ['bot', -0.001 * S]]) {
        const strip = makeMesh(`card_hero_gild_${tag}`, hEdgeGeo, matBrass);
        strip.position.set(0, yOff, 0);
        heroGroup.add(strip);
    }
    hEdgeGeo.dispose();

    const vEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.cardH - 0.036 * S, edgeStripThickZ, 0.002 * S, 1, 2.4));
    for (const [tag, xOff] of [['l', L.cardW * 0.5 + 0.001 * S], ['r', -L.cardW * 0.5 - 0.001 * S]]) {
        const strip = makeMesh(`card_hero_gild_${tag}`, vEdgeGeo, matBrass);
        strip.position.set(xOff, L.cardH * 0.5, 0);
        heroGroup.add(strip);
    }
    vEdgeGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, L.cardD + 0.012 * S, 0.004 * S, 1, 2.3));
    for (const [tag, cx, cy] of [
        ['tl', L.cardW * 0.5 - 0.004 * S, L.cardH - 0.004 * S],
        ['tr', -L.cardW * 0.5 + 0.004 * S, L.cardH - 0.004 * S],
        ['bl', L.cardW * 0.5 - 0.004 * S, 0.004 * S],
        ['br', -L.cardW * 0.5 + 0.004 * S, 0.004 * S]
    ]) {
        const cap = makeMesh(`card_hero_corner_${tag}`, cornerGeo, matBrass);
        cap.position.set(cx, cy, 0);
        heroGroup.add(cap);
    }
    cornerGeo.dispose();

    const crestMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, L.cardD + 0.012 * S, 0.005 * S, 1, 2.3));
    const crestMount = markNamedPart(makeMesh('card_crest_mount', crestMountGeo, matBrass));
    crestMount.position.set(0, L.cardH + 0.006 * S, 0);
    heroGroup.add(crestMount);
    crestMountGeo.dispose();

    const finialGeo = new THREE.SphereGeometry(L.rFinial, 10, 8);
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const fin = makeMesh(`card_crest_finial_${tag}`, finialGeo, matBrass);
        fin.position.set(sx * 0.036 * S, L.cardH + 0.012 * S, 0);
        heroGroup.add(fin);
    }
    finialGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', heroGroup, [0, L.cardH + 0.024 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.8 }
    });
    const gemRawGeo = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRawGeo.scale(0.85, 1.18, 0.72);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
    corePivot.add(markNamedPart(makeMesh('card_crown_gem', gemGeo, matGem)));
    gemGeo.dispose();

    if (cardCount >= 3) {
        const compSpecs = cardCount >= 5
            ? [
                { id: 'l1', idx: 1, sgn: 1, ang: -0.21, mat: matCardFrontKing },
                { id: 'r1', idx: 1, sgn: -1, ang: 0.21, mat: matCardFrontQueen },
                { id: 'l2', idx: 2, sgn: 1, ang: -0.40, mat: matCardFrontJack },
                { id: 'r2', idx: 2, sgn: -1, ang: 0.40, mat: matCardFrontTen }
            ]
            : [
                { id: 'l1', idx: 1, sgn: 1, ang: -0.25, mat: matCardFrontKing },
                { id: 'r1', idx: 1, sgn: -1, ang: 0.25, mat: matCardFrontQueen }
            ];

        const compBodyGeo = makeRoundedBox(L.cardW * 0.96, L.cardH * 0.96, L.cardD * 0.88, 0.007 * S, 2, 2.35);
        const compCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.020 * S, L.cardD * 0.88 + 0.012 * S, 0.004 * S, 1, 2.3));

        for (const spec of compSpecs) {
            const cGroup = makeGroup(`card_fan_${spec.id}_group`);
            const cW = L.cardW * 0.96;
            const cH = L.cardH * 0.96;
            const zBack = -spec.idx * (L.cardD + 0.012 * S);
            const absA = Math.abs(spec.ang);
            const ySafeLift = Math.sin(absA) * (cW * 0.5) + (1 - Math.cos(absA)) * (cH * 0.16) + 0.008 * S;
            cGroup.position.set(spec.sgn * spec.idx * 0.024 * S, ySafeLift, zBack);
            cGroup.rotation.z = spec.ang;
            cardFanGroup.add(cGroup);

            const cBody = makeMesh(`card_fan_${spec.id}_body`, compBodyGeo, matCardStock);
            cBody.position.set(0, cH * 0.5, 0);
            cGroup.add(cBody);

            mountSurfaceDecal(`card_fan_${spec.id}_face`, cBody, spec.mat, [cW * 0.84, cH * 0.86], {
                face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cGroup
            });
            mountSurfaceDecal(`card_fan_${spec.id}_back`, cBody, matCardBack, [cW * 0.84, cH * 0.86], {
                face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: cGroup
            });

            const cCap = makeMesh(`card_fan_${spec.id}_corner`, compCapGeo, matBrass);
            cCap.position.set(spec.sgn * (cW * 0.5 - 0.004 * S), cH - 0.004 * S, 0);
            cGroup.add(cCap);
        }
        compBodyGeo.dispose();
        compCapGeo.dispose();
    }

    if (hasVelvetTray) {
        const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.005 * S, { upAxis: '+y' });
        const trayMesh = markNamedPart(makeMesh('tray_wood_shell', trayGeo, matWood));
        trayMesh.position.set(0, L.trayH * 0.5, 0);
        animGroup.add(trayMesh);
        trayGeo.dispose();

        const velvetGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.012 * S, L.innerD - 0.012 * S, 0.003 * S, 1, 2.4);
        const velvetMesh = markNamedPart(makeMesh('tray_velvet_liner', velvetGeo, matVelvet));
        velvetMesh.position.set(0, L.trayFloorY + 0.002 * S, 0);
        animGroup.add(velvetMesh);
        velvetGeo.dispose();

        const railW = L.cardW * 0.94;
        const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.3));
        const frontRailZ = L.slotZ + L.cardD * 0.5 + 0.014 * S;
        const backRailZ = L.slotZ - (cardCount >= 5 ? 0.068 * S : cardCount >= 3 ? 0.042 * S : L.cardD * 0.5 + 0.014 * S);
        for (const [tag, rz] of [['front', frontRailZ], ['back', backRailZ]]) {
            const rail = makeMesh(`tray_card_rail_${tag}`, railGeo, matBrass);
            rail.position.set(0, L.velvetTopY + 0.008 * S, rz);
            animGroup.add(rail);
        }
        railGeo.dispose();

        const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.trayH + 0.008 * S, 0.032 * S, 0.005 * S, 1, 2.3));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        let cIdx = 1;
        for (const sx of [1, -1]) {
            for (const sz of [1, -1]) {
                const bx = sx * (L.trayW * 0.5 - 0.010 * S);
                const bz = sz * (L.trayD * 0.5 - 0.010 * S);
                const br = makeMesh(`tray_corner_bracket_${cIdx}`, bracketGeo, matBrass);
                br.position.set(bx, L.trayH * 0.5 + 0.002 * S, bz);
                animGroup.add(br);

                const rv = makeMesh(`tray_corner_rivet_${cIdx}`, rivetGeo, matBrass);
                rv.position.set(bx, L.trayH + 0.006 * S, bz);
                animGroup.add(rv);
                cIdx++;
            }
        }
        bracketGeo.dispose();
        rivetGeo.dispose();

        const chipGeo = makeLatheProfile([
            [0, 0], [L.rChip, 0], [L.rChip, L.chipH * 0.85], [L.rChip * 0.92, L.chipH], [0, L.chipH]
        ], 18);
        const chipBaseX = -L.innerW * 0.25;
        let topChipMesh = null;
        for (let ci = 0; ci < 3; ci++) {
            const chip = makeMesh(`tray_poker_chip_${ci + 1}`, chipGeo, ci === 1 ? matBrass : matChip);
            chip.position.set(chipBaseX + (ci - 1) * 0.002 * S, L.velvetTopY - 0.002 * S + ci * (L.chipH + 0.0005 * S), L.frontZoneZ + (ci % 2) * 0.002 * S);
            animGroup.add(chip);
            if (ci === 2) topChipMesh = chip;
        }
        chipGeo.dispose();

        if (topChipMesh) {
            const matChipDecal = makeCanvasDecal('mat_decal_chip_top', (ctx, w, h) => {
                ctx.fillStyle = th.chip;
                ctx.fillRect(0, 0, w, h);
                ctx.strokeStyle = '#FFF6E5';
                ctx.lineWidth = 18;
                ctx.setLineDash([28, 22]);
                ctx.beginPath();
                ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
                ctx.stroke();
                ctx.setLineDash([]);
                ctx.fillStyle = '#FFF6E5';
                ctx.beginPath();
                ctx.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = th.ink;
                ctx.font = 'bold 54px Georgia, serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('100', w * 0.5, h * 0.5, 110);
            }, { size: 256, clipCircle: true, roughness: 0.46, metalness: 0.06 });
            mountSurfaceDecal('tray_poker_chip_decal', topChipMesh, matChipDecal, [L.rChip * 1.72, L.rChip * 1.72], {
                face: '+y', shape: 'circle', surfaceOffset: 0.003, parent: animGroup
            });
        }

        const dieGeo = makeRoundedBox(L.dieSize, L.dieSize, L.dieSize, 0.007 * S, 2, 2.55);
        const dieMesh = markNamedPart(makeMesh('tray_gaming_die', dieGeo, matDie));
        dieMesh.position.set(L.innerW * 0.25, L.velvetTopY + L.dieSize * 0.5 - 0.003 * S, L.frontZoneZ);
        dieMesh.rotation.y = 0.32;
        animGroup.add(dieMesh);
        dieGeo.dispose();

        const matDieDecal = makeCanvasDecal('mat_decal_die_top', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.fillStyle = th.ink;
            const pts = [
                [0.28, 0.25], [0.72, 0.25],
                [0.28, 0.50], [0.72, 0.50],
                [0.28, 0.75], [0.72, 0.75]
            ];
            for (const [px, py] of pts) {
                ctx.beginPath();
                ctx.arc(w * px, h * py, w * 0.085, 0, Math.PI * 2);
                ctx.fill();
            }
        }, { size: 256, roughness: 0.34, metalness: 0.04 });
        mountSurfaceDecal('tray_die_pips_top', dieMesh, matDieDecal, [L.dieSize * 0.78, L.dieSize * 0.78], {
            face: '+y', surfaceOffset: 0.0035, parent: animGroup
        });
    } else {
        const plinthW = L.cardW * 0.92;
        const plinthD = cardCount >= 5 ? 0.145 * S : cardCount >= 3 ? 0.115 * S : 0.088 * S;
        const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW, 0.024 * S, plinthD, 0.006 * S, 2, 2.35));
        const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWood));
        plinthMesh.position.set(0, 0.012 * S, -plinthD * 0.14);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(plinthW * 0.86, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.3));
        const frontJawZ = L.cardD * 0.5 + 0.012 * S;
        const backJawZ = cardCount >= 5 ? -0.068 * S : cardCount >= 3 ? -0.042 * S : -(L.cardD * 0.5 + 0.012 * S);
        for (const [tag, jz] of [['front', frontJawZ], ['back', backJawZ]]) {
            const jaw = makeMesh(`stand_jaw_${tag}`, jawGeo, matBrass);
            jaw.position.set(0, 0.028 * S, jz);
            animGroup.add(jaw);
        }
        jawGeo.dispose();

        const capGeo = new THREE.SphereGeometry(L.rFinial * 1.15, 10, 8);
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        for (const [tag, sx] of [['l', 1], ['r', -1]]) {
            const fin = makeMesh(`stand_finial_${tag}`, capGeo, matBrass);
            fin.position.set(sx * (plinthW * 0.5 + 0.002 * S), 0.012 * S, -plinthD * 0.14);
            animGroup.add(fin);

            const rv = makeMesh(`stand_rivet_${tag}`, rivetGeo, matBrass);
            rv.position.set(sx * plinthW * 0.34, 0.036 * S, frontJawZ);
            animGroup.add(rv);
        }
        capGeo.dispose();
        rivetGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.cardBaseY + L.cardH * 0.5, L.slotZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_playing_card_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}