// Asset: spun_pewter_plate | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'spun_pewter_plate',
    name: 'Spun Pewter Plate',
    pack: 'medieval_kingdom',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.20, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tableware_container'],
    sceneTags: ['plate', 'pewter', 'tableware', 'loot', 'pickup', 'medieval', 'prop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 40, elevationDeg: 34, fillRatio: 0.74 },
    parameters: {
        garnishMode: { type: 'select', group: 'structure', default: 'red_grapes', options: ['empty', 'red_grapes', 'green_olives'] },
        oxidation: { type: 'number', group: 'style', default: 0.32, min: 0.12, max: 0.68, step: 0.08 },
        rimDiameter: { type: 'number', group: 'proportion', default: 0.28, min: 0.20, max: 0.36, step: 0.02 },
        plateDepth: { type: 'number', group: 'proportion', default: 0.032, min: 0.016, max: 0.048, step: 0.004 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tavern Feast Platter', values: { garnishMode: 'red_grapes', oxidation: 0.32, rimDiameter: 0.28, plateDepth: 0.032, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Pewter Saucer', values: { garnishMode: 'empty', oxidation: 0.16, rimDiameter: 0.20, plateDepth: 0.016, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Royal Basin', values: { garnishMode: 'red_grapes', oxidation: 0.44, rimDiameter: 0.36, plateDepth: 0.048, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Ghostly Moonlit Plate', values: { garnishMode: 'green_olives', oxidation: 0.52, rimDiameter: 0.28, plateDepth: 0.032, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oxidized Feast Bowl', values: { garnishMode: 'empty', oxidation: 0.60, rimDiameter: 0.26, plateDepth: 0.044, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'medieval_tankard', 'wooden_feast_table'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const garnishMode = pick(options.garnishMode, ['empty', 'red_grapes', 'green_olives'], 'red_grapes');
    const oxidation = clamp(options.oxidation, 0.12, 0.68, 0.32);
    const rimDiameter = clamp(options.rimDiameter, 0.20, 0.36, 0.28);
    const plateDepth = clamp(options.plateDepth, 0.016, 0.048, 0.032);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ garnishMode, oxidation, rimDiameter, plateDepth, nightMode, scale: S });

    const L = strictLayout({
        S,
        rOuter: (rimDiameter * 0.5) * S,
        rRimInner: (rimDiameter * 0.36) * S,
        rWell: (rimDiameter * 0.28) * S,
        depth: plateDepth * S,
        bottomThick: 0.005 * S,
        wallThick: 0.006 * S
    });

    const matPewter = makeMat('mat_pewter_plate', 'metal_hardware', {
        color: '#8D949C',
        roughness: oxidation,
        metalness: 0.58,
        hdrMetalness: 0.82,
        microTexture: true,
        microKind: 'metal'
    });

    const matStem = makeMat('mat_garnish_stem', 'wood_natural', {
        color: '#5C4A3A',
        roughness: 0.82,
        metalness: 0.0
    });

    const matGarnish = makeMat('mat_garnish_fruit', 'organic_skin', {
        color: garnishMode === 'red_grapes' ? '#701C2B' : '#6A8042',
        roughness: 0.18,
        metalness: 0.05,
        dayEmissive: garnishMode === 'red_grapes' ? '#2B040B' : '#111A07',
        dayEmissiveIntensity: 0.10,
        nightEmissive: nightMode ? (garnishMode === 'red_grapes' ? '#FF2244' : '#AAFFAA') : '#000000',
        nightEmissiveIntensity: nightMode ? 0.72 : 0.0
    });

    registerStyleUpdater((applied, { matByName, setNightEmissive, setBasePbr }) => {
        if (matByName.mat_pewter_plate) {
            setBasePbr(matByName.mat_pewter_plate, { roughness: applied.oxidation });
        }
        if (matByName.mat_garnish_fruit) {
            const fruitColor = applied.garnishMode === 'red_grapes' ? '#701C2B' : '#6A8042';
            const glowColor = applied.garnishMode === 'red_grapes' ? '#FF2244' : '#AAFFAA';
            matByName.mat_garnish_fruit.color.set(fruitColor);
            setNightEmissive(matByName.mat_garnish_fruit, applied.nightMode ? glowColor : '#000000', applied.nightMode ? 0.72 : 0.0);
        }
    });

    const platePoints = [
        [0, 0],
        [L.rWell, 0],
        [L.rRimInner, L.depth * 0.76],
        [L.rOuter - 0.008 * S, L.depth],
        [L.rOuter, L.depth + 0.004 * S],
        [L.rOuter - 0.004 * S, L.depth + 0.006 * S],
        [L.rOuter - 0.012 * S, L.depth - 0.002 * S],
        [L.rRimInner - 0.004 * S, L.depth * 0.76 - L.bottomThick],
        [L.rWell - 0.004 * S, L.bottomThick * 0.35],
        [0, L.bottomThick]
    ];

    const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile(platePoints, 24));
    const plateMesh = makeMesh('pewter_plate_base', plateGeo, matPewter);
    animGroup.add(markNamedPart(plateMesh));
    plateGeo.dispose();

    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRimInner, L.depth * 0.76],
        [L.rRimInner + 0.004 * S, L.depth * 0.76 + 0.002 * S],
        [L.rRimInner + 0.004 * S, L.depth * 0.76 - 0.002 * S],
        [L.rRimInner, L.depth * 0.76 - 0.004 * S]
    ], 24));
    animGroup.add(makeMesh('pewter_plate_rim_ring', ringGeo, matPewter));
    ringGeo.dispose();

    if (garnishMode !== 'empty') {
        const stemPts = [
            [-0.04 * S, L.bottomThick + 0.015 * S, -0.01 * S],
            [-0.01 * S, L.bottomThick + 0.022 * S, 0.02 * S],
            [0.02 * S, L.bottomThick + 0.018 * S, 0.01 * S],
            [0.05 * S, L.bottomThick + 0.008 * S, -0.01 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.005 * S, 0.004 * S, 0.003 * S, 0.002 * S], 10, 6, { profile: 'round' });
        animGroup.add(makeMesh('garnish_stem_base', stemGeo, matStem));
        stemGeo.dispose();

        const fruitGeo = new THREE.SphereGeometry(0.015 * S, 12, 10);
        
        const spots = garnishMode === 'red_grapes' ? [
            [-0.035, 0.018, -0.015, 1.0],
            [-0.022, 0.022, 0.005, 1.1],
            [-0.012, 0.015, -0.012, 0.95],
            [-0.015, 0.024, 0.024, 1.05],
            [0.008, 0.020, 0.018, 1.0],
            [0.012, 0.014, -0.010, 0.9],
            [0.028, 0.016, 0.015, 1.05],
            [0.035, 0.012, -0.008, 0.85],
            [-0.028, 0.030, -0.002, 0.8],
            [0.002, 0.028, 0.004, 0.85]
        ] : [
            [-0.030, 0.014, 0.010, 1.0],
            [-0.010, 0.015, -0.015, 1.15],
            [0.015, 0.014, 0.015, 1.0],
            [0.032, 0.012, -0.005, 1.1],
            [-0.002, 0.022, 0.008, 0.9]
        ];

        spots.forEach(([bx, by, bz, bs], idx) => {
            const fruit = makeMesh(`garnish_fruit_node_${idx + 1}`, fruitGeo, matGarnish);
            fruit.position.set(bx * S, L.bottomThick + by * S, bz * S);
            fruit.scale.setScalar(bs);
            animGroup.add(fruit);
        });
        fruitGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.depth * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_plate_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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