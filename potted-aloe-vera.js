// Asset: potted_aloe_vera | Pack: nature | OpenPoly3D V1.0 Recipe
// Description: A beautifully stylized vinyl potted aloe vera with plump succulent fleshy leaves, thick ridges, and a clean glazed geometric ceramic pot sitting on a warm cedar wood coaster.

export const meta = {
    id: 'potted_aloe_vera',
    name: 'Potted Aloe Vera',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_foliage', 'interior_decoration', 'equippable_sockets'],
    sceneTags: ['plant', 'aloe_vera', 'succulent', 'pot', 'interior', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'desert_terracotta', options: ['desert_terracotta', 'jade_glaze', 'coastal_teal'] },
        potAccentColor: { type: 'color', group: 'style', default: '' },
        growthStage: { type: 'select', group: 'structure', default: 'mature', options: ['young_sprout', 'mature', 'wild_overgrowth'] },
        leafCount: { type: 'number', group: 'structure', default: 9, min: 5, max: 14, step: 1 },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.05 },
        potScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glazed Terracotta Aloe', values: { colorway: 'desert_terracotta', potAccentColor: '', growthStage: 'mature', leafCount: 9, foliageSpread: 1.15, potScale: 1.0, scale: 1.0 } },
        compact_min: { label: 'Cute Tabletop Sprout', values: { colorway: 'jade_glaze', potAccentColor: '', growthStage: 'young_sprout', leafCount: 5, foliageSpread: 0.85, potScale: 0.80, scale: 0.80 } },
        grand_max: { label: 'Lush Wild Overgrowth', values: { colorway: 'coastal_teal', potAccentColor: '', growthStage: 'wild_overgrowth', leafCount: 14, foliageSpread: 1.45, potScale: 1.20, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Night Garden', values: { colorway: 'jade_glaze', potAccentColor: '#00FFCC', growthStage: 'mature', leafCount: 10, foliageSpread: 1.20, potScale: 1.0, scale: 1.0 } },
        alt_silhouette: { label: 'Slender Teal Ceramic', values: { colorway: 'coastal_teal', potAccentColor: '#FF6F59', growthStage: 'mature', leafCount: 8, foliageSpread: 1.05, potScale: 1.10, scale: 1.0 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_dungeon_arch_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
        makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, drawCivilizationMotif, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['desert_terracotta', 'jade_glaze', 'coastal_teal'], 'desert_terracotta');
    const potAccentColor = typeof options.potAccentColor === 'string' ? options.potAccentColor.trim() : '';
    const growthStage = pick(options.growthStage, ['young_sprout', 'mature', 'wild_overgrowth'], 'mature');
    const leafCount = clamp(options.leafCount, 5, 14, 9);
    const foliageSpread = clamp(options.foliageSpread, 0.85, 1.45, 1.15);
    const potScale = clamp(options.potScale, 0.80, 1.25, 1.0);
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, potAccentColor, growthStage, leafCount, foliageSpread, potScale, scale: S });

    // 60-30-10 Color Schemes
    const PALETTES = {
        desert_terracotta: { pot: '#D87A56', rim: '#B85E3B', saucer: '#5C382A', leafTip: '#81C784', leafBase: '#2E7D32', accent: '#E2C285' },
        jade_glaze: { pot: '#4DB6AC', rim: '#00897B', saucer: '#004D40', leafTip: '#A5D6A7', leafBase: '#1B5E20', accent: '#FF9E2C' },
        coastal_teal: { pot: '#00838F', rim: '#006064', saucer: '#4E342E', leafTip: '#C8E6C9', leafBase: '#33691E', accent: '#FF7043' }
    };
    const pal = PALETTES[colorway] || PALETTES.desert_terracotta;
    const accentHex = resolveHex(potAccentColor, pal.accent);

    const L = strictLayout({
        S,
        coasterW: 1.05 * potScale * S, coasterH: 0.08 * S, coasterD: 1.05 * potScale * S,
        potR: 0.44 * potScale * S, potH: 0.68 * potScale * S,
        soilDepth: 0.06 * potScale * S,
        baseLeafW: 0.11 * S, baseLeafThick: 0.045 * S
    });

    // Material definitions following 5-tier roughness ladder
    const matCoaster = makeMat('mat_coaster', 'wood_natural', { color: '#8D6E63', roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matPot = makeMat('mat_pot', 'primary_surface', { color: pal.pot, roughness: 0.18, metalness: 0.05, surfaceFinish: 'glossy' });
    const matRim = makeMat('mat_pot_rim', 'secondary_trim', { color: pal.rim, roughness: 0.24, metalness: 0.08, surfaceFinish: 'glossy' });
    const matSoil = makeMat('mat_soil', 'stone_mineral', { color: '#3E2723', roughness: 0.90, metalness: 0.01 });
    const matLeaf = makeMat('mat_leaf', 'organic_skin', { color: pal.leafBase, roughness: 0.62, metalness: 0.03, aoMode: 'cool', aoBottom: 0.35 });
    const matSpines = makeMat('mat_spines', 'metal_hardware', { color: '#FFF3E0', roughness: 0.45, metalness: 0.10 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.colorway] || PALETTES.desert_terracotta;
        if (matByName.mat_pot) matByName.mat_pot.color.set(p.pot);
        if (matByName.mat_pot_rim) matByName.mat_pot_rim.color.set(p.rim);
        if (matByName.mat_leaf) matByName.mat_leaf.color.set(p.leafBase);
    });

    // Tier 1: Coaster & Base
    const coaster = markNamedPart(makeMesh('aloe_coaster', makeRoundedBox(L.coasterW, L.coasterH, L.coasterD, 0.03 * S, 2, 2.5), matCoaster));
    coaster.position.set(0, L.coasterH * 0.5, 0);
    animGroup.add(coaster);

    // Tier 2: Lathed Glazed Pot Profile
    const potY0 = L.coasterH - 0.005 * S;
    const potPairs = [
        [0, potY0],
        [L.potR * 0.74, potY0],
        [L.potR * 0.88, potY0 + L.potH * 0.24],
        [L.potR * 0.96, potY0 + L.potH * 0.72],
        [L.potR, potY0 + L.potH - 0.14 * S],
        [L.potR * 1.05, potY0 + L.potH - 0.14 * S], // Flaired Rim start
        [L.potR * 1.08, potY0 + L.potH],
        [L.potR * 0.98, potY0 + L.potH],
        [L.potR * 0.92, potY0 + L.potH - 0.08 * S], // Rim interior wall
        [L.potR * 0.88, potY0 + L.potH - 0.15 * S], // Inner shelf
        [0, potY0 + L.potH - 0.15 * S]
    ];
    const potGeo = bakeConvexEdgeHighlight(makeLatheProfile(potPairs, 24));
    const potMesh = markNamedPart(makeMesh('aloe_pot', potGeo, matPot));
    animGroup.add(potMesh);

    // Tier 2b: Contrast Rim Detail
    const rimPairs = [
        [L.potR, potY0 + L.potH - 0.14 * S],
        [L.potR * 1.05, potY0 + L.potH - 0.14 * S],
        [L.potR * 1.08, potY0 + L.potH],
        [L.potR * 0.98, potY0 + L.potH],
        [L.potR * 0.92, potY0 + L.potH - 0.08 * S],
        [L.potR, potY0 + L.potH - 0.14 * S]
    ];
    const rimMesh = makeMesh('aloe_pot_rim', makeLatheProfile(rimPairs, 24), matRim);
    animGroup.add(rimMesh);

    // Soil Bed
    const soilY = potY0 + L.potH - 0.15 * S;
    const soilGeo = makeRoundedBox(L.potR * 1.76, L.soilDepth, L.potR * 1.76, 0.02 * S, 1, 2.5, 0.90);
    const soilMesh = makeMesh('aloe_soil', soilGeo, matSoil);
    soilMesh.position.set(0, soilY + L.soilDepth * 0.5, 0);
    animGroup.add(soilMesh);

    // Dynamic Motif Badge on Glazed Surface
    const motifMat = makeCanvasDecal('mat_aloe_badge', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', { bgColor: pal.saucer, primaryColor: accentHex, accentColor: pal.rim });
    }, { width: 256, height: 256, roughness: 0.20, metalness: 0.10, transparent: true });
    mountSurfaceDecal('aloe_pot_badge', potMesh, motifMat, [0.32 * S, 0.32 * S], { face: '+z', offsetUV: [0, -0.12 * S], surfaceOffset: 0.006 * S, parent: animGroup });

    // Tier 3: Organic Aloe Vera Leaves (Spars)
    const folY0 = soilY + L.soilDepth - 0.01 * S;
    const layers = growthStage === 'young_sprout' ? 2 : (growthStage === 'wild_overgrowth' ? 4 : 3);
    let leafIdx = 0;

    for (let layer = 0; layer < layers; layer++) {
        const layerFrac = layer / layers;
        const countInLayer = Math.min(leafCount - leafIdx, Math.floor(4 + layer * 2));
        if (countInLayer <= 0) break;

        const layerRadius = (0.08 + (1.0 - layerFrac) * 0.24) * foliageSpread * S;
        const layerHeight = (0.42 + (1.0 - layerFrac) * 0.68) * S;

        for (let i = 0; i < countInLayer; i++) {
            const angle = (i / countInLayer) * Math.PI * 2 + (layer * 0.62);
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);

            // Tapered curve nodes representing leaf growth outward and curling up
            const startPt = [cos * layerRadius * 0.3, folY0, sin * layerRadius * 0.3];
            const midPt = [cos * layerRadius * 0.9, folY0 + layerHeight * 0.42, sin * layerRadius * 0.9];
            const endPt = [cos * layerRadius * 1.15, folY0 + layerHeight, sin * layerRadius * 1.15];

            const points = [
                new THREE.Vector3(...startPt),
                new THREE.Vector3(...midPt),
                new THREE.Vector3(...endPt)
            ];

            const leafCurve = new THREE.CatmullRomCurve3(points);
            const curveSamplePts = leafCurve.getPoints(8).map(v => [v.x, v.y, v.z]);

            // Thick, juicy fleshy base narrowing to sharp spikes
            const leafBaseR = L.baseLeafW * (1.0 - layerFrac * 0.4);
            const leafThickR = L.baseLeafThick * (1.0 - layerFrac * 0.4);

            const leafTubeGeo = makeTaperedTube(curveSamplePts, [leafBaseR, leafBaseR * 0.7, 0.005], 8, 5, {
                profile: 'd_trim', // Gives flat face interior and rounded shell exterior
                aspect: leafThickR / leafBaseR,
                normalHint: new THREE.Vector3(-cos, 0.1, -sin),
                capEnds: true
            });

            const leafMesh = makeMesh(`aloe_leaf_${leafIdx}`, leafTubeGeo, matLeaf);
            animGroup.add(leafMesh);

            // Succulent Thorns / Ridge Spines along flanks
            if (layer < 2) {
                const spineGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.012 * S, 0.002 * S, 1, 2.5);
                const spinePoints = leafCurve.getPoints(5);
                for (let k = 1; k < 5; k++) {
                    const tPt = spinePoints[k];
                    // Flank offsets
                    for (const sgn of [-1, 1]) {
                        const sMesh = makeMesh(`leaf_${leafIdx}_spine_${k}_${sgn > 0 ? 'l' : 'r'}`, spineGeo, matSpines);
                        const spineOffset = new THREE.Vector3(-sin * sgn * leafBaseR * 0.6, 0, cos * sgn * leafBaseR * 0.6);
                        sMesh.position.copy(tPt).add(spineOffset);
                        sMesh.rotation.set(0, angle, sgn * 0.42);
                        animGroup.add(sMesh);
                    }
                }
            }

            leafIdx++;
        }
    }

    // Sockets & Autocolliders
    addSocket('front_entry', animGroup, [0, L.coasterH, L.coasterD * 0.5 + 0.10 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_aloe_base', type: 'cylinder', parentNode: animGroup, axis: 'y', layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}