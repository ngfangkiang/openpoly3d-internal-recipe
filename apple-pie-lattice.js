// Asset: apple_pie_lattice | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: G2 rounded apple pie with intricate lattice top crust, detailed fluted crimped rim, 
// dynamic apple wedges tucked inside, baked on a glossy metallic pie tin.

export const meta = {
    id: 'apple_pie_lattice',
    name: 'Apple Pie Lattice',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    subArchetype: 'culinary_food',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pie', 'food', 'dessert', 'apple_pie', 'baking', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bakeDuration: { type: 'number', group: 'proportion', default: 0.75, min: 0.40, max: 1.0, step: 0.05 },
        hasAppleSliceGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Perfect Golden Pie', values: { rarity: 'rare', accentColor: '', bakeDuration: 0.75, hasAppleSliceGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Rustic Tartlet', values: { rarity: 'rare', accentColor: '', bakeDuration: 0.55, hasAppleSliceGarnish: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Feast Grand Apple Pie', values: { rarity: 'legendary', accentColor: '', bakeDuration: 0.90, hasAppleSliceGarnish: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Sugar Glazed', values: { rarity: 'epic', accentColor: '#00E5FF', bakeDuration: 0.80, hasAppleSliceGarnish: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Darkly Baked Feast', values: { rarity: 'legendary', accentColor: '#FF9E2C', bakeDuration: 1.00, hasAppleSliceGarnish: true, nightMode: false, scale: 1.10 } }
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

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bakeDuration = clamp(options.bakeDuration, 0.40, 1.0, 0.75);
    const hasAppleSliceGarnish = options.hasAppleSliceGarnish !== undefined ? Boolean(options.hasAppleSliceGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, bakeDuration, hasAppleSliceGarnish, nightMode, scale: S });

    // Derive baking crust tones from bakeDuration
    const baseCrustColors = {
        light: '#EEDAA2',
        golden: '#D5A153',
        wellDone: '#A2652B'
    };
    
    let crustColorHex = baseCrustColors.golden;
    if (bakeDuration < 0.60) {
        crustColorHex = baseCrustColors.light;
    } else if (bakeDuration > 0.85) {
        crustColorHex = baseCrustColors.wellDone;
    }

    const PALETTES = {
        rare: { plate: '#B8C4D0', apple: '#C93B4B', filling: '#8B4513' },
        epic: { plate: '#D4A24C', apple: '#56A846', filling: '#A0522D' },
        legendary: { plate: '#E6B84C', apple: '#FFA500', filling: '#5C2E0B' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const plateHex = resolveHex(accentColor, pal.plate);

    // Layout configuration
    const L = strictLayout({
        S,
        rPan: 0.16 * S,
        panH: 0.045 * S,
        rCrust: 0.15 * S,
        crustH: 0.065 * S,
        rimThick: 0.018 * S
    });

    // PBR Materials
    const matTin = makeMat('mat_pie_tin', 'metal_hardware', {
        color: plateHex,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.85
    });

    const matCrust = makeMat('mat_pie_crust', 'organic_skin', {
        color: crustColorHex,
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cork' // Adds soft baked surface texture
    });

    const matFilling = makeMat('mat_pie_filling', 'primary_surface', {
        color: pal.filling,
        roughness: 0.18,
        metalness: 0.10
    });

    const matApple = makeMat('mat_pie_apple', 'cloth_accent', {
        color: pal.apple,
        roughness: 0.45,
        metalness: 0.04
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const pl = rHex(applied.accentColor, p.plate);
        if (matByName.mat_pie_tin) matByName.mat_pie_tin.color.set(pl);
        if (matByName.mat_pie_filling) matByName.mat_pie_filling.color.set(p.filling);
        if (matByName.mat_pie_apple) matByName.mat_pie_apple.color.set(p.apple);
    });

    // 1. Pie Tin (Lathe Profile)
    const tinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPan * 0.72, 0],
        [L.rPan * 0.88, L.panH * 0.25],
        [L.rPan, L.panH * 0.95],
        [L.rPan * 1.08, L.panH],
        [L.rPan * 1.08, L.panH - 0.004 * S],
        [L.rPan * 0.96, L.panH - 0.008 * S],
        [L.rPan * 0.84, L.panH * 0.15],
        [L.rPan * 0.68, 0.003 * S],
        [0, 0.003 * S]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('pie_tin_plate', tinGeo, matTin)));
    tinGeo.dispose();

    // 2. Main Under Crust and Crimping Rim Base
    const underCrustGeo = makeLatheProfile([
        [0, 0.004 * S],
        [L.rCrust * 0.85, 0.006 * S],
        [L.rCrust * 0.98, L.crustH * 0.82],
        [L.rCrust * 1.06, L.crustH]
    ], 20);
    animGroup.add(makeMesh('pie_under_crust', underCrustGeo, matCrust));
    underCrustGeo.dispose();

    // 3. Fluted Crimp Elements (Circular array of rounded beads around the rim)
    const fluteCount = 20;
    const fluteGeo = new THREE.SphereGeometry(L.rimThick * 0.74, 8, 8);
    for (let i = 0; i < fluteCount; i++) {
        const angle = (i / fluteCount) * Math.PI * 2;
        const flute = makeMesh(`pie_rim_flute_${i + 1}`, fluteGeo, matCrust);
        const radius = L.rCrust * 1.03;
        flute.position.set(
            Math.cos(angle) * radius,
            L.crustH,
            Math.sin(angle) * radius
        );
        flute.scale.set(1.2, 0.85, 1.2);
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    // 4. Exposed Sweet Apple Filling Mound
    const fillingGeo = makeLatheProfile([
        [0, L.crustH - 0.002 * S],
        [L.rCrust * 0.52, L.crustH + 0.005 * S],
        [L.rCrust * 0.85, L.crustH * 1.12],
        [L.rCrust * 0.96, L.crustH]
    ], 16);
    animGroup.add(makeMesh('pie_exposed_filling', fillingGeo, matFilling));
    fillingGeo.dispose();

    // 5. Procedural Lattice Strip Overlays
    // Horizontal and vertical crossing strips offset vertically to lock neatly
    const stripGeo = makeRoundedBox(L.rCrust * 1.88, 0.006 * S, 0.016 * S, 0.003 * S, 2, 2);
    
    // Y offsets prevents strip coplanar intersection/z-fighting
    const xPositions = [-0.075 * S, -0.025 * S, 0.025 * S, 0.075 * S];
    const zPositions = [-0.075 * S, -0.025 * S, 0.025 * S, 0.075 * S];

    // X-aligned strips (under layer)
    xPositions.forEach((pos, idx) => {
        const strip = makeMesh(`pie_lattice_strip_x_${idx + 1}`, stripGeo, matCrust);
        const heightFactor = Math.cos((pos / (L.rCrust * 1.05)) * (Math.PI * 0.5));
        strip.position.set(0, L.crustH + 0.012 * S * heightFactor, pos);
        strip.rotation.y = 0;
        animGroup.add(strip);
    });

    // Z-aligned strips (over layer)
    zPositions.forEach((pos, idx) => {
        const strip = makeMesh(`pie_lattice_strip_z_${idx + 1}`, stripGeo, matCrust);
        const heightFactor = Math.cos((pos / (L.rCrust * 1.05)) * (Math.PI * 0.5));
        strip.position.set(pos, L.crustH + 0.016 * S * heightFactor, 0);
        strip.rotation.y = Math.PI * 0.5;
        animGroup.add(strip);
    });

    stripGeo.dispose();

    // 6. Optional Apple Slice Garnish On Top
    if (hasAppleSliceGarnish) {
        const sliceGeo = makeRoundedBox(0.046 * S, 0.022 * S, 0.010 * S, 0.004 * S, 2, 2.5);
        for (let i = 0; i < 3; i++) {
            const angle = (i / 3) * Math.PI * 2 + 0.5;
            const slice = makeMesh(`pie_apple_slice_${i + 1}`, sliceGeo, matApple);
            const rOffset = 0.04 * S;
            slice.position.set(
                Math.cos(angle) * rOffset,
                L.crustH + 0.022 * S,
                Math.sin(angle) * rOffset
            );
            slice.rotation.set(0.18, -angle + Math.PI * 0.5, 0.12);
            animGroup.add(slice);
        }
        sliceGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.crustH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pie_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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