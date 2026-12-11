// Asset: rainbow_shaved_ice | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rainbow_shaved_ice',
    name: 'Rainbow Shaved Ice',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.20, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['food', 'shaved_ice', 'rainbow', 'dessert', 'sweet', 'ais_kepal', 'southeast_asia', 'vinyl_chibi'],
    region: ['southeast_asia'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        rainbowIntensity: { type: 'number', group: 'style', default: 1.0, min: 0.5, max: 1.5, step: 0.1 },
        bowlStyle: { type: 'select', group: 'style', default: 'ceramic_retro', options: ['ceramic_retro', 'plastic_neon', 'coconut_shell'] },
        iceHeight: { type: 'number', group: 'proportion', default: 0.15, min: 0.11, max: 0.20, step: 0.02 },
        hasCherry: { type: 'boolean', group: 'structure', default: true },
        hasSpoon: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rakyat Rainbow Special', values: { rainbowIntensity: 1.0, bowlStyle: 'ceramic_retro', iceHeight: 0.15, hasCherry: true, hasSpoon: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Shaved Ice', values: { rainbowIntensity: 0.7, bowlStyle: 'plastic_neon', iceHeight: 0.11, hasCherry: false, hasSpoon: true, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Mega Mount Kinabalu Rainbow', values: { rainbowIntensity: 1.4, bowlStyle: 'ceramic_retro', iceHeight: 0.20, hasCherry: true, hasSpoon: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Glow Neon Night Ice', values: { rainbowIntensity: 1.2, bowlStyle: 'plastic_neon', iceHeight: 0.16, hasCherry: true, hasSpoon: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Exotic Coconut Shaved Ice', values: { rainbowIntensity: 0.9, bowlStyle: 'coconut_shell', iceHeight: 0.14, hasCherry: true, hasSpoon: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['coconut_drink_cozy', 'satay_platter_loot', 'durian_creme_puff', 'teh_tarik_cup'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rainbowIntensity = clamp(options.rainbowIntensity, 0.5, 1.5, 1.0);
    const bowlStyle = pick(options.bowlStyle, ['ceramic_retro', 'plastic_neon', 'coconut_shell'], 'ceramic_retro');
    const iceHeight = clamp(options.iceHeight, 0.11, 0.20, 0.15);
    const hasCherry = options.hasCherry !== undefined ? Boolean(options.hasCherry) : true;
    const hasSpoon = options.hasSpoon !== undefined ? Boolean(options.hasSpoon) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rainbowIntensity, bowlStyle, iceHeight, hasCherry, hasSpoon, nightMode, scale: S });

    const BOWL_COLORS = {
        ceramic_retro: { main: '#EEF5FB', rim: '#C93B4B', metal: 0.0, rough: 0.22 },
        plastic_neon: { main: '#00E5FF', rim: '#FF3B6B', metal: 0.1, rough: 0.15 },
        coconut_shell: { main: '#5A3A22', rim: '#9C6B3F', metal: 0.0, rough: 0.72 }
    };
    const activeBowl = BOWL_COLORS[bowlStyle] || BOWL_COLORS.ceramic_retro;

    const L = strictLayout({
        S,
        rBowlTop: 0.12 * S,
        rBowlBase: 0.07 * S,
        bowlH: 0.065 * S,
        iceBaseR: 0.115 * S,
        iceH: iceHeight * S,
        cherryR: 0.02 * S
    });

    // Materials Definition
    const matBowlMain = makeMat('mat_bowl_main', 'primary_surface', { color: activeBowl.main, roughness: activeBowl.rough, metalness: activeBowl.metal });
    const matBowlRim = makeMat('mat_bowl_rim', 'secondary_trim', { color: activeBowl.rim, roughness: activeBowl.rough, metalness: activeBowl.metal });
    const matSpoon = makeMat('mat_spoon_wood', 'wood_natural', { color: '#D4A24C', roughness: 0.75, metalness: 0.0 });
    
    // Gradient / Emissive properties for the rainbow ice base
    const matIceRed = makeMat('mat_ice_red', 'emissive_core', {
        color: '#FF3B6B', roughness: 0.65, metalness: 0.05,
        emissive: '#FF3B6B', emissiveIntensity: nightMode ? 1.2 * rainbowIntensity : 0.2 * rainbowIntensity,
        dayEmissive: '#FF3B6B', dayEmissiveIntensity: 0.15, nightEmissive: '#FF3B6B', nightEmissiveIntensity: 1.20
    });
    const matIceYellow = makeMat('mat_ice_yellow', 'emissive_core', {
        color: '#FFCE2C', roughness: 0.65, metalness: 0.05,
        emissive: '#FFCE2C', emissiveIntensity: nightMode ? 1.2 * rainbowIntensity : 0.2 * rainbowIntensity,
        dayEmissive: '#FFCE2C', dayEmissiveIntensity: 0.15, nightEmissive: '#FFCE2C', nightEmissiveIntensity: 1.20
    });
    const matIceGreen = makeMat('mat_ice_green', 'emissive_core', {
        color: '#46C958', roughness: 0.65, metalness: 0.05,
        emissive: '#46C958', emissiveIntensity: nightMode ? 1.2 * rainbowIntensity : 0.2 * rainbowIntensity,
        dayEmissive: '#46C958', dayEmissiveIntensity: 0.15, nightEmissive: '#46C958', nightEmissiveIntensity: 1.20
    });
    
    const matCherry = makeMat('mat_cherry_red', 'organic_skin', { color: '#B30B1E', roughness: 0.12, metalness: 0.15 });
    const matStem = makeMat('mat_cherry_stem', 'wood_natural', { color: '#2E6F40', roughness: 0.80, metalness: 0.0 });
    const matStrawLineA = makeMat('mat_straw_a', 'primary_surface', { color: '#FFF6E5', roughness: 0.35, metalness: 0.0 });
    const matStrawLineB = makeMat('mat_straw_b', 'secondary_trim', { color: '#2F6FD6', roughness: 0.35, metalness: 0.0 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const b = BOWL_COLORS[applied.bowlStyle] || BOWL_COLORS.ceramic_retro;
        if (matByName.mat_bowl_main) {
            matByName.mat_bowl_main.color.set(b.main);
            matByName.mat_bowl_main.roughness = b.rough;
            matByName.mat_bowl_main.metalness = b.metal;
        }
        if (matByName.mat_bowl_rim) {
            matByName.mat_bowl_rim.color.set(b.rim);
            matByName.mat_bowl_rim.roughness = b.rough;
            matByName.mat_bowl_rim.metalness = b.metal;
        }
        const mult = applied.rainbowIntensity;
        const nightVal = applied.nightMode ? 1.2 * mult : 0.2 * mult;
        if (matByName.mat_ice_red) {
            setDayEmissive(matByName.mat_ice_red, '#FF3B6B', 0.15 * mult);
            setNightEmissive(matByName.mat_ice_red, '#FF3B6B', 1.20 * mult);
            matByName.mat_ice_red.emissiveIntensity = nightVal;
        }
        if (matByName.mat_ice_yellow) {
            setDayEmissive(matByName.mat_ice_yellow, '#FFCE2C', 0.15 * mult);
            setNightEmissive(matByName.mat_ice_yellow, '#FFCE2C', 1.20 * mult);
            matByName.mat_ice_yellow.emissiveIntensity = nightVal;
        }
        if (matByName.mat_ice_green) {
            setDayEmissive(matByName.mat_ice_green, '#46C958', 0.15 * mult);
            setNightEmissive(matByName.mat_ice_green, '#46C958', 1.20 * mult);
            matByName.mat_ice_green.emissiveIntensity = nightVal;
        }
    });

    // 1. Build the Retro/Stylized Bowl
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBowlBase, 0], [L.rBowlBase * 1.05, 0.008 * S],
        [L.rBowlBase, 0.012 * S], [L.rBowlTop * 0.90, L.bowlH * 0.85],
        [L.rBowlTop, L.bowlH], [L.rBowlTop * 0.96, L.bowlH],
        [L.rBowlTop * 0.86, L.bowlH * 0.80], [L.rBowlBase * 0.88, 0.018 * S],
        [0, 0.012 * S]
    ], 20));
    animGroup.add(makeMesh('bowl_structure', bowlGeo, matBowlMain));
    bowlGeo.dispose();

    // Bowl Rim Ring Accent
    const bowlRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBowlTop * 0.96, L.bowlH - 0.008 * S], [L.rBowlTop + 0.003 * S, L.bowlH - 0.004 * S],
        [L.rBowlTop + 0.003 * S, L.bowlH], [L.rBowlTop * 0.96, L.bowlH]
    ], 20));
    animGroup.add(makeMesh('bowl_rim_ring', bowlRimGeo, matBowlRim));
    bowlRimGeo.dispose();

    // 2. Build the Multi-Colored/Rainbow Ice Mound
    // The shaved ice is modelled as layered segments of a sphere-dome to simulate vertical/radial sirap syrup pouring.
    // Red Segment (Left Side -Z to +X-ish)
    const iceRedGeo = makeLatheProfile([
        [0, L.bowlH - 0.004 * S], [L.iceBaseR, L.bowlH - 0.004 * S],
        [L.iceBaseR * 0.92, L.bowlH + L.iceH * 0.40], [L.iceBaseR * 0.65, L.bowlH + L.iceH * 0.78],
        [0, L.bowlH + L.iceH]
    ], 16, 0, Math.PI * 0.7);
    const iceRedMesh = makeMesh('shaved_ice_red', iceRedGeo, matIceRed, false);
    animGroup.add(markNamedPart(iceRedMesh));
    iceRedGeo.dispose();

    // Yellow Segment (Center Side)
    const iceYellowGeo = makeLatheProfile([
        [0, L.bowlH - 0.004 * S], [L.iceBaseR, L.bowlH - 0.004 * S],
        [L.iceBaseR * 0.92, L.bowlH + L.iceH * 0.40], [L.iceBaseR * 0.65, L.bowlH + L.iceH * 0.78],
        [0, L.bowlH + L.iceH]
    ], 16, Math.PI * 0.7, Math.PI * 0.6);
    const iceYellowMesh = makeMesh('shaved_ice_yellow', iceYellowGeo, matIceYellow, false);
    animGroup.add(markNamedPart(iceYellowMesh));
    iceYellowGeo.dispose();

    // Green Segment (Right Side)
    const iceGreenGeo = makeLatheProfile([
        [0, L.bowlH - 0.004 * S], [L.iceBaseR, L.bowlH - 0.004 * S],
        [L.iceBaseR * 0.92, L.bowlH + L.iceH * 0.40], [L.iceBaseR * 0.65, L.bowlH + L.iceH * 0.78],
        [0, L.bowlH + L.iceH]
    ], 16, Math.PI * 1.3, Math.PI * 0.7);
    const iceGreenMesh = makeMesh('shaved_ice_green', iceGreenGeo, matIceGreen, false);
    animGroup.add(markNamedPart(iceGreenMesh));
    iceGreenGeo.dispose();

    // 3. Optional Toppings: Red Cherry at the apex
    if (hasCherry) {
        const cherryBaseY = L.bowlH + L.iceH;
        const cherryGeo = new THREE.SphereGeometry(L.cherryR, 12, 10);
        const cherryMesh = makeMesh('cherry_fruit', cherryGeo, matCherry);
        cherryMesh.position.set(-0.012 * S, cherryBaseY + L.cherryR * 0.85, 0.008 * S);
        cherryMesh.rotation.set(0.12, 0, -0.15);
        animGroup.add(cherryMesh);
        cherryGeo.dispose();

        // Curved Cherry Stem
        const stemPts = [
            [-0.012 * S, cherryBaseY + L.cherryR * 1.6, 0.008 * S],
            [-0.004 * S, cherryBaseY + L.cherryR * 2.5, 0.022 * S],
            [0.018 * S, cherryBaseY + L.cherryR * 3.4, 0.040 * S],
            [0.038 * S, cherryBaseY + L.cherryR * 3.1, 0.052 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, 0.0028 * S, 6, 6);
        animGroup.add(makeMesh('cherry_stem', stemGeo, matStem));
        stemGeo.dispose();
    }

    // 4. Cozy Southeast Asian Wooden Spoon Insertion
    if (hasSpoon) {
        const spoonAngle = -Math.PI * 0.22;
        const sCos = Math.cos(spoonAngle), sSin = Math.sin(spoonAngle);
        
        // Spoon stem/handle extending outward
        const spoonHandlePts = [
            [0.03 * S * sCos, L.bowlH + L.iceH * 0.35, 0.05 * S * sSin],
            [0.08 * S * sCos, L.bowlH + L.iceH * 0.65, 0.10 * S * sSin],
            [0.14 * S * sCos, L.bowlH + L.iceH * 1.05, 0.16 * S * sSin],
            [0.18 * S * sCos, L.bowlH + L.iceH * 1.24, 0.20 * S * sSin]
        ];
        const spoonHandleGeo = makeTaperedTube(spoonHandlePts, 0.007 * S, 8, 6, { profile: 'flat' });
        const spoonHandleMesh = makeMesh('wooden_spoon_handle', spoonHandleGeo, matSpoon);
        animGroup.add(spoonHandleMesh);
        spoonHandleGeo.dispose();

        // Oval Spoon Head scoop
        const scoopGeo = makeRoundedBox(0.032 * S, 0.008 * S, 0.052 * S, 0.003 * S, 2, 2);
        const scoopMesh = makeMesh('wooden_spoon_scoop', scoopGeo, matSpoon);
        scoopMesh.position.set(0.022 * S * sCos, L.bowlH + L.iceH * 0.28, 0.04 * S * sSin);
        scoopMesh.rotation.set(0.24, spoonAngle, -0.42);
        animGroup.add(scoopMesh);
        scoopGeo.dispose();
    }

    // 5. Classic Striped Beverage Straw Inserted into Ice
    const strawAngle = Math.PI * 0.18;
    const stCos = Math.cos(strawAngle), stSin = Math.sin(strawAngle);
    
    // Generate segment nodes for a retro striped straw
    const strawPts = [
        [-0.04 * S * stCos, L.bowlH + L.iceH * 0.40, -0.04 * S * stSin],
        [-0.09 * S * stCos, L.bowlH + L.iceH * 0.85, -0.09 * S * stSin],
        [-0.15 * S * stCos, L.bowlH + L.iceH * 1.35, -0.15 * S * stSin],
        [-0.17 * S * stCos, L.bowlH + L.iceH * 1.50, -0.18 * S * stSin]
    ];
    
    // Creating striped patterns along the tube
    for (let i = 0; i < strawPts.length - 1; i++) {
        const segPts = [strawPts[i], strawPts[i + 1]];
        const strawSegGeo = makeTaperedTube(segPts, 0.0075 * S, 8, 4);
        const activeStrawMat = (i % 2 === 0) ? matStrawLineA : matStrawLineB;
        const segMesh = makeMesh(`straw_segment_${i}`, strawSegGeo, activeStrawMat);
        animGroup.add(segMesh);
        strawSegGeo.dispose();
    }

    // 6. Sockets & Physics Colliders
    addSocket('pickup_mouth', animGroup, [0, L.bowlH + L.iceH, 0], [0, 0, 0], { provides: 'consume_source' });
    addAutoCollider(animGroup, { name: 'col_shaved_ice_base', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}