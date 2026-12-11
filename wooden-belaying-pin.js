// Asset: wooden_belaying_pin | Pack: pirate_cove | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | RigClass: handheld_showcase | Shading: hybrid

export const meta = {
    id: 'wooden_belaying_pin',
    name: 'Wooden Belaying Pin',
    pack: 'pirate_cove',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.12, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'melee_blunt_weapon'],
    sceneTags: ['belaying_pin', 'wood_prop', 'nautical', 'pirate', 'rigging', 'handheld', 'loot', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        woodType: { type: 'select', group: 'style', default: 'oak', options: ['oak', 'mahogany', 'weathered_driftwood'] },
        gripWrap: { type: 'select', group: 'structure', default: 'leather', options: ['none', 'twine', 'leather'] },
        handleLength: { type: 'number', group: 'proportion', default: 0.52, min: 0.40, max: 0.65, step: 0.05 },
        shackleRing: { type: 'boolean', group: 'structure', default: true },
        weatheringAmount: { type: 'select', group: 'style', default: 'subtle', options: ['clean', 'subtle', 'heavily_worn'] },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Standard Oak Pin', values: { woodType: 'oak', gripWrap: 'leather', handleLength: 0.52, shackleRing: true, weatheringAmount: 'subtle', scale: 1.0 } },
        compact_min: { label: 'Small Cobbler Pin', values: { woodType: 'mahogany', gripWrap: 'none', handleLength: 0.40, shackleRing: false, weatheringAmount: 'clean', scale: 0.80 } },
        grand_max: { label: 'Heavy Galleon Pin', values: { woodType: 'oak', gripWrap: 'twine', handleLength: 0.65, shackleRing: true, weatheringAmount: 'heavily_worn', scale: 1.20 } },
        night_or_state: { label: 'Luminous Barnacle Pin', values: { woodType: 'weathered_driftwood', gripWrap: 'twine', handleLength: 0.55, shackleRing: true, weatheringAmount: 'heavily_worn', scale: 1.0 } },
        alt_silhouette: { label: 'Polished Officer Pin', values: { woodType: 'mahogany', gripWrap: 'leather', handleLength: 0.48, shackleRing: false, weatheringAmount: 'clean', scale: 1.0 } }
    },
    relatedAssets: ['wooden_pegleg', 'stylized_flintlock_pistol', 'pirate_treasure_chest', 'brass_nautical_sextant'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodType = pick(options.woodType, ['oak', 'mahogany', 'weathered_driftwood'], 'oak');
    const gripWrap = pick(options.gripWrap, ['none', 'twine', 'leather'], 'leather');
    const handleLength = clamp(options.handleLength, 0.40, 0.65, 0.52);
    const shackleRing = options.shackleRing !== undefined ? Boolean(options.shackleRing) : true;
    const weatheringAmount = pick(options.weatheringAmount, ['clean', 'subtle', 'heavily_worn'], 'subtle');
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ woodType, gripWrap, handleLength, shackleRing, weatheringAmount, scale: S });

    const WOOD_PALETTES = {
        oak: { main: '#9C6B3F', grain: '#6E4726', brass: '#D4A24C' },
        mahogany: { main: '#5E2B1F', grain: '#3E1C14', brass: '#E6B84C' },
        weathered_driftwood: { main: '#7A828E', grain: '#525964', brass: '#B8C4D0' }
    };
    const pal = WOOD_PALETTES[woodType] || WOOD_PALETTES.oak;

    // Strict vinyl chibi proportions layout (chunky, rounded, friendly but solid)
    const totalLength = 0.42 * S;
    const L = strictLayout({
        S,
        totalH: totalLength,
        gripH: totalLength * handleLength, // Portion representing handle shaft
        rMax: 0.038 * S, // Thickest belaying part
        rGrip: 0.019 * S, // Handle shaft grip radius
        rRim: 0.026 * S, // Decorative stops
        rCollar: 0.022 * S
    });

    // Sub-category: alchemical_vessel / rustic nautical tool, we enforce PBR roughness ladder spread >= 0.22
    const matWood = makeMat('mat_pin_wood', 'wood_natural', {
        color: pal.main,
        roughness: weatheringAmount === 'clean' ? 0.62 : weatheringAmount === 'subtle' ? 0.76 : 0.88,
        metalness: 0.02,
        microKind: 'bark' // Custom natural micro-normal mapping
    });

    const matMetal = makeMat('mat_pin_metal', 'metal_hardware', {
        color: pal.brass,
        roughness: weatheringAmount === 'clean' ? 0.18 : weatheringAmount === 'subtle' ? 0.32 : 0.48,
        metalness: 0.58,
        hdrMetalness: 0.85
    });

    const matWrap = makeMat('mat_pin_wrap', 'cloth_accent', {
        color: gripWrap === 'twine' ? '#C2A37B' : '#4E3120', // Twine vs Leather wrap color
        roughness: 0.82,
        metalness: 0.05,
        microKind: gripWrap === 'twine' ? 'cork' : 'leather'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = WOOD_PALETTES[applied.woodType] || WOOD_PALETTES.oak;
        if (matByName.mat_pin_wood) matByName.mat_pin_wood.color.set(p.main);
        if (matByName.mat_pin_metal) matByName.mat_pin_metal.color.set(p.brass);
        if (matByName.mat_pin_wrap && applied.gripWrap !== 'none') {
            matByName.mat_pin_wrap.color.set(applied.gripWrap === 'twine' ? '#C2A37B' : '#4E3120');
        }
    });

    // --- GEOMETRY PRODUCTION ---
    // 1. Primary Solid: Hand-lathed G2 shape representing the central belaying pin core
    // Starts from bottom-center up to top head crown
    const corePts = [
        [0, 0],                                         // Flat bottom center
        [L.rGrip * 0.95, 0],                             // Bottom chamfer
        [L.rGrip, L.gripH * 0.40],                      // Straight lower handle shaft
        [L.rGrip * 1.05, L.gripH * 0.85],                // Graceful swell near grip transition
        [L.rCollar, L.gripH],                           // Decorative collar base stop
        [L.rRim, L.gripH + 0.015 * S],                  // Ridge band flare
        [L.rMax * 0.82, L.gripH + 0.035 * S],           // Symmetrical thick body start
        [L.rMax, L.totalH - 0.045 * S],                 // Thickest point of the bell bulge
        [L.rMax * 0.72, L.totalH - 0.018 * S],           // Tapering into neck
        [L.rCollar * 1.15, L.totalH - 0.008 * S],       // Narrow head neck collar
        [L.rRim * 0.95, L.totalH - 0.002 * S],          // Crown bulb flange
        [L.rRim * 0.35, L.totalH],                      // Soft domed cap
        [0, L.totalH]                                   // Seal water-tight top center
    ];

    const pinCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile(corePts, 16));
    const pinCoreMesh = makeMesh('pin_wooden_core', pinCoreGeo, matWood);
    animGroup.add(markNamedPart(pinCoreMesh));
    pinCoreGeo.dispose();

    // 2. Secondary Structure: Handle Wrap (Twine or Leather overlay to avoid raw flat surfaces)
    if (gripWrap !== 'none') {
        const wrapPts = [];
        const wrapLevels = 8;
        const startY = L.gripH * 0.15;
        const endY = L.gripH * 0.75;
        
        for (let j = 0; j <= wrapLevels; j++) {
            const ratio = j / wrapLevels;
            const y = startY + ratio * (endY - startY);
            // Evaluate radial swell corresponding to lower core profile
            const scaleFactor = 1.0 + 0.05 * Math.sin(ratio * Math.PI);
            const r = L.rGrip * scaleFactor + 0.0018 * S; // Offset outwards to prevent Z-fighting
            wrapPts.push([0, y, r]);
        }
        
        // Render a thick, rustic helical-look spiral grip via segmented tapered tube
        for (let k = 0; k < wrapLevels; k++) {
            const subPts = [wrapPts[k], wrapPts[k+1]];
            const ringGeo = makeTaperedTube(subPts, 0.0022 * S, 8, 4, { profile: 'strap' });
            const ringMesh = makeMesh(`pin_grip_ring_${k + 1}`, ringGeo, matWrap);
            animGroup.add(ringMesh);
            ringGeo.dispose();
        }
    }

    // 3. Tertiary Hardware: Shackle Ring & Metallic Banding
    // Heavy brass band reinforcement on the lower hilt section
    const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGrip * 0.96, 0.005 * S],
        [L.rGrip * 1.05, 0.008 * S],
        [L.rGrip * 1.05, 0.024 * S],
        [L.rGrip * 0.96, 0.028 * S]
    ], 12));
    const metalBand = makeMesh('pin_base_brass_band', bandGeo, matMetal);
    animGroup.add(metalBand);
    bandGeo.dispose();

    if (shackleRing) {
        // Metallic loop loop representing eyelet fixture for secondary lanyard/rigging cord
        const loopPts = [];
        const loopR = 0.012 * S;
        const centerX = 0;
        const centerY = 0.016 * S;
        const centerZ = -L.rGrip - 0.004 * S;
        
        // Build torus ring using tapered tube path mapped on local Y-Z plane
        for (let i = 0; i <= 8; i++) {
            const rad = (i / 8) * Math.PI * 2.0;
            const ly = centerY + Math.cos(rad) * loopR;
            const lz = centerZ + Math.sin(rad) * loopR;
            loopPts.push([centerX, ly, lz]);
        }
        
        const ringGeo = makeTaperedTube(loopPts, 0.0035 * S, 8, 4, { profile: 'pipe' });
        const ringMesh = makeMesh('pin_shackle_ring', ringGeo, matMetal);
        animGroup.add(ringMesh);
        ringGeo.dispose();
    }

    // Anchors & Colliders for physics engine / looting engine
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pin_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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