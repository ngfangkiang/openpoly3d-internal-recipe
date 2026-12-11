// Asset: card_dagger_prop | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi playing-card dagger with faceted diamond blade, suit-enamel ricasso plaque, fanned card wings, and skinned pommel tassel.

export const meta = {
    id: 'card_dagger_prop',
    name: 'Royal Card Dagger',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.38, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'energy_core', 'trickster_prop'],
    sceneTags: ['weapon', 'dagger', 'card', 'playing_card', 'rogue', 'trickster', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        cardSuit: { type: 'select', group: 'style', default: 'spade', options: ['spade', 'heart', 'diamond', 'club'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.26, min: 0.20, max: 0.34, step: 0.02 },
        guardWidth: { type: 'number', group: 'proportion', default: 0.18, min: 0.13, max: 0.24, step: 0.01 },
        cardStyle: { type: 'select', group: 'structure', default: 'royal_fan', options: ['royal_fan', 'sleek_ace', 'joker_tassel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ace of Spades Dagger', values: { cardSuit: 'spade', accentColor: '', bladeLength: 0.26, guardWidth: 0.18, cardStyle: 'royal_fan', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sleek Diamond Dirk', values: { cardSuit: 'diamond', accentColor: '', bladeLength: 0.20, guardWidth: 0.13, cardStyle: 'sleek_ace', nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Royal Heart Stiletto', values: { cardSuit: 'heart', accentColor: '', bladeLength: 0.34, guardWidth: 0.24, cardStyle: 'joker_tassel', nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Phantom Club Nightblade', values: { cardSuit: 'club', accentColor: '#00E5FF', bladeLength: 0.28, guardWidth: 0.18, cardStyle: 'royal_fan', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jester Crimson Fang', values: { cardSuit: 'heart', accentColor: '#FF3B6B', bladeLength: 0.24, guardWidth: 0.22, cardStyle: 'joker_tassel', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['trickster_card_deck_pickup', 'phantom_gambler_chibi', 'arcane_throwing_card', 'velvet_card_display_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip, buildHeroBlade,
        makeBeveledExtrude, makeRoundedBox, makeLatheProfile, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const cardSuit = pick(options.cardSuit, ['spade', 'heart', 'diamond', 'club'], 'spade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.20, 0.34, 0.26);
    const guardWidth = clamp(options.guardWidth, 0.13, 0.24, 0.18);
    const cardStyle = pick(options.cardStyle, ['royal_fan', 'sleek_ace', 'joker_tassel'], 'royal_fan');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ cardSuit, accentColor, bladeLength, guardWidth, cardStyle, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: cardStyle === 'sleek_ace' ? 'rare' : 'legendary'
    });

    const SUIT_PALETTES = {
        spade: { blade: '#D6E0EA', guard: '#D4A24C', core: '#272C36', grip: '#3A2B26', ivory: '#FFF6E5', suitInk: '#1F2430', tassel: '#2F6FD6', glow: '#38B6FF' },
        heart: { blade: '#E0E6EE', guard: '#DBA94F', core: '#32262E', grip: '#4D2B2B', ivory: '#FFF5E8', suitInk: '#C93B4B', tassel: '#C93B4B', glow: '#FF4D6D' },
        diamond: { blade: '#DCE6F0', guard: '#E0B458', core: '#2E2B38', grip: '#4A3424', ivory: '#FFF8EC', suitInk: '#D64545', tassel: '#E67E22', glow: '#FF9E2C' },
        club: { blade: '#CFDCE6', guard: '#C8A048', core: '#242D2B', grip: '#32382E', ivory: '#F7F4E6', suitInk: '#202A28', tassel: '#3B8C5A', glow: '#00E5FF' }
    };
    const pal = SUIT_PALETTES[cardSuit] || SUIT_PALETTES.spade;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hasCardFanWings = cardStyle !== 'sleek_ace';
    const hasPommelTassel = cardStyle !== 'sleek_ace';
    const hasDoubleTassel = cardStyle === 'joker_tassel';

    const L = strictLayout({
        S,
        gripLen: 0.145 * S,
        rGrip: 0.017 * S,
        guardW: guardWidth * S,
        guardH: 0.056 * S,
        guardThickX: 0.044 * S,
        cardW: 0.090 * S,
        cardH: 0.106 * S,
        cardThickX: 0.034 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.084 * S,
        bladeWShoulder: 0.104 * S,
        bladeThickX: 0.032 * S,
        rRivet: 0.0085 * S,
        rGem: 0.026 * S,
        rPommelRing: 0.016 * S,
        tasselLen: 0.112 * S
    });

    const matBlade = makeMat('mat_wpn_blade', 'metal_hardware', { color: pal.blade, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92 });
    const matGuard = makeMat('mat_wpn_guard', 'metal_hardware', { color: pal.guard, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82 });
    const matIvory = makeMat('mat_card_ivory', 'primary_surface', { color: pal.ivory, roughness: 0.44, metalness: 0.04 });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = SUIT_PALETTES[applied.cardSuit] || SUIT_PALETTES.spade;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_blade) matByName.mat_wpn_blade.color.set(p.blade);
        if (matByName.mat_wpn_guard) matByName.mat_wpn_guard.color.set(p.guard);
        if (matByName.mat_card_ivory) matByName.mat_card_ivory.color.set(p.ivory);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.32);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // 1. Sculpted Ergonomic Grip & Ornamented Pommel (grip center strictly [0, 0, 0])
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGuard, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    animGroup.add(markNamedPart(gripRes.group));

    const pommelCollarGeo = makeLatheProfile([
        [0, 0], [L.rGrip * 1.38, 0], [L.rGrip * 1.52, 0.008 * S],
        [L.rGrip * 1.24, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const pommelCollar = makeMesh('weapon_pommel_collar', pommelCollarGeo, matCore);
    pommelCollar.position.set(0, gripRes.pommelBottomY + 0.010 * S, 0);
    animGroup.add(pommelCollar);
    pommelCollarGeo.dispose();

    const pommelFinialGeo = makeLatheProfile([
        [0, -0.022 * S], [L.rGrip * 0.92, -0.012 * S], [L.rGrip * 1.28, 0.002 * S],
        [L.rGrip * 0.82, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const pommelFinial = markNamedPart(makeMesh('weapon_pommel_finial', pommelFinialGeo, matGuard));
    pommelFinial.position.set(0, gripRes.pommelBottomY - 0.004 * S, 0);
    animGroup.add(pommelFinial);
    pommelFinialGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
        const pStud = makeMesh(`pommel_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBlade);
        pStud.position.set(sx * (L.rGrip * 1.26), gripRes.pommelBottomY + 0.002 * S, 0);
        animGroup.add(pStud);
    }

    // 2. Swept Gilded Crossguard & Collar Hardware
    const guardY = gripRes.topY + 0.018 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.024 * S], [-hw * 0.68, -0.016 * S], [0, -0.030 * S],
        [hw * 0.68, -0.016 * S], [hw, 0.024 * S], [hw * 0.86, 0.044 * S],
        [hw * 0.36, 0.022 * S], [0, 0.036 * S], [-hw * 0.36, 0.022 * S], [-hw * 0.86, 0.044 * S]
    ], L.guardThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.009 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('weapon_crossguard', guardGeo, matGuard));
    guardMesh.position.set(0, guardY, 0);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const guardCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.84, 0.044 * S, L.guardW * 0.54, 0.008 * S, 2, 2.5));
    const guardCore = makeMesh('weapon_guard_core', guardCoreGeo, matCore);
    guardCore.position.set(0, guardY + 0.004 * S, 0);
    animGroup.add(guardCore);
    guardCoreGeo.dispose();

    const collarGeo = makeRoundedBox(L.guardThickX * 0.94, 0.016 * S, L.cardW * 0.68, 0.005 * S, 2, 2.4);
    const guardCollarBot = makeMesh('guard_collar_bot', collarGeo, matCore);
    guardCollarBot.position.set(0, guardY - 0.024 * S, 0);
    animGroup.add(guardCollarBot);
    const guardCollarTop = makeMesh('guard_collar_top', collarGeo, matGuard);
    guardCollarTop.position.set(0, guardY + 0.028 * S, 0);
    animGroup.add(guardCollarTop);
    collarGeo.dispose();

    const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.034 * S, 0.032 * S, 0.009 * S, 2, 2.5));
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`guard_tip_cap_${sz > 0 ? 'f' : 'b'}`, tipCapGeo, matCore);
        cap.position.set(0, guardY + 0.024 * S, sz * (hw - 0.008 * S));
        animGroup.add(cap);
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
            riv.position.set(sx * (L.guardThickX * 0.48), guardY + 0.006 * S, sz * (hw * 0.56));
            animGroup.add(riv);
        }
    }
    tipCapGeo.dispose();
    rivetGeo.dispose();

    // 3. Core Energy Suit Gem (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, guardY + 0.002 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    const bezelRingGeo = new THREE.TorusGeometry(L.rGem * 0.88, 0.0045 * S, 6, 12);
    for (const sx of [-1, 1]) {
        const bez = makeMesh(`core_bezel_${sx > 0 ? 'l' : 'r'}`, bezelRingGeo, matGuard);
        bez.rotation.y = Math.PI * 0.5;
        bez.position.set(sx * (L.guardThickX * 0.48), guardY + 0.002 * S, 0);
        animGroup.add(bez);
    }
    bezelRingGeo.dispose();

    // 4. Playing-Card Framed Ricasso Plaque + High-Res 512px Suit Decals
    const cardCenterY = guardY + 0.024 * S + L.cardH * 0.5;
    const cardTopY = cardCenterY + L.cardH * 0.5;
    const cardFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardThickX, L.cardH, L.cardW, 0.007 * S, 2, 2.5));
    const cardFrame = markNamedPart(makeMesh('weapon_card_frame', cardFrameGeo, matIvory));
    cardFrame.position.set(0, cardCenterY, 0);
    animGroup.add(cardFrame);
    cardFrameGeo.dispose();

    // Corner brass clasps framing the card without occluding the +/-X decal faces
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardThickX * 1.14, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.4));
    for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const clasp = makeMesh(`card_clasp_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'b'}`, claspGeo, matGuard);
            clasp.position.set(0, cardCenterY + sy * (L.cardH * 0.44), sz * (L.cardW * 0.44));
            animGroup.add(clasp);
        }
    }
    claspGeo.dispose();

    const cardDecalMat = makeCanvasDecal('mat_card_face_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.ivory;
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = pal.guard;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.strokeStyle = pal.suitInk;
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(34, 34, w - 68, h - 68);

        ctx2d.fillStyle = pal.suitInk;
        ctx2d.font = 'bold 64px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('A', w * 0.19, h * 0.17, w * 0.18);
        ctx2d.save();
        ctx2d.translate(w * 0.81, h * 0.83);
        ctx2d.rotate(Math.PI);
        ctx2d.fillText('A', 0, 0, w * 0.18);
        ctx2d.restore();

        const drawSuit = (cx, cy, r) => {
            ctx2d.save();
            ctx2d.translate(cx, cy);
            ctx2d.fillStyle = pal.suitInk;
            ctx2d.beginPath();
            if (cardSuit === 'diamond') {
                ctx2d.moveTo(0, -r * 1.15);
                ctx2d.lineTo(r * 0.85, 0);
                ctx2d.lineTo(0, r * 1.15);
                ctx2d.lineTo(-r * 0.85, 0);
                ctx2d.closePath();
                ctx2d.fill();
            } else if (cardSuit === 'heart') {
                ctx2d.moveTo(0, r * 1.05);
                ctx2d.bezierCurveTo(-r * 1.25, r * 0.2, -r * 1.1, -r * 0.95, 0, -r * 0.35);
                ctx2d.bezierCurveTo(r * 1.1, -r * 0.95, r * 1.25, r * 0.2, 0, r * 1.05);
                ctx2d.fill();
            } else if (cardSuit === 'club') {
                ctx2d.arc(0, -r * 0.48, r * 0.42, 0, Math.PI * 2);
                ctx2d.arc(-r * 0.48, r * 0.14, r * 0.42, 0, Math.PI * 2);
                ctx2d.arc(r * 0.48, r * 0.14, r * 0.42, 0, Math.PI * 2);
                ctx2d.fill();
                ctx2d.beginPath();
                ctx2d.moveTo(-r * 0.18, r * 0.22);
                ctx2d.lineTo(r * 0.18, r * 0.22);
                ctx2d.lineTo(r * 0.36, r * 0.98);
                ctx2d.lineTo(-r * 0.36, r * 0.98);
                ctx2d.closePath();
                ctx2d.fill();
            } else {
                ctx2d.moveTo(0, -r * 1.05);
                ctx2d.bezierCurveTo(r * 1.15, -r * 0.1, r * 1.05, r * 0.72, 0, r * 0.32);
                ctx2d.bezierCurveTo(-r * 1.05, r * 0.72, -r * 1.15, -r * 0.1, 0, -r * 1.05);
                ctx2d.fill();
                ctx2d.beginPath();
                ctx2d.moveTo(-r * 0.16, r * 0.18);
                ctx2d.lineTo(r * 0.16, r * 0.18);
                ctx2d.lineTo(r * 0.38, r * 0.98);
                ctx2d.lineTo(-r * 0.38, r * 0.98);
                ctx2d.closePath();
                ctx2d.fill();
            }
            ctx2d.restore();
        };

        drawSuit(w * 0.5, h * 0.5, w * 0.22);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.30, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, roughness: 0.38, metalness: 0.08,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.28, nightUseAccent: true
    });

    const decalW = L.cardW * 0.74;
    const decalH = L.cardH * 0.78;
    mountSurfaceDecal('weapon_card_face_l', cardFrame, cardDecalMat, [decalW, decalH], {
        face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('weapon_card_face_r', cardFrame, cardDecalMat, [decalW, decalH], {
        face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 5. Optional Fanned Metal Playing-Card Side Wings (Structure Knob)
    if (hasCardFanWings) {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.052 * S, 0.012 * S], [0.068 * S, 0.072 * S],
            [0.022 * S, 0.092 * S], [-0.008 * S, 0.044 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 }), 0.12);

        for (const sz of [-1, 1]) {
            const fanOuter = makeMesh(`card_fan_outer_${sz > 0 ? 'f' : 'b'}`, wingGeo, matIvory);
            fanOuter.position.set(0, guardY + 0.020 * S, sz * (L.cardW * 0.36));
            fanOuter.rotation.set(sz * 0.26, sz > 0 ? 0 : Math.PI, 0);
            animGroup.add(fanOuter);

            const fanInner = makeMesh(`card_fan_inner_${sz > 0 ? 'f' : 'b'}`, wingGeo, matGuard);
            fanInner.position.set(0, guardY + 0.036 * S, sz * (L.cardW * 0.30));
            fanInner.scale.set(0.82, 0.78, 0.80);
            fanInner.rotation.set(sz * 0.12, sz > 0 ? 0 : Math.PI, 0);
            animGroup.add(fanInner);
        }
        wingGeo.dispose();
    }

    // 6. Hero Faceted Dagger Blade + Shoulder Collar + Choil Spurs
    const shoulderCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cardThickX * 0.92, 0.024 * S, L.bladeWBase * 1.12, 0.006 * S, 2, 2.5));
    const shoulderCollar = makeMesh('blade_shoulder_collar', shoulderCollarGeo, matCore);
    shoulderCollar.position.set(0, cardTopY - 0.004 * S, 0);
    animGroup.add(shoulderCollar);
    shoulderCollarGeo.dispose();

    const choilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0], [0.024 * S, 0.010 * S], [0.016 * S, 0.036 * S], [-0.006 * S, 0.026 * S]
    ], L.bladeThickX * 0.78, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 2 }), 0.12);
    for (const sz of [-1, 1]) {
        const choil = makeMesh(`blade_choil_${sz > 0 ? 'f' : 'b'}`, choilGeo, matGuard);
        choil.position.set(0, cardTopY + 0.002 * S, sz * (L.bladeWBase * 0.44));
        choil.rotation.y = sz > 0 ? 0 : Math.PI;
        animGroup.add(choil);
    }
    choilGeo.dispose();

    const bladeBaseY = cardTopY - 0.012 * S;
    const bladeRes = buildHeroBlade({ blade: matBlade, core: matCore, emissive: matGem }, {
        scale: S, length: L.bladeLen, widthBase: L.bladeWBase, widthShoulder: L.bladeWShoulder,
        thickX: L.bladeThickX, hasFuller: true, hasRunes: roleProfile.enableEnergyCore || nightMode
    });
    bladeRes.group.position.set(0, bladeBaseY, 0);
    animGroup.add(markNamedPart(bladeRes.group));

    // 7. Skinned Velvet Pommel Tassel & Suit Charm (Structure Knob)
    if (hasPommelTassel) {
        const ringGeo = new THREE.TorusGeometry(L.rPommelRing, 0.0045 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGuard);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.022 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.028 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));

        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.006 * S, -L.tasselLen * 0.52, -0.008 * S], [0.011 * S, -L.tasselLen, -0.014 * S]
        ], [0.012 * S, 0.018 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
        const charm = makeMesh('tassel_suit_charm', charmGeo, matGuard);
        charm.position.set(tassel.tipLocalPos[0], tassel.tipLocalPos[1] - 0.006 * S, tassel.tipLocalPos[2]);
        tassel.tipBone.add(charm);
        charmGeo.dispose();

        if (hasDoubleTassel) {
            const twinBeadGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
            for (const sz of [-1, 1]) {
                const bead = makeMesh(`tassel_joker_bead_${sz > 0 ? 'f' : 'b'}`, twinBeadGeo, matGem, false);
                bead.position.set(tassel.tipLocalPos[0], tassel.tipLocalPos[1] + 0.004 * S, tassel.tipLocalPos[2] + sz * 0.014 * S);
                tassel.tipBone.add(bead);
            }
            twinBeadGeo.dispose();
        }
    }

    // 8. Standard Weapon Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, bladeBaseY + bladeRes.tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_card_dagger_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}