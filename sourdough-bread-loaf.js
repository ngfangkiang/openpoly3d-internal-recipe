// Asset: sourdough_bread_loaf | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | rigClass: handheld_showcase
// Designed by Gemini Enterprise with G2 rounded organic silhouettes, procedural score lines, and warm vinyl flour finishes.

export const meta = {
    id: 'sourdough_bread_loaf',
    name: 'Sourdough Bread Loaf',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['bread', 'food', 'sourdough', 'pastry', 'baking', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.73 },
    parameters: {
        crustColor: { type: 'select', group: 'style', default: 'golden_brown', options: ['golden_brown', 'dark_rye', 'soft_white'] },
        bakeLevel: { type: 'number', group: 'proportion', default: 0.8, min: 0.4, max: 1.2, step: 0.1 },
        hasDusting: { type: 'boolean', group: 'structure', default: true },
        scoreCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 5, step: 1 },
        isSliced: { type: 'boolean', group: 'structure', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artisanal Boule', values: { crustColor: 'golden_brown', bakeLevel: 0.8, hasDusting: true, scoreCount: 3, isSliced: false, scale: 1.0 } },
        compact_min: { label: 'Mini Bun', values: { crustColor: 'soft_white', bakeLevel: 0.4, hasDusting: false, scoreCount: 1, isSliced: false, scale: 0.8 } },
        grand_max: { label: 'Grand Emperor Loaf', values: { crustColor: 'dark_rye', bakeLevel: 1.2, hasDusting: true, scoreCount: 5, isSliced: false, scale: 1.25 } },
        night_or_state: { label: 'Overbaked Crisp Loaf', values: { crustColor: 'dark_rye', bakeLevel: 1.1, hasDusting: true, scoreCount: 4, isSliced: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sliced Breakfast Loaf', values: { crustColor: 'golden_brown', bakeLevel: 0.7, hasDusting: true, scoreCount: 2, isSliced: true, scale: 1.0 } }
    },
    relatedAssets: ['stylized_bakers_basket', 'butter_block_pickup', 'wooden_cutting_board', 'vintage_bread_knife'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const crustColor = pick(options.crustColor, ['golden_brown', 'dark_rye', 'soft_white'], 'golden_brown');
    const bakeLevel = clamp(options.bakeLevel, 0.4, 1.2, 0.8);
    const hasDusting = options.hasDusting !== undefined ? Boolean(options.hasDusting) : true;
    const scoreCount = clamp(options.scoreCount, 1, 5, 3);
    const isSliced = options.isSliced !== undefined ? Boolean(options.isSliced) : false;
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ crustColor, bakeLevel, hasDusting, scoreCount, isSliced, scale: S });

    const CRUST_PALETTES = {
        golden_brown: { crust: '#C58C43', crumb: '#FFF3DB', ear: '#8A521E' },
        dark_rye: { crust: '#603B1E', crumb: '#E0CCB8', ear: '#3A200B' },
        soft_white: { crust: '#EEDAA2', crumb: '#FFFFF2', ear: '#C8A366' }
    };
    const activePalette = CRUST_PALETTES[crustColor] || CRUST_PALETTES.golden_brown;

    const L = strictLayout({
        S,
        loafW: 0.28 * S,
        loafH: 0.17 * S,
        loafD: 0.22 * S,
        scoreDepth: 0.016 * S
    });

    const matCrust = makeMat('mat_bread_crust', 'organic_skin', {
        color: activePalette.crust,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'bark'
    });

    const matCrumb = makeMat('mat_bread_crumb', 'primary_surface', {
        color: activePalette.crumb,
        roughness: 0.94,
        metalness: 0.0,
        microKind: 'cork'
    });

    const matFlourDust = makeMat('mat_flour_dust', 'cloth_accent', {
        color: '#F4ECE1',
        roughness: 0.98,
        metalness: 0.0
    });

    const matEar = makeMat('mat_bread_ear', 'secondary_trim', {
        color: activePalette.ear,
        roughness: 0.82,
        metalness: 0.04
    });

    registerStyleUpdater((applied, { matByName }) => {
        const pal = CRUST_PALETTES[applied.crustColor] || CRUST_PALETTES.golden_brown;
        if (matByName.mat_bread_crust) matByName.mat_bread_crust.color.set(pal.crust);
        if (matByName.mat_bread_crumb) matByName.mat_bread_crumb.color.set(pal.crumb);
        if (matByName.mat_bread_ear) matByName.mat_bread_ear.color.set(pal.ear);
    });

    // Main Loaf Assembly
    if (!isSliced) {
        const mainLoafGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.loafW, L.loafH, L.loafD, 0.062 * S, 3, 2.5)
        );
        const loafMesh = makeMesh('sourdough_main_crust', mainLoafGeo, matCrust);
        loafMesh.position.set(0, L.loafH * 0.5, 0);
        animGroup.add(markNamedPart(loafMesh));
        mainLoafGeo.dispose();

        // Procedural Artisan Scores (Earned crust cuts and ears)
        const scoreZStep = L.loafD * 0.45 / scoreCount;
        const earBoxGeo = makeRoundedBox(L.loafW * 0.82, 0.012 * S, 0.018 * S, 0.003 * S, 1, 2.0);

        for (let i = 0; i < scoreCount; i++) {
            const zOffset = (i - (scoreCount - 1) * 0.5) * scoreZStep;
            
            // Outer darker baked "Ear" accent representing high-expansion scoring
            const scoreEar = makeMesh(`sourdough_score_ear_${i}`, earBoxGeo, matEar);
            scoreEar.position.set(0.015 * S, L.loafH - 0.003 * S, zOffset);
            scoreEar.rotation.set(0.12, 0, 0.25);
            animGroup.add(scoreEar);

            // Exposed interior "Crumb" slice inside the scored area
            const scoreVesselGeo = makeRoundedBox(L.loafW * 0.78, 0.006 * S, 0.012 * S, 0.002 * S, 1, 1.5);
            const scoreInterior = makeMesh(`sourdough_score_interior_${i}`, scoreVesselGeo, matCrumb);
            scoreInterior.position.set(0.006 * S, L.loafH - 0.006 * S, zOffset);
            scoreInterior.rotation.set(0, 0, 0.15);
            animGroup.add(scoreInterior);
            scoreVesselGeo.dispose();
        }
        earBoxGeo.dispose();

        // Optional Top Flour Dusting (Artisanal look)
        if (hasDusting) {
            const dustingGeo = makeRoundedBox(L.loafW * 0.85, 0.004 * S, L.loafD * 0.75, 0.038 * S, 2, 2.0);
            const dustMesh = makeMesh('sourdough_flour_dusting', dustingGeo, matFlourDust);
            dustMesh.position.set(0, L.loafH, 0);
            animGroup.add(dustMesh);
            dustingGeo.dispose();
        }

    } else {
        // Sliced Mode: Split into three distinct stacked elements (Slices and Leftover Heel)
        const sliceThick = 0.03 * S;
        const gap = 0.006 * S;

        // Slice 1 (Fresh crumb slice facing viewer)
        const slice1Geo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.loafW * 0.95, L.loafH * 0.98, sliceThick, 0.05 * S, 2, 2.0)
        );
        const slice1 = makeMesh('sourdough_slice_1', slice1Geo, matCrust);
        slice1.position.set(-0.01 * S, L.loafH * 0.49, -L.loafD * 0.28);
        slice1.rotation.set(-0.04, 0.08, -0.05);
        animGroup.add(slice1);

        const innerCrumb1Geo = makeRoundedBox(L.loafW * 0.86, L.loafH * 0.86, 0.003 * S, 0.04 * S, 1, 1.5);
        const crumb1 = makeMesh('sourdough_slice_1_crumb', innerCrumb1Geo, matCrumb);
        crumb1.position.set(0, 0, sliceThick * 0.5 + 0.001 * S);
        slice1.add(crumb1);
        slice1Geo.dispose();
        innerCrumb1Geo.dispose();

        // Slice 2 (Tilted slice falling back slightly)
        const slice2Geo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.loafW * 0.96, L.loafH * 0.98, sliceThick, 0.05 * S, 2, 2.0)
        );
        const slice2 = makeMesh('sourdough_slice_2', slice2Geo, matCrust);
        slice2.position.set(0.01 * S, L.loafH * 0.49, -L.loafD * 0.28 + (sliceThick + gap));
        slice2.rotation.set(0.05, -0.04, 0.04);
        animGroup.add(slice2);

        const innerCrumb2Geo = makeRoundedBox(L.loafW * 0.87, L.loafH * 0.87, 0.003 * S, 0.04 * S, 1, 1.5);
        const crumb2 = makeMesh('sourdough_slice_2_crumb', innerCrumb2Geo, matCrumb);
        crumb2.position.set(0, 0, sliceThick * 0.5 + 0.001 * S);
        slice2.add(crumb2);
        slice2Geo.dispose();
        innerCrumb2Geo.dispose();

        // Main remaining Heel
        const heelD = L.loafD - (sliceThick * 2 + gap * 2);
        const heelGeo = bakeConvexEdgeHighlight(
            makeRoundedBox(L.loafW, L.loafH, heelD, 0.058 * S, 3, 2.5)
        );
        const heelLoaf = makeMesh('sourdough_heel', heelGeo, matCrust);
        heelLoaf.position.set(0, L.loafH * 0.5, L.loafD * 0.15);
        animGroup.add(heelLoaf);

        const heelCutCrumbGeo = makeRoundedBox(L.loafW * 0.88, L.loafH * 0.88, 0.003 * S, 0.04 * S, 1, 1.5);
        const heelCrumbFace = makeMesh('sourdough_heel_crumb_face', heelCutCrumbGeo, matCrumb);
        heelCrumbFace.position.set(0, 0, -heelD * 0.5 - 0.001 * S);
        heelLoaf.add(heelCrumbFace);
        heelGeo.dispose();
        heelCutCrumbGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.loafH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_loaf_main', type: 'box', size: [L.loafW, L.loafH, L.loafD], parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}