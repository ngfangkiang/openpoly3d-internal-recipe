// Asset: arena_coin_stack | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi arena currency stack with recessed trophy plinth, leather band, stamped laurel coin decals, and rotating champion crest core.

export const meta = {
    id: 'arena_coin_stack',
    name: 'Arena Coin Stack',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'currency_loot'],
    sceneTags: ['coin', 'gold', 'arena', 'gladiator', 'currency', 'loot', 'pickup', 'treasure', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        metalTier: { type: 'select', group: 'style', default: 'champion_gold', options: ['bronze_denarius', 'silver_drachma', 'champion_gold', 'imperial_electrum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stackCount: { type: 'number', group: 'proportion', default: 7, min: 4, max: 11, step: 1 },
        hasArenaPlinth: { type: 'boolean', group: 'structure', default: true },
        hasLaurelEmblem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Champion Gold Hoard',
            values: { metalTier: 'champion_gold', accentColor: '', stackCount: 7, hasArenaPlinth: true, hasLaurelEmblem: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bronze Skirmish Purse',
            values: { metalTier: 'bronze_denarius', accentColor: '', stackCount: 4, hasArenaPlinth: false, hasLaurelEmblem: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Imperial Arena Jackpot',
            values: { metalTier: 'imperial_electrum', accentColor: '', stackCount: 11, hasArenaPlinth: true, hasLaurelEmblem: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Torchlit Victory Bounty',
            values: { metalTier: 'champion_gold', accentColor: '#FF9E2C', stackCount: 8, hasArenaPlinth: true, hasLaurelEmblem: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Silver Drachma Tribute',
            values: { metalTier: 'silver_drachma', accentColor: '#00E5FF', stackCount: 6, hasArenaPlinth: false, hasLaurelEmblem: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['arena_victory_chalice', 'gladiator_loot_pouch', 'arena_laurel_medallion', 'champion_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const metalTier = pick(options.metalTier, ['bronze_denarius', 'silver_drachma', 'champion_gold', 'imperial_electrum'], 'champion_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stackCount = clampInt(options.stackCount, 4, 11, 7);
    const hasArenaPlinth = options.hasArenaPlinth !== undefined ? Boolean(options.hasArenaPlinth) : true;
    const hasLaurelEmblem = options.hasLaurelEmblem !== undefined ? Boolean(options.hasLaurelEmblem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ metalTier, accentColor, stackCount, hasArenaPlinth, hasLaurelEmblem, nightMode, scale: S });

    const rarityMap = {
        bronze_denarius: 'uncommon',
        silver_drachma: 'rare',
        champion_gold: 'epic',
        imperial_electrum: 'legendary'
    };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[metalTier] || 'epic'
    });

    const PALETTES = {
        bronze_denarius: { coin: '#C47B42', rim: '#8C5228', trim: '#525964', cloth: '#8E323B', stone: '#7C8088', gem: '#FF9E2C', stamp: '#6E3B16' },
        silver_drachma: { coin: '#C8D4E0', rim: '#8E9BAA', trim: '#D4A24C', cloth: '#2B5B9E', stone: '#76808C', gem: '#00E5FF', stamp: '#536273' },
        champion_gold: { coin: '#E8B84B', rim: '#C28A2A', trim: '#D4A24C', cloth: '#B52B3B', stone: '#868A92', gem: '#FF3B6B', stamp: '#8A5A12' },
        imperial_electrum: { coin: '#F2D06B', rim: '#D4A24C', trim: '#E6BC5C', cloth: '#6A2E9C', stone: '#707684', gem: '#FF9E2C', stamp: '#7E5414' }
    };
    const pal = PALETTES[metalTier] || PALETTES.champion_gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const medCount = Math.max(3, Math.round(stackCount * 0.62));
    const smallCount = Math.max(2, Math.round(stackCount * 0.42));
    const plinthH = hasArenaPlinth ? 0.056 * S : 0;
    const plinthTopY = hasArenaPlinth ? 0.044 * S : 0;
    const coinH = 0.024 * S;
    const coinStep = 0.0225 * S;
    const heroTopY = plinthTopY + (stackCount - 1) * coinStep + coinH;
    const medTopY = plinthTopY + (medCount - 1) * coinStep + coinH;
    const smallTopY = plinthTopY + (smallCount - 1) * coinStep + coinH;

    const L = strictLayout({
        S,
        stackCount,
        medCount,
        smallCount,
        hasArenaPlinth: hasArenaPlinth ? 1 : 0,
        hasLaurelEmblem: hasLaurelEmblem ? 1 : 0,
        rPlinth: 0.228 * S,
        rDish: 0.198 * S,
        plinthH,
        plinthTopY,
        rCoin: 0.068 * S,
        rCoinMed: 0.060 * S,
        rCoinSmall: 0.055 * S,
        coinH,
        coinStep,
        heroX: -0.046 * S,
        heroZ: -0.020 * S,
        medX: 0.088 * S,
        medZ: 0.036 * S,
        smallX: 0.068 * S,
        smallZ: -0.088 * S,
        heroTopY,
        medTopY,
        smallTopY,
        rGem: 0.032 * S,
        rLaurel: 0.056 * S,
        coreY: heroTopY + 0.072 * S,
        centerY: plinthTopY + Math.max(heroTopY - plinthTopY, 0.16 * S) * 0.55
    });

    const matCoin = makeMat('mat_coin_metal', 'primary_surface', {
        color: pal.coin,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoMode: 'warm',
        weathering: roleProfile.weatheringPreset
    });
    const matCoinRim = makeMat('mat_coin_rim', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.30,
        metalness: 0.54,
        hdrMetalness: 0.86,
        aoMode: 'warm'
    });
    const matBrassTrim = makeMat('mat_arena_brass', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.88,
        aoMode: 'warm'
    });
    const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone',
        aoMode: 'cool'
    });
    const matVelvet = makeMat('mat_arena_velvet', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matLeather = makeMat('mat_arena_leather', 'organic_skin', {
        color: '#5A3A22',
        roughness: 0.72,
        metalness: 0.04,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matCoreGem = makeMat('mat_arena_core_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.12,
        metalness: 0.22,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const coinDecalMat = makeCanvasDecal('mat_coin_stamp_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 240, 190, 0.14)';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.stamp;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = w * 0.022;
        ctx.setLineDash([w * 0.032, w * 0.024]);
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        // Crossed arena blades & laurel arcs
        ctx.strokeStyle = pal.stamp;
        ctx.lineWidth = w * 0.036;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.36, cy + r * 0.34);
        ctx.lineTo(cx + r * 0.36, cy - r * 0.34);
        ctx.moveTo(cx + r * 0.36, cy + r * 0.34);
        ctx.lineTo(cx - r * 0.36, cy - r * 0.34);
        ctx.stroke();

        // Center shield crest
        ctx.fillStyle = pal.stamp;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.28);
        ctx.lineTo(cx + r * 0.22, cy - r * 0.12);
        ctx.lineTo(cx + r * 0.16, cy + r * 0.20);
        ctx.lineTo(cx, cy + r * 0.32);
        ctx.lineTo(cx - r * 0.16, cy + r * 0.20);
        ctx.lineTo(cx - r * 0.22, cy - r * 0.12);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.20)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('X', cx, cy + r * 0.02, r * 0.38);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.45,
        alphaTest: 0.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.metalTier] || PALETTES.champion_gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_coin_metal) matByName.mat_coin_metal.color.set(p.coin);
        if (matByName.mat_coin_rim) matByName.mat_coin_rim.color.set(p.rim);
        if (matByName.mat_arena_brass) matByName.mat_arena_brass.color.set(p.trim);
        if (matByName.mat_arena_velvet) matByName.mat_arena_velvet.color.set(p.cloth);
        if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
        if (matByName.mat_arena_core_gem) {
            matByName.mat_arena_core_gem.color.set(g);
            setDayEmissive(matByName.mat_arena_core_gem, g, 0.28);
            setNightEmissive(matByName.mat_arena_core_gem, g, 1.45);
        }
    });

    const buildCoinGeo = (rOuter, hVal) => {
        const seg = lodSeg(18, 12);
        const geo = makeLatheProfile([
            [0, 0],
            [rOuter * 0.88, 0],
            [rOuter, hVal * 0.18],
            [rOuter * 0.96, hVal * 0.50],
            [rOuter, hVal * 0.82],
            [rOuter * 0.90, hVal],
            [rOuter * 0.78, hVal],
            [rOuter * 0.74, hVal * 0.86],
            [0, hVal * 0.86]
        ], seg);
        return bakeConvexEdgeHighlight(geo, 0.14);
    };

    // 1. Optional Sculpted Arena Trophy Plinth (Primary Foundation)
    if (hasArenaPlinth) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPlinth * 0.94, 0],
            [L.rPlinth, L.plinthH * 0.24],
            [L.rPlinth * 0.96, L.plinthH * 0.82],
            [L.rPlinth * 0.90, L.plinthH],
            [L.rDish, L.plinthH],
            [L.rDish * 0.98, L.plinthTopY - 0.004 * S],
            [0, L.plinthTopY - 0.004 * S]
        ], lodSeg(20, 12)));
        const plinthMesh = markNamedPart(makeMesh('arena_stone_plinth', plinthGeo, matStone));
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        const velvetGeo = makeLatheProfile([
            [0, L.plinthTopY - 0.006 * S],
            [L.rDish * 0.97, L.plinthTopY - 0.006 * S],
            [L.rDish * 0.96, L.plinthTopY],
            [0, L.plinthTopY]
        ], lodSeg(18, 12));
        animGroup.add(markNamedPart(makeMesh('arena_velvet_liner', velvetGeo, matVelvet)));
        velvetGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rDish * 0.98, L.plinthH - 0.006 * S],
            [L.rPlinth * 0.93, L.plinthH - 0.006 * S],
            [L.rPlinth * 0.95, L.plinthH + 0.008 * S],
            [L.rDish * 0.99, L.plinthH + 0.008 * S]
        ], lodSeg(20, 12)));
        animGroup.add(markNamedPart(makeMesh('arena_plinth_brass_rim', rimGeo, matBrassTrim)));
        rimGeo.dispose();

        const studGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.3);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const stud = makeMesh(`plinth_brass_rivet_${i + 1}`, studGeo, matBrassTrim);
            stud.position.set(Math.cos(a) * L.rPlinth * 0.97, L.plinthH * 0.52, Math.sin(a) * L.rPlinth * 0.97);
            stud.rotation.y = -a;
            animGroup.add(stud);
        }
        studGeo.dispose();

        // Rear engraved brass name-plaque for back_34 visual interest
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.032 * S, 0.014 * S, 0.004 * S, 1, 2.3));
        const plaque = makeMesh('plinth_rear_plaque', plaqueGeo, matBrassTrim);
        plaque.position.set(0, L.plinthH * 0.48, -L.rPlinth * 0.96);
        animGroup.add(plaque);
        plaqueGeo.dispose();
    }

    // 2. Hero Coin Stack (Primary Massing)
    const heroCoinGeo = buildCoinGeo(L.rCoin, L.coinH);
    let topHeroCoin = null;
    for (let i = 0; i < L.stackCount; i++) {
        const jx = (i === 0 ? 0 : (rand() - 0.5) * 0.0048 * S);
        const jz = (i === 0 ? 0 : (rand() - 0.5) * 0.0048 * S);
        const matUse = i % 3 === 1 ? matCoinRim : matCoin;
        const coin = makeMesh(`hero_coin_${i + 1}`, heroCoinGeo, matUse);
        coin.position.set(L.heroX + jx, L.plinthTopY + i * L.coinStep - 0.001 * S, L.heroZ + jz);
        coin.rotation.y = rand() * Math.PI * 2;
        if (i === L.stackCount - 1) {
            markNamedPart(coin);
            topHeroCoin = coin;
        }
        animGroup.add(coin);
    }
    heroCoinGeo.dispose();

    if (topHeroCoin) {
        mountSurfaceDecal('decal_hero_top_coin', topHeroCoin, coinDecalMat, [L.rCoin * 1.32, L.rCoin * 1.32], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0038
        });
    }

    // Leather & brass arena currency wrap around lower-middle of Hero Stack
    const bandMidY = L.plinthTopY + Math.min(L.stackCount - 1, 2) * L.coinStep;
    const bandH = Math.min(0.038 * S, (L.heroTopY - L.plinthTopY) * 0.42);
    const wrapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCoin * 0.99, bandMidY],
        [L.rCoin * 1.11, bandMidY + bandH * 0.14],
        [L.rCoin * 1.12, bandMidY + bandH * 0.86],
        [L.rCoin * 0.99, bandMidY + bandH]
    ], lodSeg(18, 12)));
    const wrapMesh = markNamedPart(makeMesh('hero_stack_leather_band', wrapGeo, matLeather));
    wrapMesh.position.set(L.heroX, 0, L.heroZ);
    animGroup.add(wrapMesh);
    wrapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, bandH * 0.88, 0.016 * S, 0.004 * S, 1, 2.3));
    const buckle = makeMesh('hero_band_brass_clasp', buckleGeo, matBrassTrim);
    buckle.position.set(L.heroX - L.rCoin * 0.72, bandMidY + bandH * 0.5, L.heroZ + L.rCoin * 0.86);
    buckle.rotation.y = -0.68;
    animGroup.add(buckle);
    buckleGeo.dispose();

    // 3. Secondary Coin Stack (Front-Right Medium Massing)
    const medCoinGeo = buildCoinGeo(L.rCoinMed, L.coinH);
    let topMedCoin = null;
    for (let i = 0; i < L.medCount; i++) {
        const jx = (i === 0 ? 0 : (rand() - 0.5) * 0.0042 * S);
        const jz = (i === 0 ? 0 : (rand() - 0.5) * 0.0042 * S);
        const coin = makeMesh(`med_coin_${i + 1}`, medCoinGeo, i % 2 === 0 ? matCoin : matCoinRim);
        coin.position.set(L.medX + jx, L.plinthTopY + i * L.coinStep - 0.001 * S, L.medZ + jz);
        coin.rotation.y = rand() * Math.PI * 2;
        if (i === L.medCount - 1) {
            markNamedPart(coin);
            topMedCoin = coin;
        }
        animGroup.add(coin);
    }
    medCoinGeo.dispose();

    if (topMedCoin) {
        mountSurfaceDecal('decal_med_top_coin', topMedCoin, coinDecalMat, [L.rCoinMed * 1.30, L.rCoinMed * 1.30], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0038
        });
    }

    // 4. Tertiary Coin Stack (Back-Right Small Massing for back_34 & top_down silhouette)
    const smallCoinGeo = buildCoinGeo(L.rCoinSmall, L.coinH);
    let topSmallCoin = null;
    for (let i = 0; i < L.smallCount; i++) {
        const jx = (i === 0 ? 0 : (rand() - 0.5) * 0.0036 * S);
        const jz = (i === 0 ? 0 : (rand() - 0.5) * 0.0036 * S);
        const coin = makeMesh(`small_coin_${i + 1}`, smallCoinGeo, i % 2 === 1 ? matCoin : matCoinRim);
        coin.position.set(L.smallX + jx, L.plinthTopY + i * L.coinStep - 0.001 * S, L.smallZ + jz);
        coin.rotation.y = rand() * Math.PI * 2;
        if (i === L.smallCount - 1) topSmallCoin = coin;
        animGroup.add(coin);
    }
    smallCoinGeo.dispose();

    if (topSmallCoin) {
        mountSurfaceDecal('decal_small_top_coin', topSmallCoin, coinDecalMat, [L.rCoinSmall * 1.28, L.rCoinSmall * 1.28], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0038
        });
    }

    // 5. Foreground Leaning Display Coin + Scattered Coins (Dynamic Narrative Polish)
    const leanCoinGeo = buildCoinGeo(L.rCoin * 0.94, L.coinH * 0.95);
    const leanCoin = markNamedPart(makeMesh('arena_leaning_coin', leanCoinGeo, matCoin));
    leanCoin.position.set(L.heroX + 0.022 * S, L.plinthTopY + L.rCoin * 0.80, L.heroZ + L.rCoin * 1.24);
    leanCoin.rotation.set(Math.PI * 0.37, 0.24, -0.06);
    animGroup.add(leanCoin);
    leanCoinGeo.dispose();

    const scatterGeo = buildCoinGeo(L.rCoinSmall * 0.86, L.coinH * 0.88);
    const scatterSpecs = [
        ['scatter_coin_front_l', -0.105 * S, L.plinthTopY - 0.001 * S, 0.098 * S, 0.4],
        ['scatter_coin_rear_l', -0.098 * S, L.plinthTopY - 0.001 * S, -0.112 * S, 1.9]
    ];
    for (const [sName, sx, sy, sz, syaw] of scatterSpecs) {
        const sc = makeMesh(sName, scatterGeo, matCoinRim);
        sc.position.set(sx, sy, sz);
        sc.rotation.y = syaw;
        animGroup.add(sc);
    }
    scatterGeo.dispose();

    // Wax-sealed arena ribbon tab resting beside the rear-left scatter coin
    const ribbonGeo = makeTaperedTube(
        [
            [L.heroX - L.rCoin * 0.92, L.plinthTopY + 0.012 * S, L.heroZ - L.rCoin * 0.45],
            [L.heroX - L.rCoin * 1.18, L.plinthTopY + 0.010 * S, L.heroZ - L.rCoin * 0.85],
            [L.heroX - L.rCoin * 1.42, L.plinthTopY + 0.008 * S, L.heroZ - L.rCoin * 1.15]
        ],
        [0.018 * S, 0.022 * S, 0.015 * S],
        10,
        6,
        { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] }
    );
    animGroup.add(makeMesh('arena_tribute_ribbon', ribbonGeo, matVelvet));
    ribbonGeo.dispose();

    // 6. Optional Champion Laurel Crest & Rotating Energy Core (`core_pivot`)
    if (hasLaurelEmblem) {
        const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, L.heroTopY - 0.004 * S],
            [L.rCoin * 0.48, L.heroTopY - 0.004 * S],
            [L.rCoin * 0.56, L.heroTopY + 0.016 * S],
            [L.rCoin * 0.34, L.heroTopY + 0.024 * S],
            [0, L.heroTopY + 0.020 * S]
        ], lodSeg(14, 10)));
        const cradle = markNamedPart(makeMesh('crest_pedestal_cradle', cradleGeo, matBrassTrim));
        cradle.position.set(L.heroX, 0, L.heroZ);
        animGroup.add(cradle);
        cradleGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [L.heroX, L.coreY, L.heroZ], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.9 }
        });

        // Sculpted faceted arena champion gem
        const rawGem = new THREE.OctahedronGeometry(L.rGem, 0);
        rawGem.scale(0.86, 1.32, 0.58);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(rawGem), 0.18);
        corePivot.add(markNamedPart(makeMesh('arena_champion_gem', gemGeo, matCoreGem, false)));
        gemGeo.dispose();

        // Twin curved brass laurel wreath arms framing the gem
        for (const [sideIdx, sgn] of [[-1, -1], [1, 1]].entries()) {
            const tag = sideIdx === 0 ? 'l' : 'r';
            const pts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const ang = -Math.PI * 0.38 + t * Math.PI * 0.86;
                const rx = Math.cos(ang) * L.rLaurel * sgn;
                const ry = Math.sin(ang) * L.rLaurel * 0.96;
                pts.push([rx, ry, 0]);
            }
            const laurelGeo = bakeConvexEdgeHighlight(makeTaperedTube(
                pts,
                [0.008 * S, 0.011 * S, 0.012 * S, 0.011 * S, 0.009 * S, 0.007 * S, 0.005 * S],
                12,
                6,
                { profile: 'strap', aspect: 0.55, normalHint: [0, 0, 1] }
            ));
            corePivot.add(markNamedPart(makeMesh(`arena_laurel_arc_${tag}`, laurelGeo, matBrassTrim)));
            laurelGeo.dispose();
        }

        // Top crown star rivet uniting the laurel wreath
        const crownStarGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.16);
        const crownStar = makeMesh('arena_laurel_crown_star', crownStarGeo, matCoin);
        crownStar.position.set(0, L.rLaurel * 0.96, 0);
        corePivot.add(crownStar);
        crownStarGeo.dispose();
    }

    // Standard Hardware Contract: Pickup Socket & Analytical Collider
    addSocket('pickup_center', animGroup, [0, L.centerY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_arena_coin_stack', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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