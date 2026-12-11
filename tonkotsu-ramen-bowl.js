// Asset: tonkotsu_ramen_bowl | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Japanese Tonkotsu Ramen Bowl on wooden coaster with rich broth, wavy noodles,
// seared chashu, ajitama egg, narutomaki fishcake, nori sheets, scallions, chopsticks & ceramic spoon.

export const meta = {
    id: 'tonkotsu_ramen_bowl',
    name: 'Tonkotsu Ramen Bowl',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'tabletop_dish'],
    sceneTags: ['ramen', 'noodles', 'bowl', 'japanese', 'food', 'culinary', 'pickup', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        brothStyle: { type: 'select', group: 'style', default: 'tonkotsu', options: ['tonkotsu', 'shoyu', 'miso_spicy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowlHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.13, max: 0.20, step: 0.01 },
        hasChopsticksAndSpoon: { type: 'boolean', group: 'structure', default: true },
        hasDeluxeToppings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Classic Tonkotsu',
            values: { brothStyle: 'tonkotsu', accentColor: '', bowlHeight: 0.16, hasChopsticksAndSpoon: true, hasDeluxeToppings: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Mini Shoyu Cup',
            values: { brothStyle: 'shoyu', accentColor: '', bowlHeight: 0.13, hasChopsticksAndSpoon: false, hasDeluxeToppings: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Chashu Feast',
            values: { brothStyle: 'miso_spicy', accentColor: '#9E2A2B', bowlHeight: 0.20, hasChopsticksAndSpoon: true, hasDeluxeToppings: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Yatai Midnight Bowl',
            values: { brothStyle: 'miso_spicy', accentColor: '#2B3A4A', bowlHeight: 0.17, hasChopsticksAndSpoon: true, hasDeluxeToppings: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Minimalist Shoyu Bowl',
            values: { brothStyle: 'shoyu', accentColor: '#3A5A40', bowlHeight: 0.15, hasChopsticksAndSpoon: true, hasDeluxeToppings: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['bento_lunch_box', 'bamboo_steamer_dumplings', 'matcha_tea_set', 'izakaya_paper_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCogPoints, makeTaperedTube, makeSmoothBlob, makeSubdividedSheet,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const brothStyle = pick(options.brothStyle, ['tonkotsu', 'shoyu', 'miso_spicy'], 'tonkotsu');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowlHeight = clamp(options.bowlHeight, 0.13, 0.20, 0.16);
    const hasChopsticksAndSpoon = options.hasChopsticksAndSpoon !== undefined ? Boolean(options.hasChopsticksAndSpoon) : true;
    const hasDeluxeToppings = options.hasDeluxeToppings !== undefined ? Boolean(options.hasDeluxeToppings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ brothStyle, accentColor, bowlHeight, hasChopsticksAndSpoon, hasDeluxeToppings, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        tonkotsu: { bowlOuter: '#2A2F38', bowlInner: '#C93B4B', broth: '#E8C58E', oil: '#F29F3D', steam: '#FFF3DC' },
        shoyu: { bowlOuter: '#3B2822', bowlInner: '#D6A86E', broth: '#8A4F26', oil: '#C8782B', steam: '#FFEBD0' },
        miso_spicy: { bowlOuter: '#8B2635', bowlInner: '#2D2926', broth: '#C44D29', oil: '#E83B28', steam: '#FFD7B5' }
    };
    const pal = PALETTES[brothStyle] || PALETTES.tonkotsu;
    const bowlOuterHex = resolveHex(accentColor, pal.bowlOuter);

    const L = strictLayout({
        S,
        coasterW: 0.255 * S,
        coasterH: 0.018 * S,
        bowlH: bowlHeight * S,
        rFoot: 0.088 * S,
        rBelly: 0.158 * S,
        rRim: 0.186 * S,
        wallThick: 0.014 * S,
        brothLocalY: bowlHeight * 0.74 * S,
        rBroth: 0.152 * S,
        rChashu: 0.046 * S,
        rEgg: 0.036 * S,
        rNaruto: 0.033 * S,
        chopstickLen: 0.34 * S
    });

    const bowlBaseY = L.coasterH - 0.003 * S;
    const brothWorldY = bowlBaseY + L.brothLocalY;
    const rimWorldY = bowlBaseY + L.bowlH;

    const matWood = makeMat('mat_ramen_wood', 'wood_natural', {
        color: '#8E5B32', roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matChopstickWood = makeMat('mat_chopstick_wood', 'wood_natural', {
        color: '#D8B27A', roughness: 0.68, metalness: 0.02, microKind: 'wood'
    });
    const matBowlOuter = makeMat('mat_bowl_outer', 'primary_surface', {
        color: bowlOuterHex, roughness: 0.30, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.24
    });
    const matBowlInner = makeMat('mat_bowl_inner', 'secondary_trim', {
        color: pal.bowlInner, roughness: 0.24, metalness: 0.02, clearcoat: 0.42, clearcoatRoughness: 0.20
    });
    const matGoldTrim = makeMat('mat_bowl_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBroth = makeMat('mat_ramen_broth', 'organic_skin', {
        color: pal.broth, roughness: 0.14, metalness: 0.02, aoMode: 'warm', clearcoat: 0.50, clearcoatRoughness: 0.12
    });
    const matOilDrop = makeMat('mat_ramen_oil', 'organic_skin', {
        color: pal.oil, roughness: 0.10, metalness: 0.04, aoMode: 'warm'
    });
    const matNoodle = makeMat('mat_ramen_noodle', 'organic_skin', {
        color: '#F2CA6B', roughness: 0.36, metalness: 0.0, aoMode: 'warm'
    });
    const matChashu = makeMat('mat_chashu_meat', 'organic_skin', {
        color: '#C78A68', roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matChashuCrust = makeMat('mat_chashu_crust', 'organic_skin', {
        color: '#6B341E', roughness: 0.64, metalness: 0.02, aoMode: 'warm'
    });
    const matEggWhite = makeMat('mat_egg_white', 'organic_skin', {
        color: '#FFF6E6', roughness: 0.26, metalness: 0.0, aoMode: 'warm'
    });
    const matEggYolk = makeMat('mat_egg_yolk', 'emissive_core', {
        color: '#FF9424', roughness: 0.12, metalness: 0.02,
        emissive: '#FF8C1A', emissiveIntensity: nightMode ? 0.85 : 0.08,
        dayEmissive: '#FF8C1A', dayEmissiveIntensity: 0.08,
        nightEmissive: '#FF9E2C', nightEmissiveIntensity: 0.85
    });
    const matNaruto = makeMat('mat_narutomaki', 'primary_surface', {
        color: '#FFF8F0', roughness: 0.38, metalness: 0.0
    });
    const matNori = makeMat('mat_nori_seaweed', 'cloth_accent', {
        color: '#1E2A21', roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matScallion = makeMat('mat_scallion_green', 'organic_skin', {
        color: '#4DA649', roughness: 0.34, metalness: 0.0, aoMode: 'warm'
    });
    const matMenma = makeMat('mat_menma_bamboo', 'organic_skin', {
        color: '#B87B3B', roughness: 0.48, metalness: 0.0, aoMode: 'warm'
    });
    const matSteam = makeMat('mat_ramen_steam', 'emissive_core', {
        color: pal.steam, roughness: 0.55, metalness: 0.0,
        emissive: '#FFAD42', emissiveIntensity: nightMode ? 1.15 : 0.04,
        dayEmissive: '#FFF3DC', dayEmissiveIntensity: 0.04,
        nightEmissive: '#FFAD42', nightEmissiveIntensity: 1.15
    });

    const matBowlCrestDecal = makeCanvasDecal('mat_bowl_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#B82936';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFF2D6';
        ctx.lineWidth = w * 0.045;
        for (let row = -1; row <= 1; row++) {
            const wy = cy + row * r * 0.32;
            ctx.beginPath();
            ctx.arc(cx - r * 0.34, wy + r * 0.14, r * 0.30, Math.PI * 1.12, Math.PI * 1.88);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx + r * 0.34, wy + r * 0.14, r * 0.30, Math.PI * 1.12, Math.PI * 1.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.18 });

    const matNarutoDecal = makeCanvasDecal('mat_naruto_swirl_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const maxR = Math.min(w, h) * 0.38;
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F26B8A';
        ctx.lineWidth = w * 0.075;
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let i = 0; i <= 54; i++) {
            const t = i / 54;
            const ang = t * Math.PI * 4.4;
            const rad = t * maxR;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.brothStyle] || PALETTES.tonkotsu;
        const outerHex = rHex(applied.accentColor, p.bowlOuter);
        if (matByName.mat_bowl_outer) matByName.mat_bowl_outer.color.set(outerHex);
        if (matByName.mat_bowl_inner) matByName.mat_bowl_inner.color.set(p.bowlInner);
        if (matByName.mat_ramen_broth) matByName.mat_ramen_broth.color.set(p.broth);
        if (matByName.mat_ramen_oil) matByName.mat_ramen_oil.color.set(p.oil);
        if (matByName.mat_egg_yolk) {
            setDayEmissive(matByName.mat_egg_yolk, '#FF8C1A', 0.08);
            setNightEmissive(matByName.mat_egg_yolk, '#FF9E2C', 0.85);
        }
        if (matByName.mat_ramen_steam) {
            matByName.mat_ramen_steam.color.set(p.steam);
            setDayEmissive(matByName.mat_ramen_steam, p.steam, 0.04);
            setNightEmissive(matByName.mat_ramen_steam, '#FFAD42', 1.15);
        }
    });

    // 1. Wooden Serving Coaster Plinth
    const coasterGeo = makeRoundedBox(L.coasterW, L.coasterH, L.coasterW, 0.006 * S, { segments: 2, smoothness: 2.35, taper: 0.95 });
    const coasterMesh = makeMesh('ramen_wooden_coaster', coasterGeo, matWood);
    coasterMesh.position.set(0, L.coasterH * 0.5, 0);
    animGroup.add(markNamedPart(coasterMesh));
    coasterGeo.dispose();

    const coasterFootGeo = makeRoundedBox(L.coasterW * 0.78, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.2);
    for (const [fi, fz] of [-1, 1].entries()) {
        const foot = makeMesh(`ramen_coaster_rail_${fi + 1}`, coasterFootGeo, matChashuCrust);
        foot.position.set(0, 0.003 * S, fz * L.coasterW * 0.34);
        animGroup.add(foot);
    }
    coasterFootGeo.dispose();

    // 2. Ceramic Donburi Bowl (Watertight Double-Walled Profile)
    const bowlProfile = [
        [0, 0],
        [L.rFoot, 0],
        [L.rFoot * 1.04, L.bowlH * 0.14],
        [L.rBelly * 0.86, L.bowlH * 0.34],
        [L.rBelly * 1.02, L.bowlH * 0.62],
        [L.rRim, L.bowlH * 0.94],
        [L.rRim * 1.01, L.bowlH],
        [L.rRim - L.wallThick, L.bowlH],
        [L.rBelly * 0.96 - L.wallThick, L.bowlH * 0.66],
        [L.rBelly * 0.72, L.bowlH * 0.32],
        [L.rFoot * 0.76, L.bowlH * 0.14],
        [0, L.bowlH * 0.12]
    ];
    const bowlGeo = makeLatheProfile(bowlProfile, 24);
    const bowlMesh = makeMesh('ramen_bowl_body', bowlGeo, matBowlOuter);
    bowlMesh.position.set(0, bowlBaseY, 0);
    animGroup.add(markNamedPart(bowlMesh));
    bowlGeo.dispose();

    const innerLinerGeo = makeLatheProfile([
        [0, L.bowlH * 0.135],
        [L.rFoot * 0.73, L.bowlH * 0.155],
        [L.rBelly * 0.70, L.bowlH * 0.34],
        [L.rRim - L.wallThick - 0.002 * S, L.bowlH - 0.005 * S],
        [L.rRim - L.wallThick * 0.55, L.bowlH - 0.002 * S],
        [L.rRim - L.wallThick * 0.65, L.bowlH * 0.90],
        [0, L.bowlH * 0.14]
    ], 22);
    const innerLinerMesh = makeMesh('ramen_bowl_inner_glaze', innerLinerGeo, matBowlInner);
    innerLinerMesh.position.set(0, bowlBaseY, 0);
    animGroup.add(innerLinerMesh);
    innerLinerGeo.dispose();

    const goldLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRim - L.wallThick * 0.95, L.bowlH - 0.005 * S],
        [L.rRim * 1.022, L.bowlH - 0.005 * S],
        [L.rRim * 1.025, L.bowlH + 0.004 * S],
        [L.rRim - L.wallThick * 0.95, L.bowlH + 0.004 * S]
    ], 24));
    const goldLipMesh = makeMesh('ramen_bowl_gold_lip', goldLipGeo, matGoldTrim);
    goldLipMesh.position.set(0, bowlBaseY, 0);
    animGroup.add(markNamedPart(goldLipMesh));
    goldLipGeo.dispose();

    const midBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBelly * 0.99, L.bowlH * 0.56],
        [L.rBelly * 1.055, L.bowlH * 0.58],
        [L.rBelly * 1.075, L.bowlH * 0.65],
        [L.rBelly * 1.01, L.bowlH * 0.67]
    ], 24));
    const midBandMesh = makeMesh('ramen_bowl_accent_band', midBandGeo, matBowlInner);
    midBandMesh.position.set(0, bowlBaseY, 0);
    animGroup.add(midBandMesh);
    midBandGeo.dispose();

    mountSurfaceDecal('ramen_bowl_front_crest', bowlMesh, matBowlCrestDecal, [0.064 * S, 0.064 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.008 * S], parent: animGroup
    });
    mountSurfaceDecal('ramen_bowl_back_crest', bowlMesh, matBowlCrestDecal, [0.052 * S, 0.052 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.005, conformToSurface: 'auto', offsetUV: [0, 0.008 * S], parent: animGroup
    });

    // 3. Rich Glossy Broth & Oil Droplets
    const brothGeo = makeLatheProfile([
        [0, 0],
        [L.rBroth * 0.92, 0],
        [L.rBroth, 0.016 * S],
        [L.rBroth * 0.96, 0.022 * S],
        [0, 0.024 * S]
    ], 22);
    const brothMesh = makeMesh('ramen_broth_surface', brothGeo, matBroth);
    brothMesh.position.set(0, brothWorldY - 0.020 * S, 0);
    animGroup.add(markNamedPart(brothMesh));
    brothGeo.dispose();

    const oilDropGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (const [oi, ox, oz, os] of [
        [1, 0.072, 0.058, 1.05],
        [2, -0.068, 0.074, 0.85],
        [3, 0.095, -0.018, 0.78],
        [4, -0.024, 0.105, 0.92],
        [5, 0.032, -0.088, 0.72]
    ]) {
        const drop = makeMesh(`ramen_oil_drop_${oi}`, oilDropGeo, matOilDrop, false);
        drop.position.set(ox * S, brothWorldY + 0.0025 * S, oz * S);
        drop.scale.set(os, 0.28, os);
        animGroup.add(drop);
    }
    oilDropGeo.dispose();

    // 4. Sculpted Wavy Ramen Noodle Mound
    const noodleMoundGeo = makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.4, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.08, seed: 11 });
    const noodleMoundMesh = makeMesh('ramen_noodle_mound', noodleMoundGeo, matNoodle);
    noodleMoundMesh.position.set(-0.008 * S, brothWorldY - 0.006 * S, 0.006 * S);
    animGroup.add(markNamedPart(noodleMoundMesh));
    noodleMoundGeo.dispose();

    for (let ni = 0; ni < 6; ni++) {
        const a0 = (ni / 6) * Math.PI * 2 + 0.3;
        const pts = [];
        for (let k = 0; k <= 7; k++) {
            const u = k / 7;
            const ang = a0 + u * 2.15;
            const rad = (0.028 + Math.sin(u * Math.PI) * 0.068) * S;
            const waveY = Math.sin(u * Math.PI * 3.0 + ni) * 0.006 * S;
            const archY = Math.sin(u * Math.PI) * 0.024 * S - 0.008 * S;
            pts.push([Math.cos(ang) * rad, brothWorldY + archY + waveY, Math.sin(ang) * rad]);
        }
        const strandGeo = makeTaperedTube(pts, 0.0062 * S, 14, 6);
        animGroup.add(makeMesh(`ramen_noodle_strand_${ni + 1}`, strandGeo, matNoodle));
        strandGeo.dispose();
    }

    // 5. Braised Chashu Pork Slices (Left-Rear Quadrant)
    const buildChashuSlice = (idx, pos, rot) => {
        const g = makeGroup(`ramen_chashu_group_${idx}`);
        const meatGeo = makeLatheProfile([
            [0, 0], [L.rChashu * 0.90, 0], [L.rChashu * 0.94, 0.011 * S], [L.rChashu * 0.88, 0.015 * S], [0, 0.016 * S]
        ], 16, [1.14, 1.0, 0.88]);
        g.add(makeMesh(`ramen_chashu_meat_${idx}`, meatGeo, matChashu));
        meatGeo.dispose();

        const crustGeo = makeLatheProfile([
            [L.rChashu * 0.84, -0.001 * S], [L.rChashu * 0.98, 0.001 * S],
            [L.rChashu * 0.98, 0.014 * S], [L.rChashu * 0.84, 0.016 * S]
        ], 16, [1.14, 1.0, 0.88]);
        g.add(makeMesh(`ramen_chashu_crust_${idx}`, crustGeo, matChashuCrust));
        crustGeo.dispose();

        g.position.set(pos[0], pos[1], pos[2]);
        g.rotation.set(rot[0], rot[1], rot[2]);
        animGroup.add(markNamedPart(g));
    };

    buildChashuSlice(1, [-0.056 * S, brothWorldY + 0.008 * S, -0.036 * S], [0.24, 0.35, -0.32]);
    if (hasDeluxeToppings) {
        buildChashuSlice(2, [-0.088 * S, brothWorldY + 0.012 * S, 0.018 * S], [0.18, 0.85, -0.44]);
    }

    // 6. Soft-Boiled Ajitama Egg Halves (Right-Front Quadrant)
    const buildAjitamaEgg = (idx, pos, rot) => {
        const eg = makeGroup(`ramen_egg_group_${idx}`);
        const whiteGeo = makeSmoothBlob(L.rEgg, { wSeg: 12, hSeg: 10, amp: 0.02, freq: 2.0, scaleX: 0.92, scaleY: 0.56, scaleZ: 1.18, seed: 21 + idx });
        const whiteMesh = makeMesh(`ramen_egg_white_${idx}`, whiteGeo, matEggWhite);
        eg.add(whiteMesh);
        whiteGeo.dispose();

        const yolkGeo = makeSmoothBlob(L.rEgg * 0.56, { wSeg: 10, hSeg: 8, amp: 0.01, freq: 2.0, scaleX: 1.0, scaleY: 0.62, scaleZ: 1.04, seed: 31 + idx });
        const yolkMesh = makeMesh(`ramen_egg_yolk_${idx}`, yolkGeo, matEggYolk);
        yolkMesh.position.set(0, L.rEgg * 0.34, 0.004 * S);
        eg.add(yolkMesh);
        yolkGeo.dispose();

        eg.position.set(pos[0], pos[1], pos[2]);
        eg.rotation.set(rot[0], rot[1], rot[2]);
        animGroup.add(markNamedPart(eg));
    };

    buildAjitamaEgg(1, [0.068 * S, brothWorldY + 0.006 * S, 0.044 * S], [0.22, -0.45, 0.28]);
    if (hasDeluxeToppings) {
        buildAjitamaEgg(2, [0.082 * S, brothWorldY + 0.009 * S, -0.024 * S], [-0.14, 0.52, 0.36]);
    }

    // 7. Scalloped Narutomaki Fishcake with Spiral Decal
    const narutoGroup = makeGroup('ramen_narutomaki_group');
    const narutoPts = makeCogPoints(12, L.rNaruto, L.rNaruto * 0.87, 0.52);
    const narutoGeo = makeBeveledExtrude(narutoPts, 0.012 * S, 0.0025 * S, { axis: 'y', bevelSegments: 2 });
    const narutoMesh = makeMesh('ramen_narutomaki_body', narutoGeo, matNaruto);
    narutoGroup.add(narutoMesh);
    narutoGeo.dispose();

    mountSurfaceDecal('ramen_narutomaki_swirl', narutoMesh, matNarutoDecal, [L.rNaruto * 1.56, L.rNaruto * 1.56], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0032, parent: narutoGroup
    });
    narutoGroup.position.set(0.012 * S, brothWorldY + 0.016 * S, 0.058 * S);
    narutoGroup.rotation.set(0.32, 0.24, -0.18);
    animGroup.add(markNamedPart(narutoGroup));

    // 8. Toasted Nori Seaweed Sheets (Tucked Upright at Rear Rim)
    const noriAngles = hasDeluxeToppings ? [-0.26, 0.04, 0.34] : [0.05];
    for (const [ni, ang] of noriAngles.entries()) {
        const noriGeo = makeSubdividedSheet(0.064 * S, 0.088 * S, 0.0035 * S, {
            segX: 5, segY: 6, topWidthRatio: 1.04, bottomWidthRatio: 0.94, curveZ: 0.010 * S, pleatAmp: 0.0018 * S, pleatCount: 2
        });
        const noriMesh = makeMesh(`ramen_nori_sheet_${ni + 1}`, noriGeo, matNori);
        const rPlace = L.rBroth * 0.78;
        noriMesh.position.set(Math.sin(ang) * rPlace, brothWorldY + 0.022 * S, -Math.cos(ang) * rPlace);
        noriMesh.rotation.set(-0.24 + (rand() - 0.5) * 0.06, -ang, (rand() - 0.5) * 0.08);
        animGroup.add(ni === 0 ? markNamedPart(noriMesh) : noriMesh);
        noriGeo.dispose();
    }

    // 9. Fresh Chopped Scallions & Menma Bamboo Shoots
    const scallionGeo = makeLatheProfile([
        [0.005 * S, 0], [0.011 * S, 0], [0.011 * S, 0.007 * S], [0.005 * S, 0.007 * S], [0.005 * S, 0]
    ], 10);
    const scallionSpots = [
        [-0.018, 0.018, 0.022], [0.006, 0.024, 0.012], [-0.036, 0.016, 0.048],
        [0.022, 0.020, -0.018], [-0.008, 0.025, -0.006], [0.036, 0.015, 0.016]
    ];
    for (const [si, [sx, sy, sz]] of scallionSpots.entries()) {
        const sc = makeMesh(`ramen_scallion_${si + 1}`, scallionGeo, matScallion);
        sc.position.set(sx * S, brothWorldY + sy * S, sz * S);
        sc.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.6);
        animGroup.add(sc);
    }
    scallionGeo.dispose();

    const menmaGeo = makeRoundedBox(0.014 * S, 0.008 * S, 0.046 * S, 0.003 * S, 1, 2.3);
    for (let mi = 0; mi < 3; mi++) {
        const menma = makeMesh(`ramen_menma_${mi + 1}`, menmaGeo, matMenma);
        menma.position.set((-0.028 + mi * 0.016) * S, brothWorldY + 0.014 * S, (-0.062 + mi * 0.010) * S);
        menma.rotation.set(0.18, 0.42 + mi * 0.22, -0.14);
        animGroup.add(menma);
    }
    menmaGeo.dispose();

    // 10. Bamboo Chopsticks & Ceramic Renge Soup Spoon
    if (hasChopsticksAndSpoon) {
        const stickGroup = makeGroup('ramen_chopsticks_group');
        for (let ci = 0; ci < 2; ci++) {
            const zOff = (ci === 0 ? -0.012 : 0.012) * S;
            const splay = (ci === 0 ? -0.022 : 0.024) * S;
            const stickPts = [
                [-L.chopstickLen * 0.46, 0, zOff],
                [0, 0, zOff + splay * 0.45],
                [L.chopstickLen * 0.54, 0, zOff + splay]
            ];
            const stickGeo = makeTaperedTube(stickPts, [0.0026 * S, 0.0046 * S, 0.0064 * S], 10, 6, { profile: 'rect', squareness: 0.75 });
            stickGroup.add(makeMesh(`ramen_chopstick_${ci + 1}`, stickGeo, matChopstickWood));
            stickGeo.dispose();

            const gripBandPts = [
                [L.chopstickLen * 0.34, 0, zOff + splay * 0.80],
                [L.chopstickLen * 0.51, 0, zOff + splay * 0.97]
            ];
            const gripBandGeo = makeTaperedTube(gripBandPts, [0.0062 * S, 0.0069 * S], 6, 6, { profile: 'rect', squareness: 0.78 });
            stickGroup.add(makeMesh(`ramen_chopstick_grip_${ci + 1}`, gripBandGeo, matBowlInner));
            gripBandGeo.dispose();
        }
        stickGroup.position.set(0.024 * S, rimWorldY + 0.007 * S, 0.116 * S);
        stickGroup.rotation.set(0, -0.22, 0.015);
        animGroup.add(markNamedPart(stickGroup));

        const spoonGroup = makeGroup('ramen_spoon_group');
        const spoonScoopGeo = makeSmoothBlob(0.032 * S, { wSeg: 12, hSeg: 8, amp: 0.015, freq: 2.0, scaleX: 0.88, scaleY: 0.36, scaleZ: 1.38, seed: 44 });
        const spoonScoop = makeMesh('ramen_spoon_scoop', spoonScoopGeo, matBowlInner);
        spoonGroup.add(spoonScoop);
        spoonScoopGeo.dispose();

        const spoonHandlePts = [
            [0, 0.002 * S, 0.032 * S],
            [0, 0.026 * S, 0.072 * S],
            [0, 0.068 * S, 0.118 * S],
            [0, 0.088 * S, 0.132 * S],
            [0, 0.084 * S, 0.146 * S]
        ];
        const spoonHandleGeo = makeTaperedTube(spoonHandlePts, [0.008 * S, 0.0075 * S, 0.0085 * S, 0.0095 * S, 0.007 * S], 12, 6, { profile: 'strap', aspect: 0.45 });
        spoonGroup.add(makeMesh('ramen_spoon_handle', spoonHandleGeo, matBowlInner));
        spoonHandleGeo.dispose();

        spoonGroup.position.set(-0.082 * S, brothWorldY - 0.004 * S, 0.048 * S);
        spoonGroup.rotation.set(0.10, -1.08, 0.08);
        animGroup.add(markNamedPart(spoonGroup));
    }

    // 11. Stylized Rising Steam Wisps (Deluxe / Night Mode)
    if (hasDeluxeToppings || nightMode) {
        const steamSpecs = [
            { x: -0.024 * S, z: -0.010 * S, h: 0.105 * S, phase: 0.0 },
            { x: 0.034 * S, z: 0.014 * S, h: 0.088 * S, phase: 1.8 }
        ];
        for (const [wi, st] of steamSpecs.entries()) {
            const wPts = [];
            for (let k = 0; k <= 6; k++) {
                const u = k / 6;
                wPts.push([
                    st.x + Math.sin(u * Math.PI * 2.2 + st.phase) * 0.014 * S,
                    brothWorldY + 0.042 * S + u * st.h,
                    st.z + Math.cos(u * Math.PI * 1.8 + st.phase) * 0.010 * S
                ]);
            }
            const wGeo = makeTaperedTube(wPts, [0.0025 * S, 0.0058 * S, 0.0064 * S, 0.0052 * S, 0.0042 * S, 0.0028 * S, 0.0012 * S], 12, 6);
            const wMesh = makeMesh(`ramen_steam_wisp_${wi + 1}`, wGeo, matSteam, false);
            wMesh.userData.allowFloat = true;
            animGroup.add(wMesh);
            wGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, bowlBaseY + L.bowlH * 0.55, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ramen_bowl_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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