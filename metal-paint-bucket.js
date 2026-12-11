// Asset: metal_paint_bucket | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'metal_paint_bucket',
    name: 'Metal Paint Bucket',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'interactive_prop'],
    sceneTags: ['paint_bucket', 'metal', 'loot', 'pickup', 'industrial', 'tool', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'uncommon', 'rare'] },
        paintColor: { type: 'color', group: 'style', default: '#FF3B6B' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.65, min: 0.20, max: 0.90, step: 0.10 },
        hasDrips: { type: 'boolean', group: 'structure', default: true },
        hasHandleUp: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Active Painter Red', values: { rarity: 'common', paintColor: '#FF3B6B', fillRatio: 0.65, hasDrips: true, hasHandleUp: true, scale: 1.0 } },
        compact_min: { label: 'Mini Touchup Blue', values: { rarity: 'common', paintColor: '#2F6FD6', fillRatio: 0.30, hasDrips: false, hasHandleUp: true, scale: 0.80 } },
        grand_max: { label: 'Heavy Industrial Yellow', values: { rarity: 'rare', paintColor: '#FF9E2C', fillRatio: 0.85, hasDrips: true, hasHandleUp: false, scale: 1.20 } },
        night_or_state: { label: 'Neon Glowing Slime', values: { rarity: 'rare', paintColor: '#00E5FF', fillRatio: 0.50, hasDrips: true, hasHandleUp: true, scale: 1.0 } },
        alt_silhouette: { label: 'Spilled Green Can', values: { rarity: 'uncommon', paintColor: '#56A846', fillRatio: 0.80, hasDrips: true, hasHandleUp: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_elixir_flask', 'wooden_tool_crate', 'industrial_hazard_barrier'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'uncommon', 'rare'], 'common');
    const paintColor = typeof options.paintColor === 'string' ? options.paintColor.trim() : '#FF3B6B';
    const fillRatio = clamp(options.fillRatio, 0.20, 0.90, 0.65);
    const hasDrips = options.hasDrips !== undefined ? Boolean(options.hasDrips) : true;
    const hasHandleUp = options.hasHandleUp !== undefined ? Boolean(options.hasHandleUp) : true;
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, paintColor, fillRatio, hasDrips, hasHandleUp, scale: S });

    const PALETTES = {
        common: { metal: '#A8B3C0', hardware: '#7D8A99' },
        uncommon: { metal: '#525964', hardware: '#8FD3F4' },
        rare: { metal: '#3A414A', hardware: '#D4A24C' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const pntHex = resolveHex(paintColor, '#FF3B6B');

    // Layout dimensions
    const L = strictLayout({
        S,
        rBot: 0.11 * S,
        rTop: 0.13 * S,
        rLip: 0.14 * S,
        bucketH: 0.26 * S,
        lipH: 0.02 * S,
        pntY: 0.24 * S
    });

    // Material setups
    const matBucketMetal = makeMat('mat_bucket_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'panel_lines'
    });
    const matBucketHardware = makeMat('mat_bucket_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.22,
        metalness: 0.55,
        hdrMetalness: 0.90
    });
    const matPaint = makeMat('mat_paint_fluid', 'primary_surface', {
        color: pntHex,
        roughness: 0.12,
        metalness: 0.08,
        surfaceFinish: 'glossy'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const g = rHex(applied.paintColor, '#FF3B6B');
        if (matByName.mat_bucket_metal) matByName.mat_bucket_metal.color.set(p.metal);
        if (matByName.mat_bucket_hardware) matByName.mat_bucket_hardware.color.set(p.hardware);
        if (matByName.mat_paint_fluid) matByName.mat_paint_fluid.color.set(g);
    });

    // --- Main Bucket Body (Double-walled watertight lathe) ---
    const bucketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        // Bottom cap
        [0, 0],
        [L.rBot * 0.96, 0],
        // Lower rim lip
        [L.rBot, 0.01 * S],
        // Side taper wall
        [L.rTop * 0.98, L.bucketH - L.lipH],
        // Upper reinforcing band
        [L.rTop, L.bucketH - L.lipH],
        [L.rLip, L.bucketH - L.lipH * 0.5],
        [L.rLip, L.bucketH],
        [L.rTop * 0.96, L.bucketH],
        // Inner downward walls (bucket interior thickness)
        [L.rTop * 0.92, L.bucketH - L.lipH],
        [L.rBot * 0.90, 0.015 * S],
        [0, 0.015 * S]
    ], 20));
    const bucketMesh = makeMesh('bucket_body', bucketGeo, matBucketMetal);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    // --- Paint Surface & Fluid (Opaque meniscus disk) ---
    const topPaintY = 0.02 * S + (L.bucketH - 0.06 * S) * fillRatio;
    const rPaint = L.rBot + (L.rTop - L.rBot) * (topPaintY / L.bucketH);
    const paintGeo = makeLatheProfile([
        [0, topPaintY],
        [rPaint * 0.65, topPaintY],
        [rPaint * 0.88, topPaintY + 0.003 * S], // subtle ring bevel meniscus
        [rPaint * 0.92, topPaintY],
        [0, topPaintY - 0.02 * S]
    ], 16);
    const paintMesh = makeMesh('bucket_paint_surface', paintGeo, matPaint, false);
    animGroup.add(paintMesh);
    paintGeo.dispose();

    // --- Side Ears / Handle Brackets (Assembled outside body) ---
    const earGeo = makeRoundedBox(0.024 * S, 0.035 * S, 0.016 * S, 0.005 * S, 1, 2.2);
    for (let i = 0; i < 2; i++) {
        const sgn = i === 0 ? 1 : -1;
        const ear = makeMesh(`bucket_ear_${i + 1}`, earGeo, matBucketHardware);
        const rEar = L.rTop * 0.97;
        ear.position.set(sgn * rEar, L.bucketH - 0.05 * S, 0);
        animGroup.add(ear);
    }
    earGeo.dispose();

    // --- Wire Handle (Semicircular curved path) ---
    const handlePoints = [];
    const rEar = L.rTop * 0.97;
    const earY = L.bucketH - 0.05 * S;

    if (hasHandleUp) {
        // High arch profile
        const handleRad = rEar;
        const steps = 12;
        for (let k = 0; k <= steps; k++) {
            const theta = (k / steps) * Math.PI; // 0 to 180 deg
            const x = Math.cos(theta) * handleRad;
            const y = earY + Math.sin(theta) * (handleRad * 0.82);
            handlePoints.push([x, y, 0]);
        }
    } else {
        // Folded down along the side
        const handleRad = rEar;
        const steps = 12;
        for (let k = 0; k <= steps; k++) {
            const theta = (k / steps) * Math.PI;
            const x = Math.cos(theta) * handleRad;
            const y = earY - Math.sin(theta) * (handleRad * 0.82);
            // push slightly forward to avoid clipping bucket outer walls
            const z = Math.sin(theta) * 0.02 * S;
            handlePoints.push([x, y, z]);
        }
    }
    const handleGeo = makeTaperedTube(handlePoints, 0.006 * S, 12, 6, { profile: 'round' });
    const handleMesh = makeMesh('bucket_handle', handleGeo, matBucketHardware);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // --- Stylized Paint Drips & Spills (asymmetric detailing) ---
    if (hasDrips) {
        // Drip 1 (Medium run on side)
        const dripPoints1 = [
            [L.rTop * 0.96, L.bucketH - 0.01 * S, 0.02 * S],
            [L.rTop * 0.98, L.bucketH - 0.06 * S, 0.03 * S],
            [L.rTop * 0.95, L.bucketH - 0.12 * S, 0.025 * S]
        ];
        const dripGeo1 = makeTaperedTube(dripPoints1, [0.012 * S, 0.008 * S, 0.014 * S], 6, 6, { profile: 'round' });
        const dripMesh1 = makeMesh('paint_drip_front', dripGeo1, matPaint);
        animGroup.add(dripMesh1);
        dripGeo1.dispose();

        // Drip 2 (Short lip spill on opposite front corner)
        const dripPoints2 = [
            [-L.rTop * 0.70, L.bucketH - 0.01 * S, L.rTop * 0.65],
            [-L.rTop * 0.73, L.bucketH - 0.04 * S, L.rTop * 0.68]
        ];
        const dripGeo2 = makeTaperedTube(dripPoints2, [0.016 * S, 0.011 * S], 4, 6, { profile: 'round' });
        const dripMesh2 = makeMesh('paint_drip_corner', dripGeo2, matPaint);
        animGroup.add(dripMesh2);
        dripGeo2.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bucketH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_bucket_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}