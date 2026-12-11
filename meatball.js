// Asset: meatball | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi glazed herb meatball dish on ceramic bistro plate with sauce pool, parmesan shavings, and optional bamboo skewer flag.

export const meta = {
    id: 'meatball',
    name: 'Glazed Herb Meatball',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['meatball', 'food', 'meal', 'culinary', 'dish', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        sauceStyle: { type: 'select', group: 'style', default: 'marinara', options: ['marinara', 'swedish_gravy', 'teriyaki_glaze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        meatballCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasSkewerAndHerb: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Marinara Trio', values: { sauceStyle: 'marinara', accentColor: '', meatballCount: 3, hasSkewerAndHerb: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Glazed Bite', values: { sauceStyle: 'teriyaki_glaze', accentColor: '', meatballCount: 1, hasSkewerAndHerb: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Feast Stack', values: { sauceStyle: 'marinara', accentColor: '', meatballCount: 4, hasSkewerAndHerb: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Warm Bistro Supper', values: { sauceStyle: 'swedish_gravy', accentColor: '#FF9E2C', meatballCount: 3, hasSkewerAndHerb: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Nordic Gravy Duo', values: { sauceStyle: 'swedish_gravy', accentColor: '', meatballCount: 2, hasSkewerAndHerb: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['spaghetti_bowl', 'tomato_soup_bowl', 'garlic_bread_slice', 'herb_roast_skewer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeRoundedBox,
        makeTaperedTube, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, inferPropVfxRoleProfile, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const sauceStyle = pick(options.sauceStyle, ['marinara', 'swedish_gravy', 'teriyaki_glaze'], 'marinara');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const meatballCount = clampInt(options.meatballCount, 1, 4, 3);
    const hasSkewerAndHerb = options.hasSkewerAndHerb !== undefined ? Boolean(options.hasSkewerAndHerb) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ sauceStyle, accentColor, meatballCount, hasSkewerAndHerb, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        marinara: {
            meat: '#7A4126', sear: '#4A2413', sauce: '#B92B20',
            plate: '#F5EDE1', rim: '#C93B4B', herb: '#3E9B47',
            cheese: '#F6E5B2', berry: '#D92B3A', ember: '#FF9E2C'
        },
        swedish_gravy: {
            meat: '#6E3C23', sear: '#422214', sauce: '#C69660',
            plate: '#EEF3F7', rim: '#2F6FD6', herb: '#469B56',
            cheese: '#FFF6E5', berry: '#C41E3A', ember: '#FF9E2C'
        },
        teriyaki_glaze: {
            meat: '#65311B', sear: '#3B1A0D', sauce: '#5E2012',
            plate: '#EAE2D3', rim: '#3B8C5A', herb: '#52A84B',
            cheese: '#F4DFB0', berry: '#E04832', ember: '#FF9E2C'
        }
    };
    const pal = PALETTES[sauceStyle] || PALETTES.marinara;
    const accentHex = resolveHex(accentColor, pal.ember);

    const rBallVal = meatballCount === 1 ? 0.086 * S : (meatballCount === 2 ? 0.072 * S : 0.062 * S);
    const L = strictLayout({
        S,
        meatballCount,
        rPlate: 0.185 * S,
        rFoot: 0.116 * S,
        rWell: 0.134 * S,
        plateWellY: 0.016 * S,
        plateRimY: 0.036 * S,
        sauceTopY: 0.026 * S,
        rSauce: 0.120 * S,
        rBall: rBallVal,
        rBerry: 0.020 * S,
        rSkewer: 0.0045 * S,
        centerY: 0.095 * S
    });

    const matPlate = makeMat('mat_plate_ceramic', 'secondary_trim', {
        color: pal.plate, roughness: 0.28, metalness: 0.04, aoMode: 'warm'
    });
    const matPlateRim = makeMat('mat_plate_rim', 'cloth_accent', {
        color: pal.rim, roughness: 0.34, metalness: 0.04, aoMode: 'warm'
    });
    const matMeat = makeMat('mat_meatball_body', 'organic_skin', {
        color: pal.meat, roughness: 0.74, metalness: 0.02,
        microKind: 'cork', normalScale: 0.55, aoMode: 'warm'
    });
    const matSear = makeMat('mat_meatball_sear', 'organic_skin', {
        color: pal.sear, roughness: 0.84, metalness: 0.0, aoMode: 'warm'
    });
    const matSauce = makeMat('mat_sauce_glaze', 'primary_surface', {
        color: pal.sauce, roughness: 0.14, metalness: 0.04,
        clearcoat: 0.72, clearcoatRoughness: 0.12, aoMode: 'warm'
    });
    const matHerb = makeMat('mat_herb_leaf', 'organic_skin', {
        color: pal.herb, roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matCheese = makeMat('mat_parmesan_flake', 'organic_skin', {
        color: pal.cheese, roughness: 0.68, metalness: 0.0, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_garnish_berry', 'primary_surface', {
        color: pal.berry, roughness: 0.16, metalness: 0.04,
        clearcoat: 0.65, clearcoatRoughness: 0.14, aoMode: 'warm'
    });
    const matSkewer = makeMat('mat_bamboo_skewer', 'wood_natural', {
        color: '#D7B57E', roughness: 0.74, metalness: 0.0, microKind: 'wood', aoMode: 'warm'
    });
    const matBadgeBrass = makeMat('mat_bistro_badge', 'emissive_core', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.15 : 0.0,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.0,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });

    const flagDecalMat = makeCanvasDecal('mat_skewer_flag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.rim;
        ctx.lineWidth = 10;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = pal.rim;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.38, w * 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CHEF', w * 0.5, h * 0.74, w * 0.76);
    }, { width: 256, height: 192, roughness: 0.58, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.sauceStyle] || PALETTES.marinara;
        const glow = rHex(applied.accentColor, p.ember);
        if (matByName.mat_plate_ceramic) matByName.mat_plate_ceramic.color.set(p.plate);
        if (matByName.mat_plate_rim) matByName.mat_plate_rim.color.set(p.rim);
        if (matByName.mat_meatball_body) matByName.mat_meatball_body.color.set(p.meat);
        if (matByName.mat_meatball_sear) matByName.mat_meatball_sear.color.set(p.sear);
        if (matByName.mat_sauce_glaze) matByName.mat_sauce_glaze.color.set(p.sauce);
        if (matByName.mat_herb_leaf) matByName.mat_herb_leaf.color.set(p.herb);
        if (matByName.mat_parmesan_flake) matByName.mat_parmesan_flake.color.set(p.cheese);
        if (matByName.mat_garnish_berry) matByName.mat_garnish_berry.color.set(p.berry);
        if (matByName.mat_bistro_badge) {
            setDayEmissive(matByName.mat_bistro_badge, glow, 0.0);
            setNightEmissive(matByName.mat_bistro_badge, glow, 1.15);
        }
    });

    // 1. Ceramic Bistro Plate (watertight lathe + rim stripe + foot ring + front bistro medallion)
    const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.004 * S],
        [L.rFoot * 0.90, 0.004 * S],
        [L.rFoot, 0],
        [L.rFoot * 1.08, 0.005 * S],
        [L.rPlate * 0.96, L.plateRimY * 0.68],
        [L.rPlate, L.plateRimY * 0.94],
        [L.rPlate * 0.96, L.plateRimY],
        [L.rWell * 1.08, L.plateRimY * 0.86],
        [L.rWell, L.plateWellY],
        [0, L.plateWellY]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('plate_ceramic_body', plateGeo, matPlate)));
    plateGeo.dispose();

    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rPlate * 0.88, L.plateRimY - 0.002 * S],
        [L.rPlate * 0.985, L.plateRimY + 0.0025 * S],
        [L.rPlate * 1.006, L.plateRimY - 0.002 * S],
        [L.rPlate * 0.96, L.plateRimY - 0.006 * S]
    ], 24));
    animGroup.add(makeMesh('plate_rim_stripe', rimBandGeo, matPlateRim));
    rimBandGeo.dispose();

    const footRingGeo = makeLatheProfile([
        [L.rFoot * 0.88, 0.001 * S],
        [L.rFoot * 1.03, 0.001 * S],
        [L.rFoot * 1.03, 0.006 * S],
        [L.rFoot * 0.88, 0.006 * S]
    ], 20);
    animGroup.add(makeMesh('plate_foot_ring', footRingGeo, matPlateRim));
    footRingGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.010 * S, 0.014 * S, 0.003 * S, 2, 2.4));
    const badgeMesh = makeMesh('plate_bistro_medallion', badgeGeo, matBadgeBrass);
    badgeMesh.position.set(0, L.plateRimY + 0.001 * S, L.rPlate * 0.91);
    badgeMesh.rotation.x = 0.16;
    animGroup.add(badgeMesh);
    badgeGeo.dispose();

    // 2. Glossy Sauce Pool & Inner Swirl
    const sauceGeo = makeSmoothBlob(L.rSauce, {
        wSeg: 20, hSeg: 10, amp: 0.07, freq: 3.1,
        scaleX: 1.02, scaleY: 0.11, scaleZ: 0.98, seed: 11
    });
    const sauceMesh = markNamedPart(makeMesh('sauce_pool_main', sauceGeo, matSauce));
    sauceMesh.position.set(0, L.plateWellY + 0.005 * S, 0);
    animGroup.add(sauceMesh);
    sauceGeo.dispose();

    const swirlPts = [];
    for (let i = 0; i <= 14; i++) {
        const t = i / 14;
        const ang = t * Math.PI * 1.75 + 0.4;
        const rad = (0.045 + 0.055 * t) * S;
        swirlPts.push([Math.cos(ang) * rad, L.sauceTopY + 0.001 * S, Math.sin(ang) * rad]);
    }
    const swirlGeo = makeTaperedTube(swirlPts, [0.004 * S, 0.007 * S, 0.003 * S], 14, 6, { profile: 'round' });
    animGroup.add(makeMesh('sauce_pool_swirl', swirlGeo, matSauce));
    swirlGeo.dispose();

    // 3. Sculpted Hero Meatballs (1..4) with Glaze Caps, Drips, Sear Flecks & Parmesan
    const yBase = L.sauceTopY + L.rBall * 0.72;
    const ballPositions = [];
    if (L.meatballCount === 1) {
        ballPositions.push([0, yBase, 0]);
    } else if (L.meatballCount === 2) {
        ballPositions.push([-0.058 * S, yBase, 0.014 * S], [0.058 * S, yBase, -0.014 * S]);
    } else {
        const rTri = L.rBall * 0.94;
        ballPositions.push(
            [-rTri * 0.88, yBase, rTri * 0.50],
            [rTri * 0.88, yBase, rTri * 0.46],
            [0.004 * S, yBase, -rTri * 0.92]
        );
        if (L.meatballCount >= 4) {
            ballPositions.push([0, yBase + L.rBall * 1.32, 0.004 * S]);
        }
    }

    const searGeo = new THREE.SphereGeometry(0.0075 * S, 6, 5);
    const flakeGeo = makeRoundedBox(0.018 * S, 0.004 * S, 0.011 * S, 0.0015 * S, 1, 2.3);

    for (let i = 0; i < ballPositions.length; i++) {
        const [bx, by, bz] = ballPositions[i];
        const ballGeo = makeSmoothBlob(L.rBall, {
            wSeg: 18, hSeg: 14, amp: 0.075, freq: 2.8,
            scaleX: 1.04, scaleY: 0.92, scaleZ: 1.02, seed: 31 + i * 17
        });
        const ballMesh = markNamedPart(makeMesh(`meatball_hero_${i + 1}`, ballGeo, matMeat));
        ballMesh.position.set(bx, by, bz);
        ballMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI * 2, (rand() - 0.5) * 0.14);
        animGroup.add(ballMesh);
        ballGeo.dispose();

        // Glossy top glaze cap draped over crown
        const glazeGeo = makeSmoothBlob(L.rBall * 0.68, {
            wSeg: 14, hSeg: 10, amp: 0.09, freq: 3.2,
            scaleX: 1.05, scaleY: 0.34, scaleZ: 1.02, seed: 73 + i * 13
        });
        const glazeMesh = makeMesh(`meatball_glaze_cap_${i + 1}`, glazeGeo, matSauce);
        glazeMesh.position.set(bx, by + L.rBall * 0.72, bz);
        animGroup.add(glazeMesh);
        glazeGeo.dispose();

        // Sculpted sauce drips running down sides into the pool
        const dripCount = L.meatballCount === 1 ? 3 : 2;
        for (let d = 0; d < dripCount; d++) {
            const ang = (i * 2.1 + d * (Math.PI * 2 / dripCount)) + 0.35;
            const c = Math.cos(ang), s = Math.sin(ang);
            const rSurf = L.rBall * 0.94;
            const dripPts = [
                [bx + c * L.rBall * 0.42, by + L.rBall * 0.80, bz + s * L.rBall * 0.42],
                [bx + c * rSurf * 0.96, by + L.rBall * 0.40, bz + s * rSurf * 0.96],
                [bx + c * rSurf * 1.01, by - L.rBall * 0.12, bz + s * rSurf * 1.01],
                [bx + c * rSurf * 0.86, Math.max(L.sauceTopY - 0.004 * S, by - L.rBall * 0.62), bz + s * rSurf * 0.86]
            ];
            const dripGeo = makeTaperedTube(dripPts, [0.006 * S, 0.0075 * S, 0.0055 * S, 0.008 * S], 10, 6, { profile: 'round' });
            animGroup.add(makeMesh(`meatball_sauce_drip_${i + 1}_${d + 1}`, dripGeo, matSauce));
            dripGeo.dispose();
        }

        // Caramelized sear flecks embedded on surface
        const searCount = L.meatballCount === 1 ? 4 : 2;
        for (let k = 0; k < searCount; k++) {
            const az = (i * 1.7 + k * 1.65) + 0.2;
            const el = 0.25 + (k % 2) * 0.42;
            const rS = L.rBall * 0.93;
            const searMesh = makeMesh(`meatball_sear_fleck_${i + 1}_${k + 1}`, searGeo, matSear);
            searMesh.position.set(
                bx + Math.cos(az) * Math.cos(el) * rS,
                by + Math.sin(el) * rS * 0.92,
                bz + Math.sin(az) * Math.cos(el) * rS
            );
            searMesh.scale.set(1.2, 0.55, 1.0);
            animGroup.add(searMesh);
        }

        // Grated parmesan / sesame shavings resting on glaze cap
        const flakeCount = L.meatballCount === 1 ? 4 : 2;
        for (let f = 0; f < flakeCount; f++) {
            const az = (i * 2.3 + f * 1.9) + 0.6;
            const rad = L.rBall * (0.20 + (f % 2) * 0.24);
            const flake = makeMesh(`meatball_parmesan_${i + 1}_${f + 1}`, flakeGeo, matCheese);
            flake.position.set(
                bx + Math.cos(az) * rad,
                by + L.rBall * 0.89 - rad * 0.22,
                bz + Math.sin(az) * rad
            );
            flake.rotation.set((rand() - 0.5) * 0.35, az + 0.5, (rand() - 0.5) * 0.35);
            animGroup.add(flake);
        }
    }
    searGeo.dispose();
    flakeGeo.dispose();

    // 4. Always-Present Side Garnish Berries / Cherry Tomatoes nestled in sauce pool
    const berrySpecs = [
        [0.095 * S, L.sauceTopY + L.rBerry * 0.55, 0.064 * S],
        [-0.092 * S, L.sauceTopY + L.rBerry * 0.55, -0.068 * S]
    ];
    const calyxGeo = makeRoundedBox(0.012 * S, 0.005 * S, 0.012 * S, 0.0015 * S, 1, 2.2);
    for (let b = 0; b < berrySpecs.length; b++) {
        const [gx, gy, gz] = berrySpecs[b];
        const bGeo = makeSmoothBlob(L.rBerry, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleY: 0.90, seed: 91 + b * 7 });
        const bMesh = makeMesh(`garnish_berry_${b + 1}`, bGeo, matBerry);
        bMesh.position.set(gx, gy, gz);
        animGroup.add(bMesh);
        bGeo.dispose();

        const calyx = makeMesh(`garnish_berry_calyx_${b + 1}`, calyxGeo, matHerb);
        calyx.position.set(gx, gy + L.rBerry * 0.82, gz);
        calyx.rotation.y = b * 0.8 + 0.3;
        animGroup.add(calyx);
    }
    calyxGeo.dispose();

    // 5. Optional Fresh Basil Leaves & Bamboo Cocktail Skewer with Bistro Flag
    if (hasSkewerAndHerb) {
        const leafGeo = makeCurvedPatch(0.056 * S, 0.036 * S, 0.004 * S, 0.32, 0.16, { segX: 6, segY: 5, oval: 0.86 });
        const leafSpecs = [
            { pos: [-0.088 * S, L.sauceTopY + 0.014 * S, 0.072 * S], rot: [-1.18, 0.65, 0.25] },
            { pos: [0.084 * S, L.sauceTopY + 0.015 * S, -0.074 * S], rot: [-1.22, -2.35, -0.18] },
            { pos: [-0.015 * S, L.sauceTopY + 0.018 * S, 0.102 * S], rot: [-1.12, 0.12, -0.22] }
        ];
        for (let l = 0; l < leafSpecs.length; l++) {
            const lf = makeMesh(`garnish_basil_leaf_${l + 1}`, leafGeo, matHerb);
            lf.position.set(...leafSpecs[l].pos);
            lf.rotation.set(...leafSpecs[l].rot);
            animGroup.add(lf);
        }
        leafGeo.dispose();

        const topBall = ballPositions[ballPositions.length - 1];
        const skBase = [topBall[0] + 0.012 * S, L.plateWellY + 0.006 * S, topBall[2] - 0.008 * S];
        const skTop = [topBall[0] - 0.032 * S, topBall[1] + L.rBall * 2.15, topBall[2] + 0.014 * S];
        const skGeo = makeTaperedTube([skBase, skTop], [L.rSkewer * 0.85, L.rSkewer], 10, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('skewer_bamboo_shaft', skGeo, matSkewer)));
        skGeo.dispose();

        const olivePos = [
            skBase[0] + (skTop[0] - skBase[0]) * 0.72,
            skBase[1] + (skTop[1] - skBase[1]) * 0.72,
            skBase[2] + (skTop[2] - skBase[2]) * 0.72
        ];
        const oliveGeo = makeSmoothBlob(0.022 * S, { wSeg: 12, hSeg: 10, amp: 0.05, freq: 2.4, scaleX: 1.0, scaleY: 0.86, scaleZ: 1.0, seed: 123 });
        const oliveMesh = makeMesh('skewer_tomato_pearl', oliveGeo, matBerry);
        oliveMesh.position.set(...olivePos);
        animGroup.add(oliveMesh);
        oliveGeo.dispose();

        const flagW = 0.072 * S;
        const flagH = 0.048 * S;
        const flagD = 0.007 * S;
        const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(flagW, flagH, flagD, 0.002 * S, 2, 2.4));
        const flagMesh = markNamedPart(makeMesh('skewer_bistro_flag', flagGeo, matSkewer));
        flagMesh.position.set(skTop[0] + flagW * 0.44, skTop[1] - flagH * 0.25, skTop[2]);
        flagMesh.rotation.z = 0.14;
        animGroup.add(flagMesh);
        flagGeo.dispose();

        mountSurfaceDecal('skewer_flag_decal_front', flagMesh, flagDecalMat, [flagW * 0.88, flagH * 0.86], {
            face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
        mountSurfaceDecal('skewer_flag_decal_back', flagMesh, flagDecalMat, [flagW * 0.88, flagH * 0.86], {
            face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_meatball_plate', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}