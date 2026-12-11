// Asset: ground_dirt_path_decal | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | RigClass: static_diorama | Shading: hybrid

export const meta = {
    id: 'ground_dirt_path_decal',
    name: 'Worn Dirt Path Decal',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['tiling_surface', 'ground_scatter_decal'],
    sceneTags: ['decal', 'path', 'dirt', 'road', 'trail', 'scatter', 'nature', 'mud'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 35, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'worn_brown', options: ['worn_brown', 'dusty_clay', 'mossy_swamp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pathWidth: { type: 'number', group: 'proportion', default: 0.85, min: 0.60, max: 1.20, step: 0.05 },
        pebbleDensity: { type: 'number', group: 'structure', default: 5, min: 2, max: 10, step: 1 },
        hasDryGrassTufts: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Worn Forest Trail', values: { colorway: 'worn_brown', accentColor: '', pathWidth: 0.85, pebbleDensity: 5, hasDryGrassTufts: true, nightMode: false } },
        compact_min: { label: 'Narrow Clay Footpath', values: { colorway: 'dusty_clay', accentColor: '', pathWidth: 0.60, pebbleDensity: 2, hasDryGrassTufts: false, nightMode: false } },
        grand_max: { label: 'Broad Swamp Crossing', values: { colorway: 'mossy_swamp', accentColor: '', pathWidth: 1.20, pebbleDensity: 10, hasDryGrassTufts: true, nightMode: false } },
        night_or_state: { label: 'Glowing Night Path', values: { colorway: 'mossy_swamp', accentColor: '#00E5FF', pathWidth: 0.90, pebbleDensity: 6, hasDryGrassTufts: true, nightMode: true } },
        alt_silhouette: { label: 'Rugged Stony Track', values: { colorway: 'worn_brown', accentColor: '#FF9E2C', pathWidth: 0.75, pebbleDensity: 8, hasDryGrassTufts: false, nightMode: false } }
    },
    relatedAssets: ['golden_highland_ore_hex', 'golden_city_asphalt_road', 'golden_medieval_tavern', 'golden_vinyl_ranger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeFaceted, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['worn_brown', 'dusty_clay', 'mossy_swamp'], 'worn_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const pathWidth = clamp(options.pathWidth, 0.60, 1.20, 0.85);
    const pebbleDensity = clampInt(options.pebbleDensity, 2, 10, 5);
    const hasDryGrassTufts = options.hasDryGrassTufts !== undefined ? Boolean(options.hasDryGrassTufts) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, pathWidth, pebbleDensity, hasDryGrassTufts, nightMode });

    const PALETTES = {
        worn_brown: { soil: '#6E4726', edge: '#9C6B3F', gravel: '#7A828E', grass: '#2E6F40', glow: '#FF9E2C' },
        dusty_clay: { soil: '#9E5638', edge: '#D2855F', gravel: '#B0A395', grass: '#56A846', glow: '#FF9E2C' },
        mossy_swamp: { soil: '#323E2A', edge: '#5C6E4E', gravel: '#4E5A54', grass: '#1E3F20', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.worn_brown;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Layout configuration (Length snap = 2.0m, Height/Thickness is kept extremely low to function as a modular decal/overlay)
    const L = strictLayout({ snap: 2.0, w: pathWidth, thickness: 0.012 });

    const matSoil = makeMat('mat_path_soil', 'primary_surface', { color: pal.soil, roughness: 0.90, metalness: 0.02 });
    const matEdge = makeMat('mat_path_edge', 'secondary_trim', { color: pal.edge, roughness: 0.88, metalness: 0.02 });
    const matGravel = makeMat('mat_path_gravel', 'stone_mineral', { color: pal.gravel, roughness: 0.74, metalness: 0.04 });
    const matGrass = makeMat('mat_path_grass', 'cloth_accent', { color: pal.grass, roughness: 0.85, metalness: 0.01 });
    const matGlow = makeMat('mat_path_glow', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15, nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.worn_brown;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_path_soil) matByName.mat_path_soil.color.set(p.soil);
        if (matByName.mat_path_edge) matByName.mat_path_edge.color.set(p.edge);
        if (matByName.mat_path_gravel) matByName.mat_path_gravel.color.set(p.gravel);
        if (matByName.mat_path_grass) matByName.mat_path_grass.color.set(p.grass);
        if (matByName.mat_path_glow) {
            matByName.mat_path_glow.color.set(g);
            setDayEmissive(matByName.mat_path_glow, g, 0.15);
            setNightEmissive(matByName.mat_path_glow, g, 1.40);
        }
    });

    // Create the primary organic-shaped dirt road bed (Slightly curved and asymmetric)
    const baseGeo = makeRoundedBox(L.w, L.thickness, L.snap, 0.008, 1, 2.5);
    const pathBase = markNamedPart(makeMesh('path_dirt_bed', baseGeo, matSoil));
    pathBase.position.set(0, L.thickness * 0.5, 0);
    animGroup.add(pathBase);

    // Secondary trim: Asymmetric eroded outer borders that step out slightly to blend with native terrains
    const edgeGeo = makeRoundedBox(L.w * 1.15, L.thickness * 0.70, L.snap * 0.98, 0.006, 1, 2.2);
    const pathEdge = markNamedPart(makeMesh('path_eroded_border', edgeGeo, matEdge));
    pathEdge.position.set(0, L.thickness * 0.35, 0);
    animGroup.add(pathEdge);

    // Tertiary elements: Procedural pebbles and small stones scattered along the track borders
    const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.024, 0)));
    for (let i = 0; i < pebbleDensity; i++) {
        const offsetZ = -L.snap * 0.44 + (i / pebbleDensity) * (L.snap * 0.88) + (rand() - 0.5) * 0.12;
        // Alternate pebbles between left and right side of the dirt path
        const isRightSide = i % 2 === 0;
        const offsetX = (isRightSide ? 1 : -1) * (L.w * 0.40 + (rand() - 0.5) * 0.15);
        
        const peb = makeMesh(`path_gravel_pebble_${i + 1}`, pebbleGeo, matGravel);
        peb.position.set(offsetX, L.thickness + 0.006, offsetZ);
        peb.scale.set(0.85 + rand() * 0.4, 0.50 + rand() * 0.3, 0.85 + rand() * 0.4);
        peb.rotation.set(rand() * Math.PI, rand() * Math.PI, rand() * Math.PI);
        animGroup.add(peb);
    }
    pebbleGeo.dispose();

    // Optional structure additions: Scattered dry grass/moss clumps invading the worn pathway
    if (hasDryGrassTufts) {
        const grassPuffGeo = makeSmoothBlob(0.045, { wSeg: 6, hSeg: 4, amp: 0.008, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.0 });
        for (let g = 0; g < 3; g++) {
            const gz = -L.snap * 0.35 + (g * 0.32) + (rand() - 0.5) * 0.10;
            const gx = (rand() - 0.5) * (L.w * 0.25); // Sparse grass occasionally grows inside center cracks
            
            const grassTuft = makeMesh(`path_grass_tuft_${g + 1}`, grassPuffGeo, matGrass);
            grassTuft.position.set(gx, L.thickness + 0.012, gz);
            grassTuft.scale.set(1.0 + rand() * 0.5, 0.75 + rand() * 0.3, 1.0 + rand() * 0.5);
            animGroup.add(grassTuft);
        }
        grassPuffGeo.dispose();
    }

    // Interactive/VFX component: Nighttime bioluminescent moss accents along the pathway if active
    const accentGeo = makeRoundedBox(0.035, 0.004, 0.035, 0.002, 1, 2.2);
    for (let j = 0; j < 4; j++) {
        const az = -L.snap * 0.40 + (j * 0.26) + (rand() - 0.5) * 0.08;
        const ax = (j % 2 === 0 ? 1 : -1) * (L.w * 0.30 + (rand() - 0.5) * 0.10);
        
        const glowMark = makeMesh(`path_biolum_spot_${j + 1}`, accentGeo, matGlow, false);
        glowMark.position.set(ax, L.thickness + 0.002, az);
        glowMark.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
        animGroup.add(glowMark);
    }
    accentGeo.dispose();

    // Standard positioning and terrain-bound sockets
    addSocket('path_start_port', animGroup, [0, L.thickness, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['path_port', 'modular_road'] });
    addSocket('path_end_port', animGroup, [0, L.thickness, L.snap * 0.5], [0, 0, 0], { accepts: ['path_port', 'modular_road'] });
    
    // Auto collider layered for modular level building
    addAutoCollider(animGroup, { name: 'col_path_decal', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}