// Asset: stylized_monstera_cluster | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Micro-Vinyl Chibi Miniature Diorama

export const meta = {
    id: 'stylized_monstera_cluster',
    name: 'Stylized Monstera Leaf Cluster',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_interaction', 'loot_shelter'],
    sceneTags: ['nature', 'monstera', 'leaf', 'plant', 'tropical', 'ground_scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lush_tropical', options: ['lush_tropical', 'autumn_amber', 'neon_bioluminescence'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 0.9, min: 0.7, max: 1.1, step: 0.1 },
        leafCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 8, step: 1 },
        hasPlinth: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Lush Tropical Monstera', values: { colorway: 'lush_tropical', accentColor: '', foliageSpread: 0.9, leafCount: 5, hasPlinth: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sprout Cluster', values: { colorway: 'lush_tropical', accentColor: '', foliageSpread: 0.7, leafCount: 3, hasPlinth: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Jungle Canopy Shrub', values: { colorway: 'lush_tropical', accentColor: '', foliageSpread: 1.1, leafCount: 8, hasPlinth: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Wilds', values: { colorway: 'neon_bioluminescence', accentColor: '#00E5FF', foliageSpread: 0.9, leafCount: 6, hasPlinth: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Autumn Monstera', values: { colorway: 'autumn_amber', accentColor: '#FF9E2C', foliageSpread: 1.0, leafCount: 5, hasPlinth: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_banana_shrub', 'exotic_jungle_fern', 'ancient_mossy_boulder', 'tropical_plinth_soil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Resolve Knobs & Options
    const colorway = pick(options.colorway, ['lush_tropical', 'autumn_amber', 'neon_bioluminescence'], 'lush_tropical');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.7, 1.1, 0.9);
    const leafCount = clamp(options.leafCount, 3, 8, 5);
    const hasPlinth = options.hasPlinth !== undefined ? Boolean(options.hasPlinth) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, foliageSpread, leafCount, hasPlinth, nightMode, scale: S });

    // 2. Color Way & Palette Definition
    const PALETTES = {
        lush_tropical: { leafPrimary: '#2E6F40', leafSecondary: '#56A846', stalk: '#3B8C5A', soil: '#4E3629', glow: '#56A846' },
        autumn_amber: { leafPrimary: '#D4A24C', leafSecondary: '#E2C285', stalk: '#9C6B3F', soil: '#4A3225', glow: '#FF9E2C' },
        neon_bioluminescence: { leafPrimary: '#123B30', leafSecondary: '#1C5E4C', stalk: '#0E3A2F', soil: '#241D30', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.lush_tropical;
    const glowHex = resolveHex(accentColor, pal.glow);

    // 3. Exact strictLayout Design Sizes
    const L = strictLayout({
        S,
        plinthRadius: 0.65 * S,
        plinthH: 0.12 * S,
        stalkThickness: 0.035 * S,
        stalkMaxLen: 0.68 * S,
        leafW: 0.32 * S,
        leafL: 0.44 * S,
        leafThick: 0.016 * S
    });

    // 4. Material Setup with PBR Roughness Spread (G2 pop-mart vinyl look)
    const matLeaf = makeMat('mat_monstera_leaf', 'organic_skin', {
        color: pal.leafSecondary,
        roughness: 0.48, // Smooth glossy vinyl
        metalness: 0.04,
        microKind: 'rubber'
    });
    const matStalk = makeMat('mat_monstera_stalk', 'organic_skin', {
        color: pal.stalk,
        roughness: 0.52,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matSoil = makeMat('mat_monstera_soil', 'primary_surface', {
        color: pal.soil,
        roughness: 0.88, // Rough soil contrast
        metalness: 0.01
    });
    const matStone = makeMat('mat_monstera_plinth', 'stone_mineral', {
        color: '#656D78',
        roughness: 0.82,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_monstera_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.22,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.6 : 0.0,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    // Style updater for instant engine updates
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lush_tropical;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_monstera_leaf) matByName.mat_monstera_leaf.color.set(p.leafSecondary);
        if (matByName.mat_monstera_stalk) matByName.mat_monstera_stalk.color.set(p.stalk);
        if (matByName.mat_monstera_soil) matByName.mat_monstera_soil.color.set(p.soil);
        if (matByName.mat_monstera_glow) {
            matByName.mat_monstera_glow.color.set(g);
            setDayEmissive(matByName.mat_monstera_glow, g, 0.0);
            setNightEmissive(matByName.mat_monstera_glow, g, applied.nightMode ? 1.6 : 0.0);
        }
    });

    // 5. Build Base Plinth and Soil Mound
    let rootY = 0;
    if (hasPlinth) {
        // Rounded diorama stone base
        const plinthPts = [
            [0, -L.plinthH * 0.5],
            [L.plinthRadius, -L.plinthH * 0.5],
            [L.plinthRadius, L.plinthH * 0.2],
            [L.plinthRadius - 0.04 * S, L.plinthH * 0.5],
            [0, L.plinthH * 0.5]
        ];
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile(plinthPts, 24));
        const plinthMesh = markNamedPart(makeMesh('monstera_plinth', plinthGeo, matStone));
        plinthMesh.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinthMesh);
        plinthGeo.dispose();

        // Rounded soil mound
        const soilPts = [
            [0, 0],
            [L.plinthRadius - 0.03 * S, 0],
            [L.plinthRadius - 0.12 * S, 0.05 * S],
            [0, 0.09 * S]
        ];
        const soilGeo = makeLatheProfile(soilPts, 20);
        const soilMesh = makeMesh('monstera_soil_mound', soilGeo, matSoil);
        soilMesh.position.set(0, L.plinthH - 0.01 * S, 0);
        animGroup.add(soilMesh);
        soilGeo.dispose();

        rootY = L.plinthH + 0.05 * S;
    }

    // 6. Sculpt a Stylized Monstera Leaf Geometry (Procedural Beveled Extrude with Cuts/Fenestrations)
    // Leaf profile in 2D facing forward, centered along stem Y-axis
    const leafShapePts = [
        [0, 0],                            // Stem base attaching point
        [0.08 * S, 0.06 * S],
        [0.18 * S, 0.12 * S],
        [0.06 * S, 0.16 * S],              // First narrow cut-in fenestration
        [0.26 * S, 0.22 * S],
        [0.12 * S, 0.26 * S],              // Second deep cutout
        [0.32 * S, 0.32 * S],              // Wide belly width
        [0.18 * S, 0.36 * S],              // Third deep cutout
        [0.24 * S, 0.42 * S],
        [0, L.leafL],                      // Sharp tip
        [-0.24 * S, 0.42 * S],
        [-0.18 * S, 0.36 * S],
        [-0.32 * S, 0.32 * S],
        [-0.12 * S, 0.26 * S],
        [-0.26 * S, 0.22 * S],
        [-0.06 * S, 0.16 * S],
        [-0.18 * S, 0.12 * S],
        [-0.08 * S, 0.06 * S]
    ];
    
    // Extrude the leaf 2D profile with stylized vinyl bevels
    const leafGeo = makeBeveledExtrude(leafShapePts, L.leafThick, 0.014 * S, {
        axis: 'z',
        cornerRadius: 0.016 * S,
        bevelSegments: 2,
        smoothBevel: true
    });

    // Small glowing organic dots embedded on leaf surface (for Bioluminescence)
    const glowDotGeo = makeRoundedBox(0.015 * S, 0.015 * S, 0.008 * S, 0.004 * S, 1, 2.5);

    // 7. Procedural Distribution of Plant Stalks and Foliage
    // Distribute stalks in a spiraling organic crown
    for (let i = 0; i < leafCount; i++) {
        const t = i / leafCount;
        const angle = t * Math.PI * 2 + 0.25;
        const radiusOffset = 0.08 * S + t * 0.06 * S;

        // Leaf and stalk scale/length drops slightly towards the outer younger leaves
        const leafScale = (0.88 + Math.sin(t * Math.PI) * 0.15) * foliageSpread;
        const stalkLen = L.stalkMaxLen * (0.8 + (1.0 - t) * 0.25) * leafScale;

        // Base of the stalk
        const stalkBaseX = Math.cos(angle) * radiusOffset;
        const stalkBaseZ = Math.sin(angle) * radiusOffset;

        // Path points for curved organic stalks (S-bend / arching out)
        const stalkMidX = Math.cos(angle) * (radiusOffset + stalkLen * 0.38);
        const stalkMidZ = Math.sin(angle) * (radiusOffset + stalkLen * 0.38);
        const stalkMidY = rootY + stalkLen * 0.42;

        const stalkTipX = Math.cos(angle) * (radiusOffset + stalkLen * 0.64);
        const stalkTipZ = Math.sin(angle) * (radiusOffset + stalkLen * 0.64);
        const stalkTipY = rootY + stalkLen * 0.72;

        const stalkPath = [
            new THREE.Vector3(stalkBaseX, rootY - 0.03 * S, stalkBaseZ),
            new THREE.Vector3(stalkMidX, stalkMidY, stalkMidZ),
            new THREE.Vector3(stalkTipX, stalkTipY, stalkTipZ)
        ];

        // Extrude tapered thick vinyl stalks
        const stalkPoints = stalkPath.map(p => [p.x, p.y, p.z]);
        const stalkGeo = K.makeTaperedTube(stalkPoints, [L.stalkThickness, L.stalkThickness * 0.85, L.stalkThickness * 0.65], 8, 6, {
            profile: 'round',
            capEnds: true
        });

        const stalkMesh = makeMesh(`monstera_stalk_${i}`, stalkGeo, matStalk);
        animGroup.add(stalkMesh);

        // Mount the sculpted leaf onto the end of the stalk path
        const leafGroup = K.makeGroup(`monstera_leaf_group_${i}`);
        leafGroup.position.set(stalkTipX, stalkTipY, stalkTipZ);

        // Determine organic orientation facing outward and tilted down gracefully
        const leafMesh = makeMesh(`monstera_leaf_mesh_${i}`, leafGeo, matLeaf);
        
        // Face outwards: tangent rotation
        const yaw = -angle - Math.PI * 0.5;
        leafMesh.rotation.y = yaw;
        leafMesh.rotation.x = 0.55;  // Droop down
        leafMesh.rotation.z = (Math.random() - 0.5) * 0.25; // Playful slight random tilt
        leafMesh.scale.set(leafScale, leafScale, leafScale);

        // Append glowing biological nodes on the leaves for Neon/Bioluminescent state
        if (colorway === 'neon_bioluminescence') {
            for (const [dotX, dotY] of [[0.08 * S, 0.18 * S], [-0.1 * S, 0.28 * S], [0.06 * S, 0.34 * S]]) {
                const dot = makeMesh(`leaf_glow_dot_${i}_${dotX}_${dotY}`, glowDotGeo, matGlow);
                dot.position.set(dotX * leafScale, dotY * leafScale, 0.012 * S);
                dot.rotation.x = -0.1;
                leafMesh.add(dot);
            }
        }

        leafGroup.add(leafMesh);
        animGroup.add(leafGroup);
    }

    // Clean up template geometries
    leafGeo.dispose();
    glowDotGeo.dispose();

    // 8. Setup Interactive Sockets and Colliders
    // Central socket for plants interaction/loot spawn or bug spawn
    addSocket('nature_nest', animGroup, [0, rootY + 0.35 * S, 0], [0, 0, 0], { accepts: ['pickup_loot', 'bug_spawn'] });
    
    // Watertight box collider wrapping the plant cluster bounds
    addAutoCollider(animGroup, { name: 'col_monstera_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}