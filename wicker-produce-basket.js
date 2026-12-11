// Asset: wicker_produce_basket | Pack: farm | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wicker_produce_basket',
    name: 'Wicker Produce Basket',
    pack: 'farm',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor_or_table', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['container', 'produce_holder', 'harvest_display'],
    sceneTags: ['basket', 'wicker', 'produce', 'farm', 'harvest', 'food', 'rustic', 'cozy_artisan_wood'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 40, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'natural_straw', options: ['natural_straw', 'dark_willow', 'weathered_ash'] },
        produceType: { type: 'select', group: 'structure', default: 'mixed_harvest', options: ['mixed_harvest', 'apples_only', 'empty_basket'] },
        handleStyle: { type: 'select', group: 'structure', default: 'overhead_arch', options: ['overhead_arch', 'double_ear', 'no_handle'] },
        basketDepth: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.04 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.10 }
    },
    presets: {
        default_hero: { label: 'Natural Harvest Basket', values: { colorway: 'natural_straw', produceType: 'mixed_harvest', handleStyle: 'overhead_arch', basketDepth: 0.28, scale: 1.0 } },
        compact_min: { label: 'Empty Berry Punnet', values: { colorway: 'natural_straw', produceType: 'empty_basket', handleStyle: 'no_handle', basketDepth: 0.22, scale: 0.85 } },
        grand_max: { label: 'Grand Orchard Basket', values: { colorway: 'dark_willow', produceType: 'apples_only', handleStyle: 'double_ear', basketDepth: 0.36, scale: 1.15 } },
        night_or_state: { label: 'Twilight Farmer Harvest', values: { colorway: 'weathered_ash', produceType: 'mixed_harvest', handleStyle: 'overhead_arch', basketDepth: 0.30, scale: 1.0 } },
        alt_silhouette: { label: 'Rustic Display Basket', values: { colorway: 'dark_willow', produceType: 'empty_basket', handleStyle: 'double_ear', basketDepth: 0.28, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'farm_scarecrow', 'wooden_pitchfork', 'stylized_fruit_crate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['natural_straw', 'dark_willow', 'weathered_ash'], 'natural_straw');
    const produceType = pick(options.produceType, ['mixed_harvest', 'apples_only', 'empty_basket'], 'mixed_harvest');
    const handleStyle = pick(options.handleStyle, ['overhead_arch', 'double_ear', 'no_handle'], 'overhead_arch');
    const basketDepth = clamp(options.basketDepth, 0.22, 0.36, 0.28);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, produceType, handleStyle, basketDepth, scale: S });

    const PALETTES = {
        natural_straw: { wicker: '#C29B63', border: '#A67D46', cloth: '#EAD5C3', appleRed: '#C93B4B', pearGreen: '#7BA43B' },
        dark_willow: { wicker: '#6D4A31', border: '#4E311B', cloth: '#C05A46', appleRed: '#B82E3D', pearGreen: '#668F30' },
        weathered_ash: { wicker: '#858990', border: '#60646B', cloth: '#587D8E', appleRed: '#A32835', pearGreen: '#5A802B' }
    };
    const pal = PALETTES[colorway] || PALETTES.natural_straw;

    const L = strictLayout({
        S,
        radiusBot: 0.18 * S,
        radiusTop: 0.26 * S,
        basketH: basketDepth * S,
        wallThick: 0.016 * S,
        rimThick: 0.022 * S
    });

    // PBR Roughness & Metalness setup
    const matWicker = makeMat('mat_basket_wicker', 'wood_natural', {
        color: pal.wicker,
        roughness: 0.82,
        metalness: 0.02,
        microTexture: true,
        microKind: 'woven_basket',
        normalScale: 1.2
    });

    const matBorder = makeMat('mat_basket_border', 'wood_natural', {
        color: pal.border,
        roughness: 0.76,
        metalness: 0.03
    });

    const matCloth = makeMat('mat_basket_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.90,
        metalness: 0.01,
        microTexture: true,
        microKind: 'cloth'
    });

    const matApple = makeMat('mat_basket_apple', 'primary_surface', {
        color: pal.appleRed,
        roughness: 0.32,
        metalness: 0.05,
        surfaceFinish: 'satin'
    });

    const matPear = makeMat('mat_basket_pear', 'primary_surface', {
        color: pal.pearGreen,
        roughness: 0.44,
        metalness: 0.02,
        surfaceFinish: 'matte'
    });

    registerStyleUpdater((applied, { matByName }) => {
        const p = PALETTES[applied.colorway] || PALETTES.natural_straw;
        if (matByName.mat_basket_wicker) matByName.mat_basket_wicker.color.set(p.wicker);
        if (matByName.mat_basket_border) matByName.mat_basket_border.color.set(p.border);
        if (matByName.mat_basket_cloth) matByName.mat_basket_cloth.color.set(p.cloth);
    });

    // 1. Basket Outer Wall (Double-walled profile using lathe)
    const basketProfile = [
        [0, 0],                                                           // Center bottom
        [L.radiusBot - L.wallThick, 0],                                    // Inner bottom corner
        [L.radiusTop - L.wallThick, L.basketH - L.wallThick],              // Inner rim corner
        [L.radiusTop, L.basketH - L.wallThick],                            // Outer rim corner
        [L.radiusTop, L.basketH],                                          // Top rim edge
        [L.radiusBot, 0.01 * S],                                           // Outer wall bottom
        [0, 0]                                                            // Close watertight
    ];
    
    const wallGeo = makeLatheProfile(basketProfile, 24);
    const wallMesh = markNamedPart(makeMesh('basket_wall', wallGeo, matWicker));
    animGroup.add(wallMesh);

    // 2. Wicker Rim Binding (Sturdy rim)
    const rimGeo = makeLatheProfile([
        [L.radiusTop - L.wallThick * 1.5, L.basketH - 0.01 * S],
        [L.radiusTop + L.rimThick * 0.5, L.basketH - 0.01 * S],
        [L.radiusTop + L.rimThick * 0.5, L.basketH + L.rimThick],
        [L.radiusTop - L.wallThick * 1.5, L.basketH + L.rimThick],
        [L.radiusTop - L.wallThick * 1.5, L.basketH - 0.01 * S]
    ], 24);
    const rimMesh = makeMesh('basket_rim', rimGeo, matBorder);
    animGroup.add(rimMesh);

    // 3. Optional Decorative Cloth Liner
    if (produceType !== 'empty_basket') {
        const linerGeo = makeLatheProfile([
            [0, L.wallThick],
            [L.radiusBot - L.wallThick * 1.1, L.wallThick],
            [L.radiusTop - L.wallThick * 1.1, L.basketH - L.wallThick * 1.5],
            [L.radiusTop + 0.01 * S, L.basketH - 0.02 * S],
            [L.radiusTop - L.wallThick * 1.1, L.basketH - 0.05 * S]
        ], 24);
        const linerMesh = makeMesh('basket_cloth_liner', linerGeo, matCloth);
        animGroup.add(linerMesh);
    }

    // 4. Handles Configuration
    if (handleStyle === 'overhead_arch') {
        // High overhead wicker handle arching from -X to +X
        const handlePts = [];
        const steps = 16;
        const archHeight = L.basketH + 0.28 * S;
        const widthW = L.radiusTop + 0.02 * S;
        
        for (let i = 0; i <= steps; i++) {
            const theta = (i / steps) * Math.PI;
            const hx = Math.cos(theta) * widthW;
            const hy = Math.sin(theta) * archHeight + (L.basketH * 0.5);
            handlePts.push([hx, hy, 0]);
        }
        
        const handleGeo = makeTaperedTube(handlePts, 0.016 * S, 16, 8, { profile: 'round' });
        const handleMesh = makeMesh('basket_overhead_handle', handleGeo, matBorder);
        animGroup.add(handleMesh);

        // Handle wraps/attachments
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const wrapGeo = makeLatheProfile([
                [0.018 * S, 0],
                [0.024 * S, 0.02 * S],
                [0.024 * S, 0.06 * S],
                [0.018 * S, 0.08 * S],
                [0, 0.08 * S]
            ], 8);
            const wrapMesh = makeMesh(`basket_handle_wrap_${sideTag}`, wrapGeo, matBorder);
            wrapMesh.position.set(sgn * widthW, L.basketH - 0.04 * S, 0);
            wrapMesh.rotation.z = sgn * (Math.PI * 0.5);
            animGroup.add(wrapMesh);
        }
    } else if (handleStyle === 'double_ear') {
        // Double ear grips on left and right rim sides
        for (const sgn of [-1, 1]) {
            const sideTag = sgn > 0 ? 'l' : 'r';
            const earPts = [
                [sgn * (L.radiusTop - 0.01 * S), L.basketH - 0.02 * S, -0.06 * S],
                [sgn * (L.radiusTop + 0.06 * S), L.basketH - 0.01 * S, -0.03 * S],
                [sgn * (L.radiusTop + 0.06 * S), L.basketH - 0.01 * S, 0.03 * S],
                [sgn * (L.radiusTop - 0.01 * S), L.basketH - 0.02 * S, 0.06 * S]
            ];
            const earGeo = makeTaperedTube(earPts, 0.012 * S, 8, 6, { profile: 'round' });
            const earMesh = makeMesh(`basket_ear_handle_${sideTag}`, earGeo, matBorder);
            animGroup.add(earMesh);
        }
    }

    // 5. Produce Loot Placement (Stacked Apples and Pears)
    if (produceType === 'apples_only' || produceType === 'mixed_harvest') {
        const produceGroup = makeOffsetGroup(animGroup, 'produce_content_group');
        
        // Analytical coordinate offsets for shingled stacked fruit layers
        const items = [
            // Layer 1 (Bottom foundation)
            { x: -0.07 * S, y: 0.06 * S, z: -0.07 * S, scale: 0.048 * S, type: 'apple' },
            { x: 0.07 * S, y: 0.06 * S, z: -0.07 * S, scale: 0.050 * S, type: 'apple' },
            { x: -0.07 * S, y: 0.06 * S, z: 0.07 * S, scale: 0.046 * S, type: 'apple' },
            { x: 0.07 * S, y: 0.06 * S, z: 0.07 * S, scale: 0.052 * S, type: 'apple' },
            { x: 0, y: 0.06 * S, z: 0, scale: 0.049 * S, type: 'apple' },

            // Layer 2 (Middle layer)
            { x: -0.06 * S, y: 0.14 * S, z: 0, scale: 0.048 * S, type: 'apple' },
            { x: 0.06 * S, y: 0.14 * S, z: 0, scale: 0.052 * S, type: 'apple' },
            { x: 0, y: 0.14 * S, z: -0.06 * S, scale: 0.046 * S, type: 'apple' },
            { x: 0, y: 0.14 * S, z: 0.06 * S, scale: 0.050 * S, type: 'apple' },

            // Layer 3 (Top crown)
            { x: -0.02 * S, y: 0.22 * S, z: -0.02 * S, scale: 0.048 * S, type: 'apple' },
            { x: 0.02 * S, y: 0.22 * S, z: 0.02 * S, scale: 0.050 * S, type: 'apple' }
        ];

        // Replace top layers with pears if "mixed_harvest" is selected
        if (produceType === 'mixed_harvest') {
            items[5].type = 'pear';
            items[6].type = 'pear';
            items[9].type = 'pear';
        }

        items.forEach((item, idx) => {
            let itemMesh;
            if (item.type === 'apple') {
                // Apple sculpt using SmoothBlob with organic micro variations
                const appleGeo = makeSmoothBlob(item.scale, {
                    wSeg: 12,
                    hSeg: 10,
                    amp: 0.08,
                    freq: 3,
                    scaleY: 1.05,
                    seed: idx
                });
                itemMesh = makeMesh(`produce_apple_${idx}`, appleGeo, matApple);
                
                // Add tiny brown apple stem
                const stemPts = [
                    [0, item.scale * 0.95, 0],
                    [0.005 * S, item.scale * 1.25, 0.005 * S]
                ];
                const stemGeo = makeTaperedTube(stemPts, [0.004 * S, 0.002 * S], 4, 4);
                const stemMesh = makeMesh(`produce_apple_stem_${idx}`, stemGeo, matBorder);
                itemMesh.add(stemMesh);
            } else {
                // Pear sculpt utilizing tapered/stretched top shape
                const pearGeo = makeSmoothBlob(item.scale, {
                    wSeg: 12,
                    hSeg: 12,
                    amp: 0.05,
                    freq: 4,
                    scaleX: 0.88,
                    scaleY: 1.35,
                    scaleZ: 0.88,
                    seed: idx
                });
                itemMesh = makeMesh(`produce_pear_${idx}`, pearGeo, matPear);

                // Add tilted pear stem
                const stemPts = [
                    [0, item.scale * 1.15, 0],
                    [-0.006 * S, item.scale * 1.45, 0.008 * S]
                ];
                const stemGeo = makeTaperedTube(stemPts, [0.004 * S, 0.002 * S], 4, 4);
                const stemMesh = makeMesh(`produce_pear_stem_${idx}`, stemGeo, matBorder);
                itemMesh.add(stemMesh);
            }

            // Tilt organically to prevent perfect alignments
            const rx = (Math.sin(idx * 1.7) * 12 * Math.PI) / 180;
            const ry = (Math.cos(idx * 2.3) * 180 * Math.PI) / 180;
            const rz = (Math.cos(idx * 1.1) * 12 * Math.PI) / 180;

            itemMesh.position.set(item.x, item.y, item.z);
            itemMesh.rotation.set(rx, ry, rz);
            produceGroup.add(itemMesh);
        });
    }

    // Sockets for stacking options inside the basket or on the rim
    addSocket('interior_socket', animGroup, [0, L.basketH * 0.45, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('top_stack', animGroup, [0, L.basketH, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });

    // Precise box collider covering the basket limits
    addAutoCollider(animGroup, { name: 'col_basket_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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