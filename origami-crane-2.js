// Asset: origami_crane | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Description: A beautiful, procedurally folded paper crane with crisp creases and stylized vinyl PBR shading.

export const meta = {
    id: 'origami_crane',
    name: 'Origami Crane',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'toy_prop'],
    sceneTags: ['origami', 'crane', 'paper', 'relic', 'pickup', 'japanese', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic', 'legendary'] },
        colorway: { type: 'select', group: 'style', default: 'sakura', options: ['sakura', 'indigo', 'bamboo', 'imperial'] },
        foldTightness: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.3, step: 0.1 },
        wingFlapAngle: { type: 'number', group: 'proportion', default: 22, min: -10, max: 45, step: 5 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sakura Crane', values: { rarity: 'rare', colorway: 'sakura', foldTightness: 1.0, wingFlapAngle: 22, scale: 1.0 } },
        compact_min: { label: 'Miniature Bamboo Fold', values: { rarity: 'common', colorway: 'bamboo', foldTightness: 1.2, wingFlapAngle: 0, scale: 0.75 } },
        grand_max: { label: 'Imperial Golden Crane', values: { rarity: 'legendary', colorway: 'imperial', foldTightness: 0.9, wingFlapAngle: 35, scale: 1.30 } },
        night_or_state: { label: 'Luminous Indigo Crest', values: { rarity: 'epic', colorway: 'indigo', foldTightness: 1.0, wingFlapAngle: 15, scale: 1.0 } },
        alt_silhouette: { label: 'Resting Fold', values: { rarity: 'rare', colorway: 'sakura', foldTightness: 0.8, wingFlapAngle: -10, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'bamboo_grove_hex', 'stone_pagoda_landmark', 'zen_garden_prop'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeFaceted, makeBeveledExtrude,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'rare');
    const colorway = pick(options.colorway, ['sakura', 'indigo', 'bamboo', 'imperial'], 'sakura');
    const foldTightness = clamp(options.foldTightness, 0.7, 1.3, 1.0);
    const wingFlapAngle = clamp(options.wingFlapAngle, -10, 45, 22);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ rarity, colorway, foldTightness, wingFlapAngle, scale: S });

    const PALETTES = {
        sakura: { primary: '#FFB7C5', trim: '#FFF0F5', hardware: '#D4A24C' }, // Soft pink & gold
        indigo: { primary: '#1F3F60', trim: '#8FD3F4', hardware: '#B8C4D0' }, // Deep indigo & cyan
        bamboo: { primary: '#56A846', trim: '#E2C285', hardware: '#D4A24C' }, // Warm green & sand
        imperial: { primary: '#C93B4B', trim: '#E6B84C', hardware: '#3A414A' } // Crimson & bright gold
    };
    const activePal = PALETTES[colorway] || PALETTES.sakura;

    const L = strictLayout({
        S,
        craneH: 0.18 * S * foldTightness,
        bodyW: 0.08 * S,
        wingSpan: 0.22 * S,
        bodyLength: 0.20 * S
    });

    // materials
    const matPaper = makeMat('mat_crane_paper', 'cloth_accent', {
        color: activePal.primary,
        roughness: 0.76,
        metalness: 0.0,
        surfaceFinish: 'matte'
    });
    const matAccent = makeMat('mat_crane_accent', 'primary_surface', {
        color: activePal.trim,
        roughness: 0.55,
        metalness: 0.05,
        surfaceFinish: 'satin'
    });
    const matGilded = makeMat('mat_crane_gilded', 'metal_hardware', {
        color: activePal.hardware,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.88,
        surfaceFinish: 'glossy'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sakura;
        if (matByName.mat_crane_paper) matByName.mat_crane_paper.color.set(p.primary);
        if (matByName.mat_crane_accent) matByName.mat_crane_accent.color.set(p.trim);
        if (matByName.mat_crane_gilded) matByName.mat_crane_gilded.color.set(p.hardware);
    });

    // Central body diamonds/pyramids (Procedural 3D origami folding via triangles)
    // 1. Central Diamond/Saddle body (The folded core)
    const bodyVertices = [
        [0, L.craneH * 0.45], // Peak
        [-L.bodyW * 0.45, L.craneH * 0.1], // Left
        [L.bodyW * 0.45, L.craneH * 0.1], // Right
        [0, 0] // Center base
    ];
    const coreGeo = makeFaceted(makeBeveledExtrude(bodyVertices, L.bodyW, 0.002 * S, { axis: 'x' }));
    const coreMesh = makeMesh('crane_core_body', coreGeo, matPaper);
    coreMesh.position.set(0, L.craneH * 0.2, 0);
    animGroup.add(markNamedPart(coreMesh));
    coreGeo.dispose();

    // 2. Head & Neck fold
    const neckPts = [
        [0, L.craneH * 0.3],
        [-0.012 * S, L.craneH * 0.8],
        [-0.045 * S, L.craneH * 0.72], // Beak
        [-0.02 * S, L.craneH * 0.6]
    ];
    const neckGeo = makeFaceted(makeBeveledExtrude(neckPts, L.bodyW * 0.5, 0.001 * S, { axis: 'x' }));
    const neckMesh = makeMesh('crane_neck_head', neckGeo, matAccent);
    neckMesh.position.set(0, L.craneH * 0.1, L.bodyLength * 0.38);
    animGroup.add(neckMesh);
    neckGeo.dispose();

    // 3. Tail fold
    const tailPts = [
        [0, L.craneH * 0.35],
        [0.012 * S, L.craneH * 0.8],
        [0.022 * S, L.craneH * 0.4],
        [0, 0]
    ];
    const tailGeo = makeFaceted(makeBeveledExtrude(tailPts, L.bodyW * 0.4, 0.001 * S, { axis: 'x' }));
    const tailMesh = makeMesh('crane_tail_fold', tailGeo, matPaper);
    tailMesh.position.set(0, L.craneH * 0.15, -L.bodyLength * 0.4);
    animGroup.add(tailMesh);
    tailGeo.dispose();

    // 4. Wings (Articulated / angled flaps)
    const wingPoints = [
        [0, L.craneH * 0.25],
        [0, L.craneH * 0.95],
        [L.wingSpan * 0.82, L.craneH * 0.45],
        [0.02 * S, L.craneH * 0.1]
    ];
    const flapRad = (wingFlapAngle * Math.PI) / 180;

    // Left Wing Group
    const leftWingPivot = new THREE.Group();
    leftWingPivot.position.set(L.bodyW * 0.42, L.craneH * 0.25, 0);
    leftWingPivot.rotation.z = flapRad;
    const lWingGeo = makeFaceted(makeBeveledExtrude(wingPoints, 0.004 * S, 0.001 * S, { axis: 'y' }));
    const lWingMesh = makeMesh('crane_left_wing', lWingGeo, matPaper);
    leftWingPivot.add(markNamedPart(lWingMesh));
    animGroup.add(leftWingPivot);
    lWingGeo.dispose();

    // Right Wing Group
    const rightWingPivot = new THREE.Group();
    rightWingPivot.position.set(-L.bodyW * 0.42, L.craneH * 0.25, 0);
    rightWingPivot.rotation.z = -flapRad;
    const rWingGeo = makeFaceted(makeBeveledExtrude(wingPoints, 0.004 * S, 0.001 * S, { axis: 'y' }));
    const rWingMesh = makeMesh('crane_right_wing', rWingGeo, matPaper);
    rWingMesh.scale.x = -1; // Mirror along X axis
    rightWingPivot.add(markNamedPart(rWingMesh));
    animGroup.add(rightWingPivot);
    rWingGeo.dispose();

    // 5. Traditional gold paper-hanging string & hanging bead embellishment (Tertiary narrative)
    const cordPts = [
        [0, L.craneH * 0.85, 0],
        [0, L.craneH + 0.06 * S, 0]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0025 * S, 6, 4, { profile: 'round' });
    const cordMesh = makeMesh('crane_hanging_cord', cordGeo, matGilded);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    const beadMesh = makeMesh('crane_gilded_bead', beadGeo, matGilded);
    beadMesh.position.set(0, L.craneH + 0.05 * S, 0);
    animGroup.add(beadMesh);
    beadGeo.dispose();

    // Sockets & Colliders
    addSocket('pickup_center', animGroup, [0, L.craneH * 0.4, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_crane_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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