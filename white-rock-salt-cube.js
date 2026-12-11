// Asset: white_rock_salt_cube | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (Crafting Resource / Interactive Prop)
// A raw block of crystallised Halite salt showing organic layered cleavage planes.

export const meta = {
    id: 'white_rock_salt_cube',
    name: 'White Rock Salt Cube',
    pack: 'crafting_resource',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_ingredient'],
    sceneTags: ['rock', 'salt', 'crystal', 'mineral', 'white', 'geology', 'crafting', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.73 },
    parameters: {
        crystallinity: { type: 'select', group: 'style', default: 'geometric', options: ['raw', 'geometric', 'perfect'] },
        purityColor: { type: 'color', group: 'style', default: '' },
        facetNoise: { type: 'number', group: 'proportion', default: 0.04, min: 0.0, max: 0.08, step: 0.01 },
        hasCrystalClusters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'White Halite Cube', values: { crystallinity: 'geometric', purityColor: '', facetNoise: 0.04, hasCrystalClusters: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Salt Fragment', values: { crystallinity: 'raw', purityColor: '', facetNoise: 0.07, hasCrystalClusters: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Pristine Salt Block', values: { crystallinity: 'perfect', purityColor: '', facetNoise: 0.00, hasCrystalClusters: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Phosphorescent Halite', values: { crystallinity: 'geometric', purityColor: '#E0FFFF', facetNoise: 0.03, hasCrystalClusters: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coarse Clusters', values: { crystallinity: 'raw', purityColor: '#FFF0F5', facetNoise: 0.06, hasCrystalClusters: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gold_ore_cluster', 'crystallized_sulfur_clump', 'raw_coal_chunk', 'stylized_stone_anvil'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const crystallinity = pick(options.crystallinity, ['raw', 'geometric', 'perfect'], 'geometric');
    const purityColor = typeof options.purityColor === 'string' ? options.purityColor.trim() : '';
    const facetNoise = clamp(options.facetNoise, 0.0, 0.08, 0.04);
    const hasCrystalClusters = options.hasCrystalClusters !== undefined ? Boolean(options.hasCrystalClusters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.30, 1.0);

    setAppliedOptions({ crystallinity, purityColor, facetNoise, hasCrystalClusters, nightMode, scale: S });

    const PALETTES = {
        raw: { mineral: '#F5F5F0', core: '#EAEAE0', matrix: '#C8C4B7' },
        geometric: { mineral: '#FFFFFF', core: '#F0F8FF', matrix: '#D1D7E0' },
        perfect: { mineral: '#EEF5FB', core: '#F5FFFA', matrix: '#E6EBF3' }
    };
    const pal = PALETTES[crystallinity] || PALETTES.geometric;
    const crystalHex = resolveHex(purityColor, pal.mineral);
    const coreHex = resolveHex(purityColor, pal.core);

    const L = strictLayout({
        S,
        sizeX: 0.20 * S,
        sizeY: 0.20 * S,
        sizeZ: 0.20 * S,
        bevelR: 0.016 * S
    });

    // Materials utilizing the 5-tier roughness scale
    // Primary mineral surface: slightly translucent, semi-rough salt finish
    const matMineral = makeMat('mat_salt_mineral', 'primary_surface', {
        color: crystalHex,
        roughness: 0.38,
        metalness: 0.05,
        clearcoat: 0.25,
        clearcoatRoughness: 0.30,
        microKind: 'stone',
        aoMode: 'warm',
        aoBottom: 0.40
    });

    // Inner glowing mineral core
    const matCore = makeMat('mat_salt_core', 'emissive_core', {
        color: coreHex,
        roughness: 0.22,
        metalness: 0.0,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.20 : 0.15,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    // Muddy sedimentary matrix base
    const matMatrix = makeMat('mat_salt_matrix', 'stone_mineral', {
        color: pal.matrix,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'stone'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.crystallinity] || PALETTES.geometric;
        const mainCol = rHex(applied.purityColor, p.mineral);
        const coreCol = rHex(applied.purityColor, p.core);

        if (matByName.mat_salt_mineral) matByName.mat_salt_mineral.color.set(mainCol);
        if (matByName.mat_salt_matrix) matByName.mat_salt_matrix.color.set(p.matrix);
        if (matByName.mat_salt_core) {
            matByName.mat_salt_core.color.set(coreCol);
            setDayEmissive(matByName.mat_salt_core, coreCol, 0.15);
            setNightEmissive(matByName.mat_salt_core, coreCol, 1.20);
        }
    });

    // Base Salt Block
    const cubeGeo = makeFaceted(makeRoundedBox(L.sizeX, L.sizeY, L.sizeZ, L.bevelR, { segments: 2, smoothness: 2.15 }));
    
    // Apply slight geometric displacement noise if designated 'raw' or 'geometric'
    if (facetNoise > 0.0) {
        const posAttr = cubeGeo.attributes.position;
        for (let i = 0; i < posAttr.count; i++) {
            const px = posAttr.getX(i);
            const py = posAttr.getY(i);
            const pz = posAttr.getZ(i);
            // Deterministic displacement based on vertex spatial index
            const noise = Math.sin(px * 32.0 + py * 17.0 + pz * 29.0) * facetNoise * 0.18 * S;
            posAttr.setXYZ(i, px + noise, py + noise, pz + noise);
        }
        cubeGeo.computeVertexNormals();
    }
    
    const mainBlock = markNamedPart(makeMesh('salt_main_block', bakeConvexEdgeHighlight(cubeGeo), matMineral));
    mainBlock.position.set(0, L.sizeY * 0.5, 0);
    animGroup.add(mainBlock);
    cubeGeo.dispose();

    // Inner glowing core block inside translucent shell
    const coreGeo = makeFaceted(makeRoundedBox(L.sizeX * 0.72, L.sizeY * 0.72, L.sizeZ * 0.72, L.bevelR * 0.60, { segments: 1, smoothness: 1.5 }));
    const innerCore = makeMesh('salt_inner_core', coreGeo, matCore, false);
    innerCore.position.set(0, L.sizeY * 0.5, 0);
    animGroup.add(innerCore);
    coreGeo.dispose();

    // Base Muddy Matrix Attachment (Sedimentary Bedding)
    const baseGeo = makeFaceted(makeRoundedBox(L.sizeX * 1.08, 0.024 * S, L.sizeZ * 1.08, 0.008 * S, { segments: 1, smoothness: 1.2 }));
    const rockBase = makeMesh('salt_sedimentary_base', bakeConvexEdgeHighlight(baseGeo), matMatrix);
    rockBase.position.set(0, 0.006 * S, 0);
    animGroup.add(rockBase);
    baseGeo.dispose();

    // Optional smaller crystallised cubic cluster growths on top and sides
    if (hasCrystalClusters) {
        const clusterSpecs = [
            // { name: 'top_r', scale: 0.42, pos: [0.06, 0.20, 0.04], rot: [0.12, 0.35, -0.08] },
            // { name: 'side_l', scale: 0.32, pos: [-0.09, 0.08, 0.06], rot: [0.45, -0.15, 0.88] },
            // { name: 'back_c', scale: 0.26, pos: [-0.02, 0.12, -0.09], rot: [-0.22, 0.82, 0.14] }
        ];

        if (crystallinity === 'raw') {
            clusterSpecs.push(
                { name: 'top_r', s: 0.48, p: [0.05 * S, 0.18 * S, 0.03 * S], r: [0.15, 0.42, -0.10] },
                { name: 'side_l', s: 0.38, p: [-0.08 * S, 0.07 * S, 0.05 * S], r: [0.48, -0.20, 0.95] }
            );
        } else if (crystallinity === 'geometric') {
            clusterSpecs.push(
                { name: 'top_r', s: 0.42, p: [0.06 * S, 0.19 * S, 0.04 * S], r: [0.12, 0.35, -0.08] },
                { name: 'side_l', s: 0.32, p: [-0.09 * S, 0.08 * S, 0.06 * S], r: [0.45, -0.15, 0.88] },
                { name: 'back_c', s: 0.26, p: [-0.02 * S, 0.12 * S, -0.09 * S], r: [-0.22, 0.82, 0.14] }
            );
        } else { // perfect
            clusterSpecs.push(
                { name: 'top_r', s: 0.38, p: [0.07 * S, 0.20 * S, 0.04 * S], r: [0.0, 0.25, 0.0] },
                { name: 'back_c', s: 0.24, p: [-0.03 * S, 0.14 * S, -0.10 * S], r: [0.0, 0.78, 0.0] }
            );
        }

        clusterSpecs.forEach((spec) => {
            const clustGeo = makeFaceted(makeRoundedBox(L.sizeX * spec.s, L.sizeY * spec.s, L.sizeZ * spec.s, L.bevelR * spec.s, { segments: 1, smoothness: 2.0 }));
            const clustMesh = makeMesh(`salt_cluster_${spec.name}`, bakeConvexEdgeHighlight(clustGeo), matMineral);
            clustMesh.position.set(spec.p[0], spec.p[1], spec.p[2]);
            clustMesh.rotation.set(spec.r[0], spec.r[1], spec.r[2]);
            animGroup.add(clustMesh);
            clustGeo.dispose();
        });
    }

    addSocket('pickup_center', animGroup, [0, L.sizeY * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_salt_cube', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}