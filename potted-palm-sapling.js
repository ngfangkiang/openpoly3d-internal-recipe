// Asset: potted_palm_sapling | Pack: tropical_island | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'potted_palm_sapling',
    name: 'Potted Palm Sapling',
    pack: 'tropical_island',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_nature', 'interior_decoration'],
    sceneTags: ['nature', 'foliage', 'plant', 'palm', 'sapling', 'potted', 'tropical', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'coastal_teal', options: ['coastal_teal', 'coral_terracotta', 'sand_cream'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        growthStage: { type: 'select', group: 'structure', default: 'sapling', options: ['sprout', 'sapling', 'vibrant_bush'] },
        trunkHeight: { type: 'number', group: 'proportion', default: 0.85, min: 0.60, max: 1.25, step: 0.05 },
        foliageSpread: { type: 'number', group: 'proportion', default: 0.90, min: 0.70, max: 1.20, step: 0.05 },
        potStyle: { type: 'select', group: 'structure', default: 'faceted_hex', options: ['faceted_hex', 'rounded_bowl'] },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Teal Palm Sapling', values: { colorway: 'coastal_teal', accentColor: '', growthStage: 'sapling', trunkHeight: 0.85, foliageSpread: 0.90, potStyle: 'faceted_hex', scale: 1.0 } },
        compact_min: { label: 'Tiny Sprout Bowl', values: { colorway: 'coral_terracotta', accentColor: '', growthStage: 'sprout', trunkHeight: 0.60, foliageSpread: 0.70, potStyle: 'rounded_bowl', scale: 0.80 } },
        grand_max: { label: 'Vibrant Heavy Palm', values: { colorway: 'sand_cream', accentColor: '', growthStage: 'vibrant_bush', trunkHeight: 1.25, foliageSpread: 1.20, potStyle: 'faceted_hex', scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Pod', values: { colorway: 'coastal_teal', accentColor: '#00E5FF', growthStage: 'sapling', trunkHeight: 0.85, foliageSpread: 0.95, potStyle: 'rounded_bowl', scale: 1.0 } },
        alt_silhouette: { label: 'Lanky Cream Shrub', values: { colorway: 'sand_cream', accentColor: '', growthStage: 'vibrant_bush', trunkHeight: 1.10, foliageSpread: 0.80, potStyle: 'rounded_bowl', scale: 1.0 } }
    },
    relatedAssets: ['stylized_beach_umbrella', 'tropical_coconut_scatter', 'pirate_loot_chest', 'cozy_hammock_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeSmoothBlob,
        makeFaceted, makeTaperedTube, makeBranchingTree, makeFoliageCanopyCards,
        makeFoliageAlphaTexture, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['coastal_teal', 'coral_terracotta', 'sand_cream'], 'coastal_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const growthStage = pick(options.growthStage, ['sprout', 'sapling', 'vibrant_bush'], 'sapling');
    const trunkHeight = clamp(options.trunkHeight, 0.60, 1.25, 0.85);
    const foliageSpread = clamp(options.foliageSpread, 0.70, 1.20, 0.90);
    const potStyle = pick(options.potStyle, ['faceted_hex', 'rounded_bowl'], 'faceted_hex');
    const S = clamp(options.scale, 0.80, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, growthStage, trunkHeight, foliageSpread, potStyle, scale: S });

    const PALETTES = {
        coastal_teal: { pot: '#3B8286', dirt: '#5A3E2B', accent: '#00E5FF', leaves: '#31925C', trim: '#FFFFFF' },
        coral_terracotta: { pot: '#C66C52', dirt: '#4E3422', accent: '#FF9E2C', leaves: '#4CA86E', trim: '#F7D070' },
        sand_cream: { pot: '#E6D9BF', dirt: '#523A26', accent: '#FF3B6B', leaves: '#3A7D44', trim: '#8FA396' }
    };
    const pal = PALETTES[colorway] || PALETTES.coastal_teal;
    const activeAccent = resolveHex(accentColor, pal.accent);

    // Layout configuration
    const L = strictLayout({
        S,
        potW: 0.52 * S,
        potH: 0.44 * S,
        dirtH: 0.38 * S,
        trunkH: trunkHeight * S,
        spread: foliageSpread * S
    });

    // Material setups
    const matPot = makeMat('mat_palm_pot', 'primary_surface', { color: pal.pot, roughness: 0.38, metalness: 0.08 });
    const matPotTrim = makeMat('mat_palm_pot_trim', 'secondary_trim', { color: pal.trim, roughness: 0.28, metalness: 0.12 });
    const matDirt = makeMat('mat_palm_dirt', 'primary_surface', { color: pal.dirt, roughness: 0.90, metalness: 0.00, microKind: 'stone' });
    const matBark = makeMat('mat_palm_bark', 'wood_natural', { color: '#82654D', roughness: 0.84, metalness: 0.02, microKind: 'bark' });
    
    // Alpha-tested procedural palm leaf texture mapping
    const texLeaf = makeFoliageAlphaTexture('palm_leaf', { size: 512, seed: 1337, baseColor: pal.leaves, tipColor: '#B4D661' });
    const matLeaf = makeMat('mat_palm_leaves', 'organic_skin', {
        map: texLeaf,
        roughness: 0.60,
        metalness: 0.02,
        alphaTest: 0.35,
        transparentLayer: 'outer',
        aoBottom: 0.42
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
        const p = PALETTES[applied.colorway] || PALETTES.coastal_teal;
        if (matByName.mat_palm_pot) matByName.mat_palm_pot.color.set(p.pot);
        if (matByName.mat_palm_dirt) matByName.mat_palm_dirt.color.set(p.dirt);
        if (matByName.mat_palm_pot_trim) matByName.mat_palm_pot_trim.color.set(p.trim);
        if (matByName.mat_palm_leaves) {
            // Update base settings if material slots exist
            matByName.mat_palm_leaves.roughness = 0.60;
        }
    });

    // Step 1: Pot creation based on potStyle parameter
    let potGeo;
    if (potStyle === 'faceted_hex') {
        const hPoints = [];
        for (let i = 0; i < 6; i++) {
            const ang = (i * Math.PI) / 3;
            hPoints.push([Math.cos(ang) * L.potW * 0.5, Math.sin(ang) * L.potW * 0.5]);
        }
        potGeo = makeFaceted(makeBeveledExtrude(hPoints, L.potH, 0.03 * S, { axis: 'y', cornerRadius: 0.04 * S }));
    } else {
        potGeo = makeRoundedBox(L.potW, L.potH, L.potW, 0.08 * S, 3, 2.5, 0.86);
    }
    const potMesh = markNamedPart(makeMesh('palm_pot', potGeo, matPot));
    potMesh.position.set(0, L.potH * 0.5, 0);
    animGroup.add(potMesh);

    // Decorative rim trim ring
    const trimRingGeo = makeRoundedBox(L.potW + 0.02 * S, 0.06 * S, L.potW + 0.02 * S, 0.015 * S, 1, 2.5);
    const trimMesh = makeMesh('pot_trim_ring', trimRingGeo, matPotTrim);
    trimMesh.position.set(0, L.potH - 0.03 * S, 0);
    potMesh.add(trimMesh);

    // Soil layer inside the pot
    const dirtGeo = makeRoundedBox(L.potW * 0.90, L.dirtH, L.potW * 0.90, 0.04 * S, 1, 2.3);
    const dirtMesh = makeMesh('pot_soil', dirtGeo, matDirt);
    dirtMesh.position.set(0, L.potH * 0.44 - 0.01 * S, 0);
    potMesh.add(dirtMesh);

    // Step 2: Main stem trunk using branching / tapered macros
    const baseRadius = 0.06 * S;
    const treeOpts = {
        trunkHeight: L.trunkH,
        baseRadius,
        rootFlare: 1.5,
        branchCount: growthStage === 'vibrant_bush' ? 6 : (growthStage === 'sprout' ? 3 : 4),
        subBranches: 1,
        lean: 0.08,
        seed: 42
    };

    const treeData = makeBranchingTree('palm_stem_structure', matBark, treeOpts);
    treeData.group.position.set(0, L.potH * 0.48, 0);
    animGroup.add(treeData.group);

    // Step 3: Spherical normal alpha leaf canopy cards
    const cardScale = L.spread * (growthStage === 'vibrant_bush' ? 0.65 : (growthStage === 'sprout' ? 0.40 : 0.52));
    const foliageMesh = makeFoliageCanopyCards(
        'palm_leaves_canopy',
        treeData.branchTips,
        matLeaf,
        {
            cardsPerTip: growthStage === 'vibrant_bush' ? 8 : 5,
            cardScale,
            skyNormalMix: 0.35,
            canopyCenter: treeData.canopyCenter,
            seed: 99
        }
    );
    foliageMesh.position.set(0, L.potH * 0.48, 0);
    animGroup.add(foliageMesh);

    // Step 4: Sockets and auto-collision profiles
    addSocket('plant_interaction_socket', animGroup, [0, L.potH + L.trunkH * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'character_interaction'] });
    addAutoCollider(animGroup, { name: 'col_potted_palm_main', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}