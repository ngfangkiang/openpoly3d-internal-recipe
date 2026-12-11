// Asset: candy_well | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Miniature Diorama — Wafer-Brick Wishing Well, Candy-Cane Posts, Windlass & Frosting Roof

export const meta = {
    id: 'candy_well',
    name: 'Candy Wishing Well',
    pack: 'candy_fairytale',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.85, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['building_exterior', 'night_windows', 'equippable_sockets'],
    sceneTags: ['well', 'candy', 'fairytale', 'diorama', 'sweet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'strawberry_mint', options: ['strawberry_mint', 'caramel_berry', 'blueberry_lemon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wellDiameter: { type: 'number', group: 'proportion', default: 1.5, min: 1.25, max: 1.8, step: 0.05 },
        roofHeight: { type: 'number', group: 'proportion', default: 1.35, min: 1.1, max: 1.6, step: 0.05 },
        hasLollipopGarden: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Mint Well', values: { colorway: 'strawberry_mint', accentColor: '', wellDiameter: 1.5, roofHeight: 1.35, hasLollipopGarden: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Wafer Well', values: { colorway: 'strawberry_mint', accentColor: '', wellDiameter: 1.25, roofHeight: 1.1, hasLollipopGarden: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Caramel Well', values: { colorway: 'caramel_berry', accentColor: '', wellDiameter: 1.8, roofHeight: 1.6, hasLollipopGarden: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Starlight Syrup Well', values: { colorway: 'blueberry_lemon', accentColor: '#00E5FF', wellDiameter: 1.55, roofHeight: 1.4, hasLollipopGarden: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Low-Eave Well', values: { colorway: 'caramel_berry', accentColor: '#FF9E2C', wellDiameter: 1.65, roofHeight: 1.2, hasLollipopGarden: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gingerbread_cottage', 'lollipop_streetlamp', 'gumdrop_arch_bridge', 'candy_cane_bench'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeFlaredRoof, evalFlaredRoofY, makeSmoothBlob, makeTaperedTube,
        makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['strawberry_mint', 'caramel_berry', 'blueberry_lemon'], 'strawberry_mint');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wellDiameter = clamp(options.wellDiameter, 1.25, 1.8, 1.5);
    const roofHeight = clamp(options.roofHeight, 1.1, 1.6, 1.35);
    const hasLollipopGarden = options.hasLollipopGarden !== undefined ? Boolean(options.hasLollipopGarden) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, wellDiameter, roofHeight, hasLollipopGarden, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        strawberry_mint: {
            wafer: '#E8B886', waferDark: '#C48A58', frosting: '#FFF5EC',
            roof: '#F26B8A', stripe: '#E03E65', grass: '#74CFA0',
            brass: '#D8A648', syrup: '#FF4D8D', lantern: '#FFAE42', gumA: '#FF6B9D', gumB: '#56D8B5'
        },
        caramel_berry: {
            wafer: '#D99E64', waferDark: '#A86A38', frosting: '#FFF6E8',
            roof: '#9C4B8E', stripe: '#C93B5B', grass: '#8DC96E',
            brass: '#E0AD4F', syrup: '#FF8A3D', lantern: '#FFC247', gumA: '#E85D75', gumB: '#F4C44E'
        },
        blueberry_lemon: {
            wafer: '#E6C296', waferDark: '#BA8B5C', frosting: '#F4F9FF',
            roof: '#4B86E8', stripe: '#3362C4', grass: '#6CD4B8',
            brass: '#D9B152', syrup: '#4CE0FF', lantern: '#FFE066', gumA: '#5C9BFF', gumB: '#FFE05C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.strawberry_mint;
    const syrupHex = resolveHex(accentColor, pal.syrup);
    const lanternHex = resolveHex(accentColor, pal.lantern);

    const rOuterVal = wellDiameter * 0.5 * S;
    const plinthHVal = 0.22 * S;
    const wellHVal = 0.92 * S;
    const wellTopYVal = plinthHVal + wellHVal;
    const postHVal = roofHeight * S;
    const roofBaseYVal = wellTopYVal + postHVal;
    const postXVal = rOuterVal + 0.04 * S;

    const L = strictLayout({
        S,
        plinthH: plinthHVal,
        plinthCapH: 0.06 * S,
        rPlinth: rOuterVal + 0.72 * S,
        rOuter: rOuterVal,
        rInner: Math.max(0.32 * S, rOuterVal - 0.16 * S),
        wellH: wellHVal,
        wellTopY: wellTopYVal,
        waterY: wellTopYVal - 0.24 * S,
        postH: postHVal,
        postX: postXVal,
        rPost: 0.095 * S,
        windlassY: wellTopYVal + postHVal * 0.56,
        rAxle: 0.055 * S,
        rBucketTop: 0.16 * S,
        rBucketBot: 0.12 * S,
        bucketH: 0.24 * S,
        bucketTopY: wellTopYVal + postHVal * 0.24,
        roofBaseY: roofBaseYVal,
        roofW: (postXVal * 2) + 0.76 * S,
        roofD: (rOuterVal * 2) + 0.72 * S,
        pitchH: 0.88 * S,
        roofThick: 0.12 * S,
        roofSag: roleProfile.roofSag ? clamp(roleProfile.roofSag * S, 0.06 * S, 0.12 * S, 0.09 * S) : 0.09 * S,
        rLolli: 0.26 * S
    });

    const matGrass = makeMat('mat_candy_grass', 'stone_mineral', { color: pal.grass, roughness: 0.86, metalness: 0.02, aoMode: 'warm' });
    const matWafer = makeMat('mat_candy_wafer', 'wood_natural', { color: pal.wafer, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket' });
    const matWaferDark = makeMat('mat_candy_wafer_dark', 'wood_natural', { color: pal.waferDark, roughness: 0.76, metalness: 0.02, microKind: 'wood' });
    const matRoof = makeMat('mat_candy_roof', 'primary_surface', { color: pal.roof, roughness: 0.56, metalness: 0.04, microKind: 'roof_tiles' });
    const matFrosting = makeMat('mat_candy_frosting', 'secondary_trim', { color: pal.frosting, roughness: 0.42, metalness: 0.02, clearcoat: 0.25, clearcoatRoughness: 0.32 });
    const matStripe = makeMat('mat_candy_stripe', 'cloth_accent', { color: pal.stripe, roughness: 0.36, metalness: 0.04 });
    const matBrass = makeMat('mat_candy_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86 });
    const matGumA = makeMat('mat_candy_gum_a', 'primary_surface', { color: pal.gumA, roughness: 0.24, metalness: 0.04 });
    const matGumB = makeMat('mat_candy_gum_b', 'secondary_trim', { color: pal.gumB, roughness: 0.24, metalness: 0.04 });
    const matSyrup = makeMat('mat_candy_syrup', 'emissive_core', {
        color: syrupHex, roughness: 0.10, metalness: 0.08,
        emissive: syrupHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
        dayEmissive: syrupHex, dayEmissiveIntensity: 0.16,
        nightEmissive: syrupHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matLanternGlow = makeMat('mat_candy_lantern_glow', 'emissive_core', {
        color: lanternHex, roughness: 0.14, metalness: 0.06,
        emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
        dayEmissive: lanternHex, dayEmissiveIntensity: 0.24,
        nightEmissive: lanternHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.strawberry_mint;
        const sHex = rHex(applied.accentColor, p.syrup);
        const lHex = rHex(applied.accentColor, p.lantern);
        if (matByName.mat_candy_grass) matByName.mat_candy_grass.color.set(p.grass);
        if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
        if (matByName.mat_candy_wafer_dark) matByName.mat_candy_wafer_dark.color.set(p.waferDark);
        if (matByName.mat_candy_roof) matByName.mat_candy_roof.color.set(p.roof);
        if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
        if (matByName.mat_candy_stripe) matByName.mat_candy_stripe.color.set(p.stripe);
        if (matByName.mat_candy_brass) matByName.mat_candy_brass.color.set(p.brass);
        if (matByName.mat_candy_gum_a) matByName.mat_candy_gum_a.color.set(p.gumA);
        if (matByName.mat_candy_gum_b) matByName.mat_candy_gum_b.color.set(p.gumB);
        if (matByName.mat_candy_syrup) {
            matByName.mat_candy_syrup.color.set(sHex);
            setDayEmissive(matByName.mat_candy_syrup, sHex, 0.16);
            setNightEmissive(matByName.mat_candy_syrup, sHex, 1.15);
        }
        if (matByName.mat_candy_lantern_glow) {
            matByName.mat_candy_lantern_glow.color.set(lHex);
            setDayEmissive(matByName.mat_candy_lantern_glow, lHex, 0.24);
            setNightEmissive(matByName.mat_candy_lantern_glow, lHex, 1.65);
        }
    });

    // 1. Miniature Diorama Biscuit Plinth & Mint Frosting Turf
    const plinthBaseGeo = makeLatheProfile([
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth, 0.04 * S],
        [L.rPlinth * 0.99, L.plinthH - L.plinthCapH],
        [0, L.plinthH - L.plinthCapH]
    ], 24);
    const plinthBase = markNamedPart(makeMesh('well_plinth_base', plinthBaseGeo, matWaferDark));
    animGroup.add(plinthBase);

    const turfCapGeo = makeLatheProfile([
        [0, L.plinthH - L.plinthCapH - 0.01 * S],
        [L.rPlinth + 0.025 * S, L.plinthH - L.plinthCapH],
        [L.rPlinth + 0.03 * S, L.plinthH - 0.018 * S],
        [L.rPlinth * 0.96, L.plinthH + 0.008 * S],
        [0, L.plinthH + 0.008 * S]
    ], 24);
    const turfCap = markNamedPart(makeMesh('well_plinth_turf', turfCapGeo, matGrass));
    animGroup.add(turfCap);

    // Front wafer stepping stones (clamped strictly inside plinth radius)
    const stepGeo = makeRoundedBox(0.38 * S, 0.055 * S, 0.24 * S, 0.02 * S, 2, 2.35);
    for (const [si, sx, sz, ry] of [
        [1, -0.14 * S, L.rOuter + 0.22 * S, 0.08],
        [2, 0.16 * S, L.rOuter + 0.44 * S, -0.12]
    ]) {
        const clampedZ = Math.min(sz, L.rPlinth - 0.16 * S);
        const st = makeMesh(`wafer_step_${si}`, stepGeo, matWafer);
        st.position.set(sx, L.plinthH + 0.02 * S, clampedZ);
        st.rotation.y = ry;
        animGroup.add(st);
    }
    stepGeo.dispose();

    // 2. Hollow Watertight Well Drum, Marshmallow Bricks & Icing Rim
    const drumGeo = makeLatheProfile([
        [0, L.plinthH - 0.02 * S],
        [L.rOuter * 1.05, L.plinthH - 0.02 * S],
        [L.rOuter * 1.03, L.plinthH + 0.14 * S],
        [L.rOuter, L.wellTopY - 0.08 * S],
        [L.rOuter + 0.04 * S, L.wellTopY],
        [L.rInner - 0.01 * S, L.wellTopY],
        [L.rInner, L.waterY - 0.10 * S],
        [0, L.waterY - 0.10 * S]
    ], 24);
    const wellDrum = markNamedPart(makeMesh('well_wafer_drum', drumGeo, matWafer));
    animGroup.add(wellDrum);

    const brickGeo = makeRoundedBox(0.28 * S, 0.17 * S, 0.11 * S, 0.035 * S, 2, 2.3);
    const brickCount = 10;
    for (let row = 0; row < 2; row++) {
        const rowY = L.plinthH + (0.26 + row * 0.26) * S;
        const angOffset = row === 1 ? Math.PI / brickCount : 0;
        for (let i = 0; i < brickCount; i++) {
            const ang = (i / brickCount) * Math.PI * 2 + angOffset;
            const rPos = L.rOuter - 0.015 * S;
            const br = makeMesh(`well_brick_${row}_${i}`, brickGeo, (i + row) % 2 === 0 ? matWaferDark : matFrosting);
            br.position.set(Math.sin(ang) * rPos, rowY, Math.cos(ang) * rPos);
            br.rotation.set((rand() - 0.5) * 0.05, ang, (rand() - 0.5) * 0.05);
            animGroup.add(br);
        }
    }
    brickGeo.dispose();

    // Thick Glossy Icing Rim Collar & Drips
    const rimPts = [];
    const rRimMid = (L.rOuter + L.rInner) * 0.5 + 0.025 * S;
    const rTube = (L.rOuter - L.rInner) * 0.5 + 0.055 * S;
    for (let k = 0; k <= 12; k++) {
        const a = (k / 12) * Math.PI * 2;
        rimPts.push([rRimMid + Math.cos(a) * rTube, L.wellTopY + 0.02 * S + Math.sin(a) * (rTube * 0.72)]);
    }
    const icingRim = markNamedPart(makeMesh('well_icing_rim', makeLatheProfile(rimPts, 28), matFrosting));
    animGroup.add(icingRim);

    const dripGeo = makeSmoothBlob(0.055 * S, { wSeg: 8, hSeg: 8, amp: 0.08, scaleX: 0.85, scaleY: 1.85, scaleZ: 0.72 });
    for (let d = 0; d < 8; d++) {
        const ang = (d / 8) * Math.PI * 2 + 0.22;
        const dripLen = 0.85 + (d % 3) * 0.22;
        const drip = makeMesh(`icing_drip_${d}`, dripGeo, matFrosting);
        drip.scale.set(1, dripLen, 1);
        drip.position.set(Math.sin(ang) * (L.rOuter + 0.02 * S), L.wellTopY - 0.07 * S * dripLen, Math.cos(ang) * (L.rOuter + 0.02 * S));
        drip.rotation.y = ang;
        animGroup.add(drip);
    }
    dripGeo.dispose();

    // Glowing Magic Syrup Pool & Sugar Bubbles inside Hollow Well
    const waterGeo = makeLatheProfile([
        [0, L.waterY - 0.04 * S],
        [L.rInner - 0.008 * S, L.waterY - 0.04 * S],
        [L.rInner - 0.008 * S, L.waterY],
        [0, L.waterY]
    ], 20);
    const waterSurface = markNamedPart(makeMesh('water_surface', waterGeo, matSyrup, false));
    animGroup.add(waterSurface);

    const bubbleGeo = makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 1, scaleY: 0.65, scaleZ: 1 });
    for (const [bi, bx, bz, bs] of [[1, 0.14 * S, 0.12 * S, 1.0], [2, -0.18 * S, -0.08 * S, 0.75], [3, 0.05 * S, -0.20 * S, 0.6]]) {
        const b = makeMesh(`syrup_bubble_${bi}`, bubbleGeo, matFrosting, false);
        b.scale.setScalar(bs);
        b.position.set(bx, L.waterY + 0.006 * S, bz);
        animGroup.add(b);
    }
    bubbleGeo.dispose();

    // 3. Twin Candy-Cane Support Posts & Brass Collars
    const postGeo = makeLatheProfile([
        [0, L.wellTopY - 0.06 * S],
        [L.rPost, L.wellTopY - 0.06 * S],
        [L.rPost * 0.96, L.roofBaseY + 0.18 * S],
        [0, L.roofBaseY + 0.18 * S]
    ], 16);
    const stripeRibbonGeo = wrapRibbonOnSurface(L.rPost, L.wellTopY + 0.04 * S, L.roofBaseY + 0.06 * S, {
        turns: 2.5, samples: 40, thickness: 0.016 * S, width: 0.072 * S, embed: 0.008 * S, profile: 'strap'
    });
    const collarGeo = makeLatheProfile([
        [0, 0],
        [L.rPost * 1.42, 0],
        [L.rPost * 1.38, 0.09 * S],
        [L.rPost * 1.12, 0.14 * S],
        [0, 0.14 * S]
    ], 16);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const px = sgn * L.postX;
        const post = markNamedPart(makeMesh(`candy_post_${tag}`, postGeo, matFrosting));
        post.position.set(px, 0, 0);
        const stripe = makeMesh(`candy_post_stripe_${tag}`, stripeRibbonGeo, matStripe);
        stripe.position.set(px, 0, 0);
        const baseCollar = makeMesh(`post_collar_bot_${tag}`, collarGeo, matBrass);
        baseCollar.position.set(px, L.wellTopY - 0.02 * S, 0);
        const topCollar = makeMesh(`post_collar_top_${tag}`, collarGeo, matBrass);
        topCollar.position.set(px, L.roofBaseY - 0.10 * S, 0);
        animGroup.add(post, stripe, baseCollar, topCollar);

        // Angled knee braces supporting roof tie beam
        makeStrutBetween(
            `post_brace_${tag}`,
            [px, L.roofBaseY - 0.34 * S, 0],
            [px - sgn * 0.28 * S, L.roofBaseY + 0.02 * S, 0],
            0.036 * S, matWaferDark, { parent: animGroup, embed: 0.025 * S }
        );
    }
    postGeo.dispose(); stripeRibbonGeo.dispose(); collarGeo.dispose();

    // 4. Articulated Windlass Pivot, Crank & Hanging Candy Bucket
    const windlassPivot = markNamedPart(mountPivotAtLocal('windlass_pivot', animGroup, [0, L.windlassY, 0], {
        role: 'windlass_crank', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));

    const axleHalfLen = L.postX + 0.18 * S;
    const axleGeo = makeLatheProfile([
        [0, -axleHalfLen],
        [L.rAxle, -axleHalfLen],
        [L.rAxle, -0.26 * S],
        [L.rAxle * 1.48, -0.24 * S],
        [L.rAxle * 1.48, 0.24 * S],
        [L.rAxle, 0.26 * S],
        [L.rAxle, axleHalfLen],
        [0, axleHalfLen]
    ], 14);
    const axleMesh = markNamedPart(makeMesh('windlass_axle', axleGeo, matWaferDark));
    axleMesh.rotation.z = -Math.PI * 0.5;
    windlassPivot.add(axleMesh);

    const ropeSpoolGeo = makeLatheProfile([
        [0, -0.18 * S],
        [L.rAxle * 1.72, -0.18 * S],
        [L.rAxle * 1.78, -0.09 * S],
        [L.rAxle * 1.70, 0],
        [L.rAxle * 1.78, 0.09 * S],
        [L.rAxle * 1.72, 0.18 * S],
        [0, 0.18 * S]
    ], 16);
    const ropeSpool = makeMesh('windlass_rope_spool', ropeSpoolGeo, matStripe);
    ropeSpool.rotation.z = -Math.PI * 0.5;
    windlassPivot.add(ropeSpool);

    // Peppermint Crank Handle on -X side of windlass
    const crankX = -(L.postX + 0.14 * S);
    makeStrutBetween('crank_arm', [crankX, 0, 0], [crankX, 0.18 * S, 0.08 * S], 0.024 * S, matBrass, { parent: windlassPivot, embed: 0.02 * S });
    makeStrutBetween('crank_grip', [crankX, 0.18 * S, 0.08 * S], [crankX - 0.14 * S, 0.18 * S, 0.08 * S], 0.032 * S, matStripe, { parent: windlassPivot, embed: 0.015 * S });
    const crankKnob = makeMesh('crank_peppermint_knob', makeSmoothBlob(0.052 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.65, scaleY: 1, scaleZ: 1 }), matFrosting);
    crankKnob.position.set(crankX - 0.15 * S, 0.18 * S, 0.08 * S);
    windlassPivot.add(crankKnob);

    // Hanging Rope & Wafer Candy Bucket
    const bailTopY = L.bucketTopY + 0.14 * S;
    makeStrutBetween('well_hanging_rope', [0, L.windlassY - L.rAxle * 1.5, 0], [0, bailTopY, 0], 0.016 * S, matStripe, { parent: animGroup, embed: 0.02 * S });

    const bailCurve = [
        [-L.rBucketTop * 0.96, L.bucketTopY - 0.02 * S, 0],
        [-L.rBucketTop * 0.84, L.bucketTopY + 0.09 * S, 0],
        [0, bailTopY, 0],
        [L.rBucketTop * 0.84, L.bucketTopY + 0.09 * S, 0],
        [L.rBucketTop * 0.96, L.bucketTopY - 0.02 * S, 0]
    ];
    const bucketBail = makeMesh('bucket_bail', makeTaperedTube(bailCurve, 0.014 * S, 16, 8), matBrass);
    animGroup.add(bucketBail);

    const bucketBotY = L.bucketTopY - L.bucketH;
    const bucketGeo = makeLatheProfile([
        [0, bucketBotY],
        [L.rBucketBot, bucketBotY],
        [L.rBucketTop, L.bucketTopY],
        [L.rBucketTop * 0.84, L.bucketTopY],
        [L.rBucketBot * 0.82, bucketBotY + 0.04 * S],
        [0, bucketBotY + 0.04 * S]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('candy_bucket', bucketGeo, matWaferDark));
    animGroup.add(bucketMesh);

    const bucketHoop = makeMesh('bucket_brass_hoop', makeLatheProfile([
        [L.rBucketTop * 0.94, L.bucketTopY - 0.07 * S],
        [L.rBucketTop * 1.03, L.bucketTopY - 0.07 * S],
        [L.rBucketTop * 1.03, L.bucketTopY - 0.03 * S],
        [L.rBucketTop * 0.96, L.bucketTopY - 0.03 * S]
    ], 16), matBrass);
    animGroup.add(bucketHoop);

    const bucketFill = makeMesh('bucket_syrup_fill', makeLatheProfile([
        [0, L.bucketTopY - 0.05 * S],
        [L.rBucketTop * 0.82, L.bucketTopY - 0.05 * S],
        [L.rBucketTop * 0.78, L.bucketTopY - 0.015 * S],
        [0, L.bucketTopY - 0.015 * S]
    ], 14), matSyrup, false);
    animGroup.add(bucketFill);

    // 5. Flared Gingerbread Roof, Gables, Ridge Finials & Front Crest Plaque
    const roofMesh = markNamedPart(makeMesh(
        'well_flared_roof',
        makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
        matRoof
    ));
    roofMesh.position.set(0, L.roofBaseY, 0);
    animGroup.add(roofMesh);

    const gHalfD = L.roofD * 0.36;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
        const gz = -gHalfD + (k / 8) * gHalfD * 2;
        const gy = evalFlaredRoofY(L.postX, gz, L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
        gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.14 * S, 0.02 * S, { axis: 'x', cornerRadius: 0.02 * S });
    for (const sgn of [-1, 1]) {
        const g = makeMesh(`well_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matWafer);
        g.position.set(sgn * L.postX, L.roofBaseY, 0);
        animGroup.add(g);
    }
    gableGeo.dispose();

    const tieBeam = makeMesh('roof_tie_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.24 * S, 0.14 * S, 0.18 * S, 0.03 * S, 2, 2.4)), matWaferDark);
    tieBeam.position.set(0, L.roofBaseY + 0.04 * S, 0);
    animGroup.add(tieBeam);

    const ridgeBeam = markNamedPart(makeMesh('roof_ridge_frosting', bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.14 * S, 0.18 * S, 0.05 * S, 2, 2.2)), matFrosting));
    ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.05 * S, 0);
    animGroup.add(ridgeBeam);

    // Gumdrop Ridge Finials
    const finialGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 1, scaleY: 1.15, scaleZ: 1 });
    for (const [fi, fx] of [[1, -L.roofW * 0.34], [2, 0], [3, L.roofW * 0.34]]) {
        const fin = makeMesh(`ridge_gumdrop_${fi}`, finialGeo, fi === 2 ? matGumA : matGumB);
        fin.position.set(fx, L.roofBaseY + L.pitchH + 0.17 * S, 0);
        animGroup.add(fin);
    }
    finialGeo.dispose();

    // Front (+Z) & Back (-Z) Icing Eave Fascia Medallions
    const plaqueGeo = makeLatheProfile([
        [0, -0.03 * S],
        [0.19 * S, -0.03 * S],
        [0.21 * S, 0.015 * S],
        [0.18 * S, 0.045 * S],
        [0, 0.045 * S]
    ], 18);
    const frontPlaque = markNamedPart(makeMesh('roof_front_medallion', plaqueGeo, matWaferDark));
    frontPlaque.rotation.x = Math.PI * 0.5;
    frontPlaque.position.set(0, L.roofBaseY + 0.18 * S, L.roofD * 0.44);
    animGroup.add(frontPlaque);

    const backPlaque = makeMesh('roof_back_medallion', plaqueGeo, matWaferDark);
    backPlaque.rotation.x = -Math.PI * 0.5;
    backPlaque.position.set(0, L.roofBaseY + 0.18 * S, -L.roofD * 0.44);
    animGroup.add(backPlaque);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_candy_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.frosting;
        ctx2d.fillRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        for (let s = 0; s < 8; s++) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            const a0 = (s / 8) * Math.PI * 2;
            const a1 = a0 + Math.PI / 8;
            ctx2d.arc(cx, cy, w * 0.44, a0, a1);
            ctx2d.closePath();
            ctx2d.fillStyle = pal.stripe;
            ctx2d.fill();
        }
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.15, 0, Math.PI * 2);
        ctx2d.fillStyle = pal.brass;
        ctx2d.fill();
        ctx2d.lineWidth = w * 0.04;
        ctx2d.strokeStyle = pal.frosting;
        ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.08 });

    mountSurfaceDecal('front_peppermint_decal', frontPlaque, crestMat, [0.32 * S, 0.32 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });
    mountSurfaceDecal('back_peppermint_decal', backPlaque, crestMat, [0.32 * S, 0.32 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 6. Hero Asymmetric Lollipop Garden & Hanging Sugar Lantern (Structure Knob)
    if (hasLollipopGarden) {
        // Giant Swirl Lollipop on Front-Left Plinth (clamped inside rPlinth)
        const lolliX = Math.min(L.rPlinth - 0.30 * S, L.rOuter + 0.34 * S);
        const lolliZ = Math.min(L.rPlinth - 0.34 * S, L.rOuter * 0.46);
        const lolliTopY = L.plinthH + 1.05 * S;
        const stickGeo = makeLatheProfile([
            [0, L.plinthH - 0.02 * S],
            [0.032 * S, L.plinthH - 0.02 * S],
            [0.028 * S, lolliTopY],
            [0, lolliTopY]
        ], 10);
        const lolliStick = makeMesh('lollipop_stick', stickGeo, matFrosting);
        lolliStick.position.set(lolliX, 0, lolliZ);
        animGroup.add(lolliStick);

        const lolliDiscGeo = makeLatheProfile([
            [0, -0.055 * S],
            [L.rLolli * 0.92, -0.055 * S],
            [L.rLolli, -0.02 * S],
            [L.rLolli, 0.02 * S],
            [L.rLolli * 0.92, 0.055 * S],
            [0, 0.055 * S]
        ], 20);
        const lolliDisc = markNamedPart(makeMesh('giant_lollipop_head', lolliDiscGeo, matGumA));
        lolliDisc.rotation.set(Math.PI * 0.5, -0.35, 0);
        lolliDisc.position.set(lolliX, lolliTopY + L.rLolli * 0.85, lolliZ);
        animGroup.add(lolliDisc);

        const swirlMat = makeCanvasDecal('mat_lollipop_swirl', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.gumA;
            ctx2d.fillRect(0, 0, w, h);
            const cx = w * 0.5, cy = h * 0.5;
            ctx2d.strokeStyle = pal.frosting;
            ctx2d.lineWidth = w * 0.085;
            ctx2d.lineCap = 'round';
            ctx2d.beginPath();
            for (let t = 0; t <= 90; t++) {
                const a = (t / 90) * Math.PI * 6.5;
                const rad = (t / 90) * w * 0.41;
                const px = cx + Math.cos(a) * rad;
                const py = cy + Math.sin(a) * rad;
                if (t === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.stroke();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05 });

        mountSurfaceDecal('lollipop_swirl_front', lolliDisc, swirlMat, [L.rLolli * 1.75, L.rLolli * 1.75], {
            face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, parent: lolliDisc
        });
        mountSurfaceDecal('lollipop_swirl_back', lolliDisc, swirlMat, [L.rLolli * 1.75, L.rLolli * 1.75], {
            face: '-y', shape: 'circle', surfaceOffset: 0.005 * S, parent: lolliDisc
        });

        // Hanging Sugar-Crystal Lantern on Right (-X) Post
        const armY = L.roofBaseY - 0.16 * S;
        const lanX = -(L.postX + 0.34 * S);
        const lanZ = 0.18 * S;
        makeStrutBetween('lantern_bracket_arm', [-L.postX, armY, 0], [lanX, armY + 0.04 * S, lanZ], 0.022 * S, matBrass, { parent: animGroup, embed: 0.025 * S });
        makeStrutBetween('lantern_hang_chain', [lanX, armY + 0.04 * S, lanZ], [lanX, armY - 0.18 * S, lanZ], 0.012 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

        const lanCapY = armY - 0.20 * S;
        const lanCap = makeMesh('lantern_top_cap', makeLatheProfile([
            [0, 0], [0.11 * S, 0], [0.08 * S, 0.05 * S], [0.03 * S, 0.08 * S], [0, 0.08 * S]
        ], 8), matBrass);
        lanCap.position.set(lanX, lanCapY, lanZ);
        animGroup.add(lanCap);

        const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.11 * S], [0.06 * S, -0.06 * S], [0.085 * S, 0.02 * S], [0.06 * S, 0.09 * S], [0, 0.11 * S]
        ], 6)));
        const lanCrystal = markNamedPart(makeMesh('lantern_sugar_crystal', crystalGeo, matLanternGlow, false));
        lanCrystal.position.set(lanX, lanCapY - 0.09 * S, lanZ);
        animGroup.add(lanCrystal);

        const lanBotCap = makeMesh('lantern_bot_cap', makeLatheProfile([
            [0, -0.04 * S], [0.075 * S, 0], [0.05 * S, 0.02 * S], [0, 0.02 * S]
        ], 8), matBrass);
        lanBotCap.position.set(lanX, lanCapY - 0.20 * S, lanZ);
        animGroup.add(lanBotCap);

        // Gumdrop & Macaron Clusters around Back & Sides of Plinth (for 360° polish)
        const gumGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.05, scaleY: 1.12, scaleZ: 1.05 });
        const gumPlacements = [
            [1, -(L.rOuter + 0.28 * S), -0.34 * S, 1.0, matGumB],
            [2, -(L.rOuter + 0.18 * S), -0.54 * S, 0.72, matGumA],
            [3, L.rOuter + 0.24 * S, -0.40 * S, 0.92, matGumB],
            [4, -0.18 * S, -(L.rOuter + 0.28 * S), 0.85, matGumA]
        ];
        for (const [gi, gx, gz, gs, gmat] of gumPlacements) {
            const dist = Math.hypot(gx, gz);
            const maxR = L.rPlinth - 0.16 * S;
            const clampScale = dist > maxR ? maxR / dist : 1.0;
            const gd = makeMesh(`plinth_gumdrop_${gi}`, gumGeo, gmat);
            gd.scale.setScalar(gs);
            gd.position.set(gx * clampScale, L.plinthH + 0.08 * S * gs, gz * clampScale);
            animGroup.add(gd);
        }
        gumGeo.dispose();
    }

    // 7. Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rOuter + 0.32 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.26 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, L.bucketTopY, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });

    addAutoCollider([plinthBase, turfCap, wellDrum], { name: 'col_well_base', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([roofMesh, ridgeBeam], { name: 'col_well_roof', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}