// Asset: stylized_potted_snake_plant | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | rigClass: static_diorama | Shading: hybrid

export const meta = {
    id: 'stylized_potted_snake_plant',
    name: 'Stylized Potted Snake Plant',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.6, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'nature_foliage'],
    sceneTags: ['plant', 'nature', 'indoor', 'foliage', 'snake_plant', 'vinyl_chibi', 'cozy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_variegated', options: ['terracotta_variegated', 'ceramic_emerald', 'brass_golden'] },
        potDiameter: { type: 'number', group: 'proportion', default: 0.52, min: 0.44, max: 0.62, step: 0.04 },
        foliageHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.90, max: 1.45, step: 0.10 },
        leafDensity: { type: 'select', group: 'structure', default: 'lush', options: ['sparse', 'lush', 'dense'] },
        growthStage: { type: 'number', group: 'structure', default: 1.0, min: 0.7, max: 1.3, step: 0.1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Variegated Terracotta Plant', values: { colorway: 'terracotta_variegated', potDiameter: 0.52, foliageHeight: 1.15, leafDensity: 'lush', growthStage: 1.0, scale: 1.0 } },
        compact_min: { label: 'Cozy Sparse Desk Pot', values: { colorway: 'ceramic_emerald', potDiameter: 0.44, foliageHeight: 0.90, leafDensity: 'sparse', growthStage: 0.8, scale: 0.85 } },
        grand_max: { label: 'Grand Golden Atrium Stand', values: { colorway: 'brass_golden', potDiameter: 0.62, foliageHeight: 1.45, leafDensity: 'dense', growthStage: 1.2, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Emerald Pot', values: { colorway: 'ceramic_emerald', potDiameter: 0.52, foliageHeight: 1.25, leafDensity: 'lush', growthStage: 1.1, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Golden Snake Planter', values: { colorway: 'brass_golden', potDiameter: 0.48, foliageHeight: 1.35, leafDensity: 'lush', growthStage: 1.0, scale: 1.0 } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // 1. Resolve and set applied options
    const colorway = pick(options.colorway, ['terracotta_variegated', 'ceramic_emerald', 'brass_golden'], 'terracotta_variegated');
    const potDiameter = clamp(options.potDiameter, 0.44, 0.62, 0.52);
    const foliageHeight = clamp(options.foliageHeight, 0.90, 1.45, 1.15);
    const leafDensity = pick(options.leafDensity, ['sparse', 'lush', 'dense'], 'lush');
    const growthStage = clamp(options.growthStage, 0.7, 1.3, 1.0);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, potDiameter, foliageHeight, leafDensity, growthStage, scale: S });

    // 2. Colorways and Palette mapping
    const PALETTES = {
        terracotta_variegated: { pot: '#D47355', dirt: '#5A463B', leafBase: '#2E6F40', leafVar: '#E2C285', hardware: '#A0553C' },
        ceramic_emerald: { pot: '#1A5A4A', dirt: '#4E3B30', leafBase: '#1C5430', leafVar: '#99D181', hardware: '#D4A24C' },
        brass_golden: { pot: '#E6B84C', dirt: '#44352D', leafBase: '#29633A', leafVar: '#EAD186', hardware: '#A07B2D' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_variegated;

    // 3. Layout Dimensions Calculation
    const L = strictLayout({
        S,
        potR: (potDiameter * 0.5) * S,
        potH: (potDiameter * 0.95) * S,
        rimH: (potDiameter * 0.16) * S,
        rimExpand: 0.024 * S,
        dirtOffset: 0.05 * S,
        foliageY: (potDiameter * 0.88) * S,
        maxLeafH: foliageHeight * growthStage * S
    });

    // 4. Create Material Sets
    const matPot = makeMat('mat_plant_pot', 'primary_surface', {
        color: pal.pot,
        roughness: colorway === 'ceramic_emerald' ? 0.22 : (colorway === 'brass_golden' ? 0.32 : 0.76),
        metalness: colorway === 'brass_golden' ? 0.56 : 0.02,
        microKind: colorway === 'terracotta_variegated' ? 'stone' : 'rubber'
    });

    const matHardware = makeMat('mat_plant_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.28,
        metalness: 0.58
    });

    const matDirt = makeMat('mat_plant_dirt', 'stone_mineral', {
        color: pal.dirt,
        roughness: 0.92,
        metalness: 0.0,
        microKind: 'cork'
    });

    const matFoliageBase = makeMat('mat_plant_foliage_base', 'organic_skin', {
        color: pal.leafBase,
        roughness: 0.62,
        metalness: 0.03,
        microKind: 'leather'
    });

    const matFoliageVar = makeMat('mat_plant_foliage_var', 'cloth_accent', {
        color: pal.leafVar,
        roughness: 0.55,
        metalness: 0.02,
        microKind: 'leather'
    });

    // Style updater for instant colorway adjustments
    registerStyleUpdater((applied, { matByName }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_variegated;
        if (matByName.mat_plant_pot) {
            matByName.mat_plant_pot.color.set(p.pot);
            matByName.mat_plant_pot.roughness = applied.colorway === 'ceramic_emerald' ? 0.22 : (applied.colorway === 'brass_golden' ? 0.32 : 0.76);
            matByName.mat_plant_pot.metalness = applied.colorway === 'brass_golden' ? 0.56 : 0.02;
        }
        if (matByName.mat_plant_hardware) matByName.mat_plant_hardware.color.set(p.hardware);
        if (matByName.mat_plant_dirt) matByName.mat_plant_dirt.color.set(p.dirt);
        if (matByName.mat_plant_foliage_base) matByName.mat_plant_foliage_base.color.set(p.leafBase);
        if (matByName.mat_plant_foliage_var) matByName.mat_plant_foliage_var.color.set(p.leafVar);
    });

    // 5. Pot Construction via Lathe Profile
    // Creates a stylized tapered terracotta-style pot with a chunky lip rim
    const potHeight = L.potH;
    const potRadius = L.potR;
    const rimHeight = L.rimH;
    const rimExp = L.rimExpand;
    const wallThick = 0.04 * S;

    const potPoints = [
        [0, 0], // Bottom center
        [potRadius * 0.76, 0], // Bottom corner outer
        [potRadius * 0.88, potHeight - rimHeight], // Under rim outer
        [(potRadius * 0.88) + rimExp, potHeight - rimHeight], // Rim lip bottom outer
        [potRadius + rimExp, potHeight], // Rim lip top outer
        [potRadius - wallThick, potHeight], // Rim lip top inner
        [potRadius - wallThick * 1.5, potHeight - rimHeight - 0.02 * S], // Pot inner wall upper
        [potRadius * 0.68, wallThick * 1.5], // Pot inner floor
        [0, wallThick * 1.5] // Inner floor center
    ];

    const potGeo = bakeConvexEdgeHighlight(makeLatheProfile(potPoints, 20));
    const potMesh = markNamedPart(makeMesh('plant_pot', potGeo, matPot));
    animGroup.add(potMesh);

    // Decorative Pot Stand/Feet (Chunky hardware base ring)
    const standPoints = [
        [potRadius * 0.72, 0],
        [potRadius * 0.78, 0.02 * S],
        [potRadius * 0.78, 0.05 * S],
        [potRadius * 0.74, 0.06 * S],
        [potRadius * 0.68, 0.02 * S]
    ];
    const standGeo = bakeConvexEdgeHighlight(makeLatheProfile(standPoints, 16));
    const standMesh = makeMesh('pot_base_stand', standGeo, matHardware);
    standMesh.position.set(0, -0.005 * S, 0); // Nest slightly under bottom
    animGroup.add(standMesh);

    // 6. Dirt/Soil Insert inside the pot
    const dirtTopY = potHeight - L.dirtOffset;
    const dirtRadius = potRadius * 0.92;
    const dirtPoints = [
        [0, dirtTopY - 0.06 * S],
        [dirtRadius, dirtTopY - 0.03 * S],
        [dirtRadius - 0.02 * S, dirtTopY],
        [0, dirtTopY]
    ];
    const dirtGeo = makeLatheProfile(dirtPoints, 16);
    const dirtMesh = makeMesh('pot_dirt', dirtGeo, matDirt);
    animGroup.add(dirtMesh);

    // 7. Sculpting Snake Plant Leaves
    // Each leaf is modeled dynamically using makeTaperedTube with wavy profiles
    const constructLeaf = (name, height, width, twistDir, tiltX, tiltZ, offsetDir, mat) => {
        const segments = 10;
        const leafPoints = [];
        
        // Generate a gentle curve trajectory for the sword-like snake plant leaf
        for (let i = 0; i <= segments; i++) {
            const t = i / segments;
            const currH = t * height;
            
            // Curve equation: slight outward sweep and organic wave
            const curveFactor = Math.sin(t * Math.PI * 0.6) * 0.08 * height;
            const waveX = Math.sin(t * Math.PI * 1.5) * 0.012 * height * twistDir;
            
            const px = curveFactor * offsetDir[0] + waveX;
            const py = currH;
            const pz = curveFactor * offsetDir[1];
            
            leafPoints.push([px, py, pz]);
        }

        // Tapered radii profiles (thick base, widest mid, sharp needle tip)
        const radii = [];
        for (let i = 0; i <= segments; i++) {
            const t = i / segments;
            let r = width;
            if (t < 0.2) {
                // Taper up from tight base base
                r = width * (0.35 + (t / 0.2) * 0.65);
            } else if (t > 0.65) {
                // Sharp tip taper
                const tipT = (t - 0.65) / 0.35;
                r = width * (1.0 - tipT * 0.96);
            }
            radii.push(r);
        }

        // Generate ribbed leaf geometry with a V-shape cross-section using profile: 'd_trim'
        const leafGeo = makeTaperedTube(leafPoints, radii, segments, 8, {
            profile: 'd_trim',
            aspect: 0.16, // Flattens it out to be a sword-shaped leaf blade
            normalHint: [offsetDir[1], 0, -offsetDir[0]],
            widthHint: [offsetDir[0], 0, offsetDir[1]],
            capEnds: true
        });

        const leafMesh = makeMesh(name, leafGeo, mat);
        leafMesh.position.set(offsetDir[0] * 0.05 * S, L.foliageY, offsetDir[1] * 0.05 * S);
        leafMesh.rotation.set(tiltX, twistDir * 0.12, tiltZ);
        
        return leafMesh;
    };

    // Determine the number of leaves to spawn based on density options
    let leafCount = 7;
    if (leafDensity === 'sparse') leafCount = 5;
    if (leafDensity === 'dense') leafCount = 11;

    // Distribute leaves spirally and with distinct height variations
    const leafMaterials = [matFoliageBase, matFoliageVar];
    
    for (let k = 0; k < leafCount; k++) {
        const phi = k * 1.88 + 0.5; // Spiral distribution angle
        const distRad = 0.06 * S + (k % 3) * 0.028 * S; // Offset from central pot node
        
        const dirX = Math.cos(phi);
        const dirZ = Math.sin(phi);
        const offsetDir = [dirX, dirZ];

        // Variation parameters for organic asymmetrical look
        const factor = 0.72 + 0.28 * Math.sin(k * 2.3);
        const leafH = L.maxLeafH * factor * (0.92 + 0.08 * (k / leafCount));
        const leafW = 0.046 * S * (0.8 + 0.4 * factor);
        
        const twistDir = k % 2 === 0 ? 1 : -1;
        const tiltX = (0.04 + (k % 4) * 0.035) * dirZ;
        const tiltZ = (0.04 + (k % 4) * 0.035) * -dirX;

        // Alternate main body and variegated stripe leaf textures
        const leafMat = leafMaterials[k % 2];

        const leaf = constructLeaf(
            `foliage_leaf_${k + 1}`,
            leafH,
            leafW,
            twistDir,
            tiltX,
            tiltZ,
            offsetDir,
            leafMat
        );
        animGroup.add(leaf);
    }

    // 8. Sockets & Colliders
    addSocket('pot_top', animGroup, [0, dirtTopY, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_potted_plant', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}