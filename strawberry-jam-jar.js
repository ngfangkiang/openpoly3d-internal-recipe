// Asset: strawberry_jam_jar | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: Cozy, stylized 3D Strawberry Jam Jar with glassy look, detailed fabric lid, and a wooden spoon.

export const meta = {
    id: 'strawberry_jam_jar',
    name: 'Strawberry Jam Jar',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['jam', 'strawberry', 'food', 'loot', 'pickup', 'cozy', 'kitchen', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.73 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'strawberry', options: ['strawberry', 'blueberry', 'marmalade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.82, min: 0.35, max: 0.95, step: 0.05 },
        hasSpoon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Delight', values: { flavor: 'strawberry', accentColor: '', fillRatio: 0.82, hasSpoon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Tiny Blueberry Jar', values: { flavor: 'blueberry', accentColor: '', fillRatio: 0.50, hasSpoon: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Giant Marmalade Preserve', values: { flavor: 'marmalade', accentColor: '', fillRatio: 0.95, hasSpoon: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Berry Jar', values: { flavor: 'strawberry', accentColor: '#FF3B6B', fillRatio: 0.80, hasSpoon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spoonless Classic Jam', values: { flavor: 'strawberry', accentColor: '', fillRatio: 0.70, hasSpoon: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_honey_pot', 'cozy_bread_loaf', 'cozy_wooden_table', 'picnic_basket'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['strawberry', 'blueberry', 'marmalade'], 'strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.35, 0.95, 0.82);
    const hasSpoon = options.hasSpoon !== undefined ? Boolean(options.hasSpoon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, fillRatio, hasSpoon, nightMode, scale: S });

    const FLAVORS = {
        strawberry: { jam: '#C93B4B', ribbon: '#FFF6E5', jarCap: '#EEF5FB', seeds: '#FFF6E5' },
        blueberry: { jam: '#2F6FD6', ribbon: '#EEF5FB', jarCap: '#F4C6A8', seeds: '#8FD3F4' },
        marmalade: { jam: '#FF9E2C', ribbon: '#EEF5FB', jarCap: '#FFF6E5', seeds: '#EEF5FB' }
    };
    const fav = FLAVORS[flavor] || FLAVORS.strawberry;
    const jamHex = resolveHex(accentColor, fav.jam);

    const L = strictLayout({
        S,
        rJar: 0.11 * S,
        jarH: 0.22 * S,
        neckH: 0.04 * S,
        rNeck: 0.08 * S,
        capH: 0.02 * S
    });

    // PBR Materials using standard properties
    const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
        color: '#EEF5FB',
        roughness: 0.10,
        metalness: 0.15,
        transparent: true,
        opacity: 0.38,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matJam = makeMat('mat_jar_jam', 'emissive_core', {
        color: jamHex,
        roughness: 0.18,
        metalness: 0.05,
        emissive: jamHex,
        emissiveIntensity: nightMode ? 1.20 : 0.25,
        dayEmissive: jamHex,
        dayEmissiveIntensity: 0.25,
        nightEmissive: jamHex,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    const matCloth = makeMat('mat_jar_cloth', 'cloth_accent', {
        color: fav.jarCap,
        roughness: 0.82,
        metalness: 0.02
    });

    const matSpoon = makeMat('mat_jar_spoon', 'wood_natural', {
        color: '#9C6B3F',
        roughness: 0.72,
        metalness: 0.0
    });

    const matRibbon = makeMat('mat_jar_ribbon', 'cloth_accent', {
        color: fav.ribbon,
        roughness: 0.76,
        metalness: 0.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const f = FLAVORS[applied.flavor] || FLAVORS.strawberry;
        const col = rHex(applied.accentColor, f.jam);
        if (matByName.mat_jar_cloth) matByName.mat_jar_cloth.color.set(f.jarCap);
        if (matByName.mat_jar_ribbon) matByName.mat_jar_ribbon.color.set(f.ribbon);
        if (matByName.mat_jar_jam) {
            matByName.mat_jar_jam.color.set(col);
            setDayEmissive(matByName.mat_jar_jam, col, 0.25);
            setNightEmissive(matByName.mat_jar_jam, col, 1.20);
        }
    });

    // Glass Jar Body Outer Silhouette
    const jarOuterGeo = makeLatheProfile([
        [0, 0],
        [L.rJar * 0.75, 0],
        [L.rJar, L.jarH * 0.15],
        [L.rJar, L.jarH * 0.85],
        [L.rNeck, L.jarH],
        [L.rNeck, L.jarH + L.neckH],
        [L.rNeck * 0.85, L.jarH + L.neckH],
        [L.rNeck * 0.85, L.jarH],
        [0, L.jarH * 0.05]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('jar_outer_glass', jarOuterGeo, matGlass, false)));
    jarOuterGeo.dispose();

    // Jam Content inside the Jar (Controlled by fillRatio)
    const innerJamTopY = 0.01 * S + (L.jarH - 0.02 * S) * fillRatio;
    const jamGeo = makeLatheProfile([
        [0, 0.01 * S],
        [L.rJar * 0.88, 0.01 * S],
        [L.rJar * 0.94, L.jarH * 0.15],
        [L.rJar * 0.94, Math.min(innerJamTopY, L.jarH * 0.85)],
        [Math.min(L.rJar * 0.94, L.rNeck * 0.94), innerJamTopY],
        [0, innerJamTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('jar_inner_jam', jamGeo, matJam, false)));
    jamGeo.dispose();

    // Fabric Cap/Lid draped over the neck top
    const capTopY = L.jarH + L.neckH;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, capTopY + 0.005 * S],
        [L.rNeck * 1.12, capTopY + 0.005 * S],
        [L.rNeck * 1.28, capTopY],
        [L.rNeck * 1.34, capTopY - 0.024 * S],
        [L.rNeck * 1.18, capTopY - 0.028 * S],
        [L.rNeck * 0.92, capTopY - 0.01 * S]
    ], 18));
    animGroup.add(makeMesh('jar_fabric_cap', capGeo, matCloth));
    capGeo.dispose();

    // Fabric Ribbon Tied around the Neck
    const ribbonGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.96, capTopY - 0.020 * S],
        [L.rNeck * 1.08, capTopY - 0.018 * S],
        [L.rNeck * 1.08, capTopY - 0.006 * S],
        [L.rNeck * 0.96, capTopY - 0.004 * S]
    ], 16));
    animGroup.add(makeMesh('jar_ribbon_tie', ribbonGeo, matRibbon));
    ribbonGeo.dispose();

    // Hanging Tag/Label on front of Jam Jar
    const labelMesh = makeMesh('jar_label', makeRoundedBox(0.068 * S, 0.052 * S, 0.008 * S, 0.002 * S, 1, 2), matCloth);
    labelMesh.position.set(0, L.jarH * 0.46, L.rJar + 0.002 * S);
    animGroup.add(labelMesh);

    // Dynamic Strawberries/Seeds embedded in the Jam Core
    const seedGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    seedGeo.scale(1.0, 1.4, 0.8);
    for (const [si, sx, sy, sz, rot] of [
        [1, 0.040, 0.42, 0.030, 0.4],
        [2, -0.048, 0.65, -0.012, -0.6],
        [3, 0.018, 0.24, -0.036, 0.8],
        [4, -0.024, 0.38, 0.042, -0.2]
    ]) {
        const seed = makeMesh(`jar_strawberry_seed_${si}`, seedGeo, matJam, false);
        seed.position.set(sx * S, Math.min(innerJamTopY - 0.015 * S, L.jarH * sy), sz * S);
        seed.rotation.z = rot;
        animGroup.add(seed);
    }
    seedGeo.dispose();

    // Decorative Cozy Wooden Spoon mounted on the side
    if (hasSpoon) {
        // Wooden Spoon Handle
        const spoonHandleGeo = makeTaperedTube([
            [L.rJar + 0.014 * S, 0.012 * S, L.rJar * 0.20],
            [L.rJar + 0.010 * S, L.jarH * 0.45, L.rJar * 0.20],
            [L.rJar + 0.012 * S, L.jarH + 0.04 * S, L.rJar * 0.20]
        ], 0.005 * S, 8, 6, { profile: 'strap' });
        const spoonHandle = makeMesh('jar_spoon_handle', spoonHandleGeo, matSpoon);
        animGroup.add(spoonHandle);
        spoonHandleGeo.dispose();

        // Wooden Spoon Scoop
        const spoonBowlGeo = new THREE.SphereGeometry(0.018 * S, 8, 8);
        spoonBowlGeo.scale(1.3, 0.4, 1.0);
        const spoonBowl = makeMesh('jar_spoon_bowl', spoonBowlGeo, matSpoon);
        spoonBowl.position.set(L.rJar + 0.012 * S, L.jarH + 0.045 * S, L.rJar * 0.20);
        spoonBowl.rotation.z = 0.35;
        animGroup.add(spoonBowl);
        spoonBowlGeo.dispose();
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