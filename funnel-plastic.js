// Asset: funnel_plastic | Pack: warehouse_logistics | OpenPoly3D V1.0 Recipe
// Description: Stylized, chunky vinyl-chibi industrial funnel plastic asset with clean G2 rounded edge flow, a side loop-handle, and safety-grip ridges.
export const meta = {
    id: 'funnel_plastic',
    name: 'Plastic Funnel',
    pack: 'warehouse_logistics',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.20, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'tool_pour', 'crafting_utility'],
    sceneTags: ['funnel', 'plastic', 'tool', 'fluid', 'refuel', 'garage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorStyle: { type: 'select', group: 'style', default: 'industrial_orange', options: ['industrial_orange', 'hazard_yellow', 'teal_blue'] },
        customColor: { type: 'color', group: 'style', default: '' },
        rimDiameter: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.32, step: 0.02 },
        stemLength: { type: 'number', group: 'proportion', default: 0.12, min: 0.08, max: 0.18, step: 0.02 },
        hasLoopHandle: { type: 'boolean', group: 'structure', default: true },
        hasFilterMesh: { type: 'boolean', group: 'structure', default: true },
        weatheringLevel: { type: 'select', group: 'style', default: 'clean', options: ['clean', 'used', 'grimy'] },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Funnel', values: { colorStyle: 'industrial_orange', customColor: '', rimDiameter: 0.24, stemLength: 0.12, hasLoopHandle: true, hasFilterMesh: true, weatheringLevel: 'clean', scale: 1.0 } },
        compact_min: { label: 'Small Fluid Funnel', values: { colorStyle: 'teal_blue', customColor: '', rimDiameter: 0.18, stemLength: 0.08, hasLoopHandle: false, hasFilterMesh: false, weatheringLevel: 'clean', scale: 0.80 } },
        grand_max: { label: 'Heavy Duty Funnel', values: { colorStyle: 'hazard_yellow', customColor: '', rimDiameter: 0.32, stemLength: 0.18, hasLoopHandle: true, hasFilterMesh: true, weatheringLevel: 'used', scale: 1.25 } },
        night_or_state: { label: 'Glow Hazardous Funnel', values: { colorStyle: 'hazard_yellow', customColor: '#39FF14', rimDiameter: 0.26, stemLength: 0.14, hasLoopHandle: true, hasFilterMesh: true, weatheringLevel: 'clean', scale: 1.0 } },
        alt_silhouette: { label: 'Bare Oil Spout', values: { colorStyle: 'industrial_orange', customColor: '#E65100', rimDiameter: 0.22, stemLength: 0.16, hasLoopHandle: false, hasFilterMesh: true, weatheringLevel: 'grimy', scale: 1.0 } }
    },
    relatedAssets: ['plastic_oil_drum', 'mechanic_toolbox', 'fluid_coolant_canister', 'heavy_duty_pallet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorStyle = pick(options.colorStyle, ['industrial_orange', 'hazard_yellow', 'teal_blue'], 'industrial_orange');
    const customColor = typeof options.customColor === 'string' ? options.customColor.trim() : '';
    const rimDiameter = clamp(options.rimDiameter, 0.18, 0.32, 0.24);
    const stemLength = clamp(options.stemLength, 0.08, 0.18, 0.12);
    const hasLoopHandle = options.hasLoopHandle !== undefined ? Boolean(options.hasLoopHandle) : true;
    const hasFilterMesh = options.hasFilterMesh !== undefined ? Boolean(options.hasFilterMesh) : true;
    const weatheringLevel = pick(options.weatheringLevel, ['clean', 'used', 'grimy'], 'clean');
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ colorStyle, customColor, rimDiameter, stemLength, hasLoopHandle, hasFilterMesh, weatheringLevel, scale: S });

    const PALETTES = {
        industrial_orange: { primary: '#FF6F00', accent: '#37474F', base_metal: '#CFD8DC' },
        hazard_yellow: { primary: '#FBC02D', accent: '#212121', base_metal: '#90A4AE' },
        teal_blue: { primary: '#00838F', accent: '#ECEFF1', base_metal: '#B0BEC5' }
    };
    const pal = PALETTES[colorStyle] || PALETTES.industrial_orange;
    const primaryHex = resolveHex(customColor, pal.primary);

    // Layout configuration based on parameters
    const totalHeight = (0.16 + stemLength) * S;
    const L = strictLayout({
        S,
        rTop: (rimDiameter / 2) * S,
        rStemTop: 0.032 * S,
        rStemBot: 0.022 * S,
        coneH: 0.14 * S,
        stemH: stemLength * S,
        rimThick: 0.016 * S
    });

    // PBR Roughness settings matching Chibi Vinyl Pop-mart direction
    const roughnessVal = weatheringLevel === 'grimy' ? 0.72 : weatheringLevel === 'used' ? 0.58 : 0.44;
    const matPlastic = makeMat('mat_funnel_body', 'primary_surface', {
        color: primaryHex,
        roughness: roughnessVal,
        metalness: 0.08,
        aoShadowTint: 'plum_vinyl',
        microKind: 'rubber'
    });
    
    const matTrim = makeMat('mat_funnel_trim', 'secondary_trim', {
        color: pal.accent,
        roughness: 0.52,
        metalness: 0.10
    });

    const matFilter = makeMat('mat_funnel_filter', 'metal_hardware', {
        color: pal.base_metal,
        roughness: 0.32,
        metalness: 0.58,
        hdrMetalness: 0.88
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.colorStyle] || PALETTES.industrial_orange;
        const mainColor = rHex(applied.customColor, p.primary);
        if (matByName.mat_funnel_body) matByName.mat_funnel_body.color.set(mainColor);
        if (matByName.mat_funnel_trim) matByName.mat_funnel_trim.color.set(p.accent);
        if (matByName.mat_funnel_filter) matByName.mat_funnel_filter.color.set(p.base_metal);
    });

    // --- GEOMETRY CONSTRUCTION ---

    // 1. The Main Funnel Cone & Stem (Smooth watertight Lathe Profile)
    const funnelLathePts = [
        // Inside Stem
        [0, 0],
        [L.rStemBot - 0.003 * S, 0],
        [L.rStemBot - 0.003 * S, L.stemH],
        [L.rStemTop - 0.003 * S, L.stemH],
        // Inside Cone
        [L.rTop - 0.006 * S, L.stemH + L.coneH],
        // Top Lip Curve
        [L.rTop, L.stemH + L.coneH + 0.006 * S],
        // Outer Cone
        [L.rStemTop + 0.003 * S, L.stemH + 0.004 * S],
        // Outer Stem
        [L.rStemBot + 0.003 * S, 0.004 * S],
        [0, 0.004 * S]
    ];
    const funnelGeo = bakeConvexEdgeHighlight(makeLatheProfile(funnelLathePts, 22));
    const mainFunnelMesh = makeMesh('funnel_base_body', funnelGeo, matPlastic);
    animGroup.add(markNamedPart(mainFunnelMesh));
    funnelGeo.dispose();

    // 2. Chunky Safety Rim Collar at the Top
    const rimY = L.stemH + L.coneH;
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rTop - 0.004 * S, rimY - 0.004 * S],
        [L.rTop + L.rimThick, rimY - 0.004 * S],
        [L.rTop + L.rimThick, rimY + L.rimThick],
        [L.rTop - 0.004 * S, rimY + L.rimThick]
    ], 22));
    animGroup.add(makeMesh('funnel_top_rim', rimGeo, matTrim));
    rimGeo.dispose();

    // 3. Ergonomic Safety Ridges around the outer funnel cone
    for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2;
        const xDir = Math.cos(angle);
        const zDir = Math.sin(angle);
        
        const ridgePts = [
            [xDir * (L.rStemTop + 0.004 * S), L.stemH + 0.015 * S, zDir * (L.rStemTop + 0.004 * S)],
            [xDir * (L.rTop - 0.016 * S), L.stemH + L.coneH - 0.015 * S, zDir * (L.rTop - 0.016 * S)]
        ];
        const ridgeGeo = makeTaperedTube(ridgePts, 0.005 * S, 6, 4, { profile: 'strap' });
        animGroup.add(makeMesh(`funnel_cone_ridge_${i + 1}`, ridgeGeo, matPlastic));
        ridgeGeo.dispose();
    }

    // 4. Side Finger Loop Handle (Optional, based on structure option)
    if (hasLoopHandle) {
        const handleCenterR = L.rTop + 0.03 * S;
        const handleY = L.stemH + L.coneH - 0.03 * S;
        
        // Form a thick, chunky loop handle using tapered tube macro
        const handlePts = [
            [L.rTop - 0.004 * S, handleY, 0],
            [handleCenterR, handleY + 0.015 * S, 0],
            [handleCenterR + 0.02 * S, handleY - 0.01 * S, 0],
            [handleCenterR, handleY - 0.035 * S, 0],
            [L.rTop - 0.02 * S * 2, handleY - 0.045 * S, 0] // Anchor back in
        ];
        const handleGeo = makeTaperedTube(handlePts, 0.008 * S, 8, 5, { profile: 'round' });
        const handleMesh = makeMesh('funnel_loop_handle', handleGeo, matTrim);
        animGroup.add(handleMesh);
        handleGeo.dispose();
    }

    // 5. Filter Mesh Element inside the throat (Optional structure)
    if (hasFilterMesh) {
        const filterY = L.stemH + 0.008 * S;
        const filterR = L.rStemTop - 0.004 * S;
        const filterGeo = makeLatheProfile([
            [0, filterY],
            [filterR * 0.4, filterY + 0.004 * S],
            [filterR, filterY + 0.001 * S],
            [filterR, filterY],
            [0, filterY]
        ], 14);
        animGroup.add(makeMesh('funnel_filter_grate', filterGeo, matFilter));
        filterGeo.dispose();
    }

    // Interactive Affordance Sockets
    addSocket('pickup_center', animGroup, [0, totalHeight * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('nozzle_tip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'nozzle_flow' });

    // Colliders setup
    addAutoCollider(animGroup, { name: 'col_funnel_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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