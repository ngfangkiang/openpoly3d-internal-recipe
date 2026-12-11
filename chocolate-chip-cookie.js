// Asset: chocolate_chip_cookie | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Artisan Vinyl-Chibi Chocolate Chip Cookie Stack with Glazed Plate, Linen Napkin & Icing Drizzle

export const meta = {
    id: 'chocolate_chip_cookie',
    name: 'Artisan Chocolate Chip Cookie',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['cookie', 'bakery', 'dessert', 'food', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'classic_choco', options: ['classic_choco', 'double_fudge', 'matcha_white', 'strawberry_sugar'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasPlateAndNapkin: { type: 'boolean', group: 'structure', default: true },
        hasIcingDrizzle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Bakery Stack',
            values: { flavor: 'classic_choco', accentColor: '', stackCount: 3, hasPlateAndNapkin: true, hasIcingDrizzle: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Single Pocket Cookie',
            values: { flavor: 'classic_choco', accentColor: '', stackCount: 1, hasPlateAndNapkin: false, hasIcingDrizzle: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Double Fudge Tower',
            values: { flavor: 'double_fudge', accentColor: '', stackCount: 4, hasPlateAndNapkin: true, hasIcingDrizzle: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Warm Matcha Midnight Treat',
            values: { flavor: 'matcha_white', accentColor: '#FF9E2C', stackCount: 2, hasPlateAndNapkin: true, hasIcingDrizzle: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Berry Glazed Duo',
            values: { flavor: 'strawberry_sugar', accentColor: '#FF6B9D', stackCount: 2, hasPlateAndNapkin: false, hasIcingDrizzle: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['warm_milk_mug', 'berry_cream_cupcake', 'golden_butter_croissant', 'ceramic_tea_pot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        makeSmoothBlob, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['classic_choco', 'double_fudge', 'matcha_white', 'strawberry_sugar'], 'classic_choco');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackCount = clampInt(options.stackCount, 1, 4, 3);
    const hasPlateAndNapkin = options.hasPlateAndNapkin !== undefined ? Boolean(options.hasPlateAndNapkin) : true;
    const hasIcingDrizzle = options.hasIcingDrizzle !== undefined ? Boolean(options.hasIcingDrizzle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, stackCount, hasPlateAndNapkin, hasIcingDrizzle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: 'rare'
    });

    const FLAVORS = {
        classic_choco: {
            dough: '#D49B5E', crust: '#A86B34', chip: '#3E2216',
            drizzle: '#5C301E', garnish: '#F2E5C6', plate: '#F6F1E7',
            napkin: '#C94B4B', glow: '#FF9E2C'
        },
        double_fudge: {
            dough: '#5A3424', crust: '#3A1E14', chip: '#23120B',
            drizzle: '#D4A24C', garnish: '#F7E7CE', plate: '#EFE7DA',
            napkin: '#3B6E5C', glow: '#FFAE42'
        },
        matcha_white: {
            dough: '#6B9952', crust: '#4F773B', chip: '#FFF7E8',
            drizzle: '#F4E6C8', garnish: '#D9A760', plate: '#F4F2EC',
            napkin: '#8C5239', glow: '#FFB84D'
        },
        strawberry_sugar: {
            dough: '#E5959E', crust: '#C26C78', chip: '#FFF4F6',
            drizzle: '#FF6B9D', garnish: '#FFE28A', plate: '#FFF8F5',
            napkin: '#3B7EA1', glow: '#FF7EA8'
        }
    };
    const pal = FLAVORS[flavor] || FLAVORS.classic_choco;
    const drizzleHex = resolveHex(accentColor, pal.drizzle);
    const glowHex = resolveHex(accentColor, pal.glow);

    const napkinH = hasPlateAndNapkin ? 0.010 * S : 0;
    const plateWellY = hasPlateAndNapkin ? napkinH + 0.022 * S : 0;
    const rCookie = 0.128 * S;
    const cookieH = 0.054 * S;
    const rPlate = 0.205 * S;
    const stackTopY = plateWellY + cookieH * (0.92 * stackCount + 0.08);

    const L = strictLayout({
        S,
        stackCount,
        rCookie,
        cookieH,
        rPlate,
        napkinH,
        napkinW: 0.34 * S,
        napkinD: 0.28 * S,
        plateH: 0.040 * S,
        plateWellY,
        stackTopY,
        centerY: (plateWellY + stackTopY) * 0.5,
        rChip: 0.021 * S,
        rCrumb: 0.011 * S
    });

    const matDough = makeMat('mat_cookie_dough', 'organic_skin', {
        color: pal.dough, roughness: 0.76, metalness: 0.02,
        aoMode: 'warm', microKind: 'cork', normalScale: 0.65
    });
    const matCrust = makeMat('mat_cookie_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.82, metalness: 0.02,
        aoMode: 'warm', microKind: 'cork', normalScale: 0.80
    });
    const matChip = makeMat('mat_cookie_chip', 'primary_surface', {
        color: pal.chip, roughness: 0.16, metalness: 0.06,
        hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14
    });
    const matDrizzle = makeMat('mat_cookie_drizzle', 'secondary_trim', {
        color: drizzleHex, roughness: 0.12, metalness: 0.04,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
    });
    const matGarnish = makeMat('mat_cookie_garnish', 'stone_mineral', {
        color: pal.garnish, roughness: 0.34, metalness: 0.04
    });
    const matPlate = makeMat('mat_ceramic_plate', 'stone_mineral', {
        color: pal.plate, roughness: 0.14, metalness: 0.08,
        hdrClearcoat: 0.75, hdrClearcoatRoughness: 0.10
    });
    const matGoldTrim = makeMat('mat_plate_gold_rim', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matNapkin = makeMat('mat_linen_napkin', 'cloth_accent', {
        color: pal.napkin, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold', normalScale: 0.55
    });
    const matStarGlow = makeMat('mat_bakery_star_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matBakerySeal = makeCanvasDecal('mat_bakery_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#C88A3B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#6E3B1E';
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', cx, cy - h * 0.12, w * 0.68);
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.fillText('BAKERY', cx, cy + h * 0.12, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = FLAVORS[applied.flavor] || FLAVORS.classic_choco;
        const dHex = rHex(applied.accentColor, p.drizzle);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cookie_dough) matByName.mat_cookie_dough.color.set(p.dough);
        if (matByName.mat_cookie_crust) matByName.mat_cookie_crust.color.set(p.crust);
        if (matByName.mat_cookie_chip) matByName.mat_cookie_chip.color.set(p.chip);
        if (matByName.mat_cookie_drizzle) matByName.mat_cookie_drizzle.color.set(dHex);
        if (matByName.mat_cookie_garnish) matByName.mat_cookie_garnish.color.set(p.garnish);
        if (matByName.mat_ceramic_plate) matByName.mat_ceramic_plate.color.set(p.plate);
        if (matByName.mat_linen_napkin) matByName.mat_linen_napkin.color.set(p.napkin);
        if (matByName.mat_bakery_star_glow) {
            matByName.mat_bakery_star_glow.color.set(gHex);
            setDayEmissive(matByName.mat_bakery_star_glow, gHex, 0.12);
            setNightEmissive(matByName.mat_bakery_star_glow, gHex, 1.35);
        }
    });

    if (hasPlateAndNapkin) {
        const napkinGeo = makeRoundedBox(L.napkinW, L.napkinH, L.napkinD, 0.004 * S, 2, 2.4);
        const napkinMesh = markNamedPart(makeMesh('bakery_linen_napkin', napkinGeo, matNapkin));
        napkinMesh.position.set(0.018 * S, L.napkinH * 0.5, 0.014 * S);
        napkinMesh.rotation.y = 0.24;
        animGroup.add(napkinMesh);
        napkinGeo.dispose();

        const napkinFoldGeo = makeRoundedBox(L.napkinW * 0.42, L.napkinH * 0.72, L.napkinD * 0.36, 0.003 * S, 2, 2.3);
        const napkinFold = makeMesh('bakery_napkin_fold', napkinFoldGeo, matNapkin);
        napkinFold.position.set(0.115 * S, L.napkinH * 1.12, 0.095 * S);
        napkinFold.rotation.set(0.03, 0.42, -0.04);
        animGroup.add(napkinFold);
        napkinFoldGeo.dispose();

        const plateY0 = L.napkinH - 0.002 * S;
        const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, plateY0 + 0.003 * S],
            [L.rPlate * 0.58, plateY0 + 0.003 * S],
            [L.rPlate * 0.64, plateY0],
            [L.rPlate * 0.70, plateY0],
            [L.rPlate * 0.76, plateY0 + 0.012 * S],
            [L.rPlate * 0.96, plateY0 + L.plateH * 0.85],
            [L.rPlate, plateY0 + L.plateH],
            [L.rPlate * 0.94, plateY0 + L.plateH + 0.004 * S],
            [L.rPlate * 0.72, plateY0 + 0.018 * S],
            [0, plateY0 + 0.016 * S]
        ], 24));
        const plateMesh = markNamedPart(makeMesh('ceramic_dessert_plate', plateGeo, matPlate));
        animGroup.add(plateMesh);
        plateGeo.dispose();

        const goldRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlate * 0.945, plateY0 + L.plateH + 0.001 * S],
            [L.rPlate * 1.006, plateY0 + L.plateH - 0.001 * S],
            [L.rPlate * 1.006, plateY0 + L.plateH + 0.006 * S],
            [L.rPlate * 0.940, plateY0 + L.plateH + 0.007 * S]
        ], 24));
        animGroup.add(makeMesh('plate_gold_rim', goldRimGeo, matGoldTrim));
        goldRimGeo.dispose();

        const sealCoinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.028 * S, 0], [0.030 * S, 0.005 * S], [0.027 * S, 0.009 * S], [0, 0.009 * S]
        ], 16));
        const sealCoin = markNamedPart(makeMesh('bakery_wax_seal_coin', sealCoinGeo, matGoldTrim));
        sealCoin.position.set(0.118 * S, L.napkinH * 1.48, 0.118 * S);
        sealCoin.rotation.set(0.08, -0.35, -0.05);
        animGroup.add(sealCoin);
        sealCoinGeo.dispose();

        mountSurfaceDecal('bakery_seal_stamp', sealCoin, matBakerySeal, [0.048 * S, 0.048 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    const chipSlots = [
        [0.00, 0.00, 1.15],
        [0.44, 0.24, 1.00],
        [-0.40, 0.32, 1.08],
        [0.36, -0.40, 0.95],
        [-0.46, -0.26, 1.02],
        [0.06, 0.56, 0.92],
        [-0.08, -0.56, 0.98],
        [0.68, -0.04, 0.85],
        [-0.66, 0.06, 0.88],
        [0.24, 0.62, 0.80]
    ];

    const garnishSlots = [
        [0.26, 0.14],
        [-0.22, -0.34],
        [-0.28, 0.18],
        [0.14, -0.24],
        [0.52, -0.26]
    ];

    let topCookieGroup = null;

    for (let tier = 0; tier < L.stackCount; tier++) {
        const tierFrac = tier / Math.max(1, L.stackCount - 1);
        const rTier = L.rCookie * (1.0 - tier * 0.035);
        const hTier = L.cookieH * (1.0 - tier * 0.02);
        const yBase = L.plateWellY + tier * (L.cookieH * 0.86);

        const cGroup = makeGroup(`cookie_tier_${tier + 1}_group`);
        const isBase = tier === 0;
        const shiftX = isBase ? 0 : (tier % 2 === 1 ? 0.012 : -0.010) * S;
        const shiftZ = isBase ? 0 : (tier % 2 === 1 ? -0.009 : 0.011) * S;
        const tiltX = isBase ? 0 : (tier % 2 === 1 ? 0.052 : -0.044);
        const tiltZ = isBase ? 0 : (tier % 2 === 1 ? -0.048 : 0.056);
        cGroup.position.set(shiftX, yBase + hTier * 0.46, shiftZ);
        cGroup.rotation.set(tiltX, tier * 0.95 + (rand() - 0.5) * 0.25, tiltZ);
        animGroup.add(cGroup);
        if (tier === L.stackCount - 1) topCookieGroup = cGroup;

        const doughGeo = makeSmoothBlob(rTier, {
            wSeg: 18, hSeg: 12, amp: 0.075, freq: 2.6,
            scaleX: 1.0, scaleY: (hTier * 0.52) / rTier, scaleZ: 1.0,
            seed: 101 + tier * 37
        });
        const doughMesh = markNamedPart(makeMesh(`cookie_dough_${tier + 1}`, doughGeo, matDough));
        cGroup.add(doughMesh);
        doughGeo.dispose();

        const rimGeo = makeLatheProfile([
            [rTier * 0.78, -hTier * 0.34],
            [rTier * 0.96, -hTier * 0.24],
            [rTier * 1.02, -hTier * 0.04],
            [rTier * 0.97, hTier * 0.16],
            [rTier * 0.80, hTier * 0.20],
            [rTier * 0.78, -hTier * 0.34]
        ], 20);
        cGroup.add(makeMesh(`cookie_toasted_rim_${tier + 1}`, rimGeo, matCrust));
        rimGeo.dispose();

        const chipCount = tier === L.stackCount - 1 ? 10 : 7;
        for (let ci = 0; ci < chipCount; ci++) {
            const [ux, uz, cScale] = chipSlots[ci];
            const distSq = ux * ux + uz * uz;
            const domeY = Math.sqrt(Math.max(0.08, 1.0 - distSq * 0.75)) * (hTier * 0.44);
            const rChunk = L.rChip * cScale * (0.90 + rand() * 0.22);
            const chipGeo = makeSmoothBlob(rChunk, {
                wSeg: 10, hSeg: 8, amp: 0.16, freq: 2.2,
                scaleX: 1.12, scaleY: 0.72, scaleZ: 0.96,
                seed: 300 + tier * 50 + ci * 13
            });
            const chipMesh = makeMesh(`cookie_${tier + 1}_chip_${ci + 1}`, chipGeo, matChip);
            chipMesh.position.set(ux * rTier * 0.84, domeY, uz * rTier * 0.84);
            chipMesh.rotation.set((rand() - 0.5) * 0.45, rand() * Math.PI * 2, (rand() - 0.5) * 0.45);
            cGroup.add(chipMesh);
            chipGeo.dispose();
        }

        const gCount = tier === L.stackCount - 1 ? 5 : 3;
        const flakeBaseGeo = makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0));
        for (let gi = 0; gi < gCount; gi++) {
            const [gx, gz] = garnishSlots[gi];
            const distSq = gx * gx + gz * gz;
            const domeY = Math.sqrt(Math.max(0.10, 1.0 - distSq * 0.78)) * (hTier * 0.48);
            const flake = makeMesh(`cookie_${tier + 1}_salt_flake_${gi + 1}`, flakeBaseGeo, matGarnish);
            flake.position.set(gx * rTier * 0.82, domeY + 0.002 * S, gz * rTier * 0.82);
            flake.scale.set(1.25, 0.48, 0.92);
            flake.rotation.set((rand() - 0.5) * 0.35, rand() * Math.PI, (rand() - 0.5) * 0.35);
            cGroup.add(flake);
        }
        flakeBaseGeo.dispose();

        if (tier === L.stackCount - 1 && roleProfile.subCategory === 'culinary_food') {
            const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
            const starMesh = markNamedPart(makeMesh('bakery_sugar_star_topper', starGeo, matStarGlow));
            starMesh.position.set(-0.022 * S, hTier * 0.54, 0.020 * S);
            starMesh.scale.set(1.15, 0.58, 1.15);
            starMesh.rotation.set(0.18, 0.45, -0.14);
            cGroup.add(starMesh);
            starGeo.dispose();
        }
    }

    if (hasIcingDrizzle && topCookieGroup) {
        const rTop = L.rCookie * (1.0 - (L.stackCount - 1) * 0.035);
        const hTop = L.cookieH * (1.0 - (L.stackCount - 1) * 0.02);
        const ribbonConfigs = [
            { zShift: -0.025, ampZ: 0.036, phase: 0.2, name: 'icing_drizzle_ribbon_1' },
            { zShift: 0.030, ampZ: 0.032, phase: 2.1, name: 'icing_drizzle_ribbon_2' }
        ];
        for (const cfg of ribbonConfigs) {
            const pts = [];
            const rads = [];
            const segs = 14;
            for (let i = 0; i <= segs; i++) {
                const u = i / segs;
                const x = (u * 2 - 1) * rTop * 0.82;
                const z = cfg.zShift * S + Math.sin(u * Math.PI * 3.0 + cfg.phase) * cfg.ampZ * S;
                const rNormSq = Math.min(0.88, (x * x + z * z) / (rTop * rTop));
                const y = Math.sqrt(Math.max(0.08, 1.0 - rNormSq * 0.78)) * (hTop * 0.51) + 0.002 * S;
                pts.push([x, y, z]);
                const endTap = Math.sin(u * Math.PI);
                rads.push((0.0032 + 0.0038 * endTap) * S);
            }
            const drizzleGeo = makeTaperedTube(pts, rads, 18, 6, { profile: 'ribbon', aspect: 0.55, normalHint: [0, 1, 0] });
            topCookieGroup.add(markNamedPart(makeMesh(cfg.name, drizzleGeo, matDrizzle)));
            drizzleGeo.dispose();
        }

        const pearlGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
        const pearlCoords = [
            [0.038, 0.024], [-0.044, -0.018], [0.016, -0.048], [-0.012, 0.052]
        ];
        for (let pi = 0; pi < pearlCoords.length; pi++) {
            const [px, pz] = pearlCoords[pi];
            const x = px * S, z = pz * S;
            const rNormSq = Math.min(0.85, (x * x + z * z) / (rTop * rTop));
            const y = Math.sqrt(Math.max(0.10, 1.0 - rNormSq * 0.78)) * (hTop * 0.52) + 0.003 * S;
            const pearl = makeMesh(`sugar_pearl_${pi + 1}`, pearlGeo, matStarGlow);
            pearl.position.set(x, y, z);
            topCookieGroup.add(pearl);
        }
        pearlGeo.dispose();
    }

    const crumbOffsets = hasPlateAndNapkin
        ? [
            [0.125, 0.072, 1.05], [-0.118, 0.084, 0.90],
            [-0.132, -0.068, 1.10], [0.088, -0.120, 0.85]
        ]
        : [
            [0.148, 0.062, 1.05], [-0.142, 0.074, 0.92],
            [-0.138, -0.082, 1.08], [0.112, -0.118, 0.88]
        ];
    for (let bi = 0; bi < crumbOffsets.length; bi++) {
        const [cx, cz, cs] = crumbOffsets[bi];
        const rC = L.rCrumb * cs;
        const crumbGeo = makeSmoothBlob(rC, {
            wSeg: 6, hSeg: 5, amp: 0.22, freq: 2.5,
            scaleX: 1.15, scaleY: 0.65, scaleZ: 0.92,
            seed: 700 + bi * 29
        });
        const crumbMesh = makeMesh(`cookie_crumb_${bi + 1}`, crumbGeo, bi % 2 === 0 ? matDough : matCrust);
        crumbMesh.position.set(cx * S, L.plateWellY + rC * 0.45, cz * S);
        crumbMesh.rotation.set(0, rand() * Math.PI * 2, 0);
        animGroup.add(crumbMesh);
        crumbGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_cookie_pickup', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}