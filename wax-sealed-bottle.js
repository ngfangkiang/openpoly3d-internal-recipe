// Asset: wax_sealed_bottle | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wax_sealed_bottle',
    name: 'Wax Sealed Bottle',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'sealed_message'],
    sceneTags: ['bottle', 'wax_seal', 'potion', 'apothecary', 'loot', 'pickup', 'alchemy', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        waxStyle: { type: 'select', group: 'style', default: 'crimson_royal', options: ['crimson_royal', 'emerald_apothecary', 'midnight_arcane', 'amber_vintage'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.72, min: 0.40, max: 0.88, step: 0.08 },
        hasHangingTag: { type: 'boolean', group: 'structure', default: true },
        hasBrassFoot: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Royal Waxed Elixir',
            values: { waxStyle: 'crimson_royal', accentColor: '', fillRatio: 0.72, hasHangingTag: true, hasBrassFoot: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Sealed Vial',
            values: { waxStyle: 'amber_vintage', accentColor: '', fillRatio: 0.44, hasHangingTag: false, hasBrassFoot: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Apothecary Carafe',
            values: { waxStyle: 'emerald_apothecary', accentColor: '', fillRatio: 0.88, hasHangingTag: true, hasBrassFoot: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Luminous Night Draught',
            values: { waxStyle: 'midnight_arcane', accentColor: '#00E5FF', fillRatio: 0.76, hasHangingTag: true, hasBrassFoot: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Corded Vintage Flask',
            values: { waxStyle: 'crimson_royal', accentColor: '#FF9E2C', fillRatio: 0.64, hasHangingTag: false, hasBrassFoot: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['golden_elixir_flask', 'apothecary_herb_mortar', 'sealed_scroll_tube', 'brass_alchemist_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const waxStyle = pick(options.waxStyle, ['crimson_royal', 'emerald_apothecary', 'midnight_arcane', 'amber_vintage'], 'crimson_royal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.40, 0.88, 0.72);
    const hasHangingTag = options.hasHangingTag !== undefined ? Boolean(options.hasHangingTag) : true;
    const hasBrassFoot = options.hasBrassFoot !== undefined ? Boolean(options.hasBrassFoot) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ waxStyle, accentColor, fillRatio, hasHangingTag, hasBrassFoot, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: waxStyle === 'midnight_arcane' ? 'epic' : 'rare'
    });

    const PALETTES = {
        crimson_royal: { wax: '#B8293D', waxCrest: '#8C1B2B', liquid: '#E85D75', glass: '#DDF4FF', brass: '#D4A24C', parchment: '#F3E5C8', twine: '#A68356', cork: '#9C6B3F' },
        emerald_apothecary: { wax: '#2E7D4F', waxCrest: '#1D5434', liquid: '#4CD97B', glass: '#D8F5E8', brass: '#C99A44', parchment: '#EFE2C2', twine: '#9B7B50', cork: '#8F6038' },
        midnight_arcane: { wax: '#4C368C', waxCrest: '#312061', liquid: '#00E5FF', glass: '#D4ECFF', brass: '#B8C4D0', parchment: '#E8E3F2', twine: '#7F7594', cork: '#7D5436' },
        amber_vintage: { wax: '#A84A24', waxCrest: '#783014', liquid: '#FF9E2C', glass: '#FFF0D4', brass: '#C68B3C', parchment: '#F0DEC0', twine: '#9C7B52', cork: '#8A5B32' }
    };
    const pal = PALETTES[waxStyle] || PALETTES.crimson_royal;
    const liqHex = resolveHex(accentColor, pal.liquid);

    const L = strictLayout({
        S,
        rBelly: 0.132 * S,
        rNeck: 0.044 * S,
        bodyH: 0.270 * S,
        neckH: 0.115 * S,
        corkTopY: (0.270 + 0.115 + 0.048) * S,
        waxTopY: (0.270 + 0.115 + 0.056) * S,
        ySeal: 0.270 * 0.48 * S,
        rSeal: 0.036 * S,
        bandBotY: 0.270 * 0.26 * S,
        bandTopY: 0.270 * 0.68 * S,
        hasHangingTag,
        hasBrassFoot
    });

    const matGlass = makeMat('mat_bottle_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.42, side: THREE.FrontSide, depthWrite: false
    });
    const matLiquid = makeMat('mat_bottle_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.24,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matWax = makeMat('mat_bottle_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.36, metalness: 0.04,
        clearcoat: 0.32, clearcoatRoughness: 0.26, aoMode: 'warm'
    });
    const matCork = makeMat('mat_bottle_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matParchment = makeMat('mat_bottle_parchment', 'cloth_accent', {
        color: pal.parchment, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matTwine = makeMat('mat_bottle_twine', 'secondary_trim', {
        color: pal.twine, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_bottle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: roleProfile.weatheringPreset
    });

    const matSealDecal = makeCanvasDecal('mat_wax_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.wax;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.waxCrest;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255,244,226,0.34)';
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.waxCrest;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.24 : w * 0.11;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = 'rgba(255,244,226,0.42)';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.06, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.38, metalness: 0.04 });

    const matTagDecal = makeCanvasDecal('mat_bottle_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.parchment;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#7A5434';
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#4A311D';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('NO. IV', w * 0.5, h * 0.34, w - 44);
        ctx.strokeStyle = '#8C5B38';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.22, h * 0.46);
        ctx.lineTo(w * 0.78, h * 0.46);
        ctx.moveTo(w * 0.28, h * 0.58);
        ctx.lineTo(w * 0.72, h * 0.58);
        ctx.moveTo(w * 0.24, h * 0.70);
        ctx.lineTo(w * 0.76, h * 0.70);
        ctx.stroke();
        ctx.fillStyle = pal.wax;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.84, 14, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 256, height: 384, roughness: 0.80, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.waxStyle] || PALETTES.crimson_royal;
        const g = rHex(applied.accentColor, p.liquid);
        if (matByName.mat_bottle_wax) matByName.mat_bottle_wax.color.set(p.wax);
        if (matByName.mat_bottle_glass) matByName.mat_bottle_glass.color.set(p.glass);
        if (matByName.mat_bottle_brass) matByName.mat_bottle_brass.color.set(p.brass);
        if (matByName.mat_bottle_parchment) matByName.mat_bottle_parchment.color.set(p.parchment);
        if (matByName.mat_bottle_twine) matByName.mat_bottle_twine.color.set(p.twine);
        if (matByName.mat_bottle_cork) matByName.mat_bottle_cork.color.set(p.cork);
        if (matByName.mat_bottle_liquid) {
            matByName.mat_bottle_liquid.color.set(g);
            setDayEmissive(matByName.mat_bottle_liquid, g, 0.24);
            setNightEmissive(matByName.mat_bottle_liquid, g, 1.35);
        }
    });

    const profileKnots = [
        [0.000 * L.bodyH, L.rBelly * 0.66],
        [0.060 * L.bodyH, L.rBelly * 0.84],
        [0.180 * L.bodyH, L.rBelly * 0.96],
        [0.380 * L.bodyH, L.rBelly * 1.00],
        [0.580 * L.bodyH, L.rBelly * 0.99],
        [0.740 * L.bodyH, L.rBelly * 0.88],
        [0.860 * L.bodyH, L.rBelly * 0.64],
        [0.950 * L.bodyH, L.rNeck * 1.12],
        [1.000 * L.bodyH, L.rNeck * 1.00],
        [L.bodyH + L.neckH * 0.78, L.rNeck * 0.98],
        [L.bodyH + L.neckH * 0.88, L.rNeck * 1.26],
        [L.bodyH + L.neckH * 1.00, L.rNeck * 1.24]
    ];

    const evalOuterR = (y) => {
        if (y <= profileKnots[0][0]) return profileKnots[0][1];
        for (let i = 0; i < profileKnots.length - 1; i++) {
            const [y0, r0] = profileKnots[i];
            const [y1, r1] = profileKnots[i + 1];
            if (y <= y1) {
                const t = y1 > y0 ? (y - y0) / (y1 - y0) : 0;
                return r0 + (r1 - r0) * t;
            }
        }
        return profileKnots[profileKnots.length - 1][1];
    };

    const segBody = lodSeg(22, 14);
    const glassPairs = [[0, 0]];
    for (const [ky, kr] of profileKnots) glassPairs.push([kr, ky]);
    glassPairs.push([L.rNeck * 0.84, L.bodyH + L.neckH]);
    glassPairs.push([L.rNeck * 0.84, L.bodyH * 0.98]);
    const glassGeo = makeLatheProfile(glassPairs, segBody);
    const glassMesh = markNamedPart(makeMesh('bottle_outer_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const liqBotY = 0.018 * S;
    const liqTopY = liqBotY + (L.bodyH - 0.040 * S) * fillRatio;
    const liqPairs = [[0, liqBotY]];
    const liqSteps = 10;
    for (let i = 0; i <= liqSteps; i++) {
        const y = liqBotY + (i / liqSteps) * (liqTopY - liqBotY);
        const rIn = Math.max(0.014 * S, evalOuterR(y) - 0.011 * S);
        liqPairs.push([rIn, y]);
    }
    liqPairs.push([0, liqTopY]);
    const liqGeo = makeLatheProfile(liqPairs, lodSeg(18, 12));
    animGroup.add(markNamedPart(makeMesh('bottle_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = Math.max(0.014 * S, evalOuterR(liqTopY) - 0.011 * S);
    const meniscusGeo = makeLatheProfile([
        [rMeniscus * 0.72, liqTopY - 0.002 * S],
        [rMeniscus * 1.01, liqTopY - 0.002 * S],
        [rMeniscus * 1.01, liqTopY + 0.006 * S],
        [rMeniscus * 0.78, liqTopY + 0.004 * S],
        [rMeniscus * 0.72, liqTopY - 0.002 * S]
    ], lodSeg(18, 12));
    animGroup.add(makeMesh('bottle_liquid_meniscus', meniscusGeo, matLiquid, false));
    meniscusGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (const [bi, bx, by, bz, bs] of [
        [1, 0.028, 0.34, 0.020, 1.0],
        [2, -0.030, 0.50, -0.022, 0.85],
        [3, 0.014, 0.64, -0.026, 0.72],
        [4, -0.018, 0.24, 0.032, 0.90]
    ]) {
        const bub = makeMesh(`bottle_bubble_${bi}`, bubbleGeo, matLiquid, false);
        bub.position.set(bx * S, Math.min(liqTopY - 0.018 * S, L.bodyH * by), bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.38],
        [L.rNeck * 0.78, L.bodyH + L.neckH * 0.38],
        [L.rNeck * 0.86, L.bodyH + L.neckH * 0.92],
        [L.rNeck * 1.02, L.corkTopY],
        [0, L.corkTopY]
    ], lodSeg(14, 10));
    animGroup.add(markNamedPart(makeMesh('bottle_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const waxCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + L.neckH * 0.70],
        [L.rNeck * 1.18, L.bodyH + L.neckH * 0.73],
        [L.rNeck * 1.38, L.bodyH + L.neckH * 0.86],
        [L.rNeck * 1.36, L.bodyH + L.neckH * 1.02],
        [L.rNeck * 1.16, L.corkTopY + 0.002 * S],
        [L.rNeck * 0.94, L.waxTopY],
        [0, L.waxTopY]
    ], lodSeg(18, 12)));
    const waxCapMesh = markNamedPart(makeMesh('bottle_wax_cap', waxCapGeo, matWax));
    animGroup.add(waxCapMesh);
    waxCapGeo.dispose();

    mountSurfaceDecal('bottle_top_wax_decal', waxCapMesh, matSealDecal, [L.rNeck * 1.56, L.rNeck * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const dripSpecs = [
        { deg: 14, len: 0.088 * S, rTube: 0.0082 * S },
        { deg: 112, len: 0.068 * S, rTube: 0.0074 * S },
        { deg: 194, len: 0.105 * S, rTube: 0.0086 * S },
        { deg: 256, len: 0.074 * S, rTube: 0.0072 * S },
        { deg: 326, len: 0.096 * S, rTube: 0.0080 * S }
    ];
    for (let i = 0; i < dripSpecs.length; i++) {
        const sp = dripSpecs[i];
        const ang = (sp.deg * Math.PI) / 180;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const yStart = L.bodyH + L.neckH * 0.84;
        const yEnd = yStart - sp.len;
        const pts = [];
        const radii = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const y = yStart - t * sp.len;
            const rSurf = evalOuterR(y) + 0.0045 * S;
            const wiggle = Math.sin(t * Math.PI) * 0.003 * S * (i % 2 === 0 ? 1 : -1);
            pts.push([c * rSurf - s * wiggle, y, s * rSurf + c * wiggle]);
            radii.push(sp.rTube * (1.05 - 0.30 * t + 0.25 * Math.pow(t, 3)));
        }
        const dripGeo = makeTaperedTube(pts, radii, 10, 6);
        animGroup.add(makeMesh(`bottle_wax_drip_${i + 1}`, dripGeo, matWax));
        dripGeo.dispose();

        const tipPt = pts[pts.length - 1];
        const dropGeo = makeSmoothBlob(sp.rTube * 1.32, { wSeg: 8, hSeg: 6, amp: 0.08, scaleY: 1.28, seed: 31 + i });
        const dropMesh = makeMesh(`bottle_wax_drop_${i + 1}`, dropGeo, matWax);
        dropMesh.position.set(tipPt[0], tipPt[1] - 0.002 * S, tipPt[2]);
        animGroup.add(dropMesh);
        dropGeo.dispose();
    }

    const bandSteps = 8;
    const bandPairs = [];
    for (let i = 0; i <= bandSteps; i++) {
        const y = L.bandBotY + (i / bandSteps) * (L.bandTopY - L.bandBotY);
        bandPairs.push([evalOuterR(y) + 0.0055 * S, y]);
    }
    for (let i = bandSteps; i >= 0; i--) {
        const y = L.bandBotY + (i / bandSteps) * (L.bandTopY - L.bandBotY);
        bandPairs.push([evalOuterR(y) + 0.0012 * S, y]);
    }
    bandPairs.push(bandPairs[0]);
    const bandGeo = makeLatheProfile(bandPairs, segBody);
    animGroup.add(markNamedPart(makeMesh('bottle_parchment_band', bandGeo, matParchment)));
    bandGeo.dispose();

    const seamGeo = makeRoundedBox(0.016 * S, (L.bandTopY - L.bandBotY) * 0.96, 0.007 * S, 0.0025 * S, 1, 2.4);
    const seamMesh = makeMesh('bottle_label_seam', seamGeo, matParchment);
    seamMesh.position.set(0, (L.bandBotY + L.bandTopY) * 0.5, -(evalOuterR((L.bandBotY + L.bandTopY) * 0.5) + 0.0055 * S));
    animGroup.add(seamMesh);
    seamGeo.dispose();

    const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSeal * 1.04, 0],
        [L.rSeal * 1.08, 0.007 * S],
        [L.rSeal * 1.00, 0.018 * S],
        [L.rSeal * 0.82, 0.018 * S],
        [L.rSeal * 0.78, 0.014 * S],
        [0, 0.014 * S]
    ], lodSeg(18, 12)));
    sealGeo.rotateX(Math.PI * 0.5);
    const sealMesh = markNamedPart(makeMesh('bottle_wax_medallion', sealGeo, matWax));
    sealMesh.position.set(0, L.ySeal, evalOuterR(L.ySeal) + 0.001 * S);
    animGroup.add(sealMesh);
    sealGeo.dispose();

    mountSurfaceDecal('bottle_wax_crest_decal', sealMesh, matSealDecal, [L.rSeal * 1.48, L.rSeal * 1.48], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const twineGeo = wrapRibbonOnSurface(
        (y) => evalOuterR(y) + 0.003 * S,
        L.bodyH + 0.008 * S,
        L.bodyH + L.neckH * 0.44,
        { turns: 3.5, samples: 44, thickness: 0.0055 * S, width: 0.0075 * S, profile: 'round' }
    );
    animGroup.add(markNamedPart(makeMesh('bottle_twine_wrap', twineGeo, matTwine)));
    twineGeo.dispose();

    const knotAng = (62 * Math.PI) / 180;
    const knotY = L.bodyH + L.neckH * 0.24;
    const knotR = evalOuterR(knotY) + 0.008 * S;
    const knotGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.90, seed: 19 });
    const knotMesh = makeMesh('bottle_twine_knot', knotGeo, matTwine);
    knotMesh.position.set(Math.cos(knotAng) * knotR, knotY, Math.sin(knotAng) * knotR);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    for (const [ti, dAng, dropLen] of [[1, -0.18, 0.072 * S], [2, 0.22, 0.058 * S]]) {
        const tailPts = [];
        for (let k = 0; k <= 5; k++) {
            const t = k / 5;
            const y = knotY - t * dropLen;
            const a = knotAng + dAng * t;
            const r = evalOuterR(y) + 0.0085 * S;
            tailPts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
        }
        const tailGeo = makeTaperedTube(tailPts, [0.0048 * S, 0.0040 * S, 0.0032 * S], 8, 6);
        animGroup.add(makeMesh(`bottle_twine_tail_${ti}`, tailGeo, matTwine));
        tailGeo.dispose();
    }

    if (L.hasHangingTag) {
        const tagAng = (82 * Math.PI) / 180;
        const cT = Math.cos(tagAng);
        const sT = Math.sin(tagAng);
        const tagH = 0.088 * S;
        const tagW = 0.054 * S;
        const tagThick = 0.007 * S;
        const tagCenterY = L.bodyH * 0.58;
        const tagTopY = tagCenterY + tagH * 0.5;
        const tagBotY = tagCenterY - tagH * 0.5;

        let maxSpanR = 0;
        for (let k = 0; k <= 8; k++) {
            const yProbe = tagBotY + (k / 8) * (tagTopY - tagBotY);
            const rProbe = evalOuterR(yProbe) + (yProbe >= L.bandBotY && yProbe <= L.bandTopY ? 0.006 * S : 0);
            if (rProbe > maxSpanR) maxSpanR = rProbe;
        }
        const rTag = maxSpanR + 0.016 * S;

        const cordPts = [];
        for (let k = 0; k <= 6; k++) {
            const t = k / 6;
            const y = knotY + (tagTopY - 0.006 * S - knotY) * t;
            const a = knotAng + (tagAng - knotAng) * t;
            const r = Math.max(evalOuterR(y) + 0.010 * S, knotR + (rTag - knotR) * t);
            cordPts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
        }
        const cordGeo = makeTaperedTube(cordPts, 0.0034 * S, 10, 6);
        animGroup.add(makeMesh('bottle_tag_cord', cordGeo, matTwine));
        cordGeo.dispose();

        const tagGeo = makeRoundedBox(tagThick, tagH, tagW, 0.0025 * S, 1, 2.3);
        const tagMesh = markNamedPart(makeMesh('bottle_hanging_tag', tagGeo, matParchment));
        tagMesh.position.set(cT * rTag, tagCenterY, sT * rTag);
        tagMesh.rotation.set(0, -tagAng, (rand() - 0.5) * 0.06);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('bottle_tag_decal', tagMesh, matTagDecal, [tagW * 0.86, tagH * 0.86], {
            face: '+x', shape: 'rect', surfaceOffset: 0.0035
        });

        const eyeletGeo = new THREE.TorusGeometry(0.0065 * S, 0.0022 * S, 6, 10);
        const eyeletMesh = makeMesh('bottle_tag_eyelet', eyeletGeo, matBrass);
        eyeletMesh.position.set(cT * rTag, tagTopY - 0.008 * S, sT * rTag);
        eyeletMesh.rotation.y = -tagAng + Math.PI * 0.5;
        animGroup.add(eyeletMesh);
        eyeletGeo.dispose();
    }

    if (L.hasBrassFoot) {
        const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rBelly * 0.74, 0],
            [L.rBelly * 0.78, 0.022 * S],
            [L.rBelly * 0.68, 0.024 * S],
            [L.rBelly * 0.62, 0.010 * S],
            [0, 0.010 * S]
        ], lodSeg(18, 12)));
        animGroup.add(markNamedPart(makeMesh('bottle_base_ring', footGeo, matBrass)));
        footGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang);
            const s = Math.sin(ang);
            const clawPts = [];
            for (let k = 0; k <= 5; k++) {
                const y = 0.014 * S + (k / 5) * (L.bodyH * 0.30);
                const r = evalOuterR(y) + 0.0075 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.008 * S, 0.0065 * S, 0.005 * S], 8, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`bottle_base_claw_${i + 1}`, clawGeo, matBrass));
            clawGeo.dispose();

            const tip = clawPts[clawPts.length - 1];
            const rivet = makeMesh(`bottle_claw_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(tip[0], tip[1], tip[2]);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_wax_bottle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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