// Asset: plate_of_pad_thai | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'plate_of_pad_thai',
    name: 'Plate of Pad Thai',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'pad_thai', 'thai', 'southeast_asia', 'dish', 'plate', 'asian_cuisine', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 42, elevationDeg: 34, fillRatio: 0.74 },
    parameters: {
        servingSize: { type: 'select', group: 'style', default: 'regular', options: ['snack', 'regular', 'feast'] },
        plateStyle: { type: 'select', group: 'style', default: 'celadon_ceramic', options: ['celadon_ceramic', 'banana_leaf', 'royal_gold'] },
        chiliIntensity: { type: 'number', group: 'proportion', default: 0.50, min: 0.0, max: 1.0, step: 0.10 },
        hasChopsticks: { type: 'boolean', group: 'structure', default: true },
        hasLimeSqueeze: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Pad Thai', values: { servingSize: 'regular', plateStyle: 'celadon_ceramic', chiliIntensity: 0.50, hasChopsticks: true, hasLimeSqueeze: true, scale: 1.0 } },
        compact_min: { label: 'Streetside Snack', values: { servingSize: 'snack', plateStyle: 'banana_leaf', chiliIntensity: 0.20, hasChopsticks: false, hasLimeSqueeze: false, scale: 0.85 } },
        grand_max: { label: 'Royal Feast Banquet', values: { servingSize: 'feast', plateStyle: 'royal_gold', chiliIntensity: 0.80, hasChopsticks: true, hasLimeSqueeze: true, scale: 1.20 } },
        night_or_state: { label: 'Midnight Market Dish', values: { servingSize: 'regular', plateStyle: 'celadon_ceramic', chiliIntensity: 0.90, hasChopsticks: true, hasLimeSqueeze: true, scale: 1.0 } },
        alt_silhouette: { label: 'Isaan Chili Heat', values: { servingSize: 'feast', plateStyle: 'banana_leaf', chiliIntensity: 1.00, hasChopsticks: true, hasLimeSqueeze: true, scale: 1.0 } }
    },
    relatedAssets: ['stylized_satay_platter', 'durian_fruit_pickup', 'coconut_water_drink', 'southeast_asia_merchant_stall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const servingSize = pick(options.servingSize, ['snack', 'regular', 'feast'], 'regular');
    const plateStyle = pick(options.plateStyle, ['celadon_ceramic', 'banana_leaf', 'royal_gold'], 'celadon_ceramic');
    const chiliIntensity = clamp(options.chiliIntensity, 0.0, 1.0, 0.50);
    const hasChopsticks = options.hasChopsticks !== undefined ? Boolean(options.hasChopsticks) : true;
    const hasLimeSqueeze = options.hasLimeSqueeze !== undefined ? Boolean(options.hasLimeSqueeze) : true;
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ servingSize, plateStyle, chiliIntensity, hasChopsticks, hasLimeSqueeze, scale: S });

    // 60-30-10 Master Color Palette
    const PLATE_STYLES = {
        celadon_ceramic: { plateColor: '#ACE1AF', edgeColor: '#8BB890', roughness: 0.12, metalness: 0.08 },
        banana_leaf: { plateColor: '#3F8A3A', edgeColor: '#2C6228', roughness: 0.72, metalness: 0.00 },
        royal_gold: { plateColor: '#D4A24C', edgeColor: '#B58532', roughness: 0.28, metalness: 0.54 }
    };
    const currentPlate = PLATE_STYLES[plateStyle] || PLATE_STYLES.celadon_ceramic;

    const noodlesHex = '#E6BD8A';
    const beanSproutsHex = '#EEF5FB';
    const tofuHex = '#C99E64';
    const shrimpHex = '#FF6F59';
    const peanutChiliHex = resolveHex('', chiliIntensity > 0.60 ? '#C93B4B' : '#E2975D');

    // Setup Layout Parameters
    const sizeMult = servingSize === 'feast' ? 1.20 : (servingSize === 'snack' ? 0.80 : 1.0);
    const L = strictLayout({
        S,
        plateRadius: 0.24 * sizeMult * S,
        plateH: 0.038 * S,
        foodH: 0.065 * sizeMult * S,
        shrimpScale: 0.032 * S
    });

    // PBR Materials setup
    const matPlate = makeMat('mat_pad_thai_plate', 'primary_surface', {
        color: currentPlate.plateColor,
        roughness: currentPlate.roughness,
        metalness: currentPlate.metalness,
        microKind: plateStyle === 'banana_leaf' ? 'rubber' : undefined
    });
    const matNoodles = makeMat('mat_pad_thai_noodles', 'organic_skin', { color: noodlesHex, roughness: 0.45, metalness: 0.02 });
    const matSprouts = makeMat('mat_pad_thai_sprouts', 'organic_skin', { color: beanSproutsHex, roughness: 0.38, metalness: 0.01 });
    const matTofu = makeMat('mat_pad_thai_tofu', 'wood_natural', { color: tofuHex, roughness: 0.85, metalness: 0.0 });
    const matShrimp = makeMat('mat_pad_thai_shrimp', 'organic_skin', { color: shrimpHex, roughness: 0.30, metalness: 0.04 });
    const matCondiments = makeMat('mat_pad_thai_condiments', 'cloth_accent', { color: peanutChiliHex, roughness: 0.80, metalness: 0.0 });
    const matChopsticks = makeMat('mat_pad_thai_chopsticks', 'wood_natural', { color: '#8B5A32', roughness: 0.55, metalness: 0.02 });
    const matLime = makeMat('mat_pad_thai_lime', 'organic_skin', { color: '#52962A', roughness: 0.65, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName }) => {
        const pStyle = PLATE_STYLES[applied.plateStyle] || PLATE_STYLES.celadon_ceramic;
        if (matByName.mat_pad_thai_plate) {
            matByName.mat_pad_thai_plate.color.set(pStyle.plateColor);
            matByName.mat_pad_thai_plate.roughness = pStyle.roughness;
            matByName.mat_pad_thai_plate.metalness = pStyle.metalness;
        }
    });

    // --- Plate / Container Assembly ---
    let plateGeo;
    if (plateStyle === 'banana_leaf') {
        // Folded hexagonal leaf platter
        plateGeo = makeLatheProfile([
            [0, 0], [L.plateRadius * 0.4, 0.002 * S], [L.plateRadius * 0.95, 0.008 * S],
            [L.plateRadius, L.plateH], [L.plateRadius * 0.92, L.plateH], [0, 0.004 * S]
        ], 6);
    } else {
        // Elegant rounded organic dish with foot rings
        plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.plateRadius * 0.45, 0.002 * S], [L.plateRadius * 0.5, 0.008 * S],
            [L.plateRadius * 0.92, 0.012 * S], [L.plateRadius, L.plateH],
            [L.plateRadius * 0.98, L.plateH - 0.004 * S], [L.plateRadius * 0.90, 0.022 * S],
            [L.plateRadius * 0.45, 0.010 * S], [0, 0.008 * S]
        ], 24));
    }
    animGroup.add(markNamedPart(makeMesh('pad_thai_plate_base', plateGeo, matPlate)));
    plateGeo.dispose();

    // --- Pad Thai Noodles Pile ---
    // Procedural pile using overlapping offset nodes
    const noodleSphereGeo = new THREE.SphereGeometry(1.0, 16, 12);
    noodleSphereGeo.scale(L.plateRadius * 0.72, L.foodH * 0.85, L.plateRadius * 0.72);
    const mainNoodlePile = makeMesh('pad_thai_noodles_pile', noodleSphereGeo, matNoodles);
    mainNoodlePile.position.set(0, L.plateH * 0.6, 0);
    animGroup.add(markNamedPart(mainNoodlePile));
    noodleSphereGeo.dispose();

    // Sculpted noodle strands (V1.1 Tapered Tubes overlapping the pile)
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + 0.15;
        const pts = [
            [Math.cos(ang) * L.plateRadius * 0.65, L.plateH * 0.8, Math.sin(ang) * L.plateRadius * 0.65],
            [Math.cos(ang + 0.3) * L.plateRadius * 0.4, L.foodH * 0.8, Math.sin(ang + 0.3) * L.plateRadius * 0.4],
            [Math.cos(ang - 0.4) * L.plateRadius * 0.2, L.foodH * 1.1, Math.sin(ang - 0.4) * L.plateRadius * 0.2],
            [Math.cos(ang + 0.2) * L.plateRadius * 0.5, L.plateH * 0.9, Math.sin(ang + 0.2) * L.plateRadius * 0.5]
        ];
        const strandGeo = makeTaperedTube(pts, 0.012 * S, 12, 4, { profile: 'strap' });
        animGroup.add(makeMesh(`pad_thai_noodle_strand_${i + 1}`, strandGeo, matNoodles));
        strandGeo.dispose();
    }

    // --- Tofu Blocks ---
    const tofuGeo = makeRoundedBox(0.038 * S, 0.024 * S, 0.028 * S, 0.005 * S, 1, 2.0);
    const tofuOffsets = [
        [0.05, 0.032, -0.04, 12, 4],
        [-0.07, 0.036, 0.03, -24, 11],
        [0.02, 0.042, 0.06, 45, -5]
    ];
    tofuOffsets.forEach(([tx, ty, tz, rotY, rotZ], idx) => {
        const tofuMesh = makeMesh(`pad_thai_tofu_${idx + 1}`, tofuGeo, matTofu);
        tofuMesh.position.set(tx * S * sizeMult, ty * S + L.plateH * 0.5, tz * S * sizeMult);
        tofuMesh.rotation.set(0.1, rotY * Math.PI / 180, rotZ * Math.PI / 180);
        animGroup.add(tofuMesh);
    });
    tofuGeo.dispose();

    // --- Red Chili Pepper & Peanuts Sprinkle ---
    if (chiliIntensity > 0.05) {
        const condimentGeo = new THREE.DodecahedronGeometry(0.008 * S);
        const condimentOffsets = [
            [-0.02, 0.055, -0.04],
            [0.06, 0.058, 0.02],
            [-0.05, 0.048, 0.06],
            [0.01, 0.064, -0.01],
            [0.04, 0.052, -0.08]
        ];
        condimentOffsets.forEach(([cx, cy, cz], idx) => {
            const condMesh = makeMesh(`pad_thai_chili_flake_${idx + 1}`, condimentGeo, matCondiments);
            condMesh.position.set(cx * S * sizeMult, cy * S + L.plateH * 0.5, cz * S * sizeMult);
            condMesh.scale.set(1.4, 0.6, 1.0);
            animGroup.add(condMesh);
        });
        condimentGeo.dispose();
    }

    // --- Juicy Shrimps ---
    const shrimpC_Geo = makeTaperedTube([
        [0, 0, 0],
        [-0.014 * S, 0.012 * S, 0],
        [-0.024 * S, 0.032 * S, 0],
        [-0.008 * S, 0.042 * S, 0],
        [0.012 * S, 0.035 * S, 0]
    ], L.shrimpScale, 14, 5, { profile: 'shrimp' });

    const shrimpOffsets = [
        [0.06, 0.045, -0.01, -35, 12],
        [-0.05, 0.052, -0.05, 110, -8]
    ];
    shrimpOffsets.forEach(([sx, sy, sz, rotY, rotZ], idx) => {
        const shrimpMesh = makeMesh(`pad_thai_shrimp_${idx + 1}`, shrimpC_Geo, matShrimp);
        shrimpMesh.position.set(sx * S * sizeMult, sy * S + L.plateH * 0.5, sz * S * sizeMult);
        shrimpMesh.rotation.set(0.12, rotY * Math.PI / 180, rotZ * Math.PI / 180);
        animGroup.add(shrimpMesh);
    });
    shrimpC_Geo.dispose();

    // --- Crisp Bean Sprouts (Translucent ivory rods) ---
    const sproutGeo = makeTaperedTube([
        [0, 0, 0], [0.012 * S, 0.024 * S, 0.004 * S], [0.026 * S, 0.045 * S, -0.002 * S]
    ], 0.0045 * S, 8, 4, { profile: 'strap' });

    const sproutOffsets = [
        [-0.03, 0.052, 0.02, 15],
        [0.04, 0.048, 0.04, -85],
        [-0.01, 0.058, -0.06, 220]
    ];
    sproutOffsets.forEach(([spx, spy, spz, rY], idx) => {
        const sproutMesh = makeMesh(`pad_thai_sprout_${idx + 1}`, sproutGeo, matSprouts);
        sproutMesh.position.set(spx * S * sizeMult, spy * S + L.plateH * 0.5, spz * S * sizeMult);
        sproutMesh.rotation.set(0.15, rY * Math.PI / 180, 0.05);
        animGroup.add(sproutMesh);
    });
    sproutGeo.dispose();

    // --- Fresh Lime Squeeze Wedge ---
    if (hasLimeSqueeze) {
        // Wedge lathe profile
        const limeGeo = makeLatheProfile([
            [0, 0], [0.042 * S, 0], [0.046 * S, 0.014 * S], [0.012 * S, 0.026 * S], [0, 0]
        ], 5, Math.PI * 0.35); // Partial lathe creates the wedge
        const limeMesh = makeMesh('pad_thai_lime_wedge', limeGeo, matLime);
        limeMesh.position.set(-L.plateRadius * 0.65, L.plateH * 0.9, L.plateRadius * 0.35);
        limeMesh.rotation.set(0.24, -Math.PI * 0.25, 0.42);
        animGroup.add(limeMesh);
        limeGeo.dispose();
    }

    // --- Fine Bamboo Chopsticks ---
    if (hasChopsticks) {
        const stickGeo = makeTaperedTube([
            [0, 0, 0], [0.006 * S, 0, 0.34 * S]
        ], 0.008 * S, 8, 3, { profile: 'strap' });

        // Left Stick
        const stickL = makeMesh('pad_thai_chopstick_l', stickGeo, matChopsticks);
        stickL.position.set(L.plateRadius * 0.38, L.plateH * 1.2, -L.plateRadius * 0.45);
        stickL.rotation.set(0.08, -Math.PI * 0.22, 0.02);
        animGroup.add(stickL);

        // Right Stick (asymmetric offset)
        const stickR = makeMesh('pad_thai_chopstick_r', stickGeo, matChopsticks);
        stickR.position.set(L.plateRadius * 0.42, L.plateH * 1.35, -L.plateRadius * 0.42);
        stickR.rotation.set(0.11, -Math.PI * 0.20, 0.06);
        animGroup.add(stickR);

        stickGeo.dispose();
    }

    // Sockets & Physics Colliders
    addSocket('pickup_center', animGroup, [0, L.plateH * 0.6, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pad_thai_plate', type: 'cylinder', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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