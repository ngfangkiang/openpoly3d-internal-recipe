// Asset: gold_panning_pan | Pack: wild_west | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'gold_panning_pan',
    name: 'Gold Panning Pan',
    pack: 'wild_west',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'mining_tool'],
    sceneTags: ['mining', 'gold', 'pan', 'wild_west', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 32, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'legendary'] },
        panMaterial: { type: 'select', group: 'style', default: 'iron', options: ['iron', 'copper', 'wooden'] },
        goldAbundance: { type: 'number', group: 'structure', default: 0.6, min: 0.2, max: 1.0, step: 0.2 },
        panRadius: { type: 'number', group: 'proportion', default: 0.24, min: 0.18, max: 0.30, step: 0.02 },
        panDepth: { type: 'number', group: 'proportion', default: 0.06, min: 0.04, max: 0.08, step: 0.01 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Prospectors Choice', values: { rarity: 'rare', panMaterial: 'iron', goldAbundance: 0.6, panRadius: 0.24, panDepth: 0.06, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scouts Pocket Pan', values: { rarity: 'common', panMaterial: 'wooden', goldAbundance: 0.2, panRadius: 0.18, panDepth: 0.04, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Eldorado Gold Basin', values: { rarity: 'legendary', panMaterial: 'copper', goldAbundance: 1.0, panRadius: 0.30, panDepth: 0.08, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Luminous Vein Pan', values: { rarity: 'legendary', panMaterial: 'iron', goldAbundance: 0.8, panRadius: 0.24, panDepth: 0.06, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sierras Copper Pan', values: { rarity: 'rare', panMaterial: 'copper', goldAbundance: 0.4, panRadius: 0.26, panDepth: 0.05, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mining_pickaxe', 'dynamite_bundle', 'gold_ore_cluster', 'miner_helmet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'rare');
    const panMaterial = pick(options.panMaterial, ['iron', 'copper', 'wooden'], 'iron');
    const goldAbundance = clamp(options.goldAbundance, 0.2, 1.0, 0.6);
    const panRadius = clamp(options.panRadius, 0.18, 0.30, 0.24);
    const panDepth = clamp(options.panDepth, 0.04, 0.08, 0.06);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ rarity, panMaterial, goldAbundance, panRadius, panDepth, nightMode, scale: S });

    // Design layout values
    const L = strictLayout({
        S,
        rPan: panRadius * S,
        hPan: panDepth * S,
        rFloor: panRadius * 0.66 * S,
        wallThickness: 0.008 * S,
        rimLip: 0.016 * S
    });

    // Materials Config
    const PALETTES = {
        iron: { base: '#3A414A', trim: '#525964', roughness: 0.34, metalness: 0.58 },
        copper: { base: '#B87333', trim: '#8B4513', roughness: 0.28, metalness: 0.55 },
        wooden: { base: '#6E4726', trim: '#5A3A22', roughness: 0.76, metalness: 0.02 }
    };
    const matCfg = PALETTES[panMaterial] || PALETTES.iron;

    const matPan = makeMat('mat_pan_body', matCfg.metalness > 0.1 ? 'metal_hardware' : 'wood_natural', {
        color: matCfg.base,
        roughness: matCfg.roughness,
        metalness: matCfg.metalness,
        microKind: panMaterial === 'wooden' ? 'bark' : 'knurled_grip'
    });

    const matSand = makeMat('mat_pan_sand', 'stone_mineral', {
        color: '#8E7355',
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cork'
    });

    const matWater = makeMat('mat_pan_water', 'glass_clear', {
        color: '#7AC1DB',
        roughness: 0.12,
        metalness: 0.10,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide
    });

    const goldColor = rarity === 'legendary' ? '#FFF066' : '#E6B84C';
    const matGold = makeMat('mat_pan_gold', 'emissive_core', {
        color: goldColor,
        roughness: 0.18,
        metalness: 0.58,
        emissive: goldColor,
        emissiveIntensity: nightMode ? 1.5 : 0.4,
        dayEmissive: goldColor,
        dayEmissiveIntensity: 0.4,
        nightEmissive: goldColor,
        nightEmissiveIntensity: 1.5,
        hdrMetalness: 0.95
    });

    const matPebble = makeMat('mat_pan_pebble', 'stone_mineral', {
        color: '#555C66',
        roughness: 0.84,
        metalness: 0.0
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const cfg = PALETTES[applied.panMaterial] || PALETTES.iron;
        if (matByName.mat_pan_body) {
            matByName.mat_pan_body.color.set(cfg.base);
            matByName.mat_pan_body.roughness = cfg.roughness;
            matByName.mat_pan_body.metalness = cfg.metalness;
        }
        if (matByName.mat_pan_gold) {
            const gc = applied.rarity === 'legendary' ? '#FFF066' : '#E6B84C';
            matByName.mat_pan_gold.color.set(gc);
            setDayEmissive(matByName.mat_pan_gold, gc, 0.4);
            setNightEmissive(matByName.mat_pan_gold, gc, 1.5);
        }
    });

    // Build Panning Pan Body
    // Includes outer shape, flat interior floor, step ridge traps (riffles) to separate heavy gold
    const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rFloor, 0],
        [L.rFloor + 0.01 * S, 0.008 * S], // slight incline base interior
        [L.rFloor + 0.03 * S, L.hPan * 0.3], // riffle step 1
        [L.rFloor + 0.026 * S, L.hPan * 0.32],
        [L.rFloor + 0.05 * S, L.hPan * 0.6], // riffle step 2
        [L.rFloor + 0.046 * S, L.hPan * 0.62],
        [L.rPan, L.hPan], // Top outer wall
        [L.rPan + L.rimLip, L.hPan + L.wallThickness], // Lip Rim
        [L.rPan + L.rimLip - 0.005 * S, L.hPan - 0.005 * S],
        [L.rFloor + L.wallThickness, L.wallThickness], // Outer base taper
        [0, 0] // Water-tight seal
    ], 24));

    const panBodyMesh = makeMesh('pan_basin_body', panGeo, matPan);
    animGroup.add(markNamedPart(panBodyMesh));
    panGeo.dispose();

    // Sand Bed (Sediment in bottom)
    const sandGeo = makeLatheProfile([
        [0, 0.005 * S],
        [L.rFloor * 0.9, 0.005 * S],
        [L.rFloor * 0.94, L.hPan * 0.16],
        [0, L.hPan * 0.15]
    ], 16);
    const sandMesh = makeMesh('pan_sediment_sand', sandGeo, matSand);
    animGroup.add(sandMesh);
    sandGeo.dispose();

    // Muddy Water Layer (Shallow river panning water above sand)
    const waterGeo = makeLatheProfile([
        [0, L.hPan * 0.22],
        [L.rFloor * 0.98, L.hPan * 0.23],
        [L.rFloor * 1.02, L.hPan * 0.25],
        [0, L.hPan * 0.24]
    ], 16);
    const waterMesh = makeMesh('pan_river_water', waterGeo, matWater);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    // Procedural Rock/Pebble clusters & Gold Nuggets inside the pan bed
    const pebbleGeo = makeFaceted(new THREE.DodecahedronGeometry(0.012 * S, 0));
    const goldGeo = makeFaceted(new THREE.DodecahedronGeometry(0.008 * S, 1));

    // Place Pebbles (asymmetrical riverbed stones)
    const pebbleOffsets = [
        [-0.04, 0.03],
        [0.06, -0.05],
        [-0.07, -0.04],
        [0.02, 0.07],
        [0.08, 0.02]
    ];

    pebbleOffsets.forEach((pt, idx) => {
        const pebble = makeMesh(`river_pebble_${idx + 1}`, pebbleGeo, matPebble);
        // compute safe elevation matching sand layer
        pebble.position.set(pt[0] * L.rFloor * 4.0, L.hPan * 0.16, pt[1] * L.rFloor * 4.0);
        pebble.rotation.set(Math.sin(idx) * 0.4, Math.cos(idx) * 1.5, idx * 0.3);
        pebble.scale.set(1.2 + Math.sin(idx) * 0.2, 0.8 + Math.cos(idx) * 0.2, 1.0 + Math.sin(idx * 2) * 0.2);
        animGroup.add(pebble);
    });
    pebbleGeo.dispose();

    // Place Gold Nuggets based on abundance parameter
    const nuggetCount = Math.floor(goldAbundance * 8);
    const goldOffsets = [
        [0.01, -0.02, 1.2],
        [-0.03, 0.04, 0.85],
        [0.05, 0.04, 1.1],
        [-0.05, -0.02, 0.75],
        [0.02, 0.05, 1.3],
        [-0.02, -0.05, 0.9],
        [0.06, -0.03, 1.0],
        [0.0, 0.02, 1.1]
    ];

    for (let i = 0; i < nuggetCount; i++) {
        const data = goldOffsets[i];
        if (!data) continue;
        const goldNugget = makeMesh(`gold_nugget_${i + 1}`, goldGeo, matGold);
        // Sitting on/partially embedded in sand layer
        goldNugget.position.set(data[0] * L.rFloor * 4.5, L.hPan * 0.17, data[1] * L.rFloor * 4.5);
        goldNugget.rotation.set(i * 0.5, i * 1.2, i * 0.8);
        goldNugget.scale.setScalar(data[2]);
        animGroup.add(goldNugget);
    }
    goldGeo.dispose();

    // Add Socket for gameplay pickups
    addSocket('pickup_center', animGroup, [0, L.hPan * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    
    // Add Auto Collider
    addAutoCollider(animGroup, { name: 'col_pan_main', type: 'cylinder', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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