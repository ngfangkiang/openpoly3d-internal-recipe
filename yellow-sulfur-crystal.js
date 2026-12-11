// Asset: yellow_sulfur_crystal | Pack: volcanic_lava | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'yellow_sulfur_crystal',
    name: 'Yellow Sulfur Crystal',
    pack: 'volcanic_lava',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_resource'],
    sceneTags: ['crystal', 'sulfur', 'gemstone', 'mineral', 'geology', 'volcanic', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 28, fillRatio: 0.74 },
    parameters: {
        crystalSize: { type: 'number', group: 'proportion', default: 0.22, min: 0.14, max: 0.32, step: 0.04 },
        clusterDensity: { type: 'select', group: 'structure', default: 'medium', options: ['single', 'medium', 'dense'] },
        hasMatrixBed: { type: 'boolean', group: 'structure', default: true },
        glowIntensity: { type: 'number', group: 'style', default: 0.55, min: 0.20, max: 1.0, step: 0.15 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Sulfur cluster', values: { crystalSize: 0.22, clusterDensity: 'medium', hasMatrixBed: true, glowIntensity: 0.55, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sulfur Nugget', values: { crystalSize: 0.14, clusterDensity: 'single', hasMatrixBed: false, glowIntensity: 0.20, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Giga Solfatara Geode', values: { crystalSize: 0.32, clusterDensity: 'dense', hasMatrixBed: true, glowIntensity: 0.85, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Brimstone Radiance', values: { crystalSize: 0.24, clusterDensity: 'medium', hasMatrixBed: true, glowIntensity: 1.0, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pure Crystalline Shard', values: { crystalSize: 0.28, clusterDensity: 'single', hasMatrixBed: true, glowIntensity: 0.40, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['volcanic_lava_fissure', 'stylized_ore_vein_rock', 'fire_crystal_cluster', 'heavy_mining_pickaxe'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeFaceted, bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options with fallback boundaries
    const crystalSize = clamp(options.crystalSize, 0.14, 0.32, 0.22);
    const clusterDensity = pick(options.clusterDensity, ['single', 'medium', 'dense'], 'medium');
    const hasMatrixBed = options.hasMatrixBed !== undefined ? Boolean(options.hasMatrixBed) : true;
    const glowIntensity = clamp(options.glowIntensity, 0.20, 1.0, 0.55);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.3, 1.0);

    setAppliedOptions({ crystalSize, clusterDensity, hasMatrixBed, glowIntensity, nightMode, scale: S });

    // Sulfur crystal core master palette
    const crystalColorHex = '#FFEE32'; // Radiant brimstone yellow
    const internalVeinHex = '#FFD000';  // Warm golden core
    const basaltBedHex = '#3E3B3A';     // Ashy dark matrix rock
    const mineralCrustHex = '#A49C4C';   // Crusty yellow-green matrix blend

    // Define 5-tier layout metrics
    const L = strictLayout({
        S,
        baseH: 0.05 * S,
        rBase: 0.18 * S,
        mainCrystalH: crystalSize * S,
        rMain: (crystalSize * 0.48) * S
    });

    // High quality materials with roughness ladder parameters
    const matCrystal = makeMat('mat_sulfur_crystal', 'emissive_core', {
        color: crystalColorHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: crystalColorHex,
        emissiveIntensity: nightMode ? (glowIntensity * 1.5) : (glowIntensity * 0.3),
        dayEmissive: crystalColorHex,
        dayEmissiveIntensity: glowIntensity * 0.3,
        nightEmissive: crystalColorHex,
        nightEmissiveIntensity: glowIntensity * 1.5,
        nightUseAccent: true
    });

    const matMatrix = makeMat('mat_basalt_matrix', 'stone_mineral', {
        color: basaltBedHex,
        roughness: 0.88,
        metalness: 0.02
    });

    const matCrust = makeMat('mat_matrix_crust', 'stone_mineral', {
        color: mineralCrustHex,
        roughness: 0.82,
        metalness: 0.04
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const glowMult = applied.nightMode ? 1.5 : 0.3;
        const currentGlow = applied.glowIntensity * glowMult;
        
        if (matByName.mat_sulfur_crystal) {
            matByName.mat_sulfur_crystal.emissiveIntensity = currentGlow;
            setDayEmissive(matByName.mat_sulfur_crystal, crystalColorHex, applied.glowIntensity * 0.3);
            setNightEmissive(matByName.mat_sulfur_crystal, crystalColorHex, applied.glowIntensity * 1.5);
        }
    });

    // Build Rocky Basalt Geode Matrix Bed
    if (hasMatrixBed) {
        const matrixGeo = makeFaceted(new THREE.DodecahedronGeometry(L.rBase, 1));
        const matrixMesh = makeMesh('matrix_bed_rock', matrixGeo, matMatrix);
        matrixMesh.position.set(0, L.baseH * 0.5, 0);
        matrixMesh.scale.set(1.15, 0.45, 1.15);
        animGroup.add(markNamedPart(matrixMesh));
        matrixGeo.dispose();

        // Crust detailing around crystal seats
        const crustGeo = makeFaceted(new THREE.IcosahedronGeometry(L.rBase * 0.85, 1));
        const crustMesh = makeMesh('mineral_crust', crustGeo, matCrust);
        crustMesh.position.set(0, L.baseH * 0.9, 0);
        crustMesh.scale.set(1.0, 0.28, 1.0);
        animGroup.add(crustMesh);
        crustGeo.dispose();
    }

    // Helper: Build faceted natural crystal geometry with clean edges
    const generateCrystalGeometry = (rad, height) => {
        const cylinder = new THREE.CylinderGeometry(0, rad, height, 6, 2);
        const facetedGeo = makeFaceted(cylinder);
        const highlightedGeo = bakeConvexEdgeHighlight(facetedGeo);
        cylinder.dispose();
        facetedGeo.dispose();
        return highlightedGeo;
    };

    // 1. Primary Crystal Cluster Core (Asymmetric center focal crystal)
    const mainGeo = generateCrystalGeometry(L.rMain, L.mainCrystalH);
    const mainCrystal = makeMesh('main_crystal_shard', mainGeo, matCrystal);
    mainCrystal.position.set(0, L.mainCrystalH * 0.42 + (hasMatrixBed ? L.baseH * 0.8 : 0), 0);
    // Asymmetry angle tilts
    mainCrystal.rotation.set(0.12, 0, 0.08);
    animGroup.add(markNamedPart(mainCrystal));
    mainGeo.dispose();

    // 2. Secondary Cluster Shards based on structural layout choice
    if (clusterDensity === 'medium' || clusterDensity === 'dense') {
        const geoSec = generateCrystalGeometry(L.rMain * 0.72, L.mainCrystalH * 0.75);
        
        // Front-Right support crystal
        const crystalSec1 = makeMesh('sec_crystal_fr', geoSec, matCrystal);
        crystalSec1.position.set(L.rMain * 0.95, L.mainCrystalH * 0.25 + (hasMatrixBed ? L.baseH * 0.6 : 0), L.rMain * 0.5);
        crystalSec1.rotation.set(0.24, 0.35, -0.42);
        crystalSec1.scale.set(0.9, 1.1, 0.9);
        animGroup.add(crystalSec1);

        // Rear-Left balance crystal
        const crystalSec2 = makeMesh('sec_crystal_bl', geoSec, matCrystal);
        crystalSec2.position.set(-L.rMain * 0.85, L.mainCrystalH * 0.22 + (hasMatrixBed ? L.baseH * 0.6 : 0), -L.rMain * 0.75);
        crystalSec2.rotation.set(-0.35, 0.15, 0.38);
        animGroup.add(crystalSec2);

        geoSec.dispose();
    }

    if (clusterDensity === 'dense') {
        const geoTert = generateCrystalGeometry(L.rMain * 0.45, L.mainCrystalH * 0.52);

        // Tiny crystal group sprouting fwd-left
        const crystalTert1 = makeMesh('tert_crystal_fl', geoTert, matCrystal);
        crystalTert1.position.set(-L.rMain * 0.95, L.mainCrystalH * 0.12 + (hasMatrixBed ? L.baseH * 0.4 : 0), L.rMain * 0.75);
        crystalTert1.rotation.set(0.45, -0.22, 0.52);
        animGroup.add(crystalTert1);

        // Tiny crystal sprouting aft-right
        const crystalTert2 = makeMesh('tert_crystal_ar', geoTert, matCrystal);
        crystalTert2.position.set(L.rMain * 0.82, L.mainCrystalH * 0.14 + (hasMatrixBed ? L.baseH * 0.4 : 0), -L.rMain * 0.82);
        crystalTert2.rotation.set(-0.48, -0.55, -0.48);
        animGroup.add(crystalTert2);

        geoTert.dispose();
    }

    // Affordance and socket setup
    addSocket('pickup_center', animGroup, [0, L.mainCrystalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    
    // Exact physical bounds collision wrapper
    addAutoCollider(animGroup, { 
        name: 'col_sulfur_crystal', 
        type: 'capsule', 
        axis: 'y', 
        parentNode: animGroup, 
        layer: 'pickup' 
    });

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