// Asset: wooden_palisade_watchtower | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
// Fortified timber palisade watchtower with tapered stilts, cross-bracing, overhanging parapet, flared roof or battlements, and signal brazier.
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'wooden_palisade_watchtower',
    name: 'Wooden Palisade Watchtower',
    pack: 'medieval_kingdom',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'fortification', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['watchtower', 'palisade', 'wooden', 'fortification', 'medieval', 'tower', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frontier_oak', options: ['frontier_oak', 'nordic_pine', 'charred_fort'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 4.6, min: 3.8, max: 5.6, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'flared_shingle', options: ['flared_shingle', 'open_battlement'] },
        hasBannerAndBrazier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frontier Oak Watchtower', values: { colorway: 'frontier_oak', accentColor: '', towerHeight: 4.6, roofStyle: 'flared_shingle', hasBannerAndBrazier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Outpost', values: { colorway: 'frontier_oak', accentColor: '', towerHeight: 3.8, roofStyle: 'open_battlement', hasBannerAndBrazier: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Nordic Spire', values: { colorway: 'nordic_pine', accentColor: '', towerHeight: 5.6, roofStyle: 'flared_shingle', hasBannerAndBrazier: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Beacon Tower', values: { colorway: 'charred_fort', accentColor: '#FF9E2C', towerHeight: 4.9, roofStyle: 'flared_shingle', hasBannerAndBrazier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open Battlement Keep', values: { colorway: 'nordic_pine', accentColor: '#FF9E2C', towerHeight: 5.0, roofStyle: 'open_battlement', hasBannerAndBrazier: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_palisade_wall', 'medieval_timber_gatehouse', 'iron_signal_brazier', 'medieval_archer_guard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob,
        makeSubdividedSheet, makeStrutBetween, bindAutoSkinByAxis,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frontier_oak', 'nordic_pine', 'charred_fort'], 'frontier_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 3.8, 5.6, 4.6);
    const roofStyle = pick(options.roofStyle, ['flared_shingle', 'open_battlement'], 'flared_shingle');
    const hasBannerAndBrazier = options.hasBannerAndBrazier !== undefined ? Boolean(options.hasBannerAndBrazier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, roofStyle, hasBannerAndBrazier, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        frontier_oak: { timber: '#9C6B3F', timberDark: '#6A4424', roof: '#4D3B32', cloth: '#C93B4B', stone: '#7A828E', turf: '#56A846', glow: '#FF9E2C' },
        nordic_pine: { timber: '#B08552', timberDark: '#785430', roof: '#3B4E62', cloth: '#2F6FD6', stone: '#737D8A', turf: '#4E9448', glow: '#FFB84D' },
        charred_fort: { timber: '#6E533E', timberDark: '#473324', roof: '#343A42', cloth: '#A62D38', stone: '#5F6670', turf: '#4B7D3E', glow: '#FF8524' }
    };
    const pal = PALETTES[colorway] || PALETTES.frontier_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.24 * S;
    const turfH = 0.09 * S;
    const turfTopY = plinthH + turfH - 0.02 * S;
    const deckY = turfTopY + (towerHeight - 1.55) * S;
    const parapetH = 0.86 * S;
    const roofPostH = 1.24 * S;
    const roofBaseY = deckY + parapetH + roofPostH - 0.14 * S;

    const L = strictLayout({
        S,
        plinthW: 4.50 * S,
        plinthH,
        plinthD: 4.50 * S,
        turfW: 4.26 * S,
        turfH,
        turfD: 4.26 * S,
        turfTopY,
        palisadeHalfW: 1.58 * S,
        palisadeHalfD: 1.58 * S,
        palisadeH: 1.48 * S,
        legBotHalf: 1.14 * S,
        legTopHalf: 0.92 * S,
        deckY,
        deckW: 2.66 * S,
        deckH: 0.18 * S,
        deckD: 2.66 * S,
        parapetH,
        parapetThick: 0.15 * S,
        roofPostH,
        roofBaseY,
        roofW: 3.36 * S,
        roofD: 3.36 * S,
        pitchH: 1.52 * S,
        roofThick: 0.15 * S,
        roofSag: (roleProfile.roofSag || 0.08) * S,
        hasRoof: roofStyle === 'flared_shingle',
        hasBannerAndBrazier
    });

    const matStone = makeMat('mat_tower_stone', 'stone_mineral', { color: pal.stone, roughness: 0.89, metalness: 0.02, microKind: 'stone' });
    const matTurf = makeMat('mat_tower_turf', 'primary_surface', { color: pal.turf, roughness: 0.85, metalness: 0.02 });
    const matTimber = makeMat('mat_tower_timber', 'wood_natural', { color: pal.timber, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle' });
    const matTimberDark = makeMat('mat_tower_timber_dark', 'wood_natural', { color: pal.timberDark, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle' });
    const matRoof = makeMat('mat_tower_roof', 'primary_surface', { color: pal.roof, roughness: 0.62, metalness: 0.05, microKind: 'roof_tiles' });
    const matCloth = makeMat('mat_tower_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_tower_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matBrass = makeMat('mat_tower_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frontier_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tower_timber) matByName.mat_tower_timber.color.set(p.timber);
        if (matByName.mat_tower_timber_dark) matByName.mat_tower_timber_dark.color.set(p.timberDark);
        if (matByName.mat_tower_roof) matByName.mat_tower_roof.color.set(p.roof);
        if (matByName.mat_tower_cloth) matByName.mat_tower_cloth.color.set(p.cloth);
        if (matByName.mat_tower_stone) matByName.mat_tower_stone.color.set(p.stone);
        if (matByName.mat_tower_turf) matByName.mat_tower_turf.color.set(p.turf);
        if (matByName.mat_tower_glow) {
            matByName.mat_tower_glow.color.set(g);
            setDayEmissive(matByName.mat_tower_glow, g, 0.26);
            setNightEmissive(matByName.mat_tower_glow, g, 1.65);
        }
    });

    // 1. Stepped Diorama Plinth & Turf Ground
    const plinth = markNamedPart(makeMesh('watchtower_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 2, 2.4), matStone));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const turfPad = makeMesh('watchtower_turf_pad', makeRoundedBox(L.turfW, L.turfH, L.turfD, 0.04 * S, 2, 2.45), matTurf);
    turfPad.position.set(0, L.plinthH + L.turfH * 0.5 - 0.02 * S, 0);
    animGroup.add(turfPad);

    const footingGeo = makeSmoothBlob(0.28 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.15, seed: 11 });
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const footStone = makeMesh(`leg_footing_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footingGeo, matStone);
            footStone.position.set(sx * L.legBotHalf, L.turfTopY + 0.06 * S, sz * L.legBotHalf);
            animGroup.add(footStone);
        }
    }
    footingGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.22 * S, { wSeg: 8, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.12, seed: 23 });
    for (const [ti, tx, tz] of [
        [1, -1.86 * S, 1.72 * S],
        [2, 1.82 * S, -1.74 * S],
        [3, -1.78 * S, -1.82 * S]
    ]) {
        const tuft = makeMesh(`plinth_grass_tuft_${ti}`, tuftGeo, matTurf);
        tuft.position.set(tx, L.turfTopY + 0.08 * S, tz);
        animGroup.add(tuft);
    }
    tuftGeo.dispose();

    // 2. Fortified Wooden Palisade Perimeter & Front Gate
    const rLog = 0.115 * S;
    const logGeo = makeLatheProfile([
        [0, 0],
        [rLog * 1.04, 0],
        [rLog, L.palisadeH * 0.78],
        [rLog * 0.42, L.palisadeH * 0.93],
        [0, L.palisadeH]
    ], 10);
    const palisadeGroup = markNamedPart(makeMesh('palisade_base_curb', makeRoundedBox(L.palisadeHalfW * 2.08, 0.14 * S, L.palisadeHalfD * 2.08, 0.04 * S, 2, 2.5), matStone));
    palisadeGroup.position.set(0, L.turfTopY + 0.05 * S, 0);
    animGroup.add(palisadeGroup);

    const logCountSide = 11;
    let stakeIdx = 0;
    for (let side = 0; side < 4; side++) {
        for (let i = 0; i < logCountSide; i++) {
            const u = -1 + (2 * i) / (logCountSide - 1);
            if (side === 0 && Math.abs(u) < 0.34) continue;
            if ((side === 2 || side === 3) && (i === 0 || i === logCountSide - 1)) continue;
            const px = side < 2 ? u * L.palisadeHalfW : (side === 2 ? L.palisadeHalfW : -L.palisadeHalfW);
            const pz = side >= 2 ? u * L.palisadeHalfD : (side === 0 ? L.palisadeHalfD : -L.palisadeHalfD);
            stakeIdx++;
            const stake = makeMesh(`palisade_stake_${stakeIdx}`, logGeo, (stakeIdx % 3 === 0) ? matTimberDark : matTimber);
            const hJitter = 0.94 + rand() * 0.12;
            stake.scale.set(1, hJitter, 1);
            stake.position.set(px, L.turfTopY - 0.03 * S, pz);
            stake.rotation.set((rand() - 0.5) * 0.05, rand() * Math.PI * 2, (rand() - 0.5) * 0.05);
            animGroup.add(stake);
        }
    }
    logGeo.dispose();

    const stringerY1 = L.turfTopY + 0.44 * S;
    const stringerY2 = L.turfTopY + 1.02 * S;
    const strapFullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palisadeHalfW * 2.12, 0.11 * S, 0.10 * S, 0.02 * S, 1, 2.5));
    const strapHalfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palisadeHalfW * 0.68, 0.11 * S, 0.10 * S, 0.02 * S, 1, 2.5));
    for (const [si, sy] of [stringerY1, stringerY2].entries()) {
        const backRail = makeMesh(`palisade_rail_b_${si + 1}`, strapFullGeo, matTimberDark);
        backRail.position.set(0, sy, -(L.palisadeHalfD + 0.08 * S));
        animGroup.add(backRail);

        for (const sx of [-1, 1]) {
            const sideRail = makeMesh(`palisade_rail_${sx > 0 ? 'l' : 'r'}_${si + 1}`, strapFullGeo, matTimberDark);
            sideRail.rotation.y = Math.PI * 0.5;
            sideRail.position.set(sx * (L.palisadeHalfW + 0.08 * S), sy, 0);
            animGroup.add(sideRail);

            const frontSeg = makeMesh(`palisade_rail_f_${sx > 0 ? 'l' : 'r'}_${si + 1}`, strapHalfGeo, matTimberDark);
            frontSeg.position.set(sx * (L.palisadeHalfW * 0.68), sy, L.palisadeHalfD + 0.08 * S);
            animGroup.add(frontSeg);
        }
    }
    strapFullGeo.dispose();
    strapHalfGeo.dispose();

    const gateFrame = markNamedPart(makeMesh('palisade_front_gate', makeRecessedPanel(1.02 * S, 1.46 * S, 0.24 * S, 0.12 * S, 0.14 * S, 0.02 * S), matTimberDark));
    gateFrame.position.set(0, L.turfTopY + 0.72 * S, L.palisadeHalfD + 0.02 * S);
    animGroup.add(gateFrame);

    const gateLintel = makeMesh('palisade_gate_lintel', bakeConvexEdgeHighlight(makeRoundedBox(1.36 * S, 0.18 * S, 0.30 * S, 0.03 * S, 2, 2.5)), matTimber);
    gateLintel.position.set(0, L.turfTopY + 1.50 * S, L.palisadeHalfD + 0.03 * S);
    animGroup.add(gateLintel);

    for (const sy of [0.46 * S, 0.96 * S]) {
        const ironStrap = makeMesh(`gate_iron_strap_${sy > 0.7 * S ? 'top' : 'bot'}`, makeRoundedBox(0.76 * S, 0.07 * S, 0.05 * S, 0.01 * S, 1, 2.6), matIron);
        ironStrap.position.set(0, L.turfTopY + sy, L.palisadeHalfD + 0.03 * S);
        animGroup.add(ironStrap);
    }

    // 3. Four Batter-Angled Timber Tower Legs & Cross-Bracing
    const rLegBot = 0.145 * S;
    const rLegTop = 0.118 * S;
    const legCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.10 * S, 0.30 * S, 0.025 * S, 1, 2.5));
    const midY = L.turfTopY + (L.deckY - L.turfTopY) * 0.56;
    const legHalfAtMid = L.legBotHalf + (L.legTopHalf - L.legBotHalf) * 0.56;

    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const pBot = [sx * L.legBotHalf, L.turfTopY + 0.02 * S, sz * L.legBotHalf];
            const pTop = [sx * L.legTopHalf, L.deckY, sz * L.legTopHalf];
            const leg = markNamedPart(makeStrutBetween(
                `tower_leg_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                pBot, pTop, [rLegBot, rLegTop], matTimber,
                { parent: animGroup, embed: 0.08 * S, radialSeg: 10 }
            ));
            if (leg) {
                const collar = makeMesh(`leg_iron_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, legCollarGeo, matIron);
                collar.position.set(sx * legHalfAtMid, midY, sz * legHalfAtMid);
                animGroup.add(collar);
            }
        }
    }
    legCollarGeo.dispose();

    const rBrace = 0.062 * S;
    const braceLowY = L.turfTopY + 1.18 * S;
    const braceHighY = L.deckY - 0.24 * S;
    const lowFrac = (braceLowY - L.turfTopY) / (L.deckY - L.turfTopY);
    const highFrac = (braceHighY - L.turfTopY) / (L.deckY - L.turfTopY);
    const hLow = L.legBotHalf + (L.legTopHalf - L.legBotHalf) * lowFrac;
    const hHigh = L.legBotHalf + (L.legTopHalf - L.legBotHalf) * highFrac;

    for (const sz of [-1, 1]) {
        const tag = sz > 0 ? 'f' : 'b';
        makeStrutBetween(`tie_beam_${tag}`, [-legHalfAtMid, midY, sz * legHalfAtMid], [legHalfAtMid, midY, sz * legHalfAtMid], 0.078 * S, matTimberDark, { parent: animGroup, embed: 0.05 * S });
        makeStrutBetween(`xbrace_${tag}_a`, [-hLow, braceLowY, sz * (hLow - 0.015 * S)], [hHigh, braceHighY, sz * (hHigh - 0.015 * S)], rBrace, matTimberDark, { parent: animGroup, embed: 0.05 * S });
        makeStrutBetween(`xbrace_${tag}_b`, [hLow, braceLowY, sz * (hLow + 0.025 * S)], [-hHigh, braceHighY, sz * (hHigh + 0.025 * S)], rBrace, matTimberDark, { parent: animGroup, embed: 0.05 * S });
    }
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        makeStrutBetween(`tie_beam_${tag}`, [sx * legHalfAtMid, midY, -legHalfAtMid], [sx * legHalfAtMid, midY, legHalfAtMid], 0.078 * S, matTimberDark, { parent: animGroup, embed: 0.05 * S });
        makeStrutBetween(`xbrace_${tag}_a`, [sx * (hLow - 0.015 * S), braceLowY, -hLow], [sx * (hHigh - 0.015 * S), braceHighY, hHigh], rBrace, matTimberDark, { parent: animGroup, embed: 0.05 * S });
        makeStrutBetween(`xbrace_${tag}_b`, [sx * (hLow + 0.025 * S), braceLowY, hLow], [sx * (hHigh + 0.025 * S), braceHighY, -hHigh], rBrace, matTimberDark, { parent: animGroup, embed: 0.05 * S });
    }

    // 4. Overhanging Watch Platform Deck & Knee Braces
    const joistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW + 0.14 * S, 0.16 * S, 0.16 * S, 0.03 * S, 1, 2.5));
    for (const sz of [-1, 1]) {
        const joist = makeMesh(`deck_joist_${sz > 0 ? 'f' : 'b'}`, joistGeo, matTimberDark);
        joist.position.set(0, L.deckY - 0.12 * S, sz * L.legTopHalf);
        animGroup.add(joist);
    }
    joistGeo.dispose();

    const deckMesh = markNamedPart(makeMesh('watchtower_deck', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.04 * S, 2, 2.45)), matTimber));
    deckMesh.position.set(0, L.deckY + L.deckH * 0.5 - 0.04 * S, 0);
    animGroup.add(deckMesh);

    const kneeDropY = L.deckY - 0.62 * S;
    const kneeFrac = (kneeDropY - L.turfTopY) / (L.deckY - L.turfTopY);
    const kneeLegH = L.legBotHalf + (L.legTopHalf - L.legBotHalf) * kneeFrac;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(
                `deck_knee_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
                [sx * kneeLegH, kneeDropY, sz * kneeLegH],
                [sx * (L.deckW * 0.44), L.deckY - 0.04 * S, sz * (L.deckD * 0.44)],
                0.055 * S, matTimberDark, { parent: animGroup, embed: 0.05 * S }
            );
        }
    }

    // 5. Slanted Wooden Access Ladder (Front-Right, Clamped Inside Plinth)
    const ladX = 0.86 * S;
    const ladBotZ = 1.76 * S;
    const ladTopZ = L.deckD * 0.5 + 0.06 * S;
    const ladHalfW = 0.23 * S;
    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [ladX + sgn * ladHalfW, L.turfTopY, ladBotZ],
            [ladX + sgn * ladHalfW, L.deckY + 0.12 * S, ladTopZ],
            0.042 * S, matTimberDark, { parent: animGroup, embed: 0.04 * S }
        );
    }
    const rungCount = 7;
    for (let r = 0; r < rungCount; r++) {
        const t = (r + 0.6) / (rungCount + 0.2);
        const ry = L.turfTopY + t * (L.deckY + 0.12 * S - L.turfTopY);
        const rz = ladBotZ + t * (ladTopZ - ladBotZ);
        makeStrutBetween(
            `ladder_rung_${r + 1}`,
            [ladX - ladHalfW, ry, rz],
            [ladX + ladHalfW, ry, rz],
            0.028 * S, matTimber, { parent: animGroup, embed: 0.025 * S }
        );
    }

    // 6. Crenelated Timber Parapet & Corner Newels
    const deckTopY = L.deckY + L.deckH - 0.04 * S;
    const parapetOffset = L.deckW * 0.5 - L.parapetThick * 0.5 - 0.03 * S;
    const parapetSpan = L.deckW - 0.34 * S;
    const parapetWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(parapetSpan, L.parapetH, L.parapetThick, 0.03 * S, 2, 2.5));
    const parapetCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(parapetSpan + 0.10 * S, 0.11 * S, L.parapetThick + 0.09 * S, 0.025 * S, 1, 2.5));

    const frontWall = markNamedPart(makeMesh('parapet_wall_f', parapetWallGeo, matTimber));
    frontWall.position.set(0, deckTopY + L.parapetH * 0.5 - 0.02 * S, parapetOffset);
    const frontCap = makeMesh('parapet_cap_f', parapetCapGeo, matTimberDark);
    frontCap.position.set(0, deckTopY + L.parapetH + 0.02 * S, parapetOffset);
    animGroup.add(frontWall, frontCap);

    const backWall = makeMesh('parapet_wall_b', parapetWallGeo, matTimber);
    backWall.position.set(0, deckTopY + L.parapetH * 0.5 - 0.02 * S, -parapetOffset);
    const backCap = makeMesh('parapet_cap_b', parapetCapGeo, matTimberDark);
    backCap.position.set(0, deckTopY + L.parapetH + 0.02 * S, -parapetOffset);
    animGroup.add(backWall, backCap);

    for (const sx of [-1, 1]) {
        const sw = makeMesh(`parapet_wall_${sx > 0 ? 'l' : 'r'}`, parapetWallGeo, matTimber);
        sw.rotation.y = Math.PI * 0.5;
        sw.position.set(sx * parapetOffset, deckTopY + L.parapetH * 0.5 - 0.02 * S, 0);
        const sc = makeMesh(`parapet_cap_${sx > 0 ? 'l' : 'r'}`, parapetCapGeo, matTimberDark);
        sc.rotation.y = Math.PI * 0.5;
        sc.position.set(sx * parapetOffset, deckTopY + L.parapetH + 0.02 * S, 0);
        animGroup.add(sw, sc);
    }
    parapetWallGeo.dispose();
    parapetCapGeo.dispose();

    // Heraldic Wooden Shield Mounted on Front Parapet (512px Civilization Motif)
    const shieldBody = markNamedPart(makeMesh('parapet_heraldic_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.62 * S, 0.72 * S, 0.09 * S, 0.04 * S, 2, 2.4, 0.86)), matTimberDark));
    shieldBody.position.set(-0.34 * S, deckTopY + L.parapetH * 0.50, parapetOffset + L.parapetThick * 0.5 + 0.03 * S);
    animGroup.add(shieldBody);

    const heraldryMat = makeCanvasDecal('mat_watchtower_heraldry', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', { bgColor: pal.timberDark, primaryColor: '#E6B84C', accentColor: pal.cloth });
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.16 });
    mountSurfaceDecal('watchtower_shield_crest', shieldBody, heraldryMat, [0.48 * S, 0.54 * S], { face: '+z', surfaceOffset: 0.008 * S, parent: animGroup });

    // Top-Down / Back-3/4 Platform Props (Supply Crate & Oak Barrel)
    const crate = makeMesh('platform_supply_crate', bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.46 * S, 0.54 * S, 0.03 * S, 1, 2.5)), matTimberDark);
    crate.position.set(-0.76 * S, deckTopY + 0.21 * S, -0.72 * S);
    crate.rotation.y = 0.22;
    animGroup.add(crate);

    const rBarrel = 0.22 * S;
    const barrelGeo = makeLatheProfile([
        [0, 0],
        [rBarrel * 0.84, 0],
        [rBarrel, 0.24 * S],
        [rBarrel * 0.98, 0.38 * S],
        [rBarrel * 0.84, 0.56 * S],
        [0, 0.56 * S]
    ], 12);
    const barrel = makeMesh('platform_water_barrel', barrelGeo, matTimber);
    barrel.position.set(-0.24 * S, deckTopY - 0.01 * S, -0.80 * S);
    animGroup.add(barrel);
    barrelGeo.dispose();

    // 7. Structure Knob: Flared Shingle Roof vs Open Battlement
    let roofTopY = deckTopY + L.parapetH + 0.32 * S;
    if (L.hasRoof) {
        const roofPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.parapetH + L.roofPostH + 0.14 * S, 0.18 * S, 0.03 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const post = makeMesh(`roof_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, roofPostGeo, matTimberDark);
                post.position.set(sx * parapetOffset, deckTopY + (L.parapetH + L.roofPostH) * 0.5, sz * parapetOffset);
                animGroup.add(post);
            }
        }
        roofPostGeo.dispose();

        const roofMesh = markNamedPart(makeMesh('watchtower_flared_roof', makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }), matRoof));
        roofMesh.position.set(0, L.roofBaseY, 0);
        animGroup.add(roofMesh);

        const gHalfD = parapetOffset;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(parapetOffset, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
        for (const sx of [-1, 1]) {
            const gable = makeMesh(`watchtower_gable_${sx > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
            gable.position.set(sx * (parapetOffset - 0.02 * S), L.roofBaseY, 0);
            animGroup.add(gable);
        }
        gableGeo.dispose();

        const ridgeBeam = makeMesh('watchtower_ridge_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.18 * S, 0.18 * S, 0.20 * S, 0.03 * S, 2, 2.5)), matTimberDark);
        ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.04 * S, 0);
        animGroup.add(ridgeBeam);

        const finialGeo = makeLatheProfile([[0, 0], [0.07 * S, 0], [0.09 * S, 0.12 * S], [0.03 * S, 0.26 * S], [0, 0.34 * S]], 10);
        for (const sx of [-1, 1]) {
            const fin = makeMesh(`roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
            fin.position.set(sx * (L.roofW * 0.48), L.roofBaseY + L.pitchH + 0.10 * S, 0);
            animGroup.add(fin);
        }
        finialGeo.dispose();
        roofTopY = L.roofBaseY + L.pitchH + 0.24 * S;
    } else {
        const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, L.parapetH + 0.34 * S, 0.22 * S, 0.03 * S, 1, 2.5));
        const merlonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.30 * S, L.parapetThick + 0.04 * S, 0.025 * S, 1, 2.5));
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const cp = makeMesh(`battlement_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matTimberDark);
                cp.position.set(sx * parapetOffset, deckTopY + (L.parapetH + 0.34 * S) * 0.5 - 0.02 * S, sz * parapetOffset);
                animGroup.add(cp);
            }
        }
        for (const side of [0, 1, 2, 3]) {
            for (const off of [-0.56 * S, 0.56 * S]) {
                const m = makeMesh(`battlement_merlon_${side}_${off > 0 ? 'a' : 'b'}`, merlonGeo, matTimber);
                if (side < 2) {
                    m.position.set(off, deckTopY + L.parapetH + 0.18 * S, (side === 0 ? 1 : -1) * parapetOffset);
                } else {
                    m.rotation.y = Math.PI * 0.5;
                    m.position.set((side === 2 ? 1 : -1) * parapetOffset, deckTopY + L.parapetH + 0.18 * S, off);
                }
                animGroup.add(m);
            }
        }
        cornerPostGeo.dispose();
        merlonGeo.dispose();
        roofTopY = deckTopY + 0.04 * S;
    }

    // 8. Hero Asymmetric Accents: Skinned War Banner, Signal Brazier & Gate Lantern
    const brazierX = parapetOffset - 0.26 * S;
    const brazierZ = parapetOffset - 0.26 * S;
    const brazierBowlY = deckTopY + L.parapetH + 0.22 * S;

    if (L.hasBannerAndBrazier) {
        // Asymmetric Left-Side War Banner with Skinned Cloth Chain
        const poleY = deckTopY + L.parapetH - 0.12 * S;
        const poleStartX = -(parapetOffset - 0.04 * S);
        const poleEndX = -(parapetOffset + 0.96 * S);
        makeStrutBetween('banner_outrigger_pole', [poleStartX, poleY, 0.34 * S], [poleEndX, poleY + 0.12 * S, 0.34 * S], 0.032 * S, matIron, { parent: animGroup, embed: 0.04 * S });
        const poleTip = makeMesh('banner_pole_finial', makeSmoothBlob(0.065 * S, { wSeg: 8, hSeg: 8, amp: 0.04 }), matBrass);
        poleTip.position.set(poleEndX - 0.03 * S, poleY + 0.12 * S, 0.34 * S);
        animGroup.add(poleTip);

        const bannerGeo = makeSubdividedSheet(0.64 * S, 1.38 * S, 0.028 * S, {
            segX: 6, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 0.72,
            curveZ: 0.08 * S, pleatAmp: 0.025 * S, pleatCount: 2, centered: false
        });
        const flagRig = bindAutoSkinByAxis('watchtower_war_banner', bannerGeo, matCloth, {
            boneCount: 3, bonePrefix: 'flag', axis: 'y', invert: true, pinRoot: true, parent: animGroup
        });
        flagRig.group.position.set(-(parapetOffset + 0.52 * S), poleY + 0.05 * S, 0.34 * S);

        // Elevated Corner Signal Brazier (Front-Right, Clamped Inside Deck)
        const rBrazier = 0.26 * S;
        const bowlGeo = makeLatheProfile([
            [0, 0],
            [rBrazier * 0.48, 0.02 * S],
            [rBrazier * 0.94, 0.14 * S],
            [rBrazier, 0.24 * S],
            [rBrazier * 0.84, 0.24 * S],
            [rBrazier * 0.42, 0.08 * S],
            [0, 0.08 * S]
        ], 12);
        const brazierBowl = markNamedPart(makeMesh('signal_brazier_bowl', bowlGeo, matIron));
        brazierBowl.position.set(brazierX, brazierBowlY, brazierZ);
        animGroup.add(brazierBowl);
        bowlGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const ang = (k / 3) * Math.PI * 2 + 0.4;
            makeStrutBetween(
                `brazier_leg_${k + 1}`,
                [brazierX + Math.cos(ang) * 0.18 * S, deckTopY + 0.02 * S, brazierZ + Math.sin(ang) * 0.18 * S],
                [brazierX + Math.cos(ang) * 0.11 * S, brazierBowlY + 0.06 * S, brazierZ + Math.sin(ang) * 0.11 * S],
                0.026 * S, matIron, { parent: animGroup, embed: 0.03 * S }
            );
        }

        const emberCore = markNamedPart(makeMesh('signal_brazier_embers', makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 37 }), matGlow, false));
        emberCore.position.set(brazierX, brazierBowlY + 0.20 * S, brazierZ);
        animGroup.add(emberCore);

        // Front Gate Hanging Lantern Bridged by Solid Iron Arm & Chain
        const lantX = -0.68 * S;
        const lantArmY = L.turfTopY + 1.56 * S;
        const lantZ = L.palisadeHalfD + 0.36 * S;
        makeStrutBetween('gate_lantern_arm', [lantX, lantArmY, L.palisadeHalfD], [lantX, lantArmY, lantZ + 0.06 * S], 0.024 * S, matIron, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('gate_lantern_chain', [lantX, lantArmY, lantZ], [lantX, lantArmY - 0.18 * S, lantZ], 0.012 * S, matIron, { parent: animGroup, embed: 0.02 * S });

        const lantCap = makeMesh('gate_lantern_cap', makeLatheProfile([[0, 0], [0.13 * S, 0], [0.06 * S, 0.09 * S], [0, 0.12 * S]], 8), matBrass);
        lantCap.position.set(lantX, lantArmY - 0.26 * S, lantZ);
        const lantCore = makeMesh('gate_lantern_core', makeRoundedBox(0.15 * S, 0.22 * S, 0.15 * S, 0.025 * S, 1, 2.5), matGlow, false);
        lantCore.position.set(lantX, lantArmY - 0.37 * S, lantZ);
        const lantBase = makeMesh('gate_lantern_base', makeRoundedBox(0.19 * S, 0.05 * S, 0.19 * S, 0.015 * S, 1, 2.5), matIron);
        lantBase.position.set(lantX, lantArmY - 0.49 * S, lantZ);
        animGroup.add(lantCap, lantCore, lantBase);
    }

    // 9. Standard Building & Fortification Sockets (4 Total)
    addSocket('front_entry', animGroup, [0, L.turfTopY, L.palisadeHalfD + 0.36 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, roofTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('mount_point_1', animGroup, [0, deckTopY + L.parapetH + 0.08 * S, parapetOffset], [0, 0, 0], { accepts: ['prop_small', 'vfx_muzzle'] });
    addSocket('vfx_emitter', animGroup, [brazierX, brazierBowlY + 0.28 * S, brazierZ], [0, 0, 0], { accepts: ['vfx_status'] });

    // 10. Low-Poly Analytical Colliders
    addAutoCollider([plinth, turfPad, palisadeGroup, gateFrame], { name: 'col_watchtower_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([deckMesh, frontWall, backWall], { name: 'col_watchtower_platform', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}