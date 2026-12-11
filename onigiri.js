// Asset: onigiri | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted Japanese onigiri rice ball with crispy nori wrap, artisan filling peak, and optional cedar geta platter & shoyu garnish.

export const meta = {
    id: 'onigiri',
    name: 'Artisan Onigiri Rice Ball',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['onigiri', 'rice_ball', 'japanese', 'food', 'bento', 'snack', 'culinary', 'vinyl_chibi'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        fillingType: { type: 'select', group: 'style', default: 'salmon', options: ['salmon', 'umeboshi', 'tuna_mayo', 'grilled_miso'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasPlatter: { type: 'boolean', group: 'structure', default: true },
        hasGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Salmon Onigiri Set',
            values: { fillingType: 'salmon', accentColor: '', plumpness: 1.0, hasPlatter: true, hasGarnish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Konbini Onigiri',
            values: { fillingType: 'umeboshi', accentColor: '', plumpness: 0.85, hasPlatter: false, hasGarnish: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Izakaya Feast Platter',
            values: { fillingType: 'grilled_miso', accentColor: '', plumpness: 1.2, hasPlatter: true, hasGarnish: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Midnight Izakaya Buff',
            values: { fillingType: 'tuna_mayo', accentColor: '#FF9E2C', plumpness: 1.05, hasPlatter: true, hasGarnish: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Platter Umeboshi',
            values: { fillingType: 'umeboshi', accentColor: '#C92A3E', plumpness: 1.1, hasPlatter: true, hasGarnish: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['ramen_bowl', 'bento_lunchbox', 'matcha_tea_cup', 'sushi_platter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeCurvedPatch, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const fillingType = pick(options.fillingType, ['salmon', 'umeboshi', 'tuna_mayo', 'grilled_miso'], 'salmon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.8, 1.25, 1.0);
    const hasPlatter = options.hasPlatter !== undefined ? Boolean(options.hasPlatter) : true;
    const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ fillingType, accentColor, plumpness, hasPlatter, hasGarnish, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        salmon: {
            rice: '#FFF7EA',
            filling: '#F0785A',
            glaze: '#FF9E6D',
            seal: '#C93B4B',
            ceramic: '#2B3A4A'
        },
        umeboshi: {
            rice: '#FFF8EE',
            filling: '#C92A3E',
            glaze: '#E84A5F',
            seal: '#A82436',
            ceramic: '#363242'
        },
        tuna_mayo: {
            rice: '#FFF6E6',
            filling: '#E4B886',
            glaze: '#FFF0C2',
            seal: '#D48A34',
            ceramic: '#2F4858'
        },
        grilled_miso: {
            rice: '#E6B87A',
            filling: '#9A4A24',
            glaze: '#D47B2C',
            seal: '#B84A24',
            ceramic: '#3B2F2A'
        }
    };
    const pal = PALETTES[fillingType] || PALETTES.salmon;
    const sealHex = resolveHex(accentColor, pal.seal);
    const nightGlowHex = resolveHex(accentColor, '#FF9E2C');

    const footH = 0.026 * S;
    const boardH = 0.022 * S;
    const boardTopY = hasPlatter ? footH + boardH - 0.004 * S : 0;
    const kaishiH = 0.005 * S;
    const baseSurfaceY = hasPlatter ? boardTopY + kaishiH - 0.001 * S : 0;

    const riceW = 0.245 * S;
    const riceH = 0.215 * S;
    const riceD = 0.084 * S * plumpness;
    const riceBevel = 0.026 * S * plumpness;
    const riceHalfZ = riceD * 0.5 + riceBevel;
    const noriThick = 0.007 * S;
    const onigiriX = hasGarnish ? -0.056 * S : 0;
    const onigiriZ = hasGarnish ? -0.012 * S : 0;

    const L = strictLayout({
        S,
        plumpness,
        hasPlatter,
        hasGarnish,
        boardW: 0.44 * S,
        boardD: 0.30 * S,
        footH,
        boardH,
        boardTopY,
        kaishiH,
        baseSurfaceY,
        riceW,
        riceH,
        riceD,
        riceBevel,
        riceHalfZ,
        noriW: riceW * 0.44,
        noriH: riceH * 0.58,
        noriThick,
        onigiriX,
        onigiriZ,
        onigiriBaseY: baseSurfaceY + noriThick * 0.65,
        apexY: baseSurfaceY + noriThick * 0.65 + riceH + riceBevel * 1.55,
        rDish: 0.052 * S,
        dishH: 0.026 * S,
        dishX: 0.138 * S,
        dishZ: 0.016 * S,
        pickupCenterY: baseSurfaceY + riceH * 0.55
    });

    const matRice = makeMat('mat_onigiri_rice', 'organic_skin', {
        color: pal.rice,
        roughness: 0.58,
        metalness: 0.0,
        aoMode: 'warm',
        weathering: 'none'
    });
    const matNori = makeMat('mat_onigiri_nori', 'cloth_accent', {
        color: '#1C2A20',
        roughness: 0.84,
        metalness: 0.02,
        microTexture: true,
        microKind: 'cloth_fold',
        normalScale: 0.55
    });
    const matFilling = makeMat('mat_onigiri_filling', 'primary_surface', {
        color: pal.filling,
        roughness: 0.24,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matGlaze = makeMat('mat_onigiri_glaze', 'emissive_core', {
        color: pal.glaze,
        roughness: 0.12,
        metalness: 0.08,
        emissive: nightGlowHex,
        emissiveIntensity: nightMode ? 0.65 : 0.0,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: nightGlowHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });
    const matSesame = makeMat('mat_onigiri_sesame', 'secondary_trim', {
        color: '#2A221C',
        roughness: 0.62,
        metalness: 0.02
    });
    const matLeaf = makeMat('mat_onigiri_leaf', 'organic_skin', {
        color: '#3B8C5A',
        roughness: 0.46,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matWood = makeMat('mat_platter_wood', 'wood_natural', {
        color: '#C6925C',
        roughness: 0.74,
        metalness: 0.02,
        microTexture: true,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matPaper = makeMat('mat_kaishi_paper', 'secondary_trim', {
        color: '#F7EFE2',
        roughness: 0.88,
        metalness: 0.0,
        microTexture: true,
        microKind: 'cloth'
    });
    const matCeramic = makeMat('mat_shoyu_ceramic', 'stone_mineral', {
        color: pal.ceramic,
        roughness: 0.22,
        metalness: 0.06
    });
    const matSoySauce = makeMat('mat_shoyu_liquid', 'primary_surface', {
        color: '#261008',
        roughness: 0.10,
        metalness: 0.08
    });
    const matPickle = makeMat('mat_takuan_pickle', 'primary_surface', {
        color: '#F2C14E',
        roughness: 0.28,
        metalness: 0.02,
        aoMode: 'warm'
    });

    const matSealDecal = makeCanvasDecal('mat_onigiri_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.clearRect(0, 0, w, h);

        ctx.fillStyle = sealHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#F6D78A';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.84, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF7E8';
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.42);
        ctx.lineTo(cx + rOuter * 0.40, cy + rOuter * 0.26);
        ctx.lineTo(cx - rOuter * 0.40, cy + rOuter * 0.26);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#1C2A20';
        ctx.fillRect(cx - rOuter * 0.18, cy + rOuter * 0.02, rOuter * 0.36, rOuter * 0.24);

        ctx.fillStyle = '#F6D78A';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ONIGIRI', cx, cy + rOuter * 0.54, w * 0.62);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.34,
        metalness: 0.18,
        dayEmissive: '#000000',
        dayEmissiveIntensity: 0.0,
        nightEmissive: nightGlowHex,
        nightEmissiveIntensity: 1.05,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.fillingType] || PALETTES.salmon;
        const glow = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_onigiri_rice) matByName.mat_onigiri_rice.color.set(p.rice);
        if (matByName.mat_onigiri_filling) matByName.mat_onigiri_filling.color.set(p.filling);
        if (matByName.mat_onigiri_glaze) {
            matByName.mat_onigiri_glaze.color.set(p.glaze);
            setDayEmissive(matByName.mat_onigiri_glaze, '#000000', 0.0);
            setNightEmissive(matByName.mat_onigiri_glaze, glow, 0.65);
        }
        if (matByName.mat_shoyu_ceramic) matByName.mat_shoyu_ceramic.color.set(p.ceramic);
        if (matByName.mat_onigiri_seal_decal) {
            setDayEmissive(matByName.mat_onigiri_seal_decal, '#000000', 0.0);
            setNightEmissive(matByName.mat_onigiri_seal_decal, glow, 1.05);
        }
    });

    // ---- 1. Optional Japanese Cedar Geta Platter & Kaishi Paper Mat ----
    if (L.hasPlatter) {
        const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.008 * S, 2, 2.35));
        const boardMesh = markNamedPart(makeMesh('platter_cedar_board', boardGeo, matWood));
        boardMesh.position.set(0, L.boardTopY - L.boardH * 0.5, 0);
        animGroup.add(boardMesh);
        boardGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.footH, L.boardD * 0.82, 0.005 * S, 2, 2.3));
        for (const [side, sx] of [['l', -L.boardW * 0.34], ['r', L.boardW * 0.34]]) {
            const foot = makeMesh(`platter_geta_foot_${side}`, footGeo, matWood);
            foot.position.set(sx, L.footH * 0.5, 0);
            animGroup.add(foot);
        }
        footGeo.dispose();

        const kaishiGeo = makeRoundedBox(0.185 * S, L.kaishiH, 0.185 * S, 0.002 * S, 1, 2.2);
        const kaishiMesh = markNamedPart(makeMesh('platter_kaishi_mat', kaishiGeo, matPaper));
        kaishiMesh.position.set(L.onigiriX, L.boardTopY + L.kaishiH * 0.5 - 0.001 * S, L.onigiriZ);
        kaishiMesh.rotation.y = Math.PI * 0.22;
        animGroup.add(kaishiMesh);
        kaishiGeo.dispose();
    }

    // ---- 2. Primary Sculpted Onigiri Rice Body ----
    const ricePts = [
        [-L.riceW * 0.47, 0],
        [L.riceW * 0.47, 0],
        [L.riceW * 0.33, L.riceH * 0.48],
        [0, L.riceH],
        [-L.riceW * 0.33, L.riceH * 0.48]
    ];
    const riceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ricePts, L.riceD, L.riceBevel, {
        axis: 'z',
        cornerRadius: 0.044 * S,
        cornerSegments: 5,
        bevelDepth: L.riceBevel,
        bevelSegments: 3,
        smoothBevel: true,
        bevelHighlight: 0.05
    }));
    const riceMesh = markNamedPart(makeMesh('onigiri_rice_body', riceGeo, matRice));
    riceMesh.position.set(L.onigiriX, L.onigiriBaseY + L.riceBevel, L.onigiriZ);
    animGroup.add(riceMesh);
    riceGeo.dispose();

    // Organic plump rice-grain clusters embedded along shoulders & crown for tactile 360 silhouette
    const shoulderDefs = [
        ['l', -L.riceW * 0.25, L.riceH * 0.62, 0.012 * S, 0.044 * S, 1.05, 0.92, 0.85, 11],
        ['r', L.riceW * 0.25, L.riceH * 0.60, -0.010 * S, 0.043 * S, 1.02, 0.95, 0.86, 23],
        ['b', 0.008 * S, L.riceH * 0.72, -L.riceHalfZ * 0.52, 0.040 * S, 1.15, 0.90, 0.72, 37]
    ];
    for (const [tag, dx, dy, dz, rCluster, sx, sy, sz, seedVal] of shoulderDefs) {
        const g = makeSmoothBlob(rCluster, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 4.5, scaleX: sx, scaleY: sy, scaleZ: sz, seed: seedVal });
        const m = makeMesh(`onigiri_rice_puff_${tag}`, g, matRice);
        m.position.set(L.onigiriX + dx, L.onigiriBaseY + dy + L.riceBevel * 0.5, L.onigiriZ + dz);
        animGroup.add(m);
        g.dispose();
    }

    // ---- 3. Crispy U-Wrapped Nori Seaweed Strip + Fold Ribs + Front Crest Seal ----
    const zNoriOut = L.riceHalfZ + 0.006 * S;
    const zNoriIn = L.riceHalfZ - 0.005 * S;
    const yNoriBotOut = L.baseSurfaceY - 0.001 * S;
    const yNoriBotIn = L.baseSurfaceY + L.noriThick;
    const yNoriTop = L.baseSurfaceY + L.noriH;

    const noriPts = [
        [zNoriOut, yNoriBotOut],
        [zNoriOut, yNoriTop],
        [zNoriIn, yNoriTop],
        [zNoriIn, yNoriBotIn],
        [-zNoriIn, yNoriBotIn],
        [-zNoriIn, yNoriTop],
        [-zNoriOut, yNoriTop],
        [-zNoriOut, yNoriBotOut]
    ];
    const noriGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(noriPts, L.noriW, 0.0022 * S, {
        axis: 'x',
        cornerRadius: 0.003 * S,
        cornerSegments: 2,
        bevelDepth: 0.0022 * S,
        bevelSegments: 2,
        smoothBevel: true
    }));
    const noriMesh = markNamedPart(makeMesh('onigiri_nori_wrap', noriGeo, matNori));
    noriMesh.position.set(L.onigiriX, 0, L.onigiriZ);
    animGroup.add(noriMesh);
    noriGeo.dispose();

    const ribGeo = makeRoundedBox(L.noriW * 0.94, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    for (const [side, sz] of [['f', zNoriOut + 0.002 * S], ['b', -(zNoriOut + 0.002 * S)]]) {
        const rib = makeMesh(`onigiri_nori_top_rib_${side}`, ribGeo, matNori);
        rib.position.set(L.onigiriX, yNoriTop - 0.008 * S, L.onigiriZ + sz);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const dSeal = Math.min(L.noriW * 0.56, L.noriH * 0.50);
    mountSurfaceDecal('onigiri_nori_seal_decal', noriMesh, matSealDecal, [dSeal, dSeal], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        offsetUV: [0, -0.004 * S],
        conformToSurface: 'auto'
    });

    // ---- 4. Hero Apex Filling Peek & Shiso Garnish Sprig ----
    const fillCoreGeo = makeSmoothBlob(0.032 * S, {
        wSeg: 12, hSeg: 9, amp: 0.16, freq: 3.4, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.95, seed: 51
    });
    const fillCore = markNamedPart(makeMesh('onigiri_filling_core', fillCoreGeo, matFilling));
    fillCore.position.set(L.onigiriX, L.apexY - 0.015 * S, L.onigiriZ + 0.006 * S);
    animGroup.add(fillCore);
    fillCoreGeo.dispose();

    const glazeCapGeo = makeSmoothBlob(0.022 * S, {
        wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 1.30, scaleY: 0.52, scaleZ: 0.90, seed: 63
    });
    const glazeCap = makeMesh('onigiri_filling_glaze', glazeCapGeo, matGlaze);
    glazeCap.position.set(L.onigiriX + 0.004 * S, L.apexY - 0.002 * S, L.onigiriZ + 0.010 * S);
    animGroup.add(glazeCap);
    glazeCapGeo.dispose();

    const chunkDefs = [
        [1, -0.022 * S, -0.012 * S, 0.012 * S, 0.015 * S, 71],
        [2, 0.024 * S, -0.014 * S, 0.008 * S, 0.014 * S, 79],
        [3, -0.006 * S, -0.016 * S, -0.015 * S, 0.015 * S, 83]
    ];
    for (const [ci, dx, dy, dz, rChunk, seedVal] of chunkDefs) {
        const cg = makeSmoothBlob(rChunk, { wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.8, scaleX: 1.15, scaleY: 0.80, scaleZ: 0.92, seed: seedVal });
        const cm = makeMesh(`onigiri_filling_chunk_${ci}`, cg, matFilling);
        cm.position.set(L.onigiriX + dx, L.apexY + dy, L.onigiriZ + dz);
        cm.rotation.set((rand() - 0.5) * 0.25, rand() * Math.PI, (rand() - 0.5) * 0.25);
        animGroup.add(cm);
        cg.dispose();
    }

    const crownLeafGeo = makeCurvedPatch(0.044 * S, 0.036 * S, 0.004 * S, 0.35, 0.28, { segX: 6, segY: 5, oval: 0.82 });
    const crownLeaf = makeMesh('onigiri_crown_shiso_leaf', crownLeafGeo, matLeaf);
    crownLeaf.position.set(L.onigiriX + 0.024 * S, L.apexY - 0.004 * S, L.onigiriZ - 0.014 * S);
    crownLeaf.rotation.set(-0.35, 0.45, -0.42);
    animGroup.add(crownLeaf);
    crownLeafGeo.dispose();

    // ---- 5. Toasted Sesame Seeds (Front & Back Faces for 360 Polish) ----
    const seedGeo = makeSmoothBlob(0.0055 * S, { wSeg: 6, hSeg: 5, amp: 0.05, scaleX: 0.65, scaleY: 1.35, scaleZ: 0.55, seed: 97 });
    const seedCoords = [
        [-0.068, 0.44, 1], [0.064, 0.48, 1], [-0.032, 0.74, 1], [0.038, 0.70, 1],
        [-0.062, 0.46, -1], [0.068, 0.52, -1], [-0.028, 0.72, -1], [0.030, 0.66, -1]
    ];
    for (let i = 0; i < seedCoords.length; i++) {
        const [sx, syFrac, zSign] = seedCoords[i];
        const seedMesh = makeMesh(`onigiri_sesame_${i + 1}`, seedGeo, matSesame);
        const zSurface = zSign * (L.riceHalfZ - 0.002 * S);
        seedMesh.position.set(L.onigiriX + sx * S, L.onigiriBaseY + L.riceBevel + L.riceH * syFrac, L.onigiriZ + zSurface);
        seedMesh.rotation.set(0.12 * zSign, 0, (rand() - 0.5) * 1.4);
        animGroup.add(seedMesh);
    }
    seedGeo.dispose();

    // ---- 6. Optional Culinary Garnish: Shoyu Dish, Chopsticks & Takuan Pickles ----
    if (L.hasGarnish) {
        const dishBaseY = L.hasPlatter ? L.boardTopY - 0.001 * S : 0;
        const dishProfile = [
            [0, 0],
            [L.rDish * 0.68, 0],
            [L.rDish * 0.72, L.dishH * 0.22],
            [L.rDish, L.dishH * 0.88],
            [L.rDish * 0.96, L.dishH],
            [L.rDish * 0.84, L.dishH],
            [L.rDish * 0.66, L.dishH * 0.30],
            [0, L.dishH * 0.28]
        ];
        const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishProfile, 18));
        const dishMesh = markNamedPart(makeMesh('garnish_shoyu_dish', dishGeo, matCeramic));
        dishMesh.position.set(L.dishX, dishBaseY, L.dishZ);
        animGroup.add(dishMesh);
        dishGeo.dispose();

        const soyY = L.dishH * 0.64;
        const soyGeo = makeLatheProfile([
            [0, L.dishH * 0.30],
            [L.rDish * 0.62, L.dishH * 0.30],
            [L.rDish * 0.78, soyY],
            [0, soyY]
        ], 16);
        const soyMesh = makeMesh('garnish_shoyu_liquid', soyGeo, matSoySauce, false);
        soyMesh.position.set(L.dishX, dishBaseY, L.dishZ);
        animGroup.add(soyMesh);
        soyGeo.dispose();

        // Ceramic chopstick rest (hashioki) + twin tapered bamboo chopsticks
        const restH = 0.015 * S;
        const restX = -0.015 * S;
        const restZ = 0.112 * S;
        const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, restH, 0.044 * S, 0.005 * S, 2, 2.4));
        const restMesh = markNamedPart(makeMesh('garnish_chopstick_rest', restGeo, matCeramic));
        restMesh.position.set(restX, dishBaseY + restH * 0.5, restZ);
        animGroup.add(restMesh);
        restGeo.dispose();

        const stickY = dishBaseY + restH + 0.003 * S;
        const stickGeo = makeTaperedTube(
            [[-0.175 * S, 0, 0], [0.075 * S, 0, 0]],
            [0.0052 * S, 0.0024 * S],
            8,
            8
        );
        for (const [si, zOff, yawOff] of [[1, -0.008 * S, 0.018], [2, 0.008 * S, -0.014]]) {
            const stick = makeMesh(`garnish_chopstick_${si}`, stickGeo, matWood);
            stick.position.set(0, stickY, restZ + zOff);
            stick.rotation.y = yawOff;
            animGroup.add(stick);
        }
        stickGeo.dispose();

        // Pickled yellow takuan radish slices on back-right for rich top-down & back-3/4 color pop
        const pickleGeo = makeLatheProfile([
            [0, 0],
            [0.024 * S, 0],
            [0.025 * S, 0.009 * S],
            [0.023 * S, 0.012 * S],
            [0, 0.012 * S]
        ], 12);
        const pickleDefs = [
            [1, 0.118 * S, dishBaseY, -0.082 * S, 0.04, 0.3, -0.05],
            [2, 0.146 * S, dishBaseY + 0.007 * S, -0.076 * S, -0.14, 1.1, 0.22]
        ];
        for (const [pi, px, py, pz, rx, ry, rz] of pickleDefs) {
            const pk = makeMesh(`garnish_takuan_slice_${pi}`, pickleGeo, matPickle);
            pk.position.set(px, py, pz);
            pk.rotation.set(rx, ry, rz);
            animGroup.add(pk);
        }
        pickleGeo.dispose();

        const sideLeafGeo = makeCurvedPatch(0.068 * S, 0.056 * S, 0.004 * S, 0.25, 0.18, { segX: 6, segY: 5, oval: 0.85 });
        const sideLeaf = makeMesh('garnish_side_shiso_leaf', sideLeafGeo, matLeaf);
        sideLeaf.position.set(0.105 * S, dishBaseY + 0.008 * S, -0.092 * S);
        sideLeaf.rotation.set(-Math.PI * 0.46, 0.55, 0.12);
        animGroup.add(sideLeaf);
        sideLeafGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [L.onigiriX, L.pickupCenterY, L.onigiriZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_onigiri_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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