// Asset: glass_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan Vinyl-Chibi Glass Bottle with Opaque Meniscus Liquid, Braided Twine, Canvas Label & Optional Brass Wire Cradle
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'glass_bottle',
    name: 'Artisan Glass Bottle',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_beverage', 'tabletop_prop'],
    sceneTags: ['bottle', 'glass', 'beverage', 'drink', 'food', 'pickup', 'artisan', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_vintage', options: ['emerald_vintage', 'amber_apotheca', 'cobalt_tonic', 'clear_spring'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.35, max: 0.90, step: 0.05 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.02 },
        hasWireBasket: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Vintage Bottle', values: { colorway: 'emerald_vintage', accentColor: '', fillRatio: 0.72, bodyHeight: 0.34, hasWireBasket: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Spring Flask', values: { colorway: 'clear_spring', accentColor: '', fillRatio: 0.40, bodyHeight: 0.26, hasWireBasket: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Amber Reserve', values: { colorway: 'amber_apotheca', accentColor: '', fillRatio: 0.88, bodyHeight: 0.44, hasWireBasket: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Cobalt Tonic', values: { colorway: 'cobalt_tonic', accentColor: '#00E5FF', fillRatio: 0.78, bodyHeight: 0.36, hasWireBasket: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Bare Apothecary', values: { colorway: 'amber_apotheca', accentColor: '#FF9E2C', fillRatio: 0.62, bodyHeight: 0.40, hasWireBasket: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ceramic_soup_bowl', 'rustic_bread_loaf', 'wooden_serving_tray', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
        makeSmoothBlob, wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_vintage', 'amber_apotheca', 'cobalt_tonic', 'clear_spring'], 'emerald_vintage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.72);
    const bodyHeight = clamp(options.bodyHeight, 0.26, 0.44, 0.34);
    const hasWireBasket = options.hasWireBasket !== undefined ? Boolean(options.hasWireBasket) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fillRatio, bodyHeight, hasWireBasket, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        emerald_vintage: { glass: '#7FD1A8', liquid: '#2E9B63', cork: '#9C6B3F', twine: '#C7A97C', brass: '#D4A24C', wax: '#B8323E', labelBg: '#F6ECD8', labelInk: '#3D2B1F' },
        amber_apotheca: { glass: '#E3A45B', liquid: '#C96F1A', cork: '#8A5A32', twine: '#B9976B', brass: '#C89B42', wax: '#9E2B35', labelBg: '#F4E6CA', labelInk: '#3A2416' },
        cobalt_tonic: { glass: '#79B8F2', liquid: '#2874E0', cork: '#8F623B', twine: '#C2B094', brass: '#B8C4D0', wax: '#D4A24C', labelBg: '#EEF5FB', labelInk: '#1F334D' },
        clear_spring: { glass: '#D8F3FF', liquid: '#5BC8E8', cork: '#A6784E', twine: '#D1BC96', brass: '#D4A24C', wax: '#C93B4B', labelBg: '#FFF6E5', labelInk: '#2E3B47' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_vintage;
    const liqHex = resolveHex(accentColor, pal.liquid);

    const L = strictLayout({
        S,
        rBase: 0.088 * S,
        rBelly: 0.106 * S,
        rShoulder: 0.095 * S,
        rNeck: 0.036 * S,
        rLip: 0.048 * S,
        bodyH: bodyHeight * S,
        neckH: 0.115 * S,
        puntH: 0.020 * S,
        hasWireBasket: hasWireBasket ? 1 : 0
    });

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.09,
        metalness: 0.12,
        transparent: true,
        opacity: 0.44,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLiquid = makeMat('mat_bottle_liquid', 'emissive_core', {
        color: liqHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: liqHex,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: liqHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: liqHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matCork = makeMat('mat_bottle_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork'
    });
    const matTwine = makeMat('mat_bottle_twine', 'cloth_accent', {
        color: pal.twine,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_bottle_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matWax = makeMat('mat_bottle_wax', 'secondary_trim', {
        color: pal.wax,
        roughness: 0.36,
        metalness: 0.04
    });
    const matTagPaper = makeMat('mat_bottle_tag_paper', 'cloth_accent', {
        color: pal.labelBg,
        roughness: 0.78,
        metalness: 0.0
    });

    const matLabelDecal = makeCanvasDecal('mat_bottle_label_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = pal.labelInk;
        ctx.lineWidth = 3;
        ctx.strokeRect(30, 30, w - 60, h - 60);

        ctx.fillStyle = pal.wax;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.27, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = pal.labelBg;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.27, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.labelInk;
        ctx.textAlign = 'center';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('RESERVE', w * 0.5, h * 0.56, w - 90);
        ctx.font = '600 22px Georgia, serif';
        ctx.fillText('ARTISAN GLASS · NO. 04', w * 0.5, h * 0.72, w - 90);

        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(76, h * 0.81);
        ctx.lineTo(w - 76, h * 0.81);
        ctx.stroke();
    }, { width: 512, height: 320, roughness: 0.76, metalness: 0.02, alphaTest: 0.25 });

    const matBackStamp = makeCanvasDecal('mat_bottle_back_stamp', (ctx, w, h) => {
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = pal.labelInk;
        ctx.lineWidth = 5;
        ctx.strokeRect(20, 20, w - 40, h - 40);
        ctx.fillStyle = pal.labelInk;
        ctx.textAlign = 'center';
        ctx.font = 'bold 28px Georgia, serif';
        ctx.fillText('BATCH 1894', w * 0.5, h * 0.44, w - 60);
        ctx.font = '500 20px Georgia, serif';
        ctx.fillText('HAND BLOWN', w * 0.5, h * 0.68, w - 60);
    }, { width: 320, height: 224, roughness: 0.78, metalness: 0.02, alphaTest: 0.25 });

    const matSealCrest = makeCanvasDecal('mat_bottle_seal_crest', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.wax;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.brass;
        ctx.textAlign = 'center';
        ctx.font = 'bold 78px Georgia, serif';
        ctx.fillText('R', cx, cy + 28, w * 0.55);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.15, clipCircle: true, alphaTest: 0.3 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_vintage;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
        if (matByName.mat_bottle_cork) matByName.mat_bottle_cork.color.set(p.cork);
        if (matByName.mat_bottle_twine) matByName.mat_bottle_twine.color.set(p.twine);
        if (matByName.mat_bottle_brass) matByName.mat_bottle_brass.color.set(p.brass);
        if (matByName.mat_bottle_wax) matByName.mat_bottle_wax.color.set(p.wax);
        if (matByName.mat_bottle_tag_paper) matByName.mat_bottle_tag_paper.color.set(p.labelBg);
        if (matByName.mat_bottle_liquid) {
            matByName.mat_bottle_liquid.color.set(g);
            setDayEmissive(matByName.mat_bottle_liquid, g, 0.18);
            setNightEmissive(matByName.mat_bottle_liquid, g, 1.35);
        }
    });

    const outerProfile = [
        [0, L.puntH],
        [L.rBase * 0.56, L.puntH * 0.35],
        [L.rBase * 0.86, 0],
        [L.rBase, 0.008 * S],
        [L.rBelly * 0.96, L.bodyH * 0.14],
        [L.rBelly, L.bodyH * 0.44],
        [L.rShoulder, L.bodyH * 0.72],
        [L.rShoulder * 0.72, L.bodyH * 0.88],
        [L.rNeck * 1.18, L.bodyH * 0.97],
        [L.rNeck, L.bodyH],
        [L.rNeck * 0.96, L.bodyH + L.neckH * 0.76],
        [L.rLip, L.bodyH + L.neckH * 0.86],
        [L.rLip, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH + L.neckH * 0.72],
        [0, L.bodyH + L.neckH * 0.72]
    ];

    const exteriorSpan = outerProfile.slice(2, 13);
    const evalOuterR = (y) => {
        if (y <= exteriorSpan[0][1]) return exteriorSpan[0][0];
        for (let i = 0; i < exteriorSpan.length - 1; i++) {
            const [r0, y0] = exteriorSpan[i];
            const [r1, y1] = exteriorSpan[i + 1];
            if (y >= y0 && y <= y1) {
                const t = y1 > y0 ? (y - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return exteriorSpan[exteriorSpan.length - 1][0];
    };

    const glassGeo = makeLatheProfile(outerProfile, 24);
    const glassMesh = markNamedPart(makeMesh('bottle_outer_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const liqBotY = L.puntH + 0.014 * S;
    const liqMaxY = L.bodyH * 0.88;
    const liqTopY = liqBotY + (liqMaxY - liqBotY) * fillRatio;
    const liqPts = [[0, liqBotY]];
    const liqSteps = 7;
    for (let i = 0; i <= liqSteps; i++) {
        const y = liqBotY + (liqTopY - liqBotY) * (i / liqSteps);
        liqPts.push([evalOuterR(y) * 0.86, y]);
    }
    liqPts.push([evalOuterR(liqTopY) * 0.82, liqTopY + 0.004 * S]);
    liqPts.push([0, liqTopY - 0.003 * S]);
    const liqGeo = makeLatheProfile(liqPts, 20);
    animGroup.add(markNamedPart(makeMesh('bottle_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopY) * 0.84;
    const meniscusGeo = makeLatheProfile([
        [rMeniscus * 0.88, liqTopY - 0.004 * S],
        [rMeniscus, liqTopY],
        [rMeniscus * 0.96, liqTopY + 0.006 * S],
        [rMeniscus * 0.84, liqTopY + 0.003 * S]
    ], 18);
    animGroup.add(makeMesh('bottle_meniscus_ring', meniscusGeo, matLiquid, false));
    meniscusGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const [bi, bx, byFrac, bz, bs] of [
        [1, 0.024, 0.32, 0.020, 1.05],
        [2, -0.028, 0.56, -0.015, 0.85],
        [3, 0.012, 0.74, -0.022, 0.72],
        [4, -0.014, 0.24, 0.026, 0.92]
    ]) {
        const bubY = Math.min(liqTopY - 0.016 * S, liqBotY + (liqTopY - liqBotY) * byFrac);
        const bub = makeMesh(`bottle_liquid_bubble_${bi}`, bubbleGeo, matLiquid, false);
        bub.position.set(bx * S, bubY, bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const corkBotY = L.bodyH + L.neckH * 0.56;
    const corkTopY = L.bodyH + L.neckH + 0.052 * S;
    const corkGeo = makeLatheProfile([
        [0, corkBotY],
        [L.rNeck * 0.74, corkBotY],
        [L.rNeck * 0.94, L.bodyH + L.neckH + 0.004 * S],
        [L.rNeck * 1.08, corkTopY - 0.008 * S],
        [L.rNeck * 0.92, corkTopY],
        [0, corkTopY + 0.004 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('bottle_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const waxCapGeo = makeLatheProfile([
        [0, corkTopY - 0.010 * S],
        [L.rNeck * 1.12, corkTopY - 0.012 * S],
        [L.rNeck * 1.14, corkTopY + 0.004 * S],
        [L.rNeck * 0.96, corkTopY + 0.012 * S],
        [0, corkTopY + 0.014 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('bottle_cork_wax_cap', waxCapGeo, matWax)));
    waxCapGeo.dispose();

    const drip1Geo = makeSmoothBlob(0.011 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 0.75, scaleY: 1.85, scaleZ: 0.65, seed: 11 });
    const drip1 = makeMesh('bottle_wax_drip_1', drip1Geo, matWax);
    drip1.position.set(L.rNeck * 0.98, corkTopY - 0.018 * S, L.rNeck * 0.36);
    drip1.rotation.z = -0.10;
    animGroup.add(drip1);
    drip1Geo.dispose();

    const drip2Geo = makeSmoothBlob(0.0085 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 0.70, scaleY: 1.45, scaleZ: 0.65, seed: 23 });
    const drip2 = makeMesh('bottle_wax_drip_2', drip2Geo, matWax);
    drip2.position.set(L.rNeck * 0.52, corkTopY - 0.012 * S, L.rNeck * 0.92);
    drip2.rotation.x = 0.08;
    animGroup.add(drip2);
    drip2Geo.dispose();

    const neckCollarY = L.bodyH + L.neckH * 0.16;
    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, neckCollarY],
        [L.rNeck * 1.24, neckCollarY + 0.004 * S],
        [L.rNeck * 1.24, neckCollarY + 0.022 * S],
        [L.rNeck * 0.96, neckCollarY + 0.026 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('bottle_neck_collar', neckCollarGeo, matBrass)));
    neckCollarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const stud = makeMesh(`bottle_collar_rivet_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(ang) * L.rNeck * 1.23, neckCollarY + 0.013 * S, Math.sin(ang) * L.rNeck * 1.23);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const twineGeo = wrapRibbonOnSurface(
        (y) => evalOuterR(y) + 0.003 * S,
        L.bodyH + L.neckH * 0.40,
        L.bodyH + L.neckH * 0.72,
        { turns: 3.0, samples: 44, thickness: 0.006 * S, width: 0.0075 * S, embed: 0.001 * S, profile: 'round' }
    );
    animGroup.add(markNamedPart(makeMesh('bottle_neck_twine', twineGeo, matTwine)));
    twineGeo.dispose();

    const knotGeo = makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.90, seed: 37 });
    const knotMesh = makeMesh('bottle_twine_knot', knotGeo, matTwine);
    const knotY = L.bodyH + L.neckH * 0.54;
    knotMesh.position.set(Math.sin(0.55) * (evalOuterR(knotY) + 0.007 * S), knotY, Math.cos(0.55) * (evalOuterR(knotY) + 0.007 * S));
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const glassMidY = (L.bodyH + L.neckH) * 0.5;
    const labelCenterY = L.bodyH * 0.43;
    const labelOffsetY = labelCenterY - glassMidY;
    const labelW = L.rBelly * 1.28;
    const labelH = L.bodyH * 0.34;
    mountSurfaceDecal('bottle_front_label_decal', glassMesh, matLabelDecal, [labelW, labelH], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        offsetUV: [0, labelOffsetY]
    });
    mountSurfaceDecal('bottle_back_stamp_decal', glassMesh, matBackStamp, [labelW * 0.64, labelH * 0.62], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        offsetUV: [0, labelOffsetY]
    });

    const sealY = L.bodyH * 0.72;
    const sealR = 0.022 * S;
    const sealPts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const rr = sealR * (i % 2 === 0 ? 1.0 : 0.92);
        sealPts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    }
    const sealGeo = makeBeveledExtrude(sealPts, 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const sealMesh = markNamedPart(makeMesh('bottle_shoulder_seal', sealGeo, matWax));
    sealMesh.position.set(0, sealY, evalOuterR(sealY) + 0.002 * S);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    mountSurfaceDecal('bottle_seal_crest_decal', sealMesh, matSealCrest, [sealR * 1.68, sealR * 1.68], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0035 * S
    });

    if (hasWireBasket) {
        const rFoot = L.rBase + 0.008 * S;
        const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.78, 0],
            [rFoot, 0],
            [rFoot + 0.004 * S, 0.022 * S],
            [L.rBase * 0.94, 0.024 * S],
            [L.rBase * 0.78, 0.010 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('bottle_base_cradle_ring', footRingGeo, matBrass)));
        footRingGeo.dispose();

        const waistY = L.bodyH * 0.21;
        const rWaist = evalOuterR(waistY) + 0.008 * S;
        const waistGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rWaist - 0.004 * S, waistY - 0.007 * S],
            [rWaist + 0.004 * S, waistY - 0.005 * S],
            [rWaist + 0.004 * S, waistY + 0.005 * S],
            [rWaist - 0.004 * S, waistY + 0.007 * S]
        ], 22));
        animGroup.add(makeMesh('bottle_lower_hoop', waistGeo, matBrass));
        waistGeo.dispose();

        const shoulderHoopY = L.bodyH * 0.84;
        const rShHoop = evalOuterR(shoulderHoopY) + 0.008 * S;
        const shHoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [rShHoop - 0.004 * S, shoulderHoopY - 0.006 * S],
            [rShHoop + 0.004 * S, shoulderHoopY - 0.004 * S],
            [rShHoop + 0.004 * S, shoulderHoopY + 0.004 * S],
            [rShHoop - 0.004 * S, shoulderHoopY + 0.006 * S]
        ], 20));
        animGroup.add(makeMesh('bottle_shoulder_hoop', shHoopGeo, matBrass));
        shHoopGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.016 * S + (k / 8) * (shoulderHoopY - 0.016 * S);
                const r = evalOuterR(y) + 0.009 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0052 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`bottle_cage_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();
        }

        const bailPts = [];
        for (let k = 0; k <= 10; k++) {
            const u = k / 10;
            const a = -Math.PI * 0.5 + u * Math.PI;
            const bx = Math.sin(a) * (L.rNeck * 1.48);
            const by = neckCollarY + 0.013 * S + Math.cos(a) * 0.055 * S;
            const bz = -L.rNeck * 1.15 - Math.cos(a) * 0.042 * S;
            bailPts.push([bx, by, bz]);
        }
        const bailGeo = makeTaperedTube(bailPts, 0.0042 * S, 12, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('bottle_wire_bail', bailGeo, matBrass)));
        bailGeo.dispose();

        const tagAz = -Math.PI * 0.5;
        const tagYTop = L.bodyH * 0.72;
        const tagH = 0.072 * S;
        const tagYBot = tagYTop - tagH;
        let maxRForTag = 0;
        for (let k = 0; k <= 6; k++) {
            const ySample = tagYBot + (tagYTop - tagYBot) * (k / 6);
            maxRForTag = Math.max(maxRForTag, evalOuterR(ySample));
        }
        const tagRadial = maxRForTag + 0.014 * S;
        const tx = Math.cos(tagAz) * tagRadial;
        const tz = Math.sin(tagAz) * tagRadial;

        const cordPts = [
            [Math.cos(tagAz) * (evalOuterR(knotY) + 0.006 * S), knotY, Math.sin(tagAz) * (evalOuterR(knotY) + 0.006 * S)],
            [Math.cos(tagAz) * (evalOuterR(L.bodyH * 0.88) + 0.014 * S), L.bodyH * 0.88, Math.sin(tagAz) * (evalOuterR(L.bodyH * 0.88) + 0.014 * S)],
            [tx, tagYTop + 0.004 * S, tz]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0028 * S, 8, 5, { profile: 'round' });
        animGroup.add(makeMesh('bottle_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(0.008 * S, tagH, 0.046 * S, 0.003 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('bottle_hanging_tag', tagGeo, matTagPaper));
        tagMesh.position.set(tx, tagYTop - tagH * 0.5, tz);
        tagMesh.rotation.z = 0.04;
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const tagPinGeo = new THREE.SphereGeometry(0.005 * S, 8, 6);
        const tagPin = makeMesh('bottle_tag_wax_dot', tagPinGeo, matWax);
        tagPin.position.set(tx - 0.004 * S, tagYTop - 0.012 * S, tz);
        animGroup.add(tagPin);
        tagPinGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bottle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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