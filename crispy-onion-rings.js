// Asset: crispy_onion_rings | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'crispy_onion_rings',
    name: 'Crispy Onion Rings',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'snack', 'onion_rings', 'diner', 'basket', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'golden_classic', options: ['golden_classic', 'spicy_cajun', 'beer_battered'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringCount: { type: 'number', group: 'structure', default: 8, min: 5, max: 11, step: 1 },
        hasDipAndPick: { type: 'boolean', group: 'structure', default: true },
        stackHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Diner Basket', values: { flavor: 'golden_classic', accentColor: '', ringCount: 8, hasDipAndPick: true, stackHeight: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Snack Portion', values: { flavor: 'beer_battered', accentColor: '', ringCount: 5, hasDipAndPick: false, stackHeight: 0.85, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Towering Party Stack', values: { flavor: 'spicy_cajun', accentColor: '', ringCount: 11, hasDipAndPick: true, stackHeight: 1.22, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Late-Night Diner Special', values: { flavor: 'golden_classic', accentColor: '#FF9E2C', ringCount: 9, hasDipAndPick: true, stackHeight: 1.05, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Crispy Heap', values: { flavor: 'spicy_cajun', accentColor: '#2F6FD6', ringCount: 7, hasDipAndPick: false, stackHeight: 0.95, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['diner_cheeseburger_plate', 'loaded_chili_fries', 'retro_milkshake_glass', 'diner_condiment_caddy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeTaperedTube, makeRoundedBox, makeBeveledExtrude, makeCurvedPatch,
        makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['golden_classic', 'spicy_cajun', 'beer_battered'], 'golden_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringCount = clampInt(options.ringCount, 5, 11, 8);
    const hasDipAndPick = options.hasDipAndPick !== undefined ? Boolean(options.hasDipAndPick) : true;
    const stackHeight = clamp(options.stackHeight, 0.8, 1.25, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, ringCount, hasDipAndPick, stackHeight, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        golden_classic: {
            batter: '#D98E32',
            batterCrispy: '#BA6D1E',
            basket: '#C93B4B',
            basketTrim: '#F5EDE0',
            dip: '#9E2A1F',
            dipSwirl: '#C4452B',
            herb: '#4B8F3B',
            neon: '#FF9E2C'
        },
        spicy_cajun: {
            batter: '#C65B24',
            batterCrispy: '#9A3D14',
            basket: '#3A414A',
            basketTrim: '#E2C285',
            dip: '#E8A938',
            dipSwirl: '#F5C96B',
            herb: '#3F7D34',
            neon: '#FF5A36'
        },
        beer_battered: {
            batter: '#E3A442',
            batterCrispy: '#C78026',
            basket: '#2F6FD6',
            basketTrim: '#FFF6E5',
            dip: '#F5EBD6',
            dipSwirl: '#FFF8EB',
            herb: '#56A846',
            neon: '#00E5FF'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.golden_classic;
    const basketHex = resolveHex(accentColor, pal.basket);
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        S,
        rBasketX: 0.215 * S,
        rBasketZ: 0.165 * S,
        basketH: 0.078 * S,
        linerFloorY: 0.020 * S,
        rRingBase: 0.054 * S,
        rTube: 0.0170 * S * stackHeight,
        rDip: 0.043 * S,
        dipH: 0.044 * S,
        dipX: 0.118 * S,
        dipZ: 0.042 * S,
        stackCenterX: hasDipAndPick ? -0.042 * S : 0.0,
        stackCenterZ: hasDipAndPick ? -0.008 * S : 0.0,
        ringCount,
        hasDipAndPick
    });
    const ovalRatioZ = L.rBasketZ / L.rBasketX;

    const matBatter = makeMat('mat_ring_batter', 'organic_skin', {
        color: pal.batter, roughness: 0.78, metalness: 0.0,
        aoMode: 'warm', microTexture: true, microKind: 'cork', normalScale: 0.48
    });
    const matBatterCrispy = makeMat('mat_ring_crispy', 'organic_skin', {
        color: pal.batterCrispy, roughness: 0.84, metalness: 0.0,
        aoMode: 'warm', microTexture: true, microKind: 'cork', normalScale: 0.55
    });
    const matBasket = makeMat('mat_diner_basket', 'primary_surface', {
        color: basketHex, roughness: 0.42, metalness: 0.06,
        aoMode: 'warm', microTexture: true, microKind: 'woven_basket', normalScale: 0.32
    });
    const matParchment = makeMat('mat_wax_parchment', 'cloth_accent', {
        color: '#FFF6E5', roughness: 0.82, metalness: 0.0,
        aoMode: 'warm', microTexture: true, microKind: 'cloth_fold', normalScale: 0.22
    });
    const matCeramic = makeMat('mat_dip_ceramic', 'secondary_trim', {
        color: pal.basketTrim, roughness: 0.18, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.14
    });
    const matSauce = makeMat('mat_dip_sauce', 'organic_skin', {
        color: pal.dip, roughness: 0.12, metalness: 0.04,
        clearcoat: 0.80, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matSauceSwirl = makeMat('mat_dip_swirl', 'organic_skin', {
        color: pal.dipSwirl, roughness: 0.14, metalness: 0.03,
        clearcoat: 0.72, clearcoatRoughness: 0.12
    });
    const matWoodPick = makeMat('mat_bamboo_pick', 'wood_natural', {
        color: '#C79B63', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matHerb = makeMat('mat_parsley_herb', 'cloth_accent', {
        color: pal.herb, roughness: 0.68, metalness: 0.0
    });
    const matBrass = makeMat('mat_diner_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matNeonBadge = makeMat('mat_diner_neon', 'emissive_core', {
        color: neonHex, roughness: 0.24, metalness: 0.08,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.35 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCheckerDecal = makeCanvasDecal('mat_checker_liner_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        const cells = 10;
        const cw = w / cells;
        const ch = h / cells;
        ctx2d.fillStyle = '#C93B4B';
        for (let gy = 0; gy < cells; gy++) {
            for (let gx = 0; gx < cells; gx++) {
                if ((gx + gy) % 2 === 0) ctx2d.fillRect(gx * cw, gy * ch, cw, ch);
            }
        }
        ctx2d.strokeStyle = 'rgba(130, 32, 42, 0.25)';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx2d.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.78, metalness: 0.0 });

    const matFlagDecal = makeCanvasDecal('mat_pick_flag_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(4, 4, w - 8, h - 8);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#B82B3B';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('CRISPY', w * 0.5, h * 0.54, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.70, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.golden_classic;
        const bHex = rHex(applied.accentColor, p.basket);
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_ring_batter) matByName.mat_ring_batter.color.set(p.batter);
        if (matByName.mat_ring_crispy) matByName.mat_ring_crispy.color.set(p.batterCrispy);
        if (matByName.mat_diner_basket) matByName.mat_diner_basket.color.set(bHex);
        if (matByName.mat_dip_ceramic) matByName.mat_dip_ceramic.color.set(p.basketTrim);
        if (matByName.mat_dip_sauce) matByName.mat_dip_sauce.color.set(p.dip);
        if (matByName.mat_dip_swirl) matByName.mat_dip_swirl.color.set(p.dipSwirl);
        if (matByName.mat_parsley_herb) matByName.mat_parsley_herb.color.set(p.herb);
        if (matByName.mat_diner_neon) {
            matByName.mat_diner_neon.color.set(nHex);
            setDayEmissive(matByName.mat_diner_neon, '#000000', 0.0);
            setNightEmissive(matByName.mat_diner_neon, nHex, 1.35);
        }
    });

    // 1. Primary Diner Oval Basket + Foot + Rim Bead + Side Handles
    const basketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBasketX * 0.74, 0],
        [L.rBasketX * 0.80, 0.012 * S],
        [L.rBasketX * 0.96, L.basketH * 0.62],
        [L.rBasketX, L.basketH],
        [L.rBasketX * 0.92, L.basketH],
        [L.rBasketX * 0.86, L.basketH * 0.56],
        [L.rBasketX * 0.72, L.linerFloorY],
        [0, L.linerFloorY]
    ], 24, [1.0, 1.0, ovalRatioZ]));
    const basketMesh = markNamedPart(makeMesh('basket_shell', basketGeo, matBasket));
    animGroup.add(basketMesh);
    basketGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBasketX * 0.68, 0],
        [L.rBasketX * 0.76, 0],
        [L.rBasketX * 0.77, 0.010 * S],
        [L.rBasketX * 0.69, 0.010 * S]
    ], 24, [1.0, 1.0, ovalRatioZ]));
    animGroup.add(makeMesh('basket_foot_ring', footGeo, matBrass));
    footGeo.dispose();

    const rimPts = [];
    for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        rimPts.push([Math.cos(a) * L.rBasketX * 0.97, L.basketH, Math.sin(a) * L.rBasketZ * 0.97]);
    }
    const rimGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, 0.010 * S, 28, 8, { profile: 'round', closed: true }));
    animGroup.add(markNamedPart(makeMesh('basket_rim_bead', rimGeo, matBasket)));
    rimGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const hPts = [
            [sgn * L.rBasketX * 0.92, L.basketH * 0.78, -0.044 * S],
            [sgn * (L.rBasketX + 0.022 * S), L.basketH * 0.94, -0.026 * S],
            [sgn * (L.rBasketX + 0.026 * S), L.basketH * 0.96, 0.0],
            [sgn * (L.rBasketX + 0.022 * S), L.basketH * 0.94, 0.026 * S],
            [sgn * L.rBasketX * 0.92, L.basketH * 0.78, 0.044 * S]
        ];
        const hGeo = bakeConvexEdgeHighlight(makeTaperedTube(hPts, 0.0075 * S, 12, 6, { profile: 'round' }));
        animGroup.add(makeMesh(`basket_handle_${side}`, hGeo, matBrass));
        hGeo.dispose();
    }

    // Front Diner Emblem & Rear Brass Rivets (Front + Back 3/4 Polish)
    const emblemBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.028 * S, 0.014 * S, 0.005 * S, 2, 2.4));
    const emblemBase = makeMesh('basket_front_emblem', emblemBaseGeo, matBrass);
    emblemBase.position.set(0, L.basketH * 0.54, L.rBasketZ * 0.94);
    emblemBase.rotation.x = -0.18;
    animGroup.add(emblemBase);
    emblemBaseGeo.dispose();

    const emblemCoreGeo = makeRoundedBox(0.052 * S, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.2);
    const emblemCore = makeMesh('basket_front_emblem_core', emblemCoreGeo, matNeonBadge);
    emblemCore.position.set(0, L.basketH * 0.54, L.rBasketZ * 0.94 + 0.006 * S);
    emblemCore.rotation.x = -0.18;
    animGroup.add(emblemCore);
    emblemCoreGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (const [idx, rx] of [[1, -0.045 * S], [2, 0.045 * S]]) {
        const rv = makeMesh(`basket_back_rivet_${idx}`, rivetGeo, matBrass);
        rv.position.set(rx, L.basketH * 0.58, -L.rBasketZ * 0.93);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // 2. Checkered Wax Parchment Liner Bed & Upturned Corners
    const linerBedGeo = makeLatheProfile([
        [0, L.linerFloorY - 0.004 * S],
        [L.rBasketX * 0.72, L.linerFloorY - 0.004 * S],
        [L.rBasketX * 0.73, L.linerFloorY + 0.004 * S],
        [0, L.linerFloorY + 0.004 * S]
    ], 20, [1.0, 1.0, ovalRatioZ]);
    const linerBed = markNamedPart(makeMesh('basket_liner_bed', linerBedGeo, matParchment));
    animGroup.add(linerBed);
    linerBedGeo.dispose();

    mountSurfaceDecal('basket_liner_decal', linerBed, matCheckerDecal, [L.rBasketX * 1.38, L.rBasketZ * 1.38], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const cornerAngles = [0.68, 2.46, 3.82, 5.60];
    for (let i = 0; i < cornerAngles.length; i++) {
        const ang = cornerAngles[i];
        const flapGeo = makeCurvedPatch(0.072 * S, 0.076 * S, 0.004 * S, 0.35, 0.25, { segX: 5, segY: 5, oval: 0.35 });
        const flap = makeMesh(`liner_corner_${i + 1}`, flapGeo, matParchment);
        const fx = Math.cos(ang) * L.rBasketX * 0.84;
        const fz = Math.sin(ang) * L.rBasketZ * 0.84;
        flap.position.set(fx, L.basketH * 0.76 + (rand() - 0.5) * 0.008 * S, fz);
        flap.rotation.set(0.28 + (rand() - 0.5) * 0.10, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.16);
        animGroup.add(flap);
        flapGeo.dispose();
    }

    // 3. Stacked Golden-Brown Battered Onion Rings
    const ringSlots = [
        // Layer 0 (4 base rings seated on parchment bed)
        { dx: -0.042, dz: -0.032, layer: 0, rScale: 1.04, tx: 0.04, tz: -0.06 },
        { dx: 0.034, dz: -0.028, layer: 0, rScale: 1.00, tx: -0.05, tz: 0.05 },
        { dx: -0.028, dz: 0.038, layer: 0, rScale: 1.02, tx: 0.06, tz: 0.04 },
        { dx: 0.028, dz: 0.034, layer: 0, rScale: 0.96, tx: -0.04, tz: -0.05 },
        // Layer 1 (3 middle rings)
        { dx: -0.026, dz: -0.008, layer: 1, rScale: 0.96, tx: 0.11, tz: -0.08 },
        { dx: 0.028, dz: 0.006, layer: 1, rScale: 0.93, tx: -0.09, tz: 0.12 },
        { dx: -0.002, dz: 0.032, layer: 1, rScale: 0.91, tx: 0.10, tz: 0.06 },
        // Layer 2 (3 upper rings)
        { dx: -0.016, dz: -0.014, layer: 2, rScale: 0.88, tx: -0.10, tz: -0.10 },
        { dx: 0.018, dz: 0.012, layer: 2, rScale: 0.85, tx: 0.12, tz: 0.09 },
        { dx: -0.004, dz: -0.002, layer: 2.85, rScale: 0.82, tx: -0.08, tz: 0.11 },
        // Layer 3 (crown ring for grand_max)
        { dx: 0.002, dz: 0.002, layer: 3.70, rScale: 0.78, tx: 0.13, tz: -0.09 }
    ];

    let topRingY = L.linerFloorY + L.rTube * 2.0;
    let topRingPos = [L.stackCenterX, topRingY, L.stackCenterZ];
    const topRingCenters = [];

    for (let i = 0; i < ringCount; i++) {
        const slot = ringSlots[i];
        const rMaj = L.rRingBase * slot.rScale;
        const pts = [];
        const radii = [];
        const segN = 18;
        const phase = rand() * Math.PI * 2;
        for (let k = 0; k < segN; k++) {
            const a = (k / segN) * Math.PI * 2;
            const rJitter = rMaj * (1.0 + 0.055 * Math.sin(a * 3.0 + phase) + 0.035 * Math.cos(a * 5.0 - phase));
            const yWave = L.rTube * 0.16 * Math.sin(a * 2.0 + phase);
            pts.push([Math.cos(a) * rJitter, yWave, Math.sin(a) * rJitter]);
            radii.push(L.rTube * (0.90 + 0.18 * Math.sin(a * 4.0 + phase) + 0.08 * Math.cos(a * 7.0)));
        }
        const ringGeo = makeTaperedTube(pts, radii, 20, 9, { profile: 'round', closed: true });
        const ringMat = i % 3 === 1 ? matBatterCrispy : matBatter;
        const ringMesh = markNamedPart(makeMesh(`onion_ring_${i + 1}`, ringGeo, ringMat));
        const ry = L.linerFloorY + L.rTube * (0.76 + slot.layer * 1.38);
        const rx = L.stackCenterX + slot.dx * S;
        const rz = L.stackCenterZ + slot.dz * S;
        ringMesh.position.set(rx, ry, rz);
        ringMesh.rotation.set(
            slot.tx + (rand() - 0.5) * 0.06,
            rand() * Math.PI * 2,
            slot.tz + (rand() - 0.5) * 0.06
        );
        animGroup.add(ringMesh);
        ringGeo.dispose();

        if (ry > topRingY) {
            topRingY = ry;
            topRingPos = [rx, ry, rz];
        }
        if (i >= Math.max(0, ringCount - 3)) {
            topRingCenters.push([rx, ry + L.rTube * 0.82, rz, rMaj]);
        }
    }

    // 4. Crispy Batter Crumb Nuggets inside Basket
    const crumbOffsets = [
        [-0.085, -0.055], [-0.095, 0.048], [0.018, -0.072], [0.042, 0.074]
    ];
    for (let i = 0; i < crumbOffsets.length; i++) {
        const [cx, cz] = crumbOffsets[i];
        const crumbGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.28, freq: 3.4, scaleX: 1.3, scaleY: 0.72, scaleZ: 1.1, seed: 21 + i * 7 });
        const crumb = makeMesh(`crumb_cluster_${i + 1}`, crumbGeo, matBatterCrispy);
        crumb.position.set(L.stackCenterX + cx * S, L.linerFloorY + 0.006 * S, L.stackCenterZ + cz * S);
        crumb.rotation.y = rand() * Math.PI * 2;
        animGroup.add(crumb);
        crumbGeo.dispose();
    }

    // 5. Optional Glazed Dipping Sauce Ramekin + Wooden Diner Flag Pick + Herb Garnish
    if (hasDipAndPick) {
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rDip * 0.74, 0],
            [L.rDip * 0.86, L.dipH * 0.42],
            [L.rDip, L.dipH * 0.92],
            [L.rDip * 1.04, L.dipH],
            [L.rDip * 0.86, L.dipH],
            [L.rDip * 0.80, L.dipH * 0.25],
            [0, L.dipH * 0.22]
        ], 18));
        const dipCup = markNamedPart(makeMesh('dip_ramekin_cup', cupGeo, matCeramic));
        dipCup.position.set(L.dipX, L.linerFloorY - 0.002 * S, L.dipZ);
        animGroup.add(dipCup);
        cupGeo.dispose();

        const sauceGeo = makeLatheProfile([
            [0, L.dipH * 0.24],
            [L.rDip * 0.78, L.dipH * 0.24],
            [L.rDip * 0.84, L.dipH * 0.84],
            [L.rDip * 0.48, L.dipH * 0.90],
            [L.rDip * 0.14, L.dipH * 0.98],
            [0, L.dipH * 1.02]
        ], 16);
        const dipSauce = markNamedPart(makeMesh('dip_sauce_pool', sauceGeo, matSauce));
        dipSauce.position.set(L.dipX, L.linerFloorY - 0.002 * S, L.dipZ);
        animGroup.add(dipSauce);
        sauceGeo.dispose();

        const swirlPts = [];
        for (let k = 0; k <= 14; k++) {
            const u = k / 14;
            const ang = u * Math.PI * 3.1;
            const rad = L.rDip * 0.56 * (1.0 - u * 0.88);
            swirlPts.push([Math.cos(ang) * rad, L.dipH * (0.86 + u * 0.16), Math.sin(ang) * rad]);
        }
        const swirlGeo = makeTaperedTube(swirlPts, [0.0055 * S, 0.0042 * S, 0.0022 * S], 16, 6, { profile: 'round' });
        const swirlMesh = makeMesh('dip_sauce_swirl', swirlGeo, matSauceSwirl);
        swirlMesh.position.set(L.dipX, L.linerFloorY - 0.002 * S, L.dipZ);
        animGroup.add(swirlMesh);
        swirlGeo.dispose();

        // Wooden Diner Skewer + Pennant Flag + Star Finial
        const pickBase = [topRingPos[0] - 0.008 * S, L.linerFloorY + 0.012 * S, topRingPos[2]];
        const pickTop = [topRingPos[0] + 0.012 * S, topRingY + 0.095 * S, topRingPos[2] - 0.006 * S];
        const pickGeo = makeTaperedTube([pickBase, pickTop], [0.0036 * S, 0.0032 * S], 6, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('diner_pick_shaft', pickGeo, matWoodPick)));
        pickGeo.dispose();

        const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.036 * S, 0.005 * S, 0.002 * S, 1, 2.2));
        const flagMesh = markNamedPart(makeMesh('diner_pick_flag', flagGeo, matParchment));
        flagMesh.position.set(pickTop[0] + 0.034 * S, pickTop[1] - 0.024 * S, pickTop[2]);
        flagMesh.rotation.y = -0.18;
        animGroup.add(flagMesh);
        flagGeo.dispose();

        mountSurfaceDecal('diner_pick_flag_decal', flagMesh, matFlagDecal, [0.064 * S, 0.030 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0035
        });

        const starPts = [];
        const rStarOut = 0.015 * S;
        const rStarIn = 0.0065 * S;
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
            const r = i % 2 === 0 ? rStarOut : rStarIn;
            starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
        }
        const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }));
        const starMesh = makeMesh('diner_pick_star', starGeo, matNeonBadge);
        starMesh.position.set(pickTop[0], pickTop[1] + 0.008 * S, pickTop[2]);
        starMesh.rotation.y = -0.18;
        animGroup.add(starMesh);
        starGeo.dispose();

        // Chopped Parsley / Herb Garnish Flecks on Top Rings & Dip
        const herbGeo = makeRoundedBox(0.011 * S, 0.003 * S, 0.007 * S, 0.001 * S, 1, 2.0);
        for (let i = 0; i < 6; i++) {
            const herb = makeMesh(`parsley_fleck_${i + 1}`, herbGeo, matHerb);
            if (i < 2) {
                const a = i * 2.4 + 0.8;
                herb.position.set(L.dipX + Math.cos(a) * L.rDip * 0.28, L.linerFloorY + L.dipH * 0.94, L.dipZ + Math.sin(a) * L.rDip * 0.28);
            } else {
                const rc = topRingCenters[(i - 2) % topRingCenters.length];
                const a = (i * 1.9) % (Math.PI * 2);
                herb.position.set(rc[0] + Math.cos(a) * rc[3] * 0.92, rc[1], rc[2] + Math.sin(a) * rc[3] * 0.92);
            }
            herb.rotation.set((rand() - 0.5) * 0.3, rand() * Math.PI * 2, (rand() - 0.5) * 0.3);
            animGroup.add(herb);
        }
        herbGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.basketH * 0.95, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_onion_rings_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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