// Asset: plastic_milk_jug | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: Stylized, slightly squarish G2-curved plastic milk jug with a classic hollow integral handle, neck collar, and screw-on cap.
// Archetype: loot_pickup (Loot / Food / Consumables)

export const meta = {
    id: 'plastic_milk_jug',
    name: 'Plastic Milk Jug',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'milk', 'jug', 'beverage', 'plastic', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        fillRatio: { type: 'number', group: 'proportion', default: 0.85, min: 0.10, max: 0.95, step: 0.05 },
        hasLabel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Milk Jug', values: { rarity: 'common', fillRatio: 0.85, hasLabel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Milk Carton', values: { rarity: 'common', fillRatio: 0.50, hasLabel: true, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Family Size Gallon', values: { rarity: 'rare', fillRatio: 0.95, hasLabel: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glowing Sour Milk', values: { rarity: 'epic', fillRatio: 0.70, hasLabel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Plain Unlabeled Milk', values: { rarity: 'common', fillRatio: 0.85, hasLabel: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        makeCanvasDecal, mountSurfaceDecal
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const fillRatio = clamp(options.fillRatio, 0.10, 0.95, 0.85);
    const hasLabel = options.hasLabel !== undefined ? Boolean(options.hasLabel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, fillRatio, hasLabel, nightMode, scale: S });

    const PALETTES = {
        common: { milk: '#FFFDF9', plastic: '#EAEAEA', cap: '#3B8C5A' }, // Organic green cap
        rare: { milk: '#FFFDF9', plastic: '#EAEAEA', cap: '#2F6FD6' },   // Blue cap
        epic: { milk: '#E0FFFA', plastic: '#DDF4FF', cap: '#FF3B6B' }    // Neon pink magic milk
    };
    const pal = PALETTES[rarity] || PALETTES.common;

    // Strict layout bounds for standard milk jug dimensions (approx. 0.28m height, squarish G2 box footprint)
    const L = strictLayout({
        S,
        wBody: 0.15 * S,
        dBody: 0.15 * S,
        hBody: 0.22 * S,
        hTotal: 0.29 * S,
        rNeck: 0.032 * S,
        hNeck: 0.05 * S,
        rCap: 0.035 * S,
        hCap: 0.02 * S
    });

    // PBR Materials Setup
    const matPlastic = makeMat('mat_jug_plastic', 'primary_surface', {
        color: pal.plastic,
        roughness: 0.38,
        metalness: 0.05,
        transparent: true,
        opacity: 0.88,
        side: THREE.FrontSide,
        depthWrite: true
    });

    const matMilk = makeMat('mat_jug_milk', 'organic_skin', {
        color: pal.milk,
        roughness: 0.65,
        metalness: 0.0,
        emissive: pal.milk,
        emissiveIntensity: nightMode ? 0.95 : 0.0,
        dayEmissive: pal.milk,
        dayEmissiveIntensity: 0.0,
        nightEmissive: pal.milk,
        nightEmissiveIntensity: nightMode ? 0.95 : 0.0
    });

    const matCap = makeMat('mat_jug_cap', 'metal_hardware', {
        color: pal.cap,
        roughness: 0.24,
        metalness: 0.15,
        microKind: 'knurled_grip'
    });

    const matLabel = makeMat('mat_jug_label', 'cloth_accent', {
        color: '#FFFFFF',
        roughness: 0.72,
        metalness: 0.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        if (matByName.mat_jug_cap) matByName.mat_jug_cap.color.set(p.cap);
        if (matByName.mat_jug_plastic) matByName.mat_jug_plastic.color.set(p.plastic);
        if (matByName.mat_jug_milk) {
            matByName.mat_jug_milk.color.set(p.milk);
            setDayEmissive(matByName.mat_jug_milk, p.milk, 0.0);
            setNightEmissive(matByName.mat_jug_milk, p.milk, applied.nightMode ? 0.95 : 0.0);
        }
    });

    // 1. Primary Outer Plastic Jug Shell (Rounded G2 squarish body)
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.wBody, L.hBody, L.dBody,
        0.024 * S, 
        { smoothness: 2.5, taper: 0.94, taperAnchor: 'bottom' }
    ));
    // Offset slightly upward so the bottom rests exactly on the floor plane (y=0)
    const bodyMesh = makeMesh('jug_body', bodyGeo, matPlastic);
    bodyMesh.position.set(0, L.hBody * 0.5, 0);
    animGroup.add(markNamedPart(bodyMesh));
    bodyGeo.dispose();

    // 2. Tapered Jug Shoulder (Transitional neck cone)
    const shoulderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.wBody * 0.5, L.hBody],
        [L.wBody * 0.45, L.hBody + 0.015 * S],
        [L.rNeck, L.hBody + 0.035 * S],
        [L.rNeck, L.hBody + L.hNeck],
        [L.rNeck * 0.92, L.hBody + L.hNeck],
        [L.rNeck * 0.92, L.hBody]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('jug_shoulder', shoulderGeo, matPlastic)));
    shoulderGeo.dispose();

    // 3. Opaque Milk Volume Inside (Slightly smaller than outer shell to prevent overlap/z-fighting)
    const milkH = clamp(fillRatio * L.hBody, 0.02 * S, L.hBody - 0.01 * S);
    const milkGeo = makeRoundedBox(
        L.wBody - 0.008 * S, milkH, L.dBody - 0.008 * S,
        0.02 * S,
        { smoothness: 2.0, taper: 0.93, taperAnchor: 'bottom' }
    );
    const milkMesh = makeMesh('jug_milk_volume', milkGeo, matMilk);
    milkMesh.position.set(0, milkH * 0.5 + 0.004 * S, 0);
    animGroup.add(markNamedPart(milkMesh));
    milkGeo.dispose();

    // 4. Integral Hollow Plastic Handle (Chunky path swept on the -Z aft side)
    const handlePts = [
        [0, L.hBody * 0.88, -L.dBody * 0.35],
        [0, L.hBody * 0.80, -L.dBody * 0.65],
        [0, L.hBody * 0.45, -L.dBody * 0.65],
        [0, L.hBody * 0.25, -L.dBody * 0.42]
    ];
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        handlePts,
        [0.014 * S, 0.016 * S, 0.016 * S, 0.014 * S],
        10, 8,
        { profile: 'd_trim', aspect: 1.25 }
    ));
    animGroup.add(makeMesh('jug_handle', handleGeo, matPlastic));
    handleGeo.dispose();

    // 5. Screw-on Ribbed Cap
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.hBody + L.hNeck - 0.002 * S],
        [L.rCap, L.hBody + L.hNeck - 0.002 * S],
        [L.rCap, L.hBody + L.hNeck + L.hCap],
        [0, L.hBody + L.hNeck + L.hCap]
    ], 14));
    animGroup.add(makeMesh('jug_cap', capGeo, matCap));
    capGeo.dispose();

    // 6. Optional Front Milk Brand Decal Label
    if (hasLabel) {
        const decalWidth = L.wBody * 0.65;
        const decalHeight = L.hBody * 0.5;

        const labelCanvasMat = makeCanvasDecal('label_milk_art', (ctx, w, h) => {
            // Draw fresh sky blue pastoral layout with a retro cow emblem
            ctx.fillStyle = '#EEF5FB';
            ctx.fillRect(0, 0, w, h);

            // Blue decorative borders
            ctx.strokeStyle = '#2F6FD6';
            ctx.lineWidth = 6;
            ctx.strokeRect(8, 8, w - 16, h - 16);

            // "MILK" Text
            ctx.fillStyle = '#2F6FD6';
            ctx.font = 'bold 44px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('FRESH MILK', w / 2, h / 3 + 10, w - 40);

            // Pastoral grass landscape representation
            ctx.fillStyle = '#56A846';
            ctx.beginPath();
            ctx.arc(w / 2, h + 80, 140, Math.PI, 0);
            ctx.fill();

            // Cow silhouette simplifications
            ctx.fillStyle = '#FFFFFF';
            ctx.beginPath();
            ctx.arc(w / 2, h - 40, 24, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#000000';
            ctx.fillRect(w / 2 - 12, h - 46, 8, 8); // Spot
        }, { width: 256, height: 256, transparent: false, roughness: 0.65 });

        // Place on host front face (+Z)
        mountSurfaceDecal('jug_front_label', bodyMesh, labelCanvasMat, [decalWidth, decalHeight], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // Affordance Sockets & Colliders
    addSocket('pickup_center', animGroup, [0, L.hBody * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_milk_jug', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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