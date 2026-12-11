// Asset: blueberry_muffin | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'blueberry_muffin',
    name: 'Blueberry Muffin',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['muffin', 'cake', 'bakery', 'blueberry', 'food', 'sweet', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 32, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        berryCount: { type: 'select', group: 'structure', default: 'normal', options: ['few', 'normal', 'loaded'] },
        frostingStyle: { type: 'select', group: 'style', default: 'sugar_glaze', options: ['none', 'sugar_glaze', 'butter_drizzle'] },
        cupHeight: { type: 'number', group: 'proportion', default: 0.10, min: 0.08, max: 0.13, step: 0.01 },
        muffinFluff: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        paperStripes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Berry Muffin', values: { berryCount: 'normal', frostingStyle: 'sugar_glaze', cupHeight: 0.10, muffinFluff: 1.0, paperStripes: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bite-Sized Mini Muffin', values: { berryCount: 'few', frostingStyle: 'none', cupHeight: 0.08, muffinFluff: 0.85, paperStripes: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Loaded Bakery Feast', values: { berryCount: 'loaded', frostingStyle: 'butter_drizzle', cupHeight: 0.12, muffinFluff: 1.20, paperStripes: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Neon Berry Delight', values: { berryCount: 'loaded', frostingStyle: 'sugar_glaze', cupHeight: 0.10, muffinFluff: 1.0, paperStripes: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Naked Crumble', values: { berryCount: 'normal', frostingStyle: 'none', cupHeight: 0.09, muffinFluff: 1.10, paperStripes: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['glazed_strawberry_donut', 'baked_croissant', 'chibi_coffee_cup', 'wooden_bakery_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Parsing options
    const berryCount = pick(options.berryCount, ['few', 'normal', 'loaded'], 'normal');
    const frostingStyle = pick(options.frostingStyle, ['none', 'sugar_glaze', 'butter_drizzle'], 'sugar_glaze');
    const cupHeight = clamp(options.cupHeight, 0.08, 0.13, 0.10);
    const muffinFluff = clamp(options.muffinFluff, 0.85, 1.25, 1.0);
    const paperStripes = options.paperStripes !== undefined ? Boolean(options.paperStripes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ berryCount, frostingStyle, cupHeight, muffinFluff, paperStripes, nightMode, scale: S });

    // 2. Setup Layout & Dimensions
    const L = strictLayout({
        S,
        baseR: 0.07 * S,
        topCupR: 0.096 * S,
        cupH: cupHeight * S,
        crownR: 0.124 * S * muffinFluff,
        crownH: 0.11 * S * muffinFluff
    });

    // 3. Materials Setup
    const basePaperColors = {
        few: '#FFF6E5',     // Cream
        normal: '#E2C285',  // Sand
        loaded: '#9C6B3F'   // Warm Wood
    };
    const paperColor = basePaperColors[berryCount] || basePaperColors.normal;

    const matPaper = makeMat('mat_muffin_paper', 'cloth_accent', {
        color: paperColor,
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });

    const matCake = makeMat('mat_muffin_cake', 'organic_skin', {
        color: '#D4A24C', // Golden Crust
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cork' // mimics bread crumb texture perfectly
    });

    const berryColorHex = '#2F6FD6'; // Deep Blueberry Blue
    const matBerry = makeMat('mat_muffin_berry', 'glass_clear', {
        color: berryColorHex,
        roughness: 0.12,
        metalness: 0.15,
        emissive: berryColorHex,
        emissiveIntensity: nightMode ? 1.20 : 0.10,
        dayEmissive: berryColorHex,
        dayEmissiveIntensity: 0.10,
        nightEmissive: berryColorHex,
        nightEmissiveIntensity: 1.20,
        nightUseAccent: true
    });

    const matGlaze = makeMat('mat_muffin_glaze', 'glass_clear', {
        color: frostingStyle === 'butter_drizzle' ? '#FFF6E5' : '#EEF5FB', // Creamy butter vs Sweet sugary white
        roughness: 0.08,
        metalness: 0.05,
        transparent: true,
        opacity: 0.82,
        side: THREE.FrontSide
    });

    // Style updater for real-time customizations
    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const pColors = { few: '#FFF6E5', normal: '#E2C285', loaded: '#9C6B3F' };
        if (matByName.mat_muffin_paper) {
            matByName.mat_muffin_paper.color.set(pColors[applied.berryCount] || pColors.normal);
        }
        if (matByName.mat_muffin_berry) {
            const bColor = '#2F6FD6';
            setDayEmissive(matByName.mat_muffin_berry, bColor, 0.10);
            setNightEmissive(matByName.mat_muffin_berry, bColor, 1.20);
        }
        if (matByName.mat_muffin_glaze) {
            matByName.mat_muffin_glaze.color.set(applied.frostingStyle === 'butter_drizzle' ? '#FFF6E5' : '#EEF5FB');
        }
    });

    // 4. Build Geometries
    // 4a. Pleated Paper Cup (Cup base profile with beveled edges)
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.baseR * 0.95, 0],
        [L.baseR, 0.008 * S],
        [L.topCupR, L.cupH * 0.96],
        [L.topCupR * 1.04, L.cupH],
        [L.topCupR * 0.92, L.cupH],
        [L.topCupR * 0.88, L.cupH * 0.95],
        [0, L.cupH * 0.90]
    ], 20));
    const paperCupMesh = makeMesh('muffin_paper_cup', cupGeo, matPaper);
    animGroup.add(markNamedPart(paperCupMesh));
    cupGeo.dispose();

    // Vertical Paper Folds/Stripes (Adds authentic 3D ripples to the baking paper cup)
    if (paperStripes) {
        const foldGeo = new THREE.CylinderGeometry(0.003 * S, 0.002 * S, L.cupH * 0.98, 5, 1);
        const foldsCount = 16;
        for (let i = 0; i < foldsCount; i++) {
            const angle = (i / foldsCount) * Math.PI * 2;
            const fold = makeMesh(`paper_fold_${i}`, foldGeo, matPaper);
            
            // Interpolate radial position from base to top
            const midR = (L.baseR + L.topCupR) * 0.52;
            fold.position.set(Math.cos(angle) * midR, L.cupH * 0.5, Math.sin(angle) * midR);
            fold.rotation.z = -Math.atan2((L.topCupR - L.baseR), L.cupH);
            fold.rotation.y = -angle;
            
            animGroup.add(fold);
        }
        foldGeo.dispose();
    }

    // 4b. Fluffy Golden Crown (The edible muffin top bread dome)
    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.cupH * 0.88],
        [L.topCupR * 0.90, L.cupH * 0.88],
        [L.crownR * 0.94, L.cupH * 1.05],
        [L.crownR, L.cupH + L.crownH * 0.35],
        [L.crownR * 0.85, L.cupH + L.crownH * 0.72],
        [L.crownR * 0.50, L.cupH + L.crownH * 0.94],
        [0, L.cupH + L.crownH]
    ], 18));
    const cakeCrownMesh = makeMesh('muffin_cake_crown', crownGeo, matCake);
    animGroup.add(markNamedPart(cakeCrownMesh));
    crownGeo.dispose();

    // 4c. Embedding Blueberries (Sculpted glossy, warm-glowing berries nested on top)
    const berryGeo = new THREE.SphereGeometry(0.016 * S, 12, 10);
    // Add a tiny decorative dimple on each berry top
    const berryCapGeo = new THREE.CylinderGeometry(0.004 * S, 0.006 * S, 0.004 * S, 6, 1);

    const berryPositions = [];
    if (berryCount === 'few') {
        berryPositions.push(
            { pos: [0.03 * S, L.cupH + L.crownH * 0.84, 0.04 * S], rot: [0.2, 0.1, -0.3] },
            { pos: [-0.04 * S, L.cupH + L.crownH * 0.78, -0.05 * S], rot: [-0.15, 0.4, 0.2] }
        );
    } else if (berryCount === 'normal') {
        berryPositions.push(
            { pos: [0.01 * S, L.cupH + L.crownH * 0.98, 0.01 * S], rot: [0.1, 0.2, -0.1] }, // Hero top berry
            { pos: [0.05 * S, L.cupH + L.crownH * 0.82, -0.04 * S], rot: [0.3, -0.2, 0.4] },
            { pos: [-0.06 * S, L.cupH + L.crownH * 0.76, 0.03 * S], rot: [-0.4, 0.3, -0.1] },
            { pos: [0.02 * S, L.cupH + L.crownH * 0.68, 0.08 * S], rot: [0.1, -0.5, 0.2] },
            { pos: [-0.03 * S, L.cupH + L.crownH * 0.85, -0.06 * S], rot: [-0.2, 0.1, -0.3] }
        );
    } else { // Loaded!
        berryPositions.push(
            { pos: [0.01 * S, L.cupH + L.crownH * 0.98, -0.01 * S], rot: [0.0, 0.1, 0.2] },
            { pos: [0.06 * S, L.cupH + L.crownH * 0.82, -0.05 * S], rot: [0.4, -0.3, 0.2] },
            { pos: [-0.06 * S, L.cupH + L.crownH * 0.84, 0.04 * S], rot: [-0.3, 0.4, -0.2] },
            { pos: [0.03 * S, L.cupH + L.crownH * 0.72, 0.08 * S], rot: [0.2, -0.4, 0.1] },
            { pos: [-0.04 * S, L.cupH + L.crownH * 0.75, -0.07 * S], rot: [-0.1, 0.2, -0.4] },
            { pos: [-0.01 * S, L.cupH + L.crownH * 0.88, 0.06 * S], rot: [0.1, 0.5, -0.3] },
            { pos: [0.07 * S, L.cupH + L.crownH * 0.65, 0.03 * S], rot: [0.5, -0.1, 0.5] },
            { pos: [-0.07 * S, L.cupH + L.crownH * 0.62, -0.03 * S], rot: [-0.5, 0.2, -0.5] }
        );
    }

    berryPositions.forEach((bp, idx) => {
        const berryMesh = makeMesh(`blueberry_${idx}`, berryGeo, matBerry);
        berryMesh.position.fromArray(bp.pos);
        berryMesh.rotation.fromArray(bp.rot);
        
        // Nest the cap dimple on top of the blueberry sphere
        const cap = makeMesh(`blueberry_cap_${idx}`, berryCapGeo, matBerry);
        cap.position.set(0, 0.014 * S, 0);
        berryMesh.add(cap);
        
        animGroup.add(berryMesh);
    });

    berryGeo.dispose();
    berryCapGeo.dispose();

    // 4d. Decorative Glaze Drizzle / Frosting Elements
    if (frostingStyle !== 'none') {
        const drizzleGeo = makeTaperedTube([
            [-0.07 * S, L.cupH + L.crownH * 0.75, -0.04 * S],
            [-0.03 * S, L.cupH + L.crownH * 0.92, -0.01 * S],
            [0.03 * S, L.cupH + L.crownH * 0.94, 0.02 * S],
            [0.08 * S, L.cupH + L.crownH * 0.72, 0.05 * S],
            [0.09 * S, L.cupH + L.crownH * 0.48, 0.06 * S]
        ], 0.009 * S, 12, 6, { profile: 'strap' });
        
        const glazeMesh = makeMesh('muffin_sugar_drizzle_1', drizzleGeo, matGlaze);
        animGroup.add(glazeMesh);
        drizzleGeo.dispose();

        // Secondary cross-drizzle for luxury dessert looks
        if (frostingStyle === 'butter_drizzle' || berryCount === 'loaded') {
            const crossDrizzleGeo = makeTaperedTube([
                [-0.04 * S, L.cupH + L.crownH * 0.70, 0.07 * S],
                [0.01 * S, L.cupH + L.crownH * 0.95, 0.01 * S],
                [0.05 * S, L.cupH + L.crownH * 0.88, -0.05 * S],
                [0.07 * S, L.cupH + L.crownH * 0.58, -0.08 * S]
            ], 0.007 * S, 10, 6, { profile: 'strap' });

            const crossGlazeMesh = makeMesh('muffin_sugar_drizzle_2', crossDrizzleGeo, matGlaze);
            animGroup.add(crossGlazeMesh);
            crossDrizzleGeo.dispose();
        }
    }

    // 5. Affordance Sockets & Colliders
    addSocket('pickup_handle', animGroup, [0, L.cupH + L.crownH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_muffin_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    // 6. Complete Compilation & Alignment Return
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