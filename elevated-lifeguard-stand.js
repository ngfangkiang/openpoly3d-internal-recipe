// Asset: elevated_lifeguard_stand | Pack: tropical_island | OpenPoly3D V1.0 Recipe
// Coastal vinyl-chibi elevated lifeguard watchtower on splayed stilts with ladder, chair, flared canopy, skinned wind flag, rescue gear, and night beacon.
// Rig: static_diorama + optional skinned warning flag (flag_pivot -> flag_1..3_bone) | Pivot: bottom-center | Align: bottom-only

export const meta = {
    id: 'elevated_lifeguard_stand',
    name: 'Elevated Lifeguard Stand',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_beacon', 'equippable_sockets', 'coastal_watchtower'],
    sceneTags: ['lifeguard', 'beach', 'tropical', 'watchtower', 'coastal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'baywatch_red', options: ['baywatch_red', 'lagoon_teal', 'sunset_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        towerHeight: { type: 'number', group: 'proportion', default: 2.1, min: 1.6, max: 2.6, step: 0.25 },
        hasSunCanopy: { type: 'boolean', group: 'structure', default: true },
        hasRescueGear: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Baywatch Red Tower',
            values: { colorway: 'baywatch_red', accentColor: '', towerHeight: 2.1, hasSunCanopy: true, hasRescueGear: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Beach Chair Stand',
            values: { colorway: 'lagoon_teal', accentColor: '', towerHeight: 1.6, hasSunCanopy: false, hasRescueGear: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'High Surf Watchtower',
            values: { colorway: 'sunset_gold', accentColor: '', towerHeight: 2.6, hasSunCanopy: true, hasRescueGear: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Beacon Watch',
            values: { colorway: 'baywatch_red', accentColor: '#FF9E2C', towerHeight: 1.85, hasSunCanopy: true, hasRescueGear: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Open-Air Surf Post',
            values: { colorway: 'lagoon_teal', accentColor: '#00E5FF', towerHeight: 2.35, hasSunCanopy: false, hasRescueGear: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['tropical_beach_umbrella', 'wooden_surfboard_rack', 'coastal_wooden_pier', 'beach_rescue_boat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeFlaredRoof, evalFlaredRoofY,
        makeLatheProfile, makeLoftSurface, makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        makeBonePivot, bindAutoSkinByAxis, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['baywatch_red', 'lagoon_teal', 'sunset_gold'], 'baywatch_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const towerHeight = clamp(options.towerHeight, 1.6, 2.6, 2.1);
    const hasSunCanopy = options.hasSunCanopy !== undefined ? Boolean(options.hasSunCanopy) : true;
    const hasRescueGear = options.hasRescueGear !== undefined ? Boolean(options.hasRescueGear) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, towerHeight, hasSunCanopy, hasRescueGear, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        baywatch_red: {
            primary: '#F4EFE6', trim: '#C93B4B', wood: '#9C6B3F', roof: '#C93B4B',
            flag: '#FF5A36', board: '#FFD166', glow: '#FF9E2C'
        },
        lagoon_teal: {
            primary: '#F2F5F2', trim: '#1F8A9C', wood: '#946841', roof: '#247D8E',
            flag: '#F4A236', board: '#FF7B54', glow: '#00E5FF'
        },
        sunset_gold: {
            primary: '#FFF6E5', trim: '#D97B29', wood: '#8B5A32', roof: '#C85A32',
            flag: '#E63946', board: '#4ECDC4', glow: '#FFBE42'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.baywatch_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const deckW = 2.05 * S;
    const deckD = 2.05 * S;
    const plinthH = 0.24 * S;
    const deckY = plinthH + towerHeight * S;
    const canopyH = 1.98 * S;
    const roofBaseY = deckY + canopyH;

    const L = strictLayout({
        S,
        hasSunCanopy,
        hasRescueGear,
        plinthW: 3.15 * S,
        plinthH,
        plinthD: 3.35 * S,
        deckW,
        deckD,
        deckHalfW: deckW * 0.5,
        deckHalfD: deckD * 0.5,
        deckThick: 0.11 * S,
        deckY,
        stiltTopX: deckW * 0.44,
        stiltTopZ: deckD * 0.44,
        stiltBotX: deckW * 0.56,
        stiltBotZ: deckD * 0.54,
        rStilt: 0.072 * S,
        rBrace: 0.036 * S,
        railH: 0.92 * S,
        canopyH,
        roofBaseY,
        roofW: deckW + 0.72 * S,
        roofD: deckD + 0.76 * S,
        pitchH: 0.72 * S,
        roofThick: 0.13 * S,
        roofSag: Math.max(0.05, roleProfile.roofSag || 0.07) * S,
        ladderW: 0.62 * S,
        ladderBotZ: deckD * 0.5 + 0.88 * S,
        chairZ: -0.14 * S,
        seatH: 0.58 * S
    });

    const matSand = makeMat('mat_lg_sand', 'stone_mineral', { color: '#E2C285', roughness: 0.90, metalness: 0.02, weathering: 'subtle' });
    const matConcrete = makeMat('mat_lg_concrete', 'stone_mineral', { color: '#868F9A', roughness: 0.88, metalness: 0.02 });
    const matWood = makeMat('mat_lg_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle' });
    const matPrimary = makeMat('mat_lg_paint', 'primary_surface', { color: pal.primary, roughness: 0.48, metalness: 0.04 });
    const matTrim = makeMat('mat_lg_trim', 'secondary_trim', { color: pal.trim, roughness: 0.42, metalness: 0.06 });
    const matRoof = makeMat('mat_lg_roof', 'primary_surface', { color: pal.roof, roughness: 0.54, metalness: 0.05, microKind: 'roof_tiles' });
    const matFlag = makeMat('mat_lg_flag', 'cloth_accent', { color: pal.flag, roughness: 0.70, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matBoard = makeMat('mat_lg_board', 'secondary_trim', { color: pal.board, roughness: 0.22, metalness: 0.08 });
    const matBrass = makeMat('mat_lg_brass', 'metal_hardware', { color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matIron = makeMat('mat_lg_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
    const matGlass = makeMat('mat_lg_glass', 'glass_clear', { color: '#8FD3F4', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.46, depthWrite: false });
    const matGlow = makeMat('mat_lg_beacon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const grassTex = makeFoliageAlphaTexture('grass_tuft', { size: 256, baseColor: '#3B8C5A', tipColor: '#76C15B' });
    const matGrass = makeMat('mat_lg_grass', 'primary_surface', {
        color: '#FFFFFF', map: grassTex, alphaTest: 0.35, roughness: 0.82, metalness: 0.02,
        side: THREE.DoubleSide, aoBottom: 0.48
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.baywatch_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lg_paint) matByName.mat_lg_paint.color.set(p.primary);
        if (matByName.mat_lg_trim) matByName.mat_lg_trim.color.set(p.trim);
        if (matByName.mat_lg_wood) matByName.mat_lg_wood.color.set(p.wood);
        if (matByName.mat_lg_roof) matByName.mat_lg_roof.color.set(p.roof);
        if (matByName.mat_lg_flag) matByName.mat_lg_flag.color.set(p.flag);
        if (matByName.mat_lg_board) matByName.mat_lg_board.color.set(p.board);
        if (matByName.mat_lg_beacon_glow) {
            matByName.mat_lg_beacon_glow.color.set(g);
            setDayEmissive(matByName.mat_lg_beacon_glow, g, 0.22);
            setNightEmissive(matByName.mat_lg_beacon_glow, g, 1.55);
        }
    });

    // 1. Miniature Sand Beach Plinth
    const plinth = markNamedPart(makeMesh(
        'sand_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.11 * S, 2, 2.35, 0.92),
        matSand
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0.14 * S);
    animGroup.add(plinth);

    // 2. Concrete Footings, 4 Splayed Timber Stilts, Perimeter Stringers & X-Bracing
    const footingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.16 * S, 0.28 * S, 0.04 * S, 2, 2.45, 0.88));
    const stiltCorners = [
        ['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]
    ];
    for (const [tag, sx, sz] of stiltCorners) {
        const bx = sx * L.stiltBotX;
        const bz = sz * L.stiltBotZ;
        const tx = sx * L.stiltTopX;
        const tz = sz * L.stiltTopZ;

        const footing = makeMesh(`stilt_footing_${tag}`, footingGeo, matConcrete);
        footing.position.set(bx, L.plinthH + 0.05 * S, bz);
        animGroup.add(footing);

        const stilt = markNamedPart(makeStrutBetween(
            `stilt_leg_${tag}`,
            [bx, L.plinthH + 0.06 * S, bz],
            [tx, L.deckY - L.deckThick * 0.4, tz],
            [L.rStilt * 1.06, L.rStilt],
            matWood,
            { parent: animGroup, embed: 0.04 * S, radialSeg: 8 }
        ));
        void stilt;
    }
    footingGeo.dispose();

    const evalStilt = (sx, sz, frac) => [
        sx * (L.stiltBotX + (L.stiltTopX - L.stiltBotX) * frac),
        L.plinthH + 0.06 * S + (L.deckY - L.deckThick * 0.4 - (L.plinthH + 0.06 * S)) * frac,
        sz * (L.stiltBotZ + (L.stiltTopZ - L.stiltBotZ) * frac)
    ];

    const braceLow = 0.20;
    const braceHigh = 0.86;
    // Side & Rear X-braces (offset crossing diagonals by 0.026*S along outward normal to avoid coplanar overlap)
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        const pBL = evalStilt(sx, -1, braceLow);
        const pFL = evalStilt(sx, 1, braceLow);
        const pBH = evalStilt(sx, -1, braceHigh);
        const pFH = evalStilt(sx, 1, braceHigh);
        makeStrutBetween(`side_girder_${sideTag}`, pBL, pFL, L.rBrace * 1.15, matPrimary, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        makeStrutBetween(`side_xbrace_a_${sideTag}`, [pBL[0] + sx * 0.014 * S, pBL[1], pBL[2]], [pFH[0] + sx * 0.014 * S, pFH[1], pFH[2]], L.rBrace, matWood, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        makeStrutBetween(`side_xbrace_b_${sideTag}`, [pFL[0] - sx * 0.014 * S, pFL[1], pFL[2]], [pBH[0] - sx * 0.014 * S, pBH[1], pBH[2]], L.rBrace, matWood, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
    }
    {
        const pRL = evalStilt(-1, -1, braceLow);
        const pLL = evalStilt(1, -1, braceLow);
        const pRH = evalStilt(-1, -1, braceHigh);
        const pLH = evalStilt(1, -1, braceHigh);
        makeStrutBetween('rear_girder', pRL, pLL, L.rBrace * 1.15, matPrimary, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        makeStrutBetween('rear_xbrace_a', [pRL[0], pRL[1], pRL[2] - 0.014 * S], [pLH[0], pLH[1], pLH[2] - 0.014 * S], L.rBrace, matWood, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        makeStrutBetween('rear_xbrace_b', [pLL[0], pLL[1], pLL[2] + 0.014 * S], [pRH[0], pRH[1], pRH[2] + 0.014 * S], L.rBrace, matWood, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
    }

    // 3. Elevated Deck Rim Joists & Individual Handcrafted Planks
    const deckRim = markNamedPart(makeMesh(
        'deck_rim_frame',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.06 * S, 0.16 * S, L.deckD - 0.06 * S, 0.03 * S, 2, 2.5)),
        matPrimary
    ));
    deckRim.position.set(0, L.deckY - L.deckThick - 0.06 * S, 0);
    animGroup.add(deckRim);

    const plankCount = 6;
    const plankD = (L.deckD - 0.08 * S) / plankCount - 0.018 * S;
    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckThick, plankD, 0.024 * S, 2, 2.45));
    for (let i = 0; i < plankCount; i++) {
        const pz = -L.deckHalfD + 0.04 * S + (i + 0.5) * ((L.deckD - 0.08 * S) / plankCount);
        const plank = makeMesh(`deck_plank_${i + 1}`, plankGeo, matWood);
        plank.position.set(0, L.deckY - L.deckThick * 0.5 + (rand() - 0.5) * 0.006 * S, pz);
        plank.rotation.z = (rand() - 0.5) * 0.018;
        animGroup.add(plank);
    }
    plankGeo.dispose();

    // Front Ladder Landing Sill
    const landingLip = makeMesh('deck_front_lip', makeRoundedBox(L.ladderW + 0.24 * S, 0.09 * S, 0.22 * S, 0.024 * S, 2, 2.45), matTrim);
    landingLip.position.set(0, L.deckY - 0.045 * S, L.deckHalfD + 0.06 * S);
    animGroup.add(landingLip);

    // 4. Angled Front Access Ladder (+Z)
    const ladderTopY = L.deckY - 0.03 * S;
    const ladderBotY = L.plinthH - 0.02 * S;
    const ladderTopZ = L.deckHalfD + 0.08 * S;
    const ladderBotZ = L.ladderBotZ;
    for (const sgn of [-1, 1]) {
        const lx = sgn * (L.ladderW * 0.5);
        makeStrutBetween(
            `ladder_rail_${sgn > 0 ? 'l' : 'r'}`,
            [lx, ladderBotY, ladderBotZ],
            [lx, ladderTopY + 0.06 * S, ladderTopZ],
            0.038 * S,
            matPrimary,
            { parent: animGroup, embed: 0.03 * S, radialSeg: 8 }
        );
    }
    const rungCount = Math.max(5, Math.round(towerHeight / 0.36));
    const rungGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ladderW + 0.02 * S, 0.048 * S, 0.10 * S, 0.014 * S, 1, 2.5));
    for (let r = 1; r <= rungCount; r++) {
        const frac = r / (rungCount + 1);
        const ry = ladderBotY + (ladderTopY - ladderBotY) * frac;
        const rz = ladderBotZ + (ladderTopZ - ladderBotZ) * frac;
        const rung = makeMesh(`ladder_rung_${r}`, rungGeo, matWood);
        rung.position.set(0, ry, rz);
        animGroup.add(rung);
    }
    rungGeo.dispose();

    // 5. Corner Posts (Full Canopy Posts OR Short Balustrade Newels — never co-located!) & Safety Balustrade
    const postX = L.deckHalfW - 0.09 * S;
    const postZ = L.deckHalfD - 0.09 * S;
    const postH = hasSunCanopy ? L.canopyH + 0.04 * S : L.railH + 0.08 * S;
    const postW = hasSunCanopy ? 0.13 * S : 0.12 * S;
    const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW, postH, postW, 0.026 * S, 2, 2.5));
    for (const [tag, sx, sz] of stiltCorners) {
        const cp = markNamedPart(makeMesh(`${hasSunCanopy ? 'canopy_post' : 'rail_newel'}_${tag}`, cornerPostGeo, matPrimary));
        cp.position.set(sx * postX, L.deckY + postH * 0.5 - 0.02 * S, sz * postZ);
        animGroup.add(cp);
    }
    cornerPostGeo.dispose();

    if (!hasSunCanopy) {
        const capGeo = makeRoundedBox(0.16 * S, 0.055 * S, 0.16 * S, 0.018 * S, 1, 2.5);
        for (const [tag, sx, sz] of stiltCorners) {
            const cap = makeMesh(`newel_cap_${tag}`, capGeo, matTrim);
            cap.position.set(sx * postX, L.deckY + postH + 0.01 * S, sz * postZ);
            animGroup.add(cap);
        }
        capGeo.dispose();
    }

    // Side & Rear Rails + Vertical Balusters
    const railTopY = L.deckY + L.railH;
    const railLowY = L.deckY + 0.18 * S;
    const sideRailLen = postZ * 2 - 0.04 * S;
    const rearRailLen = postX * 2 - 0.04 * S;
    const sideRailGeo = makeRoundedBox(0.085 * S, 0.075 * S, sideRailLen, 0.02 * S, 1, 2.5);
    const rearRailGeo = makeRoundedBox(rearRailLen, 0.075 * S, 0.085 * S, 0.02 * S, 1, 2.5);
    const balusterGeo = makeRoundedBox(0.048 * S, railTopY - railLowY + 0.04 * S, 0.048 * S, 0.012 * S, 1, 2.5);

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
        const rTop = makeMesh(`balustrade_top_${tag}`, sideRailGeo, matTrim);
        rTop.position.set(sx * postX, railTopY, 0);
        const rLow = makeMesh(`balustrade_low_${tag}`, sideRailGeo, matPrimary);
        rLow.position.set(sx * postX, railLowY, 0);
        animGroup.add(rTop, rLow);
        for (let b = -2; b <= 2; b++) {
            const bal = makeMesh(`baluster_${tag}_${b + 3}`, balusterGeo, matPrimary);
            bal.position.set(sx * postX, (railTopY + railLowY) * 0.5, b * 0.30 * S);
            animGroup.add(bal);
        }
    }
    {
        const rTopB = makeMesh('balustrade_top_b', rearRailGeo, matTrim);
        rTopB.position.set(0, railTopY, -postZ);
        const rLowB = makeMesh('balustrade_low_b', rearRailGeo, matPrimary);
        rLowB.position.set(0, railLowY, -postZ);
        animGroup.add(rTopB, rLowB);
        for (let b = -2; b <= 2; b++) {
            const bal = makeMesh(`baluster_b_${b + 3}`, balusterGeo, matPrimary);
            bal.position.set(b * 0.30 * S, (railTopY + railLowY) * 0.5, -postZ);
            animGroup.add(bal);
        }
    }
    sideRailGeo.dispose(); rearRailGeo.dispose(); balusterGeo.dispose();

    // 6. Sculpted Elevated Lifeguard Chair (Centerpiece on Deck)
    const chairW = 0.72 * S;
    const chairD = 0.64 * S;
    const seatY = L.deckY + L.seatH;
    const chairLegGeo = makeRoundedBox(0.068 * S, L.seatH + 0.04 * S, 0.068 * S, 0.016 * S, 1, 2.5);
    for (const [lTag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
        const cLeg = makeMesh(`chair_leg_${lTag}`, chairLegGeo, matPrimary);
        cLeg.position.set(sx * (chairW * 0.42), L.deckY + L.seatH * 0.5 - 0.01 * S, L.chairZ + sz * (chairD * 0.40));
        animGroup.add(cLeg);
    }
    chairLegGeo.dispose();

    const chairSeat = markNamedPart(makeMesh(
        'lifeguard_chair_seat',
        bakeConvexEdgeHighlight(makeRoundedBox(chairW, 0.11 * S, chairD, 0.032 * S, 2, 2.35)),
        matTrim
    ));
    chairSeat.position.set(0, seatY, L.chairZ);
    animGroup.add(chairSeat);

    // Backrest Stanchions & Slats
    const backH = 0.74 * S;
    const backPostGeo = makeRoundedBox(0.064 * S, backH, 0.064 * S, 0.016 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const bp = makeMesh(`chair_back_post_${sgn > 0 ? 'l' : 'r'}`, backPostGeo, matPrimary);
        bp.position.set(sgn * (chairW * 0.42), seatY + backH * 0.48, L.chairZ - chairD * 0.42);
        bp.rotation.x = -0.14;
        animGroup.add(bp);
    }
    backPostGeo.dispose();

    const slatGeo = makeRoundedBox(chairW * 0.86, 0.14 * S, 0.045 * S, 0.014 * S, 1, 2.45);
    for (let s = 0; s < 3; s++) {
        const sy = seatY + 0.22 * S + s * 0.21 * S;
        const sz = L.chairZ - chairD * 0.42 - s * 0.028 * S;
        const slat = makeMesh(`chair_back_slat_${s + 1}`, slatGeo, s === 1 ? matPrimary : matTrim);
        slat.position.set(0, sy, sz);
        slat.rotation.x = -0.14;
        animGroup.add(slat);
    }
    slatGeo.dispose();

    // Wide Armrests + Footrest Bar
    const armGeo = makeRoundedBox(0.11 * S, 0.065 * S, chairD * 0.96, 0.022 * S, 2, 2.45);
    for (const sgn of [-1, 1]) {
        const arm = makeMesh(`chair_armrest_${sgn > 0 ? 'l' : 'r'}`, armGeo, matPrimary);
        arm.position.set(sgn * (chairW * 0.48), seatY + 0.28 * S, L.chairZ + 0.02 * S);
        animGroup.add(arm);
        makeStrutBetween(
            `chair_arm_support_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * (chairW * 0.44), seatY, L.chairZ + chairD * 0.36],
            [sgn * (chairW * 0.48), seatY + 0.27 * S, L.chairZ + chairD * 0.36],
            0.026 * S,
            matPrimary,
            { parent: animGroup, embed: 0.02 * S, radialSeg: 8 }
        );
    }
    armGeo.dispose();

    const footrest = makeMesh('chair_footrest', makeRoundedBox(chairW * 0.96, 0.055 * S, 0.16 * S, 0.016 * S, 1, 2.45), matWood);
    footrest.position.set(0, L.deckY + 0.20 * S, L.chairZ + chairD * 0.52);
    animGroup.add(footrest);

    // 7. Sun Canopy Roof, Fascia Signboard & Skinned Warning Flag (hasSunCanopy)
    let roofTopY = seatY + backH;
    if (hasSunCanopy) {
        // Upper Perimeter Header Beams & Knee Braces
        const headerZGeo = makeRoundedBox(0.10 * S, 0.12 * S, postZ * 2 + 0.04 * S, 0.02 * S, 1, 2.5);
        const headerXGeo = makeRoundedBox(postX * 2 + 0.04 * S, 0.12 * S, 0.10 * S, 0.02 * S, 1, 2.5);
        for (const sgn of [-1, 1]) {
            const hz = makeMesh(`canopy_header_${sgn > 0 ? 'l' : 'r'}`, headerZGeo, matPrimary);
            hz.position.set(sgn * postX, L.roofBaseY - 0.04 * S, 0);
            const hx = makeMesh(`canopy_header_${sgn > 0 ? 'f' : 'b'}`, headerXGeo, matPrimary);
            hx.position.set(0, L.roofBaseY - 0.04 * S, sgn * postZ);
            animGroup.add(hz, hx);
        }
        headerZGeo.dispose(); headerXGeo.dispose();

        for (const [tag, sx, sz] of stiltCorners) {
            makeStrutBetween(
                `canopy_knee_${tag}`,
                [sx * postX, L.roofBaseY - 0.42 * S, sz * postZ],
                [sx * (postX - 0.36 * S), L.roofBaseY - 0.05 * S, sz * postZ],
                0.032 * S,
                matWood,
                { parent: animGroup, embed: 0.025 * S, radialSeg: 8 }
            );
        }

        // Flared Coastal Pavilion Roof (ridge along X for +Z front eaves)
        const roofMesh = markNamedPart(makeMesh(
            'canopy_flared_roof',
            makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
            matRoof
        ));
        roofMesh.position.set(0, L.roofBaseY, 0);
        animGroup.add(roofMesh);

        const ridgeBeam = makeMesh(
            'canopy_ridge_beam',
            bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.13 * S, 0.15 * S, 0.03 * S, 2, 2.5)),
            matPrimary
        );
        ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
        animGroup.add(ridgeBeam);
        roofTopY = L.roofBaseY + L.pitchH + 0.14 * S;

        // Matching Left/Right Gables using evalFlaredRoofY(..., 'x') + 0.03 * S
        const gHalfD = postZ - 0.02 * S;
        const gablePts = [[-gHalfD, -0.02 * S]];
        for (let k = 0; k <= 8; k++) {
            const gz = -gHalfD + (k / 8) * gHalfD * 2;
            const gy = evalFlaredRoofY(postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
            gablePts.push([gz, gy]);
        }
        gablePts.push([gHalfD, -0.02 * S]);
        const gableGeo = makeBeveledExtrude(gablePts, 0.11 * S, 0.018 * S, { axis: 'x', cornerRadius: 0.016 * S });
        for (const sgn of [-1, 1]) {
            const gMesh = makeMesh(`canopy_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPrimary);
            gMesh.position.set(sgn * (postX - 0.01 * S), L.roofBaseY, 0);
            animGroup.add(gMesh);
        }
        gableGeo.dispose();

        // Front LIFEGUARD Fascia Signboard + 512px Canvas Decal
        const signBoard = markNamedPart(makeMesh(
            'lifeguard_sign_board',
            bakeConvexEdgeHighlight(makeRoundedBox(1.52 * S, 0.34 * S, 0.08 * S, 0.02 * S, 2, 2.5)),
            matPrimary
        ));
        signBoard.position.set(0, L.roofBaseY - 0.18 * S, postZ + 0.07 * S);
        animGroup.add(signBoard);

        const signDecalMat = makeCanvasDecal('mat_lg_sign_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFF8EE';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.trim;
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            // Left Maritime Compass Emblem
            ctx2d.save();
            ctx2d.translate(16, 16);
            drawCivilizationMotif(ctx2d, 104, 104, 'maritime_compass', { bgColor: pal.trim, primaryColor: '#FFF8EE', accentColor: '#FFD166' });
            ctx2d.restore();
            // Right Rescue Cross Badge
            ctx2d.fillStyle = pal.trim;
            ctx2d.fillRect(w - 92, h * 0.5 - 32, 24, 64);
            ctx2d.fillRect(w - 112, h * 0.5 - 12, 64, 24);
            // Bold Title
            ctx2d.fillStyle = '#1E2A38';
            ctx2d.font = 'bold 50px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('LIFEGUARD', w * 0.5 + 4, h * 0.44, w - 260);
            ctx2d.fillStyle = pal.trim;
            ctx2d.font = 'bold 24px sans-serif';
            ctx2d.fillText('TOWER 01', w * 0.5 + 4, h * 0.77, w - 260);
        }, { width: 512, height: 136, roughness: 0.36, metalness: 0.06 });
        mountSurfaceDecal('lifeguard_sign_decal', signBoard, signDecalMat, [1.44 * S, 0.28 * S], {
            face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
        });

        // Hero Asymmetry #1: Corner Surf Warning Flagpole + Skinned Billowing Flag (flag_pivot -> flag_1..3_bone)
        const poleX = postX + 0.04 * S;
        const poleZ = postZ + 0.04 * S;
        const poleBotY = L.roofBaseY - 0.14 * S;
        const poleTopY = L.roofBaseY + L.pitchH + 0.68 * S;
        makeStrutBetween('warning_flagpole', [poleX, poleBotY, poleZ], [poleX, poleTopY, poleZ], 0.022 * S, matBrass, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
        const finial = makeMesh('flagpole_finial', makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.02 }), matBrass);
        finial.position.set(poleX, poleTopY + 0.02 * S, poleZ);
        animGroup.add(finial);

        const flagPivot = makeBonePivot('flag_pivot', animGroup, [poleX + 0.02 * S, poleTopY - 0.18 * S, poleZ], {
            role: 'wind_flag', kind: 'skinned_bone', order: 'YXZ', axes: ['y', 'z'],
            limitsDeg: { y: [-35, 35], z: [-12, 12] }
        });
        const flagGeo = makeSubdividedSheet(0.66 * S, 0.36 * S, 0.014 * S, {
            segX: 8, segY: 4, topWidthRatio: 1.0, bottomWidthRatio: 0.85,
            curveZ: 0.05 * S, pleatAmp: 0.018 * S, pleatCount: 2, centered: false
        });
        flagGeo.translate(0.33 * S, 0, 0);
        const flagRig = bindAutoSkinByAxis('warning_flag_cloth', flagGeo, matFlag, {
            boneCount: 3, bonePrefix: 'flag', axis: 'x', pinRoot: true, parent: flagPivot, shadow: true
        });
        flagRig.mesh.receiveShadow = false;
        markNamedPart(flagRig.mesh);
        for (let bi = 1; bi < flagRig.bones.length; bi++) {
            registerJoint(flagRig.bones[bi], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
                limitsDeg: { y: [-24, 24], z: [-10, 10] }
            });
        }
    }

    // 8. Night Beacon Storm Lantern (Mounted on Front-Right Post — Always Present for Night Mode)
    const lanternHostX = -postX;
    const lanternHostZ = postZ;
    const lanternArmY = hasSunCanopy ? L.roofBaseY - 0.14 * S : L.deckY + postH - 0.02 * S;
    const lanternZ = lanternHostZ + 0.30 * S;
    makeStrutBetween('lantern_bracket_arm', [lanternHostX, lanternArmY, lanternHostZ], [lanternHostX, lanternArmY, lanternZ], 0.020 * S, matIron, { parent: animGroup, embed: 0.03 * S, radialSeg: 8 });
    makeStrutBetween('lantern_bracket_brace', [lanternHostX, lanternArmY - 0.22 * S, lanternHostZ], [lanternHostX, lanternArmY, lanternZ - 0.06 * S], 0.014 * S, matIron, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });

    const lanternY = lanternArmY - 0.18 * S;
    const lanternCapGeo = makeLatheProfile([
        [0, 0.14 * S], [0.04 * S, 0.13 * S], [0.11 * S, 0.07 * S], [0.12 * S, 0.05 * S], [0.08 * S, 0.04 * S], [0, 0.04 * S]
    ], 12);
    const lanternCap = markNamedPart(makeMesh('beacon_lantern_cap', lanternCapGeo, matBrass));
    lanternCap.position.set(lanternHostX, lanternY, lanternZ);
    const lanternBaseGeo = makeLatheProfile([
        [0, -0.14 * S], [0.09 * S, -0.13 * S], [0.10 * S, -0.09 * S], [0.07 * S, -0.07 * S], [0, -0.07 * S]
    ], 12);
    const lanternBase = makeMesh('beacon_lantern_base', lanternBaseGeo, matBrass);
    lanternBase.position.set(lanternHostX, lanternY, lanternZ);
    const lanternGlass = makeMesh('beacon_lantern_glass', makeLatheProfile([
        [0, -0.075 * S], [0.072 * S, -0.075 * S], [0.082 * S, 0], [0.072 * S, 0.055 * S], [0, 0.055 * S]
    ], 12), matGlass, false);
    lanternGlass.position.set(lanternHostX, lanternY, lanternZ);
    const lanternCore = markNamedPart(makeMesh('beacon_core', makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.04 }), matGlow, false));
    lanternCore.position.set(lanternHostX, lanternY - 0.01 * S, lanternZ);
    animGroup.add(lanternCap, lanternBase, lanternGlass, lanternCore);

    // 9. Hero Asymmetry #2: Coastal Rescue Gear (hasRescueGear)
    if (hasRescueGear) {
        // A. Leaning Sculpted Rescue Surfboard (Right Side -X, Tail Grounded Inside Sand Plinth)
        const boardLen = 1.92 * S;
        const boardPath = [
            [0, 0, 0], [0, boardLen * 0.22, 0.015 * S], [0, boardLen * 0.55, 0.02 * S],
            [0, boardLen * 0.84, 0.005 * S], [0, boardLen, -0.03 * S]
        ];
        const boardStations = [
            { t: 0.0, profile: 'circle', scaleX: 0.09 * S, scaleY: 0.024 * S },
            { t: 0.25, profile: 'circle', scaleX: 0.24 * S, scaleY: 0.042 * S },
            { t: 0.55, profile: 'circle', scaleX: 0.27 * S, scaleY: 0.046 * S },
            { t: 0.85, profile: 'circle', scaleX: 0.19 * S, scaleY: 0.036 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.03 * S, scaleY: 0.016 * S }
        ];
        const boardGeo = makeLoftSurface(boardPath, boardStations, { tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
        const surfboard = markNamedPart(makeMesh('rescue_surfboard', boardGeo, matBoard));
        surfboard.position.set(-L.stiltBotX - 0.18 * S, L.plinthH - 0.03 * S, 0.14 * S);
        surfboard.rotation.set(0, Math.PI * 0.5, -0.22);
        animGroup.add(surfboard);

        const finPts = [[0, 0], [0.16 * S, 0.02 * S], [0.11 * S, 0.15 * S], [0.02 * S, 0.12 * S]];
        const boardFin = makeMesh('surfboard_fin', makeBeveledExtrude(finPts, 0.022 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.01 * S }), matTrim);
        boardFin.position.set(-L.stiltBotX - 0.28 * S, L.plinthH + 0.28 * S, 0.14 * S);
        boardFin.rotation.set(0, Math.PI * 0.5, -0.22);
        animGroup.add(boardFin);

        // B. Side-Mounted Lifebuoy Ring on Left (+X) Balustrade
        const buoyX = postX + 0.14 * S;
        const buoyY = L.deckY + 0.54 * S;
        const buoyZ = 0.08 * S;
        const rBuoy = 0.26 * S;
        const rTube = 0.072 * S;
        makeStrutBetween('lifebuoy_hook', [postX, buoyY + rBuoy - 0.02 * S, buoyZ], [buoyX + 0.04 * S, buoyY + rBuoy - 0.02 * S, buoyZ], 0.018 * S, matBrass, { parent: animGroup, embed: 0.02 * S, radialSeg: 6 });

        const buoyRing = markNamedPart(makeMesh('lifebuoy_ring', new THREE.TorusGeometry(rBuoy, rTube, 10, 20), matTrim));
        buoyRing.position.set(buoyX, buoyY, buoyZ);
        buoyRing.rotation.y = Math.PI * 0.5;
        animGroup.add(buoyRing);

        const strapGeo = new THREE.TorusGeometry(rTube + 0.006 * S, 0.016 * S, 6, 12);
        for (let k = 0; k < 4; k++) {
            const ang = (k * Math.PI) * 0.5 + Math.PI * 0.25;
            const strap = makeMesh(`lifebuoy_band_${k + 1}`, strapGeo, matPrimary);
            strap.position.set(buoyX, buoyY + Math.sin(ang) * rBuoy, buoyZ + Math.cos(ang) * rBuoy);
            strap.rotation.set(ang, 0, 0);
            animGroup.add(strap);
        }
        strapGeo.dispose();

        // C. Rescue Megaphone Resting on Right Chair Armrest
        const megaX = -(chairW * 0.48);
        const megaY = seatY + 0.35 * S;
        const megaZ = L.chairZ + 0.14 * S;
        const megaCone = markNamedPart(makeMesh('rescue_megaphone', makeLatheProfile([
            [0, -0.14 * S], [0.036 * S, -0.14 * S], [0.044 * S, -0.05 * S], [0.105 * S, 0.12 * S], [0.112 * S, 0.13 * S], [0.096 * S, 0.13 * S], [0, 0.06 * S]
        ], 12), matPrimary));
        megaCone.position.set(megaX, megaY, megaZ);
        megaCone.rotation.set(Math.PI * 0.5, 0, -0.18);
        const megaHandle = makeMesh('megaphone_handle', makeRoundedBox(0.032 * S, 0.09 * S, 0.042 * S, 0.008 * S, 1, 2.5), matTrim);
        megaHandle.position.set(megaX, megaY - 0.04 * S, megaZ - 0.05 * S);
        animGroup.add(megaCone, megaHandle);

        // D. First-Aid Kit Box on Rear-Left Deck + 256px Cross Decal
        const aidBox = markNamedPart(makeMesh(
            'first_aid_box',
            bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.28 * S, 0.028 * S, 2, 2.45)),
            matPrimary
        ));
        aidBox.position.set(L.deckHalfW - 0.38 * S, L.deckY + 0.11 * S, -L.deckHalfD + 0.38 * S);
        aidBox.rotation.y = -0.18;
        animGroup.add(aidBox);

        const aidDecalMat = makeCanvasDecal('mat_lg_first_aid', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = '#C93B4B';
            ctx2d.lineWidth = 10;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#C93B4B';
            ctx2d.fillRect(w * 0.5 - 22, h * 0.5 - 66, 44, 132);
            ctx2d.fillRect(w * 0.5 - 66, h * 0.5 - 22, 132, 44);
        }, { width: 256, height: 256, roughness: 0.34, metalness: 0.04 });
        mountSurfaceDecal('first_aid_lid_decal', aidBox, aidDecalMat, [0.22 * S, 0.22 * S], {
            face: '+y', surfaceOffset: 0.005 * S, parent: animGroup
        });

        // E. Coastal Beach Rocks & Grass Tufts (Clamped Strictly Inside Sand Plinth)
        const rockGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.1 });
        for (const [ri, rx, rz, rScale] of [[1, 1.08 * S, 1.18 * S, 1.0], [2, -1.06 * S, -0.96 * S, 0.85]]) {
            const rock = makeMesh(`beach_rock_${ri}`, rockGeo, matConcrete);
            rock.position.set(rx, L.plinthH + 0.06 * S, rz);
            rock.scale.setScalar(rScale);
            rock.rotation.y = ri * 1.4;
            animGroup.add(rock);
        }
        rockGeo.dispose();

        for (const [gi, gx, gz] of [[1, 1.18 * S, 0.92 * S], [2, -1.16 * S, 1.06 * S]]) {
            const tuft = makeGroundFoliageClump(`coastal_grass_${gi}`, matGrass, { blades: 6, width: 0.24 * S, height: 0.34 * S, tiltDeg: 22 });
            tuft.position.set(gx, L.plinthH - 0.02 * S, gz);
            animGroup.add(tuft);
        }
    }

    // 10. Mandatory & Role-Driven Sockets + Analytical Collider
    addSocket('front_entry', animGroup, [0, L.plinthH, L.ladderBotZ + 0.22 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, roofTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('seat_point_1', animGroup, [0, seatY + 0.06 * S, L.chairZ], [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('wall_mount', animGroup, [postX + 0.06 * S, L.deckY + 0.56 * S, -0.32 * S], [0, Math.PI * 0.5, 0], { accepts: ['prop_small', 'tool'] });

    addAutoCollider(animGroup, { name: 'col_lifeguard_stand_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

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