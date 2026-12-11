// Asset: rough_smithing_stone_shard | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase

export const meta = {
    id: 'rough_smithing_stone_shard',
    name: 'Rough Smithing Stone Shard',
    pack: 'crafting_resource',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_ore'],
    sceneTags: ['ore', 'stone', 'smithing', 'shard', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic', 'legendary'] },
        glowColor: { type: 'color', group: 'style', default: '' },
        sharpness: { type: 'number', group: 'proportion', default: 0.75, min: 0.40, max: 1.0, step: 0.05 },
        hasRuneEtching: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Shard', values: { rarity: 'common', glowColor: '', sharpness: 0.75, hasRuneEtching: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Flawed Pebble', values: { rarity: 'common', glowColor: '', sharpness: 0.40, hasRuneEtching: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Ironstone Chunk', values: { rarity: 'epic', glowColor: '', sharpness: 0.90, hasRuneEtching: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Core Shard', values: { rarity: 'legendary', glowColor: '#FF9E2C', sharpness: 0.80, hasRuneEtching: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Jagged Ruby Spike', values: { rarity: 'rare', glowColor: '#FF3B6B', sharpness: 1.0, hasRuneEtching: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_anvil_station', 'iron_ore_vein', 'blacksmith_hammer', 'golden_vinyl_dwarf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'common');
    const glowColor = typeof options.glowColor === 'string' ? options.glowColor.trim() : '';
    const sharpness = clamp(options.sharpness, 0.40, 1.0, 0.75);
    const hasRuneEtching = options.hasRuneEtching !== undefined ? Boolean(options.hasRuneEtching) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ rarity, glowColor, sharpness, hasRuneEtching, nightMode, scale: S });

    // Palette configurations mapping Rarity to color tones
    const PALETTES = {
        common: { stone: '#5A626E', metal: '#8E99A8', core: '#D4A24C' }, // Iron-look
        rare: { stone: '#3A4B5C', metal: '#B8C4D0', core: '#00E5FF' },    // Obsidian & Azure
        epic: { stone: '#4A3B5C', metal: '#D4A24C', core: '#FF3B6B' },    // Amethyst & Gold
        legendary: { stone: '#2B2E33', metal: '#E6B84C', core: '#FF9E2C' } // Ancient basalt & Amber
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const glowHex = resolveHex(glowColor, pal.core);

    const L = strictLayout({
        S,
        baseW: 0.16 * S,
        baseH: 0.22 * S,
        baseD: 0.14 * S,
        sharpF: sharpness
    });

    // PBR Roughness ladder spread: Matte stone (0.88) vs Metallic bands (0.28) and Glowing gems (0.12)
    const matStone = makeMat('mat_smith_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.05,
        microKind: 'stone'
    });
    const matMetal = makeMat('mat_smith_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.85
    });
    const matGlow = makeMat('mat_smith_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.20,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.45,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const g = rHex(applied.glowColor, p.core);
        if (matByName.mat_smith_stone) matByName.mat_smith_stone.color.set(p.stone);
        if (matByName.mat_smith_metal) matByName.mat_smith_metal.color.set(p.metal);
        if (matByName.mat_smith_glow) {
            matByName.mat_smith_glow.color.set(g);
            setDayEmissive(matByName.mat_smith_glow, g, 0.45);
            setNightEmissive(matByName.mat_smith_glow, g, 1.60);
        }
    });

    // Outer Faceted Stone Body (Chunky, fractured obsidian look)
    // Using makeRoundedBox with high taper and converting to faceted geometry to achieve clean gem/rock facets.
    const rawStoneGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.012 * S, {
        segments: 4,
        taper: 0.65 + (1.0 - L.sharpF) * 0.3,
        taperAnchor: 'bottom'
    });
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(rawStoneGeo));
    const mainStone = makeMesh('smith_stone_body', stoneGeo, matStone, true);
    mainStone.position.set(0, L.baseH * 0.46, 0);
    animGroup.add(markNamedPart(mainStone));
    rawStoneGeo.dispose();

    // Emissive Core Crack - Visual centerpiece representing the raw forge energy inside
    const rawCoreGeo = makeRoundedBox(L.baseW * 0.35, L.baseH * 0.90, L.baseD * 0.55, 0.008 * S, {
        segments: 3,
        taper: 0.45
    });
    const coreGeo = makeFaceted(rawCoreGeo);
    const coreGlow = makeMesh('smith_stone_core', coreGeo, matGlow, false);
    coreGlow.position.set(0, L.baseH * 0.45, L.baseD * 0.36);
    coreGlow.rotation.set(0.1, 0, 0.05); // Tilt slightly to follow organic crystal shape
    animGroup.add(markNamedPart(coreGlow));
    rawCoreGeo.dispose();

    // Embedded Metal Reinforcement Bands (Holds the smithing energy within the stone)
    const bandPointsY = [L.baseH * 0.22, L.baseH * 0.52];
    bandPointsY.forEach((y, idx) => {
        const thickness = 0.012 * S;
        const width = L.baseW * 1.08;
        const depth = L.baseD * 1.08;
        const bandRaw = makeRoundedBox(width, thickness, depth, 0.004 * S, 3);
        const bandGeo = bakeConvexEdgeHighlight(makeFaceted(bandRaw));
        const bandMesh = makeMesh(`smith_stone_band_${idx + 1}`, bandGeo, matMetal, true);
        bandMesh.position.set(0, y, 0);
        // Slightly rotate band on Y-axis for asymmetric chibi look
        bandMesh.rotation.y = (idx === 0 ? 0.08 : -0.12) + (idx * 0.1);
        animGroup.add(bandMesh);
        bandRaw.dispose();
    });

    // Optional Rune Etchings wrapped around the stone if enabled
    if (hasRuneEtching) {
        const runePts = [
            [-L.baseW * 0.45, L.baseH * 0.25, L.baseD * 0.38],
            [-L.baseW * 0.25, L.baseH * 0.45, L.baseD * 0.48],
            [L.baseW * 0.25, L.baseH * 0.65, L.baseD * 0.42]
        ];
        const runeGeo = makeTaperedTube(runePts, 0.006 * S, 8, 4, { profile: 'strap' });
        const runeMesh = makeMesh('smith_stone_rune_ribbon', runeGeo, matMetal, false);
        animGroup.add(runeMesh);
        runeGeo.dispose();
    }

    // Interactive pickup socket and collision capsule
    addSocket('pickup_center', animGroup, [0, L.baseH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_smith_stone_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}