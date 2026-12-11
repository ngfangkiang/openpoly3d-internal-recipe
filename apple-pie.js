// Asset: apple_pie | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi golden lattice apple pie on a fluted ceramic dish and walnut trivet with optional ice cream garnish and brass pie server.

export const meta = {
    id: 'apple_pie',
    name: 'Golden Lattice Apple Pie',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'pie', 'apple_pie', 'bakery', 'dessert', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bakeStyle: { type: 'select', group: 'style', default: 'golden_cinnamon', options: ['golden_cinnamon', 'caramel_honey', 'berry_spiced'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pieHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        hasGarnishAndServer: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Golden Cinnamon Hero',
            values: { bakeStyle: 'golden_cinnamon', accentColor: '', pieHeight: 1.0, hasGarnishAndServer: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Tartlet',
            values: { bakeStyle: 'caramel_honey', accentColor: '', pieHeight: 0.82, hasGarnishAndServer: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Deep-Dish Harvest Pie',
            values: { bakeStyle: 'golden_cinnamon', accentColor: '#E6A23C', pieHeight: 1.22, hasGarnishAndServer: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Warm Oven-Fresh Night',
            values: { bakeStyle: 'caramel_honey', accentColor: '#FF9E2C', pieHeight: 1.05, hasGarnishAndServer: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Spiced Berry Lattice',
            values: { bakeStyle: 'berry_spiced', accentColor: '#C93B4B', pieHeight: 0.95, hasGarnishAndServer: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['glazed_cinnamon_roll', 'cast_iron_teapot', 'ceramic_coffee_mug', 'bakery_wooden_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeBeveledExtrude, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bakeStyle = pick(options.bakeStyle, ['golden_cinnamon', 'caramel_honey', 'berry_spiced'], 'golden_cinnamon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pieHeight = clamp(options.pieHeight, 0.80, 1.25, 1.0);
    const hasGarnishAndServer = options.hasGarnishAndServer !== undefined ? Boolean(options.hasGarnishAndServer) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ bakeStyle, accentColor, pieHeight, hasGarnishAndServer, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        golden_cinnamon: {
            crust: '#D99648',
            crimp: '#B86E2B',
            filling: '#B5481E',
            dish: '#FFF6E5',
            rimStripe: '#C93B4B',
            glaze: '#F09A2E',
            wood: '#8A5830'
        },
        caramel_honey: {
            crust: '#E0A452',
            crimp: '#C27A30',
            filling: '#C8641C',
            dish: '#F5EFE2',
            rimStripe: '#3B8C5A',
            glaze: '#FFAE38',
            wood: '#7A4B28'
        },
        berry_spiced: {
            crust: '#CF8B42',
            crimp: '#A65D24',
            filling: '#7C2338',
            dish: '#FAF4EC',
            rimStripe: '#2F6FD6',
            glaze: '#E05872',
            wood: '#6E4726'
        }
    };
    const pal = PALETTES[bakeStyle] || PALETTES.golden_cinnamon;
    const stripeHex = resolveHex(accentColor, pal.rimStripe);
    const glazeHex = resolveHex(accentColor, pal.glaze);

    const trivetH = 0.024 * S;
    const dishY0 = trivetH - 0.004 * S;
    const dishH = 0.072 * S * pieHeight;
    const L = strictLayout({
        S,
        pieHeight,
        rTrivet: 0.236 * S,
        trivetH,
        dishY0,
        dishH,
        dishTopY: dishY0 + dishH,
        rDishBot: 0.130 * S,
        rDishTop: 0.184 * S,
        rFilling: 0.160 * S,
        rCrimp: 0.164 * S,
        domeH: 0.044 * S * pieHeight,
        rScoop: 0.044 * S
    });

    const matCrust = makeMat('mat_pie_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.78, metalness: 0.0,
        aoMode: 'warm', aoBottom: 0.74, aoTop: 1.06, microKind: 'cork', normalScale: 0.45
    });
    const matCrimp = makeMat('mat_pie_crimp', 'organic_skin', {
        color: pal.crimp, roughness: 0.72, metalness: 0.0,
        aoMode: 'warm', aoBottom: 0.72, aoTop: 1.05, microKind: 'cork', normalScale: 0.55
    });
    const matFilling = makeMat('mat_apple_filling', 'primary_surface', {
        color: pal.filling, roughness: 0.16, metalness: 0.04,
        clearcoat: 0.75, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matDish = makeMat('mat_pie_dish', 'secondary_trim', {
        color: pal.dish, roughness: 0.22, metalness: 0.05,
        clearcoat: 0.65, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matRimStripe = makeMat('mat_dish_rim_stripe', 'cloth_accent', {
        color: stripeHex, roughness: 0.26, metalness: 0.04
    });
    const matWood = makeMat('mat_wood_trivet', 'wood_natural', {
        color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', normalScale: 0.50
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIceCream = makeMat('mat_vanilla_scoop', 'organic_skin', {
        color: '#FFF5E0', roughness: 0.50, metalness: 0.0, aoMode: 'warm', aoBottom: 0.80, aoTop: 1.05
    });
    const matCinnamon = makeMat('mat_cinnamon_bark', 'wood_natural', {
        color: '#6B3B1C', roughness: 0.86, metalness: 0.0, microKind: 'bark', normalScale: 0.65
    });
    const matMint = makeMat('mat_mint_leaf', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.42, metalness: 0.02
    });
    const matGlaze = makeMat('mat_caramel_glaze', 'emissive_core', {
        color: glazeHex, roughness: 0.12, metalness: 0.05,
        emissive: glazeHex, emissiveIntensity: nightMode ? 0.95 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glazeHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matBakerySeal = makeCanvasDecal('mat_bakery_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = stripeHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.04, r * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3B8C5A';
        ctx.beginPath();
        ctx.ellipse(cx + r * 0.12, cy - r * 0.34, r * 0.14, r * 0.07, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', cx, cy + r * 0.46, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.bakeStyle] || PALETTES.golden_cinnamon;
        const stHex = rHex(applied.accentColor, p.rimStripe);
        const glHex = rHex(applied.accentColor, p.glaze);
        if (matByName.mat_pie_crust) matByName.mat_pie_crust.color.set(p.crust);
        if (matByName.mat_pie_crimp) matByName.mat_pie_crimp.color.set(p.crimp);
        if (matByName.mat_apple_filling) matByName.mat_apple_filling.color.set(p.filling);
        if (matByName.mat_pie_dish) matByName.mat_pie_dish.color.set(p.dish);
        if (matByName.mat_dish_rim_stripe) matByName.mat_dish_rim_stripe.color.set(stHex);
        if (matByName.mat_wood_trivet) matByName.mat_wood_trivet.color.set(p.wood);
        if (matByName.mat_caramel_glaze) {
            matByName.mat_caramel_glaze.color.set(glHex);
            setDayEmissive(matByName.mat_caramel_glaze, '#000000', 0.0);
            setNightEmissive(matByName.mat_caramel_glaze, glHex, 0.95);
        }
    });

    // 1. Walnut serving trivet & handles
    const trivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rTrivet * 0.94, 0],
        [L.rTrivet, L.trivetH * 0.35],
        [L.rTrivet, L.trivetH * 0.78],
        [L.rTrivet * 0.95, L.trivetH],
        [0, L.trivetH]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('pie_wood_trivet', trivetGeo, matWood)));
    trivetGeo.dispose();

    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.088 * S, 0.006 * S, 2, 2.4));
    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const handle = makeMesh(`pie_trivet_handle_${side}`, handleGeo, matWood);
        handle.position.set(sgn * (L.rTrivet + 0.012 * S), L.trivetH * 0.56, 0);
        animGroup.add(handle);
        for (const [ri, rz] of [[1, -0.022], [2, 0.022]]) {
            const riv = makeMesh(`pie_trivet_rivet_${side}_${ri}`, rivetGeo, matBrass);
            riv.position.set(sgn * (L.rTrivet + 0.016 * S), L.trivetH * 0.56 + 0.008 * S, rz * S);
            animGroup.add(riv);
        }
    }
    handleGeo.dispose();
    rivetGeo.dispose();

    const sealTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.068 * S, 0.005 * S, 2, 2.4));
    const sealTab = markNamedPart(makeMesh('pie_front_seal_tab', sealTabGeo, matWood));
    sealTab.position.set(0, L.trivetH * 0.58, L.rTrivet + 0.006 * S);
    animGroup.add(sealTab);
    sealTabGeo.dispose();
    mountSurfaceDecal('pie_bakery_seal', sealTab, matBakerySeal, [0.050 * S, 0.050 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto'
    });

    // 2. Fluted ceramic pie dish & glaze rim band
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.dishY0],
        [L.rDishBot, L.dishY0],
        [L.rDishBot * 1.06, L.dishY0 + L.dishH * 0.14],
        [L.rDishTop * 0.94, L.dishY0 + L.dishH * 0.82],
        [L.rDishTop * 1.05, L.dishTopY - 0.004 * S],
        [L.rDishTop * 1.04, L.dishTopY + 0.006 * S],
        [L.rDishTop * 0.88, L.dishTopY + 0.006 * S],
        [L.rDishBot * 0.84, L.dishY0 + 0.016 * S],
        [0, L.dishY0 + 0.016 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('pie_ceramic_dish', dishGeo, matDish)));
    dishGeo.dispose();

    const stripeGeo = makeLatheProfile([
        [L.rDishTop * 0.935, L.dishY0 + L.dishH * 0.68],
        [L.rDishTop * 0.985, L.dishY0 + L.dishH * 0.72],
        [L.rDishTop * 1.005, L.dishY0 + L.dishH * 0.84],
        [L.rDishTop * 0.960, L.dishY0 + L.dishH * 0.86],
        [L.rDishTop * 0.935, L.dishY0 + L.dishH * 0.68]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('pie_dish_rim_stripe', stripeGeo, matRimStripe)));
    stripeGeo.dispose();

    const fluteCount = 12;
    for (let i = 0; i < fluteCount; i++) {
        const a = (i / fluteCount) * Math.PI * 2;
        const c = Math.cos(a), s = Math.sin(a);
        const pts = [
            [c * (L.rDishBot * 1.02), L.dishY0 + L.dishH * 0.16, s * (L.rDishBot * 1.02)],
            [c * (L.rDishTop * 0.89), L.dishY0 + L.dishH * 0.48, s * (L.rDishTop * 0.89)],
            [c * (L.rDishTop * 0.95), L.dishY0 + L.dishH * 0.72, s * (L.rDishTop * 0.95)]
        ];
        const fluteGeo = makeTaperedTube(pts, [0.006 * S, 0.009 * S, 0.007 * S], 6, 6);
        animGroup.add(makeMesh(`pie_dish_flute_${i + 1}`, fluteGeo, matDish));
        fluteGeo.dispose();
    }

    // 3. Caramelized apple filling dome & peeking chunks
    const evalDomeY = (r) => {
        const u = Math.min(1, r / L.rFilling);
        return L.dishTopY + L.domeH * Math.max(0, 1 - u * u);
    };
    const fillingPts = [[0, L.dishY0 + 0.014 * S], [L.rDishBot * 0.82, L.dishY0 + 0.014 * S]];
    for (let k = 0; k <= 7; k++) {
        const u = 1 - k / 7;
        const r = u * L.rFilling;
        fillingPts.push([r, evalDomeY(r)]);
    }
    const fillingGeo = makeLatheProfile(fillingPts, 20);
    animGroup.add(markNamedPart(makeMesh('pie_apple_filling_dome', fillingGeo, matFilling)));
    fillingGeo.dispose();

    const chunkCoords = [
        [0.052, 0.048], [-0.056, 0.042], [0.048, -0.054],
        [-0.044, -0.056], [0.095, -0.008], [-0.092, 0.014]
    ];
    for (let i = 0; i < chunkCoords.length; i++) {
        const [cx, cz] = chunkCoords[i];
        const rx = cx * S, rz = cz * S;
        const rDist = Math.hypot(rx, rz);
        const chunkGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: 1.35, scaleY: 0.65, scaleZ: 0.90, seed: 31 + i * 7 });
        const chunk = makeMesh(`pie_apple_chunk_${i + 1}`, chunkGeo, matFilling);
        chunk.position.set(rx, evalDomeY(rDist) + 0.002 * S, rz);
        chunk.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
        animGroup.add(chunk);
        chunkGeo.dispose();
    }

    // 4. Scalloped crimped crust rim & woven lattice strips
    const crimpCount = 18;
    for (let i = 0; i < crimpCount; i++) {
        const a = (i / crimpCount) * Math.PI * 2;
        const crimpGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.0, scaleX: 1.18, scaleY: 0.72, scaleZ: 0.92, seed: 101 + i * 5 });
        const crimp = makeMesh(`pie_crust_crimp_${i + 1}`, crimpGeo, i % 2 === 0 ? matCrust : matCrimp);
        crimp.position.set(Math.cos(a) * L.rCrimp, L.dishTopY + 0.007 * S, Math.sin(a) * L.rCrimp);
        crimp.rotation.set((rand() - 0.5) * 0.08, -a + 0.22, (rand() - 0.5) * 0.08);
        animGroup.add(crimp);
        crimpGeo.dispose();
    }

    const latticeOffsets = [-0.54, -0.18, 0.18, 0.54];
    const stripW = 0.0155 * S;
    for (let i = 0; i < latticeOffsets.length; i++) {
        const zOff = latticeOffsets[i] * L.rFilling;
        const halfSpan = Math.sqrt(Math.max(0.0001, L.rFilling * L.rFilling - zOff * zOff));
        const ptsX = [];
        for (let k = 0; k <= 10; k++) {
            const x = (-1 + 2 * (k / 10)) * halfSpan;
            const r = Math.hypot(x, zOff);
            const weave = Math.cos((x / (0.36 * L.rFilling)) * Math.PI + i * Math.PI) * 0.0046 * S;
            ptsX.push([x, evalDomeY(r) + 0.008 * S + weave, zOff]);
        }
        const stripGeoX = makeTaperedTube(ptsX, stripW, 12, 6, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh(`pie_lattice_x_${i + 1}`, stripGeoX, matCrust)));
        stripGeoX.dispose();
    }

    for (let j = 0; j < latticeOffsets.length; j++) {
        const xOff = latticeOffsets[j] * L.rFilling;
        const halfSpan = Math.sqrt(Math.max(0.0001, L.rFilling * L.rFilling - xOff * xOff));
        const ptsZ = [];
        for (let k = 0; k <= 10; k++) {
            const z = (-1 + 2 * (k / 10)) * halfSpan;
            const r = Math.hypot(xOff, z);
            const weave = -Math.cos((z / (0.36 * L.rFilling)) * Math.PI + j * Math.PI) * 0.0046 * S;
            ptsZ.push([xOff, evalDomeY(r) + 0.008 * S + weave, z]);
        }
        const stripGeoZ = makeTaperedTube(ptsZ, stripW, 12, 6, { profile: 'strap', aspect: 0.34, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh(`pie_lattice_z_${j + 1}`, stripGeoZ, matCrimp)));
        stripGeoZ.dispose();
    }

    // Sugar-glaze droplets (localized emissive accent in nightMode)
    const dropGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    const dropCoords = [
        [0.028, 0.026], [-0.030, -0.028], [0.082, -0.030],
        [-0.078, 0.034], [0.026, -0.084], [-0.028, 0.082]
    ];
    for (let i = 0; i < dropCoords.length; i++) {
        const [dx, dz] = dropCoords[i];
        const px = dx * S, pz = dz * S;
        const drop = makeMesh(`pie_glaze_drop_${i + 1}`, dropGeo, matGlaze, false);
        drop.position.set(px, evalDomeY(Math.hypot(px, pz)) + 0.015 * S, pz);
        drop.scale.set(1.2, 0.55, 1.2);
        animGroup.add(drop);
    }
    dropGeo.dispose();

    // 5. Optional garnish (vanilla scoop, cinnamon sticks, mint leaves) & brass pie server
    if (hasGarnishAndServer) {
        const scoopX = -0.022 * S;
        const scoopZ = 0.018 * S;
        const scoopBaseY = evalDomeY(Math.hypot(scoopX, scoopZ)) + 0.004 * S;

        const scoopGeo = makeSmoothBlob(L.rScoop, { wSeg: 12, hSeg: 10, amp: 0.11, freq: 2.6, scaleX: 1.08, scaleY: 0.88, scaleZ: 1.04, seed: 77 });
        const scoop = markNamedPart(makeMesh('pie_vanilla_scoop', scoopGeo, matIceCream));
        scoop.position.set(scoopX, scoopBaseY + L.rScoop * 0.62, scoopZ);
        animGroup.add(scoop);
        scoopGeo.dispose();

        const skirtGeo = makeSmoothBlob(L.rScoop * 1.14, { wSeg: 12, hSeg: 6, amp: 0.14, freq: 3.4, scaleX: 1.05, scaleY: 0.34, scaleZ: 1.02, seed: 89 });
        const skirt = makeMesh('pie_scoop_melt_ring', skirtGeo, matIceCream);
        skirt.position.set(scoopX, scoopBaseY + L.rScoop * 0.18, scoopZ);
        animGroup.add(skirt);
        skirtGeo.dispose();

        const drizzlePts = [];
        for (let k = 0; k <= 12; k++) {
            const t = k / 12;
            const ang = t * Math.PI * 2.5;
            const rr = L.rScoop * (0.18 + 0.72 * t);
            const yy = scoopBaseY + L.rScoop * (1.42 - 1.05 * t * t);
            drizzlePts.push([scoopX + Math.cos(ang) * rr, yy, scoopZ + Math.sin(ang) * rr]);
        }
        const drizzleGeo = makeTaperedTube(drizzlePts, 0.0055 * S, 16, 6);
        animGroup.add(markNamedPart(makeMesh('pie_caramel_drizzle', drizzleGeo, matGlaze, false)));
        drizzleGeo.dispose();

        const cin1Geo = makeTaperedTube([
            [scoopX + 0.024 * S, scoopBaseY + 0.006 * S, scoopZ - 0.018 * S],
            [scoopX + 0.068 * S, scoopBaseY + 0.044 * S, scoopZ - 0.056 * S]
        ], [0.0085 * S, 0.0078 * S], 8, 8);
        animGroup.add(markNamedPart(makeMesh('pie_cinnamon_stick_1', cin1Geo, matCinnamon)));
        cin1Geo.dispose();

        const cin2Geo = makeTaperedTube([
            [scoopX + 0.032 * S, scoopBaseY + 0.008 * S, scoopZ + 0.004 * S],
            [scoopX + 0.084 * S, scoopBaseY + 0.032 * S, scoopZ - 0.020 * S]
        ], [0.0080 * S, 0.0074 * S], 8, 8);
        animGroup.add(makeMesh('pie_cinnamon_stick_2', cin2Geo, matCinnamon));
        cin2Geo.dispose();

        const leafGeo = makeCurvedPatch(0.032 * S, 0.046 * S, 0.004 * S, 0.35, 0.55, { segX: 5, segY: 6, oval: 0.88 });
        for (const [li, lx, lz, ry, rx] of [
            [1, -0.042, 0.026, -0.65, -0.45],
            [2, -0.024, 0.048, 0.25, -0.52],
            [3, 0.012, 0.044, 0.85, -0.48]
        ]) {
            const leaf = makeMesh(`pie_mint_leaf_${li}`, leafGeo, matMint);
            leaf.position.set(scoopX + lx * S, scoopBaseY + 0.026 * S, scoopZ + lz * S);
            leaf.rotation.set(rx, ry, (rand() - 0.5) * 0.14);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        // Brass pie server resting cleanly on right side of walnut trivet outside ceramic dish
        const bladePts = [
            [0, 0.056 * S],
            [0.021 * S, -0.042 * S],
            [-0.021 * S, -0.042 * S]
        ];
        const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.0045 * S, 0.0014 * S, { axis: 'y', cornerRadius: 0.004 * S }));
        const serverBlade = markNamedPart(makeMesh('pie_server_blade', bladeGeo, matBrass));
        serverBlade.position.set(0.194 * S, L.trivetH + 0.002 * S, 0.016 * S);
        serverBlade.rotation.y = -0.14;
        animGroup.add(serverBlade);
        bladeGeo.dispose();

        const neckPts = [
            [0.199 * S, L.trivetH + 0.004 * S, -0.024 * S],
            [0.206 * S, L.trivetH + 0.018 * S, -0.048 * S],
            [0.210 * S, L.trivetH + 0.022 * S, -0.072 * S]
        ];
        const serverNeckGeo = makeTaperedTube(neckPts, [0.0055 * S, 0.005 * S, 0.006 * S], 8, 6);
        animGroup.add(makeMesh('pie_server_neck', serverNeckGeo, matBrass));
        serverNeckGeo.dispose();

        const serverHandleGeo = makeLatheProfile([
            [0, 0],
            [0.0085 * S, 0.003 * S],
            [0.0115 * S, 0.042 * S],
            [0.0095 * S, 0.078 * S],
            [0, 0.084 * S]
        ], 10);
        const serverHandle = markNamedPart(makeMesh('pie_server_handle', serverHandleGeo, matWood));
        serverHandle.position.set(0.210 * S, L.trivetH + 0.022 * S, -0.070 * S);
        serverHandle.rotation.set(-Math.PI * 0.5, 0, -0.12);
        animGroup.add(serverHandle);
        serverHandleGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.dishY0 + L.dishH * 0.6, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_apple_pie_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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