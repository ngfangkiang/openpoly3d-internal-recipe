// Asset: sour_gummy_worms | Pack: candy_fairytale | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'sour_gummy_worms',
    name: 'Sour Gummy Worms',
    pack: 'candy_fairytale',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion'],
    sceneTags: ['candy', 'gummy', 'worm', 'sugar', 'sour', 'snack', 'food_pack', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.73 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'cherry_lime', options: ['cherry_lime', 'orange_blue', 'lemon_grape'] },
        sugarAmount: { type: 'number', group: 'structure', default: 0.85, min: 0.20, max: 1.0, step: 0.15 },
        wormCount: { type: 'number', group: 'structure', default: 3.0, min: 2.0, max: 4.0, step: 1.0 },
        squiggliness: { type: 'number', group: 'proportion', default: 0.75, min: 0.40, max: 1.10, step: 0.10 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cherry Lime Tanglers', values: { flavor: 'cherry_lime', sugarAmount: 0.85, wormCount: 3.0, squiggliness: 0.75, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Duo Mini Worms', values: { flavor: 'orange_blue', sugarAmount: 0.50, wormCount: 2.0, squiggliness: 0.50, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Mega Sour Pile', values: { flavor: 'lemon_grape', sugarAmount: 1.00, wormCount: 4.0, squiggliness: 0.90, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Bioluminescent Neon Crawlers', values: { flavor: 'orange_blue', sugarAmount: 0.80, wormCount: 3.0, squiggliness: 0.75, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Curvy Citrus Crawlers', values: { flavor: 'cherry_lime', sugarAmount: 0.30, wormCount: 3.0, squiggliness: 1.10, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['gummy_bear_statue', 'licorice_rope_bundle', 'marshmallow_cloud', 'cotton_candy_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['cherry_lime', 'orange_blue', 'lemon_grape'], 'cherry_lime');
    const sugarAmount = clamp(options.sugarAmount, 0.20, 1.0, 0.85);
    const wormCount = clamp(options.wormCount, 2.0, 4.0, 3.0);
    const squiggliness = clamp(options.squiggliness, 0.40, 1.10, 0.75);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.30, 1.0);

    setAppliedOptions({ flavor, sugarAmount, wormCount, squiggliness, nightMode, scale: S });

    // Stylized high-contrast, delicious flavor pairings
    const FLAVORS = {
        cherry_lime: { colorA: '#FF1A53', colorB: '#40FF22', sugar: '#EEFFEA' },
        orange_blue: { colorA: '#FF7F00', colorB: '#00E1FF', sugar: '#EBF9FF' },
        lemon_grape: { colorA: '#FFEE00', colorB: '#A020F0', sugar: '#FDFEEF' }
    };
    const activeFlavor = FLAVORS[flavor] || FLAVORS.cherry_lime;

    const L = strictLayout({
        S,
        wormRadius: 0.022 * S,
        plinthW: 0.18 * S,
        plinthH: 0.02 * S
    });

    // PBR Gelatinous & Candy Translucency configurations
    const matGummyA = makeMat('mat_gummy_color_a', 'primary_surface', {
        color: activeFlavor.colorA, roughness: 0.28, metalness: 0.05,
        transparent: true, opacity: 0.76, side: THREE.DoubleSide,
        emissive: activeFlavor.colorA, emissiveIntensity: nightMode ? 1.20 : 0.15,
        dayEmissive: activeFlavor.colorA, dayEmissiveIntensity: 0.15,
        nightEmissive: activeFlavor.colorA, nightEmissiveIntensity: 1.20
    });

    const matGummyB = makeMat('mat_gummy_color_b', 'secondary_trim', {
        color: activeFlavor.colorB, roughness: 0.28, metalness: 0.05,
        transparent: true, opacity: 0.76, side: THREE.DoubleSide,
        emissive: activeFlavor.colorB, emissiveIntensity: nightMode ? 1.20 : 0.15,
        dayEmissive: activeFlavor.colorB, dayEmissiveIntensity: 0.15,
        nightEmissive: activeFlavor.colorB, nightEmissiveIntensity: 1.20
    });

    const matSugar = makeMat('mat_sugar_crystals', 'glass_clear', {
        color: activeFlavor.sugar, roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.65, side: THREE.FrontSide
    });

    const matPlinth = makeMat('mat_marshmallow_plinth', 'organic_skin', {
        color: '#FFF3E3', roughness: 0.88, metalness: 0.02, microKind: 'cork'
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const f = FLAVORS[applied.flavor] || FLAVORS.cherry_lime;
        const lit = applied.nightMode ? 1.20 : 0.15;

        if (matByName.mat_gummy_color_a) {
            matByName.mat_gummy_color_a.color.set(f.colorA);
            setDayEmissive(matByName.mat_gummy_color_a, f.colorA, 0.15);
            setNightEmissive(matByName.mat_gummy_color_a, f.colorA, 1.20);
        }
        if (matByName.mat_gummy_color_b) {
            matByName.mat_gummy_color_b.color.set(f.colorB);
            setDayEmissive(matByName.mat_gummy_color_b, f.colorB, 0.15);
            setNightEmissive(matByName.mat_gummy_color_b, f.colorB, 1.20);
        }
        if (matByName.mat_sugar_crystals) {
            matByName.mat_sugar_crystals.color.set(f.sugar);
        }
    });

    // Create a sweet decorative plinth to contain the worms tidy and zero-floating
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthW, 0.01 * S, 1, 2));
    const plinthMesh = makeMesh('plinth_base', plinthGeo, matPlinth);
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    // Procedurally generated squiggly worms with half-split colored materials
    const generateWormSplines = (index, sqMultiplier) => {
        const points = [];
        const numSegments = 10;
        const length = 0.14 * S;
        const arcStep = length / numSegments;

        // Custom curly paths per worm index for stylized pile layout
        const angleOffset = (index * Math.PI * 2) / 3;
        const radiusOffset = 0.03 * S * (index - 1.5);

        for (let j = 0; j <= numSegments; j++) {
            const t = j / numSegments;
            const x = Math.sin(t * Math.PI * 2.5 * sqMultiplier + angleOffset) * 0.045 * S * sqMultiplier + radiusOffset;
            const y = L.plinthH + L.wormRadius + Math.sin(t * Math.PI * 1.5) * 0.02 * S * sqMultiplier + Math.sin(t * Math.PI) * 0.03 * S;
            const z = -length * 0.5 + j * arcStep + Math.cos(t * Math.PI * 1.8 * sqMultiplier + angleOffset) * 0.035 * S;
            points.push([x, y, z]);
        }
        return points;
    };

    // Sugar crystal sphere builder
    const sugarSphereGeo = new THREE.DodecahedronGeometry(0.0035 * S, 0);

    for (let i = 0; i < wormCount; i++) {
        const wormPoints = generateWormSplines(i, squiggliness);
        const splitIndex = Math.floor(wormPoints.length / 2);

        // Build Front Half of Worm (Color A)
        const halfPointsA = wormPoints.slice(0, splitIndex + 1);
        const halfGeoA = makeTaperedTube(halfPointsA, L.wormRadius, 12, 6, { profile: 'round' });
        const meshHalfA = makeMesh(`gummy_worm_${i + 1}_half_a`, halfGeoA, matGummyA);
        animGroup.add(markNamedPart(meshHalfA));
        halfGeoA.dispose();

        // Build Back Half of Worm (Color B)
        const halfPointsB = wormPoints.slice(splitIndex);
        const halfGeoB = makeTaperedTube(halfPointsB, L.wormRadius, 12, 6, { profile: 'round' });
        const meshHalfB = makeMesh(`gummy_worm_${i + 1}_half_b`, halfGeoB, matGummyB);
        animGroup.add(markNamedPart(meshHalfB));
        halfGeoB.dispose();

        // Populate sour sugar crystal dust over worm surfaces based on sugarAmount parameter
        const density = Math.floor(18 * sugarAmount);
        for (let k = 1; k < wormPoints.length - 1; k++) {
            if (k % 2 === 0) {
                const pt = wormPoints[k];
                for (let s = 0; s < density; s++) {
                    const sugarInst = makeMesh(`sugar_crystal_worm_${i + 1}_node_${k}_part_${s}`, sugarSphereGeo, matSugar);
                    // Scatter slightly around the segment nodes
                    const theta = Math.random() * Math.PI * 2;
                    const spread = L.wormRadius * 1.05;
                    sugarInst.position.set(
                        pt[0] + Math.cos(theta) * spread,
                        pt[1] + Math.sin(theta) * spread * 0.8,
                        pt[2] + (Math.random() - 0.5) * 0.015 * S
                    );
                    animGroup.add(sugarInst);
                }
            }
        }
    }
    sugarSphereGeo.dispose();

    // Sockets and collision shapes
    addSocket('pickup_center', animGroup, [0, L.plinthH + L.wormRadius * 1.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_gummy_pile', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}