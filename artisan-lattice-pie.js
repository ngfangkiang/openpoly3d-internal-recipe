// Asset: artisan_lattice_pie | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'artisan_lattice_pie',
    name: 'Artisan Lattice Pie',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pie', 'bakery', 'dessert', 'food', 'culinary', 'pastry', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        fillingFlavor: { type: 'select', group: 'style', default: 'apple', options: ['apple', 'berry', 'cherry', 'pumpkin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pieHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        hasLatticeTop: { type: 'boolean', group: 'structure', default: true },
        hasGarnishAndServer: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Apple Lattice',
            values: { fillingFlavor: 'apple', accentColor: '', pieHeight: 1.0, hasLatticeTop: true, hasGarnishAndServer: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Petite Cherry Tart',
            values: { fillingFlavor: 'cherry', accentColor: '', pieHeight: 0.78, hasLatticeTop: true, hasGarnishAndServer: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Deep-Dish Berry Feast',
            values: { fillingFlavor: 'berry', accentColor: '', pieHeight: 1.25, hasLatticeTop: true, hasGarnishAndServer: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Warm Hearth Pumpkin Pie',
            values: { fillingFlavor: 'pumpkin', accentColor: '#FF9E2C', pieHeight: 1.05, hasLatticeTop: true, hasGarnishAndServer: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Vented Country Dome Pie',
            values: { fillingFlavor: 'apple', accentColor: '', pieHeight: 0.95, hasLatticeTop: false, hasGarnishAndServer: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['honey_butter_croissant', 'cast_iron_skillet_stew', 'spiced_cider_mug', 'bakery_wooden_breadbox'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeBeveledExtrude,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const fillingFlavor = pick(options.fillingFlavor, ['apple', 'berry', 'cherry', 'pumpkin'], 'apple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pieHeight = clamp(options.pieHeight, 0.78, 1.25, 1.0);
    const hasLatticeTop = options.hasLatticeTop !== undefined ? Boolean(options.hasLatticeTop) : true;
    const hasGarnishAndServer = options.hasGarnishAndServer !== undefined ? Boolean(options.hasGarnishAndServer) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ fillingFlavor, accentColor, pieHeight, hasLatticeTop, hasGarnishAndServer, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const FLAVORS = {
        apple: { fill: '#C96F28', berry: '#B8332A', trim: '#2F6FD6', crust: '#DCA052', toasted: '#B66F2E' },
        berry: { fill: '#5B2C6F', berry: '#4A235A', trim: '#8E44AD', crust: '#D89B50', toasted: '#B06A2C' },
        cherry: { fill: '#A81E32', berry: '#C9243B', trim: '#C93B4B', crust: '#DE9F52', toasted: '#B86E2D' },
        pumpkin: { fill: '#D96B27', berry: '#E07B39', trim: '#3B8C5A', crust: '#D6964B', toasted: '#AD6528' }
    };
    const flav = FLAVORS[fillingFlavor] || FLAVORS.apple;
    const fillHex = resolveHex(accentColor, flav.fill);

    const dishH = 0.068 * S * pieHeight;
    const boardH = 0.022 * S;
    const dishX = hasGarnishAndServer ? -0.036 * S : 0;
    const dishZ = -0.012 * S;

    const L = strictLayout({
        S,
        pieHeight,
        boardW: 0.46 * S,
        boardD: 0.40 * S,
        boardH,
        handleW: 0.115 * S,
        handleD: 0.115 * S,
        dishX,
        dishZ,
        dishBaseY: boardH - 0.004 * S,
        dishH,
        dishTopY: boardH - 0.004 * S + dishH,
        rDishBot: 0.122 * S,
        rDishTop: 0.156 * S,
        rDishLip: 0.168 * S,
        rFill: 0.148 * S,
        fillPeakY: boardH - 0.004 * S + dishH + 0.022 * S * pieHeight,
        rCrustInner: 0.138 * S,
        rCrustOuter: 0.166 * S,
        rCream: 0.036 * S,
        rBerry: 0.015 * S,
        serverX: 0.174 * S,
        serverZ: -0.010 * S
    });

    const matBoard = makeMat('mat_pie_board', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matBoardDark = makeMat('mat_pie_board_dark', 'wood_natural', {
        color: '#6E4726', roughness: 0.80, metalness: 0.02, microKind: 'wood'
    });
    const matCeramic = makeMat('mat_pie_ceramic', 'primary_surface', {
        color: '#F6EFE2', roughness: 0.22, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.16
    });
    const matDishTrim = makeMat('mat_pie_dish_trim', 'secondary_trim', {
        color: flav.trim, roughness: 0.24, metalness: 0.06, clearcoat: 0.40, clearcoatRoughness: 0.18
    });
    const matCrust = makeMat('mat_pie_crust', 'organic_skin', {
        color: flav.crust, roughness: 0.74, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.32
    });
    const matCrustToasted = makeMat('mat_pie_crust_toasted', 'organic_skin', {
        color: flav.toasted, roughness: 0.66, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.38
    });
    const matFilling = makeMat('mat_pie_filling', 'emissive_core', {
        color: fillHex, roughness: 0.14, metalness: 0.06, clearcoat: 0.70, clearcoatRoughness: 0.10,
        emissive: fillHex, emissiveIntensity: nightMode ? 0.92 : 0.08,
        dayEmissive: fillHex, dayEmissiveIntensity: 0.08,
        nightEmissive: fillHex, nightEmissiveIntensity: 0.92,
        nightUseAccent: true
    });
    const matCream = makeMat('mat_pie_cream', 'organic_skin', {
        color: '#FFF8EC', roughness: 0.40, metalness: 0.0, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_pie_berry', 'secondary_trim', {
        color: flav.berry, roughness: 0.16, metalness: 0.05, clearcoat: 0.60, clearcoatRoughness: 0.12
    });
    const matMint = makeMat('mat_pie_mint', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.54, metalness: 0.0
    });
    const matBrass = makeMat('mat_pie_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_pie_steel', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90
    });

    const matBakerySeal = makeCanvasDecal('mat_pie_bakery_seal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#5A3A22';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.018;
        ctx.setLineDash([w * 0.04, w * 0.03]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.20)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', cx, cy - h * 0.08, w * 0.62);
        ctx.fillStyle = '#E2C285';
        ctx.font = `bold ${Math.round(w * 0.15)}px Georgia, serif`;
        ctx.fillText('BAKED', cx, cy + h * 0.14, w * 0.58);
    }, { size: 256, clipCircle: true, roughness: 0.45, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const f = FLAVORS[applied.fillingFlavor] || FLAVORS.apple;
        const g = rHex(applied.accentColor, f.fill);
        if (matByName.mat_pie_filling) {
            matByName.mat_pie_filling.color.set(g);
            setDayEmissive(matByName.mat_pie_filling, g, 0.08);
            setNightEmissive(matByName.mat_pie_filling, g, 0.92);
        }
        if (matByName.mat_pie_berry) matByName.mat_pie_berry.color.set(f.berry);
        if (matByName.mat_pie_dish_trim) matByName.mat_pie_dish_trim.color.set(f.trim);
        if (matByName.mat_pie_crust) matByName.mat_pie_crust.color.set(f.crust);
        if (matByName.mat_pie_crust_toasted) matByName.mat_pie_crust_toasted.color.set(f.toasted);
    });

    // 1. Artisanal Wooden Serving Paddle Board
    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.052 * S, 2, 2.35));
    const boardMesh = markNamedPart(makeMesh('pie_serving_board', boardGeo, matBoard));
    boardMesh.position.set(0, L.boardH * 0.5, 0);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleW, L.boardH * 0.88, L.handleD, 0.028 * S, 2, 2.3));
    const handleMesh = markNamedPart(makeMesh('pie_board_handle', handleGeo, matBoard));
    handleMesh.position.set(0, L.boardH * 0.44, L.boardD * 0.5 + L.handleD * 0.34);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const grommetGeo = makeLatheProfile([
        [0.009 * S, 0], [0.017 * S, 0], [0.017 * S, L.boardH * 0.96], [0.009 * S, L.boardH * 0.96], [0.009 * S, 0]
    ], lodSeg(12, 8));
    const grommetMesh = makeMesh('pie_board_grommet', grommetGeo, matBrass);
    grommetMesh.position.set(0, 0.001 * S, L.boardD * 0.5 + L.handleD * 0.64);
    animGroup.add(grommetMesh);
    grommetGeo.dispose();

    const sealSize = L.handleW * 0.54;
    mountSurfaceDecal('pie_bakery_seal_decal', handleMesh, matBakerySeal, [sealSize, sealSize], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.016 * S]
    });

    // 2. Fluted Ceramic Pie Dish + Side Handles + Rim Trim
    const dishGeo = makeLatheProfile([
        [0, 0],
        [L.rDishBot, 0],
        [L.rDishBot + 0.008 * S, 0.010 * S],
        [L.rDishTop, L.dishH - 0.010 * S],
        [L.rDishLip, L.dishH],
        [L.rDishLip - 0.004 * S, L.dishH + 0.005 * S],
        [L.rDishTop - 0.014 * S, L.dishH + 0.002 * S],
        [L.rDishBot - 0.014 * S, 0.012 * S],
        [0, 0.012 * S]
    ], lodSeg(20, 14));
    const dishMesh = markNamedPart(makeMesh('pie_ceramic_dish', dishGeo, matCeramic));
    dishMesh.position.set(L.dishX, L.dishBaseY, L.dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const stripeGeo = makeLatheProfile([
        [L.rDishLip - 0.002 * S, L.dishH - 0.005 * S],
        [L.rDishLip + 0.0045 * S, L.dishH - 0.002 * S],
        [L.rDishLip + 0.0045 * S, L.dishH + 0.0045 * S],
        [L.rDishLip - 0.004 * S, L.dishH + 0.0055 * S]
    ], lodSeg(20, 14));
    const stripeMesh = makeMesh('pie_dish_rim_stripe', stripeGeo, matDishTrim);
    stripeMesh.position.set(L.dishX, L.dishBaseY, L.dishZ);
    animGroup.add(stripeMesh);
    stripeGeo.dispose();

    const fluteCount = 12;
    const fluteGeo = makeRoundedBox(0.014 * S, L.dishH * 0.72, 0.012 * S, 0.005 * S, 1, 2.2);
    for (let i = 0; i < fluteCount; i++) {
        const ang = (i / fluteCount) * Math.PI * 2;
        const rMid = (L.rDishBot + L.rDishTop) * 0.5 + 0.004 * S;
        const flute = makeMesh(`pie_dish_flute_${i + 1}`, fluteGeo, matCeramic);
        flute.position.set(
            L.dishX + Math.cos(ang) * rMid,
            L.dishBaseY + L.dishH * 0.48,
            L.dishZ + Math.sin(ang) * rMid
        );
        flute.rotation.y = -ang + Math.PI * 0.5;
        flute.rotation.x = -0.36;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.056 * S, 0.006 * S, 1, 2.4));
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const lug = markNamedPart(makeMesh(`pie_dish_handle_${tag}`, lugGeo, matDishTrim));
        lug.position.set(L.dishX + sgn * (L.rDishLip + 0.004 * S), L.dishTopY - 0.004 * S, L.dishZ);
        lug.rotation.z = sgn * 0.14;
        animGroup.add(lug);
    }
    lugGeo.dispose();

    // 3. Golden Crimped Pie Crust Rim + 16 Hand-Pinched Scallop Lobes
    const crustRingGeo = makeLatheProfile([
        [L.rCrustInner - 0.014 * S, L.dishTopY - 0.010 * S],
        [L.rCrustOuter, L.dishTopY - 0.006 * S],
        [L.rCrustOuter + 0.004 * S, L.dishTopY + 0.008 * S],
        [L.rCrustInner + 0.006 * S, L.dishTopY + 0.016 * S],
        [L.rCrustInner - 0.012 * S, L.dishTopY + 0.004 * S]
    ], lodSeg(20, 14));
    const crustRingMesh = markNamedPart(makeMesh('pie_crust_rim', crustRingGeo, matCrust));
    crustRingMesh.position.set(L.dishX, 0, L.dishZ);
    animGroup.add(crustRingMesh);
    crustRingGeo.dispose();

    const crimpCount = 16;
    const crimpGeo = makeSmoothBlob(0.019 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 11 });
    for (let i = 0; i < crimpCount; i++) {
        const ang = (i / crimpCount) * Math.PI * 2;
        const rCrimp = (L.rCrustInner + L.rCrustOuter) * 0.5 + 0.002 * S;
        const crimp = makeMesh(`pie_crust_crimp_${i + 1}`, crimpGeo, i % 2 === 0 ? matCrustToasted : matCrust);
        crimp.position.set(
            L.dishX + Math.cos(ang) * rCrimp,
            L.dishTopY + 0.012 * S,
            L.dishZ + Math.sin(ang) * rCrimp
        );
        crimp.rotation.set((rand() - 0.5) * 0.10, -ang + 0.35, (rand() - 0.5) * 0.10);
        animGroup.add(crimp);
    }
    crimpGeo.dispose();

    // 4. Glossy Caramelized Fruit Filling + Chunky Fruit Mounds
    const fillBaseY = L.dishBaseY + 0.018 * S;
    const fillGeo = makeLatheProfile([
        [0, fillBaseY],
        [L.rFill * 0.92, fillBaseY],
        [L.rFill, L.dishTopY + 0.002 * S],
        [L.rFill * 0.72, L.fillPeakY - 0.003 * S],
        [0, L.fillPeakY]
    ], lodSeg(18, 12));
    const fillMesh = markNamedPart(makeMesh('pie_filling_core', fillGeo, matFilling));
    fillMesh.position.set(L.dishX, 0, L.dishZ);
    animGroup.add(fillMesh);
    fillGeo.dispose();

    const evalDomeY = (xLocal, zLocal) => {
        const dSq = (xLocal * xLocal + zLocal * zLocal) / (L.rFill * L.rFill);
        const hRatio = Math.max(0, 1 - dSq);
        return L.dishTopY + 0.002 * S + (L.fillPeakY - L.dishTopY - 0.002 * S) * Math.sqrt(hRatio);
    };

    const chunkGeo = makeSmoothBlob(0.016 * S, { wSeg: 7, hSeg: 5, amp: 0.12, scaleX: 1.3, scaleY: 0.58, scaleZ: 0.9, seed: 27 });
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + 0.25;
        const rad = (i % 2 === 0 ? 0.42 : 0.70) * L.rFill;
        const lx = Math.cos(ang) * rad;
        const lz = Math.sin(ang) * rad;
        const chunk = makeMesh(`pie_fruit_chunk_${i + 1}`, chunkGeo, matFilling);
        chunk.position.set(L.dishX + lx, evalDomeY(lx, lz) + 0.001 * S, L.dishZ + lz);
        chunk.rotation.set((rand() - 0.5) * 0.16, ang + rand() * 0.5, (rand() - 0.5) * 0.16);
        animGroup.add(chunk);
    }
    chunkGeo.dispose();

    // 5. Structure Branch: Woven Golden Lattice Top vs. Vented Country Dome Crust
    if (hasLatticeTop) {
        const offsets = [-0.084 * S, -0.028 * S, 0.028 * S, 0.084 * S];
        const buildLatticeStrip = (name, isAlongX, offsetCoord, stripIdx) => {
            const halfSpan = Math.sqrt(Math.max(0.0004, L.rCrustInner * L.rCrustInner - offsetCoord * offsetCoord)) + 0.008 * S;
            const pts = [];
            const steps = 10;
            for (let k = 0; k <= steps; k++) {
                const u = (k / steps) * 2 - 1;
                const along = u * halfSpan;
                const lx = isAlongX ? along : offsetCoord;
                const lz = isAlongX ? offsetCoord : along;
                const baseY = evalDomeY(lx, lz) + 0.0085 * S;
                const weavePhase = (along / (0.056 * S)) * Math.PI + (stripIdx + (isAlongX ? 0 : 1)) * Math.PI;
                const weaveLift = Math.sin(weavePhase) * 0.0042 * S + (isAlongX ? 0.0022 * S : -0.0022 * S);
                const endTuck = Math.pow(Math.abs(u), 3) * 0.009 * S;
                pts.push([L.dishX + lx, baseY + weaveLift - endTuck, L.dishZ + lz]);
            }
            const stripGeo = makeTaperedTube(pts, 0.0125 * S, lodSeg(12, 8), 6, {
                profile: 'ribbon', aspect: 0.34, normalHint: [0, 1, 0]
            });
            animGroup.add(markNamedPart(makeMesh(name, stripGeo, stripIdx % 2 === 0 ? matCrust : matCrustToasted)));
            stripGeo.dispose();
        };

        for (let i = 0; i < offsets.length; i++) {
            buildLatticeStrip(`pie_lattice_x_${i + 1}`, true, offsets[i], i);
            buildLatticeStrip(`pie_lattice_z_${i + 1}`, false, offsets[i], i);
        }
    } else {
        const domeGeo = makeLatheProfile([
            [L.rCrustInner + 0.006 * S, L.dishTopY + 0.004 * S],
            [L.rCrustInner * 0.72, L.fillPeakY + 0.010 * S],
            [0, L.fillPeakY + 0.018 * S]
        ], lodSeg(18, 12));
        const domeMesh = markNamedPart(makeMesh('pie_dome_crust', domeGeo, matCrust));
        domeMesh.position.set(L.dishX, 0, L.dishZ);
        animGroup.add(domeMesh);
        domeGeo.dispose();

        const leafPts = [
            [0, -0.022 * S], [0.012 * S, -0.008 * S], [0.010 * S, 0.012 * S],
            [0, 0.024 * S], [-0.010 * S, 0.012 * S], [-0.012 * S, -0.008 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.006 * S, 0.002 * S, { axis: 'y' });
        const ventGeo = makeRoundedBox(0.007 * S, 0.006 * S, 0.032 * S, 0.002 * S, 1, 2.2);
        for (let i = 0; i < 5; i++) {
            const ang = (i / 5) * Math.PI * 2;
            const lx = Math.cos(ang) * 0.044 * S;
            const lz = Math.sin(ang) * 0.044 * S;
            const leaf = makeMesh(`pie_pastry_leaf_${i + 1}`, leafGeo, matCrustToasted);
            leaf.position.set(L.dishX + lx, L.fillPeakY + 0.015 * S, L.dishZ + lz);
            leaf.rotation.set(0.14 * Math.sin(ang), -ang, -0.14 * Math.cos(ang));
            animGroup.add(leaf);

            const vAng = ang + Math.PI / 5;
            const vx = Math.cos(vAng) * 0.072 * S;
            const vz = Math.sin(vAng) * 0.072 * S;
            const vent = makeMesh(`pie_steam_vent_${i + 1}`, ventGeo, matFilling);
            vent.position.set(L.dishX + vx, L.fillPeakY + 0.009 * S, L.dishZ + vz);
            vent.rotation.y = -vAng;
            animGroup.add(vent);
        }
        leafGeo.dispose();
        ventGeo.dispose();
    }

    // 6. Structure Branch: Whipped Cream Garnish + Brass & Oak Pie Server
    if (hasGarnishAndServer) {
        const gx = L.dishX - 0.020 * S;
        const gz = L.dishZ + 0.016 * S;
        const gBaseY = L.fillPeakY + (hasLatticeTop ? 0.008 * S : 0.015 * S);

        const creamGeo = makeLatheProfile([
            [0, 0], [L.rCream, 0.004 * S], [L.rCream * 0.88, 0.016 * S],
            [L.rCream * 0.68, 0.024 * S], [L.rCream * 0.72, 0.032 * S],
            [L.rCream * 0.42, 0.044 * S], [L.rCream * 0.14, 0.056 * S], [0, 0.060 * S]
        ], lodSeg(14, 10));
        const creamMesh = markNamedPart(makeMesh('pie_whipped_cream', creamGeo, matCream));
        creamMesh.position.set(gx, gBaseY, gz);
        animGroup.add(creamMesh);
        creamGeo.dispose();

        const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 10, hSeg: 8, amp: 0.04, scaleY: 0.92, seed: 42 });
        const berryMesh = markNamedPart(makeMesh('pie_top_berry', berryGeo, matBerry));
        berryMesh.position.set(gx + 0.004 * S, gBaseY + 0.056 * S, gz + 0.003 * S);
        animGroup.add(berryMesh);
        berryGeo.dispose();

        const mintPts = [
            [0, 0], [0.012 * S, 0.010 * S], [0.009 * S, 0.026 * S],
            [0, 0.034 * S], [-0.009 * S, 0.026 * S], [-0.012 * S, 0.010 * S]
        ];
        const mintGeo = makeBeveledExtrude(mintPts, 0.003 * S, 0.001 * S, { axis: 'y' });
        for (let i = 0; i < 2; i++) {
            const leaf = makeMesh(`pie_mint_leaf_${i + 1}`, mintGeo, matMint);
            const sgn = i === 0 ? 1 : -1;
            leaf.position.set(gx + sgn * 0.018 * S, gBaseY + 0.034 * S, gz - 0.010 * S);
            leaf.rotation.set(0.32, sgn * 0.85, sgn * 0.24);
            animGroup.add(leaf);
        }
        mintGeo.dispose();

        const spiceGeo = makeTaperedTube([[0, 0, 0], [0.048 * S, 0.024 * S, -0.018 * S]], 0.0055 * S, 6, 6);
        const spiceMesh = makeMesh('pie_cinnamon_stick', spiceGeo, matBoardDark);
        spiceMesh.position.set(gx + 0.010 * S, gBaseY + 0.020 * S, gz - 0.006 * S);
        animGroup.add(spiceMesh);
        spiceGeo.dispose();

        // Brass & Oak Pie Server resting cleanly on right board margin
        const bladePts = [
            [0, -0.056 * S],
            [0.024 * S, 0.044 * S],
            [-0.024 * S, 0.044 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.004 * S, 0.0012 * S, { axis: 'y', cornerRadius: 0.004 * S }));
        const bladeMesh = markNamedPart(makeMesh('pie_server_blade', bladeGeo, matSteel));
        bladeMesh.position.set(L.serverX, L.boardH + 0.0025 * S, L.serverZ - 0.042 * S);
        animGroup.add(bladeMesh);
        bladeGeo.dispose();

        const neckPts = [
            [L.serverX, L.boardH + 0.004 * S, L.serverZ + 0.000 * S],
            [L.serverX, L.boardH + 0.012 * S, L.serverZ + 0.026 * S],
            [L.serverX, L.boardH + 0.014 * S, L.serverZ + 0.046 * S]
        ];
        const neckGeo = makeTaperedTube(neckPts, [0.0045 * S, 0.005 * S, 0.006 * S], 8, 6);
        animGroup.add(makeMesh('pie_server_bolster', neckGeo, matBrass));
        neckGeo.dispose();

        const srvHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.016 * S, 0.092 * S, 0.006 * S, 1, 2.3));
        const srvHandleMesh = markNamedPart(makeMesh('pie_server_handle', srvHandleGeo, matBoardDark));
        srvHandleMesh.position.set(L.serverX, L.boardH + 0.012 * S, L.serverZ + 0.088 * S);
        animGroup.add(srvHandleMesh);
        srvHandleGeo.dispose();

        const ferruleGeo = makeRoundedBox(0.023 * S, 0.018 * S, 0.012 * S, 0.003 * S, 1, 2.2);
        const ferruleMesh = makeMesh('pie_server_ferrule', ferruleGeo, matBrass);
        ferruleMesh.position.set(L.serverX, L.boardH + 0.012 * S, L.serverZ + 0.046 * S);
        animGroup.add(ferruleMesh);
        ferruleGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [L.dishX, L.dishTopY * 0.65, L.dishZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pie_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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