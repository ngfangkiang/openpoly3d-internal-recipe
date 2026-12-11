// Asset: warehouse_wooden_pallet | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'warehouse_wooden_pallet',
    name: 'Wooden Shipping Pallet',
    pack: 'warehouse_logistics',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 1,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['surface_placement', 'heavy_object'],
    sceneTags: ['pallet', 'shipping', 'warehouse', 'logistics', 'wood', 'cargo', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'weathered_pine', options: ['weathered_pine', 'industrial_oak', 'painted_blue'] },
        weathering: { type: 'select', group: 'style', default: 'worn', options: ['none', 'subtle', 'worn'] },
        palletWidth: { type: 'number', group: 'proportion', default: 1.20, min: 1.00, max: 1.40, step: 0.10 },
        palletLength: { type: 'number', group: 'proportion', default: 1.20, min: 1.00, max: 1.40, step: 0.10 },
        hasBottomPlanks: { type: 'boolean', group: 'structure', default: true },
        topPlankCount: { type: 'number', group: 'structure', default: 5, min: 4, max: 7, step: 1 }
    },
    presets: {
        default_hero: { label: 'Standard Shipping Pallet', values: { colorway: 'weathered_pine', weathering: 'worn', palletWidth: 1.20, palletLength: 1.20, hasBottomPlanks: true, topPlankCount: 5 } },
        compact_min: { label: 'Compact Half Pallet', values: { colorway: 'industrial_oak', weathering: 'subtle', palletWidth: 1.00, palletLength: 1.00, hasBottomPlanks: false, topPlankCount: 4 } },
        grand_max: { label: 'Heavy Cargo Pallet', values: { colorway: 'painted_blue', weathering: 'worn', palletWidth: 1.40, palletLength: 1.40, hasBottomPlanks: true, topPlankCount: 7 } },
        night_or_state: { label: 'Warehouse Storage Pallet', values: { colorway: 'weathered_pine', weathering: 'worn', palletWidth: 1.20, palletLength: 1.20, hasBottomPlanks: true, topPlankCount: 6 } },
        alt_silhouette: { label: 'Unstained Industrial Deck', values: { colorway: 'industrial_oak', weathering: 'none', palletWidth: 1.30, palletLength: 1.20, hasBottomPlanks: true, topPlankCount: 5 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_artisan_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['weathered_pine', 'industrial_oak', 'painted_blue'], 'weathered_pine');
    const weatheringPreset = pick(options.weathering, ['none', 'subtle', 'worn'], 'worn');
    const palletWidth = clamp(options.palletWidth, 1.00, 1.40, 1.20);
    const palletLength = clamp(options.palletLength, 1.00, 1.40, 1.20);
    const hasBottomPlanks = options.hasBottomPlanks !== undefined ? Boolean(options.hasBottomPlanks) : true;
    const topPlankCount = Math.round(clamp(options.topPlankCount, 4, 7, 5));

    setAppliedOptions({ colorway, weathering: weatheringPreset, palletWidth, palletLength, hasBottomPlanks, topPlankCount });

    const PALETTES = {
        weathered_pine: { wood: '#A68A64', hardware: '#4A4E54', accent: '#3E342B' },
        industrial_oak: { wood: '#6E4E37', hardware: '#33373D', accent: '#261F1A' },
        painted_blue: { wood: '#2C5A85', hardware: '#525964', accent: '#1C3B5E' }
    };
    const pal = PALETTES[colorway] || PALETTES.weathered_pine;

    const L = strictLayout({
        W: palletWidth,
        L: palletLength,
        H: 0.145, // Standard Pop Mart / vinyl aesthetic chunky scale
        plankThick: 0.022,
        stringerW: 0.045,
        stringerH: 0.095,
        plankW: 0.12,
        nailR: 0.006,
        nailH: 0.004
    });

    const matWood = makeMat('mat_pallet_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.82,
        metalness: 0.03,
        microKind: 'wood',
        weathering: { strength: weatheringPreset === 'worn' ? 0.85 : weatheringPreset === 'subtle' ? 0.35 : 0.0 }
    });
    const matIron = makeMat('mat_pallet_iron', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.45,
        metalness: 0.58,
        hdrMetalness: 0.85
    });

    registerStyleUpdater((applied, { matByName }) => {
        const p = PALETTES[applied.colorway] || PALETTES.weathered_pine;
        if (matByName.mat_pallet_wood) {
            matByName.mat_pallet_wood.color.set(p.wood);
        }
        if (matByName.mat_pallet_iron) {
            matByName.mat_pallet_iron.color.set(p.hardware);
        }
    });

    // 1. Build three horizontal core stringers (structural blocks) running Z-axis (length)
    const stringerGeo = makeRoundedBox(L.stringerW, L.stringerH, L.L, 0.006, 1, 2.15);
    const stringerPositionsX = [-L.W * 0.5 + L.stringerW * 0.5, 0, L.W * 0.5 - L.stringerW * 0.5];

    stringerPositionsX.forEach((sx, idx) => {
        const tag = idx === 0 ? 'l' : idx === 1 ? 'c' : 'r';
        const stringerMesh = makeMesh(`pallet_stringer_${tag}`, stringerGeo, matWood);
        // Elevate center point based on bottom planks if present
        const sy = hasBottomPlanks ? L.plankThick + L.stringerH * 0.5 : L.stringerH * 0.5;
        stringerMesh.position.set(sx, sy, 0);
        animGroup.add(stringerMesh);
    });

    // 2. Build top deck planks running X-axis (width)
    const topPlankGeo = makeRoundedBox(L.W, L.plankThick, L.plankW, 0.005, 1, 2.15);
    const zSpan = L.L - L.plankW; // Stay within length bounds
    const topY = hasBottomPlanks ? L.plankThick + L.stringerH + L.plankThick * 0.5 : L.stringerH + L.plankThick * 0.5;

    for (let i = 0; i < topPlankCount; i++) {
        const t = topPlankCount > 1 ? i / (topPlankCount - 1) : 0.5;
        const sz = -zSpan * 0.5 + t * zSpan;

        // Micro-tilt for organic/worn rustic look (Vinyl Chibi design specs)
        const microTiltY = weatheringPreset === 'worn' ? (Math.random() - 0.5) * 0.025 : 0;
        const microTiltX = weatheringPreset === 'worn' ? (Math.random() - 0.5) * 0.012 : 0;

        const plankMesh = makeMesh(`pallet_plank_top_${i}`, topPlankGeo, matWood);
        plankMesh.position.set(0, topY, sz);
        plankMesh.rotation.set(microTiltX, microTiltY, 0);
        animGroup.add(plankMesh);

        // 3. Add small iron fasteners (nails) at intersecting stringers
        stringerPositionsX.forEach((sx, sIdx) => {
            const nailTag = `nail_t_${i}_s_${sIdx}`;
            const nailGeo = makeRoundedBox(L.nailR * 2, L.nailH, L.nailR * 2, 0.002, 1, 2.1);
            const nail = makeMesh(`pallet_${nailTag}`, nailGeo, matIron);
            
            // Fasten on top plank surface with micro-offsets
            const noiseX = weatheringPreset === 'worn' ? (Math.random() - 0.5) * 0.008 : 0;
            const noiseZ = weatheringPreset === 'worn' ? (Math.random() - 0.5) * 0.008 : 0;

            nail.position.set(sx + noiseX, topY + L.plankThick * 0.5 + L.nailH * 0.25, sz + noiseZ);
            animGroup.add(nail);
        });
    }

    // 4. Build bottom base support planks (usually 3 running X-axis) if structured
    if (hasBottomPlanks) {
        const botPlankGeo = makeRoundedBox(L.W, L.plankThick, L.plankW, 0.005, 1, 2.15);
        const botZPositions = [-zSpan * 0.5, 0, zSpan * 0.5];
        const botY = L.plankThick * 0.5;

        botZPositions.forEach((bz, bIdx) => {
            const bTag = bIdx === 0 ? 'f' : bIdx === 1 ? 'c' : 'b';
            const plankMesh = makeMesh(`pallet_plank_bot_${bTag}`, botPlankGeo, matWood);
            plankMesh.position.set(0, botY, bz);
            animGroup.add(plankMesh);

            // Fasteners for bottom structure
            stringerPositionsX.forEach((sx, sIdx) => {
                const nailTag = `nail_b_${bTag}_s_${sIdx}`;
                const nailGeo = makeRoundedBox(L.nailR * 2, L.nailH, L.nailR * 2, 0.002, 1, 2.1);
                const nail = makeMesh(`pallet_${nailTag}`, nailGeo, matIron);
                nail.position.set(sx, botY - L.plankThick * 0.5 - L.nailH * 0.25, bz);
                nail.rotation.x = Math.PI; // Point down
                animGroup.add(nail);
            });
        });
    }

    // Cleanup generated shared geometries
    stringerGeo.dispose();
    topPlankGeo.dispose();

    // Sockets for stacking boxes or pickups safely
    addSocket('pallet_top_center', animGroup, [0, topY + L.plankThick * 0.5, 0], [0, 0, 0], { accepts: ['heavy_object', 'pickup'] });
    addAutoCollider(animGroup, { name: 'col_pallet_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}