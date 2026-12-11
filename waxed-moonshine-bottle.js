// Asset: waxed_moonshine_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Style: vinyl_chibi
// Primary: Lathe glass jug + opaque amber brew + dipped wax cap/drips + blown finger-loop + hemp twine/tag

export const meta = {
    id: 'waxed_moonshine_bottle',
    name: 'Waxed Moonshine Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink'],
    sceneTags: ['moonshine', 'bottle', 'wax_seal', 'drink', 'tavern', 'frontier', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_wax', options: ['crimson_wax', 'amber_honey', 'forest_pine'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.42, max: 0.88, step: 0.06 },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.24, step: 0.06 },
        hasTwineAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Red Wax XXX Jug', values: { colorway: 'crimson_wax', accentColor: '', fillRatio: 0.74, bodyHeight: 1.0, hasTwineAndTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Nipper', values: { colorway: 'amber_honey', accentColor: '', fillRatio: 0.48, bodyHeight: 0.84, hasTwineAndTag: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Reserve Gallon Jug', values: { colorway: 'crimson_wax', accentColor: '', fillRatio: 0.86, bodyHeight: 1.20, hasTwineAndTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Firefly Glow Brew', values: { colorway: 'forest_pine', accentColor: '#FF9E2C', fillRatio: 0.78, bodyHeight: 1.06, hasTwineAndTag: true, nightMode: true, scale: 1.04 } },
        alt_silhouette: { label: 'Bare Honey Spirit', values: { colorway: 'amber_honey', accentColor: '#C93B4B', fillRatio: 0.62, bodyHeight: 0.94, hasTwineAndTag: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rustic_oak_barrel', 'frontier_lantern_lamp', 'tin_campfire_mug', 'wooden_saloon_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_wax', 'amber_honey', 'forest_pine'], 'crimson_wax');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.42, 0.88, 0.74);
    const bodyHeight = clamp(options.bodyHeight, 0.82, 1.24, 1.0);
    const hasTwineAndTag = options.hasTwineAndTag !== undefined ? Boolean(options.hasTwineAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fillRatio, bodyHeight, hasTwineAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        crimson_wax: { wax: '#B82936', liquid: '#E0922C', glass: '#DFF2EC', cork: '#9C6B3F', twine: '#C5A26B', tag: '#EFE0BE' },
        amber_honey: { wax: '#D48A28', liquid: '#F2B830', glass: '#E8F3E4', cork: '#8B5A32', twine: '#B59058', tag: '#F5E7C8' },
        forest_pine: { wax: '#2D6E48', liquid: '#D89B34', glass: '#CFEAD8', cork: '#845836', twine: '#BDA06E', tag: '#EAE0C6' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_wax;
    const waxHex = resolveHex(accentColor, pal.wax);
    const liqHex = pal.liquid;
    const nightGlowHex = resolveHex(accentColor, '#FF9E2C');

    const bodyHVal = 0.268 * S * bodyHeight;
    const neckHVal = 0.104 * S * Math.sqrt(bodyHeight);
    const L = strictLayout({
        S,
        rBase: 0.112 * S,
        rBelly: 0.134 * S,
        rShoulder: 0.126 * S,
        rNeck: 0.040 * S,
        rLip: 0.050 * S,
        bodyH: bodyHVal,
        shoulderY: bodyHVal * 0.76,
        neckH: neckHVal,
        totalNeckTop: bodyHVal + neckHVal,
        corkH: 0.044 * S,
        liqMinY: 0.016 * S,
        hasTwineAndTag: hasTwineAndTag ? 1 : 0
    });

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.12,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLiquid = makeMat('mat_moonshine_liquid', 'emissive_core', {
        color: liqHex,
        roughness: 0.14,
        metalness: 0.04,
        emissive: nightMode ? nightGlowHex : liqHex,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: liqHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: nightGlowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matWax = makeMat('mat_sealing_wax', 'primary_surface', {
        color: waxHex,
        roughness: 0.28,
        metalness: 0.04,
        clearcoat: 0.45,
        clearcoatRoughness: 0.22,
        aoMode: 'warm'
    });
    const matCork = makeMat('mat_bottle_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTwine = makeMat('mat_hemp_twine', 'cloth_accent', {
        color: pal.twine,
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'woven_basket'
    });
    const matTag = makeMat('mat_parchment_tag', 'secondary_trim', {
        color: pal.tag,
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cloth',
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_bottle_brass', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_wax;
        const wHex = rHex(applied.accentColor, p.wax);
        const nHex = rHex(applied.accentColor, '#FF9E2C');
        if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
        if (matByName.mat_sealing_wax) matByName.mat_sealing_wax.color.set(wHex);
        if (matByName.mat_bottle_cork) matByName.mat_bottle_cork.color.set(p.cork);
        if (matByName.mat_hemp_twine) matByName.mat_hemp_twine.color.set(p.twine);
        if (matByName.mat_parchment_tag) matByName.mat_parchment_tag.color.set(p.tag);
        if (matByName.mat_moonshine_liquid) {
            matByName.mat_moonshine_liquid.color.set(p.liquid);
            setDayEmissive(matByName.mat_moonshine_liquid, p.liquid, 0.18);
            setNightEmissive(matByName.mat_moonshine_liquid, nHex, 1.35);
        }
    });

    const outerContour = [
        [L.rBase * 0.88, 0],
        [L.rBase, 0.014 * S],
        [L.rBelly, L.bodyH * 0.34],
        [L.rBelly * 0.99, L.bodyH * 0.62],
        [L.rShoulder, L.shoulderY],
        [L.rBelly * 0.70, L.bodyH * 0.90],
        [L.rNeck, L.bodyH],
        [L.rNeck * 0.95, L.bodyH + L.neckH * 0.56],
        [L.rLip, L.bodyH + L.neckH * 0.82],
        [L.rLip, L.totalNeckTop]
    ];

    const evalOuterR = (y) => {
        if (y <= outerContour[0][1]) return outerContour[0][0];
        for (let i = 1; i < outerContour.length; i++) {
            const [r0, y0] = outerContour[i - 1];
            const [r1, y1] = outerContour[i];
            if (y <= y1) {
                const t = y1 > y0 ? (y - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return outerContour[outerContour.length - 1][0];
    };

    const glassProfile = [
        [0, 0],
        ...outerContour,
        [L.rNeck * 0.78, L.totalNeckTop],
        [L.rNeck * 0.78, L.bodyH + L.neckH * 0.36],
        [0, L.bodyH + L.neckH * 0.36]
    ];
    const glassGeo = makeLatheProfile(glassProfile, 22);
    const glassMesh = markNamedPart(makeMesh('bottle_outer_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const puntGeo = makeLatheProfile([
        [0, 0.004 * S],
        [L.rBase * 0.82, 0.004 * S],
        [L.rBase * 0.88, 0.015 * S],
        [L.rBase * 0.44, 0.014 * S],
        [0, 0.022 * S]
    ], 16);
    animGroup.add(makeMesh('bottle_base_punt', puntGeo, matGlass, false));
    puntGeo.dispose();

    const liqTopY = L.liqMinY + (L.shoulderY + 0.020 * S - L.liqMinY) * fillRatio;
    const liqPts = [[0, L.liqMinY]];
    const liqSteps = 7;
    for (let i = 0; i <= liqSteps; i++) {
        const y = L.liqMinY + (liqTopY - L.liqMinY) * (i / liqSteps);
        liqPts.push([evalOuterR(y) * 0.86, y]);
    }
    liqPts.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('bottle_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopY) * 0.865;
    const meniscusGeo = makeLatheProfile([
        [rMeniscus * 0.72, liqTopY - 0.002 * S],
        [rMeniscus, liqTopY - 0.002 * S],
        [rMeniscus, liqTopY + 0.006 * S],
        [rMeniscus * 0.78, liqTopY + 0.002 * S]
    ], 18);
    animGroup.add(makeMesh('bottle_liquid_meniscus', meniscusGeo, matLiquid, false));
    meniscusGeo.dispose();

    const bubbleGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 11 });
    for (const [idx, bx, fy, bz, bScale] of [
        [1, 0.032, 0.30, 0.026, 1.0],
        [2, -0.034, 0.50, -0.022, 0.84],
        [3, 0.014, 0.70, -0.032, 0.72],
        [4, -0.020, 0.24, 0.034, 0.92]
    ]) {
        const bMesh = makeMesh(`bottle_spirit_bubble_${idx}`, bubbleGeo, matLiquid, false);
        const by = Math.min(liqTopY - 0.018 * S, L.liqMinY + (liqTopY - L.liqMinY) * fy);
        bMesh.position.set(bx * S, Math.max(L.liqMinY + 0.014 * S, by), bz * S);
        bMesh.scale.setScalar(bScale);
        animGroup.add(bMesh);
    }
    bubbleGeo.dispose();

    const corkBotY = L.bodyH + L.neckH * 0.34;
    const corkTopY = L.totalNeckTop + L.corkH;
    const corkGeo = makeLatheProfile([
        [0, corkBotY],
        [L.rNeck * 0.76, corkBotY],
        [L.rNeck * 0.92, L.totalNeckTop],
        [L.rNeck * 1.02, corkTopY - 0.004 * S],
        [L.rNeck * 0.88, corkTopY],
        [0, corkTopY]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('bottle_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const waxCapBotY = L.bodyH + L.neckH * 0.62;
    const waxCapTopY = corkTopY + 0.010 * S;
    const waxCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.92, waxCapBotY],
        [L.rLip + 0.007 * S, waxCapBotY + 0.006 * S],
        [L.rLip + 0.009 * S, L.totalNeckTop + 0.002 * S],
        [L.rNeck * 1.12, corkTopY + 0.004 * S],
        [L.rNeck * 0.92, waxCapTopY],
        [0, waxCapTopY]
    ], 20));
    const waxCapMesh = markNamedPart(makeMesh('bottle_wax_cap', waxCapGeo, matWax));
    animGroup.add(waxCapMesh);
    waxCapGeo.dispose();

    const rTopSeal = L.rNeck * 0.78;
    const topStampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, waxCapTopY - 0.002 * S],
        [rTopSeal, waxCapTopY - 0.002 * S],
        [rTopSeal * 1.04, waxCapTopY + 0.006 * S],
        [rTopSeal * 0.84, waxCapTopY + 0.007 * S],
        [0, waxCapTopY + 0.005 * S]
    ], 16));
    const topStampMesh = makeMesh('bottle_wax_top_stamp', topStampGeo, matWax);
    animGroup.add(topStampMesh);
    topStampGeo.dispose();

    const topStampDecalMat = makeCanvasDecal('mat_wax_top_stamp_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F7DEC0';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF0D6';
        ctx.font = 'bold 84px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('XXX', w * 0.5, h * 0.52, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.05 });
    mountSurfaceDecal('bottle_wax_top_decal', topStampMesh, topStampDecalMat, [rTopSeal * 1.62, rTopSeal * 1.62], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0035,
        conformToSurface: 'auto'
    });

    const dripConfigs = [
        { angDeg: 18, drop: 0.068 * S, rTube: 0.0082 * S },
        { angDeg: 78, drop: 0.046 * S, rTube: 0.0072 * S },
        { angDeg: 145, drop: 0.074 * S, rTube: 0.0085 * S },
        { angDeg: 215, drop: 0.052 * S, rTube: 0.0074 * S },
        { angDeg: 282, drop: 0.062 * S, rTube: 0.0078 * S },
        { angDeg: 332, drop: 0.042 * S, rTube: 0.0068 * S }
    ];
    for (let i = 0; i < dripConfigs.length; i++) {
        const dc = dripConfigs[i];
        const ang = (dc.angDeg * Math.PI) / 180;
        const c = Math.cos(ang), s = Math.sin(ang);
        const yStart = waxCapBotY + 0.012 * S;
        const yEnd = Math.max(L.shoulderY + 0.012 * S, waxCapBotY - dc.drop);
        const pts = [];
        const radii = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const y = yStart + (yEnd - yStart) * t;
            const r = evalOuterR(y) + dc.rTube * 0.42;
            pts.push([c * r, y, s * r]);
            radii.push(dc.rTube * (k === 5 ? 1.22 : (1.0 - t * 0.22)));
        }
        const dripGeo = makeTaperedTube(pts, radii, 10, 7, { capEnds: true });
        animGroup.add(makeMesh(`bottle_wax_drip_${i + 1}`, dripGeo, matWax));
        dripGeo.dispose();
    }

    const handleAng = (-108 * Math.PI) / 180;
    const hCos = Math.cos(handleAng), hSin = Math.sin(handleAng);
    const yHandleTop = L.bodyH + L.neckH * 0.44;
    const yHandleBot = L.shoulderY + 0.016 * S;
    const rTopAnc = evalOuterR(yHandleTop) - 0.008 * S;
    const rBotAnc = evalOuterR(yHandleBot) - 0.008 * S;
    const rLoopPeak = L.rBelly + 0.048 * S;
    const handlePts = [
        [hCos * rTopAnc, yHandleTop, hSin * rTopAnc],
        [hCos * (evalOuterR(yHandleTop) + 0.036 * S), yHandleTop + 0.004 * S, hSin * (evalOuterR(yHandleTop) + 0.036 * S)],
        [hCos * rLoopPeak, (yHandleTop + yHandleBot) * 0.56, hSin * rLoopPeak],
        [hCos * (rLoopPeak - 0.006 * S), yHandleBot + 0.016 * S, hSin * (rLoopPeak - 0.006 * S)],
        [hCos * rBotAnc, yHandleBot, hSin * rBotAnc]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.016 * S, 0.0135 * S, 0.0125 * S, 0.0135 * S, 0.017 * S], 18, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('bottle_finger_handle', handleGeo, matGlass, false)));
    handleGeo.dispose();

    const filletGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.06, seed: 23 });
    const filletTop = makeMesh('bottle_handle_fillet_top', filletGeo, matGlass, false);
    filletTop.position.set(hCos * evalOuterR(yHandleTop), yHandleTop, hSin * evalOuterR(yHandleTop));
    animGroup.add(filletTop);
    const filletBot = makeMesh('bottle_handle_fillet_bot', filletGeo, matGlass, false);
    filletBot.position.set(hCos * evalOuterR(yHandleBot), yHandleBot, hSin * evalOuterR(yHandleBot));
    animGroup.add(filletBot);
    filletGeo.dispose();

    const labelDecalMat = makeCanvasDecal('mat_moonshine_label', (ctx, w, h) => {
        ctx.fillStyle = '#EFE0BE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);

        ctx.fillStyle = '#8E2028';
        ctx.font = 'bold 92px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('XXX', w * 0.5, h * 0.36, w * 0.78);

        ctx.fillStyle = '#3B2514';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.fillText('MOONSHINE', w * 0.5, h * 0.64, w * 0.80);

        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('OLD HOLLOW · 100 PROOF', w * 0.5, h * 0.82, w * 0.82);
    }, { width: 512, height: 320, roughness: 0.84, metalness: 0.0 });
    const labelCenterY = L.bodyH * 0.46;
    const glassCenterY = L.totalNeckTop * 0.5;
    mountSurfaceDecal('bottle_front_label', glassMesh, labelDecalMat, [0.165 * S, 0.105 * S * bodyHeight], {
        face: '+z',
        surfaceOffset: 0.0045,
        offsetUV: [0, labelCenterY - glassCenterY],
        conformToSurface: 'auto',
        conformSegX: 14,
        conformSegY: 6
    });

    const backStampDecalMat = makeCanvasDecal('mat_back_batch_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#E8D6B0';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#5A3A22';
        ctx.lineWidth = 8;
        ctx.stroke();
        ctx.fillStyle = '#3B2514';
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('BATCH', w * 0.5, h * 0.38, w * 0.72);
        ctx.fillStyle = '#8E2028';
        ctx.font = 'bold 64px Georgia, serif';
        ctx.fillText('#07', w * 0.5, h * 0.64, w * 0.72);
    }, { size: 256, clipCircle: true, roughness: 0.84, metalness: 0.0 });
    mountSurfaceDecal('bottle_back_batch_stamp', glassMesh, backStampDecalMat, [0.072 * S, 0.072 * S], {
        face: '-z',
        shape: 'circle',
        surfaceOffset: 0.0045,
        offsetUV: [0, L.bodyH * 0.48 - glassCenterY],
        conformToSurface: 'auto',
        conformSegX: 10,
        conformSegY: 6
    });

    if (hasTwineAndTag) {
        const twineY0 = L.bodyH + 0.006 * S;
        const twineY1 = L.bodyH + L.neckH * 0.46;
        const twineGeo = wrapRibbonOnSurface((y) => evalOuterR(y) + 0.0035 * S, twineY0, twineY1, {
            turns: 3.5,
            samples: 44,
            thickness: 0.006 * S,
            width: 0.009 * S,
            profile: 'round'
        });
        animGroup.add(markNamedPart(makeMesh('bottle_neck_twine', twineGeo, matTwine)));
        twineGeo.dispose();

        const baseWrapGeo = wrapRibbonOnSurface((y) => evalOuterR(y) + 0.004 * S, 0.010 * S, 0.052 * S, {
            turns: 3.0,
            samples: 48,
            thickness: 0.0065 * S,
            width: 0.011 * S,
            profile: 'strap'
        });
        animGroup.add(markNamedPart(makeMesh('bottle_base_hemp_wrap', baseWrapGeo, matTwine)));
        baseWrapGeo.dispose();

        const tagAng = (38 * Math.PI) / 180;
        const tCos = Math.cos(tagAng), tSin = Math.sin(tagAng);
        const knotY = L.bodyH + L.neckH * 0.24;
        const rKnot = evalOuterR(knotY) + 0.008 * S;
        const knotGeo = makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.12, seed: 37 });
        const knotMesh = makeMesh('bottle_twine_knot', knotGeo, matTwine);
        knotMesh.position.set(tCos * rKnot, knotY, tSin * rKnot);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const tagH = 0.064 * S;
        const tagW = 0.040 * S;
        const tagThick = 0.006 * S;
        const tagCenterY = L.bodyH * 0.62;
        const tagTopY = tagCenterY + tagH * 0.5;
        const tagBotY = tagCenterY - tagH * 0.5;
        let maxBodyR = 0;
        for (let k = 0; k <= 8; k++) {
            const sy = tagBotY + (tagTopY - tagBotY) * (k / 8);
            maxBodyR = Math.max(maxBodyR, evalOuterR(sy));
        }
        const rTag = maxBodyR + 0.014 * S;

        const cordPts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const cy = knotY + (tagTopY - knotY) * t;
            const cr = Math.max(evalOuterR(cy) + 0.009 * S, rKnot + (rTag - rKnot) * t);
            cordPts.push([tCos * cr, cy, tSin * cr]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0032 * S, 10, 6, { capEnds: true });
        animGroup.add(makeMesh('bottle_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(tagW, tagH, tagThick, 0.0025 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('bottle_hanging_tag', tagGeo, matTag));
        tagMesh.position.set(tCos * rTag, tagCenterY, tSin * rTag);
        tagMesh.rotation.set(0, Math.atan2(tCos, tSin), (rand() - 0.5) * 0.08);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const eyeletGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.0035 * S, -tagThick * 0.62],
            [0.0072 * S, -tagThick * 0.62],
            [0.0072 * S, tagThick * 0.62],
            [0.0035 * S, tagThick * 0.62]
        ], 12));
        const eyeletMesh = makeMesh('bottle_tag_eyelet', eyeletGeo, matBrass);
        eyeletMesh.rotation.x = Math.PI * 0.5;
        eyeletMesh.position.set(0, tagH * 0.34, 0);
        tagMesh.add(eyeletMesh);
        eyeletGeo.dispose();

        const tagDecalMat = makeCanvasDecal('mat_tag_text_decal', (ctx, w, h) => {
            ctx.clearRect(0, 0, w, h);
            ctx.strokeStyle = '#7A4A28';
            ctx.lineWidth = 6;
            ctx.strokeRect(12, 12, w - 24, h - 24);
            ctx.fillStyle = '#3B2514';
            ctx.font = 'bold 46px Georgia, serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText('100', w * 0.5, h * 0.46, w * 0.72);
            ctx.font = 'bold 26px monospace';
            ctx.fillText('PROOF', w * 0.5, h * 0.72, w * 0.76);
        }, { width: 192, height: 256, roughness: 0.84, metalness: 0.0 });
        mountSurfaceDecal('bottle_tag_decal', tagMesh, tagDecalMat, [tagW * 0.82, tagH * 0.74], {
            face: '+z',
            surfaceOffset: 0.0025
        });

        const sealAng = (-26 * Math.PI) / 180;
        const sCos = Math.cos(sealAng), sSin = Math.sin(sealAng);
        const ySeal = L.shoulderY + (L.bodyH - L.shoulderY) * 0.34;
        const rSealHost = evalOuterR(ySeal);
        const dySample = 0.012 * S;
        const slopePitch = Math.atan2(evalOuterR(ySeal - dySample) - evalOuterR(ySeal + dySample), dySample * 2);
        const rMedallion = 0.024 * S;
        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.005 * S],
            [rMedallion, -0.005 * S],
            [rMedallion * 1.06, 0.006 * S],
            [rMedallion * 0.78, 0.007 * S],
            [rMedallion * 0.72, 0.003 * S],
            [0, 0.003 * S]
        ], 16));
        const sealMesh = makeMesh('bottle_shoulder_wax_seal', sealGeo, matWax);
        sealMesh.position.set(sCos * (rSealHost + 0.001 * S), ySeal, sSin * (rSealHost + 0.001 * S));
        sealMesh.rotation.order = 'YXZ';
        sealMesh.rotation.y = Math.atan2(sCos, sSin);
        sealMesh.rotation.x = Math.PI * 0.5 - slopePitch;
        animGroup.add(sealMesh);
        sealGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.52, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_waxed_moonshine_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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