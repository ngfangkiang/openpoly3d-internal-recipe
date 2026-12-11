// Asset: fresh_garden_salad_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'fresh_garden_salad_bowl',
    name: 'Fresh Garden Salad Bowl',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['salad', 'bowl', 'food', 'healthy', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bowlStyle: { type: 'select', group: 'style', default: 'artisan_wood', options: ['artisan_wood', 'ceramic_cream', 'terracotta_glazed'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toppingFill: { type: 'number', group: 'proportion', default: 0.85, min: 0.55, max: 1.15, step: 0.10 },
        hasTossingServers: { type: 'boolean', group: 'structure', default: true },
        hasAvocadoAndEgg: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Garden Harvest Bowl',
            values: { bowlStyle: 'artisan_wood', accentColor: '', toppingFill: 0.85, hasTossingServers: true, hasAvocadoAndEgg: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Crisp Side Salad',
            values: { bowlStyle: 'ceramic_cream', accentColor: '', toppingFill: 0.55, hasTossingServers: false, hasAvocadoAndEgg: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Family Feast Salad',
            values: { bowlStyle: 'artisan_wood', accentColor: '#E53935', toppingFill: 1.15, hasTossingServers: true, hasAvocadoAndEgg: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Candlelit Bistro Bowl',
            values: { bowlStyle: 'ceramic_cream', accentColor: '#FF9E2C', toppingFill: 0.90, hasTossingServers: true, hasAvocadoAndEgg: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Terracotta Chef Bowl',
            values: { bowlStyle: 'terracotta_glazed', accentColor: '#D84315', toppingFill: 0.75, hasTossingServers: false, hasAvocadoAndEgg: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['artisan_soup_bowl', 'glazed_ramen_bowl', 'picnic_fruit_basket', 'wooden_cutting_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeCurvedPatch,
        makeTaperedTube, makeRoundedBox, makeBeveledExtrude, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bowlStyle = pick(options.bowlStyle, ['artisan_wood', 'ceramic_cream', 'terracotta_glazed'], 'artisan_wood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const toppingFill = clamp(options.toppingFill, 0.55, 1.15, 0.85);
    const hasTossingServers = options.hasTossingServers !== undefined ? Boolean(options.hasTossingServers) : true;
    const hasAvocadoAndEgg = options.hasAvocadoAndEgg !== undefined ? Boolean(options.hasAvocadoAndEgg) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ bowlStyle, accentColor, toppingFill, hasTossingServers, hasAvocadoAndEgg, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        artisan_wood: {
            bowl: '#9C6B3F',
            bowlRough: 0.70,
            bowlMicro: 'wood',
            trim: '#D4A24C',
            tomato: '#E53935',
            dressing: '#F2B830',
            badgeBg: '#6E4726',
            badgeInk: '#FFF6E5'
        },
        ceramic_cream: {
            bowl: '#F5EFE2',
            bowlRough: 0.34,
            bowlMicro: 'stone',
            trim: '#3B8C5A',
            tomato: '#E83F38',
            dressing: '#FF9E2C',
            badgeBg: '#2E6F40',
            badgeInk: '#FFF6E5'
        },
        terracotta_glazed: {
            bowl: '#C56642',
            bowlRough: 0.56,
            bowlMicro: 'stone',
            trim: '#E2C285',
            tomato: '#D9382E',
            dressing: '#F5B041',
            badgeBg: '#5A3A22',
            badgeInk: '#FFF6E5'
        }
    };
    const pal = PALETTES[bowlStyle] || PALETTES.artisan_wood;
    const tomatoHex = resolveHex(accentColor, pal.tomato);
    const dressingHex = resolveHex(accentColor, pal.dressing);

    const L = strictLayout({
        S,
        toppingFill,
        hasTossingServers,
        hasAvocadoAndEgg,
        rFoot: 0.098 * S,
        rBelly: 0.172 * S,
        rRim: 0.186 * S,
        bowlH: 0.132 * S,
        wallT: 0.017 * S,
        innerBotY: 0.024 * S,
        moundCenterY: (0.072 + 0.036 * toppingFill) * S,
        moundTopY: (0.118 + 0.062 * toppingFill) * S,
        rMound: 0.154 * S,
        rTomato: 0.023 * S,
        rCucumber: 0.030 * S,
        rRadish: 0.025 * S,
        rEgg: 0.032 * S,
        rYolk: 0.016 * S,
        rMedallion: 0.026 * S
    });

    const matBowl = makeMat('mat_bowl_main', 'wood_natural', {
        color: pal.bowl,
        roughness: pal.bowlRough,
        metalness: 0.02,
        microKind: pal.bowlMicro,
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_bowl_trim', 'metal_hardware', {
        color: pal.trim,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matLettuceBase = makeMat('mat_lettuce_base', 'organic_skin', {
        color: '#4E9F3D',
        roughness: 0.54,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matLettuceBright = makeMat('mat_lettuce_bright', 'organic_skin', {
        color: '#76C043',
        roughness: 0.48,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matTomato = makeMat('mat_tomato_skin', 'organic_skin', {
        color: tomatoHex,
        roughness: 0.14,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matStem = makeMat('mat_stem_green', 'organic_skin', {
        color: '#2E6F40',
        roughness: 0.62,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matCucumberRind = makeMat('mat_cucumber_rind', 'organic_skin', {
        color: '#2E7D32',
        roughness: 0.42,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matCucumberFlesh = makeMat('mat_cucumber_flesh', 'organic_skin', {
        color: '#C8E6A0',
        roughness: 0.28,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matRadish = makeMat('mat_radish_ring', 'organic_skin', {
        color: '#C93B6B',
        roughness: 0.32,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matAvocadoFlesh = makeMat('mat_avocado_flesh', 'organic_skin', {
        color: '#A5C954',
        roughness: 0.40,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matAvocadoSkin = makeMat('mat_avocado_skin', 'organic_skin', {
        color: '#2C4A22',
        roughness: 0.72,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matEggWhite = makeMat('mat_egg_white', 'organic_skin', {
        color: '#FFF9F0',
        roughness: 0.24,
        metalness: 0.02,
        aoMode: 'warm'
    });
    const matEggYolk = makeMat('mat_egg_yolk', 'organic_skin', {
        color: '#FF9E2C',
        roughness: 0.15,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matCrouton = makeMat('mat_crouton_crust', 'wood_natural', {
        color: '#C88D48',
        roughness: 0.84,
        metalness: 0.0,
        microKind: 'cork',
        aoMode: 'warm'
    });
    const matServerWood = makeMat('mat_server_wood', 'wood_natural', {
        color: '#B57F4A',
        roughness: 0.72,
        metalness: 0.02,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matDressing = makeMat('mat_dressing_glaze', 'emissive_core', {
        color: dressingHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: dressingHex,
        emissiveIntensity: nightMode ? 0.92 : 0.0,
        dayEmissive: dressingHex,
        dayEmissiveIntensity: 0.0,
        nightEmissive: dressingHex,
        nightEmissiveIntensity: 0.92,
        nightUseAccent: true
    });

    const badgeDecalMat = makeCanvasDecal('mat_bowl_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.badgeBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#76C043';
        ctx.beginPath();
        ctx.ellipse(cx - w * 0.07, cy - h * 0.06, w * 0.13, h * 0.07, -0.55, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(cx + w * 0.08, cy - h * 0.06, w * 0.13, h * 0.07, 0.55, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = pal.badgeInk;
        ctx.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', cx, cy + h * 0.18, w * 0.68);
    }, {
        size: 256,
        roughness: 0.42,
        metalness: 0.08,
        clipCircle: true,
        transparent: true,
        dayEmissive: pal.trim,
        dayEmissiveIntensity: 0.0,
        nightEmissive: '#FF9E2C',
        nightEmissiveIntensity: 0.35
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.bowlStyle] || PALETTES.artisan_wood;
        const tom = rHex(applied.accentColor, p.tomato);
        const drs = rHex(applied.accentColor, p.dressing);
        if (matByName.mat_bowl_main) {
            matByName.mat_bowl_main.color.set(p.bowl);
            setBasePbr(matByName.mat_bowl_main, { roughness: p.bowlRough, metalness: 0.02 });
        }
        if (matByName.mat_bowl_trim) matByName.mat_bowl_trim.color.set(p.trim);
        if (matByName.mat_tomato_skin) matByName.mat_tomato_skin.color.set(tom);
        if (matByName.mat_dressing_glaze) {
            matByName.mat_dressing_glaze.color.set(drs);
            setDayEmissive(matByName.mat_dressing_glaze, drs, 0.0);
            setNightEmissive(matByName.mat_dressing_glaze, drs, 0.92);
        }
    });

    // 1. Primary Turned Hollow Bowl (watertight lathe profile)
    const bowlProfile = [
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 1.03, 0.012 * S],
        [L.rFoot * 0.98, 0.018 * S],
        [L.rBelly * 0.84, L.bowlH * 0.32],
        [L.rBelly, L.bowlH * 0.64],
        [L.rRim, L.bowlH * 0.93],
        [L.rRim * 0.992, L.bowlH],
        [L.rRim - L.wallT * 0.45, L.bowlH + 0.004 * S],
        [L.rRim - L.wallT, L.bowlH * 0.95],
        [L.rBelly - L.wallT * 1.08, L.bowlH * 0.60],
        [L.rFoot * 0.76, L.innerBotY + 0.014 * S],
        [0, L.innerBotY]
    ];
    const bowlGeo = makeLatheProfile(bowlProfile, 26);
    const bowlMesh = markNamedPart(makeMesh('salad_bowl_body', bowlGeo, matBowl));
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    // Decorative brass/glazed foot collar (stepped outward to prevent coplanar overlap)
    const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFoot * 1.01, 0.003 * S],
        [L.rFoot * 1.08, 0.005 * S],
        [L.rFoot * 1.08, 0.015 * S],
        [L.rFoot * 1.01, 0.017 * S]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('salad_bowl_foot_ring', footRingGeo, matTrim)));
    footRingGeo.dispose();

    // Front medallion plaque + circular crest decal
    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMedallion, 0],
        [L.rMedallion * 0.96, 0.009 * S],
        [0, 0.010 * S]
    ], 16));
    const medallionMesh = markNamedPart(makeMesh('salad_bowl_medallion', medallionGeo, matTrim));
    medallionMesh.rotation.x = Math.PI * 0.5 + 0.24;
    medallionMesh.position.set(0, L.bowlH * 0.56, L.rBelly * 0.965);
    animGroup.add(medallionMesh);
    medallionGeo.dispose();

    mountSurfaceDecal('salad_bowl_crest_decal', medallionMesh, badgeDecalMat, [L.rMedallion * 1.65, L.rMedallion * 1.65], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045
    });

    // 2. Sculpted Salad Greens Bed (recessed core mound + 9 ruffled organic leaves)
    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: 14,
        hSeg: 10,
        amp: 0.14,
        freq: 3.1,
        scaleX: 1.0,
        scaleY: 0.44 * toppingFill,
        scaleZ: 1.0,
        seed: 17
    });
    const moundMesh = markNamedPart(makeMesh('salad_greens_mound', moundGeo, matLettuceBase));
    moundMesh.position.set(0, L.moundCenterY, 0);
    animGroup.add(moundMesh);
    moundGeo.dispose();

    const leafGeo = makeCurvedPatch(0.095 * S, 0.105 * S, 0.008 * S, 0.022 * S, 0.018 * S, { segX: 5, segY: 5, oval: 0.85 });
    for (let i = 0; i < 9; i++) {
        const ang = (i / 9) * Math.PI * 2 + (rand() - 0.5) * 0.22;
        const ringR = (i % 2 === 0 ? 0.105 : 0.068) * S;
        const leafMat = i % 2 === 0 ? matLettuceBright : matLettuceBase;
        const leaf = makeMesh(`lettuce_leaf_${i + 1}`, leafGeo, leafMat);
        const yOff = L.bowlH * (0.78 + (i % 3) * 0.08) + (toppingFill - 0.85) * 0.045 * S;
        leaf.position.set(Math.cos(ang) * ringR, yOff, Math.sin(ang) * ringR);
        leaf.rotation.set(
            -0.55 - (i % 2) * 0.28 + (rand() - 0.5) * 0.14,
            -ang + Math.PI * 0.5 + (rand() - 0.5) * 0.20,
            (rand() - 0.5) * 0.25
        );
        const leafScale = 0.88 + (i % 3) * 0.12;
        leaf.scale.set(leafScale, leafScale, 1.0);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    // Helper to evaluate mound surface height for embedded toppings
    const evalMoundY = (x, z) => {
        const d = Math.min(1, Math.hypot(x, z) / (L.rMound * 1.05));
        return L.moundCenterY + (L.moundTopY - L.moundCenterY) * Math.cos(d * Math.PI * 0.48);
    };

    // 3. Glossy Cherry Tomatoes (5) + Green Calyx Stems
    const tomatoGeo = makeSmoothBlob(L.rTomato, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.2, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.02, seed: 31 });
    const stemGeo = makeLatheProfile([[0, 0], [0.008 * S, 0.002 * S], [0.003 * S, 0.008 * S], [0, 0.010 * S]], 6);
    const tomatoCoords = [
        [-0.072, 0.064],
        [0.082, 0.048],
        [-0.018, 0.098],
        [0.058, -0.078],
        [-0.086, -0.044]
    ];
    for (let i = 0; i < tomatoCoords.length; i++) {
        const tx = tomatoCoords[i][0] * S;
        const tz = tomatoCoords[i][1] * S;
        const ty = evalMoundY(tx, tz) + L.rTomato * 0.32;
        const tom = makeMesh(`cherry_tomato_${i + 1}`, tomatoGeo, matTomato);
        tom.position.set(tx, ty, tz);
        tom.rotation.set((rand() - 0.5) * 0.45, rand() * Math.PI * 2, (rand() - 0.5) * 0.45);
        animGroup.add(tom);

        const stem = makeMesh(`cherry_tomato_stem_${i + 1}`, stemGeo, matStem);
        stem.position.set(tx, ty + L.rTomato * 0.78, tz);
        stem.rotation.set(tom.rotation.x * 0.6, tom.rotation.y, tom.rotation.z * 0.6);
        animGroup.add(stem);
    }
    tomatoGeo.dispose();
    stemGeo.dispose();

    // 4. Crisp Cucumber Slices (4)
    const cucOuterGeo = makeLatheProfile([
        [0, 0], [L.rCucumber, 0], [L.rCucumber, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const cucInnerGeo = makeLatheProfile([
        [0, 0.008 * S], [L.rCucumber * 0.84, 0.008 * S], [L.rCucumber * 0.84, 0.0125 * S], [0, 0.0125 * S]
    ], 14);
    const cucCoords = [
        [0.095, -0.018, 0.42, -0.25],
        [-0.095, 0.015, 0.35, 0.32],
        [0.022, -0.098, -0.45, 0.18],
        [-0.045, -0.086, -0.38, -0.28]
    ];
    for (let i = 0; i < cucCoords.length; i++) {
        const cx = cucCoords[i][0] * S;
        const cz = cucCoords[i][1] * S;
        const cy = evalMoundY(cx, cz) + 0.008 * S;
        const sliceRind = makeMesh(`cucumber_slice_${i + 1}`, cucOuterGeo, matCucumberRind);
        sliceRind.position.set(cx, cy, cz);
        sliceRind.rotation.set(cucCoords[i][2], rand() * Math.PI, cucCoords[i][3]);
        animGroup.add(sliceRind);

        const sliceFlesh = makeMesh(`cucumber_flesh_${i + 1}`, cucInnerGeo, matCucumberFlesh);
        sliceFlesh.position.copy(sliceRind.position);
        sliceFlesh.rotation.copy(sliceRind.rotation);
        animGroup.add(sliceFlesh);
    }
    cucOuterGeo.dispose();
    cucInnerGeo.dispose();

    // 5. Crisp Red Onion / Radish Arcs (3)
    const onionPts = [];
    for (let k = 0; k <= 6; k++) {
        const a = -1.1 + (k / 6) * 2.2;
        onionPts.push([Math.cos(a) * L.rRadish, Math.sin(k * 0.5) * 0.003 * S, Math.sin(a) * L.rRadish]);
    }
    const onionGeo = makeTaperedTube(onionPts, 0.0048 * S, 10, 6, { profile: 'strap' });
    const onionCoords = [
        [-0.045, 0.042, 0.3],
        [0.048, 0.022, -1.2],
        [-0.008, -0.045, 2.1]
    ];
    for (let i = 0; i < onionCoords.length; i++) {
        const ox = onionCoords[i][0] * S;
        const oz = onionCoords[i][1] * S;
        const oy = evalMoundY(ox, oz) + 0.012 * S;
        const ring = makeMesh(`radish_onion_arc_${i + 1}`, onionGeo, matRadish);
        ring.position.set(ox, oy, oz);
        ring.rotation.set(0.22, onionCoords[i][2], -0.18);
        animGroup.add(ring);
    }
    onionGeo.dispose();

    // 6. Glossy Honey-Vinaigrette Drizzle Ribbons (2) — localized night shimmer accent
    for (let d = 0; d < 2; d++) {
        const drizzlePts = [];
        const phase = d * 1.45;
        for (let k = 0; k <= 8; k++) {
            const u = k / 8;
            const x = (-0.095 + u * 0.19) * S * (d === 0 ? 1 : -0.85);
            const z = Math.sin(u * Math.PI * 2.1 + phase) * 0.055 * S + (d === 0 ? 0.02 : -0.025) * S;
            const y = evalMoundY(x, z) + 0.013 * S;
            drizzlePts.push([x, y, z]);
        }
        const drizzleGeo = makeTaperedTube(drizzlePts, 0.0042 * S, 14, 6, { profile: 'ribbon' });
        animGroup.add(markNamedPart(makeMesh(`dressing_drizzle_${d + 1}`, drizzleGeo, matDressing, false)));
        drizzleGeo.dispose();
    }

    // 7. Structure Knob A: Sliced Avocado Fan, Soft-Boiled Egg Halves & Toasted Croutons
    if (hasAvocadoAndEgg) {
        const avoPts2D = [
            [-0.036 * S, 0],
            [-0.022 * S, 0.018 * S],
            [0.020 * S, 0.020 * S],
            [0.038 * S, 0.004 * S],
            [0.022 * S, -0.008 * S],
            [-0.018 * S, -0.009 * S]
        ];
        const avoFleshGeo = makeBeveledExtrude(avoPts2D, 0.010 * S, 0.0025 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 });
        const avoSkinGeo = makeRoundedBox(0.072 * S, 0.006 * S, 0.011 * S, 0.002 * S, 1, 2.3);
        for (let i = 0; i < 3; i++) {
            const ax = (-0.052 + i * 0.016) * S;
            const az = (-0.022 - i * 0.016) * S;
            const ay = evalMoundY(ax, az) + 0.014 * S;
            const slice = makeMesh(`avocado_slice_${i + 1}`, avoFleshGeo, matAvocadoFlesh);
            slice.position.set(ax, ay, az);
            slice.rotation.set(0.35 + i * 0.08, 0.65 - i * 0.22, -0.18);
            animGroup.add(slice);

            const skin = makeMesh(`avocado_skin_${i + 1}`, avoSkinGeo, matAvocadoSkin);
            skin.position.set(ax, ay - 0.007 * S, az);
            skin.rotation.copy(slice.rotation);
            animGroup.add(skin);
        }
        avoFleshGeo.dispose();
        avoSkinGeo.dispose();

        // Soft-boiled egg halves (2)
        const eggWhiteGeo = makeLatheProfile([
            [0, 0],
            [L.rEgg * 0.72, 0.002 * S],
            [L.rEgg, 0.012 * S],
            [L.rEgg * 0.94, 0.018 * S],
            [0, 0.018 * S]
        ], 14, [1.0, 1.0, 1.28]);
        const eggYolkGeo = makeLatheProfile([
            [0, 0.014 * S],
            [L.rYolk, 0.015 * S],
            [L.rYolk * 0.85, 0.025 * S],
            [0, 0.028 * S]
        ], 12);
        const eggPlacements = [
            [0.032, 0.042, 0.28, -0.35, 0.12],
            [-0.012, 0.006, 0.16, 0.52, -0.15]
        ];
        for (let i = 0; i < eggPlacements.length; i++) {
            const ex = eggPlacements[i][0] * S;
            const ez = eggPlacements[i][1] * S;
            const ey = evalMoundY(ex, ez) + 0.008 * S;
            const eWhite = markNamedPart(makeMesh(`egg_white_half_${i + 1}`, eggWhiteGeo, matEggWhite));
            eWhite.position.set(ex, ey, ez);
            eWhite.rotation.set(eggPlacements[i][2], eggPlacements[i][3], eggPlacements[i][4]);
            animGroup.add(eWhite);

            const eYolk = makeMesh(`egg_yolk_half_${i + 1}`, eggYolkGeo, matEggYolk);
            eYolk.position.copy(eWhite.position);
            eYolk.rotation.copy(eWhite.rotation);
            animGroup.add(eYolk);
        }
        eggWhiteGeo.dispose();
        eggYolkGeo.dispose();

        // Toasted herb croutons (4)
        const croutonGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, 2.3);
        const croutonCoords = [
            [0.068, 0.012],
            [-0.056, 0.072],
            [0.018, -0.056],
            [-0.072, -0.012]
        ];
        for (let i = 0; i < croutonCoords.length; i++) {
            const crx = croutonCoords[i][0] * S;
            const crz = croutonCoords[i][1] * S;
            const cry = evalMoundY(crx, crz) + 0.010 * S;
            const crouton = makeMesh(`toasted_crouton_${i + 1}`, croutonGeo, matCrouton);
            crouton.position.set(crx, cry, crz);
            crouton.rotation.set((rand() - 0.5) * 0.5, rand() * Math.PI, (rand() - 0.5) * 0.5);
            animGroup.add(crouton);
        }
        croutonGeo.dispose();
    }

    // 8. Structure Knob B: Twin Asymmetric Wooden Tossing Servers resting over rear rim
    if (hasTossingServers) {
        const serverSpecs = [
            { tag: 'spoon', xBase: 0.052, zBase: -0.048, xTip: 0.165, zTip: -0.175, yTip: 0.255 },
            { tag: 'fork', xBase: 0.018, zBase: -0.068, xTip: 0.088, zTip: -0.215, yTip: 0.242 }
        ];
        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.011 * S, 0.016 * S], [0, 0.016 * S]
        ], 10));
        const scoopGeo = makeCurvedPatch(0.052 * S, 0.072 * S, 0.008 * S, 0.014 * S, 0.010 * S, { segX: 4, segY: 4, oval: 0.9 });

        for (let i = 0; i < serverSpecs.length; i++) {
            const sp = serverSpecs[i];
            const p0 = [sp.xBase * S, L.bowlH * 0.72, sp.zBase * S];
            const p1 = [(sp.xBase + sp.xTip) * 0.5 * S, L.bowlH * 1.18, (sp.zBase + sp.zTip) * 0.5 * S];
            const p2 = [sp.xTip * S, sp.yTip * S, sp.zTip * S];
            const handleGeo = makeTaperedTube([p0, p1, p2], [0.007 * S, 0.009 * S, 0.0115 * S], 10, 6, { profile: 'strap' });
            animGroup.add(markNamedPart(makeMesh(`salad_server_${sp.tag}_handle`, handleGeo, matServerWood)));
            handleGeo.dispose();

            const scoop = makeMesh(`salad_server_${sp.tag}_head`, scoopGeo, matServerWood);
            scoop.position.set(p0[0], p0[1] + 0.006 * S, p0[2]);
            scoop.rotation.set(0.68, -0.55 - i * 0.32, 0.15);
            animGroup.add(scoop);

            const ferrule = makeMesh(`salad_server_${sp.tag}_ferrule`, ferruleGeo, matTrim);
            ferrule.position.set(p2[0], p2[1], p2[2]);
            ferrule.rotation.set(-0.62, 0.45 - i * 0.25, -0.35);
            animGroup.add(ferrule);
        }
        ferruleGeo.dispose();
        scoopGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bowlH * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_salad_bowl_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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