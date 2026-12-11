// Asset: stilted_floating_market_teak_temple | Pack: southeast_asia | OpenPoly3D V1.0 Recipe
// Stilted Southeast Asian floating-market teak temple on a canal plinth with sweeping tiered roofs and side market jetty.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'stilted_floating_market_teak_temple',
    name: 'Stilted Floating-Market Teak Temple',
    pack: 'southeast_asia',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['building', 'temple', 'southeast_asia', 'teak', 'stilted', 'floating_market', 'shrine', 'vinyl_chibi'],
    region: ['southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_teak', options: ['golden_teak', 'saffron_lotus', 'jade_canal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        footprintWidth: { type: 'number', group: 'proportion', default: 4.6, min: 4.0, max: 5.2, step: 0.3 },
        roofStyle: { type: 'select', group: 'structure', default: 'double_tiered', options: ['double_tiered', 'single_gable'] },
        hasMarketJetty: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Teak Canal Temple',
            values: { colorway: 'golden_teak', accentColor: '', footprintWidth: 4.6, roofStyle: 'double_tiered', hasMarketJetty: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact River Shrine',
            values: { colorway: 'golden_teak', accentColor: '', footprintWidth: 4.0, roofStyle: 'single_gable', hasMarketJetty: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Saffron Wat',
            values: { colorway: 'saffron_lotus', accentColor: '', footprintWidth: 5.2, roofStyle: 'double_tiered', hasMarketJetty: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Lantern Lit Canal Night',
            values: { colorway: 'jade_canal', accentColor: '#FF9E2C', footprintWidth: 4.9, roofStyle: 'double_tiered', hasMarketJetty: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Single-Gable Market Shrine',
            values: { colorway: 'saffron_lotus', accentColor: '#FF9E2C', footprintWidth: 4.3, roofStyle: 'single_gable', hasMarketJetty: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['canal_longtail_offering_boat', 'gilded_naga_bridge_span', 'floating_market_fruit_stall', 'teak_spirit_house_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFlaredRoof, evalFlaredRoofY,
        makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_teak', 'saffron_lotus', 'jade_canal'], 'golden_teak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const footprintWidth = clamp(options.footprintWidth, 4.0, 5.2, 4.6);
    const roofStyle = pick(options.roofStyle, ['double_tiered', 'single_gable'], 'double_tiered');
    const hasMarketJetty = options.hasMarketJetty !== undefined ? Boolean(options.hasMarketJetty) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, footprintWidth, roofStyle, hasMarketJetty, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        golden_teak: {
            teak: '#965F34', teakDark: '#5D371B', stone: '#767E86', roof: '#A63A2B',
            cloth: '#E59A2B', gold: '#DDA948', water: '#2A8A94', glow: '#FF9E2C'
        },
        saffron_lotus: {
            teak: '#8B512B', teakDark: '#522C16', stone: '#7C7A74', roof: '#C46A22',
            cloth: '#B83344', gold: '#E8B84E', water: '#2E7E8B', glow: '#FFB83E'
        },
        jade_canal: {
            teak: '#7E5231', teakDark: '#4B2F1B', stone: '#6A7678', roof: '#276B58',
            cloth: '#D97B29', gold: '#D9AA4C', water: '#227A76', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_teak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const wallW = footprintWidth * S;
    const wallD = 3.35 * S;
    const deckW = wallW + 0.96 * S;
    const deckD = wallD + 1.12 * S;
    const jettyExtraW = hasMarketJetty ? 1.55 * S : 0;
    const plinthW = deckW + 0.85 * S + jettyExtraW;
    const plinthD = deckD + 1.15 * S;
    const plinthH = 0.28 * S;
    const stiltH = 1.05 * S;
    const deckH = 0.18 * S;
    const deckBaseY = plinthH + stiltH;
    const deckTopY = deckBaseY + deckH;
    const wallH = 2.15 * S;
    const wallBaseY = deckTopY - 0.02 * S;
    const roofW = wallW + 1.18 * S;
    const roofD = wallD + 1.24 * S;
    const pitchH = 1.62 * S;
    const roofThick = 0.14 * S;
    const roofSag = Math.max(0.13, roleProfile.roofSag || 0.14) * S;
    const roofBaseY = wallBaseY + wallH - 0.06 * S;
    const isDoubleTier = roofStyle === 'double_tiered';
    const upperDrumH = 0.56 * S;
    const upperRoofW = roofW * 0.66;
    const upperRoofD = roofD * 0.64;
    const upperPitchH = 1.18 * S;
    const upperBaseY = roofBaseY + pitchH * 0.58 + upperDrumH;
    const spireH = 1.15 * S;
    const roofPeakY = isDoubleTier ? upperBaseY + upperPitchH + spireH : roofBaseY + pitchH + 0.16 * S;

    const L = strictLayout({
        S, wallW, wallD, deckW, deckD, jettyExtraW,
        plinthW, plinthD, plinthH, stiltH, deckH, deckBaseY, deckTopY,
        wallH, wallBaseY, roofW, roofD, pitchH, roofThick, roofSag, roofBaseY,
        upperDrumH, upperRoofW, upperRoofD, upperPitchH, upperBaseY, spireH, roofPeakY,
        templeShiftX: hasMarketJetty ? 0.52 * S : 0,
        jettyCenterX: hasMarketJetty ? (0.52 * S - deckW * 0.5 - 0.82 * S) : 0,
        wallTaper: 0.92
    });

    const matTeak = makeMat('mat_temple_teak', 'wood_natural', { color: pal.teak, roughness: 0.72, metalness: 0.03 });
    const matTeakDark = makeMat('mat_temple_teak_dark', 'wood_natural', { color: pal.teakDark, roughness: 0.76, metalness: 0.03 });
    const matStone = makeMat('mat_temple_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matRoof = makeMat('mat_temple_roof', 'primary_surface', { color: pal.roof, roughness: 0.48, metalness: 0.08, microKind: 'roof_tiles' });
    const matGold = makeMat('mat_temple_gold', 'metal_hardware', { color: pal.gold, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matCloth = makeMat('mat_temple_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matWater = makeMat('mat_canal_water', 'glass_clear', { color: pal.water, roughness: 0.12, metalness: 0.16 });
    const matFoliage = makeMat('mat_lotus_leaf', 'primary_surface', { color: '#4E9E49', roughness: 0.68, metalness: 0.02 });
    const matBasket = makeMat('mat_market_basket', 'secondary_trim', { color: '#C69154', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket' });
    const matFruit = makeMat('mat_market_fruit', 'secondary_trim', { color: '#F0B63A', roughness: 0.44, metalness: 0.03 });
    const matGlow = makeMat('mat_temple_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.52 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.52, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_teak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_temple_teak) matByName.mat_temple_teak.color.set(p.teak);
        if (matByName.mat_temple_teak_dark) matByName.mat_temple_teak_dark.color.set(p.teakDark);
        if (matByName.mat_temple_stone) matByName.mat_temple_stone.color.set(p.stone);
        if (matByName.mat_temple_roof) matByName.mat_temple_roof.color.set(p.roof);
        if (matByName.mat_temple_gold) matByName.mat_temple_gold.color.set(p.gold);
        if (matByName.mat_temple_cloth) matByName.mat_temple_cloth.color.set(p.cloth);
        if (matByName.mat_canal_water) matByName.mat_canal_water.color.set(p.water);
        if (matByName.mat_temple_glow) {
            matByName.mat_temple_glow.color.set(g);
            setDayEmissive(matByName.mat_temple_glow, g, 0.22);
            setNightEmissive(matByName.mat_temple_glow, g, 1.52);
        }
    });

    // ---- 1. Canal Embankment Plinth & Water Basin ----
    const plinth = markNamedPart(makeMesh(
        'canal_stone_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.09 * S, 2, 2.4),
        matStone
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const waterMesh = markNamedPart(makeMesh(
        'canal_water_basin',
        makeRoundedBox(L.plinthW - 0.34 * S, 0.08 * S, L.plinthD - 0.34 * S, 0.03 * S, 2, 2.5),
        matWater
    ));
    waterMesh.position.set(0, L.plinthH + 0.025 * S, 0);
    animGroup.add(waterMesh);

    const waterTopY = L.plinthH + 0.065 * S;

    const landingPad = makeMesh(
        'canal_stair_landing',
        makeRoundedBox(1.56 * S, 0.14 * S, 0.62 * S, 0.04 * S, 2, 2.4),
        matStone
    );
    landingPad.position.set(L.templeShiftX, L.plinthH + 0.05 * S, L.plinthD * 0.5 - 0.42 * S);
    animGroup.add(landingPad);

    // Lotus lily pads & smooth canal stones
    const padGeo = makeLatheProfile([
        [0, 0], [0.24 * S, 0.01 * S], [0.26 * S, 0.03 * S], [0.18 * S, 0.04 * S], [0, 0.025 * S]
    ], 12);
    const padSpots = [
        [L.templeShiftX + L.deckW * 0.36, L.deckD * 0.42],
        [L.templeShiftX + L.deckW * 0.44, -L.deckD * 0.28],
        [L.templeShiftX - L.deckW * 0.32, -L.deckD * 0.44],
        [L.plinthW * 0.38, L.plinthD * 0.34]
    ];
    for (const [idx, [px, pz]] of padSpots.entries()) {
        const clampedX = clamp(px, -L.plinthW * 0.5 + 0.48 * S, L.plinthW * 0.5 - 0.48 * S, 0);
        const clampedZ = clamp(pz, -L.plinthD * 0.5 + 0.48 * S, L.plinthD * 0.5 - 0.48 * S, 0);
        const pad = makeMesh(`canal_lotus_pad_${idx + 1}`, padGeo, matFoliage);
        pad.position.set(clampedX, waterTopY - 0.008 * S, clampedZ);
        pad.scale.setScalar(0.85 + (idx % 3) * 0.16);
        animGroup.add(pad);
    }
    padGeo.dispose();

    const riverRockGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.62, scaleZ: 1.05 });
    for (const [ri, rx, rz] of [
        [1, L.plinthW * 0.5 - 0.54 * S, -L.plinthD * 0.5 + 0.56 * S],
        [2, -L.plinthW * 0.5 + 0.58 * S, -L.plinthD * 0.5 + 0.54 * S]
    ]) {
        const rock = makeMesh(`canal_river_rock_${ri}`, riverRockGeo, matStone);
        rock.position.set(rx, waterTopY + 0.04 * S, rz);
        animGroup.add(rock);
    }
    riverRockGeo.dispose();

    // ---- 2. Teak Stilts, Stone Footings & Cross-Bracing ----
    const rStilt = 0.115 * S;
    const stiltGeo = makeLatheProfile([
        [0, 0], [rStilt * 1.15, 0], [rStilt * 1.08, 0.16 * S],
        [rStilt, L.stiltH + 0.12 * S], [0, L.stiltH + 0.12 * S]
    ], 10);
    const footingGeo = makeLatheProfile([
        [0, 0], [rStilt * 1.65, 0], [rStilt * 1.55, 0.14 * S],
        [rStilt * 1.22, 0.24 * S], [0, 0.24 * S]
    ], 10);

    const stiltXs = [-0.44, -0.16, 0.16, 0.44].map((f) => L.templeShiftX + f * L.deckW);
    const stiltZs = [-0.42, 0.42].map((f) => f * L.deckD);
    let stiltIdx = 0;
    for (const sx of stiltXs) {
        for (const sz of stiltZs) {
            stiltIdx += 1;
            const stilt = makeMesh(`teak_stilt_${stiltIdx}`, stiltGeo, matTeakDark);
            stilt.position.set(sx, L.plinthH - 0.02 * S, sz);
            const foot = makeMesh(`stilt_footing_${stiltIdx}`, footingGeo, matStone);
            foot.position.set(sx, L.plinthH - 0.01 * S, sz);
            animGroup.add(stilt, foot);
        }
    }
    stiltGeo.dispose();
    footingGeo.dispose();

    // Diagonal cross-braces between outer stilts (staggered in Z to prevent coplanar Z-fighting)
    const braceBotY = L.plinthH + 0.24 * S;
    const braceTopY = L.deckBaseY + 0.02 * S;
    for (const [bi, xA, xB, zVal] of [
        [1, stiltXs[0], stiltXs[1], stiltZs[1]],
        [2, stiltXs[2], stiltXs[3], stiltZs[1]],
        [3, stiltXs[0], stiltXs[1], stiltZs[0]],
        [4, stiltXs[2], stiltXs[3], stiltZs[0]]
    ]) {
        makeStrutBetween(`stilt_brace_${bi}a`, [xA, braceBotY, zVal], [xB, braceTopY, zVal], 0.042 * S, matTeak, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`stilt_brace_${bi}b`, [xB, braceBotY, zVal - 0.025 * S], [xA, braceTopY, zVal - 0.025 * S], 0.040 * S, matTeak, { parent: animGroup, embed: 0.04 * S });
    }
    for (const [si, sx] of [[1, stiltXs[0]], [2, stiltXs[3]]]) {
        makeStrutBetween(`stilt_side_tie_${si}`, [sx, braceBotY + 0.32 * S, stiltZs[0]], [sx, braceBotY + 0.32 * S, stiltZs[1]], 0.046 * S, matTeak, { parent: animGroup, embed: 0.04 * S });
    }

    // ---- 3. Elevated Teak Veranda Deck, Balustrades & Front Staircase ----
    const deckMesh = markNamedPart(makeMesh(
        'temple_veranda_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.045 * S, 2, 2.45)),
        matTeak
    ));
    deckMesh.position.set(L.templeShiftX, L.deckBaseY + L.deckH * 0.5, 0);
    animGroup.add(deckMesh);

    const railH = 0.56 * S;
    const newelGeo = makeRoundedBox(0.11 * S, railH + 0.08 * S, 0.11 * S, 0.02 * S, 1, 2.5);
    const balusterGeo = makeRoundedBox(0.055 * S, railH - 0.06 * S, 0.055 * S, 0.012 * S, 1, 2.5);
    const frontGapHalf = 0.68 * S;
    const deckLeftX = L.templeShiftX + L.deckW * 0.5 - 0.10 * S;
    const deckRightX = L.templeShiftX - L.deckW * 0.5 + 0.10 * S;
    const deckFrontZ = L.deckD * 0.5 - 0.10 * S;
    const deckBackZ = -L.deckD * 0.5 + 0.10 * S;

    const railRuns = [
        ['front_l', L.templeShiftX + frontGapHalf, deckFrontZ, deckLeftX, deckFrontZ],
        ['front_r', deckRightX, deckFrontZ, L.templeShiftX - frontGapHalf, deckFrontZ],
        ['back', deckRightX, deckBackZ, deckLeftX, deckBackZ],
        ['side_l', deckLeftX, deckBackZ, deckLeftX, deckFrontZ],
        ['side_r', deckRightX, deckBackZ, deckRightX, hasMarketJetty ? -0.15 * S : deckFrontZ]
    ];
    for (const [tag, x0, z0, x1, z1] of railRuns) {
        const spanLen = Math.hypot(x1 - x0, z1 - z0);
        if (spanLen < 0.25 * S) continue;
        makeStrutBetween(`rail_top_${tag}`, [x0, L.deckTopY + railH, z0], [x1, L.deckTopY + railH, z1], 0.036 * S, matTeakDark, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween(`rail_low_${tag}`, [x0, L.deckTopY + 0.14 * S, z0], [x1, L.deckTopY + 0.14 * S, z1], 0.028 * S, matTeak, { parent: animGroup, embed: 0.03 * S });
        const count = Math.max(2, Math.round(spanLen / (0.48 * S)));
        for (let k = 1; k < count; k++) {
            const t = k / count;
            const bx = x0 + (x1 - x0) * t;
            const bz = z0 + (z1 - z0) * t;
            const bal = makeMesh(`baluster_${tag}_${k}`, balusterGeo, matTeak);
            bal.position.set(bx, L.deckTopY + railH * 0.5, bz);
            animGroup.add(bal);
        }
    }
    const newelCoords = [
        [deckLeftX, deckFrontZ], [deckRightX, deckFrontZ],
        [deckLeftX, deckBackZ], [deckRightX, deckBackZ],
        [L.templeShiftX + frontGapHalf, deckFrontZ], [L.templeShiftX - frontGapHalf, deckFrontZ]
    ];
    for (const [ni, [nx, nz]] of newelCoords.entries()) {
        const nw = makeMesh(`veranda_newel_${ni + 1}`, newelGeo, matTeakDark);
        nw.position.set(nx, L.deckTopY + (railH + 0.08 * S) * 0.5 - 0.02 * S, nz);
        animGroup.add(nw);
    }
    newelGeo.dispose();
    balusterGeo.dispose();

    // Front 4-step canal staircase descending onto stone landing
    const stairStartZ = L.deckD * 0.5 - 0.04 * S;
    const stairEndZ = L.plinthD * 0.5 - 0.36 * S;
    const stairTopY = L.deckTopY - 0.06 * S;
    const stairBotY = L.plinthH + 0.12 * S;
    const stepCount = 4;
    const stepGeo = makeRoundedBox(1.24 * S, 0.10 * S, 0.26 * S, 0.022 * S, 1, 2.5);
    for (let k = 0; k < stepCount; k++) {
        const u = (k + 0.5) / stepCount;
        const sy = stairTopY + (stairBotY - stairTopY) * u;
        const sz = stairStartZ + (stairEndZ - stairStartZ) * u;
        const step = makeMesh(`temple_stair_step_${k + 1}`, stepGeo, matTeak);
        step.position.set(L.templeShiftX, sy, sz);
        animGroup.add(step);
    }
    stepGeo.dispose();

    const finialGeo = makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.11 * S, 0.08 * S], [0.065 * S, 0.18 * S],
        [0.085 * S, 0.25 * S], [0.025 * S, 0.38 * S], [0, 0.42 * S]
    ], 10);
    for (const sgn of [-1, 1]) {
        const sx = L.templeShiftX + sgn * 0.66 * S;
        makeStrutBetween(`stair_stringer_${sgn > 0 ? 'l' : 'r'}`, [sx, stairTopY, stairStartZ], [sx, stairBotY - 0.02 * S, stairEndZ], 0.065 * S, matTeakDark, { parent: animGroup, embed: 0.04 * S });
        makeStrutBetween(`stair_handrail_${sgn > 0 ? 'l' : 'r'}`, [sx, L.deckTopY + railH, deckFrontZ], [sx, stairBotY + 0.36 * S, stairEndZ], 0.044 * S, matGold, { parent: animGroup, embed: 0.03 * S });
        const postBot = makeMesh(`stair_foot_post_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.14 * S, 0.42 * S, 0.14 * S, 0.025 * S, 1, 2.5), matTeakDark);
        postBot.position.set(sx, stairBotY + 0.16 * S, stairEndZ);
        const fin = makeMesh(`stair_naga_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matGold);
        fin.position.set(sx, stairBotY + 0.35 * S, stairEndZ);
        animGroup.add(postBot, fin);
    }
    finialGeo.dispose();

    // ---- 4. Main Teak Sanctuary Hall, Portal, Windows & Rear Spirit Niche ----
    const wallMesh = markNamedPart(makeMesh(
        'temple_sanctuary_walls',
        makeRoundedBox(L.wallW, L.wallH, L.wallD, 0.07 * S, 2, 2.45, L.wallTaper),
        matTeak
    ));
    wallMesh.position.set(L.templeShiftX, L.wallBaseY + L.wallH * 0.5, 0);
    animGroup.add(wallMesh);

    const dadoMesh = makeMesh(
        'temple_teak_dado',
        makeRoundedBox(L.wallW + 0.09 * S, 0.46 * S, L.wallD + 0.09 * S, 0.045 * S, 2, 2.5),
        matTeakDark
    );
    dadoMesh.position.set(L.templeShiftX, L.wallBaseY + 0.23 * S, 0);
    animGroup.add(dadoMesh);

    const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, L.wallH + 0.04 * S, 0.20 * S, 0.03 * S, 1, 2.55));
    const capGeo = makeRoundedBox(0.26 * S, 0.12 * S, 0.26 * S, 0.025 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const px = L.templeShiftX + sx * (L.wallW * 0.47);
            const pz = sz * (L.wallD * 0.47);
            const pil = makeMesh(`temple_pilaster_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matTeakDark);
            pil.position.set(px, L.wallBaseY + L.wallH * 0.5, pz);
            const cap = makeMesh(`temple_pilaster_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, capGeo, matGold);
            cap.position.set(px, L.wallBaseY + L.wallH - 0.08 * S, pz);
            animGroup.add(pil, cap);
        }
    }
    pilasterGeo.dispose();
    capGeo.dispose();

    // Recessed Front Sanctuary Portal (proud of tapered wall)
    const portalW = 1.24 * S;
    const portalH = 1.66 * S;
    const portalD = 0.28 * S;
    const portalFrame = markNamedPart(makeMesh(
        'temple_front_portal',
        makeRecessedPanel(portalW, portalH, portalD, 0.11 * S, 0.18 * S, 0.022 * S),
        matTeakDark
    ));
    portalFrame.position.set(L.templeShiftX, L.wallBaseY + portalH * 0.5, L.wallD * 0.5 + 0.05 * S);
    animGroup.add(portalFrame);

    const doorPanelGeo = makeRoundedBox(0.46 * S, 1.28 * S, 0.06 * S, 0.015 * S, 1, 2.5);
    const knockerGeo = makeLatheProfile([[0, 0], [0.055 * S, 0.01 * S], [0.055 * S, 0.04 * S], [0, 0.05 * S]], 10);
    for (const sgn of [-1, 1]) {
        const dp = makeMesh(`sanctuary_door_${sgn > 0 ? 'l' : 'r'}`, doorPanelGeo, matTeak);
        dp.position.set(L.templeShiftX + sgn * 0.25 * S, L.wallBaseY + 0.68 * S, L.wallD * 0.5 + 0.02 * S);
        const kn = makeMesh(`door_knocker_${sgn > 0 ? 'l' : 'r'}`, knockerGeo, matGold);
        kn.position.set(L.templeShiftX + sgn * 0.09 * S, L.wallBaseY + 0.72 * S, L.wallD * 0.5 + 0.05 * S);
        kn.rotation.x = Math.PI * 0.5;
        animGroup.add(dp, kn);
    }
    doorPanelGeo.dispose();
    knockerGeo.dispose();

    const portalTransom = makeMesh('portal_glow_transom', makeRoundedBox(0.92 * S, 0.22 * S, 0.05 * S, 0.012 * S, 1, 2.6), matGlow, false);
    portalTransom.position.set(L.templeShiftX, L.wallBaseY + 1.44 * S, L.wallD * 0.5 + 0.025 * S);
    const portalLintel = makeMesh('portal_gilded_lintel', bakeConvexEdgeHighlight(makeRoundedBox(1.56 * S, 0.18 * S, 0.34 * S, 0.03 * S, 2, 2.45)), matGold);
    portalLintel.position.set(L.templeShiftX, L.wallBaseY + portalH + 0.06 * S, L.wallD * 0.5 + 0.08 * S);
    animGroup.add(portalTransom, portalLintel);

    // Side & Front Flanking Shuttered Windows (aligned to tapered wall slope)
    const winFrameGeo = makeRecessedPanel(0.76 * S, 0.84 * S, 0.18 * S, 0.075 * S, 0.10 * S, 0.015 * S);
    const winGlassGeo = makeRoundedBox(0.56 * S, 0.64 * S, 0.04 * S, 0.01 * S, 1, 2.6);
    const winSillGeo = makeRoundedBox(0.90 * S, 0.09 * S, 0.24 * S, 0.02 * S, 1, 2.5);
    const winY = L.wallBaseY + 1.24 * S;
    const taperWin = 1 - (1 - L.wallTaper) * ((winY - L.wallBaseY) / L.wallH);
    const slopeZ = Math.atan2(L.wallD * 0.5 * (1 - L.wallTaper), L.wallH);
    const slopeX = Math.atan2(L.wallW * 0.5 * (1 - L.wallTaper), L.wallH);
    const winPlacements = [
        [1, L.templeShiftX + L.wallW * 0.30, L.wallD * 0.5 * taperWin + 0.025 * S, 0, -slopeZ],
        [2, L.templeShiftX - L.wallW * 0.30, L.wallD * 0.5 * taperWin + 0.025 * S, 0, -slopeZ],
        [3, L.templeShiftX + L.wallW * 0.5 * taperWin + 0.025 * S, 0, Math.PI * 0.5, -slopeX],
        [4, L.templeShiftX - L.wallW * 0.5 * taperWin + 0.025 * S, 0, -Math.PI * 0.5, -slopeX]
    ];
    for (const [wi, wx, wz, ry, tilt] of winPlacements) {
        const wf = makeMesh(`temple_win_frame_${wi}`, winFrameGeo, matTeakDark);
        wf.position.set(wx, winY, wz);
        wf.rotation.set(0, ry, 0);
        wf.rotateX(tilt);
        const wg = makeMesh(`temple_win_glass_${wi}`, winGlassGeo, matGlow, false);
        wg.position.set(wx + Math.sin(ry) * 0.02 * S, winY, wz + Math.cos(ry) * 0.02 * S);
        wg.rotation.set(0, ry, 0);
        wg.rotateX(tilt);
        const ws = makeMesh(`temple_win_sill_${wi}`, winSillGeo, matGold);
        ws.position.set(wx + Math.sin(ry) * 0.04 * S, winY - 0.42 * S, wz + Math.cos(ry) * 0.04 * S);
        ws.rotation.y = ry;
        animGroup.add(wf, wg, ws);
    }
    winFrameGeo.dispose();
    winGlassGeo.dispose();
    winSillGeo.dispose();

    // Rear (-Z) Back-3/4 Polish: Recessed Incense Altar Niche + Hanging Temple Bell
    const rearNiche = markNamedPart(makeMesh(
        'rear_incense_niche',
        makeRecessedPanel(1.12 * S, 1.04 * S, 0.24 * S, 0.09 * S, 0.14 * S, 0.018 * S),
        matTeakDark
    ));
    rearNiche.position.set(L.templeShiftX, L.wallBaseY + 1.08 * S, -(L.wallD * 0.5 * taperWin + 0.04 * S));
    rearNiche.rotation.y = Math.PI;
    const rearGlow = makeMesh('rear_niche_glow', makeRoundedBox(0.86 * S, 0.78 * S, 0.04 * S, 0.01 * S, 1, 2.6), matGlow, false);
    rearGlow.position.set(L.templeShiftX, L.wallBaseY + 1.08 * S, -(L.wallD * 0.5 * taperWin + 0.05 * S));
    const rearPedestal = makeMesh('rear_incense_pedestal', makeRoundedBox(0.92 * S, 0.48 * S, 0.36 * S, 0.04 * S, 2, 2.4), matStone);
    rearPedestal.position.set(L.templeShiftX, L.wallBaseY + 0.24 * S, -(L.wallD * 0.5 + 0.20 * S));
    const incenseBowl = makeMesh('rear_incense_bowl', makeLatheProfile([
        [0, 0], [0.14 * S, 0], [0.18 * S, 0.10 * S], [0.16 * S, 0.18 * S], [0, 0.16 * S]
    ], 12), matGold);
    incenseBowl.position.set(L.templeShiftX, L.wallBaseY + 0.47 * S, -(L.wallD * 0.5 + 0.20 * S));
    animGroup.add(rearNiche, rearGlow, rearPedestal, incenseBowl);

    const bellX = L.templeShiftX + L.wallW * 0.34;
    const bellZ = -(L.wallD * 0.5 + 0.24 * S);
    makeStrutBetween('rear_bell_bracket', [bellX, L.wallBaseY + 1.92 * S, -L.wallD * 0.46], [bellX, L.wallBaseY + 1.92 * S, bellZ - 0.08 * S], 0.032 * S, matTeakDark, { parent: animGroup, embed: 0.03 * S });
    makeStrutBetween('rear_bell_chain', [bellX, L.wallBaseY + 1.92 * S, bellZ], [bellX, L.wallBaseY + 1.66 * S, bellZ], 0.014 * S, matGold, { parent: animGroup, embed: 0.02 * S });
    const templeBell = makeMesh('rear_temple_bell', makeLatheProfile([
        [0, 0], [0.15 * S, 0], [0.13 * S, 0.10 * S], [0.10 * S, 0.24 * S], [0.05 * S, 0.30 * S], [0, 0.32 * S]
    ], 12), matGold);
    templeBell.position.set(bellX, L.wallBaseY + 1.36 * S, bellZ);
    animGroup.add(templeBell);

    // ---- 5. Sweeping Flared Roof, Gables, Chofa Finials & Optional Double Tier ----
    const roofColliderNodes = [];
    const lowerRoof = markNamedPart(makeMesh(
        'temple_lower_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    lowerRoof.position.set(L.templeShiftX, L.roofBaseY, 0);
    animGroup.add(lowerRoof);
    roofColliderNodes.push(lowerRoof);

    const lowerRidge = makeMesh(
        'temple_lower_ridge',
        bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.16 * S, 0.20 * S, 0.22 * S, 0.04 * S, 2, 2.5)),
        matGold
    );
    lowerRidge.position.set(L.templeShiftX, L.roofBaseY + L.pitchH + 0.06 * S, 0);
    animGroup.add(lowerRidge);

    // Exact gable walls matching evalFlaredRoofY(..., 'x') + 0.03*S embed
    const gHalfD = L.wallD * 0.45;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.wallW * 0.45, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.18 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    const gableMeshes = [];
    for (const sgn of [-1, 1]) {
        const gm = makeMesh(`temple_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTeakDark);
        gm.position.set(L.templeShiftX + sgn * (L.wallW * 0.43), L.roofBaseY, 0);
        animGroup.add(gm);
        gableMeshes.push([sgn, gm]);
    }
    gableGeo.dispose();

    // Sweeping gilded Chofa horn finials on lower roof ridge ends
    for (const sgn of [-1, 1]) {
        const baseX = L.templeShiftX + sgn * (L.roofW * 0.5 + 0.02 * S);
        const baseY = L.roofBaseY + L.pitchH + 0.04 * S;
        const chofaPts = [
            [baseX - sgn * 0.06 * S, baseY - 0.02 * S, 0],
            [baseX + sgn * 0.14 * S, baseY + 0.18 * S, 0],
            [baseX + sgn * 0.24 * S, baseY + 0.44 * S, 0],
            [baseX + sgn * 0.18 * S, baseY + 0.66 * S, 0]
        ];
        const chofa = makeMesh(
            `chofa_finial_lower_${sgn > 0 ? 'l' : 'r'}`,
            makeTaperedTube(chofaPts, [0.09 * S, 0.068 * S, 0.042 * S, 0.015 * S], 12, 8),
            matGold
        );
        animGroup.add(chofa);
    }

    // Angled teak eave brackets (Kantuay) on front and back
    for (const sz of [-1, 1]) {
        for (const fx of [-0.36, 0, 0.36]) {
            const bx = L.templeShiftX + fx * L.wallW;
            makeStrutBetween(
                `eave_bracket_${sz > 0 ? 'f' : 'b'}_${Math.round((fx + 0.5) * 10)}`,
                [bx, L.wallBaseY + L.wallH - 0.48 * S, sz * (L.wallD * 0.46)],
                [bx, L.roofBaseY + 0.04 * S, sz * (L.roofD * 0.45)],
                0.042 * S, matGold, { parent: animGroup, embed: 0.03 * S }
            );
        }
    }

    // 512px Civilization Motif Decals (front lintel crest + circular gable medallions)
    const motifMat = makeCanvasDecal('mat_temple_motif_crest', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
            bgColor: pal.teakDark, primaryColor: pal.gold, accentColor: pal.roof
        });
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24, clipCircle: true });

    mountSurfaceDecal('temple_lintel_medallion', portalLintel, motifMat, [0.34 * S, 0.34 * S], {
        face: '+z', shape: 'circle', offsetUV: [0, 0], surfaceOffset: 0.008 * S, parent: animGroup
    });
    for (const [sgn, gm] of gableMeshes) {
        mountSurfaceDecal(`temple_gable_medallion_${sgn > 0 ? 'l' : 'r'}`, gm, motifMat, [0.64 * S, 0.64 * S], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', offsetUV: [0, 0.06 * S], surfaceOffset: 0.012 * S, parent: animGroup
        });
    }

    // Structure Knob #1: Upper Clerestory & Second Sweeping Roof Tier + Golden Chedi Spire
    if (isDoubleTier) {
        const drumW = L.wallW * 0.60;
        const drumD = L.wallD * 0.56;
        const drumY = L.upperBaseY - L.upperDrumH * 0.5 + 0.04 * S;
        const drumMesh = markNamedPart(makeMesh(
            'temple_upper_clerestory',
            makeRoundedBox(drumW, L.upperDrumH + 0.24 * S, drumD, 0.05 * S, 2, 2.5, 0.94),
            matTeakDark
        ));
        drumMesh.position.set(L.templeShiftX, drumY - 0.10 * S, 0);
        animGroup.add(drumMesh);

        const slitFront = makeMesh('clerestory_glow_z', makeRoundedBox(drumW * 0.68, 0.18 * S, drumD + 0.04 * S, 0.015 * S, 1, 2.6), matGlow, false);
        slitFront.position.set(L.templeShiftX, drumY + 0.04 * S, 0);
        const slitSide = makeMesh('clerestory_glow_x', makeRoundedBox(drumW + 0.04 * S, 0.18 * S, drumD * 0.64, 0.015 * S, 1, 2.6), matGlow, false);
        slitSide.position.set(L.templeShiftX, drumY + 0.04 * S, 0);
        animGroup.add(slitFront, slitSide);

        const upperRoof = markNamedPart(makeMesh(
            'temple_upper_flared_roof',
            makeFlaredRoof(L.upperRoofW, L.upperPitchH, L.upperRoofD, L.roofThick * 0.85, L.roofSag * 0.85, { ridgeAxis: 'x' }),
            matRoof
        ));
        upperRoof.position.set(L.templeShiftX, L.upperBaseY, 0);
        animGroup.add(upperRoof);
        roofColliderNodes.push(upperRoof);

        const upperRidge = makeMesh(
            'temple_upper_ridge',
            bakeConvexEdgeHighlight(makeRoundedBox(L.upperRoofW + 0.14 * S, 0.17 * S, 0.19 * S, 0.035 * S, 2, 2.5)),
            matGold
        );
        upperRidge.position.set(L.templeShiftX, L.upperBaseY + L.upperPitchH + 0.05 * S, 0);
        animGroup.add(upperRidge);

        const ugHalfD = drumD * 0.46;
        const ugPts = [[-ugHalfD, -0.02 * S]];
        for (let k = 0; k <= 6; k++) {
            const gz = -ugHalfD + (k / 6) * ugHalfD * 2;
            const gy = evalFlaredRoofY(drumW * 0.45, gz, L.upperRoofW, L.upperPitchH, L.upperRoofD, L.roofSag * 0.85, 'x') + 0.03 * S;
            ugPts.push([gz, gy]);
        }
        ugPts.push([ugHalfD, -0.02 * S]);
        const ugGeo = makeBeveledExtrude(ugPts, 0.14 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.018 * S });
        for (const sgn of [-1, 1]) {
            const ug = makeMesh(`temple_upper_gable_${sgn > 0 ? 'l' : 'r'}`, ugGeo, matTeakDark);
            ug.position.set(L.templeShiftX + sgn * (drumW * 0.44), L.upperBaseY, 0);
            animGroup.add(ug);
        }
        ugGeo.dispose();

        for (const sgn of [-1, 1]) {
            const bx = L.templeShiftX + sgn * (L.upperRoofW * 0.5 + 0.01 * S);
            const by = L.upperBaseY + L.upperPitchH + 0.04 * S;
            const chofaU = makeMesh(
                `chofa_finial_upper_${sgn > 0 ? 'l' : 'r'}`,
                makeTaperedTube([
                    [bx - sgn * 0.05 * S, by - 0.02 * S, 0],
                    [bx + sgn * 0.11 * S, by + 0.15 * S, 0],
                    [bx + sgn * 0.18 * S, by + 0.36 * S, 0],
                    [bx + sgn * 0.13 * S, by + 0.54 * S, 0]
                ], [0.075 * S, 0.055 * S, 0.034 * S, 0.012 * S], 10, 8),
                matGold
            );
            animGroup.add(chofaU);
        }

        const spireMesh = markNamedPart(makeMesh(
            'temple_gilded_spire',
            makeLatheProfile([
                [0, 0], [0.24 * S, 0], [0.22 * S, 0.12 * S], [0.16 * S, 0.24 * S],
                [0.20 * S, 0.32 * S], [0.13 * S, 0.48 * S], [0.15 * S, 0.56 * S],
                [0.09 * S, 0.74 * S], [0.05 * S, 0.94 * S], [0.02 * S, L.spireH - 0.04 * S], [0, L.spireH]
            ], 14),
            matGold
        ));
        spireMesh.position.set(L.templeShiftX, L.upperBaseY + L.upperPitchH + 0.04 * S, 0);
        animGroup.add(spireMesh);
    }

    // ---- 6. Structure Knob #2: Hero Asymmetric Floating-Market Side Jetty ----
    if (hasMarketJetty) {
        const jW = 1.48 * S;
        const jD = 2.38 * S;
        const jH = 0.14 * S;
        const jBaseY = L.plinthH + 0.56 * S;
        const jTopY = jBaseY + jH;
        const jX = L.jettyCenterX;
        const jZ = 0.55 * S;

        const jettyDeck = markNamedPart(makeMesh(
            'market_jetty_deck',
            makeRoundedBox(jW, jH, jD, 0.035 * S, 2, 2.45),
            matTeak
        ));
        jettyDeck.position.set(jX, jBaseY + jH * 0.5, jZ);
        animGroup.add(jettyDeck);

        const jStiltGeo = makeLatheProfile([
            [0, 0], [0.085 * S, 0], [0.075 * S, jBaseY - L.plinthH + 0.08 * S], [0, jBaseY - L.plinthH + 0.08 * S]
        ], 8);
        for (const [ji, dx, dz] of [
            [1, -0.56 * S, -0.92 * S], [2, 0.56 * S, -0.92 * S],
            [3, -0.56 * S, 0.92 * S], [4, 0.56 * S, 0.92 * S]
        ]) {
            const js = makeMesh(`jetty_piling_${ji}`, jStiltGeo, matTeakDark);
            js.position.set(jX + dx, L.plinthH - 0.01 * S, jZ + dz);
            animGroup.add(js);
        }
        jStiltGeo.dispose();

        // Connecting side steps from main veranda down to market jetty
        const sideStepGeo = makeRoundedBox(0.32 * S, 0.09 * S, 0.88 * S, 0.02 * S, 1, 2.5);
        for (let k = 0; k < 2; k++) {
            const st = makeMesh(`jetty_bridge_step_${k + 1}`, sideStepGeo, matTeakDark);
            st.position.set(jX + jW * 0.5 - 0.06 * S - k * 0.24 * S, L.deckTopY - (k + 1) * 0.19 * S, jZ + 0.15 * S);
            animGroup.add(st);
        }
        sideStepGeo.dispose();

        // Striped Floating-Market Canopy Awning
        const poleH = 1.62 * S;
        const poleGeo = makeLatheProfile([[0, 0], [0.05 * S, 0], [0.044 * S, poleH], [0, poleH]], 8);
        const p1X = jX - jW * 0.40;
        const p1Z = jZ - 0.78 * S;
        const p2Z = jZ + 0.78 * S;
        for (const [pi, pz] of [[1, p1Z], [2, p2Z]]) {
            const pole = makeMesh(`market_awning_pole_${pi}`, poleGeo, matTeakDark);
            pole.position.set(p1X, jTopY - 0.02 * S, pz);
            animGroup.add(pole);
            makeStrutBetween(`market_awning_tie_${pi}`, [p1X, jTopY + poleH - 0.12 * S, pz], [L.templeShiftX - L.deckW * 0.46, L.deckTopY + 1.38 * S, pz], 0.036 * S, matTeakDark, { parent: animGroup, embed: 0.04 * S });
        }
        poleGeo.dispose();

        const awning = markNamedPart(makeMesh(
            'market_cloth_awning',
            makeRoundedBox(jW + 0.36 * S, 0.10 * S, 1.88 * S, 0.035 * S, 2, 2.4),
            matCloth
        ));
        awning.position.set(jX + 0.08 * S, jTopY + poleH + 0.02 * S, jZ);
        awning.rotation.z = 0.22;
        animGroup.add(awning);

        // Woven Offering Baskets, Mangoes & Terracotta Jar
        const basketGeo = makeLatheProfile([
            [0, 0], [0.20 * S, 0], [0.27 * S, 0.16 * S], [0.25 * S, 0.26 * S], [0, 0.22 * S]
        ], 12);
        const fruitGeo = makeSmoothBlob(0.16 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.75, scaleZ: 1.1 });
        for (const [bi, bx, bz] of [[1, jX - 0.24 * S, jZ - 0.32 * S], [2, jX - 0.26 * S, jZ + 0.28 * S]]) {
            const bk = makeMesh(`market_offering_basket_${bi}`, basketGeo, matBasket);
            bk.position.set(bx, jTopY - 0.01 * S, bz);
            const fr = makeMesh(`market_mango_pile_${bi}`, fruitGeo, matFruit);
            fr.position.set(bx, jTopY + 0.22 * S, bz);
            animGroup.add(bk, fr);
        }
        basketGeo.dispose();
        fruitGeo.dispose();

        const jarMesh = makeMesh('market_spice_jar', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.21 * S, 0.18 * S], [0.16 * S, 0.36 * S],
            [0.10 * S, 0.44 * S], [0.13 * S, 0.48 * S], [0, 0.46 * S]
        ], 12), matRoof);
        jarMesh.position.set(jX + 0.22 * S, jTopY - 0.01 * S, jZ - 0.68 * S);
        animGroup.add(jarMesh);

        // Mooring Bollard & Hanging Floating-Market Lotus Lantern
        const bollard = makeMesh('jetty_mooring_bollard', makeLatheProfile([
            [0, 0], [0.10 * S, 0], [0.08 * S, 0.24 * S], [0.11 * S, 0.30 * S], [0.09 * S, 0.36 * S], [0, 0.38 * S]
        ], 10), matTeakDark);
        bollard.position.set(jX - 0.44 * S, jTopY - 0.01 * S, jZ + 0.98 * S);
        animGroup.add(bollard);

        const lantX = p1X - 0.16 * S;
        const lantZ = p2Z + 0.24 * S;
        makeStrutBetween('lantern_hook_arm', [p1X, jTopY + poleH - 0.14 * S, p2Z], [lantX, jTopY + poleH - 0.04 * S, lantZ], 0.028 * S, matGold, { parent: animGroup, embed: 0.03 * S });
        makeStrutBetween('lantern_hang_chain', [lantX, jTopY + poleH - 0.04 * S, lantZ], [lantX, jTopY + poleH - 0.26 * S, lantZ], 0.012 * S, matGold, { parent: animGroup, embed: 0.02 * S });
        const lanternCore = markNamedPart(makeMesh('market_hanging_lantern', makeLatheProfile([
            [0, 0], [0.11 * S, 0.04 * S], [0.17 * S, 0.16 * S], [0.15 * S, 0.28 * S], [0.09 * S, 0.35 * S], [0, 0.36 * S]
        ], 12), matGlow, false));
        lanternCore.position.set(lantX, jTopY + poleH - 0.60 * S, lantZ);
        const lanternCap = makeMesh('market_lantern_cap', makeLatheProfile([
            [0, 0], [0.14 * S, 0], [0.08 * S, 0.06 * S], [0, 0.08 * S]
        ], 10), matGold);
        lanternCap.position.set(lantX, jTopY + poleH - 0.26 * S, lantZ);
        animGroup.add(lanternCore, lanternCap);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('front_entry', animGroup, [L.templeShiftX, L.plinthH + 0.12 * S, L.plinthD * 0.5 - 0.18 * S], [0, 0, 0], {
        accepts: ['character_npc', 'prop_small']
    });
    addSocket('roof_mount', animGroup, [L.templeShiftX, L.roofPeakY + 0.04 * S, 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });
    addSocket('wall_mount', animGroup, [L.templeShiftX + L.wallW * 0.48, L.wallBaseY + 1.48 * S, L.wallD * 0.5 + 0.08 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addAutoCollider(plinth, { name: 'col_canal_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider([deckMesh, wallMesh], { name: 'col_temple_hall', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(roofColliderNodes, { name: 'col_temple_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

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