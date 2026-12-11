// Asset: farmhouse_milk_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'farmhouse_milk_bottle',
    name: 'Farmhouse Milk Bottle',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'beverage_vessel'],
    sceneTags: ['milk', 'bottle', 'dairy', 'drink', 'food', 'farm', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'whole_milk', options: ['whole_milk', 'strawberry', 'chocolate', 'matcha'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.82, min: 0.35, max: 0.92, step: 0.05 },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasWireCarrier: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Whole Milk', values: { flavor: 'whole_milk', accentColor: '', fillRatio: 0.82, bodyHeight: 1.0, hasWireCarrier: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Half-Pint Strawberry', values: { flavor: 'strawberry', accentColor: '', fillRatio: 0.45, bodyHeight: 0.82, hasWireCarrier: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Tall Cocoa Quart', values: { flavor: 'chocolate', accentColor: '', fillRatio: 0.90, bodyHeight: 1.22, hasWireCarrier: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Midnight Matcha Milk', values: { flavor: 'matcha', accentColor: '#FF9E2C', fillRatio: 0.78, bodyHeight: 1.05, hasWireCarrier: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Creamery Bottle', values: { flavor: 'whole_milk', accentColor: '#2F6FD6', fillRatio: 0.68, bodyHeight: 0.95, hasWireCarrier: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['farmhouse_cheese_wheel', 'artisan_bread_loaf', 'strawberry_cream_cake', 'honey_jar_pickup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, wrapRibbonOnSurface, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['whole_milk', 'strawberry', 'chocolate', 'matcha'], 'whole_milk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.92, 0.82);
    const bodyHeight = clamp(options.bodyHeight, 0.80, 1.25, 1.0);
    const hasWireCarrier = options.hasWireCarrier !== undefined ? Boolean(options.hasWireCarrier) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, fillRatio, bodyHeight, hasWireCarrier, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        whole_milk: { milk: '#FFF8EB', foam: '#FFFDF7', cap: '#C93B4B', tag: 'WHOLE MILK', badge: '#C93B4B', glow: '#FF9E2C' },
        strawberry: { milk: '#F9B8C6', foam: '#FFE3EA', cap: '#D94A6A', tag: 'STRAWBERRY', badge: '#D94A6A', glow: '#FF5C8A' },
        chocolate: { milk: '#8C583A', foam: '#C29474', cap: '#D4A24C', tag: 'COCOA MILK', badge: '#6E4726', glow: '#FF9E2C' },
        matcha: { milk: '#98C47A', foam: '#D2E8BF', cap: '#3B8C5A', tag: 'MATCHA LATTE', badge: '#2E6F40', glow: '#7BFF9E' }
    };
    const pal = PALETTES[flavor] || PALETTES.whole_milk;
    const capHex = resolveHex(accentColor, pal.cap);
    const glowHex = resolveHex(accentColor, pal.glow);

    const bodyH = 0.22 * S * bodyHeight;
    const shoulderH = 0.092 * S * bodyHeight;
    const neckH = 0.078 * S * bodyHeight;
    const totalGlassH = bodyH + shoulderH + neckH;
    const rBody = 0.094 * S;
    const rNeck = 0.044 * S;
    const rLip = 0.056 * S;
    const glassWall = 0.010 * S;
    const liqBotY = 0.016 * S;
    const liqMaxY = bodyH + shoulderH * 0.86;
    const liqTopY = liqBotY + (liqMaxY - liqBotY) * fillRatio;
    const labelBotY = bodyH * 0.19;
    const labelTopY = bodyH * 0.83;
    const rLabel = rBody + 0.0028 * S;
    const capTopY = totalGlassH + 0.014 * S;
    const capFlatR = rLip * 0.82;

    const L = strictLayout({
        S,
        bodyH,
        shoulderH,
        neckH,
        totalGlassH,
        rBase: 0.084 * S,
        rBody,
        rNeck,
        rLip,
        glassWall,
        liqBotY,
        liqMaxY,
        liqTopY,
        labelBotY,
        labelTopY,
        rLabel,
        labelDecalW: rLabel * 1.48,
        labelDecalH: (labelTopY - labelBotY) * 0.84,
        labelBackW: rLabel * 1.08,
        labelBackH: (labelTopY - labelBotY) * 0.72,
        capSkirtY: totalGlassH - 0.024 * S,
        capTopY,
        capFlatR,
        capDecalD: capFlatR * 1.68,
        collarY: bodyH + shoulderH + neckH * 0.36,
        twineY0: bodyH + shoulderH + neckH * 0.14,
        twineY1: bodyH + shoulderH + neckH * 0.56,
        bailApexY: capTopY + 0.088 * S,
        rWire: 0.0055 * S,
        rGrip: 0.0135 * S,
        gripHalfL: 0.036 * S
    });

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: '#E6F6FF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.36, side: THREE.FrontSide, depthWrite: false, renderOrder: 2
    });
    const matMilk = makeMat('mat_milk_liquid', 'organic_skin', {
        color: pal.milk, roughness: 0.18, metalness: 0.02, aoMode: 'warm'
    });
    const matFoam = makeMat('mat_milk_foam', 'organic_skin', {
        color: pal.foam, roughness: 0.44, metalness: 0.0, aoMode: 'warm'
    });
    const matCap = makeMat('mat_cap_foil', 'primary_surface', {
        color: capHex, roughness: 0.32, metalness: 0.28, hdrMetalness: 0.62
    });
    const matPaper = makeMat('mat_paper_label', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTwine = makeMat('mat_neck_twine', 'wood_natural', {
        color: '#B58B58', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matWire = makeMat('mat_wire_steel', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_wood_grip', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matSealGlow = makeMat('mat_seal_emissive', 'emissive_core', {
        color: glowHex, roughness: 0.20, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matFrontDecal = makeCanvasDecal('mat_front_label_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = capHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 28, w - 56, h - 56);

        ctx.fillStyle = capHex;
        ctx.beginPath();
        ctx.roundRect(w * 0.22, 38, w * 0.56, 36, 14);
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FARMHOUSE CREAMERY', w * 0.5, 56, w * 0.50);

        ctx.fillStyle = '#3A281E';
        ctx.font = '900 54px sans-serif';
        ctx.fillText('FRESH MILK', w * 0.5, h * 0.50, w * 0.78);

        ctx.fillStyle = pal.badge;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText(pal.tag, w * 0.5, h * 0.72, w * 0.72);

        ctx.fillStyle = '#7A6450';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('GRADE A • 100% PURE • EST. 1954', w * 0.5, h * 0.85, w * 0.78);
    }, { width: 512, height: 256, roughness: 0.80, metalness: 0.0 });

    const matBackDecal = makeCanvasDecal('mat_back_label_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 14, w - 28, h - 28);

        ctx.fillStyle = '#3A281E';
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DAIRY FACTS', w * 0.5, 44, w * 0.80);

        ctx.strokeStyle = '#3A281E';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(28, 58);
        ctx.lineTo(w - 28, 58);
        ctx.stroke();

        ctx.font = 'bold 15px sans-serif';
        ctx.textAlign = 'left';
        const rows = ['CALCIUM      30%', 'VITAMIN D    25%', 'PROTEIN       8g', 'KEEP CHILLED'];
        rows.forEach((line, idx) => {
            ctx.fillText(line, 30, 86 + idx * 28, w - 60);
        });

        ctx.fillStyle = '#3A281E';
        for (let i = 0; i < 16; i++) {
            const bw = (i % 3 === 0) ? 6 : 3;
            ctx.fillRect(42 + i * 11, 194, bw, 34);
        }
    }, { width: 256, height: 256, roughness: 0.82, metalness: 0.0 });

    const matCapDecal = makeCanvasDecal('mat_cap_top_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = capHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = capHex;
        ctx.font = '900 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('GRADE A', w * 0.5, h * 0.44, w * 0.66);
        ctx.fillStyle = '#3A281E';
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('FRESH DAILY', w * 0.5, h * 0.62, w * 0.64);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.65, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.whole_milk;
        const cHex = rHex(applied.accentColor, p.cap);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_milk_liquid) matByName.mat_milk_liquid.color.set(p.milk);
        if (matByName.mat_milk_foam) matByName.mat_milk_foam.color.set(p.foam);
        if (matByName.mat_cap_foil) matByName.mat_cap_foil.color.set(cHex);
        if (matByName.mat_seal_emissive) {
            matByName.mat_seal_emissive.color.set(gHex);
            setDayEmissive(matByName.mat_seal_emissive, gHex, 0.0);
            setNightEmissive(matByName.mat_seal_emissive, gHex, 1.35);
        }
    });

    const evalOuterR = (y) => {
        if (y <= 0.018 * S) {
            const t = Math.max(0, y / (0.018 * S));
            return L.rBase + (L.rBody - L.rBase) * t;
        }
        if (y <= L.bodyH) {
            const u = (y - 0.018 * S) / Math.max(0.001, L.bodyH - 0.018 * S);
            return L.rBody * (1.0 - 0.025 * Math.sin(u * Math.PI));
        }
        if (y <= L.bodyH + L.shoulderH) {
            const u = (y - L.bodyH) / Math.max(0.001, L.shoulderH);
            const s = u * u * (3 - 2 * u);
            return L.rBody + (L.rNeck - L.rBody) * s;
        }
        const u = Math.min(1, (y - L.bodyH - L.shoulderH) / Math.max(0.001, L.neckH));
        if (u < 0.72) return L.rNeck + 0.002 * S * Math.sin(u * Math.PI);
        const lipU = (u - 0.72) / 0.28;
        return L.rNeck + (L.rLip - L.rNeck) * Math.sin(lipU * Math.PI * 0.75);
    };

    const radialSeg = lodSeg(22, 14);
    const glassPts = [[0, 0], [L.rBase * 0.86, 0], [L.rBase, 0.006 * S]];
    for (let i = 1; i <= 14; i++) {
        const y = 0.018 * S + (i / 14) * (L.bodyH + L.shoulderH - 0.018 * S);
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck, L.bodyH + L.shoulderH + L.neckH * 0.45],
        [L.rNeck * 1.04, L.bodyH + L.shoulderH + L.neckH * 0.72],
        [L.rLip, L.totalGlassH - 0.010 * S],
        [L.rLip * 0.96, L.totalGlassH],
        [L.rNeck * 0.76, L.totalGlassH],
        [0, L.totalGlassH - 0.008 * S]
    );
    const glassGeo = makeLatheProfile(glassPts, radialSeg);
    animGroup.add(markNamedPart(makeMesh('bottle_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const puntGeo = makeLatheProfile([
        [0, 0.003 * S], [L.rBase * 0.74, 0.003 * S],
        [L.rBase * 0.62, 0.013 * S], [0, 0.013 * S]
    ], lodSeg(16, 10));
    animGroup.add(makeMesh('bottle_base_punt', puntGeo, matGlass, false));
    puntGeo.dispose();

    const shoulderRibY = L.bodyH + L.shoulderH * 0.22;
    const rShoulderRib = evalOuterR(shoulderRibY);
    const shoulderRibGeo = makeLatheProfile([
        [rShoulderRib - 0.001 * S, shoulderRibY - 0.007 * S],
        [rShoulderRib + 0.004 * S, shoulderRibY],
        [rShoulderRib - 0.001 * S, shoulderRibY + 0.007 * S]
    ], radialSeg);
    animGroup.add(makeMesh('bottle_shoulder_rib', shoulderRibGeo, matGlass, false));
    shoulderRibGeo.dispose();

    const heelRibY = 0.032 * S;
    const rHeelRib = evalOuterR(heelRibY);
    const heelRibGeo = makeLatheProfile([
        [rHeelRib - 0.001 * S, heelRibY - 0.006 * S],
        [rHeelRib + 0.004 * S, heelRibY],
        [rHeelRib - 0.001 * S, heelRibY + 0.006 * S]
    ], radialSeg);
    animGroup.add(makeMesh('bottle_heel_rib', heelRibGeo, matGlass, false));
    heelRibGeo.dispose();

    const liqPts = [[0, L.liqBotY], [Math.max(0.01 * S, evalOuterR(L.liqBotY) - L.glassWall * 1.35), L.liqBotY]];
    const liqSteps = 10;
    for (let i = 1; i <= liqSteps; i++) {
        const y = L.liqBotY + (i / liqSteps) * (L.liqTopY - L.liqBotY);
        const rIn = Math.max(0.012 * S, evalOuterR(y) - L.glassWall);
        liqPts.push([rIn, y]);
    }
    liqPts.push([0, L.liqTopY - 0.003 * S]);
    const liqGeo = makeLatheProfile(liqPts, lodSeg(18, 12));
    animGroup.add(markNamedPart(makeMesh('bottle_milk_liquid', liqGeo, matMilk, false)));
    liqGeo.dispose();

    const rMeniscus = Math.max(0.012 * S, evalOuterR(L.liqTopY) - L.glassWall);
    const foamGeo = makeLatheProfile([
        [0, L.liqTopY - 0.003 * S],
        [rMeniscus * 0.88, L.liqTopY - 0.002 * S],
        [rMeniscus * 0.99, L.liqTopY + 0.005 * S],
        [rMeniscus * 0.86, L.liqTopY + 0.008 * S],
        [0, L.liqTopY + 0.004 * S]
    ], lodSeg(16, 12));
    animGroup.add(markNamedPart(makeMesh('bottle_milk_meniscus', foamGeo, matFoam, false)));
    foamGeo.dispose();

    const creamY0 = Math.max(L.liqBotY + 0.010 * S, L.liqTopY - 0.022 * S);
    const creamGeo = makeLatheProfile([
        [Math.max(0.01 * S, evalOuterR(creamY0) - L.glassWall * 0.92), creamY0],
        [Math.max(0.01 * S, evalOuterR(L.liqTopY) - L.glassWall * 0.92), L.liqTopY - 0.002 * S],
        [rMeniscus * 0.78, L.liqTopY - 0.002 * S],
        [rMeniscus * 0.78, creamY0]
    ], lodSeg(16, 10));
    animGroup.add(makeMesh('bottle_cream_line', creamGeo, matFoam, false));
    creamGeo.dispose();

    const labelGeo = makeLatheProfile([
        [L.rBody - 0.001 * S, L.labelBotY],
        [L.rLabel, L.labelBotY],
        [L.rLabel, L.labelTopY],
        [L.rBody - 0.001 * S, L.labelTopY]
    ], radialSeg);
    const labelBandMesh = markNamedPart(makeMesh('bottle_label_band', labelGeo, matPaper));
    animGroup.add(labelBandMesh);
    labelGeo.dispose();

    const trimH = 0.008 * S;
    const topTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody - 0.001 * S, L.labelTopY + 0.001 * S],
        [L.rLabel + 0.0025 * S, L.labelTopY + 0.001 * S],
        [L.rLabel + 0.0025 * S, L.labelTopY + trimH],
        [L.rBody - 0.001 * S, L.labelTopY + trimH]
    ], radialSeg));
    animGroup.add(makeMesh('bottle_label_trim_top', topTrimGeo, matCap));
    topTrimGeo.dispose();

    const botTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBody - 0.001 * S, L.labelBotY - trimH],
        [L.rLabel + 0.0025 * S, L.labelBotY - trimH],
        [L.rLabel + 0.0025 * S, L.labelBotY - 0.001 * S],
        [L.rBody - 0.001 * S, L.labelBotY - 0.001 * S]
    ], radialSeg));
    animGroup.add(makeMesh('bottle_label_trim_bot', botTrimGeo, matCap));
    botTrimGeo.dispose();

    mountSurfaceDecal('bottle_front_decal', labelBandMesh, matFrontDecal, [L.labelDecalW, L.labelDecalH], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('bottle_back_decal', labelBandMesh, matBackDecal, [L.labelBackW, L.labelBackH], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.totalGlassH - 0.006 * S],
        [L.rLip * 1.05, L.capSkirtY],
        [L.rLip * 1.10, L.capSkirtY + 0.008 * S],
        [L.rLip * 1.06, L.totalGlassH + 0.004 * S],
        [L.capFlatR, L.capTopY],
        [0, L.capTopY]
    ], lodSeg(20, 14)));
    const capMesh = markNamedPart(makeMesh('bottle_foil_cap', capGeo, matCap));
    animGroup.add(capMesh);
    capGeo.dispose();

    const crimpGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLip * 1.02, L.capSkirtY - 0.002 * S],
        [L.rLip * 1.14, L.capSkirtY + 0.004 * S],
        [L.rLip * 1.14, L.capSkirtY + 0.011 * S],
        [L.rLip * 1.02, L.capSkirtY + 0.014 * S]
    ], lodSeg(20, 14)));
    animGroup.add(makeMesh('bottle_cap_crimp_ring', crimpGeo, matCap));
    crimpGeo.dispose();

    mountSurfaceDecal('bottle_cap_top_decal', capMesh, matCapDecal, [L.capDecalD, L.capDecalD], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: animGroup
    });

    const twineGeo = wrapRibbonOnSurface((y) => evalOuterR(y), L.twineY0, L.twineY1, {
        turns: 3.0, samples: 42, thickness: 0.0048 * S, width: 0.0052 * S, embed: 0.0008 * S, profile: 'round'
    });
    animGroup.add(markNamedPart(makeMesh('bottle_neck_twine', twineGeo, matTwine)));
    twineGeo.dispose();

    const knotY = (L.twineY0 + L.twineY1) * 0.5;
    const knotAng = 0.52;
    const rKnot = evalOuterR(knotY) + 0.0055 * S;
    const knotPos = [Math.sin(knotAng) * rKnot, knotY, Math.cos(knotAng) * rKnot];
    const knotGeo = makeSmoothBlob(0.0105 * S, { wSeg: 10, hSeg: 8, amp: 0.08, seed: 17 });
    const knotMesh = makeMesh('bottle_twine_knot', knotGeo, matTwine);
    knotMesh.position.set(knotPos[0], knotPos[1], knotPos[2]);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const sealGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.0095 * S, 0));
    const sealGem = makeMesh('bottle_freshness_seal', sealGemGeo, matSealGlow);
    sealGem.position.set(
        Math.sin(knotAng) * (rKnot + 0.007 * S),
        knotY,
        Math.cos(knotAng) * (rKnot + 0.007 * S)
    );
    sealGem.scale.set(1.0, 1.0, 0.55);
    sealGem.rotation.y = knotAng;
    animGroup.add(sealGem);
    sealGemGeo.dispose();

    for (const [sideTag, dAng, dropLen] of [['l', -0.14, 0.048 * S], ['r', 0.16, 0.038 * S]]) {
        const tailPts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const y = knotY - t * dropLen;
            const a = knotAng + dAng * t;
            const r = evalOuterR(y) + 0.0075 * S + t * 0.004 * S;
            tailPts.push([Math.sin(a) * r, y, Math.cos(a) * r]);
        }
        const tailGeo = makeTaperedTube(tailPts, [0.0038 * S, 0.0032 * S, 0.0024 * S], 10, 6, { profile: 'round' });
        animGroup.add(makeMesh(`bottle_twine_tail_${sideTag}`, tailGeo, matTwine));
        tailGeo.dispose();
    }

    if (hasWireCarrier) {
        const rCollar = evalOuterR(L.collarY);
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rCollar - 0.001 * S, L.collarY - 0.007 * S],
            [rCollar + 0.008 * S, L.collarY - 0.006 * S],
            [rCollar + 0.008 * S, L.collarY + 0.006 * S],
            [rCollar - 0.001 * S, L.collarY + 0.007 * S]
        ], lodSeg(18, 12)));
        animGroup.add(markNamedPart(makeMesh('carrier_neck_band', collarGeo, matWire)));
        collarGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.020 * S, 0.018 * S, 0.004 * S, 2, 2.3));
        const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const lug = makeMesh(`carrier_hinge_${tag}`, lugGeo, matWire);
            lug.position.set(sgn * (rCollar + 0.009 * S), L.collarY, 0);
            animGroup.add(lug);

            const rivet = makeMesh(`carrier_rivet_${tag}`, rivetGeo, matCap);
            rivet.position.set(sgn * (rCollar + 0.016 * S), L.collarY, 0);
            animGroup.add(rivet);
        }
        lugGeo.dispose();
        rivetGeo.dispose();

        const bailAnchorX = rCollar + 0.010 * S;
        const bailMidX = Math.max(L.rLip * 1.24, bailAnchorX + 0.018 * S);
        const bailPts = [
            [-bailAnchorX, L.collarY, 0],
            [-bailMidX, L.collarY + (L.bailApexY - L.collarY) * 0.36, 0],
            [-L.gripHalfL - 0.022 * S, L.bailApexY - 0.008 * S, 0],
            [0, L.bailApexY, 0],
            [L.gripHalfL + 0.022 * S, L.bailApexY - 0.008 * S, 0],
            [bailMidX, L.collarY + (L.bailApexY - L.collarY) * 0.36, 0],
            [bailAnchorX, L.collarY, 0]
        ];
        const bailGeo = makeTaperedTube(bailPts, L.rWire, lodSeg(24, 16), 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('carrier_wire_bail', bailGeo, matWire)));
        bailGeo.dispose();

        const gripGeo = makeLatheProfile([
            [0, -L.gripHalfL],
            [L.rGrip * 0.78, -L.gripHalfL],
            [L.rGrip, -L.gripHalfL * 0.55],
            [L.rGrip * 1.06, 0],
            [L.rGrip, L.gripHalfL * 0.55],
            [L.rGrip * 0.78, L.gripHalfL],
            [0, L.gripHalfL]
        ], lodSeg(14, 10));
        const gripMesh = markNamedPart(makeMesh('carrier_wood_handle', gripGeo, matWood));
        gripMesh.position.set(0, L.bailApexY - 0.001 * S, 0);
        gripMesh.rotation.z = -Math.PI * 0.5;
        animGroup.add(gripMesh);
        gripGeo.dispose();

        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.006 * S], [L.rGrip * 0.88, -0.006 * S],
            [L.rGrip * 0.88, 0.006 * S], [0, 0.006 * S]
        ], 10));
        for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
            const ferrule = makeMesh(`carrier_ferrule_${tag}`, ferruleGeo, matWire);
            ferrule.position.set(sgn * (L.gripHalfL + 0.003 * S), L.bailApexY - 0.002 * S, 0);
            ferrule.rotation.z = -Math.PI * 0.5;
            animGroup.add(ferrule);
        }
        ferruleGeo.dispose();

        const tagAng = -0.58;
        const tagH = 0.054 * S;
        const tagW = 0.038 * S;
        const tagThick = 0.006 * S;
        const tagCenterY = L.bodyH + L.shoulderH * 0.44;
        const tagYBot = tagCenterY - tagH * 0.5;
        const tagYTop = tagCenterY + tagH * 0.5;
        let maxGlassSpanR = 0;
        for (let k = 0; k <= 6; k++) {
            const ySample = tagYBot + (k / 6) * (tagYTop - tagYBot);
            maxGlassSpanR = Math.max(maxGlassSpanR, evalOuterR(ySample));
        }
        const rTag = maxGlassSpanR + 0.011 * S;
        const tagPos = [Math.sin(tagAng) * rTag, tagCenterY, Math.cos(tagAng) * rTag];

        const tagCordPts = [
            [Math.sin(tagAng) * (rCollar + 0.005 * S), L.collarY - 0.002 * S, Math.cos(tagAng) * (rCollar + 0.005 * S)],
            [Math.sin(tagAng) * (rTag * 0.85), (L.collarY + tagYTop) * 0.5, Math.cos(tagAng) * (rTag * 0.85)],
            [Math.sin(tagAng) * rTag, tagYTop - 0.004 * S, Math.cos(tagAng) * rTag]
        ];
        const tagCordGeo = makeTaperedTube(tagCordPts, 0.0026 * S, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh('carrier_hang_cord', tagCordGeo, matTwine));
        tagCordGeo.dispose();

        const tagGeo = makeRoundedBox(tagW, tagH, tagThick, 0.003 * S, 1, 2.3);
        const tagMesh = markNamedPart(makeMesh('carrier_creamery_tag', tagGeo, matPaper));
        tagMesh.position.set(tagPos[0], tagPos[1], tagPos[2]);
        tagMesh.rotation.set(0, tagAng, 0.07);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const eyeletGeo = new THREE.TorusGeometry(0.0055 * S, 0.0018 * S, 6, 12);
        const eyelet = makeMesh('carrier_tag_eyelet', eyeletGeo, matWire);
        eyelet.position.set(
            Math.sin(tagAng) * (rTag + 0.002 * S),
            tagYTop - 0.008 * S,
            Math.cos(tagAng) * (rTag + 0.002 * S)
        );
        eyelet.rotation.y = tagAng;
        animGroup.add(eyelet);
        eyeletGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_milk_bottle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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