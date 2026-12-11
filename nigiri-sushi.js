// Asset: nigiri_sushi | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Japanese nigiri sushi platter on cedar geta board with shoyu dish, gari, wasabi & hashi.
export const meta = {
    id: 'nigiri_sushi',
    name: 'Nigiri Sushi',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['sushi', 'nigiri', 'japanese_food', 'culinary', 'food', 'pickup', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        topping: { type: 'select', group: 'style', default: 'salmon', options: ['salmon', 'maguro', 'tamago', 'ebi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pieceCount: { type: 'select', group: 'structure', default: 'pair', options: ['single', 'pair', 'trio'] },
        ricePlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasGarnishAndSauce: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Salmon Nigiri Pair',
            values: { topping: 'salmon', accentColor: '', pieceCount: 'pair', ricePlumpness: 1.0, hasGarnishAndSauce: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single Maguro Bite',
            values: { topping: 'maguro', accentColor: '', pieceCount: 'single', ricePlumpness: 0.85, hasGarnishAndSauce: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Ebi Trio Platter',
            values: { topping: 'ebi', accentColor: '', pieceCount: 'trio', ricePlumpness: 1.15, hasGarnishAndSauce: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Izakaya Lantern Platter',
            values: { topping: 'salmon', accentColor: '#FF9E2C', pieceCount: 'pair', ricePlumpness: 1.05, hasGarnishAndSauce: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tamago Omakase Trio',
            values: { topping: 'tamago', accentColor: '', pieceCount: 'trio', ricePlumpness: 0.95, hasGarnishAndSauce: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['ramen_noodle_bowl', 'matcha_tea_set', 'bento_lunch_box', 'maki_sushi_roll'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const topping = pick(options.topping, ['salmon', 'maguro', 'tamago', 'ebi'], 'salmon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pieceCount = pick(options.pieceCount, ['single', 'pair', 'trio'], 'pair');
    const ricePlumpness = clamp(options.ricePlumpness, 0.85, 1.20, 1.0);
    const hasGarnishAndSauce = options.hasGarnishAndSauce !== undefined ? Boolean(options.hasGarnishAndSauce) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ topping, accentColor, pieceCount, ricePlumpness, hasGarnishAndSauce, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        salmon: { fish: '#FF7847', stripe: '#FFE6D4', ceramic: '#2B3A4A', gold: '#F2C14E' },
        maguro: { fish: '#C62839', stripe: '#E86A76', ceramic: '#263238', gold: '#E8B84B' },
        tamago: { fish: '#F6C445', stripe: '#D9941E', ceramic: '#3A4A3D', gold: '#FFD166' },
        ebi: { fish: '#FF5A36', stripe: '#FFF1E6', ceramic: '#2E3D52', gold: '#F5C451' }
    };
    const pal = PALETTES[topping] || PALETTES.salmon;
    const fishHex = resolveHex(accentColor, pal.fish);
    const goldHex = pal.gold;

    const countNum = pieceCount === 'single' ? 1 : (pieceCount === 'trio' ? 3 : 2);
    const boardWBase = pieceCount === 'single' ? 0.34 : (pieceCount === 'trio' ? 0.50 : 0.42);
    const footH = 0.040 * S;
    const boardH = 0.030 * S;
    const deckTopY = footH - 0.006 * S + boardH;

    const L = strictLayout({
        S,
        countNum,
        boardW: boardWBase * S,
        boardD: 0.28 * S,
        boardH,
        footH,
        footW: 0.036 * S,
        deckTopY,
        riceW: 0.056 * S,
        riceH: 0.044 * S * ricePlumpness,
        riceD: 0.098 * S,
        netaHalfW: 0.035 * S,
        netaHalfL: 0.064 * S,
        netaThick: 0.018 * S,
        rDish: 0.046 * S,
        dishH: 0.022 * S,
        rWasabi: 0.020 * S,
        chopLen: Math.min(0.24 * S, boardWBase * S * 0.72),
        rChopBase: 0.0042 * S,
        rChopTip: 0.0017 * S
    });

    const matWoodDeck = makeMat('mat_geta_deck', 'wood_natural', {
        color: '#CCA06E', roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_geta_trim', 'wood_natural', {
        color: '#82552E', roughness: 0.80, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matRice = makeMat('mat_shari_rice', 'organic_skin', {
        color: '#FFF8EB', roughness: 0.58, metalness: 0.0, aoMode: 'warm', aoBottom: 0.82
    });
    const matFish = makeMat('mat_neta_fish', 'organic_skin', {
        color: fishHex, roughness: 0.16, metalness: 0.04,
        clearcoat: 0.70, clearcoatRoughness: 0.14, aoMode: 'warm', aoBottom: 0.78
    });
    const matNori = makeMat('mat_nori_band', 'cloth_accent', {
        color: '#1C2920', roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCeramic = makeMat('mat_shoyu_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.34, metalness: 0.06, clearcoat: 0.42, clearcoatRoughness: 0.22
    });
    const matSoySauce = makeMat('mat_soy_sauce', 'secondary_trim', {
        color: '#230F07', roughness: 0.08, metalness: 0.10, clearcoat: 0.92, clearcoatRoughness: 0.06
    });
    const matGinger = makeMat('mat_gari_ginger', 'organic_skin', {
        color: '#F6A7B8', roughness: 0.28, metalness: 0.02, aoMode: 'warm'
    });
    const matWasabi = makeMat('mat_wasabi_paste', 'organic_skin', {
        color: '#73B845', roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_baran_leaf', 'cloth_accent', {
        color: '#2D7E46', roughness: 0.48, metalness: 0.02, aoMode: 'warm'
    });
    const matChopstick = makeMat('mat_hashi_wood', 'wood_natural', {
        color: '#633B1F', roughness: 0.44, metalness: 0.04, microKind: 'wood'
    });
    const matGold = makeMat('mat_gold_accent', 'emissive_core', {
        color: goldHex, roughness: 0.22, metalness: 0.54, hdrMetalness: 0.88,
        emissive: nightMode ? '#FF9E2C' : '#3A2808',
        emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: '#3A2808', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const matFishDecal = makeCanvasDecal('mat_neta_marbling', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.save();
        if (topping === 'tamago') {
            ctx.strokeStyle = 'rgba(176, 108, 18, 0.48)';
            ctx.lineWidth = w * 0.04;
            for (let i = 1; i <= 4; i++) {
                const y = (h / 5) * i;
                ctx.beginPath();
                ctx.moveTo(w * 0.08, y);
                ctx.lineTo(w * 0.92, y);
                ctx.stroke();
            }
        } else if (topping === 'ebi') {
            ctx.fillStyle = 'rgba(255, 245, 235, 0.72)';
            for (let i = 0; i < 4; i++) {
                const y = h * (0.16 + i * 0.21);
                ctx.beginPath();
                ctx.moveTo(w * 0.06, y);
                ctx.quadraticCurveTo(w * 0.5, y + h * 0.09, w * 0.94, y);
                ctx.lineTo(w * 0.94, y + h * 0.06);
                ctx.quadraticCurveTo(w * 0.5, y + h * 0.15, w * 0.06, y + h * 0.06);
                ctx.closePath();
                ctx.fill();
            }
        } else {
            ctx.strokeStyle = topping === 'maguro' ? 'rgba(255, 195, 200, 0.34)' : 'rgba(255, 240, 224, 0.74)';
            ctx.lineWidth = topping === 'maguro' ? w * 0.025 : w * 0.048;
            ctx.lineCap = 'round';
            for (let i = -2; i <= 5; i++) {
                const y0 = h * (i * 0.17);
                ctx.beginPath();
                ctx.moveTo(w * 0.04, y0);
                ctx.quadraticCurveTo(w * 0.52, y0 + h * 0.09, w * 0.96, y0 + h * 0.18);
                ctx.stroke();
            }
        }
        ctx.restore();
    }, { size: 256, roughness: 0.16, metalness: 0.02, transparent: true });

    const matBrandDecal = makeCanvasDecal('mat_geta_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#522F15';
        ctx.lineWidth = w * 0.055;
        ctx.strokeRect(w * 0.14, h * 0.14, w * 0.72, h * 0.72);
        ctx.fillStyle = '#522F15';
        ctx.font = `bold ${Math.round(h * 0.40)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('鮨', w * 0.50, h * 0.52, w * 0.58);
    }, { size: 256, roughness: 0.82, metalness: 0.0, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.topping] || PALETTES.salmon;
        const fHex = rHex(applied.accentColor, p.fish);
        if (matByName.mat_neta_fish) matByName.mat_neta_fish.color.set(fHex);
        if (matByName.mat_shoyu_ceramic) matByName.mat_shoyu_ceramic.color.set(p.ceramic);
        if (matByName.mat_gold_accent) {
            matByName.mat_gold_accent.color.set(p.gold);
            const gGlow = rHex(applied.accentColor, '#FF9E2C');
            setDayEmissive(matByName.mat_gold_accent, '#3A2808', 0.08);
            setNightEmissive(matByName.mat_gold_accent, gGlow, 1.15);
        }
    });

    // --- 1. Cedar Geta Wooden Board ---
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.007 * S, 2, 2.35));
    const deckMesh = markNamedPart(makeMesh('sushi_geta_deck', deckGeo, matWoodDeck));
    deckMesh.position.set(0, L.deckTopY - L.boardH * 0.5, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.boardD * 0.84, 0.005 * S, 2, 2.35));
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const foot = markNamedPart(makeMesh(`sushi_geta_foot_${side}`, footGeo, matWoodDark));
        foot.position.set(sx * (L.boardW * 0.34), L.footH * 0.5, 0);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.boardH * 0.72, L.boardD * 0.92, 0.003 * S, 2, 2.35));
    for (const [side, sx] of [['l', -1], ['r', 1]]) {
        const cleat = makeMesh(`sushi_geta_cleat_${side}`, cleatGeo, matWoodDark);
        cleat.position.set(sx * (L.boardW * 0.5 + 0.004 * S), L.deckTopY - L.boardH * 0.5, 0);
        animGroup.add(cleat);
    }
    cleatGeo.dispose();

    mountSurfaceDecal('sushi_geta_brand_stamp', deckMesh, matBrandDecal, [0.024 * S, 0.024 * S], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [L.boardW * 0.36, 0]
    });

    // --- 2. Optional Bamboo Baran Leaf beneath Nigiri ---
    const baseSushiY = hasGarnishAndSauce ? L.deckTopY + 0.005 * S : L.deckTopY - 0.002 * S;
    if (hasGarnishAndSauce) {
        const leafW = (L.countNum * 0.095 + 0.055) * S;
        const leafD = 0.145 * S;
        const leafPts = [
            [-leafW * 0.50, -leafD * 0.36],
            [-leafW * 0.25, -leafD * 0.48],
            [0, -leafD * 0.50],
            [leafW * 0.25, -leafD * 0.48],
            [leafW * 0.50, -leafD * 0.36],
            [leafW * 0.48, 0],
            [leafW * 0.50, leafD * 0.36],
            [leafW * 0.25, leafD * 0.48],
            [0, leafD * 0.50],
            [-leafW * 0.25, leafD * 0.48],
            [-leafW * 0.50, leafD * 0.36],
            [-leafW * 0.48, 0]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.005 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.008 * S });
        const leafMesh = markNamedPart(makeMesh('sushi_baran_leaf', leafGeo, matLeaf));
        const leafOffsetX = pieceCount === 'single' ? -0.045 * S : (pieceCount === 'pair' ? -0.048 * S : -0.062 * S);
        leafMesh.position.set(leafOffsetX, L.deckTopY + 0.002 * S, -0.026 * S);
        animGroup.add(leafMesh);
        leafGeo.dispose();
    }

    // --- 3. Sculpted Nigiri Sushi Pieces (Shari + Rice Grains + Lofted Neta + Nori + Gold Flake) ---
    const pieceXPositions = pieceCount === 'single'
        ? [hasGarnishAndSauce ? -0.045 * S : 0]
        : (pieceCount === 'pair'
            ? (hasGarnishAndSauce ? [-0.098 * S, 0.002 * S] : [-0.058 * S, 0.058 * S])
            : (hasGarnishAndSauce ? [-0.162 * S, -0.062 * S, 0.038 * S] : [-0.115 * S, 0, 0.115 * S]));

    const riceGeo = makeRoundedBox(L.riceW, L.riceH, L.riceD, 0.018 * S, 3, 2.25, 0.88);
    const grainGeo = makeSmoothBlob(0.0075 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 0.72, scaleY: 0.65, scaleZ: 1.35, seed: 11 });

    const netaPath = [
        [0, L.riceH * 0.38, -L.netaHalfL],
        [0, L.riceH * 0.88, -L.netaHalfL * 0.62],
        [0, L.riceH + L.netaThick * 0.46, 0],
        [0, L.riceH * 0.88, L.netaHalfL * 0.62],
        [0, L.riceH * 0.38, L.netaHalfL]
    ];
    const netaStations = [
        { t: 0.00, profile: 'circle', scaleX: L.netaHalfW * 0.74, scaleY: L.netaThick * 0.34 },
        { t: 0.22, profile: 'circle', scaleX: L.netaHalfW * 0.96, scaleY: L.netaThick * 0.56 },
        { t: 0.50, profile: 'circle', scaleX: L.netaHalfW * 1.02, scaleY: L.netaThick * 0.62 },
        { t: 0.78, profile: 'circle', scaleX: L.netaHalfW * 0.96, scaleY: L.netaThick * 0.56 },
        { t: 1.00, profile: 'circle', scaleX: L.netaHalfW * 0.74, scaleY: L.netaThick * 0.34 }
    ];
    const netaGeo = makeLoftSurface(netaPath, netaStations, {
        tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });

    const noriPts = [];
    const noriRx = L.netaHalfW * 1.07;
    const noriTopY = L.riceH + L.netaThick * 1.12;
    const noriBotY = 0.003 * S;
    const noriMidY = (noriTopY + noriBotY) * 0.5;
    const noriRy = (noriTopY - noriBotY) * 0.5;
    for (let k = 0; k < 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        const rx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.78) * noriRx;
        const ry = Math.sign(sa) * Math.pow(Math.abs(sa), 0.78) * noriRy;
        noriPts.push([rx, noriMidY + ry, 0]);
    }
    const noriGeo = makeTaperedTube(noriPts, 0.0028 * S, 16, 6, {
        closed: true, profile: 'strap', aspect: 4.8, normalHint: [0, 0, 1]
    });
    const flakeGeo = makeSmoothBlob(0.006 * S, { wSeg: 6, hSeg: 5, amp: 0.25, scaleX: 1.2, scaleY: 0.35, scaleZ: 1.0, seed: 37 });

    const grainOffsets = [
        [-0.48, 0.24, -0.34], [0.48, 0.26, -0.26],
        [-0.49, 0.32, 0.06], [0.49, 0.28, 0.14],
        [-0.46, 0.22, 0.36], [0.46, 0.24, 0.38]
    ];

    for (let i = 0; i < pieceXPositions.length; i++) {
        const idx = i + 1;
        const pGroup = makeGroup(`nigiri_piece_${idx}`);
        const yaw = (i % 2 === 0 ? 0.24 : 0.18) + (rand() - 0.5) * 0.06;
        pGroup.position.set(pieceXPositions[i], baseSushiY, -0.026 * S + (i % 2 === 0 ? 0.004 * S : -0.004 * S));
        pGroup.rotation.set(0, yaw, 0);
        animGroup.add(pGroup);

        const riceMesh = markNamedPart(makeMesh(`sushi_rice_bed_${idx}`, riceGeo, matRice));
        riceMesh.position.set(0, L.riceH * 0.5, 0);
        pGroup.add(riceMesh);

        for (let g = 0; g < grainOffsets.length; g++) {
            const [gx, gy, gz] = grainOffsets[g];
            const grain = makeMesh(`sushi_rice_grain_${idx}_${g + 1}`, grainGeo, matRice);
            grain.position.set(gx * L.riceW, gy * L.riceH, gz * L.riceD);
            grain.rotation.set((rand() - 0.5) * 0.35, (rand() - 0.5) * 0.5, (rand() - 0.5) * 0.35);
            pGroup.add(grain);
        }

        const netaMesh = markNamedPart(makeMesh(`sushi_neta_slice_${idx}`, netaGeo, matFish));
        pGroup.add(netaMesh);

        mountSurfaceDecal(`sushi_neta_marbling_${idx}`, netaMesh, matFishDecal, [L.netaHalfW * 1.65, L.netaHalfL * 1.45], {
            face: '+y', surfaceOffset: 0.004, conformToSurface: 'auto', parent: pGroup
        });

        const showNori = topping === 'tamago' || idx === 1 || pieceCount === 'trio';
        if (showNori) {
            const noriMesh = markNamedPart(makeMesh(`sushi_nori_belt_${idx}`, noriGeo, matNori));
            pGroup.add(noriMesh);
        }

        const flake = makeMesh(`sushi_gold_flake_${idx}`, flakeGeo, matGold);
        flake.position.set(0.005 * S * (i % 2 === 0 ? 1 : -1), noriTopY + 0.002 * S, 0.014 * S);
        flake.rotation.y = rand() * Math.PI;
        pGroup.add(flake);
    }

    riceGeo.dispose();
    grainGeo.dispose();
    netaGeo.dispose();
    noriGeo.dispose();
    flakeGeo.dispose();

    // --- 4. Accompaniments (Soy Sauce Dish, Wasabi, Gari Ginger, Chopsticks & Rest) ---
    if (hasGarnishAndSauce) {
        const dishX = L.boardW * 0.5 - L.rDish - 0.022 * S;
        const dishZ = -0.042 * S;
        const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rDish * 0.68, 0],
            [L.rDish, L.dishH * 0.72],
            [L.rDish * 1.02, L.dishH],
            [L.rDish * 0.88, L.dishH],
            [L.rDish * 0.74, L.dishH * 0.34],
            [0, L.dishH * 0.30]
        ], 18));
        const dishMesh = markNamedPart(makeMesh('sushi_shoyu_dish', dishGeo, matCeramic));
        dishMesh.position.set(dishX, L.deckTopY - 0.002 * S, dishZ);
        animGroup.add(dishMesh);
        dishGeo.dispose();

        const soyY = L.dishH * 0.66;
        const soyGeo = makeLatheProfile([
            [0, L.dishH * 0.34],
            [L.rDish * 0.72, L.dishH * 0.34],
            [L.rDish * 0.82, soyY],
            [0, soyY]
        ], 16);
        const soyMesh = markNamedPart(makeMesh('sushi_soy_pool', soyGeo, matSoySauce, false));
        soyMesh.position.set(dishX, L.deckTopY - 0.002 * S, dishZ);
        animGroup.add(soyMesh);
        soyGeo.dispose();

        const wasabiGeo = makeSmoothBlob(L.rWasabi, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.0, scaleY: 0.92, scaleZ: 1.0, seed: 23 });
        const wasabiMesh = markNamedPart(makeMesh('sushi_wasabi_mound', wasabiGeo, matWasabi));
        wasabiMesh.position.set(dishX - 0.022 * S, L.deckTopY + L.rWasabi * 0.58, 0.036 * S);
        animGroup.add(wasabiMesh);
        wasabiGeo.dispose();

        const gingerGeo = makeCurvedPatch(0.036 * S, 0.026 * S, 0.0038 * S, 0.008 * S, 0.004 * S, { oval: 0.85 });
        for (let k = 0; k < 3; k++) {
            const gMesh = makeMesh(`sushi_gari_petal_${k + 1}`, gingerGeo, matGinger);
            gMesh.position.set(
                dishX + 0.020 * S + (k - 1) * 0.009 * S,
                L.deckTopY + 0.008 * S + k * 0.006 * S,
                0.034 * S + (k - 1) * 0.006 * S
            );
            gMesh.rotation.set(-Math.PI * 0.42 + k * 0.08, 0.35 + k * 0.55, 0.14 * (k - 1));
            animGroup.add(gMesh);
        }
        gingerGeo.dispose();

        const restX = -L.boardW * 0.14;
        const restZ = L.boardD * 0.36;
        const restH = 0.015 * S;
        const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, restH, 0.044 * S, 0.005 * S, 2, 2.35));
        const restMesh = markNamedPart(makeMesh('sushi_hashioki_rest', restGeo, matCeramic));
        restMesh.position.set(restX, L.deckTopY + restH * 0.5 - 0.002 * S, restZ);
        animGroup.add(restMesh);
        restGeo.dispose();

        const chopGeo = makeLatheProfile([
            [0, 0],
            [L.rChopBase, 0],
            [L.rChopBase * 0.90, L.chopLen * 0.35],
            [L.rChopTip, L.chopLen],
            [0, L.chopLen]
        ], 8);
        for (let c = 0; c < 2; c++) {
            const stick = markNamedPart(makeMesh(`sushi_hashi_stick_${c + 1}`, chopGeo, matChopstick));
            stick.position.set(restX - L.chopLen * 0.28, L.deckTopY + restH + L.rChopBase * 0.65, restZ + (c === 0 ? -0.008 * S : 0.008 * S));
            stick.rotation.set(0, c === 0 ? 0.025 : -0.015, -Math.PI * 0.5 - 0.032);
            animGroup.add(stick);
        }
        chopGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.deckTopY + L.riceH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_nigiri_platter', type: 'box', parentNode: animGroup, layer: 'pickup' });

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