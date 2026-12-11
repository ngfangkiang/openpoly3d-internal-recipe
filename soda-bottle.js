// Asset: soda_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: #6 loot_pickup (culinary_food) | Rig: handheld_showcase
// Contour glass soda bottle with opaque glossy soda, fizz bubbles, retro decals, crimped cap, & optional coaster/straw.

export const meta = {
    id: 'soda_bottle',
    name: 'Fizzy Soda Bottle',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink'],
    sceneTags: ['soda', 'bottle', 'drink', 'beverage', 'food', 'pickup', 'retro', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'cola', options: ['cola', 'orange', 'lime', 'berry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.40, max: 0.90, step: 0.05 },
        bodyHeight: { type: 'number', group: 'proportion', default: 0.44, min: 0.34, max: 0.56, step: 0.02 },
        hasStrawAndCoaster: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Cola Diner',
            values: { flavor: 'cola', accentColor: '', fillRatio: 0.78, bodyHeight: 0.44, hasStrawAndCoaster: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Lime Bottle',
            values: { flavor: 'lime', accentColor: '', fillRatio: 0.45, bodyHeight: 0.36, hasStrawAndCoaster: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Jumbo Orange Fizz',
            values: { flavor: 'orange', accentColor: '', fillRatio: 0.88, bodyHeight: 0.54, hasStrawAndCoaster: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Neon Berry Night Pop',
            values: { flavor: 'berry', accentColor: '#00E5FF', fillRatio: 0.72, bodyHeight: 0.46, hasStrawAndCoaster: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sealed Vintage Cola',
            values: { flavor: 'cola', accentColor: '#FF3B6B', fillRatio: 0.65, bodyHeight: 0.48, hasStrawAndCoaster: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['diner_burger_platter', 'retro_milkshake_glass', 'crinkle_fries_basket', 'vintage_soda_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeCogPoints,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['cola', 'orange', 'lime', 'berry'], 'cola');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.78);
    const bodyHeight = clamp(options.bodyHeight, 0.34, 0.56, 0.44);
    const hasStrawAndCoaster = options.hasStrawAndCoaster !== undefined ? Boolean(options.hasStrawAndCoaster) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, fillRatio, bodyHeight, hasStrawAndCoaster, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        cola: {
            liquid: '#4B1E12',
            label: '#C93B4B',
            cap: '#C93B4B',
            foam: '#F6E3C5',
            glass: '#D9F4EC',
            glow: '#FF9E2C',
            strawStripe: '#C93B4B',
            title: 'FIZZY COLA'
        },
        orange: {
            liquid: '#E86A17',
            label: '#F28C28',
            cap: '#E86A17',
            foam: '#FFF0D4',
            glass: '#E6F7F2',
            glow: '#FFB732',
            strawStripe: '#E86A17',
            title: 'ORANGE POP'
        },
        lime: {
            liquid: '#36A849',
            label: '#2E8B57',
            cap: '#36A849',
            foam: '#EEFFE4',
            glass: '#D6F6E6',
            glow: '#5CFF7A',
            strawStripe: '#2E8B57',
            title: 'ZESTY LIME'
        },
        berry: {
            liquid: '#6B2CC9',
            label: '#8A3FFC',
            cap: '#6B2CC9',
            foam: '#F5E6FF',
            glass: '#DCEEFB',
            glow: '#00E5FF',
            strawStripe: '#8A3FFC',
            title: 'BERRY FIZZ'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.cola;
    const accentHex = resolveHex(accentColor, pal.glow);

    const coasterH = hasStrawAndCoaster ? 0.022 * S : 0;
    const L = strictLayout({
        S,
        bodyH: bodyHeight * S,
        rBase: 0.082 * S,
        rWaist: 0.068 * S,
        rShoulder: 0.084 * S,
        rNeck: 0.032 * S,
        rLip: 0.040 * S,
        coasterH,
        rCoaster: 0.148 * S,
        bottleBaseY: hasStrawAndCoaster ? coasterH - 0.002 * S : 0,
        rCapOuter: 0.044 * S,
        rCapInner: 0.038 * S,
        rStraw: 0.011 * S,
        fillRatio,
        hasStrawAndCoaster,
        nightMode
    });

    const evalOuterR = (yLocal) => {
        const u = Math.max(0, Math.min(1, yLocal / L.bodyH));
        if (u < 0.06) {
            const t = u / 0.06;
            return L.rBase * (0.86 + 0.14 * Math.sin(t * Math.PI * 0.5));
        }
        if (u < 0.38) {
            const t = (u - 0.06) / 0.32;
            const s = 0.5 - 0.5 * Math.cos(t * Math.PI);
            return L.rBase + (L.rWaist - L.rBase) * s;
        }
        if (u < 0.62) {
            const t = (u - 0.38) / 0.24;
            const s = 0.5 - 0.5 * Math.cos(t * Math.PI);
            return L.rWaist + (L.rShoulder - L.rWaist) * s;
        }
        if (u < 0.88) {
            const t = (u - 0.62) / 0.26;
            const s = 0.5 - 0.5 * Math.cos(t * Math.PI);
            return L.rShoulder + (L.rNeck - L.rShoulder) * s;
        }
        if (u < 0.95) return L.rNeck;
        return L.rLip;
    };

    const matGlass = makeMat('mat_soda_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.09,
        metalness: 0.10,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });
    const matLiquid = makeMat('mat_soda_liquid', 'primary_surface', {
        color: pal.liquid,
        roughness: 0.14,
        metalness: 0.08,
        aoMode: 'warm'
    });
    const matFoam = makeMat('mat_soda_foam', 'organic_skin', {
        color: pal.foam,
        roughness: 0.58,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matFizzGlow = makeMat('mat_soda_fizz_glow', 'emissive_core', {
        color: accentHex,
        roughness: 0.16,
        metalness: 0.04,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: accentHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: accentHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });
    const matCapMetal = makeMat('mat_soda_cap', 'metal_hardware', {
        color: pal.cap,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matFoilSilver = makeMat('mat_soda_foil', 'metal_hardware', {
        color: '#C8D2DC',
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });
    const matLabelPaper = makeMat('mat_soda_label_paper', 'cloth_accent', {
        color: pal.label,
        roughness: 0.80,
        metalness: 0.0,
        microKind: 'cloth',
        aoMode: 'warm'
    });
    const matCoasterCork = makeMat('mat_coaster_cork', 'wood_natural', {
        color: '#9C6B3F',
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cork',
        aoMode: 'warm'
    });
    const matCoasterRim = makeMat('mat_coaster_rim', 'wood_natural', {
        color: '#6E4726',
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matStrawBase = makeMat('mat_straw_base', 'secondary_trim', {
        color: '#FFF6E5',
        roughness: 0.42,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matStrawStripe = makeMat('mat_straw_stripe', 'secondary_trim', {
        color: pal.strawStripe,
        roughness: 0.38,
        metalness: 0.04
    });

    const matFrontDecal = makeCanvasDecal('mat_soda_front_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(14, 16, w - 28, h - 32, 26);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = pal.label;
        ctx.stroke();

        ctx.fillStyle = pal.label;
        ctx.fillRect(24, h * 0.62, w - 48, 22);

        ctx.fillStyle = '#2A1D18';
        ctx.font = '900 68px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.title, w * 0.5, h * 0.42, w - 72);

        ctx.fillStyle = '#FFF6E5';
        ctx.font = '700 22px sans-serif';
        ctx.fillText('SPARKLING CRAFT · EST. 1958', w * 0.5, h * 0.62 + 11, w - 80);

        ctx.fillStyle = accentHex;
        for (const [bx, by, br] of [[78, 56, 10], [434, 56, 10], [412, 82, 6], [96, 82, 6]]) {
            ctx.beginPath();
            ctx.arc(bx, by, br, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.02, transparent: true });

    const matBackDecal = makeCanvasDecal('mat_soda_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(24, 24, w - 48, h - 48, 20);
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#3A414A';
        ctx.stroke();

        ctx.fillStyle = '#2A1D18';
        ctx.font = '800 32px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ICE COLD FIZZ', w * 0.5, 76, w - 80);

        ctx.fillStyle = '#3A414A';
        ctx.fillRect(58, 96, w - 116, 6);
        ctx.font = '600 22px sans-serif';
        ctx.fillText('100% SPARKLE · 355 ML', w * 0.5, 134, w - 88);
        ctx.fillText('SERVE CHILLED', w * 0.5, 170, w - 88);

        for (let i = 0; i < 16; i++) {
            const bw = (i % 3 === 0) ? 8 : 4;
            ctx.fillRect(140 + i * 15, 188, bw, 30);
        }
    }, { width: 512, height: 256, roughness: 0.74, metalness: 0.02, transparent: true });

    const matCapDecal = makeCanvasDecal('mat_soda_cap_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.cap;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = '900 72px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('POP!', w * 0.5, h * 0.52, w * 0.68);
    }, { width: 256, height: 256, roughness: 0.28, metalness: 0.35, clipCircle: true, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.cola;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_soda_liquid) matByName.mat_soda_liquid.color.set(p.liquid);
        if (matByName.mat_soda_foam) matByName.mat_soda_foam.color.set(p.foam);
        if (matByName.mat_soda_glass) matByName.mat_soda_glass.color.set(p.glass);
        if (matByName.mat_soda_cap) matByName.mat_soda_cap.color.set(p.cap);
        if (matByName.mat_soda_label_paper) matByName.mat_soda_label_paper.color.set(p.label);
        if (matByName.mat_straw_stripe) matByName.mat_straw_stripe.color.set(p.strawStripe);
        if (matByName.mat_soda_fizz_glow) {
            matByName.mat_soda_fizz_glow.color.set(g);
            setDayEmissive(matByName.mat_soda_fizz_glow, g, 0.22);
            setNightEmissive(matByName.mat_soda_fizz_glow, g, 1.35);
        }
    });

    // ---- 1. Optional Vintage Cork & Walnut Coaster ----
    if (L.hasStrawAndCoaster) {
        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rCoaster * 0.96, 0], [L.rCoaster, 0.005 * S],
            [L.rCoaster, L.coasterH - 0.004 * S], [L.rCoaster * 0.95, L.coasterH],
            [L.rCoaster * 0.85, L.coasterH], [L.rCoaster * 0.85, L.coasterH - 0.005 * S], [0, L.coasterH - 0.005 * S]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('soda_coaster_rim', rimGeo, matCoasterRim)));
        rimGeo.dispose();

        const corkGeo = makeLatheProfile([
            [0, L.coasterH - 0.006 * S], [L.rCoaster * 0.86, L.coasterH - 0.006 * S],
            [L.rCoaster * 0.85, L.coasterH + 0.001 * S], [0, L.coasterH + 0.001 * S]
        ], 20);
        animGroup.add(markNamedPart(makeMesh('soda_coaster_cork', corkGeo, matCoasterCork)));
        corkGeo.dispose();
    }

    // ---- 2. Outer Contour Glass Bottle ----
    const glassPts = [[0, L.bottleBaseY + 0.005 * S], [L.rBase * 0.56, L.bottleBaseY]];
    const glassSteps = 22;
    for (let i = 0; i <= glassSteps; i++) {
        const yLoc = (i / glassSteps) * L.bodyH;
        glassPts.push([evalOuterR(yLoc), L.bottleBaseY + yLoc]);
    }
    glassPts.push([L.rLip * 0.72, L.bottleBaseY + L.bodyH + 0.003 * S]);
    glassPts.push([L.rNeck * 0.72, L.bottleBaseY + L.bodyH - 0.014 * S]);
    glassPts.push([0, L.bottleBaseY + L.bodyH - 0.014 * S]);

    const glassGeo = makeLatheProfile(glassPts, 24);
    const glassMesh = markNamedPart(makeMesh('soda_outer_glass', glassGeo, matGlass, false));
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // Heavy glass base heel ring (subtle thicker bottom accent)
    const heelGeo = makeLatheProfile([
        [0, L.bottleBaseY], [L.rBase * 0.78, L.bottleBaseY],
        [L.rBase * 0.84, L.bottleBaseY + 0.014 * S], [0, L.bottleBaseY + 0.014 * S]
    ], 20);
    animGroup.add(makeMesh('soda_glass_heel', heelGeo, matGlass, false));
    heelGeo.dispose();

    // ---- 3. Opaque Glossy Inner Soda Liquid + Foam Meniscus + Fizz Bubbles ----
    const liqBotLoc = 0.018 * S;
    const liqMaxLoc = L.bodyH * 0.84;
    const liqTopLoc = liqBotLoc + (liqMaxLoc - liqBotLoc) * L.fillRatio;
    const liqPts = [[0, L.bottleBaseY + liqBotLoc]];
    const liqSteps = 14;
    for (let i = 0; i <= liqSteps; i++) {
        const yLoc = liqBotLoc + (i / liqSteps) * (liqTopLoc - liqBotLoc);
        liqPts.push([evalOuterR(yLoc) * 0.86, L.bottleBaseY + yLoc]);
    }
    liqPts.push([0, L.bottleBaseY + liqTopLoc]);

    const liqGeo = makeLatheProfile(liqPts, 20);
    animGroup.add(markNamedPart(makeMesh('soda_inner_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    const rMeniscus = evalOuterR(liqTopLoc) * 0.84;
    const foamGeo = makeLatheProfile([
        [0, L.bottleBaseY + liqTopLoc - 0.002 * S],
        [rMeniscus, L.bottleBaseY + liqTopLoc - 0.002 * S],
        [rMeniscus * 0.98, L.bottleBaseY + liqTopLoc + 0.012 * S],
        [rMeniscus * 0.72, L.bottleBaseY + liqTopLoc + 0.016 * S],
        [0, L.bottleBaseY + liqTopLoc + 0.010 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('soda_foam_meniscus', foamGeo, matFoam, false)));
    foamGeo.dispose();

    const rBubBase = 0.009 * S;
    const bubbleGeo = new THREE.SphereGeometry(rBubBase, 8, 6);
    const bubbleSpecs = [
        [1, 0.25, 0.34, 0.30, 1.05],
        [2, -0.32, 0.50, -0.22, 0.88],
        [3, 0.16, 0.68, -0.30, 0.75],
        [4, -0.20, 0.24, 0.28, 0.92],
        [5, 0.34, 0.82, 0.12, 0.70],
        [6, -0.10, 0.90, -0.18, 0.82]
    ];
    for (const [bi, fx, fy, fz, bs] of bubbleSpecs) {
        const yLoc = liqBotLoc + (liqTopLoc - liqBotLoc - 0.012 * S) * fy;
        const rMax = Math.max(0.012 * S, evalOuterR(yLoc) * 0.65);
        const bub = makeMesh(`soda_fizz_bubble_${bi}`, bubbleGeo, matFizzGlow, false);
        bub.position.set(fx * rMax, L.bottleBaseY + yLoc, fz * rMax);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubbleGeo.dispose();

    // ---- 4. Sculpted Vintage Contour Glass Flutes (8 Ribs) ----
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const c = Math.cos(ang), s = Math.sin(ang);
        const ribPts = [];
        for (let k = 0; k <= 6; k++) {
            const yLoc = L.bodyH * (0.08 + (k / 6) * 0.22);
            const r = evalOuterR(yLoc) - 0.001 * S;
            ribPts.push([c * r, L.bottleBaseY + yLoc, s * r]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.003 * S, 0.0055 * S, 0.003 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`soda_contour_flute_${i + 1}`, ribGeo, matGlass, false));
        ribGeo.dispose();
    }

    // ---- 5. Waist Paper Label Wrap + Front & Back Retro Decals ----
    const lblY0 = L.bodyH * 0.32;
    const lblY1 = L.bodyH * 0.58;
    const lblPts = [];
    for (let i = 0; i <= 8; i++) {
        const yLoc = lblY0 + (i / 8) * (lblY1 - lblY0);
        const edgeInset = (i === 0 || i === 8) ? 0.0005 * S : 0.0032 * S;
        lblPts.push([evalOuterR(yLoc) + edgeInset, L.bottleBaseY + yLoc]);
    }
    const labelGeo = makeLatheProfile(lblPts, 24);
    const labelMesh = markNamedPart(makeMesh('soda_label_wrap', labelGeo, matLabelPaper));
    animGroup.add(labelMesh);
    labelGeo.dispose();

    // Subtle glowing accent trim ring at label top & bottom edges (<= 10% emissive area)
    for (const [tag, yEdge] of [['top', lblY1 - 0.004 * S], ['bot', lblY0 + 0.004 * S]]) {
        const rEdge = evalOuterR(yEdge) + 0.0042 * S;
        const bandGeo = makeLatheProfile([
            [rEdge - 0.002 * S, L.bottleBaseY + yEdge - 0.003 * S],
            [rEdge, L.bottleBaseY + yEdge - 0.002 * S],
            [rEdge, L.bottleBaseY + yEdge + 0.002 * S],
            [rEdge - 0.002 * S, L.bottleBaseY + yEdge + 0.003 * S]
        ], 24);
        animGroup.add(makeMesh(`soda_label_accent_${tag}`, bandGeo, matFizzGlow, false));
        bandGeo.dispose();
    }

    const labelH = (lblY1 - lblY0) * 0.78;
    const labelW = L.rWaist * 1.95;
    mountSurfaceDecal('soda_label_front_decal', labelMesh, matFrontDecal, [labelW, labelH], {
        face: '+z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });
    mountSurfaceDecal('soda_label_back_decal', labelMesh, matBackDecal, [labelW * 0.90, labelH * 0.90], {
        face: '-z',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: animGroup
    });

    // ---- 6. Metallic Neck Foil Collar & Chilled Condensation Droplets ----
    const foilY0 = L.bodyH * 0.80;
    const foilY1 = L.bodyH * 0.91;
    const foilPts = [];
    for (let i = 0; i <= 5; i++) {
        const yLoc = foilY0 + (i / 5) * (foilY1 - foilY0);
        foilPts.push([evalOuterR(yLoc) + 0.0025 * S, L.bottleBaseY + yLoc]);
    }
    const foilGeo = bakeConvexEdgeHighlight(makeLatheProfile(foilPts, 20));
    animGroup.add(markNamedPart(makeMesh('soda_neck_foil', foilGeo, matFoilSilver)));
    foilGeo.dispose();

    const rDrop = 0.0055 * S;
    const dropGeo = new THREE.SphereGeometry(rDrop, 7, 5);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + (rand() - 0.5) * 0.25;
        const yLoc = L.bodyH * (0.61 + (i % 3) * 0.055 + rand() * 0.02);
        const r = evalOuterR(yLoc) + rDrop * 0.42;
        const drop = makeMesh(`soda_condensation_drop_${i + 1}`, dropGeo, matGlass, false);
        drop.position.set(Math.cos(ang) * r, L.bottleBaseY + yLoc, Math.sin(ang) * r);
        drop.scale.set(0.85, 1.35, 0.85);
        animGroup.add(drop);
    }
    dropGeo.dispose();

    // ---- 7. Crimped Crown Cap (On Bottle Lip if Sealed, or Popped on Coaster if Open) ----
    const capGroup = new THREE.Group();
    capGroup.name = 'soda_crown_cap_group';

    const skirtPts = makeCogPoints(18, L.rCapOuter, L.rCapInner, 0.50);
    const skirtGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(skirtPts, 0.015 * S, 0.0018 * S, { axis: 'y', bevelSegments: 2 }));
    const skirtMesh = makeMesh('soda_cap_skirt', skirtGeo, matCapMetal);
    capGroup.add(skirtMesh);
    skirtGeo.dispose();

    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.006 * S], [L.rCapInner * 0.98, 0.006 * S],
        [L.rCapInner * 0.95, 0.018 * S], [L.rCapInner * 0.84, 0.022 * S], [0, 0.022 * S]
    ], 18));
    const domeMesh = markNamedPart(makeMesh('soda_cap_dome', domeGeo, matCapMetal));
    capGroup.add(domeMesh);
    domeGeo.dispose();

    const capDecalDia = L.rCapInner * 1.48;
    mountSurfaceDecal('soda_cap_top_decal', domeMesh, matCapDecal, [capDecalDia, capDecalDia], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0035,
        parent: capGroup
    });

    if (L.hasStrawAndCoaster) {
        // Popped crown cap resting jauntily on the coaster beside the bottle
        capGroup.position.set(L.rBase + L.rCapOuter * 0.62, L.coasterH - 0.001 * S, L.rBase * 0.48);
        capGroup.rotation.set(0.08, 0.55, -0.06);
        animGroup.add(capGroup);

        // ---- 8. Classic Bent Striped Diner Straw ----
        const strawTopY = L.bottleBaseY + L.bodyH + 0.095 * S;
        const strawPts = [
            [-0.012 * S, L.bottleBaseY + L.bodyH * 0.24, -0.006 * S],
            [-0.004 * S, L.bottleBaseY + L.bodyH * 0.68, -0.002 * S],
            [0.004 * S, L.bottleBaseY + L.bodyH + 0.045 * S, 0.004 * S],
            [0.014 * S, strawTopY, 0.012 * S],
            [0.068 * S, strawTopY + 0.028 * S, 0.036 * S]
        ];
        const strawGeo = makeTaperedTube(strawPts, L.rStraw, 18, 10, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('soda_diner_straw', strawGeo, matStrawBase)));
        strawGeo.dispose();

        // Striped accent collars along the visible upper straw
        const stripeGeo = new THREE.CylinderGeometry(L.rStraw * 1.07, L.rStraw * 1.07, 0.014 * S, 10);
        const stripeConfigs = [
            [1, [0.006 * S, L.bottleBaseY + L.bodyH + 0.028 * S, 0.005 * S], [0.08, 0, -0.10]],
            [2, [0.010 * S, L.bottleBaseY + L.bodyH + 0.062 * S, 0.009 * S], [0.10, 0, -0.14]],
            [3, [0.032 * S, strawTopY + 0.010 * S, 0.020 * S], [0.35, -0.35, -1.08]],
            [4, [0.054 * S, strawTopY + 0.021 * S, 0.030 * S], [0.35, -0.35, -1.08]]
        ];
        for (const [si, pos, rot] of stripeConfigs) {
            const band = makeMesh(`soda_straw_stripe_${si}`, stripeGeo, matStrawStripe);
            band.position.set(pos[0], pos[1], pos[2]);
            band.rotation.set(rot[0], rot[1], rot[2]);
            animGroup.add(band);
        }
        stripeGeo.dispose();
    } else {
        // Sealed crown cap crimped onto the rolled glass lip
        capGroup.position.set(0, L.bottleBaseY + L.bodyH - 0.006 * S, 0);
        animGroup.add(capGroup);
    }

    // ---- 9. Standard Pickup Socket & Analytical Physics Colliders ----
    addSocket('pickup_center', animGroup, [0, L.bottleBaseY + L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_soda_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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