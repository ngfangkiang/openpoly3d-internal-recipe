// Asset: roasted_boar_platter | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A warm, roasted wild boar platter with glossy glaze, golden-brown crackling skin, carved apples, rosemary garnishes, and a chunky wooden serving board.

export const meta = {
    id: 'roasted_boar_platter',
    name: 'Roasted Boar Platter',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'boar', 'platter', 'roasted', 'meat', 'banquet', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.73 },
    parameters: {
        boarSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        portionLeft: { type: 'number', group: 'structure', default: 1.0, min: 0.3, max: 1.0, step: 0.1 },
        garnishDensity: { type: 'number', group: 'structure', default: 0.8, min: 0.4, max: 1.2, step: 0.2 },
        isGlazed: { type: 'boolean', group: 'style', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Feast Boar Platter', values: { boarSize: 1.0, portionLeft: 1.0, garnishDensity: 0.8, isGlazed: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Single Boar Rib', values: { boarSize: 0.8, portionLeft: 0.4, garnishDensity: 0.4, isGlazed: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Grand Royal Banquet Boar', values: { boarSize: 1.2, portionLeft: 1.0, garnishDensity: 1.2, isGlazed: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Steaming Enchanted Boar', values: { boarSize: 1.0, portionLeft: 0.9, garnishDensity: 0.8, isGlazed: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Carved Feast Platter', values: { boarSize: 1.0, portionLeft: 0.6, garnishDensity: 0.6, isGlazed: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_banquet_table', 'roasted_turkey_platter', 'barbarian_ale_mug', 'royal_feast_goblet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options & knobs
    const boarSize = clamp(options.boarSize, 0.8, 1.25, 1.0);
    const portionLeft = clamp(options.portionLeft, 0.3, 1.0, 1.0);
    const garnishDensity = clamp(options.garnishDensity, 0.4, 1.2, 0.8);
    const isGlazed = options.isGlazed !== undefined ? Boolean(options.isGlazed) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ boarSize, portionLeft, garnishDensity, isGlazed, nightMode, scale: S });

    // Design layout dimensions
    const L = strictLayout({
        S,
        platterW: 0.48 * S,
        platterD: 0.32 * S,
        platterH: 0.03 * S,
        boarL: 0.34 * S * boarSize * portionLeft,
        boarW: 0.18 * S * boarSize,
        boarH: 0.16 * S * boarSize
    });

    // Material definitions
    const matWoodPlatter = makeMat('mat_wood_platter', 'wood_natural', {
        color: '#825432',
        roughness: 0.72,
        metalness: 0.05,
        microKind: 'bark'
    });

    const matMeatSkin = makeMat('mat_meat_skin', 'primary_surface', {
        color: '#a35028', // Rich reddish-brown roasted color
        roughness: isGlazed ? 0.22 : 0.48, // Glossy glaze effect
        metalness: 0.08,
        emissive: '#1a0800',
        emissiveIntensity: nightMode ? 0.6 : 0.1
    });

    const matMeatInner = makeMat('mat_meat_inner', 'organic_skin', {
        color: '#c97759', // Juicy carved pink meat center
        roughness: 0.35,
        metalness: 0.02
    });

    const matBone = makeMat('mat_bone', 'secondary_trim', {
        color: '#eae3cf', // Clean bone color
        roughness: 0.58,
        metalness: 0.12,
        microKind: 'horn_bone'
    });

    const matGarnish = makeMat('mat_garnish', 'primary_surface', {
        color: '#437a35', // Deep green rosemary & herbs
        roughness: 0.62,
        metalness: 0.02
    });

    const matApple = makeMat('mat_apple', 'cloth_accent', {
        color: '#bf3930', // Red baked apples
        roughness: 0.30,
        metalness: 0.05
    });

    const matPlatterMetal = makeMat('mat_platter_metal', 'metal_hardware', {
        color: '#cfa648', // Brass hardware handles
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.85
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        if (matByName.mat_meat_skin) {
            matByName.mat_meat_skin.roughness = applied.isGlazed ? 0.22 : 0.48;
            setDayEmissive(matByName.mat_meat_skin, '#1a0800', 0.1);
            setNightEmissive(matByName.mat_meat_skin, '#2a0c00', 0.6);
        }
    });

    // 1. CHUNKY WOODEN PLATTER
    const platterGeo = bakeConvexEdgeHighlight(
        makeRoundedBox(L.platterW, L.platterH, L.platterD, 0.012 * S, 2, 2.5)
    );
    const platterMesh = makeMesh('platter_base', platterGeo, matWoodPlatter);
    platterMesh.position.y = L.platterH * 0.5;
    animGroup.add(platterMesh);
    platterGeo.dispose();

    // Platter handles (Metal clasps on sides)
    const handleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.06 * S, 8);
    handleGeo.rotateX(Math.PI / 2);
    
    const handleLeft = makeMesh('platter_handle_l', handleGeo, matPlatterMetal);
    handleLeft.position.set(-L.platterW * 0.49, L.platterH, 0);
    animGroup.add(handleLeft);

    const handleRight = makeMesh('platter_handle_r', handleGeo, matPlatterMetal);
    handleRight.position.set(L.platterW * 0.49, L.platterH, 0);
    animGroup.add(handleRight);
    handleGeo.dispose();

    // 2. THE ROASTED BOAR CORPUS
    const boarYOffset = L.platterH;
    
    // Main body mass (Tapered oval shape)
    const boarGeo = makeLatheProfile([
        [0, 0],
        [L.boarW * 0.4, 0.01 * S],
        [L.boarW * 0.52, L.boarH * 0.35],
        [L.boarW * 0.5, L.boarH * 0.75],
        [L.boarW * 0.28, L.boarH * 0.95],
        [0, L.boarH]
    ], 16);
    
    const boarMesh = makeMesh('roasted_boar_body', boarGeo, matMeatSkin);
    boarMesh.position.set(0, boarYOffset, 0);
    // Stretch to give a realistic oblong roasted carcass look
    boarMesh.scale.set(L.boarL / (L.boarW * 2), 1.0, 1.0); 
    animGroup.add(boarMesh);
    boarGeo.dispose();

    // Carved portion reveals succulent inner meat if portionLeft is < 1.0
    if (portionLeft < 1.0) {
        const cutGeo = makeRoundedBox(0.012 * S, L.boarH * 0.9, L.boarW * 0.9, 0.005 * S, 1, 1.5);
        const cutMesh = makeMesh('boar_carved_face', cutGeo, matMeatInner);
        cutMesh.position.set(L.boarL * 0.45, boarYOffset + L.boarH * 0.48, 0);
        animGroup.add(cutMesh);
        cutGeo.dispose();
    }

    // 3. LEG SHANKS AND EXPOSED BONES
    // 4 legs tucked in with protruding rib/shank bones
    const boneRadius = 0.012 * S;
    const shankBoneGeo = makeLatheProfile([
        [0, 0],
        [boneRadius, 0],
        [boneRadius, 0.08 * S],
        [boneRadius * 1.5, 0.09 * S],
        [boneRadius * 0.8, 0.1 * S],
        [0, 0.1 * S]
    ], 10);

    const positions = [
        { name: 'front_l', pos: [-L.boarL * 0.35, boarYOffset + L.boarH * 0.3, L.boarW * 0.42], rot: [0.6, 0.2, 0.4] },
        { name: 'front_r', pos: [-L.boarL * 0.35, boarYOffset + L.boarH * 0.3, -L.boarW * 0.42], rot: [-0.6, -0.2, 0.4] },
        { name: 'rear_l', pos: [L.boarL * 0.32 * portionLeft, boarYOffset + L.boarH * 0.3, L.boarW * 0.42], rot: [0.7, -0.3, -0.5] },
        { name: 'rear_r', pos: [L.boarL * 0.32 * portionLeft, boarYOffset + L.boarH * 0.3, -L.boarW * 0.42], rot: [-0.7, 0.3, -0.5] }
    ];

    positions.forEach((item) => {
        // Build leg joint flesh
        const jointGeo = makeRoundedBox(0.06 * S, 0.06 * S, 0.08 * S, 0.015 * S, 1, 1.5);
        const joint = makeMesh(`boar_leg_joint_${item.name}`, jointGeo, matMeatSkin);
        joint.position.set(item.pos[0], item.pos[1], item.pos[2]);
        joint.rotation.set(item.rot[0], item.rot[1], item.rot[2]);
        animGroup.add(joint);
        jointGeo.dispose();

        // Build bone protrusion
        const bone = makeMesh(`boar_leg_bone_${item.name}`, shankBoneGeo, matBone);
        bone.position.set(item.pos[0], item.pos[1], item.pos[2]);
        bone.rotation.set(item.rot[0], item.rot[1], item.rot[2] + 0.5);
        bone.translateY(0.04 * S);
        animGroup.add(bone);
    });
    shankBoneGeo.dispose();

    // snout/tusks decoration
    if (portionLeft > 0.5) {
        // Tusk left
        const tuskPtsL = [
            [-L.boarL * 0.48, boarYOffset + L.boarH * 0.22, L.boarW * 0.18],
            [-L.boarL * 0.54, boarYOffset + L.boarH * 0.32, L.boarW * 0.24],
            [-L.boarL * 0.58, boarYOffset + L.boarH * 0.45, L.boarW * 0.26]
        ];
        const tuskGeoL = makeTaperedTube(tuskPtsL, 0.008 * S, 0.002 * S, 8, { profile: 'round' });
        animGroup.add(makeMesh('boar_tusk_l', tuskGeoL, matBone));
        tuskGeoL.dispose();

        // Tusk right
        const tuskPtsR = [
            [-L.boarL * 0.48, boarYOffset + L.boarH * 0.22, -L.boarW * 0.18],
            [-L.boarL * 0.54, boarYOffset + L.boarH * 0.32, -L.boarW * 0.24],
            [-L.boarL * 0.58, boarYOffset + L.boarH * 0.45, -L.boarW * 0.26]
        ];
        const tuskGeoR = makeTaperedTube(tuskPtsR, 0.008 * S, 0.002 * S, 8, { profile: 'round' });
        animGroup.add(makeMesh('boar_tusk_r', tuskGeoR, matBone));
        tuskGeoR.dispose();
    }

    // 4. GARNISHES AND ROASTED APPLES
    // Apples flanking the roast boar
    const appleGeo = new THREE.SphereGeometry(0.024 * S, 12, 8);
    const applePositions = [
        [-L.boarL * 0.38, boarYOffset + 0.024 * S, -L.boarW * 0.72],
        [-L.boarL * 0.2, boarYOffset + 0.024 * S, L.boarW * 0.76],
        [L.boarL * 0.22 * portionLeft, boarYOffset + 0.024 * S, -L.boarW * 0.68],
        [L.boarL * 0.4 * portionLeft, boarYOffset + 0.024 * S, L.boarW * 0.70]
    ];

    applePositions.forEach((pos, i) => {
        const apple = makeMesh(`garnish_apple_${i + 1}`, appleGeo, matApple);
        apple.position.set(pos[0], pos[1], pos[2]);
        // Add subtle natural rotation
        apple.rotation.set(0.2 * i, 0.5 * i, 0.1 * i);
        animGroup.add(apple);
    });
    appleGeo.dispose();

    // Rosemary branches / leaf cluster trims
    const herbCount = Math.floor(6 * garnishDensity);
    for (let i = 0; i < herbCount; i++) {
        const angle = (i / herbCount) * Math.PI * 2;
        const hR = L.boarW * 0.75;
        const hx = Math.cos(angle) * hR;
        const hz = Math.sin(angle) * hR * 0.8;
        
        const branchPts = [
            [hx, boarYOffset, hz],
            [hx + (Math.random() - 0.5) * 0.04 * S, boarYOffset + 0.015 * S, hz + (Math.random() - 0.5) * 0.04 * S],
            [hx + (Math.random() - 0.5) * 0.08 * S, boarYOffset + 0.035 * S, hz + (Math.random() - 0.5) * 0.08 * S]
        ];
        const branchGeo = makeTaperedTube(branchPts, 0.007 * S, 0.003 * S, 6, { profile: 'star' });
        animGroup.add(makeMesh(`garnish_herbs_${i + 1}`, branchGeo, matGarnish));
        branchGeo.dispose();
    }

    // Setup collision and sockets
    addSocket('pickup_handle', animGroup, [0, L.boarH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_boar_platter', type: 'box', size: [L.platterW, L.boarH + L.platterH, L.platterD], parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}