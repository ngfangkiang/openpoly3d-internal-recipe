// Asset: ritual_rune_pot | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Style: vinyl_chibi Mage/Alchemist

export const meta = {
    id: 'ritual_rune_pot',
    name: 'Ritual Rune Ceramic Pot',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'usable_relic'],
    sceneTags: ['pot', 'ceramic', 'relic', 'ritual', 'rune', 'magic', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.50, max: 0.90, step: 0.05 },
        hasRuneEmboss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Arcane Ritual Pot', values: { rarity: 'epic', accentColor: '', fillRatio: 0.75, hasRuneEmboss: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Offering Jar', values: { rarity: 'rare', accentColor: '', fillRatio: 0.50, hasRuneEmboss: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archmage Relic Urn', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, hasRuneEmboss: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glow Rune Sentinel Pot', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.80, hasRuneEmboss: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Searing Fire Rune Pot', values: { rarity: 'legendary', accentColor: '#FF3B6B', fillRatio: 0.70, hasRuneEmboss: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_arcane_vortex_rune', 'ritual_altar_plinth'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.50, 0.90, 0.75);
    const hasRuneEmboss = options.hasRuneEmboss !== undefined ? Boolean(options.hasRuneEmboss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasRuneEmboss, nightMode, scale: S });

    // 60-30-10 Color Palette based on Rarity (Ceramic Base 60%, Metal Rim/Trim 30%, Glow Rune/Liquid 10%)
    const PALETTES = {
        rare: { ceramic: '#E2D5C3', rim: '#6E7682', glow: '#2F81F7', cork: '#9C6B3F' }, // Clay White, Iron Rim, Frost Blue Glow
        epic: { ceramic: '#805A42', rim: '#D4A24C', glow: '#A371F7', cork: '#8B5A32' },     // Terracotta, Brass Rim, Arcane Purple Glow
        legendary: { ceramic: '#2E333B', rim: '#E6B84C', glow: '#FF3B6B', cork: '#7A4A28' } // Obsidian Black, Gold Rim, Searing Fire Glow
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rBelly: 0.16 * S,
        bodyH: 0.26 * S,
        neckH: 0.08 * S,
        rNeck: 0.075 * S,
        rLip: 0.092 * S
    });

    // Materials Configuration matching the 5-Tier PBR Roughness Ladder
    const matCeramic = makeMat('mat_pot_ceramic', 'primary_surface', { color: pal.ceramic, roughness: 0.82, metalness: 0.04 }); // Matte Glazed Ceramic
    const matMetal = makeMat('mat_pot_hardware', 'metal_hardware', { color: pal.rim, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.88 }); // Gilded Trim/Handles
    const matGlow = makeMat('mat_pot_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.40,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.60, nightUseAccent: true
    });
    const matCork = makeMat('mat_pot_cork', 'wood_natural', { color: pal.cork, roughness: 0.86, metalness: 0.0, microKind: 'cork' }); // Stopper Wood

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pot_ceramic) matByName.mat_pot_ceramic.color.set(p.ceramic);
        if (matByName.mat_pot_hardware) matByName.mat_pot_hardware.color.set(p.rim);
        if (matByName.mat_pot_glow) {
            matByName.mat_pot_glow.color.set(g);
            setDayEmissive(matByName.mat_pot_glow, g, 0.40);
            setNightEmissive(matByName.mat_pot_glow, g, 1.60);
        }
    });

    // 1. Primary Clay Pot Body (Lathe Profile) - Watertight with soft, chubby curves (Chibi aesthetic)
    const potGeo = makeLatheProfile([
        [0, 0], [L.rBelly * 0.45, 0], [L.rBelly * 0.88, 0.02 * S], [L.rBelly, L.bodyH * 0.35],
        [L.rBelly * 0.95, L.bodyH * 0.65], [L.rNeck, L.bodyH], [L.rNeck, L.bodyH + L.neckH * 0.85],
        [L.rLip, L.bodyH + L.neckH], [L.rNeck * 0.82, L.bodyH + L.neckH], [L.rNeck * 0.82, L.bodyH]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('pot_ceramic_body', potGeo, matCeramic, false)));
    potGeo.dispose();

    // 2. Sealed Stopper / Cork Lid (Watertight fit inside the jar collar)
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.50], [L.rNeck * 0.78, L.bodyH + L.neckH * 0.50],
        [L.rNeck * 0.88, L.bodyH + L.neckH + 0.03 * S], [0, L.bodyH + L.neckH + 0.038 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('pot_wooden_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    // 3. Secondary Metal Reinforcement Ribs and Base
    const baseMetalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBelly * 0.50, 0], [L.rBelly * 0.82, 0.012 * S], [L.rBelly * 0.68, 0.015 * S], [0, 0.006 * S]
    ], 16));
    animGroup.add(makeMesh('pot_metal_base_trim', baseMetalGeo, matMetal));
    baseMetalGeo.dispose();

    const lipRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, L.bodyH + L.neckH - 0.01 * S], [L.rLip * 1.08, L.bodyH + L.neckH - 0.005 * S],
        [L.rLip * 1.08, L.bodyH + L.neckH + 0.006 * S], [L.rNeck * 0.96, L.bodyH + L.neckH + 0.006 * S]
    ], 16));
    animGroup.add(makeMesh('pot_lip_gilded_rim', lipRingGeo, matMetal));
    lipRingGeo.dispose();

    // Secondary Asymmetric Accents: Heavy Ritual Side Handles (mounted on X-axis)
    const handleOffsets = [-1, 1];
    for (const side of handleOffsets) {
        const hPts = [];
        const count = 5;
        const rad = 0.032 * S;
        const xOffset = side * (L.rBelly * 0.92);
        const yOffset = L.bodyH * 0.65;
        
        for (let i = 0; i <= count; i++) {
            const angle = (i / count) * Math.PI - (Math.PI * 0.5);
            hPts.push([
                xOffset + side * Math.cos(angle) * rad,
                yOffset + Math.sin(angle) * rad,
                0
            ]);
        }
        const handleGeo = makeTaperedTube(hPts, 0.011 * S, 8, 4, { profile: 'strap' });
        animGroup.add(makeMesh(`pot_side_handle_${side > 0 ? 'r' : 'l'}`, handleGeo, matMetal));
        handleGeo.dispose();
    }

    // 4. Ritual Magic Rune Embossed Graphic on the Front Face
    if (hasRuneEmboss) {
        // Hexagonal runic shield base plate
        const runicBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.065 * S, 0.014 * S, 0.006 * S, 1, 2.5));
        const runicBaseMesh = makeMesh('pot_rune_plate_base', runicBaseGeo, matMetal);
        runicBaseMesh.position.set(0, L.bodyH * 0.42, L.rBelly * 0.94);
        runicBaseMesh.rotation.set(0.18, 0, 0); // Tilted against the pot's outward belly curve
        animGroup.add(runicBaseMesh);
        runicBaseGeo.dispose();

        // Inner Magic Core glowing rune (Nested to guarantee no Z-fighting and provide glowing state)
        const runeCoreGeo = makeRoundedBox(0.048 * S, 0.048 * S, 0.016 * S, 0.004 * S, 1, 2.0);
        const runeCoreMesh = makeMesh('pot_rune_core_glowing', runeCoreGeo, matGlow, false);
        runeCoreMesh.position.set(0, L.bodyH * 0.42, L.rBelly * 0.944); // 4mm proud of base plate
        runeCoreMesh.rotation.set(0.18, 0, 0);
        animGroup.add(runeCoreMesh);
        runeCoreGeo.dispose();
    }

    // Floating VFX signifiers (Active Magic Bubbles emerging from bottom/rim to emphasize magic state)
    if (nightMode) {
        const bubbleGeo = new THREE.SphereGeometry(0.01 * S, 6, 6);
        for (const [bi, bx, by, bz, bs] of [
            [1, 0.04, 1.15, 0.02, 1.0],
            [2, -0.05, 1.25, -0.04, 0.8],
            [3, 0.01, 1.32, -0.06, 0.6]
        ]) {
            const bub = makeMesh(`pot_ritual_bubble_${bi}`, bubbleGeo, matGlow, false);
            // Spawn hovering over the cork stopper
            bub.position.set(bx * S, L.bodyH + L.neckH + 0.04 * S + by * 0.08 * S, bz * S);
            bub.scale.setScalar(bs);
            bub.userData.allowFloat = true;
            animGroup.add(bub);
        }
        bubbleGeo.dispose();
    }

    // Physics, Sockets, and Layout Alignment
    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pot_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}