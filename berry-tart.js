// Asset: berry_tart | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Aesthetic: vinyl_chibi | Rounded crust, glossy custard, chunky glaze berries, and a mint leaf accent

export const meta = {
    id: 'berry_tart',
    name: 'Berry Tart',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.16, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'pastry', 'berry', 'tart', 'dessert', 'sweet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        berryType: { type: 'select', group: 'style', default: 'mixed', options: ['strawberry', 'blueberry', 'mixed'] },
        custardFill: { type: 'number', group: 'proportion', default: 0.85, min: 0.70, max: 1.0, step: 0.05 },
        hasPowderedSugar: { type: 'boolean', group: 'style', default: true },
        hasMintLeaf: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mixed Berry Tart', values: { berryType: 'mixed', custardFill: 0.85, hasPowderedSugar: true, hasMintLeaf: true, scale: 1.0 } },
        compact_min: { label: 'Bite-Sized Blueberry Tart', values: { berryType: 'blueberry', custardFill: 0.70, hasPowderedSugar: false, hasMintLeaf: false, scale: 0.80 } },
        grand_max: { label: 'Grand Strawberry Feast', values: { berryType: 'strawberry', custardFill: 1.0, hasPowderedSugar: true, hasMintLeaf: true, scale: 1.25 } },
        night_or_state: { label: 'Glowing Magical Tart', values: { berryType: 'mixed', custardFill: 0.90, hasPowderedSugar: true, hasMintLeaf: true, scale: 1.0 } },
        alt_silhouette: { label: 'Glazed Custard Tart', values: { berryType: 'blueberry', custardFill: 0.95, hasPowderedSugar: true, hasMintLeaf: true, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_treasure_chest', 'wooden_dining_table', 'glowing_mana_cupcake'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        bakeConvexEdgeHighlight, markNamedPart, makeFaceted,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const berryType = pick(options.berryType, ['strawberry', 'blueberry', 'mixed'], 'mixed');
    const custardFill = clamp(options.custardFill, 0.70, 1.0, 0.85);
    const hasPowderedSugar = options.hasPowderedSugar !== undefined ? Boolean(options.hasPowderedSugar) : true;
    const hasMintLeaf = options.hasMintLeaf !== undefined ? Boolean(options.hasMintLeaf) : true;
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ berryType, custardFill, hasPowderedSugar, hasMintLeaf, scale: S });

    // Design layout sizes
    const L = strictLayout({
        S,
        rOuter: 0.12 * S,
        rInner: 0.10 * S,
        crustH: 0.045 * S,
        crustFluteCount: 20
    });

    // Palette Definitions
    const PALETTES = {
        crust: '#D4A24C',       // Warm pastry golden wood tone
        custard: '#FFF6E5',     // Soft creamy white/yellow
        strawberry: '#C93B4B',  // Rich warm strawberry red
        blueberry: '#2F6FD6',   // Deep blue
        mint: '#3B8C5A',        // Vibrant green
        sugar: '#EEF5FB'        // Glaze highlight tone
    };

    // Material definitions with 5-tier roughness spreads
    const matCrust = makeMat('mat_tart_crust', 'wood_natural', { color: PALETTES.crust, roughness: 0.82, metalness: 0.02, microKind: 'cork' });
    const matCustard = makeMat('mat_tart_custard', 'organic_skin', { color: PALETTES.custard, roughness: 0.44, metalness: 0.05 });
    const matStrawberry = makeMat('mat_tart_strawberry', 'primary_surface', { color: PALETTES.strawberry, roughness: 0.15, metalness: 0.08 });
    const matBlueberry = makeMat('mat_tart_blueberry', 'secondary_trim', { color: PALETTES.blueberry, roughness: 0.12, metalness: 0.10 });
    const matMint = makeMat('mat_tart_mint', 'cloth_accent', { color: PALETTES.mint, roughness: 0.70, metalness: 0.0 });
    const matSugar = makeMat('mat_tart_sugar', 'stone_mineral', { color: PALETTES.sugar, roughness: 0.90, metalness: 0.0, transparent: true, opacity: 0.85 });

    // 1. Crust Base - Build utilizing lathe and repeating flutes for chibi-style pleated look
    const crustProfile = [
        [0, 0],
        [L.rOuter * 0.92, 0],
        [L.rOuter, L.crustH * 0.25],
        [L.rOuter, L.crustH * 0.90],
        [L.rOuter * 0.90, L.crustH],
        [L.rInner, L.crustH],
        [L.rInner, L.crustH * 0.65],
        [L.rInner * 0.92, L.crustH * 0.35],
        [0, L.crustH * 0.30]
    ];
    const baseCrustGeo = bakeConvexEdgeHighlight(makeLatheProfile(crustProfile, 32));
    const mainCrust = makeMesh('tart_crust_base', baseCrustGeo, matCrust);
    animGroup.add(markNamedPart(mainCrust));
    baseCrustGeo.dispose();

    // Add vinyl style flutes (scalloped edge ridges on crust)
    const fluteGeo = new THREE.SphereGeometry(0.011 * S, 8, 8);
    fluteGeo.scale(0.8, 2.0, 0.8);
    for (let i = 0; i < L.crustFluteCount; i++) {
        const angle = (i / L.crustFluteCount) * Math.PI * 2;
        const flute = makeMesh(`tart_crust_flute_${i}`, fluteGeo, matCrust);
        flute.position.set(
            Math.cos(angle) * (L.rOuter * 0.97),
            L.crustH * 0.58,
            Math.sin(angle) * (L.rOuter * 0.97)
        );
        flute.rotation.y = -angle;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    // 2. Custard Filling
    const custardTopH = L.crustH * custardFill;
    const custardProfile = [
        [0, L.crustH * 0.32],
        [L.rInner * 0.96, L.crustH * 0.35],
        [L.rInner * 0.98, custardTopH - 0.003 * S],
        [L.rInner * 0.90, custardTopH],
        [0, custardTopH]
    ];
    const custardGeo = makeLatheProfile(custardProfile, 16);
    const custardMesh = makeMesh('tart_custard_fill', custardGeo, matCustard);
    animGroup.add(markNamedPart(custardMesh));
    custardGeo.dispose();

    // 3. Toppings (Berries) arranged in a neat cozy circular layout
    const sberryGeo = makeFaceted(new THREE.ConeGeometry(0.024 * S, 0.038 * S, 6));
    sberryGeo.rotateX(Math.PI); // Tip facing upwards slightly
    sberryGeo.scale(1.0, 1.1, 0.9);

    const bberryGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
    bberryGeo.scale(1.1, 1.0, 1.1);

    // Mixed/Individual arrangements
    if (berryType === 'strawberry' || berryType === 'mixed') {
        const count = berryType === 'mixed' ? 4 : 7;
        const radius = berryType === 'mixed' ? L.rInner * 0.52 : L.rInner * 0.56;
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2;
            const berry = makeMesh(`tart_strawberry_${i}`, sberryGeo, matStrawberry);
            // Angle tip outwards matching classic tart display
            berry.position.set(Math.cos(angle) * radius, custardTopH + 0.008 * S, Math.sin(angle) * radius);
            berry.rotation.set(0.12, -angle, 0.15);
            animGroup.add(berry);
        }
    }

    if (berryType === 'blueberry' || berryType === 'mixed') {
        const count = berryType === 'mixed' ? 6 : 10;
        const radius = berryType === 'mixed' ? L.rInner * 0.82 : L.rInner * 0.60;
        const offsetAng = berryType === 'mixed' ? Math.PI / 6 : 0;
        for (let i = 0; i < count; i++) {
            const angle = (i / count) * Math.PI * 2 + offsetAng;
            const berry = makeMesh(`tart_blueberry_${i}`, bberryGeo, matBlueberry);
            berry.position.set(Math.cos(angle) * radius, custardTopH + 0.006 * S, Math.sin(angle) * radius);
            berry.rotation.set((Math.random() - 0.5) * 0.2, angle, (Math.random() - 0.5) * 0.2);
            animGroup.add(berry);
        }

        // Add 1 centerpiece berry for blueberry/mixed style
        const centerBerry = makeMesh('tart_center_berry', bberryGeo, berryType === 'mixed' ? matBlueberry : matStrawberry);
        centerBerry.position.set(0, custardTopH + 0.018 * S, 0);
        animGroup.add(centerBerry);
    }

    // 4. Mint Leaf Garnish
    if (hasMintLeaf) {
        // Build stylized double-leaf layout
        const leafGeo = makeFaceted(new THREE.ConeGeometry(0.012 * S, 0.035 * S, 4));
        leafGeo.scale(1.0, 0.12, 1.0);
        leafGeo.rotateX(Math.PI * 0.4);

        const leaf1 = makeMesh('tart_mint_leaf_1', leafGeo, matMint);
        leaf1.position.set(0.02 * S, custardTopH + 0.020 * S, 0.02 * S);
        leaf1.rotation.set(0.2, Math.PI * 0.25, -0.15);

        const leaf2 = makeMesh('tart_mint_leaf_2', leafGeo, matMint);
        leaf2.position.set(-0.018 * S, custardTopH + 0.018 * S, -0.01 * S);
        leaf2.rotation.set(-0.15, -Math.PI * 0.4, 0.2);

        animGroup.add(leaf1);
        animGroup.add(leaf2);
        leafGeo.dispose();
    }

    // 5. Delicate icing sugar sprinkles (Small aesthetic disks on toppings)
    if (hasPowderedSugar) {
        const sugarGeo = new THREE.SphereGeometry(0.0035 * S, 5, 4);
        const positions = [
            [0.03 * S, custardTopH + 0.028 * S, -0.04 * S],
            [-0.04 * S, custardTopH + 0.022 * S, 0.03 * S],
            [0.05 * S, custardTopH + 0.016 * S, 0.05 * S],
            [-0.02 * S, custardTopH + 0.032 * S, -0.05 * S],
            [0.01 * S, custardTopH + 0.025 * S, 0.06 * S]
        ];
        positions.forEach(([x, y, z], idx) => {
            const sugar = makeMesh(`tart_sugar_speck_${idx}`, sugarGeo, matSugar);
            sugar.position.set(x, y, z);
            animGroup.add(sugar);
        });
        sugarGeo.dispose();
    }

    sberryGeo.dispose();
    bberryGeo.dispose();

    // Sockets & Colliders
    addSocket('pickup_center', animGroup, [0, L.crustH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_tart_main', type: 'cylinder', radius: L.rOuter, height: L.crustH + 0.04 * S, parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}