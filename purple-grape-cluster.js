// Asset: purple_grape_cluster | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'purple_grape_cluster',
    name: 'Purple Grape Cluster',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['grape', 'fruit', 'food', 'loot', 'pickup', 'organic', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        grapeColor: { type: 'color', group: 'style', default: '' },
        grapeCount: { type: 'number', group: 'structure', default: 24, min: 14, max: 32, step: 2 },
        hasDewdrops: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Concord Grapes', values: { rarity: 'rare', grapeColor: '', grapeCount: 24, hasDewdrops: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Bunch', values: { rarity: 'common', grapeColor: '', grapeCount: 14, hasDewdrops: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Bountiful Harvest', values: { rarity: 'epic', grapeColor: '', grapeCount: 30, hasDewdrops: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glowberry Cluster', values: { rarity: 'epic', grapeColor: '#C13BFF', grapeCount: 26, hasDewdrops: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Royal Crimson Bunch', values: { rarity: 'epic', grapeColor: '#D11B5B', grapeCount: 20, hasDewdrops: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['red_apple_pickup', 'wooden_dining_table', 'vinyl_chibi_merchant', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const grapeColor = typeof options.grapeColor === 'string' ? options.grapeColor.trim() : '';
    const grapeCount = clamp(options.grapeCount, 14, 32, 24);
    const hasDewdrops = options.hasDewdrops !== undefined ? Boolean(options.hasDewdrops) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, grapeColor, grapeCount, hasDewdrops, nightMode, scale: S });

    const PALETTES = {
        common: { grape: '#5E2A84', stem: '#7A5A3B', leaf: '#4E8C34' },
        rare: { grape: '#4A1D6E', stem: '#68452D', leaf: '#3F7B28' },
        epic: { grape: '#360F56', stem: '#53341E', leaf: '#2E691C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const grapeHex = resolveHex(grapeColor, pal.grape);

    const L = strictLayout({ S, width: 0.22 * S, height: 0.32 * S, rStem: 0.009 * S });

    // PBR Roughness values matching Vinyl-Chibi standards: Glossy grapes vs Matte stems and satin leaves
    const matGrape = makeMat('mat_grape_body', 'organic_skin', {
        color: grapeHex, roughness: 0.22, metalness: 0.08,
        emissive: grapeHex, emissiveIntensity: nightMode ? 0.90 : 0.05,
        dayEmissive: grapeHex, dayEmissiveIntensity: 0.05, nightEmissive: grapeHex, nightEmissiveIntensity: 0.90, nightUseAccent: true
    });
    const matStem = makeMat('mat_grape_stem', 'wood_natural', { color: pal.stem, roughness: 0.82, metalness: 0.0, microKind: 'bark' });
    const matLeaf = makeMat('mat_grape_leaf', 'organic_skin', { color: pal.leaf, roughness: 0.54, metalness: 0.02, aoMode: 'cool' });
    const matDewdrop = makeMat('mat_grape_dewdrop', 'glass_clear', { color: '#E8F8FF', roughness: 0.06, metalness: 0.12, transparent: true, opacity: 0.80 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.grapeColor, p.grape);
        if (matByName.mat_grape_stem) matByName.mat_grape_stem.color.set(p.stem);
        if (matByName.mat_grape_leaf) matByName.mat_grape_leaf.color.set(p.leaf);
        if (matByName.mat_grape_body) {
            matByName.mat_grape_body.color.set(g);
            setDayEmissive(matByName.mat_grape_body, g, 0.05);
            setNightEmissive(matByName.mat_grape_body, g, 0.90);
        }
    });

    // 1. Central woody stem structure
    const stemPoints = [
        [0, L.height * 0.45, 0],
        [-0.01 * S, L.height * 0.70, 0.015 * S],
        [-0.03 * S, L.height * 0.94, 0.04 * S],
        [-0.04 * S, L.height * 1.04, 0.04 * S]
    ];
    const stemGeo = makeTaperedTube(stemPoints, [L.rStem, L.rStem * 0.9, L.rStem * 0.7, L.rStem * 0.5], 10, 6);
    animGroup.add(markNamedPart(makeMesh('grape_main_stem', stemGeo, matStem)));
    stemGeo.dispose();

    // 2. Stylized broad leaves near the stem joint (asymmetrical Pop Mart flavor)
    const buildLeaf = (name, angle, scale, tiltY) => {
        const leafW = 0.088 * S * scale;
        const leafL = 0.11 * S * scale;
        const leafT = 0.005 * S;
        const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(leafW, leafT, leafL, 0.002 * S, 1, 2.3));
        const leaf = makeMesh(name, leafGeo, matLeaf);
        
        // Pivot point at the base of the leaf near the main stem junction
        leaf.position.set(-0.025 * S, L.height * 0.90, 0.025 * S);
        leaf.rotation.set(0.18, angle, tiltY);
        leaf.translateZ(leafL * 0.48);
        animGroup.add(leaf);
        leafGeo.dispose();
    };
    buildLeaf('grape_leaf_left', -1.2, 1.0, -0.25);
    buildLeaf('grape_leaf_right', 1.0, 0.85, 0.3);

    // 3. Cluster of grape spheres
    // Generates a stable, tapering organic bunch distribution using spherical layout boundaries
    const grapeGeo = new THREE.SphereGeometry(0.025 * S, 14, 10);
    const dewGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);

    for (let i = 0; i < grapeCount; i++) {
        // Distribute grapes along vertical columns with randomized jitter offsets for natural volume stacking
        const verticalFrac = i / (grapeCount - 1); // 0 (bottom) to 1 (top)
        const localY = L.height * (0.15 + verticalFrac * 0.68);
        
        // Horizontal radius of cluster envelope (tapers from top/mid to point at bottom)
        const envRadius = L.width * 0.45 * Math.sin(verticalFrac * Math.PI * 0.82 + 0.15);
        
        // Distribute within the boundary circle
        const angle = i * 2.39996 + (verticalFrac * 1.5); // Golden angle step
        const radialOffset = envRadius * (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(i * 1.7)));
        
        const localX = Math.cos(angle) * radialOffset;
        const localZ = Math.sin(angle) * radialOffset;

        const grapeMesh = makeMesh(`grape_berry_${i + 1}`, grapeGeo, matGrape, true);
        grapeMesh.position.set(localX, localY, localZ);
        // Stylized slight organic scale variation
        const varScale = 0.92 + 0.16 * Math.sin(i * 3.14);
        grapeMesh.scale.setScalar(varScale);
        animGroup.add(grapeMesh);

        // Subtly attach dewdrops to outer grapes for premium visual fidelity
        if (hasDewdrops && i % 5 === 0 && verticalFrac > 0.3) {
            const dew = makeMesh(`grape_dew_${i + 1}`, dewGeo, matDewdrop, false);
            // Place dewdrop on the outer facing hemisphere
            const nx = Math.cos(angle);
            const nz = Math.sin(angle);
            dew.position.set(localX + nx * 0.023 * S * varScale, localY + 0.008 * S, localZ + nz * 0.023 * S * varScale);
            animGroup.add(dew);
        }
    }
    grapeGeo.dispose();
    dewGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.height * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_grape_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}