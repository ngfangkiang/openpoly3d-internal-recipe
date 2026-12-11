// Asset: pile_of_metal_washers | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'pile_of_metal_washers',
    name: 'Pile of Metal Washers',
    pack: 'crafting_resource',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_ingredient'],
    sceneTags: ['metal', 'hardware', 'washer', 'crafting', 'industrial', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        rustIntensity: { type: 'number', group: 'style', default: 0.40, min: 0.0, max: 1.0, step: 0.10 },
        washerCount: { type: 'number', group: 'structure', default: 9, min: 5, max: 14, step: 1 },
        pileHeight: { type: 'number', group: 'proportion', default: 0.12, min: 0.08, max: 0.18, step: 0.02 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Scattered Washers Pile', values: { rarity: 'common', rustIntensity: 0.40, washerCount: 9, pileHeight: 0.12, scale: 1.0 } },
        compact_min: { label: 'Small Washer Trio', values: { rarity: 'common', rustIntensity: 0.10, washerCount: 5, pileHeight: 0.08, scale: 0.80 } },
        grand_max: { label: 'Heavy Hardware Hoard', values: { rarity: 'epic', rustIntensity: 0.70, washerCount: 14, pileHeight: 0.18, scale: 1.20 } },
        night_or_state: { label: 'Luminous Brass Rings', values: { rarity: 'epic', rustIntensity: 0.20, washerCount: 10, pileHeight: 0.13, scale: 1.0 } },
        alt_silhouette: { label: 'Rusty Stacked Trove', values: { rarity: 'rare', rustIntensity: 0.90, washerCount: 12, pileHeight: 0.15, scale: 1.0 } }
    },
    relatedAssets: ['scrap_metal_pile', 'heavy_machinery_gear', 'rusty_industrial_valve', 'worn_iron_anvil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const rustIntensity = clamp(options.rustIntensity, 0.0, 1.0, 0.40);
    const washerCount = clamp(options.washerCount, 5, 14, 9);
    const pileHeight = clamp(options.pileHeight, 0.08, 0.18, 0.12);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, rustIntensity, washerCount, pileHeight, scale: S });

    // 5-Tier PBR Roughness Spread to prevent monotone plastic look
    const PALETTES = {
        common: { metal: '#7B828E', rust: '#9C533A', accent: '#3A414A' }, // Industrial Steel
        rare: { metal: '#C0D0E0', rust: '#B36446', accent: '#D4A24C' },   // Galvanized & Brass Accents
        epic: { metal: '#EAC875', rust: '#603525', accent: '#A371F7' }    // Golden Veteran Washers
    };
    const pal = PALETTES[rarity] || PALETTES.common;

    const L = strictLayout({
        S,
        rOuter: 0.085 * S,
        rInner: 0.038 * S,
        thick: 0.016 * S,
        pileH: pileHeight * S
    });

    // Materials conforming to strict 60-30-10 palette rules
    const matMetal = makeMat('mat_washer_steel', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.88,
        microTexture: true,
        microKind: 'metal',
        aoMode: 'warm',
        aoAxis: 'radial_y'
    });

    const matRust = makeMat('mat_washer_rust', 'stone_mineral', {
        color: pal.rust,
        roughness: 0.86,
        metalness: 0.02,
        microTexture: true,
        microKind: 'bark' // rough organic micro-surface
    });

    const matAccent = makeMat('mat_washer_brass', 'metal_hardware', {
        color: pal.accent,
        roughness: 0.22,
        metalness: 0.55,
        hdrMetalness: 0.92
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        if (matByName.mat_washer_steel) matByName.mat_washer_steel.color.set(p.metal);
        if (matByName.mat_washer_rust) matByName.mat_washer_rust.color.set(p.rust);
        if (matByName.mat_washer_brass) matByName.mat_washer_brass.color.set(p.accent);
    });

    // Helper to generate a single flat annular washer geometry
    const createWasherGeo = (rO, rI, t) => {
        // High-level beveled lathe profile for Pop Mart 1.5x chunky round bevel style
        return bakeConvexEdgeHighlight(makeLatheProfile([
            [rI, 0],
            [rO - t * 0.25, 0],
            [rO, t * 0.25],
            [rO, t * 0.75],
            [rO - t * 0.25, t],
            [rI, t],
            [rI, 0]
        ], 16));
    };

    // Helper to generate a lock-washer with split tooth patterns (asymmetric visual focus)
    const createLockWasherGeo = (rO, rI, t) => {
        return bakeConvexEdgeHighlight(makeLatheProfile([
            [rI, 0],
            [rO * 0.82, 0],
            [rO, t * 0.40],
            [rO, t * 0.60],
            [rO * 0.82, t],
            [rI, t],
            [rI, 0]
        ], 12));
    };

    const wGeoFlat = createWasherGeo(L.rOuter, L.rInner, L.thick);
    const wGeoLock = createLockWasherGeo(L.rOuter * 0.92, L.rInner, L.thick * 1.15);

    // Procedural pile packing with deterministic pseudorandom placement
    // Ensures zero-floating, overlapping tiers step properly without Z-fighting
    let seed = 42;
    const lcgRand = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
    };

    const pileCenter = new THREE.Group();
    pileCenter.name = 'washer_pile_group';
    animGroup.add(pileCenter);

    for (let i = 0; i < washerCount; i++) {
        const isLock = i % 3 === 2;
        const geo = isLock ? wGeoLock : wGeoFlat;
        
        // Distribute washers over layers
        const layer = Math.floor(i / 3.5); // 0 (base), 1 (mid), 2 (top)
        const totalLayers = Math.ceil(washerCount / 3.5);
        
        // Base planar placement
        const angle = (i * 1.8 + lcgRand() * 0.4) * Math.PI;
        const radialShift = (0.015 + lcgRand() * 0.04) * S * (1.2 - layer * 0.3);
        
        const x = Math.cos(angle) * radialShift;
        const z = Math.sin(angle) * radialShift;
        
        // Micro-tilt rules to achieve aesthetic dwarf_veteran look
        const tiltX = (lcgRand() * 8 - 4) * (Math.PI / 180);
        const tiltZ = (lcgRand() * 8 - 4) * (Math.PI / 180);
        const rotY = lcgRand() * Math.PI * 2;
        
        // Step overlapping opaque tiers by >= 0.008 * S to prevent coplanar artifacts
        const baseHeight = layer * L.thick * 0.92;
        const microAdjustment = (lcgRand() * 0.004) * S;
        const y = Math.max(0, baseHeight + microAdjustment);

        // Assign materials based on rustIntensity and rarity
        let mat = matMetal;
        if (lcgRand() < rustIntensity) {
            mat = matRust;
        } else if (lcgRand() < 0.25) {
            mat = matAccent;
        }

        const name = `washer_${isLock ? 'lock_' : 'flat_'}${i + 1}`;
        const mesh = makeMesh(name, geo, mat);
        
        mesh.position.set(x, y, z);
        mesh.rotation.set(tiltX, rotY, tiltZ);
        
        pileCenter.add(markNamedPart(mesh));
    }

    // Free resources for geometries cloned into system meshes
    wGeoFlat.dispose();
    wGeoLock.dispose();

    // Central core pin / bolt axis on which a few washers are nested (structural focus)
    const pinH = L.pileH * 1.12;
    const pinR = L.rInner * 0.86;
    const pinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [pinR, 0],
        [pinR, pinH * 0.88],
        [pinR * 1.35, pinH * 0.88],
        [pinR * 1.35, pinH],
        [0, pinH]
    ], 10));

    const pinMesh = makeMesh('pile_central_pin', pinGeo, matAccent);
    pinMesh.position.set(0, 0, 0);
    pileCenter.add(pinMesh);
    pinGeo.dispose();

    // Sockets and Standard Loot Physics Colliders
    addSocket('pickup_center', animGroup, [0, L.pileH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_washers_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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