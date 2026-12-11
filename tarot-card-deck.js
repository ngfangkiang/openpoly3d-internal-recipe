// Asset: tarot_card_deck | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Description: A stylized, beautifully rounded 3D Tarot Card Deck with a golden-trimmed velvet box and individual floating major arcana cards.

export const meta = {
    id: 'tarot_card_deck',
    name: 'Tarot Card Deck',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'usable_prop'],
    sceneTags: ['tarot', 'cards', 'magic', 'mystic', 'deck', 'boardgame', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        deckStyle: { type: 'select', group: 'style', default: 'mystic_velvet', options: ['mystic_velvet', 'royal_gold', 'antique_parchment'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardSpread: { type: 'number', group: 'proportion', default: 0.40, min: 0.0, max: 1.0, step: 0.10 },
        hasFloatingCards: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mystic Velvet Tarot', values: { deckStyle: 'mystic_velvet', accentColor: '', cardSpread: 0.40, hasFloatingCards: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Deck Only', values: { deckStyle: 'mystic_velvet', accentColor: '', cardSpread: 0.00, hasFloatingCards: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Fortune Teller', values: { deckStyle: 'royal_gold', accentColor: '', cardSpread: 0.85, hasFloatingCards: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Luminous Moonlit Deck', values: { deckStyle: 'mystic_velvet', accentColor: '#00E5FF', cardSpread: 0.50, hasFloatingCards: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Antique Cartomancer Stack', values: { deckStyle: 'antique_parchment', accentColor: '#D4A24C', cardSpread: 0.70, hasFloatingCards: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_crystal_ball', 'mystic_wizard_tome', 'golden_vinyl_ranger', 'magic_rune_hex_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCanvasDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const deckStyle = pick(options.deckStyle, ['mystic_velvet', 'royal_gold', 'antique_parchment'], 'mystic_velvet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardSpread = clamp(options.cardSpread, 0.0, 1.0, 0.40);
    const hasFloatingCards = options.hasFloatingCards !== undefined ? Boolean(options.hasFloatingCards) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ deckStyle, accentColor, cardSpread, hasFloatingCards, nightMode, scale: S });

    // 5-Tier PBR Roughness & Colors mapping to Vinyl Chibi Standards
    const STYLE_PALETTES = {
        mystic_velvet: { box: '#3A2E5D', trim: '#D4A24C', lining: '#2A1F40', cardBack: '#1A1430', cardFront: '#FFF6E5', accent: '#FF3B6B' },
        royal_gold: { box: '#111E38', trim: '#E6B84C', lining: '#1C2E4A', cardBack: '#111E38', cardFront: '#FFF6E5', accent: '#00E5FF' },
        antique_parchment: { box: '#5A3A22', trim: '#D4A24C', lining: '#3A2515', cardBack: '#5A3A22', cardFront: '#E2C285', accent: '#FF9E2C' }
    };

    const pal = STYLE_PALETTES[deckStyle] || STYLE_PALETTES.mystic_velvet;
    const coreAccent = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        boxW: 0.16 * S,
        boxH: 0.22 * S,
        boxD: 0.11 * S,
        cardW: 0.13 * S,
        cardH: 0.19 * S,
        cardD: 0.003 * S,
        bevelR: 0.012 * S
    });

    // Material setups adhering to standard slots
    const matBox = makeMat('mat_tarot_box', 'primary_surface', { color: pal.box, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matTrim = makeMat('mat_tarot_trim', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matCardPaper = makeMat('mat_tarot_card_base', 'organic_skin', { color: pal.cardFront, roughness: 0.45, metalness: 0.05 });
    const matCardArt = makeMat('mat_tarot_card_art', 'decal_ui', {
        color: coreAccent, roughness: 0.32, metalness: 0.10,
        emissive: coreAccent, emissiveIntensity: nightMode ? 1.5 : 0.25,
        dayEmissive: coreAccent, dayEmissiveIntensity: 0.25, nightEmissive: coreAccent, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = STYLE_PALETTES[applied.deckStyle] || STYLE_PALETTES.mystic_velvet;
        const targetAccent = rHex(applied.accentColor, p.accent);

        if (matByName.mat_tarot_box) matByName.mat_tarot_box.color.set(p.box);
        if (matByName.mat_tarot_trim) matByName.mat_tarot_trim.color.set(p.trim);
        if (matByName.mat_tarot_card_base) matByName.mat_tarot_card_base.color.set(p.cardFront);
        if (matByName.mat_tarot_card_art) {
            matByName.mat_tarot_card_art.color.set(targetAccent);
            setDayEmissive(matByName.mat_tarot_card_art, targetAccent, 0.25);
            setNightEmissive(matByName.mat_tarot_card_art, targetAccent, 1.50);
        }
    });

    // Outer Velvet Storage Box (Open Design displaying stack)
    const mainBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW, L.boxH, L.boxD, L.bevelR, 3, 2.0));
    const mainBox = makeMesh('tarot_outer_box', mainBoxGeo, matBox);
    mainBox.position.set(0, L.boxH * 0.45, 0); // Slight offset up from anchor
    animGroup.add(markNamedPart(mainBox));
    mainBoxGeo.dispose();

    // Golden Box Trim & Frame accents
    const trimFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.008 * S, L.boxH * 0.18, L.boxD + 0.008 * S, L.bevelR * 1.2, 2, 2.0));
    const trimLower = makeMesh('tarot_box_lower_trim', trimFrontGeo, matTrim);
    trimLower.position.set(0, L.boxH * 0.16, 0);
    animGroup.add(trimLower);

    const trimUpper = makeMesh('tarot_box_upper_trim', trimFrontGeo, matTrim);
    trimUpper.position.set(0, L.boxH * 0.74, 0);
    animGroup.add(trimUpper);
    trimFrontGeo.dispose();

    // Embedded Main Card Stack inside the open box
    const cardStackCount = 14;
    const cardStackBaseGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.004 * S, 1, 1.5);
    
    for (let i = 0; i < cardStackCount; i++) {
        const stackCard = makeMesh(`tarot_stack_card_${i + 1}`, cardStackBaseGeo, matCardPaper);
        // Stack cards tightly together inside the box, shifting slightly along Z axis
        const zOffset = -L.boxD * 0.35 + (i * 0.0055 * S);
        const slightRotation = (i % 2 === 0 ? 0.015 : -0.015);
        stackCard.position.set(0, L.boxH * 0.45, zOffset);
        stackCard.rotation.set(0, 0, slightRotation);
        animGroup.add(stackCard);
    }

    // Floating/Spread Cards (Draws a path outside of the deck box dynamically based on cardSpread parameter)
    if (hasFloatingCards && cardSpread > 0.02) {
        const floatCardCount = 3;
        
        for (let j = 0; j < floatCardCount; j++) {
            const floatCard = makeMesh(`tarot_float_card_${j + 1}`, cardStackBaseGeo, matCardPaper);
            
            // Layout calculations for arc-like floating movement out of the deck
            const t = (j + 1) / floatCardCount;
            const spreadDistance = cardSpread * 0.28 * S;
            const floatX = (j - 1) * spreadDistance;
            const floatY = L.boxH * 1.15 + (Math.sin(t * Math.PI) * 0.045 * S);
            const floatZ = L.boxD * 0.55 + (j * 0.024 * S);
            
            floatCard.position.set(floatX, floatY, floatZ);
            
            // Stylized rotation adjustments for dynamic playfulness
            floatCard.rotation.set(
                -0.15 + (j * 0.08),
                -0.12 + (j * 0.12),
                -0.08 + (Math.sin(t * Math.PI) * 0.15)
            );
            
            animGroup.add(markNamedPart(floatCard));

            // Apply gold foil back patterns to the floating cards
            const foilArtGeo = makeRoundedBox(L.cardW * 0.90, L.cardH * 0.90, L.cardD * 1.2, 0.002 * S, 1, 1.2);
            const cardBackArt = makeMesh(`tarot_float_card_${j + 1}_back_art`, foilArtGeo, matCardArt);
            cardBackArt.position.set(0, 0, -L.cardD * 0.52);
            floatCard.add(cardBackArt);

            const cardFrontArt = makeMesh(`tarot_float_card_${j + 1}_front_art`, foilArtGeo, matCardArt);
            cardFrontArt.position.set(0, 0, L.cardD * 0.52);
            floatCard.add(cardFrontArt);
            foilArtGeo.dispose();
        }
    }
    cardStackBaseGeo.dispose();

    // Central Mystic Star Embellishment on Front Face of the Tarot Box
    const starCoreGeo = makeRoundedBox(0.040 * S, 0.040 * S, 0.015 * S, 0.004 * S, 1, 2.0);
    const starFront = makeMesh('tarot_box_front_star_1', starCoreGeo, matTrim);
    starFront.position.set(0, L.boxH * 0.45, L.boxD * 0.51);
    animGroup.add(starFront);

    const starFrontRot = makeMesh('tarot_box_front_star_2', starCoreGeo, matTrim);
    starFrontRot.position.set(0, L.boxH * 0.45, L.boxD * 0.51);
    starFrontRot.rotation.set(0, 0, Math.PI / 4);
    animGroup.add(starFrontRot);
    starCoreGeo.dispose();

    // Set interactive sockets
    addSocket('pickup_center', animGroup, [0, L.boxH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    
    // Exact sizing capsule collider matching the deck's primary silhouette
    addAutoCollider(animGroup, { name: 'col_tarot_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}