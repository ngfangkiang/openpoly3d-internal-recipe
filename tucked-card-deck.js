// Asset: tucked_card_deck | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Description: A stylized, premium vinyl tuck box containing a partially revealed, beautifully detailed 3D playing card deck.

export const meta = {
    id: 'tucked_card_deck',
    name: 'Tucked Playing Card Deck',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'usable_item'],
    sceneTags: ['cards', 'deck', 'tuckbox', 'boardgame', 'casual', 'gambling', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        theme: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'crimson_joker', 'cosmic_void'] },
        boxAccentColor: { type: 'color', group: 'style', default: '' },
        revealedCards: { type: 'number', group: 'proportion', default: 3, min: 0, max: 6, step: 1 },
        isBoxOpen: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Guild Deck', values: { theme: 'royal_gold', boxAccentColor: '', revealedCards: 3, isBoxOpen: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Closed Pocket Deck', values: { theme: 'crimson_joker', boxAccentColor: '', revealedCards: 0, isBoxOpen: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Master Deck', values: { theme: 'royal_gold', boxAccentColor: '', revealedCards: 5, isBoxOpen: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Cosmic Holographic Deck', values: { theme: 'cosmic_void', boxAccentColor: '#00E5FF', revealedCards: 4, isBoxOpen: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Joker\'s Open Deck', values: { theme: 'crimson_joker', boxAccentColor: '#FF3B6B', revealedCards: 2, isBoxOpen: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_dice_set', 'luxury_boardgame_tokens', 'mystery_detective_notebook', 'gilded_grandmaster_chess_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeRoundedBox, makeBeveledExtrude,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        makeCanvasDecal, mountSurfaceDecal
    } = K;

    const theme = pick(options.theme, ['royal_gold', 'crimson_joker', 'cosmic_void'], 'royal_gold');
    const boxAccent = typeof options.boxAccentColor === 'string' ? options.boxAccentColor.trim() : '';
    const revealedCards = clamp(Math.round(options.revealedCards !== undefined ? options.revealedCards : 3), 0, 6, 3);
    const isBoxOpen = options.isBoxOpen !== undefined ? Boolean(options.isBoxOpen) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ theme, boxAccentColor: boxAccent, revealedCards, isBoxOpen, nightMode, scale: S });

    const THEME_PALETTES = {
        royal_gold: { primary: '#1B2A47', trim: '#D4A24C', trimDark: '#A87D32', glow: '#FFD700', cardBack: '#1B2A47' },
        crimson_joker: { primary: '#2D142C', trim: '#C93B4B', trimDark: '#8A2530', glow: '#FF3B6B', cardBack: '#2D142C' },
        cosmic_void: { primary: '#0B091A', trim: '#6E00FF', trimDark: '#3F0099', glow: '#00E5FF', cardBack: '#0B091A' }
    };
    const activePal = THEME_PALETTES[theme] || THEME_PALETTES.royal_gold;
    const resolvedAccent = resolveHex(boxAccent, activePal.trim);

    const L = strictLayout({
        S,
        boxW: 0.16 * S,
        boxH: 0.22 * S,
        boxD: 0.056 * S,
        cardW: 0.144 * S,
        cardH: 0.208 * S,
        cardD: 0.0015 * S,
        rBoxCorner: 0.012 * S,
        lipThick: 0.0035 * S
    });

    // 5-Tier PBR Roughness Standard Configuration
    const matBoxBody = makeMat('mat_tuckbox_body', 'primary_surface', { color: activePal.primary, roughness: 0.38, metalness: 0.05, microKind: 'leather' });
    const matBoxTrim = makeMat('mat_tuckbox_trim', 'secondary_trim', { color: resolvedAccent, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.85 });
    const matCardPaper = makeMat('mat_card_paper', 'organic_skin', { color: '#FFF6E5', roughness: 0.72, metalness: 0.02 });
    const matCardBack = makeMat('mat_card_back', 'cloth_accent', { color: activePal.cardBack, roughness: 0.44, metalness: 0.05 });
    const matGlow = makeMat('mat_cosmic_glow', 'emissive_core', {
        color: activePal.glow,
        roughness: 0.15,
        metalness: 0.1,
        emissive: activePal.glow,
        emissiveIntensity: nightMode ? 1.6 : 0.2,
        dayEmissive: activePal.glow,
        dayEmissiveIntensity: 0.2,
        nightEmissive: activePal.glow,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = THEME_PALETTES[applied.theme] || THEME_PALETTES.royal_gold;
        const trimCol = rHex(applied.boxAccentColor, p.trim);
        if (matByName.mat_tuckbox_body) matByName.mat_tuckbox_body.color.set(p.primary);
        if (matByName.mat_tuckbox_trim) matByName.mat_tuckbox_trim.color.set(trimCol);
        if (matByName.mat_card_back) matByName.mat_card_back.color.set(p.cardBack);
        if (matByName.mat_cosmic_glow) {
            matByName.mat_cosmic_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_cosmic_glow, p.glow, 0.2);
            setNightEmissive(matByName.mat_cosmic_glow, p.glow, 1.6);
        }
    });

    // Assembly Roots & Groups
    const rootBoxGroup = makeOffsetGroup(animGroup, 'tuckbox_root', { pos: [0, 0, 0] });

    // Part 1: Card Stack inside the tuckbox
    const cardsStackGroup = makeOffsetGroup(rootBoxGroup, 'cards_stack_group', { pos: [0, 0, 0] });
    
    // We build a compact deck block inside. Single thick block represent the hidden bulk cards
    const deckBackGeo = makeRoundedBox(L.cardW, L.cardH, L.boxD - L.lipThick * 2.2, 0.004 * S, { smoothness: 2.2 });
    const deckBackMesh = makeMesh('deck_internal_bulk', deckBackGeo, matCardPaper);
    deckBackMesh.position.set(0, L.boxH * 0.48, 0);
    cardsStackGroup.add(deckBackMesh);
    deckBackGeo.dispose();

    // Part 2: Revealed Cards fanning elegantly outward if box is open
    if (isBoxOpen && revealedCards > 0) {
        const fanGroup = makeOffsetGroup(cardsStackGroup, 'cards_revealed_fan', { pos: [0, L.boxH * 0.5, 0.002 * S] });
        const cardFaceDecalMat = makeCanvasDecal('card_face_decal', (ctx, w, h) => {
            // High fidelity canvas drawing for card face
            ctx.fillStyle = '#FFF6E5';
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = resolvedAccent;
            ctx.lineWidth = 14;
            ctx.strokeRect(10, 10, w - 20, h - 20);

            // Draw center emblem
            ctx.fillStyle = resolvedAccent;
            ctx.font = 'bold 84px serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            let glyph = '♠';
            if (theme === 'crimson_joker') glyph = '♦';
            if (theme === 'cosmic_void') glyph = '✦';
            ctx.fillText(glyph, w / 2, h / 2, w * 0.8);

            // Index values at corner
            ctx.font = 'bold 44px sans-serif';
            ctx.fillText('A', 45, 60);
            ctx.fillText(glyph, 45, 110);

            ctx.save();
            ctx.translate(w, h);
            ctx.rotate(Math.PI);
            ctx.fillText('A', 45, 60);
            ctx.fillText(glyph, 45, 110);
            ctx.restore();
        }, { width: 256, height: 384, transparent: false, roughness: 0.6, metalness: 0.1 });

        const cardBackDecalMat = makeCanvasDecal('card_back_decal', (ctx, w, h) => {
            ctx.fillStyle = activePal.cardBack;
            ctx.fillRect(0, 0, w, h);
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 6;
            ctx.strokeRect(15, 15, w - 30, h - 30);
            
            ctx.fillStyle = resolvedAccent;
            ctx.font = 'bold 64px serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('✴', w / 2, h / 2);
        }, { width: 256, height: 384, transparent: false, roughness: 0.5, metalness: 0.1 });

        const singleCardGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.004 * S, { smoothness: 2.2 });

        for (let i = 0; i < revealedCards; i++) {
            const stepRatio = (i / Math.max(1, revealedCards - 1)) - 0.5;
            const rotZ = stepRatio * 0.16; // Fan angle
            const liftY = Math.abs(stepRatio) * 0.015 * S + (i * 0.003 * S);
            const slideZ = (i * 0.004 * S);

            const cardOffsetGroup = makeOffsetGroup(fanGroup, `revealed_card_${i}`, {
                rot: [0.05, 0, rotZ],
                pos: [stepRatio * 0.04 * S, L.boxH * 0.42 + liftY, slideZ]
            });

            // Card mesh
            const cardMesh = makeMesh(`card_body_mesh_${i}`, singleCardGeo, matCardPaper);
            cardOffsetGroup.add(cardMesh);

            // Apply card face on front and card pattern on back
            mountSurfaceDecal(`card_face_decal_${i}`, cardMesh, cardFaceDecalMat, [L.cardW, L.cardH], { face: '+z' });
            mountSurfaceDecal(`card_back_decal_${i}`, cardMesh, cardBackDecalMat, [L.cardW, L.cardH], { face: '-z' });
        }
    }

    // Part 3: The Main Outer Tuckbox Chassis
    // Recessed panel style creates the open sleeve feel
    const boxMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, L.rBoxCorner, { smoothness: 2.5 }));
    const boxMainMesh = markNamedPart(makeMesh('tuckbox_body_chassis', boxMainGeo, matBoxBody));
    boxMainMesh.position.set(0, L.boxH * 0.5, 0);
    rootBoxGroup.add(boxMainMesh);
    boxMainGeo.dispose();

    // Side trims and panel bands to avoid a flat mono-material look
    const bandWidth = L.boxW * 1.02;
    const bandHeight = L.boxH * 0.35;
    const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bandWidth, bandHeight, L.boxD * 1.04, L.rBoxCorner * 1.1, { smoothness: 2.5 }));
    const trimBandMesh = makeMesh('tuckbox_trim_band', trimBandGeo, matBoxTrim);
    trimBandMesh.position.set(0, L.boxH * 0.5, 0);
    rootBoxGroup.add(trimBandMesh);
    trimBandGeo.dispose();

    // Box Decal/Emblem detailing
    const labelDecalMat = makeCanvasDecal('tuckbox_label_decal', (ctx, w, h) => {
        ctx.fillStyle = resolvedAccent;
        ctx.font = 'bold 36px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GUILD DECK', w / 2, h / 2, w * 0.9);
    }, { width: 256, height: 128, transparent: true });

    if (trimBandMesh) {
        mountSurfaceDecal('box_logo', trimBandMesh, labelDecalMat, [L.boxW * 0.8, L.boxH * 0.18], { face: '+z' });
    }

    // Part 4: Tuckbox Flaps
    if (isBoxOpen) {
        // Front top open lip flap (rotated backwards out of the way)
        const flapGeo = makeRoundedBox(L.boxW * 0.96, L.boxH * 0.25, 0.004 * S, 0.003 * S, { smoothness: 2.1 });
        const topFlapGroup = makeOffsetGroup(rootBoxGroup, 'tuckbox_top_flap', {
            rot: [-Math.PI * 0.75, 0, 0],
            pos: [0, L.boxH - 0.002 * S, -L.boxD * 0.45]
        });
        const topFlapMesh = makeMesh('tuckbox_top_flap_mesh', flapGeo, matBoxBody);
        topFlapMesh.position.set(0, L.boxH * 0.1, 0);
        topFlapGroup.add(topFlapMesh);
        flapGeo.dispose();

        // Decorative lock icon on the inside flap face
        const lockMesh = makeMesh('lock_icon_mesh', makeRoundedBox(0.016 * S, 0.024 * S, 0.006 * S, 0.001 * S), matBoxTrim);
        lockMesh.position.set(0, L.boxH * 0.12, 0.002 * S);
        topFlapGroup.add(lockMesh);
    } else {
        // Flat lid closure strip
        const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW * 0.98, 0.014 * S, L.boxD * 0.96, 0.002 * S, { smoothness: 2.0 }));
        const lidMesh = makeMesh('tuckbox_closed_lid', lidGeo, matBoxTrim);
        lidMesh.position.set(0, L.boxH - 0.002 * S, 0);
        rootBoxGroup.add(lidMesh);
        lidGeo.dispose();
    }

    // Glow accent for the cosmic theme
    if (theme === 'cosmic_void') {
        const glowOrbGeo = new THREE.SphereGeometry(0.015 * S, 8, 8);
        const glowOrb = makeMesh('cosmic_glow_orb', glowOrbGeo, matGlow);
        glowOrb.position.set(0, L.boxH * 0.5, L.boxD * 0.54);
        rootBoxGroup.add(glowOrb);
        glowOrbGeo.dispose();
    }

    // Setup standardized socket & automatic box collision bounds
    addSocket('pickup_center', animGroup, [0, L.boxH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tuckbox_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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