// Asset: pop_filter_mesh | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'pop_filter_mesh',
    name: 'Pop Filter Mesh',
    pack: 'boardgame_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'studio_accessory'],
    sceneTags: ['studio', 'microphone', 'mesh', 'pop_filter', 'audio', 'boardgame_pack', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'epic'] },
        metalColor: { type: 'color', group: 'style', default: '' },
        filterRadius: { type: 'number', group: 'proportion', default: 0.08, min: 0.06, max: 0.11, step: 0.01 },
        clampStyle: { type: 'select', group: 'structure', default: 'gooseneck', options: ['gooseneck', 'rigid_arm'] },
        hasOuterEmboss: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pro Studio Filter', values: { rarity: 'rare', metalColor: '', filterRadius: 0.08, clampStyle: 'gooseneck', hasOuterEmboss: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Mini Podcast Shield', values: { rarity: 'common', metalColor: '#525964', filterRadius: 0.06, clampStyle: 'rigid_arm', hasOuterEmboss: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Broadcast Broad Shield', values: { rarity: 'epic', metalColor: '#D4A24C', filterRadius: 0.11, clampStyle: 'gooseneck', hasOuterEmboss: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Neon Cyber Shield', values: { rarity: 'epic', metalColor: '#FF3B6B', filterRadius: 0.09, clampStyle: 'gooseneck', hasOuterEmboss: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sleek Flat Rim', values: { rarity: 'rare', metalColor: '#B8C4D0', filterRadius: 0.08, clampStyle: 'rigid_arm', hasOuterEmboss: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_condenser_microphone', 'golden_elixir_flask', 'studio_boom_arm_rig', 'cyber_neon_highway_tile'],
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
    const metalColor = typeof options.metalColor === 'string' ? options.metalColor.trim() : '';
    const filterRadius = clamp(options.filterRadius, 0.06, 0.11, 0.08);
    const clampStyle = pick(options.clampStyle, ['gooseneck', 'rigid_arm'], 'gooseneck');
    const hasOuterEmboss = options.hasOuterEmboss !== undefined ? Boolean(options.hasOuterEmboss) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, metalColor, filterRadius, clampStyle, hasOuterEmboss, nightMode, scale: S });

    const PALETTES = {
        common: { metal: '#525964', trim: '#2E333B', mesh: '#1E222B' },
        rare: { metal: '#B8C4D0', trim: '#3A414A', mesh: '#0C0D10' },
        epic: { metal: '#D4A24C', trim: '#5A3A22', mesh: '#1C160C' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const metalHex = resolveHex(metalColor, pal.metal);

    const L = strictLayout({
        S,
        rFilter: filterRadius * S,
        rimThick: 0.016 * S,
        stemH: 0.15 * S,
        rStem: 0.012 * S,
        baseW: 0.08 * S
    });

    const matMetal = makeMat('mat_pop_metal', 'metal_hardware', {
        color: metalHex, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92
    });
    const matTrim = makeMat('mat_pop_trim', 'primary_surface', {
        color: pal.trim, roughness: 0.45, metalness: 0.05
    });
    const matMesh = makeMat('mat_pop_mesh', 'emissive_core', {
        color: pal.mesh, roughness: 0.62, metalness: 0.32,
        emissive: nightMode ? metalHex : '#000000', emissiveIntensity: nightMode ? 1.5 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: metalHex, nightEmissiveIntensity: 1.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.metalColor, p.metal);
        if (matByName.mat_pop_metal) matByName.mat_pop_metal.color.set(g);
        if (matByName.mat_pop_trim) matByName.mat_pop_trim.color.set(p.trim);
        if (matByName.mat_pop_mesh) {
            matByName.mat_pop_mesh.color.set(p.mesh);
            if (applied.nightMode) {
                setDayEmissive(matByName.mat_pop_mesh, g, 0.0);
                setNightEmissive(matByName.mat_pop_mesh, g, 1.5);
            } else {
                setDayEmissive(matByName.mat_pop_mesh, '#000000', 0.0);
                setNightEmissive(matByName.mat_pop_mesh, '#000000', 0.0);
            }
        }
    });

    // 1. Center Outer Rim (The Main Circular Bracket)
    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rFilter * 0.90, L.stemH + L.rFilter],
        [L.rFilter * 1.08, L.stemH + L.rFilter + L.rimThick * 0.3],
        [L.rFilter * 1.08, L.stemH + L.rFilter + L.rimThick * 0.7],
        [L.rFilter * 0.90, L.stemH + L.rFilter + L.rimThick],
        [L.rFilter * 0.88, L.stemH + L.rFilter + L.rimThick * 0.5]
    ], 24));
    const rimMesh = makeMesh('pop_outer_rim', rimGeo, matMetal);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.y = L.stemH + L.rFilter;
    rimMesh.position.z = -L.rimThick / 2;
    animGroup.add(markNamedPart(rimMesh));
    rimGeo.dispose();

    // 2. Interior Pop Filter Mesh Layers
    const meshGeo = makeLatheProfile([
        [0, L.stemH + L.rFilter + L.rimThick * 0.4],
        [L.rFilter * 0.92, L.stemH + L.rFilter + L.rimThick * 0.4],
        [L.rFilter * 0.92, L.stemH + L.rFilter + L.rimThick * 0.6],
        [0, L.stemH + L.rFilter + L.rimThick * 0.6]
    ], 16);
    const filterMesh = makeMesh('pop_filter_inner_mesh', meshGeo, matMesh, false);
    filterMesh.rotation.x = Math.PI / 2;
    filterMesh.position.y = L.stemH + L.rFilter;
    filterMesh.position.z = -L.rimThick / 2;
    animGroup.add(filterMesh);
    meshGeo.dispose();

    // 3. Optional Outer Frame Accent / Embossed Ridges
    if (hasOuterEmboss) {
        const embossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rFilter * 1.04, L.stemH + L.rFilter + L.rimThick * 0.45],
            [L.rFilter * 1.12, L.stemH + L.rFilter + L.rimThick * 0.50],
            [L.rFilter * 1.04, L.stemH + L.rFilter + L.rimThick * 0.55]
        ], 20));
        const embossMesh = makeMesh('pop_outer_emboss_ring', embossGeo, matTrim);
        embossMesh.rotation.x = Math.PI / 2;
        embossMesh.position.y = L.stemH + L.rFilter;
        embossMesh.position.z = -L.rimThick / 2;
        animGroup.add(embossMesh);
        embossGeo.dispose();
    }

    // 4. Bracket Mount Connector
    const bracketGeo = makeRoundedBox(0.024 * S, 0.035 * S, 0.035 * S, 0.005 * S, 2, 2.3);
    const bracketMesh = makeMesh('pop_rim_bracket_mount', bracketGeo, matTrim);
    bracketMesh.position.set(0, L.stemH, 0);
    animGroup.add(bracketMesh);
    bracketGeo.dispose();

    // 5. Flex Gooseneck Arm or Rigid Metal Stem System
    const stemSegmentCount = 8;
    const stemPts = [];
    if (clampStyle === 'gooseneck') {
        for (let i = 0; i <= stemSegmentCount; i++) {
            const t = i / stemSegmentCount;
            const y = t * L.stemH;
            const spiralAng = t * Math.PI * 1.5;
            const x = Math.sin(spiralAng) * 0.016 * S * (1.0 - t);
            const z = (Math.cos(spiralAng) - 1.0) * 0.016 * S * (1.0 - t);
            stemPts.push([x, y, z]);
        }
    } else {
        // Linear structural rigid arm
        for (let i = 0; i <= stemSegmentCount; i++) {
            const t = i / stemSegmentCount;
            stemPts.push([0, t * L.stemH, 0]);
        }
    }

    const stemGeo = makeTaperedTube(stemPts, [L.rStem, L.rStem * 0.85], stemSegmentCount, 8, {
        profile: clampStyle === 'gooseneck' ? 'round' : 'rect',
        aspect: 1.1
    });
    animGroup.add(makeMesh('pop_filter_arm_stem', stemGeo, matMetal));
    stemGeo.dispose();

    // 6. Base Table Desk Mounting Clamp (Solid dual-jaw design)
    const baseBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, 0.035 * S, 0.045 * S, 0.008 * S, 2, 2.2));
    const baseBlock = makeMesh('pop_clamp_base_block', baseBlockGeo, matTrim);
    baseBlock.position.set(0, 0.0175 * S, 0);
    animGroup.add(baseBlock);
    baseBlockGeo.dispose();

    // Clamp adjusting knob (screw head threaded underneath)
    const screwYStart = -0.012 * S;
    const screwGeo = makeLatheProfile([
        [0, screwYStart],
        [0.006 * S, screwYStart],
        [0.006 * S, 0.008 * S],
        [0.018 * S, 0.008 * S],
        [0.018 * S, 0.018 * S],
        [0, 0.018 * S]
    ], 10);
    const screwMesh = makeMesh('pop_clamp_adjuster_screw', screwGeo, matMetal);
    animGroup.add(screwMesh);
    screwGeo.dispose();

    // Sockets & Physics Box Colliders
    addSocket('pickup_center', animGroup, [0, L.stemH + L.rFilter, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pop_filter', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}