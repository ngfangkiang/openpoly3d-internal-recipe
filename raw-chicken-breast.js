// Asset: raw_chicken_breast | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A plump, glossy, fresh raw chicken breast asset styled under the vinyl_chibi Pop Mart art bible, complete with herb garnish options.

export const meta = {
    id: 'raw_chicken_breast',
    name: 'Raw Chicken Breast',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.16, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['meat', 'chicken', 'raw', 'cooking', 'food', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'common', options: ['common', 'rare', 'epic'] },
        fleshColor: { type: 'color', group: 'style', default: '' },
        thickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        garnishStyle: { type: 'select', group: 'structure', default: 'rosemary', options: ['none', 'pepper', 'rosemary'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fresh Plump Cut', values: { rarity: 'common', fleshColor: '', thickness: 1.0, garnishStyle: 'rosemary', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Fillet', values: { rarity: 'common', fleshColor: '', thickness: 0.75, garnishStyle: 'none', nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Double Breast', values: { rarity: 'epic', fleshColor: '', thickness: 1.35, garnishStyle: 'rosemary', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Marinade', values: { rarity: 'epic', fleshColor: '#FF3B6B', thickness: 1.1, garnishStyle: 'pepper', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Herb Peppered Breast', values: { rarity: 'rare', fleshColor: '#FFC8C8', thickness: 1.0, garnishStyle: 'pepper', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_chef_knife', 'iron_cast_skillet', 'golden_elixir_flask', 'wooden_cutting_board'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeImplicitBlob, makeTaperedTube, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'common');
    const fleshColor = typeof options.fleshColor === 'string' ? options.fleshColor.trim() : '';
    const thickness = clamp(options.thickness, 0.75, 1.35, 1.0);
    const garnishStyle = pick(options.garnishStyle, ['none', 'pepper', 'rosemary'], 'rosemary');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, fleshColor, thickness, garnishStyle, nightMode, scale: S });

    const PALETTES = {
        common: { flesh: '#FFD4D4', glisten: '#FFFFFF', speckle: '#6B2B28' },
        rare: { flesh: '#FFC4C4', glisten: '#FFF4F4', speckle: '#4E2125' },
        epic: { flesh: '#FFA8B6', glisten: '#FFF0F3', speckle: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.common;
    const fleshHex = resolveHex(fleshColor, pal.flesh);

    // Layout configuration matching G2 soft form proportions
    const L = strictLayout({
        S,
        breastW: 0.16 * S,
        breastL: 0.25 * S,
        breastH: 0.08 * S * thickness
    });

    // PBR Roughness spread: juicy, semi-glossy raw meat vs completely dry matte herbs
    const matFlesh = makeMat('mat_chicken_flesh', 'organic_skin', {
        color: fleshHex,
        roughness: 0.42,
        metalness: 0.04,
        aoMode: 'warm',
        aoAxis: 'y',
        aoYRange: [0, L.breastH]
    });

    const matGlisten = makeMat('mat_chicken_glisten', 'glass_clear', {
        color: pal.glisten,
        roughness: 0.12,
        metalness: 0.15,
        transparent: true,
        opacity: 0.55
    });

    const matHerb = makeMat('mat_garnish_herb', 'organic_skin', {
        color: '#2E6F40', // Rich forest green rosemary
        roughness: 0.82,
        metalness: 0.0,
        aoMode: 'cool'
    });

    const matPepper = makeMat('mat_garnish_pepper', 'stone_mineral', {
        color: '#2D3033', // Coarse black pepper
        roughness: 0.90,
        metalness: 0.05
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.rarity] || PALETTES.common;
        const meatCol = rHex(applied.fleshColor, p.flesh);
        if (matByName.mat_chicken_flesh) {
            matByName.mat_chicken_flesh.color.set(meatCol);
        }
    });

    // Step 1: Base Raw Chicken Breast using implicit soft muscle blobs
    // We compose the teardrop chicken breast using an implicit set of blended metaball primitives
    const breastGeo = makeImplicitBlob([
        // Plump center body lobe
        { op: 'add', type: 'muscle_bundle', pos: [0, L.breastH * 0.45, -0.02 * S], rx: L.breastW * 0.5, ry: L.breastH * 0.5, rz: L.breastL * 0.36, blend: 0.08 * S },
        // Tapered tail end (posterior)
        { op: 'add', type: 'muscle_bundle', pos: [-0.015 * S, L.breastH * 0.3, L.breastL * 0.38], rx: L.breastW * 0.28, ry: L.breastH * 0.32, rz: L.breastL * 0.28, blend: 0.06 * S },
        // Rounded head lobe (anterior)
        { op: 'add', type: 'muscle_bundle', pos: [0.012 * S, L.breastH * 0.52, -L.breastL * 0.32], rx: L.breastW * 0.44, ry: L.breastH * 0.48, rz: L.breastL * 0.26, blend: 0.06 * S },
        // Subtle natural flank tuck (asymmetric indentation on the side)
        { op: 'sub', type: 'muscle_bundle', pos: [-L.breastW * 0.58, L.breastH * 0.2, 0], rx: L.breastW * 0.25, ry: L.breastH * 0.4, rz: L.breastL * 0.22, blend: 0.05 * S }
    ], { resolution: 24, blend: 0.08 * S });

    const meshFlesh = makeMesh('breast_flesh_main', breastGeo, matFlesh);
    animGroup.add(markNamedPart(meshFlesh));
    breastGeo.dispose();

    // Step 2: High-gloss watery glaze layer over top for realistic raw moisture
    const glistenGeo = makeImplicitBlob([
        // Slightly flattened cap replicating the upper surface
        { op: 'add', type: 'muscle_bundle', pos: [0, L.breastH * 0.52, -0.01 * S], rx: L.breastW * 0.44, ry: L.breastH * 0.4, rz: L.breastL * 0.34, blend: 0.06 * S },
        { op: 'add', type: 'muscle_bundle', pos: [0.008 * S, L.breastH * 0.56, -L.breastL * 0.28], rx: L.breastW * 0.38, ry: L.breastH * 0.38, rz: L.breastL * 0.22, blend: 0.05 * S }
    ], { resolution: 20, blend: 0.06 * S });

    const meshGlisten = makeMesh('breast_glisten_layer', glistenGeo, matGlisten, false);
    meshGlisten.position.y += 0.002 * S; // Offset slightly upwards to seal without Z-fighting
    meshGlisten.scale.set(0.98, 1.02, 0.98);
    animGroup.add(meshGlisten);
    glistenGeo.dispose();

    // Step 3: Optional Garnishing (Tertiary layer detail)
    if (garnishStyle === 'rosemary') {
        // Main structural twig stem
        const stemPts = [
            [-0.01 * S, L.breastH + 0.004 * S, -0.08 * S],
            [0.015 * S, L.breastH + 0.008 * S, -0.01 * S],
            [-0.005 * S, L.breastH + 0.005 * S, 0.06 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, 0.004 * S, 8, 4, { profile: 'round' });
        const stemMesh = makeMesh('garnish_rosemary_stem', stemGeo, matHerb);
        animGroup.add(stemMesh);
        stemGeo.dispose();

        // Radiating needles branching off stem
        const needleGeo = new THREE.ConeGeometry(0.003 * S, 0.035 * S, 5);
        needleGeo.rotateX(Math.PI / 2); // Align cone along Z-axis
        
        const needleLocs = [
            { pos: [-0.005 * S, L.breastH + 0.006 * S, -0.07 * S], rot: [0.3, 0.4, 0.5] },
            { pos: [-0.012 * S, L.breastH + 0.005 * S, -0.05 * S], rot: [0.2, -0.6, -0.2] },
            { pos: [0.008 * S, L.breastH + 0.007 * S, -0.03 * S], rot: [-0.3, 0.8, 0.1] },
            { pos: [0.014 * S, L.breastH + 0.009 * S, 0.01 * S], rot: [0.1, -0.7, 0.3] },
            { pos: [-0.004 * S, L.breastH + 0.006 * S, 0.03 * S], rot: [-0.2, 0.5, -0.4] }
        ];

        needleLocs.forEach((loc, index) => {
            const needleMesh = makeMesh(`garnish_rosemary_needle_${index + 1}`, needleGeo, matHerb);
            needleMesh.position.fromArray(loc.pos);
            needleMesh.rotation.fromArray(loc.rot);
            animGroup.add(needleMesh);
        });
        needleGeo.dispose();
    } else if (garnishStyle === 'pepper') {
        // Scattering of crushed raw pepper seeds across the face
        const pepperGeo = bakeConvexEdgeHighlight(new THREE.DodecahedronGeometry(0.005 * S, 0));
        
        const pepperLocs = [
            [-0.03 * S, L.breastH + 0.002 * S, -0.06 * S],
            [0.02 * S, L.breastH + 0.003 * S, -0.08 * S],
            [-0.01 * S, L.breastH + 0.003 * S, -0.02 * S],
            [0.03 * S, L.breastH + 0.004 * S, 0.02 * S],
            [-0.02 * S, L.breastH + 0.002 * S, 0.04 * S],
            [0.01 * S, L.breastH + 0.003 * S, 0.06 * S]
        ];

        pepperLocs.forEach((pos, index) => {
            const pepMesh = makeMesh(`garnish_pepper_seed_${index + 1}`, pepperGeo, matPepper);
            pepMesh.position.fromArray(pos);
            pepMesh.rotation.set(Math.random(), Math.random(), Math.random());
            animGroup.add(pepMesh);
        });
        pepperGeo.dispose();
    }

    // Required Loot Sockets & Physical Colliders
    addSocket('pickup_center', animGroup, [0, L.breastH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_chicken_breast', type: 'box', parentNode: animGroup, layer: 'pickup' });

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