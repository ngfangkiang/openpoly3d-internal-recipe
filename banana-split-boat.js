// Asset: banana_split_boat | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi

export const meta = {
    id: 'banana_split_boat',
    name: 'Banana Split Boat',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'tabletop_prop'],
    sceneTags: ['food', 'dessert', 'ice_cream', 'banana_split', 'sundae', 'diner', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavorTheme: { type: 'select', group: 'style', default: 'classic_neapolitan', options: ['classic_neapolitan', 'berry_parfait', 'matcha_caramel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scoopCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        boatLength: { type: 'number', group: 'proportion', default: 0.46, min: 0.36, max: 0.56, step: 0.04 },
        hasWaferAndSpoon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Diner Split',
            values: { flavorTheme: 'classic_neapolitan', accentColor: '', scoopCount: 3, boatLength: 0.46, hasWaferAndSpoon: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Sundae Boat',
            values: { flavorTheme: 'classic_neapolitan', accentColor: '', scoopCount: 2, boatLength: 0.36, hasWaferAndSpoon: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Royal 4-Scoop Feast',
            values: { flavorTheme: 'berry_parfait', accentColor: '', scoopCount: 4, boatLength: 0.56, hasWaferAndSpoon: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Midnight Matcha Glow',
            values: { flavorTheme: 'matcha_caramel', accentColor: '#FF9E2C', scoopCount: 3, boatLength: 0.48, hasWaferAndSpoon: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Berry Parfait Quad',
            values: { flavorTheme: 'berry_parfait', accentColor: '#FF3B6B', scoopCount: 4, boatLength: 0.52, hasWaferAndSpoon: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['retro_diner_milkshake', 'waffle_ice_cream_cone', 'strawberry_shortcake_slice', 'diner_counter_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavorTheme = pick(options.flavorTheme, ['classic_neapolitan', 'berry_parfait', 'matcha_caramel'], 'classic_neapolitan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scoopCount = clampInt(options.scoopCount, 2, 4, 3);
    const boatLength = clamp(options.boatLength, 0.36, 0.56, 0.46);
    const hasWaferAndSpoon = options.hasWaferAndSpoon !== undefined ? Boolean(options.hasWaferAndSpoon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavorTheme, accentColor, scoopCount, boatLength, hasWaferAndSpoon, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const THEMES = {
        classic_neapolitan: {
            dish: '#D8F1F5', dishTrim: '#8FD3F4',
            scoops: ['#FFF6E0', '#FF9EB5', '#6B3E26', '#A8E0B4'],
            syrup: '#3D1E10', cherry: '#D62839', star: '#FFB830',
            sprinkles: ['#FF5C8A', '#4CC9F0', '#FFD166']
        },
        berry_parfait: {
            dish: '#FCE4EC', dishTrim: '#F48FB1',
            scoops: ['#FFF0F5', '#E85D88', '#9D4EDD', '#FFCAD4'],
            syrup: '#7B1E3A', cherry: '#E63946', star: '#FF5C8A',
            sprinkles: ['#FFD166', '#90E0EF', '#FF99C8']
        },
        matcha_caramel: {
            dish: '#EEF5E4', dishTrim: '#A5C882',
            scoops: ['#74A553', '#FFF5DC', '#C88D4B', '#588157'],
            syrup: '#A45A1A', cherry: '#D62839', star: '#FF9E2C',
            sprinkles: ['#FFF5DC', '#E09F3E', '#90BE6D']
        }
    };
    const pal = THEMES[flavorTheme] || THEMES.classic_neapolitan;
    const cherryHex = resolveHex(accentColor, pal.cherry);
    const starHex = resolveHex(accentColor, pal.star);

    const boatLen = boatLength * S;
    const halfL = boatLen * 0.5;
    const boatW = 0.195 * S;
    const boatH = 0.072 * S;
    const pedestalH = 0.038 * S;
    const wallThick = 0.011 * S;
    const troughFloorY = pedestalH + wallThick;
    const rScoop = Math.min(0.056 * S, (boatLen * 0.70) / (scoopCount * 1.62));

    const L = strictLayout({
        S, boatLen, halfL, boatW, boatH, pedestalH, wallThick, troughFloorY,
        rScoop, rBanana: 0.024 * S, rCherry: 0.017 * S, rWafer: 0.0085 * S,
        rPedestalX: halfL * 0.56, rPedestalZ: boatW * 0.38,
        scoopCenterY: troughFloorY + rScoop * 0.88,
        rimTopY: pedestalH + boatH
    });

    const matDish = makeMat('mat_boat_dish', 'primary_surface', {
        color: pal.dish, roughness: 0.24, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.14
    });
    const matDishTrim = makeMat('mat_boat_trim', 'secondary_trim', {
        color: pal.dishTrim, roughness: 0.28, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.18
    });
    const matMetal = makeMat('mat_diner_metal', 'metal_hardware', {
        color: '#C8D3DF', roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBanana = makeMat('mat_banana_flesh', 'organic_skin', {
        color: '#FFE88A', roughness: 0.60, metalness: 0.0, aoMode: 'warm'
    });
    const matBananaEdge = makeMat('mat_banana_edge', 'organic_skin', {
        color: '#E6B84C', roughness: 0.68, metalness: 0.0, aoMode: 'warm'
    });
    const matWhipped = makeMat('mat_whipped_cream', 'organic_skin', {
        color: '#FFFBF2', roughness: 0.58, metalness: 0.0, aoMode: 'warm'
    });
    const matSyrup = makeMat('mat_syrup_glaze', 'cloth_accent', {
        color: pal.syrup, roughness: 0.12, metalness: 0.04, clearcoat: 0.90, clearcoatRoughness: 0.08
    });
    const matCherry = makeMat('mat_cherry_gloss', 'glass_clear', {
        color: cherryHex, roughness: 0.10, metalness: 0.06, clearcoat: 0.92, clearcoatRoughness: 0.08
    });
    const matStem = makeMat('mat_cherry_stem', 'wood_natural', {
        color: '#4F772D', roughness: 0.72, metalness: 0.0
    });
    const matWafer = makeMat('mat_wafer_biscuit', 'wood_natural', {
        color: '#D49A5A', roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
    });
    const matNuts = makeMat('mat_crushed_nuts', 'stone_mineral', {
        color: '#C9985A', roughness: 0.84, metalness: 0.0, aoMode: 'warm'
    });
    const matStarCore = makeMat('mat_sugar_star', 'emissive_core', {
        color: starHex, roughness: 0.18, metalness: 0.12,
        emissive: starHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: starHex, dayEmissiveIntensity: 0.22,
        nightEmissive: starHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matScoops = pal.scoops.map((hex, i) => makeMat(`mat_scoop_${i + 1}`, 'organic_skin', {
        color: hex, roughness: 0.68, metalness: 0.0, aoMode: 'warm'
    }));
    const matSprinkles = pal.sprinkles.map((hex, i) => makeMat(`mat_sprinkle_${i + 1}`, 'cloth_accent', {
        color: hex, roughness: 0.26, metalness: 0.04
    }));

    const matDinerBadge = makeCanvasDecal('mat_diner_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D62839';
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#D62839';
        ctx.font = `900 ${Math.round(w * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SPLIT', cx, cy - h * 0.05, w * 0.62);
        ctx.fillStyle = '#D4A24C';
        ctx.font = `700 ${Math.round(w * 0.11)}px sans-serif`;
        ctx.fillText('★ DELUXE ★', cx, cy + h * 0.16, w * 0.64);
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = THEMES[applied.flavorTheme] || THEMES.classic_neapolitan;
        const cHex = rHex(applied.accentColor, p.cherry);
        const sHex = rHex(applied.accentColor, p.star);
        if (matByName.mat_boat_dish) matByName.mat_boat_dish.color.set(p.dish);
        if (matByName.mat_boat_trim) matByName.mat_boat_trim.color.set(p.dishTrim);
        if (matByName.mat_syrup_glaze) matByName.mat_syrup_glaze.color.set(p.syrup);
        if (matByName.mat_cherry_gloss) matByName.mat_cherry_gloss.color.set(cHex);
        p.scoops.forEach((hex, idx) => {
            if (matByName[`mat_scoop_${idx + 1}`]) matByName[`mat_scoop_${idx + 1}`].color.set(hex);
        });
        p.sprinkles.forEach((hex, idx) => {
            if (matByName[`mat_sprinkle_${idx + 1}`]) matByName[`mat_sprinkle_${idx + 1}`].color.set(hex);
        });
        if (matByName.mat_sugar_star) {
            matByName.mat_sugar_star.color.set(sHex);
            setDayEmissive(matByName.mat_sugar_star, sHex, 0.22);
            setNightEmissive(matByName.mat_sugar_star, sHex, 1.35);
        }
    });

    // 1. Primary: Pedestal Base & Sculpted Hollow Fluted Boat Dish
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [1.0, 0], [1.04, 0.009 * S], [0.92, 0.016 * S],
        [0.64, 0.026 * S], [0.76, L.pedestalH + 0.008 * S], [0, L.pedestalH + 0.008 * S]
    ], 18, [L.rPedestalX, 1.0, L.rPedestalZ]));
    animGroup.add(markNamedPart(makeMesh('boat_pedestal_foot', pedGeo, matDish)));
    pedGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.62, 0.022 * S], [0.74, 0.025 * S], [0.74, 0.034 * S], [0.62, 0.036 * S]
    ], 16, [L.rPedestalX, 1.0, L.rPedestalZ]));
    animGroup.add(makeMesh('boat_pedestal_collar', collarGeo, matMetal));
    collarGeo.dispose();

    const hw = L.boatW * 0.5;
    const h = L.boatH;
    const wt = L.wallThick;
    const boatProfile = [
        [0, 0],
        [0.006 * S, -hw * 0.72],
        [h * 0.48, -hw * 0.96],
        [h, -hw * 1.06],
        [h, -hw * 0.86],
        [h * 0.46, -hw * 0.78],
        [wt, -hw * 0.54],
        [wt, 0],
        [wt, hw * 0.54],
        [h * 0.46, hw * 0.78],
        [h, hw * 0.86],
        [h, hw * 1.06],
        [h * 0.48, hw * 0.96],
        [0.006 * S, hw * 0.72]
    ];

    const hullPts = [];
    const hullStations = [];
    const hullSegs = 8;
    for (let i = 0; i <= hullSegs; i++) {
        const t = i / hullSegs;
        const u = t * 2 - 1;
        const absU = Math.abs(u);
        const x = u * L.halfL;
        const liftY = L.pedestalH + Math.pow(absU, 2.4) * 0.032 * S;
        const wScale = Math.max(0.22, Math.sqrt(Math.max(0.04, 1 - Math.pow(absU, 2.6) * 0.92)));
        const hScale = 1.0 - Math.pow(absU, 3.0) * 0.24;
        hullPts.push([x, liftY, 0]);
        hullStations.push({ t, profile: boatProfile, scaleX: hScale, scaleY: wScale });
    }
    const hullGeo = bakeConvexEdgeHighlight(makeLoftSurface(hullPts, hullStations, {
        tubularSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    }));
    const boatHullMesh = markNamedPart(makeMesh('boat_hull_shell', hullGeo, matDish));
    animGroup.add(boatHullMesh);
    hullGeo.dispose();

    const rimPts = [];
    const rimSteps = 24;
    for (let i = 0; i < rimSteps; i++) {
        const ang = (i / rimSteps) * Math.PI * 2;
        const u = Math.cos(ang);
        const absU = Math.abs(u);
        const wScale = Math.max(0.22, Math.sqrt(Math.max(0.04, 1 - Math.pow(absU, 2.6) * 0.92)));
        const hScale = 1.0 - Math.pow(absU, 3.0) * 0.24;
        const liftY = L.pedestalH + Math.pow(absU, 2.4) * 0.032 * S;
        rimPts.push([u * L.halfL * 0.985, liftY + L.boatH * hScale, Math.sin(ang) * hw * 0.98 * wScale]);
    }
    const rimGeo = makeTaperedTube(rimPts, 0.0085 * S, 24, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('boat_rim_beads', rimGeo, matDishTrim)));
    rimGeo.dispose();

    for (const sideSgn of [1, -1]) {
        const tag = sideSgn > 0 ? 'f' : 'b';
        for (let r = -2; r <= 2; r++) {
            if (r === 0) continue;
            const u = r * 0.30;
            const absU = Math.abs(u);
            const wScale = Math.sqrt(Math.max(0.08, 1 - Math.pow(absU, 2.6) * 0.92));
            const hScale = 1.0 - Math.pow(absU, 3.0) * 0.24;
            const liftY = L.pedestalH + Math.pow(absU, 2.4) * 0.032 * S;
            const ribPts = [
                [u * L.halfL, liftY + 0.010 * S, sideSgn * hw * 0.72 * wScale],
                [u * L.halfL, liftY + L.boatH * 0.48 * hScale, sideSgn * hw * 0.97 * wScale],
                [u * L.halfL, liftY + L.boatH * 0.92 * hScale, sideSgn * hw * 1.03 * wScale]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.005 * S, 0.007 * S, 0.0055 * S], 6, 6);
            animGroup.add(makeMesh(`boat_rib_${tag}_${r + 3}`, ribGeo, matDishTrim));
            ribGeo.dispose();
        }
        const plaqueGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.005 * S], [0.028 * S, -0.005 * S], [0.030 * S, 0.003 * S], [0.025 * S, 0.006 * S], [0, 0.006 * S]
        ], 14));
        plaqueGeo.rotateX(sideSgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
        const plaque = makeMesh(`boat_emblem_plaque_${tag}`, plaqueGeo, matMetal);
        plaque.position.set(0, L.pedestalH + L.boatH * 0.50, sideSgn * (hw * 0.96 + 0.003 * S));
        animGroup.add(plaque);
        plaqueGeo.dispose();

        mountSurfaceDecal(`boat_emblem_decal_${tag}`, plaque, matDinerBadge, [0.044 * S, 0.044 * S], {
            face: sideSgn > 0 ? '+z' : '-z', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    // 2. Primary: Twin Split Banana Halves Flanking Front & Back
    for (const sideSgn of [1, -1]) {
        const tag = sideSgn > 0 ? 'front' : 'back';
        const bSpan = L.halfL * 0.86;
        const bPts = [];
        const bStations = [];
        const bCount = 6;
        for (let i = 0; i <= bCount; i++) {
            const t = i / bCount;
            const u = t * 2 - 1;
            const archY = L.troughFloorY + L.rBanana * 0.62 + Math.pow(Math.abs(u), 2.1) * 0.042 * S;
            const zCurve = sideSgn * (L.boatW * 0.29 - Math.pow(Math.abs(u), 2.2) * 0.022 * S);
            const taper = 1.0 - Math.pow(Math.abs(u), 2.6) * 0.58;
            bPts.push([u * bSpan, archY, zCurve]);
            bStations.push({
                t, profile: 'd_trim',
                scaleX: L.rBanana * 0.92 * taper,
                scaleY: L.rBanana * 1.18 * taper,
                twistDeg: sideSgn * 22
            });
        }
        const bGeo = makeLoftSurface(bPts, bStations, {
            tubularSeg: 14, radialSeg: 10, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        animGroup.add(markNamedPart(makeMesh(`banana_half_${tag}`, bGeo, matBanana)));
        bGeo.dispose();

        for (const endSgn of [-1, 1]) {
            const endPt = endSgn < 0 ? bPts[0] : bPts[bPts.length - 1];
            const tipGeo = makeSmoothBlob(0.009 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.3, scaleY: 0.8, scaleZ: 0.9, seed: 11 + endSgn });
            const tip = makeMesh(`banana_tip_${tag}_${endSgn < 0 ? 'l' : 'r'}`, tipGeo, matBananaEdge);
            tip.position.set(endPt[0] + endSgn * 0.005 * S, endPt[1] + 0.004 * S, endPt[2]);
            animGroup.add(tip);
            tipGeo.dispose();
        }
    }

    // 3. Primary & Secondary: Ice Cream Scoops, Glossy Syrup, Whipped Cream & Cherries
    const scoopSpacing = L.rScoop * 1.62;
    const firstScoopX = -((scoopCount - 1) * scoopSpacing) * 0.5;
    let centerTopY = L.scoopCenterY + L.rScoop * 1.55;
    let centerX = 0;

    for (let i = 0; i < scoopCount; i++) {
        const sx = firstScoopX + i * scoopSpacing;
        const sz = (rand() - 0.5) * 0.008 * S;
        const sy = L.scoopCenterY + (i === Math.floor(scoopCount * 0.5) ? 0.008 * S : 0);
        const scoopMat = matScoops[i % matScoops.length];

        const scoopGeo = makeSmoothBlob(L.rScoop, {
            wSeg: 14, hSeg: 10, amp: 0.075, freq: 3.1,
            scaleX: 1.04, scaleY: 0.94, scaleZ: 1.02, seed: 31 + i * 17
        });
        const scoopMesh = markNamedPart(makeMesh(`icecream_scoop_${i + 1}`, scoopGeo, scoopMat));
        scoopMesh.position.set(sx, sy, sz);
        animGroup.add(scoopMesh);
        scoopGeo.dispose();

        const curlCount = 6;
        const curlGeo = makeSmoothBlob(L.rScoop * 0.34, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.1, seed: 70 + i });
        for (let c = 0; c < curlCount; c++) {
            const ang = (c / curlCount) * Math.PI * 2 + i * 0.4;
            const curl = makeMesh(`scoop_${i + 1}_curl_${c + 1}`, curlGeo, scoopMat);
            curl.position.set(
                sx + Math.cos(ang) * L.rScoop * 0.82,
                sy - L.rScoop * 0.48,
                sz + Math.sin(ang) * L.rScoop * 0.80
            );
            animGroup.add(curl);
        }
        curlGeo.dispose();

        const syrupCapGeo = makeSmoothBlob(L.rScoop * 0.84, {
            wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.8,
            scaleX: 1.06, scaleY: 0.58, scaleZ: 1.04, seed: 101 + i * 13
        });
        const syrupCap = makeMesh(`syrup_cap_${i + 1}`, syrupCapGeo, matSyrup);
        syrupCap.position.set(sx, sy + L.rScoop * 0.44, sz);
        animGroup.add(syrupCap);
        syrupCapGeo.dispose();

        for (let d = 0; d < 3; d++) {
            const dAng = d * 2.1 + i * 0.9 + 0.4;
            const cosA = Math.cos(dAng), sinA = Math.sin(dAng);
            const dripPts = [
                [sx + cosA * L.rScoop * 0.52, sy + L.rScoop * 0.68, sz + sinA * L.rScoop * 0.52],
                [sx + cosA * L.rScoop * 0.94, sy + L.rScoop * 0.34, sz + sinA * L.rScoop * 0.94],
                [sx + cosA * L.rScoop * 1.01, sy - L.rScoop * 0.04, sz + sinA * L.rScoop * 1.01]
            ];
            const dripGeo = makeTaperedTube(dripPts, [0.008 * S, 0.0065 * S, 0.009 * S], 8, 6);
            animGroup.add(makeMesh(`syrup_drip_${i + 1}_${d + 1}`, dripGeo, matSyrup));
            dripGeo.dispose();
        }

        const swirlBaseY = sy + L.rScoop * 0.78;
        const swirlH = L.rScoop * 0.76;
        const swirlGeo = makeLatheProfile([
            [0, 0], [L.rScoop * 0.58, 0], [L.rScoop * 0.62, swirlH * 0.24],
            [L.rScoop * 0.44, swirlH * 0.42], [L.rScoop * 0.48, swirlH * 0.62],
            [L.rScoop * 0.28, swirlH * 0.80], [L.rScoop * 0.12, swirlH * 0.96], [0, swirlH]
        ], 12);
        const swirlMesh = markNamedPart(makeMesh(`whipped_swirl_${i + 1}`, swirlGeo, matWhipped));
        swirlMesh.position.set(sx, swirlBaseY, sz);
        swirlMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
        animGroup.add(swirlMesh);
        swirlGeo.dispose();

        const cherryY = swirlBaseY + swirlH + L.rCherry * 0.42;
        const cherryGeo = makeSmoothBlob(L.rCherry, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.94, scaleZ: 1.05, seed: 200 + i });
        const cherryMesh = markNamedPart(makeMesh(`cherry_${i + 1}`, cherryGeo, matCherry));
        cherryMesh.position.set(sx, cherryY, sz);
        animGroup.add(cherryMesh);
        cherryGeo.dispose();

        const stemLean = (i % 2 === 0 ? 1 : -1) * 0.016 * S;
        const stemGeo = makeTaperedTube([
            [sx, cherryY + L.rCherry * 0.65, sz],
            [sx + stemLean * 0.45, cherryY + L.rCherry + 0.022 * S, sz - 0.006 * S],
            [sx + stemLean, cherryY + L.rCherry + 0.036 * S, sz - 0.014 * S]
        ], [0.0022 * S, 0.0018 * S, 0.0026 * S], 8, 6);
        animGroup.add(makeMesh(`cherry_stem_${i + 1}`, stemGeo, matStem));
        stemGeo.dispose();

        if (i === Math.floor(scoopCount * 0.5)) {
            centerTopY = swirlBaseY + swirlH * 0.82;
            centerX = sx;
        }

        // Tertiary: Sprinkles & Crushed Nuts
        const sprGeo = makeRoundedBox(0.011 * S, 0.0038 * S, 0.0038 * S, 0.0016 * S, 1, 2.2);
        for (let sp = 0; sp < 4; sp++) {
            const spAng = sp * 1.57 + i * 0.7 + rand() * 0.4;
            const rOnScoop = L.rScoop * 0.72;
            const spr = makeMesh(`sprinkle_${i + 1}_${sp + 1}`, sprGeo, matSprinkles[(i + sp) % matSprinkles.length]);
            spr.position.set(
                sx + Math.cos(spAng) * rOnScoop,
                sy + L.rScoop * 0.56 + (rand() - 0.5) * 0.008 * S,
                sz + Math.sin(spAng) * rOnScoop
            );
            spr.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
            animGroup.add(spr);
        }
        sprGeo.dispose();

        const nutGeo = makeFaceted(makeSmoothBlob(0.0055 * S, { wSeg: 6, hSeg: 5, amp: 0.18, seed: 300 + i }));
        for (let nt = 0; nt < 3; nt++) {
            const nAng = nt * 2.1 + i * 1.1 + 0.3;
            const nut = makeMesh(`nut_crumb_${i + 1}_${nt + 1}`, nutGeo, matNuts);
            nut.position.set(
                sx + Math.cos(nAng) * L.rScoop * 0.58,
                sy + L.rScoop * 0.68,
                sz + Math.sin(nAng) * L.rScoop * 0.58
            );
            nut.rotation.set(rand() * 2, rand() * 2, rand() * 2);
            animGroup.add(nut);
        }
        nutGeo.dispose();
    }

    // 4. Energy Core: Glowing Sugar-Star Cocktail Pick (Localized Night Accent <= 10%)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [centerX + 0.026 * S, centerTopY + 0.018 * S, -0.022 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const pickStemGeo = makeTaperedTube([[0, -0.036 * S, 0], [0, 0.014 * S, 0]], 0.0022 * S, 6, 6);
    corePivot.add(makeMesh('star_pick_stem', pickStemGeo, matMetal));
    pickStemGeo.dispose();

    const starPts = [];
    for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2 + Math.PI * 0.5;
        const rad = k % 2 === 0 ? 0.022 * S : 0.0095 * S;
        starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 2 }));
    const starMesh = markNamedPart(makeMesh('star_pick_gem', starGeo, matStarCore));
    starMesh.position.set(0, 0.024 * S, 0);
    corePivot.add(starMesh);
    starGeo.dispose();

    // 5. Optional Structure: Rolled Wafer Sticks & Retro Diner Sundae Spoon
    if (hasWaferAndSpoon) {
        const waferBaseX = firstScoopX + (scoopCount - 1) * scoopSpacing + L.rScoop * 0.26;
        const waferConfigs = [
            { dx: 0, dz: -0.018 * S, rx: -0.28, rz: -0.44, len: 0.115 * S },
            { dx: 0.018 * S, dz: -0.030 * S, rx: -0.38, rz: -0.62, len: 0.098 * S }
        ];
        waferConfigs.forEach((wc, idx) => {
            const wGeo = makeLatheProfile([
                [0, 0], [L.rWafer, 0], [L.rWafer * 1.04, wc.len * 0.5],
                [L.rWafer, wc.len], [L.rWafer * 0.55, wc.len], [L.rWafer * 0.55, wc.len * 0.88], [0, wc.len * 0.88]
            ], 12);
            const wafer = markNamedPart(makeMesh(`wafer_stick_${idx + 1}`, wGeo, matWafer));
            wafer.position.set(waferBaseX + wc.dx, L.scoopCenterY + L.rScoop * 0.36, wc.dz);
            wafer.rotation.set(wc.rx, 0.25 * idx, wc.rz);
            animGroup.add(wafer);
            wGeo.dispose();

            const stripeGeo = makeLatheProfile([
                [L.rWafer * 1.02, wc.len * 0.36], [L.rWafer * 1.12, wc.len * 0.38],
                [L.rWafer * 1.12, wc.len * 0.52], [L.rWafer * 1.02, wc.len * 0.54]
            ], 12);
            const stripe = makeMesh(`wafer_stripe_${idx + 1}`, stripeGeo, matSyrup);
            stripe.position.copy(wafer.position);
            stripe.rotation.copy(wafer.rotation);
            animGroup.add(stripe);
            stripeGeo.dispose();
        });

        const spoonOriginX = -L.halfL * 0.62;
        const spoonPts = [
            [spoonOriginX + 0.048 * S, L.troughFloorY + 0.032 * S, 0.016 * S],
            [spoonOriginX - 0.012 * S, L.rimTopY + 0.014 * S, 0.048 * S],
            [spoonOriginX - 0.072 * S, L.rimTopY + 0.046 * S, 0.076 * S]
        ];
        const spoonHandleGeo = makeTaperedTube(spoonPts, [0.0045 * S, 0.0042 * S, 0.0068 * S], 10, 8, { profile: 'strap', aspect: 0.45 });
        animGroup.add(markNamedPart(makeMesh('diner_spoon_handle', spoonHandleGeo, matMetal)));
        spoonHandleGeo.dispose();

        const spoonBowlGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.35, scaleY: 0.32, scaleZ: 0.85, seed: 404 });
        const spoonBowl = markNamedPart(makeMesh('diner_spoon_bowl', spoonBowlGeo, matMetal));
        spoonBowl.position.set(spoonOriginX + 0.056 * S, L.troughFloorY + 0.028 * S, 0.012 * S);
        spoonBowl.rotation.set(0.18, -0.45, -0.35);
        animGroup.add(spoonBowl);
        spoonBowlGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.rimTopY + L.rScoop * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_banana_split_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}