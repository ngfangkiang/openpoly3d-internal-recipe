// Asset: clarity_mana_vial | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Clarity Mana Vial — Teardrop alchemical glass vessel, opaque emissive mana core,
// cork + crystal finial, brass/silver filigree cradle, and hanging rune parchment tag.

export const meta = {
    id: 'clarity_mana_vial',
    name: 'Clarity Mana Vial',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['mana', 'vial', 'potion', 'clarity', 'alchemy', 'loot', 'pickup', 'magic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.76, min: 0.40, max: 0.90, step: 0.05 },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasFiligreeCage: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Clarity Mana Vial', values: { rarity: 'rare', accentColor: '', fillRatio: 0.76, bodyHeight: 1.0, hasFiligreeCage: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Mana Ampoule', values: { rarity: 'common', accentColor: '', fillRatio: 0.45, bodyHeight: 0.82, hasFiligreeCage: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Archmage Flask', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.88, bodyHeight: 1.22, hasFiligreeCage: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Arcane Brew', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.80, bodyHeight: 1.05, hasFiligreeCage: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slender Crystal Phial', values: { rarity: 'epic', accentColor: '#56D8FF', fillRatio: 0.64, bodyHeight: 1.15, hasFiligreeCage: false, nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['ruby_health_draught', 'arcane_spellbook_tome', 'alchemist_satchel_pouch', 'crystalline_mana_shard'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, sat, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.76);
    const bodyHeight = clamp(options.bodyHeight, 0.80, 1.25, 1.0);
    const hasFiligreeCage = options.hasFiligreeCage !== undefined ? Boolean(options.hasFiligreeCage) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, bodyHeight, hasFiligreeCage, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { liquid: '#3D9BE9', crest: '#A8E4FF', metal: '#9AA7B4', trim: '#5B6673', wax: '#B84A58', cord: '#385170' },
        rare: { liquid: '#18B6FF', crest: '#B6F5FF', metal: '#C6D4E2', trim: '#4F6580', wax: '#C93B4B', cord: '#264E86' },
        epic: { liquid: '#4F7BFF', crest: '#B5D6FF', metal: '#D4A24C', trim: '#6B5233', wax: '#9E326E', cord: '#3A326E' },
        legendary: { liquid: '#00E5FF', crest: '#E0FFFF', metal: '#E6B84C', trim: '#7A5424', wax: '#D1344E', cord: '#1D5B79' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const liqHex = resolveHex(accentColor, pal.liquid);
    const crestHex = resolveHex(accentColor, pal.crest);

    const bodyH = 0.275 * bodyHeight * S;
    const liqBotY = 0.015 * S;
    const liqTopY = liqBotY + (bodyH - 0.032 * S) * fillRatio;
    const liqSpan = Math.max(0.055 * S, liqTopY - liqBotY);
    const rBelly = 0.132 * S;
    const rNeck = 0.044 * S;

    const L = strictLayout({
        S,
        bodyH,
        neckH: 0.095 * S,
        rBase: 0.088 * S,
        rBelly,
        rNeck,
        liqBotY,
        liqTopY,
        liqSpan,
        coreY: liqBotY + liqSpan * 0.46,
        coreHalfH: Math.min(0.036 * S, liqSpan * 0.34),
        coreRadius: Math.min(0.022 * S, rBelly * 0.19),
        tagW: 0.062 * S,
        tagH: Math.min(0.084 * S, bodyH * 0.34),
        tagD: 0.009 * S,
        tagCenterY: bodyH * 0.50,
        tagZ: rBelly + 0.022 * S,
        rSeal: 0.021 * S
    });

    const evalOuterR = (y) => {
        const u = sat(y / L.bodyH);
        if (u <= 0.38) {
            const t = u / 0.38;
            return L.rBase + (L.rBelly - L.rBase) * Math.sin(t * Math.PI * 0.5);
        }
        const t = (u - 0.38) / 0.62;
        const smooth = t * t * (3 - 2 * t);
        return L.rBelly + (L.rNeck - L.rBelly) * smooth;
    };

    const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
        color: '#D6F6FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false,
        hdrClearcoat: 0.9, hdrClearcoatRoughness: 0.06
    });
    const matLiquid = makeMat('mat_mana_liquid', 'emissive_core', {
        color: liqHex, roughness: 0.14, metalness: 0.06,
        emissive: liqHex, emissiveIntensity: nightMode ? 1.35 : 0.36,
        dayEmissive: liqHex, dayEmissiveIntensity: 0.36,
        nightEmissive: liqHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matMeniscus = makeMat('mat_mana_meniscus', 'emissive_core', {
        color: crestHex, roughness: 0.12, metalness: 0.08,
        emissive: crestHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
        dayEmissive: crestHex, dayEmissiveIntensity: 0.48,
        nightEmissive: crestHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matMetal = makeMat('mat_vial_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_vial_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.38, metalness: 0.48, hdrMetalness: 0.80
    });
    const matCork = makeMat('mat_vial_cork', 'wood_natural', {
        color: '#9E6E42', roughness: 0.86, metalness: 0.0, microKind: 'cork'
    });
    const matParchment = makeMat('mat_vial_parchment', 'cloth_accent', {
        color: '#F4E6C8', roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCord = makeMat('mat_vial_cord', 'cloth_accent', {
        color: pal.cord, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matWax = makeMat('mat_vial_wax', 'primary_surface', {
        color: pal.wax, roughness: 0.46, metalness: 0.04
    });

    const matTagDecal = makeCanvasDecal('mat_tag_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6A4E32';
        ctx.lineWidth = 7;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#187BCD';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.lineTo(w * 0.67, h * 0.47);
        ctx.lineTo(w * 0.5, h * 0.68);
        ctx.lineTo(w * 0.33, h * 0.47);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#B8F3FF';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.29);
        ctx.lineTo(w * 0.58, h * 0.46);
        ctx.lineTo(w * 0.5, h * 0.58);
        ctx.lineTo(w * 0.42, h * 0.46);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#4B3621';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('MANA', w * 0.5, h * 0.81, w * 0.72);
    }, {
        size: 256, roughness: 0.72, metalness: 0.02, transparent: true, alphaTest: 0.35,
        nightEmissive: liqHex, nightEmissiveIntensity: 0.32, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_wax_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F7D27A';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F7D27A';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.22);
        ctx.lineTo(w * 0.61, h * 0.44);
        ctx.lineTo(w * 0.78, h * 0.5);
        ctx.lineTo(w * 0.61, h * 0.56);
        ctx.lineTo(w * 0.5, h * 0.78);
        ctx.lineTo(w * 0.39, h * 0.56);
        ctx.lineTo(w * 0.22, h * 0.5);
        ctx.lineTo(w * 0.39, h * 0.44);
        ctx.closePath();
        ctx.fill();
    }, {
        size: 256, roughness: 0.34, metalness: 0.45, transparent: true, alphaTest: 0.35, clipCircle: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.liquid);
        const c = rHex(applied.accentColor, p.crest);
        if (matByName.mat_vial_metal) matByName.mat_vial_metal.color.set(p.metal);
        if (matByName.mat_vial_trim) matByName.mat_vial_trim.color.set(p.trim);
        if (matByName.mat_vial_wax) matByName.mat_vial_wax.color.set(p.wax);
        if (matByName.mat_vial_cord) matByName.mat_vial_cord.color.set(p.cord);
        if (matByName.mat_mana_liquid) {
            matByName.mat_mana_liquid.color.set(g);
            setDayEmissive(matByName.mat_mana_liquid, g, 0.36);
            setNightEmissive(matByName.mat_mana_liquid, g, 1.35);
        }
        if (matByName.mat_mana_meniscus) {
            matByName.mat_mana_meniscus.color.set(c);
            setDayEmissive(matByName.mat_mana_meniscus, c, 0.48);
            setNightEmissive(matByName.mat_mana_meniscus, c, 1.55);
        }
        if (matByName.mat_tag_rune_decal) {
            setNightEmissive(matByName.mat_tag_rune_decal, g, 0.32);
        }
    });

    // Primary outer glass vessel (watertight FrontSide lathe)
    const glassPts = [[0, 0]];
    for (let i = 0; i <= 14; i++) {
        const y = (i / 14) * L.bodyH;
        glassPts.push([evalOuterR(y), y]);
    }
    glassPts.push(
        [L.rNeck, L.bodyH + L.neckH * 0.78],
        [L.rNeck * 1.32, L.bodyH + L.neckH * 0.96],
        [L.rNeck * 1.24, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH],
        [L.rNeck * 0.84, L.bodyH + L.neckH * 0.42],
        [0, L.bodyH + L.neckH * 0.42]
    );
    const glassGeo = makeLatheProfile(glassPts, 20);
    animGroup.add(markNamedPart(makeMesh('vial_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Opaque glossy/emissive inner mana liquid (zero glTF Z-sort flicker)
    const liqPts = [[0, L.liqBotY]];
    for (let i = 0; i <= 10; i++) {
        const y = L.liqBotY + (i / 10) * (L.liqTopY - L.liqBotY);
        liqPts.push([evalOuterR(y) * 0.86, y]);
    }
    liqPts.push([0, L.liqTopY]);
    const liqGeo = makeLatheProfile(liqPts, 18);
    animGroup.add(markNamedPart(makeMesh('vial_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // Raised luminous meniscus crest ring
    const rMeniscus = evalOuterR(L.liqTopY) * 0.85;
    const meniscusGeo = makeLatheProfile([
        [rMeniscus * 0.62, L.liqTopY + 0.004 * S],
        [rMeniscus, L.liqTopY + 0.005 * S],
        [rMeniscus, L.liqTopY + 0.011 * S],
        [rMeniscus * 0.72, L.liqTopY + 0.008 * S],
        [rMeniscus * 0.62, L.liqTopY + 0.004 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('vial_mana_meniscus', meniscusGeo, matMeniscus, false)));
    meniscusGeo.dispose();

    // Suspended arcane clarity core + rising mana bubbles under core_pivot
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.coreHalfH], [L.coreRadius, -L.coreHalfH * 0.15],
        [L.coreRadius * 0.92, L.coreHalfH * 0.25], [0, L.coreHalfH]
    ], 6)));
    corePivot.add(markNamedPart(makeMesh('vial_core_crystal', coreGeo, matMeniscus, false)));
    coreGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const bubbleSpecs = [
        [1, 0.35, 0.24, 0.30, 1.0],
        [2, -0.40, 0.42, -0.22, 0.82],
        [3, 0.18, 0.64, -0.34, 0.72],
        [4, -0.24, 0.78, 0.28, 0.66],
        [5, 0.30, 0.54, 0.24, 0.78]
    ];
    for (const [bi, rxFrac, byFrac, rzFrac, bs] of bubbleSpecs) {
        const by = L.liqBotY + L.liqSpan * byFrac;
        const rSafe = evalOuterR(by) * 0.56;
        const bub = makeMesh(`vial_mana_bubble_${bi}`, bubbleGeo, matMeniscus, false);
        bub.position.set(rxFrac * rSafe, by - L.coreY, rzFrac * rSafe);
        bub.scale.setScalar(bs);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    // Cork stopper, metallic crown bezel, and faceted clarity finial
    const corkY0 = L.bodyH + L.neckH * 0.40;
    const corkY1 = L.bodyH + L.neckH + 0.056 * S;
    const corkGeo = makeLatheProfile([
        [0, corkY0], [L.rNeck * 0.78, corkY0],
        [L.rNeck * 1.06, corkY1 - 0.006 * S], [L.rNeck * 0.92, corkY1], [0, corkY1]
    ], 14);
    animGroup.add(markNamedPart(makeMesh('vial_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    const corkCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, corkY1 - 0.004 * S], [L.rNeck * 0.86, corkY1 - 0.004 * S],
        [L.rNeck * 0.94, corkY1 + 0.008 * S], [L.rNeck * 0.68, corkY1 + 0.018 * S],
        [0, corkY1 + 0.018 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('vial_cork_cap', corkCapGeo, matMetal)));
    corkCapGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, corkY1 + 0.012 * S], [0.018 * S, corkY1 + 0.030 * S], [0, corkY1 + 0.054 * S]
    ], 6)));
    animGroup.add(markNamedPart(makeMesh('vial_cork_finial', finialGeo, matMeniscus, false)));
    finialGeo.dispose();

    // Base foot ring (floor-contact stability) & neck hardware
    const baseFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase + 0.008 * S, 0], [L.rBase + 0.011 * S, 0.016 * S],
        [L.rBase - 0.004 * S, 0.020 * S], [0, 0.010 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('vial_base_foot', baseFootGeo, matMetal)));
    baseFootGeo.dispose();

    const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + 0.010 * S], [L.rNeck * 1.28, L.bodyH + 0.015 * S],
        [L.rNeck * 1.28, L.bodyH + 0.044 * S], [L.rNeck * 0.96, L.bodyH + 0.048 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('vial_neck_collar', neckCollarGeo, matMetal)));
    neckCollarGeo.dispose();

    const lipRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.90, L.bodyH + L.neckH - 0.012 * S], [L.rNeck * 1.36, L.bodyH + L.neckH - 0.005 * S],
        [L.rNeck * 1.36, L.bodyH + L.neckH + 0.007 * S], [L.rNeck * 0.90, L.bodyH + L.neckH + 0.007 * S]
    ], 16));
    animGroup.add(makeMesh('vial_lip_rim', lipRimGeo, matTrim));
    lipRimGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const stud = makeMesh(`vial_collar_stud_${i + 1}`, studGeo, matTrim);
        stud.position.set(Math.cos(ang) * L.rNeck * 1.27, L.bodyH + 0.029 * S, Math.sin(ang) * L.rNeck * 1.27);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // Wrapped arcane neck cord + twin rear draped knot tails (back-3/4 storytelling)
    const cordRingPts = [];
    for (let i = 0; i <= 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const r = L.rNeck * 1.12;
        cordRingPts.push([Math.sin(a) * r, L.bodyH + 0.056 * S, Math.cos(a) * r]);
    }
    const neckCordGeo = makeTaperedTube(cordRingPts, 0.0065 * S, 18, 6, { closed: true });
    animGroup.add(makeMesh('vial_neck_cord', neckCordGeo, matCord));
    neckCordGeo.dispose();

    for (const [sideTag, sgn, tailLen] of [['l', 1, 0.058 * S], ['r', -1, 0.046 * S]]) {
        const tailPts = [
            [sgn * 0.006 * S, L.bodyH + 0.054 * S, -L.rNeck * 1.12],
            [sgn * 0.018 * S, L.bodyH + 0.032 * S, -L.rNeck * 1.34],
            [sgn * 0.024 * S, L.bodyH + 0.054 * S - tailLen, -(evalOuterR(L.bodyH * 0.88) + 0.014 * S)]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.0055 * S, 0.005 * S, 0.0035 * S], 8, 6);
        animGroup.add(makeMesh(`vial_cord_tail_${sideTag}`, tailGeo, matCord));
        tailGeo.dispose();
    }

    // Optional ornate filigree cage, base claws, waist gems, wax seal & hanging rune tag
    if (hasFiligreeCage) {
        const waistY = L.bodyH * 0.38;
        const waistBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBelly + 0.004 * S, waistY - 0.011 * S],
            [L.rBelly + 0.013 * S, waistY - 0.007 * S],
            [L.rBelly + 0.013 * S, waistY + 0.007 * S],
            [L.rBelly + 0.004 * S, waistY + 0.011 * S]
        ], 20));
        animGroup.add(markNamedPart(makeMesh('vial_waist_band', waistBandGeo, matMetal)));
        waistBandGeo.dispose();

        const waistGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.014 * S + (k / 8) * (L.bodyH + 0.014 * S);
                const r = (y <= L.bodyH ? evalOuterR(y) : L.rNeck * 1.12) + 0.0075 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, 0.0065 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`vial_cage_rib_${i + 1}`, ribGeo, matMetal));
            ribGeo.dispose();

            const gem = makeMesh(`vial_waist_gem_${i + 1}`, waistGemGeo, matMeniscus, false);
            gem.position.set(c * (L.rBelly + 0.014 * S), waistY, s * (L.rBelly + 0.014 * S));
            gem.rotation.y = -ang;
            animGroup.add(gem);
        }
        waistGemGeo.dispose();

        // 4 base claws staggered at 0/90/180/270 deg strictly outside evalOuterR(y)
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const c = Math.cos(ang), s = Math.sin(ang);
            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = 0.012 * S + (k / 4) * (L.bodyH * 0.24);
                const r = evalOuterR(y) + 0.008 * S;
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.008 * S, 0.0065 * S, 0.004 * S], 8, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`vial_base_claw_${i + 1}`, clawGeo, matTrim));
            clawGeo.dispose();
        }

        // Front wax seal at neck collar (+Z) with circular stamped emblem decal
        const sealPts = [];
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const wob = 1.0 + 0.06 * Math.sin(i * 3.0);
            sealPts.push([Math.cos(a) * L.rSeal * wob, Math.sin(a) * L.rSeal * wob]);
        }
        const waxSealGeo = makeBeveledExtrude(sealPts, 0.009 * S, 0.0025 * S, { axis: 'z', bevelSegments: 2 });
        const waxSealMesh = markNamedPart(makeMesh('vial_wax_seal', waxSealGeo, matWax));
        waxSealMesh.position.set(0, L.bodyH + 0.029 * S, L.rNeck * 1.28);
        animGroup.add(waxSealMesh);
        waxSealGeo.dispose();

        mountSurfaceDecal('vial_wax_seal_decal', waxSealMesh, matSealDecal, [L.rSeal * 1.65, L.rSeal * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Hanging parchment rune tag on +Z (staggered between 45/315 deg ribs, strictly outside belly + waist band)
        const tagGeo = makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.0035 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('vial_rune_tag', tagGeo, matParchment));
        tagMesh.position.set(0, L.tagCenterY, L.tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('vial_tag_rune_decal', tagMesh, matTagDecal, [L.tagW * 0.84, L.tagH * 0.84], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const tagCordPts = [
            [0, L.bodyH + 0.029 * S, L.rNeck * 1.26],
            [0, L.bodyH * 0.86, evalOuterR(L.bodyH * 0.86) + 0.016 * S],
            [0, L.tagCenterY + L.tagH * 0.46, L.tagZ]
        ];
        const tagCordGeo = makeTaperedTube(tagCordPts, 0.0042 * S, 10, 6);
        animGroup.add(makeMesh('vial_tag_cord', tagCordGeo, matCord));
        tagCordGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_vial_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}