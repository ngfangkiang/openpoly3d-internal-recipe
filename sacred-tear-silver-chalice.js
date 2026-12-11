// Asset: sacred_tear_silver_chalice | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'sacred_tear_silver_chalice',
    name: 'Sacred Tear Silver Chalice',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'holy_relic'],
    sceneTags: ['chalice', 'silver', 'holy', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.65, min: 0.30, max: 0.90, step: 0.10 },
        hasGemOrnaments: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Blessed Chalice', values: { rarity: 'epic', accentColor: '', fillRatio: 0.65, hasGemOrnaments: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Goblet', values: { rarity: 'rare', accentColor: '', fillRatio: 0.40, hasGemOrnaments: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Archangel Reliquary', values: { rarity: 'legendary', accentColor: '', fillRatio: 0.85, hasGemOrnaments: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Starlight Tear Chalice', values: { rarity: 'epic', accentColor: '#00E5FF', fillRatio: 0.70, hasGemOrnaments: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pure Silver Vessel', values: { rarity: 'rare', accentColor: '#EEF5FB', fillRatio: 0.50, hasGemOrnaments: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_aegis_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.30, 0.90, 0.65);
    const hasGemOrnaments = options.hasGemOrnaments !== undefined ? Boolean(options.hasGemOrnaments) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, fillRatio, hasGemOrnaments, nightMode, scale: S });

    const PALETTES = {
        rare: { silver: '#B8C4D0', gem: '#2F81F7', tear: '#8FD3F4' },
        epic: { silver: '#D8E2EC', gem: '#FF3B6B', tear: '#00E5FF' },
        legendary: { silver: '#EEF5FB', gem: '#D4A24C', tear: '#FFF6E5' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const tearHex = resolveHex(accentColor, pal.tear);

    const L = strictLayout({
        S,
        baseH: 0.04 * S,
        stemH: 0.12 * S,
        bowlH: 0.18 * S,
        totalH: 0.34 * S,
        rBase: 0.10 * S,
        rStem: 0.024 * S,
        rBowl: 0.11 * S
    });

    // Materials
    const matSilver = makeMat('mat_chalice_silver', 'metal_hardware', {
        color: pal.silver,
        roughness: 0.22,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matLiquid = makeMat('mat_chalice_liquid', 'emissive_core', {
        color: tearHex,
        roughness: 0.10,
        metalness: 0.30,
        emissive: tearHex,
        emissiveIntensity: nightMode ? 1.80 : 0.45,
        dayEmissive: tearHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: tearHex,
        nightEmissiveIntensity: 1.80,
        nightUseAccent: true
    });
    const matGem = makeMat('mat_chalice_gem', 'glass_clear', {
        color: pal.gem,
        roughness: 0.08,
        metalness: 0.45,
        emissive: pal.gem,
        emissiveIntensity: nightMode ? 1.20 : 0.10
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const t = rHex(applied.accentColor, p.tear);
        if (matByName.mat_chalice_silver) matByName.mat_chalice_silver.color.set(p.silver);
        if (matByName.mat_chalice_gem) {
            matByName.mat_chalice_gem.color.set(p.gem);
            matByName.mat_chalice_gem.emissive.set(p.gem);
        }
        if (matByName.mat_chalice_liquid) {
            matByName.mat_chalice_liquid.color.set(t);
            setDayEmissive(matByName.mat_chalice_liquid, t, 0.45);
            setNightEmissive(matByName.mat_chalice_liquid, t, 1.80);
        }
    });

    // 1. Chalice Silver Structure
    // Outer base, stem, stem collar, bowl structure and thick decorative lip
    const chaliceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase * 0.90, L.baseH * 0.40],
        [L.rBase * 0.45, L.baseH],
        [L.rStem, L.baseH + L.stemH * 0.30],
        [L.rStem * 1.35, L.baseH + L.stemH * 0.50], // Stem knot ornament
        [L.rStem, L.baseH + L.stemH * 0.70],
        [L.rStem * 1.20, L.baseH + L.stemH],
        [L.rBowl * 0.75, L.baseH + L.stemH + L.bowlH * 0.35],
        [L.rBowl, L.totalH - 0.02 * S],
        [L.rBowl * 1.04, L.totalH],
        [L.rBowl * 0.94, L.totalH],
        [L.rBowl * 0.92, L.totalH - 0.015 * S],
        [L.rBowl * 0.60, L.baseH + L.stemH + L.bowlH * 0.35],
        [0, L.baseH + L.stemH + 0.03 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('chalice_body', chaliceGeo, matSilver)));
    chaliceGeo.dispose();

    // 2. Liquid Core (The Sacred Tear)
    const liqMinY = L.baseH + L.stemH + 0.04 * S;
    const liqMaxY = L.totalH - 0.012 * S;
    const liqTopY = liqMinY + (liqMaxY - liqMinY) * fillRatio;
    
    // Evaluate inner bowl radius based on height to prevent clipping
    const evalInnerBowlR = (y) => {
        const t = (y - (L.baseH + L.stemH)) / L.bowlH;
        return L.rBowl * 0.90 * Math.sin(t * Math.PI * 0.5);
    };

    const liquidGeo = makeLatheProfile([
        [0, liqMinY],
        [evalInnerBowlR(liqMinY + (liqTopY - liqMinY) * 0.3) * 0.95, liqMinY + (liqTopY - liqMinY) * 0.3],
        [evalInnerBowlR(liqTopY) * 0.96, liqTopY],
        [0, liqTopY]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('chalice_tear_liquid', liquidGeo, matLiquid, false)));
    liquidGeo.dispose();

    // 3. Ornaments: Gems embedded on the bowl equator
    if (hasGemOrnaments) {
        const gemGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
        const gemR = L.rBowl * 0.88;
        const gemY = L.baseH + L.stemH + L.bowlH * 0.65;
        
        for (let i = 0; i < 6; i++) {
            const angle = (i * Math.PI) / 3;
            const gemMesh = makeMesh(`chalice_gem_${i + 1}`, gemGeo, matGem);
            gemMesh.position.set(Math.cos(angle) * gemR, gemY, Math.sin(angle) * gemR);
            animGroup.add(gemMesh);
        }
        gemGeo.dispose();
    }

    // 4. VFX Star Sparkles floating above the sacred chalice
    const sparkleGeo = new THREE.SphereGeometry(0.008 * S, 6, 6);
    for (const [si, sx, sy, sz, scaleVal] of [
        [1, 0.035, 1.05, 0.025, 1.0],
        [2, -0.042, 1.12, -0.015, 0.80],
        [3, 0.012, 1.18, -0.035, 0.70],
        [4, -0.022, 1.02, 0.040, 0.90]
    ]) {
        const star = makeMesh(`chalice_sacred_sparkle_${si}`, sparkleGeo, matLiquid, false);
        star.position.set(sx * S, L.totalH + (sy - 1.0) * S, sz * S);
        star.scale.setScalar(scaleVal);
        animGroup.add(star);
    }
    sparkleGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chalice_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}