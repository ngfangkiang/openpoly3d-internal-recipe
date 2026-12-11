// Asset: dumpling | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi pleated dim sum dumplings in bamboo steamer or glazed porcelain saucer with soy-chili dip & chopsticks.
// Rig: handheld_showcase | Pivot: bottom-center (auto-bottom) | Budget: ~3.2k–4.8k tris

export const meta = {
    id: 'dumpling',
    name: 'Steamed Dumpling',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['dumpling', 'dim_sum', 'food', 'steamer', 'culinary', 'pickup', 'vinyl_chibi'],
    region: ['east_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        doughStyle: { type: 'select', group: 'style', default: 'classic_jade', options: ['classic_jade', 'golden_gyoza', 'crystal_har_gow', 'taro_blossom'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        dumplingCount: { type: 'select', group: 'structure', default: 'trio', options: ['single', 'duo', 'trio'] },
        hasBambooSteamer: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Bamboo Trio', values: { doughStyle: 'classic_jade', accentColor: '', plumpness: 1.0, dumplingCount: 'trio', hasBambooSteamer: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Crystal Har Gow Solo', values: { doughStyle: 'crystal_har_gow', accentColor: '', plumpness: 0.80, dumplingCount: 'single', hasBambooSteamer: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Golden Gyoza', values: { doughStyle: 'golden_gyoza', accentColor: '', plumpness: 1.25, dumplingCount: 'trio', hasBambooSteamer: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Market Steam', values: { doughStyle: 'classic_jade', accentColor: '#FF9E2C', plumpness: 1.05, dumplingCount: 'duo', hasBambooSteamer: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Taro Blossom Plate', values: { doughStyle: 'taro_blossom', accentColor: '#FF3B6B', plumpness: 1.15, dumplingCount: 'duo', hasBambooSteamer: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ramen_bowl', 'boba_milk_tea', 'sushi_platter', 'matcha_mochi'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const doughStyle = pick(options.doughStyle, ['classic_jade', 'golden_gyoza', 'crystal_har_gow', 'taro_blossom'], 'classic_jade');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.75, 1.30, 1.0);
    const dumplingCount = pick(options.dumplingCount, ['single', 'duo', 'trio'], 'trio');
    const hasBambooSteamer = options.hasBambooSteamer !== undefined ? Boolean(options.hasBambooSteamer) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ doughStyle, accentColor, plumpness, dumplingCount, hasBambooSteamer, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: 'loot_pickup', sceneTags: meta.sceneTags
    });

    const PALETTES = {
        classic_jade: {
            dough: '#F7E9CF', pleat: '#FFF5E2', sear: '#DFC59B', leaf: '#4CA84A',
            bamboo: '#C99A5B', bambooDark: '#9A6C37', ceramic: '#E8EFEA', ceramicRim: '#2E6F5E',
            sauce: '#4A1B12', chili: '#D93829', glow: '#FF9E2C', doughRough: 0.48
        },
        golden_gyoza: {
            dough: '#E8B974', pleat: '#F5D59C', sear: '#A65624', leaf: '#56A846',
            bamboo: '#B98749', bambooDark: '#825629', ceramic: '#323842', ceramicRim: '#C93B4B',
            sauce: '#6B1C14', chili: '#E6392E', glow: '#FF7B29', doughRough: 0.56
        },
        crystal_har_gow: {
            dough: '#F4EAE4', pleat: '#FFF9F5', sear: '#F0B6A8', leaf: '#3B9C5A',
            bamboo: '#D4AB6A', bambooDark: '#A3773E', ceramic: '#F2F6FA', ceramicRim: '#2F6FD6',
            sauce: '#5A2416', chili: '#FF5A4E', glow: '#FFB74D', doughRough: 0.34
        },
        taro_blossom: {
            dough: '#E4D2EC', pleat: '#F3E8F8', sear: '#C6A8D4', leaf: '#4FA368',
            bamboo: '#C79B63', bambooDark: '#8F6438', ceramic: '#FFF6E8', ceramicRim: '#B84A7A',
            sauce: '#451A22', chili: '#FF3B6B', glow: '#FF6B9A', doughRough: 0.46
        }
    };
    const pal = PALETTES[doughStyle] || PALETTES.classic_jade;
    const accentHex = resolveHex(accentColor, pal.chili);
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plumpness,
        rBasket: 0.190 * S,
        rInner: 0.168 * S,
        hBasket: 0.092 * S,
        yDeck: 0.034 * S,
        rPlate: 0.194 * S,
        hPlateRim: 0.032 * S,
        yPlateDeck: 0.016 * S,
        rSauce: 0.068 * S,
        hSauce: 0.030 * S,
        sauceX: 0.236 * S,
        sauceZ: 0.088 * S,
        rStick: 0.0065 * S,
        stickLen: 0.34 * S
    });

    const matDough = makeMat('mat_dumpling_dough', 'organic_skin', {
        color: pal.dough, roughness: pal.doughRough, metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.74, aoTop: 1.04
    });
    const matPleat = makeMat('mat_dumpling_pleat', 'organic_skin', {
        color: pal.pleat, roughness: Math.max(0.30, pal.doughRough - 0.06), metalness: 0.02,
        aoMode: 'warm', aoBottom: 0.80, aoTop: 1.05
    });
    const matSear = makeMat('mat_dumpling_sear', 'organic_skin', {
        color: pal.sear, roughness: 0.62, metalness: 0.0, aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_garnish_leaf', 'cloth_accent', {
        color: pal.leaf, roughness: 0.56, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matBamboo = makeMat('mat_steamer_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.76, metalness: 0.02, microKind: 'woven_basket'
    });
    const matBambooDark = makeMat('mat_steamer_rattan', 'wood_natural', {
        color: pal.bambooDark, roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matCeramic = makeMat('mat_ceramic_dish', 'primary_surface', {
        color: pal.ceramic, roughness: 0.22, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.14
    });
    const matCeramicRim = makeMat('mat_ceramic_rim', 'secondary_trim', {
        color: pal.ceramicRim, roughness: 0.24, metalness: 0.08, clearcoat: 0.40, clearcoatRoughness: 0.16
    });
    const matSauce = makeMat('mat_dipping_sauce', 'emissive_core', {
        color: pal.sauce, roughness: 0.10, metalness: 0.08, clearcoat: 0.65, clearcoatRoughness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matChili = makeMat('mat_chili_accent', 'secondary_trim', {
        color: accentHex, roughness: 0.18, metalness: 0.04
    });
    const matBrass = makeMat('mat_chopstick_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matSteam = makeMat('mat_steam_wisp', 'emissive_core', {
        color: '#FFF6E5', roughness: 0.42, metalness: 0.0,
        transparent: true, opacity: nightMode ? 0.58 : 0.32, side: THREE.FrontSide, depthWrite: false,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.12,
        dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    const matStampDecal = makeCanvasDecal('mat_dimsum_stamp', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#FFF5E1';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.02;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#C93B4B';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('DIM', cx, cy - h * 0.10, w * 0.62);
        ctx.font = `bold ${Math.round(w * 0.19)}px sans-serif`;
        ctx.fillText('SUM', cx, cy + h * 0.14, w * 0.62);
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.doughStyle] || PALETTES.classic_jade;
        const aHex = rHex(applied.accentColor, p.chili);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_dumpling_dough) {
            matByName.mat_dumpling_dough.color.set(p.dough);
            matByName.mat_dumpling_dough.roughness = p.doughRough;
        }
        if (matByName.mat_dumpling_pleat) matByName.mat_dumpling_pleat.color.set(p.pleat);
        if (matByName.mat_dumpling_sear) matByName.mat_dumpling_sear.color.set(p.sear);
        if (matByName.mat_garnish_leaf) matByName.mat_garnish_leaf.color.set(p.leaf);
        if (matByName.mat_steamer_bamboo) matByName.mat_steamer_bamboo.color.set(p.bamboo);
        if (matByName.mat_steamer_rattan) matByName.mat_steamer_rattan.color.set(p.bambooDark);
        if (matByName.mat_ceramic_dish) matByName.mat_ceramic_dish.color.set(p.ceramic);
        if (matByName.mat_ceramic_rim) matByName.mat_ceramic_rim.color.set(p.ceramicRim);
        if (matByName.mat_chili_accent) matByName.mat_chili_accent.color.set(aHex);
        if (matByName.mat_dipping_sauce) {
            matByName.mat_dipping_sauce.color.set(p.sauce);
            setDayEmissive(matByName.mat_dipping_sauce, gHex, 0.04);
            setNightEmissive(matByName.mat_dipping_sauce, gHex, 0.55);
        }
        if (matByName.mat_steam_wisp) {
            setDayEmissive(matByName.mat_steam_wisp, '#FFF6E5', 0.12);
            setNightEmissive(matByName.mat_steam_wisp, gHex, 0.95);
        }
    });

    const ySeatBase = hasBambooSteamer ? L.yDeck : L.yPlateDeck;
    const rimRestY = hasBambooSteamer ? L.hBasket : L.hPlateRim;
    const rOuterBase = hasBambooSteamer ? L.rBasket : L.rPlate;

    if (hasBambooSteamer) {
        const wallGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBasket * 0.94, 0], [L.rBasket, 0.012 * S],
            [L.rBasket, L.hBasket - 0.008 * S], [L.rBasket - 0.006 * S, L.hBasket],
            [L.rInner + 0.004 * S, L.hBasket], [L.rInner, L.hBasket - 0.008 * S],
            [L.rInner, L.yDeck], [0, L.yDeck]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('steamer_basket_body', wallGeo, matBamboo)));
        wallGeo.dispose();

        for (const [bandIdx, by] of [[1, 0.018 * S], [2, L.hBasket - 0.014 * S]]) {
            const bandPts = [];
            for (let i = 0; i < 24; i++) {
                const a = (i / 24) * Math.PI * 2;
                bandPts.push([Math.cos(a) * (L.rBasket + 0.003 * S), by, Math.sin(a) * (L.rBasket + 0.003 * S)]);
            }
            const bandGeo = makeTaperedTube(bandPts, 0.0075 * S, 24, 6, { closed: true, profile: 'd_trim' });
            animGroup.add(makeMesh(`steamer_rattan_band_${bandIdx}`, bandGeo, matBambooDark));
            bandGeo.dispose();
        }

        const lashGeo = makeRoundedBox(0.018 * S, L.hBasket * 0.78, 0.014 * S, 0.004 * S, 1, 2.3);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const lash = makeMesh(`steamer_rattan_lash_${i + 1}`, lashGeo, matBambooDark);
            lash.position.set(Math.cos(ang) * (L.rBasket + 0.001 * S), L.hBasket * 0.50, Math.sin(ang) * (L.rBasket + 0.001 * S));
            lash.rotation.y = -ang + Math.PI * 0.5;
            animGroup.add(lash);
        }
        lashGeo.dispose();

        const slatGeo = makeRoundedBox(L.rInner * 1.82, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.2);
        for (let i = -2; i <= 2; i++) {
            const slat = makeMesh(`steamer_deck_slat_${i + 3}`, slatGeo, matBambooDark);
            const zOff = i * 0.044 * S;
            const spanRatio = Math.sqrt(Math.max(0.25, 1 - (zOff / L.rInner) * (zOff / L.rInner)));
            slat.scale.set(spanRatio * 0.94, 1, 1);
            slat.position.set(0, L.yDeck + 0.001 * S, zOff);
            animGroup.add(slat);
        }
        slatGeo.dispose();

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.012 * S, 0.005 * S, 2, 2.3));
        const brandTag = makeMesh('steamer_brand_tag', tagGeo, matBambooDark);
        brandTag.position.set(0, L.hBasket * 0.50, L.rBasket + 0.006 * S);
        animGroup.add(markNamedPart(brandTag));
        tagGeo.dispose();

        mountSurfaceDecal('steamer_stamp_decal', brandTag, matStampDecal, [0.044 * S, 0.044 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    } else {
        const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rPlate * 0.58, 0], [L.rPlate * 0.64, 0.008 * S],
            [L.rPlate * 0.92, 0.018 * S], [L.rPlate, L.hPlateRim - 0.004 * S],
            [L.rPlate - 0.006 * S, L.hPlateRim], [L.rPlate * 0.84, L.yPlateDeck + 0.004 * S],
            [L.rPlate * 0.54, L.yPlateDeck], [0, L.yPlateDeck]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('porcelain_plate_body', plateGeo, matCeramic)));
        plateGeo.dispose();

        const rimPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            rimPts.push([Math.cos(a) * (L.rPlate - 0.004 * S), L.hPlateRim, Math.sin(a) * (L.rPlate - 0.004 * S)]);
        }
        const rimGeo = makeTaperedTube(rimPts, 0.0055 * S, 24, 6, { closed: true });
        animGroup.add(makeMesh('porcelain_plate_rim', rimGeo, matCeramicRim));
        rimGeo.dispose();

        const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.026 * S, 0.024 * S, 0.007 * S, 2, 2.3));
        const chopRest = makeMesh('porcelain_chopstick_rest', restGeo, matCeramicRim);
        chopRest.position.set(0, 0.013 * S, L.rPlate + 0.024 * S);
        animGroup.add(markNamedPart(chopRest));
        restGeo.dispose();

        mountSurfaceDecal('plate_emblem_decal', chopRest, matStampDecal, [0.020 * S, 0.020 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });
    }

    const leafMatGeo = makeLatheProfile([
        [0, 0], [L.rInner * 0.88, 0.001 * S], [L.rInner * 0.94, 0.007 * S],
        [L.rInner * 0.80, 0.006 * S], [0, 0.005 * S]
    ], 18, [1.0, 1.0, 0.94]);
    const leafLiner = makeMesh('napa_leaf_liner', leafMatGeo, matLeaf);
    leafLiner.position.set(0, ySeatBase + 0.002 * S, 0);
    animGroup.add(markNamedPart(leafLiner));
    leafMatGeo.dispose();

    const dumplingLayouts = {
        single: [{ x: 0, z: 0, r: 0.094 * S, yaw: 0.22 }],
        duo: [
            { x: -0.068 * S, z: 0.014 * S, r: 0.072 * S, yaw: 0.45 },
            { x: 0.068 * S, z: -0.014 * S, r: 0.072 * S, yaw: -0.65 }
        ],
        trio: [
            { x: 0, z: 0.066 * S, r: 0.062 * S, yaw: 0.18 },
            { x: -0.064 * S, z: -0.044 * S, r: 0.062 * S, yaw: 2.25 },
            { x: 0.064 * S, z: -0.044 * S, r: 0.062 * S, yaw: -1.95 }
        ]
    };
    const items = dumplingLayouts[dumplingCount] || dumplingLayouts.trio;

    const scallionRingPts = [];
    for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        scallionRingPts.push([Math.cos(a) * 0.011 * S, 0, Math.sin(a) * 0.011 * S]);
    }
    const scallionGeo = makeTaperedTube(scallionRingPts, 0.0032 * S, 10, 5, { closed: true });
    const chiliBitGeo = makeSmoothBlob(0.0055 * S, { wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.4, scaleY: 0.5, scaleZ: 0.9, seed: 31 });

    items.forEach((item, idx) => {
        const dNum = idx + 1;
        const rDump = item.r;
        const hDump = rDump * 1.16 * plumpness;
        const yBase = ySeatBase + 0.003 * S;
        const tiltX = (rand() - 0.5) * 0.055;
        const tiltZ = (rand() - 0.5) * 0.055;

        const searGeo = makeLatheProfile([
            [0, 0], [rDump * 0.72, 0], [rDump * 0.84, hDump * 0.14],
            [rDump * 0.76, hDump * 0.22], [0, hDump * 0.20]
        ], 14);
        const searMesh = makeMesh(`dumpling_${dNum}_base_sear`, searGeo, matSear);
        searMesh.position.set(item.x, yBase, item.z);
        animGroup.add(searMesh);
        searGeo.dispose();

        const bodyGeo = makeLatheProfile([
            [0, hDump * 0.04],
            [rDump * 0.76, hDump * 0.04],
            [rDump * 0.98, hDump * 0.30],
            [rDump * 0.94, hDump * 0.58],
            [rDump * 0.68, hDump * 0.80],
            [rDump * 0.30, hDump * 0.94],
            [rDump * 0.18, hDump * 1.00],
            [0, hDump * 0.94]
        ], 18);
        const bodyMesh = makeMesh(`dumpling_${dNum}_body`, bodyGeo, matDough);
        bodyMesh.position.set(item.x, yBase, item.z);
        bodyMesh.rotation.set(tiltX, item.yaw, tiltZ);
        animGroup.add(markNamedPart(bodyMesh));
        bodyGeo.dispose();

        const pleatCount = dumplingCount === 'single' ? 8 : 6;
        for (let p = 0; p < pleatCount; p++) {
            const baseAng = item.yaw + (p / pleatCount) * Math.PI * 2;
            const twist = 0.42;
            const pts = [];
            for (let k = 0; k <= 4; k++) {
                const t = k / 4;
                const ang = baseAng + t * twist;
                const rad = rDump * (0.94 * (1 - t) + 0.16 * t) + 0.003 * S * Math.sin(t * Math.PI);
                const py = yBase + hDump * (0.34 + 0.64 * t);
                pts.push([item.x + Math.cos(ang) * rad, py, item.z + Math.sin(ang) * rad]);
            }
            const pleatGeo = makeTaperedTube(pts, [rDump * 0.10, rDump * 0.13, rDump * 0.11, rDump * 0.08, rDump * 0.06], 6, 5, { profile: 'round' });
            animGroup.add(makeMesh(`dumpling_${dNum}_pleat_${p + 1}`, pleatGeo, matPleat));
            pleatGeo.dispose();
        }

        const knotGeo = makeSmoothBlob(rDump * 0.24, {
            wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 1.12, scaleY: 0.72, scaleZ: 1.06, seed: 10 + dNum * 7
        });
        const knotMesh = makeMesh(`dumpling_${dNum}_crown_knot`, knotGeo, matPleat);
        knotMesh.position.set(item.x, yBase + hDump * 0.98, item.z);
        knotMesh.rotation.set(tiltX, item.yaw + 0.3, tiltZ);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const ringMesh = makeMesh(`dumpling_${dNum}_scallion`, scallionGeo, matLeaf);
        ringMesh.position.set(item.x + Math.cos(item.yaw) * rDump * 0.14, yBase + hDump * 1.03, item.z + Math.sin(item.yaw) * rDump * 0.14);
        ringMesh.rotation.set(0.18, item.yaw, -0.14);
        animGroup.add(ringMesh);

        if (idx === 0 || dumplingCount === 'trio') {
            const fleck = makeMesh(`dumpling_${dNum}_chili_fleck`, chiliBitGeo, matChili);
            fleck.position.set(item.x - Math.sin(item.yaw) * rDump * 0.22, yBase + hDump * 0.96, item.z + Math.cos(item.yaw) * rDump * 0.22);
            fleck.rotation.set(0.25, item.yaw + 0.8, 0.15);
            animGroup.add(fleck);
        }
    });

    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rSauce * 0.56, 0], [L.rSauce * 0.94, L.hSauce * 0.45],
        [L.rSauce, L.hSauce], [L.rSauce * 0.88, L.hSauce],
        [L.rSauce * 0.78, L.hSauce * 0.38], [0, L.hSauce * 0.32]
    ], 18));
    const sauceDish = makeMesh('dipping_sauce_dish', saucerGeo, matCeramic);
    sauceDish.position.set(L.sauceX, 0, L.sauceZ);
    animGroup.add(markNamedPart(sauceDish));
    saucerGeo.dispose();

    const saucePoolGeo = makeLatheProfile([
        [0, L.hSauce * 0.32], [L.rSauce * 0.78, L.hSauce * 0.32],
        [L.rSauce * 0.84, L.hSauce * 0.74], [0, L.hSauce * 0.76]
    ], 16);
    const saucePool = makeMesh('dipping_sauce_liquid', saucePoolGeo, matSauce, false);
    saucePool.position.set(L.sauceX, 0, L.sauceZ);
    animGroup.add(markNamedPart(saucePool));
    saucePoolGeo.dispose();

    const sauceRing = makeMesh('sauce_scallion_ring', scallionGeo, matLeaf);
    sauceRing.position.set(L.sauceX - 0.012 * S, L.hSauce * 0.77, L.sauceZ + 0.008 * S);
    animGroup.add(sauceRing);

    const sauceChili = makeMesh('sauce_chili_drop', chiliBitGeo, matChili);
    sauceChili.position.set(L.sauceX + 0.016 * S, L.hSauce * 0.77, L.sauceZ - 0.010 * S);
    animGroup.add(sauceChili);

    scallionGeo.dispose();
    chiliBitGeo.dispose();

    const chordDist = rOuterBase * 0.68;
    const stickY = rimRestY + L.rStick * 0.65;
    for (const [si, zOff, fanYaw] of [[1, -chordDist, 0.04], [2, -chordDist - 0.018 * S, -0.02]]) {
        const stickGeo = makeLatheProfile([
            [0, -L.stickLen * 0.5], [L.rStick * 0.42, -L.stickLen * 0.5],
            [L.rStick * 0.96, L.stickLen * 0.32], [L.rStick, L.stickLen * 0.5],
            [0, L.stickLen * 0.5]
        ], 8);
        const stick = makeMesh(`bamboo_chopstick_${si}`, stickGeo, matBambooDark);
        stick.rotation.set(0, fanYaw, -Math.PI * 0.5);
        stick.position.set(0.02 * S, stickY, zOff);
        animGroup.add(markNamedPart(stick));
        stickGeo.dispose();

        const ferruleGeo = makeLatheProfile([
            [0, L.stickLen * 0.30], [L.rStick * 1.08, L.stickLen * 0.30],
            [L.rStick * 1.08, L.stickLen * 0.38], [0, L.stickLen * 0.38]
        ], 8);
        const ferrule = makeMesh(`chopstick_brass_band_${si}`, ferruleGeo, matBrass);
        ferrule.rotation.set(0, fanYaw, -Math.PI * 0.5);
        ferrule.position.set(0.02 * S, stickY, zOff);
        animGroup.add(ferrule);
        ferruleGeo.dispose();
    }

    if (nightMode) {
        const steamSpecs = [
            { x: -0.03 * S, y: ySeatBase + 0.135 * S * plumpness, z: 0.02 * S, r: 0.016 * S },
            { x: 0.035 * S, y: ySeatBase + 0.165 * S * plumpness, z: -0.02 * S, r: 0.013 * S }
        ];
        steamSpecs.forEach((st, idx) => {
            const wispGeo = makeSmoothBlob(st.r, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 0.9, scaleY: 1.35, scaleZ: 0.9, seed: 70 + idx * 13 });
            const wisp = makeMesh(`steam_glow_wisp_${idx + 1}`, wispGeo, matSteam, false);
            wisp.position.set(st.x, st.y, st.z);
            wisp.userData.allowFloat = true;
            animGroup.add(wisp);
            wispGeo.dispose();
        });
    }

    addSocket('pickup_center', animGroup, [0, ySeatBase + 0.06 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_dumpling_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}