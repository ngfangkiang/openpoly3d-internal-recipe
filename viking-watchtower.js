// Asset: viking_watchtower | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'viking_watchtower',
    name: 'Viking Watchtower',
    pack: 'viking_nordic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 3.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'signal_beacon', 'equippable_sockets'],
    sceneTags: ['viking', 'nordic', 'watchtower', 'fortification', 'tower', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fjord_oak', options: ['fjord_oak', 'frost_clan', 'blood_raven'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 5.8, min: 4.8, max: 7.2, step: 0.4 },
        hasSignalBrazier: { type: 'boolean', group: 'structure', default: true },
        hasShieldWall: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fjord Oak Watchtower', values: { colorway: 'fjord_oak', accentColor: '', towerHeight: 5.8, hasSignalBrazier: true, hasShieldWall: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Lookout', values: { colorway: 'fjord_oak', accentColor: '', towerHeight: 4.8, hasSignalBrazier: false, hasShieldWall: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'High Jarl Bastion', values: { colorway: 'blood_raven', accentColor: '', towerHeight: 7.2, hasSignalBrazier: true, hasShieldWall: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Frost Beacon Night', values: { colorway: 'frost_clan', accentColor: '#FF9E2C', towerHeight: 6.2, hasSignalBrazier: true, hasShieldWall: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Timber Signal Spire', values: { colorway: 'blood_raven', accentColor: '#FF9E2C', towerHeight: 5.4, hasSignalBrazier: true, hasShieldWall: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['viking_longhouse', 'viking_drakkar_ship', 'nordic_runestone_altar', 'viking_palisade_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSubdividedSheet, makeSmoothBlob, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        bindAutoSkinByAxis, makeBonePivot, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fjord_oak', 'frost_clan', 'blood_raven'], 'fjord_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 4.8, 7.2, 5.8);
    const hasSignalBrazier = options.hasSignalBrazier !== undefined ? Boolean(options.hasSignalBrazier) : true;
    const hasShieldWall = options.hasShieldWall !== undefined ? Boolean(options.hasShieldWall) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSignalBrazier, hasShieldWall, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        fjord_oak: {
            timber: '#8C5E36', timberDark: '#59391F', stone: '#737D8A',
            roof: '#3B4D5E', cloth: '#B8363E', trim: '#D4A24C',
            ground: '#4F8A44', shieldA: '#B8363E', shieldB: '#E8DFC8', glow: '#FF9E2C'
        },
        frost_clan: {
            timber: '#7A614A', timberDark: '#4B3A2C', stone: '#7D8B99',
            roof: '#2E5B78', cloth: '#2B6CB0', trim: '#C8B078',
            ground: '#DCE8F2', shieldA: '#2B6CB0', shieldB: '#EEF5FB', glow: '#FFAE42'
        },
        blood_raven: {
            timber: '#78482A', timberDark: '#472816', stone: '#5F6670',
            roof: '#5A2C30', cloth: '#9E2A32', trim: '#D9A344',
            ground: '#5A7840', shieldA: '#8E242C', shieldB: '#2E333B', glow: '#FF8C24'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.fjord_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const shaftRawH = Math.max(2.1, towerHeight - 3.3);
    const L = strictLayout({
        S,
        towerHeight,
        hasSignalBrazier,
        hasShieldWall,
        plinthW: 3.9 * S, plinthH: 0.26 * S, plinthD: 3.9 * S,
        baseStoneW: 2.85 * S, baseStoneH: 1.38 * S, baseStoneD: 2.85 * S, baseTaper: 0.92,
        shaftBotW: 2.38 * S, shaftH: shaftRawH * S, shaftBotD: 2.38 * S, shaftTaper: 0.90,
        deckW: 3.35 * S, deckH: 0.24 * S, deckD: 3.35 * S,
        parapetH: 0.92 * S, parapetT: 0.16 * S,
        canopyPostH: 1.48 * S,
        roofW: 3.92 * S, roofD: 3.92 * S, pitchH: 1.56 * S, roofThick: 0.16 * S, roofSag: (roleProfile.roofSag || 0.10) * S,
        rShield: 0.34 * S,
        rBrazier: 0.32 * S,
        rLantern: 0.14 * S
    });

    const matStone = makeMat('mat_vk_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, microKind: 'stone' });
    const matTimber = makeMat('mat_vk_timber', 'wood_natural', { color: pal.timber, roughness: 0.74, metalness: 0.03, microKind: 'wood' });
    const matTimberDark = makeMat('mat_vk_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.78, metalness: 0.03, microKind: 'wood' });
    const matRoof = makeMat('mat_vk_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_vk_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matIron = makeMat('mat_vk_iron', 'metal_hardware', { color: '#383E48', roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_vk_brass', 'secondary_trim', { color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matGround = makeMat('mat_vk_ground', 'primary_surface', { color: pal.ground, roughness: 0.86, metalness: 0.02 });
    const matGlow = makeMat('mat_vk_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fjord_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_vk_stone) matByName.mat_vk_stone.color.set(p.stone);
        if (matByName.mat_vk_timber) matByName.mat_vk_timber.color.set(p.timber);
        if (matByName.mat_vk_timber_dark) matByName.mat_vk_timber_dark.color.set(p.timberDark);
        if (matByName.mat_vk_roof) matByName.mat_vk_roof.color.set(p.roof);
        if (matByName.mat_vk_cloth) matByName.mat_vk_cloth.color.set(p.cloth);
        if (matByName.mat_vk_brass) matByName.mat_vk_brass.color.set(p.trim);
        if (matByName.mat_vk_ground) matByName.mat_vk_ground.color.set(p.ground);
        if (matByName.mat_vk_glow) {
            matByName.mat_vk_glow.color.set(g);
            setDayEmissive(matByName.mat_vk_glow, g, 0.24);
            setNightEmissive(matByName.mat_vk_glow, g, 1.55);
        }
    });

    // 1. Stone Plinth & Battered Nordic Foundation
    const plinth = markNamedPart(makeMesh('watchtower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const baseY = L.plinthH - 0.02 * S;
    const stoneBase = markNamedPart(makeMesh('watchtower_stone_base', makeRoundedBox(L.baseStoneW, L.baseStoneH, L.baseStoneD, 0.08 * S, 2, 2.45, L.baseTaper), matStone));
    stoneBase.position.set(0, baseY + L.baseStoneH * 0.5, 0);
    animGroup.add(stoneBase);

    const baseCapY = baseY + L.baseStoneH;
    const baseCap = makeMesh('watchtower_stone_ledge', bakeConvexEdgeHighlight(makeRoundedBox(L.baseStoneW * L.baseTaper + 0.16 * S, 0.16 * S, L.baseStoneD * L.baseTaper + 0.16 * S, 0.04 * S, 2, 2.5)), matStone);
    baseCap.position.set(0, baseCapY + 0.05 * S, 0);
    animGroup.add(baseCap);

    // Protruding Corner Stone Quoins on Foundation
    const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.26 * S, 0.32 * S, 0.04 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            for (const [qi, qFrac] of [0.22, 0.54, 0.84].entries()) {
                const qTaper = 1 - (1 - L.baseTaper) * qFrac;
                const q = makeMesh(`stone_quoin_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${qi + 1}`, quoinGeo, matStone);
                q.position.set(sx * (L.baseStoneW * 0.5 * qTaper - 0.08 * S), baseY + L.baseStoneH * qFrac, sz * (L.baseStoneD * 0.5 * qTaper - 0.08 * S));
                q.rotation.y = (rand() - 0.5) * 0.06;
                animGroup.add(q);
            }
        }
    }
    quoinGeo.dispose();

    // Grounded Nordic Boulders & Moss/Snow Tufts (clamped inside plinth)
    const rockGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.1 });
    for (const [ri, rx, rz, rs] of [
        [1, 1.38 * S, 1.32 * S, 1.0],
        [2, -1.42 * S, 1.28 * S, 0.85],
        [3, 1.36 * S, -1.35 * S, 0.92]
    ]) {
        const tuft = makeMesh(`plinth_moss_tuft_${ri}`, rockGeo, matGround);
        tuft.position.set(rx, L.plinthH + 0.12 * S * rs, rz);
        tuft.scale.setScalar(rs);
        animGroup.add(tuft);
    }
    rockGeo.dispose();

    // 2. Recessed Nordic Oak Door (+Z) & Runic Lintel Plaque
    const doorH = 1.12 * S;
    const doorMidY = baseY + doorH * 0.5;
    const baseTaperAtDoorBot = 1 - (1 - L.baseTaper) * ((baseY - baseY) / L.baseStoneH);
    const doorFrameD = 0.24 * S;
    const doorFrame = markNamedPart(makeMesh('watchtower_front_door', makeRecessedPanel(0.92 * S, doorH, doorFrameD, 0.09 * S, 0.18 * S, 0.02 * S), matTimberDark));
    doorFrame.position.set(0, doorMidY, L.baseStoneD * 0.5 * baseTaperAtDoorBot + 0.06 * S);
    animGroup.add(doorFrame);

    const doorPanel = makeMesh('watchtower_door_planks', makeRoundedBox(0.70 * S, doorH - 0.18 * S, 0.06 * S, 0.015 * S, 1, 2.5), matTimber);
    doorPanel.position.set(0, doorMidY, doorFrame.position.z - 0.03 * S);
    animGroup.add(doorPanel);

    for (const [hi, hy] of [-0.26 * S, 0.26 * S].entries()) {
        const hinge = makeMesh(`door_iron_strap_${hi + 1}`, makeRoundedBox(0.64 * S, 0.07 * S, 0.04 * S, 0.01 * S, 1, 2.6), matIron);
        hinge.position.set(0, doorMidY + hy, doorPanel.position.z + 0.035 * S);
        animGroup.add(hinge);
    }

    const doorStep = makeMesh('watchtower_door_step', makeRoundedBox(1.16 * S, 0.14 * S, 0.42 * S, 0.03 * S, 1, 2.4), matStone);
    doorStep.position.set(0, L.plinthH + 0.06 * S, L.baseStoneD * 0.5 + 0.16 * S);
    animGroup.add(doorStep);

    const lintelBeam = makeMesh('watchtower_door_lintel', bakeConvexEdgeHighlight(makeRoundedBox(1.24 * S, 0.18 * S, 0.34 * S, 0.03 * S, 2, 2.5)), matTimberDark);
    lintelBeam.position.set(0, baseY + doorH + 0.08 * S, doorFrame.position.z + 0.02 * S);
    animGroup.add(lintelBeam);

    const runeMat = makeCanvasDecal('mat_vk_lintel_rune', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timberDark, primaryColor: pal.trim, accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.22 });
    mountSurfaceDecal('watchtower_lintel_emblem', lintelBeam, runeMat, [0.34 * S, 0.16 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // 3. Tapered Timber Tower Shaft, Corner Pilings & Cross-Bracing
    const shaftBaseY = baseCapY + 0.06 * S;
    const shaftMesh = markNamedPart(makeMesh('watchtower_timber_shaft', makeRoundedBox(L.shaftBotW, L.shaftH, L.shaftBotD, 0.07 * S, 2, 2.45, L.shaftTaper), matTimber));
    shaftMesh.position.set(0, shaftBaseY + L.shaftH * 0.5, 0);
    animGroup.add(shaftMesh);

    const shaftTopW = L.shaftBotW * L.shaftTaper;
    const shaftTopD = L.shaftBotD * L.shaftTaper;
    const shaftTopY = shaftBaseY + L.shaftH;

    // 4 Corner Tapered Timber Pilings
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `shaft_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.shaftBotW * 0.48), shaftBaseY, sz * (L.shaftBotD * 0.48)],
                [sx * (shaftTopW * 0.48), shaftTopY, sz * (shaftTopD * 0.48)],
                [0.12 * S, 0.105 * S], matTimberDark, { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
            );
        }
    }

    // Horizontal Mid-Shaft Timber Girdle Band + Iron Corner Clamps
    const midFrac = 0.50;
    const midY = shaftBaseY + L.shaftH * midFrac;
    const midTaper = 1 - (1 - L.shaftTaper) * midFrac;
    const midBand = makeMesh('shaft_mid_girdle', bakeConvexEdgeHighlight(makeRoundedBox(L.shaftBotW * midTaper + 0.12 * S, 0.16 * S, L.shaftBotD * midTaper + 0.12 * S, 0.03 * S, 2, 2.5)), matTimberDark);
    midBand.position.set(0, midY, 0);
    animGroup.add(midBand);

    // Diagonal Structural X-Bracing on All 4 Shaft Faces (lower half)
    const braceBotY = shaftBaseY + 0.12 * S;
    const braceTopY = midY - 0.06 * S;
    const braceBotT = 1 - (1 - L.shaftTaper) * ((braceBotY - shaftBaseY) / L.shaftH);
    const braceTopT = 1 - (1 - L.shaftTaper) * ((braceTopY - shaftBaseY) / L.shaftH);
    for (const [fi, faceAxis, sgn] of [[1, 'z', 1], [2, 'z', -1], [3, 'x', 1], [4, 'x', -1]]) {
        const bSpan = L.shaftBotW * 0.44 * braceBotT;
        const tSpan = L.shaftBotW * 0.44 * braceTopT;
        const bOut = L.shaftBotD * 0.5 * braceBotT + 0.02 * S;
        const tOut = L.shaftBotD * 0.5 * braceTopT + 0.02 * S;
        const p1 = faceAxis === 'z' ? [-bSpan, braceBotY, sgn * bOut] : [sgn * bOut, braceBotY, -bSpan];
        const p2 = faceAxis === 'z' ? [tSpan, braceTopY, sgn * tOut] : [sgn * tOut, braceTopY, tSpan];
        const p3 = faceAxis === 'z' ? [bSpan, braceBotY, sgn * bOut] : [sgn * bOut, braceBotY, bSpan];
        const p4 = faceAxis === 'z' ? [-tSpan, braceTopY, sgn * tOut] : [sgn * tOut, braceTopY, -tSpan];
        makeStrutBetween(`shaft_brace_a_${fi}`, p1, p2, 0.055 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
        makeStrutBetween(`shaft_brace_b_${fi}`, p3, p4, 0.055 * S, matTimberDark, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    }

    // Tapered Arrow-Slit Windows on All 4 Faces (upper shaft)
    const winY = shaftBaseY + L.shaftH * 0.74;
    const winTaper = 1 - (1 - L.shaftTaper) * 0.74;
    const shaftSlope = Math.atan2(L.shaftBotW * 0.5 * (1 - L.shaftTaper), L.shaftH);
    const slitFrameGeo = makeRecessedPanel(0.46 * S, 0.72 * S, 0.16 * S, 0.07 * S, 0.09 * S, 0.015 * S);
    const slitGlowGeo = makeRoundedBox(0.28 * S, 0.54 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    for (const [wi, wx, wz, ry] of [
        [1, 0, L.shaftBotD * 0.5 * winTaper + 0.05 * S, 0],
        [2, 0, -(L.shaftBotD * 0.5 * winTaper + 0.05 * S), Math.PI],
        [3, L.shaftBotW * 0.5 * winTaper + 0.05 * S, 0, Math.PI * 0.5],
        [4, -(L.shaftBotW * 0.5 * winTaper + 0.05 * S), 0, -Math.PI * 0.5]
    ]) {
        const wf = makeMesh(`shaft_window_frame_${wi}`, slitFrameGeo, matTimberDark);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(-shaftSlope);
        const wg = makeMesh(`shaft_window_glow_${wi}`, slitGlowGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.01 * S, winY, wz + Math.cos(ry) * 0.01 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(-shaftSlope);
        animGroup.add(wf, wg);
    }
    slitFrameGeo.dispose();
    slitGlowGeo.dispose();

    // 4. Overhanging Lookout Deck & Corbel Support Struts
    const deckBaseY = shaftTopY - 0.04 * S;
    const deckMesh = markNamedPart(makeMesh('watchtower_lookout_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.05 * S, 2, 2.45)), matTimber));
    deckMesh.position.set(0, deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const deckRim = makeMesh('watchtower_deck_rim', makeRoundedBox(L.deckW + 0.12 * S, 0.11 * S, L.deckD + 0.12 * S, 0.03 * S, 1, 2.5), matTimberDark);
    deckRim.position.set(0, deckBaseY + L.deckH - 0.04 * S, 0);
    animGroup.add(deckRim);

    const corbelBotY = shaftTopY - 0.72 * S;
    const corbelBotT = 1 - (1 - L.shaftTaper) * ((corbelBotY - shaftBaseY) / L.shaftH);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `deck_corbel_x_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.shaftBotW * 0.46 * corbelBotT), corbelBotY, sz * (L.shaftBotD * 0.34 * corbelBotT)],
                [sx * (L.deckW * 0.45), deckBaseY + 0.04 * S, sz * (L.deckD * 0.34)],
                0.08 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 }
            );
            makeStrutBetween(
                `deck_corbel_z_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * (L.shaftBotW * 0.34 * corbelBotT), corbelBotY, sz * (L.shaftBotD * 0.46 * corbelBotT)],
                [sx * (L.deckW * 0.34), deckBaseY + 0.04 * S, sz * (L.deckD * 0.45)],
                0.08 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 }
            );
        }
    }

    // 5. Lookout Parapet Walls & Full-Height Roof Canopy Posts
    const deckTopY = deckBaseY + L.deckH;
    const fullPostH = L.parapetH + L.canopyPostH;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, fullPostH, 0.22 * S, 0.035 * S, 2, 2.5));
    const postInset = L.deckW * 0.44;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const p = makeMesh(`lookout_canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimberDark);
            p.position.set(sx * postInset, deckTopY + fullPostH * 0.5 - 0.02 * S, sz * postInset);
            animGroup.add(p);
        }
    }
    postGeo.dispose();

    // 4 Parapet Plank Walls (trimmed cleanly between corner posts)
    const wallSpan = postInset * 2 - 0.20 * S;
    const paraWallGeoZ = makeRoundedBox(wallSpan, L.parapetH, L.parapetT, 0.03 * S, 1, 2.5);
    const paraCapGeoZ = bakeConvexEdgeHighlight(makeRoundedBox(wallSpan + 0.04 * S, 0.11 * S, L.parapetT + 0.08 * S, 0.025 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const pw = makeMesh(`parapet_wall_${sz > 0 ? 'f' : 'b'}`, paraWallGeoZ, matTimber);
        pw.position.set(0, deckTopY + L.parapetH * 0.5 - 0.02 * S, sz * postInset);
        const pc = makeMesh(`parapet_cap_${sz > 0 ? 'f' : 'b'}`, paraCapGeoZ, matTimberDark);
        pc.position.set(0, deckTopY + L.parapetH + 0.02 * S, sz * postInset);
        animGroup.add(pw, pc);
    }
    for (const sx of [-1, 1]) {
        const pw = makeMesh(`parapet_wall_${sx > 0 ? 'l' : 'r'}`, paraWallGeoZ, matTimber);
        pw.position.set(sx * postInset, deckTopY + L.parapetH * 0.5 - 0.02 * S, 0);
        pw.rotation.y = Math.PI * 0.5;
        const pc = makeMesh(`parapet_cap_${sx > 0 ? 'l' : 'r'}`, paraCapGeoZ, matTimberDark);
        pc.position.set(sx * postInset, deckTopY + L.parapetH + 0.02 * S, 0);
        pc.rotation.y = Math.PI * 0.5;
        animGroup.add(pw, pc);
    }
    paraWallGeoZ.dispose();
    paraCapGeoZ.dispose();

    // Top Eave Tie-Beams connecting canopy posts
    const tieY = deckTopY + fullPostH - 0.10 * S;
    const tieBeamGeo = makeRoundedBox(postInset * 2 + 0.24 * S, 0.16 * S, 0.18 * S, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const tb = makeMesh(`canopy_tie_z_${sz > 0 ? 'f' : 'b'}`, tieBeamGeo, matTimberDark);
        tb.position.set(0, tieY, sz * postInset);
        animGroup.add(tb);
    }
    for (const sx of [-1, 1]) {
        const tb = makeMesh(`canopy_tie_x_${sx > 0 ? 'l' : 'r'}`, tieBeamGeo, matTimberDark);
        tb.position.set(sx * postInset, tieY - 0.02 * S, 0);
        tb.rotation.y = Math.PI * 0.5;
        animGroup.add(tb);
    }
    tieBeamGeo.dispose();

    // 6. Flared Nordic Shingle Roof, Gables & Crossed Dragon-Prow Finials
    const roofBaseY = deckTopY + fullPostH - 0.08 * S;
    const roofMesh = markNamedPart(makeMesh('watchtower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
    roofMesh.position.set(0, roofBaseY, 0);
    animGroup.add(roofMesh);

    const ridgeBeam = makeMesh('watchtower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.26 * S, 0.22 * S, 0.24 * S, 0.04 * S, 2, 2.5)), matTimberDark);
    ridgeBeam.position.set(0, roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(ridgeBeam);

    // Gable Infills on +-X matching evalFlaredRoofY(..., 'x')
    const gHalfD = postInset * 0.96;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(postInset, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.16 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`watchtower_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
        g.position.set(sgn * (postInset - 0.02 * S), roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    // Crossed Viking Dragon-Horn Roof Finials at +-X Ridge Ends
    const ridgeTopY = roofBaseY + L.pitchH + 0.08 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const hornGeo = makeTaperedTube([
                [sx * (L.roofW * 0.44), ridgeTopY - 0.14 * S, sz * 0.06 * S],
                [sx * (L.roofW * 0.50), ridgeTopY + 0.12 * S, sz * 0.14 * S],
                [sx * (L.roofW * 0.56), ridgeTopY + 0.44 * S, sz * 0.22 * S],
                [sx * (L.roofW * 0.52), ridgeTopY + 0.62 * S, sz * 0.16 * S]
            ], [0.075 * S, 0.065 * S, 0.045 * S, 0.018 * S], 10, 8);
            const horn = makeMesh(`roof_dragon_finial_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, hornGeo, matTimberDark);
            animGroup.add(horn);
        }
    }

    // 7. Hero Asymmetry A: External Timber Access Ladder (-X side, clamped inside plinth)
    const ladderBotX = -L.plinthW * 0.43;
    const ladderTopX = -L.deckW * 0.47;
    const ladderBotY = L.plinthH - 0.02 * S;
    const ladderTopY = deckTopY + 0.12 * S;
    const ladderZOffset = 0.24 * S;
    const ladderZCenter = -0.35 * S;
    for (const dz of [-ladderZOffset, ladderZOffset]) {
        makeStrutBetween(
            `access_ladder_rail_${dz > 0 ? 'f' : 'b'}`,
            [ladderBotX, ladderBotY, ladderZCenter + dz],
            [ladderTopX, ladderTopY, ladderZCenter + dz],
            0.042 * S, matTimberDark, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 }
        );
    }
    const rungCount = Math.max(7, Math.round(towerHeight * 1.6));
    for (let i = 1; i < rungCount; i++) {
        const t = i / rungCount;
        const rx = ladderBotX + (ladderTopX - ladderBotX) * t;
        const ry = ladderBotY + (ladderTopY - ladderBotY) * t;
        makeStrutBetween(
            `access_ladder_rung_${i}`,
            [rx, ry, ladderZCenter - ladderZOffset],
            [rx, ry, ladderZCenter + ladderZOffset],
            0.028 * S, matTimber, { parent: animGroup, embed: 0.015 * S, radialSeg: 6 }
        );
    }

    // 8. Hero Asymmetry B: Skinned Clan War-Banner & Hanging Iron Lantern (+X side)
    const bannerArmY = deckBaseY + 0.08 * S;
    const bannerArmStart = [L.deckW * 0.45, bannerArmY, 0.42 * S];
    const bannerArmEnd = [L.deckW * 0.5 + 0.62 * S, bannerArmY, 0.42 * S];
    makeStrutBetween('banner_pole_arm', bannerArmStart, bannerArmEnd, 0.038 * S, matIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
    makeStrutBetween('banner_pole_brace', [L.shaftBotW * 0.45 * L.shaftTaper, deckBaseY - 0.48 * S, 0.42 * S], [L.deckW * 0.5 + 0.36 * S, bannerArmY, 0.42 * S], 0.028 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 6 });

    const bannerPivot = makeBonePivot('flag_banner_pivot', animGroup, [L.deckW * 0.5 + 0.30 * S, bannerArmY - 0.02 * S, 0.42 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-20, 20], z: [-25, 25] },
        idleMotion: { swayAmpDeg: 7, swayHz: 0.65 }
    });
    const bannerW = 0.54 * S;
    const bannerH = 1.48 * S;
    const bannerGeo = makeSubdividedSheet(bannerW, bannerH, 0.024 * S, {
        segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
        curveZ: 0.06 * S, pleatAmp: 0.02 * S, pleatCount: 2, centered: false
    });
    const bannerRig = bindAutoSkinByAxis('clan_war_banner', bannerGeo, matCloth, {
        boneCount: 3, bonePrefix: 'flag_banner', axis: 'y', invert: true,
        pinRoot: true, parent: bannerPivot, shadow: true
    });
    bannerRig.mesh.receiveShadow = false;
    markNamedPart(bannerRig.mesh);

    // Hanging Harbor Lantern at outer tip of banner arm
    const lanternTopY = bannerArmY - 0.02 * S;
    const lanternHangY = lanternTopY - 0.36 * S;
    makeStrutBetween('lantern_chain', [bannerArmEnd[0] - 0.05 * S, lanternTopY, 0.42 * S], [bannerArmEnd[0] - 0.05 * S, lanternHangY + 0.14 * S, 0.42 * S], 0.015 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });
    const lanternCap = makeMesh('lantern_cap', makeLatheProfile([[0, 0.16 * S], [L.rLantern * 1.15, 0.08 * S], [L.rLantern * 0.9, 0.06 * S], [0, 0.06 * S]], 10), matIron);
    lanternCap.position.set(bannerArmEnd[0] - 0.05 * S, lanternHangY, 0.42 * S);
    const lanternCore = makeMesh('lantern_glow_core', makeRoundedBox(L.rLantern * 1.3, 0.20 * S, L.rLantern * 1.3, 0.03 * S, 1, 2.4), matGlow, false);
    lanternCore.position.set(bannerArmEnd[0] - 0.05 * S, lanternHangY - 0.04 * S, 0.42 * S);
    const lanternBase = makeMesh('lantern_base', makeRoundedBox(L.rLantern * 1.65, 0.06 * S, L.rLantern * 1.65, 0.02 * S, 1, 2.5), matIron);
    lanternBase.position.set(bannerArmEnd[0] - 0.05 * S, lanternHangY - 0.15 * S, 0.42 * S);
    animGroup.add(lanternCap, lanternCore, lanternBase);

    // 9. Structure Knob 1: Viking Round Shield Wall along Parapet
    if (L.hasShieldWall) {
        const shieldDecalMat = makeCanvasDecal('mat_vk_shield_motif', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
            ctx2d.clearRect(0, 0, w, h);
            for (let s = 0; s < 8; s++) {
                ctx2d.beginPath();
                ctx2d.moveTo(cx, cy);
                ctx2d.arc(cx, cy, rad, (s * Math.PI) / 4, ((s + 1) * Math.PI) / 4);
                ctx2d.closePath();
                ctx2d.fillStyle = s % 2 === 0 ? pal.shieldA : pal.shieldB;
                ctx2d.fill();
            }
            ctx2d.strokeStyle = pal.trim;
            ctx2d.lineWidth = w * 0.05;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
            ctx2d.stroke();
        }, { width: 512, height: 512, roughness: 0.48, metalness: 0.14, clipCircle: true });

        const shieldDiskGeo = makeLatheProfile([
            [0, -0.025 * S], [L.rShield, -0.025 * S], [L.rShield * 1.04, 0],
            [L.rShield, 0.028 * S], [0, 0.032 * S]
        ], 16);
        shieldDiskGeo.rotateX(Math.PI * 0.5);

        const shieldBossGeo = makeLatheProfile([
            [0, 0], [L.rShield * 0.30, 0], [L.rShield * 0.25, 0.055 * S], [0, 0.085 * S]
        ], 12);
        shieldBossGeo.rotateX(Math.PI * 0.5);

        const shieldY = deckTopY + L.parapetH * 0.52;
        const shieldOut = postInset + L.parapetT * 0.5 + 0.032 * S;
        const shieldConfigs = [
            ['f_l', 0.58 * S, shieldOut, 0],
            ['f_r', -0.58 * S, shieldOut, 0],
            ['b_l', 0.58 * S, -shieldOut, Math.PI],
            ['b_r', -0.58 * S, -shieldOut, Math.PI],
            ['e_c', shieldOut, 0, Math.PI * 0.5],
            ['w_c', -shieldOut, 0.32 * S, -Math.PI * 0.5]
        ];
        for (const [tag, sx, sz, ry] of shieldConfigs) {
            const sd = makeMesh(`viking_shield_${tag}`, shieldDiskGeo, matTimber);
            sd.position.set(sx, shieldY, sz);
            sd.rotation.y = ry;
            const sb = makeMesh(`viking_shield_boss_${tag}`, shieldBossGeo, matIron);
            sb.position.set(sx + Math.sin(ry) * 0.026 * S, shieldY, sz + Math.cos(ry) * 0.026 * S);
            sb.rotation.y = ry;
            animGroup.add(sd, sb);
            mountSurfaceDecal(`viking_shield_face_${tag}`, sd, shieldDecalMat, [L.rShield * 1.82, L.rShield * 1.82], {
                face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
            });
        }
        shieldDiskGeo.dispose();
        shieldBossGeo.dispose();
    }

    // 10. Structure Knob 2: Cantilevered Iron Signal Brazier (-X, +Z corner of lookout deck)
    const brazierPos = [-L.deckW * 0.5 - 0.34 * S, deckTopY + L.parapetH + 0.16 * S, L.deckD * 0.5 + 0.24 * S];
    if (L.hasSignalBrazier) {
        const bX = brazierPos[0], bY = brazierPos[1], bZ = brazierPos[2];
        makeStrutBetween('brazier_strut_top', [-postInset, deckTopY + L.parapetH - 0.08 * S, postInset], [bX, bY - 0.18 * S, bZ], 0.045 * S, matIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });
        makeStrutBetween('brazier_strut_low', [-L.deckW * 0.44, deckBaseY + 0.04 * S, L.deckD * 0.44], [bX, bY - 0.18 * S, bZ], 0.045 * S, matIron, { parent: animGroup, embed: 0.04 * S, radialSeg: 6 });

        const bowlGeo = makeLatheProfile([
            [0, -0.22 * S], [L.rBrazier * 0.42, -0.20 * S], [L.rBrazier * 0.88, -0.06 * S],
            [L.rBrazier * 1.05, 0.12 * S], [L.rBrazier * 0.86, 0.12 * S], [L.rBrazier * 0.66, -0.04 * S], [0, -0.08 * S]
        ], 14);
        const brazierBowl = markNamedPart(makeMesh('signal_brazier_bowl', bowlGeo, matIron));
        brazierBowl.position.set(bX, bY, bZ);

        const brazierBand = makeMesh('signal_brazier_rim_band', makeLatheProfile([
            [0, 0.04 * S], [L.rBrazier * 1.08, 0.04 * S], [L.rBrazier * 1.08, 0.11 * S], [0, 0.11 * S]
        ], 14), matBrass);
        brazierBand.position.set(bX, bY, bZ);

        const embers = makeMesh('signal_brazier_embers', makeSmoothBlob(L.rBrazier * 0.72, { wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 }), matGlow, false);
        embers.position.set(bX, bY + 0.12 * S, bZ);
        animGroup.add(brazierBowl, brazierBand, embers);

        addSocket('vfx_emitter', animGroup, [bX, bY + 0.24 * S, bZ], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    }

    // Standard Building Bounded-Autonomy Sockets
    addSocket('front_entry', animGroup, [0, L.plinthH, L.baseStoneD * 0.5 + 0.36 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [0, roofBaseY + L.pitchH + 0.22 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, deckTopY + L.parapetH + 0.10 * S, postInset + 0.12 * S], [0, 0, 0], { accepts: ['shield', 'weapon_ranged', 'prop_small'] });

    // Analytical Physics Colliders (3 boxes covering base+shaft, lookout deck, and roof)
    const lowerTotalH = shaftTopY;
    addCollider({
        name: 'col_watchtower_shaft', type: 'box', parentNode: animGroup,
        center: [0, lowerTotalH * 0.5, 0],
        halfExtents: [L.plinthW * 0.48, lowerTotalH * 0.5, L.plinthD * 0.48],
        layer: 'architecture'
    });
    const upperDeckH = L.deckH + fullPostH;
    addCollider({
        name: 'col_watchtower_deck', type: 'box', parentNode: animGroup,
        center: [0, deckBaseY + upperDeckH * 0.5, 0],
        halfExtents: [L.deckW * 0.52, upperDeckH * 0.5, L.deckD * 0.52],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_watchtower_roof', type: 'box', parentNode: animGroup,
        center: [0, roofBaseY + L.pitchH * 0.55, 0],
        halfExtents: [L.roofW * 0.5, L.pitchH * 0.55, L.roofD * 0.5],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}