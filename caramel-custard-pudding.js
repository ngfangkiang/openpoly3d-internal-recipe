// Asset: caramel_custard_pudding | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'caramel_custard_pudding',
    name: 'Caramel Custard Pudding',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pudding', 'custard', 'caramel', 'dessert', 'food', 'pickup', 'cafe', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'caramel_custard', options: ['caramel_custard', 'matcha_cream', 'berry_milk', 'chocolate_flan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        puddingHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        hasCreamAndCherry: { type: 'boolean', group: 'structure', default: true },
        hasCaramelDrips: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Caramel Pudding', values: { flavor: 'caramel_custard', accentColor: '', puddingHeight: 1.0, hasCreamAndCherry: true, hasCaramelDrips: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Petite Flan', values: { flavor: 'berry_milk', accentColor: '', puddingHeight: 0.80, hasCreamAndCherry: false, hasCaramelDrips: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Jumbo Cafe Deluxe', values: { flavor: 'matcha_cream', accentColor: '', puddingHeight: 1.25, hasCreamAndCherry: true, hasCaramelDrips: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Midnight Flan', values: { flavor: 'caramel_custard', accentColor: '#FF9E2C', puddingHeight: 1.05, hasCreamAndCherry: true, hasCaramelDrips: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Minimalist Cocoa Flan', values: { flavor: 'chocolate_flan', accentColor: '#FF3B6B', puddingHeight: 1.15, hasCreamAndCherry: false, hasCaramelDrips: true, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['strawberry_shortcake_slice', 'matcha_parfait_cup', 'honey_pancake_stack', 'artisan_teacup_saucer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['caramel_custard', 'matcha_cream', 'berry_milk', 'chocolate_flan'], 'caramel_custard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const puddingHeight = clamp(options.puddingHeight, 0.78, 1.28, 1.0);
    const hasCreamAndCherry = options.hasCreamAndCherry !== undefined ? Boolean(options.hasCreamAndCherry) : true;
    const hasCaramelDrips = options.hasCaramelDrips !== undefined ? Boolean(options.hasCaramelDrips) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, puddingHeight, hasCreamAndCherry, hasCaramelDrips, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: 'loot_pickup',
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        caramel_custard: { custard: '#F7D06B', glaze: '#7D3510', cream: '#FFF9EE', cherry: '#D91E36', wafer: '#D9A76A', coaster: '#E8D8C0', plate: '#FFF6E5' },
        matcha_cream: { custard: '#8CC46A', glaze: '#3B5E2B', cream: '#FFF8EB', cherry: '#E03B52', wafer: '#C79658', coaster: '#D9DEC8', plate: '#F9F6EC' },
        berry_milk: { custard: '#F7B7C4', glaze: '#A8244B', cream: '#FFF8FA', cherry: '#FF3B6B', wafer: '#E0B27B', coaster: '#F0DCE2', plate: '#FFF7FA' },
        chocolate_flan: { custard: '#8A5638', glaze: '#3B1D0E', cream: '#F5E8D5', cherry: '#E63946', wafer: '#B57B48', coaster: '#DDD0C2', plate: '#FAF2E6' }
    };
    const pal = PALETTES[flavor] || PALETTES.caramel_custard;
    const cherryHex = resolveHex(accentColor, pal.cherry);

    const L = strictLayout({
        S,
        hCoaster: 0.012 * S,
        rCoaster: 0.205 * S,
        plateBaseY: 0.008 * S,
        plateWellY: 0.026 * S,
        plateRimY: 0.052 * S,
        rPlateFoot: 0.118 * S,
        rPlateWell: 0.132 * S,
        rPlateOuter: 0.192 * S,
        custardBaseY: 0.020 * S,
        custardH: 0.148 * S * puddingHeight,
        rCustardBot: 0.112 * S,
        rCustardMid: 0.098 * S,
        rCustardTop: 0.072 * S,
        glazeThick: 0.012 * S,
        rCreamRing: 0.032 * S,
        rCherry: 0.025 * S,
        totalH: (0.020 + 0.148 * puddingHeight + (hasCreamAndCherry ? 0.095 : 0.025)) * S
    });

    const custardTopY = L.custardBaseY + L.custardH;
    const glazeTopY = custardTopY + L.glazeThick;

    const matCoaster = makeMat('mat_pudding_coaster', 'cloth_accent', {
        color: pal.coaster, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matPlate = makeMat('mat_pudding_plate', 'primary_surface', {
        color: pal.plate, roughness: 0.24, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.16
    });
    const matGold = makeMat('mat_pudding_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCustard = makeMat('mat_pudding_custard', 'organic_skin', {
        color: pal.custard, roughness: 0.34, metalness: 0.02, aoMode: 'warm', aoBottom: 0.80, aoTop: 1.04, clearcoat: 0.22, clearcoatRoughness: 0.24
    });
    const matGlaze = makeMat('mat_pudding_glaze', 'secondary_trim', {
        color: pal.glaze, roughness: 0.10, metalness: 0.06, clearcoat: 0.88, clearcoatRoughness: 0.08, aoMode: 'warm'
    });
    const matCream = makeMat('mat_pudding_cream', 'organic_skin', {
        color: pal.cream, roughness: 0.62, metalness: 0.0, aoMode: 'warm', aoBottom: 0.84, aoTop: 1.03
    });
    const matCherry = makeMat('mat_pudding_cherry', 'emissive_core', {
        color: cherryHex, roughness: 0.09, metalness: 0.08, clearcoat: 0.90, clearcoatRoughness: 0.08,
        emissive: cherryHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
        dayEmissive: cherryHex, dayEmissiveIntensity: 0.08,
        nightEmissive: cherryHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    const matMint = makeMat('mat_pudding_mint', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.74, metalness: 0.0
    });
    const matWafer = makeMat('mat_pudding_wafer', 'wood_natural', {
        color: pal.wafer, roughness: 0.82, metalness: 0.0, microKind: 'cork'
    });
    const matSilver = makeMat('mat_pudding_silver', 'metal_hardware', {
        color: '#C6D0DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matCrestDecal = makeCanvasDecal('mat_pudding_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.47, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#7D3510';
        ctx.font = `bold ${Math.round(w * 0.24)}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CAFE', w * 0.5, h * 0.46, w * 0.68);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.fillText('★ ★ ★', w * 0.5, h * 0.70, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.caramel_custard;
        const cHex = rHex(applied.accentColor, p.cherry);
        if (matByName.mat_pudding_custard) matByName.mat_pudding_custard.color.set(p.custard);
        if (matByName.mat_pudding_glaze) matByName.mat_pudding_glaze.color.set(p.glaze);
        if (matByName.mat_pudding_cream) matByName.mat_pudding_cream.color.set(p.cream);
        if (matByName.mat_pudding_wafer) matByName.mat_pudding_wafer.color.set(p.wafer);
        if (matByName.mat_pudding_coaster) matByName.mat_pudding_coaster.color.set(p.coaster);
        if (matByName.mat_pudding_plate) matByName.mat_pudding_plate.color.set(p.plate);
        if (matByName.mat_pudding_cherry) {
            matByName.mat_pudding_cherry.color.set(cHex);
            setDayEmissive(matByName.mat_pudding_cherry, cHex, 0.08);
            setNightEmissive(matByName.mat_pudding_cherry, cHex, 1.15);
        }
    });

    const evalCustardR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.custardBaseY) / L.custardH));
        const baseSlope = L.rCustardBot * (1 - u) + L.rCustardTop * u;
        const plump = Math.sin(u * Math.PI) * 0.008 * S;
        const shoulderRound = u > 0.86 ? -Math.pow((u - 0.86) / 0.14, 2) * 0.012 * S : 0;
        return Math.max(0.01 * S, baseSlope + plump + shoulderRound);
    };

    // 1. Matte linen coaster base (seated flat at y = 0)
    const coasterGeo = makeLatheProfile([
        [0, 0],
        [L.rCoaster * 0.96, 0],
        [L.rCoaster, L.hCoaster * 0.45],
        [L.rCoaster * 0.98, L.hCoaster],
        [0, L.hCoaster]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('pudding_coaster_base', coasterGeo, matCoaster)));
    coasterGeo.dispose();

    // 2. Sculpted porcelain dessert saucer
    const plateGeo = makeLatheProfile([
        [0, L.plateBaseY],
        [L.rPlateFoot, L.plateBaseY],
        [L.rPlateFoot * 1.06, L.plateBaseY + 0.012 * S],
        [L.rPlateWell * 1.12, L.plateWellY + 0.006 * S],
        [L.rPlateOuter * 0.94, L.plateRimY - 0.004 * S],
        [L.rPlateOuter, L.plateRimY],
        [L.rPlateOuter * 0.98, L.plateRimY + 0.008 * S],
        [L.rPlateWell * 1.06, L.plateWellY + 0.008 * S],
        [L.rPlateWell * 0.94, L.plateWellY],
        [0, L.plateWellY]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('pudding_plate_body', plateGeo, matPlate)));
    plateGeo.dispose();

    // 3. Gilded outer & inner saucer trim rings
    const outerRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlateOuter * 0.955, L.plateRimY + 0.003 * S],
        [L.rPlateOuter * 1.015, L.plateRimY + 0.003 * S],
        [L.rPlateOuter * 1.015, L.plateRimY + 0.011 * S],
        [L.rPlateOuter * 0.955, L.plateRimY + 0.011 * S]
    ], 24));
    animGroup.add(makeMesh('pudding_plate_gold_rim', outerRimGeo, matGold));
    outerRimGeo.dispose();

    const innerRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlateWell * 0.99, L.plateWellY + 0.004 * S],
        [L.rPlateWell * 1.06, L.plateWellY + 0.007 * S],
        [L.rPlateWell * 1.06, L.plateWellY + 0.012 * S],
        [L.rPlateWell * 0.99, L.plateWellY + 0.009 * S]
    ], 22));
    animGroup.add(makeMesh('pudding_plate_inner_ring', innerRingGeo, matGold));
    innerRingGeo.dispose();

    // 4. Rim decorative pearls (front, back, left, right for 4-view polish)
    const pearlGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const pearl = makeMesh(`pudding_plate_pearl_${i + 1}`, pearlGeo, matGold);
        pearl.position.set(Math.cos(ang) * L.rPlateOuter * 0.89, L.plateRimY + 0.004 * S, Math.sin(ang) * L.rPlateOuter * 0.89);
        animGroup.add(pearl);
    }
    pearlGeo.dispose();

    // 5. Front cafe emblem plaque + circular decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.4));
    const plaqueMesh = makeMesh('pudding_cafe_plaque', plaqueGeo, matGold);
    plaqueMesh.position.set(0, L.plateRimY - 0.008 * S, L.rPlateOuter * 0.97);
    plaqueMesh.rotation.x = -0.24;
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();
    mountSurfaceDecal('pudding_cafe_crest_decal', plaqueMesh, matCrestDecal, [0.032 * S, 0.032 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
    });

    // 6. Hero custard pudding body
    const custardPts = [[0, L.custardBaseY]];
    const cSteps = 10;
    for (let k = 0; k <= cSteps; k++) {
        const u = k / cSteps;
        const y = L.custardBaseY + u * L.custardH;
        custardPts.push([evalCustardR(y), y]);
    }
    custardPts.push([0, custardTopY + 0.004 * S]);
    const custardGeo = makeLatheProfile(custardPts, 24);
    animGroup.add(markNamedPart(makeMesh('pudding_custard_body', custardGeo, matCustard)));
    custardGeo.dispose();

    // 7. Glossy caramel crown cap
    const capStartY = L.custardBaseY + L.custardH * 0.72;
    const capPts = [];
    for (let k = 0; k <= 6; k++) {
        const t = k / 6;
        const y = capStartY + t * (custardTopY - capStartY);
        const rOff = (0.004 + 0.005 * Math.sin(t * Math.PI)) * S;
        capPts.push([evalCustardR(y) + rOff, y]);
    }
    capPts.push([L.rCustardTop * 0.72, glazeTopY - 0.002 * S]);
    capPts.push([0, glazeTopY]);
    capPts.push([0, capStartY]);
    const capGeo = makeLatheProfile(capPts, 24);
    animGroup.add(markNamedPart(makeMesh('pudding_caramel_cap', capGeo, matGlaze)));
    capGeo.dispose();

    // 8. Caramel syrup pool & syrup bubbles inside saucer well
    const poolGeo = makeLatheProfile([
        [0, L.plateWellY + 0.005 * S],
        [L.rPlateWell * 0.90, L.plateWellY + 0.005 * S],
        [L.rPlateWell * 0.94, L.plateWellY + 0.009 * S],
        [L.rPlateWell * 0.88, L.plateWellY + 0.011 * S],
        [0, L.plateWellY + 0.011 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('pudding_syrup_pool', poolGeo, matGlaze)));
    poolGeo.dispose();

    const bubGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
    for (const [bi, angDeg, radFrac, sc] of [
        [1, 24, 0.84, 1.0],
        [2, 132, 0.86, 0.82],
        [3, 228, 0.83, 0.94],
        [4, 310, 0.85, 0.76]
    ]) {
        const a = (angDeg * Math.PI) / 180;
        const r = L.rPlateWell * radFrac;
        const bub = makeMesh(`pudding_syrup_bubble_${bi}`, bubGeo, matGlaze);
        bub.position.set(Math.cos(a) * r, L.plateWellY + 0.011 * S, Math.sin(a) * r);
        bub.scale.set(sc, sc * 0.65, sc);
        animGroup.add(bub);
    }
    bubGeo.dispose();

    // 9. Sculpted asymmetric caramel drip rivulets (structure knob)
    if (hasCaramelDrips) {
        const dripBeadGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
        const dripDefs = [
            { angDeg: 14, dropFrac: 0.76, thick: 0.0075 },
            { angDeg: 62, dropFrac: 0.48, thick: 0.0068 },
            { angDeg: 118, dropFrac: 0.82, thick: 0.0080 },
            { angDeg: 172, dropFrac: 0.56, thick: 0.0070 },
            { angDeg: 224, dropFrac: 0.74, thick: 0.0074 },
            { angDeg: 278, dropFrac: 0.44, thick: 0.0065 },
            { angDeg: 326, dropFrac: 0.68, thick: 0.0076 }
        ];
        for (let i = 0; i < dripDefs.length; i++) {
            const d = dripDefs[i];
            const a = (d.angDeg * Math.PI) / 180;
            const c = Math.cos(a), s = Math.sin(a);
            const yTop = L.custardBaseY + L.custardH * 0.82;
            const yBot = L.custardBaseY + L.custardH * (1 - d.dropFrac);
            const pts = [];
            const radii = [];
            for (let k = 0; k <= 5; k++) {
                const t = k / 5;
                const y = yTop + (yBot - yTop) * t;
                const r = evalCustardR(y) + 0.0045 * S;
                const wiggle = Math.sin(t * Math.PI) * 0.004 * S * (i % 2 === 0 ? 1 : -1);
                pts.push([c * r - s * wiggle, y, s * r + c * wiggle]);
                radii.push(d.thick * S * (0.95 - 0.25 * t + 0.20 * Math.pow(t, 2)));
            }
            const dripGeo = makeTaperedTube(pts, radii, 10, 6, { profile: 'round' });
            animGroup.add(makeMesh(`pudding_caramel_drip_${i + 1}`, dripGeo, matGlaze));
            dripGeo.dispose();

            const tipPt = pts[pts.length - 1];
            const bead = makeMesh(`pudding_caramel_bead_${i + 1}`, dripBeadGeo, matGlaze);
            bead.position.set(tipPt[0], tipPt[1] - 0.002 * S, tipPt[2]);
            bead.scale.set(0.95, 1.25, 0.95);
            animGroup.add(bead);
        }
        dripBeadGeo.dispose();
    }

    // 10. Whipped cream rosette, glossy cherry, mint leaves & crisp wafer (structure knob)
    if (hasCreamAndCherry) {
        const creamBaseY = glazeTopY - 0.005 * S;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 + 0.15;
            const lobeGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.0, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.05, seed: i + 11 });
            const lobe = makeMesh(`pudding_cream_lobe_${i + 1}`, lobeGeo, matCream);
            lobe.position.set(Math.cos(a) * L.rCreamRing, creamBaseY + 0.012 * S, Math.sin(a) * L.rCreamRing);
            lobe.rotation.set((rand() - 0.5) * 0.12, a, (rand() - 0.5) * 0.12);
            animGroup.add(lobe);
            lobeGeo.dispose();
        }

        const swirlPeakGeo = makeLatheProfile([
            [0, creamBaseY],
            [0.036 * S, creamBaseY],
            [0.030 * S, creamBaseY + 0.018 * S],
            [0.018 * S, creamBaseY + 0.034 * S],
            [0.006 * S, creamBaseY + 0.044 * S],
            [0, creamBaseY + 0.048 * S]
        ], 14);
        animGroup.add(markNamedPart(makeMesh('pudding_cream_swirl', swirlPeakGeo, matCream)));
        swirlPeakGeo.dispose();

        const cherryPos = [0.008 * S, creamBaseY + 0.052 * S, 0.006 * S];
        const cherryGeo = makeSmoothBlob(L.rCherry, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.04, scaleY: 0.94, scaleZ: 1.02, seed: 42 });
        const cherryMesh = makeMesh('pudding_cherry_fruit', cherryGeo, matCherry);
        cherryMesh.position.set(cherryPos[0], cherryPos[1], cherryPos[2]);
        animGroup.add(markNamedPart(cherryMesh));
        cherryGeo.dispose();

        const stemGeo = makeTaperedTube([
            [cherryPos[0], cherryPos[1] + L.rCherry * 0.72, cherryPos[2]],
            [cherryPos[0] + 0.010 * S, cherryPos[1] + L.rCherry * 1.75, cherryPos[2] - 0.006 * S],
            [cherryPos[0] + 0.028 * S, cherryPos[1] + L.rCherry * 2.25, cherryPos[2] - 0.012 * S]
        ], [0.0032 * S, 0.0026 * S, 0.0038 * S], 10, 6);
        animGroup.add(makeMesh('pudding_cherry_stem', stemGeo, matMint));
        stemGeo.dispose();

        const leafGeo = makeCurvedPatch(0.026 * S, 0.046 * S, 0.004 * S, 0.25, 0.45, { segX: 4, segY: 5, oval: 0.88 });
        const leaf1 = makeMesh('pudding_mint_leaf_1', leafGeo, matMint);
        leaf1.position.set(-0.028 * S, creamBaseY + 0.026 * S, 0.020 * S);
        leaf1.rotation.set(-0.85, -0.55, 0.40);
        animGroup.add(leaf1);

        const leaf2 = makeMesh('pudding_mint_leaf_2', leafGeo, matMint);
        leaf2.position.set(-0.036 * S, creamBaseY + 0.020 * S, -0.008 * S);
        leaf2.rotation.set(-0.95, -1.75, -0.28);
        animGroup.add(leaf2);
        leafGeo.dispose();

        const waferGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.082 * S, 0.011 * S, 0.004 * S, 2, 2.3));
        const wafer = makeMesh('pudding_wafer_biscuit', waferGeo, matWafer);
        wafer.position.set(-0.034 * S, creamBaseY + 0.024 * S, -0.024 * S);
        wafer.rotation.set(-0.22, 0.48, 0.34);
        animGroup.add(markNamedPart(wafer));
        waferGeo.dispose();
    }

    // 11. Sculpted silver cafe dessert spoon resting asymmetrically on right saucer rim
    const spoonHandleGeo = makeTaperedTube([
        [0.118 * S, L.plateRimY + 0.014 * S, 0.068 * S],
        [0.145 * S, L.plateRimY + 0.017 * S, 0.015 * S],
        [0.158 * S, L.plateRimY + 0.022 * S, -0.056 * S],
        [0.162 * S, L.plateRimY + 0.026 * S, -0.105 * S]
    ], [0.0055 * S, 0.0050 * S, 0.0062 * S, 0.0082 * S], 12, 6, { profile: 'strap', aspect: 0.45 });
    animGroup.add(markNamedPart(makeMesh('pudding_spoon_handle', spoonHandleGeo, matSilver)));
    spoonHandleGeo.dispose();

    const spoonBowlGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.02, freq: 2.0, scaleX: 0.85, scaleY: 0.28, scaleZ: 1.32, seed: 7 });
    const spoonBowl = makeMesh('pudding_spoon_bowl', spoonBowlGeo, matSilver);
    spoonBowl.position.set(0.112 * S, L.plateRimY + 0.012 * S, 0.088 * S);
    spoonBowl.rotation.set(0.08, 0.36, 0.06);
    animGroup.add(spoonBowl);
    spoonBowlGeo.dispose();

    const spoonFinialGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const spoonFinial = makeMesh('pudding_spoon_finial', spoonFinialGeo, matGold);
    spoonFinial.position.set(0.162 * S, L.plateRimY + 0.026 * S, -0.109 * S);
    animGroup.add(spoonFinial);
    spoonFinialGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.46, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pudding_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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