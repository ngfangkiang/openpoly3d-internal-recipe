// Asset: orange_juice_carton | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'orange_juice_carton',
    name: 'Orange Juice Carton',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink'],
    sceneTags: ['juice', 'carton', 'drink', 'food', 'pickup', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        brandColor: { type: 'color', group: 'style', default: '' },
        hasStraw: { type: 'boolean', group: 'structure', default: true },
        hasHandle: { type: 'boolean', group: 'structure', default: false },
        juiceLevel: { type: 'number', group: 'proportion', default: 1.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Orange Carton', values: { rarity: 'rare', brandColor: '', hasStraw: true, hasHandle: false, juiceLevel: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Juice Box', values: { rarity: 'common', brandColor: '', hasStraw: true, hasHandle: false, juiceLevel: 0.8, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Family Pack Jug', values: { rarity: 'epic', brandColor: '#FF9E2C', hasStraw: false, hasHandle: true, juiceLevel: 1.0, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glow Nectar Juice', values: { rarity: 'epic', brandColor: '#FF3B6B', hasStraw: true, hasHandle: false, juiceLevel: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slim Breakfast Carton', values: { rarity: 'rare', brandColor: '#56A846', hasStraw: false, hasHandle: false, juiceLevel: 1.0, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['apple_juice_carton', 'plastic_straw_pack', 'toy_breakfast_table', 'stylized_wooden_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        makeCanvasDecal, mountSurfaceDecal,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const brandColor = typeof options.brandColor === 'string' ? options.brandColor.trim() : '';
    const hasStraw = options.hasStraw !== undefined ? Boolean(options.hasStraw) : true;
    const hasHandle = options.hasHandle !== undefined ? Boolean(options.hasHandle) : false;
    const juiceLevel = clamp(options.juiceLevel, 0.0, 1.0, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, brandColor, hasStraw, hasHandle, juiceLevel, nightMode, scale: S });

    const PALETTES = {
        common: { primary: '#FFF6E5', accent: '#FF9E2C', cap: '#EEF5FB' }, // Classic Orange
        rare: { primary: '#FFFCF5', accent: '#FF8A80', cap: '#EEF5FB' },    // Blood Orange
        epic: { primary: '#FFF3E0', accent: '#56A846', cap: '#D4A24C' }     // Citrus Lime / Gold
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const accentHex = resolveHex(brandColor, pal.accent);

    // Strict Layout Dimensions
    const L = strictLayout({
        S,
        wCarton: 0.12 * S,
        hCarton: 0.22 * S,
        dCarton: 0.12 * S,
        rBevel: 0.012 * S,
        hRoof: 0.04 * S,
        rCap: 0.02 * S,
        hCap: 0.014 * S
    });

    // Material Declarations
    const matCardboard = makeMat('mat_carton_cardboard', 'primary_surface', {
        color: pal.primary,
        roughness: 0.82,
        metalness: 0.02
    });
    const matAccent = makeMat('mat_carton_accent', 'cloth_accent', {
        color: accentHex,
        roughness: 0.70,
        metalness: 0.0
    });
    const matCap = makeMat('mat_carton_cap', 'metal_hardware', {
        color: pal.cap,
        roughness: 0.24,
        metalness: 0.15
    });
    const matStraw = makeMat('mat_carton_straw', 'organic_skin', {
        color: '#EEF5FB',
        roughness: 0.35,
        metalness: 0.05
    });
    const matStrawStripe = makeMat('mat_carton_straw_stripe', 'emissive_core', {
        color: accentHex,
        roughness: 0.35,
        metalness: 0.05,
        emissive: accentHex,
        emissiveIntensity: nightMode ? 1.10 : 0.20
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const brand = rHex(applied.brandColor, p.accent);
        if (matByName.mat_carton_cardboard) matByName.mat_carton_cardboard.color.set(p.primary);
        if (matByName.mat_carton_accent) matByName.mat_carton_accent.color.set(brand);
        if (matByName.mat_carton_cap) matByName.mat_carton_cap.color.set(p.cap);
        if (matByName.mat_carton_straw_stripe) {
            matByName.mat_carton_straw_stripe.color.set(brand);
            setDayEmissive(matByName.mat_carton_straw_stripe, brand, 0.20);
            setNightEmissive(matByName.mat_carton_straw_stripe, brand, 1.10);
        }
    });

    // --- Geometries & Meshes ---

    // 1. Base Carton Body (Chunky Rounded Box)
    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wCarton, L.hCarton, L.dCarton, L.rBevel, 1, 2.5));
    const bodyMesh = makeMesh('carton_body', bodyGeo, matCardboard);
    bodyMesh.position.y = L.hCarton * 0.5;
    animGroup.add(markNamedPart(bodyMesh));
    bodyGeo.dispose();

    // 2. Gable Top Roof Structure (Tapered Gable style)
    const roofPoints = [];
    const roofYStart = L.hCarton;
    for (let i = 0; i <= 4; i++) {
        const t = i / 4;
        const y = roofYStart + t * L.hRoof;
        // Gable tapers in along X, maintains structure along Z
        const wAtY = L.wCarton * (1.0 - t * 0.85);
        roofPoints.push([wAtY * 0.5, y, L.dCarton * 0.5]);
    }
    const roofGeo = bakeConvexEdgeHighlight(makeTaperedTube(
        roofPoints.map(p => [0, p[1], 0]), // Path spine
        L.dCarton * 0.48,                  // Radius of sweep
        12,
        4,
        { profile: 'box' }                 // Square profile to form the gable shape
    ));
    const roofMesh = makeMesh('carton_roof', roofGeo, matCardboard);
    // Adjust scale slightly to match carton body exactly
    roofMesh.scale.set(L.wCarton / (L.dCarton * 0.96), 1.0, 1.0);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    // 3. Flat Gabled Ridge Trim (Sealed strip on very top)
    const ridgeGeo = makeRoundedBox(L.wCarton * 0.20, 0.012 * S, L.dCarton * 0.92, 0.002 * S, 1, 1.5);
    const ridgeMesh = makeMesh('carton_ridge', ridgeGeo, matAccent);
    ridgeMesh.position.set(0, roofYStart + L.hRoof + 0.006 * S, 0);
    animGroup.add(ridgeMesh);
    ridgeGeo.dispose();

    // 4. Circular Plastic Cap (Spout)
    const capBaseGeo = makeLatheProfile([
        [0, 0], [L.rCap, 0], [L.rCap, L.hCap * 0.4], [L.rCap * 0.9, L.hCap], [0, L.hCap]
    ], 14);
    const capMesh = makeMesh('carton_spout_cap', capBaseGeo, matCap);
    // Mounted at an angle on the slanted gabled roof slope
    capMesh.position.set(L.wCarton * 0.22, roofYStart + L.hRoof * 0.45, L.dCarton * 0.20);
    capMesh.rotation.z = -0.32; // Tilted back on the gable slope
    animGroup.add(capMesh);
    capBaseGeo.dispose();

    // 5. Stylized Side Handle (Only present for large family jugs)
    if (hasHandle) {
        const handlePts = [
            [-L.wCarton * 0.52, L.hCarton * 0.78, 0],
            [-L.wCarton * 0.74, L.hCarton * 0.65, 0],
            [-L.wCarton * 0.74, L.hCarton * 0.35, 0],
            [-L.wCarton * 0.52, L.hCarton * 0.22, 0]
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.012 * S, 8, 4, { profile: 'strap' });
        const handleMesh = makeMesh('carton_handle', handleGeo, matAccent);
        animGroup.add(handleMesh);
        handleGeo.dispose();
    }

    // 6. Drinking Straw (Placed on the opposite side of the cap)
    if (hasStraw) {
        const strawPts = [
            [-L.wCarton * 0.20, roofYStart + L.hRoof * 0.48, -L.dCarton * 0.20], // Insert point
            [-L.wCarton * 0.32, roofYStart + L.hRoof * 0.88, -L.dCarton * 0.32], // Curve bend
            [-L.wCarton * 0.54, roofYStart + L.hRoof * 1.15, -L.dCarton * 0.48]  // Tip point
        ];
        const strawGeo = makeTaperedTube(strawPts, 0.005 * S, 8, 6, { profile: 'round' });
        const strawMesh = makeMesh('carton_straw_main', strawGeo, matStraw);
        animGroup.add(strawMesh);
        strawGeo.dispose();

        // Little accent ring stripes for chibi aesthetic
        const stripePts = [
            [-L.wCarton * 0.46, roofYStart + L.hRoof * 1.05, -L.dCarton * 0.42],
            [-L.wCarton * 0.48, roofYStart + L.hRoof * 1.08, -L.dCarton * 0.44]
        ];
        const stripeGeo = makeTaperedTube(stripePts, 0.0056 * S, 8, 4, { profile: 'round' });
        const stripeMesh = makeMesh('carton_straw_stripe', stripeGeo, matStrawStripe);
        animGroup.add(stripeMesh);
        stripeGeo.dispose();
    }

    // 7. Graphic Vinyl Decal (Front & Back Face Designs)
    const decalW = L.wCarton * 0.85;
    const decalH = L.hCarton * 0.65;

    const decalMat = makeCanvasDecal('decal_juice_brand', 512, 512, (ctx, w, h) => {
        // Flat cozy background color matching the accent
        ctx.fillStyle = accentHex;
        ctx.fillRect(0, 0, w, h);

        // Highlight stripe
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, h * 0.62, w, h * 0.12);

        // Render orange fruit shape (Chibi style flat circle)
        const cx = w * 0.5, cy = h * 0.38, r = w * 0.22;
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        // White leaf / garnish highlight
        ctx.fillStyle = '#56A846';
        ctx.beginPath();
        ctx.ellipse(cx + r * 0.4, cy - r * 0.8, r * 0.3, r * 0.5, Math.PI / 4, 0, Math.PI * 2);
        ctx.fill();

        // Label text (Orange)
        ctx.fillStyle = '#FFF6E5';
        ctx.font = 'bold 44px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ORANGE', w * 0.5, h * 0.84, w * 0.8);

        ctx.font = '28px sans-serif';
        ctx.fillText('100% PURE', w * 0.5, h * 0.93, w * 0.8);
    }, { transparent: false });

    // Mount Decal on Front Face (+Z)
    mountSurfaceDecal('brand_decal_front', bodyMesh, decalMat, [decalW, decalH], {
        face: '+z',
        surfaceOffset: 0.003 * S,
        conformToSurface: 'auto'
    });

    // Mount Decal on Back Face (-Z)
    mountSurfaceDecal('brand_decal_back', bodyMesh, decalMat, [decalW, decalH], {
        face: '-z',
        surfaceOffset: 0.003 * S,
        conformToSurface: 'auto'
    });

    // Colliders and standard pickup sockets
    addSocket('pickup_center', animGroup, [0, L.hCarton * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_carton_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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