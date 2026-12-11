// Asset: artisan_chocolate_bar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi artisan chocolate bar with beveled pips, peeled metallic foil, kraft paper sleeve & toppings.

export const meta = {
    id: 'artisan_chocolate_bar',
    name: 'Artisan Chocolate Bar',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['chocolate', 'bar', 'dessert', 'candy', 'snack', 'food', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'milk', options: ['milk', 'dark', 'matcha', 'strawberry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rowCount: { type: 'number', group: 'proportion', default: 4, min: 3, max: 5, step: 1 },
        isUnwrapped: { type: 'boolean', group: 'structure', default: true },
        hasTopping: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Milk Hazelnut Bar', values: { flavor: 'milk', accentColor: '', rowCount: 4, isUnwrapped: true, hasTopping: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Dark Mini', values: { flavor: 'dark', accentColor: '', rowCount: 3, isUnwrapped: false, hasTopping: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Cacao Reserve', values: { flavor: 'milk', accentColor: '#D4A24C', rowCount: 5, isUnwrapped: true, hasTopping: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Midnight Cacao Glow', values: { flavor: 'dark', accentColor: '#FF9E2C', rowCount: 4, isUnwrapped: true, hasTopping: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Gift-Wrapped Matcha', values: { flavor: 'matcha', accentColor: '', rowCount: 4, isUnwrapped: false, hasTopping: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['glazed_berry_donut', 'artisan_croissant_plate', 'iced_matcha_latte', 'honey_waffle_stack'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['milk', 'dark', 'matcha', 'strawberry'], 'milk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rowCount = clampInt(options.rowCount, 3, 5, 4);
    const isUnwrapped = options.isUnwrapped !== undefined ? Boolean(options.isUnwrapped) : true;
    const hasTopping = options.hasTopping !== undefined ? Boolean(options.hasTopping) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, rowCount, isUnwrapped, hasTopping, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        milk: { choc: '#6E3B23', glaze: '#D98C3E', wrapper: '#C93B4B', foil: '#D9AC54', nut: '#C89B65', labelTitle: 'MILK CACAO 48%', sealGlow: '#FF9E2C' },
        dark: { choc: '#3B2218', glaze: '#A8622E', wrapper: '#2C3545', foil: '#E0B85A', nut: '#B88954', labelTitle: 'DARK CACAO 72%', sealGlow: '#FF9E2C' },
        matcha: { choc: '#6F9342', glaze: '#F4EBD3', wrapper: '#2E6F40', foil: '#D8B464', nut: '#D9C08C', labelTitle: 'UJI MATCHA BAR', sealGlow: '#A8FF60' },
        strawberry: { choc: '#E38BA3', glaze: '#FFF4F6', wrapper: '#A63358', foil: '#E6C27A', nut: '#E8B8A2', labelTitle: 'BERRY CREME BAR', sealGlow: '#FF6B9A' }
    };
    const pal = PALETTES[flavor] || PALETTES.milk;
    const foilHex = resolveHex(accentColor, pal.foil);
    const sealGlowHex = resolveHex(accentColor, pal.sealGlow);

    const cols = 3;
    const exposedRows = isUnwrapped ? (rowCount === 3 ? 1 : 2) : 0;
    const rowPitch = 0.088 * S;
    const colPitch = 0.070 * S;
    const barW = cols * colPitch + 0.022 * S;
    const barD = rowCount * rowPitch + 0.032 * S;
    const barH = 0.034 * S;
    const pipH = 0.022 * S;
    const baseY = 0.014 * S;

    const foilBackZ = -barD * 0.5 - 0.008 * S;
    const foilFrontZ = isUnwrapped
        ? (barD * 0.5 - exposedRows * rowPitch - 0.006 * S)
        : (barD * 0.5 + 0.008 * S);
    const foilD = foilFrontZ - foilBackZ;
    const foilCenterZ = (foilBackZ + foilFrontZ) * 0.5;
    const foilW = barW + 0.012 * S;
    const foilH = barH + pipH * 0.72 + 0.012 * S;

    const sleeveBackZ = isUnwrapped ? (foilBackZ + 0.016 * S) : (-barD * 0.37);
    const sleeveFrontZ = isUnwrapped ? (foilFrontZ - 0.020 * S) : (barD * 0.37);
    const sleeveD = sleeveFrontZ - sleeveBackZ;
    const sleeveCenterZ = (sleeveBackZ + sleeveFrontZ) * 0.5;
    const sleeveW = foilW + 0.014 * S;
    const sleeveH = foilH + 0.014 * S;

    const L = strictLayout({
        S, cols, rowCount, exposedRows, rowPitch, colPitch,
        barW, barD, barH, pipH, baseY,
        foilBackZ, foilFrontZ, foilD, foilCenterZ, foilW, foilH,
        sleeveBackZ, sleeveFrontZ, sleeveD, sleeveCenterZ, sleeveW, sleeveH,
        sleeveCenterY: baseY + barH * 0.5 + pipH * 0.28,
        rSeal: 0.022 * S,
        rNut: 0.013 * S
    });

    const matChoc = makeMat('mat_choc_body', 'organic_skin', {
        color: pal.choc, roughness: 0.34, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.30, aoMode: 'warm'
    });
    const matGlaze = makeMat('mat_choc_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.14, metalness: 0.06, clearcoat: 0.55, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matWrapper = makeMat('mat_wrapper_paper', 'cloth_accent', {
        color: pal.wrapper, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matFoil = makeMat('mat_foil_gold', 'metal_hardware', {
        color: foilHex, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
    });
    const matNut = makeMat('mat_nut_topping', 'wood_natural', {
        color: pal.nut, roughness: 0.78, metalness: 0.0, microKind: 'cork'
    });
    const matSealCore = makeMat('mat_seal_emblem', 'emissive_core', {
        color: foilHex, roughness: 0.22, metalness: 0.50, hdrMetalness: 0.84,
        emissive: nightMode ? sealGlowHex : '#000000', emissiveIntensity: nightMode ? 0.85 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: sealGlowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const labelMat = makeCanvasDecal('mat_choc_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = foilHex;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.strokeStyle = pal.wrapper;
        ctx.lineWidth = 4;
        ctx.strokeRect(26, 26, w - 52, h - 52);
        ctx.fillStyle = pal.wrapper;
        ctx.font = 'bold 42px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARTISAN CHOCOLATIER', w * 0.5, h * 0.34, w - 80);
        ctx.fillStyle = '#3B2218';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText(pal.labelTitle, w * 0.5, h * 0.64, w - 88);
        ctx.fillStyle = foilHex;
        ctx.beginPath();
        ctx.arc(w * 0.16, h * 0.5, 10, 0, Math.PI * 2);
        ctx.arc(w * 0.84, h * 0.5, 10, 0, Math.PI * 2);
        ctx.fill();
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.04, transparent: false });

    const backStampMat = makeCanvasDecal('mat_choc_back_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(10, 10, w - 20, h - 20);
        ctx.strokeStyle = pal.wrapper;
        ctx.lineWidth = 6;
        ctx.strokeRect(16, 16, w - 32, h - 32);
        ctx.fillStyle = '#3B2218';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NET WT 100G · SINGLE ORIGIN', w * 0.5, h * 0.38, w - 56);
        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('CRAFTED IN SMALL BATCHES', w * 0.5, h * 0.70, w - 56);
    }, { width: 512, height: 192, roughness: 0.76, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.milk;
        const fHex = rHex(applied.accentColor, p.foil);
        const gHex = rHex(applied.accentColor, p.sealGlow);
        if (matByName.mat_choc_body) matByName.mat_choc_body.color.set(p.choc);
        if (matByName.mat_choc_glaze) matByName.mat_choc_glaze.color.set(p.glaze);
        if (matByName.mat_wrapper_paper) matByName.mat_wrapper_paper.color.set(p.wrapper);
        if (matByName.mat_foil_gold) matByName.mat_foil_gold.color.set(fHex);
        if (matByName.mat_nut_topping) matByName.mat_nut_topping.color.set(p.nut);
        if (matByName.mat_seal_emblem) {
            matByName.mat_seal_emblem.color.set(fHex);
            setDayEmissive(matByName.mat_seal_emblem, '#000000', 0.0);
            setNightEmissive(matByName.mat_seal_emblem, gHex, 0.85);
        }
    });

    // Primary Mass: Solid Chocolate Base Slab
    const slabGeo = makeRoundedBox(L.barW, L.barH, L.barD, 0.008 * S, 2, 2.3);
    const slabMesh = markNamedPart(makeMesh('choc_base_slab', slabGeo, matChoc));
    slabMesh.position.set(0, L.baseY + L.barH * 0.5, 0);
    animGroup.add(slabMesh);
    slabGeo.dispose();

    // Inner Metallic Foil Body
    const foilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.foilW, L.foilH, L.foilD, 0.009 * S, 2, 2.2));
    const foilMesh = markNamedPart(makeMesh('choc_foil_body', foilGeo, matFoil));
    foilMesh.position.set(0, L.sleeveCenterY, L.foilCenterZ);
    animGroup.add(foilMesh);
    foilGeo.dispose();

    // Foil Crimped End Fin (Rear -Z always; Front +Z when sealed)
    const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.foilW * 0.94, 0.012 * S, 0.020 * S, 0.004 * S, 2, 2.3));
    const rearCrimp = makeMesh('choc_foil_crimp_back', crimpGeo, matFoil);
    rearCrimp.position.set(0, L.sleeveCenterY, L.foilBackZ - 0.006 * S);
    animGroup.add(rearCrimp);

    if (!isUnwrapped) {
        const frontCrimp = makeMesh('choc_foil_crimp_front', crimpGeo, matFoil);
        frontCrimp.position.set(0, L.sleeveCenterY, L.foilFrontZ + 0.006 * S);
        animGroup.add(frontCrimp);
    }
    crimpGeo.dispose();

    // Crimped Foil Corner Pleats (4 rear pleats; +2 front pleats when sealed)
    const pleatGeo = makeRoundedBox(0.026 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
    for (const [pi, sx] of [-1, 1].entries()) {
        const pRear = makeMesh(`choc_foil_pleat_back_${pi + 1}`, pleatGeo, matFoil);
        pRear.position.set(sx * (L.foilW * 0.36), L.sleeveCenterY + 0.008 * S, L.foilBackZ - 0.004 * S);
        pRear.rotation.set(0.22, sx * 0.35, -sx * 0.12);
        animGroup.add(pRear);

        const pRearBot = makeMesh(`choc_foil_pleat_back_low_${pi + 1}`, pleatGeo, matFoil);
        pRearBot.position.set(sx * (L.foilW * 0.34), L.sleeveCenterY - 0.010 * S, L.foilBackZ - 0.004 * S);
        pRearBot.rotation.set(-0.22, sx * 0.30, sx * 0.12);
        animGroup.add(pRearBot);

        if (!isUnwrapped) {
            const pFront = makeMesh(`choc_foil_pleat_front_${pi + 1}`, pleatGeo, matFoil);
            pFront.position.set(sx * (L.foilW * 0.36), L.sleeveCenterY + 0.008 * S, L.foilFrontZ + 0.004 * S);
            pFront.rotation.set(-0.22, -sx * 0.35, sx * 0.12);
            animGroup.add(pFront);
        }
    }
    pleatGeo.dispose();

    // Outer Kraft Paper Wrapper Sleeve
    const sleeveGeo = makeRoundedBox(L.sleeveW, L.sleeveH, L.sleeveD, 0.010 * S, 2, 2.35);
    const sleeveMesh = markNamedPart(makeMesh('choc_wrapper_sleeve', sleeveGeo, matWrapper));
    sleeveMesh.position.set(0, L.sleeveCenterY, L.sleeveCenterZ);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    // Gold Trim Bands & Side Piping on Sleeve (Stepped +0.006*S outward to prevent coplanar Z-fighting)
    const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveW + 0.008 * S, L.sleeveH + 0.008 * S, 0.014 * S, 0.004 * S, 2, 2.2));
    const trimFront = makeMesh('choc_wrapper_trim_front', trimBandGeo, matFoil);
    trimFront.position.set(0, L.sleeveCenterY, L.sleeveFrontZ - 0.012 * S);
    animGroup.add(trimFront);

    const trimBack = makeMesh('choc_wrapper_trim_back', trimBandGeo, matFoil);
    trimBack.position.set(0, L.sleeveCenterY, L.sleeveBackZ + 0.012 * S);
    animGroup.add(trimBack);
    trimBandGeo.dispose();

    const sidePipingGeo = makeRoundedBox(0.010 * S, 0.010 * S, L.sleeveD - 0.024 * S, 0.003 * S, 1, 2.3);
    for (const [si, sx] of [-1, 1].entries()) {
        const pipe = makeMesh(`choc_wrapper_band_${si + 1}`, sidePipingGeo, matFoil);
        pipe.position.set(sx * (L.sleeveW * 0.5 + 0.003 * S), L.sleeveCenterY, L.sleeveCenterZ);
        animGroup.add(pipe);
    }
    sidePipingGeo.dispose();

    // Back-View Folded Paper Seam Strip (for back_34 richness)
    const backSeamGeo = makeRoundedBox(L.sleeveW * 0.72, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.3);
    const backSeam = makeMesh('choc_wrapper_seam_back', backSeamGeo, matWrapper);
    backSeam.position.set(0, L.sleeveCenterY + L.sleeveH * 0.34, L.sleeveBackZ - 0.003 * S);
    animGroup.add(backSeam);
    backSeamGeo.dispose();

    // Embossed Brand Seal Medallion near Front Top Edge of Sleeve
    const sleeveTopY = L.sleeveCenterY + L.sleeveH * 0.5;
    const sealZ = L.sleeveCenterZ + L.sleeveD * 0.30;
    const sealRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSeal * 1.18, 0], [L.rSeal * 1.18, 0.007 * S], [L.rSeal * 0.94, 0.010 * S], [0, 0.008 * S]
    ], 16));
    const sealRing = markNamedPart(makeMesh('choc_seal_ring', sealRingGeo, matFoil));
    sealRing.position.set(0, sleeveTopY - 0.002 * S, sealZ);
    animGroup.add(sealRing);
    sealRingGeo.dispose();

    const sealCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSeal * 0.76, 0], [L.rSeal * 0.72, 0.008 * S], [L.rSeal * 0.42, 0.012 * S], [0, 0.013 * S]
    ], 14));
    const sealCore = markNamedPart(makeMesh('choc_seal_medallion', sealCoreGeo, matSealCore));
    sealCore.position.set(0, sleeveTopY + 0.002 * S, sealZ);
    animGroup.add(sealCore);
    sealCoreGeo.dispose();

    // Top Artisan Label Decal (offset aft along +V = -Z so it never overlaps the front seal)
    const labelW = L.sleeveW * 0.78;
    const labelH = Math.min(L.sleeveD * 0.46, L.sleeveW * 0.52);
    mountSurfaceDecal('choc_label_decal', sleeveMesh, labelMat, [labelW, labelH], {
        face: '+y', surfaceOffset: 0.0045, offsetUV: [0, L.sleeveD * 0.14], conformToSurface: 'auto', parent: animGroup
    });

    // Rear End Nutrition / Origin Stamp Decal (on -Z face of foil/sleeve for back_34 detail)
    mountSurfaceDecal('choc_back_stamp_decal', sleeveMesh, backStampMat, [L.sleeveW * 0.56, L.sleeveH * 0.52], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Unwrapped Mode: Sculpted Trapezoidal Chocolate Pips, Peeled Foil Flaps & Snapped Corner Piece
    if (isUnwrapped) {
        const pipW = L.colPitch * 0.84;
        const pipD = L.rowPitch * 0.84;
        const pipGeo = bakeConvexEdgeHighlight(makeRoundedBox(pipW, L.pipH + 0.010 * S, pipD, 0.007 * S, 2, 2.35, 0.76));
        const beanGeo = makeRoundedBox(pipW * 0.44, 0.008 * S, pipD * 0.28, 0.003 * S, 2, 2.5);

        const firstExposedRow = L.rowCount - L.exposedRows;
        for (let r = firstExposedRow; r < L.rowCount; r++) {
            const zPos = -L.barD * 0.5 + 0.016 * S + (r + 0.5) * L.rowPitch;
            for (let c = 0; c < L.cols; c++) {
                // Omit front-right corner pip to showcase a snapped-off artisan bite/piece
                if (r === L.rowCount - 1 && c === L.cols - 1) continue;
                const xPos = (c - 1) * L.colPitch;
                const pip = markNamedPart(makeMesh(`choc_pip_r${r + 1}_c${c + 1}`, pipGeo, matChoc));
                pip.position.set(xPos, L.baseY + L.barH + L.pipH * 0.5 - 0.005 * S, zPos);
                animGroup.add(pip);

                const bean = makeMesh(`choc_pip_crest_r${r + 1}_c${c + 1}`, beanGeo, matChoc);
                bean.position.set(xPos, L.baseY + L.barH + L.pipH + 0.001 * S, zPos);
                animGroup.add(bean);
            }
        }

        // Snapped Corner Chocolate Piece leaning against the front-right bar edge (embedded >= 0.014*S)
        const snapChunkGeo = bakeConvexEdgeHighlight(makeRoundedBox(pipW * 1.06, L.barH + L.pipH * 0.68, pipD * 1.04, 0.007 * S, 2, 2.3, 0.86));
        const snapChunk = markNamedPart(makeMesh('choc_snapped_corner_piece', snapChunkGeo, matChoc));
        snapChunk.position.set(L.barW * 0.5 + 0.018 * S, L.baseY + L.barH * 0.52, L.barD * 0.5 - L.rowPitch * 0.46);
        snapChunk.rotation.set(0.10, -0.34, -0.24);
        animGroup.add(snapChunk);
        snapChunkGeo.dispose();

        pipGeo.dispose();
        beanGeo.dispose();

        // Peeled-Back Gold Foil Flaps curling outward from the foil collar
        for (const [fi, sx] of [-1, 1].entries()) {
            const flapPts = [
                [sx * (L.foilW * 0.24), L.sleeveCenterY + L.foilH * 0.36, L.foilFrontZ - 0.012 * S],
                [sx * (L.foilW * 0.40), L.sleeveCenterY + L.foilH * 0.58, L.foilFrontZ + 0.010 * S],
                [sx * (L.foilW * 0.54), L.sleeveCenterY + L.foilH * 0.48, L.foilFrontZ - 0.022 * S],
                [sx * (L.foilW * 0.60), L.sleeveCenterY + L.foilH * 0.24, L.foilFrontZ - 0.044 * S]
            ];
            const flapGeo = makeTaperedTube(flapPts, [0.014 * S, 0.018 * S, 0.016 * S, 0.008 * S], 10, 6, {
                profile: 'ribbon', aspect: 0.24, normalHint: [0, 1, 0]
            });
            animGroup.add(markNamedPart(makeMesh(`choc_foil_peel_flap_${fi + 1}`, flapGeo, matFoil)));
            flapGeo.dispose();
        }

        // Toppings on Exposed Chocolate: Roasted Hazelnut Chunks + Glossy Caramel/Cream Drizzle
        if (hasTopping) {
            const nutGeo = makeSmoothBlob(L.rNut, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.95, seed: 17 });
            const nutCoords = [
                [-L.colPitch * 0.92, L.barD * 0.5 - L.rowPitch * 0.55],
                [-L.colPitch * 0.08, L.barD * 0.5 - L.rowPitch * 0.42],
                [L.colPitch * 0.18, L.barD * 0.5 - L.rowPitch * 0.82],
                [L.colPitch * 0.90, L.barD * 0.5 - L.rowPitch * 1.38],
                [-L.colPitch * 0.72, L.barD * 0.5 - L.rowPitch * 1.48],
                [L.colPitch * 0.05, L.barD * 0.5 - L.rowPitch * 1.52]
            ];
            const nutCount = L.exposedRows >= 2 ? nutCoords.length : 3;
            for (let i = 0; i < nutCount; i++) {
                const [nx, nz] = nutCoords[i];
                const nut = makeMesh(`choc_hazelnut_chunk_${i + 1}`, nutGeo, matNut);
                nut.position.set(nx, L.baseY + L.barH + L.pipH - 0.002 * S, nz);
                nut.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI * 2, (rand() - 0.5) * 0.35);
                nut.scale.setScalar(0.82 + rand() * 0.36);
                animGroup.add(nut);
            }
            nutGeo.dispose();

            const drizzleRows = L.exposedRows >= 2 ? 3 : 2;
            const zStart = L.barD * 0.5 - L.exposedRows * L.rowPitch + 0.016 * S;
            for (let d = 0; d < drizzleRows; d++) {
                const zBase = zStart + (d + 0.35) * ((L.exposedRows * L.rowPitch - 0.032 * S) / drizzleRows);
                const pts = [];
                for (let k = 0; k <= 6; k++) {
                    const u = k / 6;
                    const x = -L.barW * 0.42 + u * (L.barW * 0.80);
                    const z = zBase + Math.sin(u * Math.PI * 2.2 + d) * 0.014 * S;
                    const y = L.baseY + L.barH + L.pipH + 0.002 * S - Math.abs(Math.sin(u * Math.PI * 3)) * 0.003 * S;
                    pts.push([x, y, z]);
                }
                const drizzleGeo = makeTaperedTube(pts, [0.0035 * S, 0.0055 * S, 0.005 * S, 0.0035 * S], 12, 6, {
                    profile: 'ribbon', aspect: 0.55, normalHint: [0, 1, 0]
                });
                animGroup.add(makeMesh(`choc_glaze_drizzle_${d + 1}`, drizzleGeo, matGlaze));
                drizzleGeo.dispose();
            }
        }
    } else if (hasTopping) {
        // Gift-Wrapped Ribbon Bow & Satin Band when Sealed + hasTopping (Alt Silhouette)
        const ribbonBandGeo = makeRoundedBox(L.sleeveW + 0.012 * S, L.sleeveH + 0.012 * S, 0.024 * S, 0.005 * S, 2, 2.3);
        const ribbonBand = markNamedPart(makeMesh('choc_gift_ribbon_band', ribbonBandGeo, matGlaze));
        ribbonBand.position.set(0, L.sleeveCenterY, L.sleeveCenterZ + L.sleeveD * 0.28);
        animGroup.add(ribbonBand);
        ribbonBandGeo.dispose();

        const bowZ = L.sleeveCenterZ + L.sleeveD * 0.28;
        for (const [bi, sx] of [-1, 1].entries()) {
            const loopPts = [
                [0, sleeveTopY + 0.006 * S, bowZ],
                [sx * 0.036 * S, sleeveTopY + 0.032 * S, bowZ + 0.010 * S],
                [sx * 0.056 * S, sleeveTopY + 0.018 * S, bowZ - 0.004 * S],
                [sx * 0.012 * S, sleeveTopY + 0.006 * S, bowZ]
            ];
            const loopGeo = makeTaperedTube(loopPts, [0.008 * S, 0.014 * S, 0.012 * S, 0.008 * S], 10, 6, {
                profile: 'ribbon', aspect: 0.35, normalHint: [0, 0, 1]
            });
            animGroup.add(makeMesh(`choc_gift_bow_loop_${bi + 1}`, loopGeo, matGlaze));
            loopGeo.dispose();

            const tailPts = [
                [sx * 0.008 * S, sleeveTopY + 0.008 * S, bowZ + 0.006 * S],
                [sx * 0.028 * S, sleeveTopY + 0.012 * S, bowZ + 0.034 * S],
                [sx * 0.044 * S, sleeveTopY + 0.005 * S, bowZ + 0.058 * S]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.008 * S, 0.011 * S, 0.009 * S], 8, 6, {
                profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0]
            });
            animGroup.add(makeMesh(`choc_gift_bow_tail_${bi + 1}`, tailGeo, matGlaze));
            tailGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.sleeveCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chocolate_bar_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}