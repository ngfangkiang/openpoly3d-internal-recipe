// Asset: climbing_rose_trellis | Pack: farm | OpenPoly3D V1.0 Recipe
// Arketip: nature_structure | Penerangan: Trellis kayu dengan bunga mawar memanjat di atas plinth tanah.

export const meta = {
    id: 'climbing_rose_trellis',
    name: 'Climbing Rose Trellis',
    pack: 'farm',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_foliage', 'climbing_plants', 'equippable_sockets'],
    sceneTags: ['nature', 'farm', 'trellis', 'garden', 'rose', 'flowers', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rustic_crimson', options: ['rustic_crimson', 'white_pink', 'dark_yellow'] },
        growthStage: { type: 'number', group: 'structure', default: 1.0, min: 0.5, max: 1.5, step: 0.25 },
        trellisWidth: { type: 'number', group: 'proportion', default: 1.6, min: 1.2, max: 2.0, step: 0.2 },
        trellisHeight: { type: 'number', group: 'proportion', default: 2.4, min: 1.8, max: 2.8, step: 0.2 },
        hasPlanterBox: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rustic Crimson Rose', values: { colorway: 'rustic_crimson', growthStage: 1.0, trellisWidth: 1.6, trellisHeight: 2.4, hasPlanterBox: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Cozy Pink Lattice', values: { colorway: 'white_pink', growthStage: 0.5, trellisWidth: 1.2, trellisHeight: 1.8, hasPlanterBox: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Yellow Archway', values: { colorway: 'dark_yellow', growthStage: 1.5, trellisWidth: 2.0, trellisHeight: 2.8, hasPlanterBox: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Luminescent Evening Rose', values: { colorway: 'rustic_crimson', growthStage: 1.2, trellisWidth: 1.6, trellisHeight: 2.4, hasPlanterBox: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Garden Frame', values: { colorway: 'white_pink', growthStage: 0.5, trellisWidth: 1.8, trellisHeight: 2.2, hasPlanterBox: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_stone_well', 'rustic_wooden_bench', 'garden_stone_path_hex', 'flower_planter_box_loot'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rustic_crimson', 'white_pink', 'dark_yellow'], 'rustic_crimson');
    const growthStage = clamp(options.growthStage, 0.5, 1.5, 1.0);
    const trellisWidth = clamp(options.trellisWidth, 1.2, 2.0, 1.6);
    const trellisHeight = clamp(options.trellisHeight, 1.8, 2.8, 2.4);
    const hasPlanterBox = options.hasPlanterBox !== undefined ? Boolean(options.hasPlanterBox) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, growthStage, trellisWidth, trellisHeight, hasPlanterBox, nightMode, scale: S });

    const PALETTES = {
        rustic_crimson: { wood: '#6E4726', leaves: '#2E6F40', rose: '#C93B4B', glow: '#FF3B6B' },
        white_pink: { wood: '#EEF5FB', leaves: '#3B8C5A', rose: '#FF8A80', glow: '#FF8A80' },
        dark_yellow: { wood: '#3A414A', leaves: '#2E6F40', rose: '#D4A24C', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.rustic_crimson;

    const L = strictLayout({
        S,
        plinthW: (trellisWidth + 0.6) * S, plinthH: 0.16 * S, plinthD: 1.2 * S,
        postW: 0.10 * S, postD: 0.10 * S, postH: trellisHeight * S,
        tWidth: trellisWidth * S, tHeight: trellisHeight * S,
        boxW: (trellisWidth + 0.2) * S, boxH: 0.45 * S, boxD: 0.45 * S
    });

    // PBR Materials
    const matSoil = makeMat('mat_trellis_soil', 'primary_surface', { color: '#5A3A22', roughness: 0.90, metalness: 0.01 });
    const matWood = makeMat('mat_trellis_wood', 'wood_natural', { color: pal.wood, roughness: 0.78, metalness: 0.02 });
    const matLeaves = makeMat('mat_trellis_leaves', 'primary_surface', { color: pal.leaves, roughness: 0.84, metalness: 0.02 });
    const matRose = makeMat('mat_trellis_rose', 'primary_surface', { color: pal.rose, roughness: 0.82, metalness: 0.01 });
    const matIron = makeMat('mat_trellis_iron', 'metal_hardware', { color: '#3A414A', roughness: 0.28, metalness: 0.54 });
    const matGlow = makeMat('mat_trellis_glow', 'emissive_core', {
        color: pal.rose, roughness: 0.20, metalness: 0.02,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.5 : 0.0,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.0,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setNightEmissive, setDayEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rustic_crimson;
        if (matByName.mat_trellis_wood) matByName.mat_trellis_wood.color.set(p.wood);
        if (matByName.mat_trellis_leaves) matByName.mat_trellis_leaves.color.set(p.leaves);
        if (matByName.mat_trellis_rose) matByName.mat_trellis_rose.color.set(p.rose);
        if (matByName.mat_trellis_glow) {
            matByName.mat_trellis_glow.color.set(p.rose);
            setDayEmissive(matByName.mat_trellis_glow, p.glow, 0.0);
            setNightEmissive(matByName.mat_trellis_glow, p.glow, 1.5);
        }
    });

    // Plinth
    const plinth = markNamedPart(makeMesh('trellis_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.4), matSoil));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const groundBaseY = L.plinthH - 0.01 * S;

    // Planter Box (if enabled)
    if (hasPlanterBox) {
        const pBox = markNamedPart(makeMesh('trellis_planter_box', makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.04 * S, 2, 2.5), matWood));
        pBox.position.set(0, groundBaseY + L.boxH * 0.5, 0);
        animGroup.add(pBox);

        const soilFill = makeMesh('trellis_planter_soil', makeRoundedBox(L.boxW - 0.08 * S, 0.10 * S, L.boxD - 0.08 * S, 0.02 * S, 1, 2.5), matSoil);
        soilFill.position.set(0, groundBaseY + L.boxH - 0.04 * S, 0);
        animGroup.add(soilFill);
    }

    const frameBaseY = hasPlanterBox ? (groundBaseY + L.boxH - 0.05 * S) : groundBaseY;

    // Trellis Frame Posts
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.02 * S, 1, 2.5));
    const halfTWidth = L.tWidth * 0.5;

    const leftPost = makeMesh('trellis_post_l', postGeo, matWood);
    leftPost.position.set(-halfTWidth, frameBaseY + L.postH * 0.5, 0);

    const rightPost = makeMesh('trellis_post_r', postGeo, matWood);
    rightPost.position.set(halfTWidth, frameBaseY + L.postH * 0.5, 0);

    animGroup.add(leftPost, rightPost);
    postGeo.dispose();

    // Top Beam
    const topBeam = makeMesh('trellis_top_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.tWidth + 0.3 * S, 0.12 * S, 0.14 * S, 0.02 * S, 2, 2.5)), matWood);
    topBeam.position.set(0, frameBaseY + L.postH + 0.04 * S, 0);
    animGroup.add(topBeam);

    // Lattice (Horizontal & Vertical slats)
    const slatThick = 0.02 * S;
    const slatWidth = 0.05 * S;
    const innerW = L.tWidth - L.postW;
    const innerH = L.postH;

    const vSlatCount = 5;
    const hSlatCount = 6;

    // Vertical slats
    const vSlatGeo = makeRoundedBox(slatWidth, innerH, slatThick, 0.008 * S, 1, 2.4);
    for (let i = 0; i < vSlatCount; i++) {
        const t = (i / (vSlatCount - 1)) - 0.5;
        const vSlat = makeMesh(`trellis_vslat_${i}`, vSlatGeo, matWood);
        vSlat.position.set(t * innerW, frameBaseY + innerH * 0.5, -0.015 * S);
        animGroup.add(vSlat);
    }
    vSlatGeo.dispose();

    // Horizontal slats
    const hSlatGeo = makeRoundedBox(innerW, slatWidth, slatThick, 0.008 * S, 1, 2.4);
    for (let i = 0; i < hSlatCount; i++) {
        const t = i / (hSlatCount - 1);
        const hSlat = makeMesh(`trellis_hslat_${i}`, hSlatGeo, matWood);
        hSlat.position.set(0, frameBaseY + 0.15 * S + t * (innerH - 0.3 * S), 0.015 * S);
        animGroup.add(hSlat);
    }
    hSlatGeo.dispose();

    // Vine Tubes & Rose Foliage Blobs
    const vinePoints1 = [
        [-halfTWidth * 0.7, frameBaseY, 0.02 * S],
        [-halfTWidth * 0.4, frameBaseY + 0.6 * S, 0.04 * S],
        [-halfTWidth * 0.5, frameBaseY + 1.2 * S, 0.02 * S],
        [-halfTWidth * 0.1, frameBaseY + 1.7 * S, 0.04 * S],
        [halfTWidth * 0.3, frameBaseY + 2.1 * S, 0.03 * S]
    ].map(p => new THREE.Vector3(...p));

    const vinePoints2 = [
        [halfTWidth * 0.6, frameBaseY, 0.02 * S],
        [halfTWidth * 0.3, frameBaseY + 0.8 * S, 0.04 * S],
        [halfTWidth * 0.4, frameBaseY + 1.4 * S, 0.02 * S],
        [-halfTWidth * 0.2, frameBaseY + 1.9 * S, 0.05 * S],
        [-halfTWidth * 0.4, frameBaseY + 2.3 * S, 0.03 * S]
    ].map(p => new THREE.Vector3(...p));

    const radiusArr = [0.035 * S, 0.028 * S, 0.022 * S, 0.016 * S, 0.012 * S];

    const vineGeo1 = makeTaperedTube(vinePoints1, radiusArr, 8, 5, { profile: 'round' });
    const vine1 = makeMesh('trellis_vine_1', vineGeo1, matWood);
    animGroup.add(vine1);

    const vineGeo2 = makeTaperedTube(vinePoints2, radiusArr, 8, 5, { profile: 'round' });
    const vine2 = makeMesh('trellis_vine_2', vineGeo2, matWood);
    animGroup.add(vine2);

    // Cloud-Puff Foliage Blobs
    const leafBlobGeo = makeSmoothBlob(0.24 * S * growthStage, { wSeg: 10, hSeg: 8, amp: 0.08 * S, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.0 });

    const foliagePlacements = [
        [-halfTWidth * 0.5, frameBaseY + 0.7 * S, 0.04 * S],
        [-halfTWidth * 0.3, frameBaseY + 1.3 * S, 0.05 * S],
        [halfTWidth * 0.1, frameBaseY + 1.8 * S, 0.06 * S],
        [halfTWidth * 0.4, frameBaseY + 1.1 * S, 0.04 * S],
        [-halfTWidth * 0.2, frameBaseY + 2.1 * S, 0.05 * S],
        [0, frameBaseY + 2.4 * S, 0.08 * S]
    ];

    foliagePlacements.forEach(([x, y, z], idx) => {
        const leaves = makeMesh(`trellis_foliage_blob_${idx}`, leafBlobGeo, matLeaves);
        leaves.position.set(x, y, z);
        animGroup.add(leaves);
    });
    leafBlobGeo.dispose();

    // Rose Flower Blobs (Glowing in Night Mode)
    const roseGeo = makeSmoothBlob(0.09 * S, { wSeg: 8, hSeg: 6, amp: 0.02 * S, scaleX: 1.0, scaleY: 0.9, scaleZ: 1.0 });
    const roseMat = nightMode ? matGlow : matRose;

    const rosePlacements = [
        [-halfTWidth * 0.45, frameBaseY + 0.78 * S, 0.18 * S],
        [-halfTWidth * 0.28, frameBaseY + 1.35 * S, 0.20 * S],
        [halfTWidth * 0.15, frameBaseY + 1.88 * S, 0.21 * S],
        [halfTWidth * 0.38, frameBaseY + 1.15 * S, 0.18 * S],
        [-halfTWidth * 0.18, frameBaseY + 2.15 * S, 0.20 * S],
        [0.05 * S, frameBaseY + 2.45 * S, 0.23 * S],
        [halfTWidth * 0.5, frameBaseY + 2.3 * S, 0.16 * S],
        [-halfTWidth * 0.6, frameBaseY + 1.6 * S, 0.16 * S]
    ];

    rosePlacements.forEach(([x, y, z], idx) => {
        const rose = makeMesh(`trellis_rose_flower_${idx}`, roseGeo, roseMat);
        rose.position.set(x, y, z);
        animGroup.add(rose);
    });
    roseGeo.dispose();

    // Sockets & Colliders
    addSocket('vine_base', animGroup, [0, frameBaseY + 0.1 * S, 0.1 * S], [0, 0, 0], { accepts: ['prop_small'] });
    addAutoCollider(animGroup, { name: 'col_trellis_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}