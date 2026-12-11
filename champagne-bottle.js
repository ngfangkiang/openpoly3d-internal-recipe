// Asset: champagne_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vintage stylized champagne bottle with recessed punt, glossy liquid, rising bubbles, foil muselet cage, wax seal & dual curved labels.
export const meta = {
    id: 'champagne_bottle',
    name: 'Vintage Champagne Bottle',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_beverage', 'celebration_prop'],
    sceneTags: ['champagne', 'bottle', 'beverage', 'celebration', 'food', 'pickup', 'luxury', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brut_emerald', options: ['brut_emerald', 'rose_blush', 'imperial_noir'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.45, max: 0.88, step: 0.06 },
        hasFoilAndMuselet: { type: 'boolean', group: 'structure', default: true },
        hasWaxSeal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brut Reserve', values: { colorway: 'brut_emerald', accentColor: '', fillRatio: 0.76, hasFoilAndMuselet: true, hasWaxSeal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Demi Unwrapped', values: { colorway: 'rose_blush', accentColor: '', fillRatio: 0.52, hasFoilAndMuselet: false, hasWaxSeal: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Magnum', values: { colorway: 'imperial_noir', accentColor: '', fillRatio: 0.86, hasFoilAndMuselet: true, hasWaxSeal: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Midnight Gala Glow', values: { colorway: 'imperial_noir', accentColor: '#FFD166', fillRatio: 0.80, hasFoilAndMuselet: true, hasWaxSeal: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Artisan Rose Corked', values: { colorway: 'rose_blush', accentColor: '#FF6B9E', fillRatio: 0.64, hasFoilAndMuselet: false, hasWaxSeal: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['crystal_champagne_flute', 'silver_ice_bucket', 'celebration_tier_cake', 'artisan_cheese_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brut_emerald', 'rose_blush', 'imperial_noir'], 'brut_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.88, 0.76);
    const hasFoilAndMuselet = options.hasFoilAndMuselet !== undefined ? Boolean(options.hasFoilAndMuselet) : true;
    const hasWaxSeal = options.hasWaxSeal !== undefined ? Boolean(options.hasWaxSeal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fillRatio, hasFoilAndMuselet, hasWaxSeal, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        brut_emerald: {
            glass: '#2D6A4F', liquid: '#F2C96B', meniscus: '#FFF4D2', foil: '#D9A84E',
            wire: '#B89242', wax: '#B8293D', ribbon: '#9E1F32', cork: '#A6784B',
            labelBg: '#FFF8EA', labelInk: '#1F2A24', bubble: '#FFE89E', vintage: 'CUVEE 1928'
        },
        rose_blush: {
            glass: '#B8C8B4', liquid: '#F08CA2', meniscus: '#FFE6EC', foil: '#E6A49A',
            wire: '#C98A7E', wax: '#D6456B', ribbon: '#C94A6A', cork: '#B08256',
            labelBg: '#FFF5F7', labelInk: '#4A2030', bubble: '#FFC2D4', vintage: 'ROSE BRUT'
        },
        imperial_noir: {
            glass: '#2B3038', liquid: '#F5C451', meniscus: '#FFF2C6', foil: '#E5B94E',
            wire: '#C49A3D', wax: '#1E242B', ribbon: '#2A3442', cork: '#8F623B',
            labelBg: '#1C2026', labelInk: '#F4D58D', bubble: '#FFD166', vintage: 'GRAND CRU'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.brut_emerald;
    const foilHex = resolveHex(accentColor, pal.foil);
    const bubbleHex = resolveHex(accentColor, pal.bubble);

    const L = strictLayout({
        S,
        rBody: 0.072 * S,
        rPunt: 0.044 * S,
        puntH: 0.022 * S,
        cylH: 0.175 * S,
        shoulderTopY: 0.285 * S,
        neckTopY: 0.395 * S,
        rNeckBot: 0.032 * S,
        rNeckTop: 0.023 * S,
        corkBaseY: 0.372 * S,
        corkTopY: 0.436 * S,
        rCorkStem: 0.017 * S,
        rCorkCap: 0.027 * S,
        labelCenterY: 0.102 * S,
        labelH: 0.092 * S,
        labelW: 0.106 * S,
        rWax: 0.018 * S
    });

    const evalOuterR = (y) => {
        if (y <= 0.014 * S) {
            const t = Math.max(0, y / (0.014 * S));
            return L.rBody * (0.88 + 0.12 * t);
        }
        if (y <= L.cylH) return L.rBody;
        if (y <= L.shoulderTopY) {
            const u = (y - L.cylH) / (L.shoulderTopY - L.cylH);
            return L.rBody + (L.rNeckBot - L.rBody) * (0.5 - 0.5 * Math.cos(u * Math.PI));
        }
        const v = Math.max(0, Math.min(1, (y - L.shoulderTopY) / (L.neckTopY - L.shoulderTopY)));
        return L.rNeckBot + (L.rNeckTop - L.rNeckBot) * v;
    };

    const matGlass = makeMat('mat_champagne_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.48, side: THREE.FrontSide, depthWrite: false
    });
    const matPunt = makeMat('mat_champagne_punt', 'secondary_trim', {
        color: pal.glass, roughness: 0.16, metalness: 0.18
    });
    const matLiquid = makeMat('mat_champagne_liquid', 'primary_surface', {
        color: pal.liquid, roughness: 0.14, metalness: 0.05
    });
    const matMeniscus = makeMat('mat_champagne_meniscus', 'organic_skin', {
        color: pal.meniscus, roughness: 0.38, metalness: 0.02
    });
    const matBubbles = makeMat('mat_champagne_bubbles', 'emissive_core', {
        color: bubbleHex, roughness: 0.12, metalness: 0.04,
        emissive: bubbleHex, emissiveIntensity: nightMode ? 1.35 : 0.25,
        dayEmissive: bubbleHex, dayEmissiveIntensity: 0.25,
        nightEmissive: bubbleHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCork = makeMat('mat_champagne_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matFoil = makeMat('mat_champagne_foil', 'metal_hardware', {
        color: foilHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWire = makeMat('mat_champagne_wire', 'metal_hardware', {
        color: pal.wire, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86
    });
    const matWax = makeMat('mat_champagne_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.42, metalness: 0.04, microKind: 'leather'
    });
    const matRibbon = makeMat('mat_champagne_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTwine = makeMat('mat_champagne_twine', 'cloth_accent', {
        color: '#C7A97B', roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
    });

    const matFrontLabel = makeCanvasDecal('mat_champagne_front_label', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = foilHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        ctx.fillStyle = foilHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 44);
        ctx.lineTo(w * 0.5 + 14, 62);
        ctx.lineTo(w * 0.5, 80);
        ctx.lineTo(w * 0.5 - 14, 62);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = pal.labelInk;
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('MAISON DOREE', w * 0.5, 134, w - 76);
        ctx.font = 'bold 24px Georgia, serif';
        ctx.fillStyle = foilHex;
        ctx.fillText(pal.vintage, w * 0.5, 174, w - 90);
        ctx.fillStyle = pal.labelInk;
        ctx.font = '600 18px Georgia, serif';
        ctx.fillText('CHAMPAGNE · BRUT', w * 0.5, 214, w - 84);
        ctx.font = '15px sans-serif';
        ctx.fillText('750 ML   ·   12.5% VOL', w * 0.5, 246, w - 90);
    }, { width: 512, height: 288, roughness: 0.68, metalness: 0.06 });

    const matBackLabel = makeCanvasDecal('mat_champagne_back_label', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = foilHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.labelInk;
        ctx.textAlign = 'center';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillText('APPELLATION', w * 0.5, 76, w - 64);
        ctx.font = '18px Georgia, serif';
        ctx.fillText('PRODUIT DE FRANCE', w * 0.5, 114, w - 64);
        ctx.fillStyle = foilHex;
        ctx.fillRect(w * 0.28, 134, w * 0.44, 4);
        ctx.fillStyle = pal.labelInk;
        ctx.font = '16px sans-serif';
        ctx.fillText('SERVE CHILLED 6-8 C', w * 0.5, 174, w - 64);
        ctx.fillText('LOT NO. 0428-R', w * 0.5, 206, w - 64);
    }, { width: 384, height: 256, roughness: 0.72, metalness: 0.04 });

    const matCapCrest = makeCanvasDecal('mat_champagne_cap_crest', (ctx, w, h) => {
        ctx.fillStyle = foilHex;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.labelInk;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.labelInk;
        ctx.textAlign = 'center';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillText('MD', w * 0.5, h * 0.56, w * 0.55);
    }, { size: 256, clipCircle: true, roughness: 0.26, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brut_emerald;
        const fHex = rHex(applied.accentColor, p.foil);
        const bHex = rHex(applied.accentColor, p.bubble);
        if (matByName.mat_champagne_glass) matByName.mat_champagne_glass.color.set(p.glass);
        if (matByName.mat_champagne_punt) matByName.mat_champagne_punt.color.set(p.glass);
        if (matByName.mat_champagne_liquid) matByName.mat_champagne_liquid.color.set(p.liquid);
        if (matByName.mat_champagne_meniscus) matByName.mat_champagne_meniscus.color.set(p.meniscus);
        if (matByName.mat_champagne_foil) matByName.mat_champagne_foil.color.set(fHex);
        if (matByName.mat_champagne_wire) matByName.mat_champagne_wire.color.set(p.wire);
        if (matByName.mat_champagne_wax) matByName.mat_champagne_wax.color.set(p.wax);
        if (matByName.mat_champagne_ribbon) matByName.mat_champagne_ribbon.color.set(p.ribbon);
        if (matByName.mat_champagne_cork) matByName.mat_champagne_cork.color.set(p.cork);
        if (matByName.mat_champagne_bubbles) {
            matByName.mat_champagne_bubbles.color.set(bHex);
            setDayEmissive(matByName.mat_champagne_bubbles, bHex, 0.25);
            setNightEmissive(matByName.mat_champagne_bubbles, bHex, 1.35);
        }
    });

    const glassPts = [
        [0, L.puntH],
        [L.rPunt * 0.72, L.puntH * 0.82],
        [L.rPunt, 0.004 * S],
        [L.rBody * 0.88, 0],
        [L.rBody, 0.014 * S],
        [L.rBody, L.cylH]
    ];
    for (let i = 1; i <= 6; i++) {
        const y = L.cylH + (i / 6) * (L.shoulderTopY - L.cylH);
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeckTop * 1.06, L.neckTopY - 0.022 * S],
        [L.rNeckTop * 1.24, L.neckTopY - 0.012 * S],
        [L.rNeckTop * 1.24, L.neckTopY - 0.002 * S],
        [L.rNeckTop * 1.05, L.neckTopY],
        [L.rCorkStem * 1.02, L.neckTopY],
        [L.rCorkStem * 1.02, L.corkBaseY]
    );
    const glassGeo = makeLatheProfile(glassPts, 20);
    const glassMesh = markNamedPart(makeMesh('champagne_outer_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const puntRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPunt * 0.96, 0.002 * S], [L.rBody * 0.88, 0],
        [L.rBody * 0.96, 0.008 * S], [L.rPunt * 0.96, 0.008 * S]
    ], 18));
    animGroup.add(makeMesh('champagne_punt_ring', puntRingGeo, matPunt));
    puntRingGeo.dispose();

    const liqBotY = L.puntH + 0.014 * S;
    const liqMaxY = L.shoulderTopY - 0.018 * S;
    const liqTopY = liqBotY + (liqMaxY - liqBotY) * fillRatio;
    const liqPts = [[0, liqBotY], [L.rBody * 0.82, liqBotY]];
    if (liqTopY > L.cylH) {
        liqPts.push([L.rBody * 0.85, L.cylH]);
        for (let i = 1; i <= 4; i++) {
            const y = L.cylH + (i / 4) * (liqTopY - L.cylH);
            liqPts.push([evalOuterR(y) * 0.85, y]);
        }
    } else {
        liqPts.push([L.rBody * 0.85, liqTopY]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('champagne_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopY) * 0.84;
    const menGeo = makeLatheProfile([
        [0, liqTopY + 0.001 * S], [rMeniscus, liqTopY + 0.001 * S],
        [rMeniscus * 0.96, liqTopY + 0.009 * S], [0, liqTopY + 0.007 * S]
    ], 16);
    animGroup.add(makeMesh('champagne_meniscus', menGeo, matMeniscus, false));
    menGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const bubbleRows = [
        [1, 0.018, 0.25, 0.015, 0.85],
        [2, -0.022, 0.42, 0.012, 1.0],
        [3, 0.010, 0.58, -0.020, 0.78],
        [4, -0.014, 0.72, -0.014, 0.92],
        [5, 0.020, 0.84, 0.008, 0.70],
        [6, -0.006, 0.92, 0.022, 0.65]
    ];
    for (const [bi, bx, frac, bz, bs] of bubbleRows) {
        const by = liqBotY + (liqTopY - liqBotY - 0.014 * S) * frac;
        const maxR = Math.max(0.012 * S, evalOuterR(by) * 0.68);
        const rad = Math.hypot(bx * S, bz * S);
        const clampK = rad > maxR ? maxR / rad : 1.0;
        const bub = makeMesh(`champagne_bubble_${bi}`, bubbleGeo, matBubbles, false);
        bub.position.set(bx * S * clampK, by, bz * S * clampK);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.corkBaseY], [L.rCorkStem, L.corkBaseY],
        [L.rCorkStem * 1.04, L.neckTopY + 0.006 * S],
        [L.rCorkCap * 0.92, L.neckTopY + 0.016 * S],
        [L.rCorkCap, L.corkTopY - 0.012 * S],
        [L.rCorkCap * 0.82, L.corkTopY - 0.002 * S],
        [0, L.corkTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('champagne_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const trimBotY = L.labelCenterY - L.labelH * 0.5 - 0.004 * S;
    const trimTopY = L.labelCenterY + L.labelH * 0.5 + 0.004 * S;
    for (const [tag, ty] of [['bot', trimBotY], ['top', trimTopY]]) {
        const trimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBody - 0.002 * S, ty - 0.003 * S], [L.rBody + 0.0035 * S, ty - 0.002 * S],
            [L.rBody + 0.0035 * S, ty + 0.002 * S], [L.rBody - 0.002 * S, ty + 0.003 * S]
        ], 20));
        animGroup.add(makeMesh(`champagne_label_trim_${tag}`, trimGeo, matFoil));
        trimGeo.dispose();
    }

    const labelOffsetV = L.labelCenterY - L.neckTopY * 0.5;
    mountSurfaceDecal('champagne_front_label_decal', glassMesh, matFrontLabel, [L.labelW, L.labelH], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, labelOffsetV]
    });
    mountSurfaceDecal('champagne_back_label_decal', glassMesh, matBackLabel, [L.labelW * 0.72, L.labelH * 0.78], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, labelOffsetV]
    });

    if (hasFoilAndMuselet) {
        const foilBotY = L.shoulderTopY - 0.032 * S;
        const foilPts = [[evalOuterR(foilBotY) - 0.002 * S, foilBotY]];
        for (let i = 0; i <= 6; i++) {
            const y = foilBotY + (i / 6) * (L.neckTopY - 0.008 * S - foilBotY);
            foilPts.push([evalOuterR(y) + 0.0028 * S, y]);
        }
        foilPts.push([L.rNeckTop * 1.18, L.neckTopY - 0.004 * S], [L.rNeckTop * 1.02, L.neckTopY - 0.004 * S]);
        const foilGeo = makeLatheProfile(foilPts, 18);
        animGroup.add(markNamedPart(makeMesh('champagne_neck_foil', foilGeo, matFoil)));
        foilGeo.dispose();

        const rFoilBot = evalOuterR(foilBotY);
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rFoilBot - 0.001 * S, foilBotY - 0.004 * S], [rFoilBot + 0.006 * S, foilBotY - 0.002 * S],
            [rFoilBot + 0.006 * S, foilBotY + 0.008 * S], [rFoilBot + 0.001 * S, foilBotY + 0.010 * S]
        ], 18));
        animGroup.add(makeMesh('champagne_foil_collar_band', collarGeo, matWire));
        collarGeo.dispose();

        const studGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const stud = makeMesh(`champagne_foil_stud_${i + 1}`, studGeo, matFoil);
            stud.position.set(Math.cos(a) * (rFoilBot + 0.0055 * S), foilBotY + 0.003 * S, Math.sin(a) * (rFoilBot + 0.0055 * S));
            animGroup.add(stud);
        }
        studGeo.dispose();

        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.corkTopY - 0.004 * S], [L.rCorkCap * 0.96, L.corkTopY - 0.004 * S],
            [L.rCorkCap * 0.94, L.corkTopY + 0.004 * S], [L.rCorkCap * 0.80, L.corkTopY + 0.006 * S],
            [0, L.corkTopY + 0.006 * S]
        ], 16));
        const capMesh = markNamedPart(makeMesh('champagne_muselet_cap', capGeo, matFoil));
        animGroup.add(capMesh);
        capGeo.dispose();

        mountSurfaceDecal('champagne_muselet_cap_decal', capMesh, matCapCrest, [L.rCorkCap * 1.44, L.rCorkCap * 1.44], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0025
        });

        const wireCollarY = L.neckTopY - 0.014 * S;
        const rWireCollar = L.rNeckTop * 1.32;
        const wireCollarGeo = makeLatheProfile([
            [rWireCollar - 0.003 * S, wireCollarY - 0.003 * S], [rWireCollar + 0.003 * S, wireCollarY - 0.003 * S],
            [rWireCollar + 0.003 * S, wireCollarY + 0.003 * S], [rWireCollar - 0.003 * S, wireCollarY + 0.003 * S]
        ], 16);
        animGroup.add(makeMesh('champagne_muselet_collar', wireCollarGeo, matWire));
        wireCollarGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const pts = [
                [c * rWireCollar, wireCollarY, s * rWireCollar],
                [c * (L.rNeckTop * 1.36), L.neckTopY + 0.002 * S, s * (L.rNeckTop * 1.36)],
                [c * (L.rCorkCap + 0.004 * S), L.corkTopY - 0.012 * S, s * (L.rCorkCap + 0.004 * S)],
                [c * (L.rCorkCap * 0.90), L.corkTopY + 0.002 * S, s * (L.rCorkCap * 0.90)]
            ];
            const wireGeo = makeTaperedTube(pts, 0.0024 * S, 8, 6);
            animGroup.add(makeMesh(`champagne_muselet_wire_${i + 1}`, wireGeo, matWire));
            wireGeo.dispose();
        }

        const twistPts = [
            [-rWireCollar, wireCollarY, 0],
            [-(rWireCollar + 0.010 * S), wireCollarY - 0.006 * S, 0.005 * S],
            [-(rWireCollar + 0.014 * S), wireCollarY - 0.014 * S, 0],
            [-(rWireCollar + 0.008 * S), wireCollarY - 0.010 * S, -0.005 * S],
            [-rWireCollar, wireCollarY, 0]
        ];
        const twistGeo = makeTaperedTube(twistPts, 0.0024 * S, 8, 6);
        animGroup.add(makeMesh('champagne_muselet_twister', twistGeo, matWire));
        twistGeo.dispose();
    } else {
        const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNeckTop * 1.02, L.neckTopY - 0.016 * S], [L.rNeckTop * 1.30, L.neckTopY - 0.014 * S],
            [L.rNeckTop * 1.30, L.neckTopY - 0.003 * S], [L.rNeckTop * 1.02, L.neckTopY - 0.002 * S]
        ], 16));
        animGroup.add(makeMesh('champagne_glass_lip_collar', lipGeo, matPunt));
        lipGeo.dispose();

        for (let k = 0; k < 2; k++) {
            const ty = L.shoulderTopY + (0.018 + k * 0.012) * S;
            const rt = evalOuterR(ty);
            const twineGeo = makeLatheProfile([
                [rt - 0.001 * S, ty - 0.004 * S], [rt + 0.005 * S, ty - 0.003 * S],
                [rt + 0.005 * S, ty + 0.003 * S], [rt - 0.001 * S, ty + 0.004 * S]
            ], 16);
            animGroup.add(makeMesh(`champagne_neck_twine_${k + 1}`, twineGeo, matTwine));
            twineGeo.dispose();
        }

        const brandCapGeo = makeLatheProfile([
            [0, L.corkTopY - 0.002 * S], [L.rCorkCap * 0.68, L.corkTopY - 0.002 * S],
            [L.rCorkCap * 0.60, L.corkTopY + 0.003 * S], [0, L.corkTopY + 0.003 * S]
        ], 12);
        animGroup.add(makeMesh('champagne_cork_brand_cap', brandCapGeo, matFoil));
        brandCapGeo.dispose();
    }

    if (hasWaxSeal) {
        const sealY = L.cylH + (L.shoulderTopY - L.cylH) * 0.56;
        const rSeal = evalOuterR(sealY);
        const rUp = evalOuterR(sealY + 0.008 * S);
        const rDn = evalOuterR(sealY - 0.008 * S);
        const slopeTilt = Math.atan2(rDn - rUp, 0.016 * S);

        const waxGroup = new THREE.Group();
        waxGroup.name = 'champagne_wax_seal_group';
        waxGroup.position.set(0, sealY, rSeal + 0.0025 * S);
        waxGroup.rotation.x = Math.PI * 0.5 - slopeTilt;

        const waxDiscGeo = makeLatheProfile([
            [0, -0.005 * S], [L.rWax, -0.005 * S],
            [L.rWax * 1.06, 0.002 * S], [L.rWax * 0.88, 0.005 * S], [0, 0.004 * S]
        ], 14);
        waxGroup.add(markNamedPart(makeMesh('champagne_wax_seal_disc', waxDiscGeo, matWax)));
        waxDiscGeo.dispose();

        const waxRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rWax * 0.68, 0.003 * S], [L.rWax * 0.92, 0.003 * S],
            [L.rWax * 0.86, 0.0075 * S], [L.rWax * 0.72, 0.0075 * S]
        ], 14));
        waxGroup.add(makeMesh('champagne_wax_seal_rim', waxRimGeo, matWax));
        waxRimGeo.dispose();

        const emblemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0.003 * S], [L.rWax * 0.42, 0.003 * S],
            [L.rWax * 0.30, 0.0085 * S], [0, 0.009 * S]
        ], 6));
        waxGroup.add(makeMesh('champagne_wax_seal_emblem', emblemGeo, matFoil));
        emblemGeo.dispose();
        animGroup.add(waxGroup);

        const ribY = L.shoulderTopY + 0.012 * S;
        const rRib = evalOuterR(ribY) + (hasFoilAndMuselet ? 0.003 * S : 0);
        const ribBandGeo = makeLatheProfile([
            [rRib - 0.001 * S, ribY - 0.006 * S], [rRib + 0.0045 * S, ribY - 0.005 * S],
            [rRib + 0.0045 * S, ribY + 0.005 * S], [rRib - 0.001 * S, ribY + 0.006 * S]
        ], 18);
        animGroup.add(makeMesh('champagne_ribbon_band', ribBandGeo, matRibbon));
        ribBandGeo.dispose();

        const knotAng = Math.PI * 0.28;
        const kX = Math.sin(knotAng) * (rRib + 0.005 * S);
        const kZ = Math.cos(knotAng) * (rRib + 0.005 * S);
        const knotGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        const knotMesh = makeMesh('champagne_ribbon_knot', knotGeo, matRibbon);
        knotMesh.position.set(kX, ribY, kZ);
        knotMesh.scale.set(1.15, 0.85, 0.85);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        for (const [sideTag, angOff, dropH] of [['l', -0.14, 0.048], ['r', 0.16, 0.062]]) {
            const tailPts = [];
            for (let k = 0; k <= 4; k++) {
                const t = k / 4;
                const ty = ribY - t * dropH * S;
                const a = knotAng + angOff * t;
                const r = evalOuterR(ty) + (hasFoilAndMuselet ? 0.0075 * S : 0.0055 * S);
                tailPts.push([Math.sin(a) * r, ty, Math.cos(a) * r]);
            }
            const tailGeo = makeTaperedTube(tailPts, [0.0055 * S, 0.0072 * S], 8, 6, { profile: 'ribbon', aspect: 0.35 });
            animGroup.add(makeMesh(`champagne_ribbon_tail_${sideTag}`, tailGeo, matRibbon));
            tailGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.cylH * 0.85, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_champagne_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}