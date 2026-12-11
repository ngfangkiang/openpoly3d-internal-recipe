// Asset: weeping_willow_tree | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | rigClass: static_diorama | Shading: hybrid

export const meta = {
    id: 'weeping_willow_tree',
    name: 'Weeping Willow Tree',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_foliage', 'climbable_trunk', 'under_canopy_shelter'],
    sceneTags: ['tree', 'willow', 'nature', 'foliage', 'river_bank', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'summer', options: ['summer', 'autumn', 'spring', 'fantasy'] },
        trunkHeight: { type: 'number', group: 'proportion', default: 3.2, min: 2.5, max: 4.5, step: 0.2 },
        foliageSpread: { type: 'number', group: 'proportion', default: 3.8, min: 2.8, max: 5.0, step: 0.2 },
        lean: { type: 'number', group: 'structure', default: 0.08, min: 0.0, max: 0.25, step: 0.05 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Summer Willow', values: { season: 'summer', trunkHeight: 3.2, foliageSpread: 3.8, lean: 0.08, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { season: 'spring', trunkHeight: 2.5, foliageSpread: 2.8, lean: 0.0, scale: 0.8 } },
        grand_max: { label: 'Ancient Weeping Giant', values: { season: 'summer', trunkHeight: 4.5, foliageSpread: 5.0, lean: 0.15, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Willow', values: { season: 'fantasy', trunkHeight: 3.5, foliageSpread: 4.2, lean: 0.12, scale: 1.0 } },
        alt_silhouette: { label: 'Autumn Windswept', values: { season: 'autumn', trunkHeight: 3.8, foliageSpread: 3.4, lean: 0.25, scale: 1.0 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_armored_steed'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBranchingTree, makeFoliageCanopyCards,
        makeGroundFoliageClump, makeFoliageAlphaTexture, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['summer', 'autumn', 'spring', 'fantasy'], 'summer');
    const trunkH = clamp(options.trunkHeight, 2.5, 4.5, 3.2);
    const foliageSpread = clamp(options.foliageSpread, 2.8, 5.0, 3.8);
    const lean = clamp(options.lean, 0.0, 0.25, 0.08);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ season, trunkHeight: trunkH, foliageSpread, lean, scale: S });

    const SEASON_PALETTES = {
        summer: { bark: '#5E4A37', leafTip: '#4F7C32', leafBase: '#2C511E', grass: '#427A2F', glowing: '#000000', emIntensity: 0.0 },
        autumn: { bark: '#684F3B', leafTip: '#D6892C', leafBase: '#92461D', grass: '#987B45', glowing: '#000000', emIntensity: 0.0 },
        spring: { bark: '#524335', leafTip: '#8EAA49', leafBase: '#587A24', grass: '#6C9438', glowing: '#000000', emIntensity: 0.0 },
        fantasy: { bark: '#423249', leafTip: '#D65CB6', leafBase: '#4C1B6E', grass: '#251E3D', glowing: '#00E5FF', emIntensity: 1.8 }
    };

    const pal = SEASON_PALETTES[season] || SEASON_PALETTES.summer;

    const L = strictLayout({
        S,
        plinthW: 3.5 * S, plinthH: 0.16 * S, plinthD: 3.5 * S,
        trunkHeight: trunkH * S, baseRadius: 0.38 * S, rootFlare: 1.62,
        branchCount: 6, subBranches: 2, leanAngle: lean
    });

    const matPlinth = makeMat('mat_willow_plinth', 'stone_mineral', { color: '#6A727C', roughness: 0.90, metalness: 0.02 });
    const matBark = makeMat('mat_willow_bark', 'wood_natural', { color: pal.bark, roughness: 0.88, metalness: 0.01, microKind: 'bark' });
    const matGrassPlinth = makeMat('mat_willow_grass_top', 'primary_surface', { color: pal.grass, roughness: 0.84, metalness: 0.02 });

    const texLeaf = makeFoliageAlphaTexture('palm_leaf', { 
        seed: 42, 
        baseColor: pal.leafBase, 
        tipColor: pal.leafTip 
    });

    const matLeaf = makeMat('mat_willow_foliage', 'primary_surface', {
        map: texLeaf,
        roughness: 0.62,
        metalness: 0.02,
        alphaTest: 0.35,
        transparent: false,
        depthWrite: true,
        shadowSide: THREE.DoubleSide,
        side: THREE.DoubleSide,
        dayEmissive: pal.glowing,
        dayEmissiveIntensity: pal.emIntensity * 0.12,
        nightEmissive: pal.glowing,
        nightEmissiveIntensity: pal.emIntensity,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = SEASON_PALETTES[applied.season] || SEASON_PALETTES.summer;
        if (matByName.mat_willow_bark) matByName.mat_willow_bark.color.set(p.bark);
        if (matByName.mat_willow_grass_top) matByName.mat_willow_grass_top.color.set(p.grass);
        if (matByName.mat_willow_foliage) {
            setDayEmissive(matByName.mat_willow_foliage, p.glowing, p.emIntensity * 0.12);
            setNightEmissive(matByName.mat_willow_foliage, p.glowing, p.emIntensity);
        }
    });

    const plinthMesh = markNamedPart(makeMesh('willow_soil_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.22 * S, 2, 2.5), matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);

    const grassCover = makeMesh('willow_plinth_grass_cover', makeRoundedBox(L.plinthW - 0.04 * S, 0.04 * S, L.plinthD - 0.04 * S, 0.20 * S, 1, 2.5), matGrassPlinth);
    grassCover.position.set(0, L.plinthH * 0.5 + 0.045 * S, 0);
    animGroup.add(grassCover);

    const tree = makeBranchingTree('willow_branching_trunk', matBark, {
        trunkHeight: L.trunkHeight,
        baseRadius: L.baseRadius,
        rootFlare: L.rootFlare,
        branchCount: L.branchCount,
        subBranches: L.subBranches,
        lean: L.leanAngle,
        seed: 123
    });
    tree.group.position.set(0, L.plinthH * 0.5 + 0.04 * S, 0);
    animGroup.add(tree.group);

    const leafCanopy = makeFoliageCanopyCards('willow_foliage_canopy', tree.branchTips, matLeaf, {
        cardsPerTip: 14,
        cardScale: 0.92 * (foliageSpread / 3.8) * S,
        skyNormalMix: 0.28,
        canopyCenter: tree.canopyCenter,
        seed: 456,
        shadow: true,
        receiveShadow: true
    });
    leafCanopy.position.set(0, L.plinthH * 0.5 + 0.04 * S, 0);
    animGroup.add(leafCanopy);

    const smallMushroomGeo = makeRoundedBox(0.12 * S, 0.12 * S, 0.12 * S, 0.05 * S, 1, 2.45);
    const matShroomCap = makeMat('mat_shroom_cap', 'primary_surface', { color: pal.leafTip, roughness: 0.38, metalness: 0.04 });
    for (let i = 0; i < 3; i++) {
        const theta = (i * Math.PI * 2) / 3 + 0.5;
        const rad = L.baseRadius * 1.5 + 0.12 * S;
        const mx = Math.cos(theta) * rad;
        const mz = Math.sin(theta) * rad;
        const shroom = makeMesh(`willow_mushroom_${i}`, smallMushroomGeo, matShroomCap);
        shroom.position.set(mx, L.plinthH * 0.5 + 0.11 * S, mz);
        shroom.rotation.set(0.1, theta, 0.05);
        animGroup.add(shroom);
    }
    smallMushroomGeo.dispose();

    addSocket('under_canopy_socket', animGroup, [0, L.plinthH * 0.5 + 0.05 * S, L.baseRadius * 2.2], [0, 0, 0], { accepts: ['prop_small', 'character_npc'] });
    addAutoCollider(animGroup, { name: 'col_willow_trunk', type: 'capsule', parentNode: tree.group, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}