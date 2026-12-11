// Asset: toast | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Culinary Pickup: Stacked Artisan Toast with Toppings, Ceramic Plate & Butter Knife
// Archetype: loot_pickup | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'toast',
    name: 'Golden Buttered Toast',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['toast', 'bread', 'breakfast', 'butter', 'food', 'bakery', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        toastLevel: { type: 'select', group: 'style', default: 'golden', options: ['light', 'golden', 'artisan_dark'] },
        toppingStyle: { type: 'select', group: 'structure', default: 'butter_pat', options: ['butter_pat', 'berry_jam', 'sunny_egg'] },
        sliceCount: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        hasPlate: { type: 'boolean', group: 'structure', default: true },
        hasGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Buttered Toast', values: { toastLevel: 'golden', toppingStyle: 'butter_pat', sliceCount: 2, hasPlate: true, hasGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Quick Snack Slice', values: { toastLevel: 'light', toppingStyle: 'butter_pat', sliceCount: 1, hasPlate: false, hasGarnish: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Cafe Stack', values: { toastLevel: 'artisan_dark', toppingStyle: 'sunny_egg', sliceCount: 3, hasPlate: true, hasGarnish: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Midnight Honey Berry Toast', values: { toastLevel: 'golden', toppingStyle: 'berry_jam', sliceCount: 2, hasPlate: true, hasGarnish: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Sunny Egg Toast', values: { toastLevel: 'golden', toppingStyle: 'sunny_egg', sliceCount: 1, hasPlate: true, hasGarnish: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ceramic_coffee_mug', 'croissant_pastry', 'pancake_stack', 'strawberry_jam_jar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeBeveledExtrude, makeLatheProfile,
        makeRoundedBox, makeSmoothBlob, makeTaperedTube, makeCurvedPatch,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const toastLevel = pick(options.toastLevel, ['light', 'golden', 'artisan_dark'], 'golden');
    const toppingStyle = pick(options.toppingStyle, ['butter_pat', 'berry_jam', 'sunny_egg'], 'butter_pat');
    const sliceCount = clampInt(options.sliceCount, 1, 3, 2);
    const hasPlate = options.hasPlate !== undefined ? Boolean(options.hasPlate) : true;
    const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ toastLevel, toppingStyle, sliceCount, hasPlate, hasGarnish, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const TOAST_PALETTES = {
        light: { crust: '#C48A4B', crumb: '#F7E1B5', stamp: '#A96B33', glaze: '#FFCC4D' },
        golden: { crust: '#9E5B29', crumb: '#EBC27E', stamp: '#7C4118', glaze: '#FFB636' },
        artisan_dark: { crust: '#6E3B1C', crumb: '#D69F58', stamp: '#4E2610', glaze: '#F29A2E' }
    };
    const pal = TOAST_PALETTES[toastLevel] || TOAST_PALETTES.golden;

    const L = strictLayout({
        S,
        sliceCount,
        hasPlate,
        hasGarnish,
        rPlate: 0.22 * S,
        plateFloorY: 0.020 * S,
        plateRimY: 0.044 * S,
        sliceW: 0.21 * S,
        sliceD: 0.23 * S,
        sliceH: 0.044 * S,
        sliceStepY: 0.039 * S,
        baseY: hasPlate ? 0.016 * S : 0.0,
        rPool: 0.056 * S,
        rYolk: 0.034 * S,
        rBerry: 0.015 * S,
        rSeed: 0.0055 * S,
        stackTopY: (hasPlate ? 0.016 * S : 0.0) + (sliceCount - 1) * 0.039 * S + 0.044 * S,
        stackCenterY: (hasPlate ? 0.016 * S : 0.0) + ((sliceCount - 1) * 0.039 * S + 0.044 * S) * 0.5
    });

    const matCrust = makeMat('mat_toast_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.78, metalness: 0.02, aoMode: 'warm', microKind: 'cork', weathering: roleProfile.weatheringPreset
    });
    const matCrumb = makeMat('mat_toast_crumb', 'organic_skin', {
        color: pal.crumb, roughness: 0.72, metalness: 0.01, aoMode: 'warm', microKind: 'cork'
    });
    const matButterPat = makeMat('mat_butter_pat', 'primary_surface', {
        color: '#FFE58A', roughness: 0.22, metalness: 0.03, aoMode: 'warm'
    });
    const matMeltedButter = makeMat('mat_melted_butter', 'secondary_trim', {
        color: '#FFD152', roughness: 0.12, metalness: 0.05, aoMode: 'warm'
    });
    const matHoneyGlow = makeMat('mat_honey_drizzle', 'emissive_core', {
        color: pal.glaze, roughness: 0.11, metalness: 0.06,
        emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.25 : 0.10,
        dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.10,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.25
    });
    const matJam = makeMat('mat_berry_jam', 'secondary_trim', {
        color: '#B81D3A', roughness: 0.10, metalness: 0.05, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_berry_fruit', 'cloth_accent', {
        color: '#881430', roughness: 0.14, metalness: 0.04
    });
    const matEggWhite = makeMat('mat_egg_white', 'primary_surface', {
        color: '#FFF7EA', roughness: 0.20, metalness: 0.02, aoMode: 'warm'
    });
    const matEggYolk = makeMat('mat_egg_yolk', 'secondary_trim', {
        color: '#FF9A18', roughness: 0.10, metalness: 0.04, aoMode: 'warm'
    });
    const matPepper = makeMat('mat_pepper_speck', 'stone_mineral', {
        color: '#2F2622', roughness: 0.88, metalness: 0.02
    });
    const matPlate = makeMat('mat_ceramic_plate', 'primary_surface', {
        color: '#FFF6E5', roughness: 0.18, metalness: 0.04, aoMode: 'warm'
    });
    const matPlateStripe = makeMat('mat_plate_stripe', 'secondary_trim', {
        color: '#2F6FD6', roughness: 0.22, metalness: 0.06
    });
    const matWoodHandle = makeMat('mat_knife_handle', 'wood_natural', {
        color: '#9C6B3F', roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matBrass = makeMat('mat_knife_ferrule', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteel = makeMat('mat_knife_blade', 'metal_hardware', {
        color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHerb = makeMat('mat_herb_leaf', 'cloth_accent', {
        color: '#4CA64C', roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matSeed = makeMat('mat_crust_seed', 'organic_skin', {
        color: '#F3DFB8', roughness: 0.62, metalness: 0.02
    });

    const matToastStamp = makeCanvasDecal('mat_toast_stamp_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.strokeStyle = pal.stamp;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = pal.stamp;
        ctx.lineWidth = w * 0.022;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.stamp;
        ctx.font = `bold ${Math.round(w * 0.19)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', cx, cy - h * 0.09, w * 0.62);
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.fillText('BAKED', cx, cy + h * 0.12, w * 0.60);
    }, { size: 256, clipCircle: true, roughness: 0.76, metalness: 0.0, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = TOAST_PALETTES[applied.toastLevel] || TOAST_PALETTES.golden;
        if (matByName.mat_toast_crust) matByName.mat_toast_crust.color.set(p.crust);
        if (matByName.mat_toast_crumb) matByName.mat_toast_crumb.color.set(p.crumb);
        if (matByName.mat_honey_drizzle) {
            matByName.mat_honey_drizzle.color.set(p.glaze);
            setDayEmissive(matByName.mat_honey_drizzle, '#FF9E2C', 0.10);
            setNightEmissive(matByName.mat_honey_drizzle, '#FF9E2C', 1.25);
        }
    });

    if (hasPlate) {
        const plateGeo = makeLatheProfile([
            [0, 0.004 * S], [L.rPlate * 0.54, 0.004 * S], [L.rPlate * 0.58, 0],
            [L.rPlate * 0.66, 0], [L.rPlate * 0.72, 0.010 * S], [L.rPlate * 0.96, L.plateRimY * 0.84],
            [L.rPlate, L.plateRimY], [L.rPlate * 0.92, L.plateRimY],
            [L.rPlate * 0.70, L.plateFloorY], [0, L.plateFloorY]
        ], 28);
        animGroup.add(markNamedPart(makeMesh('breakfast_plate', plateGeo, matPlate)));
        plateGeo.dispose();

        const rimStripeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlate * 0.89, L.plateRimY - 0.003 * S], [L.rPlate * 0.965, L.plateRimY + 0.0035 * S],
            [L.rPlate * 0.935, L.plateRimY + 0.0045 * S], [L.rPlate * 0.875, L.plateRimY - 0.001 * S]
        ], 28));
        animGroup.add(makeMesh('plate_rim_stripe', rimStripeGeo, matPlateStripe));
        rimStripeGeo.dispose();
    }

    const makeLoafProfile = (hw, hd) => [
        [-hw * 0.84, -hd * 0.96],
        [hw * 0.84, -hd * 0.96],
        [hw * 0.90, -hd * 0.35],
        [hw * 0.96, hd * 0.22],
        [hw * 1.00, hd * 0.54],
        [hw * 0.82, hd * 0.86],
        [hw * 0.38, hd * 1.00],
        [0, hd * 1.03],
        [-hw * 0.38, hd * 1.00],
        [-hw * 0.82, hd * 0.86],
        [-hw * 1.00, hd * 0.54],
        [-hw * 0.96, hd * 0.22],
        [-hw * 0.90, -hd * 0.35]
    ];

    const crustPts = makeLoafProfile(L.sliceW * 0.5, L.sliceD * 0.5);
    const crumbPts = makeLoafProfile(L.sliceW * 0.42, L.sliceD * 0.42);

    let topSliceGroup = animGroup;
    let topCrumbMesh = null;

    for (let i = 0; i < sliceCount; i++) {
        const sGrp = makeGroup(`toast_slice_${i + 1}`);
        const yaw = i === 0 ? 0.04 : (i % 2 === 1 ? -0.14 : 0.11);
        const ox = i === 0 ? 0 : (i % 2 === 1 ? -0.009 * S : 0.008 * S);
        const oz = i === 0 ? 0 : (i % 2 === 1 ? 0.006 * S : -0.007 * S);
        sGrp.position.set(ox, L.baseY + i * L.sliceStepY, oz);
        sGrp.rotation.y = yaw;
        animGroup.add(sGrp);

        const crustGeo = makeBeveledExtrude(crustPts, L.sliceH, 0.008 * S, {
            axis: 'y', cornerRadius: 0.012 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
        });
        const crustMesh = makeMesh(`toast_crust_${i + 1}`, crustGeo, matCrust);
        crustMesh.position.y = L.sliceH * 0.5;
        sGrp.add(markNamedPart(crustMesh));
        crustGeo.dispose();

        const crumbThick = 0.012 * S;
        const crumbTopGeo = makeBeveledExtrude(crumbPts, crumbThick, 0.0035 * S, {
            axis: 'y', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
        });
        const crumbTop = makeMesh(`toast_crumb_top_${i + 1}`, crumbTopGeo, matCrumb);
        crumbTop.position.y = L.sliceH - crumbThick * 0.5 + 0.005 * S;
        sGrp.add(crumbTop);
        crumbTopGeo.dispose();

        const crumbBotGeo = makeBeveledExtrude(crumbPts, crumbThick, 0.003 * S, {
            axis: 'y', cornerRadius: 0.010 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
        });
        const crumbBot = makeMesh(`toast_crumb_bot_${i + 1}`, crumbBotGeo, matCrumb);
        crumbBot.position.y = crumbThick * 0.5 + 0.002 * S;
        sGrp.add(crumbBot);
        crumbBotGeo.dispose();

        const earGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.3, scaleY: 0.75, scaleZ: 0.9, seed: 11 + i });
        for (const [side, sx] of [['l', -0.072], ['r', 0.072]]) {
            const ear = makeMesh(`toast_crown_ear_${side}_${i + 1}`, earGeo, matCrust);
            ear.position.set(sx * S, L.sliceH * 0.55, -L.sliceD * 0.30);
            ear.rotation.z = sx < 0 ? 0.18 : -0.18;
            sGrp.add(ear);
        }
        earGeo.dispose();

        if (i === sliceCount - 1) {
            topSliceGroup = sGrp;
            topCrumbMesh = crumbTop;
        }
    }

    const topSurfY = L.sliceH + 0.005 * S;
    const topCenterX = 0.012 * S;
    const topCenterZ = -0.016 * S;

    if (topCrumbMesh) {
        mountSurfaceDecal('toast_bakery_stamp', topCrumbMesh, matToastStamp, [0.044 * S, 0.044 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045,
            offsetUV: [-0.042 * S, -0.052 * S], conformToSurface: 'auto', parent: topSliceGroup
        });
    }

    const seedGeo = makeSmoothBlob(L.rSeed, { wSeg: 7, hSeg: 5, amp: 0.10, scaleX: 1.5, scaleY: 0.65, scaleZ: 0.9, seed: 42 });
    const seedSpots = [
        [-0.068, -0.088], [-0.025, -0.104], [0.026, -0.103], [0.066, -0.086]
    ];
    for (let k = 0; k < seedSpots.length; k++) {
        const [sx, sz] = seedSpots[k];
        const seedMesh = makeMesh(`toast_crust_seed_${k + 1}`, seedGeo, matSeed);
        seedMesh.position.set(sx * S, L.sliceH + 0.001 * S, sz * S);
        seedMesh.rotation.y = (rand() - 0.5) * 1.4;
        topSliceGroup.add(seedMesh);
    }
    seedGeo.dispose();

    if (toppingStyle === 'butter_pat') {
        const poolGeo = makeSmoothBlob(L.rPool, { wSeg: 16, hSeg: 10, amp: 0.16, freq: 2.6, scaleX: 1.18, scaleY: 0.16, scaleZ: 1.06, seed: 101 });
        const pool = makeMesh('butter_melted_pool', poolGeo, matMeltedButter);
        pool.position.set(topCenterX, topSurfY + 0.001 * S, topCenterZ);
        topSliceGroup.add(markNamedPart(pool));
        poolGeo.dispose();

        const patGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.052 * S, 0.007 * S, 2, 2.4);
        const pat = makeMesh('butter_pat_hero', patGeo, matButterPat);
        pat.position.set(topCenterX - 0.004 * S, topSurfY + 0.013 * S, topCenterZ - 0.003 * S);
        pat.rotation.set(0.08, 0.42, -0.06);
        topSliceGroup.add(markNamedPart(pat));
        patGeo.dispose();

        const dripGeo = makeSmoothBlob(0.011 * S, { wSeg: 9, hSeg: 7, amp: 0.12, scaleX: 1.1, scaleY: 0.42, scaleZ: 1.15, seed: 108 });
        for (const [di, dx, dz, ds] of [
            [1, 0.058, -0.022, 1.05],
            [2, -0.044, -0.048, 0.90],
            [3, 0.036, 0.038, 0.85],
            [4, -0.018, 0.045, 0.78]
        ]) {
            const drip = makeMesh(`butter_melt_drip_${di}`, dripGeo, matMeltedButter);
            drip.position.set(topCenterX + dx * S, topSurfY + 0.001 * S, topCenterZ + dz * S);
            drip.scale.setScalar(ds);
            topSliceGroup.add(drip);
        }
        dripGeo.dispose();
    } else if (toppingStyle === 'berry_jam') {
        const jamGeo = makeSmoothBlob(L.rPool * 1.12, { wSeg: 18, hSeg: 10, amp: 0.18, freq: 2.8, scaleX: 1.12, scaleY: 0.18, scaleZ: 1.08, seed: 204 });
        const jamMesh = makeMesh('berry_jam_spread', jamGeo, matJam);
        jamMesh.position.set(topCenterX, topSurfY + 0.002 * S, topCenterZ);
        topSliceGroup.add(markNamedPart(jamMesh));
        jamGeo.dispose();

        const patGeo = makeRoundedBox(0.038 * S, 0.018 * S, 0.038 * S, 0.006 * S, 2, 2.4);
        const pat = makeMesh('jam_butter_pat', patGeo, matButterPat);
        pat.position.set(topCenterX + 0.018 * S, topSurfY + 0.012 * S, topCenterZ - 0.012 * S);
        pat.rotation.set(-0.07, 0.65, 0.09);
        topSliceGroup.add(pat);
        patGeo.dispose();

        const berryGeo = makeSmoothBlob(L.rBerry, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.05, scaleY: 0.88, scaleZ: 1.05, seed: 215 });
        for (const [bi, bx, bz, bs] of [
            [1, -0.024, -0.014, 1.05],
            [2, -0.004, 0.022, 0.92],
            [3, 0.030, 0.018, 0.86],
            [4, -0.034, 0.014, 0.80]
        ]) {
            const berry = makeMesh(`jam_berry_${bi}`, berryGeo, matBerry);
            berry.position.set(topCenterX + bx * S, topSurfY + 0.011 * S, topCenterZ + bz * S);
            berry.scale.setScalar(bs);
            topSliceGroup.add(berry);
        }
        berryGeo.dispose();
    } else {
        const whiteGeo = makeSmoothBlob(L.rPool * 1.24, { wSeg: 18, hSeg: 10, amp: 0.20, freq: 2.5, scaleX: 1.12, scaleY: 0.18, scaleZ: 1.04, seed: 309 });
        const whiteMesh = makeMesh('sunny_egg_white', whiteGeo, matEggWhite);
        whiteMesh.position.set(topCenterX, topSurfY + 0.003 * S, topCenterZ);
        topSliceGroup.add(markNamedPart(whiteMesh));
        whiteGeo.dispose();

        const yolkGeo = makeSmoothBlob(L.rYolk, { wSeg: 14, hSeg: 10, amp: 0.05, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0, seed: 312 });
        const yolkMesh = makeMesh('sunny_egg_yolk', yolkGeo, matEggYolk);
        yolkMesh.position.set(topCenterX - 0.006 * S, topSurfY + 0.014 * S, topCenterZ - 0.004 * S);
        topSliceGroup.add(markNamedPart(yolkMesh));
        yolkGeo.dispose();

        const pepperGeo = makeFaceted(new THREE.OctahedronGeometry(0.004 * S, 0));
        for (const [pi, px, pz] of [
            [1, 0.024, -0.018],
            [2, -0.034, 0.012],
            [3, 0.012, 0.028],
            [4, -0.016, -0.028]
        ]) {
            const speck = makeMesh(`egg_pepper_speck_${pi}`, pepperGeo, matPepper);
            speck.position.set(topCenterX + px * S, topSurfY + 0.012 * S, topCenterZ + pz * S);
            speck.rotation.set(rand(), rand(), rand());
            topSliceGroup.add(speck);
        }
        pepperGeo.dispose();
    }

    const drizzle1Geo = makeTaperedTube([
        [topCenterX - 0.048 * S, topSurfY + 0.005 * S, topCenterZ - 0.030 * S],
        [topCenterX - 0.016 * S, topSurfY + 0.008 * S, topCenterZ - 0.010 * S],
        [topCenterX + 0.022 * S, topSurfY + 0.007 * S, topCenterZ + 0.008 * S],
        [topCenterX + 0.052 * S, topSurfY + 0.004 * S, topCenterZ + 0.024 * S]
    ], [0.0028 * S, 0.0046 * S, 0.0042 * S, 0.0024 * S], 14, 6);
    topSliceGroup.add(markNamedPart(makeMesh('honey_drizzle_ribbon_1', drizzle1Geo, matHoneyGlow)));
    drizzle1Geo.dispose();

    const drizzle2Geo = makeTaperedTube([
        [topCenterX + 0.044 * S, topSurfY + 0.004 * S, topCenterZ - 0.036 * S],
        [topCenterX + 0.012 * S, topSurfY + 0.007 * S, topCenterZ - 0.004 * S],
        [topCenterX - 0.026 * S, topSurfY + 0.005 * S, topCenterZ + 0.022 * S]
    ], [0.0024 * S, 0.0042 * S, 0.0024 * S], 12, 6);
    topSliceGroup.add(makeMesh('honey_drizzle_ribbon_2', drizzle2Geo, matHoneyGlow));
    drizzle2Geo.dispose();

    if (hasGarnish) {
        const leafGeo = makeCurvedPatch(0.028 * S, 0.044 * S, 0.0035 * S, 0.35, 0.55, { segX: 4, segY: 5, oval: 0.92 });
        const leafConfigs = [
            { id: 1, x: 0.044, z: -0.048, ry: 0.55, rx: -1.18, rz: 0.16 },
            { id: 2, x: 0.056, z: -0.032, ry: 1.25, rx: -1.24, rz: -0.14 }
        ];
        for (const lc of leafConfigs) {
            const leaf = makeMesh(`garnish_herb_leaf_${lc.id}`, leafGeo, matHerb);
            leaf.position.set(lc.x * S, topSurfY + 0.012 * S, lc.z * S);
            leaf.rotation.set(lc.rx, lc.ry, lc.rz);
            topSliceGroup.add(leaf);
        }
        leafGeo.dispose();

        const knifeGrp = makeGroup('butter_knife');
        if (hasPlate) {
            knifeGrp.position.set(0.155 * S, L.plateRimY + 0.006 * S, 0.015 * S);
            knifeGrp.rotation.set(0.04, -0.26, 0.14);
        } else {
            knifeGrp.position.set(0.155 * S, 0.010 * S, 0.010 * S);
            knifeGrp.rotation.set(0, -0.18, 0);
        }
        animGroup.add(knifeGrp);

        const handleGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.092 * S, 0.006 * S, 2, 2.3);
        const handleMesh = makeMesh('butter_knife_handle', handleGeo, matWoodHandle);
        handleMesh.position.set(0, 0, 0.046 * S);
        knifeGrp.add(markNamedPart(handleMesh));
        handleGeo.dispose();

        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.0095 * S, 0], [0.0105 * S, 0.014 * S], [0, 0.014 * S]
        ], 12));
        const ferruleMesh = makeMesh('butter_knife_ferrule', ferruleGeo, matBrass);
        ferruleMesh.rotation.x = -Math.PI * 0.5;
        ferruleMesh.position.set(0, 0, 0.004 * S);
        knifeGrp.add(ferruleMesh);
        ferruleGeo.dispose();

        const bladePts = [
            [-0.006 * S, 0], [0.006 * S, 0], [0.012 * S, -0.055 * S],
            [0.010 * S, -0.095 * S], [0.0, -0.108 * S], [-0.008 * S, -0.095 * S], [-0.009 * S, -0.048 * S]
        ];
        const bladeGeo = makeBeveledExtrude(bladePts, 0.0045 * S, 0.0015 * S, {
            axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1, smoothBevel: true
        });
        const bladeMesh = makeMesh('butter_knife_blade', bladeGeo, matSteel);
        bladeMesh.position.set(0, 0, -0.006 * S);
        knifeGrp.add(bladeMesh);
        bladeGeo.dispose();

        const crumbGeo = makeFaceted(makeSmoothBlob(0.0075 * S, { wSeg: 6, hSeg: 5, amp: 0.28, seed: 501 }));
        const crumbBaseY = hasPlate ? L.plateFloorY + 0.003 * S : 0.004 * S;
        for (const [ci, cx, cz, cs] of [
            [1, -0.118, 0.088, 1.0],
            [2, -0.092, 0.118, 0.78],
            [3, 0.088, 0.112, 0.85],
            [4, -0.126, -0.056, 0.92]
        ]) {
            const crumb = makeMesh(`scattered_toast_crumb_${ci}`, crumbGeo, matCrust);
            crumb.position.set(cx * S, crumbBaseY, cz * S);
            crumb.scale.setScalar(cs);
            crumb.rotation.set(rand(), rand(), rand());
            animGroup.add(crumb);
        }
        crumbGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.stackCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_toast_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}