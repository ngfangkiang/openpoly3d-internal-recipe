// Asset: lasagna | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Culinary layered lasagna on a glazed trattoria plate & rustic oak serving board with optional basil, tomatoes & fork.
export const meta = {
    id: 'lasagna',
    name: 'Baked Layered Lasagna',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['lasagna', 'pasta', 'italian', 'food', 'meal', 'baked', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bolognese', options: ['bolognese', 'spinach_ricotta', 'truffle_white'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        layerCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        hasGarnishAndUtensil: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Bolognese', values: { colorway: 'bolognese', accentColor: '', layerCount: 4, hasGarnishAndUtensil: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bistro Lunch Slice', values: { colorway: 'bolognese', accentColor: '#C93B4B', layerCount: 3, hasGarnishAndUtensil: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Nonna Feast Stack', values: { colorway: 'spinach_ricotta', accentColor: '', layerCount: 5, hasGarnishAndUtensil: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Candlelit Trattoria', values: { colorway: 'bolognese', accentColor: '#FF9E2C', layerCount: 4, hasGarnishAndUtensil: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Truffle White Bake', values: { colorway: 'truffle_white', accentColor: '#D4A24C', layerCount: 4, hasGarnishAndUtensil: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['garlic_bread_basket', 'margherita_pizza_slice', 'spaghetti_meatballs_bowl', 'tiramisu_cake_slice'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeSmoothBlob,
        makeTaperedTube, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bolognese', 'spinach_ricotta', 'truffle_white'], 'bolognese');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const layerCount = clampInt(options.layerCount, 3, 5, 4);
    const hasGarnishAndUtensil = options.hasGarnishAndUtensil !== undefined ? Boolean(options.hasGarnishAndUtensil) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, layerCount, hasGarnishAndUtensil, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        bolognese: {
            pasta: '#F2C97D',
            ragu: '#A62B20',
            bechamel: '#FFF3DC',
            cheese: '#F6D68B',
            blister: '#B55D1E',
            plate: '#F5EFE2',
            rim: '#C93B4B',
            board: '#8C5C34'
        },
        spinach_ricotta: {
            pasta: '#E8C678',
            ragu: '#3A7D44',
            bechamel: '#FCF7EC',
            cheese: '#F4DA92',
            blister: '#AE6322',
            plate: '#F2F4EC',
            rim: '#3B8C5A',
            board: '#7F522E'
        },
        truffle_white: {
            pasta: '#ECD193',
            ragu: '#7A5B44',
            bechamel: '#FFF8EA',
            cheese: '#F3DFAC',
            blister: '#A66A2B',
            plate: '#EDEAE4',
            rim: '#D4A24C',
            board: '#6E4726'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bolognese;
    const rimHex = resolveHex(accentColor, pal.rim);
    const glowHex = resolveHex(accentColor, '#FF9E2C');

    const boardH = 0.022 * S;
    const plateH = 0.036 * S;
    const plateRecess = 0.016 * S;
    const plateFloorY = boardH - 0.003 * S + plateH - plateRecess;
    const pastaH = 0.0085 * S;
    const raguH = 0.0115 * S;
    const bechamelH = 0.0065 * S;
    const layerPitch = pastaH + raguH + bechamelH - 0.004 * S;
    const stackBaseY = plateFloorY + 0.003 * S;
    const stackTopY = stackBaseY + layerCount * layerPitch + pastaH;

    const L = strictLayout({
        S,
        layerCount,
        boardW: 0.44 * S,
        boardH,
        boardD: 0.32 * S,
        plateX: -0.025 * S,
        plateW: 0.33 * S,
        plateH,
        plateD: 0.25 * S,
        plateBorder: 0.028 * S,
        plateRecess,
        plateFloorY,
        sliceW: 0.215 * S,
        sliceD: 0.165 * S,
        pastaH,
        raguH,
        bechamelH,
        layerPitch,
        stackBaseY,
        stackTopY,
        cheeseH: 0.022 * S,
        forkX: 0.178 * S,
        rTomato: 0.022 * S,
        rRivet: 0.0055 * S,
        rWarmer: 0.013 * S,
        centerY: (stackBaseY + stackTopY) * 0.5
    });

    const matBoard = makeMat('mat_lasagna_board', 'wood_natural', {
        color: pal.board, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matPlate = makeMat('mat_lasagna_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.15, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.14
    });
    const matPlateRim = makeMat('mat_lasagna_plate_rim', 'secondary_trim', {
        color: rimHex, roughness: 0.18, metalness: 0.05
    });
    const matPasta = makeMat('mat_lasagna_pasta', 'organic_skin', {
        color: pal.pasta, roughness: 0.72, metalness: 0.0, aoMode: 'warm'
    });
    const matRagu = makeMat('mat_lasagna_ragu', 'organic_skin', {
        color: pal.ragu, roughness: 0.18, metalness: 0.02, aoMode: 'warm'
    });
    const matBechamel = makeMat('mat_lasagna_bechamel', 'organic_skin', {
        color: pal.bechamel, roughness: 0.44, metalness: 0.0, aoMode: 'warm'
    });
    const matCheese = makeMat('mat_lasagna_cheese', 'organic_skin', {
        color: pal.cheese, roughness: 0.22, metalness: 0.02, aoMode: 'warm'
    });
    const matBlister = makeMat('mat_lasagna_blister', 'organic_skin', {
        color: pal.blister, roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matBasil = makeMat('mat_lasagna_basil', 'organic_skin', {
        color: '#2F8A44', roughness: 0.46, metalness: 0.0, aoMode: 'warm'
    });
    const matTomato = makeMat('mat_lasagna_tomato', 'organic_skin', {
        color: '#D62D24', roughness: 0.14, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_lasagna_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_lasagna_steel', 'metal_hardware', {
        color: '#C2CDD8', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });
    const matWarmerGlow = makeMat('mat_lasagna_warmer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const plaqueDecalMat = makeCanvasDecal('mat_lasagna_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2414';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = Math.max(4, h * 0.08);
        ctx.strokeRect(w * 0.04, h * 0.12, w * 0.92, h * 0.76);
        ctx.fillStyle = '#FFF3DC';
        ctx.font = `bold ${Math.round(h * 0.46)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TRATTORIA', w * 0.5, h * 0.52, w * 0.82);
    }, { width: 256, height: 64, roughness: 0.35, metalness: 0.25, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bolognese;
        const rColor = rHex(applied.accentColor, p.rim);
        const gColor = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_lasagna_board) matByName.mat_lasagna_board.color.set(p.board);
        if (matByName.mat_lasagna_plate) matByName.mat_lasagna_plate.color.set(p.plate);
        if (matByName.mat_lasagna_plate_rim) matByName.mat_lasagna_plate_rim.color.set(rColor);
        if (matByName.mat_lasagna_pasta) matByName.mat_lasagna_pasta.color.set(p.pasta);
        if (matByName.mat_lasagna_ragu) matByName.mat_lasagna_ragu.color.set(p.ragu);
        if (matByName.mat_lasagna_bechamel) matByName.mat_lasagna_bechamel.color.set(p.bechamel);
        if (matByName.mat_lasagna_cheese) matByName.mat_lasagna_cheese.color.set(p.cheese);
        if (matByName.mat_lasagna_blister) matByName.mat_lasagna_blister.color.set(p.blister);
        if (matByName.mat_lasagna_warmer_glow) {
            matByName.mat_lasagna_warmer_glow.color.set(gColor);
            setDayEmissive(matByName.mat_lasagna_warmer_glow, gColor, 0.15);
            setNightEmissive(matByName.mat_lasagna_warmer_glow, gColor, 1.35);
        }
    });

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.008 * S, 2, 2.35));
    const boardMesh = markNamedPart(makeMesh('serving_wood_board', boardGeo, matBoard));
    boardMesh.position.set(0, L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'r' : 'l';
        const handlePts = [
            [sgn * (L.boardW * 0.5 - 0.010 * S), L.boardH * 0.54, -0.056 * S],
            [sgn * (L.boardW * 0.5 + 0.026 * S), L.boardH * 0.62, -0.042 * S],
            [sgn * (L.boardW * 0.5 + 0.032 * S), L.boardH * 0.64, 0],
            [sgn * (L.boardW * 0.5 + 0.026 * S), L.boardH * 0.62, 0.042 * S],
            [sgn * (L.boardW * 0.5 - 0.010 * S), L.boardH * 0.54, 0.056 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.0068 * S, 12, 8);
        animGroup.add(markNamedPart(makeMesh(`board_handle_${tag}`, handleGeo, matBrass)));
        handleGeo.dispose();

        for (const [ri, rz] of [-0.056 * S, 0.056 * S].entries()) {
            const rv = makeMesh(`board_handle_rivet_${tag}_${ri + 1}`, rivetGeo, matBrass);
            rv.position.set(sgn * (L.boardW * 0.5 - 0.003 * S), L.boardH * 0.54, rz);
            animGroup.add(rv);
        }
    }
    rivetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.015 * S, 0.012 * S, 0.003 * S, 1, 2.3));
    const plaqueMesh = markNamedPart(makeMesh('board_front_plaque', plaqueGeo, matBrass));
    plaqueMesh.position.set(L.plateX, L.boardH * 0.52, L.boardD * 0.5 + 0.001 * S);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('board_plaque_decal', plaqueMesh, plaqueDecalMat, [0.082 * S, 0.012 * S], {
        face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rWarmer * 2.3, 0.010 * S, L.rWarmer * 2.3, 0.004 * S, 2, 2.4));
    const bezelMesh = makeMesh('board_warmer_bezel', bezelGeo, matBrass);
    bezelMesh.position.set(L.boardW * 0.39, L.boardH + 0.002 * S, L.boardD * 0.38);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const warmerGeo = makeSmoothBlob(L.rWarmer * 0.85, { wSeg: 12, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 0.55, scaleZ: 1.0, seed: 11 });
    const warmerMesh = markNamedPart(makeMesh('board_warmer_glow', warmerGeo, matWarmerGlow, false));
    warmerMesh.position.set(L.boardW * 0.39, L.boardH + 0.008 * S, L.boardD * 0.38);
    animGroup.add(warmerMesh);
    warmerGeo.dispose();

    const plateGeo = makeRecessedPanel(L.plateW, L.plateH, L.plateD, L.plateBorder, L.plateRecess, 0.005 * S, { upAxis: '+y' });
    const plateMesh = markNamedPart(makeMesh('ceramic_serving_plate', plateGeo, matPlate));
    plateMesh.position.set(L.plateX, L.boardH - 0.003 * S + L.plateH * 0.5, 0);
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const rimPts = [
        [L.plateX - L.plateW * 0.45, L.boardH - 0.003 * S + L.plateH + 0.001 * S, -L.plateD * 0.44],
        [L.plateX + L.plateW * 0.45, L.boardH - 0.003 * S + L.plateH + 0.001 * S, -L.plateD * 0.44],
        [L.plateX + L.plateW * 0.45, L.boardH - 0.003 * S + L.plateH + 0.001 * S, L.plateD * 0.44],
        [L.plateX - L.plateW * 0.45, L.boardH - 0.003 * S + L.plateH + 0.001 * S, L.plateD * 0.44]
    ];
    const rimGeo = makeTaperedTube(rimPts, 0.0042 * S, 24, 6, { closed: true });
    animGroup.add(makeMesh('ceramic_plate_rim_stripe', rimGeo, matPlateRim));
    rimGeo.dispose();

    const poolGeo = makeSmoothBlob(0.118 * S, { wSeg: 16, hSeg: 10, amp: 0.08, freq: 3.1, scaleX: 1.08, scaleY: 0.065, scaleZ: 0.88, seed: 7 });
    const poolMesh = markNamedPart(makeMesh('plate_sauce_pool', poolGeo, matRagu));
    poolMesh.position.set(L.plateX + 0.004 * S, L.plateFloorY + 0.002 * S, 0.003 * S);
    animGroup.add(poolMesh);
    poolGeo.dispose();

    for (let i = 0; i < L.layerCount; i++) {
        const y0 = L.stackBaseY + i * L.layerPitch;
        const shrink = 1 - i * 0.022;
        const pW = L.sliceW * shrink;
        const pD = L.sliceD * shrink;
        const microYaw = (rand() - 0.5) * 0.055;

        const pastaGeo = makeRoundedBox(pW, L.pastaH, pD, 0.0032 * S, 2, 2.3);
        const pastaMesh = markNamedPart(makeMesh(`lasagna_pasta_sheet_${i + 1}`, pastaGeo, matPasta));
        pastaMesh.position.set(L.plateX, y0 + L.pastaH * 0.5, 0);
        pastaMesh.rotation.y = microYaw;
        animGroup.add(pastaMesh);
        pastaGeo.dispose();

        for (const [sideIdx, zSign] of [1, -1].entries()) {
            const rufPts = [];
            for (let k = 0; k <= 8; k++) {
                const u = k / 8;
                const rx = L.plateX + (u - 0.5) * (pW - 0.012 * S);
                const waveY = y0 + L.pastaH * 0.52 + Math.sin(u * Math.PI * 5 + i * 1.3 + sideIdx) * 0.0036 * S;
                const rz = zSign * (pD * 0.5 - 0.001 * S + Math.cos(u * Math.PI * 5 + i) * 0.0025 * S);
                rufPts.push([rx, waveY, rz]);
            }
            const rufGeo = makeTaperedTube(rufPts, 0.0042 * S, 14, 6, { profile: 'ribbon', aspect: 0.65 });
            animGroup.add(makeMesh(`lasagna_pasta_ruffle_${i + 1}_${zSign > 0 ? 'f' : 'b'}`, rufGeo, matPasta));
            rufGeo.dispose();
        }

        const raguW = pW - 0.010 * S;
        const raguD = pD - 0.010 * S;
        const raguGeo = makeRoundedBox(raguW, L.raguH, raguD, 0.004 * S, 2, 2.4);
        const raguMesh = markNamedPart(makeMesh(`lasagna_ragu_layer_${i + 1}`, raguGeo, matRagu));
        raguMesh.position.set(L.plateX, y0 + L.pastaH + L.raguH * 0.5 - 0.0015 * S, 0);
        raguMesh.rotation.y = microYaw * 0.6;
        animGroup.add(raguMesh);
        raguGeo.dispose();

        const bechW = pW - 0.018 * S;
        const bechD = pD - 0.018 * S;
        const bechGeo = makeRoundedBox(bechW, L.bechamelH, bechD, 0.0026 * S, 1, 2.3);
        const bechMesh = makeMesh(`lasagna_bechamel_layer_${i + 1}`, bechGeo, matBechamel);
        bechMesh.position.set(L.plateX, y0 + L.pastaH + L.raguH + L.bechamelH * 0.5 - 0.003 * S, 0);
        bechMesh.rotation.y = -microYaw * 0.5;
        animGroup.add(bechMesh);
        bechGeo.dispose();
    }

    const topShrink = 1 - L.layerCount * 0.022;
    const topPastaGeo = makeRoundedBox(L.sliceW * topShrink, L.pastaH, L.sliceD * topShrink, 0.0032 * S, 2, 2.3);
    const topPastaMesh = markNamedPart(makeMesh('lasagna_top_pasta_sheet', topPastaGeo, matPasta));
    topPastaMesh.position.set(L.plateX, L.stackTopY - L.pastaH * 0.5, 0);
    animGroup.add(topPastaMesh);
    topPastaGeo.dispose();

    const raguBulges = [
        [L.plateX - L.sliceW * 0.28, L.stackBaseY + L.layerPitch * 0.6, L.sliceD * 0.46, 0.015],
        [L.plateX + L.sliceW * 0.22, L.stackBaseY + L.layerPitch * 1.5, L.sliceD * 0.45, 0.014],
        [L.plateX - L.sliceW * 0.16, L.stackBaseY + L.layerPitch * 1.2, -L.sliceD * 0.45, 0.015],
        [L.plateX + L.sliceW * 0.46, L.stackBaseY + L.layerPitch * 0.8, 0.018 * S, 0.014],
        [L.plateX - L.sliceW * 0.46, L.stackBaseY + L.layerPitch * 1.7, -0.022 * S, 0.014]
    ];
    for (const [bi, [bx, by, bz, br]] of raguBulges.entries()) {
        const bGeo = makeSmoothBlob(br * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.92, seed: 21 + bi });
        const bMesh = makeMesh(`lasagna_ragu_bulge_${bi + 1}`, bGeo, matRagu);
        bMesh.position.set(bx, by, bz);
        animGroup.add(bMesh);
        bGeo.dispose();
    }

    const cheeseW = L.sliceW * topShrink + 0.008 * S;
    const cheeseD = L.sliceD * topShrink + 0.008 * S;
    const cheeseGeo = makeRoundedBox(cheeseW, L.cheeseH, cheeseD, 0.009 * S, 2, 2.45);
    const cheeseMesh = markNamedPart(makeMesh('lasagna_melted_cheese_cap', cheeseGeo, matCheese));
    cheeseMesh.position.set(L.plateX, L.stackTopY + L.cheeseH * 0.42, 0);
    animGroup.add(cheeseMesh);
    cheeseGeo.dispose();

    const cheeseTopY = L.stackTopY + L.cheeseH * 0.90;
    const blisterSpecs = [
        [-0.055, 0.032, 0.026, 1.25, 0.34, 0.95],
        [0.048, -0.026, 0.028, 1.15, 0.32, 1.10],
        [-0.012, -0.044, 0.022, 1.30, 0.30, 0.85],
        [0.058, 0.038, 0.020, 0.95, 0.34, 1.15],
        [-0.064, -0.028, 0.021, 1.10, 0.32, 0.90],
        [0.008, 0.014, 0.024, 1.18, 0.35, 1.05]
    ];
    for (const [bi, [ox, oz, br, sx, sy, sz]] of blisterSpecs.entries()) {
        const blGeo = makeSmoothBlob(br * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 41 + bi });
        const blMesh = makeMesh(`lasagna_cheese_blister_${bi + 1}`, blGeo, matBlister);
        blMesh.position.set(L.plateX + ox * S, cheeseTopY - 0.002 * S, oz * S);
        animGroup.add(blMesh);
        blGeo.dispose();
    }

    const dripSpecs = [
        { name: 'f1', pts: [[L.plateX - 0.035 * S, L.stackTopY + 0.008 * S, cheeseD * 0.44], [L.plateX - 0.038 * S, L.stackTopY - 0.018 * S, cheeseD * 0.50], [L.plateX - 0.034 * S, L.stackTopY - 0.046 * S, cheeseD * 0.49]] },
        { name: 'f2', pts: [[L.plateX + 0.044 * S, L.stackTopY + 0.008 * S, cheeseD * 0.44], [L.plateX + 0.048 * S, L.stackTopY - 0.014 * S, cheeseD * 0.50], [L.plateX + 0.046 * S, L.stackTopY - 0.034 * S, cheeseD * 0.49]] },
        { name: 'b1', pts: [[L.plateX + 0.022 * S, L.stackTopY + 0.008 * S, -cheeseD * 0.44], [L.plateX + 0.024 * S, L.stackTopY - 0.020 * S, -cheeseD * 0.50], [L.plateX + 0.020 * S, L.stackTopY - 0.044 * S, -cheeseD * 0.49]] },
        { name: 's1', pts: [[L.plateX + cheeseW * 0.44, L.stackTopY + 0.008 * S, -0.012 * S], [L.plateX + cheeseW * 0.50, L.stackTopY - 0.016 * S, -0.014 * S], [L.plateX + cheeseW * 0.49, L.stackTopY - 0.038 * S, -0.010 * S]] }
    ];
    for (const d of dripSpecs) {
        const dGeo = makeTaperedTube(d.pts, [0.011 * S, 0.0085 * S, 0.0055 * S], 10, 8);
        animGroup.add(makeMesh(`lasagna_cheese_drip_${d.name}`, dGeo, matCheese));
        dGeo.dispose();
    }

    if (hasGarnishAndUtensil) {
        const stemPts = [
            [L.plateX + 0.014 * S, cheeseTopY - 0.005 * S, -0.004 * S],
            [L.plateX + 0.018 * S, cheeseTopY + 0.012 * S, 0.002 * S],
            [L.plateX + 0.024 * S, cheeseTopY + 0.022 * S, 0.006 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.0034 * S, 0.0028 * S, 0.0020 * S], 8, 6);
        animGroup.add(makeMesh('garnish_basil_stem', stemGeo, matBasil));
        stemGeo.dispose();

        const leafSpecs = [
            { pos: [L.plateX + 0.036 * S, cheeseTopY + 0.014 * S, 0.016 * S], rot: [0.35, 0.55, -0.32], w: 0.042, h: 0.026 },
            { pos: [L.plateX + 0.002 * S, cheeseTopY + 0.016 * S, 0.014 * S], rot: [0.28, -0.75, 0.36], w: 0.038, h: 0.024 },
            { pos: [L.plateX + 0.024 * S, cheeseTopY + 0.019 * S, -0.012 * S], rot: [-0.32, 2.35, 0.25], w: 0.034, h: 0.022 }
        ];
        for (const [li, lf] of leafSpecs.entries()) {
            const lfGeo = makeCurvedPatch(lf.w * S, lf.h * S, 0.0032 * S, 0.45, 0.35, { segX: 6, segY: 4, oval: 0.85 });
            const lfMesh = markNamedPart(makeMesh(`garnish_basil_leaf_${li + 1}`, lfGeo, matBasil));
            lfMesh.position.set(lf.pos[0], lf.pos[1], lf.pos[2]);
            lfMesh.rotation.set(lf.rot[0], lf.rot[1], lf.rot[2]);
            animGroup.add(lfMesh);
            lfGeo.dispose();
        }

        const tomatoSpots = [
            [L.plateX - L.plateW * 0.34, L.plateFloorY + L.rTomato * 0.72, L.plateD * 0.27],
            [L.plateX + L.plateW * 0.34, L.plateFloorY + L.rTomato * 0.72, -L.plateD * 0.26]
        ];
        for (const [ti, [tx, ty, tz]] of tomatoSpots.entries()) {
            const tGeo = makeSmoothBlob(L.rTomato, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.06, scaleY: 0.88, scaleZ: 1.02, seed: 61 + ti });
            const tMesh = markNamedPart(makeMesh(`garnish_cherry_tomato_${ti + 1}`, tGeo, matTomato));
            tMesh.position.set(tx, ty, tz);
            animGroup.add(tMesh);
            tGeo.dispose();

            const calyxGeo = makeRoundedBox(0.008 * S, 0.004 * S, 0.008 * S, 0.0015 * S, 1, 2.2);
            const calyxMesh = makeMesh(`garnish_tomato_calyx_${ti + 1}`, calyxGeo, matBasil);
            calyxMesh.position.set(tx, ty + L.rTomato * 0.82, tz);
            calyxMesh.rotation.y = ti * 0.7;
            animGroup.add(calyxMesh);
            calyxGeo.dispose();
        }

        const curlSpecs = [
            [-0.042, 0.018, 0.4],
            [-0.018, -0.024, -0.9],
            [0.044, -0.016, 1.2]
        ];
        for (const [ci, [cx, cz, cyaw]] of curlSpecs.entries()) {
            const cGeo = makeCurvedPatch(0.026 * S, 0.012 * S, 0.0024 * S, 0.75, 0.15, { segX: 5, segY: 3, oval: 0.4 });
            const cMesh = makeMesh(`garnish_parmesan_curl_${ci + 1}`, cGeo, matBechamel);
            cMesh.position.set(L.plateX + cx * S, cheeseTopY + 0.005 * S, cz * S);
            cMesh.rotation.set(Math.PI * 0.48, cyaw, 0.15);
            animGroup.add(cMesh);
            cGeo.dispose();
        }

        const forkY = L.boardH + 0.005 * S;
        const forkHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.008 * S, 0.112 * S, 0.0032 * S, 2, 2.35, 0.82));
        const forkHandle = markNamedPart(makeMesh('utensil_fork_handle', forkHandleGeo, matBrass));
        forkHandle.position.set(L.forkX, forkY, 0.036 * S);
        animGroup.add(forkHandle);
        forkHandleGeo.dispose();

        const forkNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.005 * S, 0.034 * S, 0.002 * S, 1, 2.2));
        const forkNeck = makeMesh('utensil_fork_neck', forkNeckGeo, matSteel);
        forkNeck.position.set(L.forkX, forkY - 0.0005 * S, -0.032 * S);
        animGroup.add(forkNeck);
        forkNeckGeo.dispose();

        const forkHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.005 * S, 0.016 * S, 0.002 * S, 1, 2.3));
        const forkHead = makeMesh('utensil_fork_shoulder', forkHeadGeo, matSteel);
        forkHead.position.set(L.forkX, forkY - 0.0005 * S, -0.052 * S);
        animGroup.add(forkHead);
        forkHeadGeo.dispose();

        const tineGeo = makeRoundedBox(0.0036 * S, 0.0042 * S, 0.044 * S, 0.0014 * S, 1, 2.2);
        for (const [ti, tx] of [-0.009 * S, 0, 0.009 * S].entries()) {
            const tine = makeMesh(`utensil_fork_tine_${ti + 1}`, tineGeo, matSteel);
            tine.position.set(L.forkX + tx, forkY - 0.0005 * S, -0.078 * S);
            animGroup.add(tine);
        }
        tineGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [L.plateX, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_lasagna_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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