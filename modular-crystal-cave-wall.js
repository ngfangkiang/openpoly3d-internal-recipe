// Asset: modular_crystal_cave_wall | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Description: A 2.0m seamless cave wall chunk embedded with glowing, faceted crystal formations.

export const meta = {
    id: 'modular_crystal_cave_wall',
    name: 'Modular Crystal Cave Wall',
    pack: 'cave_mining',
    archetype: 'modular_2m_kit',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'tiling_wall'],
    sceneTags: ['cave', 'crystal', 'mining', 'modular', 'wall', 'nature'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_vein', options: ['amethyst_vein', 'emerald_hollow', 'ruby_cavern'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wallHeight: { type: 'number', group: 'proportion', default: 3.0, min: 2.6, max: 3.4, step: 0.2 },
        hasMiningBrackets: { type: 'boolean', group: 'structure', default: true },
        crystalDensity: { type: 'select', group: 'structure', default: 'medium', options: ['low', 'medium', 'high'] },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Amethyst Mine Wall', values: { colorway: 'amethyst_vein', accentColor: '', wallHeight: 3.0, hasMiningBrackets: true, crystalDensity: 'medium', nightMode: false } },
        compact_min: { label: 'Low Bare Cave Wall', values: { colorway: 'amethyst_vein', accentColor: '', wallHeight: 2.6, hasMiningBrackets: false, crystalDensity: 'low', nightMode: false } },
        grand_max: { label: 'Tall Rich Ruby Wall', values: { colorway: 'ruby_cavern', accentColor: '', wallHeight: 3.4, hasMiningBrackets: true, crystalDensity: 'high', nightMode: false } },
        night_or_state: { label: 'Glow Lit Emerald Wall', values: { colorway: 'emerald_hollow', accentColor: '#00FF66', wallHeight: 3.0, hasMiningBrackets: true, crystalDensity: 'high', nightMode: true } },
        alt_silhouette: { label: 'Mossy Ruby Cavern', values: { colorway: 'ruby_cavern', accentColor: '#FF3B30', wallHeight: 3.2, hasMiningBrackets: false, crystalDensity: 'medium', nightMode: false } }
    },
    relatedAssets: ['stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_arcane_vortex_rune', 'golden_medieval_tavern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeOffsetGroup,
        makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_vein', 'emerald_hollow', 'ruby_cavern'], 'amethyst_vein');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
    const hasMiningBrackets = options.hasMiningBrackets !== undefined ? Boolean(options.hasMiningBrackets) : true;
    const crystalDensity = pick(options.crystalDensity, ['low', 'medium', 'high'], 'medium');
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, wallHeight, hasMiningBrackets, crystalDensity, nightMode });

    const PALETTES = {
        amethyst_vein: { rock: '#2C2B38', secondary: '#3D3A4F', support: '#5C4033', iron: '#4A4E5D', crystal: '#9B30FF' },
        emerald_hollow: { rock: '#222E26', secondary: '#2E3D33', support: '#4A3B32', iron: '#3F443F', crystal: '#00C853' },
        ruby_cavern: { rock: '#332323', secondary: '#473232', support: '#523A28', iron: '#4A3D3D', crystal: '#D50000' }
    };
    const pal = PALETTES[colorway] || PALETTES.amethyst_vein;
    const crystalHex = resolveHex(accentColor, pal.crystal);

    const L = strictLayout({
        wallW: 2.0,
        wallH: wallHeight,
        wallD: 0.45,
        baseH: 0.38,
        supportW: 0.12
    });

    // PBR Roughness & Metalness setup
    const matRock = makeMat('mat_cave_rock', 'stone_mineral', { color: pal.rock, roughness: 0.90, metalness: 0.02, aoYRange: [0, L.wallH] });
    const matVein = makeMat('mat_cave_vein', 'stone_mineral', { color: pal.secondary, roughness: 0.85, metalness: 0.04, aoYRange: [0, L.wallH] });
    const matWood = makeMat('mat_cave_wood', 'wood_natural', { color: pal.support, roughness: 0.78, metalness: 0.02 });
    const matIron = makeMat('mat_cave_iron', 'metal_hardware', { color: pal.iron, roughness: 0.35, metalness: 0.55 });
    const matCrystal = makeMat('mat_cave_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.12, metalness: 0.30,
        emissive: crystalHex, emissiveIntensity: nightMode ? 2.2 : 0.45,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.45, nightEmissive: crystalHex, nightEmissiveIntensity: 2.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_vein;
        const c = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_cave_rock) matByName.mat_cave_rock.color.set(p.rock);
        if (matByName.mat_cave_vein) matByName.mat_cave_vein.color.set(p.secondary);
        if (matByName.mat_cave_wood) matByName.mat_cave_wood.color.set(p.support);
        if (matByName.mat_cave_crystal) {
            matByName.mat_cave_crystal.color.set(c);
            setDayEmissive(matByName.mat_cave_crystal, c, 0.45);
            setNightEmissive(matByName.mat_cave_crystal, c, 2.2);
        }
    });

    // 1. Base Cave Wall Mating Slabs (Keep x = +/- 1.0 flat to ensure seamless tiling without seam steps)
    const slabW = 0.50;
    const sideSlabGeo = makeRoundedBox(slabW, L.wallH, L.wallD, 0.015, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
    
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const slab = markNamedPart(makeMesh(`wall_side_slab_${tag}`, sideSlabGeo, matRock));
        slab.position.set(sgn * (L.wallW * 0.5 - slabW * 0.5), L.wallH * 0.5, 0);
        animGroup.add(slab);
    }
    sideSlabGeo.dispose();

    // 2. Center Rough/Organic Cave Section (Recessed and uneven backwall with protruding rocky shapes)
    const centerW = L.wallW - slabW * 2 + 0.04;
    const rockyCenter = markNamedPart(makeMesh('wall_center_rock', makeRoundedBox(centerW, L.wallH, L.wallD - 0.06, 0.03, 1, 2.2), matRock));
    rockyCenter.position.set(0, L.wallH * 0.5, -0.02);
    animGroup.add(rockyCenter);

    // 3. Protruding Rock Formations (Asymmetry & Visual Breakup)
    const rockOffsets = [
        [-0.45, 1.25, 0.08, 0.38, 0.42, 0.32],
        [0.42, 2.10, 0.06, 0.34, 0.34, 0.30],
        [-0.30, 2.45, 0.04, 0.30, 0.28, 0.28],
        [0.55, 0.75, 0.09, 0.45, 0.45, 0.35],
        [0.10, 1.65, 0.07, 0.40, 0.38, 0.32]
    ];

    for (let i = 0; i < rockOffsets.length; i++) {
        const [rx, ry, rz, rw, rh, rd] = rockOffsets[i];
        const rockGeo = makeRoundedBox(rw, rh, rd, 0.025, 1, 2.4);
        const rMesh = makeMesh(`rock_protrusion_${i + 1}`, rockGeo, matVein);
        rMesh.position.set(rx, ry, rz);
        rMesh.rotation.set((i % 2 === 0 ? 1 : -1) * 0.05, 0, (i % 3 === 0 ? 0.08 : -0.06));
        animGroup.add(rMesh);
        rockGeo.dispose();
    }

    // 4. Wooden Support Brackets & Heavy Iron Rivets (Cave Mining Theme)
    if (hasMiningBrackets) {
        // Vertical pillars supporting the cave ceiling
        const pillarH = L.wallH - 0.10;
        const beamGeo = makeRoundedBox(0.12, pillarH, 0.12, 0.012, 1, 2.5);
        const braceGeo = makeRoundedBox(0.10, 0.36, 0.08, 0.010, 1, 2.5);

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            // Vertical Timber
            const pillar = makeMesh(`support_pillar_${tag}`, beamGeo, matWood);
            pillar.position.set(sgn * 0.65, pillarH * 0.5, L.wallD * 0.5 + 0.02);
            animGroup.add(pillar);

            // Angled Wooden Corner Brace (Strut)
            const brace = makeMesh(`support_brace_${tag}`, braceGeo, matWood);
            brace.position.set(sgn * 0.52, L.wallH - 0.28, L.wallD * 0.5 + 0.02);
            brace.rotation.z = -sgn * Math.PI * 0.25; // 45-degree angle support
            animGroup.add(brace);

            // Heavy Iron Reinforcement Caps
            const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.08, 0.14, 0.008, 1, 2.8));
            const ironCap = makeMesh(`support_iron_cap_${tag}`, capGeo, matIron);
            ironCap.position.set(sgn * 0.65, L.wallH - 0.12, L.wallD * 0.5 + 0.02);
            animGroup.add(ironCap);
            capGeo.dispose();
        }
        beamGeo.dispose();
        braceGeo.dispose();

        // Horizontal Timber tying them together near the ceiling
        const tieGeo = makeRoundedBox(1.42, 0.10, 0.10, 0.01, 1, 2.5);
        const horizontalTie = makeMesh('support_cross_tie', tieGeo, matWood);
        horizontalTie.position.set(0, L.wallH - 0.15, L.wallD * 0.5 + 0.01);
        animGroup.add(horizontalTie);
        tieGeo.dispose();
    }

    // 5. Faceted Crystal Formations Embedded within Rock Crevices
    const crystalSpecs = [
        // Amethyst cluster 1 - bottom right
        { pos: [0.38, 0.68, 0.22], scale: [0.15, 0.28, 0.15], rot: [0.4, -0.5, 0.3] },
        { pos: [0.46, 0.72, 0.24], scale: [0.12, 0.22, 0.12], rot: [0.6, 0.2, 0.5] },
        // Amethyst cluster 2 - middle left high
        { pos: [-0.35, 1.45, 0.18], scale: [0.18, 0.34, 0.18], rot: [-0.3, 0.4, -0.4] },
        { pos: [-0.28, 1.38, 0.16], scale: [0.14, 0.24, 0.14], rot: [-0.1, -0.3, -0.2] },
        { pos: [-0.42, 1.50, 0.15], scale: [0.11, 0.20, 0.11], rot: [-0.5, 0.6, -0.6] },
        // Amethyst cluster 3 - cave top center right
        { pos: [0.18, 2.25, 0.14], scale: [0.16, 0.30, 0.16], rot: [-0.2, -0.2, 0.2] },
        { pos: [0.25, 2.20, 0.12], scale: [0.12, 0.22, 0.12], rot: [0.1, 0.4, 0.3] }
    ];

    // Filter crystal instances based on crystalDensity parameter
    const maxIndex = crystalDensity === 'low' ? 3 : (crystalDensity === 'medium' ? 5 : crystalSpecs.length);
    const crystalGeo = makeFaceted(new THREE.OctahedronGeometry(1.0, 0));

    for (let i = 0; i < maxIndex; i++) {
        const spec = crystalSpecs[i];
        const crystal = makeMesh(`crystal_shards_${i + 1}`, crystalGeo, matCrystal, false);
        crystal.position.fromArray(spec.pos);
        crystal.scale.fromArray(spec.scale);
        crystal.rotation.fromArray(spec.rot);
        animGroup.add(crystal);
    }
    crystalGeo.dispose();

    // 6. Seamless Modular Mating Sockets & Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addAutoCollider(animGroup, { name: 'col_cave_wall', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}