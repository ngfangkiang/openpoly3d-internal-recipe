// Asset: isometric_bridge_prop | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'isometric_bridge_prop',
    name: 'Isometric Bridge Prop',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_span'],
    sceneTags: ['bridge', 'overpass', 'viaduct', 'highway', 'modular', 'city'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'civic_asphalt', options: ['civic_asphalt', 'cyber_highway', 'historic_cobble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.65, min: 0.40, max: 1.20, step: 0.05 },
        hasBarriers: { type: 'boolean', group: 'structure', default: true },
        hasSupports: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Civic Arch Bridge', values: { colorway: 'civic_asphalt', accentColor: '', archHeight: 0.65, hasBarriers: true, hasSupports: true, nightMode: false } },
        compact_min: { label: 'Minimal Deck Span', values: { colorway: 'civic_asphalt', accentColor: '', archHeight: 0.40, hasBarriers: false, hasSupports: false, nightMode: false } },
        grand_max: { label: 'High Arch Expressway', values: { colorway: 'historic_cobble', accentColor: '', archHeight: 1.20, hasBarriers: true, hasSupports: true, nightMode: false } },
        night_or_state: { label: 'Neon Cyber Bridge', values: { colorway: 'cyber_highway', accentColor: '#00E5FF', archHeight: 0.80, hasBarriers: true, hasSupports: true, nightMode: true } },
        alt_silhouette: { label: 'Old Stone Pathway', values: { colorway: 'historic_cobble', accentColor: '#FF9E2C', archHeight: 0.90, hasBarriers: false, hasSupports: true, nightMode: false } }
    },
    relatedAssets: ['golden_city_asphalt_road', 'urban_tunnel_portal', 'highway_gantry_sign', 'water_river_canal_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    // Parse options with strict safety
    const colorway = pick(options.colorway, ['civic_asphalt', 'cyber_highway', 'historic_cobble'], 'civic_asphalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.40, 1.20, 0.65);
    const hasBarriers = options.hasBarriers !== undefined ? Boolean(options.hasBarriers) : true;
    const hasSupports = options.hasSupports !== undefined ? Boolean(options.hasSupports) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, hasBarriers, hasSupports, nightMode });

    // Design Master Palette consistent with Golden City Asphalt Road
    const PALETTES = {
        civic_asphalt: { road: '#2E333B', curb: '#8B929E', structure: '#4F5D73', trim: '#F2C94C', metal: '#B8C4D0', glow: '#FF9E2C' },
        cyber_highway: { road: '#1D222B', curb: '#3A414A', structure: '#1F2937', trim: '#00E5FF', metal: '#6E7A8A', glow: '#00E5FF' },
        historic_cobble: { road: '#5A5E66', curb: '#9A8F7E', structure: '#6D5F50', trim: '#EFE5D4', metal: '#3E4652', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.civic_asphalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    // Grid lock setup strictly on 6.0m snap
    const L = strictLayout({
        snap: 6.0,
        roadW: 4.4,
        sidewalkW: 0.8,
        deckH: 0.24,
        curbH: 0.18,
        pierW: 0.60,
        archH: archHeight
    });

    // PBR Materials with required tactile roughness ladder
    const matRoad = makeMat('mat_bridge_road', 'stone_mineral', { color: pal.road, roughness: 0.88, metalness: 0.02 });
    const matCurb = makeMat('mat_bridge_curb', 'stone_mineral', { color: pal.curb, roughness: 0.84, metalness: 0.04 });
    const matStruct = makeMat('mat_bridge_structure', 'stone_mineral', { color: pal.structure, roughness: 0.78, metalness: 0.06 });
    const matTrim = makeMat('mat_bridge_trim', 'primary_surface', { color: pal.trim, roughness: 0.62, metalness: 0.02 });
    const matMetal = makeMat('mat_bridge_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matGlow = makeMat('mat_bridge_reflector', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.civic_asphalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_road) matByName.mat_bridge_road.color.set(p.road);
        if (matByName.mat_bridge_curb) matByName.mat_bridge_curb.color.set(p.curb);
        if (matByName.mat_bridge_structure) matByName.mat_bridge_structure.color.set(p.structure);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_reflector) {
            matByName.mat_bridge_reflector.color.set(g);
            setDayEmissive(matByName.mat_bridge_reflector, g, 0.25);
            setNightEmissive(matByName.mat_bridge_reflector, g, 1.50);
        }
    });

    // 1. Primary Road Deck & Structure
    // Using flatAxes: ['z'] on longitudinal components to avoid modular Z seam gaps
    const deckY = hasSupports ? 0.90 : 0.12; // Elevate bridge deck if supports are active
    const roadDeck = markNamedPart(makeMesh('bridge_road_deck', makeRoundedBox(L.roadW, L.deckH, L.snap, 0.015, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matRoad));
    roadDeck.position.set(0, deckY + L.deckH * 0.5, 0);
    animGroup.add(roadDeck);

    // Center Road Dash Marks (Tiling along Z)
    const dashCount = 3;
    const dashLen = (L.snap / dashCount) * 0.52;
    const dashGeo = makeRoundedBox(0.14, 0.016, dashLen, 0.004, 1, 2.8);
    for (let i = 0; i < dashCount; i++) {
        const dz = -L.snap * 0.5 + (i + 0.5) * (L.snap / dashCount);
        const dash = makeMesh(`bridge_center_dash_${i + 1}`, dashGeo, matTrim);
        dash.position.set(0, deckY + L.deckH + 0.008, dz);
        animGroup.add(dash);
    }
    dashGeo.dispose();

    // 2. Concrete Structural Sidewalks / Curbs
    const catEyeGeo = makeRoundedBox(0.08, 0.024, 0.08, 0.006, 1, 2.6);
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, 0.62, 0.08, 0.012, 1, 2.6));
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06, 0.16, L.snap, 0.012, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }));

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const swX = sgn * (L.roadW * 0.5 + L.sidewalkW * 0.5);
        const swH = L.deckH + L.curbH;
        
        const sw = markNamedPart(makeMesh(`bridge_sidewalk_${tag}`, makeRoundedBox(L.sidewalkW, swH, L.snap, 0.018, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matCurb));
        sw.position.set(swX, deckY + swH * 0.5, 0);
        animGroup.add(sw);

        // Solid raised edge line to prevent visual tire bleeding
        const edgeLine = makeMesh(`bridge_edge_line_${tag}`, makeRoundedBox(0.10, 0.015, L.snap - 0.02, 0.003, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matTrim);
        edgeLine.position.set(sgn * (L.roadW * 0.5 - 0.22), deckY + L.deckH + 0.0075, 0);
        animGroup.add(edgeLine);

        // Safety Reflector Lights along the curbs
        for (const rz of [-1.8, 0, 1.8]) {
            const ce = makeMesh(`bridge_cateye_${tag}_${rz}`, catEyeGeo, matGlow, false);
            ce.position.set(sgn * (L.roadW * 0.5 - 0.08), deckY + L.deckH + 0.012, rz);
            animGroup.add(ce);
        }

        // Protective Barriers & Pillars
        if (hasBarriers) {
            const barrierX = sgn * (L.roadW * 0.5 + L.sidewalkW * 0.85);
            const baseBarrier = makeMesh(`bridge_barrier_base_${tag}`, makeRoundedBox(0.12, 0.28, L.snap, 0.010, { segments: 1, smoothness: 2.6, flatAxes: ['z'] }), matStruct);
            baseBarrier.position.set(barrierX, deckY + swH + 0.14, 0);
            animGroup.add(baseBarrier);

            // Guard posts & rail
            for (const pz of [-2.0, 0, 2.0]) {
                const post = makeMesh(`bridge_barrier_post_${tag}_${pz}`, postGeo, matMetal);
                post.position.set(barrierX, deckY + swH + 0.35, pz);
                animGroup.add(post);
            }
            const rail = markNamedPart(makeMesh(`bridge_barrier_rail_${tag}`, railGeo, matMetal));
            rail.position.set(barrierX, deckY + swH + 0.60, 0);
            animGroup.add(rail);
        }
    }
    catEyeGeo.dispose(); postGeo.dispose(); railGeo.dispose();

    // 3. Under-Deck Support Structures & Decorative Structural Arch
    if (hasSupports) {
        // Main support piers at boundaries
        const pierH = deckY;
        const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roadW + L.sidewalkW * 2.0, pierH, L.pierW, 0.024, 1, 2.6));
        
        for (const pz of [-2.4, 2.4]) {
            const pier = markNamedPart(makeMesh(`bridge_pier_support_${pz < 0 ? 'fwd' : 'aft'}`, pierGeo, matStruct));
            // Embed support pier deeply into the ground structure to prevent floating mesh redline
            pier.position.set(0, pierH * 0.5 - 0.01, pz);
            animGroup.add(pier);
        }
        pierGeo.dispose();

        // Architectural Structural arch system under the span
        const archSpan = L.snap - L.pierW * 2.0 - 0.20;
        const archW = L.roadW * 0.85;
        const archThick = 0.24;
        const archSlabGeo = makeRoundedBox(archW, archThick, archSpan, 0.020, { segments: 1, smoothness: 2.6, flatAxes: ['z'] });

        const archCenter = markNamedPart(makeMesh('bridge_under_arch_keystone', archSlabGeo, matStruct));
        archCenter.position.set(0, deckY - L.archH * 0.5, 0);
        animGroup.add(archCenter);
        archSlabGeo.dispose();

        // Angled truss-like stone strut details between the arch and the deck
        const strutGeo = bakeConvexEdgeHighlight(makeRoundedBox(archW * 0.90, deckY - L.archH, 0.32, 0.015, 1, 2.6));
        for (const sz of [-1.0, 1.0]) {
            const strut = makeMesh(`bridge_arch_strut_${sz > 0 ? 'fwd' : 'aft'}`, strutGeo, matStruct);
            strut.position.set(0, deckY - (deckY - L.archH) * 0.5 - 0.05, sz * 1.10);
            animGroup.add(strut);
        }
        strutGeo.dispose();
    }

    // 4. Port Sockets & Standard Colliders for tile alignment
    addSocket('entry_port', animGroup, [0, deckY + L.deckH, -L.snap * 0.5], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, deckY + L.deckH, L.snap * 0.5], [0, 0, 0], { accepts: ['road_port'] });
    addAutoCollider(animGroup, { name: 'col_bridge_deck', type: 'box', parentNode: animGroup, layer: 'terrain' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}