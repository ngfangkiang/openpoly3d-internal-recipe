// Asset: sushi_roll | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'sushi_roll',
    name: 'Artisan Maki Sushi Roll',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['sushi', 'roll', 'maki', 'food', 'japanese', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavorStyle: { type: 'select', group: 'style', default: 'salmon_avocado', options: ['salmon_avocado', 'tuna_cucumber', 'dragon_eel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pieceCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        rollRadius: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasGarnishSet: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Salmon Maki Platter',
            values: { flavorStyle: 'salmon_avocado', accentColor: '', pieceCount: 4, rollRadius: 1.0, hasGarnishSet: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tuna Bite Duo',
            values: { flavorStyle: 'tuna_cucumber', accentColor: '', pieceCount: 2, rollRadius: 0.85, hasGarnishSet: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Dragon Feast',
            values: { flavorStyle: 'dragon_eel', accentColor: '', pieceCount: 6, rollRadius: 1.15, hasGarnishSet: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Izakaya Lantern Glow',
            values: { flavorStyle: 'salmon_avocado', accentColor: '#FF9E2C', pieceCount: 4, rollRadius: 1.05, hasGarnishSet: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Bare Tekka Trio',
            values: { flavorStyle: 'tuna_cucumber', accentColor: '#FF4F5E', pieceCount: 3, rollRadius: 1.10, hasGarnishSet: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['ramen_noodle_bowl', 'bento_lunch_box', 'matcha_tea_set', 'onigiri_rice_ball'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeSubdividedSheet, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavorStyle = pick(options.flavorStyle, ['salmon_avocado', 'tuna_cucumber', 'dragon_eel'], 'salmon_avocado');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pieceCount = clampInt(options.pieceCount, 2, 6, 4);
    const rollRadius = clamp(options.rollRadius, 0.85, 1.20, 1.0);
    const hasGarnishSet = options.hasGarnishSet !== undefined ? Boolean(options.hasGarnishSet) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavorStyle, accentColor, pieceCount, rollRadius, hasGarnishSet, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        salmon_avocado: { fish: '#F47A54', veg: '#78B844', tamago: '#F6D05C', roe: '#FF5E2B', lacquer: '#A82828' },
        tuna_cucumber: { fish: '#C8353B', veg: '#4C9E48', tamago: '#FFF1C9', roe: '#FF4F5E', lacquer: '#2A3342' },
        dragon_eel: { fish: '#8C4A27', veg: '#82BF46', tamago: '#F2C14E', roe: '#FF9E2C', lacquer: '#3B2820' }
    };
    const pal = PALETTES[flavorStyle] || PALETTES.salmon_avocado;
    const roeHex = resolveHex(accentColor, pal.roe);

    const rows = pieceCount >= 5 ? 2 : 1;
    const cols = Math.ceil(pieceCount / rows);
    const rRoll = 0.044 * rollRadius * S;
    const rollH = 0.056 * S;
    const pitchX = rRoll * 2.28;
    const pitchZ = rRoll * 2.24;
    const rowW = (cols - 1) * pitchX + rRoll * 2;
    const rollsZSpan = (rows - 1) * pitchZ + rRoll * 2;
    const boardW = Math.max(0.32 * S, rowW + 0.14 * S);
    const backMargin = 0.042 * S;
    const rDish = 0.038 * S;
    const dishH = 0.022 * S;
    const frontZone = hasGarnishSet ? (0.018 * S + rDish * 2 + 0.048 * S) : 0.046 * S;
    const boardD = backMargin + rollsZSpan + frontZone;
    const footH = 0.032 * S;
    const boardH = 0.024 * S;
    const deckY = footH + boardH - 0.008 * S;
    const rollsBackZ = -boardD * 0.5 + backMargin;
    const rollsCenterZ = rollsBackZ + rollsZSpan * 0.5;
    const rollsFrontZ = rollsBackZ + rollsZSpan;

    const L = strictLayout({
        S, rows, cols, rRoll, rollH, pitchX, pitchZ, rowW, rollsZSpan,
        boardW, boardD, footH, boardH, deckY, rollsBackZ, rollsCenterZ, rollsFrontZ,
        rDish, dishH, rWasabi: 0.020 * S, rRoe: 0.0072 * S,
        rChopBase: 0.0046 * S, rChopTip: 0.0022 * S, chopLen: Math.min(boardW * 0.82, 0.34 * S)
    });

    const matWood = makeMat('mat_geta_wood', 'wood_natural', {
        color: '#D8A972', roughness: 0.74, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matWoodDark = makeMat('mat_geta_wood_dark', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.78, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
    });
    const matLacquer = makeMat('mat_board_lacquer', 'secondary_trim', {
        color: pal.lacquer, roughness: 0.22, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.16
    });
    const matLeaf = makeMat('mat_sasa_leaf', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.46, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matNori = makeMat('mat_sushi_nori', 'organic_skin', {
        color: '#1E2C22', roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matRice = makeMat('mat_sushi_rice', 'organic_skin', {
        color: '#FFF6E5', roughness: 0.56, metalness: 0.01, aoMode: 'warm'
    });
    const matFish = makeMat('mat_sushi_fish', 'organic_skin', {
        color: pal.fish, roughness: 0.16, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matVeg = makeMat('mat_sushi_veg', 'organic_skin', {
        color: pal.veg, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matTamago = makeMat('mat_sushi_tamago', 'secondary_trim', {
        color: pal.tamago, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matRoe = makeMat('mat_sushi_roe', 'emissive_core', {
        color: roeHex, roughness: 0.10, metalness: 0.06,
        emissive: roeHex, emissiveIntensity: nightMode ? 1.15 : 0.14,
        dayEmissive: roeHex, dayEmissiveIntensity: 0.14,
        nightEmissive: roeHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matCeramic = makeMat('mat_ceramic_dish', 'stone_mineral', {
        color: '#2B303A', roughness: 0.18, metalness: 0.08, clearcoat: 0.70, clearcoatRoughness: 0.12
    });
    const matSoy = makeMat('mat_soy_sauce', 'glass_clear', {
        color: '#24110B', roughness: 0.08, metalness: 0.12, transparent: false, depthWrite: true
    });
    const matWasabi = makeMat('mat_wasabi', 'organic_skin', {
        color: '#78B844', roughness: 0.64, metalness: 0.01, aoMode: 'warm'
    });
    const matGinger = makeMat('mat_ginger', 'organic_skin', {
        color: '#F2A2A8', roughness: 0.30, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_chopstick_band', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });

    const matStamp = makeCanvasDecal('mat_board_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
        ctx.lineWidth = w * 0.025;
        ctx.stroke();
        ctx.fillStyle = '#6E4726';
        ctx.font = `bold ${Math.round(w * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('寿', w * 0.5, h * 0.52, w * 0.54);
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavorStyle] || PALETTES.salmon_avocado;
        const g = rHex(applied.accentColor, p.roe);
        if (matByName.mat_sushi_fish) matByName.mat_sushi_fish.color.set(p.fish);
        if (matByName.mat_sushi_veg) matByName.mat_sushi_veg.color.set(p.veg);
        if (matByName.mat_sushi_tamago) matByName.mat_sushi_tamago.color.set(p.tamago);
        if (matByName.mat_board_lacquer) matByName.mat_board_lacquer.color.set(p.lacquer);
        if (matByName.mat_sushi_roe) {
            matByName.mat_sushi_roe.color.set(g);
            setDayEmissive(matByName.mat_sushi_roe, g, 0.14);
            setNightEmissive(matByName.mat_sushi_roe, g, 1.15);
        }
    });

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.008 * S, 2, 2.35));
    const boardMesh = markNamedPart(makeMesh('geta_board', boardGeo, matWood));
    boardMesh.position.set(0, L.deckY - L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const footW = 0.036 * S;
    const footD = L.boardD * 0.84;
    const footOffsetX = L.boardW * 0.34;
    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(footW, L.footH, footD, 0.006 * S, 2, 2.25, 0.90));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const foot = markNamedPart(makeMesh(`geta_foot_${tag}`, footGeo, matWoodDark));
        foot.position.set(sgn * footOffsetX, L.footH * 0.5, 0);
        animGroup.add(foot);
    }
    footGeo.dispose();

    const braceGeo = makeRoundedBox(footOffsetX * 2 - footW * 0.5, 0.012 * S, 0.028 * S, 0.003 * S, 1, 2.3);
    const brace = makeMesh('geta_under_brace', braceGeo, matWoodDark);
    brace.position.set(0, L.footH * 0.66, 0);
    animGroup.add(brace);
    braceGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.boardH * 0.72, L.boardD * 0.94, 0.003 * S, 1, 2.4));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const trim = makeMesh(`geta_side_trim_${tag}`, trimGeo, matLacquer);
        trim.position.set(sgn * (L.boardW * 0.5 + 0.002 * S), L.deckY - L.boardH * 0.5, 0);
        animGroup.add(trim);
    }
    trimGeo.dispose();

    const stampSize = 0.036 * S;
    mountSurfaceDecal('board_brand_stamp', boardMesh, matStamp, [stampSize, stampSize], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        offsetUV: [L.boardW * 0.5 - 0.028 * S, L.boardD * 0.5 - 0.028 * S],
        parent: animGroup
    });

    const leafW = L.rowW + 0.028 * S;
    const leafD = L.rollsZSpan + 0.024 * S;
    const leafGeo = makeSubdividedSheet(leafW, leafD, 0.004 * S, {
        segX: 8, segY: 6, topWidthRatio: 0.88, bottomWidthRatio: 0.94, curveZ: 0.003 * S, centered: true
    });
    const leafMesh = markNamedPart(makeMesh('sasa_bamboo_leaf', leafGeo, matLeaf));
    leafMesh.rotation.x = -Math.PI * 0.5;
    leafMesh.position.set(0, L.deckY + 0.0025 * S, L.rollsCenterZ);
    animGroup.add(leafMesh);
    leafGeo.dispose();

    const noriGeo = makeLatheProfile([
        [0, 0],
        [L.rRoll * 0.92, 0],
        [L.rRoll * 0.99, L.rollH * 0.14],
        [L.rRoll * 1.03, L.rollH * 0.50],
        [L.rRoll * 0.99, L.rollH * 0.86],
        [L.rRoll * 0.92, L.rollH],
        [0, L.rollH]
    ], 16);
    const riceGeo = makeLatheProfile([
        [0, -0.002 * S],
        [L.rRoll * 0.86, -0.002 * S],
        [L.rRoll * 0.92, L.rollH * 0.12],
        [L.rRoll * 0.92, L.rollH * 0.88],
        [L.rRoll * 0.86, L.rollH + 0.0045 * S],
        [0, L.rollH + 0.0065 * S]
    ], 16);
    const fishGeo = makeSmoothBlob(L.rRoll * 0.34, {
        wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.2, scaleX: 1.05, scaleY: 0.42, scaleZ: 0.85, seed: 11
    });
    const vegGeo = makeRoundedBox(L.rRoll * 0.44, L.rollH * 0.30, L.rRoll * 0.34, 0.004 * S, 2, 2.3);
    const tamagoGeo = makeRoundedBox(L.rRoll * 0.36, L.rollH * 0.26, L.rRoll * 0.30, 0.003 * S, 1, 2.35);
    const roeGeo = new THREE.SphereGeometry(L.rRoe, 8, 6);

    let placed = 0;
    for (let r = 0; r < L.rows; r++) {
        const remaining = pieceCount - placed;
        const rowCols = r === L.rows - 1 ? remaining : L.cols;
        const zPos = L.rollsBackZ + L.rRoll + r * L.pitchZ;
        const startX = -((rowCols - 1) * L.pitchX) * 0.5;
        for (let c = 0; c < rowCols; c++) {
            placed += 1;
            const xPos = startX + c * L.pitchX;
            const yawJit = (rand() - 0.5) * 0.12;
            const tiltX = (rand() - 0.5) * 0.04;
            const tiltZ = (rand() - 0.5) * 0.04;

            const pieceGrp = new THREE.Group();
            pieceGrp.name = `sushi_piece_${placed}`;
            pieceGrp.position.set(xPos, L.deckY + 0.001 * S, zPos);
            pieceGrp.rotation.set(tiltX, yawJit, tiltZ);

            pieceGrp.add(markNamedPart(makeMesh(`sushi_nori_${placed}`, noriGeo, matNori)));
            pieceGrp.add(makeMesh(`sushi_rice_${placed}`, riceGeo, matRice));

            const fish = makeMesh(`sushi_fish_${placed}`, fishGeo, matFish);
            fish.position.set(-L.rRoll * 0.16, L.rollH + 0.004 * S, L.rRoll * 0.10);
            pieceGrp.add(fish);

            const veg = makeMesh(`sushi_veg_${placed}`, vegGeo, matVeg);
            veg.position.set(L.rRoll * 0.24, L.rollH + 0.002 * S, -L.rRoll * 0.14);
            veg.rotation.y = 0.42;
            pieceGrp.add(veg);

            const tamago = makeMesh(`sushi_tamago_${placed}`, tamagoGeo, matTamago);
            tamago.position.set(-L.rRoll * 0.14, L.rollH + 0.0015 * S, -L.rRoll * 0.24);
            tamago.rotation.y = -0.35;
            pieceGrp.add(tamago);

            for (const [ri, rx, rz, rs] of [
                [1, 0.22, 0.24, 1.0],
                [2, 0.04, 0.30, 0.86]
            ]) {
                const roe = makeMesh(`sushi_roe_${placed}_${ri}`, roeGeo, matRoe);
                roe.position.set(L.rRoll * rx, L.rollH + 0.0085 * S, L.rRoll * rz);
                roe.scale.setScalar(rs);
                pieceGrp.add(roe);
            }

            animGroup.add(pieceGrp);
        }
    }
    noriGeo.dispose();
    riceGeo.dispose();
    fishGeo.dispose();
    vegGeo.dispose();
    tamagoGeo.dispose();
    roeGeo.dispose();

    if (hasGarnishSet) {
        const dishX = L.boardW * 0.5 - L.rDish - 0.022 * S;
        const dishZ = L.rollsFrontZ + 0.016 * S + L.rDish;
        const dishGeo = makeLatheProfile([
            [0, 0],
            [L.rDish * 0.64, 0],
            [L.rDish * 0.94, L.dishH * 0.45],
            [L.rDish, L.dishH],
            [L.rDish * 0.84, L.dishH],
            [L.rDish * 0.56, 0.007 * S],
            [0, 0.007 * S]
        ], 16);
        const dishMesh = markNamedPart(makeMesh('soy_sauce_dish', dishGeo, matCeramic));
        dishMesh.position.set(dishX, L.deckY - 0.002 * S, dishZ);
        animGroup.add(dishMesh);
        dishGeo.dispose();

        const soyGeo = makeLatheProfile([
            [0, 0.007 * S],
            [L.rDish * 0.55, 0.007 * S],
            [L.rDish * 0.74, L.dishH * 0.68],
            [0, L.dishH * 0.68]
        ], 14);
        const soyMesh = makeMesh('soy_sauce_pool', soyGeo, matSoy, false);
        soyMesh.position.set(dishX, L.deckY - 0.002 * S, dishZ);
        animGroup.add(soyMesh);
        soyGeo.dispose();

        const wasabiX = -L.boardW * 0.5 + 0.048 * S;
        const wasabiZ = L.rollsFrontZ + 0.032 * S;
        const wasabiGeo = makeSmoothBlob(L.rWasabi, {
            wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.1, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.05, seed: 27
        });
        const wasabiMesh = markNamedPart(makeMesh('wasabi_mound', wasabiGeo, matWasabi));
        wasabiMesh.position.set(wasabiX, L.deckY + L.rWasabi * 0.52, wasabiZ);
        animGroup.add(wasabiMesh);
        wasabiGeo.dispose();

        const gingerX = wasabiX + 0.054 * S;
        const gingerZ = L.rollsFrontZ + 0.036 * S;
        const petalGeo = makeCurvedPatch(0.036 * S, 0.022 * S, 0.0035 * S, 0.45, 0.25, { segX: 6, segY: 4, oval: 0.85 });
        for (const [gi, gx, gy, gz, ry, rx] of [
            [1, -0.006, 0.005, -0.004, 0.25, -0.95],
            [2, 0.004, 0.011, 0.002, -0.20, -1.05],
            [3, 0.010, 0.017, 0.008, 0.55, -0.88]
        ]) {
            const petal = makeMesh(`ginger_petal_${gi}`, petalGeo, matGinger);
            petal.position.set(gingerX + gx * S, L.deckY + gy * S, gingerZ + gz * S);
            petal.rotation.set(rx, ry, 0.15);
            animGroup.add(petal);
        }
        petalGeo.dispose();

        const chopZ = dishZ + L.rDish + 0.020 * S;
        const restX = -L.chopLen * 0.28;
        const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.040 * S, 0.005 * S, 2, 2.35));
        const restMesh = markNamedPart(makeMesh('chopstick_rest', restGeo, matLacquer));
        restMesh.position.set(restX, L.deckY + 0.005 * S, chopZ);
        animGroup.add(restMesh);
        restGeo.dispose();

        const chopGeo = makeLatheProfile([
            [0, 0],
            [L.rChopBase, 0],
            [L.rChopBase * 0.92, L.chopLen * 0.35],
            [L.rChopTip, L.chopLen],
            [0, L.chopLen]
        ], 10);
        const bandGeo = makeLatheProfile([
            [0, L.chopLen * 0.08],
            [L.rChopBase * 1.12, L.chopLen * 0.08],
            [L.rChopBase * 1.10, L.chopLen * 0.16],
            [0, L.chopLen * 0.16]
        ], 10);

        for (const [ci, dz, yaw] of [[1, -0.009, 0.018], [2, 0.009, -0.014]]) {
            const chopGrp = new THREE.Group();
            chopGrp.name = `chopstick_assembly_${ci}`;
            chopGrp.position.set(-L.chopLen * 0.5, L.deckY + 0.0155 * S, chopZ + dz * S);
            chopGrp.rotation.set(0, yaw, -Math.PI * 0.5);
            chopGrp.add(makeMesh(`bamboo_chopstick_${ci}`, chopGeo, matWood));
            chopGrp.add(makeMesh(`chopstick_brass_band_${ci}`, bandGeo, matBrass));
            animGroup.add(chopGrp);
        }
        chopGeo.dispose();
        bandGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.deckY + L.rollH * 0.5, L.rollsCenterZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sushi_platter', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}