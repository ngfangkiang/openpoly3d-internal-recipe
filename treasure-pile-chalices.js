// Asset: treasure_pile_chalices | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: A legendary hoard of golden coins and gems featuring an ornate royal chalice on top.
// Enforces "vinyl_chibi" aesthetic with G2 rounded bevels, rich PBR roughness spread, and glowing magical core gems.

export const meta = {
    id: 'treasure_pile_chalices',
    name: 'Treasure Pile Chalices',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.32, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_hoard'],
    sceneTags: ['treasure', 'chalice', 'gold', 'gold_coins', 'gem', 'loot', 'pickup', 'royal', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        goldTone: { type: 'color', group: 'style', default: '' },
        goldVolume: { type: 'number', group: 'proportion', default: 0.75, min: 0.50, max: 1.0, step: 0.10 },
        hasRoyalGems: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emperor Royal Pile', values: { rarity: 'legendary', goldTone: '', goldVolume: 0.75, hasRoyalGems: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stolen Cup Cache', values: { rarity: 'rare', goldTone: '', goldVolume: 0.50, hasRoyalGems: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sultan Golden Hoard', values: { rarity: 'legendary', goldTone: '#FFD700', goldVolume: 1.0, hasRoyalGems: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Eldritch Luminous Gold', values: { rarity: 'epic', goldTone: '#00FFCC', goldVolume: 0.80, hasRoyalGems: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rubied Prince Pile', values: { rarity: 'epic', goldTone: '#FF3B6B', goldVolume: 0.70, hasRoyalGems: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'golden_aegis_greatsword', 'baron_gold_throne'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const goldTone = typeof options.goldTone === 'string' ? options.goldTone.trim() : '';
    const goldVolume = clamp(options.goldVolume, 0.50, 1.0, 0.75);
    const hasRoyalGems = options.hasRoyalGems !== undefined ? Boolean(options.hasRoyalGems) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ rarity, goldTone, goldVolume, hasRoyalGems, nightMode, scale: S });

    // Master Palette & Tone Mapping
    const PALETTES = {
        rare: { primaryGold: '#D4A24C', trimGold: '#B38332', gem: '#2F81F7' },
        epic: { primaryGold: '#E6B84C', trimGold: '#C59635', gem: '#A371F7' },
        legendary: { primaryGold: '#FFD35C', trimGold: '#DE9F3B', gem: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const baseGoldHex = resolveHex(goldTone, pal.primaryGold);
    const gemHex = pal.gem;

    const L = strictLayout({
        S,
        baseR: 0.22 * S * goldVolume,
        baseH: 0.08 * S * goldVolume,
        chaliceH: 0.24 * S,
        chaliceR: 0.085 * S,
        stemR: 0.022 * S,
        bowlH: 0.11 * S
    });

    // High-fidelity PBR Materials Spread (Roughness Ladder target: >0.20 spread)
    const matGoldPile = makeMat('mat_gold_pile', 'primary_surface', { color: baseGoldHex, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.90, aoMode: 'warm', aoAxis: 'y' });
    const matChaliceBody = makeMat('mat_chalice_body', 'metal_hardware', { color: pal.trimGold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matLiquid = makeMat('mat_royal_liquid', 'emissive_core', {
        color: '#7F001D', roughness: 0.12, metalness: 0.10,
        emissive: '#FF1A40', emissiveIntensity: nightMode ? 1.60 : 0.20,
        dayEmissive: '#FF1A40', dayEmissiveIntensity: 0.20, nightEmissive: '#FF1A40', nightEmissiveIntensity: 1.60
    });
    const matGem = makeMat('mat_focal_gem', 'glass_clear', {
        color: gemHex, roughness: 0.10, metalness: 0.35,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.80 : 0.40,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.40, nightEmissive: gemHex, nightEmissiveIntensity: 1.80
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.goldTone, p.primaryGold);
        if (matByName.mat_gold_pile) matByName.mat_gold_pile.color.set(g);
        if (matByName.mat_chalice_body) matByName.mat_chalice_body.color.set(p.trimGold);
        if (matByName.mat_focal_gem) {
            matByName.mat_focal_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_focal_gem, p.gem, 0.40);
            setNightEmissive(matByName.mat_focal_gem, p.gem, 1.80);
        }
    });

    // 1. The Coin Pile Base (Sculpted with organic, soft-stepped rounded rings to look like thousands of coins)
    const coinPileGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.baseR, 0],
        [L.baseR * 0.96, L.baseH * 0.30],
        [L.baseR * 0.88, L.baseH * 0.45],
        [L.baseR * 0.92, L.baseH * 0.60],
        [L.baseR * 0.74, L.baseH * 0.80],
        [L.baseR * 0.52, L.baseH],
        [0, L.baseH]
    ], 16));
    const coinPileMesh = makeMesh('gold_coin_pile', coinPileGeo, matGoldPile);
    animGroup.add(coinPileMesh);
    coinPileGeo.dispose();

    // Secondary scatter of individual chunky chibi coin cylinders to break the silhouette
    const singleCoinGeo = makeRoundedBox(0.026 * S, 0.008 * S, 0.026 * S, 0.003 * S, 1, 2.2);
    const coinOffsets = [
        [L.baseR * 0.76, L.baseH * 0.50, L.baseR * 0.35, 0.4, 0.1],
        [-L.baseR * 0.62, L.baseH * 0.72, -L.baseR * 0.48, -0.3, 0.6],
        [L.baseR * 0.30, L.baseH * 0.92, -L.baseR * 0.70, 0.7, -0.4],
        [-L.baseR * 0.25, L.baseH * 0.95, L.baseR * 0.72, -0.5, -0.2],
        [0, L.baseH * 1.02, L.baseR * 0.22, 0.15, 0.8]
    ];
    coinOffsets.forEach(([ox, oy, oz, rx, rz], idx) => {
        const coin = makeMesh(`scatter_coin_${idx + 1}`, singleCoinGeo, matGoldPile);
        coin.position.set(ox, oy, oz);
        coin.rotation.set(rx, (idx * 0.9) * Math.PI, rz);
        animGroup.add(coin);
    });
    singleCoinGeo.dispose();

    // 2. The Golden Chalice
    const stemStartY = L.baseH - 0.012 * S;
    
    // Chalice Base and Stem
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, stemStartY],
        [L.chaliceR * 0.64, stemStartY],
        [L.chaliceR * 0.55, stemStartY + 0.024 * S],
        [L.stemR * 1.45, stemStartY + 0.046 * S],
        [L.stemR, stemStartY + L.chaliceH * 0.35],
        [L.stemR * 1.35, stemStartY + L.chaliceH * 0.45], // stem rib
        [L.stemR, stemStartY + L.chaliceH * 0.55],
        [L.stemR * 1.42, stemStartY + L.chaliceH * 0.72],
        [L.chaliceR * 0.45, stemStartY + L.chaliceH - L.bowlH],
        [0, stemStartY + L.chaliceH - L.bowlH]
    ], 14));
    animGroup.add(makeMesh('chalice_stem', stemGeo, matChaliceBody));
    stemGeo.dispose();

    // Chalice Outer Bowl & Rim
    const bowlStartY = stemStartY + L.chaliceH - L.bowlH;
    const bowlGeo = makeLatheProfile([
        [0, bowlStartY],
        [L.chaliceR * 0.44, bowlStartY],
        [L.chaliceR * 0.88, bowlStartY + L.bowlH * 0.42],
        [L.chaliceR, bowlStartY + L.bowlH * 0.86],
        [L.chaliceR * 1.08, bowlStartY + L.bowlH],
        [L.chaliceR * 0.92, bowlStartY + L.bowlH], // inside rim cut
        [L.chaliceR * 0.92, bowlStartY + L.bowlH - 0.008 * S],
        [L.chaliceR * 0.82, bowlStartY + L.bowlH * 0.60],
        [0, bowlStartY + 0.016 * S]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('chalice_bowl', bowlGeo, matChaliceBody)));
    bowlGeo.dispose();

    // Royal Wine/Nectar Liquid Level
    const liqY = bowlStartY + L.bowlH * 0.74;
    const liqR = L.chaliceR * 0.90;
    const liqGeo = makeLatheProfile([
        [0, bowlStartY + 0.018 * S],
        [L.chaliceR * 0.74, bowlStartY + L.bowlH * 0.50],
        [liqR, liqY],
        [0, liqY]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('chalice_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // 3. Focal Gems Embedded in the Bowl Rim & Base (Faceted for glTF depth)
    if (hasRoyalGems) {
        const gemModelGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
        
        // Row 1: Embedded on Chalice Bowl Flanks
        const gemCount = 4;
        for (let i = 0; i < gemCount; i++) {
            const angle = (i * (2 / gemCount)) * Math.PI;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);
            
            // Positioning gem flush against outer bowl surface
            const gMesh = makeMesh(`chalice_gem_bowl_${i + 1}`, gemModelGeo, matGem);
            gMesh.position.set(cos * L.chaliceR * 0.92, bowlStartY + L.bowlH * 0.62, sin * L.chaliceR * 0.92);
            gMesh.rotation.set(0.18, -angle + Math.PI / 2, 0); // tilted outwards
            animGroup.add(gMesh);
        }

        // Scatter of fallen grand rubies/sapphires on the coin pile
        const pileGemOffsets = [
            [L.baseR * 0.55, L.baseH * 0.68, L.baseR * 0.52, 0.4],
            [-L.baseR * 0.42, L.baseH * 0.88, -L.baseR * 0.38, -0.6],
            [L.baseR * 0.15, L.baseH * 1.05, -L.baseR * 0.40, 0.2]
        ];
        pileGemOffsets.forEach(([gx, gy, gz, rotY], idx) => {
            const gem = makeMesh(`scatter_gem_${idx + 1}`, gemModelGeo, matGem);
            gem.position.set(gx, gy, gz);
            gem.rotation.set(0.6, rotY * Math.PI, -0.4);
            animGroup.add(gem);
        });

        gemModelGeo.dispose();
    }

    // 4. Sockets & Physics Colliders
    addSocket('pickup_center', animGroup, [0, stemStartY + L.chaliceH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_hoard_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}