// Asset: steeping_tea_bag | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Description: A charming, stylized cozy steeping tea bag with a suspended ceramic mug, transparent steeping tea liquid inside, tag, and string.

export const meta = {
    id: 'steeping_tea_bag',
    name: 'Steeping Tea Bag',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['tea', 'cup', 'cozy', 'beverage', 'ceramic', 'food', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        teaFlavor: { type: 'select', group: 'style', default: 'chamomile', options: ['matcha', 'chamomile', 'hibiscus'] },
        cupColor: { type: 'color', group: 'style', default: '' },
        liquidSteepRatio: { type: 'number', group: 'proportion', default: 0.75, min: 0.40, max: 0.90, step: 0.10 },
        hasSteamCloud: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cozy Chamomile Cup', values: { teaFlavor: 'chamomile', cupColor: '', liquidSteepRatio: 0.75, hasSteamCloud: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Matcha Shot', values: { teaFlavor: 'matcha', cupColor: '', liquidSteepRatio: 0.40, hasSteamCloud: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Hibiscus Mug', values: { teaFlavor: 'hibiscus', cupColor: '', liquidSteepRatio: 0.90, hasSteamCloud: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Sleepy Blend', values: { teaFlavor: 'chamomile', cupColor: '#3A414A', liquidSteepRatio: 0.80, hasSteamCloud: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Ruby Infuser', values: { teaFlavor: 'hibiscus', cupColor: '#FFF6E5', liquidSteepRatio: 0.60, hasSteamCloud: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_wooden_keg', 'honey_pot_pickup', 'royal_gilded_chalice'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const teaFlavor = pick(options.teaFlavor, ['matcha', 'chamomile', 'hibiscus'], 'chamomile');
    const cupColor = typeof options.cupColor === 'string' ? options.cupColor.trim() : '';
    const liquidSteepRatio = clamp(options.liquidSteepRatio, 0.40, 0.90, 0.75);
    const hasSteamCloud = options.hasSteamCloud !== undefined ? Boolean(options.hasSteamCloud) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ teaFlavor, cupColor, liquidSteepRatio, hasSteamCloud, nightMode, scale: S });

    // Palette Configurations for distinct flavors
    const FLAVORS = {
        matcha: { liquid: '#56A846', mug: '#FFF6E5', accent: '#2E6F40' },
        chamomile: { liquid: '#FF9E2C', mug: '#2F6FD6', accent: '#D4A24C' },
        hibiscus: { liquid: '#C93B4B', mug: '#EEF5FB', accent: '#FF3B6B' }
    };
    const activeFlavor = FLAVORS[teaFlavor] || FLAVORS.chamomile;
    const resolvedMugColor = resolveHex(cupColor, activeFlavor.mug);

    const L = strictLayout({
        S,
        rMug: 0.12 * S,
        mugH: 0.16 * S,
        rTeabag: 0.045 * S,
        teabagH: 0.065 * S
    });

    // Master PBR Roughness & Slot Assignments
    const matMug = makeMat('mat_tea_mug', 'primary_surface', { color: resolvedMugColor, roughness: 0.32, metalness: 0.05 });
    const matLiquid = makeMat('mat_tea_liquid', 'emissive_core', {
        color: activeFlavor.liquid, roughness: 0.12, metalness: 0.05, transparent: true, opacity: 0.85,
        emissive: activeFlavor.liquid, emissiveIntensity: nightMode ? 1.20 : 0.25,
        dayEmissive: activeFlavor.liquid, dayEmissiveIntensity: 0.25, nightEmissive: activeFlavor.liquid, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    const matBag = makeMat('mat_tea_bag', 'cloth_accent', { color: '#FFF6E5', roughness: 0.88, metalness: 0.0, microKind: 'cloth' });
    const matTag = makeMat('mat_tea_tag', 'wood_natural', { color: activeFlavor.accent, roughness: 0.78, metalness: 0.0, microKind: 'cork' });
    const matString = makeMat('mat_tea_string', 'cloth_accent', { color: '#EEF5FB', roughness: 0.90, metalness: 0.0 });
    const matSteam = makeMat('mat_tea_steam', 'glass_clear', { color: '#8FD3F4', roughness: 0.15, metalness: 0.05, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const f = FLAVORS[applied.teaFlavor] || FLAVORS.chamomile;
        const resolvedMug = rHex(applied.cupColor, f.mug);

        if (matByName.mat_tea_mug) matByName.mat_tea_mug.color.set(resolvedMug);
        if (matByName.mat_tea_tag) matByName.mat_tea_tag.color.set(f.accent);
        if (matByName.mat_tea_liquid) {
            matByName.mat_tea_liquid.color.set(f.liquid);
            setDayEmissive(matByName.mat_tea_liquid, f.liquid, 0.25);
            setNightEmissive(matByName.mat_tea_liquid, f.liquid, 1.20);
        }
    });

    // 1. Cozy Rounded Ceramic Mug / Cup Body
    const mugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rMug * 0.70, 0],
        [L.rMug, L.mugH * 0.15],
        [L.rMug * 1.05, L.mugH * 0.50],
        [L.rMug, L.mugH],
        [L.rMug * 0.90, L.mugH],
        [L.rMug * 0.90, L.mugH * 0.92],
        [L.rMug * 0.95, L.mugH * 0.50],
        [L.rMug * 0.90, L.mugH * 0.12],
        [L.rMug * 0.60, L.mugH * 0.08],
        [0, L.mugH * 0.08]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('tea_mug_ceramic', mugGeo, matMug)));
    mugGeo.dispose();

    // 2. Thick, Ergonomic C-Shaped Handle
    const handlePts = [];
    for (let i = 0; i <= 8; i++) {
        const t = i / 8;
        const angle = -Math.PI * 0.45 + t * Math.PI * 1.1;
        const hR = L.rMug * 0.35;
        const hx = L.rMug * 0.90 + Math.cos(angle) * hR;
        const hy = L.mugH * 0.50 + Math.sin(angle) * hR * 1.1;
        handlePts.push([hx, hy, 0]);
    }
    const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, 0.016 * S, 12, 6, { profile: 'round' }));
    animGroup.add(makeMesh('tea_mug_handle', handleGeo, matMug));
    handleGeo.dispose();

    // 3. Steeped Transparent Tea Liquid
    const liqTopY = L.mugH * 0.15 + (L.mugH * 0.72) * liquidSteepRatio;
    const liqGeo = makeLatheProfile([
        [0, L.mugH * 0.10],
        [L.rMug * 0.78, L.mugH * 0.12],
        [L.rMug * 0.91, L.mugH * 0.50],
        [L.rMug * 0.88, liqTopY],
        [0, liqTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('tea_mug_liquid', liqGeo, matLiquid, false)));
    liqGeo.dispose();

    // 4. Steeping Tea Bag (Semi-submerged / floating tilted inside the cup)
    const teabagPivot = makeOffsetGroup(animGroup, 'tea_bag_pivot', {
        rot: [0.12, 0.22, -0.15],
        pos: [L.rMug * 0.15, liqTopY - L.teabagH * 0.32, -L.rMug * 0.10]
    });
    
    // Form the folded triangular tea bag structure using makeRoundedBox with a taper
    const bagGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rTeabag * 1.5, L.teabagH, L.rTeabag * 0.78, 
        0.008 * S, 
        { taper: 0.65, taperAnchor: 'top' }
    ));
    teabagPivot.add(makeMesh('tea_bag_mesh', bagGeo, matBag));
    bagGeo.dispose();

    // Tea bag top fold / seal strip
    const sealGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.rTeabag * 1.6, 0.008 * S, L.rTeabag * 0.40,
        0.002 * S
    ));
    const sealMesh = makeMesh('tea_bag_seal', sealGeo, matTag);
    sealMesh.position.set(0, L.teabagH * 0.48, 0);
    teabagPivot.add(sealMesh);
    sealGeo.dispose();

    // 5. Hanging Cord / Tea String (Draped from bag over rim to outside mug)
    const stringPts = [
        [0, L.teabagH * 0.48, 0], // Start at top of teabag inside bag space
        [-L.rMug * 0.32, L.mugH * 0.32, L.rMug * 0.20], // Curved droop inside mug
        [-L.rMug * 0.92, L.mugH * 0.82, L.rMug * 0.48], // Over the rim peak
        [-L.rMug * 1.25, L.mugH * 0.62, L.rMug * 0.65], // Hanging downwards outside
        [-L.rMug * 1.35, L.mugH * 0.40, L.rMug * 0.72]  // Hooking out to the tag
    ];
    // Transform bag space coords to world-relative parent space positions to make string seamless
    const transformedStringPts = stringPts.map((pt, i) => {
        if (i === 0) {
            const v = new THREE.Vector3(pt[0], pt[1], pt[2]).applyMatrix4(teabagPivot.matrix);
            return [v.x, v.y, v.z];
        }
        return [pt[0], pt[1], pt[2]];
    });
    const stringGeo = makeTaperedTube(transformedStringPts, 0.004 * S, 14, 4, { profile: 'round' });
    animGroup.add(makeMesh('tea_bag_string', stringGeo, matString));
    stringGeo.dispose();

    // 6. Suspended Brand Tag (Hanging at the end of the string)
    const tagPivot = makeOffsetGroup(animGroup, 'tea_tag_pivot', {
        rot: [0.15, -0.25, 0.12],
        pos: [-L.rMug * 1.35, L.mugH * 0.34, L.rMug * 0.72]
    });
    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        0.038 * S, 0.052 * S, 0.006 * S,
        0.003 * S
    ));
    tagPivot.add(makeMesh('tea_tag_card', tagGeo, matTag));
    tagGeo.dispose();

    // 7. Fluffy Cozy Hot Steam Clouds
    if (hasSteamCloud) {
        const steamPivot = makeOffsetGroup(animGroup, 'tea_steam_pivot', {
            rot: [0, 0, 0],
            pos: [0, liqTopY + 0.06 * S, 0]
        });
        
        for (let i = 0; i < 3; i++) {
            const bR = (0.024 + i * 0.006) * S;
            const bGeo = new THREE.SphereGeometry(bR, 8, 8);
            const bMesh = makeMesh(`tea_steam_cloud_${i + 1}`, bGeo, matSteam, false);
            // Sinuous organic steam rise offset layout
            bMesh.position.set(
                Math.sin(i * 1.8) * 0.024 * S,
                i * 0.038 * S,
                Math.cos(i * 1.8) * 0.024 * S
            );
            steamPivot.add(bMesh);
            bGeo.dispose();
        }
    }

    addSocket('pickup_handle', animGroup, [L.rMug * 1.25, L.mugH * 0.50, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_mug_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}