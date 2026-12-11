// Asset: bassoon_woodwind | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (Interactive Musical Instrument/Prop variant)
// Rig Class: hinge_mechanism (for keywork levers, bell, and bocal linkages)
// Unified vinyl_chibi Direction with 60-30-10 color proportions.

export const meta = {
    id: 'bassoon_woodwind',
    name: 'Classic Wooden Bassoon',
    pack: 'music_stage',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'auto-bottom',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['musical_instrument', 'prop_collectible'],
    sceneTags: ['bassoon', 'woodwind', 'orchestra', 'music', 'instrument', 'wood', 'steampunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 38, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        woodType: { type: 'select', group: 'style', default: 'dark_cherry', options: ['maple_gold', 'dark_cherry', 'ebony_black'] },
        keyworkFinish: { type: 'select', group: 'style', default: 'silver', options: ['silver', 'brass', 'rose_gold'] },
        bocalCurve: { type: 'number', group: 'proportion', default: 0.85, min: 0.65, max: 1.15, step: 0.10 },
        hasHandRest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Orchestral Cherry Bassoon', values: { woodType: 'dark_cherry', keyworkFinish: 'silver', bocalCurve: 0.85, hasHandRest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Student Golden Maple', values: { woodType: 'maple_gold', keyworkFinish: 'brass', bocalCurve: 0.65, hasHandRest: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Ebony Master Class Soloist', values: { woodType: 'ebony_black', keyworkFinish: 'rose_gold', bocalCurve: 1.15, hasHandRest: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Glow-Key Symphonic', values: { woodType: 'ebony_black', keyworkFinish: 'silver', bocalCurve: 0.95, hasHandRest: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Imperial Rose Bassoon', values: { woodType: 'dark_cherry', keyworkFinish: 'rose_gold', bocalCurve: 0.75, hasHandRest: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['grand_piano_luxury', 'symphonic_harp', 'orchestral_violin', 'stylized_music_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset,
        makeOffsetGroup
    } = K;

    const woodType = pick(options.woodType, ['maple_gold', 'dark_cherry', 'ebony_black'], 'dark_cherry');
    const keyworkFinish = pick(options.keyworkFinish, ['silver', 'brass', 'rose_gold'], 'silver');
    const bocalCurve = clamp(options.bocalCurve, 0.65, 1.15, 0.85);
    const hasHandRest = options.hasHandRest !== undefined ? Boolean(options.hasHandRest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ woodType, keyworkFinish, bocalCurve, hasHandRest, nightMode, scale: S });

    const WOOD_PALETTES = {
        maple_gold: { primary: '#D4A24C', trim: '#6E4726' },
        dark_cherry: { primary: '#7A2E2E', trim: '#3A1A1A' },
        ebony_black: { primary: '#242426', trim: '#444448' }
    };

    const KEY_PALETTES = {
        silver: { metal: '#DCE4EC', roughness: 0.24, metalness: 0.58 },
        brass: { metal: '#E2C285', roughness: 0.28, metalness: 0.55 },
        rose_gold: { metal: '#EEA4A4', roughness: 0.26, metalness: 0.56 }
    };

    const woodPal = WOOD_PALETTES[woodType] || WOOD_PALETTES.dark_cherry;
    const keyPal = KEY_PALETTES[keyworkFinish] || KEY_PALETTES.silver;

    const L = strictLayout({
        S,
        totalH: 1.35 * S,
        wingBaseW: 0.054 * S,
        bassBaseW: 0.068 * S,
        rBell: 0.052 * S,
        rBoot: 0.062 * S
    });

    const matWoodMain = makeMat('mat_bassoon_wood', 'wood_natural', { color: woodPal.primary, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matWoodTrim = makeMat('mat_bassoon_wood_trim', 'wood_natural', { color: woodPal.trim, roughness: 0.64, metalness: 0.05 });
    const matMetalKeys = makeMat('mat_bassoon_keys', 'metal_hardware', { color: keyPal.metal, roughness: keyPal.roughness, metalness: keyPal.metalness, hdrMetalness: 0.90 });
    const matMetalBellRing = makeMat('mat_bassoon_bell_ring', 'metal_hardware', { color: '#EEF5FB', roughness: 0.16, metalness: 0.48 });
    const matReed = makeMat('mat_bassoon_reed', 'organic_skin', { color: '#E2C285', roughness: 0.88, metalness: 0.0, microKind: 'cork' });
    const matLuminescentPads = makeMat('mat_bassoon_lume_pads', 'emissive_core', {
        color: '#00E5FF', roughness: 0.20, metalness: 0.10,
        emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.50 : 0.0,
        dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.0, nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const wP = WOOD_PALETTES[applied.woodType] || WOOD_PALETTES.dark_cherry;
        const kP = KEY_PALETTES[applied.keyworkFinish] || KEY_PALETTES.silver;

        if (matByName.mat_bassoon_wood) matByName.mat_bassoon_wood.color.set(wP.primary);
        if (matByName.mat_bassoon_wood_trim) matByName.mat_bassoon_wood_trim.color.set(wP.trim);
        if (matByName.mat_bassoon_keys) {
            matByName.mat_bassoon_keys.color.set(kP.metal);
            matByName.mat_bassoon_keys.roughness = kP.roughness;
            matByName.mat_bassoon_keys.metalness = kP.metalness;
        }
    });

    // 1. Boot Joint (The bottom base connector of the dual-bore body)
    const bootH = 0.32 * S;
    const bootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoot * 1.05, 0], [L.rBoot * 1.15, bootH * 0.12], [L.rBoot, bootH * 0.45],
        [L.rBoot, bootH * 0.90], [L.rBoot * 0.94, bootH], [0, bootH]
    ], 16));
    const bootMesh = makeMesh('bassoon_boot_joint', bootGeo, matWoodMain);
    animGroup.add(markNamedPart(bootMesh));
    bootGeo.dispose();

    const bootCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBoot * 1.16, 0], [L.rBoot * 1.18, bootH * 0.04], [L.rBoot * 1.06, bootH * 0.08], [0, bootH * 0.08]
    ], 16));
    const bootCapMesh = makeMesh('bassoon_boot_metal_cap', bootCapGeo, matMetalKeys);
    animGroup.add(bootCapMesh);
    bootCapGeo.dispose();

    // 2. Double Bore Tubes (Wing joint & Bass joint extending parallel out of boot)
    const bodyH = 0.65 * S;
    const wingJointZ = 0.024 * S;
    const bassJointZ = -0.024 * S;

    const wingGeo = makeLatheProfile([
        [0, 0], [L.wingBaseW * 1.05, 0], [L.wingBaseW * 0.98, bodyH * 0.50], [L.wingBaseW * 0.90, bodyH], [0, bodyH]
    ], 14);
    const wingMesh = makeMesh('bassoon_wing_joint', wingGeo, matWoodMain);
    wingMesh.position.set(0, bootH - 0.005 * S, wingJointZ);
    animGroup.add(markNamedPart(wingMesh));
    wingGeo.dispose();

    const bassGeo = makeLatheProfile([
        [0, 0], [L.bassBaseW * 1.06, 0], [L.bassBaseW * 0.96, bodyH * 0.50], [L.bassBaseW * 0.92, bodyH], [0, bodyH]
    ], 14);
    const bassMesh = makeMesh('bassoon_bass_joint', bassGeo, matWoodMain);
    bassMesh.position.set(0, bootH - 0.005 * S, bassJointZ);
    animGroup.add(markNamedPart(bassMesh));
    bassGeo.dispose();

    // Wood joint bands (Connecting collars)
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBoot * 0.92, 0], [L.rBoot * 1.02, 0.005 * S], [L.rBoot * 1.02, 0.015 * S], [L.rBoot * 0.92, 0.020 * S]
    ], 14));
    const collarMesh = makeMesh('bassoon_boot_collar', collarGeo, matWoodTrim);
    collarMesh.position.set(0, bootH - 0.010 * S, 0);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    // 3. Long Bassoon Bell (Chunky top piece with white/ivory synthetic ring)
    const bellH = 0.38 * S;
    const bellBaseY = bootH + bodyH - 0.010 * S;
    const bellPivot = makeOffsetGroup(animGroup, 'bell_offset_pivot', { rot: [0, 0, 0], pos: [0, bellBaseY, bassJointZ] });

    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.bassBaseW * 0.91, 0], [L.rBell * 0.92, bellH * 0.60], [L.rBell * 1.18, bellH * 0.92], [L.rBell * 1.20, bellH],
        [L.rBell * 1.02, bellH], [L.rBell * 0.80, bellH * 0.94], [0, bellH * 0.94]
    ], 16));
    const bellMesh = makeMesh('bassoon_bell_joint', bellGeo, matWoodMain);
    bellPivot.add(markNamedPart(bellMesh));
    bellGeo.dispose();

    const bellRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBell * 1.16, 0], [L.rBell * 1.22, bellH * 0.01], [L.rBell * 1.22, bellH * 0.06], [L.rBell * 1.02, bellH * 0.08], [L.rBell * 1.02, 0]
    ], 16));
    const bellRingMesh = makeMesh('bassoon_bell_ivory_ring', bellRingGeo, matMetalBellRing);
    bellRingMesh.position.set(0, bellH * 0.92, 0);
    bellPivot.add(bellRingMesh);
    bellRingGeo.dispose();

    // 4. Curved Metal Bocal & Reed (The thin curved copper/brass blowpipe)
    const bocalPoints = [];
    const bocalStart = new THREE.Vector3(0, bootH + bodyH - 0.08 * S, wingJointZ + 0.024 * S);
    const stepCount = 12;
    for (let i = 0; i <= stepCount; i++) {
        const t = i / stepCount;
        const ang = t * Math.PI * 0.48;
        const reachX = (0.09 * S) * Math.sin(ang) * bocalCurve;
        const reachY = (0.05 * S) * Math.cos(ang) - (0.025 * S) * t;
        const reachZ = (0.06 * S) * t;
        bocalPoints.push([bocalStart.x + reachX, bocalStart.y + reachY, bocalStart.z + reachZ]);
    }
    const bocalGeo = makeTaperedTube(bocalPoints, [0.009 * S, 0.005 * S], 14, 8, { profile: 'round' });
    const bocalMesh = makeMesh('bassoon_bocal_tube', bocalGeo, matMetalKeys);
    animGroup.add(markNamedPart(bocalMesh));
    bocalGeo.dispose();

    // Reed mounted on the tip of the bocal
    const bocalTip = bocalPoints[bocalPoints.length - 1];
    const reedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.003 * S, 0], [0.005 * S, 0.018 * S], [0.006 * S, 0.024 * S], [0.002 * S, 0.028 * S], [0, 0.028 * S]
    ], 8));
    const reedMesh = makeMesh('bassoon_wooden_reed', reedGeo, matReed);
    reedMesh.position.set(bocalTip[0], bocalTip[1], bocalTip[2]);
    reedMesh.rotation.set(0.12 * Math.PI, 0.25 * Math.PI, 0);
    animGroup.add(reedMesh);
    reedGeo.dispose();

    // 5. High-Level Keywork Details (Interlocking keys, tone-hole pads, levers)
    const toneHoles = [
        { joint: 'wing', y: bootH + 0.12 * S, r: 0.014 * S, side: 'fwd' },
        { joint: 'wing', y: bootH + 0.28 * S, r: 0.014 * S, side: 'fwd' },
        { joint: 'wing', y: bootH + 0.42 * S, r: 0.015 * S, side: 'fwd' },
        { joint: 'bass', y: bootH + 0.18 * S, r: 0.016 * S, side: 'aft' },
        { joint: 'bass', y: bootH + 0.36 * S, r: 0.016 * S, side: 'aft' },
        { joint: 'bass', y: bootH + 0.54 * S, r: 0.018 * S, side: 'aft' },
        { joint: 'boot', y: bootH * 0.35, r: 0.016 * S, side: 'fwd' },
        { joint: 'boot', y: bootH * 0.65, r: 0.016 * S, side: 'fwd' }
    ];

    const padGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.006 * S, 10);
    toneHoles.forEach((hole, index) => {
        const isFwd = hole.side === 'fwd';
        const zOffset = hole.joint === 'wing' ? wingJointZ : (hole.joint === 'bass' ? bassJointZ : 0.0);
        const xOffset = isFwd ? 0.038 * S : -0.038 * S;

        const pad = makeMesh(`bassoon_tone_pad_${index + 1}`, padGeo, matLuminescentPads);
        pad.position.set(xOffset, hole.y, zOffset);
        pad.rotation.z = isFwd ? -Math.PI * 0.48 : Math.PI * 0.48;
        animGroup.add(pad);

        // Intricate tone hole cup lid
        const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [hole.r * 1.08, 0], [hole.r * 1.08, 0.005 * S], [0, 0.005 * S]
        ], 10));
        const cup = makeMesh(`bassoon_key_cup_${index + 1}`, cupGeo, matMetalKeys);
        cup.position.copy(pad.position);
        cup.rotation.copy(pad.rotation);
        if (isFwd) cup.position.x += 0.001 * S;
        else cup.position.x -= 0.001 * S;
        animGroup.add(cup);
        cupGeo.dispose();
    });
    padGeo.dispose();

    // 6. Metal Connecting Rods (Rod lines linking key cups together along the instrument joints)
    const rodPointsA = [
        [0.035 * S, bootH * 0.22, wingJointZ + 0.032 * S],
        [0.035 * S, bootH + bodyH * 0.94, wingJointZ + 0.032 * S]
    ];
    const rodGeoA = makeTaperedTube(rodPointsA, 0.0035 * S, 2, 6, { profile: 'round' });
    const keyRodA = makeMesh('bassoon_key_rod_front', rodGeoA, matMetalKeys);
    animGroup.add(keyRodA);
    rodGeoA.dispose();

    const rodPointsB = [
        [-0.035 * S, bootH * 0.22, bassJointZ - 0.032 * S],
        [-0.035 * S, bootH + bodyH * 0.88, bassJointZ - 0.032 * S]
    ];
    const rodGeoB = makeTaperedTube(rodPointsB, 0.0035 * S, 2, 6, { profile: 'round' });
    const keyRodB = makeMesh('bassoon_key_rod_back', rodGeoB, matMetalKeys);
    animGroup.add(keyRodB);
    rodGeoB.dispose();

    // Large speaker water-key lever near the top
    const waterKeyPivot = makeOffsetGroup(animGroup, 'lever_waterkey_pivot', { rot: [0, 0, 0], pos: [0.036 * S, bootH + bodyH - 0.12 * S, wingJointZ + 0.040 * S] });
    const leverPartPoints = [
        [0, 0, 0],
        [0, 0.048 * S, -0.012 * S],
        [0.008 * S, 0.052 * S, -0.016 * S]
    ];
    const leverPartGeo = makeTaperedTube(leverPartPoints, 0.0042 * S, 3, 6, { profile: 'round' });
    const waterKeyLever = makeMesh('bassoon_waterkey_lever', leverPartGeo, matMetalKeys);
    waterKeyPivot.add(waterKeyLever);
    leverPartGeo.dispose();

    // Optional Handrest (crutch) mounted on the wing joint
    if (hasHandRest) {
        const hrPivot = makeOffsetGroup(animGroup, 'handrest_offset', { rot: [0, 0, 0], pos: [0.046 * S, bootH + 0.18 * S, wingJointZ] });

        const hrStemPoints = [
            [0, 0, 0],
            [0.024 * S, 0.008 * S, 0.008 * S]
        ];
        const hrStemGeo = makeTaperedTube(hrStemPoints, 0.004 * S, 2, 6, { profile: 'round' });
        const hrStem = makeMesh('bassoon_handrest_stem', hrStemGeo, matMetalKeys);
        hrPivot.add(hrStem);
        hrStemGeo.dispose();

        const crutchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [0.012 * S, 0], [0.015 * S, 0.012 * S], [0.008 * S, 0.038 * S], [0, 0.038 * S]
        ], 10));
        const crutchMesh = makeMesh('bassoon_handrest_crutch', crutchGeo, matWoodTrim);
        crutchMesh.position.set(0.024 * S, 0.008 * S, 0.008 * S);
        crutchMesh.rotation.set(0, 0, -Math.PI * 0.15);
        hrPivot.add(crutchMesh);
        crutchGeo.dispose();
    }

    // 7. Sockets, Colliders, and Finalization
    addSocket('hand_grip_front', animGroup, [0.02 * S, bootH + bodyH * 0.35, wingJointZ], [0, 0, 0], { provides: 'hold_hand_l' });
    addSocket('hand_grip_back', animGroup, [-0.02 * S, bootH + bodyH * 0.22, bassJointZ], [0, 0, 0], { provides: 'hold_hand_r' });

    addAutoCollider(animGroup, { name: 'col_bassoon_body', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}