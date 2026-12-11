// Asset: rye_bread_round_loaf | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'rye_bread_round_loaf',
    name: 'Round Loaf of Rye Bread',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['bread', 'food', 'rye', 'bakery', 'pickup', 'consumable', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        bakeQuality: { type: 'select', group: 'style', default: 'well_done', options: ['golden', 'well_done', 'burnt'] },
        loafHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        crustScoreCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 5, step: 1 },
        hasPaperLiner: { type: 'boolean', group: 'structure', default: true },
        hasFlourDusting: { type: 'boolean', group: 'structure', default: true },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rustic Rye Loaf', values: { rarity: 'rare', bakeQuality: 'well_done', loafHeight: 0.16, crustScoreCount: 3, hasPaperLiner: true, hasFlourDusting: true, scale: 1.0 } },
        compact_min: { label: 'Crispy Rye Bun', values: { rarity: 'common', bakeQuality: 'golden', loafHeight: 0.13, crustScoreCount: 2, hasPaperLiner: false, hasFlourDusting: true, scale: 0.82 } },
        grand_max: { label: 'Feast-Sized Loaf', values: { rarity: 'epic', bakeQuality: 'well_done', loafHeight: 0.20, crustScoreCount: 4, hasPaperLiner: true, hasFlourDusting: true, scale: 1.22 } },
        night_or_state: { label: 'Starlight Spiced Sourdough', values: { rarity: 'epic', bakeQuality: 'burnt', loafHeight: 0.17, crustScoreCount: 3, hasPaperLiner: true, hasFlourDusting: true, scale: 1.0 } },
        alt_silhouette: { label: 'Oven-Fresh Round Rye', values: { rarity: 'common', bakeQuality: 'burnt', loafHeight: 0.15, crustScoreCount: 5, hasPaperLiner: false, hasFlourDusting: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_chef_hat', 'rustic_wooden_platter', 'copper_butter_knife', 'steaming_soup_bowl'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic'], 'rare');
    const bakeQuality = pick(options.bakeQuality, ['golden', 'well_done', 'burnt'], 'well_done');
    const loafHeight = clamp(options.loafHeight, 0.12, 0.22, 0.16);
    const crustScoreCount = clamp(options.crustScoreCount, 2, 5, 3);
    const hasPaperLiner = options.hasPaperLiner !== undefined ? Boolean(options.hasPaperLiner) : true;
    const hasFlourDusting = options.hasFlourDusting !== undefined ? Boolean(options.hasFlourDusting) : true;
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, bakeQuality, loafHeight, crustScoreCount, hasPaperLiner, hasFlourDusting, scale: S });

    // Palette Definition for 60-30-10 distribution
    const PALETTES = {
        golden: { crust: '#C08A4E', innerDough: '#E8D4B4', paper: '#E2C285', dusting: '#F5ECE1' },
        well_done: { crust: '#6A4426', innerDough: '#D7BC9E', paper: '#D8C3A5', dusting: '#F9F6F0' },
        burnt: { crust: '#3E2413', innerDough: '#C0A588', paper: '#BFA88F', dusting: '#FFFFFF' }
    };
    const pal = PALETTES[bakeQuality] || PALETTES.well_done;

    const L = strictLayout({ S, rBase: 0.19 * S, rWaist: 0.22 * S, hLoaf: loafHeight * S });

    // Matte organic skin feel for baked goods crust vs soft dry inner crumb
    const matCrust = makeMat('mat_rye_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.88, metalness: 0.02, microKind: 'bark'
    });
    const matInnerDough = makeMat('mat_rye_inner_dough', 'organic_skin', {
        color: pal.innerDough, roughness: 0.72, metalness: 0.01, microKind: 'hide_wrinkle'
    });
    const matPaper = makeMat('mat_rye_paper', 'cloth_accent', {
        color: pal.paper, roughness: 0.94, metalness: 0.0, microKind: 'cork'
    });
    const matFlour = makeMat('mat_rye_flour', 'organic_skin', {
        color: pal.dusting, roughness: 0.96, metalness: 0.0
    });

    registerStyleUpdater((applied, { matByName }) => {
        const p = PALETTES[applied.bakeQuality] || PALETTES.well_done;
        if (matByName.mat_rye_crust) matByName.mat_rye_crust.color.set(p.crust);
        if (matByName.mat_rye_inner_dough) matByName.mat_rye_inner_dough.color.set(p.innerDough);
        if (matByName.mat_rye_paper) matByName.mat_rye_paper.color.set(p.paper);
        if (matByName.mat_rye_flour) matByName.mat_rye_flour.color.set(p.dusting);
    });

    // Outer Crust - Spherical Lathe Profile with beautiful G2 rounded curves
    const loafGeo = makeLatheProfile([
        [0, 0], [L.rBase * 0.94, 0.005 * S], [L.rWaist, L.hLoaf * 0.38],
        [L.rWaist * 0.85, L.hLoaf * 0.78], [L.rWaist * 0.52, L.hLoaf * 0.94], [0, L.hLoaf]
    ], 24);
    const loafMesh = markNamedPart(makeMesh('rye_loaf_crust', loafGeo, matCrust));
    loafMesh.position.y = 0.002 * S; // Avoid z-fighting with paper liner / floor
    animGroup.add(loafMesh);
    loafGeo.dispose();

    // Scoring cuts (asymmetric baker slashes)
    // We model these as curved extruded tubes intersecting the top of the bread, colored like soft inner dough.
    const scoreThickness = 0.007 * S;
    for (let i = 0; i < crustScoreCount; i++) {
        const zOffset = ((i - (crustScoreCount - 1) * 0.5) * 0.075) * S;
        const slashPoints = [];
        for (let j = -5; j <= 5; j++) {
            const u = j / 5;
            const x = u * L.rWaist * 0.72;
            // Parabolic dip conforming to spherical crown profile
            const distFromCenter = Math.sqrt(x * x + zOffset * zOffset);
            const hRatio = Math.max(0, 1 - (distFromCenter / L.rWaist));
            const y = L.hLoaf * (0.15 + 0.85 * Math.sin(hRatio * Math.PI * 0.5)) - 0.005 * S;
            slashPoints.push([x, y, zOffset + (Math.sin(u * Math.PI) * 0.016 * S)]); // subtle baker's bow tilt
        }
        const scoreGeo = makeTaperedTube(slashPoints, scoreThickness, 8, 4, { profile: 'strap' });
        const scoreMesh = makeMesh(`rye_crust_score_${i + 1}`, scoreGeo, matInnerDough);
        animGroup.add(scoreMesh);
        scoreGeo.dispose();
    }

    // Flour Dusting - Beautiful stylized flakes randomly sprinkled on top
    if (hasFlourDusting) {
        const seedGeo = new THREE.SphereGeometry(0.005 * S, 6, 4);
        seedGeo.scale(1.8, 0.4, 1.0); // flattened flour flakes
        for (let i = 0; i < 24; i++) {
            const angle = i * 2.38; // golden ratio spacing
            const rad = (0.04 + (i / 24) * 0.13) * S;
            const x = Math.cos(angle) * rad;
            const z = Math.sin(angle) * rad;
            const distFromCenter = Math.sqrt(x * x + z * z);
            const hRatio = Math.max(0, 1 - (distFromCenter / L.rWaist));
            const y = L.hLoaf * (0.22 + 0.78 * Math.sin(hRatio * Math.PI * 0.5)) + 0.002 * S;

            const flourSeed = makeMesh(`rye_flour_particle_${i + 1}`, seedGeo, matFlour);
            flourSeed.position.set(x, y, z);
            flourSeed.rotation.set(0.12 * Math.cos(angle), angle, 0.08 * Math.sin(angle));
            animGroup.add(flourSeed);
        }
        seedGeo.dispose();
    }

    // Kraft paper parchment base liner underneath the rustic loaf
    if (hasPaperLiner) {
        const linerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBase * 1.08, 0], [L.rBase * 1.15, 0.012 * S], [L.rBase * 1.06, 0.012 * S], [0, 0.002 * S]
        ], 16));
        const paperLiner = makeMesh('rye_paper_liner', linerGeo, matPaper);
        animGroup.add(paperLiner);
        linerGeo.dispose();

        // Charming folded paper ridges matching chibi art bible
        const foldPts = [
            [0, 0, 0],
            [0.010 * S, 0.006 * S, 0.008 * S],
            [0.024 * S, 0.014 * S, 0.012 * S]
        ];
        const foldGeo = makeTaperedTube(foldPts, 0.004 * S, 6, 4, { profile: 'strap' });
        for (let i = 0; i < 12; i++) {
            const ang = (i / 12) * Math.PI * 2;
            const fMesh = makeMesh(`rye_paper_fold_${i + 1}`, foldGeo, matPaper);
            fMesh.position.set(Math.cos(ang) * L.rBase * 1.04, 0, Math.sin(ang) * L.rBase * 1.04);
            fMesh.rotation.y = -ang;
            animGroup.add(fMesh);
        }
        foldGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.hLoaf * 0.45, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_loaf_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}