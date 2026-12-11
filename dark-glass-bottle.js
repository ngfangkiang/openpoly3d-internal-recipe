// Asset: dark_glass_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'dark_glass_bottle',
    name: 'Dark Glass Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'tabletop_prop'],
    sceneTags: ['bottle', 'dark_glass', 'apothecary', 'glass', 'vintage', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glassTint: { type: 'select', group: 'style', default: 'amber_smoke', options: ['amber_smoke', 'forest_emerald', 'midnight_cobalt'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.35, max: 0.90, step: 0.05 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.26, max: 0.44, step: 0.02 },
        hasWaxAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Smoked Amber Apothecary',
            values: { glassTint: 'amber_smoke', accentColor: '', fillRatio: 0.74, bodyHeight: 0.34, hasWaxAndTag: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Emerald Vial',
            values: { glassTint: 'forest_emerald', accentColor: '', fillRatio: 0.45, bodyHeight: 0.26, hasWaxAndTag: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Cobalt Reserve',
            values: { glassTint: 'midnight_cobalt', accentColor: '', fillRatio: 0.88, bodyHeight: 0.44, hasWaxAndTag: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Luminous Night Tincture',
            values: { glassTint: 'midnight_cobalt', accentColor: '#FF9E2C', fillRatio: 0.78, bodyHeight: 0.36, hasWaxAndTag: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Tall Unsealed Emerald Bottle',
            values: { glassTint: 'forest_emerald', accentColor: '#C93B4B', fillRatio: 0.60, bodyHeight: 0.40, hasWaxAndTag: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['apothecary_mortar_pestle', 'vintage_herb_rack', 'wax_sealed_scroll', 'wooden_alchemy_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeTaperedTube, makeRoundedBox, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glassTint = pick(options.glassTint, ['amber_smoke', 'forest_emerald', 'midnight_cobalt'], 'amber_smoke');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.90, 0.74);
    const bodyHeight = clamp(options.bodyHeight, 0.26, 0.44, 0.34);
    const hasWaxAndTag = options.hasWaxAndTag !== undefined ? Boolean(options.hasWaxAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ glassTint, accentColor, fillRatio, bodyHeight, hasWaxAndTag, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        amber_smoke: {
            glass: '#2E190C', liquid: '#B85A1E', meniscus: '#E08B3C',
            wax: '#8C232B', brass: '#D4A24C', cork: '#9C6B3F', twine: '#BFA173', paper: '#EDE0C8'
        },
        forest_emerald: {
            glass: '#122E1E', liquid: '#2D8A56', meniscus: '#58C484',
            wax: '#A83232', brass: '#C9A45C', cork: '#96683C', twine: '#B59B70', paper: '#E8DFC8'
        },
        midnight_cobalt: {
            glass: '#13203D', liquid: '#2D67B8', meniscus: '#62A8F5',
            wax: '#9E2B4B', brass: '#C7CFD9', cork: '#8A5E3B', twine: '#A8967A', paper: '#E6E2D5'
        }
    };
    const pal = PALETTES[glassTint] || PALETTES.amber_smoke;
    const waxHex = resolveHex(accentColor, pal.wax);
    const liqHex = resolveHex(accentColor, pal.liquid);

    const L = strictLayout({
        S,
        bodyH: bodyHeight * S,
        neckH: 0.115 * S,
        rBase: 0.088 * S,
        rBelly: 0.102 * S,
        rShoulder: 0.094 * S,
        rNeck: 0.036 * S,
        rLip: 0.047 * S,
        wallThick: 0.010 * S,
        puntH: 0.018 * S,
        shoulderStartY: bodyHeight * 0.68 * S,
        corkProtrude: 0.044 * S,
        fillRatio,
        hasWaxAndTag
    });
    const totalGlassH = L.bodyH + L.neckH;

    const glassProfile = [
        [L.rBase * 0.86, 0],
        [L.rBase, 0.008 * S],
        [L.rBase * 1.03, 0.028 * S],
        [L.rBelly, L.bodyH * 0.34],
        [L.rBelly * 0.99, L.shoulderStartY],
        [L.rShoulder, L.bodyH * 0.77],
        [L.rShoulder * 0.72, L.bodyH * 0.89],
        [L.rNeck * 1.12, L.bodyH * 0.97],
        [L.rNeck, L.bodyH],
        [L.rNeck * 0.96, L.bodyH + L.neckH * 0.52],
        [L.rNeck * 1.04, L.bodyH + L.neckH * 0.76],
        [L.rLip, L.bodyH + L.neckH * 0.88],
        [L.rLip, totalGlassH],
        [L.rNeck * 0.78, totalGlassH]
    ];

    const evalOuterR = (yVal) => {
        const y = Math.max(0, Math.min(totalGlassH, yVal));
        for (let i = 0; i < glassProfile.length - 1; i++) {
            const [r0, y0] = glassProfile[i];
            const [r1, y1] = glassProfile[i + 1];
            if (y >= y0 && y <= y1 && y1 > y0) {
                const t = (y - y0) / (y1 - y0);
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rNeck;
    };

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.09, metalness: 0.16,
        transparent: true, opacity: 0.62, side: THREE.FrontSide, depthWrite: false,
        clearcoat: 0.9, clearcoatRoughness: 0.08
    });
    const matLiquid = makeMat('mat_bottle_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.04,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.18,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_bottle_meniscus', 'emissive_core', {
        color: pal.meniscus, roughness: 0.10, metalness: 0.06,
        emissive: pal.meniscus, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: pal.meniscus, dayEmissiveIntensity: 0.24,
        nightEmissive: pal.meniscus, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matCork = makeMat('mat_bottle_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matBrass = makeMat('mat_bottle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWax = makeMat('mat_bottle_wax', 'secondary_trim', {
        color: waxHex, roughness: 0.36, metalness: 0.04
    });
    const matTwine = makeMat('mat_bottle_twine', 'cloth_accent', {
        color: pal.twine, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPaper = makeMat('mat_bottle_paper', 'primary_surface', {
        color: pal.paper, roughness: 0.80, metalness: 0.0
    });

    const matFrontLabel = makeCanvasDecal('mat_bottle_front_label', (ctx, w, h) => {
        ctx.fillStyle = '#EFE3CA';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3B2818';
        ctx.lineWidth = 10;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.lineWidth = 3;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = '#2B1B10';
        ctx.textAlign = 'center';
        ctx.font = 'bold 46px Georgia, serif';
        ctx.fillText('NOCTURNE', w * 0.5, h * 0.34, w - 72);
        ctx.font = 'bold 26px Georgia, serif';
        ctx.fillStyle = '#7A2E22';
        ctx.fillText('RESERVE ELIXIR', w * 0.5, h * 0.52, w - 72);
        ctx.strokeStyle = '#7A5B3A';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(64, h * 0.62);
        ctx.lineTo(w - 64, h * 0.62);
        ctx.stroke();
        ctx.fillStyle = '#4A3623';
        ctx.font = '22px Georgia, serif';
        ctx.fillText('EST. 1884 · BATCH IV', w * 0.5, h * 0.78, w - 72);
    }, { width: 384, height: 256, roughness: 0.82, metalness: 0.0, alphaTest: 0.35 });

    const matBackLabel = makeCanvasDecal('mat_bottle_back_label', (ctx, w, h) => {
        ctx.fillStyle = '#E8DAC0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#4A3522';
        ctx.lineWidth = 8;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#3A281A';
        ctx.textAlign = 'center';
        ctx.font = 'bold 30px Georgia, serif';
        ctx.fillText('DARK GLASS', w * 0.5, h * 0.36, w - 56);
        ctx.font = '22px monospace';
        ctx.fillText('750 ML · LOT 09', w * 0.5, h * 0.62, w - 56);
        ctx.font = '18px Georgia, serif';
        ctx.fillText('STORE IN SHADE', w * 0.5, h * 0.82, w - 56);
    }, { width: 256, height: 192, roughness: 0.84, metalness: 0.0, alphaTest: 0.35 });

    const matSealCrest = makeCanvasDecal('mat_bottle_seal_crest', (ctx, w, h) => {
        ctx.fillStyle = '#6E1820';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B86A';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F2D08A';
        ctx.textAlign = 'center';
        ctx.font = 'bold 88px Georgia, serif';
        ctx.fillText('N', w * 0.5, h * 0.64, w * 0.6);
    }, {
        size: 256, roughness: 0.34, metalness: 0.12, clipCircle: true, alphaTest: 0.35,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: nightMode ? 0.55 : 0
    });

    const matTagText = makeCanvasDecal('mat_bottle_tag_text', (ctx, w, h) => {
        ctx.fillStyle = '#F2E6CE';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#5A4028';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#2E1E12';
        ctx.textAlign = 'center';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('NO. 42', w * 0.5, h * 0.44, w - 36);
        ctx.font = '24px Georgia, serif';
        ctx.fillStyle = '#7A2E22';
        ctx.fillText('PURE', w * 0.5, h * 0.74, w - 36);
    }, { width: 192, height: 256, roughness: 0.82, metalness: 0.0, alphaTest: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glassTint] || PALETTES.amber_smoke;
        const wHex = rHex(applied.accentColor, p.wax);
        const lHex = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
        if (matByName.mat_bottle_brass) matByName.mat_bottle_brass.color.set(p.brass);
        if (matByName.mat_bottle_wax) matByName.mat_bottle_wax.color.set(wHex);
        if (matByName.mat_bottle_liquid) {
            matByName.mat_bottle_liquid.color.set(lHex);
            setDayEmissive(matByName.mat_bottle_liquid, lHex, 0.18);
            setNightEmissive(matByName.mat_bottle_liquid, lHex, 1.25);
        }
        if (matByName.mat_bottle_meniscus) {
            matByName.mat_bottle_meniscus.color.set(p.meniscus);
            setDayEmissive(matByName.mat_bottle_meniscus, p.meniscus, 0.24);
            setNightEmissive(matByName.mat_bottle_meniscus, p.meniscus, 1.35);
        }
        if (matByName.mat_bottle_seal_crest) {
            setDayEmissive(matByName.mat_bottle_seal_crest, '#000000', 0);
            setNightEmissive(matByName.mat_bottle_seal_crest, '#FF9E2C', 0.55);
        }
    });

    const segMain = lodSeg(20, 12);
    const segDetail = lodSeg(14, 10);

    // 1. Outer dark glass bottle (watertight lathe with concave punt base)
    const outerLathePts = [
        [0, L.puntH],
        [L.rBase * 0.52, L.puntH * 0.82],
        [L.rBase * 0.72, 0.002 * S],
        ...glassProfile,
        [L.rNeck * 0.78, L.bodyH + L.neckH * 0.65],
        [0, L.bodyH + L.neckH * 0.65]
    ];
    const glassGeo = makeLatheProfile(outerLathePts, segMain);
    const glassMesh = markNamedPart(makeMesh('bottle_outer_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // 2. Opaque glossy/emissive inner liquid (zero Z-sort flicker)
    const liqBotY = L.puntH + 0.008 * S;
    const liqMaxY = L.bodyH * 0.92;
    const liqTopY = liqBotY + (liqMaxY - liqBotY) * L.fillRatio;
    const liqPts = [[0, liqBotY]];
    const liqSteps = 7;
    for (let i = 0; i <= liqSteps; i++) {
        const y = liqBotY + (i / liqSteps) * (liqTopY - liqBotY);
        const rIn = Math.max(0.012 * S, evalOuterR(y) - L.wallThick);
        liqPts.push([rIn, y]);
    }
    liqPts.push([Math.max(0.008 * S, evalOuterR(liqTopY) - L.wallThick * 1.4), liqTopY - 0.003 * S]);
    liqPts.push([0, liqTopY - 0.004 * S]);
    const liqGeo = makeLatheProfile(liqPts, lodSeg(16, 10));
    animGroup.add(markNamedPart(makeMesh('bottle_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // 3. Bright liquid meniscus highlight ring
    const rMen = Math.max(0.014 * S, evalOuterR(liqTopY) - L.wallThick * 1.05);
    const menGeo = makeLatheProfile([
        [rMen * 0.78, liqTopY - 0.004 * S],
        [rMen, liqTopY - 0.003 * S],
        [rMen, liqTopY + 0.003 * S],
        [rMen * 0.80, liqTopY + 0.001 * S]
    ], lodSeg(16, 10));
    animGroup.add(makeMesh('bottle_liquid_meniscus', menGeo, matMeniscus, false));
    menGeo.dispose();

    // 4. Lower heel brass guard ring (grounds silhouette)
    const heelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBase * 0.88, 0.002 * S],
        [L.rBase + 0.005 * S, 0.004 * S],
        [L.rBase + 0.005 * S, 0.022 * S],
        [L.rBase * 0.96, 0.024 * S]
    ], segDetail));
    animGroup.add(markNamedPart(makeMesh('bottle_base_heel_ring', heelGeo, matBrass)));
    heelGeo.dispose();

    // 5-6. Embossed dark glass shoulder molding ribs
    for (const [idx, yFrac] of [[1, 0.67], [2, 0.76]]) {
        const yRib = L.bodyH * yFrac;
        const rRib = evalOuterR(yRib);
        const ribGeo = makeLatheProfile([
            [rRib - 0.001 * S, yRib - 0.006 * S],
            [rRib + 0.004 * S, yRib - 0.002 * S],
            [rRib + 0.004 * S, yRib + 0.002 * S],
            [rRib - 0.001 * S, yRib + 0.006 * S]
        ], segDetail);
        animGroup.add(makeMesh(`bottle_shoulder_rib_${idx}`, ribGeo, matGlass, false));
        ribGeo.dispose();
    }

    // 7. Molded neck bolster ring below lip
    const yBolster = L.bodyH + L.neckH * 0.72;
    const rBolster = evalOuterR(yBolster);
    const bolsterGeo = makeLatheProfile([
        [rBolster - 0.001 * S, yBolster - 0.007 * S],
        [rBolster + 0.006 * S, yBolster - 0.003 * S],
        [rBolster + 0.006 * S, yBolster + 0.003 * S],
        [rBolster - 0.001 * S, yBolster + 0.007 * S]
    ], segDetail);
    animGroup.add(makeMesh('bottle_neck_bolster', bolsterGeo, matGlass, false));
    bolsterGeo.dispose();

    // 8. Tapered natural cork stopper
    const corkTopY = totalGlassH + L.corkProtrude;
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.56],
        [L.rNeck * 0.74, L.bodyH + L.neckH * 0.56],
        [L.rNeck * 0.86, totalGlassH],
        [L.rNeck * 0.98, corkTopY - 0.006 * S],
        [L.rNeck * 0.84, corkTopY],
        [0, corkTopY + 0.004 * S]
    ], segDetail);
    animGroup.add(markNamedPart(makeMesh('bottle_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    // 9. Beveled brass cork medallion cap (top-down focal polish)
    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkTopY - 0.001 * S],
        [L.rNeck * 0.76, corkTopY - 0.001 * S],
        [L.rNeck * 0.80, corkTopY + 0.006 * S],
        [L.rNeck * 0.62, corkTopY + 0.012 * S],
        [0, corkTopY + 0.013 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('bottle_cork_cap', corkCapGeo, matBrass)));
    corkCapGeo.dispose();

    // 10. Sculpted brass neck collar + 4 micro-rivet studs
    const collarBotY = L.bodyH + 0.004 * S;
    const collarTopY = L.bodyH + 0.026 * S;
    const rCollar = evalOuterR(collarBotY) + 0.006 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalOuterR(collarBotY) - 0.001 * S, collarBotY],
        [rCollar, collarBotY + 0.003 * S],
        [rCollar, collarTopY - 0.003 * S],
        [evalOuterR(collarTopY) - 0.001 * S, collarTopY]
    ], segDetail));
    animGroup.add(markNamedPart(makeMesh('bottle_brass_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`bottle_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(ang) * (rCollar - 0.001 * S), (collarBotY + collarTopY) * 0.5, Math.sin(ang) * (rCollar - 0.001 * S));
        animGroup.add(stud);
    }
    studGeo.dispose();

    // 11. Rising internal bubbles strictly inside liquid volume
    const bubGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    const bubbleSpecs = [
        [1, 0.024, 0.34, 0.018, 1.0],
        [2, -0.026, 0.56, -0.014, 0.82],
        [3, 0.010, 0.74, -0.022, 0.68]
    ];
    for (const [bi, bx, frac, bz, bs] of bubbleSpecs) {
        const by = liqBotY + (liqTopY - liqBotY) * Math.min(0.84, frac);
        const rSafe = Math.max(0.012 * S, (evalOuterR(by) - L.wallThick) * 0.65);
        const dist = Math.hypot(bx * S, bz * S);
        const clampScale = dist > rSafe ? rSafe / dist : 1.0;
        const bub = makeMesh(`bottle_elixir_bubble_${bi}`, bubGeo, matMeniscus, false);
        bub.position.set(bx * S * clampScale, by, bz * S * clampScale);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubGeo.dispose();

    // 12. Conformed front & back vintage apothecary label decals
    const labelH = Math.min(L.bodyH * 0.42, 0.135 * S);
    const labelW = L.rBelly * 1.48;
    const labelCenterOffsetY = (L.bodyH * 0.38) - (totalGlassH * 0.5);
    mountSurfaceDecal('bottle_front_label_decal', glassMesh, matFrontLabel, [labelW, labelH], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, labelCenterOffsetY],
        conformToSurface: 'auto',
        parent: animGroup
    });
    mountSurfaceDecal('bottle_back_label_decal', glassMesh, matBackLabel, [labelW * 0.72, labelH * 0.72], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, labelCenterOffsetY],
        conformToSurface: 'auto',
        parent: animGroup
    });

    // 13. Optional melted sealing wax, twine neck wrap, stamped shoulder crest & hanging tag
    if (hasWaxAndTag) {
        const waxBotY = L.bodyH + L.neckH * 0.74;
        const waxTopY = corkTopY - 0.012 * S;
        const waxGeo = makeLatheProfile([
            [evalOuterR(waxBotY) - 0.001 * S, waxBotY],
            [L.rLip + 0.005 * S, L.bodyH + L.neckH * 0.88],
            [L.rLip + 0.006 * S, totalGlassH + 0.004 * S],
            [L.rNeck * 1.04, waxTopY],
            [L.rNeck * 0.88, waxTopY + 0.003 * S]
        ], segDetail);
        animGroup.add(markNamedPart(makeMesh('bottle_wax_collar', waxGeo, matWax)));
        waxGeo.dispose();

        const dripConfigs = [
            [1, 0.25, 0.036],
            [2, 1.85, 0.048],
            [3, 3.55, 0.032],
            [4, 5.10, 0.042]
        ];
        for (const [di, angBase, dropLen] of dripConfigs) {
            const ang = angBase + (rand() - 0.5) * 0.14;
            const c = Math.cos(ang), s = Math.sin(ang);
            const yStart = L.bodyH + L.neckH * 0.84;
            const yEnd = Math.max(L.bodyH + 0.032 * S, yStart - dropLen * S);
            const pts = [];
            for (let k = 0; k <= 4; k++) {
                const y = yStart + (k / 4) * (yEnd - yStart);
                const r = evalOuterR(y) + 0.0045 * S;
                pts.push([c * r, y, s * r]);
            }
            const dripGeo = makeTaperedTube(pts, [0.0065 * S, 0.005 * S, 0.0045 * S, 0.0055 * S, 0.007 * S], 8, 6);
            animGroup.add(makeMesh(`bottle_wax_drip_${di}`, dripGeo, matWax));
            dripGeo.dispose();
        }

        // Hemp twine wrap around mid-neck
        const twineY0 = L.bodyH + 0.030 * S;
        const twineY1 = L.bodyH + L.neckH * 0.64;
        const twineGeo = wrapRibbonOnSurface((y) => evalOuterR(y) + 0.0035 * S, twineY0, twineY1, {
            turns: 3.5, samples: 40, thickness: 0.005 * S, width: 0.006 * S, profile: 'round'
        });
        animGroup.add(markNamedPart(makeMesh('bottle_twine_wrap', twineGeo, matTwine)));
        twineGeo.dispose();

        // Front shoulder stamped wax medallion + circular crest decal
        const ySeal = L.bodyH * 0.82;
        const rSealSurface = evalOuterR(ySeal);
        const rSeal = 0.024 * S;
        const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [rSeal, 0], [rSeal * 1.04, 0.005 * S], [rSeal * 0.92, 0.010 * S], [0, 0.010 * S]
        ], 14));
        const sealMesh = markNamedPart(makeMesh('bottle_wax_medallion', sealGeo, matWax));
        sealMesh.rotation.x = Math.PI * 0.5 - 0.34;
        sealMesh.position.set(0, ySeal, rSealSurface + 0.002 * S);
        animGroup.add(sealMesh);
        sealGeo.dispose();

        mountSurfaceDecal('bottle_wax_seal_decal', sealMesh, matSealCrest, [rSeal * 1.65, rSeal * 1.65], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.003 * S,
            parent: sealMesh
        });

        // Hanging parchment tag on right-front side (strictly outside max evalOuterR across full tag span)
        const tagAng = 0.62;
        const ct = Math.cos(tagAng), st = Math.sin(tagAng);
        const tagTopY = L.bodyH * 0.80;
        const tagH = 0.068 * S;
        const tagW = 0.044 * S;
        const tagBotY = tagTopY - tagH;
        let maxBodyR = L.rNeck;
        for (let k = 0; k <= 8; k++) {
            const ySample = tagBotY + (k / 8) * (twineY1 - tagBotY);
            maxBodyR = Math.max(maxBodyR, evalOuterR(ySample));
        }
        const rTag = maxBodyR + 0.016 * S;

        const cordPts = [
            [ct * (evalOuterR(twineY0) + 0.005 * S), twineY0 + 0.004 * S, st * (evalOuterR(twineY0) + 0.005 * S)],
            [ct * (maxBodyR + 0.010 * S), (twineY0 + tagTopY) * 0.5, st * (maxBodyR + 0.010 * S)],
            [ct * rTag, tagTopY + 0.004 * S, st * rTag]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0028 * S, 8, 6);
        animGroup.add(makeMesh('bottle_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(tagW, tagH, 0.006 * S, 0.002 * S, 1, 2.2);
        const tagMesh = markNamedPart(makeMesh('bottle_hanging_tag', tagGeo, matPaper));
        tagMesh.position.set(ct * rTag, tagTopY - tagH * 0.5, st * rTag);
        tagMesh.rotation.set(0.04, Math.PI * 0.5 - tagAng, -0.06);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        const grommetGeo = new THREE.TorusGeometry(0.0055 * S, 0.0018 * S, 6, 10);
        const grommetMesh = makeMesh('bottle_tag_grommet', grommetGeo, matBrass);
        grommetMesh.position.set(0, tagH * 0.36, 0);
        tagMesh.add(grommetMesh);
        grommetGeo.dispose();

        mountSurfaceDecal('bottle_tag_decal', tagMesh, matTagText, [tagW * 0.86, tagH * 0.78], {
            face: '+z',
            surfaceOffset: 0.0025 * S,
            offsetUV: [0, -0.004 * S],
            parent: tagMesh
        });
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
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