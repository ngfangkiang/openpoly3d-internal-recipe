// Asset: bavarian_soft_pretzel | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted Bavarian soft pretzel with authentic 360-degree double-twist knot, split belly crumb, faceted salt crystals, oak serving board, parchment decal, and ceramic dipping ramekin.

export const meta = {
    id: 'bavarian_soft_pretzel',
    name: 'Bavarian Soft Pretzel',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pretzel', 'bakery', 'bread', 'pastry', 'food', 'snack', 'bavarian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'classic_lye', options: ['classic_lye', 'cinnamon_sugar', 'dark_pumpernickel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        doughPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.22, step: 0.06 },
        hasSaltAndDip: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Bavarian Pretzel', values: { glazeStyle: 'classic_lye', accentColor: '', doughPlumpness: 1.0, hasSaltAndDip: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Bare Pretzel', values: { glazeStyle: 'classic_lye', accentColor: '', doughPlumpness: 0.80, hasSaltAndDip: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Jumbo Cinnamon Platter', values: { glazeStyle: 'cinnamon_sugar', accentColor: '', doughPlumpness: 1.22, hasSaltAndDip: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Warm Oven Night Platter', values: { glazeStyle: 'classic_lye', accentColor: '#FF9E2C', doughPlumpness: 1.06, hasSaltAndDip: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Dark Pumpernickel Knot', values: { glazeStyle: 'dark_pumpernickel', accentColor: '#C93B4B', doughPlumpness: 1.12, hasSaltAndDip: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cinnamon_swirl_roll', 'mustard_dip_ramekin', 'artisan_sourdough_loaf', 'glazed_berry_donut'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeTaperedTube, makeRoundedBox, makeLatheProfile,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['classic_lye', 'cinnamon_sugar', 'dark_pumpernickel'], 'classic_lye');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const doughPlumpness = clamp(options.doughPlumpness, 0.80, 1.22, 1.0);
    const hasSaltAndDip = options.hasSaltAndDip !== undefined ? Boolean(options.hasSaltAndDip) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, doughPlumpness, hasSaltAndDip, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_lye: {
            crust: '#8E4B1F', crustRough: 0.34, crumb: '#F2DCAA', topping: '#FAF6EE',
            dip: '#E3A42B', ceramic: '#F5EFE4', rim: '#2F6FD6', parchmentCheck: '#C93B4B'
        },
        cinnamon_sugar: {
            crust: '#B86A2E', crustRough: 0.44, crumb: '#F7E5BE', topping: '#F3D7A4',
            dip: '#FFF5E1', ceramic: '#F8F1E6', rim: '#C95A3B', parchmentCheck: '#D48A3B'
        },
        dark_pumpernickel: {
            crust: '#4D2B18', crustRough: 0.40, crumb: '#C9A276', topping: '#E9DFC9',
            dip: '#C94B38', ceramic: '#EAE4D8', rim: '#3B6E52', parchmentCheck: '#4B5B6E'
        }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.classic_lye;
    const dipHex = resolveHex(accentColor, pal.dip);
    const nightGlowHex = resolveHex(accentColor, '#FF9E2C');

    const L = strictLayout({
        S,
        plump: doughPlumpness,
        hasSaltAndDip: hasSaltAndDip ? 1 : 0,
        rBelly: 0.036 * S * doughPlumpness,
        rArm: 0.0185 * S * doughPlumpness,
        boardW: 0.54 * S,
        boardD: 0.39 * S,
        boardH: 0.022 * S,
        parchmentH: 0.004 * S,
        pretzelOffX: hasSaltAndDip ? -0.052 * S : 0,
        pretzelOffZ: hasSaltAndDip ? 0.014 * S : 0,
        pretzelBaseY: hasSaltAndDip ? (0.022 + 0.004 - 0.003) * S : 0,
        rCup: 0.056 * S,
        cupH: 0.058 * S,
        cupX: 0.194 * S,
        cupZ: -0.072 * S
    });

    const matCrust = makeMat('mat_pretzel_crust', 'organic_skin', {
        color: pal.crust, roughness: pal.crustRough, metalness: 0.03,
        clearcoat: 0.24, clearcoatRoughness: 0.32, aoMode: 'warm', microKind: 'leather'
    });
    const matCrumb = makeMat('mat_pretzel_crumb', 'primary_surface', {
        color: pal.crumb, roughness: 0.86, metalness: 0.0, aoMode: 'warm', microKind: 'cork'
    });
    const matTopping = makeMat('mat_pretzel_salt', 'stone_mineral', {
        color: pal.topping, roughness: 0.22, metalness: 0.04, aoMode: 'cool'
    });
    const matBoard = makeMat('mat_bakery_board', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBoardDark = makeMat('mat_bakery_board_foot', 'wood_natural', {
        color: '#6E4726', roughness: 0.78, metalness: 0.02, microKind: 'wood'
    });
    const matParchment = makeMat('mat_bakery_parchment', 'cloth_accent', {
        color: '#F7EFE0', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_ramekin_ceramic', 'secondary_trim', {
        color: pal.ceramic, roughness: 0.16, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.14
    });
    const matCeramicRim = makeMat('mat_ramekin_rim', 'secondary_trim', {
        color: pal.rim, roughness: 0.18, metalness: 0.05
    });
    const matDip = makeMat('mat_dip_sauce', 'emissive_core', {
        color: dipHex, roughness: 0.12, metalness: 0.04,
        emissive: nightGlowHex, emissiveIntensity: nightMode ? 0.85 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: nightGlowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matHerb = makeMat('mat_dip_herb', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.62, metalness: 0.0
    });
    const matBrass = makeMat('mat_bakery_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matWarmAccent = makeMat('mat_bakery_warm_ring', 'emissive_core', {
        color: nightGlowHex, roughness: 0.24, metalness: 0.12,
        emissive: nightGlowHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: nightGlowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matParchmentDecal = makeCanvasDecal('mat_parchment_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cells = 12;
        const cw = w / cells;
        const ch = h / cells;
        ctx.fillStyle = pal.parchmentCheck;
        ctx.globalAlpha = 0.22;
        for (let r = 0; r < cells; r++) {
            for (let c = 0; c < cells; c++) {
                if ((r + c) % 2 === 0) ctx.fillRect(c * cw, r * ch, cw, ch);
            }
        }
        ctx.globalAlpha = 0.72;
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('BAVARIAN BAKERY', w * 0.5, h - 34, w - 72);
    }, { size: 512, roughness: 0.82, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.classic_lye;
        const dHex = rHex(applied.accentColor, p.dip);
        const gHex = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_pretzel_crust) {
            matByName.mat_pretzel_crust.color.set(p.crust);
            matByName.mat_pretzel_crust.roughness = p.crustRough;
        }
        if (matByName.mat_pretzel_crumb) matByName.mat_pretzel_crumb.color.set(p.crumb);
        if (matByName.mat_pretzel_salt) matByName.mat_pretzel_salt.color.set(p.topping);
        if (matByName.mat_ramekin_ceramic) matByName.mat_ramekin_ceramic.color.set(p.ceramic);
        if (matByName.mat_ramekin_rim) matByName.mat_ramekin_rim.color.set(p.rim);
        if (matByName.mat_dip_sauce) {
            matByName.mat_dip_sauce.color.set(dHex);
            setDayEmissive(matByName.mat_dip_sauce, '#000000', 0.0);
            setNightEmissive(matByName.mat_dip_sauce, gHex, 0.85);
        }
        if (matByName.mat_bakery_warm_ring) {
            matByName.mat_bakery_warm_ring.color.set(gHex);
            setDayEmissive(matByName.mat_bakery_warm_ring, '#000000', 0.0);
            setNightEmissive(matByName.mat_bakery_warm_ring, gHex, 1.15);
        }
    });

    const ox = L.pretzelOffX;
    const oz = L.pretzelOffZ;
    const yb = L.pretzelBaseY;
    const rb = L.rBelly;
    const ra = L.rArm;

    const pt = (x, yFactor, z) => [ox + x * S, yb + rb * yFactor, oz + z * S];

    const knotPoints = [
        pt(-0.112, 1.04, 0.064),
        pt(-0.056, 1.12, 0.032),
        pt(0.000, 1.24, 0.008),
        pt(0.022, 0.88, -0.018),
        pt(0.000, 0.54, -0.046),
        pt(-0.052, 0.64, -0.088),
        pt(-0.118, 0.68, -0.105),
        pt(-0.164, 0.68, -0.028),
        pt(-0.132, 0.74, 0.068),
        pt(-0.068, 0.80, 0.110),
        pt(0.000, 0.84, 0.122),
        pt(0.068, 0.80, 0.110),
        pt(0.132, 0.74, 0.068),
        pt(0.164, 0.68, -0.028),
        pt(0.118, 0.68, -0.105),
        pt(0.052, 0.78, -0.088),
        pt(0.000, 1.18, -0.046),
        pt(-0.022, 0.86, -0.018),
        pt(0.000, 0.54, 0.008),
        pt(0.056, 0.96, 0.032),
        pt(0.112, 1.04, 0.064)
    ];

    const knotRadii = [
        ra * 0.84, ra * 0.92, ra * 0.98, ra * 0.98, ra * 0.98,
        ra * 1.04, ra * 1.12, ra * 1.32, rb * 0.88, rb * 1.00,
        rb * 1.08, rb * 1.00, rb * 0.88, ra * 1.32, ra * 1.12,
        ra * 1.04, ra * 0.98, ra * 0.98, ra * 0.98, ra * 0.92,
        ra * 0.84
    ];

    const knotGeo = makeTaperedTube(knotPoints, knotRadii, 56, 14, {
        normalHint: [0, 1, 0], aspect: 0.82, capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('pretzel_dough_body', knotGeo, matCrust)));
    knotGeo.dispose();

    const scorePts = [
        pt(-0.082, 1.32, 0.098),
        pt(-0.042, 1.44, 0.116),
        pt(0.000, 1.48, 0.123),
        pt(0.042, 1.44, 0.116),
        pt(0.082, 1.32, 0.098)
    ];
    const scoreGeo = makeTaperedTube(scorePts, [rb * 0.20, rb * 0.36, rb * 0.42, rb * 0.36, rb * 0.20], 18, 10, {
        normalHint: [0, 1, 0], aspect: 0.45, capEnds: true
    });
    animGroup.add(markNamedPart(makeMesh('pretzel_belly_score_crumb', scoreGeo, matCrumb)));
    scoreGeo.dispose();

    const lipFrontPts = [
        pt(-0.086, 1.24, 0.106),
        pt(-0.044, 1.38, 0.126),
        pt(0.000, 1.42, 0.133),
        pt(0.044, 1.38, 0.126),
        pt(0.086, 1.24, 0.106)
    ];
    const lipFrontGeo = makeTaperedTube(lipFrontPts, [rb * 0.14, rb * 0.22, rb * 0.24, rb * 0.22, rb * 0.14], 16, 8, {
        normalHint: [0, 1, 0], aspect: 0.65, capEnds: true
    });
    animGroup.add(makeMesh('pretzel_belly_lip_front', lipFrontGeo, matCrust));
    lipFrontGeo.dispose();

    const lipBackPts = [
        pt(-0.086, 1.26, 0.090),
        pt(-0.044, 1.40, 0.106),
        pt(0.000, 1.44, 0.112),
        pt(0.044, 1.40, 0.106),
        pt(0.086, 1.26, 0.090)
    ];
    const lipBackGeo = makeTaperedTube(lipBackPts, [rb * 0.14, rb * 0.22, rb * 0.24, rb * 0.22, rb * 0.14], 16, 8, {
        normalHint: [0, 1, 0], aspect: 0.65, capEnds: true
    });
    animGroup.add(makeMesh('pretzel_belly_lip_back', lipBackGeo, matCrust));
    lipBackGeo.dispose();

    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const padGeo = makeSmoothBlob(ra * 0.96, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.62, scaleZ: 1.05, seed: sgn > 0 ? 17 : 29 });
        const pad = makeMesh(`pretzel_tip_pad_${side}`, padGeo, matCrust);
        pad.position.set(ox + sgn * 0.118 * S, yb + rb * 1.05, oz + 0.068 * S);
        pad.rotation.set(0.18, sgn * 0.42, -sgn * 0.22);
        animGroup.add(pad);
        padGeo.dispose();
    }

    const twistFrontGeo = makeSmoothBlob(ra * 0.72, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.35, scaleY: 0.58, scaleZ: 0.95, seed: 41 });
    const twistFront = makeMesh('pretzel_twist_collar_front', twistFrontGeo, matCrust);
    twistFront.position.set(ox, yb + rb * 1.38, oz + 0.008 * S);
    twistFront.rotation.y = 0.24;
    animGroup.add(twistFront);
    twistFrontGeo.dispose();

    const twistBackGeo = makeSmoothBlob(ra * 0.70, { wSeg: 8, hSeg: 6, amp: 0.10, scaleX: 1.30, scaleY: 0.58, scaleZ: 0.95, seed: 53 });
    const twistBack = makeMesh('pretzel_twist_collar_back', twistBackGeo, matCrust);
    twistBack.position.set(ox, yb + rb * 1.32, oz - 0.046 * S);
    twistBack.rotation.y = -0.26;
    animGroup.add(twistBack);
    twistBackGeo.dispose();

    const blisterSpots = [
        [-0.146, 1.10, 0.022, 0.56],
        [0.148, 1.12, 0.018, 0.54],
        [-0.112, 1.06, -0.098, 0.48],
        [0.114, 1.08, -0.096, 0.50]
    ];
    for (let i = 0; i < blisterSpots.length; i++) {
        const [bx, byF, bz, br] = blisterSpots[i];
        const bGeo = makeSmoothBlob(ra * br, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.2, scaleY: 0.52, scaleZ: 1.1, seed: 61 + i * 7 });
        const bMesh = makeMesh(`pretzel_crust_blister_${i + 1}`, bGeo, matCrust);
        bMesh.position.set(ox + bx * S, yb + rb * byF, oz + bz * S);
        bMesh.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    const baseGrains = [
        [-0.072, 1.44, 0.114],
        [-0.018, 1.56, 0.126],
        [0.036, 1.52, 0.120],
        [0.092, 1.34, 0.092],
        [-0.156, 1.18, -0.026],
        [0.156, 1.18, -0.026]
    ];
    for (let i = 0; i < baseGrains.length; i++) {
        const [gx, gyF, gz] = baseGrains[i];
        const gRaw = makeRoundedBox(0.010 * S, 0.008 * S, 0.009 * S, 0.002 * S, 1, 2.2);
        const gGeo = bakeConvexEdgeHighlight(makeFaceted(gRaw));
        const grain = makeMesh(`pretzel_topping_grain_${i + 1}`, gGeo, matTopping);
        grain.position.set(ox + gx * S, yb + rb * gyF, oz + gz * S);
        grain.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.6);
        animGroup.add(grain);
        gGeo.dispose();
    }

    if (hasSaltAndDip) {
        const extraSaltSpots = [
            [-0.128, 1.24, 0.070],
            [0.126, 1.24, 0.068],
            [-0.116, 1.14, -0.104],
            [0.118, 1.14, -0.104],
            [-0.056, 1.54, 0.034],
            [0.056, 1.42, 0.032],
            [0.002, 1.64, 0.008],
            [-0.002, 1.58, -0.046]
        ];
        for (let i = 0; i < extraSaltSpots.length; i++) {
            const [sx, syF, sz] = extraSaltSpots[i];
            const sRaw = makeRoundedBox(0.0115 * S, 0.009 * S, 0.0105 * S, 0.0022 * S, 1, 2.2);
            const sGeo = bakeConvexEdgeHighlight(makeFaceted(sRaw));
            const crystal = makeMesh(`pretzel_coarse_salt_${i + 1}`, sGeo, matTopping);
            crystal.position.set(ox + sx * S, yb + rb * syF, oz + sz * S);
            crystal.rotation.set((rand() - 0.5) * 0.7, rand() * Math.PI, (rand() - 0.5) * 0.7);
            animGroup.add(crystal);
            sGeo.dispose();
        }

        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.008 * S, 2, 2.4));
        const boardMesh = markNamedPart(makeMesh('bakery_wood_board', boardGeo, matBoard));
        boardMesh.position.set(0.01 * S, L.boardH * 0.5, 0.02 * S);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.boardH * 0.86, 0.082 * S, 0.007 * S, 2, 2.4));
        const handleMesh = makeMesh('bakery_board_handle', handleGeo, matBoard);
        handleMesh.position.set(-L.boardW * 0.5 - 0.038 * S, L.boardH * 0.5, 0.02 * S);
        animGroup.add(handleMesh);
        handleGeo.dispose();

        const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.010 * S, 0], [0.017 * S, 0], [0.017 * S, L.boardH * 0.92], [0.010 * S, L.boardH * 0.92], [0.010 * S, 0]
        ], 14));
        const grommet = makeMesh('bakery_handle_grommet', grommetGeo, matBrass);
        grommet.position.set(-L.boardW * 0.5 - 0.068 * S, L.boardH * 0.04, 0.02 * S);
        animGroup.add(grommet);
        grommetGeo.dispose();

        for (const [fSide, fx] of [['l', -0.18 * S], ['r', 0.20 * S]]) {
            const footGeo = makeRoundedBox(0.032 * S, 0.006 * S, L.boardD * 0.78, 0.002 * S, 1, 2.2);
            const foot = makeMesh(`bakery_board_foot_${fSide}`, footGeo, matBoardDark);
            foot.position.set(fx, -0.002 * S, 0.02 * S);
            animGroup.add(foot);
            footGeo.dispose();
        }

        const parchGeo = makeRoundedBox(L.boardW * 0.84, L.parchmentH, L.boardD * 0.84, 0.0015 * S, 1, 2.2);
        const parchMesh = markNamedPart(makeMesh('bakery_parchment_sheet', parchGeo, matParchment));
        parchMesh.position.set(-0.012 * S, L.boardH + L.parchmentH * 0.5 - 0.0005 * S, 0.022 * S);
        parchMesh.rotation.y = 0.045;
        animGroup.add(parchMesh);
        parchGeo.dispose();

        mountSurfaceDecal('bakery_parchment_decal', parchMesh, matParchmentDecal, [L.boardW * 0.80, L.boardD * 0.80], {
            face: '+y', surfaceOffset: 0.0045, parent: parchMesh
        });

        const cupBaseY = L.boardH + L.parchmentH - 0.002 * S;
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCup * 0.76, 0], [L.rCup * 0.88, L.cupH * 0.22],
            [L.rCup, L.cupH * 0.88], [L.rCup * 1.04, L.cupH],
            [L.rCup * 0.88, L.cupH], [L.rCup * 0.82, L.cupH * 0.30], [0, L.cupH * 0.26]
        ], 18));
        const cupMesh = markNamedPart(makeMesh('dip_ramekin_cup', cupGeo, matCeramic));
        cupMesh.position.set(L.cupX, cupBaseY, L.cupZ);
        animGroup.add(cupMesh);
        cupGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rCup * 0.87, L.cupH - 0.006 * S], [L.rCup * 1.06, L.cupH - 0.004 * S],
            [L.rCup * 1.06, L.cupH + 0.004 * S], [L.rCup * 0.87, L.cupH + 0.004 * S]
        ], 18));
        const rimMesh = makeMesh('dip_ramekin_rim', rimGeo, matCeramicRim);
        rimMesh.position.set(L.cupX, cupBaseY, L.cupZ);
        animGroup.add(rimMesh);
        rimGeo.dispose();

        const dipGeo = makeLatheProfile([
            [0, L.cupH * 0.30], [L.rCup * 0.82, L.cupH * 0.30],
            [L.rCup * 0.86, L.cupH * 0.80], [L.rCup * 0.42, L.cupH * 0.84],
            [L.rCup * 0.14, L.cupH * 0.90], [0, L.cupH * 0.93]
        ], 16);
        const dipMesh = markNamedPart(makeMesh('dip_sauce_pool', dipGeo, matDip));
        dipMesh.position.set(L.cupX, cupBaseY, L.cupZ);
        animGroup.add(dipMesh);
        dipGeo.dispose();

        for (let i = 0; i < 2; i++) {
            const hGeo = makeSmoothBlob(0.007 * S, { wSeg: 6, hSeg: 5, amp: 0.14, scaleX: 1.5, scaleY: 0.4, scaleZ: 0.8, seed: 83 + i * 11 });
            const herb = makeMesh(`dip_herb_garnish_${i + 1}`, hGeo, matHerb);
            herb.position.set(L.cupX + (i === 0 ? -0.012 : 0.014) * S, cupBaseY + L.cupH * 0.87, L.cupZ + (i === 0 ? 0.008 : -0.010) * S);
            herb.rotation.y = i === 0 ? 0.45 : -0.72;
            animGroup.add(herb);
            hGeo.dispose();
        }

        const spreaderHandleGeo = makeTaperedTube([
            [0.145 * S, cupBaseY + 0.008 * S, 0.085 * S],
            [0.188 * S, cupBaseY + 0.009 * S, 0.128 * S],
            [0.218 * S, cupBaseY + 0.008 * S, 0.158 * S]
        ], [0.0055 * S, 0.0085 * S, 0.007 * S], 10, 8, { normalHint: [0, 1, 0], aspect: 0.65, capEnds: true });
        animGroup.add(makeMesh('dip_wooden_spreader_handle', spreaderHandleGeo, matBoardDark));
        spreaderHandleGeo.dispose();

        const spreaderBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.005 * S, 0.056 * S, 0.002 * S, 1, 2.3));
        const spreaderBlade = makeMesh('dip_wooden_spreader_blade', spreaderBladeGeo, matBoard);
        spreaderBlade.position.set(0.128 * S, cupBaseY + 0.007 * S, 0.068 * S);
        spreaderBlade.rotation.y = Math.PI * 0.25;
        animGroup.add(spreaderBlade);
        spreaderBladeGeo.dispose();

        const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.005 * S, 0.024 * S, 0.002 * S, 1, 2.2));
        const badge = makeMesh('bakery_brass_tag', badgeGeo, matBrass);
        badge.position.set(-L.boardW * 0.5 - 0.024 * S, L.boardH + 0.001 * S, 0.02 * S);
        animGroup.add(badge);
        badgeGeo.dispose();

        const glowPinGeo = makeLatheProfile([
            [0, 0], [0.007 * S, 0], [0.007 * S, 0.004 * S], [0, 0.004 * S]
        ], 10);
        const glowPin = makeMesh('bakery_warm_accent_pin', glowPinGeo, matWarmAccent);
        glowPin.position.set(-L.boardW * 0.5 - 0.024 * S, L.boardH + 0.003 * S, 0.02 * S);
        animGroup.add(glowPin);
        glowPinGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [ox, yb + rb * 0.85, oz], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pretzel_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}