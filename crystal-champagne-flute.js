// Asset: crystal_champagne_flute | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (Collectible, Event Celebration Prop)

export const meta = {
    id: 'crystal_champagne_flute',
    name: 'Crystal Champagne Flute',
    pack: 'holiday',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['glass', 'champagne', 'flute', 'beverage', 'celebration', 'holiday', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.65, min: 0.35, max: 0.85, step: 0.05 },
        hasHolidayCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'New Year Toast', values: { rarity: 'epic', accentColor: '', fillRatio: 0.65, hasHolidayCharm: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tiny Tasting flute', values: { rarity: 'rare', accentColor: '', fillRatio: 0.35, hasHolidayCharm: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Jubilee Toast', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.85, hasHolidayCharm: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Event Draft', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.70, hasHolidayCharm: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Gold Flute', values: { rarity: 'legendary', accentColor: '#FF9E2C', fillRatio: 0.60, hasHolidayCharm: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_elixir_flask', 'golden_arcane_vortex_rune'],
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
    const fillRatio = clamp(options.fillRatio, 0.35, 0.85, 0.65);
    const hasHolidayCharm = options.hasHolidayCharm !== undefined ? Boolean(options.hasHolidayCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasHolidayCharm, nightMode, scale: S });

    const PALETTES = {
        rare: { champagne: '#E6C185', charm: '#B8C4D0', ribbon: '#2F6FD6' },
        epic: { champagne: '#FFF6E5', charm: '#D4A24C', ribbon: '#C93B4B' },
        legendary: { champagne: '#FFC5D9', charm: '#FFF6E5', ribbon: '#8F3BD6' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const champHex = resolveHex(accentColor, pal.champagne);

    // Exact proportions for a high-end chibi crystal flute (Total Height: 0.38m)
    const L = strictLayout({
        S,
        baseR: 0.075 * S,
        stemR: 0.010 * S,
        bowlMaxR: 0.058 * S,
        bowlTopR: 0.050 * S,
        baseH: 0.012 * S,
        stemH: 0.16 * S,
        bowlH: 0.198 * S
    });

    const totalHeight = L.baseH + L.stemH + L.bowlH;

    // Materials
    const matGlass = makeMat('mat_flute_glass', 'glass_clear', {
        color: '#EEF5FB',
        roughness: 0.05,
        metalness: 0.15,
        transparent: true,
        opacity: 0.35,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matLiquid = makeMat('mat_flute_liquid', 'emissive_core', {
        color: champHex,
        roughness: 0.10,
        metalness: 0.10,
        emissive: champHex,
        emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: champHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: champHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matMetal = makeMat('mat_flute_hardware', 'metal_hardware', {
        color: pal.charm,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.90
    });

    const matRibbon = makeMat('mat_flute_ribbon', 'cloth_accent', {
        color: pal.ribbon,
        roughness: 0.72,
        metalness: 0.05
    });

    // Dynamic Style Updaters
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const c = rHex(applied.accentColor, p.champagne);
        if (matByName.mat_flute_hardware) matByName.mat_flute_hardware.color.set(p.charm);
        if (matByName.mat_flute_ribbon) matByName.mat_flute_ribbon.color.set(p.ribbon);
        if (matByName.mat_flute_liquid) {
            matByName.mat_flute_liquid.color.set(c);
            setDayEmissive(matByName.mat_flute_liquid, c, 0.30);
            setNightEmissive(matByName.mat_flute_liquid, c, 1.50);
        }
    });

    // 1. Double-walled Champagne Flute Glass Frame
    const glassGeo = makeLatheProfile([
        [0, 0], [L.baseR, 0], [L.baseR * 0.92, L.baseH], [L.stemR * 1.5, L.baseH * 1.5],
        [L.stemR, L.baseH + L.stemH * 0.25], [L.stemR, L.baseH + L.stemH * 0.85],
        [L.bowlMaxR * 0.80, L.baseH + L.stemH], [L.bowlMaxR, L.baseH + L.stemH + L.bowlH * 0.30],
        [L.bowlTopR, totalHeight], [L.bowlTopR - 0.005 * S, totalHeight],
        [L.bowlMaxR - 0.005 * S, L.baseH + L.stemH + L.bowlH * 0.30],
        [L.bowlMaxR * 0.75 - 0.005 * S, L.baseH + L.stemH + 0.005 * S],
        [0, L.baseH + L.stemH + 0.005 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('flute_glass_vessel', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Inner Champagne Liquid (No gaps, perfectly conformed to lower bowl)
    const liquidStartY = L.baseH + L.stemH + 0.010 * S;
    const liquidMaxHeight = L.bowlH - 0.020 * S;
    const currentLiqH = liquidStartY + (liquidMaxHeight * fillRatio);

    // Solve radius profile matching glass coordinates
    const evalLiquidR = (y) => {
        const hFrac = (y - (L.baseH + L.stemH)) / L.bowlH;
        if (hFrac <= 0.30) {
            const t = hFrac / 0.30;
            return L.bowlMaxR * 0.75 + (L.bowlMaxR - L.bowlMaxR * 0.75) * t;
        } else {
            const t = (hFrac - 0.30) / 0.70;
            return L.bowlMaxR + (L.bowlTopR - L.bowlMaxR) * t;
        }
    };

    const liqGeo = makeLatheProfile([
        [0, liquidStartY],
        [evalLiquidR(liquidStartY) * 0.92, liquidStartY],
        [evalLiquidR(liquidStartY + (currentLiqH - liquidStartY) * 0.5) * 0.96, liquidStartY + (currentLiqH - liquidStartY) * 0.5],
        [evalLiquidR(currentLiqH) * 0.96, currentLiqH],
        [0, currentLiqH]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('flute_champagne_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // 3. Carbonation Tiny Bubbles (Rising within the bubbly volume)
    const bubGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const bubblePlacements = [
        [1, 0.016, 0.50, 0.010, 1.0],
        [2, -0.018, 0.65, -0.012, 0.80],
        [3, 0.008, 0.78, -0.015, 0.70],
        [4, -0.012, 0.42, 0.014, 0.90],
        [5, 0.020, 0.70, 0.018, 0.60]
    ];
    for (const [bi, bx, by, bz, bs] of bubblePlacements) {
        const bub = makeMesh(`flute_carbonation_bubble_${bi}`, bubGeo, matLiquid, false);
        const relativeY = liquidStartY + (currentLiqH - liquidStartY) * by;
        bub.position.set(bx * S, relativeY, bz * S);
        bub.scale.setScalar(bs);
        animGroup.add(bub);
    }
    bubGeo.dispose();

    // 4. STEM CHARM (Gilded ribbon and metallic star charm wrapped on stem center)
    if (hasHolidayCharm) {
        const stemCenterY = L.baseH + L.stemH * 0.5;

        // Wrapped dynamic ribbon collar
        const ribbonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.stemR * 1.02, stemCenterY - 0.015 * S],
            [L.stemR * 1.25, stemCenterY - 0.010 * S],
            [L.stemR * 1.25, stemCenterY + 0.010 * S],
            [L.stemR * 1.02, stemCenterY + 0.015 * S]
        ], 14));
        animGroup.add(makeMesh('flute_holiday_ribbon', ribbonGeo, matRibbon));
        ribbonGeo.dispose();

        // Gilded pendant ring
        const pendantRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.stemR * 1.20, stemCenterY - 0.004 * S],
            [L.stemR * 1.42, stemCenterY - 0.004 * S],
            [L.stemR * 1.42, stemCenterY + 0.004 * S],
            [L.stemR * 1.20, stemCenterY + 0.004 * S]
        ], 10));
        animGroup.add(makeMesh('flute_gilded_collar', pendantRingGeo, matMetal));
        pendantRingGeo.dispose();

        // Cute flat-beveled star charm dangling off the front (+Z)
        const starCharmGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.006 * S, 0.002 * S, 1, 2.15);
        const starMesh = makeMesh('flute_star_charm', starCharmGeo, matMetal);
        starMesh.position.set(0, stemCenterY - 0.015 * S, L.stemR * 1.35);
        starMesh.rotation.set(0.12, 0, 0); // Natural dangle tilt
        animGroup.add(starMesh);
    }

    // Standardized Pickups Socket
    addSocket('pickup_center', animGroup, [0, totalHeight * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_flute_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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