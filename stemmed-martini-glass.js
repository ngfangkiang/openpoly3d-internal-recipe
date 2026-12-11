// Asset: stemmed_martini_glass | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'stemmed_martini_glass',
    name: 'Stemmed Martini Glass',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_potion', 'culinary_food'],
    sceneTags: ['glass', 'drink', 'beverage', 'martini', 'cocktail', 'pickup', 'party', 'food_pack', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        liquidColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.65, min: 0.30, max: 0.85, step: 0.05 },
        oliveCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSaltRim: { type: 'boolean', group: 'structure', default: false },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Cosmopolitan', values: { rarity: 'epic', liquidColor: '', fillRatio: 0.65, oliveCount: 2, hasSaltRim: false, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Appletini', values: { rarity: 'rare', liquidColor: '#39E75F', fillRatio: 0.50, oliveCount: 1, hasSaltRim: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Emerald Royale', values: { rarity: 'legendary', liquidColor: '#00E5FF', fillRatio: 0.80, oliveCount: 3, hasSaltRim: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Neon Cyber Lounge', values: { rarity: 'epic', liquidColor: '#FF3B6B', fillRatio: 0.70, oliveCount: 2, hasSaltRim: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Golden Sour Rim', values: { rarity: 'legendary', liquidColor: '#FFD700', fillRatio: 0.55, oliveCount: 2, hasSaltRim: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['wooden_cocktail_tray', 'stylized_wine_bottle', 'luxury_ice_bucket', 'gold_champagne_flute'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options
    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const liquidColor = typeof options.liquidColor === 'string' ? options.liquidColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.30, 0.85, 0.65);
    const oliveCount = clamp(Math.round(options.oliveCount || 2), 1, 3, 2);
    const hasSaltRim = options.hasSaltRim !== undefined ? Boolean(options.hasSaltRim) : false;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, liquidColor, fillRatio, oliveCount, hasSaltRim, nightMode, scale: S });

    // Palette & Rarity defaults
    const PALETTES = {
        rare: { liquid: '#39E75F', rimAccent: '#FFFFFF', stemMetal: '#B8C4D0' }, // Mint / Lime
        epic: { liquid: '#FF3B6B', rimAccent: '#EEF5FB', stemMetal: '#D4A24C' }, // Cranberry Pink / Gold
        legendary: { liquid: '#FF9E2C', rimAccent: '#FFF6E5', stemMetal: '#FF3B6B' } // Sunset Amber / Magic Magenta
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const liqHex = resolveHex(liquidColor, pal.liquid);

    // Layout configuration matching physical glass design with thick vinyl chibi aesthetics
    const L = strictLayout({
        S,
        totalH: 0.32 * S,
        baseR: 0.08 * S,
        baseH: 0.015 * S,
        stemR: 0.012 * S,
        stemH: 0.14 * S,
        bowlH: 0.165 * S,
        bowlR: 0.11 * S,
        glassThickness: 0.008 * S
    });

    // Materials - 5-Tier Roughness Ladder with physical glass properties
    const matGlass = makeMat('mat_martini_glass', 'glass_clear', {
        color: '#FFFFFF',
        roughness: 0.08,
        metalness: 0.15,
        transparent: true,
        opacity: 0.45,
        side: THREE.FrontSide,
        depthWrite: false
    });

    const matLiquid = makeMat('mat_martini_liquid', 'emissive_core', {
        color: liqHex,
        roughness: 0.12,
        metalness: 0.05,
        emissive: liqHex,
        emissiveIntensity: nightMode ? 1.50 : 0.30,
        dayEmissive: liqHex,
        dayEmissiveIntensity: 0.30,
        nightEmissive: liqHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    const matStemMetal = makeMat('mat_martini_stem', 'metal_hardware', {
        color: pal.stemMetal,
        roughness: 0.25,
        metalness: 0.58,
        hdrMetalness: 0.90
    });

    const matSalt = makeMat('mat_martini_salt', 'stone_mineral', {
        color: pal.rimAccent,
        roughness: 0.90,
        metalness: 0.02,
        surfaceFinish: 'matte'
    });

    const matToothpick = makeMat('mat_martini_toothpick', 'wood_natural', {
        color: '#D4A24C',
        roughness: 0.75,
        metalness: 0.02
    });

    const matOliveSkin = makeMat('mat_martini_olive', 'organic_skin', {
        color: '#56A846', // Olive green
        roughness: 0.48,
        metalness: 0.05
    });

    const matOlivePimento = makeMat('mat_martini_pimento', 'organic_skin', {
        color: '#C93B4B', // Vibrant red core
        roughness: 0.35,
        metalness: 0.02
    });

    // Multi-color dynamic style updater
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const colorVal = rHex(applied.liquidColor, p.liquid);
        if (matByName.mat_martini_stem) matByName.mat_martini_stem.color.set(p.stemMetal);
        if (matByName.mat_martini_salt) matByName.mat_martini_salt.color.set(p.rimAccent);
        if (matByName.mat_martini_liquid) {
            matByName.mat_martini_liquid.color.set(colorVal);
            setDayEmissive(matByName.mat_martini_liquid, colorVal, 0.30);
            setNightEmissive(matByName.mat_martini_liquid, colorVal, 1.50);
        }
    });

    // --- STEP 1: GLASS OUTER PROFILE & STEM ---
    // Built as a beautiful beveled watertight lathe shape.
    const stemBottomY = L.baseH;
    const bowlBottomY = stemBottomY + L.stemH;
    const bowlTopY = L.totalH;

    const glassLathePoints = [
        // Base plate
        [0, 0],
        [L.baseR, 0],
        [L.baseR, L.baseH * 0.5],
        [L.stemR * 2.2, stemBottomY],
        // Stem
        [L.stemR, stemBottomY + 0.01 * S],
        [L.stemR, bowlBottomY - 0.01 * S],
        // Transition flare into the bowl bottom
        [L.stemR * 2.5, bowlBottomY],
        [L.stemR * 4.0, bowlBottomY + 0.02 * S],
        // Cone cup wall
        [L.bowlR, bowlTopY],
        // Beveled lip
        [L.bowlR - L.glassThickness, bowlTopY],
        // Inner cone wall (offset inwards)
        [L.stemR * 2.5, bowlBottomY + 0.03 * S],
        [0, bowlBottomY + 0.025 * S]
    ];

    const glassGeo = makeLatheProfile(glassLathePoints, 18);
    const glassMesh = makeMesh('martini_glass_body', glassGeo, matGlass, false);
    animGroup.add(markNamedPart(glassMesh));
    glassGeo.dispose();

    // Elegant metal collar or pedestal inlay inside the stem base for visual accent
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.stemR * 1.05, stemBottomY],
        [L.stemR * 1.80, stemBottomY + 0.012 * S],
        [L.stemR * 1.05, stemBottomY + 0.024 * S]
    ], 14));
    animGroup.add(makeMesh('martini_stem_collar', collarGeo, matStemMetal));
    collarGeo.dispose();

    // --- STEP 2: LIQUID BODY ---
    // Perfect conical fluid that sits exactly flush with the inner glass cone wall.
    // Normalized filling ratio determines the liquid depth inside the 16.5cm high cup bowl.
    const liqBaseY = bowlBottomY + 0.028 * S;
    const liqTopY = liqBaseY + (L.bowlH - 0.035 * S) * fillRatio;

    // Conical interpolation of outer radii along the bowl cone
    const evalInnerR = (y) => {
        const factor = (y - bowlBottomY) / L.bowlH;
        return L.stemR * 2.5 + (L.bowlR - L.glassThickness - L.stemR * 2.5) * factor;
    };

    const liqTopRadius = evalInnerR(liqTopY);

    const liquidLathePoints = [
        [0, liqBaseY],
        [evalInnerR(liqBaseY), liqBaseY],
        [liqTopRadius, liqTopY],
        [0, liqTopY] // Flat surface
    ];

    const liquidGeo = makeLatheProfile(liquidLathePoints, 16);
    const liquidMesh = makeMesh('martini_liquid', liquidGeo, matLiquid, false);
    animGroup.add(markNamedPart(liquidMesh));
    liquidGeo.dispose();

    // --- STEP 3: CHUNKY SALTED RIM ---
    // If enabled, generates modular, beveled, chunky salt elements arranged around the lip.
    if (hasSaltRim) {
        const saltCrystalGeo = makeRoundedBox(0.009 * S, 0.009 * S, 0.009 * S, 0.002 * S, 1, 2.3);
        const saltCount = 18;
        for (let i = 0; i < saltCount; i++) {
            const angle = (i / saltCount) * Math.PI * 2;
            const saltX = Math.cos(angle) * (L.bowlR - L.glassThickness * 0.5);
            const saltZ = Math.sin(angle) * (L.bowlR - L.glassThickness * 0.5);
            const salt = makeMesh(`martini_salt_rim_${i}`, saltCrystalGeo, matSalt);
            salt.position.set(saltX, bowlTopY + 0.002 * S, saltZ);
            salt.rotation.set(
                Math.random() * 0.2,
                angle,
                Math.random() * 0.2
            );
            animGroup.add(salt);
        }
        saltCrystalGeo.dispose();
    }

    // --- STEP 4: WOODEN COCKTAIL TOOTHPICK ---
    // A stylized tapered wood skewer that angles down into the cocktail glass.
    const toothpickLen = 0.18 * S;
    const toothpickR = 0.0035 * S;
    const stickAngZ = -Math.PI * 0.16; // Tilted downward
    const stickAngY = Math.PI * 0.25;  // Angled into standard diagonal 3/4 layout

    // Positioned so the pick spans diagonally across the glass and rests on the lip
    const stickPivot = K.makeOffsetGroup(animGroup, 'toothpick_pivot', {
        rot: [0, stickAngY, stickAngZ],
        pos: [L.bowlR * 0.46, liqTopY + 0.02 * S, 0]
    });

    const toothpickPoints = [
        [0, -toothpickLen * 0.4, 0],
        [0, toothpickLen * 0.6, 0]
    ];
    const toothpickGeo = makeTaperedTube(
        toothpickPoints.map(p => new THREE.Vector3(...p)),
        [toothpickR * 0.1, toothpickR, toothpickR * 0.1], // Double tapered needle
        8, 6
    );
    const toothpickMesh = makeMesh('martini_toothpick', toothpickGeo, matToothpick);
    stickPivot.add(toothpickMesh);
    toothpickGeo.dispose();

    // --- STEP 5: SKEWERED JUMBO OLIVES ---
    // Olives are skewered along the toothpick with procedural organic skin.
    const oliveH = 0.034 * S;
    const oliveR = 0.024 * S;
    const oliveGeo = makeSmoothBlob(oliveR, { amp: 0.04, freq: 2.0, scaleY: 1.3 });
    const pimentoGeo = makeRoundedBox(oliveR * 0.45, oliveR * 0.12, oliveR * 0.45, 0.002 * S, 1, 2.5);

    // Spacing offsets for the skewered stack
    const oliveSpacings = [-0.016 * S, 0.02 * S, 0.056 * S];

    for (let i = 0; i < oliveCount; i++) {
        const slideOffset = oliveSpacings[i];
        
        // Group for olive rotation around the stick axis
        const oliveGrp = K.makeOffsetGroup(stickPivot, `olive_skewer_group_${i}`, {
            rot: [0, i * 0.65, 0],
            pos: [0, slideOffset, 0]
        });

        // Outer Olive Flesh
        const oliveMesh = makeMesh(`martini_olive_body_${i}`, oliveGeo, matOliveSkin);
        oliveGrp.add(oliveMesh);

        // Pimento stuffed core at the front face of the olive
        const pimentoMesh = makeMesh(`martini_olive_pimento_${i}`, pimentoGeo, matOlivePimento);
        pimentoMesh.position.set(0, 0, oliveR * 1.15); // Offset to tip
        oliveGrp.add(pimentoMesh);
    }
    oliveGeo.dispose();
    pimentoGeo.dispose();

    // --- STEP 6: SOCKETS & COLLIDERS ---
    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_martini_glass', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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