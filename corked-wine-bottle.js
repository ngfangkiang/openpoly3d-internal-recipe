// Asset: corked_wine_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Stylized Vinyl Chibi Wine Bottle with Cork Stopper

export const meta = {
    id: 'corked_wine_bottle',
    name: 'Corked Wine Bottle',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink'],
    sceneTags: ['bottle', 'wine', 'corked', 'loot', 'pickup', 'food', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.78, min: 0.40, max: 0.90, step: 0.10 },
        hasWaxSeal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grand Reserve Wine', values: { rarity: 'epic', accentColor: '', fillRatio: 0.78, hasWaxSeal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Grape Vial', values: { rarity: 'rare', accentColor: '', fillRatio: 0.50, hasWaxSeal: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Vineyard Magnum', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.90, hasWaxSeal: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Midnight Neon Vintage', values: { rarity: 'epic', accentColor: '#FF3B6B', fillRatio: 0.80, hasWaxSeal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Gold Nectar', values: { rarity: 'legendary', accentColor: '#D4A24C', fillRatio: 0.70, hasWaxSeal: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gilded_goblet', 'cheese_platter_garnish', 'stylized_wooden_tavern_table', 'tavern_candle_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.40, 0.90, 0.78);
    const hasWaxSeal = options.hasWaxSeal !== undefined ? Boolean(options.hasWaxSeal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasWaxSeal, nightMode, scale: S });

    const PALETTES = {
        rare: { wine: '#800020', glass: '#355E3B', wax: '#C0C0C0', cork: '#9C6B3F' }, // Burgundy & Green Glass
        epic: { wine: '#4A0E17', glass: '#1C3B2B', wax: '#A31D1D', cork: '#8B5A32' }, // Dark Red Merlot & Deep Dark Glass
        legendary: { wine: '#D4A24C', glass: '#2C1D11', wax: '#FFD700', cork: '#7A4A28' } // Amber Golden Mead & Black-Brown Glass
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const wineHex = resolveHex(accentColor, pal.wine);

    const L = strictLayout({
        S,
        rBody: 0.082 * S,
        rNeck: 0.024 * S,
        bodyH: 0.22 * S,
        neckH: 0.12 * S,
        totalH: 0.34 * S
    });

    // Material definitions matching 5-Tier PBR Roughness ladder
    const matGlass = makeMat('mat_wine_bottle_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.06,
        metalness: 0.12,
        transparent: true,
        opacity: 0.55,
        side: THREE.FrontSide,
        depthWrite: false
    });
    
    const matWine = makeMat('mat_wine_liquid', 'emissive_core', {
        color: wineHex,
        roughness: 0.10,
        metalness: 0.05,
        emissive: wineHex,
        emissiveIntensity: nightMode ? 1.65 : 0.12,
        dayEmissive: wineHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: wineHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCork = makeMat('mat_wine_cork', 'wood_natural', {
        color: pal.cork,
        roughness: 0.82,
        metalness: 0.0,
        microKind: 'cork'
    });

    const matWax = makeMat('mat_wine_wax', 'primary_surface', {
        color: pal.wax,
        roughness: 0.62,
        metalness: 0.04
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const wHex = rHex(applied.accentColor, p.wine);
        if (matByName.mat_wine_bottle_glass) matByName.mat_wine_bottle_glass.color.set(p.glass);
        if (matByName.mat_wine_wax) matByName.mat_wine_wax.color.set(p.wax);
        if (matByName.mat_wine_liquid) {
            matByName.mat_wine_liquid.color.set(wHex);
            setDayEmissive(matByName.mat_wine_liquid, wHex, 0.12);
            setNightEmissive(matByName.mat_wine_liquid, wHex, 1.65);
        }
    });

    // Smooth function to evaluate bottle silhouette radius along vertical axis
    const evalBottleR = (y) => {
        if (y < L.bodyH * 0.72) {
            return L.rBody;
        } else if (y <= L.bodyH) {
            const t = (y - L.bodyH * 0.72) / (L.bodyH * 0.28);
            const smoothT = Math.sin(t * Math.PI * 0.5);
            return L.rBody + (L.rNeck - L.rBody) * smoothT;
        } else {
            return L.rNeck;
        }
    };

    // 1. Outer Glass Body of the Wine Bottle (Double-walled, Watertight)
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rBody * 0.78, 0],
        [L.rBody, 0.015 * S],
        [L.rBody, L.bodyH * 0.72],
        [L.rNeck * 1.5, L.bodyH * 0.90],
        [L.rNeck * 1.15, L.bodyH],
        [L.rNeck, L.bodyH + L.neckH * 0.92],
        [L.rNeck * 1.24, L.bodyH + L.neckH],
        [L.rNeck * 0.85, L.bodyH + L.neckH],
        [L.rNeck * 0.82, L.bodyH],
        [L.rBody * 0.88, L.bodyH * 0.72],
        [L.rBody * 0.88, 0.018 * S],
        [0, 0.018 * S]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('wine_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Inner Wine Liquid (Sub-layered opaque mesh with safety gap clearance to prevent flickering)
    const liqTopY = 0.024 * S + (L.bodyH + L.neckH * 0.65 - 0.024 * S) * fillRatio;
    const liqGeo = makeLatheProfile([
        [0, 0.022 * S],
        [L.rBody * 0.84, 0.022 * S],
        [L.rBody * 0.84, Math.min(liqTopY * 0.72, L.bodyH * 0.72)],
        [evalBottleR(liqTopY) * 0.84, liqTopY],
        [0, liqTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('wine_inner_liquid', liqGeo, matWine, false)));
    liqGeo.dispose();

    // 3. Cork Stopper (Drawn inside the bottle neck with top bulging out slightly)
    const corkGeo = makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.52],
        [L.rNeck * 0.74, L.bodyH + L.neckH * 0.52],
        [L.rNeck * 0.80, L.bodyH + L.neckH],
        [L.rNeck * 0.94, L.bodyH + L.neckH + 0.012 * S],
        [L.rNeck * 0.90, L.bodyH + L.neckH + 0.028 * S],
        [0, L.bodyH + L.neckH + 0.028 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('wine_cork_stopper', corkGeo, matCork)));
    corkGeo.dispose();

    // 4. Wax Seal Cap (Embossed lid sealing top cork and neck lips)
    const waxCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + L.neckH + 0.014 * S],
        [L.rNeck * 1.08, L.bodyH + L.neckH + 0.014 * S],
        [L.rNeck * 1.34, L.bodyH + L.neckH + 0.022 * S],
        [L.rNeck * 1.34, L.bodyH + L.neckH + 0.034 * S],
        [L.rNeck * 0.96, L.bodyH + L.neckH + 0.034 * S],
        [0, L.bodyH + L.neckH + 0.034 * S]
    ], 12));
    animGroup.add(makeMesh('wine_wax_cap', waxCapGeo, matWax));
    waxCapGeo.dispose();

    // 5. Wax Seal Medallion Stamp (Asymmetric Front Accent Narrative)
    if (hasWaxSeal) {
        const medallionGeo = bakeConvexEdgeHighlight(makeRoundedBox(
            0.042 * S, 0.042 * S, 0.008 * S,
            0.004 * S, 1, 2.5
        ));
        const medallion = makeMesh('wine_wax_medallion', medallionGeo, matWax);
        // Positioned perfectly conformed flush along front face of the bottle belly
        medallion.position.set(0, L.bodyH * 0.44, L.rBody + 0.003 * S);
        medallion.rotation.set(0.04, 0, 0); // Subtle aesthetic tilt
        animGroup.add(medallion);
        medallionGeo.dispose();
    }

    // Sockets & Colliders
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_wine_bottle', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}