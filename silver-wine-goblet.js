// Asset: silver_wine_goblet | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Ceremonial sterling silver wine goblet with chased filigree, velvet foot pad,
// recessed double-walled bowl, glossy wine meniscus, and optional gem collar.

export const meta = {
    id: 'silver_wine_goblet',
    name: 'Silver Wine Goblet',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink', 'tabletop_prop'],
    sceneTags: ['goblet', 'chalice', 'wine', 'silver', 'loot', 'pickup', 'medieval', 'banquet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        finish: { type: 'select', group: 'style', default: 'sterling', options: ['sterling', 'gilded_silver', 'oxidized_pewter'] },
        wineColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.25, max: 0.88, step: 0.06 },
        stemHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasGemCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Sterling Goblet', values: { finish: 'sterling', wineColor: '', fillRatio: 0.72, stemHeight: 1.0, hasGemCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tavern Pewter Cup', values: { finish: 'oxidized_pewter', wineColor: '#5B1028', fillRatio: 0.40, stemHeight: 0.85, hasGemCollar: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Ceremonial Chalice', values: { finish: 'gilded_silver', wineColor: '#8E1432', fillRatio: 0.86, stemHeight: 1.22, hasGemCollar: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Moonlit Enchanted Wine', values: { finish: 'sterling', wineColor: '#9B1742', fillRatio: 0.76, stemHeight: 1.05, hasGemCollar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Gilded Mead Chalice', values: { finish: 'gilded_silver', wineColor: '#C87D20', fillRatio: 0.62, stemHeight: 0.90, hasGemCollar: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['royal_wine_decanter', 'silver_banquet_platter', 'ornate_brass_candlestick', 'jeweled_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const finish = pick(options.finish, ['sterling', 'gilded_silver', 'oxidized_pewter'], 'sterling');
    const wineColor = typeof options.wineColor === 'string' ? options.wineColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.25, 0.88, 0.72);
    const stemHeight = clamp(options.stemHeight, 0.85, 1.25, 1.0);
    const hasGemCollar = options.hasGemCollar !== undefined ? Boolean(options.hasGemCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ finish, wineColor, fillRatio, stemHeight, hasGemCollar, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: hasGemCollar ? 'epic' : 'rare'
    });

    const PALETTES = {
        sterling: { primary: '#CBD4DF', recess: '#7B8594', trim: '#D4A24C', wine: '#7A112B', gem: '#D9264E', velvet: '#6B1E2E' },
        gilded_silver: { primary: '#D8DDE4', recess: '#8A8478', trim: '#E2B452', wine: '#8C1530', gem: '#E83B5E', velvet: '#5C1826' },
        oxidized_pewter: { primary: '#9AA3AE', recess: '#58606B', trim: '#B89B62', wine: '#5B1028', gem: '#B52B4A', velvet: '#4A242D' }
    };
    const pal = PALETTES[finish] || PALETTES.sterling;
    const wineHex = resolveHex(wineColor, pal.wine);

    const footH = 0.068 * S;
    const stemLen = 0.145 * S * stemHeight;
    const cupBotY = footH + stemLen;
    const cupH = 0.210 * S;
    const cupTopY = cupBotY + cupH;

    const L = strictLayout({
        S,
        footH,
        stemLen,
        cupBotY,
        cupH,
        cupTopY,
        cupInnerFloorY: cupBotY + 0.026 * S,
        knopY: footH + stemLen * 0.52,
        crestY: cupBotY + cupH * 0.52,
        rFoot: 0.114 * S,
        rStem: 0.024 * S,
        rKnop: 0.048 * S,
        rBelly: 0.126 * S,
        rRim: 0.136 * S,
        wallThick: 0.015 * S,
        totalH: cupTopY
    });

    const matSilver = makeMat('mat_goblet_silver', 'primary_surface', {
        color: pal.primary, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', aoMode: 'warm'
    });
    const matSilverDark = makeMat('mat_goblet_recess', 'secondary_trim', {
        color: pal.recess, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.76,
        microKind: 'metal'
    });
    const matGoldTrim = makeMat('mat_goblet_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
    });
    const matVelvet = makeMat('mat_goblet_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWine = makeMat('mat_goblet_wine', 'glass_clear', {
        color: wineHex, roughness: 0.10, metalness: 0.08,
        clearcoat: 0.85, clearcoatRoughness: 0.08,
        transparent: false, depthWrite: true
    });
    const matGem = makeMat('mat_goblet_gem', 'emissive_core', {
        color: pal.gem, roughness: 0.10, metalness: 0.18,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.18,
        nightEmissive: pal.gem, nightEmissiveIntensity: 1.35, nightUseAccent: false
    });

    const matCrestDecal = makeCanvasDecal('mat_goblet_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        const grad = ctx.createRadialGradient(cx, cy - r * 0.2, r * 0.1, cx, cy, r);
        grad.addColorStop(0, '#8E1F38');
        grad.addColorStop(1, '#4B0E1D');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#F2CF78';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.36, cy + r * 0.14);
        ctx.lineTo(cx - r * 0.44, cy - r * 0.26);
        ctx.lineTo(cx - r * 0.16, cy - r * 0.04);
        ctx.lineTo(cx, cy - r * 0.38);
        ctx.lineTo(cx + r * 0.16, cy - r * 0.04);
        ctx.lineTo(cx + r * 0.44, cy - r * 0.26);
        ctx.lineTo(cx + r * 0.36, cy + r * 0.14);
        ctx.closePath();
        ctx.fill();

        ctx.fillRect(cx - r * 0.36, cy + r * 0.20, r * 0.72, r * 0.11);
        for (const gx of [-0.26, 0, 0.26]) {
            ctx.beginPath();
            ctx.arc(cx + r * gx, cy + r * 0.46, r * 0.07, 0, Math.PI * 2);
            ctx.fill();
        }
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.32,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: '#D4A24C', nightEmissiveIntensity: 0.30
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.finish] || PALETTES.sterling;
        const wHex = rHex(applied.wineColor, p.wine);
        if (matByName.mat_goblet_silver) matByName.mat_goblet_silver.color.set(p.primary);
        if (matByName.mat_goblet_recess) matByName.mat_goblet_recess.color.set(p.recess);
        if (matByName.mat_goblet_trim) matByName.mat_goblet_trim.color.set(p.trim);
        if (matByName.mat_goblet_velvet) matByName.mat_goblet_velvet.color.set(p.velvet);
        if (matByName.mat_goblet_wine) matByName.mat_goblet_wine.color.set(wHex);
        if (matByName.mat_goblet_gem) {
            matByName.mat_goblet_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_goblet_gem, p.gem, 0.18);
            setNightEmissive(matByName.mat_goblet_gem, p.gem, 1.35);
        }
    });

    const evalFootR = (y) => {
        const u = Math.max(0, Math.min(1, (y - 0.012 * S) / (L.footH - 0.012 * S)));
        return L.rFoot * (1 - u * 0.72) + L.rStem * u * 0.45 * Math.sin(u * Math.PI * 0.5);
    };

    const evalCupOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.cupBotY) / L.cupH));
        if (u < 0.45) {
            const k = u / 0.45;
            return L.rStem * 1.45 + (L.rBelly - L.rStem * 1.45) * Math.sin(k * Math.PI * 0.5);
        }
        const k = (u - 0.45) / 0.55;
        return L.rBelly - 0.008 * S * Math.sin(k * Math.PI) + (L.rRim - L.rBelly) * (k * k);
    };

    const evalCupInnerR = (y) => Math.max(0.018 * S, evalCupOuterR(y) - L.wallThick);

    // 1. Foot & Velvet Base Pad
    const padGeo = makeLatheProfile([
        [0, 0], [L.rFoot * 0.88, 0], [L.rFoot * 0.88, 0.007 * S], [0, 0.007 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('goblet_felt_pad', padGeo, matVelvet)));
    padGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.005 * S], [L.rFoot, 0.005 * S], [L.rFoot * 0.98, 0.016 * S],
        [L.rFoot * 0.86, 0.024 * S], [L.rFoot * 0.68, 0.040 * S],
        [L.rFoot * 0.42, 0.056 * S], [L.rStem * 1.38, L.footH], [0, L.footH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('goblet_foot_base', footGeo, matSilver)));
    footGeo.dispose();

    const footRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 0.94, 0.006 * S], [L.rFoot * 1.04, 0.009 * S],
        [L.rFoot * 1.04, 0.018 * S], [L.rFoot * 0.94, 0.020 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('goblet_foot_rim_bead', footRimGeo, matGoldTrim)));
    footRimGeo.dispose();

    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const c = Math.cos(ang), s = Math.sin(ang);
        const pts = [];
        for (let k = 0; k <= 5; k++) {
            const y = 0.018 * S + (k / 5) * (L.footH - 0.022 * S);
            const r = evalFootR(y) + 0.004 * S;
            pts.push([c * r, y, s * r]);
        }
        const ribGeo = makeTaperedTube(pts, [0.008 * S, 0.006 * S, 0.004 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`goblet_foot_flute_${i + 1}`, ribGeo, matSilverDark));
        ribGeo.dispose();
    }

    // 2. Sculpted Baluster Stem & Central Knop
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.footH - 0.010 * S],
        [L.rStem * 1.55, L.footH - 0.002 * S],
        [L.rStem * 1.15, L.footH + L.stemLen * 0.14],
        [L.rStem * 0.88, L.footH + L.stemLen * 0.30],
        [L.rStem * 1.24, L.knopY - 0.018 * S],
        [L.rStem * 1.24, L.knopY + 0.018 * S],
        [L.rStem * 0.86, L.footH + L.stemLen * 0.74],
        [L.rStem * 1.18, L.footH + L.stemLen * 0.90],
        [L.rStem * 1.65, L.cupBotY + 0.014 * S],
        [0, L.cupBotY + 0.014 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('goblet_stem_shaft', stemGeo, matSilver)));
    stemGeo.dispose();

    const gripWrapGeo = makeLatheProfile([
        [L.rStem * 0.94, L.footH + L.stemLen * 0.18],
        [L.rStem * 1.08, L.footH + L.stemLen * 0.20],
        [L.rStem * 1.08, L.footH + L.stemLen * 0.34],
        [L.rStem * 0.94, L.footH + L.stemLen * 0.36]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('goblet_stem_grip_wrap', gripWrapGeo, matVelvet)));
    gripWrapGeo.dispose();

    const knopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.knopY - 0.024 * S],
        [L.rStem * 1.28, L.knopY - 0.024 * S],
        [L.rKnop, L.knopY - 0.007 * S],
        [L.rKnop * 1.03, L.knopY],
        [L.rKnop, L.knopY + 0.007 * S],
        [L.rStem * 1.28, L.knopY + 0.024 * S],
        [0, L.knopY + 0.024 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('goblet_stem_knop', knopGeo, matSilver)));
    knopGeo.dispose();

    for (const [tag, dy] of [['bot', -0.024 * S], ['top', 0.024 * S]]) {
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rStem * 1.08, L.knopY + dy - 0.006 * S],
            [L.rStem * 1.48, L.knopY + dy - 0.004 * S],
            [L.rStem * 1.48, L.knopY + dy + 0.004 * S],
            [L.rStem * 1.08, L.knopY + dy + 0.006 * S]
        ], 18));
        animGroup.add(makeMesh(`goblet_knop_collar_${tag}`, ringGeo, matGoldTrim));
        ringGeo.dispose();
    }

    const calyxCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rStem * 1.20, L.cupBotY - 0.012 * S],
        [L.rStem * 2.10, L.cupBotY - 0.004 * S],
        [L.rStem * 2.20, L.cupBotY + 0.010 * S],
        [L.rStem * 1.40, L.cupBotY + 0.014 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('goblet_calyx_collar', calyxCollarGeo, matGoldTrim)));
    calyxCollarGeo.dispose();

    // 3. Double-Walled Hollow Silver Cup Bowl
    const cupPts = [[0, L.cupBotY]];
    const steps = 10;
    for (let i = 0; i <= steps; i++) {
        const y = L.cupBotY + (i / steps) * L.cupH;
        cupPts.push([evalCupOuterR(y), y]);
    }
    cupPts.push([L.rRim + 0.004 * S, L.cupTopY - 0.004 * S]);
    cupPts.push([L.rRim, L.cupTopY + 0.002 * S]);
    cupPts.push([L.rRim - L.wallThick * 0.45, L.cupTopY + 0.003 * S]);
    cupPts.push([L.rRim - L.wallThick, L.cupTopY - 0.002 * S]);
    for (let i = steps - 1; i >= 1; i--) {
        const y = L.cupInnerFloorY + (i / steps) * (L.cupTopY - L.cupInnerFloorY);
        cupPts.push([evalCupInnerR(y), y]);
    }
    cupPts.push([0, L.cupInnerFloorY]);

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupPts, 28));
    const cupMesh = markNamedPart(makeMesh('goblet_cup_bowl', cupGeo, matSilver));
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRim - 0.002 * S, L.cupTopY - 0.010 * S],
        [L.rRim + 0.007 * S, L.cupTopY - 0.006 * S],
        [L.rRim + 0.007 * S, L.cupTopY + 0.004 * S],
        [L.rRim - 0.004 * S, L.cupTopY + 0.005 * S]
    ], 28));
    animGroup.add(markNamedPart(makeMesh('goblet_lip_gold_rim', lipRimGeo, matGoldTrim)));
    lipRimGeo.dispose();

    const bandY0 = L.cupBotY + L.cupH * 0.34;
    const bandY1 = L.cupBotY + L.cupH * 0.68;
    const bandGeo = makeLatheProfile([
        [evalCupOuterR(bandY0) - 0.001 * S, bandY0],
        [evalCupOuterR(bandY0) + 0.004 * S, bandY0 + 0.004 * S],
        [evalCupOuterR((bandY0 + bandY1) * 0.5) + 0.004 * S, (bandY0 + bandY1) * 0.5],
        [evalCupOuterR(bandY1) + 0.004 * S, bandY1 - 0.004 * S],
        [evalCupOuterR(bandY1) - 0.001 * S, bandY1]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('goblet_belly_frieze', bandGeo, matSilverDark)));
    bandGeo.dispose();

    for (const [tag, by] of [['bot', bandY0], ['top', bandY1]]) {
        const rB = evalCupOuterR(by);
        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rB - 0.001 * S, by - 0.005 * S],
            [rB + 0.008 * S, by - 0.003 * S],
            [rB + 0.008 * S, by + 0.003 * S],
            [rB - 0.001 * S, by + 0.005 * S]
        ], 24));
        animGroup.add(makeMesh(`goblet_frieze_bead_${tag}`, beadGeo, matGoldTrim));
        beadGeo.dispose();
    }

    // 4. Glossy Opaque Wine Liquid + Concave Meniscus (glTF 2.0 Zero-Flicker)
    const liqTopY = L.cupInnerFloorY + (L.cupTopY - L.cupInnerFloorY - 0.016 * S) * fillRatio;
    const liqPts = [[0, L.cupInnerFloorY + 0.003 * S]];
    for (let i = 1; i <= 5; i++) {
        const y = L.cupInnerFloorY + 0.003 * S + (i / 5) * (liqTopY - (L.cupInnerFloorY + 0.003 * S));
        liqPts.push([evalCupInnerR(y) - 0.003 * S, y]);
    }
    const rLiqTop = evalCupInnerR(liqTopY) - 0.003 * S;
    liqPts.push([rLiqTop * 0.90, liqTopY - 0.004 * S]);
    liqPts.push([rLiqTop * 0.45, liqTopY - 0.005 * S]);
    liqPts.push([0, liqTopY - 0.005 * S]);

    const wineGeo = makeLatheProfile(liqPts, 24);
    animGroup.add(markNamedPart(makeMesh('goblet_wine_liquid', wineGeo, matWine, false)));
    wineGeo.dispose();

    // 5. Front Heraldic Cartouche + Surface Decal & Rear Hallmark Medallion
    const rCrest = evalCupOuterR(L.crestY);
    const cartoucheGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.014 * S, 0.030 * S, 2, 2.2));
    const cartoucheMesh = markNamedPart(makeMesh('goblet_front_cartouche', cartoucheGeo, matGoldTrim));
    cartoucheMesh.position.set(0, L.crestY, rCrest + 0.003 * S);
    animGroup.add(cartoucheMesh);
    cartoucheGeo.dispose();

    mountSurfaceDecal('goblet_crest_decal', cartoucheMesh, matCrestDecal, [0.054 * S, 0.054 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rearClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.054 * S, 0.012 * S, 0.016 * S, 2, 2.4));
    const rearClasp = markNamedPart(makeMesh('goblet_rear_hallmark', rearClaspGeo, matGoldTrim));
    rearClasp.position.set(0, L.crestY, -(rCrest + 0.002 * S));
    animGroup.add(rearClasp);
    rearClaspGeo.dispose();

    // 6. Structure Knob: Embossed Cabochon Gem Collar & Sculpted Filigree Ribs
    if (hasGemCollar) {
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.019 * S, 0], [0.021 * S, 0.006 * S], [0.016 * S, 0.010 * S], [0, 0.008 * S]
        ], 12));
        const gemBaseGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 1));

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const rMount = evalCupOuterR(L.crestY) + 0.003 * S;

            const bezel = makeMesh(`goblet_cup_bezel_${i + 1}`, bezelGeo, matGoldTrim);
            bezel.position.set(c * rMount, L.crestY, s * rMount);
            bezel.rotation.set(0, -ang + Math.PI * 0.5, 0);
            bezel.rotateX(Math.PI * 0.5);
            animGroup.add(bezel);

            const gem = makeMesh(`goblet_cup_gem_${i + 1}`, gemBaseGeo, matGem, false);
            gem.position.set(c * (rMount + 0.008 * S), L.crestY, s * (rMount + 0.008 * S));
            gem.scale.set(1.0, 1.15, 0.72);
            gem.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(gem);
        }

        const knopGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.009 * S, 0));
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const gem = makeMesh(`goblet_knop_gem_${i + 1}`, knopGemGeo, matGem, false);
            gem.position.set(Math.cos(ang) * (L.rKnop + 0.004 * S), L.knopY, Math.sin(ang) * (L.rKnop + 0.004 * S));
            animGroup.add(gem);
        }

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 6; k++) {
                const y = L.cupBotY + 0.008 * S + (k / 6) * (bandY0 - L.cupBotY);
                const r = evalCupOuterR(y) + 0.006 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.007 * S, 0.006 * S, 0.005 * S], 10, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`goblet_calyx_rib_${i + 1}`, ribGeo, matGoldTrim));
            ribGeo.dispose();
        }

        bezelGeo.dispose();
        gemBaseGeo.dispose();
        knopGemGeo.dispose();
    }

    // 7. Sockets & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.knopY, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_goblet_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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