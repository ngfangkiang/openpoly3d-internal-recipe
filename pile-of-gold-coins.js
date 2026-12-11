// Asset: pile_of_gold_coins | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'pile_of_gold_coins',
    name: 'Pile of Gold Coins',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_pile'],
    sceneTags: ['gold', 'coins', 'treasure', 'loot', 'pickup', 'wealth', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        goldTone: { type: 'color', group: 'style', default: '' },
        pileDensity: { type: 'number', group: 'proportion', default: 0.75, min: 0.50, max: 1.00, step: 0.05 },
        hasFocalGem: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Adventurer Loot Pile', values: { rarity: 'rare', goldTone: '', pileDensity: 0.75, hasFocalGem: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Purse Spillage', values: { rarity: 'common', goldTone: '', pileDensity: 0.50, hasFocalGem: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Dragon Hoard Mound', values: { rarity: 'epic', goldTone: '', pileDensity: 1.00, hasFocalGem: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Underworld Gold', values: { rarity: 'epic', goldTone: '#FFE082', pileDensity: 0.85, hasFocalGem: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Scattered Ruby Stash', values: { rarity: 'epic', goldTone: '#FFD54F', pileDensity: 0.70, hasFocalGem: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'goblin_raider_chibi', 'dungeon_entrance_portal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const goldTone = typeof options.goldTone === 'string' ? options.goldTone.trim() : '';
    const pileDensity = clamp(options.pileDensity, 0.50, 1.00, 0.75);
    const hasFocalGem = options.hasFocalGem !== undefined ? Boolean(options.hasFocalGem) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, goldTone, pileDensity, hasFocalGem, nightMode, scale: S });

    const PALETTES = {
        common: { gold: '#D4A24C', metal: '#8E99A8', gem: '#9C6B3F' }, // Copper/Bronze feel
        rare: { gold: '#FFD700', metal: '#D4A24C', gem: '#FF3B6B' },   // Classic Shiny Gold & Ruby
        epic: { gold: '#FFE57F', metal: '#E6B84C', gem: '#00E5FF' }    // Pure Luminous Electrum & Sapphire
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const goldHex = resolveHex(goldTone, pal.gold);

    const L = strictLayout({ S, baseRadius: 0.18 * S, pileH: 0.08 * S, coinR: 0.024 * S, coinH: 0.006 * S });

    const matGold = makeMat('mat_coin_gold', 'metal_hardware', { color: goldHex, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matBaseGold = makeMat('mat_pile_base', 'metal_hardware', { color: goldHex, roughness: 0.32, metalness: 0.55 });
    const matGem = makeMat('mat_focal_gem', 'glass_clear', {
        color: pal.gem, roughness: 0.10, metalness: 0.25,
        emissive: pal.gem, emissiveIntensity: nightMode ? 1.6 : 0.4,
        dayEmissive: pal.gem, dayEmissiveIntensity: 0.4, nightEmissive: pal.gem, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.goldTone, p.gold);
        if (matByName.mat_coin_gold) matByName.mat_coin_gold.color.set(g);
        if (matByName.mat_pile_base) matByName.mat_pile_base.color.set(g);
        if (matByName.mat_focal_gem) {
            matByName.mat_focal_gem.color.set(p.gem);
            setDayEmissive(matByName.mat_focal_gem, p.gem, 0.4);
            setNightEmissive(matByName.mat_focal_gem, p.gem, 1.6);
        }
    });

    // Base Mound (Underlay geometry to cover empty spots and save performance)
    const moundGeo = makeLatheProfile([
        [0, 0], [L.baseRadius * 0.9, 0.005 * S], [L.baseRadius, 0.015 * S],
        [L.baseRadius * 0.72, L.pileH * 0.6], [L.baseRadius * 0.42, L.pileH * 0.95], [0, L.pileH]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('coins_underlay_mound', moundGeo, matBaseGold)));
    moundGeo.dispose();

    // Standard high-quality single coin shape
    const singleCoinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.coinR * 0.85, 0], [L.coinR, L.coinH * 0.3], [L.coinR, L.coinH * 0.7],
        [L.coinR * 0.85, L.coinH], [0, L.coinH]
    ], 10));

    // Array generator for organic, nested-feeling mounds
    const coinPlacements = [
        // Ring 1 (Bottom Outer Ring)
        { x: 0.14, z: 0.0, rY: 0.1, rX: 0.12, rZ: 0.05, y: 0.002 },
        { x: 0.10, z: 0.10, rY: 1.2, rX: 0.08, rZ: -0.10, y: 0.004 },
        { x: 0.0, z: 0.14, rY: 2.1, rX: -0.15, rZ: 0.03, y: 0.003 },
        { x: -0.10, z: 0.10, rY: 3.4, rX: 0.10, rZ: 0.12, y: 0.002 },
        { x: -0.14, z: 0.0, rY: 4.2, rX: -0.05, rZ: -0.08, y: 0.005 },
        { x: -0.10, z: -0.10, rY: 5.0, rX: 0.14, rZ: 0.04, y: 0.004 },
        { x: 0.0, z: -0.14, rY: 5.8, rX: -0.10, rZ: -0.12, y: 0.003 },
        { x: 0.10, z: -0.10, rY: 0.6, rX: 0.05, rZ: 0.10, y: 0.005 },

        // Ring 2 (Middle Layer)
        { x: 0.08, z: 0.0, rY: 0.3, rX: 0.15, rZ: -0.08, y: L.pileH * 0.4 },
        { x: 0.05, z: 0.06, rY: 1.5, rX: -0.12, rZ: 0.14, y: L.pileH * 0.45 },
        { x: -0.05, z: 0.06, rY: 2.8, rX: 0.10, rZ: -0.10, y: L.pileH * 0.42 },
        { x: -0.08, z: -0.02, rY: 3.9, rX: -0.08, rZ: 0.05, y: L.pileH * 0.48 },
        { x: 0.0, z: -0.07, rY: 5.2, rX: 0.14, rZ: 0.12, y: L.pileH * 0.43 },

        // Core Top Stacks
        { x: 0.02, z: 0.01, rY: 0.1, rX: 0.05, rZ: -0.05, y: L.pileH * 0.76 },
        { x: 0.01, z: 0.01, rY: 0.8, rX: -0.03, rZ: 0.02, y: L.pileH * 0.76 + L.coinH },
        { x: 0.03, z: -0.02, rY: 1.9, rX: 0.08, rZ: 0.06, y: L.pileH * 0.76 + L.coinH * 2.0 },

        // Tiny side spill overs (Asymmetry focal points)
        { x: 0.18, z: 0.05, rY: 0.4, rX: 0.02, rZ: 0.08, y: 0.001 },
        { x: -0.16, z: -0.08, rY: 2.5, rX: -0.05, rZ: -0.15, y: 0.001 }
    ];

    // Build Coins (Filter based on user's pileDensity parameter)
    const maxCount = Math.floor(coinPlacements.length * pileDensity);
    for (let i = 0; i < maxCount; i++) {
        const p = coinPlacements[i];
        const coin = makeMesh(`coin_procedural_${i + 1}`, singleCoinGeo, matGold);
        coin.position.set(p.x * S, p.y, p.z * S);
        coin.rotation.set(p.rX, p.rY, p.rZ);
        animGroup.add(coin);
    }
    singleCoinGeo.dispose();

    // Adding the 10% Focus Accent: A massive faceted gem embedded in the top layer
    if (hasFocalGem) {
        // Octagonal Diamond Cut
        const gemGeo = makeFaceted(new THREE.ConeGeometry(0.016 * S, 0.032 * S, 8));
        const gemMesh = makeMesh('loot_focal_diamond', gemGeo, matGem, false);
        gemMesh.position.set(-0.02 * S, L.pileH * 0.84, 0.03 * S);
        gemMesh.rotation.set(0.4, 0.8, -0.3);
        animGroup.add(gemMesh);
        gemGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.pileH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_coin_pile', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}