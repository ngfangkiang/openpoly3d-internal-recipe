// Asset: talking_stoat_card | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Sculpted 3D tabletop collectible card with articulated talking stoat relief bust, brass corner hardware, and display stand.

export const meta = {
    id: 'talking_stoat_card',
    name: 'Talking Stoat Card',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'boardgame_card', 'talking_relic'],
    sceneTags: ['boardgame', 'card', 'stoat', 'collectible', 'tabletop', 'talking', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'parchment_classic', options: ['parchment_classic', 'gilded_foil', 'cursed_ink'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        cardTiltDeg: { type: 'number', group: 'proportion', default: 8, min: 0, max: 18, step: 2 },
        hasCardStand: { type: 'boolean', group: 'structure', default: true },
        hasSpeechBubble: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cabin Stoat Card', values: { edition: 'parchment_classic', accentColor: '', cardTiltDeg: 8, hasCardStand: true, hasSpeechBubble: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Playing Card', values: { edition: 'parchment_classic', accentColor: '', cardTiltDeg: 0, hasCardStand: false, hasSpeechBubble: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Gilded Collector Edition', values: { edition: 'gilded_foil', accentColor: '', cardTiltDeg: 12, hasCardStand: true, hasSpeechBubble: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Cursed Whisper Mode', values: { edition: 'cursed_ink', accentColor: '#00E5FF', cardTiltDeg: 10, hasCardStand: true, hasSpeechBubble: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Silent Ermine Relic', values: { edition: 'gilded_foil', accentColor: '#FF3B6B', cardTiltDeg: 4, hasCardStand: true, hasSpeechBubble: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['carved_woodland_dice_cup', 'brass_blood_scale_balance', 'occult_tabletop_deck_box', 'miniature_squirrel_totem'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeLatheProfile, makeFaceted, makeStrutBetween, bakeConvexEdgeHighlight,
        buildStylizedEye, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['parchment_classic', 'gilded_foil', 'cursed_ink'], 'parchment_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const cardTiltDeg = clamp(options.cardTiltDeg, 0, 18, 8);
    const hasCardStand = options.hasCardStand !== undefined ? Boolean(options.hasCardStand) : true;
    const hasSpeechBubble = options.hasSpeechBubble !== undefined ? Boolean(options.hasSpeechBubble) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ edition, accentColor, cardTiltDeg, hasCardStand, hasSpeechBubble, nightMode, scale: S });

    const rarityMap = { parchment_classic: 'rare', gilded_foil: 'legendary', cursed_ink: 'epic' };
    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[edition] || 'rare'
    });

    const PALETTES = {
        parchment_classic: {
            card: '#E6D5B4', trim: '#7A5434', stand: '#5C3A21', metal: '#D4A24C',
            fur: '#9C6B3F', cream: '#F6ECD8', ink: '#2B221C', accent: '#D63848',
            speech: '"Total misplay."'
        },
        gilded_foil: {
            card: '#F2EAD6', trim: '#8F6A32', stand: '#323742', metal: '#E8BE54',
            fur: '#DCD6C8', cream: '#FFFBF0', ink: '#242933', accent: '#00C8E6',
            speech: '"Nice topdeck."'
        },
        cursed_ink: {
            card: '#B8B2A4', trim: '#463C38', stand: '#2C2F36', metal: '#B8784E',
            fur: '#5E493C', cream: '#D6CBB8', ink: '#1B181C', accent: '#FF3B6B',
            speech: '"Play me..."'
        }
    };
    const pal = PALETTES[edition] || PALETTES.parchment_classic;
    const gemHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        cardW: 0.28 * S,
        cardH: 0.40 * S,
        cardD: 0.024 * S,
        frameW: 0.228 * S,
        frameH: 0.196 * S,
        frameD: 0.022 * S,
        portY: 0.212 * S,
        standH: hasCardStand ? 0.044 * S : 0,
        standW: 0.34 * S,
        standD: 0.155 * S,
        rBadge: 0.032 * S,
        rGem: 0.017 * S,
        rBackMedallion: 0.082 * S,
        rEye: 0.0115 * S,
        rToken: 0.020 * S,
        tiltRad: -THREE.MathUtils.degToRad(cardTiltDeg),
        mouthPitchRad: edition === 'cursed_ink' ? 0.26 : 0.15
    });

    const matCard = makeMat('mat_card_parchment', 'primary_surface', {
        color: pal.card, roughness: 0.84, metalness: 0.0, microKind: 'cloth', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_card_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather', aoMode: 'warm'
    });
    const matStand = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.stand, roughness: 0.70, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFur = makeMat('mat_stoat_fur', 'organic_skin', {
        color: pal.fur, roughness: 0.48, metalness: 0.03, aoMode: 'warm'
    });
    const matCream = makeMat('mat_stoat_cream', 'organic_skin', {
        color: pal.cream, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matInk = makeMat('mat_stoat_ink', 'secondary_trim', {
        color: pal.ink, roughness: 0.14, metalness: 0.10
    });
    const matTongue = makeMat('mat_stoat_tongue', 'cloth_accent', {
        color: '#D86C74', roughness: 0.42, metalness: 0.02
    });
    const matSpeech = makeMat('mat_speech_plaque', 'primary_surface', {
        color: '#FAF3E3', roughness: 0.78, metalness: 0.0, aoMode: 'warm'
    });
    const matGem = makeMat('mat_sigil_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.14,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matTitleDecal = makeCanvasDecal('decal_mat_title', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#F2E5C9';
        ctx.fillRect(6, 6, w - 12, h - 12);
        ctx.strokeStyle = '#3B281A';
        ctx.lineWidth = 6;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#241812';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STOAT', w * 0.44, h * 0.54, w * 0.68);
    }, { width: 512, height: 128, roughness: 0.74 });

    const makeStatDecal = (name, numText, labelText, accentHex) => makeCanvasDecal(name, (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#EFE1C2';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accentHex;
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = '#241812';
        ctx.font = 'bold 132px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(numText, w * 0.5, h * 0.47, w * 0.65);
        ctx.fillStyle = accentHex;
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText(labelText, w * 0.5, h * 0.78, w * 0.68);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.68 });

    const matAtkDecal = makeStatDecal('decal_mat_atk', '1', 'ATK', '#B8323C');
    const matHpDecal = makeStatDecal('decal_mat_hp', '3', 'HP', '#2E7D52');

    const matBackDecal = makeCanvasDecal('decal_mat_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.45;
        ctx.fillStyle = '#382518';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.24, cy + Math.sin(a) * r * 0.24);
            ctx.lineTo(cx + Math.cos(a) * r * 0.70, cy + Math.sin(a) * r * 0.70);
            ctx.strokeStyle = '#D4A24C';
            ctx.lineWidth = i % 2 === 0 ? 7 : 3;
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#382518';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('I', cx, cy + 2, r * 0.34);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.62 });

    const matSpeechDecal = makeCanvasDecal('decal_mat_speech', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FAF3E3';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#3B281A';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#221A16';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.speech, w * 0.5, h * 0.52, w * 0.84);
    }, { width: 512, height: 160, roughness: 0.72 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.parchment_classic;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_card_parchment) matByName.mat_card_parchment.color.set(p.card);
        if (matByName.mat_card_trim) matByName.mat_card_trim.color.set(p.trim);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.stand);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.metal);
        if (matByName.mat_stoat_fur) matByName.mat_stoat_fur.color.set(p.fur);
        if (matByName.mat_stoat_cream) matByName.mat_stoat_cream.color.set(p.cream);
        if (matByName.mat_sigil_gem) {
            matByName.mat_sigil_gem.color.set(g);
            setDayEmissive(matByName.mat_sigil_gem, g, 0.28);
            setNightEmissive(matByName.mat_sigil_gem, g, 1.45);
        }
    });

    // ---- 1. Tabletop Carved Card Stand (Optional Structure) ----
    if (hasCardStand) {
        const baseLowerGeo = makeRoundedBox(L.standW, 0.022 * S, L.standD, 0.006 * S, 2, 2.35);
        const baseLower = markNamedPart(makeMesh('stand_plinth_lower', baseLowerGeo, matStand));
        baseLower.position.set(0, 0.011 * S, 0);
        animGroup.add(baseLower);
        baseLowerGeo.dispose();

        const baseUpperGeo = makeRoundedBox(L.standW - 0.028 * S, 0.022 * S, L.standD - 0.024 * S, 0.005 * S, 2, 2.35);
        const baseUpper = makeMesh('stand_plinth_upper', baseUpperGeo, matStand);
        baseUpper.position.set(0, 0.032 * S, -0.004 * S);
        animGroup.add(baseUpper);
        baseUpperGeo.dispose();

        const railGeo = makeRoundedBox(L.cardW + 0.016 * S, 0.026 * S, 0.018 * S, 0.004 * S, 2, 2.3);
        const railFront = makeMesh('stand_slot_rail_front', railGeo, matTrim);
        railFront.position.set(0, L.standH + 0.004 * S, L.cardD * 0.5 + 0.011 * S);
        animGroup.add(railFront);
        const railRear = makeMesh('stand_slot_rail_rear', railGeo, matTrim);
        railRear.position.set(0, L.standH + 0.006 * S, -L.cardD * 0.5 - 0.012 * S);
        animGroup.add(railRear);
        railGeo.dispose();

        const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, 0.048 * S, 0.004 * S, 2, 2.4));
        for (const [side, sx] of [['l', 1], ['r', -1]]) {
            const clip = makeMesh(`stand_brass_clip_${side}`, clipGeo, matBrass);
            clip.position.set(sx * (L.cardW * 0.5 + 0.007 * S), L.standH + 0.008 * S, 0);
            animGroup.add(clip);
        }
        clipGeo.dispose();

        const tokenGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rToken, 0], [L.rToken, 0.009 * S], [L.rToken * 0.82, 0.013 * S], [0, 0.013 * S]
        ], 14));
        const tokenL = makeMesh('stand_token_blood', tokenGeo, matGem);
        tokenL.position.set(0.068 * S, 0.041 * S, 0.042 * S);
        animGroup.add(tokenL);
        const tokenR = makeMesh('stand_token_bone', tokenGeo, matCream);
        tokenR.position.set(-0.072 * S, 0.041 * S, 0.040 * S);
        animGroup.add(tokenR);
        tokenGeo.dispose();
    }

    // ---- 2. Card Root Pivot & Display Tilt Offset ----
    const cardPivot = mountPivotAtLocal('card_pivot', animGroup, [0, hasCardStand ? L.standH - 0.008 * S : 0, 0], {
        role: 'card_sway', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 15], y: [-25, 25], z: [-12, 12] }
    });
    const cardTiltOffset = makeOffsetGroup(cardPivot, 'card_tilt_offset', { rot: [L.tiltRad, 0, 0] });

    const cardSlabGeo = makeRoundedBox(L.cardW, L.cardH, L.cardD, 0.008 * S, 2, 2.35);
    const cardSlab = markNamedPart(makeMesh('card_body_slab', cardSlabGeo, matCard));
    cardSlab.position.set(0, L.cardH * 0.5, 0);
    cardTiltOffset.add(cardSlab);
    cardSlabGeo.dispose();

    // Recessed portrait frame strictly proud of card front face (+0.012*S)
    const portFrameGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, 0.015 * S, 0.010 * S, 0.003 * S, { upAxis: '+z' });
    const portFrame = markNamedPart(makeMesh('card_portrait_frame', portFrameGeo, matTrim));
    portFrame.position.set(0, L.portY, L.cardD * 0.5 + 0.005 * S);
    cardTiltOffset.add(portFrame);
    portFrameGeo.dispose();

    // ---- 3. 3D Sculpted Talking Stoat Relief Bust ----
    const shoulderGeo = makeRoundedBox(0.118 * S, 0.066 * S, 0.036 * S, 0.014 * S, 2, 2.35);
    const shoulders = makeMesh('stoat_shoulders', shoulderGeo, matFur);
    shoulders.position.set(0, L.portY - 0.056 * S, 0.025 * S);
    cardTiltOffset.add(shoulders);
    shoulderGeo.dispose();

    const bibGeo = makeRoundedBox(0.066 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.3);
    const chestBib = makeMesh('stoat_chest_bib', bibGeo, matCream);
    chestBib.position.set(0, L.portY - 0.056 * S, 0.035 * S);
    cardTiltOffset.add(chestBib);
    bibGeo.dispose();

    const headGeo = makeSmoothBlob(0.048 * S, {
        wSeg: 14, hSeg: 12, amp: 0.028, freq: 2.1, scaleX: 1.08, scaleY: 0.94, scaleZ: 0.88, seed: 17
    });
    const stoatHead = markNamedPart(makeMesh('stoat_head_cranium', headGeo, matFur));
    stoatHead.position.set(0, L.portY + 0.010 * S, 0.036 * S);
    cardTiltOffset.add(stoatHead);
    headGeo.dispose();

    const snoutGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.042 * S, 0.010 * S, 2, 2.4);
    const snoutUpper = makeMesh('stoat_snout_upper', snoutGeo, matFur);
    snoutUpper.position.set(0, L.portY + 0.002 * S, 0.068 * S);
    cardTiltOffset.add(snoutUpper);
    snoutGeo.dispose();

    const cheekGeo = makeSmoothBlob(0.014 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 1.15, scaleY: 0.9, scaleZ: 0.9, seed: 23 });
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const cheek = makeMesh(`stoat_muzzle_cheek_${side}`, cheekGeo, matCream);
        cheek.position.set(sx * 0.015 * S, L.portY - 0.005 * S, 0.075 * S);
        cardTiltOffset.add(cheek);
    }
    cheekGeo.dispose();

    const noseGeo = makeRoundedBox(0.016 * S, 0.011 * S, 0.012 * S, 0.004 * S, 1, 2.4);
    const noseMesh = makeMesh('stoat_nose', noseGeo, matInk);
    noseMesh.position.set(0, L.portY + 0.008 * S, 0.090 * S);
    cardTiltOffset.add(noseMesh);
    noseGeo.dispose();

    // Articulated talking lower jaw
    const jawPivot = mountPivotAtLocal('jaw_pivot', cardTiltOffset, [0, L.portY - 0.011 * S, 0.048 * S], {
        role: 'jaw_talk', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 28] }
    });
    const jawOffset = makeOffsetGroup(jawPivot, 'jaw_talk_offset', { rot: [L.mouthPitchRad, 0, 0] });

    const jawGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.036 * S, 0.005 * S, 2, 2.3);
    const lowerJaw = markNamedPart(makeMesh('stoat_lower_jaw', jawGeo, matCream));
    lowerJaw.position.set(0, -0.006 * S, 0.018 * S);
    jawOffset.add(lowerJaw);
    jawGeo.dispose();

    const cavityGeo = makeRoundedBox(0.028 * S, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.2);
    const mouthCavity = makeMesh('stoat_mouth_cavity', cavityGeo, matInk);
    mouthCavity.position.set(0, 0.001 * S, 0.014 * S);
    jawOffset.add(mouthCavity);
    cavityGeo.dispose();

    const tongueGeo = makeRoundedBox(0.016 * S, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.2);
    const tongueMesh = makeMesh('stoat_tongue', tongueGeo, matTongue);
    tongueMesh.position.set(0, 0.003 * S, 0.018 * S);
    jawOffset.add(tongueMesh);
    tongueGeo.dispose();

    const fangGeo = makeLatheProfile([[0, 0], [0.0032 * S, 0], [0.001 * S, 0.007 * S], [0, 0.008 * S]], 6);
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const fang = makeMesh(`stoat_fang_${side}`, fangGeo, matCream);
        fang.position.set(sx * 0.010 * S, 0.002 * S, 0.028 * S);
        jawOffset.add(fang);
    }
    fangGeo.dispose();

    // Expressive stylized eyes & asymmetric furrowed brows
    for (const [side, sx, browTilt] of [['l', 1, 0.14], ['r', -1, -0.26]]) {
        const eyeRes = buildStylizedEye(`stoat_eye_${side}`, {
            radius: L.rEye, irisColor: '#1E1A18', scleraColor: '#FFF7E8',
            pupilShape: 'round', highlightStyle: 'anime_dual', showLash: false
        });
        eyeRes.group.position.set(sx * 0.024 * S, L.portY + 0.022 * S, 0.070 * S);
        cardTiltOffset.add(eyeRes.group);

        const browGeo = makeRoundedBox(0.024 * S, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2);
        const brow = makeMesh(`stoat_brow_${side}`, browGeo, matTrim);
        brow.position.set(sx * 0.024 * S, L.portY + 0.036 * S, 0.074 * S);
        brow.rotation.z = browTilt;
        cardTiltOffset.add(brow);
        browGeo.dispose();
    }

    // Articulated rounded stoat ears
    const earOuterGeo = makeSmoothBlob(0.019 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleX: 0.92, scaleY: 1.10, scaleZ: 0.56, seed: 31 });
    const earInnerGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 0.85, scaleY: 1.0, scaleZ: 0.45, seed: 33 });
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, cardTiltOffset, [sx * 0.038 * S, L.portY + 0.046 * S, 0.034 * S], {
            role: 'ear_twitch', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-12, 12], z: [-18, 18] }
        });
        const earOffset = makeOffsetGroup(earPivot, `ear_${side}_offset`, { rot: [0, sx * 0.14, -sx * 0.22] });
        const earOuter = makeMesh(`stoat_ear_outer_${side}`, earOuterGeo, matFur);
        earOuter.position.set(0, 0.012 * S, 0);
        earOffset.add(earOuter);
        const earInner = makeMesh(`stoat_ear_inner_${side}`, earInnerGeo, matCream);
        earInner.position.set(0, 0.011 * S, 0.007 * S);
        earOffset.add(earInner);
    }
    earOuterGeo.dispose();
    earInnerGeo.dispose();

    // ---- 4. Header Nameplate, Sigil Core Gem & Bottom Stat Medallions ----
    const headerGeo = makeRoundedBox(L.cardW * 0.84, 0.052 * S, 0.014 * S, 0.004 * S, 2, 2.3);
    const headerPlaque = markNamedPart(makeMesh('card_header_plaque', headerGeo, matTrim));
    headerPlaque.position.set(0, L.cardH - 0.046 * S, L.cardD * 0.5 + 0.005 * S);
    cardTiltOffset.add(headerPlaque);
    headerGeo.dispose();
    mountSurfaceDecal('decal_card_title', headerPlaque, matTitleDecal, [L.cardW * 0.78, 0.044 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGem * 0.72, 0], [L.rGem * 1.24, 0], [L.rGem * 1.18, 0.010 * S], [L.rGem * 0.72, 0.010 * S]
    ], 12));
    const sigilBezel = makeMesh('card_sigil_bezel', bezelGeo, matBrass);
    sigilBezel.rotation.x = Math.PI * 0.5;
    sigilBezel.position.set(L.cardW * 0.32, L.cardH - 0.046 * S, L.cardD * 0.5 + 0.010 * S);
    cardTiltOffset.add(sigilBezel);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', cardTiltOffset, [L.cardW * 0.32, L.cardH - 0.046 * S, L.cardD * 0.5 + 0.018 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 12, spinAxis: 'z' }
    });
    const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.88, 0));
    const gemMesh = markNamedPart(makeMesh('sigil_core_gem', gemGeo, matGem));
    gemMesh.scale.set(1.0, 1.0, 0.65);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBadge, 0], [L.rBadge, 0.012 * S], [L.rBadge * 0.88, 0.015 * S], [0, 0.015 * S]
    ], 16));
    const atkBadge = markNamedPart(makeMesh('card_atk_badge', badgeGeo, matBrass));
    atkBadge.rotation.x = Math.PI * 0.5;
    atkBadge.position.set(-L.cardW * 0.32, 0.056 * S, L.cardD * 0.5 + 0.002 * S);
    cardTiltOffset.add(atkBadge);
    mountSurfaceDecal('decal_card_atk', atkBadge, matAtkDecal, [L.rBadge * 1.62, L.rBadge * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const hpBadge = markNamedPart(makeMesh('card_hp_badge', badgeGeo, matBrass));
    hpBadge.rotation.x = Math.PI * 0.5;
    hpBadge.position.set(L.cardW * 0.32, 0.056 * S, L.cardD * 0.5 + 0.002 * S);
    cardTiltOffset.add(hpBadge);
    mountSurfaceDecal('decal_card_hp', hpBadge, matHpDecal, [L.rBadge * 1.62, L.rBadge * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });
    badgeGeo.dispose();

    const sigilBarGeo = makeRoundedBox(L.cardW * 0.34, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.3);
    const sigilBar = makeMesh('card_footer_bar', sigilBarGeo, matBrass);
    sigilBar.position.set(0, 0.056 * S, L.cardD * 0.5 + 0.005 * S);
    cardTiltOffset.add(sigilBar);
    sigilBarGeo.dispose();

    // ---- 5. Brass Corner Protectors & Ornate Back Medallion ----
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, L.cardD + 0.014 * S, 0.006 * S, 2, 2.35));
    for (const [tag, cx, cy] of [
        ['tl', -L.cardW * 0.5 + 0.018 * S, L.cardH - 0.018 * S],
        ['tr', L.cardW * 0.5 - 0.018 * S, L.cardH - 0.018 * S],
        ['bl', -L.cardW * 0.5 + 0.018 * S, 0.018 * S],
        ['br', L.cardW * 0.5 - 0.018 * S, 0.018 * S]
    ]) {
        const corner = makeMesh(`card_corner_${tag}`, cornerGeo, matBrass);
        corner.position.set(cx, cy, 0);
        cardTiltOffset.add(corner);
    }
    cornerGeo.dispose();

    const backPlaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBackMedallion, 0], [L.rBackMedallion, 0.012 * S], [L.rBackMedallion * 0.90, 0.015 * S], [0, 0.015 * S]
    ], 20));
    const backPlaque = markNamedPart(makeMesh('card_back_medallion', backPlaqueGeo, matBrass));
    backPlaque.rotation.x = -Math.PI * 0.5;
    backPlaque.position.set(0, L.cardH * 0.50, -L.cardD * 0.5 - 0.002 * S);
    cardTiltOffset.add(backPlaque);
    backPlaqueGeo.dispose();
    mountSurfaceDecal('decal_card_back', backPlaque, matBackDecal, [L.rBackMedallion * 1.66, L.rBackMedallion * 1.66], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    if (hasCardStand) {
        makeStrutBetween('stand_rear_support', [0, 0.036 * S, -0.056 * S], [0, 0.14 * S, -0.022 * S], 0.007 * S, matBrass, {
            embed: 0.012 * S, radialSeg: 8, parent: animGroup
        });
    }

    // ---- 6. Asymmetric Floating-Stem Speech Bubble Plaque (Optional Structure) ----
    if (hasSpeechBubble) {
        const speechPivot = mountPivotAtLocal('speech_pivot', cardTiltOffset, [L.cardW * 0.42, L.cardH * 0.88, 0.016 * S], {
            role: 'speech_sway', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-10, 10] },
            idleMotion: { swayAmpDeg: 3.0, swayHz: 1.2 }
        });
        const speechOffset = makeOffsetGroup(speechPivot, 'speech_tilt_offset', { rot: [0, 0, -0.08] });

        makeStrutBetween('speech_brass_stem', [-0.016 * S, -0.014 * S, -0.004 * S], [0.028 * S, 0.044 * S, 0.006 * S], 0.0055 * S, matBrass, {
            embed: 0.010 * S, radialSeg: 8, parent: speechOffset
        });

        const bubbleGeo = makeRoundedBox(0.168 * S, 0.064 * S, 0.016 * S, 0.010 * S, 2, 2.4);
        const bubbleMesh = markNamedPart(makeMesh('speech_bubble_plaque', bubbleGeo, matSpeech));
        bubbleMesh.position.set(0.058 * S, 0.066 * S, 0.008 * S);
        speechOffset.add(bubbleMesh);
        bubbleGeo.dispose();

        const tailGeo = makeFaceted(makeRoundedBox(0.022 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.2));
        const tailMesh = makeMesh('speech_bubble_tail', tailGeo, matSpeech);
        tailMesh.position.set(0.016 * S, 0.036 * S, 0.008 * S);
        tailMesh.rotation.z = Math.PI * 0.25;
        speechOffset.add(tailMesh);
        tailGeo.dispose();

        mountSurfaceDecal('decal_speech_text', bubbleMesh, matSpeechDecal, [0.152 * S, 0.050 * S], {
            face: '+z', surfaceOffset: 0.0045
        });
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, (L.standH + L.cardH) * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_stoat_card_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}