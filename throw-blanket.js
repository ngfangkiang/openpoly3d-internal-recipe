// Asset: throw_blanket | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy multi-fold chunky-knit throw blanket with cascading waterfall drape, spun yarn tassels, woven plaid decal, optional saddle-leather cinch straps, and localized warm fairy-light pearls.

export const meta = {
    id: 'throw_blanket',
    name: 'Cozy Woven Throw Blanket',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['cozy_textile', 'surface_placement', 'decor_prop'],
    sceneTags: ['blanket', 'throw', 'textile', 'cozy', 'interior', 'living_room', 'bedroom', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'cream_oatmeal', options: ['cream_oatmeal', 'terracotta_plaid', 'nordic_sage', 'midnight_indigo'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        widthSpan: { type: 'number', group: 'proportion', default: 0.68, min: 0.52, max: 0.88, step: 0.04 },
        foldLayers: { type: 'integer', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasLeatherStrap: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Oatmeal Knit Throw', values: { colorway: 'cream_oatmeal', accentColor: '', widthSpan: 0.68, foldLayers: 3, hasLeatherStrap: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sage Fold', values: { colorway: 'nordic_sage', accentColor: '', widthSpan: 0.52, foldLayers: 2, hasLeatherStrap: false, nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Plush Terracotta Stack', values: { colorway: 'terracotta_plaid', accentColor: '', widthSpan: 0.88, foldLayers: 4, hasLeatherStrap: true, nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Fireside Indigo Glow', values: { colorway: 'midnight_indigo', accentColor: '#FF9E2C', widthSpan: 0.68, foldLayers: 3, hasLeatherStrap: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Unstrapped Plaid Throw', values: { colorway: 'terracotta_plaid', accentColor: '#D4A24C', widthSpan: 0.76, foldLayers: 3, hasLeatherStrap: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['tufted_accent_pillow', 'woven_blanket_basket', 'nordic_lounge_armchair', 'cozy_bedside_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeRoundedBox, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['cream_oatmeal', 'terracotta_plaid', 'nordic_sage', 'midnight_indigo'], 'cream_oatmeal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const widthSpan = clamp(options.widthSpan, 0.52, 0.88, 0.68);
    const foldLayers = clampInt(options.foldLayers, 2, 4, 3);
    const hasLeatherStrap = options.hasLeatherStrap !== undefined ? Boolean(options.hasLeatherStrap) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, widthSpan, foldLayers, hasLeatherStrap, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        cream_oatmeal: { main: '#EDE3D2', stripe: '#C57B57', tassel: '#F6EFE2', leather: '#7A4B2A', brass: '#D4A24C', glow: '#FF9E2C' },
        terracotta_plaid: { main: '#C4644A', stripe: '#F0DEC4', tassel: '#E8D5BA', leather: '#5C3822', brass: '#D8A852', glow: '#FFB347' },
        nordic_sage: { main: '#7B947E', stripe: '#EFE7D6', tassel: '#E4DEC9', leather: '#845938', brass: '#C9A45A', glow: '#FFE08A' },
        midnight_indigo: { main: '#334663', stripe: '#D6A468', tassel: '#D8CFC0', leather: '#4C2E1B', brass: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.cream_oatmeal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const layerH = 0.088 * S;
    const layerPitch = layerH - 0.009 * S;
    const totalH = (foldLayers - 1) * layerPitch + layerH;

    const L = strictLayout({
        S,
        blanketW: widthSpan * S,
        blanketD: 0.46 * S,
        layerH,
        layerPitch,
        totalH,
        foldLayers,
        hasLeatherStrap,
        drapeW: widthSpan * 0.62 * S,
        drapeH: Math.max(0.14 * S, totalH * 0.78),
        drapeThick: 0.024 * S,
        rCrease: layerH * 0.52,
        rTassel: 0.0085 * S,
        rPearl: 0.011 * S,
        rRivet: 0.0065 * S,
        rDring: 0.018 * S,
        rHandle: 0.011 * S,
        strapOffsetX: widthSpan * 0.27 * S
    });

    const matMain = makeMat('mat_blanket_main', 'cloth_accent', {
        color: pal.main,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold',
        normalScale: 0.9,
        aoMode: 'warm'
    });
    const matStripe = makeMat('mat_blanket_stripe', 'secondary_trim', {
        color: pal.stripe,
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cloth',
        normalScale: 0.75,
        aoMode: 'warm'
    });
    const matTassel = makeMat('mat_blanket_tassel', 'cloth_accent', {
        color: pal.tassel,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth',
        normalScale: 0.65,
        aoMode: 'warm'
    });
    const matLeather = makeMat('mat_blanket_leather', 'primary_surface', {
        color: pal.leather,
        roughness: 0.68,
        metalness: 0.03,
        microKind: 'leather',
        normalScale: 0.7,
        aoMode: 'warm'
    });
    const matBrass = makeMat('mat_blanket_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_blanket_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.06,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matWeaveDecal = makeCanvasDecal('mat_blanket_weave_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
        ctx.lineWidth = 6;
        for (let y = 24; y < h; y += 36) {
            ctx.beginPath();
            for (let x = 16; x < w - 16; x += 32) {
                ctx.moveTo(x, y);
                ctx.lineTo(x + 16, y - 10);
                ctx.lineTo(x + 32, y);
            }
            ctx.stroke();
        }
        ctx.strokeStyle = 'rgba(42, 28, 18, 0.20)';
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.lineWidth = 4;
        ctx.setLineDash([14, 10]);
        ctx.strokeRect(38, 38, w - 76, h - 76);
        ctx.setLineDash([]);
    }, {
        width: 512,
        height: 512,
        roughness: 0.88,
        metalness: 0.0,
        transparent: true,
        alphaTest: 0.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.cream_oatmeal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_blanket_main) matByName.mat_blanket_main.color.set(p.main);
        if (matByName.mat_blanket_stripe) matByName.mat_blanket_stripe.color.set(p.stripe);
        if (matByName.mat_blanket_tassel) matByName.mat_blanket_tassel.color.set(p.tassel);
        if (matByName.mat_blanket_leather) matByName.mat_blanket_leather.color.set(p.leather);
        if (matByName.mat_blanket_brass) matByName.mat_blanket_brass.color.set(p.brass);
        if (matByName.mat_blanket_glow) {
            matByName.mat_blanket_glow.color.set(g);
            setDayEmissive(matByName.mat_blanket_glow, g, 0.18);
            setNightEmissive(matByName.mat_blanket_glow, g, 1.45);
        }
    });

    const layerMeshes = [];
    const layerDims = [];
    const smoothVal = roleProfile.smoothness || 2.25;

    for (let i = 0; i < L.foldLayers; i++) {
        const shrinkStep = i * 0.014 * S;
        const w = L.blanketW - shrinkStep;
        const d = L.blanketD - shrinkStep * 0.85;
        const yCenter = i * L.layerPitch + L.layerH * 0.5;
        const microYaw = (i === 0 ? 0 : (rand() - 0.5) * 0.055);
        const microX = (i === 0 ? 0 : (rand() - 0.5) * 0.012 * S);

        const slabGeo = makeRoundedBox(w, L.layerH, d, L.layerH * 0.42, lodSeg(3, 2), smoothVal, 0.985);
        const slab = markNamedPart(makeMesh(`blanket_fold_${i}`, slabGeo, matMain));
        slab.position.set(microX, yCenter, 0);
        slab.rotation.y = microYaw;
        animGroup.add(slab);
        layerMeshes.push(slab);
        layerDims.push({ w, d, yCenter, microX, microYaw });

        const stripeOffsetZ = (i % 2 === 0 ? 1 : -1) * (d * 0.30);
        const stripeGeo = makeRoundedBox(w + 0.010 * S, L.layerH * 0.34, 0.042 * S, 0.012 * S, lodSeg(2, 1), 2.35);
        const stripe = makeMesh(`blanket_stripe_${i}`, stripeGeo, matStripe);
        stripe.position.set(microX, yCenter + L.layerH * 0.14, stripeOffsetZ);
        stripe.rotation.y = microYaw;
        animGroup.add(stripe);
    }

    for (let i = 0; i < L.foldLayers - 1; i++) {
        const bot = layerDims[i];
        const top = layerDims[i + 1];
        const sideSgn = (i % 2 === 0) ? 1 : -1;
        const creaseX = sideSgn * (Math.min(bot.w, top.w) * 0.5 - 0.012 * S);
        const creaseY = (bot.yCenter + top.yCenter) * 0.5;
        const halfLenZ = Math.min(bot.d, top.d) * 0.44;
        const pts = [
            [creaseX, creaseY, -halfLenZ],
            [creaseX + sideSgn * 0.016 * S, creaseY, 0],
            [creaseX, creaseY, halfLenZ]
        ];
        const creaseGeo = makeTaperedTube(pts, [L.rCrease * 0.92, L.rCrease, L.rCrease * 0.92], lodSeg(10, 6), lodSeg(10, 6), {
            profile: 'round',
            capEnds: true
        });
        const crease = markNamedPart(makeMesh(`blanket_crease_${i}`, creaseGeo, matMain));
        animGroup.add(crease);
    }

    const topLayer = layerMeshes[layerMeshes.length - 1];
    const topDim = layerDims[layerDims.length - 1];
    const topSurfaceY = topDim.yCenter + L.layerH * 0.5;

    mountSurfaceDecal('blanket_weave_decal', topLayer, matWeaveDecal, [topDim.w * 0.78, topDim.d * 0.72], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto'
    });

    const drapeX = -topDim.w * 0.12;
    const drapeTopY = topSurfaceY - 0.010 * S;
    const drapeZ = topDim.d * 0.5 + 0.014 * S;
    const drapeGeo = makeSubdividedSheet(L.drapeW, L.drapeH, L.drapeThick, {
        segX: lodSeg(14, 8),
        segY: lodSeg(10, 6),
        topWidthRatio: 0.96,
        bottomWidthRatio: 1.06,
        curveZ: 0.032 * S,
        slopeZ: 0.022 * S,
        wrapCurvX: 0.65,
        pleatAmp: 0.012 * S,
        pleatCount: 3,
        centered: false
    });
    const drapeMesh = markNamedPart(makeMesh('blanket_top_drape', drapeGeo, matMain));
    drapeMesh.position.set(drapeX, drapeTopY, drapeZ);
    drapeMesh.rotation.set(0.06, 0.03, 0);
    animGroup.add(drapeMesh);

    const drapeTrimGeo = makeTaperedTube([
        [drapeX - L.drapeW * 0.50, drapeTopY - L.drapeH * 0.80, drapeZ + 0.030 * S],
        [drapeX, drapeTopY - L.drapeH * 0.82, drapeZ + 0.044 * S],
        [drapeX + L.drapeW * 0.50, drapeTopY - L.drapeH * 0.80, drapeZ + 0.030 * S]
    ], L.drapeThick * 0.62, lodSeg(10, 6), 8, { profile: 'strap', aspect: 0.45, capEnds: true });
    const drapeTrim = makeMesh('blanket_drape_trim', drapeTrimGeo, matStripe);
    animGroup.add(drapeTrim);

    const frontTasselCount = 7;
    const tasselBottomY = Math.max(0.012 * S, drapeTopY - L.drapeH - 0.036 * S);
    for (let t = 0; t < frontTasselCount; t++) {
        const u = frontTasselCount > 1 ? (t / (frontTasselCount - 1) - 0.5) : 0;
        const tx = drapeX + u * L.drapeW * 0.94;
        const tz = drapeZ + 0.028 * S + (1 - Math.abs(u) * 1.4) * 0.018 * S;
        const tyTop = drapeTopY - L.drapeH + 0.012 * S;
        const swayX = (rand() - 0.5) * 0.014 * S;
        const tGeo = makeTaperedTube([
            [tx, tyTop, tz],
            [tx + swayX * 0.5, (tyTop + tasselBottomY) * 0.5, tz + 0.008 * S],
            [tx + swayX, tasselBottomY, tz + 0.014 * S]
        ], [L.rTassel * 0.65, L.rTassel, L.rTassel * 1.25], 6, 6, { capEnds: true });
        const tassel = makeMesh(`blanket_tassel_f_${t}`, tGeo, matTassel);
        animGroup.add(tassel);
    }

    const rearTasselCount = 5;
    const botDim = layerDims[0];
    for (let t = 0; t < rearTasselCount; t++) {
        const u = rearTasselCount > 1 ? (t / (rearTasselCount - 1) - 0.5) : 0;
        const tx = u * botDim.w * 0.78;
        const tz = -botDim.d * 0.5 + 0.008 * S;
        const ty = botDim.yCenter - 0.006 * S;
        const swayX = (rand() - 0.5) * 0.014 * S;
        const rtGeo = makeTaperedTube([
            [tx, ty, tz],
            [tx + swayX, ty - 0.016 * S, tz - 0.028 * S],
            [tx + swayX * 1.4, Math.max(0.012 * S, ty - 0.028 * S), tz - 0.052 * S]
        ], [L.rTassel * 0.65, L.rTassel, L.rTassel * 1.15], 6, 6, { capEnds: true });
        const rt = makeMesh(`blanket_tassel_b_${t}`, rtGeo, matTassel);
        animGroup.add(rt);
    }

    const labelX = topDim.w * 0.34;
    const labelZ = topDim.d * 0.32;
    const labelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.012 * S, 0.044 * S, 0.005 * S, 2, 2.5));
    const labelMesh = markNamedPart(makeMesh('blanket_corner_label', labelGeo, matLeather));
    labelMesh.position.set(labelX, topSurfaceY + 0.002 * S, labelZ);
    labelMesh.rotation.y = -0.18;
    animGroup.add(labelMesh);

    const studGeo = new THREE.SphereGeometry(L.rRivet * 0.9, 8, 6);
    const labelStud = makeMesh('blanket_label_stud', studGeo, matBrass);
    labelStud.position.set(labelX + 0.022 * S, topSurfaceY + 0.009 * S, labelZ + 0.004 * S);
    animGroup.add(labelStud);

    const wirePts = [
        [topDim.w * 0.14, topSurfaceY + 0.004 * S, -topDim.d * 0.32],
        [topDim.w * 0.28, topSurfaceY + 0.009 * S, -topDim.d * 0.14],
        [topDim.w * 0.36, topSurfaceY + 0.007 * S, 0.04 * S],
        [topDim.w * 0.26, topSurfaceY + 0.005 * S, topDim.d * 0.18]
    ];
    const wireGeo = makeTaperedTube(wirePts, 0.0032 * S, lodSeg(12, 8), 6, { capEnds: true });
    const glowWire = markNamedPart(makeMesh('blanket_glow_wire', wireGeo, matBrass));
    animGroup.add(glowWire);

    const pearlGeo = makeSmoothBlob(L.rPearl, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 0.85, seed: 17 });
    for (let pIdx = 0; pIdx < wirePts.length; pIdx++) {
        const pt = wirePts[pIdx];
        const pearl = makeMesh(`blanket_glow_pearl_${pIdx}`, pearlGeo, matGlow, false);
        pearl.position.set(pt[0], pt[1] + L.rPearl * 0.65, pt[2]);
        animGroup.add(pearl);
    }
    pearlGeo.dispose();

    if (L.hasLeatherStrap) {
        const strapHalfD = L.blanketD * 0.5 + 0.015 * S;
        const strapTopY = L.totalH + 0.012 * S;
        const strapBotY = 0.010 * S;
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.068 * S, 0.006 * S, 2, 2.5));
        const tongueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.010 * S, 0.044 * S, 0.003 * S, 1, 2.6));
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const sx = sgn * L.strapOffsetX;
            const loopPts = [
                [sx, strapBotY, -strapHalfD + 0.02 * S],
                [sx, strapBotY, strapHalfD - 0.02 * S],
                [sx, strapBotY + 0.02 * S, strapHalfD],
                [sx, strapTopY - 0.02 * S, strapHalfD],
                [sx, strapTopY, strapHalfD - 0.02 * S],
                [sx, strapTopY, -strapHalfD + 0.02 * S],
                [sx, strapTopY - 0.02 * S, -strapHalfD],
                [sx, strapBotY + 0.02 * S, -strapHalfD]
            ];
            const strapGeo = makeTaperedTube(loopPts, 0.022 * S, lodSeg(24, 14), 8, {
                closed: true,
                profile: 'strap',
                aspect: 0.34,
                normalHint: [1, 0, 0]
            });
            const strap = markNamedPart(makeMesh(`blanket_strap_${tag}`, strapGeo, matLeather));
            animGroup.add(strap);

            const buckle = markNamedPart(makeMesh(`blanket_buckle_${tag}`, buckleGeo, matBrass));
            buckle.position.set(sx, strapTopY + 0.006 * S, strapHalfD * 0.42);
            const tongue = makeMesh(`blanket_tongue_${tag}`, tongueGeo, matBrass);
            tongue.position.set(sx, strapTopY + 0.013 * S, strapHalfD * 0.42);
            animGroup.add(buckle, tongue);

            const rivF = makeMesh(`blanket_rivet_${tag}_f`, rivetGeo, matBrass);
            rivF.position.set(sx, strapTopY + 0.009 * S, strapHalfD * 0.72);
            const rivB = makeMesh(`blanket_rivet_${tag}_b`, rivetGeo, matBrass);
            rivB.position.set(sx, strapTopY + 0.009 * S, -strapHalfD * 0.56);
            animGroup.add(rivF, rivB);

            const dRingPts = [
                [sx - 0.008 * S, strapTopY + 0.004 * S, -0.018 * S],
                [sx - 0.008 * S, strapTopY + 0.022 * S, -0.018 * S],
                [sx - 0.008 * S, strapTopY + 0.022 * S, 0.018 * S],
                [sx - 0.008 * S, strapTopY + 0.004 * S, 0.018 * S]
            ];
            const dRingGeo = makeTaperedTube(dRingPts, 0.0055 * S, 10, 6, { closed: true });
            const dRing = makeMesh(`blanket_dring_${tag}`, dRingGeo, matBrass);
            animGroup.add(dRing);
        }

        const handlePts = [
            [-L.strapOffsetX + 0.005 * S, strapTopY + 0.018 * S, 0],
            [-L.strapOffsetX * 0.55, strapTopY + 0.072 * S, 0],
            [0, strapTopY + 0.088 * S, 0],
            [L.strapOffsetX * 0.55, strapTopY + 0.072 * S, 0],
            [L.strapOffsetX - 0.005 * S, strapTopY + 0.018 * S, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, L.rHandle, lodSeg(14, 10), 8, {
            profile: 'strap',
            aspect: 0.48,
            normalHint: [0, 1, 0],
            capEnds: true
        });
        const carryHandle = markNamedPart(makeMesh('blanket_carry_handle', handleGeo, matLeather));
        animGroup.add(carryHandle);

        buckleGeo.dispose();
        tongueGeo.dispose();
        rivetGeo.dispose();
    }
    studGeo.dispose();

    addSocket('top_stack', animGroup, [0, L.totalH + (L.hasLeatherStrap ? 0.018 * S : 0.004 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'pickup']
    });
    addAutoCollider(animGroup, { name: 'col_throw_blanket', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}