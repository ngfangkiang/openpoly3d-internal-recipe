// Asset: crispy_fried_chicken_bucket | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Crispy golden-brown fried chicken bucket with drumsticks, craggy batter, wax-paper liner & dipping sauce.
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'crispy_fried_chicken_bucket',
    name: 'Crispy Fried Chicken Bucket',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'fried_chicken', 'drumstick', 'bucket', 'meal', 'fast_food', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavorStyle: { type: 'select', group: 'style', default: 'original', options: ['original', 'spicy_glaze', 'honey_butter'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        portionCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        bucketHeight: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        hasSauceAndGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Original Family Bucket',
            values: { flavorStyle: 'original', accentColor: '', portionCount: 5, bucketHeight: 0.24, hasSauceAndGarnish: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Snack Box Bucket',
            values: { flavorStyle: 'original', accentColor: '', portionCount: 3, bucketHeight: 0.18, hasSauceAndGarnish: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Party Feast Bucket',
            values: { flavorStyle: 'honey_butter', accentColor: '', portionCount: 7, bucketHeight: 0.30, hasSauceAndGarnish: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Late-Night Hot Bucket',
            values: { flavorStyle: 'spicy_glaze', accentColor: '#FF9E2C', portionCount: 6, bucketHeight: 0.26, hasSauceAndGarnish: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Spicy Drumstick Tub',
            values: { flavorStyle: 'spicy_glaze', accentColor: '#D93829', portionCount: 4, bucketHeight: 0.22, hasSauceAndGarnish: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['crispy_french_fries_box', 'gourmet_double_cheeseburger', 'iced_soda_cup_with_straw', 'artisan_dipping_sauce_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeRoundedBox, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavorStyle = pick(options.flavorStyle, ['original', 'spicy_glaze', 'honey_butter'], 'original');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const portionCount = clampInt(options.portionCount, 3, 7, 5);
    const bucketHeightRaw = clamp(options.bucketHeight, 0.18, 0.30, 0.24);
    const hasSauceAndGarnish = options.hasSauceAndGarnish !== undefined ? Boolean(options.hasSauceAndGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavorStyle, accentColor, portionCount, bucketHeight: bucketHeightRaw, hasSauceAndGarnish, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        original: { crust: '#C87A2B', crisp: '#9E531A', glaze: '#E69F24', stripe: '#C93232', sauce: '#E59B28', glow: '#FF9E2C' },
        spicy_glaze: { crust: '#B8421E', crisp: '#8C2A12', glaze: '#D92B1C', stripe: '#A81E1E', sauce: '#C9241B', glow: '#FF5722' },
        honey_butter: { crust: '#D99B38', crisp: '#B57420', glaze: '#F2C14E', stripe: '#D4822A', sauce: '#F0BC42', glow: '#FFB833' }
    };
    const pal = PALETTES[flavorStyle] || PALETTES.original;
    const stripeHex = resolveHex(accentColor, pal.stripe);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        portionCount,
        bucketH: bucketHeightRaw * S,
        rBucketBot: 0.105 * S,
        rBucketTop: 0.145 * S,
        rRim: 0.014 * S,
        bedY: bucketHeightRaw * 0.72 * S,
        rDrum: 0.056 * S,
        drumLen: 0.145 * S,
        rBone: 0.013 * S,
        rCupBot: 0.044 * S,
        rCupTop: 0.056 * S,
        cupH: 0.058 * S,
        cupX: 0.168 * S,
        cupZ: 0.072 * S,
        emblemD: Math.min(bucketHeightRaw * 0.56, 0.125) * S
    });

    const evalBucketR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bucketH));
        return L.rBucketBot + (L.rBucketTop - L.rBucketBot) * u;
    };

    const matBucketCream = makeMat('mat_bucket_cream', 'primary_surface', {
        color: '#FFF4E0', roughness: 0.66, metalness: 0.0, aoMode: 'warm'
    });
    const matBucketStripe = makeMat('mat_bucket_stripe', 'secondary_trim', {
        color: stripeHex, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matChickenCrust = makeMat('mat_chicken_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.80, metalness: 0.0, aoMode: 'warm', microKind: 'cork'
    });
    const matChickenCrisp = makeMat('mat_chicken_crisp', 'organic_skin', {
        color: pal.crisp, roughness: 0.86, metalness: 0.0, aoMode: 'warm', microKind: 'cork'
    });
    const matChickenGlaze = makeMat('mat_chicken_glaze', 'organic_skin', {
        color: pal.glaze, roughness: 0.14, metalness: 0.04, clearcoat: 0.65, clearcoatRoughness: 0.12, aoMode: 'warm'
    });
    const matBone = makeMat('mat_chicken_bone', 'organic_skin', {
        color: '#F2E5CE', roughness: 0.56, metalness: 0.0, aoMode: 'warm', microKind: 'horn_bone'
    });
    const matPaper = makeMat('mat_wax_paper', 'cloth_accent', {
        color: '#FAF0DC', roughness: 0.82, metalness: 0.0, aoMode: 'warm', microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_bucket_hardware', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matCeramic = makeMat('mat_ramekin_ceramic', 'stone_mineral', {
        color: '#F4F6F8', roughness: 0.20, metalness: 0.02
    });
    const matSauce = makeMat('mat_dipping_sauce', 'organic_skin', {
        color: pal.sauce, roughness: 0.12, metalness: 0.04, clearcoat: 0.72, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matParsley = makeMat('mat_garnish_parsley', 'organic_skin', {
        color: '#4E9F3D', roughness: 0.52, metalness: 0.0, aoMode: 'warm'
    });
    const matLemon = makeMat('mat_garnish_lemon', 'organic_skin', {
        color: '#F5D033', roughness: 0.42, metalness: 0.0, aoMode: 'warm'
    });
    const matHeatAccent = makeMat('mat_heat_lamp_accent', 'emissive_core', {
        color: glowHex, roughness: 0.24, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.0,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_bucket_emblem', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = w * 0.045;
        ctx.strokeStyle = stripeHex;
        ctx.stroke();
        ctx.lineWidth = w * 0.015;
        ctx.strokeStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.crust;
        ctx.beginPath();
        ctx.ellipse(cx - w * 0.04, cy - h * 0.07, w * 0.18, h * 0.13, -0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F2E5CE';
        ctx.fillRect(cx + w * 0.08, cy - h * 0.09, w * 0.14, h * 0.055);
        ctx.fillStyle = stripeHex;
        ctx.fillRect(cx - w * 0.34, cy + h * 0.08, w * 0.68, h * 0.17);
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CRISPY', cx, cy + h * 0.165, w * 0.62);
    }, {
        size: 512, clipCircle: true, roughness: 0.46, metalness: 0.02,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavorStyle] || PALETTES.original;
        const stHex = rHex(applied.accentColor, p.stripe);
        const glHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_chicken_crust) matByName.mat_chicken_crust.color.set(p.crust);
        if (matByName.mat_chicken_crisp) matByName.mat_chicken_crisp.color.set(p.crisp);
        if (matByName.mat_chicken_glaze) matByName.mat_chicken_glaze.color.set(p.glaze);
        if (matByName.mat_dipping_sauce) matByName.mat_dipping_sauce.color.set(p.sauce);
        if (matByName.mat_bucket_stripe) matByName.mat_bucket_stripe.color.set(stHex);
        if (matByName.mat_heat_lamp_accent) {
            matByName.mat_heat_lamp_accent.color.set(glHex);
            setDayEmissive(matByName.mat_heat_lamp_accent, glHex, 0.0);
            setNightEmissive(matByName.mat_heat_lamp_accent, glHex, 1.25);
        }
        if (matByName.mat_bucket_emblem) {
            setDayEmissive(matByName.mat_bucket_emblem, glHex, 0.0);
            setNightEmissive(matByName.mat_bucket_emblem, glHex, 0.55);
        }
    });

    // ---- 1. Primary Bucket Body, Rim, Bands & Stripes ----
    const bucketGeo = makeLatheProfile([
        [0, 0],
        [L.rBucketBot * 0.96, 0],
        [L.rBucketBot, 0.012 * S],
        [L.rBucketTop, L.bucketH - L.rRim],
        [L.rBucketTop - 0.010 * S, L.bucketH - L.rRim],
        [L.rBucketTop - 0.016 * S, L.bedY],
        [0, L.bedY]
    ], 22);
    const bucketMesh = markNamedPart(makeMesh('bucket_body', bucketGeo, matBucketCream));
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBucketTop - 0.014 * S, L.bucketH - L.rRim * 1.15],
        [L.rBucketTop + L.rRim * 0.65, L.bucketH - L.rRim * 0.85],
        [L.rBucketTop + L.rRim * 0.72, L.bucketH],
        [L.rBucketTop - 0.008 * S, L.bucketH + L.rRim * 0.25],
        [L.rBucketTop - 0.018 * S, L.bucketH - L.rRim * 0.65],
        [L.rBucketTop - 0.014 * S, L.bucketH - L.rRim * 1.15]
    ], 22));
    animGroup.add(markNamedPart(makeMesh('bucket_rolled_rim', rimGeo, matBucketStripe)));
    rimGeo.dispose();

    const botBandY0 = 0.014 * S;
    const botBandY1 = 0.036 * S;
    const botBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalBucketR(botBandY0) - 0.004 * S, botBandY0],
        [evalBucketR(botBandY0) + 0.005 * S, botBandY0],
        [evalBucketR(botBandY1) + 0.005 * S, botBandY1],
        [evalBucketR(botBandY1) - 0.004 * S, botBandY1]
    ], 22));
    animGroup.add(makeMesh('bucket_base_band', botBandGeo, matBucketStripe));
    botBandGeo.dispose();

    const topBandY0 = L.bucketH - L.rRim * 2.55;
    const topBandY1 = L.bucketH - L.rRim * 1.35;
    const topBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [evalBucketR(topBandY0) - 0.004 * S, topBandY0],
        [evalBucketR(topBandY0) + 0.005 * S, topBandY0],
        [evalBucketR(topBandY1) + 0.005 * S, topBandY1],
        [evalBucketR(topBandY1) - 0.004 * S, topBandY1]
    ], 22));
    animGroup.add(makeMesh('bucket_upper_band', topBandGeo, matBucketStripe));
    topBandGeo.dispose();

    const stripeAnglesDeg = [-58, -108, -156, 156, 108, 58];
    for (let i = 0; i < stripeAnglesDeg.length; i++) {
        const ang = (stripeAnglesDeg[i] * Math.PI) / 180;
        const sx = Math.sin(ang), cz = Math.cos(ang);
        const y0 = botBandY1 - 0.004 * S;
        const y1 = topBandY0 + 0.004 * S;
        const r0 = evalBucketR(y0) + 0.0035 * S;
        const r1 = evalBucketR(y1) + 0.0035 * S;
        const ribGeo = makeTaperedTube(
            [[sx * r0, y0, cz * r0], [sx * r1, y1, cz * r1]],
            [0.011 * S, 0.013 * S], 4, 6, { profile: 'strap', aspect: 0.35 }
        );
        animGroup.add(makeMesh(`bucket_stripe_rib_${i + 1}`, ribGeo, matBucketStripe));
        ribGeo.dispose();
    }

    const badgeRingR = L.emblemD * 0.51;
    const badgeY = (botBandY1 + topBandY0) * 0.5;
    const badgeZ = evalBucketR(badgeY) + 0.003 * S;
    const badgeRingGeo = makeLatheProfile([
        [badgeRingR * 0.88, -0.003 * S], [badgeRingR, -0.003 * S],
        [badgeRingR, 0.004 * S], [badgeRingR * 0.88, 0.004 * S]
    ], 18);
    const badgeRing = makeMesh('bucket_emblem_bezel', badgeRingGeo, matHeatAccent);
    badgeRing.rotation.x = Math.PI * 0.5 - Math.atan2(L.rBucketTop - L.rBucketBot, L.bucketH);
    badgeRing.position.set(0, badgeY, badgeZ);
    animGroup.add(badgeRing);
    badgeRingGeo.dispose();

    mountSurfaceDecal('bucket_front_emblem', bucketMesh, matEmblemDecal, [L.emblemD, L.emblemD], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0055 * S, conformToSurface: 'auto',
        offsetUV: [0, badgeY - L.bucketH * 0.5]
    });

    // ---- 2. Brass Side Ears & Curved Bail Handle ----
    for (const [si, sgn] of [[-1, -1], [1, 1]]) {
        const earTag = sgn > 0 ? 'l' : 'r';
        const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.026 * S, 0.024 * S, 0.004 * S, 1, 2.3));
        const ear = makeMesh(`bucket_handle_ear_${earTag}`, earGeo, matBrass);
        ear.position.set(sgn * (L.rBucketTop + 0.004 * S), L.bucketH - 0.030 * S, 0);
        animGroup.add(ear);
        earGeo.dispose();
    }
    const bailPts = [];
    const bailYBase = L.bucketH - 0.028 * S;
    const bailSpanR = L.rBucketTop + 0.016 * S;
    for (let k = 0; k <= 10; k++) {
        const t = k / 10;
        const a = Math.PI * t;
        const bx = Math.cos(a) * bailSpanR;
        const by = bailYBase - Math.sin(a) * 0.055 * S;
        const bz = -Math.sin(a) * (L.rBucketTop + 0.026 * S);
        bailPts.push([bx, by, bz]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0055 * S, 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('bucket_carry_handle', bailGeo, matBrass)));
    bailGeo.dispose();

    // ---- 3. Inner Wax-Paper Liner Peaks & Solid Food Bed ----
    const bedGeo = makeSmoothBlob(L.rBucketTop * 0.86, {
        wSeg: 14, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
    });
    const bedMesh = makeMesh('bucket_inner_chicken_bed', bedGeo, matChickenCrust);
    bedMesh.position.set(0, L.bedY + 0.018 * S, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    const peakCount = hasSauceAndGarnish ? 5 : 3;
    const peakShape = [[-0.036 * S, 0], [0.036 * S, 0], [0.012 * S, 0.058 * S], [-0.016 * S, 0.052 * S]];
    for (let i = 0; i < peakCount; i++) {
        const ang = (i / peakCount) * Math.PI * 2 + 0.35;
        const peakGeo = makeBeveledExtrude(peakShape, 0.004 * S, 0.0015 * S, { axis: 'z' });
        const peak = makeMesh(`wax_paper_peak_${i + 1}`, peakGeo, matPaper);
        const rP = L.rBucketTop - 0.019 * S;
        peak.position.set(Math.cos(ang) * rP, L.bucketH - 0.022 * S, Math.sin(ang) * rP);
        peak.rotation.set(0.22 + (rand() - 0.5) * 0.14, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.18);
        animGroup.add(peak);
        peakGeo.dispose();
    }

    // ---- 4. Crispy Fried Chicken Drumsticks & Thighs/Wings ----
    const chickenGroup = makeGroup('fried_chicken_pieces');
    animGroup.add(chickenGroup);

    const pieceSlots = [
        { kind: 'drumstick', x: -0.038, y: 0.050, z: 0.036, rx: 0.36, ry: 0.45, rz: 0.34, sc: 1.04 },
        { kind: 'drumstick', x: 0.044, y: 0.056, z: 0.028, rx: 0.32, ry: -0.55, rz: -0.38, sc: 1.00 },
        { kind: 'drumstick', x: -0.006, y: 0.068, z: -0.042, rx: -0.34, ry: 0.15, rz: 0.12, sc: 1.06 },
        { kind: 'thigh', x: 0.052, y: 0.032, z: -0.036, rx: -0.18, ry: 0.85, rz: -0.24, sc: 0.96 },
        { kind: 'thigh', x: -0.056, y: 0.030, z: -0.028, rx: -0.20, ry: -0.95, rz: 0.26, sc: 0.94 },
        { kind: 'drumstick', x: 0.012, y: 0.042, z: 0.064, rx: 0.52, ry: -0.18, rz: -0.12, sc: 0.92 },
        { kind: 'thigh', x: 0.002, y: 0.082, z: 0.004, rx: 0.12, ry: 0.42, rz: -0.14, sc: 0.98 }
    ];

    for (let i = 0; i < L.portionCount; i++) {
        const slot = pieceSlots[i % pieceSlots.length];
        const pGroup = makeGroup(`chicken_piece_${i + 1}`);
        const ps = slot.sc;
        pGroup.position.set(slot.x * S, L.bedY + slot.y * S, slot.z * S);
        pGroup.rotation.set(
            slot.rx + (rand() - 0.5) * 0.08,
            slot.ry + (rand() - 0.5) * 0.12,
            slot.rz + (rand() - 0.5) * 0.08
        );
        chickenGroup.add(pGroup);

        if (slot.kind === 'drumstick') {
            const meatGeo = makeSmoothBlob(L.rDrum * ps, {
                wSeg: 14, hSeg: 10, amp: 0.19, freq: 3.4,
                scaleX: 0.96, scaleY: 1.38, scaleZ: 0.92, seed: 31 + i * 17
            });
            const meatMesh = markNamedPart(makeMesh(`drumstick_meat_${i + 1}`, meatGeo, matChickenCrust));
            meatMesh.position.set(0, 0.010 * S * ps, 0);
            pGroup.add(meatMesh);
            meatGeo.dispose();

            for (let c = 0; c < 2; c++) {
                const cAng = c * 2.4 + i * 1.1;
                const crGeo = makeSmoothBlob(L.rDrum * 0.46 * ps, {
                    wSeg: 10, hSeg: 8, amp: 0.24, freq: 4.1,
                    scaleX: 1.15, scaleY: 0.85, scaleZ: 0.95, seed: 71 + i * 13 + c * 7
                });
                const crMesh = makeMesh(`drumstick_crunch_${i + 1}_${c + 1}`, crGeo, matChickenCrisp);
                crMesh.position.set(
                    Math.cos(cAng) * L.rDrum * 0.52 * ps,
                    (c === 0 ? 0.022 : -0.012) * S * ps,
                    Math.sin(cAng) * L.rDrum * 0.48 * ps
                );
                pGroup.add(crMesh);
                crGeo.dispose();
            }

            const boneGeo = makeLatheProfile([
                [0, 0.036 * S * ps],
                [L.rBone * 1.12 * ps, 0.036 * S * ps],
                [L.rBone * 0.78 * ps, 0.072 * S * ps],
                [L.rBone * 1.05 * ps, 0.104 * S * ps],
                [0, 0.108 * S * ps]
            ], 10);
            pGroup.add(makeMesh(`drumstick_bone_${i + 1}`, boneGeo, matBone));
            boneGeo.dispose();

            const knobGeo = makeSmoothBlob(L.rBone * 0.96 * ps, {
                wSeg: 8, hSeg: 6, amp: 0.06, freq: 2.0, scaleX: 1.05, scaleY: 0.95, scaleZ: 0.95, seed: 9 + i
            });
            for (const [ki, ks] of [[1, -1], [2, 1]]) {
                const knob = makeMesh(`drumstick_knuckle_${i + 1}_${ki}`, knobGeo, matBone);
                knob.position.set(ks * L.rBone * 0.62 * ps, 0.106 * S * ps, 0);
                pGroup.add(knob);
            }
            knobGeo.dispose();

            if (flavorStyle !== 'original') {
                const dripGeo = makeSmoothBlob(L.rDrum * 0.48 * ps, {
                    wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.0,
                    scaleX: 1.05, scaleY: 0.58, scaleZ: 1.02, seed: 105 + i * 5
                });
                const drip = makeMesh(`drumstick_glaze_${i + 1}`, dripGeo, matChickenGlaze);
                drip.position.set(0, 0.036 * S * ps, L.rDrum * 0.36 * ps);
                pGroup.add(drip);
                dripGeo.dispose();
            }
        } else {
            const thighGeo = makeSmoothBlob(L.rDrum * 0.96 * ps, {
                wSeg: 14, hSeg: 10, amp: 0.21, freq: 3.6,
                scaleX: 1.24, scaleY: 0.84, scaleZ: 1.04, seed: 53 + i * 19
            });
            pGroup.add(markNamedPart(makeMesh(`chicken_thigh_${i + 1}`, thighGeo, matChickenCrust)));
            thighGeo.dispose();

            const flakeGeo = makeSmoothBlob(L.rDrum * 0.44 * ps, {
                wSeg: 10, hSeg: 8, amp: 0.25, freq: 4.3,
                scaleX: 1.18, scaleY: 0.72, scaleZ: 0.95, seed: 89 + i * 11
            });
            const flake = makeMesh(`chicken_thigh_crunch_${i + 1}`, flakeGeo, matChickenCrisp);
            flake.position.set(0.018 * S * ps, 0.018 * S * ps, 0.016 * S * ps);
            pGroup.add(flake);
            flakeGeo.dispose();

            const sheenGeo = makeSmoothBlob(L.rDrum * 0.42 * ps, {
                wSeg: 10, hSeg: 6, amp: 0.12, freq: 2.6,
                scaleX: 1.10, scaleY: 0.42, scaleZ: 0.95, seed: 121 + i * 3
            });
            const sheen = makeMesh(`chicken_thigh_glaze_${i + 1}`, sheenGeo, matChickenGlaze);
            sheen.position.set(-0.012 * S * ps, 0.028 * S * ps, 0.012 * S * ps);
            pGroup.add(sheen);
            sheenGeo.dispose();
        }
    }

    // ---- 5. Optional Dipping Sauce Ramekin & Fresh Garnish ----
    let ramekinGroup = null;
    if (hasSauceAndGarnish) {
        ramekinGroup = makeGroup('sauce_ramekin_group');
        ramekinGroup.position.set(L.cupX, 0, L.cupZ);
        animGroup.add(ramekinGroup);

        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rCupBot * 0.92, 0],
            [L.rCupBot, 0.008 * S],
            [L.rCupTop, L.cupH - 0.006 * S],
            [L.rCupTop + 0.004 * S, L.cupH],
            [L.rCupTop - 0.008 * S, L.cupH],
            [L.rCupTop - 0.010 * S, L.cupH * 0.55],
            [0, L.cupH * 0.55]
        ], 18));
        ramekinGroup.add(markNamedPart(makeMesh('dipping_sauce_ramekin', cupGeo, matCeramic)));
        cupGeo.dispose();

        const sauceGeo = makeLatheProfile([
            [0, L.cupH * 0.52],
            [L.rCupTop - 0.009 * S, L.cupH * 0.52],
            [L.rCupTop - 0.008 * S, L.cupH - 0.009 * S],
            [L.rCupTop * 0.42, L.cupH - 0.005 * S],
            [0, L.cupH + 0.003 * S]
        ], 16);
        ramekinGroup.add(markNamedPart(makeMesh('dipping_sauce_fill', sauceGeo, matSauce)));
        sauceGeo.dispose();

        const fleckGeo = makeRoundedBox(0.007 * S, 0.003 * S, 0.005 * S, 0.001 * S, 1, 2.2);
        for (const [fi, fx, fz, fyRot] of [
            [1, 0.012, 0.008, 0.4],
            [2, -0.015, 0.005, 1.3],
            [3, 0.004, -0.016, 2.2]
        ]) {
            const fleck = makeMesh(`sauce_herb_fleck_${fi}`, fleckGeo, matParsley);
            fleck.position.set(fx * S, L.cupH - 0.006 * S, fz * S);
            fleck.rotation.y = fyRot;
            ramekinGroup.add(fleck);
        }
        fleckGeo.dispose();

        const lemonPts = [
            [-0.036 * S, 0], [-0.026 * S, 0.016 * S], [0, 0.024 * S],
            [0.026 * S, 0.016 * S], [0.036 * S, 0], [0, -0.004 * S]
        ];
        const lemonGeo = makeBeveledExtrude(lemonPts, 0.018 * S, 0.004 * S, { axis: 'z' });
        const lemon = markNamedPart(makeMesh('garnish_lemon_wedge', lemonGeo, matLemon));
        lemon.position.set(-0.072 * S, L.bucketH + 0.016 * S, 0.078 * S);
        lemon.rotation.set(0.35, 0.62, -0.25);
        animGroup.add(lemon);
        lemonGeo.dispose();

        const leafGeo = makeSmoothBlob(0.018 * S, {
            wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.5, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.10, seed: 47
        });
        for (const [li, lx, ly, lz, lrz] of [
            [1, 0.018, 0.062, 0.056, 0.35],
            [2, -0.044, 0.056, -0.018, -0.45],
            [3, 0.056, 0.046, 0.016, 0.28]
        ]) {
            const leaf = makeMesh(`garnish_parsley_${li}`, leafGeo, matParsley);
            leaf.position.set(lx * S, L.bedY + ly * S, lz * S);
            leaf.rotation.set(0.25, li * 1.2, lrz);
            animGroup.add(leaf);
        }
        leafGeo.dispose();
    }

    // ---- 6. Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, L.bucketH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(bucketMesh, { name: 'col_chicken_bucket', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    if (ramekinGroup) {
        addAutoCollider(ramekinGroup, { name: 'col_sauce_ramekin', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });
    }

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