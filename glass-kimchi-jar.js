// Asset: glass_kimchi_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A stylized, high-quality glass jar filled with traditional layered kimchi, complete with a vacuum-sealed metallic clamp lid and a traditional rope wrap.

export const meta = {
    id: 'glass_kimchi_jar',
    name: 'Glass Kimchi Jar',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['kimchi', 'jar', 'loot', 'food', 'culinary', 'korean', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        fillRatio: { type: 'number', group: 'proportion', default: 0.82, min: 0.50, max: 0.95, step: 0.05 },
        bodyHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 },
        hasRopeTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Grandma Kimchi Jar', values: { rarity: 'rare', fillRatio: 0.82, bodyHeight: 1.0, hasRopeTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Side Pickles', values: { rarity: 'common', fillRatio: 0.60, bodyHeight: 0.8, hasRopeTag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Spiced Master Crock', values: { rarity: 'epic', fillRatio: 0.95, bodyHeight: 1.2, hasRopeTag: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bio-Luminescent Ferment', values: { rarity: 'epic', fillRatio: 0.85, bodyHeight: 1.0, hasRopeTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Sealed Flask', values: { rarity: 'common', fillRatio: 0.75, bodyHeight: 0.95, hasRopeTag: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_ceramic_bowl', 'golden_elixir_flask', 'wooden_dining_table', 'rice_bowl_chopsticks'],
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
    const fillRatio = clamp(options.fillRatio, 0.50, 0.95, 0.82);
    const bodyHeightMul = clamp(options.bodyHeight, 0.8, 1.2, 1.0);
    const hasRopeTag = options.hasRopeTag !== undefined ? Boolean(options.hasRopeTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ rarity, fillRatio, bodyHeight: bodyHeightMul, hasRopeTag, nightMode, scale: S });

    const PALETTES = {
        common: { glass: '#DDF5FF', lid: '#8C96A0', rope: '#A58B6F', sauce: '#D3482C' },
        rare: { glass: '#D0EFFF', lid: '#D4A24C', rope: '#8B6A47', sauce: '#C92B1B' },
        epic: { glass: '#E5FFEA', lid: '#A371F7', rope: '#6E553F', sauce: '#E0232A' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;

    const L = strictLayout({
        S,
        rJar: 0.12 * S,
        rLip: 0.082 * S,
        baseH: 0.02 * S,
        jarH: 0.25 * S * bodyHeightMul,
        lipH: 0.04 * S,
        capH: 0.025 * S
    });

    // 5-Tier PBR Roughness Ladder
    const matGlass = makeMat('mat_kimchi_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.08,
        metalness: 0.15,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matSauce = makeMat('mat_kimchi_sauce', 'emissive_core', {
        color: pal.sauce,
        roughness: 0.22,
        metalness: 0.04,
        emissive: pal.sauce,
        emissiveIntensity: nightMode ? 1.15 : 0.18,
        dayEmissive: pal.sauce,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.sauce,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    const matVeg = makeMat('mat_kimchi_veg', 'organic_skin', {
        color: '#D4933B', // Fermented cabbage outer hue
        roughness: 0.58,
        metalness: 0.0
    });

    const matLid = makeMat('mat_kimchi_lid', 'metal_hardware', {
        color: pal.lid,
        roughness: 0.28,
        metalness: 0.55,
        hdrMetalness: 0.88
    });

    const matRope = makeMat('mat_kimchi_rope', 'wood_natural', {
        color: pal.rope,
        roughness: 0.85,
        metalness: 0.0,
        microKind: 'cork'
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        if (matByName.mat_kimchi_glass) matByName.mat_kimchi_glass.color.set(p.glass);
        if (matByName.mat_kimchi_lid) matByName.mat_kimchi_lid.color.set(p.lid);
        if (matByName.mat_kimchi_rope) matByName.mat_kimchi_rope.color.set(p.rope);
        if (matByName.mat_kimchi_sauce) {
            matByName.mat_kimchi_sauce.color.set(p.sauce);
            setDayEmissive(matByName.mat_kimchi_sauce, p.sauce, 0.18);
            setNightEmissive(matByName.mat_kimchi_sauce, p.sauce, 1.15);
        }
    });

    // 1. Build Outer Glass Jar (Watertight Lathe)
    const glassGeo = makeLatheProfile([
        [0, 0],
        [L.rJar * 0.72, 0],
        [L.rJar, L.baseH],
        [L.rJar * 1.05, L.jarH * 0.45],
        [L.rJar, L.jarH - 0.03 * S],
        [L.rLip, L.jarH],
        [L.rLip, L.jarH + L.lipH * 0.80],
        [L.rLip * 1.08, L.jarH + L.lipH],
        [L.rLip * 0.82, L.jarH + L.lipH],
        [L.rLip * 0.82, L.jarH],
        [0, L.jarH]
    ], 18);
    animGroup.add(markNamedPart(makeMesh('jar_outer_glass', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // 2. Build Internal Kimchi Sauce Core
    const liqTopY = L.baseH + (L.jarH - L.baseH - 0.02 * S) * fillRatio;
    const coreGeo = makeLatheProfile([
        [0, L.baseH * 0.80],
        [L.rJar * 0.65, L.baseH * 0.80],
        [L.rJar * 0.95, L.baseH * 1.62],
        [L.rJar * 0.98, L.jarH * 0.45],
        [L.rJar * 0.94, liqTopY * 0.95],
        [L.rLip * 0.90, liqTopY],
        [0, liqTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('jar_sauce_core', coreGeo, matSauce, false)));
    coreGeo.dispose();

    // 3. Layered Chibi Kimchi Cabbage Wedges/Chunks (Inside sauce)
    const chunkGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
    const chunkPositions = [
        [0.05, 0.06, 0.03, 1.2, 0.4],
        [-0.06, 0.08, -0.04, 1.0, 0.15],
        [0.03, 0.12, -0.05, 1.1, -0.3],
        [-0.04, 0.15, 0.05, 0.9, 0.55],
        [0.02, 0.18, 0.03, 1.15, -0.1],
        [-0.03, 0.04, 0.05, 1.0, 0.2]
    ];
    chunkPositions.forEach(([cx, cy, cz, cScale, cRot], idx) => {
        // Enforce boundary clearance inside jar
        const chunk = makeMesh(`jar_kimchi_chunk_${idx + 1}`, chunkGeo, matVeg);
        chunk.position.set(cx * S, cy * S * bodyHeightMul, cz * S);
        chunk.rotation.set(cRot * 0.5, cRot, cRot * -0.3);
        chunk.scale.set(cScale, cScale * 1.3, cScale * 0.85); // Organic flattened shape
        animGroup.add(chunk);
    });
    chunkGeo.dispose();

    // 4. Ceramic / Metallic Vacuum Lid Seal
    const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.jarH + L.lipH - 0.005 * S],
        [L.rLip * 1.14, L.jarH + L.lipH - 0.005 * S],
        [L.rLip * 1.16, L.jarH + L.lipH + L.capH * 0.65],
        [L.rLip * 0.92, L.jarH + L.lipH + L.capH],
        [0, L.jarH + L.lipH + L.capH]
    ], 16));
    animGroup.add(makeMesh('jar_seal_lid', lidGeo, matLid));
    lidGeo.dispose();

    // 5. Metal Wire Clamp Locking Mechanism (Hinge Mechanism)
    const clampY = L.jarH + L.lipH * 0.40;
    const clampRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLip * 0.98, clampY - 0.006 * S],
        [L.rLip * 1.18, clampY - 0.003 * S],
        [L.rLip * 1.18, clampY + 0.006 * S],
        [L.rLip * 0.98, clampY + 0.006 * S]
    ], 14));
    animGroup.add(makeMesh('jar_metal_clamp_ring', clampRingGeo, matLid));
    clampRingGeo.dispose();

    // Side clamp bracket lever
    const leverPts = [
        [L.rLip * 1.16, clampY, 0],
        [L.rLip * 1.24, clampY - 0.02 * S, 0.01 * S],
        [L.rLip * 1.18, clampY - 0.04 * S, 0],
        [L.rLip * 1.02, clampY - 0.05 * S, -0.01 * S]
    ];
    const leverGeo = makeTaperedTube(leverPts, 0.005 * S, 6, 4, { profile: 'round' });
    animGroup.add(makeMesh('jar_clamp_lever', leverGeo, matLid));
    leverGeo.dispose();

    // 6. Traditional Rope/Twine Binding around the neck
    if (hasRopeTag) {
        const ropeY = L.jarH + L.lipH * 0.15;
        const ropeRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rLip * 0.96, ropeY - 0.008 * S],
            [L.rLip * 1.08, ropeY - 0.004 * S],
            [L.rLip * 1.08, ropeY + 0.008 * S],
            [L.rLip * 0.96, ropeY + 0.008 * S]
        ], 14));
        animGroup.add(makeMesh('jar_rope_wrap', ropeRingGeo, matRope));
        ropeRingGeo.dispose();

        // Traditional Hanging Label Tag
        const tagMesh = makeMesh('jar_wooden_tag', makeRoundedBox(0.045 * S, 0.065 * S, 0.008 * S, 0.003 * S, 1, 2), matRope);
        // Position securely hanging off the neck
        const tagAngle = Math.PI * 0.35; // Positioned dynamically
        tagMesh.position.set(
            Math.cos(tagAngle) * (L.rLip + 0.018 * S),
            ropeY - 0.035 * S,
            Math.sin(tagAngle) * (L.rLip + 0.018 * S)
        );
        tagMesh.rotation.set(0.18, -tagAngle + Math.PI * 0.5, 0.32); // Beautifully natural tilt
        animGroup.add(tagMesh);
    }

    addSocket('pickup_center', animGroup, [0, L.jarH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_jar_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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