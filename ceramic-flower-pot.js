// Asset: ceramic_flower_pot | Pack: interior | OpenPoly3D V1.0 Recipe
// Description: A beautiful glazed ceramic flower pot with soil, a stylized green succulent, and a drainage tray.

export const meta = {
    id: 'ceramic_flower_pot',
    name: 'Ceramic Flower Pot',
    pack: 'interior',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['surface_placement', 'container'],
    sceneTags: ['pot', 'plant', 'succulent', 'ceramic', 'interior', 'decoration', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'terracotta_teal', options: ['terracotta_teal', 'nordic_cream', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        potRadius: { type: 'number', group: 'proportion', default: 0.12, min: 0.09, max: 0.15, step: 0.01 },
        potHeight: { type: 'number', group: 'proportion', default: 0.14, min: 0.10, max: 0.18, step: 0.02 },
        hasDrainageTray: { type: 'boolean', group: 'structure', default: true },
        succulentSize: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cozy Terracotta Succulent', values: { colorway: 'terracotta_teal', accentColor: '', potRadius: 0.12, potHeight: 0.14, hasDrainageTray: true, succulentSize: 1.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimalist Desk Pot', values: { colorway: 'nordic_cream', accentColor: '', potRadius: 0.09, potHeight: 0.10, hasDrainageTray: false, succulentSize: 0.7, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Emperor Planter', values: { colorway: 'obsidian_gold', accentColor: '', potRadius: 0.15, potHeight: 0.18, hasDrainageTray: true, succulentSize: 1.3, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Bioluminescent Planter', values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', potRadius: 0.12, potHeight: 0.14, hasDrainageTray: true, succulentSize: 1.1, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Modern Sleek Pot', values: { colorway: 'nordic_cream', accentColor: '#FF3B6B', potRadius: 0.11, potHeight: 0.16, hasDrainageTray: true, succulentSize: 0.8, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_artisan_desk', 'golden_elixir_flask', 'stylized_treasure_chest', 'golden_ui_trophy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['terracotta_teal', 'nordic_cream', 'obsidian_gold'], 'terracotta_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const potRadius = clamp(options.potRadius, 0.09, 0.15, 0.12);
    const potHeight = clamp(options.potHeight, 0.10, 0.18, 0.14);
    const hasDrainageTray = options.hasDrainageTray !== undefined ? Boolean(options.hasDrainageTray) : true;
    const succulentSize = clamp(options.succulentSize, 0.6, 1.4, 1.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, potRadius, potHeight, hasDrainageTray, succulentSize, nightMode, scale: S });

    const PALETTES = {
        terracotta_teal: { glaze: '#2E8B9A', clay: '#C86446', soil: '#4B3621', plant: '#56A846', glow: '#FF9E2C' },
        nordic_cream: { glaze: '#FFF6E5', clay: '#8F99A5', soil: '#3A2E2B', plant: '#3B8C5A', glow: '#FFF2A6' },
        obsidian_gold: { glaze: '#1F232B', clay: '#D4A24C', soil: '#2E221E', plant: '#FF3B6B', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.terracotta_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        potR: potRadius * S,
        potH: potHeight * S,
        trayR: (potRadius + 0.02) * S,
        trayH: 0.024 * S,
        wallThick: 0.012 * S,
        sucS: succulentSize * S
    });

    // PBR Materials Setup
    const matGlaze = makeMat('mat_pot_glaze', 'primary_surface', { color: pal.glaze, roughness: 0.18, metalness: 0.08 });
    const matClay = makeMat('mat_pot_clay', 'secondary_trim', { color: pal.clay, roughness: 0.82, metalness: 0.0, microKind: 'stone' });
    const matSoil = makeMat('mat_pot_soil', 'stone_mineral', { color: pal.soil, roughness: 0.90, metalness: 0.0, microKind: 'stone' });
    const matPlant = makeMat('mat_pot_plant', 'organic_skin', {
        color: pal.plant, roughness: 0.60, metalness: 0.02,
        emissive: pal.plant, emissiveIntensity: nightMode ? 0.80 : 0.05,
        dayEmissive: pal.plant, dayEmissiveIntensity: 0.05, nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.terracotta_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pot_glaze) matByName.mat_pot_glaze.color.set(p.glaze);
        if (matByName.mat_pot_clay) matByName.mat_pot_clay.color.set(p.clay);
        if (matByName.mat_pot_soil) matByName.mat_pot_soil.color.set(p.soil);
        if (matByName.mat_pot_plant) {
            matByName.mat_pot_plant.color.set(p.plant);
            setDayEmissive(matByName.mat_pot_plant, p.plant, 0.05);
            setNightEmissive(matByName.mat_pot_plant, g, 1.20);
        }
    });

    // 1. Build Drainage Tray (Optional)
    if (hasDrainageTray) {
        const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.trayR * 0.9, 0], [L.trayR, L.trayH * 0.4], [L.trayR, L.trayH], 
            [L.trayR - L.wallThick, L.trayH], [L.trayR - L.wallThick, L.trayH * 0.4], [0, L.trayH * 0.2]
        ], 16));
        const trayMesh = makeMesh('pot_tray', trayGeo, matClay);
        trayMesh.position.set(0, 0, 0);
        animGroup.add(trayMesh);
    }

    // 2. Build Glazed Ceramic Pot
    const potBaseY = hasDrainageTray ? L.trayH * 0.4 : 0;
    const potGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, potBaseY],
        [L.potR * 0.78, potBaseY],
        [L.potR * 0.82, potBaseY + L.potH * 0.2],
        [L.potR, potBaseY + L.potH * 0.88],
        [L.potR * 1.04, potBaseY + L.potH],
        [L.potR * 0.84, potBaseY + L.potH],
        [L.potR * 0.84, potBaseY + L.potH - L.wallThick],
        [0, potBaseY + L.wallThick]
    ], 18));
    const potMesh = markNamedPart(makeMesh('pot_body', potGeo, matGlaze));
    animGroup.add(potMesh);

    // Clay rim contrast band on the inside/bottom lip
    const potRimGeo = makeLatheProfile([
        [L.potR, potBaseY + L.potH * 0.88],
        [L.potR * 1.04, potBaseY + L.potH],
        [L.potR * 0.84, potBaseY + L.potH],
        [L.potR * 0.84, potBaseY + L.potH - L.wallThick * 0.4],
        [L.potR * 0.94, potBaseY + L.potH * 0.88]
    ], 18);
    const potRimMesh = makeMesh('pot_clay_rim', potRimGeo, matClay);
    animGroup.add(potRimMesh);

    // 3. Soil Layer
    const soilY = potBaseY + L.potH - L.wallThick * 1.5;
    const soilGeo = makeLatheProfile([
        [0, soilY], [L.potR * 0.85, soilY], [L.potR * 0.86, soilY + 0.008 * S], [0, soilY + 0.008 * S]
    ], 12);
    const soilMesh = makeMesh('pot_soil', soilGeo, matSoil);
    animGroup.add(soilMesh);

    // 4. Stylized Succulent (Foliage) built out of spiraled petal groups
    const plantGroup = makeOffsetGroup(animGroup, 'succulent_offset_group', { pos: [0, soilY + 0.004 * S, 0] });
    
    // Low-poly layered rounded boxes as succulent leaves
    const petalGeo = makeRoundedBox(0.024 * L.sucS, 0.012 * L.sucS, 0.048 * L.sucS, 0.006 * L.sucS, 2, 2.2);
    
    // Fibbonaci/Rose spiral pattern for succulent leaves
    let petalIndex = 0;
    const phi = 137.5 * (Math.PI / 180);
    const totalPetals = 22;

    for (let i = 0; i < totalPetals; i++) {
        const radius = 0.014 * L.sucS * Math.sqrt(i + 1);
        const theta = i * phi;
        const leaf = makeMesh(`succulent_leaf_${i + 1}`, petalGeo, matPlant);
        
        // Position on spiral path
        const lx = Math.cos(theta) * radius;
        const lz = Math.sin(theta) * radius;
        const ly = 0.004 * L.sucS * Math.log(i + 1);

        leaf.position.set(lx, ly, lz);

        // Orient leaves outward and upward
        leaf.rotation.y = -theta + Math.PI / 2;
        // Pitch leaves upward based on how close they are to the center
        const pitchAmount = 0.8 - (i / totalPetals) * 0.6;
        leaf.rotation.x = pitchAmount;

        // Shrink outer leaves slightly or center leaves inside
        const scaleFactor = 0.4 + 0.6 * (i / totalPetals);
        leaf.scale.set(scaleFactor, scaleFactor * 0.8, scaleFactor);

        plantGroup.add(leaf);
    }

    addSocket('pot_rim_center', animGroup, [0, potBaseY + L.potH, 0], [0, 0, 0], { accepts: ['pickup'] });
    addAutoCollider(animGroup, { name: 'col_pot_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}