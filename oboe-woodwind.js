// Asset: oboe_woodwind | Pack: music_stage | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'oboe_woodwind',
    name: 'Oboe Woodwind',
    pack: 'music_stage',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'musical_instrument', 'playable_item'],
    sceneTags: ['instrument', 'oboe', 'woodwind', 'music', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        bellFlare: { type: 'number', group: 'proportion', default: 0.088, min: 0.072, max: 0.108, step: 0.008 },
        keyMaterial: { type: 'select', group: 'style', default: 'silver_plated', options: ['silver_plated', 'gilded_gold', 'dark_nickel'] },
        hasReedGuard: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Symphonic Oboe', values: { rarity: 'epic', bellFlare: 0.088, keyMaterial: 'silver_plated', hasReedGuard: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Student Musette', values: { rarity: 'rare', bellFlare: 0.072, keyMaterial: 'dark_nickel', hasReedGuard: true, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Orchestral Conservatoire', values: { rarity: 'legendary', bellFlare: 0.108, keyMaterial: 'gilded_gold', hasReedGuard: false, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Astral Resonance Oboe', values: { rarity: 'legendary', bellFlare: 0.096, keyMaterial: 'gilded_gold', hasReedGuard: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Outdoor Marching Oboe', values: { rarity: 'rare', bellFlare: 0.080, keyMaterial: 'silver_plated', hasReedGuard: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['grand_piano_forte', 'stylized_acoustic_lute', 'music_performance_stage', 'brass_trumpet_hero'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const bellFlareVal = clamp(options.bellFlare, 0.072, 0.108, 0.088);
    const keyMaterial = pick(options.keyMaterial, ['silver_plated', 'gilded_gold', 'dark_nickel'], 'silver_plated');
    const hasReedGuard = options.hasReedGuard !== undefined ? Boolean(options.hasReedGuard) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, bellFlare: bellFlareVal, keyMaterial, hasReedGuard, nightMode, scale: S });

    // Palette Definitions (Main Wood, Key Plating, and Glow colors)
    const PALETTES = {
        rare: { wood: '#3A281E', keySilver: '#8E99A8', keyGold: '#BFA370', keyNickel: '#4B535E', glow: '#2F81F7' },
        epic: { wood: '#1E1712', keySilver: '#D0D8E4', keyGold: '#D4A24C', keyNickel: '#34383F', glow: '#A371F7' },
        legendary: { wood: '#110D0A', keySilver: '#EEF5FB', keyGold: '#E6B84C', keyNickel: '#202226', glow: '#FF3B6B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;

    const keyColors = {
        silver_plated: pal.keySilver,
        gilded_gold: pal.keyGold,
        dark_nickel: pal.keyNickel
    };
    const keyHex = keyColors[keyMaterial] || pal.keySilver;
    const glowHex = pal.glow;

    const L = strictLayout({
        S,
        totalH: 0.68 * S,
        bellH: 0.14 * S,
        rBellBase: bellFlareVal * S,
        rBellTop: 0.038 * S,
        rBodyBot: 0.030 * S,
        rBodyTop: 0.018 * S,
        reedH: 0.06 * S,
        rReedBase: 0.007 * S,
        rReedTip: 0.003 * S
    });

    // Material Declarations
    const matWood = makeMat('mat_oboe_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.70,
        metalness: 0.04,
        microKind: 'bark'
    });

    const matKeys = makeMat('mat_oboe_keys', 'metal_hardware', {
        color: keyHex,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.90
    });

    const matReed = makeMat('mat_oboe_reed', 'organic_skin', {
        color: '#D2A172', // Cane color
        roughness: 0.60,
        metalness: 0.0
    });

    const matCork = makeMat('mat_oboe_cork', 'wood_natural', {
        color: '#B08863',
        roughness: 0.85,
        metalness: 0.0,
        microKind: 'cork'
    });

    const matGlow = makeMat('mat_oboe_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.15,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.0,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const kColors = {
            silver_plated: p.keySilver,
            gilded_gold: p.keyGold,
            dark_nickel: p.keyNickel
        };
        const kHex = kColors[applied.keyMaterial] || p.keySilver;
        const g = p.glow;

        if (matByName.mat_oboe_wood) matByName.mat_oboe_wood.color.set(p.wood);
        if (matByName.mat_oboe_keys) matByName.mat_oboe_keys.color.set(kHex);
        if (matByName.mat_oboe_glow) {
            matByName.mat_oboe_glow.color.set(g);
            setDayEmissive(matByName.mat_oboe_glow, g, 0.0);
            setNightEmissive(matByName.mat_oboe_glow, g, 1.50);
        }
    });

    // 1. Sculpt the Main Wood Body & Flared Bell (Lathe Profile)
    // Floor is at y = 0.
    const bodyPoints = [
        [0, 0],
        [L.rBellBase, 0],
        [L.rBellBase * 0.96, L.bellH * 0.15],
        [L.rBellTop * 1.15, L.bellH * 0.90],
        [L.rBellTop, L.bellH],
        [L.rBodyBot, L.bellH + 0.01 * S],
        [L.rBodyBot * 0.96, L.bellH + 0.08 * S],
        [L.rBodyTop * 1.12, L.totalH - 0.02 * S],
        [L.rBodyTop, L.totalH],
        [0, L.totalH]
    ];
    const oboeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile(bodyPoints, 18));
    const oboeBodyMesh = markNamedPart(makeMesh('oboe_main_body', oboeBodyGeo, matWood));
    animGroup.add(oboeBodyMesh);
    oboeBodyGeo.dispose();

    // 2. Bell Metal Tenon Ring
    const bellRingPoints = [
        [L.rBellBase * 0.98, 0.002 * S],
        [L.rBellBase * 1.04, 0.006 * S],
        [L.rBellBase * 1.04, 0.014 * S],
        [L.rBellBase * 0.98, 0.018 * S]
    ];
    const bellRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(bellRingPoints, 18));
    const bellRingMesh = makeMesh('oboe_bell_ring', bellRingGeo, matKeys);
    animGroup.add(bellRingMesh);
    bellRingGeo.dispose();

    // Middle joint metal tenon collar
    const midCollarPoints = [
        [L.rBellTop, L.bellH],
        [L.rBellTop * 1.08, L.bellH + 0.005 * S],
        [L.rBellTop * 1.08, L.bellH + 0.012 * S],
        [L.rBellTop, L.bellH + 0.015 * S]
    ];
    const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile(midCollarPoints, 16));
    const midCollarMesh = makeMesh('oboe_mid_collar', midCollarGeo, matKeys);
    animGroup.add(midCollarMesh);
    midCollarGeo.dispose();

    // 3. Double Reed & Brass Staple (Top mouthpiece)
    if (!hasReedGuard) {
        // Brass staple (metal tube connecting reed to body)
        const staplePoints = [
            [0, L.totalH],
            [L.rReedBase * 0.9, L.totalH],
            [L.rReedBase * 0.7, L.totalH + L.reedH * 0.45],
            [0, L.totalH + L.reedH * 0.45]
        ];
        const stapleGeo = bakeConvexEdgeHighlight(makeLatheProfile(staplePoints, 12));
        const stapleMesh = makeMesh('oboe_reed_staple', stapleGeo, matKeys);
        animGroup.add(stapleMesh);
        stapleGeo.dispose();

        // Cork wrapping at the base of staple
        const corkPoints = [
            [L.rReedBase * 0.92, L.totalH],
            [L.rReedBase * 1.15, L.totalH + 0.002 * S],
            [L.rReedBase * 1.15, L.totalH + 0.012 * S],
            [L.rReedBase * 0.92, L.totalH + 0.014 * S]
        ];
        const corkGeo = makeLatheProfile(corkPoints, 12);
        const corkMesh = makeMesh('oboe_staple_cork', corkGeo, matCork);
        animGroup.add(corkMesh);
        corkGeo.dispose();

        // Dual flat cane reed sheets
        const reedW = 0.012 * S;
        const reedThick = 0.003 * S;
        const reedHVal = L.reedH * 0.55;
        const reedGeo = bakeConvexEdgeHighlight(makeRoundedBox(reedW, reedHVal, reedThick, 0.001 * S, 2, 2.5));

        const reedLeft = makeMesh('oboe_cane_reed_l', reedGeo, matReed);
        reedLeft.position.set(0, L.totalH + L.reedH * 0.45 + reedHVal * 0.5, 0.001 * S);
        reedLeft.rotation.x = 0.04;
        animGroup.add(reedLeft);

        const reedRight = makeMesh('oboe_cane_reed_r', reedGeo, matReed);
        reedRight.position.set(0, L.totalH + L.reedH * 0.45 + reedHVal * 0.5, -0.001 * S);
        reedRight.rotation.x = -0.04;
        animGroup.add(reedRight);

        reedGeo.dispose();
    } else {
        // Sculpted Protective Wood/Plastic Reed Cap
        const capPoints = [
            [0, L.totalH],
            [L.rBodyTop * 1.15, L.totalH],
            [L.rBodyTop * 0.85, L.totalH + L.reedH + 0.01 * S],
            [L.rBodyTop * 0.35, L.totalH + L.reedH + 0.015 * S],
            [0, L.totalH + L.reedH + 0.015 * S]
        ];
        const capGeo = bakeConvexEdgeHighlight(makeLatheProfile(capPoints, 16));
        const capMesh = makeMesh('oboe_reed_guard_cap', capGeo, matWood);
        animGroup.add(capMesh);
        capGeo.dispose();
    }

    // 4. Procedural Keys & Metal Key Rods (Tone Holes & Keywork)
    // Vertical keywork rods spanning along the upper and lower joints
    const rodRadius = 0.003 * S;
    const makeKeyRod = (name, length, xPos, zPos, startY) => {
        const points = [];
        for (let i = 0; i <= 5; i++) {
            points.push([xPos, startY + (i / 5) * length, zPos]);
        }
        const rodGeo = makeTaperedTube(points, rodRadius, 8, 4, { profile: 'cylinder' });
        const rodMesh = makeMesh(name, rodGeo, matKeys);
        animGroup.add(rodMesh);
        rodGeo.dispose();
    };

    // Main structural rod pairs (left and right side key controls)
    const upperJointH = L.totalH - L.bellH - 0.02 * S;
    makeKeyRod('oboe_key_rod_front_l', upperJointH * 0.75, 0.020 * S, 0.015 * S, L.bellH + 0.08 * S);
    makeKeyRod('oboe_key_rod_front_r', upperJointH * 0.80, -0.020 * S, 0.015 * S, L.bellH + 0.05 * S);
    makeKeyRod('oboe_key_rod_back', upperJointH * 0.65, 0.0, -0.025 * S, L.bellH + 0.12 * S);

    // Tone Hole Pads & Interactive Key Caps
    const keyCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.015 * S, 0.004 * S], [0.011 * S, 0.007 * S], [0, 0.007 * S]
    ], 10));
    const padGlowGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.003 * S, 8);

    // Procedural distribution of tone holes & key lids along the body
    const keyHeights = [
        L.bellH + 0.08 * S,
        L.bellH + 0.13 * S,
        L.bellH + 0.18 * S,
        L.bellH + 0.23 * S,
        L.bellH + 0.28 * S,
        L.bellH + 0.35 * S,
        L.bellH + 0.40 * S,
        L.bellH + 0.45 * S,
        L.bellH + 0.50 * S,
        L.bellH + 0.55 * S,
        L.bellH + 0.60 * S
    ];

    keyHeights.forEach((h, index) => {
        // Tone holes face front +Z, with slightly randomized angles for hand-sculpted look
        const angleOffset = (index % 3 - 1) * 0.08; 
        const cosA = Math.cos(angleOffset);
        const sinA = Math.sin(angleOffset);
        
        // Approximate body radius at this height
        const pct = (h - L.bellH) / (L.totalH - L.bellH);
        const bodyR = L.rBodyBot - (L.rBodyBot - L.rBodyTop) * pct;

        // Key Cap Mesh
        const key = makeMesh(`oboe_key_cap_${index + 1}`, keyCapGeo, matKeys);
        key.position.set(sinA * (bodyR + 0.003 * S), h, cosA * (bodyR + 0.003 * S));
        key.rotation.set(0.44, angleOffset, 0); // Tilted forward slightly
        animGroup.add(key);

        // Intricate tone holes mounting arm to rod
        const armPoints = [
            [sinA * bodyR, h, cosA * bodyR],
            [index % 2 === 0 ? 0.018 * S : -0.018 * S, h, 0.014 * S]
        ];
        const armGeo = makeTaperedTube(armPoints, 0.002 * S, 6, 3, { profile: 'cylinder' });
        const armMesh = makeMesh(`oboe_key_arm_${index + 1}`, armGeo, matKeys);
        animGroup.add(armMesh);
        armGeo.dispose();

        // Inner glowing magical gem for magical night resonance
        if (nightMode) {
            const glowPad = makeMesh(`oboe_key_glow_${index + 1}`, padGlowGeo, matGlow);
            glowPad.position.set(sinA * (bodyR + 0.004 * S), h + 0.003 * S, cosA * (bodyR + 0.004 * S));
            glowPad.rotation.set(0.44, angleOffset, 0);
            animGroup.add(glowPad);
        }
    });

    keyCapGeo.dispose();
    padGlowGeo.dispose();

    // 5. Left & Right hand resting thumb rest (Back side support flange)
    const thumbRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.015 * S, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.5));
    const thumbRest = makeMesh('oboe_thumb_rest', thumbRestGeo, matKeys);
    thumbRest.position.set(0, L.bellH + 0.26 * S, -L.rBodyBot - 0.006 * S);
    animGroup.add(thumbRest);
    thumbRestGeo.dispose();

    // Sockets & Affordances
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.bellH + 0.32 * S, 0.02 * S], [0, 0, 0], { provides: 'tool' }); // Main play grip
    addSocket('music_fx', animGroup, [0, 0.02 * S, 0], [Math.PI / 2, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] }); // Bell soundwaves

    // Capsule collider wrapping the length of the oboe
    addAutoCollider(animGroup, { name: 'col_oboe_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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