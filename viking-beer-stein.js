// Asset: viking_beer_stein | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'viking_beer_stein',
    name: 'Viking Wooden Beer Stein',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink'],
    sceneTags: ['stein', 'mug', 'beer', 'drink', 'wood', 'viking', 'medieval', 'tavern', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        woodTone: { type: 'select', group: 'style', default: 'dark_oak', options: ['ash_blonde', 'cherry_red', 'dark_oak'] },
        foamLevel: { type: 'number', group: 'proportion', default: 0.75, min: 0.40, max: 0.95, step: 0.05 },
        hasIronBands: { type: 'boolean', group: 'structure', default: true },
        hasEngravings: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Tavern Master Stein', values: { woodTone: 'dark_oak', foamLevel: 0.75, hasIronBands: true, hasEngravings: true, scale: 1.0 } },
        compact_min: { label: 'Thief Mug', values: { woodTone: 'ash_blonde', foamLevel: 0.40, hasIronBands: false, hasEngravings: false, scale: 0.80 } },
        grand_max: { label: 'Odin Horn Stein', values: { woodTone: 'cherry_red', foamLevel: 0.95, hasIronBands: true, hasEngravings: true, scale: 1.25 } },
        night_or_state: { label: 'Glow Brew Stein', values: { woodTone: 'dark_oak', foamLevel: 0.80, hasIronBands: true, hasEngravings: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Wood Tankard', values: { woodTone: 'cherry_red', foamLevel: 0.60, hasIronBands: false, hasEngravings: true, scale: 1.0 } }
    },
    relatedAssets: ['stylized_wooden_keg', 'viking_feast_table', 'roasted_boar_feast', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodTone = pick(options.woodTone, ['ash_blonde', 'cherry_red', 'dark_oak'], 'dark_oak');
    const foamLevel = clamp(options.foamLevel, 0.40, 0.95, 0.75);
    const hasIronBands = options.hasIronBands !== undefined ? Boolean(options.hasIronBands) : true;
    const hasEngravings = options.hasEngravings !== undefined ? Boolean(options.hasEngravings) : true;
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ woodTone, foamLevel, hasIronBands, hasEngravings, scale: S });

    const WOOD_PALETTES = {
        'ash_blonde': { wood: '#C29F75', metal: '#828C96', liquid: '#DFB05B' },
        'cherry_red': { wood: '#8B3E2F', metal: '#C5A059', liquid: '#ECAE35' },
        'dark_oak': { wood: '#5A3A22', metal: '#525964', liquid: '#E29727' }
    };
    const pal = WOOD_PALETTES[woodTone] || WOOD_PALETTES['dark_oak'];

    const L = strictLayout({
        S,
        baseR: 0.09 * S,
        topR: 0.075 * S,
        height: 0.20 * S,
        wallThickness: 0.012 * S,
        handleOffset: 0.095 * S
    });

    // PBR Roughness Ladder Materials
    const matWood = makeMat('mat_stein_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'bark'
    });
    const matMetal = makeMat('mat_stein_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.85
    });
    const matFoam = makeMat('mat_stein_foam', 'organic_skin', {
        color: '#FFFDFC',
        roughness: 0.65,
        metalness: 0.02
    });
    const matLiquid = makeMat('mat_stein_liquid', 'emissive_core', {
        color: pal.liquid,
        roughness: 0.12,
        metalness: 0.10,
        emissive: pal.liquid,
        emissiveIntensity: 0.25
    });

    registerStyleUpdater((applied, { matByName }) => {
        const p = WOOD_PALETTES[applied.woodTone] || WOOD_PALETTES['dark_oak'];
        if (matByName.mat_stein_wood) matByName.mat_stein_wood.color.set(p.wood);
        if (matByName.mat_stein_metal) matByName.mat_stein_metal.color.set(p.metal);
        if (matByName.mat_stein_liquid) matByName.mat_stein_liquid.color.set(p.liquid);
    });

    // --- STEP 1: Main Stein Wooden Body (Beveled Slats via Lathe/Box structures) ---
    // Multi-slat cylindrical structure modeled beautifully using tapered beveled lathe.
    const bodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.baseR, 0],
        [L.baseR * 1.03, 0.015 * S],
        [L.topR * 1.03, L.height - 0.015 * S],
        [L.topR, L.height],
        [L.topR - L.wallThickness, L.height],
        [L.baseR - L.wallThickness, 0.018 * S],
        [0, 0.018 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('stein_body', bodyGeo, matWood)));
    bodyGeo.dispose();

    // --- STEP 2: Ornamental Planking / Slat lines ---
    if (hasEngravings) {
        // Sculpt beveled vertical grooves to give it a segmented stave appearance
        const grooveGeo = new THREE.BoxGeometry(0.005 * S, L.height * 0.94, 0.006 * S);
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2;
            const avgR = (L.baseR + L.topR) * 0.5;
            const groove = makeMesh(`stein_groove_${i}`, grooveGeo, matWood);
            groove.position.set(Math.cos(angle) * (avgR - 0.002 * S), L.height * 0.48, Math.sin(angle) * (avgR - 0.002 * S));
            groove.rotation.y = -angle;
            animGroup.add(groove);
        }
        grooveGeo.dispose();
    }

    // --- STEP 3: Reinforcing Iron/Metal Bands ---
    if (hasIronBands) {
        // Bottom metal ring
        const lowerBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.baseR * 0.99, 0.02 * S],
            [L.baseR * 1.05, 0.02 * S],
            [L.baseR * 1.05, 0.05 * S],
            [L.baseR * 0.99, 0.05 * S]
        ], 16));
        animGroup.add(makeMesh('stein_lower_band', lowerBandGeo, matMetal));
        lowerBandGeo.dispose();

        // Upper metal ring
        const upperBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.topR * 0.99, L.height * 0.70],
            [L.topR * 1.05, L.height * 0.70],
            [L.topR * 1.05, L.height * 0.85],
            [L.topR * 0.99, L.height * 0.85]
        ], 16));
        animGroup.add(makeMesh('stein_upper_band', upperBandGeo, matMetal));
        upperBandGeo.dispose();

        // Domed hardware rivets
        const rivetGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
        for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2 + 0.3; // slightly offset from grooves
            // Lower band rivet
            const rivetL = makeMesh(`stein_rivet_lower_${i}`, rivetGeo, matMetal);
            rivetL.position.set(Math.cos(angle) * L.baseR * 1.04, 0.035 * S, Math.sin(angle) * L.baseR * 1.04);
            animGroup.add(rivetL);

            // Upper band rivet
            const rivetU = makeMesh(`stein_rivet_upper_${i}`, rivetGeo, matMetal);
            rivetU.position.set(Math.cos(angle) * L.topR * 1.04, L.height * 0.77, Math.sin(angle) * L.topR * 1.04);
            animGroup.add(rivetU);
        }
        rivetGeo.dispose();
    }

    // --- STEP 4: Heavy Sculpted Wooden Handle ---
    // Formed out of curved tapered path
    const handlePts = [
        [0, L.height * 0.80, L.topR * 0.92],
        [0, L.height * 0.85, L.topR + 0.055 * S],
        [0, L.height * 0.45, L.baseR + 0.065 * S],
        [0, L.height * 0.15, L.baseR * 0.92]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.016 * S, 8, 6, { profile: 'rounded' });
    const handleMesh = makeMesh('stein_handle', handleGeo, matWood);
    animGroup.add(handleMesh);
    handleGeo.dispose();

    // Joint caps for handle mounting
    const jointCapGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.008 * S, 8);
    jointCapGeo.rotateX(Math.PI * 0.5);

    const upperJoint = makeMesh('stein_handle_joint_top', jointCapGeo, matMetal);
    upperJoint.position.set(0, L.height * 0.78, L.topR * 0.95);
    animGroup.add(upperJoint);

    const lowerJoint = makeMesh('stein_handle_joint_bot', jointCapGeo, matMetal);
    lowerJoint.position.set(0, L.height * 0.18, L.baseR * 0.95);
    animGroup.add(lowerJoint);
    jointCapGeo.dispose();

    // --- STEP 5: Liquid & Frothy Foam Head ---
    const innerLiquidR = L.topR - L.wallThickness - 0.002 * S;
    const liquidTopY = L.height * 0.88;

    // Golden Brew surface level
    const liqGeo = makeLatheProfile([
        [0, L.height * 0.15],
        [innerLiquidR * 0.95, L.height * 0.15],
        [innerLiquidR, liquidTopY],
        [0, liquidTopY]
    ], 12);
    animGroup.add(makeMesh('stein_brew_liquid', liqGeo, matLiquid, false));
    liqGeo.dispose();

    // Thick overflow foam cap
    const foamCapY = L.height * 0.86 + (L.height * 0.15) * foamLevel;
    const foamBaseGeo = makeLatheProfile([
        [0, foamCapY],
        [innerLiquidR * 1.02, foamCapY],
        [L.topR * 1.06, foamCapY + 0.018 * S],
        [L.topR * 0.90, foamCapY + 0.032 * S],
        [0, foamCapY + 0.035 * S]
    ], 14);
    animGroup.add(makeMesh('stein_foam_cap', foamBaseGeo, matFoam));
    foamBaseGeo.dispose();

    // Procedural foam bubbles / overflow drips down the side
    const foamBubbleGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
    
    // Crest bubbles
    const bubblePlacements = [
        [0.02 * S, foamCapY + 0.030 * S, 0.03 * S, 1.0],
        [-0.03 * S, foamCapY + 0.028 * S, -0.02 * S, 0.85],
        [0.05 * S, foamCapY + 0.025 * S, -0.04 * S, 0.75],
        [-0.04 * S, foamCapY + 0.032 * S, 0.04 * S, 0.90],
        [0, foamCapY + 0.036 * S, 0, 1.15]
    ];
    bubblePlacements.forEach(([bx, by, bz, bs], index) => {
        const bubble = makeMesh(`stein_foam_bubble_${index + 1}`, foamBubbleGeo, matFoam);
        bubble.position.set(bx, by, bz);
        bubble.scale.setScalar(bs);
        animGroup.add(bubble);
    });

    // Overflow drip on the opposite side of the handle (Front-Left quadrant)
    const dripPtS = [
        [-L.topR * 0.95, foamCapY + 0.015 * S, 0.02 * S],
        [-L.topR * 1.06, foamCapY * 0.96, 0.03 * S],
        [-L.topR * 1.03, foamCapY * 0.88, 0.04 * S],
        [-L.topR * 1.01, foamCapY * 0.80, 0.04 * S]
    ];
    const dripGeo = makeTaperedTube(dripPtS, 0.012 * S, 6, 4, { profile: 'rounded' });
    const dripMesh = makeMesh('stein_foam_drip', dripGeo, matFoam);
    animGroup.add(dripMesh);
    dripGeo.dispose();
    foamBubbleGeo.dispose();

    // --- STEP 6: Sockets & Physics Colliders ---
    addSocket('pickup_handle', animGroup, [0, L.height * 0.5, L.topR + 0.025 * S], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_stein_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}